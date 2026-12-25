"""Instruments of the ending (sS.json): an old telephone, a cold car, a van, awnings, eggs, a drawer, a pin, a sail, a handshake, a hot noon.

Same rules as synth.py: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start
of a movement whose fastest point (or whose contact, where the text says so) lies `peak` seconds later. Everything is computed, nothing is sampled.
Things the film has shown before keep their voice: they come from the kits of their stations.
"""
import numpy as np

from kit_s1 import dime, frost, gem, on_path, roll, room, snip, varied_from      # noqa: F401  the sheet plays them by name
from kit_s2 import belt, birds, crowd, drip                         # noqa: F401
from kit_s3 import coin, drag, gust, leaves, loaf                   # noqa: F401
from synth import SR, TAU, band, bell, burst, curve, fall, grains, hz, modes, place, press, samples, stack, step, struck, wander, wide


def soft(x, corner):
    """Distance or glass in between: the highs above `corner` Hz fall away gently."""
    f = np.fft.rfftfreq(2 * len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, 2 * len(x), axis=0) / (1 + (f / corner) ** 2).reshape((-1,) + (1,) * (x.ndim - 1)), 2 * len(x), axis=0)[:len(x)]


def along(x, pan, v):
    """Mono to stereo on a path run through with speed v; what rings on after the movement stays where it ended."""
    return place(x, pan, np.r_[v, np.zeros(max(0, len(x) - len(v)))])


def fire(n, beat):
    """Pushes of a small four cylinder engine, never quite even; beat = firings per second, number or curve."""
    turn = np.cumsum(np.broadcast_to(beat, n)) / SR
    return np.clip(np.cos(TAU * turn), 0, 1) ** 3 + .55 * np.clip(np.cos(TAU * (turn + .53)), 0, 1) ** 4 + .25 * np.clip(np.cos(TAU * turn / 2), 0, 1) ** 2


# ── the telephone ────────────────────────────────────────────────────────────────────────────────────────────────────────
def gong(rng, note, dur=1.0):
    """One shell of a telephone bell: three partials, the high ones gone at once."""
    f = hz(note)
    return modes(rng, samples(dur), f * np.array([1, 2.74, 5.2]), np.array([.9, .38, .16]) * dur, [1, .42, .22], .0004)


def receiver(rng, size=1.0, notes=('E6', 'G#6'), pan=0):
    """The handset leaves its fork: Bakelite slides off, the hook springs up behind it, both shells of the bell are just touched."""
    y = [(-3, 0, struck(rng, 'ceramic', 610 / size, .45, .22)), (0, .034, struck(rng, 'ceramic', 470 / size, .5, .26)), (-6, .034, struck(rng, 'board', 170 / size, .5)),
         (-5, .062, struck(rng, 'metal', 690 / size, .5, .10)), (-9, .081, struck(rng, 'metal', 1080 / size, .4, .08))]
    return place(stack(*y, (-15, .066, gong(rng, notes[0])), (-18, .084, gong(rng, notes[1]))), pan)


def ringer(rng, dur=.4, notes=('E6', 'G#6'), far=.5, pan=0):
    """A bell with a clapper between two shells rings, far 0 .. 1 behind walls."""
    y, t, i = [], 0.0, 0
    while t < dur:
        y += [(rng.normal(-1, 1), t, gong(rng, notes[i % 2], .8)), (-15, t, burst(rng, samples(.03), 3000, .8, .0015))]
        t, i = t + rng.uniform(.95, 1.05) / 24, i + 1
    return place(soft(stack(*y), 9000 - 7200 * far), pan)


# ── the car, the van ─────────────────────────────────────────────────────────────────────────────────────────────────────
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
    return along(stack((0, 0, band(rng, n, (1700 + 1200 * v) * back, .8, 512) * v ** 1.4 * wander(rng, n, 60, 4)), (-7, 0, grains(rng, n, 1500 * v, 2400, 8800, .0005, .7) * v),
                       (-4, 0, band(rng, n, 380, .7) * v ** 1.2 * wander(rng, n, 18, 3)), (-24 + 18 * squeak, 0, soft(slip, 2600) - soft(slip, 420))), pan, v)


def wiper(rng, dur=.5, peak=.24, pan=0):
    """One stroke over a frozen pane: the blade breaks the ice loose, judders, squeals for a moment on the wet glass and knocks on its stop at the end."""
    n = samples(dur)
    v, t = bell(n, peak, .6), np.arange(n) / SR
    judder = .55 + .45 * np.cos(TAU * np.cumsum(17 + 16 * v) / SR)
    squeal = np.sin(TAU * np.cumsum(690 + 260 * v) / SR) * np.clip((t - .30 * dur) / .06, 0, 1) * v ** 2 * wander(rng, n, 24, 4)
    return along(stack((0, 0, band(rng, n, 1500 * (.7 + .7 * v), .9, 512) * v * judder * wander(rng, n, 30, 3)), (-2, 0, grains(rng, n, 2100 * v * np.exp(-2 * t / dur), 1900, 8000, .0007, 1.1)),
                       (-6, 0, band(rng, n, 210, .6, 2048) * v ** .7), (-17, 0, squeal), (-3, .93 * dur, struck(rng, 'board', 150, .5)), (-5, .93 * dur, burst(rng, samples(.12), 420, .8, .014)),
                       (-12, .93 * dur + .012, struck(rng, 'metal', 760, .3, .07))), pan, v)


def stopgo(rng, dur=2.5, halt=1.0, go=1.6, pan=0):
    """A delivery van rolls in, brakes, stands for a moment and pulls away: `halt` and `go` in seconds."""
    n = samples(dur)
    way = curve(n, (0, .9), (.55 * halt, 1), (.92 * halt, .10), (halt, 0), (go, 0), (go + .45 * (dur - go), .95), (dur, 1))
    level = curve(n, (0, 0), (.55 * halt, .85), (halt, .34), (go, .36), (go + .16, .75), (go + .5 * (dur - go), 1), (dur, 0))
    push = fire(n, curve(n, (0, 33), (halt, 19), (go, 19), (go + .22, 31), (go + .5 * (dur - go), 27), (dur, 40)))
    brake = band(rng, n, 2350, .05, 4096) * curve(n, (0, 0), (.62 * halt, 0), (.86 * halt, 1), (.99 * halt, 0), (dur, 0))
    return along(stack((0, 0, band(rng, n, 84, .6, 4096) * (.2 + push) * level), (-3, 0, band(rng, n, 235, .7) * (.3 + push) * level), (-7, 0, band(rng, n, 760 * (.8 + .5 * way), .8) * way ** 1.6 * np.minimum(1, 3 * level) * wander(rng, n, 17, 2)),
                       (-15, 0, band(rng, n, 1500, .8) * (.2 + push) * level ** 2), (-23, 0, brake), (-9, halt, struck(rng, 'metal', 210, .3, .10)), (-7, halt + .02, burst(rng, samples(.2), 120, .7, .04)),
                       (-12, go - .03, struck(rng, 'metal', 330, .4, .08))), pan, way + .002)


# ── shops, eggs, furniture ───────────────────────────────────────────────────────────────────────────────────────────────
def awning(rng, size=1.0, pan=0):
    """The bar of an awning reaches its end: the canvas slaps tight, the arms clack, the frame shivers."""
    n = samples(.34)
    return place(stack((0, 0, burst(rng, n, 300 / size ** .5, .8, .024 * size)), (-5, 0, burst(rng, n, 1250 / size ** .5, .9, .010)), (-6, .004, struck(rng, 'metal', 390 / size, .45, .08)),
                       (-8, .012, struck(rng, 'wood', 520 / size, .5, .7)), (-17, 0, grains(rng, n, 420 * fall(n, .07), 1500, 5600, .0009, .9)), (-13, .055, struck(rng, 'metal', 560 / size, .3, .06))), pan)


def egg(rng, on='carton', pan=0):
    """An egg is set down: the shell ticks, thin and closed, what holds it answers."""
    shell = modes(rng, samples(.07), 1480 * rng.uniform(.9, 1.12) * np.array([1, 1.63, 2.4]), [.045, .030, .018], [1, .55, .3], .0004)
    if on == 'cup':
        return place(stack((-5, 0, shell), (0, 0, struck(rng, 'ceramic', 1120, .35, .55)), (-9, 0, burst(rng, samples(.1), 260, .7, .012)), (-13, .045, struck(rng, 'ceramic', 1160, .2, .4))), pan)
    return place(stack((-4, 0, shell), (0, 0, struck(rng, 'board', 250, .25)), (-3, 0, burst(rng, samples(.12), 330, .8, .011)), (-15, .004, grains(rng, samples(.09), 900, 1600, 5200, .0006, .7))), pan)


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


def slats(rng, weight=1.0, pan=0):
    """A sign on a post shoots up out of the ground and stands: a push through the earth, the board claps, the post hums shortly."""
    n = samples(.30)
    return place(stack((0, 0, struck(rng, 'wood', rng.uniform(250, 330) / weight ** .5, .55, .9)), (-4, 0, burst(rng, n, 150 / weight ** .5, .7, .020)), (-6, .006, struck(rng, 'board', 390 / weight ** .5, .6)),
                       (-15, 0, grains(rng, n, 500 * fall(n, .04), 1100, 4200, .0010, .9))), pan)


# ── people ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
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


# ── wind and weather ─────────────────────────────────────────────────────────────────────────────────────────────────────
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
    return along(stack((-5, 0, band(rng, n, 430 / size ** .5, .9) * folds * v), (-13, 0, band(rng, n, 2100, .9) * folds ** 1.5 * v ** 1.5), (-20, 0, grains(rng, n, 620 * v * folds, 1500, 6500, .0008)),
                       (-13, 0, band(rng, n, 1450, .5, 512) * fallen ** 2 * wander(rng, n, 70, 5)), *line,
                       (0, fill, burst(rng, m, 105 / size ** .5, .7, .075 * size)), (-1, fill, burst(rng, m, 330 / size ** .5, .8, .036 * size)), (-7, fill, burst(rng, m, 1500, 1.0, .012))), pan, v + .02)


def cicadas(rng, dur=4, many=4):
    """Noon in summer: one cicada saws close by, the others further off in the dry trees; each swells, holds and lets go."""
    n = samples(dur)
    y = np.zeros((n, 2))
    for i in range(many):
        t = np.arange(n) / SR + rng.uniform(0, 9)
        saw = .10 + .90 * np.abs(np.sin(np.pi * np.cumsum(rng.uniform(6, 8) * wander(rng, n, 2, .3)) / SR)) ** 1.3
        rattle = .5 + .5 * np.sin(TAU * rng.uniform(95, 140) * t)
        y += place(band(rng, n, rng.uniform(4300, 5000) if i == 0 else rng.uniform(5200, 6800), .16, 512) * saw * rattle * (.6 + .4 * np.sin(TAU * t / rng.uniform(4, 7))),
                   rng.uniform(-.9, .9)) * 10 ** ((0 if i == 0 else rng.normal(-9, 2)) / 20)
    return y


def passer(rng, weight=.7, pan=0):
    """One step of somebody on the other side of a pane: only the heel comes through."""
    return soft(step(rng, 'stone', weight, pan=pan), 700)


def pane(rng, dur=2.0, rate=3.2):
    """A paper machine at work behind a shop window: only its dull beat comes through the glass."""
    return soft(press(rng, dur, rate), 620)


varied = varied_from(globals())
