#!/usr/bin/env python3
"""Füllt beschreibung.vorlage.txt mit Kapitelzeiten aus ../code/audio/timing.json und den Clip-Quellen. Aufruf: python3 beschreibung.py"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../code/audio/'
T = json.load(open(A + 'timing.json')); C = json.load(open(A + 'clips_cfg.json'))
KAPITEL = [(None, 'When AI takes the paycheck'), ('H.13', 'The experiment: 3 AIs, one basic income'), ('1.01', 'First try: $2,500 a month'), ('2.01', 'A basic income plan that works'),
           ('2.19', 'What it would cost you'), ('3.01', 'Would people still work?'), ('3.70', 'What if the money does harm?'), ('4.01', 'Half of all jobs gone: the plan breaks'),
           ('5.01', 'Who owns the machine that has your job?'), ('5.16', 'Taxing AI: the shower door company'), ('5.60', 'Every dollar in, every dollar out'), ('5.66', 'What about retired people?'),
           ('5.111', 'Can you still break it?'), ('6.05', 'Life with a basic income'), ('7.01', 'Why the AIs say 2%'), ('S.01', 'The day after: what do you really want?')]
Z = {l['id']: l['start'] for l in T['lines']}
def kapitel():
    out = []
    for zeile, name in KAPITEL:
        s = 0 if zeile is None else int(Z[zeile])
        out.append(f'{s // 60}:{s % 60:02d} {name}')
    return '\n'.join(out)
clips = '\n'.join(f"• {c['speaker']}, {c['src']}" + (f": {c['url']}" if c.get('url') else '') + (f" and {c['url2']}" if c.get('url2') else '') for c in C.values() if isinstance(c, dict) and 'speaker' in c)
text = open(H + '/beschreibung.vorlage.txt').read().replace('{{KAPITEL}}', kapitel()).replace('{{CLIPS}}', clips)
open(H + '/beschreibung.txt', 'w').write(text); print(text.split('CHAPTERS')[1].split('SOURCES')[0], text.split('ORIGINAL FOOTAGE')[-1][:700], len(text), 'Zeichen')
