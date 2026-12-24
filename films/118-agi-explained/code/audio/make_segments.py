#!/usr/bin/env python3
"""Film 118 'AGI, Explained in 20 Minutes' · takes_raw.json (seg118.py: takes, clip slots and marks in script order) -> segments.json in the format of build_vo.py:
sections, mid-roll flags on the take before a [MID-ROLL] mark, clip slots with speaker and source. No ersatz takes: without a clip wav run with CLIP_PLACEHOLDER=1."""
import json, os
A = os.path.dirname(os.path.abspath(__file__)); SRC = json.load(open(f'{A}/takes_raw.json'))
SEC = {**{i: 'H' for i in range(0, 1)}, **{i: '1' for i in range(1, 5)}, **{i: '2' for i in range(5, 8)}, **{i: '3' for i in range(8, 13)}, **{i: '4' for i in range(13, 18)}, **{i: '5' for i in range(18, 24)}, **{i: '6' for i in range(24, 29)}}
WHO = {'C7': ('Greg Brockman, co-founder and president, OpenAI', 'a16z, 14 Sep 2026'), 'C1': ('Shane Legg, co-founder and chief AGI scientist, Google DeepMind', 'The Straits Times, 12 Dec 2026'),
       'C4': ('François Chollet, creator of the ARC-AGI games', 'Snorkel AI'), 'A3': ('Koray Kavukcuoglu, chief AI architect, Google', 'Google DeepMind podcast'), 'C3': ('Koray Kavukcuoglu, chief AI architect, Google', 'Google DeepMind podcast')}
out, sec = [], 'H'
for s in SRC:
    if 'mark' in s:
        if s['mark'] == 'MID-ROLL': [x for x in out if 'text' in x][-1]['midroll'] = True
    elif 'slot' in s: out.append({'id': s['slot'], 'sec': sec, 'slot': True, 'speaker': WHO[s['slot']][0], 'source': WHO[s['slot']][1], 'topic': '', 'transcript': s['transcript']})
    else:
        sec = SEC[int(s['id'][1:])]; e = {'id': s['id'], 'sec': sec, 'text': s['text'], 'script': s['script'], 'chars': s['chars']}
        if s.get('cta'): e['cta'] = True
        if 'Want to learn' in s['script']: e['course'] = True
        out.append(e)
json.dump(out, open(f'{A}/segments.json', 'w'), ensure_ascii=False, indent=1)
