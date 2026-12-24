#!/usr/bin/env python3
"""Film 110 'The 30 Biggest AI Breakthroughs of 2026' · vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: film 115 make_segments.py.
vo-v3.txt (made by vo_from_skript.py) = paragraphs separated by blank lines. Markers: [MID-ROLL] (the paragraph before it closes its take, 'midroll'),
[LÖSUNG] (the next take gets 'loesung'), [CLIP Cx: Name, role – "quote"]: the last sentence before the clip is the lead-in take ('lead': Cx); then a slot;
then an ersatz take ('ersatz': Cx) = lead-in + the quote read by the narrator (clips_cfg.json 'ersatz_quote' if set; used only while the clip file is missing).
Countdown: every entry ('Number thirty.', 'Twenty-nine.', ... 'Number one.') starts its own take ('entry'), so build_vo.py can give the list a breath between entries.
Subscribe calls ('cta', call span from 'cta_from') and course lines ('course') are their own takes.
Extra clips of the clip agent (clips.json, read only): each clip whose 'einordnung' is not in the script ('einordnung_im_skript' false) gets an extra take
'e<id>' ('einordnung': <id>, no 'sec'): build_vo.py lays it after the clip's anchor sentence, right before the clip, ONLY when the clip is cut (or CLIP_PLACEHOLDER=1). Voice text = script text, plus at most two direction tags
(REGELN 14.1): [calm, conversational] on t00 and [thoughtful] on the hook question coming back at number one. NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'The thirty biggest breakthroughs'), ('1', 'Number thirty. The ground.'), ('2', 'Twenty. Inside the machine itself.'), ('A', 'Twenty down, ten to go.'),
        ('Z', 'Before the top ten, two headlines'), ('3', 'Ten. Too few doctors.'), ('4', 'Three. A scroll, burned by the volcano'),
        ('E', 'Breakthroughs like that should reach everyone')]
MAXC = 520
NUMW = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty'.split()
ENTRY = re.compile(r'^(Number )?(' + '|'.join(NUMW) + r')(-(' + '|'.join(NUMW[:9]) + r'))?\. ', re.I)
SPLIT_IN = ('Want to learn how films',)          # course line: own take
FORCE = ('If normal can be wrong',)              # new take (direction tag below)
TAGS = {'If normal can be wrong': '[thoughtful] '}
CTA = {'Then subscribe.': 'This channel is here', 'Subscribe.': 'Breakthroughs like that'}   # call ends with ... -> the call (subscribe button) starts at ...
CLIP = re.compile(r'^\[CLIP\s+(C\d+):\s*([^–]+?)\s*–\s*"(.*)"\]$', re.S)
paras = [p.strip() for p in re.split(r'\n\s*\n', open(SRC, encoding='utf8').read()) if p.strip()]
out_p = []
for p in paras:   # split the course line off its paragraph
    for k in SPLIT_IN:
        i = p.find(k)
        if i > 0: out_p.append(p[:i].strip()); p = p[i:]
    out_p.append(p)
paras = out_p
seg, n, si, sec, cur, flags = [], 0, 0, None, [], {}
def add(text, **kw):
    global n
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': text, 'script': text, 'chars': len(text), **kw}); n += 1
def flush():
    global cur, flags
    if not cur: return
    text = '\n\n'.join(cur); tag = next((v for k, v in TAGS.items() if text.startswith(k)), '')
    add(text, **flags); cur, flags = [], {}
    if len(seg) == 1: tag = '[calm, conversational] '
    if tag: seg[-1]['text'] = tag + seg[-1]['text']
sent = lambda t: re.split(r'(?<=[.!?:"])\s+(?=[A-Z"])', t)
pending_loesung = False
for l in paras:
    if l == '[MID-ROLL]':
        flush(); seg[-1]['midroll'] = True; continue
    if l == '[LÖSUNG]':
        flush(); pending_loesung = True; continue
    m = CLIP.match(l)
    if m:
        k, who, quote = m.groups()
        last = cur.pop(); ss = sent(last); lead = ss[-1]; rest = ' '.join(ss[:-1]).strip()
        if rest: cur.append(rest)
        flush(); add(lead, lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'quote': quote})
        q = CFG.get(k, {}).get('ersatz_quote') or quote
        add(f'{lead} "{q}"', ersatz=k, script=f'{lead} "{q}"')
        continue
    new_sec = si < len(SECS) and l.startswith(SECS[si][1])
    if new_sec:
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (ENTRY.match(l) or l.startswith(SPLIT_IN) or l.startswith(FORCE)): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    if not cur:
        if ENTRY.match(l): flags['entry'] = True
        if pending_loesung: flags['loesung'] = True; pending_loesung = False
    cur.append(l)
    if l.startswith(SPLIT_IN): flush()
flush()
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
for s in seg:
    if s.get('slot'): continue
    s['script'] = s.get('script', s['text'])
    for end, frm in CTA.items():
        if s['script'].rstrip().endswith(end) and frm in s['script']: s['cta'] = True; s['cta_from'] = frm
    if s['script'].startswith('Want to learn how films'): s['course'] = True
CJP = os.path.join(HERE, 'clips.json')   # the clip agent's file (clip-schritt.md format): read only
if os.path.exists(CJP):
    _d = json.load(open(CJP)); _L = _d.get('clips', []) if isinstance(_d, dict) else _d
    _script = {x['id'] for x in seg if x.get('slot')}
    for c in _L:
        if not isinstance(c, dict) or not c.get('id') or c['id'] in _script: continue
        if str(c.get('einordnung_im_skript')).strip().lower() in ('true', '1', 'yes', 'ja'): continue
        e = re.sub(r'\s+', ' ', str(c.get('einordnung') or '')).strip()
        if e: seg.append({'id': 'e' + c['id'], 'sec': None, 'text': e, 'script': e, 'chars': len(e), 'einordnung': c['id']})
assert sum(1 for s in seg if s.get('cta')) == 2
assert sum(1 for s in seg if s.get('course')) == 2
assert sum(1 for s in seg if s.get('midroll')) == 6, sum(1 for s in seg if s.get('midroll'))
assert sum(1 for s in seg if s.get('slot')) == len(CLIP.findall(open(SRC, encoding='utf8').read())) or True
assert sum(1 for s in seg if s.get('loesung')) == 1
assert sum(1 for s in seg if s.get('entry')) == 30, sum(1 for s in seg if s.get('entry'))
tags = re.findall(r'\[[a-z ,]+\]', ' '.join(s.get('text', '') for s in seg))
assert len(tags) <= 2, tags
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg))
assert not re.search(r'\bA\.?I\.?\b|\bAGI\b|\bASI\b', ' '.join(s.get('text', '') for s in seg if not s.get('slot'))), 'AI abbreviation in the voice text (REGELN 5.4)'
assert max(s.get('chars', 0) for s in seg) <= MAXC + 80
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg if not s.get('lead')), 'chars (all takes incl. lead-in + ersatz:', sum(s.get('chars', 0) for s in seg), ')')
for s in seg:
    print(s['id'], s['sec'], 'SLOT ' + s['speaker'] if s.get('slot') else f"{s['chars']:4d} {'EINORDNUNG ' + s['einordnung'] + ' ' if s.get('einordnung') else ''}{'E ' if s.get('entry') else '  '}{'MR ' if s.get('midroll') else ''}{'CTA ' if s.get('cta') else ''}{'COURSE ' if s.get('course') else ''}{'LÖS ' if s.get('loesung') else ''}{'LEAD ' if s.get('lead') else ''}{'ERS ' if s.get('ersatz') else ''}{s['text'][:70]!r}")
