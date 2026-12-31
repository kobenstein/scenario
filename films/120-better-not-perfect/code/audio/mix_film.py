"""Voice, original clips, music and computed sounds of the whole film -> finished mix.

usage: python3 mix_film.py STEP WAV_DIR FOLEY_DIR STEMS_DIR      every STEP takes about a minute at most and leaves its result in STEMS_DIR: voice, music, effects, master, encode (or: all)
WAV_DIR: vo_master.wav, vo_only.wav, music/M*.mp3; gets mix.wav and mix.m4a. FOLEY_DIR: from sfx/render.py

  voice    vo_master.wav; every original clip is brought to the loudness of the narrator in the minute around it
  music    eight tracks (PLAN), each levelled flat, 12 dB under the voice, 7 dB lower while somebody speaks, another 8 dB under a clip, and in every sentence at least CLEAR dB
           under it, over all and between 1 and 5 kHz where words are understood. While the machine does not answer (HUSH) it nearly stops. Before each of the four ad breaks it dies away after the last word and is silent for the last half second; with the
           new picture the next piece begins. Over the end screen it leaves: 14 s long, silent for the last second.
  effects  only between the phrases: silent until the last word has faded; when the next word comes, what still rings steps back at once and is gone after a second.
           Nothing under an original clip, nothing over a cut.
  master   -14.0 LUFS; own limiter with look-ahead that sees the peaks between the samples, true peak at most -1.3 dBTP in the WAV, so that the AAC stays under -1
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent / 'sfx'))
from film import Film, load, lufs, windows  # noqa: E402
from klang import SR, db, fast  # noqa: E402

TARGET, CEILING, CLEAR = -14.0, -1.6, 15.4
# track · from, to: second of the film or the number of a cut · how it begins and ends there: 'cut' or seconds of cross-fade · second of the track it begins with ·
# jumps to another bar: (leave, go on, seconds of cross-fade), each one counted in the track as the jumps before it have left it. The places were measured: whole beats, the spectra on both
# sides alike (.90 to .96). Every track breathes in phrases of 8 s (M1 7.5, M6 6) with a strong entry at their head. `first` is chosen so that these entries fall on the pictures named behind it.
PLAN = [
    ('M0', 0.0, 91.9, .05, 3.3, 5.15, [(58.06, 64.06, .5)]),                                        # 26.9 "Stop." · 42.9 the pencil marks on the post · 52.9 the wall of glaze · 68.9 the hill is a tortoise · dies down under the great hand (86.6)
    ('M1', 88.6, 'cut 1', 3.3, 'cut', 9.5, []),                                                     # 101.7 the castle in blossom · 109.15 UTOPIA rises · 124.2 the hole in NO PLACE · 139.2 the fence round you
    ('M2', 'cut 1', 'cut 2', 'cut', 'cut', 7.5, [(26.06, 18.06, .5), (152.06, 144.06, .5)]),        # 196.4 PROTOPIA · 220.4 the hallway in the evening · 268.4 hundreds of shoes run · 300.4 her winter · 308.4 the bucket
    ('M3', 'cut 2', 'cut 3', 'cut', 'cut', .95, [(94.06, 91.06, .5)]),                              # 369.1 the river in the city · 385.1 stars · 436.1 the brain of the whale · 452.1 the whole street
    ('M4', 'cut 3', 600.4, 'cut', 3.0, 12.1, []),                                                   # 499.1 the Rhine · 507.0 the fish dives · 515.0 from the crossing to the boards · 563.1 the horizon becomes the stroke · 595.0 the pearl on the doormat
    ('M5', 597.4, 'cut 4', 3.0, 'cut', 22.4, [(136.06, 120.06, .5)]),                               # 599.1 all is smooth · 623.1 the ridge · 647.1 typing · 687.1 the flap slams, from here on the piece is almost empty
    ('M6', 'cut 4', 802.5, 'cut', 2.0, 1.87, []),                                                   # 730.9 what helps · 749.0 the lever is down, morning · 767.0 the cloth · 797.0 the land with its seams
    ('M7', 801.5, 'end', .3, 'end', 0.0, []),                                                       # 809.6 the circle with a gap · 841.6 fifty years · 865.6 the lights answer · 889.6 she turns to look · 897.6 the post in the Milky Way
]
HUSH = [(851.6, 853.2, 863.9, 865.45, -13.0)]                    # from, down at, up again from, back at, dB: she asks, the machine does not answer, and the music holds its breath too
DIES = 1.25                                                      # seconds the music needs to die after the last word before a cut; then half a second of silence, room for the ad
EVEN = 14.0                                                      # how far a quiet spot of a track is raised at most, dB


def along(values, rate, n, first=0):
    """A curve given `rate` times a second, for n samples from sample `first` on."""
    return np.interp((np.arange(n) + first) * (rate / SR), np.arange(len(values)), values).astype(np.float32)


def ramp(t, a, b):
    """0 before a, 1 after b, a smooth step between them."""
    u = np.clip((t - a) / (b - a), 0, 1)
    return u * u * (3 - 2 * u)


def follow(on, up, down):
    """Smooths an on/off curve (100 values a second): reached within `up` s, left within `down` s."""
    a, b, v, out = 1 - np.exp(-1 / (100 * up)), 1 - np.exp(-1 / (100 * down)), 0.0, np.empty(len(on))
    for i, x in enumerate(on):
        v += (x - v) * (a if x > v else b)
        out[i] = v
    return out


# ── voice ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
def spoken(film, folder):
    """The voice with its clips, mono, and the loudness of every phrase."""
    x = load(folder / 'vo_master.wav', 1)[:, 0].copy()
    x = np.pad(x, (0, max(0, int(round(film.length * SR)) - len(x))))[:int(round(film.length * SR))]
    clips = {round(a, 2) for a, _ in film.clips}
    cut = lambda a, b: x[int(a * SR):int(b * SR)]
    for a, b in film.clips:
        near = np.concatenate([cut(p, q) for _, p, q, _ in film.phrases if abs(p - a) < 60 and round(p, 2) not in clips])
        gain = integrated(near) - integrated(cut(a, b))
        i, j, k = int(a * SR), int(b * SR), int(.03 * SR)
        g = np.full(j - i, db(gain))
        g[:k], g[-k:] = np.linspace(1, db(gain), k), np.linspace(db(gain), 1, k)
        x[i:j] *= g.astype(np.float32)
        print(f'clip {a:8.2f}: {gain:+.1f} dB')
    return x


# ── music ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
def levelled(x, target):
    """The slow swells of a track are evened out (window of 2.5 s, at most EVEN dB up and 10 dB down), then it gets its level."""
    h, box = SR // 50, np.ones(125) / 125
    p = np.sqrt(np.convolve(np.add.reduceat(np.mean(x.astype(float) ** 2, axis=1), np.arange(0, len(x), h)) / h, box, 'same') + 1e-12)
    even = np.convolve(np.clip(np.median(p[p > db(-60)]) / p, db(-10), db(EVEN)), box, 'same')
    x = x * along(even, SR / h, len(x))[:, None]
    return x * np.float32(target / np.sqrt(np.mean(x ** 2, dtype=float)))


def jump(x, leave, on, length):
    """Goes back from `leave` to `on`, a whole number of beats; the waves are lined up within 12 ms, then cross-faded without a hole or a hump."""
    p, q, w, reach, k = int(leave * SR), int(on * SR), SR, int(.012 * SR), int(length * SR)
    mono = x.mean(axis=1).astype(float)
    a, b = mono[p - w:p + w], mono[q - w - reach:q + w + reach]
    n = fast(len(a) + len(b))
    match = np.fft.irfft(np.fft.rfft(b, n) * np.conj(np.fft.rfft(a, n)), n)[:2 * reach + 1]
    energy = np.convolve(b ** 2, np.ones(len(a)), 'valid')[:len(match)]
    match = match / np.sqrt(energy * np.sum(a ** 2))
    shift = int(match.argmax()) - reach
    q, alike = q + shift, float(np.clip(match.max(), 0, 1))
    u = np.linspace(0, np.pi / 2, k, dtype=np.float32)
    norm = np.sqrt(1 + 2 * alike * np.cos(u) * np.sin(u))
    print(f'  jump {leave} -> {on + shift / SR:.4f}, alike {alike:.2f}')
    return np.concatenate([x[:p], x[p:p + k] * (np.cos(u) / norm)[:, None] + x[q:q + k] * (np.sin(u) / norm)[:, None], x[q + k:]]), p + k


def score(film, folder, n, target):
    out = np.zeros((n, 2), np.float32)
    second = lambda x: film.length if x == 'end' else film.cuts[int(x[-1]) - 1][1] if isinstance(x, str) else x
    for name, a, b, begins, ends, first, back in PLAN:
        a, b = second(a), second(b)
        x = levelled(load(folder / f'music/{name}.mp3'), target)
        for leave, on, length in back:
            x, _ = jump(x, leave, on, length)
        i, m = int(round(a * SR)), int(round((b - a) * SR))
        x = x[int(first * SR):][:m]
        if len(x) < m:
            print(f'  {name} is {(m - len(x)) / SR:.2f} s too short')
        t = np.arange(len(x)) / SR + a
        if begins == 'cut':
            g = ramp(t, a, a + .06)
        else:
            g = np.sin(np.clip((t - a) / begins, 0, 1) * np.pi / 2)
        if ends == 'cut':
            said = min(next(q for q, c in film.cuts if c > b - .02), b - .25)
            g *= db(-4 * ramp(t, said - 2.6, said)) * np.cos(np.clip((t - said) / DIES, 0, 1) * np.pi / 2) ** 2
        elif ends == 'end':
            g *= np.cos(np.clip((t - film.end_screen) / (film.length - 1.0 - film.end_screen), 0, 1) * np.pi / 2) ** 2
        else:
            g *= np.cos(np.clip((t - (b - ends)) / ends, 0, 1) * np.pi / 2)
        for down, low, up, back_, less in HUSH:
            g = g * db(less * ramp(t, down, low) * (1 - ramp(t, up, back_)))
        out[i:i + len(x)] += x * g[:, None].astype(np.float32)
        print(f'music {name} {a:8.2f} to {a + len(x) / SR:8.2f}')
    return out


def under_voice(film, folder, n):
    """dB of the music, 100 times a second: 7 lower while somebody speaks, another 8 under a clip. A new place after a cut starts free."""
    dry, hop = load(folder / 'vo_only.wav', 1)[:, 0], SR // 100
    talks = np.sqrt(np.mean(dry[:len(dry) // hop * hop].reshape(-1, hop).astype(float) ** 2, axis=1)) > db(-42)
    talks = np.pad(talks, (0, max(0, n // hop + 1 - len(talks))))[:n // hop + 1]
    on = np.flatnonzero(talks)
    for a, b in zip(on[:-1], on[1:]):
        if b - a < 35:
            talks[a:b] = True
    inside = np.zeros(len(talks))
    for a, b in film.clips:
        talks[int(100 * a):int(100 * b)] = True
        inside[int(100 * (a - .3)):int(100 * (b + .3))] = 1
    parts, edges = [], [0, *(int(round(100 * c)) for _, c in film.cuts), len(talks)]
    for a, b in zip(edges, edges[1:]):
        parts.append(follow(talks[a:b].astype(float), .12, .6))
    return -7 * np.concatenate(parts) - 8 * np.convolve(inside, np.ones(40) / 40, 'same')


def words_band(x):
    """What lies between 1 and 5 kHz."""
    k = fast(len(x))
    octave = np.abs(np.log2(np.maximum(np.fft.rfftfreq(k, 1 / SR), 1) / 5 ** .5 / 1000))
    return np.fft.irfft(np.fft.rfft(x, k, axis=0) * np.clip(1 + 4 * (np.log2(5) / 2 - octave), 0, 1)[(slice(None),) + (None,) * (x.ndim - 1)], k, axis=0)[:len(x)]


def step_back(film, voice, music):
    """How much further the music has to go down in each phrase to stay CLEAR dB under it; a value per hundredth of a second."""
    need, report = np.zeros(len(voice) // (SR // 100) + 2), []
    for name, a, b, _ in film.phrases:
        i, j = int(a * SR), int(b * SR)
        v, m = voice[i:j].astype(float), music[i:j].astype(float)
        full = lufs(windows(v).mean()) - lufs(windows(m).mean())
        band = 10 * np.log10(2 * np.mean(words_band(v) ** 2) / (np.sum(np.mean(words_band(m) ** 2, axis=0)) + 1e-12))
        less = min(0.0, full - CLEAR, band - CLEAR)
        k = slice(max(0, int(100 * a) - 25), int(100 * b) + 25)
        need[k] = np.minimum(need[k], less)
        report.append((name, round(a, 2), round(full - less, 1), round(band - less, 1), round(less, 1)))
    box = np.hanning(43)[1:-1]
    return np.convolve(np.pad(need, 20, 'edge'), box / box.sum(), 'valid'), report


# ── sounds ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def sounds(film, folder, voice, n):
    out, gaps, report = np.zeros((n, 2), np.float32), film.gaps(voice), json.loads((folder / 'report.json').read_text())
    walls = sorted([a for a, _ in film.clips] + [c for _, c in film.cuts])
    for r in report:
        x, i = np.load(folder / f"{r['id']}.npy"), int(round(r['at'] * SR))
        x = x[:n - i]
        t = np.arange(len(x)) / SR + r['at']
        a, b = next((a, b) for a, b in gaps if a - .06 <= r['at'] < b)
        g = ramp(t, a - .012, a + .006) if r['at'] < a else np.ones(len(x))
        if b < film.length - .01:
            g = g * db(np.interp(t, [b - .05, b + .06, b + .45, b + 1.1], [0, -11, -26, -60])) * (t < b + 1.1)
        wall = next((w for w in walls if w > r['at'] + .05), None)
        if wall and wall < t[-1]:
            g = g * (1 - ramp(t, wall - .13, wall - .012))
        if t[-1] > film.length - .06:
            g = g * (1 - ramp(t, film.length - .5, film.length - .02))
        out[i:i + len(x)] += x * g[:, None].astype(np.float32)
    return out


# ── master ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def true_peaks(x, block=16, seen=2 ** 20):
    """Highest value of every `block` samples, also between the samples (four times oversampled), both channels."""
    n, taps = len(x), 24
    t = np.arange(-taps, taps) + .5
    out = np.abs(x).max(axis=1)
    for phase in (.25, .5, .75):
        s = np.arange(-taps + 1, taps + 1) - phase
        fir = np.sinc(s) * np.cos(np.pi * s / (2 * taps + 1)) ** 2
        for c in (0, 1):
            for i in range(0, n, seen):
                a, b = max(0, i - taps), min(n, i + seen + taps)
                y = np.abs(np.convolve(x[a:b, c], fir, 'same'))[i - a:][:min(seen, n - i)]
                out[i:i + len(y)] = np.maximum(out[i:i + len(y)], y)
    out = np.pad(out, (0, -n % block)).reshape(-1, block).max(axis=1)
    return out


def limited(x, gain, peaks, block=16, reach=9, only_gain=False):
    """Gain, then every peak over the ceiling is turned down: 3 ms ahead, back within a tenth of a second."""
    need = np.minimum(1, db(CEILING) / np.maximum(peaks * gain, 1e-9))
    low = np.lib.stride_tricks.sliding_window_view(np.pad(need, reach, constant_values=1), 2 * reach + 1).min(axis=1)
    fall = np.arange(len(low)) * (block / SR / .085)
    g = 1 - np.exp(np.maximum.accumulate(np.log(np.maximum(1 - low, 1e-9)) + fall) - fall)       # what is turned down fades away with 85 ms, unless a new peak asks for more
    box = np.hanning(2 * reach + 1)[1:-1]
    g = np.convolve(np.pad(g, reach - 1, constant_values=1), box / box.sum(), 'valid')
    if only_gain:
        return g
    centre, out = (np.arange(len(g)) + .5) * block, np.empty_like(x, dtype=np.float32)
    for i in range(0, len(x), 2 ** 21):
        k = np.arange(i, min(len(x), i + 2 ** 21))
        out[i:i + len(k)] = x[i:i + len(k)] * (gain * np.interp(k, centre, g)).astype(np.float32)[:, None]
    return out, g


def tenths(x):
    """Weighted power of every tenth of a second."""
    step = 60 * SR
    return np.concatenate([windows(x[i:i + step], .1)[::10] for i in range(0, len(x), step)])


def gated(power):
    """Loudness after EBU R 128 from the power of tenths of a second."""
    p = np.convolve(power, np.ones(4) / 4, 'valid')
    p = p[lufs(p) > -70]
    return float(lufs(p[lufs(p) > lufs(p.mean()) - 10].mean()))


def integrated(x):
    return gated(tenths(x))


def measured(path):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(path), '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True, check=True).stderr.split('Summary:')[1]
    return tuple(float(re.search(p, log)[1]) for p in (r'I:\s+(-?[\d.]+)', r'Peak:\s+(-?[\d.]+)', r'LRA:\s+([\d.]+)'))


def write(path, x):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s24le', str(path)], input=x.astype(np.float32).tobytes(), check=True)


def make_voice(film, folder, foley, stems):
    np.save(stems / 'voice.npy', spoken(film, folder))


def make_music(film, folder, foley, stems):
    voice = np.load(stems / 'voice.npy')
    n, speaking = len(voice), np.concatenate([voice[int(a * SR):int(b * SR)] for _, a, b, _ in film.phrases])
    music = score(film, folder, n, float(np.sqrt(np.mean(speaking.astype(float) ** 2))) * db(-12))
    music *= db(along(under_voice(film, folder, n), 100, n)).astype(np.float32)[:, None]
    less, clear = step_back(film, voice, music)
    music *= db(along(less, 100, n)).astype(np.float32)[:, None]
    low = [c for c in clear if c[4] < 0]
    print(f'music under the voice: lowest {min(c[2] for c in clear)} dB, 1 to 5 kHz {min(c[3] for c in clear)} dB; lowered further in {len(low)} of {len(clear)} phrases, at most {min(c[4] for c in clear)} dB')
    np.save(stems / 'music.npy', music)
    (stems / 'clear.json').write_text(json.dumps(clear))


def make_effects(film, folder, foley, stems):
    voice = np.load(stems / 'voice.npy')
    np.save(stems / 'effects.npy', sounds(film, foley, voice, len(voice)))


def make_master(film, folder, foley, stems):
    mix = np.load(stems / 'music.npy') + np.load(stems / 'effects.npy')
    mix += np.load(stems / 'voice.npy')[:, None]
    mix[:240] *= np.linspace(0, 1, 240, dtype=np.float32)[:, None]
    mix[-960:] *= np.linspace(1, 0, 960, dtype=np.float32)[:, None]
    peaks, power = true_peaks(mix), tenths(mix)
    gain, aim = TARGET - gated(power), TARGET
    for once_more in (True, False):
        for _ in range(9):                                    # the gain of the limiter moves slowly, so the loudness behind it can be told closely from the loudness before it
            g = limited(mix, db(gain), peaks, only_gain=True)
            turned = np.mean(np.pad(g, (0, -len(g) % 300), mode='edge').reshape(-1, 300) ** 2, axis=1)[:len(power)]
            off = aim - gated(power * turned * db(gain) ** 2)
            if abs(off) < .004:
                break
            gain += off * 1.2
        out, g = limited(mix, db(gain), peaks)
        if once_more:
            aim += TARGET - integrated(out)
    print(f'master: gain {gain:.2f} dB, limiter at work {100 * np.mean(g < .97):.1f} % of the time, over 3 dB {100 * np.mean(g < db(-3)):.1f} %, at most {20 * np.log10(g.min()):.1f} dB')
    np.save(stems / 'mix.npy', out)
    write(folder / 'mix.wav', out)


def make_encode(film, folder, foley, stems):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(folder / 'mix.wav'), '-c:a', 'aac', '-b:a', '256k', '-ar', str(SR), '-movflags', '+faststart', str(folder / 'mix.m4a')], check=True)
    for name in ('mix.wav', 'mix.m4a'):
        print(name, '%.1f LUFS, %.1f dBTP, LRA %.1f' % measured(folder / name))


STEPS = {'voice': make_voice, 'music': make_music, 'effects': make_effects, 'master': make_master, 'encode': make_encode}

if __name__ == '__main__':
    what, places = sys.argv[1], [Path(p) for p in sys.argv[2:5]]
    places[2].mkdir(parents=True, exist_ok=True)
    for name in STEPS if what == 'all' else [what]:
        STEPS[name](Film(), *places)
