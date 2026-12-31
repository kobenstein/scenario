"""Instruments of film 131 next to those in synth.py: cloth and thread, doors, locks and lamps, telephones, rain and cars, small motors, places.

The first half comes from film 113 (kit_s1.py, kit_s2.py, kit_s3.py, kit_sS.py), the second half (from "new for film 131" on) was written for this film.
Same rules: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start of a movement
whose fastest point lies `peak` seconds later. Everything is computed, nothing is sampled. No blow, no shot, no scream, no heartbeat in here: the film speaks about real victims.
"""
import numpy as np

from synth import SR, TAU, air, band, bell, burst, cloth, creak, curve, db, drops, fall, grains, hz, latch, modes, place, samples, stack, struck, wander, wide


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


ROOM = {     # low air: Hz, dB · air of the room: Hz, dB · hiss: Hz, dB · hum of a machine: Hz, dB · small noises: per second, from Hz, to Hz, dB
    'paper': ((110, 0), (420, -7), (3000, -25), None, (.8, 900, 3200, -20)),          # a page under a lamp
    'street': ((85, 0), (300, -5), (1500, -20), None, (.5, 300, 900, -21)),           # a small street in the evening
    'bakery': ((95, 0), (560, -7), (2600, -20), ('G2', -7), (4, 700, 2600, -15)),     # the oven draws, its tin ticks
    'shop': ((90, -3), (380, -9), (3000, -25), ('G2', 0), None),                      # closed for the night, a refrigerator runs
    'cellar': ((62, 0), (230, -5), (1900, -21), ('E2', -5), (1.6, 1500, 4200, -17)),  # the stone cutter's bench
    'office': ((105, 0), (520, -8), (3600, -21), None, (1.0, 500, 1700, -19)),        # wood, a radiator
    'archive': ((75, 0), (260, -4), (2200, -26), None, (.7, 350, 1300, -17)),         # long shelves, dust
    'lot': ((100, 0), (300, -6), (1500, -22), ('A#2', -9), None),                      # a parking lot at night, a sodium lamp hums
    'hall': ((58, 0), (190, -4), (1200, -25), None, (.5, 300, 1000, -20)),            # an old warehouse, very large
    'ward': ((95, 0), (480, -8), (2800, -25), ('G2', -8), None),                      # a corridor with fluorescent tubes
    'town': ((70, 0), (210, -4), (900, -19), None, None),                             # roofs from far above
}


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


def slide(rng, dur=.8, peak=.32, size=1.0, pan=0):
    """A full cardboard box, a lid or a book is pushed: the bottom rubs, catches and lets go, the hollow inside hums along, it stops with a soft knock."""
    n = samples(dur + .16)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .7)
    grip = np.clip(wander(rng, n, 34, 7), .15, 3)
    return carry(stack((0, 0, band(rng, n, 720 / size ** .5 * (.75 + .5 * v), .85) * v ** 1.2 * grip), (-3, 0, band(rng, n, 190 / size ** .5, .30, 2048) * v * wander(rng, n, 19, 4)),
                       (-13, 0, grains(rng, n, 650 * v * grip, 1600, 5200, .0007, .8)), (-8 + 3 * size, .9 * dur, struck(rng, 'board', 165 / size, .3))), pan, v)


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


RAIN = {     # what it falls on: colour of the far drops in Hz, their level in dB · near drops from, to in Hz, how long each rings in s, how many per second
    'street': (5200, -2, 700, 3200, .0022, 150), 'glass': (6400, -11, 1300, 4200, .0040, 60),
    'roof': (3300, -7, 420, 1700, .0045, 110), 'cloth': (2600, -10, 260, 1000, .0036, 90),
}


def rain(rng, dur=4, on='street', strength=.5):
    """Rain around us: the hiss of all the far drops, the near ones tap on what they hit."""
    hiss, far, low, high, ring, near = RAIN[on]
    n = samples(dur)
    return wide(lambda: soft(stack((far, 0, band(rng, n, hiss, 1.0) * wander(rng, n, 2.2, 1.5)), (far - 9, 0, band(rng, n, 950, .9) * wander(rng, n, 2, 2)),
                                   (0, 0, grains(rng, n, near * (.4 + 1.2 * strength), low, high, ring, .8)),
                                   (-9, 0, grains(rng, n, 9 * near * (.4 + 1.2 * strength), 2400, 9000, .0004, .8))), 9000), .3)


def leaves(rng, dur=.8, peak=.3, size=1.0, dry=.4, pan=0):
    """Foliage, blossoms, vines: a crowd of soft small slaps with air between them; dry leaves crackle."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(soft(stack((0, 0, grains(rng, n, 750 * v * wander(rng, n, 9, 5), 700 / size, 3600 / size ** .5, .0017, .8) * (.3 + .7 * v)),
                            (-3, 0, band(rng, n, 3300 / size ** .5, .8) * v ** 1.3 * wander(rng, n, 27, 5)), (-16 + 14 * dry, 0, grains(rng, n, 500 * v, 2600, 9500, .0005, 1.2)),
                            (-12, 0, band(rng, n, 330, .7) * v ** 1.5 * wander(rng, n, 12, 4))), 6500 + 5000 * dry), pan, v)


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


def gong(rng, note, dur=1.0):
    """One shell of a telephone bell: three partials, the high ones gone at once."""
    f = hz(note)
    return modes(rng, samples(dur), f * np.array([1, 2.74, 5.2]), np.array([.9, .38, .16]) * dur, [1, .42, .22], .0004)


def receiver(rng, size=1.0, notes=('E6', 'G#6'), pan=0):
    """The handset leaves its fork: Bakelite slides off, the hook springs up behind it, both shells of the bell are just touched."""
    y = [(-3, 0, struck(rng, 'ceramic', 610 / size, .45, .22)), (0, .034, struck(rng, 'ceramic', 470 / size, .5, .26)), (-6, .034, struck(rng, 'board', 170 / size, .5)),
         (-5, .062, struck(rng, 'metal', 690 / size, .5, .10)), (-9, .081, struck(rng, 'metal', 1080 / size, .4, .08))]
    return place(stack(*y, (-15, .066, gong(rng, notes[0])), (-18, .084, gong(rng, notes[1]))), pan)


def pin(rng, size=1.0, pan=0):
    """A drawing pin goes through paper into the board: it crunches in, the glass head stops with a tock."""
    m = samples(.035)
    return place(stack((-6, 0, grains(rng, m, 2600 * np.linspace(.4, 1, m), 900, 4200, .0009, .8)), (-8, 0, burst(rng, samples(.06), 1700, .9, .006)), (0, .024, struck(rng, 'wood', 470 / size, .55, 1.0)),
                       (-3, .024, burst(rng, samples(.16), 185, .7, .016)), (-9, .025, struck(rng, 'glass', 1900 / size, .4, .05))), pan)


def slats(rng, weight=1.0, pan=0):
    """A sign on a post shoots up out of the ground and stands: a push through the earth, the board claps, the post hums shortly."""
    n = samples(.30)
    return place(stack((0, 0, struck(rng, 'wood', rng.uniform(250, 330) / weight ** .5, .55, .9)), (-4, 0, burst(rng, n, 150 / weight ** .5, .7, .020)), (-6, .006, struck(rng, 'board', 390 / weight ** .5, .6)),
                       (-15, 0, grains(rng, n, 500 * fall(n, .04), 1100, 4200, .0010, .9))), pan)


def flame(rng, dur=.5, pan=0):
    """A wick takes fire: a small soft puff, then it flutters and spits."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / SR / .018) * (.75 * fall(n, .06) + .25 * fall(n, .4 * dur))
    return place(stack((0, 0, band(rng, n, 330 - 120 * np.arange(n) / n, .8) * v * wander(rng, n, 22, 3)), (-7, 0, band(rng, n, 1500, 1.0) * v ** 1.5 * wander(rng, n, 40, 4)),
                       (-19, .02, grains(rng, n, 130 * v ** .5, 1100, 6000, .0011, .7))), pan)


# ── new for film 131 ─────────────────────────────────────────────────────────────────────────────────────────────────────
def tone(rng, notes=('F5', 'C6'), gap=.11, dur=.9, warm=.6, pan=0):
    """A message arrives: soft mallets on glass bars, one note after the other. The two notes of the film: a call, F and C."""
    y = []
    for i, note in enumerate(notes):
        n, f = samples(dur), hz(note)
        t = np.arange(n) / SR
        x = sum(a * np.sin(TAU * f * k * t + rng.uniform(0, TAU)) * np.exp(-t / d) for k, a, d in
                ((1, 1, .30 * dur), (1.0021, .5, .30 * dur), (2.0, .22 * (1.3 - warm), .14 * dur), (3.93, .16 * (1.2 - warm), .035)))
        y += [(-1.5 * i, i * gap, x * np.minimum(1, t / .004)), (-27, i * gap, burst(rng, samples(.03), 1400, .8, .004))]
    return place(stack(*y), pan)


def chime(rng, notes=('A5', 'F5'), gap=.34, dur=1.1, pan=0):
    """A door bell with two metal bars, heard from the hall."""
    return place(soft(stack(*[(-1.5 * i, i * gap, gong(rng, note, dur)) for i, note in enumerate(notes)]), 3800), pan)


def rotor(rng, dur=1.6, peak=.6, pitch=185, many=3, pan=0):
    """Small drones: blades that chop the air, none in tune with the next, darker once they have passed."""
    n = samples(dur)
    v, t = bell(n, peak, .7), np.arange(n) / SR
    y = [(-7, 0, band(rng, n, 1500 * (.8 + .3 * v), .8) * v ** 1.6 * wander(rng, n, 28, 2)), (-6, 0, band(rng, n, 210, .7) * v)]
    for i in range(many):
        turn = np.cumsum(pitch * rng.uniform(.9, 1.12) * (1.03 - .07 / (1 + np.exp(-(t - peak) * 6))) * (.86 + .14 * v) * wander(rng, n, 5, .12)) / SR
        y.append((-1.5 * i, 0, sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, 1), (2, .55), (3, .34), (4, .16), (6, .07))) * v * wander(rng, n, 9, 1.2)))
    return place(soft(stack(*y), 5200), pan, v)


def servo(rng, dur=.5, pitch=300, pan=0):
    """A small motor turns something and stops: a blurred whirr that rises and falls, gears in it, a soft stop."""
    n = samples(dur)
    v = bell(n, .35 * dur, .5)
    turn = np.cumsum(pitch * (.62 + .38 * v) * wander(rng, n, 14, .1)) / SR
    whirr = sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, 1), (2, .4), (3, .28), (5, .10)))
    return place(stack((0, 0, whirr * v * wander(rng, n, 30, 1.5)), (-6, 0, band(rng, n, 5.2 * pitch * (.7 + .3 * v), .5) * v * wander(rng, n, 55, 3)), (-11, .93 * dur, struck(rng, 'board', 420, .35, .6))), pan)


def relay(rng, size=1.0, pan=0):
    """A contact closes in a small case."""
    return place(stack((0, 0, struck(rng, 'board', 560 / size, .55, .7)), (-5, .001, struck(rng, 'metal', 1900 / size, .45, .04)), (-13, .013, struck(rng, 'metal', 1350 / size, .35, .04))), pan)


def switch(rng, size=1.0, bulb=.4, pan=0):
    """A light switch: the rocker tips over, the plate on the wall answers, the bulb ticks."""
    return place(stack((-9, 0, struck(rng, 'board', 700 / size, .4, .5)), (0, .016, struck(rng, 'board', 330 / size, .6, .8)), (-8, .016, struck(rng, 'metal', 1150 / size, .4, .05)),
                       (-26 + 16 * bulb, .05, struck(rng, 'glass', 2100, .3, .10))), pan)


def tap(rng, on='glass', pan=0):
    """A fingertip on a screen or on a flat key."""
    f, m = (1250, 'glass') if on == 'glass' else (520, 'board')
    return place(stack((0, 0, burst(rng, samples(.05), 480, .8, .006)), (-6, 0, struck(rng, m, f, .25, .10 if on == 'glass' else .5)), (-10, .001, burst(rng, samples(.03), 1900, .8, .0025))), pan)


def chalk(rng, dur=.3, strokes=1, wet=0.0, pan=0):
    """Chalk on slate or asphalt: it taps, then it sticks and slips along, dry and never squealing. strokes = lines within `dur`."""
    y, long = [], dur / strokes
    for i in range(strokes):
        n = samples(long * rng.uniform(.62, .82))
        v, t = bell(n, .4 * n / SR, .6), i * long * rng.uniform(.97, 1.03)
        y += [(-4, t, struck(rng, 'stone', rng.uniform(620, 860), .3, 1.1)), (-1 + rng.normal(0, 1), t, band(rng, n, 2300 * rng.uniform(.8, 1.15) * (.8 + .35 * v), .55, 512) * v * wander(rng, n, 120, 6)),
              (-9, t, grains(rng, n, 1500 * v, 2400, 7000, .0004, .8) * v), (-9, t, band(rng, n, 460, .7) * v * wander(rng, n, 50, 4))]
    return place(soft(stack(*y), 7000 - 3500 * wet), pan)


def stamp(rng, size=1.0, pan=0):
    """A rubber stamp on paper: the pad gives, the table answers, it peels off again."""
    return place(stack((0, 0, burst(rng, samples(.25), 190 / size, .7, .024)), (-3, 0, struck(rng, 'board', 260 / size, .45, .8)), (-9, 0, burst(rng, samples(.08), 1300, .9, .006)),
                       (-15, .12, grains(rng, samples(.05), 1800, 1500, 5200, .0007, .7))), pan)


def door(rng, dur=1.1, peak=.45, size=1.0, squeak=.4, shut=0.0, pan=0):
    """A door swings: a push of air, the hinge gives under the weight. shut > 0: it falls into its frame at the end, softly."""
    y = [(-3, 0, air(rng, dur, peak, 90 / size ** .3, 330 / size ** .3, .15, 2, pan)), (-10 + 8 * squeak, .06 * dur, creak(rng, .8 * dur, 300 / size ** .5, .35, pan))]
    if shut:
        y += [(-4 + 4 * shut, .92 * dur, place(stack((0, 0, burst(rng, samples(.4), 120 / size, .7, .035)), (-3, 0, struck(rng, 'wood', 150 / size, .35, 1.2))), pan)), (-12 + 4 * shut, .92 * dur + .02, latch(rng, 1.1 * size, pan))]
    return stack(*y)


def keys(rng, dur=.6, peak=.2, many=16, pan=0):
    """A bunch of keys in a hand."""
    n = samples(dur)
    y = [(-16, 0, band(rng, n, 3000, .8) * bell(n, peak) * wander(rng, n, 30, 4))]
    for t in on_path(bell(n, peak, .5), many):
        y.append((rng.normal(-3, 3), t, struck(rng, 'metal', rng.uniform(1700, 3300), .35, .09)))
    return place(stack(*y), pan)


def lock(rng, turn=.42, size=1.0, pan=0):
    """A key slides over the pins of a lock and turns it, `turn` seconds later the bolt goes."""
    y = [(-13 + rng.normal(0, 1), .028 * i * rng.uniform(.9, 1.1), struck(rng, 'metal', rng.uniform(1500, 2100) / size, .4, .05)) for i in range(5)]
    y += [(-10, .17, struck(rng, 'metal', 900 / size, .4, .07)), (-12, turn - .10, band(rng, samples(.10), 900 / size, .7) * bell(samples(.10), .06)),
          (0, turn, struck(rng, 'board', 210 / size, .6, 1.1)), (-4, turn, struck(rng, 'metal', 520 / size, .5, .12)), (-10, turn + .03, struck(rng, 'metal', 840 / size, .4, .08))]
    return place(stack(*y), pan)


def tires(rng, dur=2.0, peak=.9, wet=.7, motor=.5, beat=26, pan=0):
    """A car goes by on the street: water or grit under the tyres, the engine far below, everything a little deeper once it has passed."""
    n = samples(dur)
    v, t = bell(n, peak, .8), np.arange(n) / SR
    sink = 1.05 - .12 / (1 + np.exp(-(t - peak) * 7))
    turn = np.cumsum(beat * sink * wander(rng, n, 3, .15)) / SR
    push = .4 + np.clip(np.cos(TAU * turn), 0, 1) ** 3 + .5 * np.clip(np.cos(TAU * turn + 2.4), 0, 1) ** 3
    return place(stack((0, 0, band(rng, n, 640 * sink, .9) * v ** 1.6 * wander(rng, n, 15, 2)), (-12 + 10 * wet, 0, band(rng, n, 2900 * sink, .8) * v ** 2.4 * wander(rng, n, 24, 2)),
                       (-10 + 9 * motor, 0, band(rng, n, 88, .6, 4096) * v * push), (-19 + 9 * wet, 0, grains(rng, n, 900 * v ** 2, 1500, 5200, .0010, .8))), pan, v)


def stitch(rng, dur=.42, pan=0):
    """A needle pops through strong cloth, the thread is drawn after it."""
    n = samples(dur)
    v = bell(n, .45 * dur, .7)
    return place(stack((-3, 0, burst(rng, samples(.08), 820, .8, .007)), (-9, .001, burst(rng, samples(.05), 2300, .8, .003)),
                       (0, .05, band(rng, n, 1700 + 900 * np.arange(n) / n, .5, 512) * v * wander(rng, n, 95, 5)), (-8, .05, band(rng, n, 380, .7) * v * wander(rng, n, 30, 4))), pan)


def thread(rng, dur=1.0, pulls=3, low=1300, pan=0):
    """Yarn runs through a hand or out of a fabric, pull after pull."""
    n = samples(dur)
    v = np.abs(np.sin(np.pi * pulls * np.arange(n) / n)) ** 1.4 * curve(n, (0, .5), (.6 * dur, 1), (dur, .6))
    return place(stack((0, 0, band(rng, n, low * (1 + .5 * v), .6, 512) * v * wander(rng, n, 85, 5)), (-5, 0, band(rng, n, 420, .8) * v * wander(rng, n, 24, 4)), (-14, 0, grains(rng, n, 700 * v, 1600, 5200, .0007, .8))), pan, v)


def cushion(rng, size=1.0, pan=0):
    """Somebody sits down or gets up: the upholstery breathes, the coat follows."""
    return stack((0, 0, place(burst(rng, samples(.3), 150 / size, .8, .05), pan)), (-3, .02, cloth(rng, .5, .14, 1.1 * size, .1, pan)), (-12, .10, creak(rng, .3, 260, .3, pan)))


def plane(rng, dur=.7, peak=.35, pan=0):
    """A joiner's plane: the iron takes a long shaving, the board sings along, the shaving curls."""
    n = samples(dur)
    v = bell(n, peak, .5)
    return place(stack((0, 0, band(rng, n, 1500 * (.85 + .3 * v), .6, 512) * v * wander(rng, n, 70, 3)), (-3, 0, band(rng, n, 330, .5, 2048) * v * wander(rng, n, 25, 3)), (-10, 0, grains(rng, n, 800 * v, 1500, 5000, .0009, .8))), pan, v)


def far(rng, of, corner=900, pan=0, **given):
    """Any sound of the kit from behind a wall or from the end of the street."""
    import synth
    make = globals().get(of) or getattr(synth, of)
    try:
        x = make(rng, pan=pan, **given)
    except TypeError:
        x = make(rng, **given)
    return np.stack([soft(ear, corner) for ear in x.T], axis=1)
