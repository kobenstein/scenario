"""What only station 9 needs, the silent night: a large hall whose lights go out, a loom of parcels, ping-pong balls, old television sets, the lid that comes back to the pan."""
import numpy as np

from foley import soft
from kit_s8 import corn, popstorm  # noqa: F401  (the same corn and the same popcorn as in station 8)
from synth import SR, TAU, band, bell, burst, creak, fall, grains, place, samples, stack, struck, wander


def breaker(rng, far=.5, pitch=1.0, up=False, pan=0):
    """The heavy switch of a row of ceiling lights in a large hall: a contactor falls, sheet metal of the lamps ticks after it. far 1 = at the other end of the hall. up=True: the row goes on, lighter, the tubes tick."""
    n = samples(.5)
    y = [(0, 0, burst(rng, n, 92 * pitch, .6, .040)), (-2, 0, struck(rng, 'board', 165 * pitch, .6, 1.2)), (-6, .004, struck(rng, 'metal', 410 * pitch, .5, .12)), (-11, .026, struck(rng, 'metal', 640 * pitch, .4, .07))]
    if up:
        y += [(-9, .05, struck(rng, 'glass', 1500 * pitch, .3, .06)), (-14, .11, struck(rng, 'glass', 1720 * pitch, .3, .05))]
    else:
        y += [(-19, .15, struck(rng, 'metal', 1900 * pitch, .3, .04)), (-23, .29, struck(rng, 'metal', 2150 * pitch, .3, .03))]
    return place(soft(stack(*y), 7000 * (1 - .82 * far)), pan)


def comb(rng, pan=0):
    """A loom as large as a hall: its wooden comb pushes a row of parcels home, soft weight, then the frame knocks. The same blow every time."""
    n = samples(.42)
    return place(stack((-1, 0, burst(rng, n, 120, .7, .036)), (0, 0, struck(rng, 'wood', 150, .4, 1.2)), (-6, .012, struck(rng, 'board', 270, .45, 1.0)), (-9, 0, burst(rng, n, 620, .9, .012)), (-12, .075, struck(rng, 'wood', 215, .35, .8)),
                       (-17, .02, grains(rng, n, 260 * fall(n, .06), 900, 3200, .0012, .8))), pan)


def carton(rng, size=1.0, hard=.4, pan=0):
    """A cardboard box is set down or touched: hollow, dry, dull."""
    n = samples(.3)
    return place(stack((0, 0, burst(rng, n, 190 / size ** .6, .6, .024)), (-3, 0, struck(rng, 'board', 165 / size ** .6, .25 + .3 * hard, 1.2)), (-9 + 4 * hard, 0, burst(rng, n, 950, .9, .007)), (-15, .012, grains(rng, n, 420 * fall(n, .05), 900, 3600, .0012, .8))), pan)


def pingpong(rng, hops=1, gap=.34, on='concrete', pan=0):
    """A table tennis ball: thin celluloid, a high hollow tock with no body below it. hops > 1: it jumps on, closer and closer. on = concrete, plastic, card."""
    y, t, level = [], 0.0, 0.0
    for _ in range(hops):
        f = 1180 * rng.uniform(.95, 1.06)
        own = [(0, 0, struck(rng, 'board', f, .55, .8)), (-5, 0, struck(rng, 'board', 2.45 * f, .5, .6)), (-9, 0, burst(rng, samples(.03), 5200, .8, .0009))]
        if on == 'card':
            own = [(0, 0, struck(rng, 'board', f, .3, .7)), (-4, 0, burst(rng, samples(.08), 260, .7, .012))]
        elif on == 'plastic':
            own.append((-5, 0, struck(rng, 'board', 620, .5, .8)))
        y.append((level, t, stack(*own)))
        t, gap, level = t + gap, gap * rng.uniform(.74, .82), level - rng.uniform(2.0, 3.2)
    return place(stack(*y), pan)


def balls(rng, dur=3.6, rate=26, peak=.5, pan=(0, .6)):
    """Over a hundred table tennis balls hop out of a box and away down a long aisle: the near ones single and clear, the far ones only a patter."""
    n = samples(dur)
    v, y, t = bell(n, peak * dur, .5), [], 0.0
    ends = pan if isinstance(pan, (tuple, list)) else (pan, pan)
    while t < dur - .12:
        u = t / dur
        away = np.clip(rng.beta(1.2 + 2.2 * u, 2.4 - 1.2 * u), 0, 1)                # 0 = at our feet, 1 = at the end of the aisle
        side = np.clip(ends[0] + (ends[1] - ends[0]) * away + rng.uniform(-.25, .25) * (1 - away), -.9, .9)
        x = pingpong(rng, 1)
        x = np.stack([soft(c, 14000 * (1 - .82 * away)) for c in x.T], axis=1) if away > .3 else x
        g = np.array([np.cos((side + 1) * np.pi / 4), np.sin((side + 1) * np.pi / 4)]) * 2 ** .5
        y.append((-3 - 17 * away + rng.normal(0, 2.5), t, x * g))
        t += rng.exponential(1 / (4 + rate * v[int(t * SR)]))
    return stack(*y)[:n]


def strap(rng, pan=0):
    """A leather belt with its buckle moves on its nail: leather creaks once, the buckle taps the wood."""
    return place(stack((-3, 0, creak(rng, .34, 300, .5).sum(axis=1)), (0, .21, struck(rng, 'metal', 1350, .4, .09)), (-6, .21, struck(rng, 'wood', 480, .4)), (-9, .33, struck(rng, 'metal', 1310, .3, .07))), pan)


def crt_off(rng, size=1.0, pan=0):
    """An old television set goes dark: the switch, the whistle of the tube falls away, dust crackles on the glass."""
    n = samples(.5)
    t = np.arange(n) / SR
    whistle = np.sin(TAU * np.cumsum(5200 * np.exp(-t / .10) + 240) / SR) * np.exp(-t / .07) * np.minimum(1, t / .003)
    return place(stack((0, 0, struck(rng, 'board', 240 / size, .6, .9)), (-5, .002, struck(rng, 'metal', 880, .5, .05)), (-11, .006, whistle), (-3, 0, burst(rng, n, 130, .6, .022)), (-15, .02, grains(rng, n, 420 * fall(n, .12), 3000, 9000, .0004, .9))), pan)


def clipjaw(rng, shut=True, pan=0):
    """The steel clamp of a clipboard: it opens with a creak of its spring, or snaps shut on the bare board."""
    if not shut:
        return place(stack((0, 0, creak(rng, .12, 1500, .6).sum(axis=1)), (-7, .05, struck(rng, 'metal', 1900, .3, .08))), pan)
    return place(stack((0, 0, struck(rng, 'metal', 980, .8, .07)), (-2, .001, struck(rng, 'board', 390, .8, 1.1)), (-8, .001, struck(rng, 'metal', 2300, .6, .06)), (-14, .03, struck(rng, 'metal', 1020, .4, .05))), pan)


def lid_down(rng, pan=0):
    """The glass lid lands on the iron pan and dances until it lies: the edge knocks closer and closer, the glass answers dully because the iron holds it."""
    y = [(0, 0, struck(rng, 'glass', 760, .65, .22)), (-2, 0, struck(rng, 'metal', 330, .6, .14)), (-3, 0, burst(rng, samples(.2), 170, .7, .025)), (-7, .001, struck(rng, 'glass', 1830, .6, .10))]
    t, gap = .125, .115
    for i in range(9):
        y += [(-6 - 2.1 * i, t, struck(rng, 'glass', 770 * rng.uniform(.98, 1.05), .4, .09)), (-9 - 2.1 * i, t, struck(rng, 'metal', 350 * rng.uniform(.97, 1.05), .4, .07))]
        t, gap = t + gap, gap * .80
    return place(stack(*y), pan)


def lid_dance(rng, dur=1.2, pan=0):
    """The pan boils over: the corn drums against the glass, the lid hops on the rim, quicker and higher all the time, steam hisses out. It has no end, somebody has to cut it off."""
    n = samples(dur)
    y, t = [], .02
    while t < dur - .01:
        u = t / dur
        for _ in range(1 + int(rng.random() < u)):
            y.append((-17 + 15 * u ** 1.3 + rng.normal(0, 2.5), t + rng.uniform(0, .015), corn(rng, 'glass', .3 + .7 * u, np.clip(pan + rng.uniform(-.25, .25), -.9, .9))))
        t += rng.exponential(1 / (7 + 42 * u ** 1.5))
    t = .30 * dur
    while t < dur - .01:
        u = t / dur
        y += [(-16 + 14 * u ** 1.6, t, place(struck(rng, 'metal', 345 * rng.uniform(.95, 1.06), .5, .07), pan)), (-14 + 13 * u ** 1.6, t, place(struck(rng, 'glass', 770 * rng.uniform(.96, 1.05), .5, .08), pan))]
        t += .115 - .07 * u + rng.normal(0, .006)
    v = np.linspace(0, 1, n) ** 2.2
    y.append((-9, 0, place(band(rng, n, 5200, .9) * v * wander(rng, n, 26, 3), pan)))
    y.append((-11, 0, place(band(rng, n, 260, .8, 2048) * v * wander(rng, n, 16, 4), pan)))
    return stack(*y)[:n]


def lamp_hum(rng, dur=2.4, note='F#2', out=False, pan=0):
    """One warm bulb over a table: the coil hums on the octave, very soft. It is cut off when the lamp goes out."""
    n = samples(dur)
    t = np.arange(n) / SR
    f = 440 * 2 ** (({'F#2': -27, 'C#3': -20, 'E2': -29}[note]) / 12)
    x = sum(a * np.sin(TAU * k * f * t + rng.uniform(0, 6)) for k, a in ((1, 1), (2, .6), (3, .22), (4, .16), (6, .06)))
    return place(stack((0, 0, x * wander(rng, n, 3, .5)), (-16, 0, band(rng, n, 1100, .8) * wander(rng, n, 2, 1))), pan)
