#!/usr/bin/env python3
"""Film 100 "The Day Poverty Ends, in 2050" · provisional timing.json from the script until the audio agent writes audio/timing.json
(port of film 95's tools/provisional_timing.py). Same format as the real VO timing ({duration, sections, clips, midrolls, words:[{w,s,e,sec}]}),
so scene code written against it runs unchanged on the real VO. All scene code anchors on ROW IDS and PHRASES (s.r / s.w), never on seconds.
  python3 tools/provisional_timing.py [vo.txt] [out.json]
Default source: the newest of vo-v4/v3/v2.txt in <ROOT> ($F100ROOT, default /mnt/project-files/scenario/film-100-armut-endet/).
Film 100: the four interview clips are SILENT SLOTS in the narrator track (the clip plays its own sound): a line
  >>> CLIP: Cina Lawson: "I think it's really important …"
becomes a slot {id C1..C4 in film order, kind 'clip', start, end, speaker, quote}; its length comes from the quote (words / CLIP_WPS + CLIP_PAD,
the real clip will differ: audio/timing.json then wins). Mid-rolls: after the three questions in MR_AFTER (+ MR_AIR of air: the hard picture cut).
Pace: ElevenLabs tempo ≈ 2.44 words/s incl. pauses (PACE tunes it). [pause] marks of skript-v3.md are re-inserted after PAUSE_AFTER."""
import json, os, re, sys
ROOT = os.environ.get('F100ROOT', '/mnt/project-files/scenario/film-100-armut-endet').rstrip('/') + '/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = args[0] if args else next(ROOT + f for f in ('vo-v4.txt', 'vo-v3.txt', 'vo-v2.txt') if os.path.exists(ROOT + f))
OUT = args[1] if len(args) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'provisional_timing.json')
LEAD, TAIL, GAP_SEC, PAUSE = 0.6, 16.0, 1.1, 0.8   # TAIL = ~1 s after the last word + the 15 s end screen
PACE = float(os.environ.get('PACE', 1.148))   # tuned so that the speech runs at ≈ 2.44 words/s incl. pauses (ElevenLabs v4, standard voice)
WORD, GAP_LINE, GAP_SENT, GAP_COMMA = 0.288 * PACE, 0.32 * PACE, 0.36 * PACE, 0.15 * PACE
CLIP_WPS, CLIP_PAD = 2.6, 1.2   # interview speech ≈ 2.6 words/s + a breath at each end (skript-v3: C1 ~8 s, C2 ~10 s, C3 ~7 s, C4 ~8 s)
MR_AFTER = ['So who does?', 'how does anyone climb out?', 'reach zero in a war zone?']   # the three [MID-ROLL] questions (skript-v3.md)
MR_AIR = 1.7
PAUSE_AFTER = ['Zero.', 'Every year.', 'Because they built this.']   # [pause] in skript-v3.md (vo-v3.txt drops the tags)
SLOT_IN, SLOT_OUT = 0.6, 0.6
# sections = the stations of skript-v3.md: id, first words of the sentence that opens it
SECS = [('H', 'This is the day poverty ends'), ('2', 'Today, that counter'), ('3', 'Because first, you have to find them'), ('4', 'Family.'),
        ('5', 'So who pays for the floor'), ('6', 'But most of the poverty'), ('7', 'Not with a floor alone'), ('8', 'So who pays where'),
        ('9', 'By twenty forty'), ('10', 'So what has to happen for you'), ('11', 'Back to that day')]
CLIP = re.compile(r'>>>\s*CLIP:\s*([^:]+):\s*"(.+)"\s*$')
text = open(SRC, encoding='utf8').read()
SECS = [x for x in SECS if x[1] in text]
paras = [l.strip() for l in text.splitlines() if l.strip()]
t, sec, n, words, segs, clips, si, midrolls, nclip = LEAD, None, 0, [], {}, [], 0, [], 0
for l in paras:
    m = CLIP.match(l)
    if m:
        nclip += 1; cid = f'C{nclip}'; who, quote = m.group(1).strip(), m.group(2).strip()
        L = round(len(quote.split()) / CLIP_WPS + CLIP_PAD, 1)
        t += SLOT_IN - GAP_LINE
        clips.append({'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + L, 3), 'under': False, 'speaker': who, 'quote': quote})
        t += L + SLOT_OUT; continue
    mr = any(l.rstrip().endswith(q) for q in MR_AFTER)
    body = l
    for ab in ('A.I.', 'U.S.'):   # protect abbreviations (a sentence may end on one)
        body = re.sub(re.escape(ab) + r'(?=\s+[A-Z])', ab[:-1].replace('.', '·') + '.', body).replace(ab, ab.replace('.', '·'))
    for s in re.findall(r'[^.?!]+[.?!]+["”’]?|[^.?!]+$', body):
        s = s.strip()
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
            elif w[-1] in ',:;': t += GAP_COMMA
        segs[sid] = {'start': round(start, 3), 'end': round(words[-1]['e'], 3), 'sec': sec}
        if any(s.replace('·', '.').endswith(p) for p in PAUSE_AFTER): t += PAUSE
    if mr: midrolls.append({'question_end': words[-1]['e'], 'studio_time': round(words[-1]['e'] + .3, 3), 'air_after': MR_AIR}); t += MR_AIR
    t += GAP_LINE
if si < len(SECS): raise SystemExit(f'section opener not found: {SECS[si]}')
if len(midrolls) != 3: raise SystemExit(f'expected 3 mid-roll questions, found {len(midrolls)}')
total = round(t - GAP_LINE + TAIL, 3)
json.dump({'duration': total, 'provisional': True, 'source': os.path.basename(SRC), 'midrolls': midrolls, 'quotes': [], 'sections': segs, 'clips': clips, 'words': words}, open(OUT, 'w'), indent=0)
slot = sum(c['end'] - c['start'] for c in clips)
print(f'{os.path.basename(SRC)}: duration {total:.1f} s (VO end {words[-1]["e"]:.1f}; spoken part without slots ≈ {words[-1]["e"] - slot:.1f} s), {len(words)} words -> {OUT}')
rate = len(words) / (words[-1]['e'] - LEAD - slot - len(clips) * (SLOT_IN + SLOT_OUT) - len(midrolls) * MR_AIR)
print(f'pace {PACE}: {rate:.2f} words/s of speech incl. pauses (target ≈ 2.44 w/s)')
print('midrolls:', [m['studio_time'] for m in midrolls])
print('slots:', [(c['id'], c['speaker'], c['start'], c['end']) for c in clips])
first = {}
for k, v in segs.items(): first.setdefault(v['sec'], v['start'])
fmt = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
print('sections:', {k: fmt(v) for k, v in first.items()})
