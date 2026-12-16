#!/usr/bin/env python3
"""Film 82 · compare a Whisper (fal-ai/wizper) transcript of vo_only against the script words of timing.json (what was voiced, ERSATZ lines included).
Prints every stretch where the two differ (numbers normalised: $3,000 -> three thousand etc. are listed too; judge them by ear). usage: whisper_diff.py <timing.json> <whisper.txt>"""
import difflib, json, re, sys
T = json.load(open(sys.argv[1])); H = open(sys.argv[2]).read()
n = lambda w: re.sub(r"[^a-z0-9']", '', w.lower().replace('’', "'").replace('a.i.', 'ai'))
a = [n(w['w']) for w in T['words']]; a = [x for x in a if x]
b = [n(x) for x in H.split()]; b = [x for x in b if x]
sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
print('script words', len(a), 'whisper words', len(b), 'ratio', round(sm.ratio(), 3))
for op, i1, i2, j1, j2 in sm.get_opcodes():
    if op != 'equal': print(f"{op:8s} script: {' '.join(a[max(0,i1-2):i2+2])!r:60s} whisper: {' '.join(b[max(0,j1-2):j2+2])!r}")
