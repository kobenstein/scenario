#!/usr/bin/env python3
"""Film 129: skript/vo-v10.txt -> segments.json, the takes for the voice (ElevenLabs v4 through fal). After film 111.

Markers, each on its own line: [MID-ROLL], [LÖSUNG], [pause] (air inside a take: 'pauses' = word index after which it opens),
[CLIP Cn] with the wording behind it. Paragraphs are joined to takes of up to MAX characters inside a chapter.
usage: make_segments.py [vo.txt] [segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SOURCE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..', 'skript', 'vo-v10.txt')
TARGET = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CLIPS = json.load(open(os.path.join(HERE, 'clips_cfg.json'), encoding='utf8'))
CHAPTERS = [('H', 'Machines are learning to do'), ('1', "I'd set the amount myself."), ('2', 'I started over, in fresh'), ('3', 'Somebody had already asked'),
            ('4', 'You get there, and your badge'), ('5', 'The machines went looking'), ('6', 'And somewhere in there I noticed'),
            ('7', 'Claude says the chance'), ('S', 'Okay. Say it')]
COURSE = 'Want to learn how films like this are made?'
TAG = '[calm, conversational] [American accent] '
MAX, SEED = 480, 4301
SPELL, SEEDS = {}, {}
fix = os.path.join(HERE, 'retakes.json')      # {"seeds": {"t07": 4302}, "spell": {"t07": [["old", "new"]]}}
if os.path.exists(fix):
    r = json.load(open(fix)); SPELL, SEEDS = r.get('spell', {}), r.get('seeds', {})
segments, block, pauses, chapter, waiting, solution = [], [], [], None, list(CHAPTERS), False
def flush(**flags):
    global block, pauses, solution
    if not block: return
    n = sum(1 for s in segments if not s.get('slot'))
    total = len(' '.join(block).split())
    segments.append({'id': f't{n:02d}', 'sec': chapter, 'script': '\n\n'.join(block), **flags})
    if [p for p in pauses if p < total]: segments[-1]['pauses'] = [p for p in pauses if p < total]
    if total in pauses: segments[-1]['pause_after'] = True
    if solution: segments[-1]['solution'] = True; solution = False
    block, pauses = [], []
for text in [l.strip() for l in open(SOURCE, encoding='utf8') if l.strip()]:
    if text == '[MID-ROLL]':
        assert block[-1].endswith('?'), block[-1]; flush(midroll=True); continue
    if text == '[LÖSUNG]': flush(); solution = True; continue
    if text == '[pause]':
        if block: pauses.append(len(' '.join(block).split()))
        continue
    clip = re.match(r'\[CLIP (C\d+)\]', text)
    if clip:
        c = clip.group(1); flush(lead=c); a = CLIPS[c]
        segments.append({'id': c, 'sec': chapter, 'slot': True, **{k: a[k] for k in ('speaker', 'role', 'src', 'url', 'transcript', 'est_dur')}}); continue
    assert '[' not in text and not re.search(r'\d|\bA\.?I\.?\b', text), text
    parts = [text]
    if len(text) > 500:                       # the fireworks: split at sentences
        parts, cur = [], ''
        for x in re.split(r'(?<=[.?!”"]) (?=[A-Z])', text):
            if cur and len(cur) + len(x) > 400: parts.append(cur); cur = x
            else: cur = (cur + ' ' + x).strip()
        parts.append(cur)
    for k, p in enumerate(parts):
        if waiting and p.startswith(waiting[0][1]): flush(); chapter = waiting.pop(0)[0]
        elif k or p.startswith(COURSE) or (block and block[-1].startswith(COURSE)) or sum(len(q) + 2 for q in block) + len(p) > MAX: flush()
        block.append(p)
flush()
takes = [s for s in segments if not s.get('slot')]
for s in takes:
    v = s['script']
    for a, b in SPELL.get(s['id'], []): assert a in v, (s['id'], a); v = v.replace(a, b)
    s['voice'], s['seed'], s['chars'] = TAG + v, SEEDS.get(s['id'], SEED), len(s['script'])
    if 'subscribe' in v.lower(): s['cta'] = True
    if v.startswith(COURSE): s['course'] = True
assert not waiting, waiting
n = lambda k: sum(1 for s in segments if s.get(k))
print({k: n(k) for k in ('midroll', 'slot', 'lead', 'cta', 'course', 'solution', 'pauses', 'pause_after')})
json.dump(segments, open(TARGET, 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print(len(takes), 'takes', sum(len(s['script'].split()) for s in takes), 'words', sum(len(s['voice']) for s in takes), 'characters')
for s in segments: print(s['id'], s['sec'], s.get('chars', ''), s.get('pauses', ''), 'PA' if s.get('pause_after') else '', '|', (s.get('script') or s['transcript'])[:50].replace('\n', '/'), '…', (s.get('script') or '')[-45:].replace('\n', '/'))
