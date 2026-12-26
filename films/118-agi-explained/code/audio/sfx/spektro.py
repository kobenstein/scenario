"""Pictures of sounds, to look at what cannot be heard here.   usage: python3 spektro.py OUT.png SOUND.wav[@from-to][=label] ...

Every tile: the wave on top, below it the spectrogram on a logarithmic scale from 40 Hz to 18 kHz, 70 dB deep; lines at 100 Hz, 1 kHz and 10 kHz, a tick every 0.1 s.
A step has to look like a dull blot and not like a line, a chain like many short strokes; a whistle would be one bright horizontal line.
"""
import re
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

SR, LOW, HIGH, DEEP = 48000, 40, 18000, 70
COLOURS = np.array([(6, 6, 20), (40, 20, 84), (120, 34, 112), (204, 62, 82), (248, 146, 52), (252, 232, 150)], float)


def load(path, a=0.0, b=None):
    cut = ['-ss', str(a)] + (['-t', str(b - a)] if b else [])
    raw = subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', path, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)


def tile(x, label, w=380, h=230, top=None):
    """One sound as a picture; top = level that is shown brightest (its own loudest spot if not given)."""
    x = x.sum(axis=1) / 2 if x.ndim > 1 else x
    win, rows = 1024, h - 52
    x = np.r_[np.zeros(win // 2), x, np.zeros(win)]
    at = np.linspace(0, len(x) - win - 1, w).astype(int)
    f, power = LOW * (HIGH / LOW) ** (np.arange(rows + 1) / rows), np.zeros((rows, w))
    for size, a, b in ((4096, LOW, 500), (1024, 500, 3000), (384, 3000, HIGH)):      # long windows for the lows, short ones for the highs
        pad = np.r_[np.zeros(size), x, np.zeros(size)]
        spec = np.abs(np.fft.rfft(np.stack([pad[i + size + win // 2 - size // 2:][:size] for i in at]) * np.hanning(size))) ** 2 / size
        grid = np.fft.rfftfreq(size, 1 / SR)
        for r in np.flatnonzero((f[:-1] >= a) & (f[:-1] < b)):
            i, j = np.searchsorted(grid, (f[r], f[r + 1]))
            power[rows - 1 - r] = spec[:, max(0, min(i, len(grid) - 1)):max(j, i + 1)].mean(axis=1) * f[r]
    level = 10 * np.log10(power + 1e-14)
    level = np.clip((level - (level.max() if top is None else top)) / DEEP + 1, 0, 1) * (len(COLOURS) - 1)
    k = np.minimum(level.astype(int), len(COLOURS) - 2)
    im = Image.new('RGB', (w, h), (16, 16, 26))
    im.paste(Image.fromarray((COLOURS[k] + (COLOURS[k + 1] - COLOURS[k]) * (level - k)[..., None]).astype(np.uint8)), (0, 52))
    d, sec = ImageDraw.Draw(im), len(x) / SR
    peak = np.abs(x).max() + 1e-9
    for c in range(w):
        part = x[int(c * len(x) / w):int((c + 1) * len(x) / w) + 1] / peak
        d.line((c, 34 - 15 * part.max(), c, 34 - 15 * part.min()), fill=(150, 200, 255))
    for hz in (100, 1000, 10000):
        y = 52 + rows - 1 - rows * np.log(hz / LOW) / np.log(HIGH / LOW)
        d.line((0, y, w, y), fill=(90, 90, 120))
    for k in range(int(sec / .1) + 1):
        d.line((int(k * .1 / sec * w), 52, int(k * .1 / sec * w), 56 + 4 * (k % 5 == 0)), fill=(255, 255, 255))
    d.text((3, 1), f'{label}  {sec:.2f} s', fill=(210, 255, 210), font=ImageFont.load_default(13))
    return im


def page(tiles, path, across=4):
    w, h = tiles[0].size
    im = Image.new('RGB', (across * (w + 4), -(-len(tiles) // across) * (h + 4)), (0, 0, 0))
    for k, t in enumerate(tiles):
        im.paste(t, (k % across * (w + 4), k // across * (h + 4)))
    im.save(path)


if __name__ == '__main__':
    out = []
    for given in sys.argv[2:]:
        path, a, b, label = re.fullmatch(r'(.+?)(?:@([\d.]+)-([\d.]+))?(?:=(.+))?', given).groups()
        out.append(tile(load(path, float(a or 0), float(b) if b else None), label or path.rsplit('/', 1)[-1]))
    page(out, sys.argv[1])
