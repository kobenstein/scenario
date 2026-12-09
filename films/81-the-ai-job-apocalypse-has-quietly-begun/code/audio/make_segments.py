#!/usr/bin/env python3
"""Film 81 'The AI Job Apocalypse Has Quietly Begun' · vo-v3.txt -> segments.json (takes for ElevenLabs v4 + clip slots). Method as Film 90 / 79 v2.
vo-v3 = one paragraph per line, [CLIP Cn] on its own line (order in the film: C1 Chandar · C2 McDermott · C5 Garman), [MID-ROLL] at the end of the three hook questions
(REMOVED from the spoken text; the paragraph closes its take and the next take gets the 1.7 s beat for the picture cut), director tags in [..] at the start of a paragraph.
Voice text = script text ('A.I.' as written, numbers spelled out: 'twenty thirty', 'eight thousand'). NEVER [softly]/[whispers]/[quietly]/[hushed].
Chapters (sec): H hook, 1 three doors + door one (C1), 2 door two (C2), 3 door three, V verdict + subscribe 1 + 2030, N the new door (C5), E ending + subscribe 2 + course.
A take = consecutive paragraphs of ONE chapter up to ~MAXC characters, split at clip slots, at a mid-roll question and at a paragraph that carries its own tag / SPLIT_BEFORE.
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
ROOT = os.environ.get('F81ROOT', '/mnt/project-files/scenario/film-81-job-apocalypse/').rstrip('/') + '/'
SRC = sys.argv[1] if len(sys.argv) > 1 else ROOT + 'vo-v3.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'segments.json')
SECS = [('H', 'The A.I. job apocalypse'), ('1', 'To find the missing jobs'), ('2', 'Door two.'), ('3', 'Door three.'), ('V', 'Not every economist'), ('N', 'IBM, one of the oldest'), ('E', 'So next time the jobs report')]
CLIP_LEN = {'C1': 11.93, 'C2': 11.93, 'C5': 11.17}   # slot lengths of the planned cuts (silent placeholders until clips_wav.py finds <CLIPDIR>/C1.mp4 ...; a real clip takes ITS length)
MR = re.compile(r'\s*\[MID-ROLL\]\s*$')   # mid-roll marker at the end of a paragraph: removed from the voice text, the paragraph closes its take
DEFAULT_TAG = 'calm, conversational'
START_TAG = {'Not every economist': 'thoughtful', 'Twenty thirty, if nothing changes': 'thoughtful'}   # own take + one sparse director tag
OWN = set()
MAXC = 480
VOICE_FIX = {}   # filled if a take garbles a phrase (spell it for the voice, keep 'text' = script words): {'word': ('voice spelling', seed)}
SPLIT_BEFORE = ('This channel exists', "You've probably heard", 'Want to learn how', 'But no door closes', 'Not every economist', 'Twenty thirty, if nothing')
SLOT = re.compile(r'\[CLIP\s+(C\d+[a-z]?)\]')
TAG = re.compile(r'^\[([^\]]+)\]\s*')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, curtag = [], 0, 0, None, [], None
def flush():
    global n, cur, curtag
    if not cur: return
    text = '\n\n'.join(cur); first = not any(s.get('sec') == sec and 'text' in s for s in seg)
    tag = curtag or (DEFAULT_TAG if first and sec == 'H' else None)
    s = {'id': f't{n:02d}', 'sec': sec, 'text': (f'[{tag}] ' if tag else '') + text, 'chars': len(text)}
    for k, (v, sd) in VOICE_FIX.items():
        if k in text: s['voice'] = s['text'].replace(k, v); s['seed'] = sd
    seg.append(s); n += 1; cur = []; curtag = None
for l in paras:
    m = SLOT.fullmatch(l)
    if m:
        flush(); c = m.group(1); seg.append({'id': c, 'sec': sec, 'clip': True, 'dur': CLIP_LEN[c]}); continue
    mr = bool(MR.search(l)); l = MR.sub('', l)
    tm = TAG.match(l); tag = tm.group(1) if tm else None; body = TAG.sub('', l)
    if si < len(SECS) and body.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (body in OWN or cur[-1] in OWN or tag or body.startswith(SPLIT_BEFORE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(body) > MAXC: flush()
    if not cur: curtag = tag or next((t for k, t in START_TAG.items() if body.startswith(k)), None)
    cur.append(body)
    if mr:
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si])
tk = [s for s in seg if 'text' in s]
for s in tk:
    if s['text'].lstrip('[calm, conversational] ').startswith('This channel exists') or 'This channel exists' in s['text'][:30]: s['cta'] = True
assert sum(1 for s in tk if s.get('cta')) == 2, [s['id'] for s in tk if s.get('cta')]
assert sum(1 for s in tk if s.get('midroll')) == 3
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
assert 'MID-ROLL' not in json.dumps(seg)
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'entries;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', s.get('dur')), 'CTA' if s.get('cta') else '', (s.get('text') or '')[:90].replace('\n', ' / '))
