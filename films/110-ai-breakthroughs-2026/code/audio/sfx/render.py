#!/usr/bin/env python3
"""One list of sounds -> one track.   usage: python3 render.py hook.json out.wav [report.json]

A list: {"part", "from", "to" (seconds of the film), "seed", "about", "cues": [...]}. The track starts at "from" and rings on for TAIL seconds after "to".
A cue:  {"id": "H.05-deckel", "at": 30.2, "play": "thud", "with": {"pitch": 52}, "db": -4, "pan": 0, "room": "hall", "see": "the lid falls shut"}
  at       second of the film, or a spoken word: "crinkly@12.9", "crinkly@12.9+0.05", with < from the end of the word: "file<@29.6+0.1" (level.Text)
  play     an instrument: kit_<part>.py if there is one, then kit.py (film 110), foley.py (built for 113), synth.py (basics)
  with     its parameters
  db       loudest 100 ms against the speaking voice (loudness as the ear hears it). mix.py lowers it further while somebody speaks.
           about -14 soft, -10 middle, -6 strong, -2 very strong
  pan      -1 left .. 1 right, or a path [from, to]
  hits     several contacts in one cue: seconds after "at", or {"n", "dur", "ease", "jitter"} (ease < 1 = quicker and quicker, > 1 = it slows down)
           "notes" = a pitch for each of them, "gain" = dB for each, "last" = parameters of the last one (the others go there step by step),
           "scatter" = random place around "pan", "vary" = how far no two hits are alike, in octaves (.05; 0 with notes)
  soft     Hz: distance, or something in between, takes the highs above it
  room     a name from synth.ROOMS, "wet" = dB more or less of it
  fade     [in, out] in seconds, for the sound of a place
  bed      true for the sound of a place that stands for seconds: mix.py moves it slowly, so that it does not breathe between the words
"""
import importlib
import inspect
import json
import sys
import zlib
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
import foley  # noqa: E402
import kit  # noqa: E402
import synth  # noqa: E402
from level import SR, Text, good_size, lufs, save, weighted, windows  # noqa: E402

HERE = Path(__file__).resolve().parent
VOICE = -23.0        # LUFS: the scale of a track. mix.py measures the real voice and puts the track beside it
TAIL = 2.5
KNOWN = set('id at play with db pan hits notes gain last scatter vary soft room wet fade bed see'.split())


def instrument(part, name):
    kits = [importlib.import_module(f'kit_{part}')] if (HERE / f'kit_{part}.py').exists() else []
    for k in (*kits, kit, foley, synth):
        if callable(getattr(k, name, None)):
            return getattr(k, name)
    raise ValueError(f'no instrument "{name}"')


def spread(rng, hits):
    if isinstance(hits, list):
        return np.array(hits, float)
    u = np.linspace(0, 1, hits['n']) ** hits.get('ease', 1)
    return np.maximum(0, hits['dur'] * u + rng.normal(0, hits.get('jitter', 0), hits['n']) * (u > 0))


def between(first, last, u):
    return {k: a + (last[k] - a) * u if k in last and not isinstance(a, (str, list)) else a for k, a in first.items()}


def varied(rng, x, by):
    """The same blow never falls twice: a little faster or slower, a little brighter or darker."""
    speed = 2 ** np.clip(rng.normal(0, by), -2 * by, 2 * by)
    at = np.arange(0, len(x) - 1.001, speed)
    y = np.stack([np.interp(at, np.arange(len(x)), c) for c in x.T], axis=1)
    f = np.maximum(np.fft.rfftfreq(2 * len(y), 1 / SR), 20)
    tilt = synth.db(np.clip(rng.normal(0, 55 * by), -110 * by, 110 * by) * np.tanh(np.log2(f / 1500) / 2))
    return np.fft.irfft(np.fft.rfft(y, 2 * len(y), axis=0) * tilt[:, None], 2 * len(y), axis=0)[:len(y)]


def play(rng, part, cue):
    """All contacts of a cue as one stereo sound that starts at its moment."""
    make, given, pan = instrument(part, cue['play']), cue.get('with', {}), cue.get('pan', 0)
    params = inspect.signature(make).parameters
    if unknown := set(given) - set(params):
        raise ValueError(f"{cue['play']} has no {sorted(unknown)}")
    placed = 'pan' in params
    if 'hits' not in cue:
        return make(rng, **given, **({'pan': pan} if placed else {}))
    at, parts, notes = spread(rng, cue['hits']), [], cue.get('notes')
    ends, vary = pan if isinstance(pan, list) else (pan, pan), cue.get('vary', 0 if notes else .05)
    tone = next((p for p in ('note', 'pitch') if p in params), None)
    for i, t in enumerate(at):
        u = i / max(1, len(at) - 1)
        side = np.clip(ends[0] + (ends[1] - ends[0]) * u + cue.get('scatter', 0) * rng.uniform(-1, 1), -.95, .95)
        own = {**between(given, cue.get('last', {}), u), **({tone: notes[i % len(notes)]} if notes else {}), **({'pan': side} if placed else {})}
        x = make(rng, **own)
        x[-min(len(x), 480):] *= np.linspace(1, 0, min(len(x), 480))[:, None]        # the end of one contact must not click under the next
        parts.append((cue['gain'][i % len(cue['gain'])] if 'gain' in cue else rng.normal(0, 1.2), t, varied(rng, x, vary) if vary else x))
    return synth.stack(*parts)


def tidy(x, fade, dull=None):
    """No DC, no rumble below 28 Hz, no edge that clicks; dull = the corner (Hz) above which the highs fall away."""
    n, size = len(x), good_size(len(x) + SR // 5)
    f = np.maximum(np.fft.rfftfreq(size, 1 / SR), 1e-3)
    response = 1 / (1 + (28 / f) ** 6) / (1 + (f / dull) ** 2 if dull else 1)
    x = np.fft.irfft(np.fft.rfft(x, size, axis=0) * response[:, None], size, axis=0)[:n]
    up, down = (max(8, min(n // 2, int(s * SR))) for s in fade)
    x[:up] *= np.sin(np.linspace(0, np.pi / 2, up))[:, None] ** 2
    x[-down:] *= np.cos(np.linspace(0, np.pi / 2, down))[:, None] ** 2
    return x


def sound(sheet, cue):
    """One cue alone, at its level (dry)."""
    if strange := set(cue) - KNOWN:
        raise ValueError(f'unknown {sorted(strange)}')
    rng = np.random.default_rng([sheet['seed'], zlib.crc32(cue['id'].encode())])
    x = tidy(play(rng, sheet['part'], cue), cue.get('fade', (.0004, .03)), cue.get('soft'))
    return x * synth.db(VOICE + cue['db'] - lufs(windows(weighted(x)).max()))


def render(sheet, text, only=None):
    """(sounds that hit, sounds of places, report), both tracks from "from" to "to" + TAIL"""
    begin = sheet['from']
    n = int(round((sheet['to'] - begin + TAIL) * SR))
    tracks, halls, report = {False: np.zeros((n, 2)), True: np.zeros((n, 2))}, {}, []
    for cue in sheet['cues']:
        if only and not cue['id'].startswith(only):
            continue
        try:
            x, t = sound(sheet, cue), text.at(cue['at'])
        except Exception as e:
            raise ValueError(f"{sheet['part']} {cue['id']}: {e}") from e
        bed, i = bool(cue.get('bed')), int(round((t - begin) * SR))
        a, b = max(0, -i), min(len(x), n - i)
        if b <= a:
            raise ValueError(f"{sheet['part']} {cue['id']}: {t:.2f} s is outside of the part")
        tracks[bed][i + a:i + b] += x[a:b]
        if 'room' in cue:
            share = synth.db(synth.ROOMS[cue['room']][3] + cue.get('wet', 0))
            halls.setdefault((bed, cue['room']), np.zeros((n, 2)))[i + a:i + b] += share * x[a:b]
        level = np.abs(x).max(axis=1)
        report.append({'id': cue['id'], 'play': cue['play'], 'time': round(t, 3), 'onset_ms': round(1000 * np.argmax(level > .1 * level.max()) / SR, 1), 'top_ms': int(10 * np.argmax(windows(x, .03))),
                       'length': round(len(x) / SR, 2), 'peak_db': round(20 * np.log10(level.max()) - VOICE, 1), 'db': cue['db'], 'bed': bed})
    for (bed, name), sent in halls.items():
        tracks[bed] += synth.reverb(sent, synth.impulse_response(np.random.default_rng([sheet['seed'], zlib.crc32(name.encode())]), name))
    return tidy(tracks[False], (.002, .4)), tidy(tracks[True], (.002, .4)), sorted(report, key=lambda r: r['time'])


if __name__ == '__main__':
    sheet = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
    hits, beds, report = render(sheet, Text())
    save(sys.argv[2], hits + beds)
    print(f"{'cue':28}{'instrument':11}{'time':>8}{'onset ms':>9}{'top ms':>7}{'length':>7}{'dB':>6}{'peak dB':>8}")
    for r in report:
        print(f"{r['id']:28}{r['play']:11}{r['time']:8.2f}{r['onset_ms']:9.1f}{r['top_ms']:7}{r['length']:7.2f}{r['db']:6}{r['peak_db']:8.1f}")
    print(len(report), 'cues')
    if len(sys.argv) > 3:
        Path(sys.argv[3]).write_text(json.dumps(report, indent=1))
