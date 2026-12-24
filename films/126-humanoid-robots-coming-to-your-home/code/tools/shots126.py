#!/usr/bin/env python3
"""Film 126 · docs/shots.md + data/rows.json from audio/timing.json (one row = one sentence) and docs/pictures.tsv (id, type, picture, mark).
Marks: N = new motif, B = beat inside the running motif, * = accent, MR = last picture before a mid-roll. Rerun after every timing change.
usage: shots126.py <code_dir>"""
import json, re, sys, os
R = sys.argv[1].rstrip('/'); t = json.load(open(f'{R}/audio/timing.json'))
P = [l.rstrip('\n').split('\t') for l in open(f'{R}/docs/pictures.tsv') if l.strip()]; pic = {p[0]: p[1:] for p in P}
rows, cur = [], []
for w in t['words']:
    if cur and cur[-1]['sec'] != w['sec']: rows.append(cur); cur = []
    cur.append(w)
    if re.search(r'[.?!]["”]?$', w['w']): rows.append(cur); cur = []
if cur: rows.append(cur)
A = [(r[0]['s'], t['sections'][r[0]['sec']]['sec'], ' '.join(w['w'] for w in r)) for r in rows] + [(c['start'], c['sec'], f"[CLIP {c['id']}]") for c in t['slots']]
A.sort(); n = {}; out = []
for i, (s, sec, txt) in enumerate(A):
    n[sec] = n.get(sec, 0) + 1; k = f'{sec}.{n[sec]:02d}'; e = A[i + 1][0] if i + 1 < len(A) else t['end_screen']['start']
    out.append({'id': k, 'start': round(s, 2), 'dur': round(e - s, 2), 'text': txt, 'type': pic[k][0], 'picture': pic[k][1], 'mark': pic[k][2]})
assert [o['id'] for o in out] == [p[0] for p in P], 'rows and pictures differ'
W = {'E': 1, 'M': .5}; tot = sum(o['dur'] for o in out); share = sum(o['dur'] * W.get(o['type'], 0) for o in out) / tot * 100
new = sum('N' in o['mark'] or o['type'] == 'C' for o in out); clip = sum(o['dur'] for o in out if o['type'] == 'C')
os.makedirs(f'{R}/data', exist_ok=True); json.dump(out, open(f'{R}/data/rows.json', 'w'), ensure_ascii=False, indent=0)
tc = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
def per(sec): q = [o for o in out if o['id'].split('.')[0] == sec]; d = sum(o['dur'] for o in q); return f"{sec}: {len(q)} Zeilen, {sum('N' in o['mark'] for o in q)} Motive, Erklärgrafik {sum(o['dur'] * W.get(o['type'], 0) for o in q) / d * 100:.0f} %"
L = ['# Film 126 · Shotliste (eine Zeile = ein Satz = ein Bild) · erzeugt von tools/shots126.py', '',
     f"Timing: echte ElevenLabs-Stimme; CES-Passage (2.29–2.48) noch als Platzhalter, Clips echt. Film {tc(t['duration'])} · {len(out)} Zeilen · {new} Motive · **Erklärgrafik {share:.1f} %** (Ziel 60–70 %) · Clips {clip:.0f} s", '',
     'Typ: E Erklärgrafik (1) · M Mischung (0,5) · S Szene · W Leitbild/Welt · C Clip (je 0). Marke: N neues Motiv · B Beat im laufenden Motiv · * Akzent · MR letztes Bild vor der Werbepause.', '',
     *('- ' + per(s) for s in n), '']
last = None
for o in out:
    s = o['id'].split('.')[0]
    if s != last: L += ['', f"## {s} · {t['levels'][s]['name']}", '', '| id | Start | s | Typ | Satz | zeigt wörtlich | Marke |', '|---|---|---|---|---|---|---|']; last = s
    L.append(f"| {o['id']} | {tc(o['start'])} | {o['dur']:.1f} | {o['type']} | {o['text']} | {o['picture']} | {o['mark']} |")
open(f'{R}/docs/shots.md', 'w').write('\n'.join(L) + '\n'); print(L[2]); print('\n'.join(L[6:13])); print('longest', sorted(((o['dur'], o['id']) for o in out if o['type'] != 'C'), reverse=True)[:6])
