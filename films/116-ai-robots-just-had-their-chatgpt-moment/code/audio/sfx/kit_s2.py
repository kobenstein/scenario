"""Instruments of station 2: the tram, wet fingers, the soup of letters, the pot, the four people in the dark. Everything of kit_hook.py and kit_s1.py is here as well."""
import numpy as np

from kit_s1 import *  # noqa: F401,F403
from foley import carry, on_path, pulses, rung, soft
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide


def tram(rng, dur=4.0, rate=1.55, speed=1.0):
    """Inside a tram: wheels hum on the rails, every joint of the track knocks twice, straps and window panes rattle a little. speed = curve points [(second, 0..1)] or a number."""
    n = samples(dur)
    v = curve(n, *speed) if isinstance(speed, (list, tuple)) else np.full(n, float(speed))
    y = wide(lambda: stack((0, 0, band(rng, n, 115 * (.55 + .45 * v), .5, 4096) * v * wander(rng, n, 3, 1.5)), (-5, 0, band(rng, n, 390 * (.5 + .5 * v), .5, 2048) * v * wander(rng, n, 7, 2)),
                           (-15, 0, band(rng, n, 1500, .8) * v ** 2 * wander(rng, n, 11, 3)), (-15, 0, grains(rng, n, 26 * v, 1200, 3800, .0016, .8))))
    at, layers = .25, [(0, 0, y)]
    way = np.cumsum(v) / SR * rate
    for k in range(int(way[-1]) + 1):
        i = np.searchsorted(way, k + .3)
        if i < n - samples(.25):
            for d, l in ((0, -5), (.085, -7)):
                layers.append((l + 6 * (v[i] - 1), i / SR + d, place(stack((0, 0, burst(rng, samples(.2), 150, .7, .022)), (-6, 0, struck(rng, 'metal', 460, .4, .08))), .3 * (-1) ** k)))
    return stack(*layers)


def brake(rng, dur=.7, peak=.35, pan=0):
    """A tram brakes: iron shoes on iron wheels sing, the pitch sinks with the speed, the floor shudders, one last jolt."""
    n = samples(dur)
    v = bell(n, peak, .6)
    f = curve(n, (0, 1500), (.5 * dur, 1320), (dur, 980))
    y = [(0, 0, band(rng, n, f, .05, 2048) * v * wander(rng, n, 24, 3)), (-7, 0, band(rng, n, 2.41 * f, .05, 1024) * v ** 1.5 * wander(rng, n, 31, 3)), (-2, 0, band(rng, n, 210, .6, 2048) * v * wander(rng, n, 17, 4)), (-9, 0, band(rng, n, 3300, .8) * v)]
    y += [(-3, .93 * dur, burst(rng, samples(.3), 105, .7, .045)), (-9, .93 * dur, struck(rng, 'metal', 330, .5, .12))]
    return carry(stack(*y), pan, v + .05)


def finger_squeak(rng, pitch=900, dur=.10, up=1.35, pan=0):
    """A wet fingertip grips glass: it slides for a moment, squeaks, holds."""
    n = samples(dur)
    v, u = bell(n, .4 * dur, .6), np.arange(n) / n
    f = pitch * up ** u * wander(rng, n, 30, .4)
    x = pulses(rng, n, f, 5) * v
    return place(stack((0, 0, x), (-8, 0, band(rng, n, 2.2 * f, .3, 256) * v), (-6, .75 * dur, burst(rng, samples(.1), 520, .8, .008)), (-9, .8 * dur, struck(rng, 'glass', 1250, .2, .15))), pan)


def wet_paper(rng, dur=.5, peak=.35, rip=0.0, pan=0):
    """Paper that has soaked up water: it does not crackle, it gives. rip > 0: fibre after fibre lets go, at 1 the last ones all at once."""
    n = samples(dur)
    v = bell(n, peak, .7)
    y = [(-2, 0, grains(rng, n, 420 * v, 380, 1700, .0024, .9)), (-6, 0, band(rng, n, 560 * (.8 + .5 * v), .7) * v * wander(rng, n, 28, 4)), (-14, 0, drops(rng, n, 40 * v, 700, 2200, .007, .2))]
    if rip:
        u = np.arange(n) / n
        w = u ** (1 + 1.5 * rip)
        y += [(-6 + 8 * rip, 0, grains(rng, n, (60 + 900 * rip) * w, 1100, 4200, .0012, 1.0) * (.3 + .7 * w)), (-8 + 6 * rip, 0, band(rng, n, 1700 * (.7 + .6 * w), .7, 512) * w ** 2 * wander(rng, n, 55, 5))]
    return place(stack(*y) * np.minimum(1, (n - np.arange(n)) / samples(.02)), pan)


def spoon(rng, on='tile', pitch=2050, hops=3, gap=.11, pan=0):
    """A small spoon lands: the bowl hits first, the handle claps after it, it hops and rocks until it lies."""
    f, under = pitch * rng.uniform(.95, 1.05), {'tile': ('ceramic', 760), 'wood': ('wood', 330), 'paper': ('board', 420)}[on]
    y, t, l = [], 0.0, 0.0
    for i in range(2 * hops + 2):
        y += [(l, t, struck(rng, 'metal', f * (1.0 if i % 2 == 0 else 1.31) * rng.uniform(.98, 1.02), .55, .22)), (l - 4, t, struck(rng, *under, .5, .4))]
        t, l, gap = t + gap * (.45 if i % 2 == 0 else .75), l - rng.uniform(2.2, 3.4), .86 * gap
    return place(stack(*y), pan)


def twirl(rng, dur=1.2, rate=5.0, pan=0):
    """A thin thing flies and turns over itself: a breath of air at every half turn, fainter with the way."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.abs(np.sin(np.pi * rate * t)) ** 3 * curve(n, (0, .2), (.12 * dur, 1), (dur, .35)) * np.minimum(1, (dur - t) / .03)
    return place(stack((0, 0, band(rng, n, 800 + 700 * v, .6, 512) * v), (-6, 0, band(rng, n, 2400, .6, 512) * v ** 2)), pan)


def toy(rng, note='G5', pan=0):
    """A toy glockenspiel: a small wooden mallet on a small steel bar, a child's idea of a triumph."""
    f = hz(note)
    return place(stack((0, 0, modes(rng, samples(.8), f * np.array([1, 2.76, 5.4]), [.55, .22, .08], [1, .4, .18])), (-9, 0, struck(rng, 'wood', 640, .5, .5)), (-20, 0, burst(rng, samples(.05), 3400, .8, .002))), pan)


def noodles(rng, dur=2.0, size=1.0, pan=0):
    """A heap of letter noodles on a plate that keeps running over: wet, slow, small bubbles, now and then one slaps down."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.2)) * np.minimum(1, (n - np.arange(n)) / samples(.2)) * wander(rng, n, 4, 2.5)
    y = [(0, 0, drops(rng, n, 22 * v, 240 / size ** .4, 1100 / size ** .4, .022, .3)), (-7, 0, band(rng, n, 520, .8) * v * wander(rng, n, 13, 5)), (-12, 0, grains(rng, n, 90 * v, 500, 2000, .003, .8))]
    y += [(rng.uniform(-9, -4), s, burst(rng, samples(.1), rng.uniform(450, 800), .7, .011)) for s in np.arange(.2, dur - .15, .37) + rng.uniform(-.08, .08, len(np.arange(.2, dur - .15, .37)))]
    return place(stack(*y)[:n], pan)


def soup_sea(rng, dur=4.0, busy=.5):
    """A sea of soup: long slow swells, thicker than water, thousands of small letters click against each other in the crests."""
    n = samples(dur)
    def ear():
        s = .35 + .65 * np.clip(wander(rng, n, .55, 5), 0, 1.6)
        return stack((0, 0, band(rng, n, 210 * (.8 + .4 * s), .9, 2048) * s), (-7, 0, band(rng, n, 760, .8) * s ** 2), (-11, 0, drops(rng, n, 30 * busy * s, 260, 1200, .02, .2)), (-17, 0, grains(rng, n, 260 * busy * s ** 2, 1500, 4200, .0018, .6)))
    e = np.minimum(1, np.arange(n) / samples(.4)) * np.minimum(1, (n - np.arange(n)) / samples(.3))
    return wide(ear) * e[:, None]


def swell(rng, dur=2.0, peak=1.3, pan=0):
    """One huge slow wave of soup lifts something: weight from below, a thick roar, the letters in it clatter softly."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 70 + 50 * v, .7, 4096) * v), (-1, 0, band(rng, n, 230 * (.6 + v), .8, 2048) * v ** 1.3 * wander(rng, n, 6, 2)), (-7, 0, band(rng, n, 900 * (.6 + .6 * v), .8) * v ** 2.2 * wander(rng, n, 14, 3)),
                       (-11, 0, grains(rng, n, 520 * v ** 2, 900, 3600, .0022, .8)), (-9, 0, drops(rng, n, 60 * v ** 2, 240, 900, .025, .25))), pan)


def tip_in(rng, dur=.7, stiff=.5, size=1.0, pan=0):
    """A wooden ladle tips over, paper slides out and slaps on thick soup: wood, sheets, a heavy wet splash at the end."""
    n = samples(dur)
    v = bell(n, .45 * dur, .6)
    y = [(-6, .02, struck(rng, 'wood', 210 / size ** .4, .4, 1.1)), (-4, 0, grains(rng, n, (300 + 500 * stiff) * v, 900, 4200, .0011, .9) * v), (-7, 0, band(rng, n, 1500 * (.6 + .7 * v), .7, 512) * v * wander(rng, n, 26, 4))]
    m = samples(.75)
    w = curve(m, (0, 0), (.03, 1), (.20, .55), (.75, 0))
    y += [(0, .9 * dur, burst(rng, m, 190 / size ** .4, .8, .055)), (-2, .9 * dur, burst(rng, m, 680, .9, .022)), (-6, .9 * dur + .03, drops(rng, m, 90 * w, 260, 1300, .02, .3)), (-9, .9 * dur, band(rng, m, 1500, .9) * w ** 2)]
    return place(stack(*y), pan)


def yawn(rng, dur=1.0, peak=.55, pan=0):
    """The gap between a huge iron pot and its lid opens like a mouth: iron grinds on iron, the hollow below begins to sound."""
    n = samples(dur + .9)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .5)
    push = band(rng, n, 420 * (.7 + .5 * v), .5, 1024) * v * wander(rng, n, 27, 6)
    body = sum(a * np.sin(TAU * f * np.arange(samples(1.1)) / SR) * fall(samples(1.1), d) for f, a, d in ((87, 1, .30), (131, .6, .24), (208, .5, .18), (349, .3, .12)))
    y = [(0, 0, rung(push, body)), (-4, 0, push), (-13, 0, band(rng, n, 1800, .6, 512) * v * wander(rng, n, 47, 6)), (-5, 0, band(rng, n, 66, .6, 4096) * np.maximum(v, .001))]
    e = np.minimum(1, (n - np.arange(n)) / samples(.4))
    return place(stack(*y)[:n] * e, pan)


def big_pot(rng, hard=.4, pan=0):
    """A knock on an empty iron pot as large as a room: deep, hollow, long."""
    return place(stack((0, 0, modes(rng, samples(2.6), [87.3, 131, 207.6, 311, 466, 698], [2.0, 1.5, 1.1, .7, .4, .22], [1, .8, .6, .45, .3 * (1 + hard), .2 * (1 + hard)], .002)), (-6, 0, burst(rng, samples(.3), 160, .8, .03)), (-12, 0, struck(rng, 'metal', 980, hard, .08))), pan)


def glass_slide(rng, dur=1.6, pan=0):
    """A full glass slides down a tilted table: it creeps, sticks, lets go, faster and faster; the water in it clucks."""
    n = samples(dur)
    u = np.arange(n) / n
    v = (.12 + .88 * u ** 2) * np.minimum(1, np.arange(n) / samples(.05)) * np.minimum(1, (n - np.arange(n)) / samples(.015))
    return carry(stack((0, 0, band(rng, n, 620 + 900 * v, .45, 1024) * v * wander(rng, n, 34, 4)), (-5, 0, band(rng, n, 1900 + 900 * v, .25, 1024) * v * wander(rng, n, 19, 5)), (-6, 0, band(rng, n, 230, .5, 2048) * v), (-12, 0, drops(rng, n, 9, 500, 900, .03, .1))), pan, v)


def bowed(rng, note='G4', dur=.7, peak=.35, pan=0):
    """One stroke on a violin: the hair bites, the string stands, a slow tremble, wood all around."""
    n = samples(dur)
    v = bell(n, peak, .45)
    t = np.arange(n) / SR
    f = hz(note) * 2 ** (.10 / 12 * np.sin(TAU * 5.4 * t) * np.clip(t / .25, 0, 1))
    x = pulses(rng, n, f, 14)
    f3 = np.fft.rfftfreq(2 * n, 1 / SR)
    wood = sum(a / (1 + ((f3 - c) / w) ** 2) for c, w, a in ((290, 60, 1), (470, 80, 1), (1100, 260, .7), (2600, 700, .35)))
    x = np.fft.irfft(np.fft.rfft(x, 2 * n) * wood, 2 * n)[:n]
    return place(stack((0, 0, x * v), (-17, 0, band(rng, n, 2900, .8) * v * wander(rng, n, 40, 3)), (-16, 0, burst(rng, samples(.08), 1500, .8, .012))), pan)


def rope_hit(rng, size=1.0, pan=0):
    """A skipping rope: it whistles round and slaps the floor."""
    n = samples(.24)
    v = bell(n, .17, .8)
    return place(stack((-6, 0, band(rng, n, 500 + 900 * v, .5, 512) * v), (0, .18, burst(rng, samples(.12), 900 / size, .9, .007)), (-4, .18, struck(rng, 'wood', 190, .4, .7))), pan)


def ring_gone(rng, note='G5', pan=0):
    """The cyan ring that remembers where the cup was, and goes out: a thin bright tone that sinks and crumbles."""
    n = samples(.62)
    t = np.arange(n) / SR
    f = hz(note) * 2 ** (-(t / .62) ** 1.6 * 7 / 12)
    e = np.minimum(1, t / .012) * np.exp(-t / .16) * np.minimum(1, (.62 - t) / .05)
    run = TAU * np.cumsum(f) / SR
    return place(stack((0, 0, (np.sin(run) + .4 * np.sin(2.01 * run) + .12 * np.sin(5.4 * run)) * e), (-14, .05, grains(rng, n, 160 * e, 2600, 6500, .002, .7))), pan)
