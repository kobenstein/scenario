"""Is the narrator still understood? Whisper, on this machine, free: hears six places of a mix, once as it is and once like a phone in a tram, and is compared with the spoken words.

usage: python3 verstehen.py SOUND [SOUND ...] [FROM-TO ...]      e.g. the mix, and vo_master.wav as the best that is possible.   FROM-TO: only these seconds of the film, so that one run stays short.
Needs faster-whisper with small.en in its cache.   SHOW=-v prints every word that was heard differently.
"""
import difflib
import os
import re
import sys

import numpy as np

os.environ.setdefault('HF_HUB_OFFLINE', '1')
from faster_whisper import WhisperModel  # noqa: E402

from film import SR, Film, load  # noqa: E402
from klang import db, fast  # noqa: E402

PLACES = ((0, 42.2), (112.3, 150), (195, 222.99), (421.5, 453.3), (703.8, 743.5), (922, 964.2))      # many sounds, close together, one place in every chapter but the fourth; they begin and end in a pause
NUMBERS = dict(zip('zero one two three four five six seven eight nine ten eleven twelve'.split(), map(str, range(13))))


def plain(text):
    return [NUMBERS.get(w, w) for w in re.findall(r"[a-z0-9]+", text.lower().replace('’', '').replace("'", ''))]


def tram(x, rng):
    """A small speaker (300 Hz to 6 kHz) in a noisy place, 3 dB under the voice."""
    n = fast(len(x))
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1)
    small = np.fft.irfft(np.fft.rfft(x, n) / (1 + (300 / f) ** 6) / (1 + (f / 6000) ** 8), n)[:len(x)]
    noise = np.fft.irfft(np.fft.rfft(rng.normal(0, 1, n)) * (f / 300 + 1) ** -.8, n)[:len(x)]
    return small + noise / noise.std() * small.std() * db(-3)


if __name__ == '__main__':
    film, model = Film(), WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
    places = [tuple(map(float, p.split('-'))) for p in sys.argv[1:] if re.fullmatch(r'[\d.]+-[\d.]+', p)] or PLACES
    for path in (p for p in sys.argv[1:] if not re.fullmatch(r'[\d.]+-[\d.]+', p)):
        x = load(path).mean(axis=1).astype(float)
        for kind in ('as it is', 'in a tram'):
            wrong, total, notes = 0, 0, []
            for a, b in places:
                said = plain(' '.join(w['w'] for w in film.words if a <= w['s'] < b))
                y = x[int((a - .3 if a else 0) * SR):int((b + .5) * SR)]
                y = tram(y, np.random.default_rng(7)) if kind == 'in a tram' else y
                y = np.interp(np.arange(int(len(y) / 3)) * 3, np.arange(len(y)), np.convolve(y, np.sinc(np.arange(-24, 25) / 3) * np.hanning(49) / 3, 'same'))
                heard = plain(' '.join(s.text for s in model.transcribe((y / np.abs(y).max() * .8).astype(np.float32), language='en', beam_size=5)[0]))
                steps = [s for s in difflib.SequenceMatcher(None, said, heard, autojunk=False).get_opcodes() if s[0] != 'equal']
                bad = sum(max(q - p, s - r) for _, p, q, r, s in steps)
                wrong, total = wrong + bad, total + len(said)
                notes.append(f'{a:g}: {bad}/{len(said)}')
                if '-v' in os.environ.get('SHOW', ''):
                    print('    ', a, [f"{' '.join(said[p:q])} -> {' '.join(heard[r:s])}" for _, p, q, r, s in steps])
            print(f'{path} {kind}: {100 * (1 - wrong / total):.1f} % of {total} words right   ({" · ".join(notes)})', flush=True)
