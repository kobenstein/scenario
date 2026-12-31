"""Foley kit: the building blocks. Every sound of the film is computed, nothing is sampled. The instruments of this film are in kit.py.

Building blocks
  band()    noise in a band that wanders in time (STFT)            air, cloth, water, fire
  burst()   a short push of noise                                  contacts, slaps, puffs
  modes()   decaying partials of a struck body                     wood, metal, glass, ceramic
  grains()  heavy-tailed trains of tiny flicks                     paper, sand, plastic, crackle
  drops()   single bubbles that ring and glide                     water
An instrument stacks them as attack, body and tail. Its first argument is a random generator (fixed seed per cue: repeatable,
yet no two hits are alike), the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start of a movement
whose fastest point lies `peak` seconds later. pan: a place (-1 left .. 1 right) or a path (from, to).
"""
import numpy as np

from level import SR, good_size

TAU = 2 * np.pi
NOTE = {n: i for i, n in enumerate('C C# D D# E F F# G G# A A# B'.split())}
MATERIAL = {   # partials over the lowest one · T60 of a 500 Hz partial in s · how much faster high partials die · colour of the contact in Hz
    'wood': ((1, 1.58, 2.41, 3.24, 4.52, 6.3), .10, 1.0, 1700),
    'board': ((1, 1.42, 1.96, 2.55, 3.4, 4.6), .06, 1.2, 1000),
    'stone': ((1, 1.7, 2.6, 3.9, 5.6), .035, .8, 3000),
    'ceramic': ((1, 1.83, 2.94, 4.1, 5.7, 7.9), .14, .8, 3800),
    'glass': ((1, 2.32, 4.25, 6.63, 9.38), .55, .75, 5200),
    'metal': ((1, 1.51, 2.76, 3.9, 5.4, 7.2, 8.93), .8, .6, 4600),
}
ROOMS = {      # reverberation in s · share of it left at 8 kHz · seconds before the first reflections · level against the dry sound in dB
    'open': (.9, .35, .020, -20), 'sea': (1.9, .30, .035, -17), 'deep': (2.4, .10, .012, -9), 'hall': (1.7, .35, .022, -13),
    'bath': (.75, .62, .007, -11), 'room': (.45, .35, .008, -16), 'flat': (.6, .28, .010, -15),
    'desk': (.35, .45, .006, -15), 'book': (.28, .30, .004, -14), 'street': (.8, .45, .018, -15),
}


# ── building blocks ──────────────────────────────────────────────────────────────────────────────────────────────────────
def db(x):
    return 10 ** (np.asarray(x, float) / 20)


def samples(seconds):
    return max(64, int(round(seconds * SR)))


def hz(pitch):
    """Frequency of a note name ('F2', 'A#4'); numbers pass through."""
    return pitch if not isinstance(pitch, str) else 440 * 2 ** ((NOTE[pitch[:-1]] - 9) / 12 + int(pitch[-1]) - 4)


def curve(n, *points):
    """Smooth line through (second, value) points."""
    at, val = map(np.array, zip(*points))
    x = np.interp(np.arange(n) / SR, at, np.arange(len(at)))
    i = np.minimum(x.astype(int), len(at) - 2)
    u = x - i
    return val[i] + (val[i + 1] - val[i]) * u * u * (3 - 2 * u)


def bell(n, peak, sharp=1.0):
    """Speed of a movement: 0, fastest (1) at `peak` seconds, 0 at the end."""
    t, end = np.arange(n) / SR, n / SR
    peak = min(max(peak, .004), end - .004)
    return np.sin(np.pi / 2 * np.where(t < peak, t / peak, (end - t) / (end - peak))) ** (2 * sharp)


def fall(n, seconds):
    """Exponential decay with a soft first third of a millisecond, so that no contact clicks."""
    t = np.arange(n) / SR
    return np.exp(-t / seconds) * np.minimum(1, t / .0003)


def wander(rng, n, rate, depth):
    """Irregular level: random turns, `rate` per second, standard deviation `depth` dB."""
    x = np.arange(n) / SR * rate
    p, i = rng.normal(0, depth, int(x[-1]) + 2), x.astype(int)
    u = x - i
    return db(p[i] + (p[i + 1] - p[i]) * u * u * (3 - 2 * u))


def band(rng, n, centre, width=.9, win=1024):
    """Noise in a bell-shaped band: centre in Hz (number or curve), width in octaves. Steady level wherever the band moves."""
    hop = win // 4
    x = rng.standard_normal(n + 3 * win)
    frames = np.lib.stride_tricks.sliding_window_view(x, win)[::hop]
    at = np.clip(np.arange(len(frames)) * hop - win // 2, 0, n - 1)
    f, w = np.fft.rfftfreq(win, 1 / SR), np.hanning(win + 1)[:-1]
    f[0] = 1
    gain = np.exp(-.5 * (np.log2(f / np.broadcast_to(centre, n)[at, None]) / width) ** 2)
    gain /= np.sqrt(np.mean(gain ** 2, axis=1, keepdims=True))
    y, out = np.fft.irfft(np.fft.rfft(frames * w) * gain) * w, np.zeros(len(x) + win)
    for k in range(4):
        part = y[k::4].ravel()
        out[k * hop:k * hop + len(part)] += part
    return out[win:win + n] / 1.5


def burst(rng, n, centre, width, decay):
    """A push of noise that dies away in `decay` seconds."""
    f = np.fft.rfftfreq(2 * n, 1 / SR)
    f[0] = 1
    x = np.fft.rfft(rng.standard_normal(n) * fall(n, decay), 2 * n) * np.exp(-.5 * (np.log2(f / centre) / width) ** 2)
    return np.fft.irfft(x)[:n] * np.minimum(1, np.arange(n) / SR / .0003)


def modes(rng, n, freqs, t60, amps, attack=.0005):
    """Struck body: partials with their own decay, never exactly in tune."""
    t, y = np.arange(n) / SR, np.zeros(n)
    for f, d, a in zip(freqs, t60, amps):
        if f < .42 * SR:
            m = min(n, samples(1.3 * d))
            y[:m] += a * np.exp(-6.91 * t[:m] / d) * np.sin(TAU * f * (1 + rng.normal(0, .0015)) * t[:m] + rng.uniform(0, .5))
    return y * np.minimum(1, t / attack)


def grains(rng, n, rate, low, high, ring=.0006, heavy=1.0, kinds=16):
    """Flicks at random moments: rate per second (number or curve), colour between low and high Hz; heavy: a few stand out far."""
    hit = np.flatnonzero(rng.random(n) < np.broadcast_to(rate, n) / SR)
    amp, kind, y = np.exp(heavy * rng.standard_normal(len(hit))) * rng.choice([-1, 1], len(hit)), rng.integers(kinds, size=len(hit)), np.zeros(n)
    for k in range(kinds):
        own, f, d = hit[kind == k], low * (high / low) ** rng.random(), ring * rng.uniform(.5, 1.9)
        t = np.arange(int(7 * d * SR) + 6) / SR
        flick = np.exp(-t / d) * (np.sin(TAU * f * t + rng.uniform(0, TAU)) + .5 * rng.standard_normal(len(t))) * np.minimum(1, t / .00006)
        y += np.bincount((own[:, None] + np.arange(len(t))).ravel(), (amp[kind == k][:, None] * flick).ravel(), n)[:n]
    return y


def drops(rng, n, rate, low=400, high=3000, ring=.02, glide=-.18, heavy=.8):
    """Bubbles: each rings at the pitch of its size and glides, most of them down; small ones are short."""
    y = np.zeros(n)
    for i in np.flatnonzero(rng.random(n) < np.broadcast_to(rate, n) / SR):
        f = low * (high / low) ** rng.random()
        d = ring * (low / f) ** .6 * rng.uniform(.6, 1.5)
        t = np.arange(min(n - i, int(6 * d * SR))) / SR
        y[i:i + len(t)] += np.exp(heavy * rng.standard_normal() - t / d) * np.minimum(1, t / .0012) * np.sin(TAU * f * (t + rng.normal(glide, .2) * t * t / (12 * d)))
    return y


def loud(x):
    """RMS of the loudest 20 ms."""
    e = np.cumsum(np.r_[0, np.sum(x.reshape(len(x), -1) ** 2, axis=1)])
    w = min(len(x), samples(.02))
    return np.sqrt(np.max(e[w:] - e[:-w]) / w) + 1e-9


def stack(*layers):
    """Sum of (level in dB, start in s, sound): levels compare the loudest 20 ms of the layers."""
    n = max(int(s * SR) + len(x) for _, s, x in layers)
    y = np.zeros((n,) + layers[0][2].shape[1:])
    for level, s, x in layers:
        i = int(s * SR)
        y[i:i + len(x)] += x * db(level) / loud(x)
    return y


def place(x, pan=0, speed=None):
    """Mono to stereo: equal power and the small delay between the ears. A path (from, to) is run through with the given speed curve."""
    n = len(x)
    if isinstance(pan, (list, tuple)):
        run = np.cumsum(np.ones(n) if speed is None else speed + 1e-6)
        p = pan[0] + (pan[1] - pan[0]) * run / run[-1]
    else:
        p = np.full(n, float(pan))
    i = np.arange(n)
    left, right = np.interp(i - 13 * np.maximum(p, 0), i, x), np.interp(i + 13 * np.minimum(p, 0), i, x)
    return np.stack([left * np.cos((p + 1) * np.pi / 4), right * np.sin((p + 1) * np.pi / 4)], axis=1)


def wide(make, blend=.45):
    """A place around us: two independent takes, each leaking a little into the other ear."""
    a, b = make(), make()
    return np.stack([a + blend * b, b + blend * a], axis=1)


def impulse_response(rng, name):
    """Room from decaying noise: octave bands, the high ones die sooner, both ears differ."""
    t60, top, first, _ = ROOMS[name]
    n = samples(t60 * 1.2)
    t, y = np.arange(n) / SR, 0
    for f in 62.5 * 2.0 ** np.arange(8):
        d = t60 * top ** np.clip(np.log2(f / 500) / 4, 0, 1)
        y = y + np.stack([band(rng, n, f, .45) for _ in 'LR'], axis=1) * (np.exp(-6.91 * t / d) * min(1, (250 / f) ** .35))[:, None]
    y = np.concatenate([np.zeros((samples(first), 2)), y * np.minimum(1, t / .004)[:, None]])
    return y / np.sqrt(np.sum(y ** 2) / 2)


def reverb(x, ir):
    n = good_size(len(x) + len(ir))
    return np.fft.irfft(np.fft.rfft(x, n, axis=0) * np.fft.rfft(ir, n, axis=0), n, axis=0)[:len(x)]


def struck(rng, material, pitch, hard, ring=1.0):
    """Mono contact of two solid things: click, partials of the material, a dull push below."""
    ratio, t60, damp, colour = MATERIAL[material]
    r = np.array(ratio) * (1 + rng.normal(0, .008, len(ratio)))
    d = t60 * ring * (500 / pitch) ** .5 * r ** -damp
    n = samples(max(1.25 * d[0], .06))
    body = modes(rng, n, pitch * r, d, (.30 + .60 * hard) ** np.arange(len(r)) * rng.uniform(.6, 1.3, len(r)), .0012 - .0009 * hard)
    return stack((0, 0, body), (-15 + 13 * hard, 0, burst(rng, n, colour * (.6 + .8 * hard), .9, .0012 + .003 * (1 - hard))),
                 (-9, 0, burst(rng, n, max(90, .55 * pitch), .5, .012)))


# ── air, cloth, paper ────────────────────────────────────────────────────────────────────────────────────────────────────
def air(rng, dur=.8, peak=.4, low=150, high=650, edge=.4, rough=2.5, pan=0):
    """Something large moves past: broad and dark, colour and level follow its speed, a breath of hiss where it is fastest."""
    n = samples(dur)
    v = bell(n, peak)
    c = low * (high / low) ** v
    return place(stack((-2, 0, band(rng, n, .45 * c, .8, 2048) * v ** 1.2), (0, 0, band(rng, n, c, .85) * v ** 2 * wander(rng, n, 13, rough)),
                       (-26 + 14 * edge, 0, band(rng, n, np.minimum(4.5 * c, 8000), .8) * v ** 3 * wander(rng, n, 24, rough))), pan, v)


def wind(rng, dur=4, strength=.5, colour=420):
    """Air of a place: slow gusts, no whistle."""
    n = samples(dur)
    return wide(lambda: stack((0, 0, band(rng, n, colour * wander(rng, n, .7, 1.5), .8) * wander(rng, n, .8, 2 + 4 * strength)),
                              (-3, 0, band(rng, n, 130, .8, 2048) * wander(rng, n, 1.1, 3)),
                              (-22 + 8 * strength, 0, band(rng, n, 2600, .9) * wander(rng, n, 1.5, 4))))


def cloth(rng, dur=.6, peak=.25, size=1.0, stiff=.4, pan=0):
    """Coat, curtain, sail: folds slap irregularly, big cloth slowly and dark, stiff cloth crackles."""
    n = samples(dur)
    v, folds, t = bell(n, peak), np.zeros(n), 0.0
    while t < dur:
        w = samples(.05 * size * rng.uniform(.6, 1.7))
        i = int(t * SR)
        folds[i:i + w] += (np.hanning(w) * np.exp(.5 * rng.standard_normal()))[:n - i]
        t += w / SR * rng.uniform(.4, 1.0)
    return place(stack((0, 0, band(rng, n, 420 / size ** .7 * (1 + .7 * v), .9) * folds * v), (-11, 0, band(rng, n, 2300, .9) * folds ** 1.6 * v ** 1.4),
                       (-22 + 12 * stiff, 0, grains(rng, n, 500 * v * folds, 1600, 7000, .0007))), pan, v)


def paper(rng, dur=.5, peak=.2, size=1.0, stiff=.5, pan=0):
    """A sheet is moved, slid or folded: hundreds of tiny creases, below them the buckling of the sheet."""
    n = samples(dur)
    v = bell(n, peak)
    restless = wander(rng, n, 17, 3.5)
    return place(stack((0, 0, grains(rng, n, 1700 * v ** 2 * restless, 2200, 9500, .0004, 1.0) * (.4 + .6 * v)),
                       (-8 + 5 * stiff, 0, grains(rng, n, 130 * v ** 1.6 * restless, 420 / size, 2000 / size, .0022, .7) * (.4 + .6 * v)),
                       (-7, 0, band(rng, n, 3000 * (.6 + .7 * v), 1.0) * v ** 2 * wander(rng, n, 28, 4)),
                       (-9, 0, band(rng, n, 330 / size, .7) * v ** 1.4 * wander(rng, n, 15, 5))), pan, v)


def tear(rng, dur=.5, pan=0):
    """Paper rips: a snap, then fibres that break faster and faster, the sheet growls along."""
    n = samples(dur)
    u = np.arange(n) / n
    v = (.35 + .65 * u ** .7) * wander(rng, n, 13, 4.5) * np.minimum(1, 12 * (1 - u))
    return place(stack((-1, 0, grains(rng, n, 1500 * v + 200, 2600, 11000, .0003, 1.0) * v), (0, 0, grains(rng, n, 190 * v, 2200, 8000, .0014, 1.1)),
                       (-5, 0, grains(rng, n, 120 * v, 600, 2200, .0024, .9)), (-5, 0, band(rng, n, 3000 + 2600 * u, .8, 512) * v * wander(rng, n, 110, 7)),
                       (-8, 0, band(rng, n, 430, .6) * v * wander(rng, n, 42, 6)), (0, 0, burst(rng, samples(.05), 2400, 1.2, .004))), pan)


def plastic(rng, dur=.5, peak=.2, pan=0):
    """Cling film: few, sharp, loud creases and small pops."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, grains(rng, n, 520 * v * wander(rng, n, 13, 6), 2600, 10500, .0009, 1.1)), (-13, 0, grains(rng, n, 60 * v, 900, 2600, .0016, .8)),
                       (-15, 0, band(rng, n, 5200, .7) * v ** 2 * wander(rng, n, 24, 5))), pan, v)


def pen(rng, dur=.2, press=.5, pan=0):
    """One stroke of a nib on paper: it sticks and slips, the table under the sheet hums."""
    n = samples(dur)
    v = bell(n, .4 * dur, .6)
    return place(stack((0, 0, band(rng, n, 4000 * (.7 + .5 * v), .6, 512) * v * wander(rng, n, 130, 6)), (-4, 0, grains(rng, n, 1500 * v, 3200, 9500, .0003, .8) * v),
                       (-13 + 9 * press, 0, band(rng, n, 420, .6) * v * wander(rng, n, 60, 5))), pan, v)


# ── contacts ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def knock(rng, material='wood', pitch=400, hard=.5, ring=1.0, loose=.05, pan=0):
    """One contact: a wooden block, a glass tile, a medal. pitch = lowest partial, Hz or a note name; loose = how far (octaves) a piece may be off."""
    return place(struck(rng, material, hz(pitch) * 2 ** rng.uniform(-loose, loose), hard * rng.uniform(.85, 1.1), ring), pan)


def latch(rng, size=1.0, pan=0):
    """Switch, lever, lock: two contacts in quick succession, metal on wood."""
    gap = .022 * size
    return place(stack((-7, 0, struck(rng, 'metal', 1250 / size, .6, .10)), (0, gap, struck(rng, 'board', 190 / size, .7)),
                       (-6, gap, struck(rng, 'metal', 560 / size, .5, .14)), (-14, 3.2 * gap, struck(rng, 'metal', 900 / size, .4, .10))), pan)


def thud(rng, pitch=60, weight=1.0, hard=.5, dust=.3, material='board', pan=0):
    """A heavy thing lands: a pressure wave that sinks in pitch, the boards answer, air and dust are pushed out."""
    n, f = samples(.3 + .7 * weight), hz(pitch)
    t = np.arange(n) / SR
    wave = np.sin(TAU * f * (t + .016 * (1 - np.exp(-t / .016)))) * fall(n, .04 + .07 * weight) * np.minimum(1, t / .002)
    return place(stack((-2, 0, wave), (-1, 0, burst(rng, n, 150, .7, .025 + .03 * weight)), (-11 + 9 * hard, .001, burst(rng, n, 420, .8, .012 + .022 * weight)),
                       (-5, 0, struck(rng, material, 4.2 * f, .4 + .5 * hard)), (-15 + 13 * hard, 0, burst(rng, n, 900 + 1500 * hard, 1.1, .005 + .009 * weight)),
                       (-26 + 12 * dust, .02, band(rng, n, 900 * np.exp(-1.5 * t / t[-1]), 1.0) * bell(n, .10) * wander(rng, n, 20, 4))), pan)


def step(rng, ground='stone', weight=1.0, pan=0):
    """One footstep: the heel, then the sole that rolls and scuffs."""
    n = samples(.22)
    scuff = {'stone': (900, 1500, 6500), 'wood': (350, 1200, 5000), 'sand': (4200, 2600, 9000), 'path': (1500, 900, 6000), 'paper': (900, 2200, 8500)}[ground]
    heel = {'stone': ('stone', 520, .5), 'wood': ('wood', 210, .45), 'sand': ('board', 120, .1), 'path': ('stone', 260, .2), 'paper': ('board', 240, .2)}[ground]
    roll = grains(rng, n, scuff[0] * (curve(n, (0, .7), (.03, .3), (.09, 1), (.2, 0))), scuff[1], scuff[2], .0004, .9)
    return place(stack((-5, 0, struck(rng, heel[0], heel[1] * rng.uniform(.92, 1.1), heel[2])), (0, 0, burst(rng, n, 125 / weight ** .3, .6, .022 * weight)),
                       (-9, .004, roll)), pan)


def creak(rng, dur=.6, pitch=380, tight=.4, pan=0):
    """Timber, rope or leather under load: it sticks and slips, each slip knocks on the wood."""
    n, t = samples(dur), 0.0
    v, pace, y = bell(n, .45 * dur, .6), wander(rng, n, 6, 3), np.zeros(n)
    while t < dur - .002:
        i = int(t * SR)
        m = min(n - i, samples(.05))
        y[i:i + m] += v[i] * rng.uniform(.4, 1.2) * modes(rng, m, pitch * (.9 + .2 * v[i]) * pace[i] ** -.25 * np.array([1, 1.93, 2.74, 4.2]), [.045, .03, .022, .014], [1, .7, .45, .25], .0009)
        t += (.036 - .024 * tight) * pace[i] * (1.25 - .5 * v[i]) * rng.uniform(.75, 1.3)
    return place(stack((0, 0, y), (-16, 0, band(rng, n, 2 * pitch, .8) * v * wander(rng, n, 30, 5))), pan)


# ── water, sand ──────────────────────────────────────────────────────────────────────────────────────────────────────────
def lapping(rng, dur=4, size=1.0, busy=.5):
    """Calm water against hulls and stones: slow swells of dark noise, plops in their wake."""
    n = samples(dur)

    def ear():
        swell = wander(rng, n, 1.3, 6)
        return stack((0, 0, band(rng, n, 520 / size * swell ** .25, .9) * swell), (-7, 0, drops(rng, n, 26 * busy * swell, 320 / size, 1500 / size, .03)),
                     (-17, 0, band(rng, n, 2400, .9) * swell ** 1.5 * wander(rng, n, 9, 4)))
    return wide(ear)


def oar(rng, dur=1.2, pan=0):
    """One stroke: the blade cuts in, pulls a gurgling hollow behind it, drips."""
    n = samples(dur)
    pull = bell(n, .35 * dur)
    return place(stack((0, 0, burst(rng, samples(.2), 850, 1.0, .03)), (-3, .02, band(rng, n, 420 + 260 * pull, .8) * pull * wander(rng, n, 14, 4)),
                       (-3, .02, drops(rng, n, 60 * pull, 260, 1300, .03)), (-9, .5 * dur, drops(rng, n, 11, 900, 2600, .016))), pan)


def splash(rng, size=1.0, pan=0):
    """Something falls into water: slap, the hollow closes with a gulp, the spray rains back."""
    n = samples(.9 + .7 * size)
    late, rain = curve(n, (0, 0), (.05, .2), (.10, 1), (.28, 0)), curve(n, (0, 0), (.16, .1), (.4, 1), (.75, .3), (n / SR, 0))
    return place(stack((0, 0, burst(rng, n, 1300, 1.3, .03 + .03 * size)), (0, 0, burst(rng, n, 160 / size ** .5, .8, .05 + .05 * size)),
                       (-4, .03, drops(rng, n, 34 * late, 170 / size ** .5, 460 / size ** .5, .07, -.35, .4)),
                       (-9, .01, band(rng, n, 3400, 1.0) * curve(n, (0, 0), (.04, 1), (.30, .30), (n / SR, 0)) * wander(rng, n, 38, 4)),
                       (-10, 0, drops(rng, n, 110 * size * rain, 900, 4200, .011))), pan)


def gurgle(rng, dur=1.0, peak=.3, low=220, high=1400, busy=1.0, pan=0):
    """Air leaves a sinking thing: chains of bubbles, big ones first."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, drops(rng, n, 45 * busy * v, low, high, .035, -.12) * v ** .5), (-10, 0, band(rng, n, 1.3 * low, .8) * v * wander(rng, n, 11, 6))), pan)


def deep(rng, dur=3, busy=.5):
    """Under water: pressure in the ears, far bubbles, no highs."""
    n = samples(dur)
    return wide(lambda: stack((0, 0, band(rng, n, 85, .7, 4096) * wander(rng, n, 1.2, 3)), (-5, 0, band(rng, n, 240, .6, 2048) * wander(rng, n, 2, 4)),
                              (-6, 0, drops(rng, n, 12 * busy, 260, 1100, .04, -.15))), .25)


def pour(rng, dur=1.5, peak=.4, size=1.0, pan=0):
    """Water runs off: a curtain that thins out into threads and drops."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 1500 / size, 1.1) * v * wander(rng, n, 21, 3)), (-3, 0, drops(rng, n, 230 * v ** .7, 500 / size, 3200, .014)),
                       (-5, 0, band(rng, n, 230 / size, .8, 2048) * v ** 1.5 * wander(rng, n, 9, 3)), (-14, 0, band(rng, n, 5200, .8) * v ** 2 * wander(rng, n, 33, 4))), pan, v)


def wave(rng, dur=2.0, peak=1.4, size=1.0, foam=.5, pan=0):
    """A wall of water rises: weight below, a roar that opens, foam on the crest."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 70 / size, .7, 4096) * v * wander(rng, n, 5, 2)), (0, 0, band(rng, n, 220 + 520 * v, 1.0) * v ** 1.3 * wander(rng, n, 12, 3)),
                       (-20 + 14 * foam, 0, band(rng, n, 3600, 1.0) * v ** 2.5 * wander(rng, n, 26, 3)), (-12, 0, drops(rng, n, 120 * v ** 2, 500, 2600, .014))), pan, v)


def quench(rng, dur=.8, pan=0):
    """Water runs over something hot or lit: it spits, hisses and goes quiet."""
    n = samples(dur)
    v = fall(n, .28 * dur) * np.minimum(1, np.arange(n) / SR / .012)
    return place(stack((0, 0, band(rng, n, 5200 - 2600 * np.arange(n) / n, .8) * v * wander(rng, n, 34, 4)), (-4, 0, grains(rng, n, 420 * v, 1800, 8000, .0007, 1.2)),
                       (-6, 0, drops(rng, n, 90 * v ** .6, 700, 3800, .010))), pan)


def sand(rng, dur=.5, peak=.12, coarse=.4, weight=.5, pan=0):
    """Sand runs or is patted: thousands of dry grains, a dull push when it carries weight."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, grains(rng, n, 5200 * v * wander(rng, n, 16, 3), 5200 - 2600 * coarse, 11000 - 3000 * coarse, .00016 + .0002 * coarse, .7) * v),
                       (-6, 0, band(rng, n, 4300 - 1500 * coarse, .8) * v ** 1.5 * wander(rng, n, 24, 3)), (-24 + 26 * weight, 0, burst(rng, n, 140, .7, .035))), pan, v)


# ── fire, engines, machines ──────────────────────────────────────────────────────────────────────────────────────────────
def rumble(rng, dur=2.0, peak=.5, size=1.0, crackle=.5, pan=0):
    """A burning engine: pressure below 90 Hz, torn roar, crackle of the flame."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, band(rng, n, 62 / size ** .5, .7, 4096) * v * wander(rng, n, 8, 3)), (-3, 0, band(rng, n, 210 * (1 + v) / size ** .4, 1.0) * v ** 1.2 * wander(rng, n, 19, 3)),
                       (-15 + 8 * crackle, 0, grains(rng, n, 320 * v * wander(rng, n, 10, 5), 260, 2600, .0018, 1.2)),
                       (-20, 0, band(rng, n, 3400, 1.0) * v ** 2 * wander(rng, n, 31, 3))), pan, v)


def engine(rng, dur=2.5, beat=7.0, pan=0):
    """A ship's diesel far off: slow uneven thumps, water churning behind."""
    n, t = samples(dur), 0.0
    beats, v = np.zeros(n), curve(n, (0, .3), (.25 * dur, 1), (dur, .5))
    while t < dur:
        i = int(t * SR)
        beats[i:i + samples(.14)] += (rng.uniform(.7, 1.2) * fall(samples(.14), .05))[:n - i]
        t += rng.uniform(.93, 1.07) / beat
    return place(stack((0, 0, band(rng, n, 68, .5, 4096) * (beats + .25) * v), (-7, 0, band(rng, n, 210, .7) * (beats + .1) * v),
                       (-9, 0, band(rng, n, 620, .9) * v * wander(rng, n, 5, 5))), pan)


def horn(rng, dur=1.4, note='G2', pan=0):
    """A ferry far across the water: two reeds a hair apart, breath in front, the highs lost on the way."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = curve(n, (0, 0), (.16, .8), (.35, 1), (dur - .35, .85), (dur, 0))
    run = np.cumsum(1 - .05 * np.exp(-t / .07) - .02 * np.clip((t - dur + .3) / .3, 0, 1)) / SR      # the pressure builds up and lets go
    tone = sum(np.sin(TAU * hz(note) * k * d * run + rng.uniform(0, TAU)) * np.exp(-.34 * k) for k in range(1, 10) for d in (1, 1.0035))
    return place(stack((0, 0, tone * v * wander(rng, n, 6, .7)), (-19, 0, band(rng, n, 520, .8) * v * wander(rng, n, 18, 3))), pan)


def press(rng, dur=3.5, rate=3.6, pan=0):
    """A printing press: type bed strikes, the arm returns, rollers run, the sheet is pulled through."""
    n, y = samples(dur + .4), []
    for i in range(int(dur * rate)):
        t = (i + rng.normal(0, .012)) / rate + .015
        y += [(0, t, struck(rng, 'board', 150, .6)), (-6, t + .006, struck(rng, 'metal', 610, .45, .09)), (-8, t + .47 / rate, struck(rng, 'wood', 330, .4)),
              (-12, t + .50 / rate, struck(rng, 'metal', 980, .4, .08))]
    turn = .55 + .45 * np.sin(TAU * rate * np.arange(n) / SR - 1.2)
    return place(stack((-8, 0, band(rng, n, 520, .9) * turn), (-9, 0, grains(rng, n, 900 * turn ** 3, 2200, 8500, .0004)), *y), pan)


def clockwork(rng, dur=1.0, rate=11, size=1.0, pan=0):
    """Small gears: pawl and tooth in turn, a light case around them."""
    y = [(-14, 0, band(rng, samples(dur), 700 / size, .8) * bell(samples(dur), .5 * dur, .4))]
    for i in range(int(dur * rate)):
        kind, pitch, hard, ring = ('metal', 1500, .5, .05) if i % 2 else ('wood', 760, .6, .7)
        y.append((-3 * (i % 2) + rng.normal(0, 2), max(0, (i + rng.normal(0, .11)) / rate), struck(rng, kind, pitch / size * rng.uniform(.9, 1.1), hard, ring)))
    return place(stack(*y), pan)


def shutter(rng, dur=1.0, peak=.4, pan=0):
    """A steel shutter rolls up: slats rattle over the rail as fast as it runs, the drum rumbles."""
    n = samples(dur)
    v, t = bell(n, peak, .6), 0.0
    slats = [(-5, 0, band(rng, n, 190, .8, 2048) * v * wander(rng, n, 15, 4)), (-7, 0, grains(rng, n, 420 * v, 1500, 5600, .0014, 1.0))]
    while t < dur - .01:
        k = v[int(t * SR)]
        slats.append((-14 + 14 * k + rng.normal(0, 2), t, struck(rng, 'metal', rng.uniform(330, 520), .55, .07)))
        t += rng.uniform(.8, 1.2) / (7 + 24 * k)
    return place(stack(*slats), pan)


# ── small bright things ──────────────────────────────────────────────────────────────────────────────────────────────────
def coins(rng, dur=1.0, peak=.4, rate=40, notes=('C7', 'D7', 'G7', 'A7', 'C8'), pan=0):
    """Gold rains on silk: thin discs clink, the cloth swallows each of them."""
    n = samples(dur)
    v = bell(n, peak, .6)
    y = [(-10, 0, band(rng, n, 520, .8) * v * wander(rng, n, 22, 5))]
    for i in np.flatnonzero(rng.random(n) < rate * v / SR):
        y += [(rng.normal(-3, 4), i / SR, struck(rng, 'metal', hz(notes[rng.integers(len(notes))]) * rng.uniform(.985, 1.015), .4, .28)),
              (rng.normal(-5, 3), i / SR, burst(rng, samples(.05), 480, .7, .008))]
    return place(stack(*y), pan)


def glow(rng, dur=2.0, peak=.8, notes=('F4', 'C5', 'A5'), breath=.5, pan=0, hold=False):
    """Light that swells: breath over the rims of glasses. Noise so narrow that it almost sings, never a plain tone. hold = stands after its peak until it is cut."""
    n = samples(dur)
    v, t, layers = curve(n, (0, 0), (peak, 1), (dur + .01, 1)) if hold else bell(n, peak, .8), np.arange(n) / SR, []
    for i, note in enumerate(notes):
        for k, level in ((1, 0), (2.003, -13)):
            f = k * hz(note)
            turns = .12 * f        # per second: every note is blurred by about a semitone
            sway = [np.interp(t * turns, np.arange(int(dur * turns) + 3), rng.standard_normal(int(dur * turns) + 3)) for _ in range(2)]
            layers.append((level - 3 * i, .03 * i, v * wander(rng, n, 5, 2) * ((.2 + sway[0]) * np.cos(TAU * f * t) + sway[1] * np.sin(TAU * f * t))))
    return place(stack(*layers, (-14 + 12 * breath, 0, band(rng, n, 2.2 * hz(notes[-1]), .9) * v ** 1.5 * wander(rng, n, 12, 3))), pan)
