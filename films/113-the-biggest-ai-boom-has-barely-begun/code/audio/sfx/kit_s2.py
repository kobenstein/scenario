"""Instruments of station 2b and 2c (s2b.json, s2c.json): the stone, ice, camp fire, people far off, birds, small machines, shop things.

Same rules as synth.py: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start
of a movement whose fastest point lies `peak` seconds later. Everything is computed, nothing is sampled.
"""
import numpy as np

from kit_s1 import varied_from
from synth import SR, TAU, band, bell, burst, curve, db, drops, fall, grains, hz, place, samples, stack, struck, wander, wide

UNDER = {    # what the stone lands on: body and pitch of the answer, its level in dB against the glass, how much of the ring is left
    'paper': ('board', 210, 0, .30), 'wood': ('wood', 185, 1, .50), 'carton': ('board', 120, 4, .28), 'stone': ('stone', 330, 0, .60),
    'grass': ('board', 95, 3, .22), 'ice': ('glass', 300, -3, .80), 'skin': ('board', 150, 3, .14),
}
VOWELS = np.array([(760, 1250, 2550), (560, 1750, 2500), (320, 2250, 2950), (480, 880, 2450), (340, 760, 2300), (520, 1450, 2450)], float)      # a e i o u and a mumble


def soft(x, corner):
    """Distance: the highs above `corner` Hz fall away gently."""
    f = np.fft.rfftfreq(2 * len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, 2 * len(x)) / (1 + (f / corner) ** 2), 2 * len(x))[:len(x)]


def rung(x, body):
    """A body that is set ringing by x (convolution)."""
    n = len(x) + len(body)
    return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(body, n), n)[:len(x)]


def pulses(rng, n, pitch, sharp=10.0):
    """Regular pushes (vocal cords, a motor, a fly's wings): pitch in Hz, number or curve; sharp = how many overtones."""
    turn = np.cumsum(np.broadcast_to(pitch, n)) / SR + rng.random()
    x = np.exp(sharp * (np.cos(TAU * turn) - 1))
    return x - x.mean()


# ── the stone ────────────────────────────────────────────────────────────────────────────────────────────────────────────
def gem(rng, on='paper', size=1.0, hard=.4, pan=0):
    """The stone of light comes to rest: thick glass, low and short, and what it lands on answers."""
    body, pitch, level, ring = UNDER[on]
    glass = struck(rng, 'glass', 590 / size * rng.uniform(.95, 1.05), hard, ring)
    return place(stack((0, 0, glass), (level, 0, struck(rng, body, pitch / size ** .5, .8 * hard)), (level - 6, .001, burst(rng, samples(.14), 260 / size ** .5, .8, .016))), pan)


# ── ice, water drops, fizz ───────────────────────────────────────────────────────────────────────────────────────────────
def ice(rng, dur=.7, size=1.0, pan=0):
    """Lake ice splits: it cracks along a line, and since high tones travel faster in a plate every crack arrives as a falling chirp; a boom below."""
    n = samples(dur + .5)
    run = np.clip(1 - np.arange(n) / SR / dur, 0, 1) ** .5
    y = [(-2, 0, burst(rng, n, 95 / size ** .5, .7, .09 * size)), (-9, 0, struck(rng, 'glass', 170 / size ** .5, .3, .35)), (-10, 0, grains(rng, n, 420 * run, 2600, 9500, .0004, 1.3))]
    for i, at in enumerate(np.r_[0, np.sort(rng.uniform(.04, dur, int(4 + 7 * dur)))]):
        m, way = samples(.34), rng.uniform(.010, .026) * size ** .5
        s = np.arange(m) / SR
        f = 230 + rng.uniform(3200, 5200) * (way / (way + s)) ** 2
        chirp = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-s / rng.uniform(.035, .075)) * np.minimum(1, s / .0006)
        y += [(-3 if i == 0 else rng.normal(-9, 3), at, chirp), (0 if i == 0 else rng.normal(-7, 3), at, burst(rng, samples(.06), rng.uniform(1700, 3600), 1.0, .004))]
    return place(stack(*y), pan)


def drip(rng, pitch=900, on='water', size=1.0, pan=0):
    """One drop: on water the bubble it drags in rings and rises, on a table it only taps."""
    if on != 'water':
        body = {'wood': ('wood', 640), 'paper': ('board', 430), 'glass': ('glass', 1500)}[on]
        return place(stack((0, 0, struck(rng, body[0], body[1] / size, .3, .3)), (-1, 0, burst(rng, samples(.05), 1900, .8, .0022)), (-9, .012, burst(rng, samples(.05), 3400, .8, .006))), pan)
    y = [(-16, 0, burst(rng, samples(.03), 3000, .9, .0018))]
    for level, at, p in ((0, .010, pitch), (-11, rng.uniform(.055, .085), pitch * rng.uniform(1.25, 1.6))):
        s = np.arange(samples(.16)) / SR
        y.append((level, at, np.sin(TAU * p / size * (s + 2.2 * s * s)) * np.exp(-s / (.020 * size ** .5)) * np.minimum(1, s / .001)))
    return place(stack(*y), pan)


def fizz(rng, dur=2.0, peak=.4, pan=0):
    """Something dissolves: thousands of tiny bubbles come up and burst."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, drops(rng, n, 260 * v, 1500, 6000, .0045, .25, .7)), (-5, 0, grains(rng, n, 1500 * v, 3500, 10000, .00025, .8) * v),
                       (-11, 0, band(rng, n, 5200, .7) * v * wander(rng, n, 14, 2)), (-9, 0, drops(rng, n, 9 * v, 320, 900, .025))), pan, v)


# ── fire, people, animals ────────────────────────────────────────────────────────────────────────────────────────────────
def campfire(rng, dur=4, size=1.0, crackle=.5):
    """A wood fire in the open: flames flutter, resin spits, now and then a log cracks."""
    n = samples(dur)

    def ear():
        y = [(-5, 0, band(rng, n, 170 / size ** .4 * wander(rng, n, 5, 1.2), .9, 2048) * wander(rng, n, 8, 3)), (-15, 0, band(rng, n, 2300, 1.1) * wander(rng, n, 5, 3)),
             (-5 + 6 * crackle, 0, grains(rng, n, 26 * wander(rng, n, 2, 6), 900, 5200, .0011, 1.2))]
        for at in np.flatnonzero(rng.random(n) < 2.2 * crackle / SR):
            y += [(rng.normal(-10, 2.5), at / SR, struck(rng, 'wood', rng.uniform(520, 1300), .6, .35)), (rng.normal(-9, 2.5), at / SR, burst(rng, samples(.05), 2600, 1.0, .004))]
        return stack(*y)[:n]
    return wide(ear, .35)


def crowd(rng, dur=4, heads=12, mood=0.0, far=.5, peak=None):
    """People, no words: many throats that hum through vowels, each with its own melody. mood 0 = they chat, 1 = they cheer; far takes the highs away."""
    n, ears = samples(dur), np.zeros((samples(dur), 2))
    win, hop = 1024, 256
    f, w = np.fft.rfftfreq(win, 1 / SR)[None, :], np.hanning(win + 1)[:-1]
    for _ in range(heads):
        base, t, level, key, at, tone = rng.choice([112, 128, 175, 205, 230]) * (1 + mood * rng.uniform(.5, 1.1)) * rng.uniform(.93, 1.08), rng.uniform(-.3, .5), np.zeros(n), [0.0], [0.0], [rng.integers(6)]
        while t < dur:                                                       # phrases of syllables, then a breath
            for _ in range(rng.integers(1, 3) if mood > .5 else rng.integers(3, 10)):
                w1 = samples((rng.uniform(.35, .9) if mood > .5 else rng.uniform(.10, .24)))
                i, bump = int(t * SR), np.hanning(w1) ** .7 * np.exp(rng.normal(0, .35))
                a, b = max(0, -i), min(w1, n - i)
                if b > a:
                    level[i + a:i + b] = np.maximum(level[i + a:i + b], bump[a:b])
                key.append(rng.normal(.10 * mood, .11)), at.append(max(at[-1] + .01, t + w1 / SR / 2)), tone.append(rng.choice([0, 0, 1, 3]) if mood > .5 else rng.integers(6))
                t += w1 / SR * rng.uniform(.75, 1.0)
            t += rng.exponential(.25 if mood > .5 else .55)
        time = np.arange(n) / SR
        source = pulses(rng, n, base * 2 ** (np.interp(time, at, key) - .12 * mood * (time % 1.3)) * wander(rng, n, 7, .12), 14) + .10 * rng.standard_normal(n)
        x = np.r_[np.zeros(win), source * level, np.zeros(2 * win)]
        frames = np.lib.stride_tricks.sliding_window_view(x, win)[::hop]
        when = np.arange(len(frames)) * hop / SR - win / SR / 2
        gain = 0
        for k, (wide_, loud_) in enumerate(((90, 1), (120, .5), (190, .22))):
            gain = gain + loud_ * np.exp(-.5 * ((f - np.interp(when, at, VOWELS[tone, k])[:, None]) / wide_) ** 2)
        y, out = np.fft.irfft(np.fft.rfft(frames * w) * (gain + .015)) * w, np.zeros(len(x) + win)
        for k in range(4):
            part = y[k::4].ravel()
            out[k * hop:k * hop + len(part)] += part
        out = out[win:win + n]
        ears += place(out / (np.sqrt(np.mean(out ** 2)) + 1e-9) * db(rng.normal(0, 3)), rng.uniform(-.85, .85))
    ears = np.stack([soft(e, 5200 - 3600 * far) for e in ears.T], axis=1)
    return ears * (bell(n, peak, .6)[:, None] if peak else 1)


def birds(rng, dur=4, busy=.5, far=.5):
    """Songbirds in the trees around: short whistled phrases, every bird repeats its own. Between the phrases stands the open air."""
    n, y = samples(dur), wide(lambda: band(rng, samples(dur + 1.5), 620, 1.5) * .05)
    for _ in range(3):
        song = [(rng.uniform(2500, 5000), rng.uniform(-.35, .35), rng.uniform(.045, .13), rng.uniform(.03, .09)) for _ in range(rng.integers(2, 5))]
        side, level, t = rng.uniform(-.85, .85), rng.normal(0, 3), rng.exponential(.8 / busy)
        while t < dur:
            for f, slide, long, rest in song * rng.integers(1, 3):
                m = samples(long * rng.uniform(.95, 1.05))
                s = np.arange(m) / m
                sweep = TAU * np.cumsum(f * 2 ** (slide * (s - .3 * np.sin(np.pi * s)))) / SR
                x, i = (np.sin(sweep) + .10 * np.sin(2 * sweep)) * np.sin(np.pi * s) ** .8 * db(level + rng.normal(0, 1)), int(t * SR)
                if i + m < len(y):
                    y[i:i + m] += place(x, side)
                t += long + rest
            t += rng.exponential(1.1 / busy) + .5
    return np.stack([soft(e, 9000 - 5500 * far) for e in y.T], axis=1)[:n]


def crickets(rng, dur=4, many=5):
    """A warm night: crickets in the grass, each a comb drawn three or four times, then a rest. Under them the dark air of an open field."""
    n = samples(dur)
    y = wide(lambda: band(rng, samples(dur + .5), 240, 1.6) * wander(rng, samples(dur + .5), .5, 2) * .22)
    for _ in range(many):
        f, side, level, rest, t = rng.uniform(3900, 4900), rng.uniform(-.9, .9), rng.normal(0, 4), rng.uniform(.28, .55), rng.uniform(0, .6)
        while t < dur:
            for _ in range(rng.integers(3, 5)):
                m, i = samples(.017), int(t * SR)
                s = np.arange(m) / SR
                y[i:i + m] += place(np.sin(TAU * f * rng.uniform(.997, 1.003) * s) * np.hanning(m) * db(level + rng.normal(0, 1)), side)
                t += .030
            t += rest * rng.uniform(.8, 1.3)
    return y[:n]


def wings(rng, dur=.7, rate=9.0, size=1.0, away=.6, pan=0):
    """A pigeon takes off: the first beats clap, every stroke pushes air, the feathers whistle, it gets smaller."""
    n = samples(dur)
    beats, claps, t, first = np.zeros(n), np.zeros(n), .0, 0
    while t < dur - .062 * size:                # a beat that would not come to its end is not begun
        i, m = int(t * SR), samples(.062 * size)
        beats[i:i + m] += (np.hanning(m) * rng.uniform(.8, 1.1))[:n - i]
        if first < 3:
            c = burst(rng, samples(.03), 1500, .8, .004)
            claps[i:i + len(c)] += (c * .7 ** first)[:n - i]
        first, t = first + 1, t + rng.uniform(.93, 1.08) / rate
    v = beats * np.linspace(1, 1 - away, n)
    return place(stack((0, 0, band(rng, n, 620 / size, .9) * v), (-6, 0, claps), (-7, 0, band(rng, n, 2700, .8) * v ** 1.4 * wander(rng, n, 60, 3)),
                       (-15, 0, band(rng, n, 1750, .07, 2048) * v)), pan)


def fly(rng, dur=.6, peak=.15, pan=0):
    """A housefly: wings at 190 beats, thin and nasal, past the ear and gone."""
    n = samples(dur)
    v = bell(n, peak, .6)
    x = pulses(rng, n, 188 * (1 + .10 * v) * wander(rng, n, 11, .35), 9) * v * wander(rng, n, 30, 2)
    return place(stack((0, 0, x - soft(x, 330)), (-20, 0, band(rng, n, 2600, .8) * v)), pan, v)


# ── shop, desk, kitchen ──────────────────────────────────────────────────────────────────────────────────────────────────
def stir(rng, dur=3.0, turn=2.0, pan=0):
    """A spoon goes round in a cup: steel slides on glaze, touches the wall once or twice a turn, the coffee swirls after it."""
    n = samples(dur)
    t = np.arange(n) / SR
    round_ = .55 + .45 * np.sin(TAU * t / turn + rng.uniform(0, 6))
    y = [(-8, 0, band(rng, n, 3300 * (.85 + .3 * round_), .35, 512) * round_ * wander(rng, n, 24, 3)), (-12, 0, band(rng, n, 420, .8) * wander(rng, n, 1 / turn * 3, 3)),
         (-15, 0, drops(rng, n, 7, 380, 1100, .02))]
    at = rng.uniform(.05, .4) * turn
    while at < dur - .05:
        y += [(rng.normal(0, 2), at, struck(rng, 'ceramic', rng.uniform(1650, 1950), .45, .55)), (rng.normal(-9, 2), at, struck(rng, 'metal', 2900, .4, .10))]
        at += turn * rng.choice([.32, .5, .72, 1.0])
    return place(stack(*y)[:n], pan)


def brush(rng, dur=.36, peak=.10, pan=0):
    """A wide paste brush: it slaps on, the wet bristles drag down the paper."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((-1, 0, burst(rng, samples(.12), 520, .9, .012)), (0, 0, band(rng, n, 1500 + 900 * v, .8, 512) * v * wander(rng, n, 48, 5)),
                       (-5, 0, grains(rng, n, 1400 * v, 900, 4200, .0010, .8) * v), (-9, 0, drops(rng, n, 130 * v, 420, 1500, .007, .1))), pan, v)


def scissors(rng, dur=.4, size=1.0, pan=0):
    """Tailor's shears: the blades slide along each other, brighter and brighter, and close `dur` seconds after the start."""
    n = samples(dur)
    u = np.arange(n) / n
    v = u ** 1.6 * np.minimum(1, 30 * (1 - u))
    return place(stack((-9, 0, band(rng, n, (3600 + 3200 * u) / size ** .3, .35, 512) * v * wander(rng, n, 70, 4)), (-12, 0, grains(rng, n, 1100 * v, 4200, 9500, .0016, .9) * v),
                       (0, dur, struck(rng, 'metal', 1750 / size, .8, .16)), (-4, dur + .004, struck(rng, 'metal', 2900 / size, .7, .10)), (-3, dur, struck(rng, 'board', 240 / size ** .5, .6)),
                       (-5, dur, burst(rng, samples(.08), 2200, 1.1, .007))), pan)


def pump(rng, dur=.5, size=1.0, pan=0):
    """A foot pump: leather gives, air is pressed through the hose, the valve drops."""
    n = samples(dur)
    v = bell(n, .30 * dur, .8)
    return place(stack((-3, 0, burst(rng, samples(.3), 120 / size, .7, .035)), (0, 0, band(rng, n, (700 + 500 * v) / size, .45) * v ** 1.3 * wander(rng, n, 17, 1.5)),
                       (-9, 0, band(rng, n, 3000, .7) * v ** 2), (-14, 0, grains(rng, n, 160 * v, 260, 1100, .004, .9)), (-9, .86 * dur, struck(rng, 'wood', 330 / size, .4, .6))), pan, v)


def lid(rng, dur=.8, peak=.4, pan=0):
    """The lid of a tin: the seam cracks, thin sheet metal bends back, buckles and scrapes."""
    n = samples(dur)
    v = bell(n, peak, .8)
    y = [(-2, 0, struck(rng, 'metal', 1450, .7, .07)), (-3, 0, burst(rng, samples(.05), 3000, 1.0, .004)), (0, 0, rung(grains(rng, n, 330 * v * wander(rng, n, 12, 4), 1500, 7000, .0008, 1.1), struck(rng, 'metal', 820, .8, .05))),
         (-6, 0, band(rng, n, 2500 * (.7 + .7 * v), .5, 512) * v * wander(rng, n, 55, 6))]
    for at in np.flatnonzero(rng.random(n) < 11 * v / SR):
        y.append((rng.normal(-9, 3), at / SR, struck(rng, 'metal', rng.uniform(330, 620), .5, .06)))
    return place(stack(*y), pan)


def buzz(rng, dur=.35, on='glass', pan=0):
    """A telephone on a table: the little motor starts, the case rattles on what lies under it."""
    n = samples(dur)
    v = curve(n, (0, 0), (.045, 1), (max(.05, dur - .05), .95), (dur, 0))
    x = pulses(rng, n, 163 * (.72 + .28 * v), 26) * v * wander(rng, n, 45, 3)
    return place(stack((0, 0, rung(x, struck(rng, on, {'glass': 1250, 'wood': 420, 'board': 260}[on], .6, .03))), (-4, 0, soft(x, 420)), (-15, 0, band(rng, n, 5200, .6) * v * np.maximum(x, 0))), pan)


# ── machines ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def pawl(rng, teeth=3, rate=18.0, size=1.0, stop=.8, pan=0):
    """A catch jumps over the teeth of a wheel and drops into the last one: turnstile, roller blind, winch."""
    y, t = [], 0.0
    for i in range(teeth):
        y += [(rng.normal(-7, 1), t, struck(rng, 'metal', 1350 / size * rng.uniform(.96, 1.04), .55, .045)), (-9, t, struck(rng, 'wood', 480 / size, .5, .5))]
        t += (1 + .12 * i) / rate
    y += [(-12 + 12 * stop, t, struck(rng, 'board', 185 / size, .7)), (-15 + 12 * stop, t + .003, struck(rng, 'metal', 640 / size, .5, .09))]
    return place(stack(*y), pan)


def belt(rng, dur=4, speed=1.0, size=1.0, pan=0):
    """A conveyor: the motor hums as a blurred tone, rollers click each in its own time, the seam of the belt flaps past."""
    n, y = samples(dur), []
    y += [(-4, 0, band(rng, n, 98 * speed, .10, 4096) * wander(rng, n, 2, 1)), (-7, 0, band(rng, n, 340 / size, .8) * wander(rng, n, 9, 2)), (-15, 0, band(rng, n, 1900, .9) * wander(rng, n, 13, 3))]
    for _ in range(6):
        every, t, pitch, level = rng.uniform(.17, .34) / speed, rng.uniform(0, .3), rng.uniform(420, 900) / size, rng.normal(-7, 2)
        while t < dur - .02:
            y.append((level + rng.normal(0, 1.5), t, struck(rng, 'metal', pitch, .4, .05)))
            t += every * rng.uniform(.97, 1.03)
    t = rng.uniform(.4, 1.2)
    while t < dur - .1:
        y.append((-5, t, burst(rng, samples(.09), 480, .9, .012)))
        t += 1.9 / speed
    return place(stack(*y)[:n], pan)


def roll(rng, dur=1.0, peak=.4, size=1.0, on='wood', pan=0):
    """Something round and heavy rolls: a rumble that turns with it, every turn a bump."""
    n = samples(dur)
    v = bell(n, peak, .7)
    turn = np.cumsum(v) / SR * 4.4 / size
    y = [(0, 0, band(rng, n, 165 / size ** .5 * (.7 + .5 * v), .7, 2048) * v * (1 + .45 * np.cos(TAU * turn))), (-5, 0, grains(rng, n, 330 * v, 300 / size ** .5, 1700 / size ** .5, .0028, .8) * v),
         (-15, 0, band(rng, n, 2100, .8) * v ** 1.5)]
    for k in range(1, int(turn[-1]) + 1):
        at = np.searchsorted(turn, k)
        y.append((-5 + 6 * v[min(at, n - 1)] - 6, at / SR, struck(rng, on, 300 / size ** .5, .5, .7)))
    return place(stack(*y)[:n], pan, v)


def lift(rng, dur=1.4, peak=.8, low=130, high=420, pan=0):
    """A glass lift races past: the drive whirrs up with the speed, the car ticks over the joints of its rails."""
    n = samples(dur)
    v = bell(n, peak, .8)
    f = low * (high / low) ** v
    return place(stack((0, 0, band(rng, n, f, .07, 2048) * v), (-6, 0, band(rng, n, 1.5 * f, .07, 2048) * v), (-2, 0, band(rng, n, 2.2 * f, .9) * v ** 1.6 * wander(rng, n, 16, 2)),
                       (-8, 0, rung(grains(rng, n, 26 * v, 700, 2200, .001, .5), struck(rng, 'metal', 900, .5, .04))), (-15, 0, band(rng, n, 3400, .8) * v ** 2)), pan, v)


def tube(rng, dur=.9, tries=3, pan=0):
    """A glowing tube is switched on: it tinks, flickers `tries` times, then it hums, thin and dry."""
    n = samples(dur)
    on, t, y = np.zeros(n), 0.0, []
    for i in range(tries):
        i0, m = int(t * SR), samples(rng.uniform(.018, .05))
        on[i0:i0 + m] = 1
        y.append((-3 * (i > 0) - 3, t, struck(rng, 'glass', rng.uniform(2300, 3100), .6, .07)))
        t += m / SR + rng.uniform(.03, .07)
    on[int(t * SR):] = 1
    y += [(-2, t, struck(rng, 'glass', 2500, .6, .10)), (-6, t, struck(rng, 'metal', 900, .4, .05))]
    v = np.convolve(on, np.ones(96) / 96, 'same') * curve(n, (0, 1), (t + .05, 1), (max(t + .1, dur - .3), .45), (dur, 0))
    x = pulses(rng, n, 100, 60) * v
    return place(stack((-5, 0, x - soft(x, 700)), (-20, 0, band(rng, n, 3800, .8) * v), *y)[:n], pan)


def snapshot(rng, size=1.0, pan=0):
    """A press camera: mirror, curtain, and the bulb goes off with a puff."""
    return place(stack((-3, 0, struck(rng, 'metal', 1700 / size, .6, .04)), (0, .004, struck(rng, 'board', 390 / size, .7)), (-6, .046, struck(rng, 'metal', 2300 / size, .5, .04)),
                       (-6, .048, struck(rng, 'board', 520 / size, .5)), (-6, .006, burst(rng, samples(.2), 4200, 1.0, .028)), (-9, .006, burst(rng, samples(.2), 380, .8, .02))), pan)


def brass(rng, dur=1.6, peak=.6, note='G#3', pan=0):
    """A brass horn is blown: the lips search for the tone and never hold it quite still, it gets brighter the harder they blow, breath rushes with every push of the lips."""
    n = samples(dur)
    t, v = np.arange(n) / SR, bell(n, peak, .5)
    turn = TAU * hz(note) * np.cumsum(1 - .07 * np.exp(-t / .045) + .025 * np.log(wander(rng, n, 7, 1)) + .006 * np.sin(TAU * 5.2 * t) * np.clip((t - .4) / .3, 0, 1)) / SR
    tone = sum(np.sin(k * turn + rng.uniform(0, 6)) * v ** (1 + .22 * k) * .86 ** k / (1 + (k * hz(note) / 2600) ** 4) * wander(rng, n, 8, .5 + .15 * k) for k in range(1, 15))
    breath = band(rng, n, 1500 * (.7 + .5 * v), .9, 512) * (.25 + np.clip(np.sin(turn), 0, 1)) * v ** .7 * wander(rng, n, 25, 3)
    return place(stack((0, 0, tone * wander(rng, n, 9, .8)), (-14, 0, breath), (-10, 0, burst(rng, samples(.1), 700, .9, .02))), pan)


varied = varied_from(globals())
