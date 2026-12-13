#!/usr/bin/env python3
"""Film 87 'Why AI Is Creating a K-Shaped Society' · vo-v4.txt -> segments.json (takes for ElevenLabs v4 + clip slots). Method as Film 88 (from 79 v2).
vo-v4 = one paragraph per line, [CLIP Cn] on its own line (order in the film: C1 Schuh · C3 Daly · C2 NY Fed spending team · C5 Hyman). vo-v4 carries NO director tags:
they are set here (TAGS, sparse, STANDARD-STIMME: at most one per paragraph, at the start). NEVER [softly]/[whispers]/[quietly]/[hushed].
Voice text = script text ('A.I.' already spelled for the voice); VOICE_FIX spells names for the voice only ('text' keeps the script words, timing.json shows the script words).
Chapters (sec) from skript-v3.md: H hook / question one (what a K-shaped society is), A question two (why A.I. pulls the K apart; C1, C3; ends on MID-ROLL 1),
B question three, the bend as proof (C2), S subscribe 1, C the honest moment (ends on MID-ROLL 2), D lever 1 the contract, E levers 2+3 the first job and the fall (C5; ends on MID-ROLL 3),
F lever 4 you, G ending: the answers, T subscribe 2 + course + last line.
A take = consecutive paragraphs of ONE chapter up to ~MAXC characters, split at clip slots and at a paragraph that carries its own tag.
usage: make_segments.py [vo-v4.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'Your money in twenty fifty'), ('A', 'In the good version, your wage'), ('B', 'Your account. Money that'), ('C', 'So who would pay you a share'),
        ('D', "But doesn't that hand A.I."), ('E', 'So what could swallow'), ('S', 'This channel exists for one reason'), ('F', 'Which leaves the total.'),
        ('G', 'And if we never decide'), ('T', 'This channel exists so that')]
CLIP_LEN = {'C4b': 14.0, 'C4a': 11.0, 'C2b': 13.0, 'C2c': 5.5}
TAGS = {'Your money in twenty fifty': 'calm, conversational', 'So if machines do most of the work': 'curious', 'Today, your paycheck': 'thoughtful',
        'A.I. can fill in the numbers.': 'thoughtful',
        'In the good version, your wage': 'calm, conversational', 'Could they ever add up': 'curious',
        'Your account. Money that': 'calm, conversational', 'Real, but small.': 'thoughtful', 'Will they earn that much?': 'curious', 'Half a point sounds': 'thoughtful',
        'So who would pay you a share': 'curious', 'A city in Brazil': 'calm, conversational', 'Your statement has a line like that': 'curious',
        'Start with public money.': 'calm, conversational', 'So add the people': 'calm, conversational', 'To reach everyone,': 'thoughtful',
        "But doesn't that hand A.I.": 'curious', 'Fair worry.': 'thoughtful',
        'So what could swallow': 'curious', 'The next line on your statement has a minus sign': 'calm, conversational', 'So does every extra dollar': 'curious',
        'You can build more homes': 'thoughtful', 'Switzerland does it': 'calm, conversational',
        'This channel exists for one reason': 'warm',
        'Which leaves the total.': 'calm, conversational', "Norway's newest budget": 'calm, conversational', 'So an A.I. share starts small': 'thoughtful',
        'In the good version, it goes like this.': 'calm, conversational',
        'And if we never decide': 'curious', 'So does the total reach': 'thoughtful', 'And which line has to be decided now?': 'curious',
        "Norway's finance minister says": 'calm, conversational', 'That asks something of us.': 'thoughtful', 'Three chances': 'calm, conversational',
        'A.I. will fill in the numbers.': 'thoughtful',
        'This channel exists so that': 'warm', 'Payday, twenty fifty.': 'thoughtful'}
OWN = {"And if we never decide any of it, what does your statement say then?"}
MAXC = 430
VOICE_FIX = {}
SPLIT_BEFORE = ()
SLOT = re.compile(r'\[CLIP\s+(C\d+[a-z]?)\]')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, curtag = [], 0, 0, None, [], None
def flush():
    global n, cur, curtag
    if not cur: return
    text = '\n\n'.join(cur)
    s = {'id': f't{n:02d}', 'sec': sec, 'text': (f'[{curtag}] ' if curtag else '') + text, 'chars': len(text)}
    for k, (v, sd) in VOICE_FIX.items():
        if k in text: s['voice'] = s.get('voice', s['text']).replace(k, v); s['seed'] = sd
    seg.append(s); n += 1; cur = []; curtag = None
used = set()
for body in paras:
    m = SLOT.fullmatch(body)
    if m:
        flush(); c = m.group(1); seg.append({'id': c, 'sec': sec, 'clip': True, 'dur': CLIP_LEN[c]}); continue
    tag = next((v for k, v in sorted(TAGS.items(), key=lambda kv: -len(kv[0])) if body.startswith(k) and k not in used), None)
    if tag: used.add(next(k for k, v in sorted(TAGS.items(), key=lambda kv: -len(kv[0])) if body.startswith(k) and k not in used))
    if si < len(SECS) and body.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (body in OWN or cur[-1] in OWN or tag or body.startswith(SPLIT_BEFORE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(body) > MAXC: flush()
    if not cur: curtag = tag
    cur.append(body)
flush()
assert si == len(SECS), (si, SECS[si])
assert used == set(TAGS), set(TAGS) - used
tk = [s for s in seg if 'text' in s]
for s in tk:
    if 'This channel exists' in s['text']: s['cta'] = True
assert sum(1 for s in tk if s.get('cta')) == 2, [s['id'] for s in tk if s.get('cta')]
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
assert [s['id'] for s in seg if s.get('clip')] == ['C4b', 'C4a', 'C2b', 'C2c']
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'entries;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', s.get('dur')), 'CTA' if s.get('cta') else '', (s.get('text') or '')[:90].replace('\n', ' / '))
