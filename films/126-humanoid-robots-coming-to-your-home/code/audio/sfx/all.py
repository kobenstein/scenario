"""Every sheet of the film -> one track of effects each.   usage: python3 sfx/all.py <work> [part …]

Renders the named parts (all that have a sheet if none is named) into <work>/effects/<part>.wav, mix.py takes them from there."""
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

HERE = Path(__file__).resolve().parent
PARTS = ['hook', 's1a', 's1b', 's2a', 's2b', 's3', 's4a', 's4b', 's5a', 's5b']
work = Path(sys.argv[1])
wanted = sys.argv[2:] or [p for p in PARTS if (HERE / f'{p}.json').exists()]
(work / 'effects').mkdir(parents=True, exist_ok=True)


def one(part):
    run = subprocess.run([sys.executable, HERE / 'render.py', HERE / f'{part}.json', work / f'effects/{part}.wav', work / f'effects/{part}.report.json'], capture_output=True, text=True)
    return part, run.returncode, (run.stdout if run.returncode == 0 else run.stderr).strip().split('\n')[-1]


with ThreadPoolExecutor(2) as pool:
    results = list(pool.map(one, wanted))
missing = [p for p in PARTS if not (HERE / f'{p}.json').exists()]
if missing:
    print('noch ohne Liste:', ', '.join(missing))
for part, code, word in results:
    print(part, 'FEHLER' if code else 'gut', word)
if any(code for _, code, _ in results):
    sys.exit(1)
