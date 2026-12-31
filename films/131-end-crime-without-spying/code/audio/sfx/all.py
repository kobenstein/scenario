"""Every sheet of the film -> one track of effects.   usage: python3 sfx/all.py <work> [part …]

Renders the named parts (all if none is named) into <work>/effects/<part>.wav and lays all parts that exist into <work>/effects.wav, which mix.py takes from there."""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

from level import SR, load, save

HERE = Path(__file__).resolve().parent
PARTS = ['hook', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8']
work = Path(sys.argv[1])
wanted = sys.argv[2:] or [p for p in PARTS if (HERE / f'{p}.json').exists()]
(work / 'effects').mkdir(parents=True, exist_ok=True)


def one(part):
    run = subprocess.run([sys.executable, HERE / 'render.py', HERE / f'{part}.json', work / f'effects/{part}.wav', work / f'effects/{part}.report.json'], capture_output=True, text=True)
    return part, run.returncode, (run.stdout if run.returncode == 0 else run.stderr).strip().split('\n')[-1]


with ThreadPoolExecutor(2) as pool:
    results = list(pool.map(one, wanted))
for part, code, word in results:
    print(part, 'FEHLER' if code else 'gut', word)
if any(code for _, code, _ in results):
    sys.exit(1)

film = np.zeros((int(round(json.loads((HERE.parent / 'timing.json').read_text())['duration'] * SR)), 2), np.float32)
for part in PARTS:
    track = work / f'effects/{part}.wav'
    if track.exists():
        x, at = load(track).astype(np.float32), int(round(json.loads((HERE / f'{part}.json').read_text()).get('from', 0) * SR))
        x = x[:len(film) - at]
        film[at:at + len(x)] += x
save(work / 'effects.wav', film)
print('effects.wav', f'{len(film) / SR:.2f} s')
