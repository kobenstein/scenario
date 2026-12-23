#!/usr/bin/env python3
"""Film 113 · PROVISIONAL timing (no voice yet): skript/vo-v3.txt -> audio/timing.est.json in the format of the audio agent's timing.json
(lines, words, sections, slots, clips, midrolls, end_screen), with "provisional": true. film.mjs reads audio/timing.json when it exists and
this file only until then, so the four build packages can anchor on row ids and phrases (s.r('2.42'), s.w('on Tuesday')) before the VO exists.
Row ids = what the audio agent must use too: one row per sentence, numbered per section (H.01 … · 1.01 … · 2.01 … · 3.01 … · S.01 …), the
clip slot C1, END. Sections start at these paragraphs (same list in docs/MOTION.md):
    H 'The biggest artificial' · 1 'Start with the place.' · 2 'Because artificial intelligence itself' · 3 'So being first alone' · S 'Go back up the stairs'
Pace calibrated on film #105's real VO (same voice pipeline): ~180 words/min inside a sentence (word length weighted), +0.5 s after . ? !,
+0.12 s after , ; : and dashes, +0.3 s more between paragraphs, VO starts at 0.6 s; [MID-ROLL] = 1.7 s air after
the question (the hard picture cut lands at question end + 0.3 s); [CLIP C1] = a 12 s placeholder slot; [LÖSUNG] = no time; end screen 15 s.
    python3 tools/est_timing113.py [vo.txt] [out.json]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE); FILM = os.path.dirname(CODE)
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(FILM, 'skript', 'vo-v4.txt')
OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(CODE, 'audio', 'timing.est.json')
SECS = [('H', 'The biggest artificial'), ('1', 'Start with the place.'), ('2', 'Because artificial intelligence itself'), ('3', 'So being first alone'), ('S', 'Go back up the stairs')]
SPW, END_P, COMMA, PARA, START = 1 / 3.0, .5, .12, .3, .6
paras = [p.strip() for p in open(SRC, encoding='utf8').read().splitlines() if p.strip()]
t, sec, si, n = START, None, 0, {}
lines, words, slots, mids, sections = [], [], [], [], {}
for p in paras:
    if si < len(SECS) and p.startswith(SECS[si][1]): sec = SECS[si][0]; si += 1
    if p.startswith('[MID-ROLL]'):
        q = lines[-1]; mids.append({'line': q['id'], 'question': q['text'], 'question_end': q['end'], 'studio_time': round(q['end'] + .3, 3), 'air_after': 1.7})
        t = q['end'] + 1.7 + PARA; continue
    if p.startswith('[LÖSUNG]'): continue
    m = re.match(r'^\[CLIP (C\d+): ([^,–-]+)', p)
    if m:
        cid, who = m.group(1), m.group(2).strip()
        slot = {'id': cid, 'kind': 'clip', 'sec': sec, 'start': round(t, 3), 'end': round(t + 12, 3), 'dur': 12.0, 'under': False, 'placeholder': True,
                'speaker': who, 'role': 'CEO of OpenAI', 'lower_third': 'ORIGINAL FOOTAGE · SAM ALTMAN · CEO, OPENAI · STANFORD GSB · 21 OCT 2026',
                'wording': 'great time to go do the new thing (wording to verify at the original)'}
        slots.append(slot); lines.append({'id': cid, 'kind': 'slot', 'slot_kind': 'clip', 'sec': sec, 'start': slot['start'], 'end': slot['end'], 'text': slot['wording'], 'placeholder': True})
        t += 12 + .6; continue
    assert not p.startswith('['), ('unknown marker', p)
    for s in re.split(r'(?<=[.?!])\s+(?=[A-Z"“])', p):
        n[sec] = n.get(sec, 0) + 1; lid = f'{sec}.{n[sec]:02d}'; a = t
        for w in s.split():
            d = SPW * (.45 + .55 * len(re.sub(r'\W', '', w)) / 4.6)   # 4.6 = mean letters per word of the script
            words.append({'w': w, 's': round(t, 3), 'e': round(t + d, 3), 'sec': sec, 'line': lid}); t += d
            if re.search(r'[.?!]["”’]?$', w): t += END_P
            elif re.search(r'[,;:—–]$', w): t += COMMA
        lines.append({'id': lid, 'kind': 'vo', 'sec': sec, 'start': round(a, 3), 'end': round(words[-1]['e'], 3), 'text': s})
    t += PARA
for sid in [s for s, _ in SECS]:
    ws = [w for w in words if w['sec'] == sid]; sections[sid] = {'start': ws[0]['s'], 'end': ws[-1]['e'], 'sec': sid}
last = words[-1]['e']; dur = round(last + 1 + 15, 3)
lines.append({'id': 'END', 'kind': 'end', 'sec': 'S', 'start': round(last + 1, 3), 'end': dur, 'text': 'end screen'})
T = {'film': '113-the-biggest-ai-boom-has-barely-begun', 'version': 'est-v3', 'provisional': True, 'format': '1920x1080@30', 'duration': dur,
     'midrolls': mids, 'sections': sections, 'clips': [dict(s) for s in slots], 'slots': slots,
     'end_screen': {'start': round(last + 1, 3), 'dur': 15.0, 'end': dur}, 'lines': lines, 'words': words}
os.makedirs(os.path.dirname(OUT), exist_ok=True); json.dump(T, open(OUT, 'w'), indent=0, ensure_ascii=False)
print(OUT, f'{dur:.1f} s ({int(dur // 60)}:{dur % 60:04.1f})', {k: v for k, v in n.items()}, 'rows', sum(n.values()), 'mid-rolls', [round(m['studio_time'], 1) for m in mids], 'C1', slots[0]['start'] if slots else None)
