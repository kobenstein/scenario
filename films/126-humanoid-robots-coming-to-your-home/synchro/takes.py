#!/usr/bin/env python3
"""Aus den Zeilen (de.tsv, es.tsv) die Aufnahme-Texte bauen: gleiche Takes, Absätze und Regie-Tags wie im Englischen.
usage: takes.py <out_dir>   -> <out_dir>/<lang>/takes.json  [{id, rows, text}]  und  en_lines.json, barriers.json
Einzeln nachgesprochene Sätze stehen in patches.tsv und kommen hinten als eigene Takes dazu. SPOKEN: so geschrieben spricht die Stimme ein Wort richtig aus."""
import json, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(H, '..', 'code'); OUT = sys.argv[1]
SPOKEN = {'t11': ('Humanoide', 'Humanoïde')}            # Take: (Schreibweise im Text, Schreibweise für die Stimme)
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
allrows = json.load(open(f'{C}/data/rows.json')); segs = json.load(open(f'{C}/audio/segments.json'))
rows = [r for r in allrows if not r['text'].startswith('[CLIP')]
plan, k = [], 0                                       # take -> Absätze -> Zeilen
for s in segs:
    if s.get('slot'): continue
    tags = [re.findall(r'\[([^\]]+)\]', p) for p in s['text'].split('\n\n')]
    paras = []
    for p in s['script'].split('\n\n'):
        want, got, ids = norm(p), '', []
        while got != want:
            got += norm(rows[k]['text']); ids.append(rows[k]['id']); k += 1
            assert want.startswith(got), (s['id'], p[:60], got[-60:])
        paras.append(ids)
    assert len(tags) == len(paras), s['id']
    plan.append((s['id'], [([t for t in tg if t != 'American accent'] or [None])[0] for tg in tags], paras))
assert k == len(rows), (k, len(rows))
start = {r['id']: r for r in rows}
json.dump([{'id': i, 'lines': [{'id': r, 's': start[r]['start'], 'e': start[r]['start'] + start[r]['dur']} for p in ps for r in p]} for i, _, ps in plan],
          open(f'{OUT}/en_lines.json', 'w'), indent=0)
json.dump([r['start'] for r in allrows if r['text'].startswith('[CLIP')], open(f'{OUT}/barriers.json', 'w'))
for lg in ('de', 'es'):
    t = dict(l.rstrip('\n').split('\t') for l in open(f'{H}/{lg}.tsv', encoding='utf-8'))
    os.makedirs(f'{OUT}/{lg}', exist_ok=True); out = []
    for i, tg, ps in plan:
        txt = '\n\n'.join((f'[{g}] ' if g else '') + ' '.join(t[r] for r in p) for g, p in zip(tg, ps))
        if lg == 'de' and i in SPOKEN: txt = txt.replace(*SPOKEN[i])
        out.append({'id': i, 'rows': [r for p in ps for r in p], 'text': txt})
    for l in open(f'{H}/patches.tsv', encoding='utf-8'):
        if l.startswith(lg + '\t'):
            _, i, ids, txt = l.rstrip('\n').split('\t'); out.append({'id': i, 'rows': ids.split(), 'text': txt})
    json.dump(out, open(f'{OUT}/{lg}/takes.json', 'w'), indent=1, ensure_ascii=False)
    print(lg, len(out), 'Takes', sum(len(o['text']) for o in out), 'Zeichen', round(sum(len(o['text']) for o in out) * .08 / 1000, 2), '$')
