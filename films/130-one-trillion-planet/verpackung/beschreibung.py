#!/usr/bin/env python3
"""Füllt beschreibung.vorlage.txt mit Kapitelzeiten aus ../code/audio/timing.json und den Clip-Quellen. Aufruf: python3 beschreibung.py"""
import json, os
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../code/audio/'
T = json.load(open(A + 'timing.json')); C = json.load(open(A + 'clips_cfg.json'))
KAPITEL = [(None, 'Climate change: what is at stake'), ('1.01', 'The plan: how AI would fight global warming'), ('1.21', 'Methane: the fastest way to slow it down'),
           ('1.38', 'CO2 and the bathtub'), ('1.57', 'Closing a coal plant without losing the jobs'), ('2.01', "What $1 trillion a year can and can't buy"), ('2.25', 'When will global warming stop?'),
           ('3.01', 'A climate skeptic asks: is it really us?'), ('3.22', 'Who should pay for climate change?'), ('4.01', 'Green energy that needs no saints'),
           ('4.32', 'Free solar power at noon'), ('5.01', 'A steel town after steel'), ('5.20', 'What about China?'), ('6.01', 'Two worlds: with and without the plan'),
           ('7.01', "Claude's verdict: half"), ('7.18', 'How we healed the ozone layer'), ('S.01', 'We know where the tap is')]
Z = {l['id']: l['start'] for l in T['lines']}
def kapitel():
    out = []
    for zeile, name in KAPITEL:
        s = 0 if zeile is None else int(Z[zeile])
        out.append(f'{s // 60}:{s % 60:02d} {name}')
    return '\n'.join(out)
clips = '\n'.join(f"• {c['speaker']}, {c['source']}: {c['url']}" for c in C.values() if isinstance(c, dict) and 'url' in c)
text = open(H + '/beschreibung.vorlage.txt').read().replace('{{KAPITEL}}', kapitel()).replace('{{CLIPS}}', clips)
open(H + '/beschreibung.txt', 'w').write(text); print(text.split('CHAPTERS')[1].split('SOURCES')[0], len(text), 'Zeichen')
