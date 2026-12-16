#!/usr/bin/env python3
"""Film 100 'The Day Poverty Ends, in 2050' · skript/vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 95 make_segments.py.
vo-v3 = one paragraph per line; '>>> CLIP: Speaker: "quote"' lines are the interview clip slots C1 Lawson · C2 Blumenstock · C3 Rajan · C4 Mottley (in that order).
Each becomes its own take with 'card': Cx (the QUOTE CARD fallback: same voice, quote words only; build_vo.py turns it into a clip slot unless QUOTE_CARDS=1).
vo-v3 has NO [MID-ROLL] markers: the three mid-roll questions (skript-v3.md) are matched by MR_ENDS (end of a paragraph); such a paragraph closes its take and the next
take gets >= 1.7 s of air (build_vo.py). Voice text = script text ('A.I.' as written = two letters, years spelled out). NEVER [softly]/[whispers]/[quietly]/[hushed].
[pause] marks of skript-v3.md (after 'Zero.', 'Every year.', 'Because they built this.') are applied in build_vo.py (PAUSE_AFTER), not in the voice text.
Sections = the 11 chapters of skript-v3.md: 1 hook · 2 one in ten · 3 finding: Togo (C1, MR1) · 4 paying: family + phone (subscribe 1) · 5 the price (C2) ·
6 counter-voice: growth (C3, MR2) · 7 floor and ladder · 8 who pays where countries can't (C4) · 9 the last mile (MR3) · 10 the big answer + 12 months · 11 close.
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '../../skript/vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
SECS = [('1', 'This is the day poverty ends.'), ('2', 'Today, that counter would read'), ('3', 'Because first, you have to find them.'), ('4', 'Family. Migrants send home'),
        ('5', 'So who pays for the floor, and how much?'), ('6', "But most of the poverty that has already ended"), ('7', 'Not with a floor alone.'),
        ('8', "So who pays where countries can't?"), ('9', 'By twenty forty, the counter'), ('10', 'So what has to happen for you to see this day?'), ('11', 'Back to that day in twenty fifty.')]
MR_ENDS = ('and no government sends it. So who does?', 'how does anyone climb out?', 'reach zero in a war zone?')
CLIP_IDS = ['C1', 'C2', 'C3', 'C4']
DEFAULT_TAG = 'calm, conversational'
START_TAG = {}
MAXC = 480
SPLIT_BEFORE = ('This channel exists', 'Want to learn how', 'In Lomé, the team', 'Ending poverty was affordable', 'So here\'s the plan', 'In this twenty fifty',
                'In this future', 'Then there\'s interest.', 'And A.I. could saw off',
                'Now picture money', 'Because right now', 'Today\'s trend already', 'The first steps fit')
CLIP = re.compile(r'^>>>\s*CLIP:\s*([^:"]+):\s*"(.*)"\s*$')
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
def voice_quote(q):
    q = q.strip(); q = q[0].upper() + q[1:]
    if q[-1] not in '.?!': q += '.'
    return re.sub(r'\bAI\b', 'A.I.', q).replace('A.I..', 'A.I.')
seg, n, si, sec, cur, ci = [], 0, 0, None, [], 0
def flush():
    global n, cur
    if not cur: return
    text = '\n\n'.join(cur); first = not seg
    tag = DEFAULT_TAG if first else next((t for k, t in START_TAG.items() if text.startswith(k)), None)
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': (f'[{tag}] ' if tag else '') + text, 'chars': len(text)}); n += 1; cur = []
for l in paras:
    m = CLIP.match(l)
    if m:
        flush(); who, q = m.groups(); vq = voice_quote(q); k = CLIP_IDS[ci]; ci += 1
        seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vq, 'chars': len(vq), 'card': k, 'speaker': who.strip(), 'quote': q.strip(), 'words': len(q.split())}); n += 1
        continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and l.startswith(SPLIT_BEFORE): flush()
    elif cur and sum(len(x) + 2 for x in cur) + len(l) > MAXC: flush()
    cur.append(l)
    if l.endswith(MR_ENDS):
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si])
for s in seg:
    if s['text'].replace(f'[{DEFAULT_TAG}] ', '').startswith('This channel exists'): s['cta'] = True
    if s['text'].startswith('Want to learn how'): s['course'] = True
# Retakes (Whisper check): the text SENT to ElevenLabs differs from the script only here; 'text' stays the script (alignment + subtitles).
# t08 v1/v2 'Family.' swallowed (Whisper dropped it) -> v3 'Family...' (clear word + pause; Whisper hears 'Finally' -> ear check).
# t36 v1 'Lomé' heard 'Lumi' -> v2 IPA (Whisper: 'Lome'). t17 'A.I.' heard 'I' in v1 'A.I.', v2 'A. I.', v3 'AI'; 15.12. formant check: v1 really says 'I'
# (F2 low -> high, no EY glide) -> v5 'A-I' (Whisper: 'And AI could saw off', EY -> AY glide like the other A.I.s); v4 IPA /ˌeɪˈaɪ/ had 'A.I.' but an r-coloured 'saw' (Whisper 'soar').
VOICE = {'Family. Migrants send home': ('Family. Migrants', 'Family...\n\nMigrants'), 'In Lomé, the team': ('In Lomé,', 'In /loʊˈmeɪ/,'), 'And A.I. could saw off': ('And A.I. could', 'And A-I could')}
for s in seg:
    for k, (a, b) in VOICE.items():
        if s['text'].startswith(k): s['voice'] = s['text'].replace(a, b, 1)
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert [s['card'] for s in seg if s.get('card')] == CLIP_IDS
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg)), 'forbidden tag'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len(seg), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars')
for s in seg: print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'MR' if s.get('midroll') else '', s.get('card', ''), s['text'][:80].replace('\n', ' / '))
