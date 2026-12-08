#!/usr/bin/env python3
"""Film 90 'America Is Turning Against AI' · vo-v3.txt -> segments.json (takes for ElevenLabs v4 + clip slots). Method as Film 79 v2.
vo-v5 = one paragraph per line, [CLIP Cn] on its own line (order in the film: C1 Weis · C2 Aaronson · C4 Vaikuntanathan), director tags in [..] at the start of a paragraph.
Voice text = script text ('A.I.', 'R.S.A.', 'N.S.A.' already spelled for the voice). NEVER [softly]/[whispers]/[quietly]/[hushed].
Chapters (sec): H hook, A the two jobs of the old locks, B the RSA record (C1), C the discoveries (C2), D the new locks, S subscribe 1, E why the hurry,
O hire the lock-picker / ending (C4), T subscribe 2 + course.
A take = consecutive paragraphs of ONE chapter up to ~MAXC characters, split at clip slots and at a paragraph that carries its own script tag.
usage: make_segments.py [vo-v5.txt] [out segments.json]"""
import json, os, re, sys
ROOT = os.environ.get('F90ROOT', '/mnt/project-files/scenario/film-90-sanders-notstand/').rstrip('/') + '/'
SRC = sys.argv[1] if len(sys.argv) > 1 else ROOT + 'vo-v3.txt'
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'segments.json')
SECS = [('H', 'America is turning'), ('1', 'So what do the builders'), ('2', 'Monday.'), ('3', 'Strip the politics'), ('E', 'So is this the moment America stops')]
CLIP_LEN = {'C1': 12.2, 'C3': 4.5, 'C4': 7.8, 'C5': 12.1, 'C6': 5.7}   # PLANNED slot lengths (coordinator Nachtrag 8.12., clips-update-2026-12-08.md); silent placeholders until the real cuts exist. C2 (Amodei) is a quote card, no slot.
MIDROLL_END = ('hits the brake on purpose?', 'reach for the brake now?', 'want the same brake?')   # a paragraph ending with one of these closes its take: the next take gets the 1.7 s beat for the picture cut
DEFAULT_TAG = 'calm, conversational'
START_TAG = {'Somewhere there is a booth': 'thoughtful', 'Strip the politics': 'thoughtful'}   # own take + one sparse director tag
OWN = set()
MAXC = 480
VOICE_FIX = {'Piqua': ('Pickwa', 4301)}   # filled if a take garbles a phrase (spell it for the voice, keep 'text' = script words)
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'Somewhere there is a booth', 'Strip the politics')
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
    tm = TAG.match(l); tag = tm.group(1) if tm else None; body = TAG.sub('', l)
    if si < len(SECS) and body.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (body in OWN or cur[-1] in OWN or tag or body.startswith(SPLIT_BEFORE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(body) > MAXC: flush()
    if not cur: curtag = tag or next((t for k, t in START_TAG.items() if body.startswith(k)), None)
    cur.append(body)
    if body.endswith(MIDROLL_END):
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si])
tk = [s for s in seg if 'text' in s]
for s in tk:
    if s['text'].lstrip('[calm, conversational] ').startswith('This channel exists') or 'This channel exists' in s['text'][:30]: s['cta'] = True
assert sum(1 for s in tk if s.get('cta')) == 2, [s['id'] for s in tk if s.get('cta')]
assert sum(1 for s in tk if s.get('midroll')) == 3
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'entries;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', s.get('dur')), 'CTA' if s.get('cta') else '', (s.get('text') or '')[:90].replace('\n', ' / '))
