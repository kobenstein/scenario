#!/usr/bin/env python3
"""Film 97 'Your Job in 2050 If We Get AI Right' · skript/vo-v6.txt -> segments.json (takes for ElevenLabs v4). Template: Film 95 make_segments.py.
vo-v6 = one paragraph per line. ONE PARAGRAPH = ONE TAKE (a paragraph over MAXC chars is split at sentence ends), so a fact-check edit re-renders only its own take:
every take carries 'key' = sha1(voice text + voice settings)[:10]; the mp3 lives in <work>/dl/vo-<key>.mp3 (fal_urls.txt: key url). A changed sentence = a new key = one
missing take (render_missing.py lists exactly those). 'id' (t00, t01 ...) is only the running number for reading the logs.
Markers: [CLIP Cx] quote -> clip slot (not voiced; build_vo.py lays the clip sound there, 0.9 s air around it) · [MID-ROLL] (own line) -> the take before it is a mid-roll
question ('midroll', next take after MIDROLL_GAP) · [pause] -> 0.8 s of silence cut in at that word ('pauses' = word index after which the pause sits; at the paragraph end
'pause_after'). Voice text = script text ('A.I.' as written, years spelled out), first take with [calm, conversational]. NEVER [softly]/[whispers]/[quietly]/[hushed].
Sections = chapters of text-v6.md: H hook · 1 Musk + core line · 2 the timesheet · 3 no 1 fifth day (MR1, C3, subscribe 1) · 4 no 2 dropped at 52 (MR2) · 5 no 3 A.I. against you
(C1, C6) · 6 no 4 the floor (MR3) · 7 Sandel (C5) · 8 price + path · 9 next 12 months, core line, subscribe 2, course, last line.
usage: make_segments.py [vo-v6.txt] [out segments.json]"""
import hashlib, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v6.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
VOICE = {'voice': 'akQnlreIUIoJxrTrosJj', 'stability': 0.3, 'similarity_boost': 0.75, 'seed': 4301}
SECS = [('H', 'Your job in twenty fifty'), ('1', 'Elon Musk has'), ('2', 'That day comes in steps'), ('3', 'First no:'), ('4', 'The second no is harder'),
        ('5', 'Right now, mostly'), ('6', 'Three lines.'), ('7', 'Harvard philosopher'), ('8', 'None of this is free'), ('9', 'In the next twelve months')]
DEFAULT_TAG = 'calm, conversational'
MAXC = 700
RESPELL = [(r'\bHymer\b', 'Heemer')]   # TTS-only phonetic respelling (Hymer = /ˈhiːmɐ/, HEE-mer); 'text' (subtitles, alignment, checks) keeps the script word
CLIP = re.compile(r'^\[CLIP\s+(C\d+)\]\s*(.+)$')
norm = lambda w: re.sub(r"[^a-z']", '', w.lower().replace('’', "'"))
def key(text): return hashlib.sha1(json.dumps([text, VOICE], sort_keys=True).encode()).hexdigest()[:10]
def sentences(p): return re.findall(r'.+?(?:[.?!]["”]?(?:\s+\[pause\])?(?=\s|$)|$)', p.strip())
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, si, sec = [], 0, None
def take(raw):
    raw = raw.strip(); first = not any('text' in s for s in seg)
    toks, pauses, pause_after = [], [], False
    for w in raw.split():
        if w == '[pause]':
            if toks: pauses.append(len(toks))
            continue
        if norm(w): toks.append(w)
    if pauses and pauses[-1] == len(toks): pauses.pop(); pause_after = True
    text = re.sub(r'\s+', ' ', raw.replace('[pause]', ' ')).strip()
    vt = (f'[{DEFAULT_TAG}] ' if first else '') + text
    tts = vt
    for a, b in RESPELL: tts = re.sub(a, b, tts)
    s = {'id': f't{len(seg):02d}', 'key': key(tts), 'sec': sec, 'text': vt, 'chars': len(text)}
    if tts != vt: s['tts'] = tts
    if pauses: s['pauses'] = pauses
    if pause_after: s['pause_after'] = True
    seg.append(s)
for l in paras:
    if l == '[MID-ROLL]':
        assert seg and 'text' in seg[-1], 'MID-ROLL must follow a voiced paragraph'; seg[-1]['midroll'] = True; continue
    if si < len(SECS) and l.startswith(SECS[si][1]): sec = SECS[si][0]; si += 1
    m = CLIP.match(l)
    if m:
        seg.append({'id': m.group(1), 'sec': sec, 'clip': True, 'quote': m.group(2).strip()}); continue
    if len(l) <= MAXC: take(l); continue
    cur = ''
    for snt in sentences(l):
        if cur and len(cur) + len(snt) > MAXC: take(cur); cur = ''
        cur += ' ' + snt
    take(cur)
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
for s in seg:
    if 'text' not in s: continue
    t = s['text'].replace(f'[{DEFAULT_TAG}] ', '')
    if t.startswith('This channel exists'): s['cta'] = True
    if t.startswith('Want to learn how'): s['course'] = True
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 1
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert [s['id'] for s in seg if s.get('clip')] == ['C3', 'C1', 'C6', 'C5'], [s['id'] for s in seg if s.get('clip')]
assert len({s['key'] for s in seg if 'key' in s}) == sum(1 for s in seg if 'key' in s), 'duplicate take text'
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
tk = [s for s in seg if 'text' in s]
print(len(tk), 'takes;', sum(s['chars'] for s in tk), 'chars;', len(seg) - len(tk), 'clip slots')
for s in seg: print(s['id'], s['sec'], s.get('key', ''), s.get('chars', ''), 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'MR' if s.get('midroll') else '', 'P' + str(s.get('pauses', '')) if s.get('pauses') else '', 'P_END' if s.get('pause_after') else '', (s.get('text') or s.get('quote'))[:70])
