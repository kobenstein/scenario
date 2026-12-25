"""Voice, music and sound effects of the whole film -> finished mix.   usage: python3 mix_film.py out.wav [--from A --to B] [--report r.json]

The effects follow the rules of the hook that Jakob heard and chose (mix_hook.py), the music follows the plan of the film (mix.py):
  voice     vo_master.wav with the interview in its slot, brought to the loudness of the narrator around it; the slot counts as a sentence
  music     seven tracks (music/cues.json), each levelled flat, 12 dB under the voice; where one is too short it goes back to an earlier bar that sounds the same.
            At a mid-roll it dies away after the last word and is out before the cut, the next track starts with the new picture.
            7 dB lower while somebody speaks, another 8 under the interview; it leaves over the end screen
  effects   one sheet per part of the film (sfx/*.json). A track is rendered once and kept in CACHE until its sheet, an instrument or the word times change.
            Every sheet is matched on its own: loud moments between the sentences GAP dB under the voice. Under a sentence ducked and held clear as in the hook;
            on top of that no single sound comes closer to a spoken word than HIT allows, and music and effects together stay BOTH dB under every sentence,
            over all and between 1 and 5 kHz, where speech is understood.
            A sheet rings on into the next one, except where the film cuts hard: there everything is out before the cut.
  master    -14 LUFS, true peak at most -1 dBTP
--from/--to give these seconds exactly as they are in the film, brought to -14 LUFS on their own. A sheet that does not load is replaced by its last good track.
The film is worked through in blocks of 40 s that end in pauses between sentences, so nothing longer than one stereo track is ever held in memory.
"""
import argparse
import hashlib
import json
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
SHEETS = HERE / 'sfx'
sys.path[:0] = [str(HERE), str(SHEETS)]
from level import SR, TIMING, Text, lufs, weighted, windows  # noqa: E402
from synth import impulse_response, reverb  # noqa: E402
from mix_hook import CEILING, CLEAR, DIP, DUCK, GAP, TARGET, WORK, db, keep_clear, presence, smooth  # noqa: E402

PARTS = 'hook s1 s2a s2b s2c s3a s3b sS'.split()
CACHE = WORK / 'foley'
TAIL, CUT = 2.5, .12         # s: how long a sheet rings on into the next one · fade before a hard cut
CREST = 22                   # dB: no single crackle sticks out further over the 100 ms around it (a knock on wood comes to 20)
BOTH = 14.6                  # dB: music + effects under every sentence, measured on the whole sentence
HIT = {'H': (9, 10)}         # dB: the loudest 100 ms of the effects under a spoken word, over all and 1 to 5 kHz. The hook stays close to what Jakob approved,
HITS = 14, 14                # the rest of the film is calmer
# Where a track is too short it goes back to an earlier bar that sounds the same (s of the track: leave there, go on here). All of them run at 120 BPM in phrases of 8 s;
# the places were measured (same chords, same instruments, same level). OPENS: near silence before the first note, left out, so that a new place has its music at once.
AGAIN = {'M3': [(84.0, 36.0)], 'M4': [(90.5, 58.5), (138.5, 114.5)], 'M5': [(37.0, 21.0)]}
OPENS = {'M2': .4, 'M3': .6, 'M5': .8, 'M6': 1.2}
MARGIN, SIZE = SR, 2 ** 21   # samples: neighbourhood of a block that its filters may see · length of the transforms (43.7 s)


# ── plan of the film ─────────────────────────────────────────────────────────────────────────────────────────────────────
def plan():
    """Sentences (the interview is one of them), hard cuts, slot of the interview, length."""
    t = json.loads(TIMING.read_text())
    lines = [(l['id'], l['start'], l['end']) for l in t['lines'] if l['kind'] != 'end_screen']
    cuts = [min(a for _, a, _ in lines if a > m['studio_time']) for m in t['midrolls']]      # the picture cuts where the next sentence begins
    return t, lines, cuts, [(s['start'], s['end']) for s in t['slots'] if s['kind'] == 'clip']


def blocks(lines, end):
    """Pieces of at most 40 s, on a grid of 0.1 s, that end in the middle of a pause."""
    pauses = [round((b + a) / 2, 1) for (_, _, b), (_, a, _) in zip(lines, lines[1:]) if a - b >= .3] + [end]
    cuts, a = [], 0.0
    while a < end:
        reach = [p for p in pauses if a < p <= a + 40]
        b = max(reach) if reach else min(a + 40, end)
        cuts.append((a, b))
        a = b
    return cuts


# ── files, filters, curves ───────────────────────────────────────────────────────────────────────────────────────────────
def load(path, channels=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ar', str(SR), '-ac', str(channels), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, channels)


def words(x):
    """The part of a signal between 1 and 5 kHz, a quarter of an octave of slope outside."""
    octave = np.abs(np.log2(np.maximum(np.fft.rfftfreq(len(x), 1 / SR), 1) / 5 ** .5 / 1000))
    return np.fft.irfft(np.fft.rfft(x, axis=0) * np.clip(1 + 4 * (np.log2(5) / 2 - octave), 0, 1)[:, None], len(x), axis=0)


@lru_cache
def answer(name):
    """Frequency response of a filter, read from its answer to a click: 'heard' = weighting of the ear, 'middle' = 1 to 4 kHz as in the hook, 'words' = 1 to 5 kHz."""
    click = np.zeros((SIZE, 1))
    click[0] = 1
    return np.fft.rfft({'heard': weighted, 'middle': presence, 'words': words}[name](click), axis=0).astype(np.complex64)


def filtered(x, *names):
    spectrum = np.fft.rfft(x, SIZE, axis=0)
    out = [np.fft.irfft(spectrum * answer(n), SIZE, axis=0)[:len(x)] for n in names]
    return out if len(out) > 1 else out[0]


def cut_out(x, i, j):
    """x[i:j], with silence where x does not reach."""
    a, b = max(i, 0), min(j, len(x))
    out = np.zeros((j - i, x.shape[1]), np.float32)
    if b > a:
        out[a - i:b - i] = x[a:b]
    return out


def along(values, rate, i, n):
    """A curve given at `rate` per second, for n samples from sample i."""
    return np.interp((np.arange(n) + i) * (rate / SR), np.arange(len(values)), values).astype(np.float32)[:, None]


def speech(lines, end):
    """1 while a sentence runs, 0 in the gaps, at 1 kHz; the slopes sit just outside the words (speech_gate of the hook)."""
    t = np.arange(int(1000 * end) + 1000) / 1000
    gate = np.zeros(len(t))
    for _, a, b in lines:
        k = slice(max(0, int(1000 * a) - 100), int(1000 * b) + 150)
        gate[k] = np.maximum(gate[k], np.clip((t[k] - a + .06) / .12, 0, 1) * np.clip((b + .10 - t[k]) / .14, 0, 1))
    return gate * gate * (3 - 2 * gate)


# ── effects ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def key(name):
    """Changes with the sheet, an instrument, the renderer, the word times or the voice."""
    raw = (SHEETS / f'{name}.json').read_bytes()
    kits, more = [], [json.loads(raw).get('kit')]
    while more:      # a kit may borrow instruments from another one
        if (kit := more.pop()) and kit not in kits:
            kits.append(kit)
            more += re.findall(r'^from (kit_\w+) import', (SHEETS / f'{kit}.py').read_text(), re.M)
    files = [SHEETS / f for f in ('synth.py', 'render.py', 'level.py', *(f'{k}.py' for k in kits))] + [TIMING]
    voice = (WORK / 'vo_master.wav').stat()
    return hashlib.sha1(b''.join([raw, *(f.read_bytes() for f in files)]) + repr((TAIL, CREST, voice.st_size, int(voice.st_mtime))).encode()).hexdigest()


def tamed(x):
    """The crackles of paper, fire and gravel are drawn by lot, a few come out far too sharp: they are turned down for a millisecond."""
    peak, dip, gain = np.abs(x).max(axis=1), np.hanning(97).astype(np.float32), np.ones(len(x) + 96, np.float32)
    over = peak / (np.maximum(along(np.sqrt(hundredths(x, 10)), 100, 0, len(x))[:, 0], 1e-6) * db(CREST))
    for i in np.flatnonzero(over > 1):
        gain[i:i + 97] = np.minimum(gain[i:i + 97], 1 - (1 - 1 / over[i]) * dip)
    return x * gain[48:-48, None]


def render(name, now):
    """One sheet -> CACHE: the track as float32, beside it where it sits and the gain that matches it to the voice."""
    from render import render as play_sheet
    _, lines, cuts, _ = plan()
    sheet = json.loads((SHEETS / f'{name}.json').read_text())
    begin, end = sheet.get('from', 0), sheet.get('from', 0) + sheet['length']
    sheet['length'] += 0 if min(abs(end - c) for c in cuts) < .3 else TAIL
    track, report = play_sheet(sheet, Text())
    track = track.astype(np.float32) if name == 'hook' else tamed(track.astype(np.float32))      # the hook stays as Jakob heard it
    np.save(CACHE / f'{name}.npy', track)
    # level of its loud moments between the sentences against the voice that speaks there
    voice, gate, own = load(WORK / 'vo_master.wav', 1), speech(lines, end), [(a, min(b, end)) for _, a, b in lines if begin - .05 <= a < end]
    spoken, gaps, step = [], [], 40 * SR
    for i in range(0, int(round((end - begin) * SR)), step):
        i0, n = int(round(begin * SR)) + i, min(step, int(round((end - begin) * SR)) - i)
        heard = filtered(cut_out(track, i - MARGIN, i + n + MARGIN), 'heard')[MARGIN:MARGIN + n]
        said = filtered(cut_out(voice, i0 - MARGIN, i0 + n + MARGIN), 'heard')[MARGIN:MARGIN + n]
        gaps.append(windows(np.where(along(gate, 1000, i0, n) < .2, heard, 0)))
        for a, b in own:
            p, q = max(0, int(a * SR) - i0), min(n, int(b * SR) - i0)
            if q > p:
                spoken.append((float(np.sum(said[p:q] ** 2, dtype=float)), q - p))
    gaps = np.concatenate(gaps)
    loud = float(np.percentile(lufs(gaps[gaps > 1e-9]), 92)) if (gaps > 1e-9).any() else -99.0
    level = float(lufs(sum(p for p, _ in spoken) / max(1, sum(n for _, n in spoken)))) if spoken else -25.4
    (CACHE / f'{name}.json').write_text(json.dumps({'key': now, 'from': begin, 'to': end, 'cues': len(report), 'voice': round(level, 2), 'loud': round(loud, 2), 'gain': round(level + GAP - loud, 2)}))


def tracks(first, last):
    """Finished tracks of all sheets that sound between two moments; whatever has changed is rendered first, two sheets at a time."""
    CACHE.mkdir(exist_ok=True)
    todo, use = [], []
    for name in PARTS:
        made = CACHE / f'{name}.json'
        old = json.loads(made.read_text()) if made.exists() and (CACHE / f'{name}.npy').exists() else None
        try:
            sheet, now = json.loads((SHEETS / f'{name}.json').read_text()), key(name)
            if sheet.get('from', 0) + sheet['length'] + TAIL <= first or sheet.get('from', 0) >= last:
                continue
            if not old or old['key'] != now:
                todo.append((name, now, old))
        except FileNotFoundError as e:
            print(f'effects {name}: {Path(e.filename).name} is missing' + (', last good track is used' if old else ', this part has none'), file=sys.stderr)
        except (ValueError, KeyError) as e:
            print(f'effects {name}: sheet does not load ({e}), ' + ('last good track is used' if old else 'this part has none'), file=sys.stderr)
        use.append(name)
    if todo:
        with ProcessPoolExecutor(2, max_tasks_per_child=1) as pool:
            for (name, _, old), job in [(t, pool.submit(render, *t[:2])) for t in todo]:
                try:
                    job.result()
                    print(f'effects {name}: rendered', file=sys.stderr)
                except Exception as e:  # noqa: BLE001  somebody may be at work on this sheet right now
                    print(f'effects {name}: {type(e).__name__} {e}, ' + ('last good track is used' if old else 'this part has none'), file=sys.stderr)
    out = []
    for name in use:
        if (CACHE / f'{name}.json').exists():
            facts = json.loads((CACHE / f'{name}.json').read_text())
            out.append({**facts, 'name': name, 'track': np.load(CACHE / f'{name}.npy', mmap_mode='r')})
    heard = CACHE / 'hook.json'      # what Jakob heard sets the scale, also when only a part of the film is mixed
    middle = json.loads(heard.read_text())['gain'] if heard.exists() else 0.0
    for t in out:
        t['gain'] = float(np.clip(t['gain'], middle - 4, middle + 4))      # a very sparse sheet must not be blown up
    return out


# ── music ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def levelled(path, speaking):
    """A track whose swells are evened out, 12 dB under the speaking voice (mix_hook.py, mix.py)."""
    x = load(path)
    h, box = SR // 50, np.ones(125) / 125
    level = np.sqrt(np.convolve(np.add.reduceat(np.mean(x ** 2, axis=1), np.arange(0, len(x), h)) / h, box, 'same') + 1e-12)
    even = np.convolve(np.clip(np.median(level[level > db(-60)]) / level, db(-10), db(10)), box, 'same')
    x = x * along(even, SR / h, 0, len(x))
    return x * np.float32(speaking * db(-12) / np.sqrt(np.mean(x ** 2, dtype=float)))


def longer(x, again):
    """A track that goes back to an earlier bar; the cross-fade of 0.12 s ends on the beat."""
    k, out, a = int(.12 * SR), [], 0
    rise = np.sin(np.linspace(0, np.pi / 2, k, dtype=np.float32))[:, None]
    for leave, on in again:
        p, q = int(leave * SR), int(on * SR)
        out += [x[a:p - k], x[p - k:p] * rise[::-1] + x[q - k:q] * rise]
        a = q
    return np.concatenate([*out, x[a:]])


def dies_away(x, said, cut):
    """The end of a place, x from 5 s before the last word on: the music leaves after the word, its hall rings a little longer, before the cut all is out."""
    at = np.arange(len(x)) / SR
    leaves = np.cos(np.clip((at - said) / (cut - .7 - said), 0, 1) * np.pi / 2) ** 2
    sent = x * (leaves * np.clip((at - said + .4) / .4, 0, 1))[:, None]
    tail = reverb(sent, impulse_response(np.random.default_rng(113), 'hall'))
    tail *= db(-2) * np.sqrt(windows(weighted(x[at < said])).mean() / windows(weighted(tail)).max())     # at its loudest a little under the music before it
    return (x * leaves[:, None] + tail) * (np.cos(np.clip((at - cut + .55) / .47, 0, 1) * np.pi / 2) ** 2)[:, None]


def music(t, speaking, i0, i1):
    """The seven tracks between two samples of the film, not yet ducked."""
    cues, end, out = json.loads((HERE / 'music/cues.json').read_text()), t['duration'], np.zeros((i1 - i0, 2), np.float32)
    plain = lambda s: re.sub(r'[.,!?":;]', '', s.lower())
    said, cuts = [plain(w['w']) for w in t['words']], plan()[2]

    def start(c):
        if 'from_word' in c:
            phrase = [plain(w) for w in c['from_word'].split()]
            c['from'] = next(t['words'][i]['s'] for i in range(len(said)) if all(s.startswith(p) for s, p in zip(said[i:], phrase)))
        return max(0.0, (cuts[c['from_midroll'] - 1] if 'from_midroll' in c else c['from']) + c.get('dt', 0))

    starts, seams = [start(c) for c in cues], []
    for c, a, b, nxt in zip(cues, starts, [*starts[1:], end], [*cues[1:], {}]):
        roll = t['midrolls'][nxt['from_midroll'] - 1] if 'from_midroll' in nxt else None
        stop = b if roll else min(end, b + nxt.get('fin', 0))         # to the cut, or until the next one has faded in
        i, n = int(a * SR), int(stop * SR) - int(a * SR)
        seams.append({'track': c['f'], 'from': round(a, 2), 'to': round(stop, 2), 'goes back at': [round(p - OPENS.get(c['f'], 0) + a + sum(u - v for u, v in AGAIN[c['f']][:k]), 2)
                                                                                                  for k, (p, _) in enumerate(AGAIN.get(c['f'], []))]})
        if i >= i1 or i + n <= i0:
            continue
        x = longer(levelled(WORK / f"music/{c['f']}.mp3", speaking), AGAIN.get(c['f'], []))[int(OPENS.get(c['f'], 0) * SR):][:n]
        if len(x) < n - SR:
            print(f"music {c['f']}: {n / SR - len(x) / SR:.1f} s too short", file=sys.stderr)
        at, gain = np.arange(len(x), dtype=np.float32) / SR, np.ones(len(x), np.float32)
        gain *= np.sin(np.clip(at / c['fin'], 0, 1) * np.pi / 2)
        if roll:
            k = int((roll['question_end'] - 5 - a) * SR)
            x[k:] = dies_away(x[k:], 5, b - roll['question_end'] + 5)
        elif nxt:
            gain *= np.cos(np.clip((at - (n / SR - nxt['fin'])) / nxt['fin'], 0, 1) * np.pi / 2)      # equal power: two pieces at once, no dip
        if 'fade_end' in c:
            p, q = (end - c['fade_end'][k] - a for k in ('start_before_end', 'to_before_end'))
            gain *= np.cos(np.clip((at - p) / (q - p), 0, 1) * np.pi / 2) ** 2
        p, q = max(i, i0), min(i + len(x), i1)
        out[p - i0:q - i0] += x[p - i:q - i] * gain[p - i:q - i, None]
    return out, seams


def talking(clips):
    """Where somebody speaks, 100 values per second (pauses under 0.35 s count as speech), and the level of the voice there."""
    dry, hop = load(WORK / 'vo_only.wav', 1)[:, 0], SR // 100
    dry = dry[:len(dry) // hop * hop].reshape(-1, hop)
    power = np.mean(dry ** 2, axis=1, dtype=float) / 2              # half: one voice in two channels
    talks = np.sqrt(power) > db(-45)
    on = np.flatnonzero(talks)
    for a, b in zip(on[:-1], on[1:]):
        if b - a < 35:
            talks[a:b] = True
    speaking, inside = float(np.sqrt(power[talks].mean())), np.zeros(len(talks))
    for a, b in clips:
        talks[int(100 * a):int(100 * b)] = True
        inside[int(100 * (a - .3)):int(100 * (b + .3))] = 1
    return -7 * smooth(talks.astype(float), .12, .6) - 8 * np.convolve(inside, np.ones(40) / 40, 'same'), speaking


# ── room for the voice ───────────────────────────────────────────────────────────────────────────────────────────────────
def curve(values, n, soft):
    """dB at 100 Hz -> gain for n samples, evened out over `soft` s."""
    k = int(50 * soft) * 2 + 1
    return db(along(np.convolve(np.pad(values, k // 2, 'edge'), np.ones(k) / k, 'valid'), 100, 0, n)).astype(np.float32)


def whole(spans, values, n, soft):
    """One value in dB for every sentence, reached before it begins and held until it ends."""
    y, reach = np.zeros(n // (SR // 100) + 1), int(50 * soft) + 2
    for (a, b), v in zip(spans, values):
        k = slice(max(0, int(100 * a) - reach), int(100 * b) + reach)
        y[k] = np.minimum(y[k], v)
    return curve(y, n, soft)


def hundredths(x, k):
    """Mean power of the k hundredths of a second around every one of them."""
    hop = SR // 100
    return np.convolve(np.mean(x[:len(x) // hop * hop] ** 2, axis=1, dtype=float).reshape(-1, hop).mean(axis=1), np.ones(k) / k, 'same') + 1e-13


def single(heard, voice, effects, spans, room):
    """No 100 ms of the effects closer than `room` dB to the sentence it falls into (voice and effects of the same band), while a word is heard. Pauses are free,
    inside a sentence too: a hit just before the first word keeps its force and is lowered only from there on."""
    word, said, sound = hundredths(heard, 20), hundredths(voice, 20), hundredths(effects, 1)
    need = np.zeros(len(word) + 1)
    for (a, b), keep in zip(spans, room):
        i, j = int(100 * a), min(int(100 * b), len(word))
        loudest = np.convolve(sound[i:j], np.ones(10) / 10, 'same')
        lower = np.where(word[i:j] > word[i:j].mean() * 10 ** -1.5, np.minimum(0, 10 * np.log10(said[i:j].mean() / loudest) - keep), 0)
        whole_hit = np.lib.stride_tricks.sliding_window_view(np.pad(lower, 6), 13).min(axis=1)      # the whole sound is lowered, not only its loudest moment
        k = slice(max(0, i - 3), j + 3)
        need[k] = np.minimum(need[k], np.pad(whole_hit, 3, 'edge')[k.start - i + 3:][:len(need[k])])
    return curve(need, len(effects), .06)


def share(voice, score, effects, spans):
    """What music and effects have to give, in dB, to stay together BOTH dB under every sentence. The music gives only where it fills more than 60 % of that on its own."""
    power, out = lambda x, a, b: float(np.mean(x[int(a * SR):int(b * SR)] ** 2, dtype=float)) + 1e-13, []
    for a, b in spans:
        most, m, e = power(voice, a, b) * 10 ** (-BOTH / 10), power(score, a, b), power(effects, a, b)
        less = min(1, .6 * most / m)
        out.append((10 * np.log10(less), min(0, 10 * np.log10((most - m * less) / e))))
    return zip(*out) if out else ((), ())


def interview(voice, lines, clips):
    """The voice with every interview as loud as the narrator in the minute around it."""
    def loudness(spans):
        return integrated(np.concatenate([windows(weighted(voice[int(a * SR):int(b * SR)]))[::10] for a, b in spans]))
    for a, b in clips:
        voice[int(a * SR):int(b * SR)] *= np.float32(db(loudness([(p, q) for _, p, q in lines if abs(p - a) < 60 and (p, q) != (a, b)]) - loudness([(a, b)])))
    return voice


# ── the mix ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def mix(first, last, path):
    """Writes the unmastered mix as raw float32; returns the report and the power of every 100 ms."""
    t, lines, cuts, clips = plan()
    first, last = max(0.0, first), min(last, t['duration'])
    run = [(a, b) for a, b in blocks(lines, t['duration']) if a < last and b > first]
    offset = int(round(run[0][0] * SR)) - MARGIN
    duck, speaking = talking(clips)
    sheets = tracks(run[0][0], run[-1][1])
    score, seams = music(t, speaking, offset, int(round(run[-1][1] * SR)) + MARGIN)
    voice, gate = interview(load(WORK / 'vo_master.wav', 1) * np.float32(np.sqrt(.5)), lines, clips), speech(lines, t['duration'])
    report, steps = {}, []
    power = lambda x, a, b: 10 * np.log10(np.mean(x[a:b] ** 2, dtype=float) + 1e-12)
    with open(path, 'wb') as f:
        for a, b in run:
            i, n = int(round(a * SR)) - MARGIN, int(round((b - a) * SR)) + 2 * MARGIN
            own = [(name, p - i / SR, q - i / SR) for name, p, q in lines if a <= p < b]
            said, speaks = cut_out(voice, i, i + n), along(gate, 1000, i, n)
            heard, clear = filtered(said, 'heard', 'words')
            effects = np.zeros((n, 2), np.float32)
            for s in sheets:
                begin = int(round(s['from'] * SR))
                if begin < i + n and begin + len(s['track']) > i:
                    effects += cut_out(s['track'], i - begin, i - begin + n) * np.float32(db(s['gain']))
            for c in cuts:
                k = int(round(c * SR)) - i
                if 0 < k < n + CUT * SR:
                    p, m = max(0, k - int(CUT * SR)), min(k, n)
                    effects[p:m] *= np.linspace(1, 0, k - p, dtype=np.float32)[:m - p, None]
            # as under_voice() in mix_hook.py: ducked, 1 to 4 kHz deeper, then lowered further in every sentence that needs it
            quiet = db(DUCK * speaks).astype(np.float32)
            effects = effects * quiet - filtered(effects, 'middle') * np.float32((1 - db(DIP)) * db(DUCK)) * speaks
            spans, near = [(p, q) for _, p, q in own], [HIT.get(name.split('.')[0], HITS) for name, _, _ in own]
            middle = filtered(effects, 'words')
            effects -= middle * (1 - single(heard, clear, middle, spans, [k for _, k in near]))
            effects *= single(heard, heard, filtered(effects, 'heard'), spans, [k for k, _ in near])
            middle = filtered(effects, 'middle')
            effects -= middle * (1 - keep_clear(clear, middle, spans)).astype(np.float32)
            effects *= keep_clear(heard, filtered(effects, 'heard'), spans).astype(np.float32)
            under = cut_out(score, i - offset, i - offset + n) * db(along(duck, 100, i, n)).astype(np.float32)
            for band, voiced in (('words', clear), ('words', clear), ('heard', heard)):      # twice: what sits on the slopes of the filter gives only half the first time
                part, sound = (filtered(x, band) for x in (under, effects))
                less, fewer = share(voiced, part, sound, spans)
                under -= (part if band == 'words' else under) * (1 - whole(spans, less, n, .25))
                effects -= (sound if band == 'words' else effects) * (1 - whole(spans, fewer, n, .09))
            rest = under + effects
            fx, (heard_rest, middle) = filtered(effects, 'heard'), filtered(rest, 'heard', 'words')
            for name, p, q in own:
                p, q = int(p * SR), int(q * SR)
                if first * SR <= p + i < last * SR:
                    report[name] = [round(float(v), 1) for v in (power(heard, p, q) - power(fx, p, q), power(heard, p, q) - power(heard_rest, p, q), power(clear, p, q) - power(middle, p, q))]
            p, q = MARGIN + max(0, int(round((first - a) * SR))), n - MARGIN - max(0, int(round((b - last) * SR)))
            steps.append(np.sum((heard[p:q] + heard_rest[p:q]) ** 2, axis=1, dtype=float)[:(q - p) // 4800 * 4800].reshape(-1, 4800).mean(axis=1))
            out = said[p:q] + rest[p:q]
            if a <= first:
                out[:240] *= np.linspace(0, 1, 240, dtype=np.float32)[:, None]
            if b >= last:
                out[-2400:] *= np.linspace(1, 0, 2400, dtype=np.float32)[:, None]
            f.write(out.tobytes())
    return report, np.concatenate(steps), sheets, seams


def integrated(steps):
    """Loudness after EBU R 128: blocks of 400 ms, silence and quiet passages left out."""
    p = np.convolve(steps, np.ones(4) / 4, 'valid')
    p = p[lufs(p) > -70]
    return float(lufs(p[lufs(p) > lufs(p.mean()) - 10].mean()))


def master(raw, path, loudness):
    """Gain into a limiter that works at 192 kHz, measured on the way out, until loudness and true peak are met.
    It sits .15 dB lower than in the hook: in 18 minutes a few peaks grow by .3 dB on the way back to 48 kHz."""
    note = CACHE / 'master.json'
    loss = json.loads(note.read_text())['loss'] if note.exists() else .3          # what the limiter takes; last time is the best guess
    for _ in range(4):
        gain = TARGET - loudness + loss
        chain = f'volume={gain:.3f}dB,aresample=192000,alimiter=limit={db(CEILING - .15):.4f}:level=false:attack=2:release=80,aresample={SR},ebur128=peak=true:framelog=quiet'
        log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw, '-af', chain, '-c:a', 'pcm_s24le', str(path)],
                             capture_output=True, text=True, check=True).stderr.split('Summary:')[1]
        loud, spread_, peak = (float(re.search(p, log)[1]) for p in (r'I:\s+(-?[\d.]+)', r'LRA:\s+([\d.]+)', r'Peak:\s+(-?[\d.]+)'))
        print(f'master: gain {gain:.2f} dB -> {loud} LUFS, {peak} dBTP', file=sys.stderr)
        loss += (TARGET - loud) / .7          # the harder it is driven, the more the limiter takes
        if abs(loud - TARGET) < .06 and peak <= -1.1:
            break
    note.write_text(json.dumps({'loss': round(loss, 3)}))
    return loud, peak, spread_


if __name__ == '__main__':
    ask = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ask.add_argument('out')
    ask.add_argument('--from', type=float, default=0, dest='first')
    ask.add_argument('--to', type=float, default=1e9, dest='last')
    ask.add_argument('--report')
    given = ask.parse_args()
    with tempfile.NamedTemporaryFile(suffix='.f32') as raw:
        sentences, steps, sheets, seams = mix(given.first, given.last, raw.name)
        loud, peak, lra = master(raw.name, given.out, integrated(steps))
    kept = [{k: v for k, v in s.items() if k not in ('track', 'key')} for s in sheets]
    for s in kept:
        print(f"effects {s['name']:5}{s['from']:9.2f} to {s['to']:8.2f} s{s['cues']:5} cues, gain {s['gain']:+.1f} dB")
    low = lambda rows: ' '.join(f'{v:7.1f}' for v in np.min(rows, axis=0))
    print(f"{'part':9}{'sentences':>9}   lowest: voice/effects, voice/rest, 1-5 kHz   dB")
    parts = {}
    for name, row in sentences.items():
        parts.setdefault(name.split('.')[0], []).append(row)
    for name, rows in parts.items():
        print(f'{name:9}{len(rows):9}   {low(rows)}')
    print('closest:', ', '.join(f'{n} {r[1]}/{r[2]}' for n, r in sorted(sentences.items(), key=lambda x: min(x[1][1], x[1][2]))[:8]), '(voice/rest, 1-5 kHz)')
    print(f'{loud:.1f} LUFS, true peak {peak:.1f} dBTP, LRA {lra:.1f}, {len(steps) / 10:.1f} s')
    if given.report:
        Path(given.report).write_text(json.dumps({'lufs': loud, 'true_peak': peak, 'lra': lra, 'effects': kept, 'music': seams, 'sentences': sentences}, indent=1))
