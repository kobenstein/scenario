#!/usr/bin/env python3
"""Film 82 'AI Was Built on Your Work' · vo-v4.txt -> segments.json (takes for ElevenLabs v4). Template: Film 103 make_segments.py.
ONE TAKE PER PARAGRAPH (fact-check pending: a changed sentence only re-voices its paragraph). Every take carries 'hash' = sha1 of voice text + voice settings;
fal_urls.txt maps hash -> fal URL, so takes are found by content, not by id (ids may shift when a paragraph is added): todo.py lists the takes still to voice.
Three interview clips, written in vo-v4 as two lines each:
  [CLIP Kn: Name (Org), topic, ZEITMARKE OFFEN]   -> a 'slot' entry (no voice)
  [ERSATZ: "sentence"]                            -> its own take, 'ersatz': Kn (voiced NOW; dropped once the clip exists)
Film 82 difference to 103: the ERSATZ lines lean on the sentence that names the speaker ('His company's case', 'In his words', 'the foundation's'),
so that naming sentence (LEADS) is its own take 'lead': Kn with 'lead_mode': 'both' = spoken in BOTH versions (clip version: lead -> clip;
ersatz version: lead -> ersatz line). build_vo.py honours lead_mode ('clip' = only with the clip, as in 103).
[MID-ROLL] at a paragraph end: marker removed, that take gets 'midroll'.
Voice text = script text ('A.I.' as written, amounts spelled out). NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v4.txt] [out segments.json]"""
import hashlib, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v4.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
VOICE = {'voice': 'akQnlreIUIoJxrTrosJj', 'stability': 0.3, 'similarity_boost': 0.75, 'seed': 4301}
# chapters (geruest-v2 / skript-v3): H hook · 1 the builders knew + who gets paid · 2 why a check never reaches you · 3 Alaska + the share
# · 4 the plans on the table · 5 the catch + objection · 6 what you can do + close
<<<<<<< HEAD
SECS = [('H', 'Artificial intelligence was built on your work.'), ('1', "Look at what's inside."), ('2', 'That company is Reddit.'), ('3', 'One place has already answered'),
=======
SECS = [('H', 'A.I. was built on your work.'), ('1', "Look at what's inside."), ('2', 'That company is Reddit.'), ('3', 'One place has already answered'),
>>>>>>> origin/main
        ('4', 'It sounds like a dream.'), ('5', 'The catch is the gap'), ('6', 'So what can you do now?')]
LEADS = {'K2': 'And one of them has a big stake in the answer: Sam Altman runs OpenAI, one of the companies being sued.',
         'K1': "Cloudflare's chief, Matthew Prince, has a business interest here. But his point is hard to argue with.",
         'K3': 'Marshall Miller at the Wikimedia Foundation sees it up close.'}
LEAD_MODE = {'K1': 'both', 'K2': 'both', 'K3': 'both'}
VOICE_FIX = {}
DEFAULT_TAG = 'calm, conversational'
START_TAG = {'Now picture a morning': 'thoughtful'}
CLIP = re.compile(r'^\[CLIP\s+(K\d+):\s*([^,(]+?)\s*(?:\(([^)]*)\))?,\s*(.*?),\s*(ZEITMARKE[^\]]*)\]$')
ERS = re.compile(r'^\[ERSATZ[^:]*:\s*"(.*)"\]$')
MR = ' [MID-ROLL]'
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, pend = [], 0, 0, None, None
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'\b{a}\b', b, t)
    return t
def add(text, tag=None, **kw):
    global n
    v = (f'[{tag}] ' if tag else '') + vfix(text)
    h = hashlib.sha1(json.dumps({'text': v, **VOICE}, sort_keys=True).encode()).hexdigest()[:12]
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': v, 'script': text, 'chars': len(v), 'hash': h, **kw}); n += 1
for l in paras:
    m = CLIP.match(l)
    if m:
        k, who, org, topic, tm = m.groups()
        assert seg and seg[-1].get('lead') == k, (k, seg[-1])
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'org': (org or '').strip(), 'source': tm.strip(), 'topic': topic.strip()}); pend = k
        continue
    m = ERS.match(l)
    if m:
        assert pend, l
        add(m.group(1), ersatz=pend); pend = None
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]): sec = SECS[si][0]; si += 1
    mr = l.endswith(MR)
    if mr: l = l[: -len(MR)].strip()
    assert '[' not in l, l
    lead = next((k for k, s in LEADS.items() if l.endswith(s)), None)
    if lead:   # the naming sentence becomes its own take
        rest = l[: -len(LEADS[lead])].strip()
        if rest: add(rest, DEFAULT_TAG if not seg else None)
        add(LEADS[lead], lead=lead, lead_mode=LEAD_MODE[lead])
    else:
        tag = DEFAULT_TAG if not seg else next((t for k, t in START_TAG.items() if l.startswith(k)), None)
        add(l, tag)
    if mr: seg[-1]['midroll'] = True
assert si == len(SECS), (si, SECS[si:])
for s in seg:
    if s.get('slot'): continue
    if s['script'].startswith(('This channel exists', "That's why this channel exists")): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 1
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 3 and sum(1 for s in seg if s.get('ersatz')) == 3 and sum(1 for s in seg if s.get('lead')) == 3
assert not re.search(r'\[(softly|whispers?|whispering|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['org']); continue
    print(s['id'], s['sec'], s['hash'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', 'LEAD ' + s['lead'] if s.get('lead') else '', 'ERSATZ ' + s['ersatz'] if s.get('ersatz') else '', s['text'][:60])
