"""Files, loudness (ITU-R BS.1770 weighting) and the anchors in the spoken text, shared by render.py and mix_hook.py."""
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


def load(path, seconds=None):
    cut = ['-t', str(seconds)] if seconds else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', str(path), '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float)


def save(path, x, chain='anull'):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', chain, '-ar', str(SR), '-c:a', 'pcm_s24le', str(path)],
                   input=x.astype(np.float32).tobytes(), check=True)


def weighted(x):
    """K weighting: what the ear makes of the level (less bass, more presence)."""
    n = good_size(len(x) + SR // 10)
    z = np.exp(-2j * np.pi * np.fft.rfftfreq(n))
    shelf = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z * z) / (1 - 1.69065929318241 * z + .73248077421585 * z * z)
    low = (1 - 2 * z + z * z) / (1 - 1.99004745483398 * z + .99007225036621 * z * z)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (shelf * low)[:, None], n, axis=0)[:len(x)]


def lufs(power):
    return -.691 + 10 * np.log10(np.maximum(power, 1e-12))


def windows(x, seconds=.1):
    """Mean power of every window of a weighted signal (both channels summed), one value per 10 ms."""
    hop, k = SR // 100, max(1, int(round(seconds * 100)))
    p = np.sum(x[:len(x) // hop * hop] ** 2, axis=1).reshape(-1, hop).mean(axis=1) if len(x) >= hop else np.array([np.mean(np.sum(x ** 2, axis=1))])
    c = np.cumsum(np.r_[0, np.r_[p, np.zeros(k)]])
    return (c[k:] - c[:-k])[:len(p)] / k


class Text:
    """Times of the narration, by sentence id or by spoken word."""

    def __init__(self):
        t = json.loads(TIMING.read_text())
        self.lines, self.words = {l['id']: l for l in t['lines']}, t['words']

    def at(self, cue):
        """{'at': 'H.05'} or {'word': 'barely', 'line': 'H.01', 'nth': 0}, both with 'dt' in seconds. Short: {'on': 'H.05 -.4'}, {'on': 'H.01 barely .1'}, {'on': 'H.01 the#1 .1'} = the second "the"."""
        if 'on' in cue:
            line, *word, dt = cue['on'].split()
            word, _, nth = word[0].partition('#') if word else ('', '', '')
            return self.at({'word': word, 'line': line, 'nth': int(nth or 0), 'dt': float(dt)} if word else {'at': line, 'dt': float(dt)})
        if 'at' in cue:
            return self.lines[cue['at']]['start'] + cue.get('dt', 0)
        plain = lambda w: re.sub(r"[^\w'-]", '', w.replace('’', "'")).lower()
        found = [w['s'] for w in self.words if w['line'] == cue['line'] and plain(w['w']) == plain(cue['word'])]
        return found[cue.get('nth', 0)] + cue.get('dt', 0)
