"""Instruments that only part 2b needs (rows 2.31 to 2.56). Same rules as kit.py: a random generator first, a 48 kHz stereo array back, sample 0 is the moment of contact."""
import numpy as np

from foley import pulses, rung, soft
from synth import SR, TAU, band, bell, burst, curve, fall, grains, loud, modes, place, samples, stack, struck, wander


def cardoor(rng, near=1.0, pan=0):
    """The door of a good car falls shut: the lock clacks, the sheet metal gives a full low note, the rubber lip breathes out, the lock catches a second time.
    It is the same take every time, only `near` (0 = at the far end of the yard, 1 = beside us) opens it up: the joke is that nothing about it ever changes."""
    same = np.random.default_rng(43)
    n = samples(.62)
    t = np.arange(n) / SR
    body = np.sin(TAU * 74 * (t + .012 * (1 - np.exp(-t / .012)))) * fall(n, .085) * np.minimum(1, t / .0015)
    x = stack((0, 0, body), (-3, 0, burst(same, n, 210, .7, .034)), (-5, 0, struck(same, 'board', 168, .7, 1.2)), (-9, .001, struck(same, 'metal', 640, .5, .06)),
              (-11, 0, burst(same, n, 1700, 1.0, .006)), (-13, .034, struck(same, 'metal', 1150, .6, .05)), (-12, .036, struck(same, 'board', 330, .6)),
              (-21, .004, band(same, n, 700, .9) * fall(n, .07)))
    return place(soft(x, 650 + 9000 * near ** 1.5), pan)


def rooster(rng, size=1.0, dur=.92, pan=0):
    """A giant rooster folded from newspaper crows: a comb and paper buzz the four calls, a tin funnel makes them sharp, the sheets of its neck flap along."""
    n = samples(dur)
    t, u = np.arange(n) / SR, np.arange(n) / n
    level = curve(n, (0, 0), (.03, 1), (.10, .8), (.125, .06), (.155, 1), (.225, .8), (.25, .08), (.285, 1), (.40, .9), (.42, .3), (.47, 1.15), (.62 * dur + .1, 1), (dur, 0))
    pitch = curve(n, (0, 430), (.1, 470), (.14, 540), (.23, 560), (.27, 640), (.40, 690), (.47, 880), (.58, 910), (.74 * dur, 830), (dur, 470)) / size ** .5
    throat = pulses(rng, n, pitch * wander(rng, n, 60, .25), 11) * level
    bodies = [rung(throat, burst(rng, samples(.03), f / size ** .35, .28, .0045)) for f in (1250, 2350, 3500)]
    buzz = band(rng, n, 2900 / size ** .3, .6, 256) * level * (.35 + .65 * (np.sin(TAU * np.cumsum(pitch / 4) / SR) > 0))
    flaps = grains(rng, n, 90 * level, 900, 3600, .0022, .8)
    return place(stack((0, 0, bodies[0]), (-3, 0, bodies[1]), (-9, 0, bodies[2]), (-12, 0, buzz), (-15, 0, flaps), (-17, 0, rung(throat, modes(rng, samples(.12), [780, 1330, 2110], [.09, .07, .05], [1, .7, .5]))))
                 * np.minimum(1, (1 - u) * 14), pan)


def flashbulb(rng, size=1.0, pan=0):
    """An old press camera: the shutter ticks, the bulb goes off with a soft push of air, its glass crackles as it cools."""
    n = samples(.5)
    cool = grains(rng, n, 120 * np.exp(-np.arange(n) / SR / .13), 2600, 6200, .0014, .8)
    return place(stack((-10, 0, struck(rng, 'metal', 1500, .4, .05)), (0, .006, burst(rng, n, 330 / size, .8, .045)), (-6, .006, burst(rng, n, 1300, .9, .022)), (-19, .02, cool),
                       (-20, .01, band(rng, n, 3600, .5) * fall(n, .12))), pan)


def huff(rng, size=1.0, pan=0):
    """Somebody small is offended: two puffs through the nose, the second one longer. No voice."""
    n = samples(.52)
    v = curve(n, (0, 0), (.025, 1), (.10, .25), (.16, 0), (.185, 0), (.215, 1.15), (.32, .5), (.52, 0))
    return place(stack((0, 0, band(rng, n, 1150 / size, .55, 512) * v), (-7, 0, band(rng, n, 2300 / size, .4, 512) * v * wander(rng, n, 70, 3)), (-9, 0, band(rng, n, 420 / size, .6) * v)), pan)


def cough(rng, pitch=135, pan=0):
    """One person in a silent crowd coughs, twice, into a hand."""
    y = []
    for at, dur, f in ((0, .13, 1.0), (.27, .17, .9)):
        n = samples(dur)
        v = curve(n, (0, 0), (.008, 1), (.05, .5), (dur, 0))
        push = pulses(rng, n, pitch * f * wander(rng, n, 60, 1.2), 9) * v + .35 * rng.standard_normal(n) * v
        y += [(0, at, rung(push, burst(rng, samples(.02), 620, .5, .005))), (-5, at, rung(push, burst(rng, samples(.02), 1350, .4, .004))), (-9, at, burst(rng, n, 1900, .9, .02))]
    return place(soft(stack(*y), 2600), pan)


def rubbersole(rng, squeak=.5, pitch=1.0, pan=0):
    """A small rubber foot lands on tiles: a soft slap, and with `squeak` it turns a little on the spot."""
    n = samples(.13)
    v = curve(n, (0, 0), (.02, .5), (.045, 1), (.13, 0))
    f = 1050 * pitch * (1 + .16 * np.arange(n) / n) * wander(rng, n, 80, .2)
    chirp = pulses(rng, n, f, 1.6) * v * wander(rng, n, 130, 3)
    slap = struck(rng, 'board', 240 * pitch, .35)
    return place(stack((0, 0, slap), (-7, 0, burst(rng, samples(.06), 520 * pitch, .8, .009)), (-60 + 48 * squeak, .012, chirp / (loud(chirp) + 1e-9))), pan)
