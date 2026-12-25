"""Instruments of stations 1 and 2a (s1.json, s2a.json): the stone, bells, snow, dough, bread, coins, a carpet, ice, small machines, wings, quiet rooms.

Same rules as synth.py: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start
of a movement whose fastest point (or whose contact, where the text says so) lies `peak` seconds later. Everything is computed, nothing is sampled.
"""
import numpy as np

import synth
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide

ROOM = {     # low air: Hz, dB · air of the room: Hz, dB · hiss: Hz, dB · hum of a machine: Hz, dB · small noises: per second, from Hz, to Hz, dB
    'paper': ((110, 0), (420, -7), (3000, -25), None, (.8, 900, 3200, -20)),          # a page under a lamp
    'street': ((85, 0), (300, -5), (1500, -20), None, (.5, 300, 900, -21)),           # a small street in the evening
    'bakery': ((95, 0), (560, -7), (2600, -20), ('G2', -7), (4, 700, 2600, -15)),     # the oven draws, its tin ticks
    'shop': ((90, -3), (380, -9), (3000, -25), ('G2', 0), None),                      # closed for the night, a refrigerator runs
    'cellar': ((62, 0), (230, -5), (1900, -21), ('E2', -5), (1.6, 1500, 4200, -17)),  # the stone cutter's bench
    'office': ((105, 0), (520, -8), (3600, -21), None, (1.0, 500, 1700, -19)),        # wood, a radiator
    'archive': ((75, 0), (260, -4), (2200, -26), None, (.7, 350, 1300, -17)),         # long shelves, dust
    'town': ((70, 0), (210, -4), (900, -19), None, None),                             # roofs from far above
}


def soft(x, corner):
    """Distance or cloth in between: the highs above `corner` Hz fall away gently."""
    f = np.fft.rfftfreq(2 * len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, 2 * len(x)) / (1 + (f / corner) ** 2), 2 * len(x))[:len(x)]


def varied_from(kit):
    """The instrument `varied` of a kit: one of its sounds (`of`) for a row of blows, every one a little off in pitch, length and colour, as no two blows on the same thing
    ever sound alike. by = how far, in octaves."""
    def varied(rng, of, by=.07, pan=0, **given):
        x = (kit.get(of) or getattr(synth, of))(rng, pan=pan, **given)
        speed = 2 ** np.clip(rng.normal(0, by), -2 * by, 2 * by)
        at = np.arange(int((len(x) - 1) / speed)) * speed + 1
        i = at.astype(int)
        x, u = np.pad(x, ((0, 4), (0, 0))), (at - i)[:, None]
        a, b, c, d = (x[i + k] for k in (-1, 0, 1, 2))
        y = np.r_[x[:1], b + .5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a)))]
        f = np.maximum(np.fft.rfftfreq(2 * len(y), 1 / SR), 20)
        tilt = 10 ** (np.clip(rng.normal(0, 55 * by), -110 * by, 110 * by) * np.tanh(np.log2(f / 1500) / 2) / 20)
        return np.fft.irfft(np.fft.rfft(y, 2 * len(y), axis=0) * tilt[:, None], 2 * len(y), axis=0)[:len(y)]
    return varied


def carry(x, pan, v):
    """Place a sound that moves with speed v; what rings on after the movement stays where it ended."""
    return place(x, pan, np.pad(v, (0, max(0, len(x) - len(v))))[:len(x)])


def on_path(v, count):
    """Moments (s) at which something that runs with speed v has done 1/count, 2/count … of its way."""
    way = np.cumsum(v)
    return np.searchsorted(way / way[-1], (np.arange(count) + .5) / count) / SR


# ── rooms ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def room(rng, dur=4, kind='office'):
    """The quiet of a room: air that hardly moves, a machine far back, now and then something small settles."""
    low, mid, high, hum, small = ROOM[kind]
    n = samples(dur)

    def ear():
        layers = [(low[1], 0, band(rng, n, low[0], .7, 4096) * wander(rng, n, .7, 1.6)), (mid[1], 0, band(rng, n, mid[0], .8) * wander(rng, n, .9, 2)),
                  (high[1], 0, band(rng, n, high[0], .9) * wander(rng, n, .6, 2))]
        if hum:
            layers.append((hum[1], 0, sum(band(rng, n, k * hz(hum[0]), .018, 16384) * a for k, a in ((1, 1), (2, .5), (3, .22), (5, .08))) * wander(rng, n, .5, .8)))
        if small:
            layers.append((small[3], 0, grains(rng, n, small[0], small[1], small[2], .0035, .9)))
        return stack(*layers)
    return wide(ear)


# ── the stone, bells, glass ──────────────────────────────────────────────────────────────────────────────────────────────
def gem(rng, pitch='B3', size=1.0, seat=.5, ring=1.0, pan=0):
    """The stone comes to lie: weight, a low glassy body that is dark at once like ice, and the claws of a setting that close on it. seat 0 = on wood or paper."""
    f, n = hz(pitch), samples(.45 + .75 * ring)
    body = modes(rng, n, f * np.array([1, 1.503, 2.33, 3.18, 4.27, 6.2, 8.9]), ring * np.array([.55, .40, .34, .24, .17, .10, .06]), [1, .75, .8, .6, .5, .34, .2], .0009)
    claws = [(-18 + 10 * seat - 2 * i, .010 + .013 * i + rng.uniform(0, .006), struck(rng, 'metal', rng.uniform(1700, 3000), .35, .045)) for i in range(4 if seat else 0)]
    return place(stack((0, 0, body), (-9 + 5 * size, 0, burst(rng, n, 140 / size ** .5, .7, .020 + .018 * size)), (-12, 0, struck(rng, 'stone', 1.9 * f, .35)),
                       (-13, 0, burst(rng, n, 2600, .9, .003)), *claws), pan)


def bronze(rng, note='C5', strikes=((0, 0),), ring=1.0, hard=.5, far=.5, pan=0):
    """A cast bell: hum, prime, minor third, fifth and octave, each a hair split so that it beats; strikes = (second, dB). far 0 .. 1: water and wind take the highs."""
    r = np.array([.5, 1, 1.189, 1.5, 2.0, 2.51, 3.01, 4.17, 5.43])
    t60, amp = ring * np.array([3.4, 2.4, 1.9, 1.3, 1.15, .6, .45, .28, .18]), np.array([.55, .9, .7, .38, .8, .3, .32, .22, .14]) * (.6 + .8 * hard) ** np.arange(9)
    layers = []
    for at, level in strikes:
        n = samples(1.3 * t60[0])
        tone = sum(modes(rng, n, hz(note) * r * (1 + d), t60, amp, .0008) for d in (-.0007, .0009))
        layers.append((level, at, soft(stack((0, 0, tone), (-17 + 8 * hard, 0, burst(rng, n, 3400, 1.0, .003))), 9000 - 6500 * far)))
    return place(stack(*layers), pan)


def frost(rng, dur=1.0, peak=.6, size=1.0, pan=0):
    """Ice grows over a pane: needles tick, tiny and many, some of them sing for a moment, now and then the sheet cracks deeper down."""
    n = samples(dur)
    v = bell(n, peak, .7)
    y = [(0, 0, grains(rng, n, 330 * v * wander(rng, n, 9, 5), 3600, 11500, .0009, 1.1)), (-13, 0, band(rng, n, 6800, .6) * v ** 1.5 * wander(rng, n, 30, 5))]
    for t in np.flatnonzero(rng.random(n) < 26 * v / SR) / SR:
        y.append((rng.normal(-9, 4), t, struck(rng, 'glass', rng.uniform(1700, 4200), .4, .10)))
    for t in np.sort(rng.uniform(.25 * dur, .9 * dur, 2)):
        y.append((rng.normal(-7, 2), t, struck(rng, 'glass', rng.uniform(420, 800) / size, .5, .07)))
    return place(stack(*y), pan)


def globe(rng, dur=1.1, rate=4.2, pan=0):
    """A snow globe is shaken: the water runs to and fro in the glass ball, two slaps a turn, weaker and weaker, the flakes hiss in it."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .02) * np.exp(-2.2 * t / dur) * np.minimum(1, 8 * (1 - t / dur))
    swing = np.abs(np.sin(TAU * rate * t)) ** 1.5
    slaps = [(-6 - 3.2 * i, (i + .5) / (2 * rate), struck(rng, 'glass', rng.uniform(700, 820), .25, .12)) for i in range(int(2 * rate * dur * .7))]
    return place(stack((0, 0, band(rng, n, 620 + 500 * swing, .55, 512) * swing * v * wander(rng, n, 19, 3)), (-4, 0, drops(rng, n, 85 * v * (.3 + swing), 700, 2600, .014)),
                       (-15, 0, grains(rng, n, 1500 * v, 4500, 11000, .0004, .6)), *slaps), pan)


def drip(rng, pitch=900, size=1.0, pan=0):
    """One drop falls into still water: a tick, then the bubble it has pulled under rings and climbs, one or two small ones after it."""
    n = samples(.45)
    t = np.arange(n) / SR
    y = [(-9, 0, burst(rng, n, 3200, 1.0, .0025))]
    for level, at, f in ((0, .016, pitch), (-11, .105, 1.55 * pitch), (-16, .17, 1.9 * pitch)):
        k = n - samples(at)
        y.append((level, at, np.sin(TAU * f / size ** .5 * (t[:k] + 1.3 * t[:k] ** 2)) * fall(k, .026 * size) * np.minimum(1, t[:k] / .003)))
    return place(stack(*y), pan)


def breath(rng, dur=1.1, peak=.35, pan=0):
    """Somebody breathes on cold glass: an open throat, no voice, close by."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 620 - 120 * np.arange(n) / n, .32) * v * wander(rng, n, 13, 2)), (-3, 0, band(rng, n, 1350, .28) * v ** 1.2 * wander(rng, n, 17, 2)),
                       (-10, 0, band(rng, n, 2900, .5) * v ** 1.6), (-12, 0, band(rng, n, 190, .7) * v)), pan)


# ── on the ground ────────────────────────────────────────────────────────────────────────────────────────────────────────
def snow(rng, weight=1.0, pan=0):
    """A boot in fresh snow: it sinks in, crystals break by the thousand, the crunch tightens and climbs until the snow holds."""
    n = samples(.34)
    sink = curve(n, (0, .25), (.025, .8), (.075, .55), (.135, 1), (.215, .22), (.34, 0))
    return place(stack((0, 0, grains(rng, n, 2600 * sink * wander(rng, n, 45, 4), 900, 4800, .0009, .9) * sink), (-5, 0, grains(rng, n, 3600 * sink, 3500, 9500, .0004, .7) * sink),
                       (-6, 0, band(rng, n, curve(n, (0, 700), (.14, 1500), (.34, 1900)), .4, 512) * sink * wander(rng, n, 95, 6)), (-7 + 4 * weight, 0, burst(rng, n, 120, .7, .035))), pan)


def roll(rng, dur=1.0, peak=.4, of='wood', pitch=180, turns=3.0, rough=.4, pan=0):
    """Something round runs over a table or a floor: the board hums, every turn knocks where it is not quite round, crumbs crack under it."""
    n = samples(dur)
    v = bell(n, peak, .6)
    way = np.cumsum(v) / np.sum(v) * turns
    wobble = 1 + .5 * np.sin(TAU * way + rng.uniform(0, TAU))
    y = [(0, 0, band(rng, n, pitch * (.55 + .45 * v), .55, 2048) * v ** 1.2 * wobble), (-9, 0, band(rng, n, 3.6 * pitch * (.6 + .5 * v), .7) * v ** 1.6 * wander(rng, n, 24, 4)),
         (-22 + 18 * rough, 0, grains(rng, n, 260 * v * wobble, 900, 5200, .0010, 1.1))]
    for t in np.searchsorted(way, np.arange(.35, turns, .5)) / SR:
        if t < dur - .01:
            y.append((-10 + 8 * v[int(t * SR)] + rng.normal(0, 2), t, struck(rng, of, pitch * rng.uniform(1.5, 2.1), .35, .5)))
    return carry(stack(*y), pan, v)


def rug(rng, dur=1.0, peak=.4, size=1.0, flop=.6, pan=0):
    """A carpet runs out over the boards: a soft heavy roll, its pile brushes the floor, at the end the loose edge flops down."""
    n = samples(dur + .25)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .7)
    lay = .93 * dur
    return carry(stack((-3, 0, band(rng, n, 88 / size ** .5, .6, 4096) * v * wander(rng, n, 9, 3)), (0, 0, band(rng, n, 290 * (.7 + .5 * v), .8) * v ** 1.3 * wander(rng, n, 13, 4)),
                       (-8, 0, band(rng, n, 1700, .9) * v ** 1.6 * wander(rng, n, 21, 4)), (-17, 0, grains(rng, n, 500 * v, 1200, 5200, .0006, .8)),
                       (-14 + 14 * flop, lay, burst(rng, samples(.3), 170 / size ** .5, .8, .035)), (-19 + 14 * flop, lay + .004, burst(rng, samples(.3), 900, 1.0, .014))), pan, v)


def dime(rng, pitch=4700, hops=3, gap=.085, pan=0):
    """A small coin drops on wood: a hard bright tick that hardly rings, hops that come closer and closer, then it lies."""
    y, t, level = [], 0.0, 0.0
    for i in range(hops + 1):
        f = pitch * rng.uniform(.985, 1.015)
        y += [(level, t, modes(rng, samples(.22), f * np.array([1, 1.41, 1.86, 2.33]), [.16, .10, .07, .05], [1, .6, .5, .3], .0002)), (level - 7, t, struck(rng, 'wood', rng.uniform(760, 980), .6, .5)),
              (level - 9, t, burst(rng, samples(.05), 5200, .9, .0012))]
        t += gap * .62 ** i * rng.uniform(.9, 1.1)
        level -= rng.uniform(4, 6.5)
    return place(stack(*y), pan)


# ── bread and dough ──────────────────────────────────────────────────────────────────────────────────────────────────────
def dough(rng, dur=.55, peak=.18, sticky=.4, pan=0):
    """Hands push dough over a floured board: a soft heavy body, the skin sticks and lets go, flour rubs, the table takes the weight."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 105, .6, 2048) * v), (-4, 0, band(rng, n, 330 * (.7 + .6 * v), .8) * v ** 1.4 * wander(rng, n, 16, 4)),
                       (-15 + 10 * sticky, 0, grains(rng, n, 95 * v * wander(rng, n, 14, 5), 320, 1500, .0040, .8)), (-14, 0, grains(rng, n, 1500 * v ** 2, 2400, 7500, .0004, .7)),
                       (-9, peak, struck(rng, 'board', 92, .2))), pan)


def bite(rng, size=1.0, pan=0):
    """The shoebox snaps shut on a loaf: lid and edge clap, the crust breaks in three cracks, crumbs rain down."""
    n, crust = samples(.75), []
    for i, t in enumerate((0, .026, .064)):
        m = samples(.11)
        crust.append((-1 - 3 * i, t * rng.uniform(.8, 1.2), grains(rng, m, 2400 * fall(m, .030), 900, 5200, .0013, 1.1)))
    rain = curve(n, (0, 0), (.09, 1), (.30, .35), (.75, 0))
    return place(stack((0, 0, struck(rng, 'board', 165 / size, .7)), (-3, 0, burst(rng, n, 620 / size ** .5, .9, .014)), (-4, 0, burst(rng, n, 135, .7, .030 * size)), *crust,
                       (-17, 0, grains(rng, n, 130 * rain, 1800, 7000, .0011, .9))), pan)


def cut(rng, size=1.0, pan=0):
    """A knife goes through a loaf: the crust gives way under the blade, the crumb is silent, the blade knocks on the board 0.12 s after the start."""
    n = samples(.16)
    v = curve(n, (0, .2), (.025, 1), (.06, .4), (.10, .7), (.16, 0))
    return place(stack((0, 0, grains(rng, n, 1900 * v * wander(rng, n, 40, 4), 900, 5600, .0011, 1.0) * v), (-6, 0, band(rng, n, 1500, .8, 512) * v * wander(rng, n, 60, 4)),
                       (-3, .12, struck(rng, 'wood', 310 / size, .5, .7)), (-7, .12, burst(rng, samples(.2), 125, .7, .025)), (-14, .12, struck(rng, 'metal', 2100, .4, .10))), pan)


def slide(rng, dur=.8, peak=.32, size=1.0, pan=0):
    """A full cardboard box, a lid or a book is pushed: the bottom rubs, catches and lets go, the hollow inside hums along, it stops with a soft knock."""
    n = samples(dur + .16)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .7)
    grip = np.clip(wander(rng, n, 34, 7), .15, 3)
    return carry(stack((0, 0, band(rng, n, 720 / size ** .5 * (.75 + .5 * v), .85) * v ** 1.2 * grip), (-3, 0, band(rng, n, 190 / size ** .5, .30, 2048) * v * wander(rng, n, 19, 4)),
                       (-13, 0, grains(rng, n, 650 * v * grip, 1600, 5200, .0007, .8)), (-8 + 3 * size, .9 * dur, struck(rng, 'board', 165 / size, .3))), pan, v)


# ── hands and small machines ─────────────────────────────────────────────────────────────────────────────────────────────
def snip(rng, size=1.0, peak=.13, pan=0):
    """Scissors close once: blade rubs along blade, quicker and higher, the paper parts in front of it, the grips meet at `peak`."""
    n = samples(peak)
    u = np.arange(n) / n
    v = (.2 + .8 * u ** 1.5) * np.minimum(1, 14 * (1 - u))
    return place(stack((-4, 0, band(rng, n, 3300 + 2300 * u, .35, 512) * v * wander(rng, n, 90, 4)), (-5, 0, grains(rng, n, 2600 * v, 2600, 9500, .0004, .9) * v), (-13, 0, band(rng, n, 700, .7) * v),
                       (0, peak, struck(rng, 'metal', 1850 / size, .6, .06)), (-3, peak + .004, struck(rng, 'metal', 1130 / size, .4, .07)), (-8, peak + .003, struck(rng, 'wood', 520 / size, .4, .5))), pan)


def buzz(rng, note='D#3', pulses=((0, .32), (.46, .30)), loose=.6, pan=0):
    """A phone calls without a tone: a small motor turns its weight, the table top hums with it, what lies there rattles once a turn."""
    y = []
    for at, dur in pulses:
        n = samples(dur + .09)
        v = curve(n, (0, 0), (.055, 1), (dur, .95), (dur + .09, 0))
        turn = np.cumsum(hz(note) * (.72 + .28 * np.minimum(1, v * 1.15)) * (1 + .006 * np.sin(TAU * 9 * np.arange(n) / SR))) / SR
        hum = sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, 1), (2, .62), (3, .30), (4, .22), (5, .12), (7, .07), (9, .04)))
        beat = np.clip(np.cos(TAU * turn), 0, 1) ** 12
        y += [(0, at, hum * v ** 1.3), (-15 + 9 * loose, at, grains(rng, n, 5200 * beat * v, 900, 5200, .0010, 1.0)), (-14, at, band(rng, n, 820, .7) * v * (.4 + beat) * wander(rng, n, 25, 3))]
    return place(stack(*y), pan)


def crank(rng, pan=0):
    """An adding machine: the crank comes down over its ratchet, the type strikes the roll 0.15 s after the start, the spring takes the crank back, the paper moves up."""
    y = [(-9 + .5 * i, .012 + .115 * (i / 8) ** .8, struck(rng, 'metal', rng.uniform(1300, 1750), .4, .04)) for i in range(8)]
    y += [(0, .15, struck(rng, 'board', 210, .7)), (-2, .152, struck(rng, 'metal', 720, .6, .09)), (-6, .158, burst(rng, samples(.05), 2300, .9, .004)), (-11, .15, burst(rng, samples(.2), 130, .7, .03))]
    y += [(-13 + rng.normal(0, 1), .22 + .020 * i, struck(rng, 'metal', rng.uniform(1700, 2300), .3, .03)) for i in range(8)]
    n = samples(.40)
    v = bell(n, .12, .8)
    return place(stack(*y, (-5, .385, struck(rng, 'metal', 980, .5, .08)), (-6, .385, struck(rng, 'wood', 330, .5)),
                       (-11, .16, grains(rng, n, 1300 * v, 2200, 8500, .0004)), (-16, .16, band(rng, n, 900, .8) * v)), pan)


def rings(rng, dur=.7, peak=.35, count=9, pan=0):
    """A curtain is drawn: ring after ring runs along the rod, the cloth follows."""
    n = samples(dur)
    v = bell(n, peak, .7)
    y = [(0, 0, band(rng, n, 520 * (1 + .6 * v), .9) * v ** 1.2 * wander(rng, n, 15, 5)), (-8, 0, band(rng, n, 2400, .9) * v ** 1.6 * wander(rng, n, 25, 5)), (-12, 0, band(rng, n, 1250, .3) * v ** 1.4 * wander(rng, n, 40, 4))]
    for t in on_path(v, count):
        y += [(rng.normal(-4, 2), t, struck(rng, 'metal', rng.uniform(1500, 2500), .45, .05)), (rng.normal(-11, 2), t + rng.uniform(.01, .03), struck(rng, 'metal', rng.uniform(2300, 3300), .35, .04))]
    return carry(stack(*y), pan, v)


def shutters(rng, hit=.27, pitch=135, pan=0):
    """The two wings of a window shutter fly open: the hinge squeaks, `hit` seconds later both bang on the wall, spring off and come back twice, more quietly."""
    n = samples(hit + .8)
    u = np.clip(np.arange(n) / SR / hit, 0, 1)
    swing = np.where(u < 1, u ** 1.2, 0) * np.minimum(1, 20 * (1 - u) + (u >= 1))
    y = [(-13, 0, band(rng, n, 260 + 420 * u, .8) * swing), (-15, .02, modes(rng, samples(.16), np.array([910, 1830, 2760]) * rng.uniform(.9, 1.1), [.10, .08, .05], [1, .7, .4], .03))]
    for level, t in ((0, hit), (-4, hit + .017), (-12, hit + .263), (-20, hit + .526)):
        y += [(level, t, struck(rng, 'board', pitch * rng.uniform(.95, 1.08), .75)), (level - 2, t, burst(rng, samples(.25), 125, .7, .030)), (level - 7, t, burst(rng, samples(.1), 1300, 1.0, .006)),
              (level - 13, t + .012, struck(rng, 'metal', rng.uniform(1300, 1900), .4, .06))]
    return place(stack(*y), pan)


def van(rng, dur=1.6, peak=.7, beat=29, pan=0):
    """A delivery van goes by: four small cylinders, tyres on the street, it is deeper once it has passed."""
    n = samples(dur)
    v, t = bell(n, peak, .7), np.arange(n) / SR
    turn = np.cumsum(beat * (1.04 - .09 / (1 + np.exp(-(t - peak) * 9))) * (1 + .01 * rng.standard_normal(1))) / SR
    stroke = np.clip(np.cos(TAU * turn), 0, 1) ** 3 + .6 * np.clip(np.cos(TAU * turn + 2.6), 0, 1) ** 3
    return place(stack((0, 0, band(rng, n, 82, .6, 4096) * (.25 + stroke) * v), (-3, 0, band(rng, n, 230, .7) * (.35 + stroke) * v), (-7, 0, band(rng, n, 900 * (.7 + .5 * v), .8) * v ** 1.8 * wander(rng, n, 17, 2)),
                       (-17, 0, band(rng, n, 2900, .8) * v ** 2.4)), pan, v)


def flutter(rng, dur=.9, rate=11, birds=3, pan=0):
    """Birds take off: every stroke slaps the air, feathers hiss after it, a flock is never in step; they are soon away."""
    n = samples(dur)
    y = np.zeros(n)
    away = curve(n, (0, .5), (.12 * dur, 1), (.5 * dur, .55), (dur, 0))
    for _ in range(birds):
        t, own = rng.uniform(0, .16) if birds > 1 else .0, rate * rng.uniform(.85, 1.2)
        while t < dur - .03:
            m = samples(.046 * 11 / rate * rng.uniform(.8, 1.2))
            i = int(t * SR)
            slap = burst(rng, m, rng.uniform(420, 700), .7, .011) + .5 * band(rng, m, rng.uniform(1900, 3100), .7, 256) * np.hanning(m) * .12
            y[i:i + m] += (rng.uniform(.6, 1.2) * slap)[:n - i]
            t += rng.uniform(.9, 1.12) / own
    return place(y * away, pan, away)


varied = varied_from(globals())
