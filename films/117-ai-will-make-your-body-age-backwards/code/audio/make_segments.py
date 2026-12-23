#!/usr/bin/env python3
"""Film 117 'AI Will Make Your Body Age Backwards' · skript/vo-v6-ton.txt -> segments.json (takes for ElevenLabs v4). Template: film 105 make_segments.py.
vo-v6-ton.txt = one paragraph per line, made from skript/vo-v6.txt (final after the fact check, 23.12.2026) by vo_from_skript.py. Markers:
  [CLIP Cn: speaker, youtube-id time, "wording"] -> the running take ends here and is the clip's LEAD-IN ('lead': Cn, its last sentence frames the clip);
                  then a slot entry (id Cn, 'slot': True, est_dur from clips_cfg.json). build_vo.py puts the cut clip there (<clipwav>/Cn.wav) or, while
                  there is no cut, a SILENT placeholder of est_dur (C7 12 s · C3 15 s · C14 16 s; C4 and C6 are cut).
  [MID-ROLL]      -> inline after the five questions; the marker is removed, the paragraph ends its take ('midroll'): 1.7 s air + picture cut + music change.
  [LÖSUNG]        -> structure mark of the solution part: that paragraph starts a take flagged 'solution' (timing.json 'solution'); the voice never sees it.
Voice tags (STANDARD-STIMME.md: sparingly, at most one per paragraph, at its start; NEVER [softly] / [whispers] / [quietly] / [hushed], REGELN §5.4):
  vo-v6 carries none. Every take starts with TAG_DEFAULT '[calm, conversational]' (the takes are generated one by one; the same opening tag keeps the
  voice even from take to take); TAG = per-take exceptions. 'text' = what the voice gets (with the tag), 'script' = display/subtitle text (without).
Chapters (by content and the five mid-roll cuts): H hook (the mirror at sixty, cells remember) · 1 your real age (Dunedin, a machine looks) ·
2 organ clocks (blood, eleven readings, the eye, C7 Zhavoronkov) · 3 the book (epigenetic drift, mice, C4 Harvard, Simon, Yamanaka C3, OpenAI switches) ·
4 the pill (Insilico, rentosertib, the loop, subscribe 1, course 1, the honest limit) · 5 which part first + when (solution: blood map, eye, skin, thymus,
muscle, C6 Zhavoronkov, the checkup in the late 2030s) · 6 trust (Kaeberlein, C14, a clock can be fooled) · S close (verdict, what to do, the mirror again,
subscribe 2, course 2).
VOICE_FIX = TTS-only spellings of single words (display words stay the script's); RETAKE = per-take voice text for a retake (segments 'voice'),
SEED = per-take seed for a retake with the same text, both filled after the Whisper / breath check (see README).
usage: make_segments.py [vo-v6-ton.txt] [out segments.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v6-ton.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'segments.json')
CFG = json.load(open(os.path.join(HERE, 'clips_cfg.json')))
SECS = [('H', 'Artificial intelligence is learning to make your body age backwards.'), ('1', 'That sounds like a question for a laboratory.'),
        ('2', 'Take a single tube of your blood.'), ('3', 'We tend to picture aging as rust.'), ('4', "That idea has already been tried"),
        ('5', 'The map would come from your blood.'), ('6', 'The readings have to be trustworthy.'), ('S', 'So the verdict is this.')]
TAG_DEFAULT = 'calm, conversational'
TAG = {}          # take id -> tag instead of TAG_DEFAULT (None = no tag)
VOICE_FIX = {}    # e.g. {'Kaeberlein': 'Kay-ber-line'} for one word the voice gets wrong
RETAKE = {}       # take id -> voice text sent instead of 'text' (retakes after the Whisper / breath check, see README)
SEED = {'t14': 4302, 't17': 4303, 't25': 4302, 't42': 4303, 't45': 4304}   # retakes with the same text, another seed (all other takes 4301); see README 'Takes'
# t14: v1 said 'lad' for 'lab' (wizper + local Whisper) · t17 'The switches were real.' / t42 'The cut.' breathier than the film (breath score +6.9 / +5.6 -> +5.4 / none)
# t25 / t45 course line: v1 224 wpm (same text, same seed = the same take twice) -> two different takes, 215 / 224 wpm, plus a beat after each sentence (build_vo.py BREATH)
# tried and kept v1: t18 'Machines don't search like that.' and t28 'By sixty, …' score +6.6..+7.2 on all three seeds (sibilant words, not breath)
MAXC = 480
SPLIT_BEFORE = ('If software like this ends up', 'A future where that help reaches everyone', 'Want to learn how films like this are made?')   # subscribe calls and course lines are takes of their own
CTA = ('If software like this ends up', 'A future where that help reaches everyone')
CLIP = re.compile(r'^\[CLIP\s+(C\d+):\s*([^,]+),\s*([^,]+),\s*"(.*)"\]$')
MR, SOL = '[MID-ROLL]', '[LÖSUNG]'
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
seg, n, si, sec, cur, sol_next = [], 0, 0, None, [], False
plain = lambda t: re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]\s*', '', t)).strip()
def vfix(t):
    for a, b in VOICE_FIX.items(): t = re.sub(rf'(?<![\w.]){re.escape(a)}(?![\w])', b, t)
    return t
def flush(**kw):
    global cur, n, sol_next
    if not cur: return
    tid = f't{n:02d}'; script = '\n\n'.join(plain(p) for p in cur); tag = TAG.get(tid, TAG_DEFAULT)
    text = (f'[{tag}] ' if tag else '') + '\n\n'.join(cur)
    seg.append({'id': tid, 'sec': sec, 'text': vfix(text), 'script': script, 'chars': len(script), 'tag': tag, **({'solution': True} if sol_next else {}), **kw})
    n += 1; cur = []; sol_next = False
for l in paras:
    m = CLIP.match(l)
    if m:   # clip spot: the running take is its lead-in; then the slot
        k, who, src, words = m.groups(); c = CFG[k]
        assert cur, k
        assert words == c['transcript'], k
        flush(lead=k)
        seg.append({'id': k, 'sec': sec, 'slot': True, 'speaker': who.strip(), 'role': c.get('role'), 'source': src.strip(), 'tc_note': c.get('tc_note'),
                    'wording': words, 'est_dur': c['est_dur'], 'lower_third': c.get('lower_third'), 'lt_name': c.get('lt_name'), 'lt_sub': c.get('lt_sub'), 'url': c.get('url')})
        continue
    if l.startswith(SOL):
        flush(); l = l[len(SOL):].strip(); sol_next = True
    p0 = plain(l)
    if si < len(SECS) and p0.startswith(SECS[si][1]):
        flush(); sec = SECS[si][0]; si += 1
    elif cur and (p0.startswith(SPLIT_BEFORE) or plain(cur[-1]).startswith(SPLIT_BEFORE[-1])): flush()   # the course line also ends its take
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
    if s['script'].startswith(CTA): s['cta'] = True
    if s['script'].startswith('Want to learn how films like this are made?'): s['course'] = True
    if 'Life Unlimited' in s['script']: s['partner'] = 'Life Unlimited'
    if s['id'] in RETAKE: s['voice'] = RETAKE[s['id']]; assert plain(s['voice']).replace(',', '') == s['script'].replace(',', ''), s['id']
    s['seed'] = SEED.get(s['id'], 4301)
    assert s['chars'] <= 520, (s['id'], s['chars'])
assert sum(1 for s in seg if s.get('cta')) == 2, [s['id'] for s in seg if s.get('cta')]
assert sum(1 for s in seg if s.get('course')) == 2
assert sum(1 for s in seg if s.get('midroll')) == 5, [s['id'] for s in seg if s.get('midroll')]
assert sum(1 for s in seg if s.get('slot')) == 5 and sum(1 for s in seg if s.get('lead')) == 5
assert sum(1 for s in seg if s.get('solution')) == 1
assert sum(1 for s in seg if s.get('partner')) == 2
assert not re.search(r'\[(softly|whispers?|quietly|hushed)', json.dumps(seg), re.I), 'forbidden tag'
assert not any('[' in s.get('script', '') for s in seg), 'marker left in a take'
assert not any(re.search(r'\[(?!calm, conversational\]|curious\]|thoughtful\]|warm\])', s.get('voice', s.get('text', ''))) for s in seg), 'unknown bracket in a voice text'
assert not any(re.search(r'\b(AI|A\.I\.|AGI|ASI)\b|\d', s.get('voice', s.get('text', ''))) for s in seg), 'abbreviation or digit in a voice text'
json.dump(seg, open(OUT, 'w'), indent=1, ensure_ascii=False)
print(len([s for s in seg if 'text' in s]), 'takes;', sum(s.get('chars', 0) for s in seg), 'chars (script);', sum(len(s.get('voice', s.get('text', ''))) for s in seg), 'chars sent incl. tags')
for s in seg:
    if s.get('slot'): print(s['id'], s['sec'], 'SLOT', s['speaker'], s['source'], s['est_dur'], 's'); continue
    print(s['id'], s['sec'], s['chars'], 'CTA' if s.get('cta') else '', 'COURSE' if s.get('course') else '', 'MR' if s.get('midroll') else '', 'SOL' if s.get('solution') else '',
          'LEAD ' + s['lead'] if s.get('lead') else '', s['text'][:90].replace('\n', ' / '))
