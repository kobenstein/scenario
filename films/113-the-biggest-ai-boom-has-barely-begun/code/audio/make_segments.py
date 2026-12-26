#!/usr/bin/env python3
"""Film 113 'The Biggest AI Boom Has Barely Begun' · code/audio/vo.txt -> segments.json (takes for ElevenLabs v4). Template: film 105 make_segments.py.
vo.txt = one paragraph per line, made from skript/vo-v4.txt (final, 23.12.2026) by vo_from_skript.py. Markers:
  [CLIP C1: speaker, source, "wording"] -> the running take ends here and is the clip's LEAD-IN ('lead': C1, its last sentence 'Years into the boom, listen
                  to what he says about timing.' frames the clip); then a slot entry (id C1, 'slot': True, est_dur 13 s from clips_cfg.json). build_vo.py puts
                  the cut clip there (<clipwav>/C1.wav) or, while there is no cut, a SILENT placeholder of est_dur.
  [MID-ROLL]      -> inline after the five questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut + music change.
  voice tags      only [calm, conversational] on the very first paragraph (vo-v4.txt has no tags; vo_from_skript.py sets this one). 'script' (display,
                  subtitles, timing.json) drops it. NEVER [softly] / [whispers] / [quietly] / [hushed] (REGELN §5.4).
Chapters (= the row-id sections of docs/MOTION.md and tools/est_timing113.py): H hook 'The biggest artificial' · 1 'Start with the place.' (the open
water, the baker, the one in five) · 2 'Because artificial intelligence itself' (the shoebox, the Tuesdays, Thomson Reuters, C1 Altman, Jasper, OpenClaw,
the openings close; subscribe 1 + course line) · 3 'So being first alone' (two speeds, Legora, the six dollars, the roofer, age, the warning) ·
S 'Go back up the stairs' (the call to the baker, both speeds, subscribe 2 + course line, the note in your phone).
VOICE_FIX = TTS-only spellings of single words (display words stay the script's); RETAKE = per-take voice text for a retake (segments 'voice'),
SEED = per-take seed for a retake with the same text; filled after the Whisper check (see README).
usage: make_segments.py [vo.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'The biggest artificial'), ('1', 'Start with the place.'), ('2', 'Because artificial intelligence itself'), ('3', 'So being first alone'), ('S', 'Go back up the stairs')]
VOICE_FIX = {}   # e.g. {'A.I.': 'A-I'} for one word the voice swallows (film 100 t17)
RETAKE = {}   # take id -> voice text sent instead of 'text' (retakes after the Whisper / breath check, see README)
SEED = {'t33': 4302, 't34': 4302, 't41': 4302}   # t41: Whisper heard 'four and five' (seed 4301); t33/t34: breath score ('The checking.' +11.4, 'It keeps coming true.' +5.3) -> 4302 lower; take id -> seed of a retake with the same text; all other takes 4301
MAXC = 480
SPLIT_BEFORE = ('Want to learn how', 'And that note in your phone')   # the course line is its own take (no tag, plain voice); film 113: the last lines after the 2nd course line are their own take too
TAG = re.compile(r'\[(calm, conversational|curious|thoughtful|warm)\]\s*')
CLIP = re.compile(r'^\[CLIP\s+(C\d+[a-z]?):\s*([^,]+),\s*([^,]+),\s*"(.*)"\]$')
MR = '[MID-ROLL]'
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur = [], 0, 0, None, []
plain = lambda t: re.sub(r'\s+', ' ', TAG.sub('', t)).strip()
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'(?<![\w.]){re.escape(a)}(?![\w])', b, t)
    return t
def flush(**kw):
    global cur, n
    if not cur: return
    text = '\n\n'.join(cur); script = '\n\n'.join(plain(p) for p in cur)
    m = TAG.match(text)
    seg.append({'id': f't{n:02d}', 'sec': sec, 'text': vfix(text), 'script': script, 'chars': len(script), 'tag': m.group(1) if m else None, **kw}); n += 1; cur = []
for l in paras:
    m = CLIP.match(l)
    if m:   # clip spot: the running take is its lead-in; then the slot
        k, who, src, words = m.groups(); c = CFG[k]
        assert cur, k
        assert words == c['transcript'], k
        flush(lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'role': c.get('role'), 'source': src.strip(), 'tc_note': c.get('tc_note'),
                    'wording': words, 'est_dur': c['est_dur'], 'lower_third': c.get('lower_third'), 'url': c.get('url')})
        continue
    if l == '[pause]':
        flush(); seg[-1]['pause'] = True
        continue
    p0 = plain(l)
    if si < len(SECS) and p0.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (TAG.match(l) or p0.startswith(SPLIT_BEFORE)): flush()
    elif cur and sum(len(plain(x)) + 2 for x in cur) + len(p0) > MAXC: flush()
    mr = l.endswith(MR)
    if mr: l = l[: -len(MR)].strip()
    cur.append(l)
    if mr:
        flush(); seg[-1]['midroll'] = True
flush()
assert si == len(SECS), (si, SECS[si] if si < len(SECS) else None)
for s in seg:
    if 'text' not in s: continue
    if 'Then subscribe.' in s['script']: s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
    if s['id'] in RETAKE: s['voice'] = RETAKE[s['id']]; assert plain(s['voice']).replace(',', '') == s['script'].replace(',', ''), s['id']
    s['seed'] = SEED.get(s['id'], 4301)
    assert s['chars'] <= 520, (s['id'], s['chars'])
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 2
assert sum(1 for s in seg if s.get('midroll')) == 5, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 1 and sum(1 for s in seg if s.get('lead')) == 1
assert sum(1 for s in seg if s.get('pause')) == 0
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg), re.I), 'forbidden tag'
assert not any('[' in s.get('script', '') for s in seg), 'marker left in a take'
assert not any(re.search(r'\[(?!calm, conversational\]|curious\]|thoughtful\]|warm\])', s.get('text', '')) for s in seg), 'unknown bracket in a voice text'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars (script);', sum(len(s.get('voice', s.get('text', ''))) for s in seg), 'chars sent incl. tags')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source'], s['est_dur'], 's'); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'MR' if s.get('midroll') else '', 'PAUSE' if s.get('pause') else '',
          'LEAD ' + s['lead'] if s.get('lead') else '', s['text'][:90].replace('\n', ' / '))
