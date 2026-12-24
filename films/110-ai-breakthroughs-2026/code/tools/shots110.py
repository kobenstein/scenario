#!/usr/bin/env python3
"""Film 110 "The 30 Biggest AI Breakthroughs of 2026" · rows + shot list (REGELN 13: one picture per sentence).
Reads audio/timing.json (the real VO, owned by the audio agent: read only) and docs/pictures.tsv (one picture per row: id, type, what it
shows literally, mark), writes data/rows.json (row id -> phrase + flags; film.mjs finds the times itself) and docs/shots.md.
Row ids: H.01.. hook · 30.01 .. 01.17 the places (the title pair 'Number thirty.' + 'The ground.' is ONE row, xx.01) · A.01.. first channel
call · Z.01.. stopover · S.01.. close · E.01.. second call · C3e the ERSATZ quote (opt) · C3 the clip slot (opt) · eC1/C1 .. eC8/C8 the
extra clips (opt: einordnung take + clip, only when the audio agent has a clip file) · END (end card, last 15 s).
Erklaergrafik share on the real durations: E 1 · M .5 · W S C 0 (target 60-70 %), without the end card.
  python3 tools/shots110.py [--timing audio/timing.json]
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
tf = sys.argv[sys.argv.index('--timing') + 1] if '--timing' in sys.argv else os.path.join(ROOT, 'audio', 'timing.json')
T = json.load(open(tf))
SEC = {k: v['sec'] for k, v in T['sections'].items()}
U = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
TEEN = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
NUM = {w: i + 1 for i, w in enumerate(U)}; NUM.update({w: i + 10 for i, w in enumerate(TEEN)}); NUM['twenty'] = 20; NUM['thirty'] = 30
NUM.update({'twenty-' + w: 21 + i for i, w in enumerate(U)})
S_START = 'if normal can be wrong'          # the close starts here (second time the question is asked, section 4)
NAMES = {'H': 'Hook', 'A': 'Abo 1 + Kurs', 'Z': 'Zwischenhalt (zwei Schlagzeilen)', 'S': 'Schluss (Kernsatz)', 'E': 'Abo 2 + Kurs', 'END': 'Endkarte'}
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())

# ---------------------------------------------------------------- sentences
sents, cur = [], []
for w in T['words']:
    cur.append(w)
    if re.search(r'[.?!]["”’\')\]]*$', w['w']): sents.append(cur); cur = []
if cur: sents.append(cur)
S = [{'s': c[0]['s'], 'e': c[-1]['e'], 'sec': SEC[c[0]['sec']], 'take': c[0]['sec'], 'text': ' '.join(w['w'] for w in c), 'n': len(c)} for c in sents]

# ---------------------------------------------------------------- rows
quotes = T.get('quotes') or []
rows, place, k, sec_k, in_close = [], None, 0, {}, False
i = 0
while i < len(S):
    s = S[i]
    if str(s['take']).startswith('eC'):          # a voiced einordnung take (clip variant): its sentences belong to the row eC<n> inserted
        i += 1; continue                          # below (film.mjs finds its time by phrase), never to the place numbering (ids stay stable)
    q = next((q for q in quotes if q['quote_start'] - .05 <= s['s'] < q['end']), None)
    if q:                                       # the narrator reads an interview quote (ERSATZ): ONE row, the quote card
        group = [x for x in S if q['quote_start'] - .05 <= x['s'] < q['end']]
        rows.append({'id': q['id'] + 'e', 'sec': s['sec'], 'flag': 'opt', 'sents': group}); i += len(group); continue
    m = re.match(r'^(?:number )?([a-z-]+)\.$', s['text'].lower())
    if s['sec'] in '1234' and m and m.group(1) in NUM and not in_close:
        place, k = NUM[m.group(1)], 1
        rows.append({'id': f'{place:02d}.01', 'sec': s['sec'], 'flag': '', 'sents': [s, S[i + 1]], 'place': place}); i += 2; continue
    if s['sec'] == '4' and place == 1 and s['text'].lower().startswith(S_START): in_close = True
    if s['sec'] in '1234' and not in_close:
        k += 1; rows.append({'id': f'{place:02d}.{k:02d}', 'sec': s['sec'], 'flag': '', 'sents': [s], 'place': place})
    else:
        key = 'S' if in_close and s['sec'] == '4' else s['sec']
        sec_k[key] = sec_k.get(key, 0) + 1; rows.append({'id': f'{key}.{sec_k[key]:02d}', 'sec': key, 'flag': '', 'sents': [s]})
    i += 1

# clip rows: C3 (script clip: lead sentence is a normal row, then C3e ERSATZ or C3 clip) and the extra clips C1 C2 C4..C8 (einordnung + clip)
clips = {}
try:
    cj = json.load(open(os.path.join(ROOT, 'audio', 'clips.json'))); L = cj if isinstance(cj, list) else cj.get('clips', cj)
    if isinstance(L, dict): L = [dict(id=k2, **v) for k2, v in L.items() if isinstance(v, dict)]
    clips = {c['id']: c for c in L if isinstance(c, dict) and re.match(r'^C\d+$', str(c.get('id', '')))}
except Exception as ex: print('clips.json not read:', ex)
real = {c['id']: c for c in T.get('clips', []) if not c.get('under') and c.get('kind') not in ('card', 'quote', 'ersatz')}
def after_row(anchor):                      # the row whose sentence ENDS the anchor (an anchor can span two sentences)
    a = norm(anchor)
    if not a: return None
    for j, r in enumerate(rows):
        if not r['sents']: continue
        tail = norm(' '.join(x['text'] for rr in rows[max(0, j - 2):j + 1] for x in rr['sents']))
        if tail.endswith(a): return j
    return None
for cid, c in sorted(clips.items(), key=lambda kv: int(kv[0][1:])):
    j = after_row(c.get('anchor') or '')
    if j is None: print(f'{cid}: anchor sentence not found, clip rows left out'); continue
    if cid == 'C3':
        jj = j + 1 if j + 1 < len(rows) and rows[j + 1]['id'] == 'C3e' else j
        rows.insert(jj + 1, {'id': 'C3', 'sec': rows[j]['sec'], 'flag': 'opt clip', 'sents': [], 'clip': cid})
    else:
        ein = c.get('einordnung') or ''
        rows.insert(j + 1, {'id': 'e' + cid, 'sec': rows[j]['sec'], 'flag': 'opt', 'sents': [], 'phrase': ' '.join(ein.split()[:6]), 'text': ein})
        rows.insert(j + 2, {'id': cid, 'sec': rows[j]['sec'], 'flag': 'opt clip', 'sents': [], 'clip': cid})
rows.append({'id': 'END', 'sec': 'END', 'flag': '', 'sents': []})

# times (as film.mjs: clip slot start, phrase start, END = duration - 15)
END = T['duration'] - 15
for r in rows:
    if r['sents']:
        r['t'] = r['sents'][0]['s']; r['text'] = ' '.join(x['text'] for x in r['sents']); r['phrase'] = ' '.join(r['sents'][0]['text'].split()[:6])
    elif r['id'] == 'END': r['t'] = END; r['text'] = '(end card: 15 s, no VO)'
    elif r.get('clip'): r['t'] = real[r['clip']]['start'] if r['clip'] in real else None; r.setdefault('text', f"(clip {r['clip']}: {clips.get(r['clip'], {}).get('speaker', '')})")
    else: r['t'] = None
timed = [r for r in rows if r['t'] is not None]
for a, b in zip(timed, timed[1:] + [None]): a['dur'] = (b['t'] if b else T['duration']) - a['t']

# ---------------------------------------------------------------- pictures
pics = {}
pf = os.path.join(ROOT, 'docs', 'pictures.tsv')
if os.path.exists(pf):
    for ln in open(pf, encoding='utf8'):
        if not ln.strip() or ln.startswith('#'): continue
        p = ln.rstrip('\n').split('\t')
        while len(p) < 4: p.append('')
        pics[p[0].strip()] = {'type': p[1].strip(), 'pic': p[2].strip(), 'mark': p[3].strip()}
WT = {'E': 1, 'M': .5, 'W': 0, 'S': 0, 'C': 0}
missing = [r['id'] for r in rows if r['id'] not in pics]
extra = [k2 for k2 in pics if k2 not in {r['id'] for r in rows}]

# ---------------------------------------------------------------- outputs
os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
json.dump([{'id': r['id'], 'sec': r['sec'], 'phrase': r.get('phrase', ''), 'flag': r['flag'], 'text': r.get('text', ''),
            **({'place': r['place']} if r.get('place') else {})} for r in rows], open(os.path.join(ROOT, 'data', 'rows.json'), 'w'), indent=1, ensure_ascii=False)
fmt = lambda t: '—' if t is None else f'{int(t // 60)}:{t % 60:04.1f}'
def share(rs):
    d = sum(r['dur'] for r in rs if r.get('dur')); e = sum(r['dur'] * WT.get(pics.get(r['id'], {}).get('type', ''), 0) for r in rs if r.get('dur'))
    return (100 * e / d if d else 0), d
def group_of(r):
    if r['id'] == 'END': return 'END'
    if r.get('place') or re.match(r'^\d\d\.', r['id']): return 'P%02d' % int(r['id'][:2])
    if re.match(r'^e?C\d', r['id']): return None
    return r['id'].split('.')[0]
groups, last = [], None
for r in rows:
    g = group_of(r) or last
    if g != last: groups.append((g, [])); last = g
    groups[-1][1].append(r)
vo = [r for r in timed if r['id'] != 'END']
tot, dur = share(vo)
mr = T.get('midrolls', [])
newm = sum(1 for r in rows if 'N' in pics.get(r['id'], {}).get('mark', ''))
out = ['# Film 110 · shots.md (generated: tools/shots110.py, do not edit by hand)', '',
       f'Timing: `{os.path.relpath(tf, ROOT)}` · Dauer {fmt(T["duration"])} · {len([r for r in rows if r["t"] is not None])} Zeilen mit Zeit, '
       f'{len([r for r in rows if r["t"] is None])} optionale ohne Zeit (Clip-Variante) · Bilder: `docs/pictures.tsv`.', '',
       f'**Erklärgrafik-Anteil (E 1 · M .5 · W/S/C 0, echte Dauer, ohne Endkarte): {tot:.1f} %** (Ziel 60–70 %) · neue Motive (Marke N): {newm} · '
       f'Zeilen ohne Bild: {len(missing)}' + (f' ({", ".join(missing[:12])})' if missing else '') + (f' · Bilder ohne Zeile: {", ".join(extra)}' if extra else ''), '',
       'Typen: **E** Erklärgrafik · **M** Mischbild (Szene + erklärendes Element) · **S** Szenenbild · **W** Leitbild (Sternbild über der Stadt) · '
       '**C** Clip oder Zitatkarte. Marken: **N** neues Motiv · **B** baut im selben Raum weiter (neues Bild) · ***** Wow der Szene · '
       '**MR** harter Schnitt danach (Mid-roll) · **L** Leitbild-Anker · **O** nur in der Clip-Variante.', '',
       '| Abschnitt | Zeit | Zeilen | Anteil E |', '|---|---|---|---|']
for g, rs in groups:
    p, d = share([r for r in rs if r.get('dur')])
    nm = f'Platz {int(g[1:])}' if g.startswith('P') else NAMES.get(g, g)
    t0 = next((r['t'] for r in rs if r['t'] is not None), None)
    out.append(f'| {nm} | {fmt(t0)} · {d:.0f} s | {len(rs)} | {p:.0f} % |')
out.append('')
for g, rs in groups:
    nm = f'Platz {int(g[1:])}' if g.startswith('P') else NAMES.get(g, g)
    t0 = next((r['t'] for r in rs if r['t'] is not None), None); p, d = share([r for r in rs if r.get('dur')])
    out += [f'## {nm} · {fmt(t0)} · {d:.0f} s · E {p:.0f} %', '', '| id | Zeit | s | T | gesprochen | Bild (zeigt wörtlich) | M |', '|---|---|---|---|---|---|---|']
    for r in rs:
        pc = pics.get(r['id'], {'type': '?', 'pic': '(fehlt)', 'mark': ''})
        txt = r.get('text', '').replace('|', '/')
        out.append(f"| {r['id']}{' (opt)' if 'opt' in r['flag'] else ''} | {fmt(r['t'])} | {r.get('dur', 0):.1f} | {pc['type']} | {txt} | {pc['pic'].replace('|', '/')} | {pc['mark']} |")
        for n, m in enumerate(mr, 1):
            if r['t'] is not None and r.get('dur') and r['t'] <= m['studio_time'] < r['t'] + r['dur'] + .01:
                out.append(f"| — | {fmt(m['studio_time'])} | | | **MID-ROLL {n}: harter Schnitt** | das nächste Bild beginnt auf dem Schnitt (mrPre) und reimt in Form und Position | MR |")
    out.append('')
open(os.path.join(ROOT, 'docs', 'shots.md'), 'w', encoding='utf8').write('\n'.join(out) + '\n')
print(f'{len(rows)} rows · Erklaergrafik {tot:.1f} % over {dur:.0f} s · missing pictures {len(missing)} · unknown ids {extra}')
