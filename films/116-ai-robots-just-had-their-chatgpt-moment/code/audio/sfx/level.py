"""Files, loudness (ITU-R BS.1770 weighting) and the anchors in the spoken text, shared by render.py, mix.py and check.py."""
import json
import re
import subprocess
from pathlib import Path

import numpy as np

SR = 48000
TIMING = Path(__file__).resolve().parent.parent / 'timing.json'


def good_size(n):
    """Next length that a Fourier transform likes."""
    return min(k * 2 ** max(0, int(np.ceil(np.log2(n / k)))) for k in (1, 3, 5, 9, 15))


def load(path, start=0.0, seconds=None):
    cut = ['-ss', str(start), *(['-t', str(seconds)] if seconds else [])]
    raw = subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', str(path), '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)


def save(path, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', str(path)], input=x.astype(np.float32).tobytes(), check=True)


def shaped(x, response):
    """x through a filter given as gain over frequency (Hz), without delay."""
    n = good_size(len(x) + SR // 10)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * response(np.fft.rfftfreq(n, 1 / SR)).reshape((-1,) + (1,) * (x.ndim - 1)), n, axis=0)[:len(x)]


def weighted(x):
    """K weighting: what the ear makes of the level (less bass, more presence)."""
    def ear(f):
        z = np.exp(-2j * np.pi * f / SR)
        shelf = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z * z) / (1 - 1.69065929318241 * z + .73248077421585 * z * z)
        return shelf * (1 - 2 * z + z * z) / (1 - 1.99004745483398 * z + .99007225036621 * z * z)
    return shaped(x, ear)


def presence(x):
    """The part between 1 and 5 kHz, where speech is understood."""
    return shaped(x, lambda f: np.clip(1 + 4 * (np.log2(5) / 2 - np.abs(np.log2(np.maximum(f, 1) / 5 ** .5 / 1000))), 0, 1))


def lufs(power):
    return -.691 + 10 * np.log10(np.maximum(power, 1e-12))


def windows(x, seconds=.1):
    """Mean power of every window of a weighted signal (both channels summed), one value per 10 ms."""
    hop, k = SR // 100, max(1, int(round(seconds * 100)))
    p = np.sum(x[:len(x) // hop * hop] ** 2, axis=1).reshape(-1, hop).mean(axis=1) if len(x) >= hop else np.array([np.mean(np.sum(x ** 2, axis=1))])
    c = np.cumsum(np.r_[0, np.r_[p, np.zeros(k)]])
    return (c[k:] - c[:-k])[:len(p)] / k


def plain(word):
    return re.sub(r"[^\w'-]", '', word.replace('’', "'")).lower()


class Text:
    """Moments of the film: a number is a second, 'crinkly@12.9' the start of that spoken word next to 12.9 s, 'crinkly@12.9+0.05' a little later,
    'file.<@29.6+0.1' counts from the end of the word. A word hangs on the voice, so it follows when the voice moves."""

    def __init__(self):
        self.timing = json.loads(TIMING.read_text(encoding='utf-8'))
        self.words = self.timing['words']

    def at(self, moment):
        if not isinstance(moment, str):
            return float(moment)
        word, near, later = re.fullmatch(r'(.+?)@([\d.]+)([+-][\d.]+)?', moment).groups()
        end = word.endswith('<')
        found = [w for w in self.words if plain(w['w']) == plain(word) and abs(w['s'] - float(near)) < 1.5]
        if not found:
            raise ValueError(f'"{word}" is not said around {near} s')
        w = min(found, key=lambda w: abs(w['s'] - float(near)))
        return w['e' if end else 's'] + float(later or 0)
