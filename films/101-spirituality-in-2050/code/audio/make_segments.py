#!/usr/bin/env python3
"""Film 101 'Spirituality in 2050 If We Get AI Right' · skript/vo-v3.txt + skript/skript-v3.md -> segments.json (takes for ElevenLabs v4, clip slots, markers).
Template: film 95 make_segments.py. vo-v3.txt = the spoken text (one paragraph per line). skript-v3.md = the same paragraphs plus the markers:
  [n · NAME]                      chapter heading -> 'sec' = n (14 chapters; a chapter always starts a new take)
  [CLIP Cx: Name – "quote"]       interview clip slot after the paragraph before it (entry {'id': 'Cx', 'clip': True}; the clip is NOT voiced)
  ... [MID-ROLL]                  mid-roll question: ends its take ('midroll': True; build_vo.py gives the next take MIDROLL_GAP of air)
  ... [pause] / a [pause] line    ends its take ('pause': True; build_vo.py: PAUSE s of air)
  [OVERLAY|SOURCE|QUOTE CARD ...] on-screen cards (not spoken) -> 'cards' list in segments.json, anchored on the paragraph before them (timing.json 'cards')
The spoken paragraphs of skript-v3.md must equal vo-v3.txt line by line (asserted), so both files stay in sync.
Voice text = script text ('A.I.' as written, years spelled out); one director tag [calm, conversational] on the first take only. NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v3.txt] [skript-v3.md] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
VO = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
SK = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, '../../skript/skript-v3.md')
OUT = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, 'segments.json')
DEFAULT_TAG = 'calm, conversational'
MAXC = 480                     # characters per take at most (shorter takes: steadier voice, cheap retakes)
OWN_TAKE = ('This channel exists', 'Want to learn how', 'On the hill, your granddaughter')   # subscribe calls, course line, last line: a take of their own
SPLIT_BEFORE = ('The case for no.', 'Three steps need no law.', 'Agreed. Spirituality, here', 'The strongest objection')
CTA, COURSE = 'This channel exists', 'Want to learn how'
vo = [l.strip() for l in open(VO, encoding='utf8').read().splitlines() if l.strip()]
# ---------------------------------------------------------------- parse skript-v3.md: spoken paragraphs + markers in order
items, depth = [], 0           # ('para', text, {midroll, pause}) | ('sec', n, name) | ('clip', id, who, quote) | ('pause',) | ('card', kind, text) | ('end',)
for raw in open(SK, encoding='utf8').read().splitlines():
    s = raw.strip()
    if not s: continue
    if depth > 0 or s.startswith('['):   # a bracket block (one line or several): markers, notes, appendices
        d0 = depth; depth += s.count('[') - s.count(']')
        if d0 > 0: continue               # inside a multi-line note block (header, appendices)
        m = re.match(r'^\[(\d+) · (.+)\]$', s)
        if m: items.append(('sec', m.group(1), m.group(2))); continue
        m = re.match(r'^\[CLIP (C\d+): (.+?) – "(.*)"\]$', s)
        if m: items.append(('clip', m.group(1), m.group(2).strip(), m.group(3))); continue
        if s == '[pause]': items.append(('pause',)); continue
        m = re.match(r'^\[(OVERLAY|SOURCE|QUOTE CARD)( · NUR BILD[^:]*)?:\s*(.*)\]$', s)
        if m: items.append(('card', m.group(1) + (' (picture only)' if m.group(2) else ''), m.group(3))); continue
        if s.startswith('[SCHLUSSBILD'): items.append(('end',)); continue
        continue                          # other notes ([SKRIPT ...], [Bostrom-Karte gestrichen ...], [ANHANG ...])
    flags = {}
    if '[MID-ROLL]' in s: flags['midroll'] = True
    if '[pause]' in s: flags['pause'] = True
    items.append(('para', re.sub(r'\s*\[(MID-ROLL|pause)\]', '', s).strip(), flags))
paras = [x[1] for x in items if x[0] == 'para']
assert paras == vo, next(((i, a, b) for i, (a, b) in enumerate(zip(paras, vo)) if a != b), (len(paras), len(vo)))
# ---------------------------------------------------------------- takes
seg, cards, n, sec, secname, cur, curf = [], [], 0, None, {}, [], {}
def flush():
    global n, cur, curf
    if not cur: return
    text = '\n\n'.join(cur)
    e = {'id': f't{n:02d}', 'sec': sec, 'text': (f'[{DEFAULT_TAG}] ' if not any('text' in s for s in seg) else '') + text, 'chars': len(text), **curf}
    if text.startswith(CTA): e['cta'] = True
    if text.startswith(COURSE): e['course'] = True
    seg.append(e); n += 1; cur, curf = [], {}
last_para = None
for it in items:
    k = it[0]
    if k == 'sec':
        flush(); sec = it[1]; secname[sec] = it[2]
    elif k == 'clip':
        flush(); cid, who, q = it[1:]
        seg.append({'id': cid, 'sec': sec, 'clip': True, 'speaker': who, 'quote': q, 'after': last_para})
    elif k == 'pause':
        flush(); seg[-1]['pause'] = True
    elif k == 'card':
        cards.append({'kind': it[1], 'text': it[2], 'sec': sec, 'after': last_para})
    elif k == 'end':
        flush()
    else:
        p, fl = it[1], it[2]
        if cur and (p.startswith(OWN_TAKE) or p.startswith(SPLIT_BEFORE) or cur[0].startswith(OWN_TAKE) or sum(len(x) + 2 for x in cur) + len(p) > MAXC): flush()
        cur.append(p); last_para = p
        if fl: curf.update(fl); flush()
flush()
takes = [s for s in seg if 'text' in s]
assert sum(1 for s in takes if s.get('cta')) == 2, [s['id'] for s in takes if s.get('cta')]
assert sum(1 for s in takes if s.get('course')) == 1
assert sum(1 for s in takes if s.get('midroll')) == 3, [s['id'] for s in takes if s.get('midroll')]
assert [s['id'] for s in seg if s.get('clip')] == ['C1', 'C2', 'C3']
assert max(s['chars'] for s in takes) <= 1000
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
words = sum(len(re.sub(r'\[[^\]]*\]', ' ', s['text']).split()) for s in takes)
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
json.dump({'chapters': secname, 'cards': cards}, open(os.path.join(os.path.dirname(OUT), 'markers.json'), 'w'), indent=1, ensure_ascii=False)
print(len(takes), 'takes;', sum(s['chars'] for s in takes), 'chars;', words, 'words;', len(cards), 'cards')
for s in seg:
    if s.get('clip'): print(s['id'], s['sec'], 'CLIP', s['speaker'], '| after:', s['after'][-60:]); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'MR' if s.get('midroll') else '', 'PAUSE' if s.get('pause') else '', s['text'][:90].replace('\n', ' / '))
