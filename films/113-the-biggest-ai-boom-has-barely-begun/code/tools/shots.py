#!/usr/bin/env python3
"""Film 113 · docs/shots.md from audio/timing.json (one row = one sentence) and docs/pictures.tsv (id, type, picture, mark). Run it again after every change of the plan or the timing.
Types: E explanatory graphic (1) · M mix (0.5) · S scene, W harbour, C clip (0). Marks: N new picture, B beat inside the running picture, * accent, MR last picture before an ad break.
usage: tools/shots.py [CODE_DIR]"""
import json, os, sys
R = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open(f'{R}/audio/timing.json')); lines = [l for l in T['lines'] if l['id'] != 'END']
P = [l.rstrip('\n').split('\t') for l in open(f'{R}/docs/pictures.tsv') if l.strip() and not l.startswith('#')]
bad = [p for p in P if len(p) != 4 or p[1] not in 'EMSWC']; assert not bad, f'broken rows: {bad[:3]}'
pic = {p[0]: p[1:] for p in P}; missing = [l['id'] for l in lines if l['id'] not in pic]; extra = [k for k in pic if k not in {l['id'] for l in lines}]
if missing or extra: print('MISSING', missing, 'UNKNOWN', extra)
W = {'E': 1, 'M': .5}; rows = []
for i, l in enumerate(lines):
    if l['id'] not in pic: continue
    b = lines[i + 1]['start'] if i + 1 < len(lines) else T['end_screen']['start']
    rows.append({'id': l['id'], 'sec': l['sec'], 'a': l['start'] if i else 0, 'd': b - (l['start'] if i else 0), 'text': l.get('text') or f"[CLIP {l['id']}]", 'type': pic[l['id']][0], 'pic': pic[l['id']][1], 'mark': pic[l['id']][2]})
share = lambda q: sum(o['d'] * W.get(o['type'], 0) for o in q) / sum(o['d'] for o in q) * 100
tc = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
new = [o for o in rows if 'N' in o['mark']]; run, cuts = 0, []
NAMES = {'H': 'Hook', '1': 'Der Ort', '2': 'Das Tempo', '3': 'Die langsamen Dinge', 'S': 'Schluss'}
out = ['# Film 113 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots.py aus docs/pictures.tsv', '',
       f"**Erklärgrafik {share(rows):.1f} %** (Ziel 60 bis 70 %, REGELN §13) · {len(rows)} Sätze · {len(new)} eigene Bilder · Film {tc(T['duration'])} mit echter Stimme", '',
       'Typ: E Erklärgrafik (1) · M Mischung (0,5) · S Szene, W Hafen, C Clip (0). Marke: N neues Bild · B Beat im laufenden Bild · * Akzent · MR letztes Bild vor der Werbepause.', '']
for s in dict.fromkeys(o['sec'] for o in rows): q = [o for o in rows if o['sec'] == s]; out.append(f"- {s} {NAMES[s]}: {len(q)} Sätze, {sum('N' in o['mark'] for o in q)} Bilder, Erklärgrafik {share(q):.0f} %")
for s in dict.fromkeys(o['sec'] for o in rows):
    out += ['', f'## {s} · {NAMES[s]}', '', '| id | Start | s | Typ | Satz | Bild | Marke |', '|---|---|---|---|---|---|---|']
    out += [f"| {o['id']} | {tc(o['a'])} | {o['d']:.1f} | {o['type']} | {o['text']} | {o['pic']} | {o['mark']} |" for o in rows if o['sec'] == s]
open(f'{R}/docs/shots.md', 'w').write('\n'.join(out) + '\n'); print('\n'.join(out[2:3] + out[6:12])); print('longest', sorted(((round(o['d'], 1), o['id']) for o in rows if o['type'] != 'C'), reverse=True)[:8])
