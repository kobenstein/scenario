"""Instruments of station 1: the long table, the fridge, the dishwasher. Everything of kit_hook.py is here as well."""
import numpy as np

from kit_hook import *  # noqa: F401,F403
from foley import carry, on_path
from synth import SR, band, bell, burst, cloth, curve, drops, grains, place, samples, stack, struck, wander


def plate_spin(rng, dur=1.2, size=1.0, pan=0):
    """A plate that fell on its face runs out like a coin: the rim taps round and round, quicker and quicker, flatter and flatter, then it lies still at once."""
    f, y, t, gap = 700 / size ** .8, [(-60, 0, np.ones(samples(dur + .15)) * 1e-6)], 0.0, .17
    q = 1 - (gap - .011) / dur                                          # the gaps shrink so that they fill `dur`
    while t < dur and gap > .010:
        u = t / dur
        y += [(-2 - 9 * u + rng.normal(0, .8), t, struck(rng, 'ceramic', f * (1 + .10 * u) * rng.uniform(.97, 1.03), .5 - .2 * u, .8 - .45 * u)), (-9 - 6 * u, t, struck(rng, 'wood', 190, .3, .5))]
        t, gap = t + gap, gap * q
    n = samples(dur)
    y += [(-14, 0, band(rng, n, 1500 + 900 * np.arange(n) / n, .5, 512) * np.minimum(1, np.arange(n) / n * 2) * np.minimum(1, 25 * (1 - np.arange(n) / n))), (-6, min(t, dur), struck(rng, 'ceramic', 1.04 * f, .4, .5))]
    return place(stack(*y), pan)


def tin_sign(rng, dur=.32, pan=0):
    """A tin sign on two hooks turns over: the sheet bends and wobbles, hooks squeak, it claps shut after `dur` seconds."""
    n = samples(dur)
    v = bell(n, .5 * dur, .6)
    wob = band(rng, n, 190 + 170 * v, .25, 1024) * v
    return place(stack((0, 0, wob), (-9, 0, band(rng, n, 1400, .5, 512) * v * wander(rng, n, 50, 4)), (1, .95 * dur, struck(rng, 'metal', 285, .6, .30)), (-3, .95 * dur, struck(rng, 'board', 420, .6)),
                       (-10, .95 * dur + .06, struck(rng, 'metal', 300, .4, .2)), (-12, 0, struck(rng, 'metal', 1700, .4, .05))), pan)


def dishwater(rng, dur=.5, turn=.24, pan=0):
    """Inside a dishwasher that runs: the arm turns, its jets run over tin, cups and plates, once per half turn against the door."""
    n = samples(dur)
    t = np.arange(n) / SR
    beat = .35 + .65 * np.abs(np.sin(np.pi * t / turn)) ** 1.5
    v = np.minimum(1, t / .03) * np.minimum(1, (dur - t) / .06)
    return place(stack((0, 0, band(rng, n, 1700, 1.1) * beat * v * wander(rng, n, 30, 2)), (-3, 0, band(rng, n, 330, .7) * beat * v), (-5, 0, drops(rng, n, 260 * v, 500, 2400, .010)), (-11, 0, grains(rng, n, 220 * beat * v, 1500, 4500, .0016, .8))), pan)


def fridge(rng, dur=.5, shut=False, hum=2.0, pan=0):
    """The door of a refrigerator. Opening: the rubber seal lets go with a smack, bottles in the door touch, the compressor hums (for `hum` seconds). shut=True: the seal sucks itself tight, the hum is gone."""
    y = [(-60, 0, np.ones(samples(.2)) * 1e-6)]
    if shut:
        n = samples(dur)
        v = bell(n, .7 * dur, .8)
        y += [(-9, 0, band(rng, n, 260 + 260 * v, .8) * v), (0, .92 * dur, burst(rng, samples(.3), 120, .7, .045)), (-3, .92 * dur, struck(rng, 'board', 190, .5, 1.2)), (-6, .92 * dur, burst(rng, samples(.1), 700, .8, .014)),
              (-14, .92 * dur + .03, struck(rng, 'glass', 1500, .4, .07)), (-17, .92 * dur + .08, struck(rng, 'glass', 1720, .4, .06))]
        return place(stack(*y), pan)
    n = samples(.12)
    m = samples(hum)
    t = np.arange(m) / SR
    y += [(0, 0, burst(rng, samples(.2), 520, .9, .012)), (-3, 0, band(rng, n, curve(n, (0, 500), (.12, 1400)), .4, 256) * bell(n, .03)), (-5, .02, burst(rng, samples(.3), 140, .7, .03)), (-14, .16, struck(rng, 'glass', 1480, .4, .08)),
          (-16, .27, struck(rng, 'glass', 1700, .4, .07)), (-13, .02, (sum(np.sin(2 * np.pi * 50 * k * t + k) / k for k in (1, 2, 3, 4, 6)) + .5 * band(rng, m, 320, .8)) * np.minimum(1, t / .15) * np.minimum(1, (hum - t) / .12))]
    return place(stack(*y), pan)


def cup_ring(rng, wet=.7, lift=.0, pan=0):
    """A wet cup is set on wood and leaves its ring: thick porcelain, a kiss of water under it. lift > 0: it comes off again after `lift` seconds, the ring lets go."""
    y = [(0, 0, struck(rng, 'ceramic', 980 * rng.uniform(.97, 1.03), .35, .35)), (-1, 0, struck(rng, 'wood', 215, .4, .9)), (-9, .001, burst(rng, samples(.1), 300, .7, .012)), (-22 + 14 * wet, .004, drops(rng, samples(.12), 130, 700, 2400, .006, .2)), (-9, .05, struck(rng, 'ceramic', 1010, .25, .3))]
    if lift:
        y += [(-12 + 6 * wet, lift, burst(rng, samples(.07), 1100, .6, .007)), (-13 + 6 * wet, lift + .01, drops(rng, samples(.09), 90, 900, 2600, .006, .4))]
    return place(stack(*y), pan)


def cloth_pull(rng, dur=.42, size=1.4, pan=0):
    """The tablecloth is pulled away under the things: linen races over wood, its end cracks like a whip."""
    n = samples(dur)
    v = bell(n, .62 * dur, .7)
    a = cloth(rng, dur, .62 * dur, size, .5).sum(axis=1)
    return carry(stack((0, 0, a), (-1, 0, band(rng, n, 900 * (.6 + 1.0 * v), .8, 512) * v * wander(rng, n, 40, 3)), (-7, 0, band(rng, n, 210, .7) * v), (-4, .8 * dur, burst(rng, samples(.1), 1700, 1.0, .006)), (-6, .8 * dur, burst(rng, samples(.15), 330, .8, .014))), pan, v)


def scratch(rng, dur=.24, pan=0):
    """A metal finger scratches a smooth shell, thinking: two short strokes, thin and a little hollow."""
    n = samples(dur)
    y = []
    for s, k in ((0, 0), (.5 * dur, -3)):
        m = samples(.42 * dur)
        v = bell(m, .15 * dur, .6)
        y += [(k, s, band(rng, m, 2300 * (.8 + .4 * v), .4, 512) * v * wander(rng, m, 120, 5)), (k - 6, s, band(rng, m, 760, .3, 512) * v)]
    return place(stack(*y, (-60, 0, np.ones(n) * 1e-6)), pan)


def run_out(rng, dur=1.0, peak=.45, size=1.0, stop=.6, pan=0):
    """A table is pulled out, longer and longer: wood glides on waxed runners, the hollow top hums, the new leaf drops against its stop."""
    n = samples(dur)
    v = bell(n, peak, .55)
    y = [(0, 0, band(rng, n, 240 / size ** .5 * (.7 + .5 * v), .5, 2048) * v * wander(rng, n, 13, 2)), (-4, 0, band(rng, n, 980 * (.6 + .6 * v), .7, 512) * v ** 1.2 * wander(rng, n, 37, 3)), (-13, 0, grains(rng, n, 320 * v, 900, 3600, .0011, .8))]
    y += [(-14, t, struck(rng, 'wood', rng.uniform(300, 360), .35, .6)) for t in on_path(v, max(2, int(6 * dur)))]
    y += [(-60 + 60 * stop, .95 * dur, struck(rng, 'wood', 165 / size ** .5, .55, 1.2)), (-60 + 54 * stop, .95 * dur, struck(rng, 'metal', 980, .5, .05))]
    return carry(stack(*y), pan, v)


def enamel_lid(rng, dur=.35, pan=0):
    """A heavy enamelled lid is lifted off its pot: it rings low, scrapes along the rim, drops of water fall back."""
    n = samples(dur)
    v = bell(n, .3 * dur, .6)
    return place(stack((0, 0, struck(rng, 'metal', 372, .4, .55)), (-3, 0, struck(rng, 'ceramic', 640, .4, 1.1)), (-6, .01, band(rng, n, 2100, .4, 512) * v * wander(rng, n, 60, 4)), (-9, .02, struck(rng, 'metal', 391, .3, .4)), (-14, .12, drops(rng, samples(.4), 26, 800, 2300, .012))), pan)
