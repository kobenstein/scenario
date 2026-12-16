#!/usr/bin/env python3
"""Film 102 "The Earth in 2050 If We Get AI Right" (from film 103's tool) · provisional timing.json from the script until the audio agent
writes audio/timing.json. Same format as the real VO timing ({duration, sections, clips, slots, quotes, midrolls, words:[{w,s,e,sec}]}),
so scene code written against it runs unchanged on the real VO. All scene code anchors on ROW IDS and PHRASES (s.r / s.w), never on seconds.
  python3 tools/provisional_timing.py [vo.txt] [out.json]
Default source: films/102-the-earth-in-2050/vo-v3.txt.
Markers (audio/make_segments.py reads them the same way):
  [CLIP Cn: who, id, tc, "quote"]   a SILENT slot of the clip's length (clips.json dauer_s): today the picture shows the quote card there
                                    (ERSATZ), later the original footage (kind 'clip'). Written to clips AND slots (kind 'ersatz').
  [ZITATKARTE: who, src: "quote"]   not spoken; the next paragraph (the narrator reads the quote) is the card span (kind 'card', id Z1/Z2).
  [pause]                           PAUSE s of air.   [MID-ROLL] inline after a question: MR_AIR s of air + the hard picture cut.
Pace: ElevenLabs v4 ≈ 2.45 words/s incl. pauses (PACE tunes it)."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.normpath(os.path.join(HERE, '..', '..'))
args = [a for a in sys.argv[1:] if not a.startswith('--')]
SRC = args[0] if args else os.path.join(FILM, 'vo-v3.txt')
OUT = args[1] if len(args) > 1 else os.path.join(HERE, '..', 'data', 'provisional_timing.json')
LEAD, TAIL, GAP_SEC, PAUSE = 0.6, 16.0, 1.3, 1.2
PACE = float(os.environ.get('PACE', 1.135))
WORD, GAP_LINE, GAP_SENT, GAP_COMMA = 0.288 * PACE, 0.32 * PACE, 0.36 * PACE, 0.15 * PACE
CLIPS = {c['id']: c for c in json.load(open(os.path.join(FILM, 'clips.json')))}
MR_AIR = 1.7
SLOT_IN, SLOT_OUT = 0.9, 0.9
CARDS = {'Michael Liebreich': 'Z1', 'Alex Epstein': 'Z2'}
# chapters = audio/make_segments.py SECS (paragraph openers)
SECS = [('H', 'This is the Earth in twenty fifty.'), ('1', 'Picture an old balance scale.'), ('2', 'Not yet. All of Japan'), ('3', 'The answer comes from a rainforest.'),
        ('4', 'So the direction has to be set first'), ('5', 'Because right now, limits are being loosened.'), ('6', 'Punjab, Pakistan.'),
        ('7', 'Ask the green sea turtle.'), ('S', 'Twenty fifty. You step outside again.')]
SLOT = re.compile(r'^\[CLIP\s+(C\d+):\s*([^,]+),.*\]$')
CARD = re.compile(r'^\[ZITATKARTE:\s*([^,]+),.*\]$')
PAUSE_T = re.compile(r'^\[pause\]$', re.I)
paras = [l.strip() for l in open(SRC, encoding='utf8').read().splitlines() if l.strip()]
t, sec, n, words, segs, clips, slots, si, card_next = LEAD, None, 0, [], {}, [], [], 0, None
quotes, midrolls = [], []
for l in paras:
    m = SLOT.match(l)
    if m:
        cid, who = m.group(1), m.group(2).strip(); L = float(CLIPS[cid]['dauer_s'])
        t += SLOT_IN - GAP_LINE
        e = {'id': cid, 'kind': 'ersatz', 'sec': sec, 'start': round(t, 3), 'end': round(t + L, 3), 'dur': L, 'under': False, 'placeholder': True, 'speaker': who}
        clips.append({k: e[k] for k in ('id', 'kind', 'sec', 'start', 'end', 'under')}); slots.append(e)
        t += L + SLOT_OUT; continue
    m = CARD.match(l)
    if m: card_next = CARDS[m.group(1).strip()]; continue
    if PAUSE_T.match(l): t += PAUSE - GAP_LINE; continue
    if si < len(SECS) and l.startswith(SECS[si][1]):
        if sec is not None: t += GAP_SEC - GAP_LINE
        sec = SECS[si][0]; si += 1
    card_id, card_t0 = card_next, None; card_next = None
    mr = '[MID-ROLL]' in l
    body = re.sub(r'\[[^\[\]]*\]', '', l).strip()
    for ab in ('A.I.', 'U.S.'):
        body = re.sub(re.escape(ab) + r'(?=\s+[A-Z])', ab[:-1].replace('.', '·') + '.', body).replace(ab, ab.replace('.', '·'))
    for s in re.findall(r'[^.?!]+[.?!]+["”’]?|[^.?!]+$', body):
        s = s.strip()
        if not s: continue
        sid = f's{n:03d}'; n += 1; start = None
        if card_id and card_t0 is None: card_t0 = t
        for w in s.split():
            d = WORD + 0.012 * max(0, len(re.sub(r'\W', '', w)) - 5)
            if start is None: start = t
            tok, w = w, w.replace('·', '.')
            words.append({'w': w, 's': round(t, 3), 'e': round(t + d * .86, 3), 'sec': sid})
            t += d
            if tok[-1] in '.!?': t += GAP_SENT
            elif w[-1] in '"”' and len(w) > 1 and w[-2] in '.!?,': t += GAP_SENT
            elif w[-1] in ',:;': t += GAP_COMMA
        segs[sid] = {'start': round(start, 3), 'end': round(words[-1]['e'], 3), 'sec': sec}
    if mr: midrolls.append({'question_end': words[-1]['e'], 'studio_time': round(words[-1]['e'] + .3, 3), 'air_after': MR_AIR}); t += MR_AIR
    if card_id and card_t0 is not None:
        c = {'id': card_id, 'kind': 'card', 'sec': sec, 'start': round(card_t0, 3), 'end': round(words[-1]['e'], 3), 'under': True}
        clips.append(c); quotes.append({k: c[k] for k in ('id', 'start', 'end')})
    t += GAP_LINE
if si < len(SECS): raise SystemExit(f'section opener not found: {SECS[si]}')
total = round(t - GAP_LINE + TAIL, 3)
json.dump({'duration': total, 'provisional': True, 'source': os.path.basename(SRC), 'midrolls': midrolls, 'quotes': quotes, 'sections': segs, 'clips': clips, 'slots': slots,
           'end_screen': {'start': round(total - 15, 3), 'dur': 15.0, 'end': total}, 'words': words}, open(OUT, 'w'), indent=0)
slot = sum(c['end'] - c['start'] for c in slots)
print(f'{os.path.basename(SRC)}: duration {total:.1f} s (VO end {words[-1]["e"]:.1f}), {len(words)} words -> {OUT}')
rate = len(words) / (words[-1]['e'] - LEAD - slot - len(slots) * (SLOT_IN + SLOT_OUT))
print(f'pace {PACE}: {rate:.2f} words/s of speech incl. pauses (target ≈ 2.45 w/s)')
print('quotes:', [(q['id'], q['start'], q['end']) for q in quotes]); print('midrolls:', [m['studio_time'] for m in midrolls])
print('slots:', [(c['id'], c['kind'], c['start'], c['end']) for c in slots])
first = {}
for k, v in segs.items(): first.setdefault(v['sec'], v['start'])
fmt = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
print('sections:', {k: fmt(v) for k, v in first.items()})
