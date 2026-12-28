#!/usr/bin/env python3
"""Looks at every sound of a list, since nobody can hear them all again after each change.   usage: python3 check.py hook.json [picture folder] [id ...]

Says so when a sound starts or ends with a step, carries DC, sticks out further than its loudness allows, is hardly there (most of it below 90 Hz or above 9 kHz),
or when two contacts that follow each other are the same. With a folder it draws sheets of spectrograms (60 Hz to 16 kHz, 60 dB) with the level curve above."""
import json
import sys
import zlib
from pathlib import Path

import numpy as np

import render as r
import synth
from level import SR, lufs, weighted, windows


def facts(sheet, cue):
    x = r.sound(sheet, cue)
    n, top = len(x), np.abs(x).max()
    f, power = np.fft.rfftfreq(n, 1 / SR), np.sum(np.abs(np.fft.rfft(weighted(x), axis=0)) ** 2, axis=1)
    share = np.cumsum(power) / power.sum()
    low, middle, high = (float(np.interp(p, share, f)) for p in (.1, .5, .9))
    edge = max(np.abs(x[:2]).max(), np.abs(x[-2:]).max()) / top
    tail = 20 * np.log10(np.abs(x[-SR // 200:]).max() / top + 1e-9)
    crest = 20 * np.log10(top) - lufs(windows(weighted(x)).max())
    notes = []
    if edge > .02:
        notes.append(f'edge {edge:.3f}')
    if tail > -30:
        notes.append(f'ends at {tail:.0f} dB')
    if np.abs(x.mean(axis=0)).max() > .003 * top:
        notes.append('DC')
    if crest > 21:
        notes.append(f'crest {crest:.0f} dB')
    if middle < 90 or low > 9000:
        notes.append(f'middle at {middle:.0f} Hz')
    return x, (low, middle, high), notes


def twins(sheet, cue):
    """Largest likeness (1 = the same wave) of two contacts that follow each other"""
    if 'hits' not in cue or len(r.spread(np.random.default_rng(0), cue['hits'])) < 2:
        return 0.0
    parts, stack = [], synth.stack
    try:
        synth.stack = lambda *layers: parts.append(layers) or stack(*layers)        # look over the shoulder of render.play
        r.play(np.random.default_rng([sheet['seed'], zlib.crc32(cue['id'].encode())]), sheet['part'], cue)
    finally:
        synth.stack = stack
    blows = [x[:SR // 5].sum(axis=1) for _, _, x in parts[-1]]
    like = 0.0
    for a, b in zip(blows, blows[1:]):
        size = 2 ** int(np.ceil(np.log2(len(a) + len(b))))
        both = np.fft.irfft(np.fft.rfft(a, size) * np.conj(np.fft.rfft(b, size)), size)
        like = max(like, float(np.abs(both).max() / np.sqrt(np.sum(a * a) * np.sum(b * b) + 1e-20)))
    return like


def picture(x, label, w=300, h=150):
    from PIL import Image, ImageDraw
    win, mono = 1024, np.pad(x.mean(axis=1), 1024)
    hop = max(48, len(mono) // w)
    frames = np.lib.stride_tricks.sliding_window_view(mono, win)[::hop] * np.hanning(win)
    level = 20 * np.log10(np.abs(np.fft.rfft(frames)) + 1e-9).T
    rows = np.geomspace(16000, 60, h - 40) / (SR / win)
    i = np.minimum(rows.astype(int), level.shape[0] - 2)
    level = level[i] + (level[i + 1] - level[i]) * (rows - i)[:, None]
    grey = np.clip((level - level.max() + 60) / 60, 0, 1)
    img = Image.new('L', (w, h), 0)
    img.paste(Image.fromarray((255 * grey).astype(np.uint8)).resize((w - 4, h - 40)), (0, 40))
    draw = ImageDraw.Draw(img)
    draw.text((3, 2), label, fill=255)
    top = np.abs(mono)[:len(mono) // hop * hop].reshape(-1, hop).max(axis=1)
    for k, v in enumerate(np.interp(np.linspace(0, len(top) - 1, w - 4), np.arange(len(top)), top) / top.max()):
        draw.line([(k, 39), (k, 39 - int(24 * v))], fill=150)
    return img


if __name__ == '__main__':
    sheet = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
    folder, only = Path(sys.argv[2]) if len(sys.argv) > 2 else None, sys.argv[3:]
    images, odd = [], 0
    for cue in sheet['cues']:
        if only and not any(cue['id'].startswith(o) for o in only):
            continue
        x, (low, middle, high), notes = facts(sheet, cue)
        if (like := twins(sheet, cue)) > .97:
            notes.append(f'two contacts are the same ({like:.3f})')
        odd += bool(notes)
        if notes or only:
            print(f"{cue['id']:26}{cue['play']:11}{low:6.0f}{middle:6.0f}{high:7.0f} Hz  {len(x) / SR:5.2f} s  {', '.join(notes)}")
        if folder:
            images.append(picture(x, f"{cue['id']} {cue['play']} {len(x) / SR:.2f}s {middle:.0f}Hz"))
    print(f"{sheet['part']}: {len(sheet['cues'])} sounds, {odd} with a remark")
    if folder:
        from PIL import Image
        folder.mkdir(parents=True, exist_ok=True)
        for page in range(0, len(images), 40):
            some = images[page:page + 40]
            whole = Image.new('L', (5 * 304, (len(some) + 4) // 5 * 154), 60)
            for k, img in enumerate(some):
                whole.paste(img, (k % 5 * 304, k // 5 * 154))
            whole.save(folder / f"{sheet['part']}-{page // 40 + 1}.png")
