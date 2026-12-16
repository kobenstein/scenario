#!/usr/bin/env python3
"""Film 99 'Your Retirement in 2050 If We Get AI Right' · skript/vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 95 make_segments.py.
vo-v3 = one paragraph per line; a bare [CLIP Cx] line is an interview clip with original sound (C3 Carstensen, C2 Wright, C1 Poo, C4 Scott): it becomes a slot entry
{'id': 'Cx', 'card': 'Cx'} WITHOUT text (no take; build_vo.py turns it into a slot of kind 'clip'; speaker etc. from clips_cfg.json).
Takes: sentences of one paragraph, packed up to MAXC chars / MAXS sentences (~2-4 sentences); a paragraph end always closes a take ('para': True on the take that starts a paragraph).
vo-v3 has NO [MID-ROLL] markers: the three mid-roll points are the questions in MR_ENDS (~25 / 50 / 75 % of the film); such a sentence closes its take and the next take gets
MIDROLL_GAP s of air (build_vo.py). Voice text = script text EXACTLY ('A.I.' as written, years as digits as written). Only one direction tag ([calm, conversational]) on the first take.
NEVER [softly]/[whispers]/[quietly]/[hushed].
Sections (= music blocks): H hook (Tuesday 2050, the doorbell) · 1 pension funds own A.I., the paycheck problem (C3), MR1 · 2 what it would take, pieces (NZ, Mexico, Bolivia,
Canada), MR2 · 3 care (C2, subscribe 1, C1, Vietnam) · 4 who pays, the bubble objection (MR3 at its question) · 5 the path to 2040 (C4), what to do now · 6 back to Tuesday 2050, subscribe 2, course.
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'Your retirement in 2050'), ('1', "That last part isn't fiction."), ('2', "Here's what it would take."), ('3', 'Care homes in Japan'),
        ('4', 'So who pays?'), ('5', 'How soon could this start?'), ('6', 'Back to that Tuesday')]
MR_ENDS = ('pay into your old age, too?', 'Who helps you then? A robot?', 'a bet on a bubble?')
DEFAULT_TAG = 'calm, conversational'
MAXC, MAXS = 300, 4
NOSPLIT = ('U.S.', 'U.N.', 'St.')   # abbreviations that never end a sentence here ('A.I.' ends one only before a capital: 'on A.I. Spread the share')
CLIP = re.compile(r'^\[CLIP\s+(C\d+)\]$')
def sentences(p):
    parts, out = re.split(r'(?<=[.?!])(["”]?)\s+', p), []
    toks = [parts[i] + (parts[i + 1] if i + 1 < len(parts) else '') for i in range(0, len(parts), 2)]
    for t in toks:
        if out and (out[-1].endswith(NOSPLIT) or (out[-1].endswith('A.I.') and not t[:1].isupper())): out[-1] += ' ' + t
        else: out.append(t)
    return out
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec = [], 0, 0, None
def balance(ss):
    """split a run of sentences into k takes of even length (k = the fewest takes with <= MAXC chars and <= MAXS sentences each; no take of one short sentence)"""
    import math
    L = [len(x) + 1 for x in ss]; k = max(math.ceil(sum(L) / MAXC), math.ceil(len(ss) / MAXS))
    while True:
        tgt, best = sum(L) / k, {}
        def go(i, j):   # sentences i.. into j takes -> (cost, cuts)
            if (i, j) in best: return best[(i, j)]
            if j == 1:
                c = sum(L[i:]); r = ((c - tgt) ** 2 + (1e9 if len(ss) - i > MAXS + 1 or c > MAXC * 1.15 else 0), [])
            else:
                r = (1e18, [])
                for e in range(i + 1, len(ss) - j + 2):
                    c = sum(L[i:e]);
                    if e - i > MAXS + 1 or c > MAXC * 1.15: break
                    sub = go(e, j - 1); v = (c - tgt) ** 2 + (5e3 if c < 70 else 0) + sub[0]
                    if v < r[0]: r = (v, [e] + sub[1])
            best[(i, j)] = r; return r
        cost, cuts = go(0, k)
        if cost < 1e9 or k >= len(ss): break
        k += 1
    b = [0] + cuts + [len(ss)]
    return [ss[b[q]:b[q + 1]] for q in range(len(b) - 1)]
def take(sents, para):
    global n
    text = ' '.join(sents); first = not seg
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': (f'[{DEFAULT_TAG}] ' if first else '') + text, 'chars': len(text), **({'para': True} if para else {})}); n += 1
for l in paras:
    m = CLIP.match(l)
    if m:
        seg.append({'id': m.group(1), 'card': m.group(1), 'sec': sec}); continue
    if si < len(SECS) and l.startswith(SECS[si][1]): sec = SECS[si][0]; si += 1
    chunks, cur = [], []   # chunk boundaries: a mid-roll question ends one, the course line starts one
    for s in sentences(l):
        if cur and s.startswith('Want to learn how'): chunks.append(cur); cur = []
        cur.append(s)
        if any(' '.join(cur).endswith(e) for e in MR_ENDS): chunks.append(cur + ['<MR>']); cur = []
    if cur: chunks.append(cur)
    para = True
    for ch in chunks:
        mr = ch[-1] == '<MR>'; ch = ch[:-1] if mr else ch
        for g in balance(ch): take(g, para); para = False
        if mr: seg[-1]['midroll'] = True
assert si == len(SECS), (si, SECS[si])
for s in seg:
    if s.get('text', '').startswith('This channel exists'): s['cta'] = True
    if s.get('text', '').startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert [s['card'] for s in seg if s.get('card')] == ['C3', 'C2', 'C1', 'C4']
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
# the takes spell the script exactly (tags and clip markers aside)
assert ' '.join(re.sub(r'^\[[^\]]*\] ', '', s['text']) for s in seg if 'text' in s).split() == ' '.join(l for l in paras if not CLIP.match(l)).split()
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s.get('chars', ''), 'P' if s.get('para') else ' ', 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', s.get('card', ''), s.get('text', '')[:90])
