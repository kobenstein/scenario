#!/usr/bin/env python3
"""Film 102 'The Earth in 2050 If We Get AI Right' · vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 103 make_segments.py.
vo-v3 = one paragraph per line (final after the fact check, 15.12.2026). Markers:
  [CLIP Cx: Name, youtube-id, mm:ss–mm:ss (...), "wording"]  -> three entries per clip spot (like #103 lead / slot / ersatz):
       'lead': Cx   the take that ends right before the clip (its last sentence names the speaker). Used in BOTH modes here: the
                    lead-in works with the clip and with the quote card, so it is always voiced and always on the timeline.
       'slot': True the clip slot (id Cx): with <clipwav>/Cx.wav build_vo.py puts the clip's own sound and length here.
       'ersatz': Cx the ERSATZ (today): a SILENT quote-card slot of ~clip length (clips.json dauer_s); the card shows the wording,
                    the narrator says nothing (no spoken ersatz take needed: the lead-in already frames the quote).
  [ZITATKARTE: Name, ...: "quote"]  -> not spoken. The next paragraph (the narrator reads the quote) becomes its own take with 'card': Zn;
                    build_vo.py writes the card span (first word .. end of the last sentence with a quote mark) into timing.json 'quotes'.
  [pause]         -> ends the take; the next take starts PAUSE s later (build_vo.py).
  [MID-ROLL]      -> inline after the three questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut.
Chapters = text-v2.md: H hook · 1 the scale, weight 1 · 2 weight 2 · 3 the turn (Amazon, subscribe 1) · 4 the rule and two ways · 5 the price and the
counter-voice · 6 Punjab · 7 recovery, dates, what it asks of you · S close (2050, subscribe 2, course, last line).
Voice text = script text ('A.I.' as written, years spelled out). Tags very sparse: only [calm, conversational] on t00. NEVER [softly]/[whispers]/[quietly]/[hushed].
(t16 was first voiced with [thoughtful]: it came out breathy and quiet, 'A.I.' hardly audible (Whisper: 'I won't decide'); retake v2 without a tag.)
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CLIPS = {c['id']: c for c in json.load(open(os.path.join(FILM, 'clips.json')))}   # research: dauer_s, bauchbinde, wording
# chapters (text-v2.md, section 4): id, first words of the paragraph that opens it
SECS = [('H', 'This is the Earth in twenty fifty.'), ('1', 'Picture an old balance scale.'), ('2', 'Not yet. All of Japan'), ('3', 'The answer comes from a rainforest.'),
        ('4', 'So the direction has to be set first'), ('5', 'Because right now, limits are being loosened.'), ('6', 'Punjab, Pakistan.'),
        ('7', 'Ask the green sea turtle.'), ('S', 'Twenty fifty. You step outside again.')]
CARDS = {'Michael Liebreich': 'Z1', 'Alex Epstein': 'Z2'}   # the two quote cards the narrator reads ([ZITATKARTE: ...])
VOICE_FIX = {}   # TTS-only spellings (display words stay the script's)
DEFAULT_TAG = 'calm, conversational'
START_TAG = {}   # was {"A.I. won't decide ...": 'thoughtful'} (t16 v1, too breathy: dropped 15.12.)
MAXC = 480
SPLIT_BEFORE = ('In America, a new A.I.', 'Start in Louisiana.', 'Now multiply that town.', "The industry's answer", 'In India, tens of millions', 'And A.I. money now pays',
                'But awake is not a direction.', "What changed? Not the technology.", "That's what both camps miss.", "A.I. won't decide what happens", 'This channel exists',
                'A new data center gets its grid', 'Ireland already requires', 'And for everything else that burns', 'A limit says how much', "Others want power that doesn't",
                'Nobody in those rooms', 'Cheaper and faster may both', 'Take an economist', 'Yes, the rule costs.', 'Around four hundred thousand', 'Abundant energy is not',
                'That quiet building takes', 'Twenty twenty-seven, the next', "We're not on track.", 'Say yes to the power line', "It doesn't ask for guilt.",
                'Now you know what that long', 'Want to learn how', 'And on a beach somebody guarded', 'You step outside. Clean air.', 'Today, people fight')
CLIP = re.compile(r'^\[CLIP\s+(C\d+):\s*([^,]+),\s*([^,]+),\s*([^,(]+?)\s*(\([^)]*\))?\s*,\s*"(.*)"\]$')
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
assert sum(1 for s in seg if s.get('slot')) == 2 and sum(1 for s in seg if s.get('ersatz')) == 2 and sum(1 for s in seg if s.get('lead')) == 2
assert sum(1 for s in seg if s.get('card')) == 2 and sum(1 for s in seg if s.get('pause')) == 3
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
assert not any('[' in s.get('script', '') for s in seg), 'marker left in a take'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source'], s['est_dur'], 's'); continue
    if s.get('ersatz'): print(s['id'], s['sec'], 'ERSATZ quote card (silent)', s['dur'], 's'); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', 'PAUSE' if s.get('pause') else '', 'LEAD ' + s['lead'] if s.get('lead') else '',
          'CARD ' + s['card'] if s.get('card') else '', s['text'][:80].replace('\n', ' / '))
