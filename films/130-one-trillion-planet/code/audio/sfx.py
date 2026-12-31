#!/usr/bin/env python3
"""Geräusche von Film #130, alle gerechnet (Baukasten: films/113-…/code/audio/sfx, synth.py und kit_s*.py), keines aus einer Datei.
sound_plan.json: je Zeile ein Geräusch [Anker, dt, Bild, Instrument, Werte, Pegel dB gegen die Stimme, Zusätze].
  Anker "1.07" = dt Sekunden nach dem ENDE dieses Satzes (oder "C1" = nach dem Clip), "start" = Filmanfang; dt negativ = vor dem ANFANG des nächsten Satzes.
  Kein Geräusch reicht in einen Satz oder Clip: Es endet 40 ms davor (weich ausgeblendet), samt Raumhall. Ändert sich timing.json, wandert alles mit.
usage: sfx.py <audio_dir> <out.wav> <voice LUFS (gewichtet)>"""
import importlib, json, os, sys, zlib
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '../../../113-the-biggest-ai-boom-has-barely-begun/code/audio/sfx'))
import synth                                                    # noqa: E402
from level import SR, lufs, weighted, windows                   # noqa: E402
KIT = {k: importlib.import_module(m) for k, m in (('syn', 'synth'), ('s1', 'kit_s1'), ('s2', 'kit_s2'), ('s3', 'kit_s3'), ('sS', 'kit_sS'))}
AIR, HEAD = .04, .03          # s frei vor dem nächsten Wort / nach dem letzten

def places(T):
    """Anker -> (Ende des Satzes, Anfang des nächsten)"""
    L, out = T['lines'], {'start': (0.0, T['lines'][0]['start'])}
    for i, l in enumerate(L):
        out[l['id']] = (l['end'], (L[i + 1]['start'] if L[i + 1]['id'] != 'END' else T['duration']) if i + 1 < len(L) else T['duration'])
    return out

def make(rng, name, given, more):
    kit, fn = name.split('.'); f = getattr(KIT[kit], fn)
    if 'hits' not in more: return f(rng, **given)
    pans = more.get('pans', [0]); parts = []
    for i, t in enumerate(more['hits']):
        parts.append((more.get('gain', [0])[i % len(more.get('gain', [0]))] + rng.normal(0, .8), t, f(rng, **given, **({'pan': pans[i % len(pans)]} if len(pans) > 1 else {}))))
    return synth.stack(*parts)

def render(T, plan, voice, verbose=True):
    out = np.zeros((int(T['duration'] * SR) + SR, 2), np.float32); P = places(T); rows = []
    for k, (anchor, dt, see, name, given, level, more) in enumerate(plan['cues']):
        a, b = P[anchor]; t = a + max(HEAD if anchor != 'start' else 0, dt) if dt >= 0 else b + dt
        room = max(0.0, b - AIR - t)
        if room < .12: raise SystemExit(f'{anchor} {see}: Lücke zu kurz ({b - a:.2f} s)')
        rng = np.random.default_rng([130, zlib.crc32(f'{anchor} {see}'.encode())])
        x = np.asarray(make(rng, name, given, more), float)
        if x.ndim == 1: x = np.stack([x, x], 1)
        if 'hall' in more:
            wet = synth.db(synth.ROOMS[more['hall']][3] + more.get('wet', 4)); y = np.concatenate([x, np.zeros((int(1.5 * SR), 2))])
            x = y + wet * synth.reverb(y, synth.impulse_response(np.random.default_rng([130, 7]), more['hall']))
        n = min(len(x), int(room * SR)); cut = n < len(x); x = x[:n].copy()
        f = np.fft.rfftfreq(2 * n, 1 / SR); x = np.fft.irfft(np.fft.rfft(x, 2 * n, axis=0) / (1 + (28 / np.maximum(f, 1e-3)) ** 6)[:, None], 2 * n, axis=0)[:n]   # kein Rumpeln unter 28 Hz
        up, dn = int(more.get('fin', .001) * SR) + 8, int(min(more.get('fout', .45 * n / SR if cut else .02), .8 * n / SR) * SR) + 8
        x[:up] *= np.linspace(0, 1, up)[:, None]; x[-dn:] *= np.cos(np.linspace(0, np.pi / 2, dn))[:, None] ** 2
        x *= synth.db(voice + level + plan.get('pegel', 0) - lufs(windows(weighted(x)).max()))
        pk = np.abs(x).max(); x *= min(1, .25 / pk)
        i = int(t * SR); out[i:i + n] += x[:len(out) - i]
        rows.append((anchor, round(t, 2), round(n / SR, 2), round(b - t - n / SR, 2), level, round(20 * np.log10(np.abs(x).max()), 1), see))
    if verbose:
        for r in rows: print('  sfx %-5s %8.2f s, %4.2f s lang, %4.2f s frei, %4d dB, Spitze %5.1f  %s' % r)
    return out[:int(T['duration'] * SR)]
