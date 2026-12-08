#!/usr/bin/env python3
"""Film 88 "When AI Breaks Encryption, No One's Safe" · provisional timing.json from the script until the audio agent writes audio/timing.json.
Same format as the real VO timing ({duration, sections, clips, words:[{w,s,e,sec}]}), so scene code written against it runs unchanged on the
real VO. All scene code anchors on ROW IDS and PHRASES (s.r / s.w), never on seconds.
  python3 tools/provisional_timing.py [vo.txt] [out.json]
Default source: the newest of vo-v4/v3/v2.txt in <ROOT> ($F90ROOT, default /mnt/project-files/scenario/film-90-sanders-notstand/).
Pace: ElevenLabs tempo ≈ 2.45 words/s incl. pauses (PACE tunes it). Mid-roll questions get a MIDROLL beat of air after them (the hard picture cut).
Tags: [CLIP Cn] a silent slot (kind 'clip') · [pause] air · [calm, conversational] etc.: voice tags, no time."""
import json, os, re, sys
ROOT = os.environ.get('F90ROOT', '/mnt/project-files/scenario/film-90-sanders-notstand/').rstrip('/') + '/'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = args[0] if args else next(ROOT + f for f in ('vo-v4.txt', 'vo-v3.txt', 'vo-v2.txt') if os.path.exists(ROOT + f))
OUT = args[1] if len(args) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'provisional_timing.json')
LEAD, TAIL, GAP_SEC, PAUSE = 0.6, 16.0, 1.1, 0.8   # film 67: TAIL = ~5 s quiet after the last word (no QR) + the 15 s end screen
PACE = float(os.environ.get('PACE', 1.14))   # tuned so that the speech runs at ≈ 2.45 words/s incl. pauses (ElevenLabs v4, standard voice)
WORD, GAP_LINE, GAP_SENT, GAP_COMMA = 0.288 * PACE, 0.32 * PACE, 0.36 * PACE, 0.15 * PACE
# clip lengths: PROVISIONAL (orchestrator 20.11.); the real cuts come as <ROOT>clips/Cn.mp4 + <ROOT>clips-geprueft.json
CLIP_LEN = {'C1': 12.0, 'C3': 6.0, 'C4': 6.0, 'C5': 14.5, 'C6': 6.0}   # spoken lengths after the iMac check 8.12. (clips-update-2026-12-08.md); C2 Amodei is a quote card (no slot)
# where the slots go (the paragraph that ENDS with this lead-in line is followed by the clip)
CLIP_AFTER = []   # vo-vN.txt carries [CLIP Cn] tags
MIDROLL, MR_AIR = ('And who, in the middle of a race', 'So what did they see', 'So what could make both parties'), 1.7   # [MID-ROLL] after these questions: air + hard picture cut
SLOT_IN, SLOT_OUT = 0.6, 0.6
# sections = the stations of the film (text-v2 Fragen-Kette): id, first words of the sentence that opens it
# sections = H hook · 1 act 1 · 2 act 2 (the week) · 3 act 3 (the brakes, you) · E close
SECS = [('H', 'America is turning'), ('1', 'So what do the builders'), ('2', 'Monday.'), ('3', 'Strip the politics'), ('E', 'So is this the moment America stops')]
SECS = [x for x in SECS if x[1] in open(SRC, encoding='utf8').read()]   # v2 may rename stations: only openers that exist
SLOT = re.compile(r'\[CLIP\s+([CR]\d+[a-z]?)\b[^\]]*\]')
CARD = re.compile(r'\[ZITATKARTE\s+([CZ]\d+[a-z]?)\b[^\]]*\]')
PAUSE_T = re.compile(r'\[pause[^\]]*\]', re.I)
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
if not any(SLOT.fullmatch(l) for l in paras):   # the Hörfassung has no clip tags: insert them after their lead-in lines
    out, todo = [], list(CLIP_AFTER)
    for l in paras:
        out.append(l)
        if todo and any((l.rstrip().endswith(e) or (not e.endswith('.') and not e.endswith(':') and e in l)) for e in ((todo[0][1],) if isinstance(todo[0][1], str) else todo[0][1])): out.append(f'[CLIP {todo[0][0]}]'); todo.pop(0)
    if todo: raise SystemExit(f'clip lead-in not found: {todo[0]}')
    paras = out
t, sec, n, words, segs, clips, si, card_next = LEAD, None, 0, [], {}, [], 0, None
for l in paras:
    m = SLOT.fullmatch(l)
    if m:
        cid = m.group(1); L = CLIP_LEN[cid]
        t += SLOT_IN - GAP_LINE
        clips.append({'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + L, 3), 'under': False})
        t += L + SLOT_OUT; continue
    m = CARD.fullmatch(l)
    if m: card_next = m.group(1); continue
    if PAUSE_T.fullmatch(l): t += PAUSE; continue
    card_id, card_t0 = card_next, None; card_next = None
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
        if si < len(SECS) and s.lstrip('"“').startswith(SECS[si][1]) and (sec is None or SECS[si][0] != sec):
            if sec is not None: t += GAP_SEC - GAP_LINE
            sec = SECS[si][0]; si += 1
        sid = f's{n:03d}'; n += 1; start = None
        if card_id and card_t0 is None: card_t0 = t
        for w in s.split():
            d = WORD + 0.012 * max(0, len(re.sub(r'\W', '', w)) - 5)
            if start is None: start = t
            tok, w = w, w.replace('·', '.')
            words.append({'w': w, 's': round(t, 3), 'e': round(t + d * .86, 3), 'sec': sid})
            t += d
            if tok[-1] in '.!?': t += GAP_SENT
            elif w[-1] in '"”' and len(w) > 1 and w[-2] in '.!?': t += GAP_SENT
            elif w[-1] in ',:;': t += GAP_COMMA
        if s.startswith(MIDROLL): t += MR_AIR
        segs[sid] = {'start': round(start, 3), 'end': round(words[-1]['e'], 3), 'sec': sec}
    if card_id and card_t0 is not None:
        clips.append({'id': card_id, 'kind': 'card', 'sec': sec, 'start': round(card_t0, 3), 'end': round(words[-1]['e'], 3), 'under': True})
    t += GAP_LINE
if si < len(SECS): raise SystemExit(f'section opener not found: {SECS[si]}')
total = round(t - GAP_LINE + TAIL, 3)
json.dump({'duration': total, 'provisional': True, 'source': os.path.basename(SRC), 'sections': segs, 'clips': clips, 'words': words}, open(OUT, 'w'), indent=0)
slot = sum(c['end'] - c['start'] for c in clips if not c['under'])
print(f'{os.path.basename(SRC)}: duration {total:.1f} s (VO end {words[-1]["e"]:.1f}; spoken part without slots ≈ {words[-1]["e"] - slot:.1f} s), '
      f'{len(words)} words -> {OUT}')
nslot = sum(1 for c in clips if not c['under'])
rate = len(words) / (words[-1]['e'] - LEAD - slot - nslot * (SLOT_IN + SLOT_OUT))
print(f'pace {PACE}: {rate:.2f} words/s of speech incl. pauses (target ≈ 2.45 w/s)')
print('slots:', [(c['id'], c['kind'], c['start'], c['end']) for c in clips])
first = {}
for k, v in segs.items(): first.setdefault(v['sec'], v['start'])
fmt = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
print('sections:', {k: fmt(v) for k, v in first.items()})
