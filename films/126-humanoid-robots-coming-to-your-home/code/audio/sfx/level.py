"""What render.py, all.py, mix.py and check.py share: sound files, loudness as the ear weighs it (ITU-R BS.1770), and the times of the narration."""
import json
import os
import re
import subprocess
from pathlib import Path

import numpy as np

SR = 48000
AUDIO = Path(__file__).resolve().parent.parent
PAUSE = .28          # s: a silence inside a sentence from here on counts as a pause of its own


def good_size(n):
    """Next length that a Fourier transform likes."""
    return min(k * 2 ** max(0, int(np.ceil(np.log2(n / k)))) for k in (1, 3, 5, 9, 15))


def load(path, a=0.0, b=None):
    """A sound file, or the piece from a to b, as 48 kHz stereo"""
    cut = ['-ss', f'{a:.6f}'] + (['-t', f'{b - a:.6f}'] if b else []) if a or b else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', *cut, '-i', str(path), '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2)


def save(path, x, chain='anull', block=30 * SR):
    """Writes in blocks, so x may lie on the disk"""
    out = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', chain, '-ar', str(SR), '-c:a', 'pcm_s24le', str(path)], stdin=subprocess.PIPE)
    for i in range(0, len(x), block):
        out.stdin.write(np.asarray(x[i:i + block], np.float32).tobytes())
    out.stdin.close()
    if out.wait():
        raise SystemExit(f'ffmpeg could not write {path}')


def weighted(x):
    """K weighting: what the ear makes of the level (less bass, more presence)."""
    n = good_size(len(x) + SR // 10)
    z = np.exp(-2j * np.pi * np.fft.rfftfreq(n))
    shelf = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z * z) / (1 - 1.69065929318241 * z + .73248077421585 * z * z)
    low = (1 - 2 * z + z * z) / (1 - 1.99004745483398 * z + .99007225036621 * z * z)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (shelf * low)[:, None], n, axis=0)[:len(x)]


def lufs(power):
    return -.691 + 10 * np.log10(np.maximum(power, 1e-13))


def windows(x, seconds=.1):
    """Mean power of every window of a weighted signal (both channels summed), one value per 10 ms."""
    hop, k = SR // 100, max(1, int(round(seconds * 100)))
    p = np.sum(x[:len(x) // hop * hop] ** 2, axis=1).reshape(-1, hop).mean(axis=1) if len(x) >= hop else np.array([np.mean(np.sum(x ** 2, axis=1))])
    c = np.cumsum(np.r_[0, np.r_[p, np.zeros(k)]])
    return (c[k:] - c[:-k])[:len(p)] / k


class Film:
    """Rows with the end of their last word, spoken phrases, clips, ad breaks. A time is written as text:
    'H.05 -.4' = before the first word of the row · 'H.05 $ .1' = after its last word · 'H.01 froze .1' = from the start of a word · 'H.01 the#1 0' = its second "the".

    A dubbed film: DUB=<timing.json of ../../synchro/place.py> in the environment. Then the sentences are the dubbed ones, and a silence around a row lasts from the earlier to the later of both
    languages. Pictures, tracks, clips and ad breaks stay where they are, and so do single words ('H.01 froze'), because they stand for something in the picture."""

    def __init__(self):
        t = json.loads((AUDIO / 'timing.json').read_text())
        dub = {}
        for w in json.loads(Path(os.environ['DUB']).read_text())['words'] if os.environ.get('DUB') else []:
            dub.setdefault(w['row'], []).append(w)
        self.length, self.words = t['duration'], t['words']
        self.clips = [(c['start'], c['end'], c['id']) for c in t['clips']]
        self.rows, self.sentences, self.phrases = {}, [], []
        rows = json.loads((AUDIO.parent / 'data/rows.json').read_text())
        for row, after in zip(rows, [r['start'] for r in rows[1:]] + [t['end_screen']['start']]):
            said = [w for w in self.words if row['start'] - .02 <= w['s'] < after - .02]
            end = said[-1]['e'] if said else next((b for a, b, _ in self.clips if row['start'] <= a < after), after)
            self.rows[row['id']] = {**row, 'first': row['start'], 'end': end, 'after': after, 'words': said}
            if dub and said:
                said = dub[row['id']]
                self.rows[row['id']].update(first=min(row['start'], said[0]['s']), end=max(end, said[-1]['e']))
            if said:
                self.sentences.append((row['id'], said[0]['s'] if dub else row['start'], said[-1]['e'] if dub else end))
            while said:
                k = next((i + 1 for i, (w, v) in enumerate(zip(said, said[1:])) if v['s'] - w['e'] >= PAUSE), len(said))
                self.phrases.append((row['id'], said[0]['s'], said[k - 1]['e']))
                said = said[k:]
        # the picture cuts where the next row begins, not at studio_time
        self.cuts = [(m['question_end'], min(r['start'] for r in rows if r['start'] > m['question_end'])) for m in t['midrolls']]

    def at(self, text):
        row, *word, dt = text.split()
        row = self.rows[row]
        if not word:
            return row['first'] + float(dt)
        if word[0] == '$':
            return row['end'] + float(dt)
        word, _, nth = word[0].partition('#')
        plain = lambda w: re.sub(r"[^\w'-]", '', w.replace('’', "'")).lower()
        found = [w['s'] for w in row['words'] if plain(w['w']) == plain(word)]
        if len(found) <= int(nth or 0):
            raise SystemExit(f'"{word}" is not spoken in {row["id"]}: {row["text"]}')
        return found[int(nth or 0)] + float(dt)
