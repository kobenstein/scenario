#!/usr/bin/env python3
"""Film 89 'Power in 2050 If We Get AI Right' · skript/vo-v6.txt -> segments.json (takes for ElevenLabs v4). Template: Film 102 make_segments.py.
vo-v6 = vo-v4 (approved by Jakob 16.12.2026) + the three [MID-ROLL] marks of text-v2.md (Werbe-Haken) + 'A.I.' spoken as 'artificial intelligence' (REGELN §5.4, Jakob 16.12.). One paragraph per line. Markers:
  [CLIP Kx: Name, youtube-id, hh:mm:ss.mmm–hh:mm:ss.mmm, "wording"]  -> three entries per clip spot (like #102 lead / slot / ersatz):
       'lead': Kx   the take that ends right before the clip (its last sentence names the speaker); always voiced.
       'slot': True the clip slot (id Kx): with <clipwav>/Kx.wav build_vo.py puts the clip's own sound and length here.
       'ersatz': Kx the ERSATZ: a SILENT quote-card slot of the clip's length (clips.json dauer_s), used only while the clip is missing.
  [MID-ROLL]      -> inline after the three questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut.
Chapters = text-v2.md: H hook · 1 WORK, TAXES, VOTE (K1 Kulveit, K4 Hinton, Holmes) · 2 two gifts (Bismarck, 1918) · 3 the leverage test (subscribe 1)
· 4 the deadline (K6 Brynjolfsson, MR2, Acemoglu, Ruhr vs. trade adjustment) · 5 who sits at the table (labs, Congress, taxes, K5) · 6 the deeper doubt
(MR3, Boehm) · S close (the street on paper, subscribe 2, course, granddaughter).
Voice text = script text ('A.I.' as written, years spelled out). Tags very sparse: only [calm, conversational] on t00. NEVER [softly]/[whispers]/[quietly]/[hushed].
Pauses of text-v2 ('Für die Hörfassung'): after "They didn't." · after "Your kids will." · after "Paper." · before the last paragraph: build_vo.py BREATH / GAP_AFTER.
usage: make_segments.py [vo-v6.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v6.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CLIPS = {c['id']: c for c in json.load(open(os.path.join(FILM, 'clips.json')))}   # research: dauer_s, bauchbinde, wording
# chapters (text-v2.md, Skript): id, first words of the paragraph that opens it
SECS = [('H', 'Power in twenty fifty'), ('1', 'Take an ordinary Monday.'), ('2', "They didn't. In the eighteen eighties"), ('3', 'So your objection is half right.'),
        ('4', 'The leverage holds. For now.'), ('5', 'So who is sitting at that table right now?'), ('6', 'But maybe your doubt goes deeper'), ('S', 'Go back to that street.')]
CARDS = {}   # no narrator-read quote cards in #89 (Holmes is read as part of a take; the picture shows his words)
VOICE_FIX = {}   # TTS-only spellings (display words stay the script's)
DEFAULT_TAG = 'calm, conversational'
START_TAG = {}
MAXC = 480
SPLIT_BEFORE = ('But those machines belong', 'They never shared because', 'So your utopia has a deadline', 'Jan Kulveit, a researcher', 'Not all of the work is going.',
                'The scholar Stephen Holmes', 'Two gifts, and neither', 'On one side, the owners.', 'Data centers need towns.', 'This channel exists',
                'Maybe not long.', "Germany's coal country", 'Two shocks. Two landings.', 'Both labs also lobby', 'Law starts with a vote.', 'And one page is still blank',
                'Part of that is true.', 'Wanting to be on top', 'Today, only the first pages', 'Want to learn how', 'On that street, your granddaughter')
CLIP = re.compile(r'^\[CLIP\s+([CK]\d+):\s*([^,]+),\s*([^,]+),\s*([^,(]+?)\s*(\([^)]*\))?\s*,\s*"(.*)"\]$')
CARD = re.compile(r'^\[ZITATKARTE:\s*([^,]+),\s*(.*?):\s*"(.*)"\]$')
PAUSE_L = re.compile(r'^\[pause\]$', re.I)
MR = '[MID-ROLL]'
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, pend_card = [], 0, 0, None, [], None
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'\b{re.escape(a)}\b', b, t)
    return t
def add(text, **kw):
    global n
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vfix(text), 'script': text, 'chars': len(text), **kw}); n += 1
def flush(**kw):
    global cur
    if not cur: return
    text = '\n\n'.join(cur); first = not any('text' in s for s in seg)
    tag = DEFAULT_TAG if first else next((t for k, t in START_TAG.items() if text.startswith(k) and not any(s.get('script', '').startswith(k) for s in seg)), None)
    add(text, **kw); seg[-1]['text'] = (f'[{tag}] ' if tag else '') + seg[-1]['text']; cur = []
for l in paras:
    m = CLIP.match(l)
    if m:   # clip spot: the running take ends here and is the lead-in; then slot + silent quote-card ersatz
        k, who, yt, tc, note, words = m.groups(); c = CLIPS[k]
        assert cur, k
        flush(lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'role': c.get('rolle'), 'source': f'{yt.strip()} {tc.strip()}', 'tc_note': (note or '').strip('() '),
                    'wording': words, 'est_dur': c['dauer_s'], 'lower_third': c.get('bauchbinde'), 'video': c.get('video')})
        seg.append({'id': k + 'e', 'sec': sec, 'ersatz': k, 'silent': True, 'kind': 'quote_card', 'dur': c['dauer_s'], 'speaker': who.strip(), 'quote': words,
                    'card_label': c.get('bauchbinde', '').replace('ORIGINAL FOOTAGE · ', ''), 'source': f'{yt.strip()} {tc.strip()}'})
        continue
    m = CARD.match(l)
    if m:   # quote card: not spoken; the next paragraph (narrator reads the quote) is its own take
        flush(); who, src, q = m.groups(); pend_card = {'card': CARDS[who.strip()], 'speaker': who.strip(), 'card_quote': q, 'card_source': src.strip()}
        continue
    if PAUSE_L.match(l):
        flush(); seg[-1]['pause'] = True
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    mr = l.endswith(MR)
    if mr: l = l[: -len(MR)].strip()
    if pend_card:
        flush(); cur.append(l); flush(**pend_card); pend_card = None
        continue
    cur.append(l)
    if mr:
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
for s in seg:
    if 'text' not in s: continue
    if s['script'].startswith('This channel exists'): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
    assert s['chars'] <= 520, (s['id'], s['chars'])
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 4 and sum(1 for s in seg if s.get('ersatz')) == 4 and sum(1 for s in seg if s.get('lead')) == 4
assert sum(1 for s in seg if s.get('card')) == 0 and sum(1 for s in seg if s.get('course')) == 1
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
assert not any('[' in s.get('script', '') for s in seg), 'marker left in a take'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source'], s['est_dur'], 's'); continue
    if s.get('ersatz'): print(s['id'], s['sec'], 'ERSATZ quote card (silent)', s['dur'], 's'); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', 'PAUSE' if s.get('pause') else '', 'LEAD ' + s['lead'] if s.get('lead') else '',
          'CARD ' + s['card'] if s.get('card') else '', s['text'][:80].replace('\n', ' / '))
