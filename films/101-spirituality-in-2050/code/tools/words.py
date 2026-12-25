#!/usr/bin/env python3
# words.py FROM_ROW TO_ROW : the spoken words with start times between two rows (for building a chunk). Rows from data/rows.json.
import json, sys, os
D = os.path.dirname(os.path.abspath(__file__)) + '/../'
T = json.load(open(D + 'audio/timing.json')); rows = json.load(open(D + 'data/rows.json'))
ids = [r['id'] for r in rows]; a, b = sys.argv[1], sys.argv[2]
i0, i1 = ids.index(a), ids.index(b)
t0 = rows[i0]['t']; t1 = rows[i1 + 1]['t'] if i1 + 1 < len(rows) else T['duration']
for r in rows[i0:i1 + 1]:
    nxt = rows[rows.index(r) + 1]['t'] if rows.index(r) + 1 < len(rows) else T['duration']
    ws = [w for w in T['words'] if r['t'] - .05 <= w['s'] < nxt - .05]
    print(f"{r['id']:6} {r['t']:7.2f} [{r.get('type','')}] " + ' '.join(f"{w['w']}@{w['s']:.2f}" for w in ws))
for c in T['cards']:
    if t0 - .5 <= c['start'] < t1: print('CARD', c['kind'], c['start'], c.get('end'), c['text'][:120])
