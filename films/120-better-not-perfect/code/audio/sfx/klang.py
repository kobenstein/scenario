"""Building blocks for the sounds of film 120 (taken over from film 118, extended at the end). Nothing is sampled: every sound is computed from what touches, slides, rolls or blows in the picture.

As in nature a sound has three parts, and they are kept apart here:
  exciter   what happens at the contact      push (a blow), slips (it sticks and jerks), patter (many small hits), noise (air, steam)
  body      what answers                     body(stuff, pitch): resonances of a board, a drawer, a sheet of steel, a glass, with the losses of the material
  place     where it happens                 put (direction, or a path), far (air eats the highs), hall (walls: first reflections, then a tail)
through() lets an exciter ring in a body, layers() stacks parts by their loudness. On top of that stand things that turn up in many scenes:
strike, creak, drag, roll, ratchet, sheet, fabric, tear, gust, step, chain, ticks, crowd of small things.
First argument is always a random generator (one fixed seed per cue: repeatable, yet no two hits are alike). Mono arrays at 48 kHz until put() or hall().
"""
import numpy as np

SR = 48000
TAU = 2 * np.pi

# resonances: how they are spaced · loss factor of the material (high partials die faster) · loss through air and support in 1/s · scatter of their levels in dB
STUFF = {
    'board': ('plate', .022, 46, 5), 'timber': ('beam', .020, 42, 4), 'box': ('hollow', .026, 40, 5), 'carton': ('hollow', .10, 60, 5), 'card': ('plate', .075, 85, 5),
    'paper': ('plate', .11, 95, 5), 'book': ('plate', .09, 75, 5), 'steel': ('plate', .0011, 13, 6), 'latch': ('plate', .004, 85, 4), 'iron': ('plate', .0035, 14, 6),
    'rail': ('beam', .0022, 9, 5), 'brass': ('ring', .0015, 12, 5), 'coin': ('ring', .0012, 22, 5), 'glass': ('ring', .0024, 14, 5), 'pane': ('plate', .008, 34, 5),
    'clay': ('ring', .010, 38, 5), 'stone': ('plate', .022, 85, 5), 'plastic': ('plate', .035, 70, 5), 'rubber': ('plate', .16, 60, 4), 'reed': ('beam', .03, 60, 4),
}
# seconds of reverberation at 500 Hz · share of it left at 8 kHz · first reflections: number, first and last in s · level of the room against the dry sound in dB
ROOMS = {
    'golden hall': (2.1, .28, 9, .014, .085, -11), 'night office': (.42, .45, 8, .004, .030, -15), 'small room': (.30, .40, 8, .003, .018, -15), 'workshop': (1.0, .40, 9, .007, .050, -14),
    'big hall': (1.7, .30, 9, .012, .080, -12), 'stage': (.75, .38, 8, .006, .040, -14), 'street': (.55, .45, 5, .012, .070, -17), 'open': (.5, .30, 3, .010, .060, -22),
    'paper world': (.24, .35, 7, .003, .016, -16), 'valley': (1.6, .22, 5, .050, .240, -20), 'classroom': (.55, .42, 9, .005, .034, -14), 'cabin': (.18, .40, 7, .002, .012, -14),
    'stadium': (1.5, .22, 4, .070, .260, -18), 'library': (1.9, .32, 9, .010, .090, -13), 'kitchen': (.38, .50, 9, .003, .022, -14), 'corridor': (.80, .42, 9, .005, .045, -14), 'archive': (.70, .30, 9, .005, .036, -14),
    'factory': (1.6, .28, 9, .012, .090, -13),
}


# ── numbers and curves ──────────────────────────────────────────────────────────────────────────────────────────────────
def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def size(seconds):
    return max(96, int(round(seconds * SR)))


def fast(n):
    """Next length a Fourier transform likes."""
    return min(k * 2 ** max(0, int(np.ceil(np.log2(n / k)))) for k in (1, 3, 5, 9, 15))


def line(n, *points):
    """Smooth curve through (second, value) points."""
    at, val = map(np.array, zip(*points))
    x = np.interp(np.arange(n) / SR, at, np.arange(len(at)))
    i = np.minimum(x.astype(int), len(at) - 2)
    u = x - i
    return val[i] + (val[i + 1] - val[i]) * u * u * (3 - 2 * u)


def move(n, peak, sharp=1.0):
    """Speed of a movement: 0, fastest (1) at `peak` seconds, 0 at the end."""
    t, end = np.arange(n) / SR, n / SR
    peak = min(max(peak, .004), end - .004)
    return np.sin(np.pi / 2 * np.where(t < peak, t / peak, (end - t) / (end - peak))) ** (2 * sharp)


def fade(n, seconds, rise=.0005):
    """Dies away in `seconds`, begins softly enough not to click."""
    t = np.arange(n) / SR
    return np.exp(-t / seconds) * np.clip(t / rise, 0, 1) ** 2 * (3 - 2 * np.clip(t / rise, 0, 1))


def restless(rng, n, rate, depth):
    """Irregular level: random turns, `rate` per second, `depth` dB of standard deviation."""
    x = np.arange(n) / SR * rate
    p, i = rng.normal(0, depth, int(x[-1]) + 2), x.astype(int)
    u = x - i
    return db(p[i] + (p[i + 1] - p[i]) * u * u * (3 - 2 * u))


def weighted(x):
    """What the ear makes of a level (ITU-R BS.1770, K weighting)."""
    n = fast(len(x) + SR // 10)
    z = np.exp(-2j * np.pi * np.fft.rfftfreq(n))
    shelf = (1.53512485958697 - 2.69169618940638 * z + 1.19839281085285 * z * z) / (1 - 1.69065929318241 * z + .73248077421585 * z * z)
    low = (1 - 2 * z + z * z) / (1 - 1.99004745483398 * z + .99007225036621 * z * z)
    h = shelf * low
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (h if x.ndim == 1 else h[:, None]), n, axis=0)[:len(x)]


def loud(x, window=.03):
    """Weighted level of the loudest 30 ms."""
    y = weighted(x)
    e = np.cumsum(np.r_[0, np.sum(y.reshape(len(y), -1) ** 2, axis=1)])
    w = min(len(x), size(window))
    return float(np.sqrt(np.max(e[w:] - e[:-w]) / w)) + 1e-9


def layers(*parts):
    """Sum of (level in dB, start in s, sound). The levels compare the loudest 30 ms of the parts as the ear weighs them."""
    n = max(int(s * SR) + len(x) for _, s, x in parts)
    y = np.zeros((n,) + parts[0][2].shape[1:])
    for level, s, x in parts:
        i = int(s * SR)
        y[i:i + len(x)] += x * db(level) / loud(x)
    return y


# ── exciters ────────────────────────────────────────────────────────────────────────────────────────────────────────────
def noise(rng, n, centre, below=.8, above=.8, win=1024):
    """Air: noise whose colour may move. centre in Hz (number or curve), slopes in octaves below and above it. The level stays put while the colour moves."""
    hop = win // 4
    frames = n // hop + 6
    at = np.clip(np.arange(frames) * hop - win // 2, 0, n - 1)
    octave = np.log2(np.maximum(np.fft.rfftfreq(win, 1 / SR), 12) / np.broadcast_to(centre, n)[at][:, None])
    steep = np.abs(octave) / np.where(octave < 0, below, above)
    gain = np.exp(-np.where(steep < 1, .5 * steep ** 2, steep - .5))      # round top, then straight slopes, as air and surfaces have them
    gain /= np.sqrt((gain ** 2).mean(axis=1, keepdims=True))
    y = np.fft.irfft((rng.standard_normal(gain.shape) + 1j * rng.standard_normal(gain.shape)) * gain) * np.hanning(win + 1)[:-1]
    out = np.zeros((frames + 4) * hop + win)
    for k in range(4):
        part = y[k::4].ravel()
        out[k * hop:k * hop + len(part)] += part
    out = out[win:win + n]
    return out / (np.sqrt(np.mean(out ** 2)) + 1e-12)


def push(rng, contact, rough=.35):
    """Force of a blow: hard things touch for .1 ms, soft ones for 10 ms; a rough surface makes it uneven."""
    n = max(6, int(contact * SR))
    t = (np.arange(n) + .5) / n
    uneven = np.interp(np.arange(n), np.linspace(0, n, 8), rng.normal(1, rough, 8))
    return np.sin(np.pi * t) ** 1.5 * np.maximum(uneven, .1)


def patter(rng, n, rate, heavy=1.0):
    """Many small hits at random moments (rate per second, number or curve); heavy: a few are far stronger than the rest."""
    x, hit = np.zeros(n), rng.random(n) < np.broadcast_to(rate, n) / SR
    k = int(hit.sum())
    x[hit] = np.exp(heavy * rng.standard_normal(k)) * rng.choice([-1, 1], k)
    return x


def slips(rng, n, rate, jitter=.12, heavy=.35):
    """Something sticks and jerks loose, again and again: `rate` jerks per second (number or curve)."""
    x, rate, i = np.zeros(n), np.broadcast_to(rate, n), 0.0
    while i < n - 1:
        k = int(i)
        x[k] += np.exp(heavy * rng.standard_normal())
        i += SR / max(rate[k], 1.0) * max(.3, rng.normal(1, jitter))
    return x


def flicks(rng, n, rate, low, high, ring=.0006, heavy=1.0, kinds=14):
    """Crackle: tiny hits that sound on their own, each kind in its colour between low and high Hz."""
    y, rate = np.zeros(n), np.broadcast_to(rate, n)
    for _ in range(kinds):
        f, d = low * (high / low) ** rng.random(), ring * rng.uniform(.5, 1.9)
        t = np.arange(int(7 * d * SR) + 8) / SR
        grain = np.exp(-t / d) * (np.sin(TAU * f * t) + .55 * rng.standard_normal(len(t))) * np.minimum(1, t / .00006)
        y += through(patter(rng, n, rate / kinds, heavy), grain)[:n]
    return y


def puff(rng, n, centre, below=.8, above=.8, seconds=.02, rise=.0008):
    """A push of air or a short hiss that dies away."""
    return noise(rng, n, centre, below, above, 512 if centre > 700 else 2048) * fade(n, seconds, rise)


# ── bodies ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def spacing(rng, kind, count):
    """Resonances over the lowest one."""
    if kind == 'beam':      # bends, and twists in between
        r = np.r_[1, 2.757, 5.404, 8.933, 13.34, 18.64, 24.8, rng.uniform(1.5, 1.8) * np.arange(1, 9)]
    elif kind == 'ring':    # jug, glass, coin: pairs, ever wider apart
        k = np.arange(count) + 2
        r = k * (k * k - 1) / np.sqrt(k * k + 1) / (2 * 3 / np.sqrt(5))
        r = np.r_[r[:9], 2 ** rng.uniform(.25, 3.9, 16)]
    else:                   # plate; a hollow box is three plates and the air between them
        r = []
        for scale in ((1, 1.31, 1.74) if kind == 'hollow' else (1,)):
            a = rng.uniform(.35, .85)
            m, k = np.meshgrid(np.arange(1, 9), np.arange(1, 9))
            r.append(scale * ((m * m + a * k * k) / (1 + a)).ravel())
        r = np.concatenate(r)
    return np.sort(r)[:count]


def body(rng, stuff, pitch, ring=1.0, count=34, tilt=.3):
    """What answers when it is hit: its resonances, never exactly in tune, each one split in two as in every real piece. ring stretches how long it sounds."""
    kind, eta, support, scatter = STUFF[stuff]
    f = pitch * spacing(rng, kind, count)
    f = f[f < .44 * SR]
    f *= 1 + rng.normal(0, .012, len(f))
    sigma = (np.pi * eta * f + support) / ring
    amp = db(rng.normal(0, scatter, len(f))) * (f / pitch) ** -tilt
    n = size(min(2.6, 6.9 / sigma.min()))
    t, y = np.arange(n) / SR, np.zeros(n)
    for fk, s, a in zip(f, sigma, amp):
        m = min(n, size(6.9 / s))
        split, share = rng.uniform(.0015, .0065), rng.uniform(.35, .95)
        y[:m] += a * np.exp(-s * t[:m]) * (np.sin(TAU * fk * t[:m]) + share * np.sin(TAU * fk * (1 + split) * t[:m] + rng.uniform(0, .6)))
    m = min(n // 3, size(.012))
    y[-m:] *= np.cos(np.linspace(0, np.pi / 2, m)) ** 2
    return y


def through(x, answer):
    """The exciter sounds through the body."""
    n = len(x) + len(answer) - 1
    k = fast(n)
    return np.fft.irfft(np.fft.rfft(x, k) * np.fft.rfft(answer, k), k)[:n]


def strike(rng, stuff, pitch, contact=.001, ring=1.0, click=-10, rough=.35):
    """Two solid things meet: the body answers, the surfaces add a short dry click. pitch = lowest resonance in Hz, contact in s (short = hard)."""
    y = through(push(rng, contact, rough), body(rng, stuff, pitch * rng.uniform(.97, 1.03), ring))
    n = size(max(.03, 14 * contact))
    return layers((0, 0, y), (click, 0, puff(rng, n, min(9000, max(260, .85 / contact)), 1.0, .8, .0012 + 1.3 * contact, .0003)))


def writing(rng, strokes, tool='nib', big=1.0):
    """A hand writes. strokes: (start, length, pressure) in s, one per letter or line; the tip slows down and speeds up inside each of them.
    tool: nib, pencil, chalk, marker. big > 1: a pen as tall as a house, everything lower and slower."""
    centre, fibre, pitch, tap = {'nib': (4200, 330, 520, -9), 'pencil': (2600, 420, 430, -8), 'chalk': (3300, 260, 900, -2), 'marker': (3000, 500, 380, -11)}[tool]
    n = size(max(s + d for s, d, _ in strokes) + .03)
    v, starts = np.zeros(n), []
    for s, d, press in strokes:
        i, m = int(s * SR), size(d)
        turns = max(1, int(round(d / (.055 * big ** .5))))
        wave = .35 + .65 * np.abs(np.sin(np.pi * np.linspace(0, turns, m) ** rng.uniform(.9, 1.1)))
        v[i:i + m] += (press * wave * np.minimum(1, np.minimum(np.arange(m), np.arange(m)[::-1]) / (.006 * SR)))[:n - i]
        starts.append((20 * np.log10(press) + rng.normal(0, 1.5), s, strike(rng, *{'chalk': ('stone', 1500, .0004)}.get(tool, ('card', 330 / big, .0014 * big)), 1, -5)))
    rub = noise(rng, n, centre / big ** .7 * (.75 + .5 * v), .7, .8, 512) * v ** 1.3 * restless(rng, n, 150 / big, 4)
    jerks = through(slips(rng, n, 40 + fibre / big ** .6 * v, .4, .7) * v, body(rng, 'paper' if tool != 'chalk' else 'board', pitch / big ** .8, 1.1))
    return layers((0, 0, rub), (-3, 0, jerks), (tap, 0, layers(*starts)))


def buzz(rng, n, hz=100, colour=900, wide=1.6, dirt=-12):
    """Electricity: many partials of the mains, none steady, and the crackle on top."""
    t, y = np.arange(n) / SR, np.zeros(n)
    drift = np.cumsum(restless(rng, n, 9, .06) - 1) / SR * hz
    for k in range(1, int(5200 / hz)):
        y += np.exp(-.5 * (np.log2(k * hz / colour) / wide) ** 2) * rng.uniform(.4, 1) * np.sin(TAU * k * (hz * t + drift) + rng.uniform(0, TAU)) * restless(rng, n, 14, 2)
    return layers((0, 0, y), (dirt, 0, flicks(rng, n, 260, 1800, 8000, .0004, 1.1)), (dirt, 0, noise(rng, n, 2.4 * colour, .8, .8) * restless(rng, n, 100, 3)))


def joint(rng, weight=1.0):
    """A wheel runs over the gap between two rails."""
    return layers((0, 0, strike(rng, 'rail', 230 / weight ** .4, .0015, .22, -7)), (-1, .001, strike(rng, 'iron', 96 / weight ** .4, .005, .3, -16)), (-4, .003, strike(rng, 'timber', 120, .004, .8, -18)))


def crickets(rng, dur, count=5, pitch=4300, near=30):
    """A summer night: each insect strums in its own time, three or four strokes and a rest, on its own pitch that sags within every stroke."""
    n = size(dur)
    out = np.zeros((n, 2))
    for _ in range(count):
        f, rate, strum, y = pitch * 2 ** rng.uniform(-.32, .30), rng.uniform(1.7, 2.9), rng.uniform(24, 34), np.zeros(n)
        at = -rng.random() / rate
        while at < dur:
            for k in range(rng.integers(3, 5)):
                i, m = int((at + k / strum) * SR), size(.021)
                t = np.arange(m) / SR
                tone = np.sin(TAU * f * (1 + rng.normal(0, .006)) * (t - 1.4 * t * t) + np.cumsum(rng.normal(0, .035, m))) * np.sin(np.pi * t / t[-1]) ** 1.3 * (1 + .5 * np.sin(TAU * rng.uniform(190, 260) * t))
                a, b = max(0, -i), min(m, n - i)
                if b > a:
                    y[i + a:i + b] += tone[a:b] * rng.uniform(.6, 1)
            at += rng.normal(1, .08) / rate
        out += put(far(y, near * rng.uniform(.6, 2.2)), rng.uniform(-.9, .9)) * db(rng.uniform(-6, 0))
    return out


def breeze(rng, dur, strength=.4, colour=380):
    """Open air: slow gusts from all sides, no whistle."""
    n = size(dur)
    return around(lambda: layers((0, 0, noise(rng, n, colour * restless(rng, n, .8, 1.5), .9, 1.0) * restless(rng, n, 1.0, 2 + 3 * strength)), (-4, 0, noise(rng, n, 120, .7, .8, 4096) * restless(rng, n, 1.2, 3)),
                                 (-20 + 9 * strength, 0, noise(rng, n, 2500, .9, .9) * restless(rng, n, 1.7, 4))))


def still(rng, dur, low=140, hiss=-20):
    """A closed room in which nothing happens: its air, its walls, the building behind them."""
    n = size(dur)
    return around(lambda: layers((0, 0, noise(rng, n, low, .9, 1.3, 4096) * restless(rng, n, .7, 1.2)), (hiss, 0, noise(rng, n, 1100, 1.2, .9) * restless(rng, n, .9, 1.2))), .3)


# ── place ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
def put(x, pan=0.0, speed=None):
    """Mono to stereo: level and the small delay between the ears. pan -1 left .. 1 right; a path (from, to) is run through with the given speed."""
    n = len(x)
    if isinstance(pan, (tuple, list)):
        run = np.cumsum(np.ones(n) if speed is None else np.interp(np.arange(n), np.arange(len(speed)), speed) + 1e-6)
        p = pan[0] + (pan[1] - pan[0]) * run / run[-1]
    else:
        p = np.full(n, float(pan))
    i = np.arange(n)
    left, right = np.interp(i - 14 * np.maximum(p, 0), i, x), np.interp(i + 14 * np.minimum(p, 0), i, x)
    return np.stack([left * np.cos((p + 1) * np.pi / 4), right * np.sin((p + 1) * np.pi / 4)], axis=1) * np.sqrt(2)


def around(make, leak=.4):
    """A sound that lies all around: two takes of it, each leaking a little into the other ear."""
    a, b = make(), make()
    n = min(len(a), len(b))
    a, b = a[:n], b[:n]
    return np.stack([a + leak * b, b + leak * a], axis=1)


def shape(x, *points):
    """Colour a finished sound: (Hz, dB) points, a smooth line between them."""
    n = fast(len(x) + 4800)
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 5)
    g = db(np.interp(np.log2(f), np.log2([p[0] for p in points]), [p[1] for p in points]))
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * (g if x.ndim == 1 else g[:, None]), n, axis=0)[:len(x)]


def far(x, metres):
    """Distance: the air takes the highs."""
    return shape(x, (200, 0), (1000, -.010 * metres), (2000, -.022 * metres), (4000, -.055 * metres), (8000, -.14 * metres), (16000, -.35 * metres))


def room_answer(rng, name):
    """What a room gives back to a click: a few clear reflections from its walls, then a tail whose highs die first. Both ears differ."""
    t60, top, taps, first, last, _ = ROOMS[name]
    n = size(t60 * 1.15 + last)
    t, tail = np.arange(n) / SR, np.zeros((n, 2))
    for f in 62.5 * 2.0 ** np.arange(8):
        d = t60 * top ** np.clip(np.log2(f / 500) / 4, 0, 1)
        tail += np.stack([noise(rng, n, f, .45, .45) for _ in 'LR'], axis=1) * (np.exp(-6.91 * t / d) * min(1, (300 / f) ** .3))[:, None]
    tail *= np.clip((t - first) / max(.008, last - first), 0, 1)[:, None] ** 1.5
    tail /= np.sqrt(np.sum(tail ** 2) / 2)
    early = np.zeros((n, 2))
    for at in np.sort(first * (last / first) ** rng.random(taps)):
        for ear in (0, 1):
            i, g = int((at + rng.uniform(-.0004, .0004)) * SR), (first / at) ** .8 * rng.uniform(.5, 1)
            early[i:i + 24, ear] += g * np.hanning(26)[1:-1]
    early /= np.sqrt(np.sum(early ** 2) / 2) + 1e-9
    return .75 * early + tail


def hall(rng, x, name, more=0.0):
    """Adds the room to a stereo sound; more = dB above its usual share."""
    a = room_answer(rng, name)
    n = len(x) + len(a) - 1
    k = fast(n)
    wet = np.fft.irfft(np.fft.rfft(x, k, axis=0) * np.fft.rfft(a, k, axis=0), k, axis=0)[:n]
    wet *= db(ROOMS[name][5] + more) * np.sqrt(np.sum(x ** 2) / (np.sum(wet ** 2) + 1e-12)) * 1.6
    wet[:len(x)] += x
    return wet


# ── things that turn up in many scenes ──────────────────────────────────────────────────────────────────────────────────
def creak(rng, dur, stuff='timber', pitch=170, rate=((0, 40), (.5, 80), (1, 45)), level=None, breath=-16, jitter=.10):
    """Hinge, beam, rope, chair under load: slip after slip through the body. rate = (share of the time, jerks per second) points."""
    n = size(dur)
    v = move(n, .45 * dur, .7) if level is None else level(n)
    x = slips(rng, n, line(n, *[(u * dur, r) for u, r in rate]) * restless(rng, n, 7, 1.4), jitter) * v * restless(rng, n, 11, 2.5)
    soft = np.hanning(6)[1:-1]
    return layers((0, 0, through(np.convolve(x, soft, 'same'), body(rng, stuff, pitch, .8))), (breath, 0, noise(rng, n, 5 * pitch, .8, 1.0) * v * restless(rng, n, 45, 4)))


def drag(rng, dur, peak, stuff='board', pitch=220, rough=1800, hiss=2600, v=None):
    """Something slides over a surface: dense small hits through the body, a dry hiss above."""
    n = size(dur)
    v = move(n, peak, .8) if v is None else v[:n]
    x = patter(rng, n, rough * v, .8) * v
    return layers((0, 0, through(np.convolve(x, np.hanning(14)[1:-1], 'same'), body(rng, stuff, pitch, .6))), (-7, 0, noise(rng, n, hiss * (.6 + .6 * v), .9, .9) * v ** 1.4 * restless(rng, n, 34, 3)))


def roll(rng, dur, v, stuff='stone', pitch=130, bump=.6, turns=3.0, grit=-10):
    """Something heavy and round rolls: weight below, the ground answers, once per turn it runs over its own unevenness."""
    n = size(dur)
    v = v(n) if callable(v) else v
    phase = np.cumsum(v) / np.sum(v) * turns * TAU
    beat = 1 + bump * np.cos(phase + rng.uniform(0, TAU)) + .35 * bump * np.cos(2 * phase + rng.uniform(0, TAU))
    x = patter(rng, n, 1400 * v + 1, .9) * v ** .7 * beat
    return layers((0, 0, through(np.convolve(x, np.hanning(60)[1:-1], 'same'), body(rng, stuff, pitch, .7))),
                  (-2, 0, noise(rng, n, .8 * pitch * (.7 + .5 * v), .6, .8, 4096) * v * beat * restless(rng, n, 13, 2)),
                  (grit, 0, flicks(rng, n, 700 * v, 900, 5200, .0007, 1.0) * beat))


def ratchet(rng, dur, rate, stuff='latch', pitch=1500, frame=('iron', 260), soft=.00025):
    """A pawl falls from tooth to tooth: hard small clicks, the frame answers below."""
    n = size(dur)
    rate = line(n, *[(u * dur, r) for u, r in rate]) if isinstance(rate, (tuple, list)) else np.full(n, float(rate))
    i, y, hits = .004 * SR, np.zeros(n + SR), []
    while i < n - 200:
        hits.append(int(i))
        i += SR / rate[int(i)] * rng.normal(1, .05)
    for k in hits:
        x = layers((0, 0, strike(rng, stuff, pitch, soft, .5, -5)), (-5, .0004, strike(rng, frame[0], frame[1], .0012, .3, -16)))
        x = x[:min(len(x), n + SR - k)]
        y[k:k + len(x)] += x / loud(x) * db(rng.normal(0, 1.6))
    return y[:max(hits[-1] + size(.18), n)]


def sheet(rng, dur, peak, big=1.0, crisp=.5, whup=-8):
    """A sheet of paper is moved, slid, turned or folded: creases that snap, the surface that rubs, the sheet that buckles, the air it pushes."""
    n = size(dur)
    v = move(n, peak)
    lively = restless(rng, n, 19, 3.5)
    snaps = flicks(rng, n, 950 * v ** 1.5 * lively, 1500 / big ** .4, 9000, .00045, 1.05) * (.12 + .88 * v)
    buckle = through(patter(rng, n, 85 * v ** 1.4 * lively, .9), body(rng, 'paper', 330 / big, 1.2))[:n]
    rub = noise(rng, n, (2700 + 1500 * v) / big ** .25, 1.0, .9) * v ** 1.8 * restless(rng, n, 31, 4)
    air = noise(rng, n, 240 / big ** .8 * (1 + .6 * v), .7, 1.0, 2048) * v ** 1.6 * restless(rng, n, 14, 3)
    return layers((0, 0, snaps), (-9 + 6 * crisp, 0, buckle), (-4, 0, rub), (whup, 0, air))


def tear(rng, dur, pitch=420):
    """Paper rips: fibres break faster and faster, the sheet growls along."""
    n = size(dur)
    u = np.arange(n) / n
    v = (.35 + .65 * u ** .7) * restless(rng, n, 14, 4) * np.minimum(1, 14 * (1 - u)) * np.minimum(1, u * 30)
    fibres = slips(rng, n, 210 + 420 * u, .45, .8) * v
    return layers((0, 0, flicks(rng, n, 1700 * v + 60, 2300, 10500, .0003, 1.0) * v), (-1, 0, through(fibres, body(rng, 'paper', pitch, 1.3))[:n]),
                  (-3, 0, noise(rng, n, 2600 + 2500 * u, .9, .8, 512) * v * restless(rng, n, 95, 6)))


def fabric(rng, dur, peak, big=1.0, stiff=.4):
    """Curtain, coat, sail: folds slap one after the other, big cloth slowly and dark; stiff cloth rustles."""
    n = size(dur)
    v, folds, i = move(n, peak), np.zeros(n + SR), 0
    while i < n:
        w = size(.055 * big ** .6 * rng.uniform(.6, 1.7))
        folds[i:i + w] += np.hanning(w) ** 1.4 * np.exp(.5 * rng.standard_normal())
        i += int(w * rng.uniform(.45, 1.0))
    folds = folds[:n]
    return layers((0, 0, noise(rng, n, 380 / big ** .6 * (1 + .8 * v), .8, 1.1, 2048) * folds * v), (-7, 0, noise(rng, n, 1900 + 900 * v, 1.0, .9) * folds ** 1.5 * v ** 1.3),
                  (-20 + 14 * stiff, 0, flicks(rng, n, 620 * v * folds, 1500, 7000, .0006, .9)))


def gust(rng, dur, peak, low=140, high=700, edge=.4, rough=3.0):
    """Something large moves the air: colour and level follow its speed, a breath of hiss where it is fastest."""
    n = size(dur)
    v = move(n, peak)
    c = low * (high / low) ** v
    return layers((0, 0, noise(rng, n, c, .75, .9, 2048) * v ** 2 * restless(rng, n, 12, rough)), (-3, 0, noise(rng, n, .45 * c, .7, .8, 4096) * v ** 1.3),
                  (-24 + 16 * edge, 0, noise(rng, n, np.minimum(4.5 * c, 7500), .8, .8) * v ** 3 * restless(rng, n, 27, rough)))


def step(rng, ground='floor', weight=1.0, shoe=.5):
    """One footstep, heel first, then the sole rolls down. ground: floor, hollow (boards over air), earth, snow, gravel."""
    n = size(.34)
    roll_ = line(n, (0, .5), (.035, .35), (.095, 1), (.16, .55), (.26, 0), (.34, 0))
    if ground == 'snow':        # thousands of frozen bonds break under the heel, then under the sole; cold snow squeaks
        press = line(n, (0, 0), (.035, .9), (.085, .35), (.135, 1), (.22, .3), (.33, 0), (.34, 0))
        squeak = through(slips(rng, n, 150 + 90 * press, .2, .6) * press ** 2, body(rng, 'plastic', 620, .8))[:n]
        return layers((0, 0, flicks(rng, n, 2600 * press, 700, 4200, .0011, .9) * press), (-3, 0, noise(rng, n, 1500 + 900 * press, .9, .9) * press ** 1.5 * restless(rng, n, 70, 4)),
                      (-6, 0, noise(rng, n, 230, .7, .8, 2048) * press), (-12, 0, squeak))
    if ground == 'gravel':
        return layers((0, 0, flicks(rng, n, 1500 * roll_, 900, 5200, .0012, 1.2) * roll_), (-5, 0, through(patter(rng, n, 260 * roll_, 1.0), body(rng, 'stone', 900, .7))[:n]),
                      (-4, 0, strike(rng, 'card', 105, .008, 1, -14)))
    if ground == 'earth':       # grass and soil: dull, a rustle around it
        return layers((0, 0, strike(rng, 'card', 92 * rng.uniform(.93, 1.08), .009, 1.1, -13)), (-5, .004, noise(rng, n, 900, .9, 1.1) * roll_ ** 1.6 * restless(rng, n, 60, 4)),
                      (-9, .01, flicks(rng, n, 500 * roll_, 1600, 6500, .0006, .9) * roll_))
    heel = strike(rng, *(('box', 118, .0035) if ground == 'hollow' else ('stone', 260, .0022)), 1.0, -5 - 6 * shoe)
    sole = strike(rng, 'box' if ground == 'hollow' else 'card', 150 if ground == 'hollow' else 210, .006, .8, -12)
    return layers((0, 0, heel), (-3, 0, strike(rng, 'card', 88 / weight ** .3, .008, 1, -20)), (-7, .085 + .02 * rng.random(), sole),
                  (-10, .03, noise(rng, n, 2300, 1.0, .9) * roll_ ** 2 * restless(rng, n, 55, 4)))


def chain(rng, dur, rate, pitch=2100, size_=1.0, weight=-8):
    """Links run over each other: many small steel hits, none like the other, a dull weight below."""
    n = size(dur)
    r = rate(n) if callable(rate) else np.full(n, float(rate))
    y = np.zeros(n + SR)
    kinds = [strike(rng, 'steel', pitch * 2 ** rng.uniform(-.5, .7) / size_, .00018 * size_, .16, -6) for _ in range(9)]
    for i in np.flatnonzero(rng.random(n) < r / SR):
        x = kinds[rng.integers(9)]
        y[i:i + len(x)] += (x / loud(x) * np.exp(.65 * rng.standard_normal()))[:len(y) - i]
    dull = noise(rng, n, 420 / size_, .8, .9, 2048) * np.sqrt(r / r.max()) * restless(rng, n, 22, 4)
    return layers((0, 0, y[:n + size(.12)]), (weight, 0, dull))


def ticks(rng, times, pitch=1900, case=('box', 310), soft=.00035, second=.011):
    """A clock: the pallet falls on the wheel, slides, falls again; the case answers. times in s."""
    out = []
    for k, t in enumerate(times):
        p = pitch * (1 if k % 2 else .91)
        x = layers((0, 0, strike(rng, 'latch', p, soft, .5, -8)), (-5, second, strike(rng, 'latch', p * 1.23, soft, .4, -8)), (-3, .001, strike(rng, case[0], case[1], .0016, .7, -14)))
        out.append((rng.normal(0, .7), t, x))
    return layers(*out)


def scatter(rng, dur, count, make, ease=1.0, spread=.8, level=2.5, falling=0.0):
    """Many things land one after the other: make(rng, u) gives one of them. ease > 1: they come faster and faster at first, falling = dB lost until the last."""
    out = []
    for u in np.sort(rng.random(count)) ** ease:
        out.append((rng.normal(0, level) - falling * u, float(u * dur), put(make(rng, u), rng.uniform(-spread, spread))))
    return layers(*out)


# ── what belongs to film 120 ────────────────────────────────────────────────────────────────────────────────────────────
def strich(rng, near=1.0, warm=0.0, post='timber', soft=1.0):
    """THE PENCIL STROKE ON THE DOORPOST, the one sound that carries the film. The point is set down, runs across five ridges of the grain and is lifted again.
    Always the same: .30 s long, the ridges at the same places, the same post that answers. A person draws it, so no two are quite alike in the small.
    near 0 .. 1: how much graphite and crumbs are heard. warm 0 .. 1: the wood answers more than the graphite, the room is small and close."""
    dur = .30
    n = size(dur)
    t = np.arange(n) / SR
    v = line(n, (0, 0), (.035, .75), (.13, .92), (.22, 1), (.268, .8), (dur, 0))
    ridge = sum(np.exp(-.5 * ((t - at) / .0075) ** 2) for at in (.048, .101, .149, .203, .252))
    press = v * (.55 + .75 * ridge) * restless(rng, n, 38, 1.6)
    graphite = noise(rng, n, (2500 + 1500 * v) * (1 - .36 * warm), .75, .75, 512) * press ** 1.2 * restless(rng, n, 210, 3)
    fibres = slips(rng, n, 170 + 330 * v, .30, .6) * press
    wood = layers((0, 0, through(fibres, body(rng, post, 285 - 60 * warm, .8, 20))[:n + size(.05)]), (-6, 0, through(fibres, body(rng, 'reed', 900 - 200 * warm, .5, 12))[:n + size(.03)]))
    crumbs = flicks(rng, n, 1500 * press, 2300 * (1 - .3 * warm), 8500 * (1 - .4 * warm), .00035, .9) * press
    down = layers((0, 0, strike(rng, 'reed', 760 - 160 * warm, .0009 * soft, .6, -7)), (-1 + 3 * warm, .0004, strike(rng, post, 215 - 45 * warm, .003 * soft, .9, -14)))
    lift = layers((0, 0, strike(rng, 'reed', 980, .0007, .4, -5)), (-4, 0, puff(rng, size(.03), 3600 * (1 - .3 * warm), .8, .8, .006, .001)))
    return layers((0, .012, graphite), (-3 + 4 * warm, .012, wood), (-13 + 7 * near, .012, crumbs), (-1, 0, down), (-9, .012 + .262, lift))


def leuchten(rng, dur, low=294.0, rise=.3, fall=.3, bright=.5, turn=0.0, close=.0):
    """THE VOICE OF THE MACHINE before it speaks: light on glass. Only smooth tones, no breath, no noise: a chord of fifths and octaves, each tone a pair that drifts slowly against itself.
    bright 0 .. 1: how far up it reaches. turn: octaves the whole light rises (or sinks) on its way. Stereo, wide but still."""
    n = size(dur)
    t, u = np.arange(n) / SR, np.linspace(0, 1, n)
    way = np.cumsum(2.0 ** (turn * u * u * (3 - 2 * u))) / SR
    g = np.clip(t / rise, 0, 1), np.clip((dur - t) / fall, 0, 1)
    g = (np.sin(np.pi / 2 * g[0]) ** 2) * (np.sin(np.pi / 2 * g[1]) ** 2)
    out = np.zeros((n, 2))
    for k, (ratio, level) in enumerate(((.5, -7), (1, 0), (1.5, -1), (2, 0), (3, -1.5), (4, -2.5), (6, -5), (8, -7), (12, -11), (16, -15))):
        f = low * ratio
        if f > 9000:
            continue
        a = db(level + (bright - .5) * 7 * np.log2(max(ratio, .5)))
        for ear in (0, 1):
            beat = rng.uniform(.6, 2.2)
            swell = 1 + .18 * np.sin(TAU * rng.uniform(.5, 1.3) * t + rng.uniform(0, TAU))
            out[:, ear] += a * swell * (np.sin(TAU * f * way + rng.uniform(0, TAU)) + .7 * np.sin(TAU * (f + beat) * way + rng.uniform(0, TAU)))
    return out * g[:, None]


def fingertip(rng, on='glass', hard=.0045):
    """Skin on a pane: no click, a short dull pop and the pane that answers."""
    return layers((0, 0, strike(rng, 'pane' if on == 'glass' else on, 520, hard, .55, -13)), (-3, 0, strike(rng, 'rubber', 190, .006, 1.0, -16)), (-9, .001, puff(rng, size(.03), 1700, .9, .8, .006, .0006)))


def drop(rng, pitch=620, wet=.5, big=1.0):
    """A drop falls into something wet: the bubble it draws in sings for a moment and rises, a few droplets jump. big: an ink drop as large as a head."""
    n = size(.09 * big ** .6)
    t = np.arange(n) / SR
    f = pitch / big * (1 + 3.2 * t / t[-1])
    ring = np.sin(TAU * np.cumsum(f) / SR) * fade(n, .016 * big ** .7, .0012)
    return layers((0, 0, ring), (-7, 0, puff(rng, n, 1500 / big ** .5, .9, .9, .008 * big, .0006)), (-19 + 12 * wet, .008, flicks(rng, n, 420 * fade(n, .03, .002), 1800, 6000, .0009, .8)))


def lapping(rng, dur, rate=5, big=1.0):
    """Small waves against wood: water that swells, gurgles and falls back."""
    n = size(dur)
    v = np.clip(restless(rng, n, rate, 6), 0, 2.5) / 2.5
    gurgle = scatter(rng, max(.05, dur - .26), int(9 * dur + 2), lambda r, u: drop(r, r.uniform(330, 720) / big, .4, r.uniform(.7, 1.1)), 1, .6, 3)
    v *= line(n, (0, 0), (.09, 1), (dur - .16, 1), (dur, 0))
    return layers((0, 0, around(lambda: noise(rng, n, 620 / big, .9, 1.1, 1024) * v * restless(rng, n, 12, 3), .4)), (-7, .04, gurgle))


def splash(rng, big=1.0, wet=1.0, dur=.45):
    """Something goes into the water: the slap, the hole that closes with a gulp, drops that fall back."""
    n = size(dur)
    slap = layers((0, 0, puff(rng, size(.09), 900 / big ** .5, .9, 1.2, .018 * big ** .5, .001)), (-4, 0, strike(rng, 'rubber', 120 / big ** .5, .006, 1, -20)))
    gulp = layers((0, 0, drop(rng, 260 / big ** .5, .3, 1.9 * big ** .4)), (-4, .035, drop(rng, 380 / big ** .5, .3, 1.3)))
    back = scatter(rng, max(.08, dur - .22), int(7 + 8 * wet), lambda r, u: drop(r, r.uniform(520, 1300) / big ** .3, .8, .7), 1.4, .5, 3, 8)
    hiss = noise(rng, n, 2300, 1, 1) * line(n, (0, 0), (.02, 1), (.12, .45), (dur, 0)) * restless(rng, n, 60, 4)
    return layers((0, 0, put(slap, 0)), (-2, .03, put(gulp, 0)), (-7, .07, back), (-9 + 3 * wet, .005, put(hiss, 0)))


def rain(rng, dur, on='paper', many=220, near=.5):
    """Rain on something: every drop is a small hit on it, behind them the hiss of all the others. Stereo."""
    n = size(dur)
    stuff, pitch, air = {'paper': ('paper', 430, 3000), 'umbrella': ('carton', 210, 2200), 'roof': ('steel', 520, 3400), 'pane': ('pane', 900, 3600), 'street': ('stone', 1500, 3800)}[on]

    def ear():
        hits = through(patter(rng, n, many, .8), layers((0, 0, body(rng, stuff, pitch, .25 if on == 'roof' else .7, 18)), (-4, 0, puff(rng, size(.012), air, .8, .8, .003, .0002))))[:n]
        return layers((0, 0, hits), (-9 + 6 * (1 - near), 0, noise(rng, n, air * 1.2, 1.1, .8) * restless(rng, n, 5, 1)))
    return around(ear, .35)


def lace(rng, dur, peak, hard=.5):
    """A shoelace whips or runs: the woven cord cuts the air, its fibres rasp, the little metal end ticks when it lands."""
    n = size(dur)
    v = move(n, peak)
    cord = noise(rng, n, 700 + 1500 * v, .7, .8, 512) * v ** 2 * restless(rng, n, 45, 3)
    rasp = flicks(rng, n, 1300 * v, 1500, 5200, .0005, .7) * v
    return layers((0, 0, cord), (-5 + 6 * hard, 0, rasp))


def aglet(rng, on='board', pitch=900):
    """The metal end of the lace taps on something."""
    return layers((0, 0, strike(rng, 'latch', 2900, .00022, .4, -7)), (0, .0004, strike(rng, on, pitch, .0012, .8, -11)))


def shoe(rng, ground='box', pitch=108, heavy=1.0):
    """A leather shoe is set down or falls: heel, then sole."""
    return layers((0, 0, strike(rng, ground, pitch, .0042, 1.1, -13)), (-3, .001, strike(rng, 'card', 170 / heavy, .006, 1, -11)), (-5, .062, strike(rng, 'card', 230 / heavy, .007, 1, -13)), (-10, .064, strike(rng, ground, pitch * 1.4, .005, .7, -18)))


def plank(rng, pitch=128, bounce=.085, near=1.0):
    """A wooden board lands: the blow, one end that comes down after the other, dust and grain."""
    return layers((0, 0, strike(rng, 'timber', pitch, .0032, 1.25, -12)), (-3, .0006, strike(rng, 'board', pitch * 1.9, .0022, 1, -11)), (-5, bounce, strike(rng, 'timber', pitch * 1.13, .004, 1.0, -14)),
                  (-9, bounce, strike(rng, 'board', pitch * 2.2, .003, .8, -14)), (-17 + 5 * near, .01, flicks(rng, size(.12), 600 * fade(size(.12), .04), 1500, 6000, .0006, .9)))


def door(rng, big=1.0, latch=True):
    """A heavy front door falls shut: the leaf hits the frame, the panels answer, the latch snaps in."""
    leaf = layers((0, 0, strike(rng, 'box', 62 / big, .009, 1.5, -20)), (-2, .001, strike(rng, 'timber', 96 / big, .005, 1.3, -14)), (-5, .002, strike(rng, 'board', 205 / big, .003, 1, -12)))
    snap = layers((0, 0, strike(rng, 'latch', 1150, .0005, .8, -7)), (-2, .013, strike(rng, 'latch', 860, .0007, .8, -9)), (-5, .001, strike(rng, 'iron', 340, .002, .12, -14)))
    return layers((0, 0, leaf), (-6 if latch else -30, .021, snap))
