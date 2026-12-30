"""Does every audible moment of a station have a sound?   usage: python3 sfx/moments.py <work> <part> …

Compares the times in docs/geraeusche-<part>.md with the cues that render.py reported in <work>/effects/<part>.report.json and prints the moments without a cue within 0.13 s.
Clips, silences and hard cuts into an ad stay in this list; everything else is a moment that was moved in the picture and not in the sheet."""
import json
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parents[2] / 'docs'
work, parts = Path(sys.argv[1]), sys.argv[2:]
for part in parts:
    rows = [(int(m[3]) * 60 + float(m[4]), m[1], m[5].strip()) for m in
            (re.match(r'\| ([^|]+?)\s*\|\s*([-+][\d.]+)\s*\|\s*(\d+):([\d.]+)\s*\|\s*([^|]+)\|', line) for line in (DOCS / f'geraeusche-{part}.md').open()) if m]
    at = [cue['time'] for cue in json.loads((work / f'effects/{part}.report.json').read_text())]
    open_ = [(t, name, text) for t, name, text in rows if min(abs(a - t) for a in at) > .13]
    print(f'{part}: {len(rows)} moments, {len(at)} cues, {len(open_)} moments without a cue')
    for t, name, text in open_:
        print(f'  {t:8.2f}  {name:24} {text[:140]}')
