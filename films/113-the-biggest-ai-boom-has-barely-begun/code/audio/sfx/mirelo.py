"""The same hook with sounds made by Mirelo.   usage: python3 mirelo.py mirelo.json hook.json out.wav [report.json]

  bed      one Mirelo track made from the silent picture (video to audio): it knows the movement, but not the frame of a hit.
           It steps back by "yield" dB around every accent, otherwise two hits are heard a few frames apart
  accents  single Mirelo sounds from the library, set on the frame. Moment, hits, place in the stereo picture and level come from the cue
           of the same id in hook.json, so both versions of the hook follow the same picture
             take   [from, length] in s, default: from the first loud moment to the end
             db     added to the level of the cue · pitch  1 = as recorded · each  one sound per hit of the cue · hit  only this hit of the cue
"""
import json
import sys
import zlib
from pathlib import Path

import numpy as np

from level import SR, Text, load, lufs, save, weighted, windows
from render import VOICE, spread, tidy

LIBRARY = Path('/mnt/project-files/scenario/sfx-bibliothek')
LEAD = .004          # s of the sound that stay in front of its first loud moment


def first_loud(x):
    """Start of the first 5 ms that come within 20 dB of the loudest."""
    level = np.sqrt(np.mean(x[:len(x) // 240 * 240].reshape(-1, 480) ** 2, axis=1))
    return 240 * int(np.argmax(level > .1 * level.max()))


def sample(entry, pitch):
    x = load(LIBRARY / f"{entry['file']}.mp3")
    start, length = entry.get('take', [None, None])
    i = int(start * SR) if start is not None else max(0, first_loud(x) - int(LEAD * SR))
    x = x[i:i + int(length * SR)] if length else x[i:]
    if pitch != 1:
        at = np.arange(0, len(x) - 1, pitch)
        x = np.stack([np.interp(at, np.arange(len(x)), side) for side in x.T], axis=1)
    return x


def placed(x, pan):
    """Balance: the far side gets quieter and takes over none of the near one."""
    return x * np.array([np.cos(max(0, pan) * np.pi / 2), np.cos(max(0, -pan) * np.pi / 2)])


def accent(rng, entry, cue):
    """[(seconds after the anchor, sound)] of one entry."""
    hits = spread(rng, cue['hits']) if 'hits' in cue else np.zeros(1)
    if 'hit' in entry:
        hits = hits[[entry['hit']]]
    elif not entry.get('each'):
        hits = hits[:1]
    pan = cue.get('pan') or 0
    ends = pan if isinstance(pan, list) else (pan, pan)
    for k, at in enumerate(hits):
        u = k / max(1, len(hits) - 1)
        many = len(hits) > 1
        pitch = entry.get('pitch', 1) * (2 ** (rng.normal(0, .6) / 12) if many else 1)
        x = tidy(sample(entry, pitch), (.001, entry.get('out', .08)))
        level = VOICE + cue['db'] + entry.get('db', 0) + (rng.normal(0, 1) if many else 0)
        x = x * 10 ** ((level - lufs(windows(weighted(x)).max())) / 20)
        yield at, placed(x, .8 * (ends[0] + (ends[1] - ends[0]) * (u if many else .5)))


def build(sheet, cues, text):
    n = int(round(sheet['length'] * SR))
    bed = load(sheet['bed']['file'], sheet['length'])
    bed = np.pad(bed, ((0, max(0, n - len(bed))), (0, 0)))[:n]
    bed *= 10 ** ((VOICE + sheet['bed']['db'] - np.percentile(lufs(windows(weighted(bed))), 95)) / 20)
    out, dip, report = np.zeros((n, 2)), np.zeros(n // (SR // 100) + 1), []
    for entry in sheet['accents']:
        cue = cues[entry['cue']]
        rng = np.random.default_rng([sheet['seed'], zlib.crc32((entry['cue'] + entry['file']).encode())])
        for at, x in accent(rng, entry, cue):
            i = int(round((text.at(cue) + at + entry.get('dt', 0)) * SR))
            a, b = max(0, -i), min(len(x), n - i)
            if b > a:
                out[i + a:i + b] += x[a:b]
            dip[max(0, 100 * i // SR - 12):100 * i // SR + 22] = 1
            report.append({'cue': entry['cue'], 'file': entry['file'], 'time': round(i / SR, 3), 'length': round(len(x) / SR, 2)})
    dip = np.convolve(np.pad(dip, 6, 'edge'), np.hanning(13) / np.hanning(13).sum(), 'valid')
    out += bed * 10 ** (-sheet['bed']['yield'] / 20 * np.interp(np.arange(n) / SR, np.arange(len(dip)) / 100, dip))[:, None]
    return tidy(out, (.002, .03)), report


if __name__ == '__main__':
    sheet = json.load(open(sys.argv[1]))
    track, report = build(sheet, {c['id']: c for c in json.load(open(sys.argv[2]))['cues']}, Text())
    save(sys.argv[3], track)
    print(f"{len(sheet['accents'])} accents, {len(report)} sounds, track peak {20 * np.log10(np.abs(track).max()):.1f} dBFS")
    if len(sys.argv) > 4:
        json.dump(report, open(sys.argv[4], 'w'), indent=1)
