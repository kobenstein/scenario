"""Instruments that only station 5 of film 116 needs: the rattling glass lid, the gas flame, the oracle ball, the heavy head, the glass bell, the steel rail, the plate that hits the floor. Same rules as kit.py."""
import numpy as np

from foley import carry, soft
from synth import SR, TAU, band, bell, burst, curve, fall, grains, hz, place, samples, stack, struck, wander


def lid_rattle(rng, dur=1.2, rate=(6, 22), size=1.0, pan=0):
    """A glass lid begins to dance on an iron rim: at first single knocks, then so fast that they grow together. rate = knocks per second at the start and at the end."""
    y, t, i = [(-60, 0, np.zeros(samples(dur + .2)) + 1e-9)], .01, 0
    while t < dur:
        u = t / dur
        f = rng.choice((1240, 1395, 1610)) / size ** .5 * rng.uniform(.98, 1.02)
        y += [(-9 + 9 * u + rng.normal(0, 1.5), t, struck(rng, 'glass', f, .45 + .2 * u, .13)), (-13 + 9 * u, t, struck(rng, 'metal', 415 / size ** .5, .4, .09)), (-15 + 9 * u, t, burst(rng, samples(.03), 2600, .9, .002))]
        t += (1 + rng.normal(0, .16)) / (rate[0] * (rate[1] / rate[0]) ** u)
    return place(stack(*y), pan)


def lid_off(rng, size=1.0, pan=0):
    """The lid is thrown off its pan: one bright knock of glass and iron, a puff of steam behind it."""
    n = samples(.5)
    t = np.arange(n) / SR
    puff = np.minimum(1, t / .02) * np.exp(-t / .10)
    return place(stack((0, 0, struck(rng, 'glass', 1180 / size, .6, .34)), (-4, 0, struck(rng, 'metal', 395 / size, .6, .22)), (-3, 0, burst(rng, n, 230, .8, .02)), (-8, .01, band(rng, n, 1900, 1.3) * puff)), pan)


def lid_back(rng, size=1.0, pan=0):
    """It falls back, tilts round twice on its rim and lies still."""
    at = np.array([0, .085, .15, .20, .235, .26])
    y = [(-3.2 * i, t, stack((0, 0, struck(rng, 'glass', (1130, 1290)[i % 2] / size, .55, .26)), (-3, 0, struck(rng, 'metal', (380, 430)[i % 2] / size, .5, .16)))) for i, t in enumerate(at)]
    return place(stack(*y, (-3, 0, burst(rng, samples(.1), 210, .8, .02))), pan)


def flame_ring(rng, dur=3.0, rise=.3, pan=0):
    """A ring of gas flames: soft low hiss with a flutter in it."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(rise)) * np.minimum(1, (n - np.arange(n)) / samples(.35))
    return place(stack((0, 0, band(rng, n, 330, .9, 4096) * v * wander(rng, n, 11, 2)), (-6, 0, band(rng, n, 1500, .9) * v * wander(rng, n, 17, 2)), (-15, 0, band(rng, n, 5200, .8) * v)), pan, .4)


def oracle(rng, dur=.9, peak=.35, wobble=2, pan=0):
    """The big black ball with an answer in its window: hollow plastic rolls over wood, stops, sways, and inside a die floats up through blue water."""
    n = samples(dur + .8)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak * dur, .6)
    way = np.cumsum(v) / SR * 5.5
    turn = .6 + .4 * np.cos(TAU * way)
    hollow = band(rng, n, 235, .22, 2048) * v * turn + .5 * band(rng, n, 520, .25, 1024) * v * turn
    y = [(0, 0, hollow), (-10, 0, grains(rng, n, 420 * v * turn, 700, 2800, .0016, .9))]
    for i in range(wobble):
        y.append((-8 - 5 * i, dur + .02 + .22 * i, struck(rng, 'board', (250, 285)[i % 2], .3, .8)))
    for i, t in enumerate(np.sort(rng.uniform(.6 * dur, dur + .55, 7))):
        m = samples(.07)
        s = np.arange(m) / SR
        y.append((-13 + rng.normal(0, 2), t, np.sin(TAU * (rng.uniform(330, 620) * s + rng.uniform(1500, 3200) * s * s)) * np.exp(-s / .018) * np.minimum(1, s / .003)))
    return place(stack(*y), pan)


def heavy_head(rng, dur=1.5, peak=.75, pan=0):
    """The giant turns his head: tons of metal on a dry bearing. A deep hum that starts slowly, teeth of a gear that pass one by one, the iron groans, then it stands with one blow."""
    n = samples(dur + .9)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), peak, .75)
    f = 58 + 34 * v
    run = TAU * np.cumsum(f) / SR
    hum = sum(a * np.sin(k * run + i) for i, (k, a) in enumerate(((1, 1), (2, .8), (3, .5), (5, .3), (7, .15)))) * v ** .8
    groan = TAU * np.cumsum(205 + 60 * v + 12 * np.log(wander(rng, n, 5, 6))) / SR
    y = [(0, 0, hum), (-7, 0, (np.sin(groan) + .6 * np.sin(2.02 * groan) + .3 * np.sin(3.1 * groan)) * v ** 1.5 * wander(rng, n, 24, 7)), (-6, 0, band(rng, n, 140, .8, 4096) * v), (-15, 0, band(rng, n, 1200, .8) * v ** 2 * wander(rng, n, 30, 5))]
    way = np.cumsum(v) / SR
    for t in np.searchsorted(way, np.arange(.03, way[-1], .062)) / SR:
        y.append((-12 + rng.normal(0, 1.5), t, struck(rng, 'metal', rng.uniform(235, 262), .45, .14)))
    y += [(-3, dur - .03, struck(rng, 'metal', 92, .4, .8)), (-4, dur - .03, burst(rng, samples(.4), 95, .7, .06))]
    return place(stack(*y), pan)


def bell_glass(rng, note='A#4', hard=.6, ring=1.0, pan=0):
    """A grain bangs from inside against a thick bell of laboratory glass."""
    f = hz(note)
    return place(stack((0, 0, struck(rng, 'glass', f, hard, .75 * ring)), (-5, 0, struck(rng, 'glass', 1.006 * f, hard, .9 * ring)), (-4, 0, burst(rng, samples(.05), 3300, .9, .003)), (-3, 0, struck(rng, 'glass', .5 * f, .3, .35 * ring))), pan)


def bell_down(rng, pan=0):
    """The bell of glass stands over the pan, its rim just touches the table: a dull seat, the air inside is shut off."""
    n = samples(1.0)
    v = np.exp(-np.arange(n) / samples(.22)) * np.minimum(1, np.arange(n) / samples(.01))
    return place(stack((0, 0, struck(rng, 'glass', 330, .3, .5)), (-3, 0, struck(rng, 'board', 150, .35, 1.2)), (-9, 0, band(rng, n, 262, .06, 8192) * v), (-10, .06, struck(rng, 'glass', 338, .25, .3))), pan)


def steel_bend(rng, dur=.85, up=True, pan=0):
    """A rim of steel is bent open into a long rail: it sings, the tone glides, and at the end it trembles like a saw blade."""
    n = samples(dur + 1.0)
    t, u = np.arange(n) / SR, np.clip(np.arange(n) / samples(dur), 0, 1)
    glide = u * u * (3 - 2 * u)
    f = 262 * 2 ** ((glide if up else 1 - glide) * 1.0) * (1 + .018 * np.clip(u - .7, 0, 1) / .3 * np.sin(TAU * 8.5 * t))
    v = np.minimum(1, t / .10) * np.where(t < dur, .35 + .65 * bell(n, .8 * dur, 1.4), 0)
    v = np.where(t < dur, v, v[samples(dur) - 1] * np.exp(-(t - dur) / .24)) * np.minimum(1, (n - np.arange(n)) / samples(.08))
    bend = np.clip((dur + .06 - t) / .12, 0, 1)
    run = TAU * np.cumsum(f) / SR
    tone = sum(a * np.sin(k * run + i) for i, (k, a) in enumerate(((1, 1), (1.505, .30), (2.76, .34), (3.93, .14), (5.4, .10))))
    return place(stack((0, 0, tone * v * wander(rng, n, 16, 2)), (-15, 0, band(rng, n, 2900, .7) * v * wander(rng, n, 40, 5) * bend), (-10, 0, band(rng, n, 180, .7, 4096) * v * bend)), pan)


def plate_slide(rng, dur=1.1, pan=0):
    """A plate slides down a steel rail, faster and faster: a glassy scrape that climbs, the rail trembles under it, and then it is gone."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, 12 * u) * (.10 + .9 * u ** 1.7) * np.minimum(1, (n - np.arange(n)) / samples(.07))
    f = 700 + 1500 * u ** 1.5
    squeal = TAU * np.cumsum(f * (1 + .006 * np.log(wander(rng, n, 12, 6)))) / SR
    return carry(stack((0, 0, band(rng, n, 1.6 * f, .22, 512) * v * wander(rng, n, 45, 5)), (-9, 0, (np.sin(squeal) + .4 * np.sin(1.83 * squeal)) * v * wander(rng, n, 33, 8)), (-8, 0, grains(rng, n, (120 + 700 * u) * np.minimum(1, 9 * u), 900, 3600, .0015, .9) * v ** .4), (-9, 0, band(rng, n, 210, .5, 2048) * v)), pan, v + .02)


def smash(rng, size=1.0, floor=1.0, pan=0):
    """The plate hits the tiles. First the blow and the break in the same moment, china bursts into some big and many small pieces, under it the floor gives a deep thump."""
    n = samples(1.6)
    y = [(0, 0, burst(rng, n, 1900, 1.4, .012)), (-1, 0, struck(rng, 'ceramic', 640 / size, .8, .5)), (-3, 0, struck(rng, 'ceramic', 910 / size, .8, .4)), (-3, 0, burst(rng, n, 330, .8, .03)),
         (-3 + 4 * floor, 0, burst(rng, n, 62, .6, .16)), (-6 + 4 * floor, .004, struck(rng, 'stone', 118, .5, 3.0))]
    for t in np.sort(rng.exponential(.055, 34)):
        y.append((-5 - 22 * t + rng.normal(0, 3), .004 + t, struck(rng, 'ceramic', np.exp(rng.uniform(np.log(900), np.log(4200))) / size ** .5, .6, rng.uniform(.3, .8))))
    late = fall(n, .16)
    return place(stack(*y, (-7, 0, grains(rng, n, 1500 * late, 2200, 8500, .0012, 1.0) * late ** .3)), pan, .5)


def hang(rng, dur=1.1, notes=('F6', 'C6', 'G#5', 'D#6'), pan=0):
    """The shards hang in the air and turn: the clink is stretched, each of them hums very quietly for itself, no beginning is heard."""
    n = samples(dur)
    v, t = bell(n, .4 * dur, .8), np.arange(n) / SR
    tone = sum(np.sin(TAU * hz(f) * t * (1 + .0007 * i) + i) * (.6 + .4 * np.sin(TAU * (1.7 + .6 * i) * t + 2 * i)) for i, f in enumerate(notes))
    ticks = [(-14 + rng.normal(0, 3), s, struck(rng, 'ceramic', rng.uniform(2200, 4800), .25, .8)) for s in np.sort(rng.uniform(.05, .85 * dur, 8))]
    return place(stack((0, 0, tone * v), (-14, 0, band(rng, n, 4200, .7) * v), *ticks), pan, .5)


def shards(rng, dur=.75, count=42, size=1.0, pan=0):
    """The pieces rain onto the tiles: big ones first with a little bounce, small ones after, the last few single."""
    y = []
    for t in np.sort(dur * rng.beta(1.6, 2.6, count)):
        f, k = np.exp(rng.uniform(np.log(1100), np.log(5200))) / size ** .5, rng.normal(-3, 3) - 7 * t / dur
        y.append((k, t, struck(rng, 'ceramic', f, .55, rng.uniform(.3, .9))))
        if rng.random() < .45:
            y.append((k - 7, t + rng.uniform(.035, .085), struck(rng, 'ceramic', 1.05 * f, .4, .4)))
    return place(stack(*y), pan, .6)


def floor_crack(rng, dur=.52, pan=0):
    """A jagged crack runs through the stone floor: it does not glide, it jumps from tile to tile, each jump a dry report, the ground groans under it."""
    n = samples(dur + .6)
    v = curve(n, (0, 1), (dur, .8), (dur + .12, .15), (n / SR, 0))
    jumps = np.array([0, .09, .16, .27, .34, .43, 1.0]) * dur
    y = [(0, 0, band(rng, n, 72, .8, 4096) * v), (-4, 0, grains(rng, n, 520 * v, 500, 3600, .0022, 1.1)), (-9, dur, grains(rng, samples(.45), 300 * fall(samples(.45), .15), 1200, 5200, .0012, .9))]
    for i, t in enumerate(jumps):
        k = (0, -4, -2, -5, -1, -4, 1)[i]
        y += [(k, t, burst(rng, samples(.2), rng.uniform(900, 1700), 1.3, .010)), (k - 1, t, struck(rng, 'stone', rng.uniform(170, 300), .6, 2.0)), (k - 2, t, burst(rng, samples(.3), 105, .7, .05))]
    return carry(stack(*y), pan, v + .02)


def toaster_lands(rng, size=1.0, pan=0):
    """A small toaster lands on its feet: thin tin, the crumb tray rattles, the springs inside sing after it."""
    return place(stack((0, 0, struck(rng, 'metal', 355 / size, .5, .14)), (-3, 0, burst(rng, samples(.2), 260, .8, .02)), (-6, .05, struck(rng, 'metal', 610, .5, .06)), (-9, .085, struck(rng, 'metal', 560, .5, .05)), (-10, .01, struck(rng, 'metal', 1330, .4, .38)), (-12, .02, struck(rng, 'metal', 1490, .4, .3))), pan)


def sock_lands(rng, size=1.0, pan=0):
    """A rolled sock lands: only cloth and a little weight."""
    n = samples(.25)
    return place(stack((0, 0, burst(rng, n, 170 / size, .8, .03)), (-7, 0, burst(rng, n, 620, 1.0, .018)), (-9, .05, burst(rng, n, 380, .9, .03))), pan)


def iron_foot(rng, size=1.0, ground=1.0, pan=0):
    """The iron foot comes down. A heavy blunt blow, the shoe rings short and low, the ground answers."""
    n = samples(1.3)
    return place(stack((0, 0, burst(rng, n, 120 / size, .8, .035)), (-1, 0, struck(rng, 'metal', 138 / size, .5, .22)), (-5, 0, struck(rng, 'metal', 367 / size, .6, .13)), (-5, 0, burst(rng, n, 900, 1.2, .007)), (-4 + 4 * ground, .006, burst(rng, n, 52, .5, .20)),
                       (-12, .05, struck(rng, 'metal', 590, .4, .08))), pan)


def fish_step(rng, size=1.0, low=0, pan=0):
    """A fish on two feet walks over stone: a small wet slap, the sole sucks itself loose again."""
    n = samples(.24)
    k = 1 - .12 * low
    lift = np.zeros(n)
    m = samples(.05)
    lift[samples(.11):samples(.11) + m] = np.sin(TAU * np.cumsum(np.linspace(420, 980, m) * k) / SR) * np.hanning(m)
    return place(stack((0, 0, burst(rng, n, 640 * k / size, .9, .010)), (-3, 0, burst(rng, n, 2300 * k, 1.1, .006)), (-4, 0, struck(rng, 'board', 215 * k / size, .4)), (-12, .10, lift), (-10, .015, grains(rng, samples(.09), 420, 1300, 4500, .0014, .9))), pan)


def book_lands(rng, size=1.0, pan=0):
    """An exercise book lands flat on a shelf, the pencil that comes with it clatters after."""
    n = samples(.2)
    return place(stack((0, 0, burst(rng, n, 260 / size, .8, .018)), (-2, 0, struck(rng, 'wood', 205, .4, .9)), (-6, 0, burst(rng, n, 1900, 1.1, .006)), *[(k, t, struck(rng, 'wood', f, .5, .5)) for k, t, f in ((-7, .09, 1180), (-10, .15, 1390), (-13, .195, 1240), (-16, .23, 1260))]), pan)


def block(rng, pitch=640, size=1.0, pan=0):
    """A little block of wood, set down or tipped over on paper."""
    return place(stack((0, 0, struck(rng, 'wood', pitch / size, .45, .7)), (-5, 0, burst(rng, samples(.08), 420, .9, .010)), (-10, .045, struck(rng, 'wood', 1.13 * pitch / size, .4, .5))), pan)


def card_flat(rng, size=1.0, pan=0):
    """A letter falls flat onto a wooden shelf: air is pressed out from under it, the wood answers a little."""
    n = samples(.2)
    return place(stack((0, 0, burst(rng, n, 480 / size, .9, .014)), (-4, 0, struck(rng, 'wood', 225, .35, .7)), (-4, 0, burst(rng, n, 2400, 1.1, .006)), (-12, .02, grains(rng, samples(.09), 500, 1800, 6000, .0006, .8))), pan)


def typing_far(rng, dur=2.2, rate=7.0, pan=0):
    """Several people type at a long bench, none of them close."""
    y, t = [(-60, 0, np.zeros(samples(dur)) + 1e-9)], .03
    while t < dur - .08:
        f = rng.choice((430, 520, 610))
        y += [(rng.normal(-3, 3), t, struck(rng, 'board', f * rng.uniform(.97, 1.03), .4, .5)), (rng.normal(-8, 2), t, burst(rng, samples(.03), rng.uniform(1700, 2600), .8, .002))]
        t += rng.exponential(.6 / rate) + .4 / rate
    return place(soft(stack(*y)[:samples(dur)], 4500), pan)


def click(rng, pitch=980, pan=0):
    """A light switch: a small spring lets go, plastic stops it."""
    return place(stack((-5, 0, struck(rng, 'board', .7 * pitch, .5, .4)), (0, .016, struck(rng, 'board', pitch, .6, .5)), (-6, .016, burst(rng, samples(.03), 2800, .9, .002))), pan)
