#!/usr/bin/env python3
"""Film 82 "AI Was Built on Your Work" (engine of film 103/95) · provisional timing.json from the script until the audio agent writes
/tmp/claude-0/f82/audio/out/timing.json.
Same format as the real VO timing ({duration, sections, clips, words:[{w,s,e,sec}]}), so scene code written against it runs unchanged on the
real VO. All scene code anchors on ROW IDS and PHRASES (s.r / s.w), never on seconds.
  python3 tools/provisional_timing.py [vo.txt] [out.json] [--clips]
Default source: the newest of vo-v4/v3/v2.txt in <ROOT> ($F82ROOT, default films/82-ai-was-built-on-your-work/skript/).
Film 82: the VO carries [CLIP Kn: …] + [ERSATZ: "…"] pairs. Default = the ERSATZ variant (the narrator reads the ERSATZ sentence, no slot),
--clips = the CLIP variant (a silent slot kind 'clip' of CLIP_LEN s, the ERSATZ sentence is dropped). Both run unchanged in film.mjs.
Film 95: the four interview clips are QUOTE CARDS read by the narrator: [CLIP Kn: who, id, tc, "quote"] → the quote is spoken (words) and
a 'quotes' span {id, start, end} is written (the real audio/timing.json marks them the same way). Mid-rolls: after the three questions in MR_AFTER.
Pace: ElevenLabs tempo ≈ 2.45 words/s incl. pauses (PACE tunes it). Mid-roll questions (inline [MID-ROLL]) get MR_AIR of air after them (the hard picture cut).
Tags: [CLIP Cn] a silent slot (kind 'clip') · [pause] air · [calm, conversational] etc.: voice tags, no time."""
import json, os, re, sys
ROOT = os.environ.get('F82ROOT', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'skript')).rstrip('/') + '/'
CLIPMODE = '--clips' in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = args[0] if args else next(ROOT + f for f in ('vo-v4.txt', 'vo-v3.txt', 'vo-v2.txt', 'vo-v1.txt') if os.path.exists(ROOT + f))
OUT = args[1] if len(args) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'provisional_timing.json')
LEAD, TAIL, GAP_SEC, PAUSE = 0.6, 16.0, 1.1, 0.8   # film 67: TAIL = ~5 s quiet after the last word (no QR) + the 15 s end screen
PACE = float(os.environ.get('PACE', 1.135))   # tuned so that the speech runs at ≈ 2.45 words/s incl. pauses (ElevenLabs v4, standard voice)
WORD, GAP_LINE, GAP_SENT, GAP_COMMA = 0.288 * PACE, 0.32 * PACE, 0.36 * PACE, 0.15 * PACE
CLIP_LEN = {'K1': 8.0, 'K2': 9.0, 'K3': 7.0}   # film 82: silent clip slots (estimates, --clips only)
MR_AFTER = []   # film 82: vo-v4 carries inline [MID-ROLL] tags
# where the slots go (the paragraph that ENDS with this lead-in line is followed by the clip)
CLIP_AFTER = []   # vo-vN.txt carries [CLIP Cn] tags
MR_AIR = 1.7   # an inline [MID-ROLL] tag after a question: air + hard picture cut
SLOT_IN, SLOT_OUT = 0.6, 0.6
# sections = the stations of the film (text-v2 Fragen-Kette): id, first words of the sentence that opens it
# sections = H hook · 1 door 1 · 2 door 2 · 3 door 3 · 4 subscribe 1 + 2030 · 5 the new door · E close
<<<<<<< HEAD
SECS = [('H', 'Artificial intelligence was built on your work'), ('1', "Look at what's inside"), ('2', 'But while the lawyers argue'), ('3', 'That company is Reddit'),
=======
SECS = [('H', 'A.I. was built on your work'), ('1', "Look at what's inside"), ('2', 'But while the lawyers argue'), ('3', 'That company is Reddit'),
>>>>>>> origin/main
        ('4', 'In those same Microsoft files'), ('5', 'One place has already answered'), ('6', 'It sounds like a dream'), ('7', 'The catch is the gap'),
        ('8', 'So what can you do now'), ('9', 'Now picture a morning')]
SECS = [x for x in SECS if x[1] in open(SRC, encoding='utf8').read()]   # v2 may rename stations: only openers that exist
SLOT = re.compile(r'\[CLIP\s+([CKR]\d+[a-z]?)\b[^\]]*\]')
ERS_TXT = re.compile(r'\[ERSATZ:\s*"?(.*?)"?\]?$')
ERSATZ = re.compile(r'\[ERSATZ[^\]]*\]')
QUOTE = re.compile(r'(?!x)x')   # film 103: clips are silent slots, not read quotes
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
quotes, midrolls, quote_next = [], [], None
for l in paras:
    if l.startswith('[ERSATZ'):
        if CLIPMODE: continue
        l = ERS_TXT.match(l).group(1).strip().rstrip('"').strip()   # the narrator reads the ERSATZ sentence
    elif not CLIPMODE and SLOT.fullmatch(l): continue
    mq = QUOTE.fullmatch(l)
    if mq: quote_next = mq.group(1); l = mq.group(2).strip(); l = l[0].upper() + l[1:]
    m = None if mq else SLOT.fullmatch(l)
    if m:
        cid = m.group(1); L = CLIP_LEN[cid]
        t += SLOT_IN - GAP_LINE
        clips.append({'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + L, 3), 'under': False})
        t += L + SLOT_OUT; continue
    m = CARD.fullmatch(l)
    if m: card_next = m.group(1); continue
    if PAUSE_T.fullmatch(l): t += PAUSE; continue
    card_id, card_t0 = card_next, None; card_next = None
    mr = '[MID-ROLL]' in l or any(l.rstrip().endswith(q) for q in MR_AFTER)
    q_id, q_t0 = quote_next, None; quote_next = None
    if q_id: t += 0.3   # a breath before the read quote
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
        if card_id and card_t0 is None: card_t0 = t
        if q_id and q_t0 is None: q_t0 = t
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
    if q_id and q_t0 is not None: quotes.append({'id': q_id, 'kind': 'quote', 'sec': sec, 'start': round(q_t0, 3), 'end': round(words[-1]['e'], 3)}); t += 0.3
    if mr: midrolls.append({'question_end': words[-1]['e'], 'studio_time': round(words[-1]['e'] + .3, 3), 'air_after': MR_AIR}); t += MR_AIR
    if card_id and card_t0 is not None:
        clips.append({'id': card_id, 'kind': 'card', 'sec': sec, 'start': round(card_t0, 3), 'end': round(words[-1]['e'], 3), 'under': True})
    t += GAP_LINE
if si < len(SECS): raise SystemExit(f'section opener not found: {SECS[si]}')
total = round(t - GAP_LINE + TAIL, 3)
json.dump({'duration': total, 'provisional': True, 'source': os.path.basename(SRC), 'midrolls': midrolls, 'quotes': quotes, 'sections': segs, 'clips': clips, 'words': words}, open(OUT, 'w'), indent=0)
slot = sum(c['end'] - c['start'] for c in clips if not c['under'])
print(f'{os.path.basename(SRC)}: duration {total:.1f} s (VO end {words[-1]["e"]:.1f}; spoken part without slots ≈ {words[-1]["e"] - slot:.1f} s), '
      f'{len(words)} words -> {OUT}')
nslot = sum(1 for c in clips if not c['under'])
rate = len(words) / (words[-1]['e'] - LEAD - slot - nslot * (SLOT_IN + SLOT_OUT))
print(f'pace {PACE}: {rate:.2f} words/s of speech incl. pauses (target ≈ 2.45 w/s)')
print('quotes:', [(q['id'], q['start'], q['end']) for q in quotes]); print('midrolls:', [m['studio_time'] for m in midrolls])
print('slots:', [(c['id'], c['kind'], c['start'], c['end']) for c in clips])
first = {}
for k, v in segs.items(): first.setdefault(v['sec'], v['start'])
fmt = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
print('sections:', {k: fmt(v) for k, v in first.items()})
