#!/usr/bin/env python3
"""Film 108 'AI Can Now Hear and See Better Than Us! GPT 6.3 Astra' · vo-v3.txt -> segments.json (takes for ElevenLabs v4) + markers.json (picture markers).
Template: Film 103 make_segments.py. vo-v3 (15.12.2026, Ampelseite-Ersatz; vo-v2.txt stays for reference) = one paragraph per line. Lines in brackets are never spoken:
  [CLIP Kx: who, youtube-id, ZEITMARKE OFFEN (...), Thema: ...]   -> a 'slot' entry (no voice). Commas inside (...) do not split.
  [ERSATZ Kx: sentence]                                           -> its own take, 'ersatz': Kx (voiced NOW; build_vo.py drops it once <clipwav>/Kx.wav exists)
  [POST Fxx: ...] · [KARTE Gxx: ...] · [KARTE: ...] · [EINBLENDUNG: ...] -> markers.json only (picture cards). build_vo.py turns each into a time span.
FILM 108 RULE (notizen-texter.md 'ERSATZ-Regel'): the lead-in sentence before a clip ('OpenAI, on launch day:', 'Their verdict:' ...) STAYS in both versions.
It is the last sentence of the take before the slot ('lead': Kx): that take is voiced and used always; the clip (or the ersatz take) follows it. So every clip spot is a
take boundary, and `rerun.sh CLIPDIR` only swaps the ersatz take for the clip slot. vo-v3 has NO mid-roll markers (kritik.md §4: film < 8:00, none set).
Voice text = script text ('A.I.' and 'G.P.T.' as written), VOICE_FIX only for the TTS. NEVER [softly]/[whispers]/[quietly]/[hushed].
usage: make_segments.py [vo-v3.txt] [out segments.json] [out markers.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
OUTM = sys.argv[3] if len(sys.argv) > 3 else os.path.join(HERE, 'markers.json')
# chapters (notizen-texter.md 'Aufbau mit Zeiten' + chapter cards IT HEARS · IT SEES · IT BUILDS WHAT IT SEES · IT DOESN'T STOP · BETTER THAN US? · WHAT WILL YOU FIND?)
SECS = [('H', 'A.I. can now hear and see'), ('1', "It's called G.P.T."), ('2', 'Say your car makes a noise'), ('3', 'What happens when it watches?'), ('4', 'Seeing is one thing.'),
        ('5', 'Can it find a ship'), ('6', 'So does it really hear and see'), ('7', 'Back to our first question')]
LEADS = {'K1': 'OpenAI, on launch day:', 'K2': 'So she asked it to think like a golf coach.', 'K3': 'Then the design left the screen.', 'K4': 'Their verdict:'}
# TTS-only spellings (the script word stays in timing.json and the subtitles; build_vo.py puts the script words back).
# t13: v4 said 'Iland' for 'Ireland' (wizper: 'sunk off island', seed 4301 and 4302); spelled 'Ire-land' it says Ireland (wizper-checked, seed 4301 and 4302). Seed stays 4301.
VOICE_FIX = {'sunk off Ireland': 'sunk off Ire-land'}
DEFAULT_TAG = 'calm, conversational'
START_TAG = {'Hello World. The first words': 'thoughtful'}
MAXC = 500   # vo-v3: t13 (Vedamore block, 494 chars) stays ONE take, as in vo-v2 (480 would split it and renumber every take after it)
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'Hello World. The first words', 'Georgios Konstantopoulos', 'Tech writer Trung Phan', 'Sometimes it sees more',
                'Then Vlad Marian', 'It can even be wrong', 'People are already answering', "That's the new era.")
PAUSE_AFTER = ('Want to learn how',)   # build_vo.py: PAUSE (1.2 s) after this take (before the last line)
CLIP = re.compile(r'^\[CLIP\s+(K\d+):\s*(.*)\]$')
ERS = re.compile(r'^\[ERSATZ\s+(K\d+):\s*"?(.*?)"?\]$')
MARK = re.compile(r'^\[(POST|KARTE|EINBLENDUNG)(?:\s+([A-Z]+\d+))?\s*:\s*(.*)\]$')
def top_split(s):
    """split at commas outside (...)"""
    out, d, cur = [], 0, ''
    for ch in s:
        if ch == '(': d += 1
        elif ch == ')': d -= 1
        if ch == ',' and d == 0: out.append(cur.strip()); cur = ''
        else: cur += ch
    return out + [cur.strip()]
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, marks, n, si, sec, cur, pend, last_para = [], [], 0, 0, None, [], None, None
seen = {}
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'(?<![\w/]){re.escape(a)}(?![\w/])', b, t)
    return t
def add(text, **kw):
    global n
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vfix(text), 'script': text, 'chars': len(text), **kw}); n += 1
def flush(**kw):
    global cur
    if not cur: return
    text = '\n\n'.join(cur); first = not seg
    tag = DEFAULT_TAG if first else next((t for k, t in START_TAG.items() if text.startswith(k)), None)
    add(text, **kw); seg[-1]['text'] = (f'[{tag}] ' if tag else '') + seg[-1]['text']; cur = []
    if text.startswith(PAUSE_AFTER): seg[-1]['pause'] = True
for l in paras:
    m = CLIP.match(l)
    if m:
        k, rest = m.groups(); p = top_split(rest); who, yt, tm, topic = p[0], p[1], p[2], ', '.join(p[3:])
        assert cur and cur[-1].endswith(LEADS[k]), (k, cur[-1:] if cur else None)
        flush(lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who, 'source': f'{yt} {tm}', 'yt': yt, 'window': tm, 'topic': re.sub(r'^Thema:\s*', '', topic), 'lead_text': LEADS[k]}); pend = k
        continue
    m = ERS.match(l)
    if m:
        assert pend and m.group(1) == pend, l
        add(m.group(2).strip(), ersatz=pend); pend = None
        continue
    m = MARK.match(l)
    if m:
        kind, ref, body = m.groups(); ref = ref or {'EINBLENDUNG': 'E', 'KARTE': 'KX'}[kind] + str(sum(1 for x in marks if x['kind'] == kind.lower() and not re.match(r'[FGW]\d', x['ref'])) + 1)
        seen[ref] = seen.get(ref, 0) + 1
        marks.append({'mid': f'm{len(marks) + 1:02d}', 'kind': kind.lower(), 'ref': ref, 'n': seen[ref], 'after': last_para, 'text': body})
        continue
    assert not l.startswith('['), 'unknown marker: ' + l
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l); last_para = l
flush()
assert si == len(SECS), (si, SECS[si])
for s in seg:
    if s.get('slot'): continue
    if s['script'].startswith('This channel exists'): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('slot')) == 4 and sum(1 for s in seg if s.get('ersatz')) == 4 and sum(1 for s in seg if s.get('lead')) == 4
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
assert all(s['chars'] < 1200 for s in seg if 'chars' in s)
# each marker: the take that holds the paragraph before it
for mk in marks:
    tk = next(s for s in seg if 'script' in s and mk['after'] in s['script'].split('\n\n'))
    mk['take'] = tk['id']; mk['sec'] = tk['sec']
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
json.dump(marks, open(OUTM, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars;', len(marks), 'markers')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], '|', s['source'][:60]); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'LEAD ' + s['lead'] if s.get('lead') else '', 'ERSATZ ' + s['ersatz'] if s.get('ersatz') else '', s['text'][:80].replace('\n', ' / '))
for mk in marks: print(mk['mid'], mk['kind'], mk['ref'], mk['n'], mk['take'], '| after:', mk['after'][:50])
