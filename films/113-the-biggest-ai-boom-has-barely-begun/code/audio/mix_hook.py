"""Voice + music + any track of sound effects -> finished hook.   usage: python3 mix_hook.py effects.wav out.wav [report.json]

Voice and music keep the levels of the film mix. The effects are treated the same way whatever they come from, so two versions can be compared:
  1. matched   their loud moments between the sentences sit GAP dB under the voice
  2. ducked    under speech DUCK dB lower, 1 to 4 kHz another DIP dB lower; where that leaves less than CLEAR dB in a sentence,
              first 1 to 4 kHz and then everything is lowered further
  3. mastered  -14 LUFS, true peak at most -1 dBTP
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent / 'sfx'))
from level import SR, Text, good_size, load, lufs, save, weighted, windows  # noqa: E402

WORK = Path('/tmp/claude-0/f113/audio')
LENGTH = 101.6                       # s
GAP, DUCK, DIP, CLEAR = -5, -7, -6, 15      # dB, see above; CLEAR counts the effects alone, the music comes on top
TARGET, CEILING = -14.0, -1.3        # LUFS, dBTP of the limiter (measured again afterwards)


def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def smooth(level, up, down):
    """One-pole follower at 100 Hz, times in s to reach 90 %."""
    y, out = 0.0, np.empty(len(level))
    for i, x in enumerate(level):
        y += (x - y) * (1 - np.exp(-.022 / (up if x > y else down)))
        out[i] = y
    return out


def spread(values, n):
    return np.interp(np.arange(n) / SR, np.arange(len(values)) / 100, values)[:, None]


def voice_and_music(n):
    """The mix so far: music 12 dB under the voice, another 7 dB while somebody speaks (same as the whole film)."""
    voice, dry = load(WORK / 'vo_master.wav', 106), load(WORK / 'vo_only.wav', 106)
    hop = SR // 100
    talks = np.sqrt(np.mean(dry[:len(dry) // hop * hop].reshape(-1, hop, 2) ** 2, axis=(1, 2))) > db(-45)
    on = np.flatnonzero(talks)
    for a, b in zip(on[:-1], on[1:]):
        if b - a < 35:
            talks[a:b] = True
    speaking = float(np.sqrt(np.mean(dry[:len(talks) * hop][np.repeat(talks, hop)] ** 2)))
    music = load(WORK / 'music/M0.mp3')
    h, box = SR // 50, np.ones(125) / 125
    power = np.add.reduceat(np.mean(music ** 2, axis=1), np.arange(0, len(music), h)) / h
    level = np.sqrt(np.convolve(power, box, 'same') + 1e-12)
    even = np.convolve(np.clip(np.median(level[level > db(-60)]) / level, db(-10), db(10)), box, 'same')
    music = music * np.interp(np.arange(len(music)) / SR, np.arange(len(even)) * h / SR, even)[:, None]
    music = (music * speaking * db(-12) / np.sqrt(np.mean(music ** 2)))[:n]
    music[:2 * SR] *= np.sin(np.linspace(0, np.pi / 2, 2 * SR))[:, None] ** 2
    return voice[:n], music * db(-7 * spread(smooth(talks.astype(float), .12, .6), n))


def speech_gate(lines, n):
    """1 while a sentence runs, 0 in the gaps; the slopes sit just outside the words."""
    t, gate = np.arange(n) / SR, np.zeros(n)
    for a, b in lines:
        gate = np.maximum(gate, np.clip((t - a + .06) / .12, 0, 1) * np.clip((b + .10 - t) / .14, 0, 1))
    return (gate * gate * (3 - 2 * gate))[:, None]


def presence(x):
    """The part of a signal between 1 and 4 kHz, soft edges, no delay."""
    size = good_size(len(x))
    octave = np.log2(np.maximum(np.fft.rfftfreq(size, 1 / SR), 1) / 2000)
    return np.fft.irfft(np.fft.rfft(x, size, axis=0) * np.clip(2.5 * (1.2 - np.abs(octave)), 0, 1)[:, None], size, axis=0)[:len(x)]


def keep_clear(voice, effects, lines):
    """Gain curve that holds the effects CLEAR dB under every sentence that needs it."""
    trim = np.zeros(len(voice) // (SR // 100) + 1)
    for a, b in lines:
        i, j = int(a * SR), int(b * SR)
        trim[int(100 * a) - 4:int(100 * b) + 6] = min(0, 10 * np.log10(np.mean(voice[i:j] ** 2) / (np.mean(effects[i:j] ** 2) + 1e-15)) - CLEAR)
    return db(spread(np.convolve(np.pad(trim, 4, 'edge'), np.ones(9) / 9, 'valid'), len(voice)))


def under_voice(effects, voice, lines):
    n, gate = len(effects), speech_gate(lines, len(effects))
    heard, spoken = weighted(effects), weighted(voice)
    inside = np.zeros(n, bool)
    for a, b in lines:
        inside[int(a * SR):int(b * SR)] = True
    speaks = lufs(np.mean(np.sum(spoken[inside] ** 2, axis=1)))
    in_gap = windows(np.where(gate < .2, heard, 0))
    effects = effects * db(speaks + GAP - np.percentile(lufs(in_gap[in_gap > 1e-9]), 92))
    low = effects * db(DUCK * gate) - presence(effects) * (1 - db(DIP)) * db(DUCK) * gate
    middle = presence(low)
    low = low - middle * (1 - keep_clear(presence(voice), middle, lines))
    return low * keep_clear(spoken, weighted(low), lines)


def measure(path):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[1]
    return float(re.search(r'I:\s+(-?[\d.]+)', log)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', log)[1])


def master(path, x):
    """Gain into a limiter that works at 192 kHz, until loudness and true peak are met."""
    gain = 12.0
    for _ in range(5):
        save(path, x * db(gain), f'aresample=192000,alimiter=limit={db(CEILING):.4f}:level=false:attack=2:release=80')
        loud, peak = measure(path)
        if abs(loud - TARGET) < .05:
            break
        gain += TARGET - loud
    return loud, peak


if __name__ == '__main__':
    n = int(round(LENGTH * SR))
    text = Text()
    lines = [(i, l['start'], min(l['end'], LENGTH)) for i, l in text.lines.items() if l['start'] < LENGTH]
    voice, music = voice_and_music(n)
    raw = load(sys.argv[1], LENGTH)
    effects = under_voice(np.pad(raw, ((0, max(0, n - len(raw))), (0, 0)))[:n], voice, [l[1:] for l in lines])
    out = voice + music + effects
    out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]
    loud, peak = master(sys.argv[2], out)
    parts = {'voice': voice, 'effects': effects, 'rest': music + effects}
    full, mid = ({k: weighted(v) for k, v in parts.items()}, {k: presence(v) for k, v in parts.items()})
    report, power = {}, lambda x, a, b: 10 * np.log10(np.mean(x[int(a * SR):int(b * SR)] ** 2) + 1e-12)
    print(f"{'sentence':9}{'voice/effects':>14}{'voice/rest':>11}{'1-4 kHz':>9}   dB")
    for i, a, b in lines:
        report[i] = [round(float(v), 1) for v in (power(full['voice'], a, b) - power(full['effects'], a, b), power(full['voice'], a, b) - power(full['rest'], a, b),
                                                  power(mid['voice'], a, b) - power(mid['rest'], a, b))]
        print(f'{i:9}{report[i][0]:14.1f}{report[i][1]:11.1f}{report[i][2]:9.1f}')
    low = np.min(list(report.values()), axis=0)
    print(f'{loud:.1f} LUFS, true peak {peak:.1f} dBTP, lowest: voice/effects {low[0]}, voice/rest {low[1]}, 1-4 kHz {low[2]} dB')
    if len(sys.argv) > 3:
        json.dump({'lufs': loud, 'true_peak': peak, 'sentences': report}, open(sys.argv[3], 'w'), indent=1)
