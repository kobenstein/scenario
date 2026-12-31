"""Instruments of film 126 next to the building blocks in synth.py: the three signs of the film, the robot, water and tile, cloth, small household things.

The first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start of a movement whose fastest point
lies `peak` seconds later. Everything is computed, nothing is sampled. The robot is soft: motors in padded joints, never metal on metal, never a threat.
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


# ── the three signs of the film: they always come from the same preset, so they are the same sound every time ─────────────
def doorbell(rng, notes=('A5', 'F5'), gap=.52, dur=1.7, near=1.0, pan=0):
    """Your doorbell: a felt hammer on two brass plates, ding and dong. near 0 = heard through the wall, from another room."""
    y = []
    for i, note in enumerate(notes):
        f, n = hz(note), samples(dur)
        t = np.arange(n) / SR
        plate = sum(a * np.exp(-t / d) * np.sin(TAU * f * k * t + p) * (1 + .10 * np.sin(TAU * beat * t)) for k, a, d, p, beat in
                    ((.5, .22, .22 * dur, .8, 0), (1, 1, .28 * dur, .3, 3.1), (1.0016, .35, .30 * dur, 1.1, 0), (2.0, .30, .16 * dur, .5, 2.2), (2.76, .62, .13 * dur, .7, 5.2), (5.40, .34, .05 * dur, .2, 0), (8.93, .12, .02 * dur, .9, 0)))
        case = struck(rng, 'wood', 340, .3, .8)
        y += [(-1.0 * i, i * gap, plate * np.minimum(1, t / .0012)), (-17, i * gap, case), (-24, i * gap, burst(rng, samples(.03), 2600, .8, .002))]
    x = stack(*y)
    return place(x if near >= 1 else soft(x, 900 + 5200 * near), pan)


def pats(rng, gap=.58, pan=0):
    """Two light pats of a padded hand on a folded towel: a soft dull push, the loops of the cloth give, a little air comes out. No blow."""
    y = []
    for i in range(2):
        n = samples(.34)
        y += [(-1.5 * i, i * gap, burst(rng, n, 175, .55, .030)), (-5 - 1.5 * i, i * gap, burst(rng, n, 520, .75, .016)), (-13 - 1.5 * i, i * gap + .004, band(rng, n, 1900, .8) * bell(n, .03, .8)),
              (-15, i * gap + .10, band(rng, samples(.22), 1300, .8) * bell(samples(.22), .07))]
    return place(stack(*y), pan)


# ── the robot ────────────────────────────────────────────────────────────────────────────────────────────────────────────
def limb(rng, dur=.8, peak=.35, size=1.0, pad=.5, stop=.35, pan=0):
    """The giant moves an arm or leans over: a muffled motor in a padded joint, its pitch follows the speed, foam and cloth rub along. stop = how clearly it comes to rest."""
    n = samples(dur + .12)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .6)
    turn = np.cumsum(118 / size ** .6 * (.62 + .38 * v) * (1 + .012 * (wander(rng, n, 9, 1) - 1))) / SR
    motor = sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, 1), (2, .55), (3, .30), (4, .12), (6, .05)))
    y = [(0, 0, soft(motor, 620) * v * wander(rng, n, 16, 1.2)), (-4, 0, band(rng, n, 640 * (.75 + .35 * v), .45) * v ** 1.3 * wander(rng, n, 38, 2.5)),
         (-12 + 10 * pad, 0, band(rng, n, 420, .9) * v ** 1.2 * wander(rng, n, 13, 5)), (-24 + 8 * pad, 0, band(rng, n, 1900, .8) * v ** 1.6 * wander(rng, n, 21, 5))]
    return carry(stack(*y, (-26 + 20 * stop, .92 * dur, burst(rng, samples(.2), 190 / size ** .5, .7, .024))), pan, v)


def pad(rng, size=1.0, wet=0.0, pan=0):
    """A padded foot in a sock, or a padded hand, is set down: no click at all, a soft weight, cloth on the floor."""
    n = samples(.36)
    return place(stack((0, 0, burst(rng, n, 105 / size ** .4, .6, .030 * size ** .3)), (-6, 0, burst(rng, n, 330, .8, .018)), (-15, .012, band(rng, n, 1500, .9) * bell(n, .06, .9) * wander(rng, n, 30, 4)),
                       (-26 + 18 * wet, .01, drops(rng, n, 60, 900, 3000, .008) * fall(n, .08))), pan)


def think(rng, notes=('E5', 'B5', 'E6'), gap=.30, dur=.28, pan=0):
    """Three points of light run over a visor: tiny soft tones, glass from far inside."""
    y = []
    for i, note in enumerate(notes):
        n = samples(dur)
        t = np.arange(n) / SR
        y.append((-1.5 * i, i * gap, (np.sin(TAU * hz(note) * t) + .12 * np.sin(TAU * 2 * hz(note) * t)) * np.exp(-t / .07) * np.minimum(1, t / .006)))
    return place(stack(*y, (-26, 0, band(rng, samples(.3), 900, .7))), pan)


# ── water, tile, foam ────────────────────────────────────────────────────────────────────────────────────────────────────
def scrub(rng, strokes=4, rate=4.2, wet=.5, on='glass', pan=0):
    """Bristles go to and fro on wet glass or porcelain: each stroke rasps, turns, rasps back; water sucks behind it."""
    colour, y = {'glass': 2600, 'tile': 2100, 'bowl': 1500}[on], []
    for i in range(strokes):
        n = samples(.92 / rate)
        v = bell(n, (.42 + .1 * (i % 2)) / rate, .7)
        y += [(rng.normal(0, 1.2), i / rate, band(rng, n, colour * (1.12 if i % 2 else .9) * (.75 + .4 * v), .65, 512) * v * wander(rng, n, 90, 4)),
              (-7, i / rate, grains(rng, n, 900 * v, 1300, 5200, .0008, .8)), (-9, i / rate, band(rng, n, 420, .7) * v * wander(rng, n, 24, 4)),
              (-19 + 12 * wet, i / rate, drops(rng, n, 80 * v, 700, 2600, .010))]
    return place(stack(*y), pan)


def wipe(rng, dur=.9, peak=.4, wet=.5, pan=0):
    """A damp cloth is drawn over a smooth surface: a broad soft hiss that follows the hand."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, band(rng, n, 1150 * (.7 + .5 * v), .75) * v ** 1.2 * wander(rng, n, 26, 2.5)), (-6, 0, band(rng, n, 330, .7) * v * wander(rng, n, 14, 3)),
                       (-14, 0, band(rng, n, 3400, .8) * v ** 1.8 * wander(rng, n, 40, 3)), (-22 + 12 * wet, 0, drops(rng, n, 70 * v, 600, 2400, .012))), pan, v)


def squeeze(rng, dur=.7, pan=0):
    """A wet cloth is wrung in a fist: the water is pressed out and patters down."""
    n = samples(dur + .4)
    v = curve(n, (0, 0), (.10, 1), (.45 * dur, .55), (dur, .12), (dur + .4, 0))
    return place(stack((-2, 0, band(rng, n, 760, .7) * v * wander(rng, n, 22, 4)), (0, .03, drops(rng, n, 210 * v, 480, 2600, .014)), (-8, .06, band(rng, n, 2600, .9) * v * wander(rng, n, 34, 4)),
                       (-6, .12, grains(rng, n, 60 * v, 900, 3200, .003, .8))), pan)


def foam(rng, dur=.8, peak=.3, pan=0):
    """Foam creeps and settles: thousands of tiny bubbles burst."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(soft(stack((0, 0, grains(rng, n, 2600 * v * wander(rng, n, 12, 3), 1800, 8000, .0005, .8)), (-6, 0, drops(rng, n, 120 * v, 900, 3400, .006)), (-8, 0, band(rng, n, 620, .8) * v * wander(rng, n, 11, 3))), 7000), pan, v)


def tile(rng, hard=.5, bounce=(0, .13, .21), pitch=760, pan=0):
    """Something small of plastic falls on wet tiles: a clack, a shorter one, it lies."""
    y = []
    for i, t in enumerate(bounce):
        y += [(-6 * i, t, struck(rng, 'board', .8 * pitch * rng.uniform(.95, 1.07), hard, 1.0)), (-8 - 6 * i, t, struck(rng, 'ceramic', 2.1 * pitch * rng.uniform(.96, 1.05), hard, .30))]
    return place(stack(*y), pan)


def clip_on(rng, pitch=620, pan=0):
    """A plastic part is pushed on until it sits: it scrapes, then a short dull click."""
    n = samples(.12)
    return place(stack((-9, 0, band(rng, n, 1500, .6, 512) * bell(n, .07) * wander(rng, n, 80, 5)), (0, .10, struck(rng, 'board', pitch, .55, 1.0)), (-7, .101, struck(rng, 'wood', 1.9 * pitch, .5, .5))), pan)


# ── a house ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def washer(rng, dur=3.0, turn=.95, pan=0):
    """A washing machine behind its glass: the motor hums, water swashes over, the socks fall over once a turn."""
    n = samples(dur)
    t = np.arange(n) / SR
    lift = .5 + .5 * np.sin(TAU * turn * t)
    y = [(-6, 0, sum(np.sin(TAU * 58 * k * t + rng.uniform(0, TAU)) * a for k, a in ((1, 1), (2, .8), (3, .35), (5, .12))) * wander(rng, n, 5, 1)),
         (0, 0, band(rng, n, 430 + 260 * lift, .8) * lift ** 1.5 * wander(rng, n, 9, 3)), (-7, 0, drops(rng, n, 45 * lift, 300, 1500, .022))]
    for k in range(int(dur * turn)):
        y.append((-2 + rng.normal(0, 1), (k + .30) / turn, burst(rng, samples(.3), 150, .7, .035)))
    return place(soft(stack(*y), 2600), pan)


def purr(rng, dur=1.6, rate=25, pan=0):
    """A cat purrs, in and out: a soft flutter in the chest."""
    n = samples(dur)
    t = np.arange(n) / SR
    beat = np.clip(np.cos(TAU * np.cumsum(rate * (1 + .05 * np.sin(TAU * .7 * t))) / SR), 0, 1) ** 2
    v = (.55 + .45 * np.sin(np.pi * np.clip(t / (.62 * dur), 0, 1))) * curve(n, (0, 0), (.12, 1), (.60 * dur, .8), (.68 * dur, .25), (.78 * dur, .8), (dur, 0))
    return place(stack((0, 0, band(rng, n, 165, .5, 2048) * beat * v), (-4, 0, band(rng, n, 430, .6) * beat * v), (-13, 0, band(rng, n, 1500, .7) * beat * v)), pan)


def match(rng, dur=.8, pan=0):
    """A match runs over its box, catches, flares and settles into a small flame."""
    n, m = samples(dur), samples(.17)
    flare = curve(n, (0, 0), (.14, .1), (.19, 1), (.36, .45), (dur, .06))
    return place(stack((-3, 0, band(rng, m, 3300, .7, 512) * bell(m, .10) * wander(rng, m, 120, 6)), (-6, 0, grains(rng, m, 2600, 1800, 7000, .0005, .9) * bell(m, .10)),
                       (0, 0, band(rng, n, 1700 - 900 * np.arange(n) / n, 1.0) * flare * wander(rng, n, 30, 3)), (-5, 0, band(rng, n, 260, .8) * flare * wander(rng, n, 16, 3)),
                       (-12, .15, grains(rng, n, 160 * flare, 1200, 5200, .0010, 1.0))), pan)


def knife(rng, on='board', pan=0):
    """A knife goes through something soft and meets the wooden board."""
    n = samples(.10)
    return place(stack((-6, 0, band(rng, n, 1900, .8, 512) * bell(n, .06)), (-7, 0, drops(rng, n, 160, 500, 1600, .008)), (0, .075, struck(rng, 'wood', 310, .4, .8)), (-10, .075, struck(rng, 'metal', 2300, .3, .04))), pan)


def beep(rng, notes=('C6',), gap=.2, dur=.16, pan=0):
    """A household machine reports: a small plain buzzer behind plastic."""
    y = []
    for i, note in enumerate(notes):
        n = samples(dur)
        t = np.arange(n) / SR
        y.append((0, i * gap, soft(np.sin(TAU * hz(note) * t) + .3 * np.sin(TAU * 3 * hz(note) * t), 3000) * curve(n, (0, 0), (.006, 1), (dur - .03, .9), (dur, 0))))
    return place(stack(*y, (-34, 0, band(rng, samples(.1), 1200, .8))), pan)


def crowd(rng, dur=.8, peak=.3, many=26, spread=.7):
    """Many soft things land one after the other: socks, towels. Each is a small dull blot somewhere else in the picture."""
    n = samples(dur)
    y = [(-60, 0, np.stack([band(rng, n, 200, .5)] * 2, axis=1))]
    for t in on_path(bell(n, peak, .6), many):
        y.append((rng.normal(-3, 3), t, place(stack((0, 0, burst(rng, samples(.2), rng.uniform(120, 260), .7, .020)), (-9, 0, band(rng, samples(.12), 1500, .9) * bell(samples(.12), .02))), rng.uniform(-spread, spread))))
    return stack(*y)


# ── household and street ─────────────────────────────────────────────────────────────────────────────────────────────────
def drip(rng, pitch=900, size=1.0, pan=0):
    """One drop falls into still water: a tick, then the bubble it has pulled under rings and climbs, one or two small ones after it."""
    n = samples(.45)
    t = np.arange(n) / SR
    y = [(-9, 0, burst(rng, n, 3200, 1.0, .0025))]
    for level, at, f in ((0, .016, pitch), (-11, .105, 1.55 * pitch), (-16, .17, 1.9 * pitch)):
        k = n - samples(at)
        y.append((level, at, np.sin(TAU * f / size ** .5 * (t[:k] + 1.3 * t[:k] ** 2)) * fall(k, .026 * size) * np.minimum(1, t[:k] / .003)))
    return place(stack(*y), pan)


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


def far(rng, of, corner=900, pan=0, **given):
    """Any sound of the kit from behind a wall or from the end of the street."""
    import synth
    make = globals().get(of) or getattr(synth, of)
    try:
        x = make(rng, pan=pan, **given)
    except TypeError:
        x = make(rng, **given)
    return np.stack([soft(ear, corner) for ear in x.T], axis=1)
