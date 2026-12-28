#!/usr/bin/env python3
"""Film 110, voice V4 · voice, interview clips, music and sounds to −14 LUFS.

The voice is always on top: the music sits 12 dB below it, steps back by 7 dB while somebody speaks and by another 8 dB under a clip, and nearly stops in the moments
of silence that the text asks for (timing.json, hush). A track that is up to 15 % too short for its part is played slower at the same pitch, never looped.
The sounds are computed (sfx/): one list per part of the film, sfx/<part>.json, and sfx/accents.json for the parts that have none yet. A list is rendered once and kept in
WORK_DIR/sfx/ until it, an instrument or the timing changes. sfx/bus.py fits every part under the voice.

usage: mix.py WORK_DIR [--only-sounds | --encode]        reads WORK_DIR/vo_only.wav, vo_master.wav, music/<track>.mp3 · writes WORK_DIR/mix.wav, mix.m4a and sfx/report.json
--encode: only turns the finished mix.wav into mix.m4a
--only-sounds: takes voice and music as the last full run left them (WORK_DIR/sfx/music.npy) and works on the sounds alone, for quick tries"""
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
import bus  # noqa: E402
import level  # noqa: E402
import render  # noqa: E402

WORK = Path(sys.argv[1])
RATE = 48000
STEP = RATE // 100  # the envelopes run at 100 values a second
MUSIC, UNDER_VOICE, UNDER_CLIP, HUSH = -12, -7, -8, -15
CROSSFADE = 3.0
TARGET, PEAK, CEILING = -14.0, -1.0, 0.84

timing = json.loads((HERE / 'timing.json').read_text(encoding='utf-8'))
plan = json.loads((HERE / 'sound_plan.json').read_text(encoding='utf-8'))
words = timing['words']
size = int(timing['duration'] * RATE)
gain = lambda db: 10 ** (db / 20)
plain = lambda text: re.sub(r"[^a-z0-9']", '', text.lower())


def phrase(text):
    """(start, end) of the only place where this is said"""
    wanted = [plain(w) for w in text.split()]
    found = [i for i in range(len(words) - len(wanted) + 1) if all(plain(words[i + k]['w']) == w for k, w in enumerate(wanted))]
    if len(found) != 1:
        sys.exit(f'"{text}" is said {len(found)} times')
    return words[found[0]]['s'], words[found[0] + len(wanted) - 1]['e']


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
    level = np.sqrt(np.convolve(power, window, 'same') + 1e-12)
    ride = np.convolve(np.clip(np.median(level[level > 1e-3]) / level, gain(-10), gain(10)), window, 'same')
    return x * np.interp(np.arange(len(x)), np.arange(len(ride)) * STEP, ride)[:, None].astype(np.float32)


def follow(active, rise, fall):
    """0/1 per hundredth of a second → an envelope that opens within `rise` and closes within `fall` seconds"""
    out, value = np.empty(len(active)), 0.0
    up, down = 1 - np.exp(-0.01 / rise), 1 - np.exp(-0.01 / fall)
    for i, target in enumerate(active):
        value += (target - value) * (up if target > value else down)
        out[i] = value
    return out


def marked(spans, before=0.0, after=0.0):
    active = np.zeros(size // STEP + 1)
    for span in spans:
        active[max(0, int((span['start'] - before) * 100)):int((span['end'] + after) * 100)] = 1
    return active


def lists():
    """Every list of sounds in film order. An accent only sounds where no part has a list of its own; each of them is a little list."""
    parts = [json.loads(path.read_text(encoding='utf-8')) for path in (HERE / 'sfx').glob('*.json') if path.stem != 'accents']
    text, accents = level.Text(), json.loads((HERE / 'sfx/accents.json').read_text(encoding='utf-8'))
    for cue in accents['cues']:
        at = text.at(cue['at'])
        if not any(p['from'] - 0.1 <= at < p['to'] for p in parts):
            parts.append({'part': f"accent-{cue['id']}", 'from': round(at - 1, 2), 'to': round(at + 1.5, 2), 'seed': accents['seed'], 'cues': [cue]})
    return sorted(parts, key=lambda p: p['from'])


def rendered(sheet):
    """The finished track of a list, from WORK_DIR/sfx/ if nothing it depends on has changed"""
    code = b''.join((HERE / 'sfx' / name).read_bytes() for name in ('synth.py', 'foley.py', 'kit.py', 'level.py', 'render.py'))
    own = HERE / 'sfx' / f"kit_{sheet['part']}.py"
    key = hashlib.sha256(code + (own.read_bytes() if own.exists() else b'') + level.TIMING.read_bytes() + json.dumps(sheet).encode()).hexdigest()
    kept, facts = WORK / 'sfx' / f"{sheet['part']}.npy", WORK / 'sfx' / f"{sheet['part']}.json"
    if not (kept.exists() and facts.exists() and json.loads(facts.read_text())['key'] == key):
        hits, beds, report = render.render(sheet, level.Text())
        np.save(kept, np.stack([hits, beds]).astype(np.float32))
        facts.write_text(json.dumps({'key': key, 'cues': report}, indent=1))
    return kept, json.loads(facts.read_text())['cues']


def sounds(voice, music):
    """All parts, each fitted under its voice, on the time axis of the film"""
    (WORK / 'sfx').mkdir(exist_ok=True)
    out, sheets, report = np.zeros_like(voice), lists(), {}
    with ProcessPoolExecutor(2) as pool:
        tracks = list(pool.map(rendered, sheets))
    clips, cuts = timing['clips'], [m['studio_time'] for m in timing['midrolls']]
    talk = [w for w in words if w['s'] < 180]
    spoken = float(level.lufs(np.mean([np.sum(level.weighted(voice[int(a * RATE):int(b * RATE)]) ** 2, axis=1).mean() for a, b in bus.runs(talk, [], 0.24) if b - a > 0.5])))
    for sheet, (kept, cues) in zip(sheets, tracks):
        hits, beds = np.load(kept).astype(float)
        first = int(round(sheet['from'] * RATE))
        n = min(len(hits), size - first)
        end = sheet['from'] + n / RATE
        near_words, near_clips = ([x for x in some if x[last] > sheet['from'] - 2 and x[start] < end + 2] for some, start, last in ((words, 's', 'e'), (clips, 'start', 'end')))
        own = bus.fit(sheet['part'], hits[:n], beds[:n], voice[first:first + n].astype(float), spoken - render.VOICE, spoken, near_words, near_clips, [c for c in cuts if c > sheet['from'] + 0.5], sheet['from'], sheet['to'])
        out[first:first + n] += own
        if not sheet['part'].startswith('accent'):
            heard = bus.loudness(level.weighted(own.astype(float))) - spoken
            for cue in cues:
                k = int((cue['time'] - sheet['from']) * 100)
                cue['in_mix'] = round(float(heard[max(0, k):k + max(12, int(100 * cue['length']))].max()), 1)
            report[sheet['part']] = {'cues': cues, 'phrases': bus.margins(own, music[first:first + n], voice[first:first + n], near_words, near_clips, sheet['from'], sheet['to'])}
            table = np.array([p[1:] for p in report[sheet['part']]['phrases']])
            print(f"{sheet['part']:6s} {sheet['from']:7.1f} … {sheet['to']:7.1f} s  {len(cues)} sounds, lowest distance of the voice: sounds {table[:, 0].min():.1f}, loudest single sound {table[:, 3].min():.1f}, "
                  f"with music {table[:, 1].min():.1f}, 1 to 5 kHz {table[:, 2].min():.1f} dB")
            if lost := [c['id'] for c in cues if c['in_mix'] < -35]:
                print('       not to be heard:', ', '.join(lost))
    print('accents:', ', '.join(s['part'][7:] for s in sheets if s['part'].startswith('accent')))
    (WORK / 'sfx' / 'report.json').write_text(json.dumps(report, indent=1))
    return out


def too_loud(path, rate=192000):
    """[(second, dB over the limit)] for every tenth of a second in which the encoded sound goes over PEAK."""
    sound = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(path), '-af', f'aresample={rate}', '-ac', '2', '-f', 'f32le', '-'], stdout=subprocess.PIPE).stdout
    levels = [20 * np.log10(np.abs(np.frombuffer(tenth, np.float32)).max() + 1e-9) for tenth in iter(lambda: sound.read(rate // 10 * 8), b'')]
    return [(i / 10 + 0.05, level - PEAK) for i, level in enumerate(levels) if level > PEAK]


def encode():
    """mix.wav becomes mix.m4a. AAC lifts a single hard sound now and then: such a spot is turned down for a fifth of a second and encoded again."""
    wav, m4a = WORK / 'mix.wav', WORK / 'mix.m4a'
    for _ in range(5):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-af', f'alimiter=limit={CEILING}:level=false:attack=1:release=50', '-c:a', 'aac', '-b:a', '256k', str(m4a)], check=True)
        spots = too_loud(m4a)
        if not spots:
            break
        finished = load(wav)
        for second, over in spots:
            print(f'{second:.1f} s is {over:.2f} dB too loud after encoding, turned down')
            i, j = max(0, int((second - 0.3) * RATE)), min(len(finished), int((second + 0.3) * RATE))
            finished[i:j] *= 10 ** (-(over + 0.3) * np.exp(-((np.arange(i, j) / RATE - second) / 0.1) ** 2) / 20).astype(np.float32)[:, None]
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', str(wav)], input=finished.tobytes(), check=True)
    for name in ('mix.wav', 'mix.m4a'):
        now, peak, span = loudness(WORK / name)
        print(f'{name}: {now} LUFS, true peak {peak} dBTP, range {span} LU')


def main():
    if '--encode' in sys.argv:
        return encode()
    everything = load(WORK / 'vo_master.wav')[:size]
    if '--only-sounds' in sys.argv:
        level.save(WORK / 'sfx' / 'sounds.wav', sounds(everything, np.load(WORK / 'sfx' / 'music.npy', mmap_mode='r')))
        return
    voice = load(WORK / 'vo_only.wav')[:size]
    frames = np.sqrt(np.mean(voice[:size // STEP * STEP].reshape(-1, STEP, 2) ** 2, axis=(1, 2)))
    speaking = np.append((frames > gain(-40)).astype(float), 0)
    spoken = float(np.sqrt(np.mean(frames[speaking[:-1] > 0] ** 2)))  # level of the voice while it speaks
    speaking = np.maximum(speaking, marked(timing['clips']))
    duck = UNDER_VOICE * follow(speaking, 0.12, 0.6) + UNDER_CLIP * follow(marked(timing['clips'], 0.3, 0.2), 0.15, 0.4) + HUSH * follow(marked(timing['hush'], 0.0, -0.35), 0.18, 0.5)
    duck = np.interp(np.arange(size), np.arange(len(duck)) * STEP, 10 ** (duck / 20))[:, None].astype(np.float32)

    # ── music ──
    starts = [max(0.0, phrase(part['from'])[0] - 0.6) if 'from' in part else 0.0 for part in plan['music']]
    music = np.zeros((size, 2), np.float32)
    for i, part in enumerate(plan['music']):
        path = WORK / 'music' / f"{part['track']}.mp3"
        first = int(starts[i] * RATE)
        end = min(size, int((starts[i + 1] + CROSSFADE) * RATE)) if i + 1 < len(starts) else size
        need = end - first
        x = load(path)
        slower = need / len(x)
        if slower > 1.15:
            sys.exit(f"{part['track']} is {slower:.2f} times too short for {part['part']}")
        if slower > 1:
            x = load(path, f'rubberband=tempo={0.995 / slower:.4f}:transients=smooth:window=long')
        x = even(x)[:need]
        x *= spoken * gain(MUSIC) / rms(x)
        fade = min(len(x), int(part.get('fade_in', CROSSFADE) * RATE))
        x[:fade] *= (np.sin(np.linspace(0, np.pi / 2, fade)) ** 2)[:, None]
        if i + 1 < len(starts):
            tail = int(CROSSFADE * RATE)
            x[-tail:] *= (np.cos(np.linspace(0, np.pi / 2, tail)) ** 2)[:, None]
        else:
            away = np.clip((np.arange(len(x)) / RATE + starts[i] - (timing['duration'] - 9)) / 8.4, 0, 1)
            x *= (np.cos(away * np.pi / 2) ** 2)[:, None]
        music[first:first + len(x)] += x.astype(np.float32)
        print(f"{part['track']:4s} {starts[i]:7.1f} … {first / RATE + len(x) / RATE:7.1f} s  {part['part']}" + (f'  slowed by {(slower - 1) * 100:.0f} %' if slower > 1 else ''))
    music *= duck
    out = everything + music

    # ── sounds ──
    (WORK / 'sfx').mkdir(exist_ok=True)
    np.save(WORK / 'sfx' / 'music.npy', music)
    out += sounds(everything, music)

    # ── loudness ──
    raw = WORK / 'premix.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(raw)], input=out.astype(np.float32).tobytes(), check=True)
    lift = TARGET - loudness(raw)[0]
    for _ in range(5):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', f'volume={lift}dB,alimiter=limit={CEILING}:level=false:attack=2:release=60', '-ar', str(RATE), '-c:a', 'pcm_s24le', str(WORK / 'mix.wav')], check=True)
        now, peak, _ = loudness(WORK / 'mix.wav')
        if abs(now - TARGET) < 0.05:
            break
        lift += TARGET - now
    encode()


if __name__ == '__main__':
    main()
