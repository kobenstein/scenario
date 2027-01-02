#!/usr/bin/env python3
"""Film 126 · the seven interview clips in a dubbed film, as in a documentary: the original is heard first, steps back, and a second voice says what was said.

  clips.py <work_dir> <lang> <english_voice_dir> [--plain]      --plain: the clips stay as they are in the English film

needs  place.py has run; clips.tsv here; <work_dir>/<lang>/clip-<line>.mp3 and asr-clip-<line>.json (hear.py style); <english_voice_dir>/vo_only.wav and vo_master.wav
writes <work_dir>/<lang>/wav/vo_only.wav      the narrator, now exactly as loud as the English one
       <work_dir>/<lang>/wav/vo_master.wav    narrator, clips and the voices over them
       <work_dir>/<lang>/clips.json           [{clip, line, text, s, e}] sentence by sentence, for the subtitles"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from place import FILM, HERE, SR, faster, pauses, sound, speech_level, word_times

UNDER = -15                          # dB: how far the original steps back
FIRST, LAST, GAP = .35, .10, .12     # s: original alone at the beginning, nothing said in the last moment of a clip, pause between two sentences
ENDS = {'C5a': 59.35, 'C5b': 60.85}  # the question of the reporter and the answer "Turing" are heard in the original
MOST = 1.12                          # tempo


def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def lay(line, want, long, begin, end):
    """tempo and beginnings: as late as wanted, never into each other, over before the end"""
    for r in np.arange(1.0, MOST + .001, .01):
        at, lasts = [], [x / r for x in long]
        for w, x in zip(want, lasts):
            at.append(max(w, at[-1] + lasts[len(at) - 1] + GAP if at else w))
        room = end
        for k in range(len(at) - 1, -1, -1):
            at[k] = min(at[k], room - lasts[k])
            room = at[k] - GAP
        if at[0] >= begin:
            return float(r), at
    raise SystemExit(f'{line}: {sum(long):.2f} s do not fit between {begin:.2f} and {end:.2f}')


def main():
    work, lang, english = Path(sys.argv[1]) / sys.argv[2], sys.argv[2], Path(sys.argv[3])
    film = json.loads((FILM / 'audio/timing.json').read_text())
    bounds = {c['id']: (c['start'], c['end']) for c in film['clips']}
    narrator = sound(english / 'vo_only.wav')
    originals, reference = sound(english / 'vo_master.wav') - narrator, speech_level(narrator)
    voice = sound(work / 'wav/vo_only.wav')
    gain = reference / speech_level(voice)
    voice = voice * gain
    n = min(len(voice), len(originals))
    over, step, said = np.zeros(n, np.float32), np.zeros(n // (SR // 100) + 2), []
    lines = [l.split('\t') for l in (HERE / 'clips.tsv').read_text(encoding='utf-8').splitlines() if l and not l.startswith('#')]
    for line, clip, _, _, want, *texts in [] if '--plain' in sys.argv else lines:
        sentences = re.split(r'(?<=[.?!])\s+', texts[('de', 'es').index(lang)])
        want = [float(w) for w in want.split()]
        x = sound(work / f'clip-{line}.mp3')
        words, share, diff = word_times(list(enumerate(sentences)), json.loads((work / f'asr-clip-{line}.json').read_text()))
        if len(sentences) > 1:
            _, edge, seams, doubts = pauses(x, words)
        else:
            loud = np.flatnonzero(np.abs(x) > np.abs(x).max() * db(-36))
            edge, doubts = {0: [loud[0] / SR, loud[-1] / SR]}, []
            seams = [max(0, edge[0][0] - .1), min(len(x) / SR, edge[0][1] + .2)]
        a, b = bounds[clip]
        r, at = lay(line, want, [edge[k][1] - edge[k][0] for k in range(len(sentences))], a + FIRST, ENDS.get(line, b - LAST))
        x = x * (reference * db(-.5) / speech_level(x))
        for k, text in enumerate(sentences):
            p, q = edge[k]
            pre, post = min(p - seams[k], .08), min(seams[k + 1] - q, .15)
            y = faster(x[int((p - pre) * SR):int((q + post) * SR)], r).copy()
            i, o = int(.01 * SR), int(min(.06, post + .01) * SR)
            y[:i] *= np.linspace(0, 1, i)
            y[-o:] *= np.linspace(1, 0, o)
            s = int((at[k] - pre / r) * SR)
            over[s:s + len(y)] += y[:n - s]
            end = at[k] + (q - p) / r
            said.append({'clip': clip, 'line': line, 'text': text, 's': round(at[k], 3), 'e': round(end, 3)})
        print(f'{line:4} {100 * share:5.1f} % understood, tempo {r:.2f}, ' + ' · '.join(f'{d["s"]:.2f} to {d["e"]:.2f}' for d in said[-len(sentences):]) + f'  (clip {a:.2f} to {b:.2f})' + (f'  {doubts}' if doubts else ''))
    # the original goes down a moment before the voice and comes back behind it; short pauses stay down
    t = np.arange(len(step)) / 100
    spans = []
    for d in said:
        if spans and spans[-1][2] == d['clip'] and d['s'] - spans[-1][1] < (2.0 if d['line'] != 'C5b' else 1.0):
            spans[-1][1] = d['e']
        else:
            spans.append([d['s'], d['e'], d['clip']])
    for a, b, _ in spans:
        ease = np.clip(np.minimum((t - a + .28) / .25, (b + .30 - t) / .28), 0, 1)
        step = np.minimum(step, UNDER * ease * ease * (3 - 2 * ease))
    clips = originals[:n] * db(np.interp(np.arange(n) / SR, t, step)).astype(np.float32)
    out = voice[:n] + clips + over
    for name, x in (('vo_only', voice[:n]), ('vo_master', out)):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_s24le', str(work / f'wav/{name}.wav')], input=x.astype(np.float32).tobytes(), check=True)
    (work / 'clips.json').write_text(json.dumps(said, ensure_ascii=False, indent=0))
    print(f'{lang}: narrator {20 * np.log10(gain):+.1f} dB to the English level, {n / SR:.2f} s, peak {20 * np.log10(np.abs(out).max()):.1f} dBFS')


if __name__ == '__main__':
    main()
