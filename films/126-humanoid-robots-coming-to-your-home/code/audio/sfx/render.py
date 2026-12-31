"""Cue list -> one track of sound effects.   usage: python3 render.py hook.json out.wav [report.json]

A sheet covers one part of the film: "from" = second of the film at which its track starts, "length" in s, "out" = seconds in which everything dies away at its end (.03).
Its "presets" are sounds that come back: a cue with "use": "lamp" takes everything from there that it does not say itself. SIGNS are the presets of the whole film, they sound
exactly the same every time.

A cue: {"on", "play": instrument in kit.py or synth.py, "with": its parameters, "db", "pan", "room", "see"}
  on      when: "H.05 -.4" before the first word of the row, "H.05 $ .1" after its last word, "H.01 froze .1" from the start of a word, "H.01 the#1 0" = its second "the"
  db      loudest 100 ms against the speaking voice (weighted loudness); nothing is lowered under the voice here, mix.py does that
  room    reverberation of the place, "wet" = dB added to its usual share · "fade": [in, out] in seconds for the sound of a place
  hits    several contacts in one cue: offsets in s, or {"n", "dur", "ease", "jitter"}; "last" = parameters of the last one, "gain" = dB of each,
          "scatter" = random place around "pan"; a pan path is walked from the first to the last hit
"""
import inspect
import json
import sys
import zlib

import numpy as np

import kit
import synth
from level import SR, Film, good_size, lufs, save, weighted, windows

VOICE = -25.5        # LUFS, median of all sentences in vo_master.wav
SIGNS = {            # the three signs of the film
    'bell': {'play': 'doorbell', 'db': -6},                          # your doorbell: H.03, H.20, 2.59, 3.14, 5.14, 5.52, 5.57
    'pats': {'play': 'pats', 'db': -7},                              # two pats on the folded towel: 2.15, 2.16, 5.46
    'drop': {'play': 'drip', 'with': {'pitch': 820}, 'db': -9, 'room': 'bath'},      # the drop that hangs in the air: H.01, H.09, 3.32
}


def spread(rng, hits):
    if isinstance(hits, list):
        return np.array(hits, float)
    u = np.linspace(0, 1, hits['n']) ** hits.get('ease', 1)
    return np.maximum(0, hits['dur'] * u + rng.normal(0, hits.get('jitter', 0), hits['n']) * (u > 0))


def between(first, last, u):
    return {k: a + (last[k] - a) * u if k in last and not isinstance(a, (str, list)) else a for k, a in first.items()}


def play(rng, cue):
    """All contacts of a cue as one stereo sound that starts at its anchor."""
    make, given, pan = getattr(kit, cue['play'], None) or getattr(synth, cue['play']), cue.get('with', {}), cue.get('pan', 0)
    if 'notes' in given:
        given = {**given, 'notes': tuple(given['notes'])}
    placed = 'pan' in inspect.signature(make).parameters
    if 'hits' not in cue:
        return make(rng, **given, **({'pan': pan} if placed else {}))
    at, parts = spread(rng, cue['hits']), []
    ends = pan if isinstance(pan, list) else (pan, pan)
    for i, t in enumerate(at):
        u = i / max(1, len(at) - 1)
        side = np.clip(ends[0] + (ends[1] - ends[0]) * u + cue.get('scatter', 0) * rng.uniform(-1, 1), -.95, .95)
        parts.append((cue['gain'][i] if 'gain' in cue else rng.normal(0, 1.2), t, make(rng, **between(given, cue.get('last', {}), u), pan=side)))
    return synth.stack(*parts)


def tidy(x, fade):
    """No DC, no rumble below 25 Hz, no edge that clicks."""
    n, size = len(x), good_size(len(x) + SR // 5)
    f = np.maximum(np.fft.rfftfreq(size, 1 / SR), 1e-3)
    x = np.fft.irfft(np.fft.rfft(x, size, axis=0) / (1 + (25 / f) ** 6)[:, None], size, axis=0)[:n]
    up, down = (max(8, min(n // 2, int(s * SR))) for s in fade)
    x[:up] *= np.sin(np.linspace(0, np.pi / 2, up))[:, None] ** 2
    x[-down:] *= np.cos(np.linspace(0, np.pi / 2, down))[:, None] ** 2
    return x


def gentle(x):
    """No single grain or edge that sticks out: peaks bend softly from four times the loudest 20 ms on, above 8 kHz it gets a little darker."""
    top = 4 * synth.loud(x)
    x = np.where(np.abs(x) > .6 * top, np.sign(x) * (.6 * top + .4 * top * np.tanh((np.abs(x) - .6 * top) / (.4 * top))), x)
    n = good_size(len(x) + SR // 5)
    f = np.fft.rfftfreq(n, 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * ((1 + .35 * (f / 8000) ** 4) / (1 + (f / 8000) ** 4))[:, None], n, axis=0)[:len(x)]


def whole(cues, presets):
    """Cues with everything their preset adds; a cue without a name is called after its anchor and its sound."""
    seen = {}
    for cue in cues:
        base = {**SIGNS, **presets}[cue['use']] if 'use' in cue else {}
        cue = {**base, **cue, 'with': {**base.get('with', {}), **cue.get('with', {})}}
        name = cue.get('id') or f"{cue['on']} {cue.get('use', cue['play'])}"
        seen[name] = seen.get(name, 0) + 1
        yield {**cue, 'id': name if seen[name] == 1 else f'{name} {seen[name]}'}


def render(sheet, text):
    n, begin = int(round(sheet['length'] * SR)), sheet.get('from', 0)
    dry, halls, report = np.zeros((n, 2)), {}, []
    for cue in whole(sheet['cues'], sheet.get('presets', {})):
        sign = cue.get('use') in SIGNS
        rng = np.random.default_rng([126, zlib.crc32((cue['use'] if sign else cue['id']).encode())])
        x = tidy(gentle(play(rng, cue)), cue.get('fade', (.0004, .02)))
        x *= synth.db(VOICE + cue['db'] - lufs(windows(weighted(x)).max()))
        t = text.at(cue['on'])
        i = int(round((t - begin) * SR))
        if i > n or i + len(x) < 0:
            raise SystemExit(f"{cue['id']} lies outside of this sheet")
        a, b = max(0, -i), min(len(x), n - i)
        dry[i + a:i + b] += x[a:b]
        if 'room' in cue:
            share = synth.db(synth.ROOMS[cue['room']][3] + cue.get('wet', 0))
            halls.setdefault(cue['room'], np.zeros((n, 2)))[i + a:i + b] += share * x[a:b]
        level = np.abs(x).max(axis=1)
        report.append({'id': cue['id'], 'play': cue['play'], 'time': round(t, 3), 'onset_ms': round(1000 * np.argmax(level > .1 * level.max()) / SR, 1),
                       'top_ms': int(10 * np.argmax(windows(x, .03))), 'length': round(len(x) / SR, 2), 'see': cue['see'], 'peak_db': round(20 * np.log10(level.max()), 1), 'lufs': round(VOICE + cue['db'], 1)})
    for name, sent in halls.items():
        dry += synth.reverb(sent, synth.impulse_response(np.random.default_rng([126, zlib.crc32(name.encode())]), name))
    return tidy(dry, (.002, sheet.get('out', .03))), report


if __name__ == '__main__':
    sheet = json.load(open(sys.argv[1]))
    track, report = render(sheet, Film())
    save(sys.argv[2], track)
    print(f"{'cue':24}{'instrument':11}{'time':>8}{'onset ms':>9}{'top ms':>7}{'length':>7}{'peak dB':>8}{'LUFS':>7}")
    for r in sorted(report, key=lambda r: r['time']):
        print(f"{r['id']:24}{r['play']:11}{r['time']:8.2f}{r['onset_ms']:9.1f}{r['top_ms']:7}{r['length']:7.2f}{r['peak_db']:8.1f}{r['lufs']:7.1f}")
    print(f"{len(report)} cues, track peak {20 * np.log10(np.abs(track).max()):.1f} dBFS, DC {np.abs(track.mean(axis=0)).max():.1e}")
    if len(sys.argv) > 3:
        json.dump(report, open(sys.argv[3], 'w'), indent=1)
