"""Recipes for the end (18:39 to 19:37): the page is not blank, she goes home, the door stays open."""
from klang import *


def pen_writes_on(rng):
    """The thought page goes on: the machine writes 'better hide th', letter by letter, and this time somebody reads it."""
    letters = [(.0, .08, .9), (.095, .06, .8), (.17, .05, .8), (.235, .06, .9), (.31, .05, .7), (.40, .08, 1), (.49, .05, .8), (.55, .06, .8)]
    return hall(rng, put(writing(rng, letters, 'nib', 1.25), (-.55, -.25)), 'small room', 4)


def wall_lever(rng):
    """She leans on the big brake lever by the window: the pawl counts the teeth, the rope tightens, the wheel in front of the window is held."""
    pawl = ratchet(rng, .33, ((0, 15), (.5, 25), (1, 14)), 'latch', 760, ('iron', 175), .0006)
    lock = layers((0, 0, strike(rng, 'iron', 148, .002, .45, -9)), (-4, .001, strike(rng, 'latch', 690, .0007, .9, -7)))
    rope = creak(rng, .28, 'reed', 190, ((0, 26), (1, 46)), breath=-10)
    return hall(rng, layers((-1, 0, put(pawl, -.5)), (0, .335, put(lock, -.45)), (-6, .10, put(rope, (-.45, .05)))), 'night office', 5)


def wind_in_leaves(rng):
    """The door is open, a branch hangs over the fields; the wind goes through its leaves once."""
    n = size(1.05)
    v = line(n, (0, 0), (.32, .8), (.52, 1), (1.05, 0))
    ear = lambda: layers((0, 0, flicks(rng, n, 2100 * v ** 1.5 * restless(rng, n, 9, 4), 1500, 6500, .0011, .8) * v), (-4, 0, noise(rng, n, 1900 + 900 * v, .9, .8) * v ** 1.5 * restless(rng, n, 16, 3)), (-6, 0, noise(rng, n, 300, .8, .9, 2048) * v))
    return hall(rng, around(ear), 'open')


def way_home(rng, length=15.96, first=.21, beat=.355):
    """She walks home through the open door, without a box. Soft steps on the path that get smaller and are gone after eight seconds; morning air, a few birds far away until the last picture."""
    n = size(length)
    out = np.zeros((n + SR, 2))
    for k in range(int(8.6 / beat)):
        t = first + k * beat + rng.normal(0, .006)
        away = 14 + 1.42 * t
        x = put(far(step(rng, 'gravel' if k % 5 == 3 else 'earth', rng.uniform(.9, 1.1)), 2.2 * away), .05 * (1 if k % 2 else -1))
        x = x / loud(x) * db(-20 * np.log10(away / 14) * 1.5 - 1.6 * max(0, t - 2.0) + rng.normal(0, 1))
        i = int(t * SR)
        out[i:i + len(x)] += x
    air = breeze(rng, length, .25, 330) * line(n, (0, 0), (1.2, 1), (length - 4.5, 1), (length, 0))[:, None]
    birds = np.zeros((n, 2))
    for at, side, tune in ((1.9, .5, 0), (3.35, .5, 0), (4.6, -.6, 1), (6.4, .3, 0), (7.1, -.65, 1), (8.9, .55, 2), (10.3, -.4, 1), (11.6, .4, 0), (13.1, -.7, 2)):
        x = put(far(bird(rng, tune), 60), side)
        x = x / loud(x) * db(rng.uniform(-5, 0))
        i = int((at + rng.uniform(-.2, .2)) * SR)
        birds[i:i + len(x)] += x[:n - i]
    birds = hall(rng, birds, 'valley', 9)[:n]
    return layers((0, 0, hall(rng, out, 'open', 2)), (-8, 0, air), (-9, 0, birds))


def bird(rng, tune):
    """A small bird: short notes that slide and tremble, breath in them; no note keeps its pitch."""
    notes = [((3100, 3900, .07), (3700, 2900, .09), (3300, 3500, .06)), ((4300, 3300, .05), (4100, 3200, .05), (4000, 3100, .05), (3800, 3000, .06)), ((2700, 3300, .12), (3600, 2600, .10))][tune]
    out, t = [], 0.0
    for a, b, d in notes:
        n = size(d * rng.uniform(.9, 1.15))
        u = np.arange(n) / n
        f = a * (b / a) ** (u ** rng.uniform(.7, 1.4)) * (1 + .018 * np.sin(TAU * rng.uniform(38, 62) * u * d)) * 2 ** rng.normal(0, .03)
        tone = np.sin(TAU * np.cumsum(f) / SR + np.cumsum(rng.normal(0, .03, n))) * np.sin(np.pi * u) ** 1.2 * restless(rng, n, 60, 1.5)
        out.append((rng.normal(0, 1.5), t, layers((0, 0, tone), (-13, 0, noise(rng, n, f, .2, .2, 512) * np.sin(np.pi * u)))))
        t += d + rng.uniform(.015, .06)
    return layers(*out)
