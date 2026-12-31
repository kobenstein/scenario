#!/usr/bin/env python3
"""Film 126 · voice, clips, music and effects become the finished sound: <out>/mix.wav and <out>/ton.m4a, -14 LUFS, true peak at most -1 dBTP.

  mix.py <voice_dir> <music_dir> <out_dir> [music] [effects] [master]      without a step: all three, one after the other (about five minutes)

<voice_dir>/vo_only.wav, vo_master.wav   the voice alone and with the clips
<music_dir>/M0.mp3 … M8.mp3              the tracks (music/prompts.json)
<out_dir>/effects/<part>.wav             the effects (sfx/all.py); parts that do not exist yet are simply not there
<out_dir>/stems/*.npy                    voice, music and effects at their final level, for check.py

The voice is the yardstick. Music lies 12 dB below it and 7 dB lower while somebody speaks, never closer than 14 dB to a sentence. It stops before every clip and goes on
behind it where it was. At an ad break it dies away in a second and a half after the last word, then it is silent, and the next track begins with the new picture.
Effects belong to the pauses. Under a sentence they step back until they lie at least 15 dB below it, and at least 22 dB below the sentences in TENDER.
Everything lies on the disk and is worked through in blocks of 30 seconds.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / 'sfx'))
from level import SR, Film, good_size, load, lufs, save, weighted, windows  # noqa: E402

MUSIC, SPEECH, ROOM = -12, -7, 14                     # dB, see above
STEP_BACK, DIP, CLEAR, FAR = -7, -6, 15, 22           # effects under a sentence: everything, 1 to 4 kHz on top, distance to the voice, distance to a tender sentence
TARGET, CEILING, PEAK = -14.0, -1.5, -1.0             # LUFS, dBTP of the limiter (AAC adds about 0.2 dB), dBTP that the finished sound may reach
SPIKES = -10                                          # dBFS: above this the voice rises only half as far, so that the limiter has little left to do

# Where each track begins. M4 has 105 s, so M3 goes on until the butler comes in parts. M8 has 175 s, so M7 stays at Henry's bed until somebody knocks (5.07).
# (track, begins, seconds to rise, seconds before it in which the last one has gone)
PLAN = [('M0', 'film', .05, 0), ('M1', '1.01', .8, 0), ('M2', '1.35', .03, 0), ('M3', '2.01', .03, 0), ('M4', '2.32', 2.0, -1.2), ('M5', '3.01', .03, 0), ('M6', '4.01', .03, 0), ('M7', '4.57', .03, 0), ('M8', '5.08', 1.2, 1.0)]

# (from, to, dB, seconds to go down, seconds to come back): the moments that need silence
HUSH = [
    ('H.01 froze .10', 'H.03 -.10', -60, .25, 1.0),   # he freezes in the middle of a movement
    ('H.09 -.30', 'H.10 $ .25', -60, .5, 1.2),         # one arm in the air, you wave back
    ('2.15 -.20', '2.17 $ .10', -60, 1.0, 1.5),        # the two pats on the towel, nobody programmed them
    ('2.24 $ .10', '2.25 $ .35', -20, .7, 1.2),        # the touch is gone
    ('2.55 $ .05', '2.57 $ .40', -60, .7, 1.5),        # you can hold it, it won't squeeze back
    ('3.33 $ .00', '3.34 $ .15', -60, .3, 1.0),        # half a second in the air, everything stands still
    ('3.39 -.20', '3.39 $ .20', -14, .8, 1.0),         # Henry would be that patient
    ('4.29 $ .00', '4.30 $ .35', -20, .7, 1.2),        # a goodbye
    ('4.74 $ .10', '4.75 $ .40', -60, .8, 1.2),        # the ball lies there
    ('4.78 $ .10', '4.79 $ .30', -20, .6, 1.0),        # it was him
    ('5.06 $ .10', '5.07 $ .50', -60, .8, .6),         # somebody knocks from inside
    ('5.11 -.10', '5.11 $ .30', -20, .7, 1.0),         # nobody is holding your hand
    ('5.17 $ .00', '5.18 $ .35', -60, .6, 1.0),        # who's there?
    ('5.21 $ .00', '5.22 $ .45', -60, .6, 1.2),        # who's in there?
    ('5.46 -.10', '5.46 $ .30', -60, .8, 1.2),         # your mother's two pats
    ("5.53 say .35", '5.53 $ .60', -60, .4, 1.5),      # it's me
]
# sentences about people who need care, about falling and saying goodbye: here the effects are hardly there
TENDER = [('2.15', '2.17'), ('2.55', '2.57'), ('3.38', '3.41'), ('4.02', '4.03'), ('4.16', '4.16'), ('4.28', '4.30'), ('4.35', '4.36'), ('4.71', '4.80'), ('5.01', '5.07'), ('5.42', '5.48'), ('5.53', '5.53')]

VOICES, TRACKS, WORK = (Path(a) for a in (sys.argv[1:4] + ['.'] * 3)[:3])
F = Film()
N = int(round(F.length * SR))
BLOCK, EDGE, TICKS = 30 * SR, SR, int(round(F.length * 100)) + 1


def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def rms(x):
    return float(np.sqrt(np.mean(np.asarray(x, float) ** 2)) + 1e-12)


def blocks():
    return [(i, min(N, i + BLOCK)) for i in range(0, N, BLOCK)]


def curve(values, i, j):
    """100 values per second -> one per sample from i to j"""
    return np.interp(np.arange(i, j) / SR, np.arange(len(values)) / 100, values).astype(np.float32)[:, None]


def disk(name, mode='w+'):
    path = WORK / f'stems/{name}.npy'
    path.parent.mkdir(parents=True, exist_ok=True)
    return np.lib.format.open_memmap(path, mode=mode, dtype=np.float32, shape=(N, 2)) if mode == 'w+' else np.load(path, mmap_mode=mode)


def presence(x):
    """the part between 1 and 4 kHz, where speech is understood"""
    size = good_size(len(x))
    octave = np.log2(np.maximum(np.fft.rfftfreq(size, 1 / SR), 1) / 2000)
    return np.fft.irfft(np.fft.rfft(x, size, axis=0) * np.clip(2.5 * (1.2 - np.abs(octave)), 0, 1)[:, None], size, axis=0)[:len(x)]


def power(sound, a, b):
    """how loud a stretch is to the ear, dB"""
    i, j = max(0, int((a - .1) * SR)), min(N, int((b + .1) * SR))
    return float(lufs(windows(weighted(np.asarray(sound[i:j], float))[int(a * SR) - i:int(b * SR) - i], b - a)[0]))


def per_sentence(values, seconds):
    """a gain in dB per sentence as a curve without steps; it never rises above what a sentence asks for"""
    trim, k = np.zeros(TICKS), round(50 * seconds) * 2 + 1
    for (_, a, b), v in zip(F.sentences, values):
        i, j = max(0, int(100 * a) - 4 - k // 2), int(100 * b) + 6 + k // 2
        trim[i:j] = np.minimum(trim[i:j], v)
    return np.convolve(np.pad(trim, k // 2, 'edge'), np.ones(k) / k, 'valid')


def follow(level, up, down):
    """a hand on the fader: seconds to get 90 % of the way up and down"""
    y, out = 0.0, np.empty(len(level))
    for i, x in enumerate(level):
        y += (x - y) * (1 - np.exp(-.023 / (up if x > y else down)))
        out[i] = y
    return out


def voice_stem():
    """the voice with the clips; its highest peaks rise only half as far"""
    raw, out = load(f'{VOICES}/vo_master.wav')[:N], disk('voice')
    out[:] = 0
    n = len(raw) // (SR // 100)
    peak = 20 * np.log10(np.abs(raw[:n * (SR // 100)]).reshape(n, -1).max(axis=1) + 1e-9)
    less = np.pad(-.5 * np.maximum(0, peak - SPIKES), (0, TICKS - n))
    less = np.min(np.lib.stride_tricks.sliding_window_view(np.pad(less, 2, 'edge'), 5), axis=1)
    less = np.convolve(np.pad(less, 2, 'edge'), np.hanning(7)[1:-1] / np.hanning(7)[1:-1].sum(), 'valid')
    for i, j in blocks():
        j = min(j, len(raw))
        out[i:j] = raw[i:j] * db(curve(less, i, j)).astype(np.float32)
    return out


def talking(voice):
    """100 times a second: does somebody speak (gaps of up to a third of a second are bridged)"""
    hop = SR // 100
    level = np.concatenate([np.sqrt(np.mean(np.asarray(voice[i:j // hop * hop if j < N else i + (j - i) // hop * hop], float).reshape(-1, hop, 2) ** 2, axis=(1, 2))) for i, j in blocks()])
    on = level > db(-45)
    marks = np.flatnonzero(on)
    for a, b in zip(marks, marks[1:]):
        if b - a < 35:
            on[a:b] = True
    return np.pad(on, (0, TICKS - len(on)))


# ── music ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def even(x):
    """ride the level of a track: they swell and fall by 20 dB on their own, under a voice they should not. The near silence at the start of some goes away, the end keeps dying"""
    h, box = SR // 50, np.ones(125) / 125
    level = np.sqrt(np.convolve(np.add.reduceat(np.mean(x ** 2, axis=1), np.arange(0, len(x), h)) / h, box, 'same') + 1e-12)
    usual = np.median(level)
    first = np.argmax(level > usual * db(-14)) * h
    gain = np.convolve(np.pad(np.clip(usual / level, db(-9), db(9)), 62, 'edge'), box, 'valid')
    return (x * np.interp(np.arange(len(x)), np.arange(len(gain)) * h, gain)[:, None])[first:]


def playing():
    """[{track, rise, pieces: [(from, to, fall, rise)]}] : the stretches of the film in which a track is heard, it stands still between two of them"""
    begin = {name: 0.0 if where == 'film' else F.rows[where]['start'] for name, where, *_ in PLAN}
    plan = []
    for k, (name, where, rise, _) in enumerate(PLAN):
        a = begin[name]
        clip_before = next((c for c in F.clips if where != 'film' and c[1] < a < c[1] + 2), None)
        cut_before = any(abs(a - picture) < .01 for _, picture in F.cuts)
        if clip_before:
            a = clip_before[1] + .15
        elif not cut_before and k:
            a -= .6
        if k + 1 < len(PLAN):
            after = begin[PLAN[k + 1][0]]
            cut = next((said for said, picture in F.cuts if abs(after - picture) < .01), None)
            clip = next((c for c in F.clips if c[1] < after < c[1] + 2), None)
            end, fall = (cut + 1.5, 1.5) if cut else (clip[0] - .04, .75) if clip else (after - PLAN[k + 1][3], 1.8)
        else:
            end, fall = F.length, 6.0
        pieces, here, up = [], a, rise
        for start, stop, _ in F.clips:
            if a < start < end - 1:
                pieces.append((here, start - .04, up, .75))
                here, up = stop + .15, .9
        plan.append({'track': name, 'pieces': pieces + [(here, end, up, fall)]})
    return plan


def music_step(voice):
    dry = load(f'{VOICES}/vo_only.wav')[:N]
    mine = np.sqrt(np.mean(dry[:len(dry) // 480 * 480].reshape(-1, 480, 2) ** 2, axis=(1, 2)))
    speaking = float(np.sqrt(np.mean(mine[mine > db(-40)] ** 2)))
    del dry
    music = disk('music')
    music[:] = 0
    for part in playing():
        x = even(load(f'{TRACKS}/{part["track"]}.mp3').astype(float))
        need = sum(int(b * SR) - int(a * SR) for a, b, _, _ in part['pieces'])
        if part['track'] == PLAN[-1][0] and len(x) > need:
            x = x[len(x) - need:]                      # the last track ends with the film
        used, body = x[:need], int(.85 * min(need, len(x)))
        print(f'{part["track"]}  {len(x) / SR:6.1f} s, needs {need / SR:6.1f} s  ' + ' · '.join(f'{a:.2f} to {b:.2f}' for a, b, _, _ in part['pieces']))
        if len(x) < need - 3 * SR:
            raise SystemExit(f'{part["track"]} is too short')
        used = np.pad(used, ((0, need - len(used)), (0, 0))) * speaking * db(MUSIC) / rms(used[:body])
        at = 0
        for a, b, rise, fall in part['pieces']:
            i, j = int(a * SR), int(b * SR)
            y, up, down = used[at:at + j - i].copy(), int(rise * SR), int(fall * SR)
            y[:up] *= np.sin(np.linspace(0, np.pi / 2, up))[:, None]
            y[-down:] *= np.cos(np.linspace(0, np.pi / 2, down))[:, None] ** 1.5
            music[i:j] += y.astype(np.float32)
            at += j - i
    talks = talking(voice)
    fader = SPEECH * follow(talks.astype(float), .12, .6)
    t = np.arange(TICKS) / 100
    for first, last, depth, down, up in HUSH:
        a, b = F.at(first), F.at(last)
        ease = np.clip(np.minimum((t - a + down) / down, (b + up - t) / up), 0, 1)
        fader += depth * ease * ease * (3 - 2 * ease)
    for i, j in blocks():
        music[i:j] *= db(curve(fader, i, j)).astype(np.float32)
    voices = np.array([power(voice, a, b) for _, a, b in F.sentences])
    for _ in range(4):
        close = np.minimum(0, voices - [power(music, a, b) for _, a, b in F.sentences] - ROOM)
        if close.min() > -.05:
            break
        gain = per_sentence(close - .15 * (close < 0), .9)
        for i, j in blocks():
            music[i:j] *= db(curve(gain, i, j)).astype(np.float32)


# ── effects ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def effects_step(voice):
    full, effects, parts = disk('effects-full'), disk('effects'), []
    full[:] = 0
    for sheet in sorted((HERE / 'sfx').glob('*.json')):
        path = WORK / f'effects/{sheet.stem}.wav'
        if path.exists():
            x, at = load(path), int(round(json.loads(sheet.read_text())['from'] * SR))
            x = x[:N - at]
            full[at:at + len(x)] += x
            parts.append(sheet.stem)
    print('effects:', ', '.join(parts) or 'none yet')
    t = np.arange(TICKS * 2) / 200                   # 200 values per second: a word closes the door within .12 s
    gate = np.zeros(len(t))
    for _, a, b in F.phrases:
        i, j = max(0, int((a - .08) * 200)), int((b + .14) * 200)
        gate[i:j] = np.maximum(gate[i:j], np.clip((t[i:j] - a + .06) / .12, 0, 1) * np.clip((b + .10 - t[i:j]) / .14, 0, 1))
    gate = gate * gate * (3 - 2 * gate)
    for i, j in blocks():
        a, b = max(0, i - EDGE), min(N, j + EDGE)
        x, g = np.asarray(full[a:b], float), np.interp(np.arange(a, b) / SR, t, gate)[:, None]
        effects[i:j] = (x * db(STEP_BACK * g) - presence(x) * (1 - db(DIP)) * db(STEP_BACK) * g)[i - a:j - a]
    clear, names = np.full(len(F.sentences), float(CLEAR)), [name for name, _, _ in F.sentences]
    for first, last in TENDER:
        clear[names.index(first):names.index(last) + 1] = FAR
    voices = np.array([power(voice, a, b) for _, a, b in F.sentences])
    gain = per_sentence(np.minimum(0, voices - [power(effects, a, b) for _, a, b in F.sentences] - clear - .2), .07)
    for i, j in blocks():
        effects[i:j] *= db(curve(gain, i, j)).astype(np.float32)


# ── master ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
def measure(path):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[1]
    return [float(re.search(p, log)[1]) for p in (r'I:\s+(-?[\d.]+)', r'Peak:\s+(-?[\d.]+)', r'LRA:\s+([\d.]+)')]


def too_loud(path, rate=192000):
    """[(second, dB over PEAK)] for every tenth of a second in which the encoded sound goes over the limit"""
    sound = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(path), '-af', f'aresample={rate}', '-ac', '2', '-f', 'f32le', '-'], stdout=subprocess.PIPE).stdout
    tenths = iter(lambda: sound.read(rate // 10 * 8), b'')
    levels = [20 * np.log10(np.abs(np.frombuffer(tenth, np.float32)).max() + 1e-9) for tenth in tenths]
    return [(i / 10 + .05, level - PEAK) for i, level in enumerate(levels) if level > PEAK - .03]


def master_step():
    stems = [disk(name, 'r') for name in ('voice', 'music', 'effects')]
    mix, gain = disk('mix'), 11.0
    for _ in range(6):
        for i, j in blocks():
            mix[i:j] = sum(np.asarray(s[i:j]) for s in stems) * np.float32(db(gain))
        save(WORK / 'mix.wav', mix, f'aresample=192000,alimiter=limit={db(CEILING):.4f}:level=false:attack=2:release=80')
        loud, peak, span = measure(WORK / 'mix.wav')
        print(f'gain {gain:.2f} dB: {loud} LUFS, true peak {peak} dBTP')
        if abs(loud - TARGET) < .06:
            break
        gain += TARGET - loud
    (WORK / 'gain.json').write_text(json.dumps({'gain': gain}))
    # AAC lifts a single hard sound by a whole decibel now and then: such a spot is turned down for a fifth of a second and encoded again
    for _ in range(6):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(WORK / 'mix.wav'), '-af', 'alimiter=limit=0.84:level=false:attack=1:release=50', '-c:a', 'aac', '-b:a', '256k', str(WORK / 'ton.m4a')], check=True)
        spots = too_loud(WORK / 'ton.m4a')
        if not spots:
            break
        x = load(WORK / 'mix.wav')
        mix[:len(x)] = x[:N]
        for second, over in spots:
            print(f'{second:.1f} s is {over:.2f} dB too loud after encoding, turned down')
            i, j = max(0, int((second - .3) * SR)), min(N, int((second + .3) * SR))
            mix[i:j] *= db(-(over + .3) * np.exp(-((np.arange(i, j) / SR - second) / .1) ** 2)).astype(np.float32)[:, None]
        save(WORK / 'mix.wav', mix)
    else:
        raise SystemExit('ton.m4a stays louder than allowed')
    loud, peak, span = measure(WORK / 'ton.m4a')
    print(f'ton.m4a: {loud} LUFS, true peak {peak} dBTP, range {span} LU')


if __name__ == '__main__':
    steps = sys.argv[4:] or ['music', 'effects', 'master']
    if 'music' in steps:
        VOICE = voice_stem()
        music_step(VOICE)
    if 'effects' in steps:
        effects_step(disk('voice', 'r'))
    if 'master' in steps:
        master_step()
