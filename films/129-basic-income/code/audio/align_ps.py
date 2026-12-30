#!/usr/bin/env python3
"""Film 129 · word times of the takes by forced alignment (pocketsphinx, offline).

segments.json + <dl>/vo-<id>.mp3 -> <dl>/vo-<id>.json {"words": [[word, start, end], …]}, the words of 'script' as they
stand in the text. The aligner works on parts split at hyphens; a hyphenated word stays one word in the output.
Words the CMU dictionary does not know, and names with more than one possible sound, get their pronunciations in SOUNDS.
Where a name has several, the aligner takes the one that fits the recording best and the script prints it: that is the
check on how the voice says the name.

usage: align_ps.py <segments.json> <dl_dir> [take …]"""
import json
import os
import re
import subprocess
import sys

import numpy as np
from pocketsphinx import Config, Decoder, get_model_path

SEGMENTS, DL, ONLY = sys.argv[1], sys.argv[2], set(sys.argv[3:])
RATE = 16000
HOP = 160          # 10 ms
QUIET = -46        # dBFS: a pause
SOUNDS = {
    'amodei': ['AA M AH D EY', 'AA M OW D EY', 'AE M AH D EY', 'AA M AH D EY IY'],
    "claude's": ['K L AO D Z'],
    "tomas's": ['T OW M AA S IH Z', 'T AA M AH S IH Z'],
    'tomas': ['T OW M AA S', 'T AA M AH S'],
    'waitlist': ['W EY T L IH S T'],
    'intelligences': ['IH N T EH L AH JH AH N S IH Z'],
    'superintelligence': ['S UW P ER IH N T EH L AH JH AH N S'],
    'frithjof': ['F R IH T Y AO F', 'F R IH TH JH AO F', 'F R IY T Y OW F', 'F R IH TH Y AO F'],
    'leandra': ['L IY AE N D R AH', 'L EY AA N D R AH'],
    'elon': ['IY L AA N'],
    "bergmann's": ['B ER G M AH N Z'],
    'bergmann': ['B ER G M AH N'],
    'nikisha': ['N IH K IY SH AH', 'N AY K IY SH AH'],
}


def key(word):
    return re.sub(r"[^a-z0-9']", '', word.lower().replace('’', "'")).strip("'")


def pcm(path):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', path, '-f', 's16le', '-ac', '1', '-ar', str(RATE), '-'])
    return raw, np.frombuffer(raw, np.int16).astype(np.float32) / 32768


def level(x):
    n = len(x) // HOP
    return 20 * np.log10(np.sqrt((x[:n * HOP].reshape(n, HOP) ** 2).mean(1)) + 1e-9)


def pauses(lv, at_least=4):
    """stretches of quiet frames, in seconds"""
    out, i = [], 0
    while i < len(lv):
        j = i
        while j < len(lv) and lv[j] < QUIET:
            j += 1
        if j - i >= at_least:
            out.append((i / 100, j / 100))
        i = j + 1
    return out


decoder = Decoder(Config(hmm=get_model_path('en-us/en-us'), dict=get_model_path('en-us/cmudict-en-us.dict'), lm=None, loglevel='FATAL'))
own = {}
for word, sounds in SOUNDS.items():
    name = word.replace("'", '_') + '_x'          # a name of its own, so that the dictionary's entry cannot win
    own[word] = name
    for i, phones in enumerate(sounds):
        decoder.add_word(name if i == 0 else f'{name}({i + 1})', phones, False)

for s in json.load(open(SEGMENTS)):
    path = f"{DL}/vo-{s['id']}.mp3"
    if s.get('slot') or (ONLY and s['id'] not in ONLY) or not os.path.exists(path):
        continue
    words = [w for w in s['script'].split() if key(w)]
    parts = [(i, key(p)) for i, w in enumerate(words) for p in w.split('-') if key(p)]
    raw, x = pcm(path)
    lv = level(x)
    decoder.set_align_text(' '.join(own.get(p, p) for _, p in parts))
    decoder.start_utt()
    decoder.process_raw(raw + b'\0\0' * (RATE // 2), full_utt=True)       # half a second of silence keeps the last word whole
    decoder.end_utt()
    heard = [(q.word, q.start_frame / 100, (q.end_frame + 1) / 100) for q in decoder.seg() if not q.word.startswith(('<', '[', '+'))]
    if len(heard) == len(parts) - 1:                                       # now and then the aligner drops the last word
        end = (np.where(lv > -40)[0].max() + 1) / 100
        heard.append((parts[-1][1], heard[-1][2] + .02, max(end, heard[-1][2] + .15)))
        print(s['id'], 'last word placed by its level:', parts[-1][1])
    assert len(heard) == len(parts), (s['id'], len(heard), len(parts))

    out = []
    for i, w in enumerate(words):
        mine = [heard[k] for k, (n, _) in enumerate(parts) if n == i]
        out.append([w, round(mine[0][1], 3), round(mine[-1][2], 3)])
    for w in out:                                                          # no word begins or ends inside a pause
        for a, b in pauses(lv):
            if a - .005 <= w[1] < b - .005:
                w[1] = round(min(b, w[2] - .05), 3)
            if a + .005 < w[2] <= b + .005:
                w[2] = round(max(a, w[1] + .05), 3)
    json.dump({'words': out}, open(f"{DL}/vo-{s['id']}.json", 'w'))

    said = []
    for (_, part), (name, start, _) in zip(parts, heard):
        if len(SOUNDS.get(part, [])) > 1:
            n = int((re.search(r'\((\d+)\)$', name) or [0, 1])[1])
            said.append(f"{part} = {SOUNDS[part][n - 1]} ({start:.1f} s)")
    print(s['id'], len(out), 'words', out[0][1], '-', out[-1][2], *said, sep='  ')
