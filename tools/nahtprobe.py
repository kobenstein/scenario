#!/usr/bin/env python3
"""Nahtprobe: Passt ein Film zusammen, den viele Rechner in Teilen rendern?

    python3 tools/nahtprobe.py films/NN-titel/code [--von 194 --bis 340] [--jobs 4] [--schritt 0.5]

Jeder Teil des Endrenders beginnt mit leeren Zwischenspeichern. Hängt ein Bild davon ab, was vorher gezeichnet wurde
(Korn, gemerkte Leinwände, Zähler), springt es an der Naht. Die Probe schneidet den Film genau wie tools/cloud_render.mjs
und bausatz/render.mjs, zeichnet jeden Teil in halben Sekunden durch und zeichnet am Ende das erste Bild des nächsten Teils mit.
Dieses Bild muss so aussehen wie das Bild, mit dem der nächste Teil frisch beginnt.
Ausgabe: jede Naht mit Unterschied (Zeit, Anteil der Bildpunkte, größte Abweichung). Ende 0 = alles gleich, 1 = Unterschiede, 2 = Fehler.
"""
import argparse, concurrent.futures as cf, io, json, math, shutil, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from PIL import Image

FPS = 30
ap = argparse.ArgumentParser(description='Nahtprobe vor dem geteilten Endrender')
ap.add_argument('code', type=Path)
ap.add_argument('--von', type=float, default=0)
ap.add_argument('--bis', type=float)
ap.add_argument('--jobs', type=int, default=4)
ap.add_argument('--schritt', type=float, default=0.5, help='Sekunden zwischen den Bildern, die auf dem Weg zur Naht gezeichnet werden')
ap.add_argument('--ablage', type=Path, help='Ordner für die Bildpaare mit Unterschied')
opt = ap.parse_args()

code = opt.code.resolve()
timing = json.loads((code / 'audio/timing.json').read_text())
job = json.loads((code / 'render-job.json').read_text()) if (code / 'render-job.json').exists() else {}
start, end = job.get('from', 0), job.get('to', timing['duration'])
half_up = lambda x: math.floor(x + 0.5)  # Math.round in JavaScript


def ranges():
    """Wie tools/cloud_render.mjs: die Clips bleiben hier, der Rest geht auf die Rechner"""
    wanted = job.get('home') or [[math.floor(c['start'] - 1.5), math.ceil(c['end'] + 1.5)] for c in timing.get('clips', [])]
    home = []
    for a, b in sorted([max(a, start), min(b, end)] for a, b in wanted):
        if b <= a: continue
        if home and a <= home[-1][1]: home[-1][1] = max(b, home[-1][1])
        else: home.append([a, b])
    open_, at = [], start
    for a, b in home:
        if a > at: open_.append((at, a))
        at = b
    if at < end: open_.append((at, end))
    piece = sum(b - a for a, b in open_) / job.get('machines', 20)
    cloud = []
    for a, b in open_:
        n = max(1, half_up((b - a) / piece))
        cut = [a + half_up((b - a) * i / n) for i in range(n)] + [b]
        cloud += list(zip(cut, cut[1:]))
    return sorted(cloud + [tuple(h) for h in home])


def parts():
    """Wie videoInParts in bausatz/render.mjs mit --jobs 4: Teile von höchstens einer halben Minute"""
    out = []
    for a, b in ranges():
        first, last = half_up(a * FPS), half_up(b * FPS)
        length = min(30 * FPS, math.ceil((last - first) / 4))
        out += [(f, min(last, f + length)) for f in range(first, last, length)]
    return out


folder = Path(tempfile.mkdtemp(prefix='nahtprobe-'))
renderer = code.parents[2] / 'bausatz/render.mjs'
until = opt.bis or end
todo = [(a, b) for a, b in parts() if b / FPS > opt.von and a / FPS < until]


def draw(part):
    a, b = part
    step = max(1, round(opt.schritt * FPS))
    numbers = [*range(a, b, step), b]
    if b >= half_up(end * FPS): numbers = numbers[:-1]  # hinter dem letzten Bild des Films gibt es keins mehr
    target = folder / str(a)
    run = subprocess.run(['node', '--expose-gc', renderer, '--snap', ','.join(repr(n / FPS) for n in numbers), '--dir', target, '--scale', '1'],
                         cwd=code, capture_output=True, text=True)
    pictures = sorted(target.glob('*.jpg'))
    if len(pictures) != len(numbers): return part, None, None, (run.stderr or run.stdout)[-600:]
    first, last = pictures[0].read_bytes(), pictures[-1].read_bytes()
    shutil.rmtree(target)
    return part, first, last, None


with cf.ThreadPoolExecutor(opt.jobs) as pool:
    done = {part: rest for part, *rest in pool.map(draw, todo)}

errors = [(part, rest[2]) for part, rest in done.items() if rest[2]]
for (a, b), text in errors: print(f'FEHLER {a / FPS:.2f}–{b / FPS:.2f} s: {text}')
different = 0
seams = [(p, q) for p, q in zip(todo, todo[1:]) if p[1] == q[0] and done[p][0] and done[q][0]]
for p, q in seams:
    before, fresh = done[p][1], done[q][0]
    if before == fresh: continue
    x, y = (np.asarray(Image.open(io.BytesIO(raw)).convert('RGB')).astype(np.int16) for raw in (before, fresh))
    gap = np.abs(x - y).max(2)
    rows, cols = np.nonzero(gap > 2)
    where = f'x {cols.min()}–{cols.max()}, y {rows.min()}–{rows.max()}' if len(rows) else 'überall höchstens 2 Stufen'
    different += 1
    print(f'NAHT {q[0] / FPS:8.3f} s: {100 * (gap > 2).mean():6.2f} % der Bildpunkte anders, größte Abweichung {gap.max()} von 255, {where}')
    if opt.ablage:
        opt.ablage.mkdir(parents=True, exist_ok=True)
        (opt.ablage / f'{q[0] / FPS:.3f}-davor.jpg').write_bytes(before)
        (opt.ablage / f'{q[0] / FPS:.3f}-frisch.jpg').write_bytes(fresh)
shutil.rmtree(folder, ignore_errors=True)
print(f'{len(seams)} Nähte geprüft, {different} mit Unterschied, {len(errors)} Teile mit Fehler')
sys.exit(2 if errors else 1 if different else 0)
