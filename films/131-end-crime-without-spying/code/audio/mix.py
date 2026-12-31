#!/usr/bin/env python3
"""Film 131 · voice, clips, music and effects become the finished sound: <out>/mix.wav and <out>/ton.m4a, -14 LUFS, true peak at most -1 dBTP (after mix.py of film 129).

<voice>/vo_only.wav, vo_master.wav   the voice alone and with the clips (rerun.sh)
<music>/M0.mp3 …                     the tracks, each begins on the row it names (music/prompts.json)
<out>/effects.wav                    the effects (sfx/all.py)

The voice is the yardstick. Music lies 12 dB below it and 7 dB lower while somebody speaks. Under the five clips there is no music at all, and it leaves room before the
sentences in HUSH. Where a track swells under a quiet sentence it is pulled down further, until it lies about 14 dB below that sentence.
Effects belong to the pauses. Under a sentence they step back until they lie at least 15 dB below it, and at least 22 dB below the sentences in TENDER.

usage: mix.py <voice_dir> <music_dir> <out_dir> [stems]"""
import json
import os
import re
import subprocess
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, f'{HERE}/sfx')
from level import SR, good_size, load, lufs, save, weighted  # noqa: E402

VOICES, TRACKS, WORK = sys.argv[1:4]
MUSIC, SPEECH, ROOM = -12, -7, 14                     # dB, see above
STEP_BACK, DIP, CLEAR, FAR = -7, -6, 15, 22           # effects under a sentence: everything, 1 to 4 kHz on top, distance to the voice, distance to a tender sentence
TARGET, CEILING, PEAK = -14.0, -1.5, -1.0   # LUFS, dBTP of the limiter (AAC adds about 0.2 dB to the peaks), dBTP that the finished sound may reach

# the music goes down before these sentences and comes back after them: (first row, last row, dB)
HUSH = [('H.06', 'H.06', -12), ('4.16', '4.18', -60), ('5.12', '5.12', -30), ('5.21', '5.23', -14), ('5.34', '5.34', -10), ('7.22', '7.23', -40), ('S.01', 'S.02', -60), ('S.09', 'S.09', -14)]
# rows about real violence: here the effects are hardly there
TENDER = [('1.15', '1.16'), ('4.16', '4.17'), ('4.20', '4.30'), ('5.20', '5.35'), ('6.07', '6.14'), ('6.17', '6.23'), ('6.28', '6.33'), ('7.01', '7.10'), ('7.20', '7.24')]

T = json.load(open(f'{HERE}/timing.json', encoding='utf8'))
T['lines'] = [row for row in T['lines'] if row['kind'] != 'end_screen']      # nobody speaks over the end screen
N = int(round(T['duration'] * SR))
HOP = SR // 100


def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def rms(x):
    return float(np.sqrt(np.mean(x ** 2)) + 1e-12)


def curve(values):
    """100 values per second -> one per sample"""
    return np.interp(np.arange(N) / SR, np.arange(len(values)) / 100, values).astype(np.float32)[:, None]


def track(path):
    """a sound file, exactly as long as the film"""
    x = load(path)[:N].astype(np.float32)
    return np.pad(x, ((0, N - len(x)), (0, 0)))


def in_blocks(work, x, block=60 * SR, edge=SR):
    """apply a short filter to a long sound, one minute at a time"""
    out = np.empty_like(x)
    for i in range(0, len(x), block):
        a, b = max(0, i - edge), min(len(x), i + block + edge)
        out[i:i + block] = work(x[a:b])[i - a:i - a + block]
    return out


def presence(x):
    """the part between 1 and 4 kHz, where speech is understood"""
    size = good_size(len(x))
    octave = np.log2(np.maximum(np.fft.rfftfreq(size, 1 / SR), 1) / 2000)
    return np.fft.irfft(np.fft.rfft(x, size, axis=0) * np.clip(2.5 * (1.2 - np.abs(octave)), 0, 1)[:, None], size, axis=0)[:len(x)]


def follow(level, up, down):
    """a hand on the fader: seconds to get 90 % of the way up and down"""
    y, out = 0.0, np.empty(len(level))
    for i, x in enumerate(level):
        y += (x - y) * (1 - np.exp(-.023 / (up if x > y else down)))
        out[i] = y
    return out


# ---------------------------------------------------------------- the voice, and when somebody speaks
voice, dry = track(f'{VOICES}/vo_master.wav'), track(f'{VOICES}/vo_only.wav')
frames = np.sqrt(np.mean(voice[:N // HOP * HOP].reshape(-1, HOP, 2) ** 2, axis=(1, 2)))
talks = frames > db(-45)
on = np.flatnonzero(talks)
for a, b in zip(on, on[1:]):
    if b - a < 35:
        talks[a:b] = True
mine = np.sqrt(np.mean(dry[:N // HOP * HOP].reshape(-1, HOP, 2) ** 2, axis=(1, 2)))
SPEAKING = float(np.sqrt(np.mean(mine[mine > db(-40)] ** 2)))
rows_at = {row['id']: i for i, row in enumerate(T['lines'])}
silent = np.ones(len(talks))          # 1 = the music may play, 0 = none
for c in T['clips']:
    silent[int(c['start'] * 100) - 45:int(c['end'] * 100) + 25] = 0
hush = np.zeros(len(talks))
for first, last, depth in HUSH:
    a, b = T['lines'][rows_at[first] - 1]['end'], T['lines'][rows_at[last]]['end']
    hush[int(a * 100) - 10:int(b * 100) + 10] = depth
smooth = lambda x, seconds: np.convolve(np.pad(x, (k := int(50 * seconds)), 'edge'), np.ones(2 * k + 1) / (2 * k + 1), 'valid')
fader = curve(SPEECH * follow(talks.astype(float), .12, .6))
rest = curve(smooth(silent, .7) * smooth(db(hush), 1.0))
sentences = [(row['start'], row['end']) for row in T['lines']]


def quieter(values, seconds=.09):
    """a gain per sentence as a curve without steps"""
    trim, k = np.zeros(N // HOP + 1), round(50 * seconds) * 2 + 1
    for (a, b), v in zip(sentences, values):
        trim[max(0, int(100 * a) - 4):int(100 * b) + 6] = v
    return db(curve(np.convolve(np.pad(trim, k // 2, 'edge'), np.ones(k) / k, 'valid')))


def distance(over, under):
    """dB between two sounds, sentence by sentence"""
    power = lambda x, a, b: 10 * np.log10(np.mean(x[int(a * SR):int(b * SR)] ** 2) + 1e-14)
    return np.array([power(over, a, b) - power(under, a, b) for a, b in sentences])


heard = in_blocks(weighted, voice)


# ---------------------------------------------------------------- music
def even(x):
    """ride the level of a track: the tracks swell and fall by 20 dB on their own, under a voice they should not"""
    h = SR // 50
    box = np.ones(125) / 125
    level = np.sqrt(np.convolve(np.add.reduceat(np.mean(x ** 2, axis=1), np.arange(0, len(x), h)) / h, box, 'same') + 1e-12)
    usual = np.median(level)
    first = np.argmax(level > usual * db(-14)) * h      # some tracks start with seconds of near silence
    gain = np.convolve(np.pad(np.clip(usual / level, db(-9), db(9)), 62, 'edge'), box, 'valid')
    return (x * np.interp(np.arange(len(x)), np.arange(len(gain)) * h, gain)[:, None])[first:], usual


def picture(x):
    """what a listener compares: loudness in 40 bands of pitch, 50 times a second"""
    h, size = SR // 50, 4096
    mono = np.pad(x.mean(axis=1), (size // 2, size // 2))
    power = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(mono, size)[::h][:len(x) // h] * np.hanning(size), axis=1)) ** 2
    edges = np.searchsorted(np.fft.rfftfreq(size, 1 / SR), 80 * 2 ** (np.arange(41) / 6.5))
    bands = np.stack([power[:, a:max(b, a + 1)].sum(axis=1) for a, b in zip(edges, edges[1:])], axis=1)
    return np.log10(bands + 1e-4 * bands.max())


def long_enough(x, need, first=25, last=.62):
    """A track that is too short plays one stretch twice. Where it jumps back is where it sounds most like itself: the same chord, the same point of the bar.
    Its beginning and its end stay as they were composed. Whatever is too long afterwards is left out at the beginning."""
    if len(x) >= need:
        return x
    look, extra, best = picture(x), (need - len(x)) / SR, (1e9, 0, 0)
    for back in range(int(extra * 50) + 2, int(extra * 50) + 420):
        gap = np.convolve(np.mean((look[back:] - look[:-back]) ** 2, axis=1), np.ones(150) / 150, 'same')
        a, b = max(0, first * 50 - back), int(last * len(look)) - back
        if b > a:
            i = a + int(np.argmin(gap[a:b]))
            best = min(best, (gap[i], i + back, back))
    likeness, at, back = best
    here, half = at * SR // 50, 3 * SR // 8
    span = lambda i: x[i - half:i + half].mean(axis=1)
    shift = max(range(-960, 961, 8), key=lambda d: float(span(here) @ span(here - back * SR // 50 + d)))      # both waves run together
    there, up = here - back * SR // 50 + shift, np.sin(np.linspace(0, np.pi / 2, 2 * half))[:, None] ** 2
    print(f'  jumps back {(here - there) / SR:.2f} s at {here / SR:.1f} s, difference {likeness:.3f}')
    y = np.concatenate([x[:here - half], x[here - half:here + half] * (1 - up) + x[there - half:there + half] * up, x[there + half:]])
    return y[-need:]


def next_onset(x, i, reach=5):
    """the strongest beginning of a note within `reach` seconds around a place in the track"""
    h = SR // 50
    a = max(0, i - int(reach * SR))
    level = np.sqrt(np.mean(x[a:i + int(.6 * reach * SR)][:, 0][:(int(1.6 * reach * SR)) // h * h].reshape(-1, h) ** 2, axis=1)) + 1e-9
    rise = np.log(level[5:] / level[:-5])
    return a + (int(np.argmax(rise)) + 3) * h


# At an ad break a track dies away under the last words and is silent at the cut, the next one begins there, with the new picture: nobody comes back from an ad into the middle of a chord.
# Between two other chapters they cross.
starts = [track['from'] for track in json.load(open(f'{HERE}/music/prompts.json', encoding='utf8'))['tracks'].values()]
spans = [{'start': 0.0, 'rise': .12}]      # seconds: where a track begins and ends, how long it takes to rise and to die away
for name in starts[1:]:
    before, here = T['lines'][rows_at[name] - 1], T['lines'][rows_at[name]]
    cut = [m['studio_time'] for m in T['midrolls'] if before['end'] - .1 <= m['studio_time'] <= here['start']]
    if cut:
        spans[-1].update(end=cut[0], fall=1.8)
        spans.append({'start': cut[0], 'rise': .35})
    else:
        begin = here['start'] - .6
        spans[-1].update(end=begin + 3, fall=3.0)
        spans.append({'start': begin, 'rise': 3.0})
spans[-1].update(end=T['duration'], fall=6.0)
music = np.zeros((N, 2), np.float32)
for i, span in enumerate(spans):
    x, usual = even(load(f'{TRACKS}/M{i}.mp3'))
    a = int(span['start'] * SR)
    need = min(N, int(span['end'] * SR)) - a
    x = x[-need:] if i + 1 == len(spans) and len(x) > need else long_enough(x, need)      # the last track ends with the film
    for cut in [m['studio_time'] for m in T['midrolls'] if span['start'] + 5 < m['studio_time'] < span['end'] - 5]:      # an ad inside a chapter: out before, a fresh note after it
        k = int((cut - span['start']) * SR)
        j, down = next_onset(x, k), int(1.8 * SR)
        x = np.concatenate([x[:k - down], x[k - down:k] * np.cos(np.linspace(0, np.pi / 2, down))[:, None], x[j:]])
        x[k:k + SR // 50] *= np.linspace(0, 1, SR // 50)[:, None]
    x = np.pad(x[:need], ((0, need - len(x[:need])), (0, 0))) * SPEAKING * db(MUSIC) / rms(x)
    rise, fall = int(span['rise'] * SR), int(span['fall'] * SR)
    x[:rise] *= np.sin(np.linspace(0, np.pi / 2, rise))[:, None]
    x[-fall:] *= np.cos(np.linspace(0, np.pi / 2, fall))[:, None]
    music[a:a + need] += x.astype(np.float32)
music *= db(fader)
music *= quieter(np.minimum(0, distance(heard, in_blocks(weighted, music)) - ROOM), 1.5).astype(np.float32) * rest


# ---------------------------------------------------------------- effects
effects = np.zeros((N, 2), np.float32)
if os.path.exists(f'{WORK}/effects.wav'):
    effects = track(f'{WORK}/effects.wav')
    gate = np.zeros(N, np.float32)
    for a, b in sentences:
        i, j = max(0, int((a - .06) * SR)), min(N, int((b + .10) * SR))
        t = np.arange(i, j) / SR
        gate[i:j] = np.maximum(gate[i:j], np.clip((t - a + .06) / .12, 0, 1) * np.clip((b + .10 - t) / .14, 0, 1))
    gate = (gate * gate * (3 - 2 * gate))[:, None]
    middle = in_blocks(presence, effects)
    effects = effects * db(STEP_BACK * gate).astype(np.float32) - middle * (1 - db(DIP)).astype(np.float32) * db(STEP_BACK).astype(np.float32) * gate
    clear = np.full(len(sentences), float(CLEAR))
    for first, last in TENDER:
        clear[rows_at[first]:rows_at[last] + 1] = FAR
    effects *= quieter(np.minimum(0, distance(heard, in_blocks(weighted, effects)) - clear)).astype(np.float32)


# ---------------------------------------------------------------- master
def measure(path):
    log = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[1]
    return [float(re.search(p, log)[1]) for p in (r'I:\s+(-?[\d.]+)', r'Peak:\s+(-?[\d.]+)', r'LRA:\s+([\d.]+)')]


mix = voice + music + effects
gain = 12.0
for _ in range(6):
    save(f'{WORK}/mix.wav', mix * db(gain), f'aresample=192000,alimiter=limit={db(CEILING):.4f}:level=false:attack=2:release=80')
    loud, peak, span = measure(f'{WORK}/mix.wav')
    if abs(loud - TARGET) < .06:
        break
    gain += TARGET - loud


def too_loud(path, rate=192000):
    """[(second, dB over PEAK)] for every tenth of a second in which the encoded sound goes over the limit"""
    sound = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-af', f'aresample={rate}', '-ac', '2', '-f', 'f32le', '-'], stdout=subprocess.PIPE).stdout
    tenths = iter(lambda: sound.read(rate // 10 * 8), b'')
    levels = [20 * np.log10(np.abs(np.frombuffer(tenth, np.float32)).max() + 1e-9) for tenth in tenths]
    return [(i / 10 + .05, level - PEAK) for i, level in enumerate(levels) if level > PEAK]


# AAC lifts a single hard sound by a whole decibel now and then: such a spot is turned down for a fifth of a second and encoded again
for _ in range(5):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{WORK}/mix.wav', '-af', 'alimiter=limit=0.84:level=false:attack=1:release=50', '-c:a', 'aac', '-b:a', '256k', f'{WORK}/ton.m4a'], check=True)
    spots = too_loud(f'{WORK}/ton.m4a')
    if not spots:
        break
    finished = track(f'{WORK}/mix.wav')
    for second, over in spots:
        print(f'{second:.1f} s is {over:.2f} dB too loud after encoding, turned down')
        i, j = max(0, int((second - .3) * SR)), min(N, int((second + .3) * SR))
        finished[i:j] *= db(-(over + .3) * np.exp(-((np.arange(i, j) / SR - second) / .1) ** 2)).astype(np.float32)[:, None]
    save(f'{WORK}/mix.wav', finished)

if 'stems' in sys.argv:      # the three layers at their final level, for checks
    for name, x in (('voice', voice), ('music', music), ('effects', effects)):
        np.save(f'{WORK}/{name}.npy', (x * db(gain)).astype(np.float32))
print('how far music and effects lie below the voice, dB: middle sentence, closest sentence')
under = [distance(heard, in_blocks(weighted, x)) for x in (music, effects)]
for key, track in zip(starts, spans):
    rows = np.array([i for i, row in enumerate(T['lines']) if track['start'] <= row['start'] < track['end'] - 3])
    close = [(np.median(d[rows]), d[rows].min(), T['lines'][rows[d[rows].argmin()]]['id']) for d in under]
    print(f'{key}  music from {track["start"]:6.1f} s  ' + '   '.join(f'{m:5.1f} {c:5.1f} at {name}' for m, c, name in close))
print(f"mix.wav {loud} LUFS, true peak {peak} dBTP, range {span} LU · ton.m4a true peak {measure(f'{WORK}/ton.m4a')[1]} dBTP")
