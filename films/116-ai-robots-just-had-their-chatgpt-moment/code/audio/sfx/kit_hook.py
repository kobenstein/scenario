"""Instruments for the kitchen, the table and the machines of the hook and stations 1 to 3 (kit_s1.py to kit_s3.py take them over). Same rules as kit.py; what the whole film shares lies in kit.py."""
import numpy as np

from foley import carry, on_path, pulses, soft
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander


def gas(rng, dur=2.0, light=.0, size=1.0, pan=0):
    """The burner of a stove. light > 0: the igniter ticks, after `light` seconds the ring of flames jumps on with a soft blow; then it burns quietly, blue and round."""
    n = samples(dur)
    t = np.arange(n) / SR
    on = np.clip((t - light) / .035, 0, 1) if light else np.minimum(1, t / .2)
    v = on * (1 + 1.5 * np.exp(-np.maximum(0, t - light) / .16) * bool(light))
    y = [(0, 0, band(rng, n, 185 / size ** .4, .8, 2048) * v * wander(rng, n, 12, 1.8)), (-4, 0, band(rng, n, 620, .8) * v * wander(rng, n, 23, 2)), (-13, 0, band(rng, n, 2500, .9) * v * wander(rng, n, 31, 2)), (-19, 0, grains(rng, n, 30 * on, 900, 3600, .0011, .8))]
    if light:
        y += [(0, light, burst(rng, samples(.4), 120 / size ** .5, .8, .055)), (-4, light, burst(rng, samples(.3), 430, .9, .03))]
        y += [(-8, s, struck(rng, 'ceramic', 2900, .7, .05)) for s in np.arange(.02, light - .03, .11)]
    return place(stack(*y)[:n], pan)


def sizzle(rng, dur=2.0, hot=.6, peak=None, pan=0):
    """Food in hot oil: a dense hiss of tiny bubbles, now and then one spits. peak = it swells there (something is tossed), otherwise it stands."""
    n = samples(dur)
    v = bell(n, peak, .5) * .8 + .2 if peak else np.ones(n)
    v = v * np.minimum(1, np.arange(n) / samples(.06)) * np.minimum(1, (n - np.arange(n)) / samples(.15))
    return place(stack((0, 0, grains(rng, n, 2600 * v * wander(rng, n, 9, 3), 2200, 8500, .0005, .8) * v), (-3, 0, band(rng, n, 4300, .8) * v * wander(rng, n, 28, 3)), (-7, 0, drops(rng, n, 120 * v, 800, 3000, .005, .3)),
                       (-24 + 16 * hot, 0, grains(rng, n, 24 * v, 1300, 4800, .0022, 1.2)), (-13, 0, band(rng, n, 420, .8) * v * wander(rng, n, 13, 3))), pan)


def steam(rng, dur=.8, peak=.15, high=5200, wet=.2, pan=0):
    """Steam pushes out: a nozzle of a coffee machine, a lid that lifts, a dishwasher that opens (high = 2200)."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, band(rng, n, high * (.8 + .25 * v), .55, 512) * v * wander(rng, n, 24, 1.5)), (-6, 0, band(rng, n, .35 * high, .8) * v ** 1.4 * wander(rng, n, 17, 2.5)), (-24 + 16 * wet, 0, drops(rng, n, 130 * v, 900, 3800, .005, .2))), pan, v)


def static(rng, dur=2.0, pan=0):
    """Snow on an old television: noise through a small speaker in a wooden case, it flickers, the picture tube hums."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.012)) * np.minimum(1, (n - np.arange(n)) / samples(.012))
    t = np.arange(n) / SR
    return place(stack((0, 0, band(rng, n, 2300, 1.0, 512) * v * wander(rng, n, 60, 1.6)), (-6, 0, band(rng, n, 620, .6) * v), (-16, 0, sum(np.sin(TAU * 60 * k * t) / k for k in (1, 2, 3, 5)) * v)), pan)


def knead(rng, size=1.0, pan=0):
    """Both hands lean into dough: it gives, sticks a little, the board under it takes the weight."""
    n = samples(.42)
    v = curve(n, (0, .4), (.06, 1), (.18, .5), (.30, .7), (.42, 0))
    return place(stack((0, 0, burst(rng, n, 125 / size ** .4, .7, .038)), (-4, 0, band(rng, n, 420 / size ** .4, .6) * v * wander(rng, n, 30, 3)), (-8, 0, grains(rng, n, 160 * v, 350, 1500, .003, .8)), (-9, .02, struck(rng, 'wood', 150, .3)),
                       (-15, .2, band(rng, samples(.2), 1500, .7) * bell(samples(.2), .08))), pan)


def current(rng, dur=.8, note='C4', to=None, peak=.5, buzz_=.5, pan=0):
    """The cyan light runs through his arms: a soft electric hum that glides from note to note, a fine crackle runs ahead of it, no danger in it."""
    n = samples(dur)
    v, u = bell(n, peak * dur, .6), np.arange(n) / n
    f = hz(note) * (hz(to or note) / hz(note)) ** (u * u * (3 - 2 * u))
    run = TAU * np.cumsum(f) / SR
    x = sum(a * np.sin(k * run + rng.uniform(0, 6)) for k, a in ((1, 1), (2, .5), (3, .28), (5, .14), (7, .08))) * (1 + .18 * np.sin(TAU * 24 * np.arange(n) / SR))
    return carry(stack((0, 0, x * v), (-10, 0, band(rng, n, 4 * f, .10, 2048) * v ** 1.3), (-28 + 14 * buzz_, 0, grains(rng, n, 150 * v, 2600, 7500, .0006, .8))), pan, v + .02)


def shave(rng, dur=1.4, peak=.6, pan=0):
    """A sharp blade takes the peel off an apple in one long ribbon: wet and crisp, it runs, hardly stops, runs."""
    n = samples(dur)
    v = bell(n, peak, .35) * np.clip(wander(rng, n, 5, 3), .3, 1.3)
    return place(stack((0, 0, band(rng, n, 2700 * (.8 + .25 * v), .6, 512) * v * wander(rng, n, 85, 3)), (-4, 0, grains(rng, n, 900 * v, 1200, 5200, .0010, .8) * v), (-9, 0, drops(rng, n, 110 * v, 900, 3000, .005, .3)), (-9, 0, band(rng, n, 520, .6) * v)), pan)


def pan_iron(rng, pitch=310, hard=.5, ring=.35, lid=0.0, pan=0):
    """An iron pan is put down or touched: dull, heavy, short. lid 0 .. 1 = the glass lid on it rattles after."""
    y = [(0, 0, struck(rng, 'metal', pitch, hard, ring)), (-3, 0, struck(rng, 'board', .52 * pitch, .6, 1.2)), (-6, .001, struck(rng, 'metal', 1.43 * pitch, .8 * hard, .7 * ring))]
    t, gap = .05, .075
    while lid and gap > .02:
        y += [(-22 + 15 * lid - 60 * t, t, struck(rng, 'glass', rng.uniform(1150, 1350), .5, .12)), (-26 + 15 * lid - 60 * t, t, struck(rng, 'metal', 1900, .4, .04))]
        t, gap = t + gap, .82 * gap
    return place(stack(*y), pan)


def cutlery(rng, dur=.35, peak=.06, rate=60, ring=.22, pan=0):
    """Forks and spoons slide against each other in a drawer or in a glass: thin steel, many short touches."""
    n = samples(dur + .15)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .6)
    y = [(-16, 0, grains(rng, n, 420 * v, 2400, 7000, .0010, .8)), (-3, 0, struck(rng, 'metal', rng.uniform(1700, 2100), .5, ring))]
    y += [(rng.normal(-4, 3), i / SR, struck(rng, 'metal', rng.uniform(1500, 3600), .45, ring * rng.uniform(.5, 1.2))) for i in np.flatnonzero(rng.random(n) < rate * v / SR)]
    return place(stack(*y)[:n], pan)


def flyby(rng, dur=.8, peak=.4, low=140, high=700, edge=.3, pan=0):
    """The camera flies through a thing into the next picture: air, soft and round, darker than synth.air."""
    n = samples(dur)
    v = bell(n, peak)
    c = low * (high / low) ** v
    return place(stack((0, 0, band(rng, n, .6 * c, .7, 2048) * v ** 1.3), (-2, 0, band(rng, n, c, .7) * v ** 2 * wander(rng, n, 9, 1.8)), (-27 + 12 * edge, 0, band(rng, n, 3.6 * c, .7) * v ** 3 * wander(rng, n, 15, 2))), pan, v)


def cards(rng, stiff=.6, on='cloth', pan=0):
    """A card of firm cardboard lands or snaps upright: a flat slap, its edge ticks."""
    n = samples(.2)
    under = [(-7, 0, struck(rng, 'wood', 230, .35, .7))] if on == 'wood' else [(-6, 0, burst(rng, n, 210, .7, .016))]
    return place(stack((0, 0, struck(rng, 'board', 380 + 240 * stiff, .5 + .3 * stiff, .9)), (-3, 0, burst(rng, n, 1300 + 900 * stiff, .9, .005)), (-11, .028, struck(rng, 'board', 640, .4, .6)), *under), pan)


def wheel_turn(rng, dur=.8, peak=.4, of='wood', pitch=150, stop=1.0, pan=0):
    """A big wooden disc turns on its axle and drops into its catch: the axle rubs and groans, spokes pass, a deep knock at the end."""
    n = samples(dur)
    v = bell(n, peak, .5)
    y = [(0, 0, band(rng, n, pitch * (.8 + .5 * v), .4, 2048) * v * wander(rng, n, 14, 3)), (-6, 0, band(rng, n, 5 * pitch * (.7 + .5 * v), .6) * v * wander(rng, n, 33, 3))]
    y += [(-13, t, struck(rng, of, rng.uniform(2.2, 2.7) * pitch, .35, .6)) for t in on_path(v, int(9 * dur) + 2)]
    y += [(-60 + 62 * stop, .96 * dur, struck(rng, of, pitch, .6, 1.4)), (-60 + 58 * stop, .96 * dur, burst(rng, samples(.3), 95, .7, .04)), (-60 + 52 * stop, .96 * dur + .02, struck(rng, 'metal', 720, .5, .08))]
    return place(stack(*y), pan)


def typing(rng, dur=.8, rate=11, pan=0):
    """Fingers on a laptop at night: soft flat keys, an uneven rhythm, the space bar a little lower."""
    y, t = [(-60, 0, np.ones(samples(dur)) * 1e-6)], .01
    while t < dur - .08:
        f = 260 if rng.random() < .18 else rng.uniform(420, 620)
        y += [(rng.normal(0, 1.5), t, struck(rng, 'board', f, .5, .5)), (rng.normal(-5, 1.5), t, burst(rng, samples(.03), 2100, .8, .0022)), (-12, t + .045, burst(rng, samples(.02), 3000, .7, .0012))]
        t += rng.uniform(.6, 1.5) / rate
    return place(stack(*y), pan)
