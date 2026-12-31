"""Measures every sound in the finished mix, because nobody here can hear it.   usage: python3 pruefen.py WAV_DIR FOLEY_DIR STEMS_DIR [TABLE.md | id or @chapter ...]      STEMS_DIR: from mix_film.py
With ids or chapters (@H, @1 .. @6, @S) only these sounds are measured, without the rules for the whole film; that needs no new master.

For each sound, in its loudest 100 ms: its level against the voice around it and against the music at that moment, the number of bands (thirds of an octave, 120 Hz to 12 kHz) in which it
stands out of the music, the strongest single tone (a whistle would hold most of the energy), how long it lasts, how it begins and ends, how far it stands out of the music on a phone (nothing below
300 Hz), and what still rings under the next words. Then the rules for the whole film. Ends with an error if one is broken.
"""
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE), str(HERE.parent)]
from film import CUES, SR, Film, lufs, windows  # noqa: E402
from klang import fast  # noqa: E402
from mix_film import measured, words_band  # noqa: E402

THIRDS = 120 * 2 ** (np.arange(21) / 3)
RULES = {'against voice': (-14.5, -3), 'over music': 3, 'bands': 6, 'tone': .5, 'under words': -16, 'phone': 3, 'ends': -35}


def spectrum(x):
    n = fast(len(x) * 2)
    return np.sum(np.abs(np.fft.rfft(x.astype(float) * np.hanning(len(x))[:, None], n, axis=0)) ** 2, axis=1), np.fft.rfftfreq(n, 1 / SR)


def thirds(x):
    p, f = spectrum(x)
    return 10 * np.log10(np.array([p[(f >= c * 2 ** (-1 / 6)) & (f < c * 2 ** (1 / 6))].sum() for c in THIRDS]) + 1e-12)


def above(x, hertz):
    n = fast(len(x))
    f = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(np.fft.rfft(x.astype(float), n, axis=0) * np.clip(np.log2(np.maximum(f, 1) / hertz) * 4 + 1, 0, 1)[:, None], n, axis=0)[:len(x)]


def one(r, following, film, voice, music, effects):
    a, i, n = r['at'], int(r['at'] * SR), int(min(r['length'] + .1, following - r['at'] - .02) * SR)
    x, m = np.array(effects[i:i + n]), np.array(music[i:i + n])
    w, wm = lufs(windows(x)), lufs(windows(m, .2))
    k = int(w.argmax())
    near = [lufs(windows(voice[int(p * SR):int(q * SR)]).mean()) for _, p, q, _ in film.phrases if abs(p - a) < 20 and q - p > .5]
    v, piece = float(np.median(near)), slice(max(0, (k - 5) * SR // 100), (k + 15) * SR // 100)
    early = lambda y: np.pad(np.array(y[max(0, i - SR // 20):i + n]), ((max(0, SR // 20 - i), 0), (0, 0)))[piece.start:piece.stop + SR // 20]      # with 50 ms before it, or the window would swallow a blow that begins at once
    tones, f = spectrum(above(x[max(0, k - 10) * SR // 100:(k + 30) * SR // 100], 60))
    top = f[tones.argmax()]
    fine = 10 * np.log10(np.convolve(np.mean(x[:len(x) // 48 * 48].reshape(-1, 48, 2).astype(float) ** 2, axis=(1, 2)), np.ones(5) / 5, 'same') + 1e-12)
    p, q = next(((p, q) for _, p, q, _ in film.phrases if p > a + .05), (film.length, film.length + 1))
    rest, under = x[int((p + .12 - a) * SR):int((q - a) * SR)], -99.0
    if len(rest) > SR // 10:
        under = float(lufs(windows(rest)).max() - lufs(windows(voice[int(p * SR):int(q * SR)]).mean()))
    small = lufs(windows(above(x, 300))[:max(1, int(100 * (p - a)) - 8)]) - lufs(windows(above(m, 300))[:max(1, int(100 * (p - a)) - 8)])
    return {'against voice': float(w[k] - v), 'over music': float(w[k] - wm[max(0, k - 5)]), 'bands': int(np.sum(thirds(early(effects)) > thirds(early(music)) + 3)),
            'tone': float(tones[np.abs(f / top - 1) < .03].sum() / tones.sum()), 'hertz': float(top), 'lasts': float(np.sum(w > w[k] - 15) / 100), 'begins': float(fine[:4].max() - fine.max()), 'ends': float(fine[np.flatnonzero(fine > -110)[-1] - 6:][:6].max() - fine.max()),
            'phone': float(small.max()), 'under words': under, 'loudest': a + k / 100 + .05}


def main(folder, foley, stems, table=None, only=()):
    film, cues = Film(), {c['id']: c for c in json.loads(CUES.read_text())['cues']}
    voice, music, effects = (np.load(stems / f'{n}.npy', mmap_mode='r') for n in ('voice', 'music', 'effects'))
    broken, lines = [], []
    report = json.loads((foley / 'report.json').read_text())
    for r, following in zip(report, [r['at'] for r in report[1:]] + [film.length + 1]):
        if only and r['id'] not in only and '@' + r['recipe'].split('.')[0] not in only:
            continue
        m = one(r, following, film, voice, music, effects)
        low, high = RULES['against voice']
        bad = [k for k, ok in (('against voice', low <= m['against voice'] <= high), ('over music', m['over music'] >= RULES['over music'] or m['bands'] >= 9), ('bands', m['bands'] >= RULES['bands']),
                               ('tone', m['tone'] <= RULES['tone']), ('under words', m['under words'] <= RULES['under words']), ('phone', m['phone'] >= RULES['phone']), ('ends', m['ends'] <= RULES['ends'])) if not ok]
        broken += [f"{r['id']}: {', '.join(bad)}"] * bool(bad)
        lines.append((r, cues[r['id']], m, bad))
        print(f"{r['id']:>4} {r['at']:8.2f} {r['recipe']:<22} voice {m['against voice']:6.1f}  music {m['over music']:+6.1f}  bands {m['bands']:2d}  tone {100 * m['tone']:3.0f}% at {m['hertz']:5.0f}"
              f"  lasts {m['lasts']:5.2f}  begins {m['begins']:6.1f}  ends {m['ends']:6.1f}  phone {m['phone']:+5.1f}  under words {m['under words']:6.1f}  {'  <- ' + ', '.join(bad) if bad else ''}")
    if only:
        print('\n'.join(['BROKEN:'] + broken) if broken else 'all rules for single sounds kept')
        return bool(broken)
    clear, mix = [], np.load(stems / 'mix.npy', mmap_mode='r')
    for name, a, b, _ in film.phrases:
        i, j = int(a * SR), int(b * SR)
        v, rest, fx = voice[i:j].astype(float), (music[i:j] + effects[i:j]).astype(float), np.array(effects[i + int(.12 * SR):j])
        band = 10 * np.log10(2 * np.mean(words_band(v) ** 2) / (np.sum(np.mean(words_band(rest) ** 2, axis=0)) + 1e-12))
        clear.append((lufs(windows(v).mean()) - lufs(windows(rest).mean()), band, lufs(windows(v).mean()) - lufs(windows(fx).mean()) if len(fx) > 960 else 99, name, round(a, 2)))
    for k, what, least in ((0, 'music and sounds under a phrase', 15), (1, 'the same between 1 and 5 kHz', 15), (2, 'sounds alone', 16)):
        worst = sorted(clear, key=lambda c: c[k])[:3]
        print(f'{what}: ' + ' · '.join(f'{c[k]:.1f} dB ({c[3]}, {c[4]})' for c in worst))
        broken += [f'{what}: {c[3]} {c[k]:.1f} dB' for c in worst if c[k] < least]
    for a, b in film.clips:
        if np.abs(effects[int(a * SR):int(b * SR)]).max() > 0:
            broken.append(f'a sound under the clip at {a}')
    for said, cut in film.cuts:
        c = int(round(cut * SR))
        quiet = np.array(music[c - SR // 2:c]) + np.array(effects[c - SR // 2:c])
        last = float(lufs(windows(quiet, .05)).max())
        first = float(lufs(windows(np.array(mix[c + SR // 5:c + SR]), .05).max()))
        print(f'cut {cut}: music and sounds in the half second before it {last:.0f} LUFS, first second after it {first:.0f} LUFS')
        broken += [f'not silent at the cut {cut}'] * (last > -50)
    quiet = max(b['at'] - a['at'] for (a, *_), (b, *_) in zip(lines, lines[1:]))
    print(f"{len(lines)} sounds, longest stretch without one {quiet:.0f} s; {len(mix)} samples = {len(mix) / SR:.2f} s; last 20 ms {20 * np.log10(np.abs(mix[-960:]).max() + 1e-9):.0f} dBFS")
    for name, most in (('mix.wav', -1.3), ('mix.m4a', -1.0)):
        loud, peak, spread = measured(folder / name)
        print(f'{name}: {loud} LUFS, {peak} dBTP, LRA {spread}')
        broken += [f'{name}: {loud} LUFS, {peak} dBTP'] * (abs(loud + 14) > .15 or peak > most)
    if table:
        table.write_text('| Zeit | Kennung | Geräusch im Bild | gegen Stimme | über Musik | Bänder | Ausklang im nächsten Satz |\n|---|---|---|---|---|---|---|\n' + '\n'.join(
            f"| {int(r['at'] // 60)}:{r['at'] % 60:05.2f} | {r['id']} | {c['see']} | {m['against voice']:.1f} dB | {m['over music']:+.1f} dB | {m['bands']} | {'keiner' if m['under words'] < -60 else '%.0f dB' % m['under words']} |"
            for r, c, m, _ in lines) + '\n')
    print('\n'.join(['BROKEN:'] + broken) if broken else 'all rules kept')
    return bool(broken)


if __name__ == '__main__':
    more = sys.argv[4:]
    tables = [Path(m) for m in more if m.endswith('.md')]
    sys.exit(main(*(Path(p) for p in sys.argv[1:4]), tables[0] if tables else None, [m for m in more if not m.endswith('.md')]))
