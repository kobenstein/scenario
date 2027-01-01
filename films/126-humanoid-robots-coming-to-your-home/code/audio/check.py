#!/usr/bin/env python3
"""Measures the finished sound, because nobody here can hear it.   usage: check.py <out_dir> [table.md]      (<out_dir> as in mix.py)

Every effect, in its loudest tenth of a second: level against the voice around it, level against the music at that moment, thirds of an octave in which it stands out of the music,
share of the strongest single tone. Then the rules for the whole film. Ends with code 1 if one is broken.
"""
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / 'sfx'))
from level import SR, good_size, lufs, weighted, windows  # noqa: E402
from mix import CLEAR, F, FAR, HUSH, N, PEAK, ROOM, TARGET, TENDER, measure, power  # noqa: E402

THIRDS = 120 * 2 ** (np.arange(21) / 3)
LOUDEST, SOFTEST, STANDS_OUT, BANDS, TONE = -3, -20, 2, 5, .55        # dB against the voice, dB over the music, thirds of an octave, share of one tone
SINGING = {'doorbell', 'drip', 'glow', 'horn', 'think', 'beep', 'string', 'lamp', 'gong', 'doorstep', 'bells', 'blower', 'ball'}      # these may be one clear tone

work = Path(sys.argv[1])
voice, music, effects = (np.load(work / f'stems/{name}.npy', mmap_mode='r') for name in ('voice', 'music', 'effects'))
faults = []


def piece(sound, a, b):
    return np.asarray(sound[max(0, int(a * SR)):min(N, int(b * SR))], float)


def spectrum(x):
    n = good_size(2 * len(x))
    return np.sum(np.abs(np.fft.rfft(x * np.hanning(len(x))[:, None], n, axis=0)) ** 2, axis=1), np.fft.rfftfreq(n, 1 / SR)


def thirds(x):
    p, f = spectrum(x)
    return 10 * np.log10(np.array([p[(f >= c * 2 ** (-1 / 6)) & (f < c * 2 ** (1 / 6))].sum() for c in THIRDS]) + 1e-12)


reports = [r for path in sorted((work / 'effects').glob('*.report.json')) if (HERE / f'sfx/{path.name[:-12]}.json').exists() for r in [dict(x, part=path.name[:-12]) for x in json.loads(path.read_text())]]
reports.sort(key=lambda r: r['time'])
level_of = {k: power(voice, a, b) for k, (_, a, b) in enumerate(F.sentences)}
table = ['| Zeit | Teil | Geräusch im Bild | gegen die Stimme | über der Musik | Bänder |', '|---|---|---|---|---|---|']
print(f"{'time':>8} {'part':5}{'cue':34}{'voice':>7}{'music':>7}{'bands':>6}{'tone':>10}")
for r in reports:
    a, b = max(0, r['time'] - .02), r['time'] + max(.15, r['length'])
    x, m = piece(effects, a - .1, b + .1), piece(music, a - .1, b + .1)
    w, wm = lufs(windows(weighted(x))), lufs(windows(weighted(m), .2))
    k = int(w.argmax())
    at = a - .1 + k / 100
    near = np.median([level_of[i] for i, (_, p, q) in enumerate(F.sentences) if q > at - 12 and p < at + 12])
    here = slice(max(0, k - 5) * SR // 100, (k + 15) * SR // 100)
    p, f = spectrum(x[here])
    top = f[(p * (f > 60)).argmax()]
    tone = p[np.abs(f / top - 1) < .03].sum() / p[f > 60].sum()
    spoken = any(p0 < at + .06 and q0 > at + .04 for _, p0, q0 in F.phrases)
    r.update(voice=float(w[k] - near), music=float(w[k] - wm[k]), bands=int(np.sum(thirds(x[here]) > thirds(m[here]) + 3)), tone=float(tone), spoken=spoken)
    bad = [text for text, wrong in (('too loud', r['voice'] > LOUDEST), ('too soft', r['voice'] < SOFTEST - 6 * spoken), ('lost in the music', r['music'] < STANDS_OUT - 4 * spoken and r['bands'] < BANDS + 3),
                                    ('hidden', r['bands'] < BANDS - 3 * (r['play'] in SINGING)), ('whistles', tone > TONE and top > 350 and r['play'] not in SINGING)) if wrong]
    faults += [f"{r['id']}: {', '.join(bad)}"] * bool(bad)
    print(f"{r['time']:8.2f} {r['part']:5}{r['id'][:33]:34}{r['voice']:7.1f}{r['music']:+7.1f}{r['bands']:6d}{100 * tone:5.0f}% {top:5.0f}{'  under words' if spoken else ''}{'  <- ' + ', '.join(bad) if bad else ''}")
    table.append(f"| {int(r['time'] // 60)}:{r['time'] % 60:05.2f} | {r['part']} | {r['see']} | {r['voice']:.1f} dB{' (im Satz)' if spoken else ''} | {r['music']:+.1f} dB | {r['bands']} |")

names = [name for name, _, _ in F.sentences]
tender = {n for first, last in TENDER for n in names[names.index(first):names.index(last) + 1]}
gaps = {'music': [], 'effects': []}
for i, (name, a, b) in enumerate(F.sentences):
    gaps['music'].append((level_of[i] - power(music, a, b), name))
    gaps['effects'].append((level_of[i] - power(effects, a, b), name))
for what, least in (('music', lambda n: ROOM), ('effects', lambda n: FAR if n in tender else CLEAR)):
    print(f'{what} below the voice, sentence by sentence: middle {np.median([d for d, _ in gaps[what]]):.1f} dB, closest ' + ' · '.join(f'{d:.1f} at {n}' for d, n in sorted(gaps[what])[:4]))
    faults += [f'{what} only {d:.1f} dB below {n}' for d, n in gaps[what] if d < least(n) - .15]
close = [d for d, n in gaps['effects'] if n in tender]
print(f'effects below the tender sentences: closest {min(close):.1f} dB')

loudest = lambda sound, a, b: float(lufs(windows(weighted(piece(sound, a, b)), .1)).max())
for a, b, name in F.clips:
    level = max(loudest(music, a, b), loudest(effects, a, b))
    faults += [f'something plays under clip {name}: {level:.0f} LUFS'] * (level > -70)
for said, picture in F.cuts:
    before, first = max(loudest(s, picture - .25, picture) for s in (music, effects)), loudest(music, picture, picture + 1.5)
    print(f'ad break: last word {said:.2f}, picture {picture:.2f}: {before:.0f} LUFS in the quarter second before it, music {first:.0f} LUFS after it')
    faults += [f'not silent before the cut at {picture}'] * (before > -70)
    faults += [f'an effect lies on the cut at {picture}'] * (loudest(effects, picture - .1, picture + .1) > -70)
for first, last, depth, _, _ in HUSH:
    a, b = F.at(first), F.at(last)
    level = float(lufs(windows(weighted(piece(music, a, b)), b - a)[0]))
    print(f'quiet from {first} to {last}: music {level:.0f} LUFS')
    faults += [f'music in the quiet of {first}'] * (level > (-60 if depth < -40 else -45))
minutes = {part: sum(r['part'] == part for r in reports) for part in sorted({r['part'] for r in reports})}
print(len(reports), 'effects:', ', '.join(f'{part} {n}' for part, n in minutes.items()))
for name in ('mix.wav', 'ton.m4a'):
    loud, peak, span = measure(work / name)
    print(f'{name}: {loud} LUFS, true peak {peak} dBTP, range {span} LU')
    faults += [f'{name}: {loud} LUFS, {peak} dBTP'] * (abs(loud - TARGET) > .15 or peak > PEAK)
if len(sys.argv) > 2:
    Path(sys.argv[2]).write_text('\n'.join(table) + '\n', encoding='utf-8')
print('\n'.join(['BROKEN:'] + faults) if faults else 'all rules kept')
sys.exit(bool(faults))
