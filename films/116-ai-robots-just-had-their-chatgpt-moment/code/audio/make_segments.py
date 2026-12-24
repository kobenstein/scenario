#!/usr/bin/env python3
"""Film 116 'AI Robots Just Had Their ChatGPT Moment' · skript-final-v7.md -> segments.json (takes for ElevenLabs v4 + clip slots).
Template: Film 115 make_segments.py (lead / slot / ersatz per clip) + Film 123 (TAGS only in the voice text, 'script' keeps the words for the subtitles).
Paragraphs are separated by blank lines. Markers in the script: [CLIP Cn] (a slot; the quote wording comes from faktencheck-v7.md (d), QUOTES below),
[MID-ROLL] (closes the take before it: 'midroll'), [LÖSUNG] (start of the solution part: the next take gets 'loesung'), [pause] (the take before it gets 'pause').
Per clip: the LAST sentence of the paragraph before [CLIP Cn] is its own lead-in take ('lead': Cn); then the slot; then an ersatz take ('ersatz': Cn) = lead-in +
the quote read by the narrator = the quote-card fallback (REGELN §7), used only when the clip wav is missing (build_vo.py decides per clip).
Subscribe calls ('cta') and course lines ('course') are their own takes. Voice text = script text + sparse direction tags. NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [skript.md] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'skript-final-v7.md')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
# sections (levels) = first words of the paragraph that opens them
SECS = [('H', 'Artificial intelligence robots just had'), ('1', 'The robot in that kitchen runs'), ('2', 'Think about what your body does'),
        ('3', 'For decades, then, robots did'), ('4', "Two clues say it's closer."), ('5', 'You probably remember your first chat'),
        ('6', 'Brooks, the man with the bet'), ('7', 'Trust the skeptics on the timing.'), ('8', 'Two people with the same job title'),
        ('9', 'Some night in the twenty-thirties.'), ('10', 'You will, if you watch the right thing.')]
# quotes exactly as in faktencheck-v7.md (d) ("Wording (checked against the recording)"); first letter capitalised only for the narrator's ersatz line
QUOTES = {'C1': ('Physical Intelligence (narrator of the pi one film)', "The robot wasn't explicitly trained for this prompt, and it has never seen this kitchen or these specific items before."),
          'C3': ('Deepak Pathak', 'we have no data. There is no internet of robotics data'),
          'C13': ('Rodney Brooks', "some of the companies are saying we're doing deployments in the home. Oh, and by the way, they're being tele-opted remotely."),
          'C5': ('Carolina Parada', "that's not the case today. Today we're very much in research land."),
          'C8': ('Sergey Levine', "right now we're going to see seemingly slower progress in terms of robots being around us until there's enough of them, and then it takes off.")}
# sparse direction tags (STANDARD-STIMME.md: at most one per paragraph, at the start; allowed: calm/conversational, thoughtful, curious, wry)
TAGS = {'Artificial intelligence robots just had': '[calm, conversational]', 'Think about what your body does': '[curious]', 'And yet you\'ve seen the videos': '[wry]',
        'You probably remember your first chat': '[thoughtful]', 'Trust the skeptics on the timing.': '[thoughtful]', 'Learn a trade, they said.': '[wry]',
        'Some night in the twenty-thirties.': '[calm, conversational]', 'The mind arrived first.': '[thoughtful]'}
VOICE = []   # (regex, replacement) for the voice text only; none needed: the script already says 'artificial intelligence', years are spelled out
MAXC = 520
paras = [p.strip() for p in re.split(r'\n\s*\n', open(SRC, encoding='utf8').read()) if p.strip()]
seg, n, si, sec, cur = [], 0, 0, None, []
pend = {}   # flags for the next take ('loesung')
def voice(p):
    t = p
    for a, b in VOICE: t = re.sub(a, b, t)
    tag = next((v for k, v in TAGS.items() if p.startswith(k)), None)
    return (tag + ' ' if tag else '') + t
def add(script, text=None, **kw):
    global n, pend
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': text if text is not None else voice(script), 'script': script, 'chars': len(script), **pend, **kw}); n += 1; pend = {}
def flush(**kw):
    global cur
    if not cur: return
    add('\n\n'.join(cur), '\n\n'.join(voice(p) for p in cur), **kw); cur = []
sent = lambda t: re.split(r'(?<=[.!?:"”])\s+(?=[A-Z"“])', t)
for l in paras:
    if l == '[MID-ROLL]': flush(); seg[-1]['midroll'] = True; continue
    if l == '[pause]': flush(); seg[-1]['pause'] = True; continue
    if l == '[LÖSUNG]': flush(); pend['loesung'] = True; continue
    m = re.fullmatch(r'\[CLIP (C\d+)\]', l)
    if m:
        k = m[1]; who, quote = QUOTES[k]
        last = cur.pop(); ss = sent(last); lead = ss[-1]; rest = ' '.join(ss[:-1]).strip()
        if rest: cur.append(rest)
        flush(); add(lead, lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who, 'quote': quote})
        q = quote[0].upper() + quote[1:]
        if not q.endswith(('.', '?', '!')): q += '.'
        add(f'{lead} "{q}"', ersatz=k)
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]): flush(); sec = SECS[si][0]; si += 1
    own = bool(re.search(r'\bsubscribe\b', l, re.I)) or l.startswith('Want to learn how films')
    if own or (cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC): flush()
    cur.append(l)
    if own: flush(**({'course': True} if l.startswith('Want to learn how films') else {'cta': True}))
flush()
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
C = lambda k: sum(1 for s in seg if s.get(k))
assert (C('cta'), C('course'), C('midroll'), C('slot'), C('loesung'), C('pause')) == (2, 2, 5, 5, 1, 1), [C(k) for k in ('cta', 'course', 'midroll', 'slot', 'loesung', 'pause')]
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg))
# every script word is in exactly one non-ersatz take, in order (nothing dropped, nothing doubled)
words = lambda t: re.sub(r'\[[^\]]*\]', ' ', t).split()
src_words = [w for p in paras if not re.fullmatch(r'\[[^\]]*\]', p) for w in p.split()]
take_words = [w for s in seg if 'script' in s and not s.get('ersatz') for w in words(s['script'])]
assert src_words == take_words, 'script words lost or doubled'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
for s in seg:
    print(s['id'], s['sec'], 'SLOT ' + s['speaker'] if s.get('slot') else f"{s['chars']:4d} {' '.join(k.upper() for k in ('midroll', 'cta', 'course', 'loesung', 'pause') if s.get(k))} {'LEAD ' + s['lead'] if s.get('lead') else ''}{'ERS ' + s['ersatz'] if s.get('ersatz') else ''} {s['script'][:70]!r}")
print(C('text'), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars (all takes);', sum(s.get('chars', 0) for s in seg if not s.get('ersatz')), 'without ersatz;', len(src_words), 'script words')
