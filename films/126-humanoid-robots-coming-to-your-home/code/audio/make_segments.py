#!/usr/bin/env python3
"""Film 126 'Humanoid Robots Coming to Your Home in 2027' · takes_raw.json (make_takes.py: takes, clip slots and marks in script order) -> segments.json in the format of build_vo.py:
sections, mid-roll flags on the take before a [MID-ROLL] mark, [pause] flags, clip slots with speaker and source. c00/c01 = the replaceable CES block (voiced in January; build_vo.py lays
silent placeholders until the mp3s exist). No ersatz takes: without a clip wav run with CLIP_PLACEHOLDER=1."""
import json, os
A = os.path.dirname(os.path.abspath(__file__)); SRC = json.load(open(f'{A}/takes_raw.json'))
FIRST = {'t00': 'H', 't02': '1', 't07': '2', 't10': '3', 't14': '4', 't20': '5'}   # first take of each section
WHO = {'C5': ('Neo\'s remote operator, with Joanna Stern', 'The Wall Street Journal, Oct 2025'), 'C4': ('Jesse Orrall, reporter', 'CNET, Dec 2026'),
       'C7': ('Nagireddy Sriramyachandra, films her chores for robot training', 'AFP, Jun 2026'), 'C10': ('Rodney Brooks, roboticist, co-founder of iRobot', 'UC Berkeley, 2026'),
       'C3': ('Brian Marquis', 'AP, Jun 2026'), 'C2': ('Georgena Moran', 'Hello Robot, May 2026'), 'C8': ('Chifuyu, robot pilot', 'DamiLee, Jan 2025'), 'C1': ('Henry Evans', 'Hello Robot, Nov 2023')}
out, sec = [], 'H'
for s in SRC:
    if 'mark' in s:
        last = [x for x in out if 'text' in x][-1]
        if s['mark'] == 'MID-ROLL': last['midroll'] = True
        elif s['mark'] == 'PAUSE': last['pause'] = True
    elif 'slot' in s: out.append({'id': s['slot'], 'sec': sec, 'slot': True, 'speaker': WHO[s['slot']][0], 'source': WHO[s['slot']][1], 'topic': '', 'transcript': s['transcript']})
    else:
        sec = FIRST.get(s['id'], sec); e = {'id': s['id'], 'sec': sec, 'text': s['text'], 'script': s['script'], 'chars': s['chars']}
        if s.get('cta'): e['cta'] = True
        if s.get('ces'): e['ces'] = True
        if 'waitlist' in s['script']: e['course'] = True
        out.append(e)
json.dump(out, open(f'{A}/segments.json', 'w'), ensure_ascii=False, indent=1)
