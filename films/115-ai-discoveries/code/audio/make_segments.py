#!/usr/bin/env python3
"""Film 115 'Model 7 Just Made AI Discovery Exponential' · vo-v4.txt -> segments.json (takes for ElevenLabs v4). Template: Film 103 make_segments.py.
vo-v4 = paragraphs separated by blank lines. Markers: [MID-ROLL] (the paragraph before it closes its take, 'midroll'), [LÖSUNG] (ignored here).
Clips: [CLIP Cx: Name, role – "quote"]. The last sentence of the paragraph before the clip is the lead-in ('lead': Cx); then a slot;
then an ersatz take ('ersatz': Cx) = lead-in + the quote read by the narrator (used only when the clip wav is missing).
Subscribe call ('cta') and course line ('course') are their own takes. Voice text = script text. NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v4.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo-v4.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'In a matter of weeks'), ('1', 'The first lock.'), ('2', 'The second lock.'), ('3', 'The third lock.'), ('4', 'The fourth lock.'),
        ('5', 'Checking is the new gold.'), ('6', 'More than you might think.')]
MAXC = 520
SPLIT_IN = ('That is why this channel exists', 'This channel exists', 'Want to learn how films', 'The door has never stood')
CLIP = re.compile(r'^\[CLIP\s+(C\d+):\s*([^–]+?)\s*–\s*"(.*)"\]$', re.S)
paras = [p.strip() for p in re.split(r'\n\s*\n', open(SRC, encoding='utf8').read()) if p.strip()]
out_p = []
for p in paras:   # split the call/course paragraphs
    for k in SPLIT_IN:
        i = p.find(k)
        if i > 0: out_p.append(p[:i].strip()); p = p[i:]
    out_p.append(p)
paras = out_p
seg, n, si, sec, cur = [], 0, 0, None, []
def add(text, **kw):
    global n
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': text, 'script': text, 'chars': len(text), **kw}); n += 1
def flush():
    global cur
    if not cur: return
    text = '\n\n'.join(cur)
    add(text); cur = []
    if len(seg) == 1: seg[-1]['text'] = '[calm, conversational] ' + seg[-1]['text']
sent = lambda t: re.split(r'(?<=[.!?:"])\s+(?=[A-Z"])', t)
for l in paras:
    if l == '[MID-ROLL]':
        flush(); seg[-1]['midroll'] = True; continue
    if l == '[LÖSUNG]': continue
    m = CLIP.match(l)
    if m:
        k, who, quote = m.groups()
        last = cur.pop(); ss = sent(last); lead = ss[-1]; rest = ' '.join(ss[:-1]).strip()
        if rest: cur.append(rest)
        flush(); add(lead, lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'quote': quote}); 
        add(f'{lead} "{quote}"', ersatz=k)
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_IN): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
    if l.startswith(SPLIT_IN[:2]) or l.startswith('Want to learn how films'): flush()
flush()
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
for s in seg:
    if s.get('slot'): continue
    if 'Then subscribe' in s['script']: s['cta'] = True
    if s['script'].startswith('Want to learn how films'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2
assert sum(1 for s in seg if s.get('course')) == 2
assert sum(1 for s in seg if s.get('midroll')) == 6, sum(1 for s in seg if s.get('midroll'))
assert sum(1 for s in seg if s.get('slot')) == 6
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg))
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg:
    print(s['id'], s['sec'], 'SLOT '+s['speaker'] if s.get('slot') else f"{s['chars']:4d} {'MR ' if s.get('midroll') else ''}{'CTA ' if s.get('cta') else ''}{'COURSE ' if s.get('course') else ''}{'LEAD ' if s.get('lead') else ''}{'ERS ' if s.get('ersatz') else ''}{s['script'][:60]}")
