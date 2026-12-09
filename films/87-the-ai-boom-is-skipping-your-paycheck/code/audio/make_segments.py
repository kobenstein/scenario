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
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v6.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'A.I. is creating a K-shaped society.'), ('A', 'But to bend it, you need to know'), ('B', 'March. One of America'), ('S', 'This channel exists for one reason'),
        ('C', 'Is the K gone?'), ('D', 'In South Korea, it already is.'), ('E', 'But a contract only helps'), ('F', 'A contract. A first job. An insurance policy. All three pay'),
        ('G', 'So what is the catch?'), ('T', 'This channel exists so that')]
CLIP_LEN = {'C1': 9.0, 'C3': 10.0, 'C2': 10.0, 'C5': 8.0}   # planned lengths: silent placeholders until the real clips come (build_vo.py takes the real wav length when <clipwav>/<id>.wav exists)
# director tags (paragraph start -> tag); a tagged paragraph starts its own take. Sparse: chapter openings calm, the questions curious, pivots thoughtful, the two calls warm.
TAGS = {'A.I. is creating a K-shaped society.': 'calm, conversational', 'So why is A.I. splitting us this way, and': 'curious', 'This past summer, the economy': 'calm, conversational',
        'Something bent the K.': 'thoughtful',
        'But to bend it,': 'calm, conversational', 'So where does it go instead?': 'curious', 'Do those data centers': 'curious', 'And the people just starting out?': 'curious',
        'No villain in that story.': 'thoughtful', 'So that is the pull:': 'thoughtful', 'Is that society here for good?': 'curious',
        'March. One of America': 'calm, conversational', 'So what was pushing from below?': 'curious', 'Now notice what is not on that list': 'thoughtful',
        'This channel exists for one reason': 'warm',
        'Is the K gone?': 'calm, conversational', 'Call it a first bend': 'thoughtful', 'So can the A.I. boom itself': 'curious',
        'In South Korea, it already is.': 'calm, conversational', 'Put yourself on that payroll.': 'thoughtful', 'That is not charity.': 'thoughtful',
        'But a contract only helps': 'curious', 'Here is the way in': 'calm, conversational', 'And if the job you already have': 'curious', 'In his study,': 'calm, conversational',
        'A contract. A first job.': 'thoughtful', 'So what would stop it?': 'curious', 'Remember what A.I. promises': 'calm, conversational',
        'A share like that already exists.': 'calm, conversational', 'But that is oil.': 'curious', 'Who pays?': 'curious', 'Far-fetched?': 'curious',
        'So what is the catch?': 'curious', 'The biggest catch': 'thoughtful', 'Ask your lawmakers': 'calm, conversational', 'So can the K still be stopped?': 'thoughtful',
        'This channel exists so that': 'warm', 'Picture the letter K again.': 'thoughtful'}
OWN = set()
MAXC = 430
# spelled for the voice only (skript-v3.md 'Aussprache': Schuh like shoe, SK Hynix HIGH-nix); value = (voice spelling, seed)
VOICE_FIX = {'Rachel Schuh': ('Rachel Shoo', 4301), 'SK Hynix': ('S.K. Hynix', 4301)}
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
assert [s['id'] for s in seg if s.get('clip')] == ['C1', 'C3', 'C2', 'C5']
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'entries;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', s.get('dur')), 'CTA' if s.get('cta') else '', (s.get('text') or '')[:90].replace('\n', ' / '))
