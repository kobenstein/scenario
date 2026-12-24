#!/usr/bin/env python3
"""Film 111 'AI Insiders: 2027 Will Feel Like 10 Years' · code/audio/vo.txt -> segments.json (takes for ElevenLabs v4). Template: film 105 make_segments.py (via film 113).
vo.txt = one paragraph per line, made from skript/skript-v6.md (final after the fact check, 24.12.2026) by vo_from_skript.py. Markers:
  [CLIP Cx: speaker, source, "wording"] -> the running take ends here and is the clip's LEAD-IN ('lead': Cx, its last sentence frames the clip); then a slot
                  entry (id Cx, 'slot': True, est_dur from clips_cfg.json). Five slots in film order: C4 Clark (Nobel in April) · C5 Clark (autonomous companies)
                  · C2 Kokotajlo (jobs after superintelligence) · C1 Erdil (GTA VI, with Dwarkesh Patel's question) · C3 Erdil (10-20 % in three years).
                  build_vo.py puts the cut clip there (<clipwav>/Cx.wav) or, while there is no cut, a SILENT placeholder of est_dur
                  (C4 10.5 s · C5 6.5 s · C2 5 s · C1 8 s · C3 10 s).
  [MID-ROLL]      -> inline after the four questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut + music change.
  voice tags      only [calm, conversational] on the very first paragraph (skript-v6.md has no tags; vo_from_skript.py sets this one). 'script' (display,
                  subtitles, timing.json) drops it. NEVER [softly] / [whispers] / [quietly] / [hushed] (REGELN §5.4).
Chapters: H hook 'Get some sleep over Christmas.' (Clark, ten years in one, the bet, April, C4) · 1 'For thousands of years' (the machines' calendar: the
contests, a weekend beat a season, tenfold; MID-ROLL 1) · 2 'Not what most people fear.' (the pages of 2027: March pill, April, June 28 vaccine, Kaplan, July
five weeks, November C5; MID-ROLL 2) · 3 'Weigh the pages' (late-night math, Kokotajlo, C2, subscribe 1 + course 1, Goldman, 'can', the pilot; MID-ROLL 3) ·
4 'Make sure it's you.' (solution: get into the pilot, next November, Europe December 2, Clark and Marcus agree; MID-ROLL 4) · 5 'Not Marcus.' (Erdil, C1, C3,
Marcus, the bet, Pulitzer/Oscar/Nobel) · S "So how much of next year's ten years will reach you?" (close, sleep, New Year's Eve, subscribe 2 + course 2).
VOICE_FIX = TTS-only spellings of single words (display words stay the script's); RETAKE = per-take voice text for a retake (segments 'voice'),
SEED = per-take seed for a retake with the same text; filled after the Whisper check (see README).
usage: make_segments.py [vo.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'vo.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'Get some sleep over Christmas.'), ('1', 'For thousands of years'), ('2', 'Not what most people fear.'), ('3', 'Weigh the pages'),
        ('4', "Make sure it's you."), ('5', 'Not Marcus.'), ('S', "So how much of next year's ten years will reach you?")]
VOICE_FIX = {}   # e.g. {'A.I.': 'A-I'} for one word the voice swallows (film 100 t17)
RETAKE = {   # take id -> voice text sent instead of 'text' (retakes after the Whisper / breath check, see README)
    # t16: 'Is your job safe, then?' came out breathy (seeds 4301-4303, [calm, conversational] 4301/4302); as its own paragraph it is the least breathy (score +5.2)
    't16': "First, the machines get smarter than us. Only then do people lose their jobs. Not the other way around.\n\nIs your job safe, then?\n\nNot forever, and he doesn't pretend it is. But even on his fast timeline, your job isn't the first page to turn. And he still thinks people could slow the machines' calendar down. In his words: we have a shot.\n\nThis channel is betting on that shot: superintelligence that's good news for everyone. Will you take it with us? Subscribe.",
}
SEED = {'t02': 4302, 't30': 4302, 't00': 4302, 't06': 4302, 't14': 4302, 't23': 4302, 't32': 4302}   # take id -> seed of a retake with the same text (see README); all other takes 4301
# t02: seed 4301 and 4303 'Not someday.' -> Whisper 'Not Sunday'; t30: 4301 and 4303 'the Nobel.' -> Whisper 'the noble' / 'the Noble'
# t00 'Your paycheck.', t06 'It won.', t14 'It sounds logical.', t23 'A job.', t32 'This one can.': breathy at 4301 (check_takes), clean at 4302
MAXC = 480
SPLIT_BEFORE = ('Want to learn how', 'The money seems to back')   # the course line is its own take (no tag, plain voice); both course lines are the same words (the 2nd take reuses the 1st file, fal_urls.txt)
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
    if s['script'].endswith('Subscribe.'): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
    if s['id'] in RETAKE: s['voice'] = RETAKE[s['id']]; assert plain(s['voice']).replace(',', '') == plain(s['script']).replace(',', ''), s['id']
    s['seed'] = SEED.get(s['id'], 4301)
    assert s['chars'] <= 520, (s['id'], s['chars'])
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 2
assert sum(1 for s in seg if s.get('midroll')) == 4, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 5 and sum(1 for s in seg if s.get('lead')) == 5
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
