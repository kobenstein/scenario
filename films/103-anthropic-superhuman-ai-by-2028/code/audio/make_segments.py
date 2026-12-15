#!/usr/bin/env python3
"""Film 103 'Anthropic: Superhuman AI by 2028' · vo-v2.txt -> segments.json (takes for ElevenLabs v4). Template: Film 95 make_segments.py.
vo-v2 = one paragraph per line. Three interview clips, each written as two lines:
  [CLIP Kx: Name, youtube-id, ZEITMARKE OFFEN, topic/quote]   -> a 'slot' entry (no voice)
  [ERSATZ für Einordnung + Clip: "sentence"]                   -> its own take, 'ersatz': Kx (voiced NOW, replaces lead-in + clip)
The lead-in sentence that names the speaker (LEADS) becomes its own take, 'lead': Kx. It is voiced too (cheap), but build_vo.py only uses it
when the real clip exists (<clipwav>/Kx.wav). Without the clip: ersatz take only, lead take dropped. So every clip spot is a segment boundary.
vo-v2 has NO [MID-ROLL] markers: the three mid-roll questions (text-v1.md) are matched by MR_ENDS; such a paragraph closes its take.
Voice text = script text ('A.I.' as written, years spelled out), VOICE_FIX only for the TTS (TIME -> Time). NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v2.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo-v2.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
# chapters (text-v1.md)
SECS = [('H', 'Anthropic has put a date'), ('1', 'The first machine to get there'), ('2', 'Still, no machine there builds'), ('3', 'Economists working with the lab'),
        ('4', 'But if machines now do more'), ('5', 'You stop promoting it.'), ('6', 'So what does twenty twenty-eight mean for you?'), ('7', 'So who sets the speed?'),
        ('8', 'All of them together, by law.'), ('9', 'So should you believe them?')]
MR_ENDS = ('where does it lead by twenty twenty-eight?', 'what do you do with a worker like that?', 'who can?')
LEADS = {'K1': "The lab's chief science officer, Jared Kaplan, spoke about where this is heading at E.T.H. Zurich.",
         'K2': 'Its chief, Dario Amodei, told TIME what that costs:',
         'K3': 'The independent interviewer Dwarkesh Patel goes further.'}
VOICE_FIX = {'TIME': 'Time'}
DEFAULT_TAG = 'calm, conversational'
START_TAG = {'And yet.': 'thoughtful'}
MAXC = 480
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'Twenty twenty-eight. Same home', 'And yet.', 'Hours later', 'One: a legal', 'Two: outside', 'Three: every lab',
                "Won't waiting", 'And why let a company', 'The labs can start today', 'Believe the measurement', 'The machine that builds the future now helps build itself. The speed',
                'What makes this hopeful', 'One outside critic', 'So the brakes work', 'Remember: same home', 'What can change fast', 'So should you believe it?', 'What holds up')
CLIP = re.compile(r'^\[CLIP\s+(K\d+):\s*([^,]+),\s*([^,]+),\s*([^,]+),\s*(.*)\]$')
ERS = re.compile(r'^\[ERSATZ[^:]*:\s*"(.*)"\]$')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, pend = [], 0, 0, None, [], None
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'\b{a}\b', b, t)
    return t
def add(text, **kw):
    global n
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vfix(text), 'script': text, 'chars': len(text), **kw}); n += 1
def flush():
    global cur
    if not cur: return
    text = '\n\n'.join(cur); first = not seg
    tag = DEFAULT_TAG if first else next((t for k, t in START_TAG.items() if text.startswith(k)), None)
    add(text); seg[-1]['text'] = (f'[{tag}] ' if tag else '') + seg[-1]['text']; cur = []
for l in paras:
    m = CLIP.match(l)
    if m:
        k, who, yt, tm, topic = m.groups(); lead = LEADS[k]
        assert cur and cur[-1].endswith(lead), (k, cur[-1:] if cur else None)
        rest = cur[-1][: -len(lead)].strip(); cur = cur[:-1] + ([rest] if rest else []); flush()
        add(lead, lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'source': f'{yt.strip()} {tm.strip()}', 'topic': topic.strip()}); pend = k
        continue
    m = ERS.match(l)
    if m:
        assert pend, l
        add(m.group(1), ersatz=pend); pend = None
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]) and (SECS[si][0] != '9' or si == len(SECS) - 1):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
    if l.endswith(MR_ENDS):
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si])
for s in seg:
    if s.get('slot'): continue
    if s['script'].startswith('This channel exists'): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 3 and sum(1 for s in seg if s.get('ersatz')) == 3 and sum(1 for s in seg if s.get('lead')) == 3
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source']); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', 'LEAD ' + s['lead'] if s.get('lead') else '', 'ERSATZ ' + s['ersatz'] if s.get('ersatz') else '', s['text'][:70].replace('\n', ' / '))
