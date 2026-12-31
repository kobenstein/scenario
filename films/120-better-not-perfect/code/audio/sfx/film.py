"""What render.py, mix_film.py and pruefen.py share: the times of the film, sound files, loudness."""
import json
import subprocess
from pathlib import Path

import numpy as np

from klang import SR, db, weighted

CODE = Path(__file__).resolve().parents[2]
CUES = Path(__file__).resolve().parent / 'cues.json'
PAUSE = .28         # s: a silence inside a sentence that is long enough for a sound
VOICE = -22.8       # LUFS: median loudness of the narrator's sentences in vo_master.wav, played from both speakers


def load(path, channels=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ar', str(SR), '-ac', str(channels), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, channels)


def lufs(power):
    return -.691 + 10 * np.log10(np.maximum(power, 1e-13))


def windows(x, seconds=.1):
    """Loudness power (weighted, both channels summed) of every window that begins on a hundredth of a second."""
    x = x if x.ndim > 1 else np.stack([x, x], axis=1)
    hop, k = SR // 100, max(1, int(round(100 * seconds)))
    p = np.sum(weighted(x.astype(float)) ** 2, axis=1)
    p = np.r_[p, np.zeros(-len(p) % hop)].reshape(-1, hop).mean(axis=1)
    c = np.cumsum(np.r_[0, p, np.zeros(k)])
    return (c[k:] - c[:-k])[:len(p)] / k


class Film:
    """What is spoken: phrases (sentence id, start, end, last word), sentences split where the narrator pauses. Original clips, hard cuts, length of the film."""

    def __init__(self):
        t, rows = json.loads((CODE / 'audio/timing.json').read_text()), json.loads((CODE / 'data/rows.json').read_text())
        self.length, self.words = t['duration'], t['words']
        self.clips = [(c['start'], c['end']) for c in t['clips']]
        begins = [r['start'] for r in rows]
        self.cuts = [(m['question_end'], next(b for b in begins if b > m['question_end'])) for m in t['midrolls']]      # the picture cuts where the next chapter begins, not at studio_time
        self.end_screen, self.phrases, starts = t['end_screen']['start'], [], [r['start'] for r in rows] + [t['end_screen']['start']]
        for r, a, b in zip(rows, starts, starts[1:]):
            said = [w for w in self.words if a - .02 <= w['s'] < b - .02]
            clip = [c for c in self.clips if a - 1 <= c[0] < b and not said]
            if clip:
                self.phrases.append((r['id'], *clip[0], ''))
            while said:
                k = next((i + 1 for i, (w, v) in enumerate(zip(said, said[1:])) if v['s'] - w['e'] >= PAUSE), len(said))
                self.phrases.append((r['id'], said[0]['s'], said[k - 1]['e'], said[k - 1]['w']))
                said = said[k:]

    def at(self, cue):
        """Second of the film at which a cue begins. after: sentence id, the end of its last word; with `word`: the end of the phrase that ends on this word."""
        if 'film' in cue:
            return cue['film'] + cue['dt']
        if 'cut' in cue:
            return self.cuts[cue['cut'] - 1][1] + cue['dt']
        ends = [(b, w) for name, _, b, w in self.phrases if name == cue['after']]
        return (next(b for b, w in ends if w == cue['word']) if 'word' in cue else ends[-1][0]) + cue['dt']

    def gaps(self, voice):
        """(start, end) of everything between two phrases, by ear: from where the last word has faded to where the next one is heard. voice: mono."""
        hop = SR // 100
        level = np.sqrt(np.convolve(np.mean(voice[:len(voice) // hop * hop].reshape(-1, hop).astype(float) ** 2, axis=1), np.ones(3) / 3, 'same')) > db(-40)
        out = [(0.0, self.phrases[0][1])]
        for (_, _, b, _), (_, a, _, _) in zip(self.phrases, self.phrases[1:]):
            i, j = int(100 * b), int(100 * a)
            while i < j - 8 and level[i:i + 4].any():
                i += 1
            while j > i + 8 and level[j - 4:j].any():
                j -= 1
            out.append((max(b, i / 100), min(a, j / 100)))
        return out + [(self.phrases[-1][2], self.length)]
