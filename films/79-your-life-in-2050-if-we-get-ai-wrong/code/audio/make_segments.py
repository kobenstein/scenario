#!/usr/bin/env python3
"""Film 79 v2 'Your Life in 2050 If We Get AI Wrong' · vo-v2.txt -> segments.json (takes for ElevenLabs v4 + clip slots). Method as v1 / Film 74.
vo-v2 = one paragraph per line, [CLIP Cn] on its own line (order in the film: C1 · C2 · C4 · C6 · C3), director tags in [..] at the start of a paragraph.
Voice text = script text ('twenty fifty', 'A.I.' already spelled for the voice). Tags are ElevenLabs v4 audio tags; the first take of a section without a tag gets none
(the hook's first take has [calm, conversational] in the script). NEVER [softly]/[whispers]/[quietly]/[hushed].
Chapters (sec): H hook+revolver+four ways intro, A way 1 loss of control, B way 2 bioweapon, S subscribe 1, C way 3 race/war, D way 4 slow slide,
R who holds the revolver, O the way out, T today / ending / #74 teaser.
A take = consecutive paragraphs of ONE chapter up to ~MAXC characters, split at clip slots and at a paragraph that carries its own script tag.
usage: make_segments.py [vo-v2.txt] [out segments.json]"""
import json, os, re, sys
ROOT = os.environ.get('F79ROOT', '/mnt/project-files/scenario/film-79-worst-case/').rstrip('/') + '/'
SRC = sys.argv[1] if len(sys.argv) > 1 else ROOT + 'v2/vo-v2.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'segments.json')
SECS = [('H', 'This is your life'), ('A', 'Start with the street'), ('B', 'But what if the machine'), ('S', 'So for the first two ways'), ('C', 'Because safeguards cost time'),
        ('D', 'And if nothing goes wrong'), ('R', 'Take it from a player'), ('O', 'Now look at the revolver'), ('T', "It isn't twenty fifty")]
CLIP_LEN = {'C1': 6.68, 'C2': 4.72, 'C3': 2.96, 'C4': 5.83, 'C6': 8.26}   # real durations from the iMac (coordinator 2026-12-02), used until the clip wavs are here; build_vo.py reads the real clip wavs from the clip dir and recomputes
DEFAULT_TAG = None
OWN = set()
MAXC = 430
VOICE_FIX = {}   # filled if a take garbles a phrase (spell it for the voice, keep 'text' = script words)
SPLIT_BEFORE = ()
SLOT = re.compile(r'\[CLIP\s+(C\d+[a-z]?)\]')
TAG = re.compile(r'^\[([^\]]+)\]\s*')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, curtag = [], 0, 0, None, [], None
def flush():
    global n, cur, curtag
    if not cur: return
    text = '\n\n'.join(cur); first = not any(s.get('sec') == sec and 'text' in s for s in seg)
    tag = curtag or (DEFAULT_TAG if first else None)
    s = {'id': f't{n:02d}', 'sec': sec, 'text': (f'[{tag}] ' if tag else '') + text, 'chars': len(text)}
    for k, (v, sd) in VOICE_FIX.items():
        if k in text: s['voice'] = s['text'].replace(k, v); s['seed'] = sd
    seg.append(s); n += 1; cur = []; curtag = None
for l in paras:
    m = SLOT.fullmatch(l)
    if m:
        flush(); c = m.group(1); seg.append({'id': c, 'sec': sec, 'clip': True, 'dur': CLIP_LEN[c]}); continue
    tm = TAG.match(l); tag = tm.group(1) if tm else None; body = TAG.sub('', l)
    if si < len(SECS) and body.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (body in OWN or cur[-1] in OWN or tag or body.startswith(SPLIT_BEFORE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(body) > MAXC: flush()
    if not cur: curtag = tag
    cur.append(body)
flush()
assert si == len(SECS), (si, SECS[si])
tk = [s for s in seg if 'text' in s]
for s in tk:
    if 'This channel exists' in s['text']: s['cta'] = True
assert sum(1 for s in tk if s.get('cta')) == 2, [s['id'] for s in tk if s.get('cta')]
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'entries;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', s.get('dur')), 'CTA' if s.get('cta') else '', (s.get('text') or '')[:90].replace('\n', ' / '))
