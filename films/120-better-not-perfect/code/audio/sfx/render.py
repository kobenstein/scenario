"""Cue list -> sounds.   usage: python3 render.py DIR [id or chapter ...]   (chapter: @H, @1 .. @6, @S. DIR gets one <id>.npy per cue, 48 kHz stereo, and report.json)

Every cue is computed by its recipe (chapter.function in rez_*.py) with a random generator of its own, cleaned (nothing below 25 Hz, no edge that clicks, no crackle
that sticks out more than CREST dB) and brought to its level: its loudest 100 ms before the next sentence begins lie `db` under or over the voice.
What the mix still does: it keeps every sound out of the sentences and out of the original clips.
"""
import importlib
import json
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np

from film import CUES, SR, VOICE, Film, lufs, windows
from klang import db, fast

CREST = 20


def clean(x):
    n, k = len(x), fast(len(x) + SR // 5)
    f = np.maximum(np.fft.rfftfreq(k, 1 / SR), 1e-3)
    x = np.fft.irfft(np.fft.rfft(x, k, axis=0) / (1 + (25 / f) ** 6)[:, None], k, axis=0)[:n]
    up, down = 24, min(n // 3, int(.03 * SR))
    x[:up] *= np.sin(np.linspace(0, np.pi / 2, up))[:, None] ** 2
    x[-down:] *= np.cos(np.linspace(0, np.pi / 2, down))[:, None] ** 2
    return x


def tamed(x, top):
    """Peaks above `top` are turned down for a millisecond and a half, smoothly."""
    reach, dip = 72, np.hanning(145)
    for _ in range(3):
        peak = np.abs(x).max(axis=1)
        over = np.flatnonzero(peak > top)
        if not len(over):
            break
        gain = np.ones(len(x) + 2 * reach)
        for i in over:
            if peak[i] == peak[max(0, i - 20):i + 21].max():
                gain[i:i + 145] = np.minimum(gain[i:i + 145], 1 - (1 - .98 * top / peak[i]) * dip)
        x = x * gain[reach:-reach, None]
    return np.clip(x, -1.05 * top, 1.05 * top)


def make(job):
    cue, seed, at, until, folder = job
    chapter, name = cue['recipe'].split('.')
    rng = np.random.default_rng([seed, zlib.crc32(cue['id'].encode())])
    x = clean(getattr(importlib.import_module('rez_' + chapter), name)(rng))
    free = max(12, int(100 * (until - at)))           # hundredths of a second before somebody speaks again
    for _ in range(2):
        w = windows(x)[:free - 9]
        x = x * db(VOICE + cue['db'] - lufs(w.max()))
        x = tamed(x, db(VOICE + cue['db'] + CREST))
    np.save(Path(folder) / f"{cue['id']}.npy", x.astype(np.float32))
    return {'id': cue['id'], 'recipe': cue['recipe'], 'at': round(at, 3), 'length': round(len(x) / SR, 2), 'loudest_at': round(at + .01 * int(w.argmax()) + .05, 2), 'db': cue['db'],
            'peak': round(float(20 * np.log10(np.abs(x).max())), 1), 'free_until': round(until, 2)}


if __name__ == '__main__':
    sheet, film, folder = json.loads(CUES.read_text()), Film(), Path(sys.argv[1])
    folder.mkdir(parents=True, exist_ok=True)
    starts = [a for _, a, _, _ in film.phrases] + [film.length]
    wanted = lambda c: len(sys.argv) < 3 or c['id'] in sys.argv[2:] or '@' + c['recipe'].split('.')[0] in sys.argv[2:]
    jobs = [(c, sheet['seed'], film.at(c), next(a for a in starts if a > film.at(c) + .1), folder) for c in sheet['cues'] if wanted(c)]
    with ProcessPoolExecutor(1) as pool:
        report = list(pool.map(make, jobs, chunksize=4))
    old = folder / 'report.json'
    if len(sys.argv) > 2 and old.exists():
        new = {r['id']: r for r in report}
        known = {r['id']: r for r in json.loads(old.read_text())}
        report = [{**known, **new}[c['id']] for c in sheet['cues'] if c['id'] in {**known, **new}]
    old.write_text(json.dumps(report, indent=1))
    print(len(jobs), 'sounds computed')
