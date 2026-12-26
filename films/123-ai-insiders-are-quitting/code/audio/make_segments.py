#!/usr/bin/env python3
"""Film 123 · vo.txt -> segments.json (takes for ElevenLabs v4 + clip slots). Paragraphs are separated by blank lines.
[MID-ROLL] closes the take before it; [LÖSUNG] is ignored; [CLIP Cx] + quote line = a slot. Subscribe calls and course lines are their own takes.
TAGS / VOICE change only the text sent to the voice; 'script' keeps the words for the subtitles."""
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
SECS = [('H', 'People who build'), ('1', 'At Google, one of these'), ('2', 'At your school'), ('3', "It's already starting."), ('4', "At Coxon's office"),
        ('5', "And Coxon isn't the only one"), ('6', "At OpenAI, they weren't"), ('7', 'Somebody is trying it'), ('8', 'They want time.'), ('9', 'Somebody has, and he was'), ('10', 'A few years from now')]
SPLIT = ('Coxon could quit.', 'Somebody has to keep asking', 'Want to learn how films')
TAGS = {'People who build': '[calm, conversational]', 'It had thought about doing something sneaky': '[wry]', 'At your school': '[wry]', "It's already starting.": '[thoughtful]',
        'Imagine that your house': '[conversational]', 'Now one of those papers': '[thoughtful]', 'They want time.': '[thoughtful]', 'A few years from now': '[calm]'}
VOICE = [(r'\bAI\b', 'A.I.'), (r'Kokotajlo', 'Kokotailo'), (r'\bUS\b', 'U.S.')]
MAXC = 560
seg, cur, sec, si, n = [], [], None, 0, 0
def flush(**kw):
    global cur, n
    if not cur: return
    script = '\n\n'.join(cur); voice = []
    for p in cur:
        t = p
        for a, b in VOICE: t = re.sub(a, b, t)
        t = t.replace('A.I..', 'A.I.')
        tag = next((v for k, v in TAGS.items() if p.startswith(k)), None)
        voice.append((tag + ' ' if tag else '') + t)
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': '\n\n'.join(voice), 'script': script, 'chars': len(script), **kw}); n += 1; cur = []
P = [p.strip() for p in re.split(r'\n\s*\n', open(f'{H}/vo.txt', encoding='utf8').read()) if p.strip()]
Q = []
for p in P:
    for k in SPLIT:
        i = p.find(k)
        if i > 0: Q.append(p[:i].strip()); p = p[i:]
    Q.append(p)
for p in Q:
    if p == '[MID-ROLL]': flush(); seg[-1]['midroll'] = True; continue
    if p == '[LÖSUNG]': continue
    m = re.match(r'\[CLIP (C\d+)\]\s*\n(.*)', p, re.S)
    if m: flush(); seg.append({'id': m[1], 'sec': sec, 'slot': True, 'quote': m[2].strip()}); continue
    if si < len(SECS) and p.startswith(SECS[si][1]): flush(); sec = SECS[si][0]; si += 1
    own = p.startswith(SPLIT)
    if own or (cur and sum(map(len, cur)) + len(p) > MAXC): flush()
    cur.append(p)
    if own: flush(**({'course': True} if p.startswith('Want to') else {'cta': True}))
flush(); assert si == len(SECS), si
C = lambda k: sum(1 for s in seg if s.get(k))
assert (C('cta'), C('course'), C('midroll'), C('slot')) == (2, 2, 5, 7), [C(k) for k in ('cta', 'course', 'midroll', 'slot')]
json.dump(seg, open(f'{H}/segments.json', 'w'), indent=1, ensure_ascii=False)
for s in seg: print(s['id'], s['sec'], s.get('chars', 'SLOT'), [k for k in ('cta', 'course', 'midroll') if s.get(k)], (s.get('script') or s['quote'])[:60].replace('\n', ' '))
print(C('text'), 'takes', sum(s.get('chars', 0) for s in seg), 'chars')
