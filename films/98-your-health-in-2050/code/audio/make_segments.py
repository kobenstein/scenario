#!/usr/bin/env python3
"""Film 98 'Your Health in 2050 If We Get AI Right' · skript/vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 95 make_segments.py.
vo-v3 = one paragraph per line.
 - 'Clip, Name: "..."' lines are REAL FOOTAGE (the person speaks, not our narrator): no take, a clip slot C1, C2, C3 in order ('clip': True); build_vo.py lays the
   clip sound (clips_wav.py) or a silent placeholder of CLIP_DUR there.
 - 'Quote card, Name: "..."' is a QUOTE CARD read by our narrator (quote words only, own take, 'card': 'Q1'; the lead-in sentence names the speaker).
 - '[pause]' = a short breath, not spoken: removed from the voice text; inside a take it becomes a breath ('pauses': 'prev|next' word pairs,
   build_vo.py cuts PAUSE_BREATH s of air in); at the end of a paragraph it closes the take and the next take gets PAUSE s of air ('pause': True).
 - The three mid-roll questions (MR_ENDS) close their take, also in the middle of a paragraph (the rest of the paragraph starts the next take);
   build_vo.py gives the next take MIDROLL_GAP s of air (picture cut). The hook question is NOT a mid-roll.
Voice text = script text ('A.I.' as written, years spelled out as written). NEVER [softly]/[whispers]/[quietly]/[hushed]; one tag [calm, conversational] on t00 only.
Sections = music/chapter blocks: H hook, 1 the wait + discovery (C1 Hassabis) + prediction -> MR1, 2 the HIV test + arrivals board, 3 step 1 the price (C2 Shetty),
subscribe 1 -> MR2, 4 step 2 people: Kisumu, health promoters, Q1 Binagwaho, the England gap, planet -> MR3, 5 step 3 the pandemic rule (C3 Tedros), the bar, goals,
your to-do list, 6 close: subscribe 2, course line, last scene.
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'Your health in twenty fifty'), ('1', 'Today, even rich countries'), ('2', 'The world has run that test before.'), ('3', 'First, the price.'),
        ('4', 'Twenty fifty. Kisumu, Kenya.'), ('5', 'For pandemics, a first rule'), ('6', 'So, will the cures reach you')]
# mid-roll questions (targets ~2:10 / ~4:40 / ~7:15 of the final film; measured with the takes of 15.12.: 2:01 / 4:31 / 7:52).
# 'So who carries it to the door?' would land at 5:27 (47 s past the target), so MR2 is the drug makers' question (4:31, the answer 'They're half right.' follows the break).
MR_ENDS = ('What would still be slow?', 'who takes the risk on the next cure?', 'So is anyone writing fair access into a rule for the whole world?')
# candidate questions that always END a take (paragraph split after them), so the mid-roll choice (MR_ENDS) can change without new takes
BREAK_AFTER = MR_ENDS + ('So who carries it to the door?', 'So what would it take?')
DEFAULT_TAG = 'calm, conversational'
MAXC = 480
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'Akinyi is fiction.', 'Naive? Prices', 'Drug makers object', 'So raise it.', "That's a to-do list.",
                'A cure is a discovery. A cure for everyone', 'One A.I. lab chief', 'The head of the World Health', 'But a fair price only', 'Twenty fifty. You pick up')
CLIP = re.compile(r'^Clip,\s*([^:]+):\s*"(.*)"$')
QUOTE = re.compile(r'^Quote card,\s*([^:]+):\s*"(.*)"$')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
P = []   # mid-roll questions inside a paragraph: split the paragraph right after the question
for l in paras:
    for q in BREAK_AFTER:
        if q in l and not l.endswith(q):
            a, b = l.split(q, 1); P += [a + q, b.strip()]; break
    else: P.append(l)
seg, n, si, sec, cur, nc, nq = [], 0, 0, None, [], 0, 0
words_of = lambda t: re.sub(r'\[[^\]]*\]', ' ', t).split()
def flush(**flags):
    global n, cur
    if not cur: return
    raw = '\n\n'.join(cur)
    pauses = []   # [pause] inside the take -> breath between the words around it
    for m in re.finditer(r'\[pause\]', raw):
        before, after = words_of(raw[:m.start()]), words_of(raw[m.end():])
        if before and after: pauses.append(f'{before[-1]}|{after[0]}')
    text = re.sub(r'[ \t]*\[pause\][ \t]*', ' ', raw).strip()
    text = re.sub(r' *\n\n *', '\n\n', text)
    tag = DEFAULT_TAG if not any('text' in s for s in seg) else None
    e = {'id': f't{n:02d}', 'sec': sec, 'text': (f'[{tag}] ' if tag else '') + text, 'chars': len(text)}
    if pauses: e['pauses'] = pauses
    seg.append({**e, **flags}); n += 1; cur = []
for l in P:
    m, q = CLIP.match(l), QUOTE.match(l)
    if m:
        flush(); nc += 1; who, txt = m.groups()
        seg.append({'id': f'C{nc}', 'sec': sec, 'clip': True, 'speaker': who.strip(), 'quote': txt.strip()})
        continue
    if q:
        flush(); nq += 1; who, txt = q.groups()
        seg.append({'id': f't{n:02d}', 'sec': sec, 'text': txt.strip(), 'chars': len(txt.strip()), 'card': f'Q{nq}', 'speaker': who.strip(), 'quote': txt.strip(), 'source': 'quote card (written)'}); n += 1
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
    if l.endswith(MR_ENDS): flush(midroll=True)
    elif l.endswith(BREAK_AFTER): flush()
    elif l.endswith('[pause]'): flush(pause=True)
flush()
assert si == len(SECS), (si, SECS[si])
for s in seg:
    t = s.get('text', '').replace(f'[{DEFAULT_TAG}] ', '')
    if t.startswith('This channel exists'): s['cta'] = True
    if t.startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert [s['id'] for s in seg if s.get('clip')] == ['C1', 'C2', 'C3'] and sum(1 for s in seg if s.get('card')) == 1
assert not re.search(r'\[(softly|whispers?|quietly|hushed|pause)', json.dumps([s.get('text', '') for s in seg])), 'forbidden tag / [pause] left'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', ''), 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', 'P' if s.get('pause') else '', s.get('pauses', ''), s.get('card', ''), (s.get('text') or s.get('quote'))[:70].replace('\n', ' / '))
