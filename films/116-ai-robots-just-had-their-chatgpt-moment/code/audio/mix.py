#!/usr/bin/env python3
"""Film 116 · voice, interview clips, music and sounds to -14 LUFS (pattern: film 110).

The voice is always on top: the music sits 12 dB below it and steps back by another 7 dB while somebody speaks. Under the five interview clips there is silence, neither music nor sounds.
Before each of the five ad breaks the music rings out after the last word, and it begins anew with the new picture. Which track plays where, and from which of its seconds, stands in sound_plan.json.
The sounds are computed (sfx/): one list per part of the film, sfx/<part>.json. Every list that lies there is taken, whoever wrote it; one that is missing or broken is reported and the mix runs without
it (or with its last good track). A list is rendered once and kept in WORK_DIR/sfx/ until it, its instruments or the word times change. sfx/bus.py fits every part under the voice.

usage: mix.py WORK_DIR [--material DIR] [--only-sounds]
  DIR (default WORK_DIR) holds vo_master and vo_only as .wav or .m4a and music/<track>.mp3 · writes WORK_DIR/mix.wav, mix.m4a and sfx/report.json
  --only-sounds: takes voice and music as the last full run left them and works on the sounds alone, for quick tries"""
import hashlib
import json
import re
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / 'sfx'))
sys.dont_write_bytecode = True
import bus  # noqa: E402
import level  # noqa: E402
import render  # noqa: E402

WORK = Path(sys.argv[1])
MATERIAL = Path(sys.argv[sys.argv.index('--material') + 1]) if '--material' in sys.argv else WORK
RATE = 48000
STEP = RATE // 100              # the envelopes run at 100 values a second
MUSIC, UNDER_VOICE = -12, -7    # dB against the voice
MUSIC_CLEAR, MIDDLE_CLEAR = 14.0, 15.0      # dB between every phrase and the music under it: over all, and between 1 and 5 kHz, where speech is understood
CROSSFADE = 3.0                 # from chapter to chapter
TARGET, PEAK = -14.0, -1.0      # LUFS, dBTP (measured in the coded m4a)

timing = json.loads((HERE / 'timing.json').read_text(encoding='utf-8'))
plan = json.loads((HERE / 'sound_plan.json').read_text(encoding='utf-8'))
words, clips = timing['words'], timing['clips']
size = int(round(timing['duration'] * RATE))
gain = lambda db: 10 ** (db / 20)
plain = lambda text: re.sub(r"[^a-z0-9']", '', text.lower())


def phrase(text):
    """second at which this is said; it must be said only once"""
    wanted = [plain(w) for w in text.split()]
    found = [i for i in range(len(words) - len(wanted) + 1) if all(plain(words[i + k]['w']) == w for k, w in enumerate(wanted))]
    if len(found) != 1:
        sys.exit(f'"{text}" is said {len(found)} times')
    return words[found[0]]['s']


def material(name):
    for path in (MATERIAL / f'{name}.wav', MATERIAL / f'{name}.m4a'):
        if path.exists():
            x = load(path)[:size]
            return np.pad(x, ((0, size - len(x)), (0, 0)))
    sys.exit(f'{name}.wav or .m4a is missing in {MATERIAL}')


def load(path, effect=None):
    command = ['ffmpeg', '-v', 'error', '-i', str(path), *(['-af', effect] if effect else []), '-f', 'f32le', '-ac', '2', '-ar', str(RATE), '-']
    return np.frombuffer(subprocess.check_output(command), np.float32).reshape(-1, 2).copy()


def loudness(path):
    report = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    report = report[report.rindex('Summary:'):]
    return [float(re.search(pattern, report).group(1)) for pattern in (r'I:\s+(-?[\d.]+) LUFS', r'Peak:\s+(-?[\d.]+) dBFS', r'LRA:\s+([\d.]+) LU')]


def rms(x):
    return np.sqrt(np.mean(x ** 2)) + 1e-9


def even(x, seconds=2.5):
    """a track at one level: the gain follows the loudness slowly, at most 10 dB up or down"""
    power = np.add.reduceat(np.mean(x ** 2, axis=1), np.arange(0, len(x), STEP)) / STEP
    window = np.ones(int(seconds * 100)) / int(seconds * 100)
    now = np.sqrt(np.convolve(power, window, 'same') + 1e-12)
    ride = np.convolve(np.clip(np.median(now[now > 1e-3]) / now, gain(-10), gain(10)), window, 'same')
    return x * np.interp(np.arange(len(x)), np.arange(len(ride)) * STEP, ride)[:, None].astype(np.float32)


def follow(active, rise, fall):
    """0/1 per hundredth of a second -> an envelope that opens within `rise` and closes within `fall` seconds"""
    out, value = np.empty(len(active)), 0.0
    up, down = 1 - np.exp(-0.01 / rise), 1 - np.exp(-0.01 / fall)
    for i, target in enumerate(active):
        value += (target - value) * (up if target > value else down)
        out[i] = value
    return out


# ── music ──

def border(name, leaving):
    """(second, length of the fade) for one end of a piece of music: "start", "end", "end screen", "clip C3", "break 2" or a phrase that is spoken there (a new chapter)"""
    if name == 'start':
        return 0.0, .02
    if name == 'end':
        return timing['duration'] - .6, 8.0
    kind, _, which = name.partition(' ')
    if kind == 'clip':
        clip = next(c for c in clips if c['id'] == which)
        return (clip['start'] - .03, .55) if leaving else (clip['end'] + .10, .60)
    if kind == 'break' and which.isdigit():
        cut = timing['midrolls'][int(which) - 1]
        last = max(w['e'] for w in words if w['e'] <= cut['studio_time'])
        return (cut['studio_time'] - .02, cut['studio_time'] - .02 - (last - .12)) if leaving else (cut['studio_time'], .05)
    at = timing['end_screen']['start'] - 1.0 if name == 'end screen' else phrase(name) - .8
    return (at + CROSSFADE, CROSSFADE) if leaving else (at, CROSSFADE)


def play_music(spoken):
    music, tracks = np.zeros((size, 2), np.float32), {}
    for part in plan['music']['pieces']:
        name, slower = part['track'], part.get('slower', 1.0)
        first, rise = border(part['from'], False)
        last, drop = border(part['to'], True)
        if (name, slower) not in tracks:
            tracks = {k: v for k, v in tracks.items() if k[0] == name}      # keep only what may come again right away
            tracks[name, slower] = even(load(MATERIAL / 'music' / f'{name}.mp3', f'rubberband=tempo={1 / slower:.4f}:transients=smooth:window=long' if slower != 1 else None))
        x = tracks[name, slower]
        i, n, k = int(first * RATE), int((last - first) * RATE), int(part['at'] * slower * RATE)
        if k + n > len(x):
            sys.exit(f"{name} from {part['at']} s is {(k + n - len(x)) / RATE:.1f} s too short for {part['from']} -> {part['to']}")
        x = x[k:k + n] * (spoken * gain(MUSIC) / rms(x[k:k + n]))
        t = np.arange(n) / RATE
        x *= (np.sin(np.clip(t / rise, 0, 1) * np.pi / 2) ** 2 * np.sin(np.clip((n / RATE - t) / drop, 0, 1) * np.pi / 2) ** 2)[:, None].astype(np.float32)
        music[i:i + n] += x
        print(f"{name} {first:7.2f} … {last:7.2f} s  from its second {part['at']:5.1f}" + (f', slowed by {(slower - 1) * 100:.0f} %' if slower != 1 else '') + f"  {part['from']} -> {part['to']}")
    return music


def give_way(music, voice):
    """Where a swell of the music comes too close to a phrase it is lowered, first as a whole, then between 1 and 5 kHz alone. The curve moves within a quarter of a second."""
    count = size // STEP
    whole, middle = np.zeros(count), np.zeros(count)
    block, pad = 60 * 100, 200                                 # in hundredths of a second
    parts = [(max(0, a - pad), a, min(count, a + block), min(count, a + block + pad)) for a in range(0, count, block)]
    power = lambda x: np.sum(x[:len(x) // STEP * STEP] ** 2, axis=1).reshape(-1, STEP).mean(axis=1)
    loud = np.zeros((4, count))
    for p, a, b, q in parts:
        for i, x in enumerate((voice, music)):
            x = x[p * STEP:q * STEP].astype(float)
            for j, own in enumerate((x, level.presence(x))):
                loud[2 * i + j, a:b] = power(level.weighted(own))[a - p:b - p]
    for start, end in bus.runs(words, [], .24):
        i, j = int(start * 100), max(int(start * 100) + 5, int(end * 100))
        voice_all, voice_mid, music_all, music_mid = 10 * np.log10(loud[:, i:j].mean(axis=1) + 1e-12)
        whole[i:j] = min(0, voice_all - MUSIC_CLEAR - music_all)
        middle[i:j] = min(0, voice_mid - MIDDLE_CLEAR - music_mid - whole[i])
    print(f'music lowered further: as a whole up to {-whole.min():.1f} dB, between 1 and 5 kHz up to {-middle.min():.1f} dB')
    whole, middle = bus.smooth(whole, 25), bus.smooth(middle, 25)
    out = np.zeros_like(music)
    for p, a, b, q in parts:
        x = music[p * STEP:q * STEP].astype(float)
        x = (x - level.presence(x) * (1 - bus.curve(gain(middle[p:q]), len(x)))) * bus.curve(gain(whole[p:q]), len(x))
        out[a * STEP:b * STEP] = x[(a - p) * STEP:(b - p) * STEP]
    return out


# ── sounds ──

def lists():
    """Every list of sounds in film order. What cannot be read is reported and left out."""
    parts = []
    for path in sorted((HERE / 'sfx').glob('*.json')):
        try:
            sheet = json.loads(path.read_text(encoding='utf-8'))
            if 'cues' in sheet and sheet['part'] == path.stem and sheet['from'] < sheet['to']:
                parts.append(sheet)
            else:
                print(f'       {path.name} is no list of sounds, left out')
        except (ValueError, KeyError, TypeError) as error:
            print(f'       {path.name} cannot be read ({error}), left out')
    parts.sort(key=lambda p: p['from'])
    reached = 0.0
    for p in parts + [{'part': 'end', 'from': timing['duration']}]:
        if p['from'] > reached + .05:
            print(f"       no list of sounds for {reached:.1f} … {p['from']:.1f} s")
        reached = max(reached, p.get('to', 0))
    return parts


def instruments(part):
    """All files that the sounds of a part may depend on: the shared ones and its own kit with every kit it takes over"""
    names, open_ = ['synth.py', 'foley.py', 'kit.py', 'level.py', 'render.py'], [f'kit_{part}.py']
    while open_:
        name = open_.pop()
        if name not in names and (HERE / 'sfx' / name).exists():
            names.append(name)
            open_ += [f'{k}.py' for k in re.findall(r'^\s*(?:from|import)\s+(kit_\w+)', (HERE / 'sfx' / name).read_text(encoding='utf-8'), re.M)]
    return [HERE / 'sfx' / name for name in names]


def rendered(sheet):
    """(finished track of a list, its report, message), from WORK_DIR/sfx/ if nothing it depends on has changed"""
    key = hashlib.sha256(b''.join(p.read_bytes() for p in instruments(sheet['part'])) + level.TIMING.read_bytes() + json.dumps(sheet).encode()).hexdigest()
    kept, facts = WORK / 'sfx' / f"{sheet['part']}.npy", WORK / 'sfx' / f"{sheet['part']}.json"
    old = json.loads(facts.read_text()) if kept.exists() and facts.exists() else None
    if old and old['key'] == key:
        return kept, old['cues'], None
    try:
        hits, beds, report = render.render(sheet, level.Text())
    except Exception as error:      # another part may be in the middle of being written: the mix goes on without it
        return (kept, old['cues'], f'{error} · its last good track is used') if old and old.get('span') == [sheet['from'], sheet['to']] else (None, [], f'{error} · left out')
    np.save(kept, np.stack([hits, beds]).astype(np.float32))
    facts.write_text(json.dumps({'key': key, 'span': [sheet['from'], sheet['to']], 'cues': report}, indent=1))
    return kept, report, None


def sounds(voice, music):
    """All parts, each fitted under its voice, on the time axis of the film"""
    out, sheets, report = np.zeros_like(voice), lists(), {}
    with ProcessPoolExecutor(2) as pool:
        tracks = list(pool.map(rendered, sheets))
    cuts = [m['studio_time'] for m in timing['midrolls']]
    talk = [w for w in words if w['s'] < 180]
    spoken = float(level.lufs(np.mean([np.sum(level.weighted(voice[int(a * RATE):int(b * RATE)]) ** 2, axis=1).mean() for a, b in bus.runs(talk, [], 0.24) if b - a > 0.5])))
    for sheet, (kept, cues, trouble) in zip(sheets, tracks):
        if trouble:
            print(f"{sheet['part']:5s} {trouble}")
        if kept is None:
            continue
        hits, beds = np.load(kept).astype(float)
        first = int(round(sheet['from'] * RATE))
        n = min(len(hits), size - first)
        end = sheet['from'] + n / RATE
        near_words, near_clips = ([x for x in some if x[last] > sheet['from'] - 2 and x[start] < end + 2] for some, start, last in ((words, 's', 'e'), (clips, 'start', 'end')))
        own = bus.fit(sheet['part'], hits[:n], beds[:n], voice[first:first + n].astype(float), spoken - render.VOICE, spoken, near_words, near_clips, [c for c in cuts if c > sheet['from'] + 0.5], sheet['from'], sheet['to'])
        out[first:first + n] += own
        heard = bus.loudness(level.weighted(own.astype(float))) - spoken
        for cue in cues:
            k = int((cue['time'] - sheet['from']) * 100)
            cue['in_mix'] = round(float(heard[max(0, k):k + max(12, int(100 * cue['length']))].max()), 1)
        report[sheet['part']] = {'cues': cues, 'phrases': bus.margins(own, music[first:first + n], voice[first:first + n], near_words, near_clips, sheet['from'], sheet['to'])}
        table = np.array([p[1:] for p in report[sheet['part']]['phrases']])
        print(f"{sheet['part']:5s} {sheet['from']:7.1f} … {sheet['to']:7.1f} s  {len(cues):3d} sounds, lowest distance of the voice: sounds {table[:, 0].min():.1f}, loudest single sound {table[:, 3].min():.1f}, "
              f"with music {table[:, 1].min():.1f}, 1 to 5 kHz {table[:, 2].min():.1f} dB; median with music {np.median(table[:, 1]):.1f} dB")
        if lost := [c['id'] for c in cues if c['in_mix'] < -35]:
            print('       not to be heard:', ', '.join(lost))
    (WORK / 'sfx' / 'report.json').write_text(json.dumps(report, indent=1))
    return out


def master(raw):
    """Gain and a fast limiter until the wav stands at TARGET and the coded m4a stays under PEAK"""
    for ceiling in (.81, .79, .77):
        lift = TARGET - loudness(raw)[0]
        for _ in range(6):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', f'volume={lift}dB,alimiter=limit={ceiling}:level=false:attack=2:release=60:latency=1', '-ar', str(RATE), '-c:a', 'pcm_s24le', str(WORK / 'mix.wav')], check=True)
            now = loudness(WORK / 'mix.wav')[0]
            if abs(now - TARGET) < 0.05:
                break
            lift += TARGET - now
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(WORK / 'mix.wav'), '-af', f'alimiter=limit={ceiling}:level=false:attack=1:release=50:latency=1', '-c:a', 'aac', '-b:a', '256k', str(WORK / 'mix.m4a')], check=True)
        print(f'limiter at {ceiling}, gain {lift:.1f} dB')
        if loudness(WORK / 'mix.m4a')[1] <= PEAK - .1:
            break
    for name in ('mix.wav', 'mix.m4a'):
        now, peak, span = loudness(WORK / name)
        print(f'{name}: {now} LUFS, true peak {peak} dBTP, range {span} LU, {len(load(WORK / name)) / RATE:.2f} s (film {timing["duration"]} s)')


def main():
    (WORK / 'sfx').mkdir(parents=True, exist_ok=True)
    everything = material('vo_master')
    if '--only-sounds' in sys.argv:
        level.save(WORK / 'sfx' / 'sounds.wav', sounds(everything, np.load(WORK / 'sfx' / 'music.npy', mmap_mode='r')))
        return
    voice = material('vo_only')
    frames = np.sqrt(np.mean(voice[:size // STEP * STEP].reshape(-1, STEP, 2) ** 2, axis=(1, 2)))
    del voice
    speaking = np.append((frames > gain(-40)).astype(float), 0)
    spoken = float(np.sqrt(np.mean(frames[speaking[:-1] > 0] ** 2)))  # level of the voice while it speaks
    duck = follow(speaking, 0.12, 0.6)
    duck = np.interp(np.arange(size), np.arange(len(duck)) * STEP, 10 ** (UNDER_VOICE * duck / 20))[:, None].astype(np.float32)
    music = give_way(play_music(spoken) * duck, everything)
    del duck
    np.save(WORK / 'sfx' / 'music.npy', music)
    out = everything + music + sounds(everything, music)
    raw = WORK / 'premix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(raw)], input=out.astype(np.float32).tobytes(), check=True)
    del everything, music, out
    master(raw)
    raw.unlink()


if __name__ == '__main__':
    main()
