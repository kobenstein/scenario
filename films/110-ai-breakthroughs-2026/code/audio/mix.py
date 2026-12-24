#!/usr/bin/env python3
"""Film 110, voice V4 · voice, interview clips, music and single sounds to −14 LUFS.

The voice is always on top: the music sits 12 dB below it, steps back by 7 dB while somebody speaks and by another 8 dB under a clip, and nearly stops in the moments
of silence that the text asks for (timing.json, hush). A track that is up to 15 % too short for its part is played slower at the same pitch, never looped.

usage: mix.py WORK_DIR        reads WORK_DIR/vo_only.wav, vo_master.wav, music/<track>.mp3, sfx/<file>.mp3 · writes WORK_DIR/mix.wav and mix.m4a"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1])
RATE = 48000
STEP = RATE // 100  # the envelopes run at 100 values a second
MUSIC, UNDER_VOICE, UNDER_CLIP, HUSH = -12, -7, -8, -15
CROSSFADE = 3.0
TARGET, CEILING = -14.0, 0.84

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


def main():
    voice, everything = load(WORK / 'vo_only.wav')[:size], load(WORK / 'vo_master.wav')[:size]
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
    out = everything + music * duck

    # ── single sounds, never into the next word ──
    for hit in plan['hits']:
        start, end = phrase(hit['phrase'])
        at = (end if hit['at'] == 'end' else start) + hit['delay']
        following = min([w['s'] for w in words if w['s'] > at] + [c['start'] for c in timing['clips'] if c['start'] > at] + [timing['duration']])
        length = min(hit['length'], following - at - 0.04)
        x = load(WORK / 'sfx' / f"{hit['file']}.mp3")
        onset = max(0, int(np.argmax(np.abs(x).max(axis=1) > 0.05 * np.abs(x).max())) - RATE // 200)
        x = x[onset:onset + int(length * RATE)]
        tail = int(min(0.6, length * 0.6) * RATE)
        x[-tail:] *= np.linspace(1, 0, tail)[:, None]
        x *= spoken * gain(hit['rel']) * 3 / (np.abs(x).max() + 1e-9)
        first = int(at * RATE)
        out[first:first + len(x)] += x[:size - first]
        print(f"{hit['file']:14s} {at:7.1f} s  {length:.2f} s  {hit['why']}")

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
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(WORK / 'mix.wav'), '-af', f'alimiter=limit={CEILING}:level=false:attack=1:release=50', '-c:a', 'aac', '-b:a', '256k', str(WORK / 'mix.m4a')], check=True)
    for name in ('mix.wav', 'mix.m4a'):
        now, peak, span = loudness(WORK / name)
        print(f'{name}: {now} LUFS, true peak {peak} dBTP, range {span} LU')


if __name__ == '__main__':
    main()
