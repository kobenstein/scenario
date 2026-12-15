#!/usr/bin/env python3
"""Film 97 "Your Job in 2050 If We Get AI Right" · provisional timing.json from the script until the audio agent writes audio/timing.json.
Same format as the real VO timing ({duration, sections, clips, midrolls, words:[{w,s,e,sec}]}), so scene code written against it runs unchanged
on the real VO. All scene code anchors on ROW IDS and PHRASES (s.r / s.w), never on seconds.
  python3 tools/provisional_timing.py [vo.txt] [out.json]
Default source: <ROOT>vo-v6.txt ($F97ROOT, default ../../skript/ = films/97-your-job-in-2050-if-we-get-ai-right/skript/).
Film 97: four REAL interview clips, each a silent slot (kind 'clip') of its own length: a line '[CLIP C3] And it turns out …' = the slot; the
text after the tag is the clip's own audio (the speaker), NOT narrator words. Three standalone [MID-ROLL] lines follow the three questions:
the mid-roll studio time = end of the question + 0.3 s, then MR_AIR of air (the hard picture cut lands on the studio time).
Pace: ElevenLabs tempo ≈ 2.44 words/s incl. pauses (PACE tunes it). Tags: [pause] air · other [..] voice tags carry no time."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.environ.get('F97ROOT', os.path.join(HERE, '..', '..', 'skript')).rstrip('/') + '/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = args[0] if args else next(ROOT + f for f in ('vo-v6.txt', 'vo-v5.txt', 'vo-v4.txt') if os.path.exists(ROOT + f))
OUT = args[1] if len(args) > 1 else os.path.join(HERE, '..', 'data', 'provisional_timing.json')
LEAD, TAIL, GAP_SEC, PAUSE = 0.6, 16.0, 1.1, 0.8   # TAIL = ~1 s after the last word + the 15 s end screen
PACE = float(os.environ.get('PACE', 1.14))   # tuned so that the speech runs at ≈ 2.44 words/s incl. pauses (ElevenLabs v4, standard voice)
WORD, GAP_LINE, GAP_SENT, GAP_COMMA = 0.288 * PACE, 0.32 * PACE, 0.36 * PACE, 0.15 * PACE
CLIP_LEN = {'C3': 6.3, 'C1': 8.0, 'C6': 5.3, 'C5': 9.0}   # skript/clips.json: the cut length of each interview clip (s)
MR_AIR = 1.7   # air after each mid-roll question (the hard picture cut)
SLOT_IN, SLOT_OUT = 0.6, 0.6
# sections = the stations of the film (docs/MOTION.md chapter plan): id, first words of the sentence that opens it
#   H hook · T today (longer days, same machines, negotiation) · M Musk claim + core sentence · S the timesheet (four lines) ·
#   1 no to the fifth day · 2 no to being dropped · 3 no to A.I. used against you · 4 the floor · D dignity (Sandel) · P the price ·
#   W the way 2027-2050 · N next twelve months · E close
SECS = [('H', 'Your job in twenty fifty'), ('T', 'So far,'), ('M', 'Elon Musk has a simpler answer.'), ('S', 'That day comes in steps.'),
        ('1', 'First no:'), ('2', 'The second no is harder.'), ('3', 'Right now, mostly the companies'), ('4', 'Three lines.'),
        ('D', 'Harvard philosopher Michael Sandel'), ('P', 'None of this is free'), ('W', "Mexico's week starts shrinking"),
        ('N', 'In the next twelve months'), ('E', 'So who writes')]
TXT = open(SRC, encoding='utf8').read()
SECS = [x for x in SECS if x[1] in TXT]   # a script revision may rename stations: only openers that exist
SLOT = re.compile(r'^\[CLIP\s+(C\d+[a-z]?)\b[^\]]*\]')
PAUSE_T = re.compile(r'\[pause[^\]]*\]', re.I)
paras = [l.strip() for l in TXT.splitlines() if l.strip()]
t, sec, n, words, segs, clips, si = LEAD, None, 0, [], {}, [], 0
midrolls = []
for l in paras:
    m = SLOT.match(l)
    if m:   # the clip slot: its own audio, no narrator words
        cid = m.group(1); L = CLIP_LEN[cid]
        t += SLOT_IN - GAP_LINE
        clips.append({'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + L, 3), 'under': False,
                      'text': l[m.end():].strip()})
        t += L + SLOT_OUT; continue
    if l.strip().upper() == '[MID-ROLL]':   # after the question before it
        q = words[-1]['e']
        midrolls.append({'question_end': q, 'studio_time': round(q + .3, 3), 'air_after': MR_AIR})
        t += MR_AIR; continue
    if PAUSE_T.fullmatch(l): t += PAUSE; continue
    body = PAUSE_T.sub(' ‖ ', l)                       # inline [pause] → a marker token that adds air; other tags vanish
    body = re.sub(r'\[[^\[\]]*\]', '', body).strip()
    for ab in ('A.I.', 'U.S.'):                         # protect abbreviations (a sentence may end on one)
        body = re.sub(re.escape(ab) + r'(?=\s+[A-Z])', ab[:-1].replace('.', '·') + '.', body).replace(ab, ab.replace('.', '·'))
    for s in re.findall(r'[^.?!]+[.?!]+["”’]?|[^.?!]+$', body):
        s = s.strip()
        lead_pause = s.startswith('‖')
        s = s.replace('‖', ' ').strip()
        if lead_pause: t += PAUSE
        if not s: continue
        if si < len(SECS) and s.replace('·', '.').lstrip('"“').startswith(SECS[si][1]) and (sec is None or SECS[si][0] != sec):
            if sec is not None: t += GAP_SEC - GAP_LINE
            sec = SECS[si][0]; si += 1
        sid = f's{n:03d}'; n += 1; start = None
        for w in s.split():
            d = WORD + 0.012 * max(0, len(re.sub(r'\W', '', w)) - 5)
            if start is None: start = t
            tok, w = w, w.replace('·', '.')
            words.append({'w': w, 's': round(t, 3), 'e': round(t + d * .86, 3), 'sec': sid})
            t += d
            if tok[-1] in '.!?': t += GAP_SENT
            elif w[-1] in '"”' and len(w) > 1 and w[-2] in '.!?': t += GAP_SENT
            elif w[-1] in ',:;': t += GAP_COMMA
        segs[sid] = {'start': round(start, 3), 'end': round(words[-1]['e'], 3), 'sec': sec}
    t += GAP_LINE
if si < len(SECS): raise SystemExit(f'section opener not found: {SECS[si]}')
if len(midrolls) != 3: raise SystemExit(f'expected 3 [MID-ROLL] markers, found {len(midrolls)}')
total = round(t - GAP_LINE + TAIL, 3)
json.dump({'duration': total, 'provisional': True, 'source': os.path.basename(SRC), 'film': 97, 'midrolls': midrolls, 'quotes': [],
           'sections': segs, 'clips': clips, 'words': words}, open(OUT, 'w'), indent=0)
slot = sum(c['end'] - c['start'] for c in clips)
print(f'{os.path.basename(SRC)}: duration {total:.1f} s (VO end {words[-1]["e"]:.1f}; spoken part without slots ≈ {words[-1]["e"] - slot:.1f} s), '
      f'{len(words)} words -> {OUT}')
air = len(clips) * (SLOT_IN + SLOT_OUT) + len(midrolls) * MR_AIR
rate = len(words) / (words[-1]['e'] - LEAD - slot - air)
print(f'pace {PACE}: {rate:.2f} words/s of speech incl. pauses (target ≈ 2.44 w/s)')
fmt = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
print('midrolls:', [fmt(m['studio_time']) for m in midrolls])
print('slots:', [(c['id'], fmt(c['start']), round(c['end'] - c['start'], 1)) for c in clips])
first = {}
for k, v in segs.items(): first.setdefault(v['sec'], v['start'])
print('sections:', {k: fmt(v) for k, v in first.items()})
