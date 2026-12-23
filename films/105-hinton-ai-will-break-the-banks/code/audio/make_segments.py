#!/usr/bin/env python3
"""Film 105 'Hinton: AI Will Break the Banks' · skript/vo-v3.txt -> segments.json (takes for ElevenLabs v4). Template: Film 102 make_segments.py.
vo-v3.txt = one paragraph per line, derived from skript/skript-v3.md by vo_from_skript.py (final after the fact check, 16.12.2026). Markers:
  [CLIP Kx: speaker, youtube-id time, "wording"] -> the running take ends here and is the clip's LEAD-IN ('lead': Kx, its last sentence frames the clip);
                  then a slot entry (id Kx, 'slot': True, est_dur from clips_cfg.json). build_vo.py puts the cut clip there (<clipwav>/Kx.wav) or, while
                  there is no cut, a SILENT placeholder of est_dur (K1 8 s · K3 12 s · K4b 9 s · K2 6 s).
  [pause]         -> ends the take; the next take starts PAUSE (1.5 s) later (build_vo.py). Film 105: once, before the core line 'Splitting your savings ...'.
  [MID-ROLL]      -> inline after the three questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut + music change.
  voice tags      [calm, conversational] [curious] [thoughtful] [warm] stay in the voice text 'text' exactly as the script places them (Jakob: the tags are
                  for the voice); 'script' (display, subtitles, timing.json) drops them. A paragraph that STARTS with a tag starts a new take, so every take
                  begins with at most one tag and a retake can drop it alone; tags inside a paragraph ('[curious] So why ... [calm, conversational] Because ...')
                  stay inline. NEVER [softly] / [whispers] / [quietly] / [hushed] (REGELN §5.4).
Chapters (skript-v3.md comments): H hook · 1 the preview (the agents' breakout) · 2 the clock (300 days, Ghana, Maryland, K3 Fed) · 3 plan B (three banks,
deposit insurance, the lockout, K4b Bailey, subscribe 1) · 4 who protects the bank (guardians, whistleblowers, examiners, the hotline, K2) · S close
(verdict, what to do, core line, subscribe 2, course line, last line).
VOICE_FIX = TTS-only spellings of single words (display words stay the script's); RETAKE = per-take voice text for a retake (segments 'voice'),
filled after the Whisper check (see README).
usage: make_segments.py [vo-v3.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v3.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'Geoffrey Hinton thinks A.I. will break the banks.'), ('1', 'That danger is no longer just theory.'), ('2', 'Your bank runs on software.'),
        ('3', 'Partly, yes.'), ('4', "The bank's guardians have started."), ('S', 'So is he right about the banks?')]
VOICE_FIX = {}   # e.g. {'A.I.': 'A-I'} for one word the voice swallows (film 100 t17)
RETAKE = {       # take id -> voice text sent instead of 'text' (retakes after the Whisper / breath check, see README)
    't09': '[calm, conversational] Is that fair? Hinton is no banker. He is an A.I. researcher making a forecast. In July, the Bank of England urged '
           'caution. Success in a test, it says, does not yet prove A.I. can reliably beat well-defended targets in the real world.',   # v1 [curious]: "He's", breathy question
    't10': '[calm, conversational] Not yet. But defending your bank is a race, against a clock. A weak spot is found. Then it must be fixed before '
           'someone uses it.',   # comma: without it the voice said "race against THE clock" (3 takes, 2 seeds; IPA did not help)
    't18': '[calm, conversational] Superintelligence. From the head of the Federal Reserve.',   # v1 [thoughtful]: breathy, quiet "Superintelligence."
}
SEED = {'t03': 4302, 't13': 4302, 't23': 4302}   # retakes with the same text and another seed (breathy sentences in v1); all other takes 4301
MAXC = 480
SPLIT_BEFORE = ('Want to learn how',)   # the course line is its own take (no tag, plain voice)
TAG = re.compile(r'\[(calm, conversational|curious|thoughtful|warm)\]\s*')
CLIP = re.compile(r'^\[CLIP\s+(K\d+[a-z]?):\s*([^,]+),\s*([^,]+),\s*"(.*)"\]$')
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
    if s['script'].startswith('This channel exists'): s['cta'] = True
    if s['script'].startswith('Want to learn how'): s['course'] = True
    if s['id'] in RETAKE: s['voice'] = RETAKE[s['id']]; assert plain(s['voice']).replace(',', '') == s['script'].replace(',', ''), s['id']
    s['seed'] = SEED.get(s['id'], 4301)
    assert s['chars'] <= 520, (s['id'], s['chars'])
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 1
assert sum(1 for s in seg if s.get('midroll')) == 3, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 4 and sum(1 for s in seg if s.get('lead')) == 4
assert sum(1 for s in seg if s.get('pause')) == 1
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg), re.I), 'forbidden tag'
assert not any('[' in s.get('script', '') for s in seg), 'marker left in a take'
assert not any(re.search(r'\[(?!calm, conversational\]|curious\]|thoughtful\]|warm\])', s.get('text', '')) for s in seg), 'unknown bracket in a voice text'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars (script);', sum(len(s.get('voice', s.get('text', ''))) for s in seg), 'chars sent incl. tags')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source'], s['est_dur'], 's'); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'MR' if s.get('midroll') else '', 'PAUSE' if s.get('pause') else '',
          'LEAD ' + s['lead'] if s.get('lead') else '', s['text'][:90].replace('\n', ' / '))
