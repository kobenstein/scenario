#!/usr/bin/env python3
"""Film 97 · Whisper word check of every take: fal-ai/wizper transcript (whisper.json, key -> text) against the take text (segments.json).
Both sides are normalised (lower case, punctuation off, A.I.->ai, spoken numbers -> digits as in subs.py, hyphens split); every
difference (difflib opcodes) is printed. A take whose key has no transcript is listed as MISSING (re-run wizper on dl/vo-<key>.mp3).
usage: check_whisper.py <audio_dir>"""
import difflib, json, re, sys, os
A = sys.argv[1].rstrip('/') + '/'
sys.argv = [sys.argv[0], A]   # subs.py is not imported; its number list is copied here (keep in step)
NUM = [('twenty twenty-seven','2027'),('twenty thirty-five','2035'),('twenty twenty','2020'),('twenty thirty','2030'),('twenty forty','2040'),('twenty fifty','2050'),
       ('forty-eight','48'),('thirty-two','32'),('fifty-two','52'),('fifty-five','55'),('sixty-two percent','62%'),('seventy thousand','70,000'),
       ('ten','10'),('twenty','20'),('twelve','12'),('fifties','50s'),('forty','40'),('fifty','50'),('A\\.I\\.','AI')]
def norm(s):
    s = re.sub(r'\[[^\]]*\]', ' ', s)
    for a, b in NUM: s = re.sub(r'\b' + a + r'(?=\W|$)', b, s, flags=re.I)
    s = s.lower().replace('’', "'").replace('-', ' ').replace('%', ' percent')
    return [w for w in (re.sub(r"[^a-z0-9']", '', x).strip("'") for x in s.split()) if w]
WH = json.load(open(A + 'whisper.json'))
bad = 0
for s in json.load(open(A + 'segments.json')):
    if not s.get('key'): continue
    if s['key'] not in WH: print(s['id'], 'MISSING transcript'); bad += 1; continue
    a, b = norm(s['text']), norm(WH[s['key']])
    d = [(' '.join(a[i1:i2]), ' '.join(b[j1:j2])) for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes() if op != 'equal']
    print(s['id'], 'ok   ' if not d else 'DIFF ', len(a), 'words', '' if not d else ' · '.join(f'"{x}" -> "{y}"' for x, y in d))
    bad += bool(d)
print('takes with differences:', bad)
