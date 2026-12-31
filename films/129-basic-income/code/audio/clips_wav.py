#!/usr/bin/env python3
"""Film 111 · the sound of the interview clips, cut as in clips_cfg.json: <clips_dir>/<file> -> <out_dir>/<id>.wav (48 kHz, stereo).

'in' and 'out' are seconds in the file; the picture uses the same two numbers. 'mute' lists stretches where somebody else
talks into the clip. They are filled with the clip's own room tone: its quietest 120 ms, repeated without seams.

usage: clips_wav.py <out_dir> <clips_dir>"""
import json
import os
import subprocess
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
OUT, CLIPS = sys.argv[1], sys.argv[2]
RATE = 48000
HOP = RATE // 100
PIECE = int(.12 * RATE)      # length of the room tone sample
FADE = int(.02 * RATE)


def sound(path, start, end):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', f'{start:.3f}', '-to', f'{end:.3f}', '-i', path, '-vn',
                                   '-f', 'f32le', '-ac', '2', '-ar', str(RATE), '-'])
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def room_tone(x, a, b):
    """fill samples a..b of x with room tone; returns its level against the loud parts in dB"""
    energy = np.add.reduceat((x ** 2).mean(1), np.arange(0, len(x) - HOP, HOP)) / HOP
    width = PIECE // HOP
    spots = [j for j in range(len(energy) - width) if (j + width) * HOP <= a - FADE or j * HOP >= b + FADE]
    best = min(spots, key=lambda j: energy[j:j + width].mean())
    level = 10 * np.log10(energy[best:best + width].mean() / np.percentile(energy, 95) + 1e-12)
    piece = x[best * HOP:best * HOP + PIECE]
    up = np.sin(np.linspace(0, np.pi / 2, FADE))[:, None]
    fill = piece.copy()
    while len(fill) < b - a + 2 * FADE:
        fill = np.concatenate([fill[:-FADE], fill[-FADE:] * up[::-1] + piece[:FADE] * up, piece[FADE:]])
    a, b = max(0, a - FADE), min(len(x), b + FADE)
    fill = fill[:b - a]
    if a > 0:
        fill[:FADE] = fill[:FADE] * up + x[a:a + FADE] * up[::-1]
    if b < len(x):
        fill[-FADE:] = fill[-FADE:] * up[::-1] + x[b - FADE:b] * up
    x[a:b] = fill
    return level


os.makedirs(OUT, exist_ok=True)
for name, clip in json.load(open(f'{HERE}/clips_cfg.json', encoding='utf8')).items():
    if clip.get('under'):      # runs under the voice, without its own sound
        continue
    start, end = clip['in'], clip['out']
    x = sound(f"{CLIPS}/{clip['file']}", start, end)
    for a, b in clip.get('mute', []):
        level = room_tone(x, int((a - start) * RATE), int((b - start) * RATE))
        assert level < -20, f'{name}: no room tone, the quietest piece is only {level:.0f} dB under the voice'
        print(f'{name}  {a}-{b} s filled with room tone, {level:.0f} dB under the voice')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(RATE), '-i', '-', '-c:a', 'pcm_s24le',
                    f'{OUT}/{name}.wav'], input=x.tobytes(), check=True)
    print(f'{name}  {len(x) / RATE:.2f} s')
