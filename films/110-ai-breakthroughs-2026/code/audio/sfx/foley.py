"""Instruments that were built for the parts of film 113, here in one place and under one name each (synth.py holds the building blocks and the first set).

Same rules as synth.py: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start of a movement whose
fastest point (or whose contact, where the text says so) lies `peak` seconds later. Everything is computed, nothing is sampled.
"""
import numpy as np

from synth import SR, TAU, band, bell, burst, curve, db, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide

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
VOWELS = np.array([(760, 1250, 2550), (560, 1750, 2500), (320, 2250, 2950), (480, 880, 2450), (340, 760, 2300), (520, 1450, 2450)], float)      # a e i o u and a mumble
RAIN = {     # what it falls on: colour of the far drops in Hz, their level in dB · near drops from, to in Hz, how long each rings in s, how many per second
    'street': (5200, -2, 700, 3200, .0022, 150), 'glass': (6400, -11, 1300, 4200, .0040, 60),
    'roof': (3300, -7, 420, 1700, .0045, 110), 'cloth': (2600, -10, 260, 1000, .0036, 90),
}
BREAKS = {   # what gives way: its body in synth.MATERIAL · lowest and highest piece in Hz · how long a piece rings
    'stone': ('stone', 230, 1300, .8), 'ice': ('glass', 380, 2300, .10), 'wood': ('wood', 210, 1200, .7),
}


# ── from kit_s1.py ────────────────────────────────────────────────────────────────────────────────────────────────────
def soft(x, corner):
    """Distance or cloth in between: the highs above `corner` Hz fall away gently."""
    f = np.fft.rfftfreq(2 * len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, 2 * len(x)) / (1 + (f / corner) ** 2), 2 * len(x))[:len(x)]


def carry(x, pan, v):
    """Place a sound that moves with speed v; what rings on after the movement stays where it ended."""
    return place(x, pan, np.pad(v, (0, max(0, len(x) - len(v))))[:len(x)])


def on_path(v, count):
    """Moments (s) at which something that runs with speed v has done 1/count, 2/count … of its way."""
    way = np.cumsum(v)
    return np.searchsorted(way / way[-1], (np.arange(count) + .5) / count) / SR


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
    pitch = hz(pitch)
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


def bite(rng, size=1.0, pan=0):
    """The shoebox snaps shut on a loaf: lid and edge clap, the crust breaks in three cracks, crumbs rain down."""
    n, crust = samples(.75), []
    for i, t in enumerate((0, .026, .064)):
        m = samples(.11)
        crust.append((-1 - 3 * i, t * rng.uniform(.8, 1.2), grains(rng, m, 2400 * fall(m, .030), 900, 5200, .0013, 1.1)))
    rain = curve(n, (0, 0), (.09, 1), (.30, .35), (.75, 0))
    return place(stack((0, 0, struck(rng, 'board', 165 / size, .7)), (-3, 0, burst(rng, n, 620 / size ** .5, .9, .014)), (-4, 0, burst(rng, n, 135, .7, .030 * size)), *crust,
                       (-17, 0, grains(rng, n, 130 * rain, 1800, 7000, .0011, .9))), pan)


def slide(rng, dur=.8, peak=.32, size=1.0, pan=0):
    """A full cardboard box, a lid or a book is pushed: the bottom rubs, catches and lets go, the hollow inside hums along, it stops with a soft knock."""
    n = samples(dur + .16)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .7)
    grip = np.clip(wander(rng, n, 34, 7), .15, 3)
    return carry(stack((0, 0, band(rng, n, 720 / size ** .5 * (.75 + .5 * v), .85) * v ** 1.2 * grip), (-3, 0, band(rng, n, 190 / size ** .5, .30, 2048) * v * wander(rng, n, 19, 4)),
                       (-13, 0, grains(rng, n, 650 * v * grip, 1600, 5200, .0007, .8)), (-8 + 3 * size, .9 * dur, struck(rng, 'board', 165 / size, .3))), pan, v)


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


def rings(rng, dur=.7, peak=.35, count=9, pan=0):
    """A curtain is drawn: ring after ring runs along the rod, the cloth follows."""
    n = samples(dur)
    v = bell(n, peak, .7)
    y = [(0, 0, band(rng, n, 520 * (1 + .6 * v), .9) * v ** 1.2 * wander(rng, n, 15, 5)), (-8, 0, band(rng, n, 2400, .9) * v ** 1.6 * wander(rng, n, 25, 5)), (-12, 0, band(rng, n, 1250, .3) * v ** 1.4 * wander(rng, n, 40, 4))]
    for t in on_path(v, count):
        y += [(rng.normal(-4, 2), t, struck(rng, 'metal', rng.uniform(1500, 2500), .45, .05)), (rng.normal(-11, 2), t + rng.uniform(.01, .03), struck(rng, 'metal', rng.uniform(2300, 3300), .35, .04))]
    return carry(stack(*y), pan, v)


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



# ── from kit_s2.py ────────────────────────────────────────────────────────────────────────────────────────────────────
def rung(x, body):
    """A body that is set ringing by x (convolution)."""
    n = len(x) + len(body)
    return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(body, n), n)[:len(x)]


def pulses(rng, n, pitch, sharp=10.0):
    """Regular pushes (vocal cords, a motor, a fly's wings): pitch in Hz, number or curve; sharp = how many overtones."""
    turn = np.cumsum(np.broadcast_to(pitch, n)) / SR + rng.random()
    x = np.exp(sharp * (np.cos(TAU * turn) - 1))
    return x - x.mean()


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


def fizz(rng, dur=2.0, peak=.4, pan=0):
    """Something dissolves: thousands of tiny bubbles come up and burst."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, drops(rng, n, 260 * v, 1500, 6000, .0045, .25, .7)), (-5, 0, grains(rng, n, 1500 * v, 3500, 10000, .00025, .8) * v),
                       (-11, 0, band(rng, n, 5200, .7) * v * wander(rng, n, 14, 2)), (-9, 0, drops(rng, n, 9 * v, 320, 900, .025))), pan, v)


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


def pump(rng, dur=.5, size=1.0, pan=0):
    """A foot pump: leather gives, air is pressed through the hose, the valve drops."""
    n = samples(dur)
    v = bell(n, .30 * dur, .8)
    return place(stack((-3, 0, burst(rng, samples(.3), 120 / size, .7, .035)), (0, 0, band(rng, n, (700 + 500 * v) / size, .45) * v ** 1.3 * wander(rng, n, 17, 1.5)),
                       (-9, 0, band(rng, n, 3000, .7) * v ** 2), (-14, 0, grains(rng, n, 160 * v, 260, 1100, .004, .9)), (-9, .86 * dur, struck(rng, 'wood', 330 / size, .4, .6))), pan, v)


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


def boulder(rng, dur=1.0, peak=.4, size=1.0, on='wood', pan=0):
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


def lift(rng, dur=1.4, peak=.8, low=130, high=420, pan=0):
    """A glass lift races past: the drive whirrs up with the speed, the car ticks over the joints of its rails."""
    n = samples(dur)
    v = bell(n, peak, .8)
    f = low * (high / low) ** v
    return place(stack((0, 0, band(rng, n, f, .07, 2048) * v), (-6, 0, band(rng, n, 1.5 * f, .07, 2048) * v), (-2, 0, band(rng, n, 2.2 * f, .9) * v ** 1.6 * wander(rng, n, 16, 2)),
                       (-8, 0, rung(grains(rng, n, 26 * v, 700, 2200, .001, .5), struck(rng, 'metal', 900, .5, .04))), (-15, 0, band(rng, n, 3400, .8) * v ** 2)), pan, v)



# ── from kit_s3.py ────────────────────────────────────────────────────────────────────────────────────────────────────
def rain(rng, dur=4, on='street', strength=.5):
    """Rain around us: the hiss of all the far drops, the near ones tap on what they hit."""
    hiss, far, low, high, ring, near = RAIN[on]
    n = samples(dur)
    return wide(lambda: soft(stack((far, 0, band(rng, n, hiss, 1.0) * wander(rng, n, 2.2, 1.5)), (far - 9, 0, band(rng, n, 950, .9) * wander(rng, n, 2, 2)),
                                   (0, 0, grains(rng, n, near * (.4 + 1.2 * strength), low, high, ring, .8)),
                                   (-9, 0, grains(rng, n, 9 * near * (.4 + 1.2 * strength), 2400, 9000, .0004, .8))), 9000), .3)


def gust(rng, dur=1.0, peak=.4, low=150, high=620, howl=.4, snow=0.0, pan=0):
    """A squall hits the house: it leans on the wall, whistles under the eaves, snow hisses along."""
    n = samples(dur)
    v = bell(n, peak)
    return place(stack((0, 0, band(rng, n, low * (high / low) ** v, .85) * v ** 1.7 * wander(rng, n, 11, 3)), (-3, 0, band(rng, n, 85, .7, 4096) * v * wander(rng, n, 7, 3)),
                       (-22 + 16 * howl, 0, band(rng, n, (430 + 420 * v) * wander(rng, n, 3, .8), .09, 4096) * v ** 2.2), (-15, 0, band(rng, n, 2600, .9) * v ** 2.5 * wander(rng, n, 21, 3)),
                       (-60 + 50 * snow, 0, grains(rng, n, 5200 * v, 4200, 11000, .0002, .7) * v)), pan, v)


def leaves(rng, dur=.8, peak=.3, size=1.0, dry=.4, pan=0):
    """Foliage, blossoms, vines: a crowd of soft small slaps with air between them; dry leaves crackle."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(soft(stack((0, 0, grains(rng, n, 750 * v * wander(rng, n, 9, 5), 700 / size, 3600 / size ** .5, .0017, .8) * (.3 + .7 * v)),
                            (-3, 0, band(rng, n, 3300 / size ** .5, .8) * v ** 1.3 * wander(rng, n, 27, 5)), (-16 + 14 * dry, 0, grains(rng, n, 500 * v, 2600, 9500, .0005, 1.2)),
                            (-12, 0, band(rng, n, 330, .7) * v ** 1.5 * wander(rng, n, 12, 4))), 6500 + 5000 * dry), pan, v)


def crack(rng, dur=.5, of='stone', size=1.0, pan=0):
    """Something stiff gives way: a hard snap with weight behind it, then the crack runs on, in smaller and quicker ones. Ice sings after it, high tones first."""
    body, low, high, ring = BREAKS[of]
    n, t = samples(dur + .3), .03
    y = [(0, 0, burst(rng, n, 2300, 1.5, .0045)), (-3, 0, burst(rng, n, 190 / size ** .5, .8, .035 * size)), (-1, 0, struck(rng, body, low / size ** .5, .85, ring))]
    while t < dur:
        k = -5 - 9 * t / dur + rng.normal(0, 3.5)
        y += [(k, t, struck(rng, body, low * (high / low) ** rng.random(), .9, .6 * ring)), (k - 2, t, burst(rng, samples(.05), rng.uniform(1300, 5200), 1.1, .0018)), (k - 5, t, burst(rng, samples(.12), 240, .8, .016))]
        t += rng.exponential(.046 * size ** .5 * (1.15 - t / dur)) + .005
    if of == 'ice':
        s = np.arange(samples(.5)) / SR
        y.append((-8, .002, np.sin(TAU * np.cumsum(420 + 3300 * np.exp(-s / .022)) / SR) * np.exp(-s / .10) * np.minimum(1, s / .002)))
    return place(stack(*y), pan)


def rockfall(rng, dur=2.0, peak=.5, size=1.0, pan=0):
    """Boulders tumble: the slope shakes, every bounce knocks on stone, gravel runs behind."""
    n, t = samples(dur), 0.0
    v = bell(n, peak, .7)
    y = [(0, 0, band(rng, n, 72 / size ** .3, .7, 4096) * v * wander(rng, n, 8, 4)), (-3, 0, band(rng, n, 270 / size ** .3, 1.0) * v * wander(rng, n, 15, 5)),
         (-8, 0, grains(rng, n, 1100 * v, 1100, 6200, .0009, 1.1) * (.4 + .6 * v)), (-7, 0, grains(rng, n, 150 * v, 280, 1300, .0045, 1.0))]
    while t < dur - .05:
        k, own = v[int(t * SR)], size * rng.uniform(.6, 1.6)
        level = -19 + 19 * k + rng.normal(0, 3)
        y += [(level, t, struck(rng, 'stone', rng.uniform(150, 420) / own, .7, 1.5)), (level + 1, t, burst(rng, samples(.25), rng.uniform(85, 150) / own ** .5, .7, .05))]
        t += rng.exponential(1 / (3 + 15 * k)) + .012
    return place(stack(*y)[:n], pan, v)


def shatter(rng, dur=1.4, size=1.0, far=0.0, pan=0):
    """Glass breaks, a pane or a whole bridge: the plate snaps, splinters ring, the rest rains down and clinks away. far 0 .. 1 takes weight and highs."""
    n = samples(dur)
    y = [(0, 0, burst(rng, n, 3600, 1.5, .007)), (-4, 0, burst(rng, n, 230 / size ** .5, .9, .028 * size)), (-4, 0, struck(rng, 'glass', 540 / size ** .5, .9, .22)),
         (-7, 0, grains(rng, n, 1700 * fall(n, .22 * size), 3000, 10500, .0010, 1.1))]
    for t in rng.exponential(.17 * size, int(46 * size)):
        if t < dur - .12:
            y.append((-5 - 17 * t / dur + rng.normal(0, 4), t, struck(rng, 'glass', rng.uniform(1300, 4600), .65, rng.uniform(.10, .32))))
    return place(soft(stack(*y)[:n], 14000 * (1 - .85 * far)) * np.minimum(1, (n - np.arange(n)) / samples(.1)), pan)


def loaf(rng, size=1.0, crust=.5, pan=0):
    """Bread lands on wood or tin: a soft round push, the crust crackles after it. crust 0 = raw dough, it slaps."""
    n = samples(.32)
    return place(stack((0, 0, burst(rng, n, 125 / size ** .5, .6, .032 * size)), (-5, 0, burst(rng, n, 430 / size ** .3, .8, .013)), (-9, 0, struck(rng, 'board', 210 / size ** .5, .15)),
                       (-9 - 9 * crust, 0, burst(rng, n, 1100, .9, .007)), (-34 + 25 * crust, .003, grains(rng, n, 620 * fall(n, .075), 1300, 6200, .0011, 1.2))), pan)


def key(rng, size=1.0, pan=0):
    """One stroke on a typewriter: the lever clacks, the type hits ribbon and platen, the bar falls back."""
    n, hit = samples(.16), .013
    return place(stack((-10, 0, struck(rng, 'wood', 880 / size, .5, .4)), (0, hit, burst(rng, n, 2300 / size ** .5, .9, .004)), (-2, hit, struck(rng, 'board', 310 / size, .8)),
                       (-10, hit, struck(rng, 'metal', 1650 / size, .5, .05)), (-13, .066, struck(rng, 'metal', 820 / size, .35, .06))), pan)


def string(rng, note='D3', dur=1.3, pull=.25, hard=.5, pan=0):
    """A slack cord is pulled tight: fibres rub, then it stands and sounds for a moment. pull = seconds until it stands."""
    n, f, k = samples(pull + dur), hz(note), np.arange(1, 10)
    m = samples(max(pull, .02))
    rub = band(rng, m, 1900, .9, 512) * (np.arange(m) / m) ** 2 * wander(rng, m, 60, 5)
    tone = modes(rng, n, f * k * (1 + .0004 * k * k), .8 * dur / k ** .8, (.45 + .3 * hard) ** (k - 1) * np.abs(np.sin(k * 1.1)) + .02, .0022 - .0015 * hard)
    return place(stack((0, pull, tone), (-13 if pull else -60, 0, rub), (-9, pull, burst(rng, samples(.1), 420, .9, .010)), (-15 + 6 * hard, pull, burst(rng, samples(.05), 2100, .8, .003))), pan)


def drag(rng, dur=.5, peak=.2, pitch=170, grit=.4, pan=0):
    """Something with weight is pushed across a table: it sticks and slips, the board below hums along. pitch = the board, grit = crumbs and rough edges."""
    n = samples(dur)
    v = bell(n, peak, .7)
    slip = wander(rng, n, 58, 5)
    return place(stack((0, 0, band(rng, n, 3.4 * pitch * (.75 + .5 * v), .75) * v * slip), (-3, 0, band(rng, n, pitch, .4, 2048) * v * wander(rng, n, 23, 4)),
                       (-15 + 13 * grit, 0, grains(rng, n, 900 * v, 1300, 6000, .0007, 1.0) * v), (-13, 0, band(rng, n, 2700, .8) * v ** 1.5 * slip)), pan, v)


def coin(rng, dur=1.0, peak=.3, rate=9, size=1.0, spin=0.0, pan=0):
    """A coin rolls over stone: every turn ticks, the rim hisses. spin 1 = it topples round itself, quicker and quicker, until it lies."""
    n, t = samples(dur + .25), .0
    v = bell(samples(dur), peak, .5) if not spin else curve(samples(dur), (0, .8), (.7 * dur, 1), (dur, .55))
    v = np.r_[v, np.zeros(n - len(v))]
    y = [(-9, 0, band(rng, n, 2100 / size ** .5, .7) * v * wander(rng, n, 24, 4)), (-9, 0, band(rng, n, 420 / size, .7) * v * wander(rng, n, 18, 4))]
    while t < dur - .005:
        k = v[int(t * SR)]
        y += [(-5 + 5 * k + rng.normal(0, 1.5), t, struck(rng, 'metal', 2050 / size * rng.uniform(.98, 1.02), .45, .05 + .05 * k)), (-6 + 5 * k, t, struck(rng, 'stone', 760 / size, .5))]
        t += rng.uniform(.92, 1.08) / (rate * (.35 + .65 * k) * (1 + 3.2 * spin * (t / dur) ** 3))
    return place(stack(*y), pan)


def rush(rng, dur=1.0, peak=.4, note='D#3', rattle=.6, pan=0):
    """Pneumatic post: the column of air sings in the pipe, the capsule rattles over the joints."""
    n, t = samples(dur), .02
    v, f = bell(n, peak, .6), hz(note)
    y = [(0, 0, band(rng, n, 420 * (.7 + 1.6 * v), .8) * v ** 1.4 * wander(rng, n, 17, 3)), (-9, 0, band(rng, n, 3300, .8) * v ** 2 * wander(rng, n, 24, 3))]
    y += [(-3 - 3 * i, 0, band(rng, n, f * k * (.97 + .05 * v), .06, 4096) * v) for i, k in enumerate((1, 2, 3, 4))]
    while t < dur - .05:
        k = v[int(t * SR)]
        y.append((-22 + 6 * rattle + 9 * k + rng.normal(0, 3), t, struck(rng, 'metal', rng.uniform(420, 690), .5, .05)))
        t += rng.uniform(.6, 1.4) / (5 + 19 * k)
    return place(stack(*y)[:n], pan, v)


def lamp(rng, dur=.6, note='A#2', on=0, flicker=.6, pan=0):
    """Electric light: the coil hums, the arc stutters. on 0 = it goes out with a tick of the cooling glass, on 1 = it comes on."""
    n = samples(dur + .25)
    t = np.arange(n) / SR
    level = curve(n, (0, .2), (.05, 1), (.75 * dur, .8), (dur, .5), (dur + .25, 0)) if on else curve(n, (0, 1), (.7 * dur, .8), (dur, 0), (dur + .25, 0))
    stutter = np.clip(wander(rng, n, 24, 9 * flicker), 0, 1.6)
    hum = sum(np.sin(TAU * hz(note) * k * t + rng.uniform(0, TAU)) / k ** .6 for k in (1, 2, 3, 4, 5, 7, 9, 12)) * level * stutter
    arc = grains(rng, n, 900 * level * stutter, 2200, 9500, .0004, 1.1)
    tick = (-3, dur - .03, struck(rng, 'glass', 2900, .5, .06)) if not on else (0, 0, struck(rng, 'glass', 2300, .5, .06))
    return place(stack((0, 0, hum), (-8, 0, arc), tick), pan)


def copier(rng, dur=.5, note='D#3', pan=0):
    """The lamp of a copier travels under the glass: a small motor starts, runs and stops, its belt hisses, the carriage knocks at the end."""
    n = samples(dur + .12)
    run = curve(n, (0, 0), (.06, 1), (dur - .12, 1), (dur, 0), (n / SR, 0))
    turn = np.cumsum(hz(note) * (.72 + .28 * run)) / SR
    tone = sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, .6), (2, 1), (3, .5), (4, .6), (6, .35), (9, .2), (13, .1)))
    return place(stack((-3, 0, tone * run * wander(rng, n, 34, 1.5)), (0, 0, band(rng, n, 900 + 700 * run, .8) * run * wander(rng, n, 41, 3)), (-7, 0, grains(rng, n, 1300 * run, 1900, 6500, .0005, .7)),
                       (-6, 0, struck(rng, 'metal', 690, .4, .05)), (-2, dur - .03, struck(rng, 'board', 185, .55))), pan)



# ── from kit_sS.py ────────────────────────────────────────────────────────────────────────────────────────────────────
def fire(n, beat):
    """Pushes of a small four cylinder engine, never quite even; beat = firings per second, number or curve."""
    turn = np.cumsum(np.broadcast_to(beat, n)) / SR
    return np.clip(np.cos(TAU * turn), 0, 1) ** 3 + .55 * np.clip(np.cos(TAU * (turn + .53)), 0, 1) ** 4 + .25 * np.clip(np.cos(TAU * turn / 2), 0, 1) ** 2


def idle(rng, dur=4, beat=25, fan=.5):
    """In a small car that stands: the engine shakes the floor, the heater blows, something in the dashboard hums along."""
    n = samples(dur)
    push = fire(n, beat * wander(rng, n, 1.4, .12))
    return wide(lambda: stack((0, 0, band(rng, n, 58, .5, 4096) * (.3 + push)), (-8, 0, band(rng, n, 150, .6, 2048) * (.35 + push)), (-19, 0, band(rng, n, 640, .7) * (.3 + push)),
                              (-19 + 12 * fan, 0, band(rng, n, 480, 1.1) * wander(rng, n, 1.1, 1)), (-31 + 12 * fan, 0, band(rng, n, 2600, .9))), .6)


def rub(rng, dur=1.0, strokes=4, squeak=.5, pan=0):
    """A hand rubs a hole into the frost: ice crumbs scrape, to and fro, no stroke like the one before, and where the glass is already wet the skin squeaks."""
    n = samples(dur)
    t = np.arange(n) / n
    stroke = np.minimum(strokes * t ** .92, strokes - .01).astype(int)
    force, back = rng.uniform(.55, 1, strokes)[stroke], np.where(stroke % 2, .78, 1.12) * rng.uniform(.88, 1.12, strokes)[stroke]
    v = np.abs(np.sin(np.pi * strokes * t ** .92)) ** .8 * np.minimum(1, 9 * (1 - t)) * force
    pitch = 760 * (1 + .30 * v) * wander(rng, n, 9, .5)
    tone = np.cumsum(pitch) / SR
    slip = (2 * (tone % 1) - 1) * np.clip(v - .45, 0, 1) ** 1.5 * np.clip(t * 1.7 - .35, 0, 1) * wander(rng, n, 26, 5)
    return carry(stack((0, 0, band(rng, n, (1700 + 1200 * v) * back, .8, 512) * v ** 1.4 * wander(rng, n, 60, 4)), (-7, 0, grains(rng, n, 1500 * v, 2400, 8800, .0005, .7) * v),
                       (-4, 0, band(rng, n, 380, .7) * v ** 1.2 * wander(rng, n, 18, 3)), (-24 + 18 * squeak, 0, soft(slip, 2600) - soft(slip, 420))), pan, v)


def drawer(rng, dur=.7, peak=.2, full=.5, pan=0):
    """A wooden drawer is pulled open: it grumbles on its runners, coins and pencils slide along and knock on the front when it stops."""
    n = samples(dur + .35)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .7)
    stop, y = .90 * dur, []
    for t in on_path(v[:samples(dur)] + 1e-6, int(3 + 7 * full)):
        y.append((rng.normal(-15, 2), t, struck(rng, 'wood', rng.uniform(820, 1500), .45, .5)))
    for i in range(int(2 + 4 * full)):
        y.append((rng.normal(-13 - 2 * i, 1), stop + .012 + .030 * i * rng.uniform(.7, 1.3), struck(rng, *([('metal', 2600, .35, .10), ('wood', 1100, .5, .5)][i % 2]))))
    return place(stack((0, 0, band(rng, n, 185 * (.8 + .4 * v), .6, 2048) * v * wander(rng, n, 31, 4)), (-4, 0, band(rng, n, 620 * (.8 + .4 * v), .7) * v ** 1.3 * wander(rng, n, 47, 5)),
                       (-15, 0, grains(rng, n, 520 * v, 1300, 5200, .0008, 1.0)), (1, stop, struck(rng, 'wood', 205, .5, 1.1)), (0, stop, burst(rng, samples(.3), 118, .7, .030)), *y), pan)


def pin(rng, size=1.0, pan=0):
    """A drawing pin goes through paper into the board: it crunches in, the glass head stops with a tock."""
    m = samples(.035)
    return place(stack((-6, 0, grains(rng, m, 2600 * np.linspace(.4, 1, m), 900, 4200, .0009, .8)), (-8, 0, burst(rng, samples(.06), 1700, .9, .006)), (0, .024, struck(rng, 'wood', 470 / size, .55, 1.0)),
                       (-3, .024, burst(rng, samples(.16), 185, .7, .016)), (-9, .025, struck(rng, 'glass', 1900 / size, .4, .05))), pan)


def clasp(rng, pan=0):
    """Two hands meet and hold: warm palms, no clap, the sleeves follow."""
    n = samples(.45)
    return place(stack((0, 0, burst(rng, n, 250, .7, .020)), (-4, .006, burst(rng, n, 620, .8, .011)), (-13, .004, burst(rng, n, 1900, .9, .005)), (-7, .022, burst(rng, n, 330, .7, .016)),
                       (-13, .03, band(rng, n, 900, 1.0) * bell(n, .10) * wander(rng, n, 30, 5)), (-17, .03, grains(rng, n, 420 * bell(n, .10), 1500, 6000, .0006, .8))), pan)


def flame(rng, dur=.5, pan=0):
    """A wick takes fire: a small soft puff, then it flutters and spits."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / SR / .018) * (.75 * fall(n, .06) + .25 * fall(n, .4 * dur))
    return place(stack((0, 0, band(rng, n, 330 - 120 * np.arange(n) / n, .8) * v * wander(rng, n, 22, 3)), (-7, 0, band(rng, n, 1500, 1.0) * v ** 1.5 * wander(rng, n, 40, 4)),
                       (-19, .02, grains(rng, n, 130 * v ** .5, 1100, 6000, .0011, .7))), pan)


def sail(rng, dur=1.6, fill=.4, size=1.0, pan=0):
    """A sail drops open and fills: the line runs through its block, folds beat, at `fill` the wind punches it full, then cloth and rope stand under load."""
    n = samples(dur)
    t = np.arange(n) / SR
    fallen, load = np.clip(t / fill, 0, 1) * (t < fill), np.exp(-np.clip(t - fill, 0, None) / .28) * (t >= fill)
    v, folds, at = np.clip(fallen ** .6 + .55 * load, 0, 1), np.zeros(n), 0.0
    while at < dur:
        w, i = samples(.060 * size * rng.uniform(.6, 1.5) * (1 if at < fill else 1.7)), int(at * SR)
        folds[i:i + w] += (np.hanning(w) * np.exp(.55 * rng.standard_normal()))[:n - i]
        at += w / SR * rng.uniform(.45, .95)
    line = [(-15 + rng.normal(0, 1.5), s, struck(rng, 'wood', rng.uniform(900, 1300), .5, .4)) for s in fill * np.sqrt(np.linspace(.02, .97, int(26 * fill) + 2))]
    m = samples(.6)
    return carry(stack((-5, 0, band(rng, n, 430 / size ** .5, .9) * folds * v), (-13, 0, band(rng, n, 2100, .9) * folds ** 1.5 * v ** 1.5), (-20, 0, grains(rng, n, 620 * v * folds, 1500, 6500, .0008)),
                       (-13, 0, band(rng, n, 1450, .5, 512) * fallen ** 2 * wander(rng, n, 70, 5)), *line,
                       (0, fill, burst(rng, m, 105 / size ** .5, .7, .075 * size)), (-1, fill, burst(rng, m, 330 / size ** .5, .8, .036 * size)), (-7, fill, burst(rng, m, 1500, 1.0, .012))), pan, v + .02)


def gong(rng, note, dur=1.0):
    """One shell of a telephone bell: three partials, the high ones gone at once."""
    f = hz(note)
    return modes(rng, samples(dur), f * np.array([1, 2.74, 5.2]), np.array([.9, .38, .16]) * dur, [1, .42, .22], .0004)


def receiver(rng, size=1.0, notes=('E6', 'G#6'), pan=0):
    """The handset leaves its fork: Bakelite slides off, the hook springs up behind it, both shells of the bell are just touched."""
    y = [(-3, 0, struck(rng, 'ceramic', 610 / size, .45, .22)), (0, .034, struck(rng, 'ceramic', 470 / size, .5, .26)), (-6, .034, struck(rng, 'board', 170 / size, .5)),
         (-5, .062, struck(rng, 'metal', 690 / size, .5, .10)), (-9, .081, struck(rng, 'metal', 1080 / size, .4, .08))]
    return place(stack(*y, (-15, .066, gong(rng, notes[0])), (-18, .084, gong(rng, notes[1]))), pan)


def egg(rng, on='carton', pan=0):
    """An egg is set down: the shell ticks, thin and closed, what holds it answers."""
    shell = modes(rng, samples(.07), 1480 * rng.uniform(.9, 1.12) * np.array([1, 1.63, 2.4]), [.045, .030, .018], [1, .55, .3], .0004)
    if on == 'cup':
        return place(stack((-5, 0, shell), (0, 0, struck(rng, 'ceramic', 1120, .35, .55)), (-9, 0, burst(rng, samples(.1), 260, .7, .012)), (-13, .045, struck(rng, 'ceramic', 1160, .2, .4))), pan)
    return place(stack((-4, 0, shell), (0, 0, struck(rng, 'board', 250, .25)), (-3, 0, burst(rng, samples(.12), 330, .8, .011)), (-15, .004, grains(rng, samples(.09), 900, 1600, 5200, .0006, .7))), pan)
