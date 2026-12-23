#!/usr/bin/env python3
"""Film 113 'The Biggest AI Boom Has Barely Begun' · shot list, REGELN §13 (one picture per sentence, explainer share 60-70 %).
Rows live in docs/rows/p1.txt … p4.txt (one file per build package, one line per sentence: id|type|picture|shows literally|flag; seeded from
docs/MOTION.md, refined by each package while it builds; '#' lines are comments). This tool merges them, checks them against the timing file
(every row id of the timing file needs exactly one row, no extra rows), and writes docs/shots.md (times, type, share) and data/rows.json
(read by film.mjs). Re-run after every timing change and after every edit of a rows file:
    python3 tools/shots113.py [timing.json]
Timing (first that exists): argv · $TIMING · code/audio/timing.json (the real VO) · code/audio/timing.est.json (provisional, tools/est_timing113.py).
Types: E = EXPL (explainer graphic: chart, number, card, diagram, quote) · M = MIX (graphic on a scene object: the desk, the shop window, a phone)
· W = WELT (the leitbild plate, thumbnail C) · S = SZENE (place, human moment) · C = CLIP. Weights (§13.2): E 1 · M .5 · W/S/C 0. Target 60-70 %.
Flags: A = leitbild anchor · * = wow of the section · MR = mid-roll: HARD picture cut right after this row. Rows whose 'shows' column still
starts with TODO are counted and listed (they must be gone before the section's review)."""
import glob, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); CODE = os.path.dirname(HERE)
CANDS = sys.argv[1:2] + [os.environ.get('TIMING', ''), CODE + '/audio/timing.json', CODE + '/audio/timing.est.json']
TF = next((f for f in CANDS if f and os.path.exists(f)), None)
rows = []
for f in sorted(glob.glob(CODE + '/docs/rows/p*.txt')):
    pk = os.path.basename(f)[:-4].upper()
    for l in open(f, encoding='utf8'):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        p = l.split('|') + ['', '', '']
        assert p[1] in 'EMSWC' and len(p[1]) == 1, (f, l)
        rows.append({'id': p[0], 'type': p[1], 'pic': p[2], 'shows': p[3], 'flag': p[4].strip(), 'pkg': pk})
ids = [r['id'] for r in rows]; dup = {i for i in ids if ids.count(i) > 1}
assert not dup, f'duplicate row ids: {sorted(dup)}'
os.makedirs(CODE + '/data', exist_ok=True)
import re as _re
json.dump([{'id': r['id'], 'type': r['type'], 'flag': r['flag'], 'pkg': r['pkg'], 'shot': (_re.match(r'\[([^\]]+)\]', r['pic']) or [None, ''])[1]} for r in rows], open(CODE + '/data/rows.json', 'w'), indent=0, ensure_ascii=False)
if not TF: sys.exit('no timing file: data/rows.json written only')
T = json.load(open(TF)); times = {l['id']: l['start'] for l in T['lines']}
for s in T.get('slots') or []: times.setdefault(s['id'], s['start'])
if 'END' not in times: times['END'] = T['end_screen']['start'] if T.get('end_screen') else T['duration'] - 15
miss = [i for i in times if i not in set(ids)]; extra = [i for i in ids if i not in times]
if miss or extra: sys.exit(f'timing rows without a shot row: {miss} · shot rows not in the timing file: {extra}')
live = sorted(rows, key=lambda r: times[r['id']])
Wt = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}; yes = {'E': 'ja', 'M': 'halb', 'W': 'nein', 'S': 'nein', 'C': 'nein'}
tot = acc = 0; per = {}; pk = {}; body = []; todo = []
for i, r in enumerate(live):
    a = 0.0 if i == 0 else times[r['id']]; b = times[live[i + 1]['id']] if i + 1 < len(live) else T['duration']
    d = b - a; tot += d; acc += Wt[r['type']] * d; per[r['type']] = per.get(r['type'], 0) + d
    q = pk.setdefault(r['pkg'], [0, 0]); q[0] += d; q[1] += Wt[r['type']] * d
    if r['shows'].startswith('TODO'): todo.append(r['id'])
    body.append(f"| {r['id']} | {int(a // 60)}:{a % 60:04.1f} | {d:.1f} | {r['type']} | {yes[r['type']]} | {r['pic']} | {r['shows']} | {r['flag']} |")
share = 100 * acc / tot
head = ["# Film 113 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots113.py", '',
        f"Timing: `{os.path.relpath(TF, CODE)}`{' (PROVISORISCH, geschätzt: tools/est_timing113.py)' if T.get('provisional') else ''} · Zeiten = Satzanfang; Zeile läuft bis zum nächsten Satz", '',
        f"**Erklärgrafik-Anteil (E 1 · M 0,5 · W/S/C 0, je Sekunde): {share:.1f} %** (Ziel 60–70 %) · {len(live)} Zeilen · Film {T['duration']:.1f} s · "
        + ' · '.join(f'{k} {v:.0f} s' for k, v in sorted(per.items())) + ' · je Paket: ' + ' · '.join(f'{k} {100 * v[1] / v[0]:.1f} %' for k, v in sorted(pk.items())), '',
        'Typen: E = Erklärgrafik · M = Grafik auf einem Szenen-Objekt (halb) · W = Leitbild (Platte aus Thumbnail C) · S = Szene · C = Originalclip.',
        'Flags: A = Leitbild-Anker (4: H.01 · 1.18–1.19 · 2.106–2.107 · S.38–S.39 + END) · * = Wow des Abschnitts · MR = Mid-Roll: harter Bildschnitt direkt nach der Frage.',
        f"Offen (Spalte „zeigt wörtlich“ noch TODO): {len(todo)} Zeilen." if todo else 'Alle Zeilen haben „zeigt wörtlich“.', '',
        '| id | Start | s | Typ | Erklärgrafik | Bild (was gezeigt wird) | zeigt wörtlich | Flag |', '|---|---|---|---|---|---|---|---|']
open(CODE + '/docs/shots.md', 'w').write('\n'.join(head + body) + '\n')
print(f"{os.path.relpath(TF, CODE)}: share {share:.1f} %, {len(live)} rows, {T['duration']:.1f} s", {k: round(v) for k, v in per.items()},
      {k: f'{100 * v[1] / v[0]:.1f} %' for k, v in sorted(pk.items())}, f'TODO rows: {len(todo)}')
