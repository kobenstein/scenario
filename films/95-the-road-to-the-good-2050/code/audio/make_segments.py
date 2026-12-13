#!/usr/bin/env python3
"""Film 95 'The Road to the Good 2050, Year by Year' · skript/vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 81 make_segments.py.
vo-v3 = one paragraph per line; [CLIP Kx: Name, id, times, "quote"] lines become QUOTE CARDS read by the narrator (same voice, quote words only, own take, 'card': 'Kx');
vo-v3 has NO [MID-ROLL] markers: the three mid-roll questions (from skript/text-v3.md) are matched by MR_ENDS (end of the paragraph); such a paragraph closes its take
and the next take gets >= 1.7 s of air (build_vo.py). Voice text = script text ('A.I.' as written, years spelled out). NEVER [softly]/[whispers]/[quietly]/[hushed].
Sections = chapters of text-v3.md: H hook, 1 2027 kitchen table (K4), 2 2027 the net (K1, India, subscribe 1), 3 2028-2030, 4 2030 land/stake/control,
5 2031-2035 (K5), 6 2036 the road next to ours (K2), 7 2038-2050 arrival + bill + steps + subscribe 2 + course + close.
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('H', 'This is the road'), ('1', "It's the assistant."), ('2', 'Still twenty twenty-seven.'), ('3', 'Twenty twenty-eight.'), ('4', 'Whoever owns the ground'),
        ('5', 'Twenty thirty-one.'), ('6', 'Twenty thirty-six, on the road'), ('7', 'Back on our road.')]
MR_ENDS = ('your work is worth less?', 'who ends up with your share?', "And what's on your bill?")
DEFAULT_TAG = 'calm, conversational'
START_TAG = {}
MAXC = 480
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'Freer. Not poorer. Not pushed aside.', 'Eight switches.', 'Who threw the switches?', 'Twenty fifty. A weeknight',
                'Twenty twenty-nine.', 'Twenty thirty. Not a prophecy', 'Twenty thirty-two.', 'Twenty thirty-five.', 'India, New Year', 'Hold him to it.', "That's what expensive late",
                'Infrastructure.', 'So it can be built')
CLIP = re.compile(r'^\[CLIP\s+(K\d+):\s*([^,]+),\s*([^,]+),\s*([^,]+),\s*"(.*)"\]$')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
def voice_quote(q):
    q = q.strip(); q = q[0].upper() + q[1:]
    if q[-1] not in '.?!': q += '.'
    return re.sub(r'\bAI\b', 'A.I.', q).replace('A.I..', 'A.I.')
seg, n, si, sec, cur = [], 0, 0, None, []
def flush():
    global n, cur
    if not cur: return
    text = '\n\n'.join(cur); first = not seg
    tag = DEFAULT_TAG if first else next((t for k, t in START_TAG.items() if text.startswith(k)), None)
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': (f'[{tag}] ' if tag else '') + text, 'chars': len(text)}); n += 1; cur = []
for l in paras:
    m = CLIP.match(l)
    if m:
        flush(); k, who, yt, tm, q = m.groups(); vq = voice_quote(q)
        seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vq, 'chars': len(vq), 'card': k, 'speaker': who.strip(), 'source': f'{yt.strip()} {tm.strip()}', 'quote': q.strip()}); n += 1
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
    if l.endswith(MR_ENDS):
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si])
for s in seg:
    if s['text'].replace(f'[{DEFAULT_TAG}] ', '').startswith('This channel exists'): s['cta'] = True
    if s['text'].startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('card')) == 4
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', s.get('card', ''), s['text'][:80].replace('\n', ' / '))
