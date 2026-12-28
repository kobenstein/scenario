"""What only station 8 needs (the same job, another fate), some of it comes back in stations 9 and 10: the corn, the popcorn that fills the picture, the glass lid of the pan.
Same rules as in kit.py: first argument a random generator, the result a 48 kHz stereo array, everything is computed."""
import numpy as np

from foley import on_path, pulses, soft
from kit import pop, tin
from kit_s7 import screw_rattle  # the golden screw keeps its voice
from synth import SR, TAU, band, bell, burst, creak, curve, db, drops, fall, grains, place, samples, stack, struck, wander


# ── kitchen ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
def sizzle(rng, dur=1.0, peak=.08, hot=.6, pan=0):
    """Fat on a hot plate: a dry hiss with thousands of tiny spits in it, it jumps up and sinks back. hot = how many larger ones."""
    n = samples(dur)
    v = bell(n, peak, .5)
    return place(stack((0, 0, band(rng, n, 5600, .8, 512) * v * wander(rng, n, 30, 3)), (-3, 0, grains(rng, n, 1500 * v, 2400, 9500, .0005, 1.1)),
                       (-12 + 8 * hot, 0, grains(rng, n, 55 * v, 900, 3200, .0020, 1.0)), (-13, 0, band(rng, n, 900, .8) * v * wander(rng, n, 14, 4))), pan)


def flip(rng, size=1.0, pan=0):
    """A burger is turned: the edge of the spatula scrapes under it over the iron, a short way through the air, it slaps down on its other side and the fat jumps up. The slap comes 50 ms after the start."""
    m = samples(.15)
    scrape = band(rng, m, 2900 + 1300 * np.linspace(0, 1, m), .5, 512) * bell(m, .10) * wander(rng, m, 90, 4)
    n = samples(.42)
    slap = stack((0, 0, burst(rng, n, 330 / size ** .4, .9, .016)), (-4, 0, burst(rng, n, 1100, 1.0, .006)), (-9, 0, struck(rng, 'metal', 215, .3, .10)), (-8, .008, grains(rng, n, 1500 * fall(n, .16), 2600, 9500, .0005, 1.0)),
                 (-9, .008, band(rng, n, 5200, .8, 512) * fall(n, .15)))
    return place(stack((-13, 0, scrape), (0, .15, slap))[samples(.15) - samples(.05):], pan)          # only the end of the scrape is heard


def wetslap(rng, size=1.0, pan=0):
    """A whole fish lands: a wet flat slap, a second one from the tail, water between the scales."""
    n = samples(.45)
    one = stack((0, 0, burst(rng, n, 480 / size ** .5, 1.1, .012)), (-3, 0, burst(rng, n, 135 / size ** .5, .7, .030)), (-5, 0, burst(rng, n, 2100, 1.1, .006)))
    return place(stack((0, 0, one), (-9, .095, burst(rng, samples(.1), 760, 1.0, .009)), (-10, .004, drops(rng, n, 130 * fall(n, .10), 900, 3400, .010)), (-15, .01, band(rng, n, 3400, .9) * fall(n, .07))), pan)


def sheet(rng, dur=.9, size=1.0, hard=.4, pan=0):
    """A thin sheet of steel is held at its edge and wobbles: a dull thunder that bends up and down, no ring."""
    n = samples(dur)
    t = np.arange(n) / SR
    sway = np.sin(TAU * 5.2 * t + rng.uniform(0, 6)) * np.exp(-t / (.35 * dur))
    v = np.minimum(1, t / .012) * np.exp(-t / (.30 * dur))
    y = [(-4 * i, 0, band(rng, n, f / size ** .7 * (1 + .16 * sway), .10, 2048) * v * (1 + .5 * sway)) for i, f in enumerate((172, 268, 391, 560))]
    return place(stack(*y, (-13 + 12 * hard, 0, struck(rng, 'metal', 340 / size, .4 * hard + .2, .14)), (-17, 0, band(rng, n, 2300, .8) * v * np.abs(sway))), pan)


def rack(rng, size=1.0, pan=0):
    """A part is set into its holder on the line: sheet metal meets rubber blocks, two dowels catch. Always the same movement."""
    return place(stack((0, 0, burst(rng, samples(.2), 170, .7, .022)), (-3, 0, struck(rng, 'metal', 250 / size, .4, .12)), (-6, .018, struck(rng, 'metal', 840, .5, .05)), (-8, .046, struck(rng, 'metal', 910, .45, .05)),
                       (-10, 0, struck(rng, 'board', 190, .5))), pan)


# ── the henhouse ─────────────────────────────────────────────────────────────────────────────────────────────────────────
def cluck(rng, size=1.0, fright=0.0, pan=0):
    """One hen: a short pushed "bok" out of a narrow throat; frightened (fright 1) she cries it out, higher, longer, torn."""
    dur = rng.uniform(.07, .10) + fright * rng.uniform(.08, .20)
    n = samples(dur + .04)
    u = np.minimum(1, np.arange(n) / (dur * SR))
    pitch = (330 + 300 * fright) / size ** .5 * rng.uniform(.88, 1.14) * (1 + (.55 + .3 * fright) * np.sin(np.pi * u ** .8))
    source = pulses(rng, n, pitch, 7) + .22 * (1 + 2 * fright) * rng.standard_normal(n)
    X, f = np.fft.rfft(source, 2 * n), np.fft.rfftfreq(2 * n, 1 / SR)
    throat = sum(a * np.exp(-.5 * ((f - c / size ** .4) / w) ** 2) for a, c, w in ((1, 980 + 350 * fright, 210), (.45, 2350, 380), (.12, 4100, 700))) + .008
    v = np.sin(np.pi * u) ** .6
    return place(np.fft.irfft(X * throat, 2 * n)[:n] * v, pan)


def henhouse(rng, dur=1.4, hens=6, peak=.4, wings=.6, pan=0):
    """The whole roost is turned over: every hen cries, wings beat against boards."""
    n = samples(dur)
    v, y = bell(n, peak, .5), []
    for _ in range(int(5.5 * hens * dur)):
        t = rng.uniform(0, dur - .3)
        if rng.random() < v[int(t * SR)]:
            y.append((rng.normal(-3, 3), t, cluck(rng, rng.uniform(.75, 1.2), rng.uniform(.4, 1), np.clip(pan + rng.uniform(-.4, .4), -.9, .9))))
    t = .02
    while t < dur - .1:
        w = samples(.055)
        y.append((-14 + 9 * wings + 4 * np.log10(v[int(t * SR)] + 1e-3) + rng.normal(0, 2), t, place(stack((0, 0, band(rng, w, 620, .9, 512) * np.hanning(w)), (-7, 0, band(rng, w, 2600, .9, 512) * np.hanning(w))), np.clip(pan + rng.uniform(-.4, .4), -.9, .9))))
        t += rng.uniform(.018, .05)
    return stack(*y)


# ── the needle ───────────────────────────────────────────────────────────────────────────────────────────────────────────
def sew(rng, draw=.16, thick=.4, pan=0):
    """One stitch, close to the ear: the needle pops through the linen, the thread is drawn after it and is tight. draw = seconds until it is tight, thick 0 = silk, 1 = wool."""
    n = samples(draw + .05)
    v = np.pad(bell(samples(draw), .45 * draw), (0, n - samples(draw)))
    rub = band(rng, n, (2100 - 900 * thick) * (1 + .9 * v), .55, 512) * v * wander(rng, n, 70, 4)
    return place(stack((-2, 0, burst(rng, n, 1900, .8, .0016)), (-7, 0, struck(rng, 'board', 520, .4, .5)), (-4, .008, rub), (-9, .008, grains(rng, n, 520 * v, 1500, 5200, .0008, .8)), (-10, draw, burst(rng, samples(.03), 640, .7, .004))), pan)


def corn(rng, on='glass', hard=.5, pan=0):
    """One grain of corn, not yet burst: hard and tiny, it ticks against the glass of the lid or on the iron of the pan."""
    if on == 'glass':
        return place(stack((0, 0, struck(rng, 'glass', rng.uniform(1750, 2150), .35 + .4 * hard, .10)), (-9, 0, struck(rng, 'glass', 820, .3, .12)), (-8, 0, burst(rng, samples(.03), 3600, .8, .0012))), pan)
    return place(stack((0, 0, struck(rng, 'metal', rng.uniform(1180, 1400), .35 + .3 * hard, .045)), (-6, 0, burst(rng, samples(.03), 2500, .8, .0014)), (-9, 0, struck(rng, 'metal', 460, .3, .06))), pan)


# ── the slow start ───────────────────────────────────────────────────────────────────────────────────────────────────────
def groan(rng, dur=1.2, pitch=74, peak=None, pan=0):
    """A steel spring as large as a house under load: it does not move, it moans. The tone slides a little up, sticks, slides on."""
    n = samples(dur)
    peak = peak or .75 * dur
    v = bell(n, peak, .7)
    f = pitch * (1 + .22 * np.minimum(1, np.arange(n) / SR / peak)) * wander(rng, n, 5, .35)
    run = TAU * np.cumsum(f) / SR
    tone = sum(a * np.sin(k * run + rng.uniform(0, 6)) for k, a in ((1, 1), (2.01, .7), (2.97, .55), (4.6, .4), (7.1, .25), (11.3, .12)))
    return place(stack((0, 0, tone * v * wander(rng, n, 24, 3)), (-7, 0, creak(rng, dur, 3.1 * pitch, .2).sum(axis=1)[:n] * v), (-10, 0, band(rng, n, 5 * pitch, .5, 2048) * v * wander(rng, n, 11, 5))), pan)


def lid_off(rng, pan=0):
    """The lid of the pan is blown away: steam bursts out, the glass rings once and is gone upwards."""
    n = samples(1.1)
    t = np.arange(n) / SR
    up = np.exp(-t / .16)
    whirl = 1 + .5 * np.sin(TAU * 11 * t)
    glass = sum(a * np.sin(TAU * np.cumsum(f * (1 + .10 * np.minimum(1, t / .3))) / SR) for f, a in ((1130, 1), (2620, .5), (4800, .2))) * np.exp(-t / .13) * whirl * np.minimum(1, t / .001)
    return place(stack((0, 0, burst(rng, n, 125, .8, .060)), (-1, 0, burst(rng, n, 520, 1.1, .020)), (-5, 0, burst(rng, n, 2600, 1.2, .010)), (-8, 0, glass), (-6, .01, band(rng, n, 1500 + 2600 * t, .9) * up * wander(rng, n, 30, 3)),
                       (-7, 0, tin(rng, 330, .7, .2))), pan)


def popstorm(rng, dur=3.0, full=1.3, rate=95, back=False, pan=0):
    """Popcorn fills the whole picture: burst after burst, first single, then too many to count, then the flakes only push against each other, soft and dull. full = seconds until it is densest.
    back=True: the very same sound backwards, for the snow that becomes popcorn again and falls back into the pan."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.interp(t, [0, .06 * full, .45 * full, full, full + .3, dur], [.10, .28, .85, 1, .30, 0])
    y, kinds = [], [[pop(rng, s) for _ in range(5)] for s in (.8, 1.2, 1.9)]
    now = 0.0
    while now < dur - .15:
        k = v[int(now * SR)]
        x = kinds[int(rng.choice(3, p=(.5, .35, .15)))][rng.integers(5)]
        side = np.clip(pan + rng.uniform(-1, 1) * min(.85, .2 + now), -.9, .9)
        angle = (side + 1) * np.pi / 4
        y.append((rng.normal(-5, 3.5) + 5 * k - 5, now, x * np.array([np.cos(angle), np.sin(angle)]) * 2 ** .5))
        now += rng.exponential(1 / (3 + rate * k))
    y.append((-7, 0, place(stack((0, 0, band(rng, n, 420, .9) * v ** 1.6 * wander(rng, n, 22, 4)), (-6, 0, grains(rng, n, 520 * v ** 1.5, 500, 2600, .0022, .9)), (-10, 0, band(rng, n, 120, .7, 4096) * v ** 2)), pan)))
    x = stack(*y)[:n]
    x[-SR // 20:] *= np.linspace(1, 0, SR // 20)[:, None]
    return x[::-1].copy() if back else x


def write_dust(rng, dur=.13, squeak=.5, pan=0):
    """A finger writes one stroke into the dust on glass: skin rubs, where the glass is clean it gives a tiny squeak."""
    n = samples(dur)
    v = bell(n, .45 * dur, .7)
    t = np.arange(n) / SR
    tone = np.sin(TAU * np.cumsum(rng.uniform(1250, 1650) * (1 + .18 * v)) / SR) * v ** 3 * wander(rng, n, 60, 3)
    return place(stack((0, 0, band(rng, n, 1500 + 900 * v, .7, 512) * v * wander(rng, n, 80, 4)), (-10, 0, band(rng, n, 340, .7) * v), (-26 + 14 * squeak, 0, tone * np.minimum(1, t / .01))), pan)


def pane(rng, size=1.0, pan=0):
    """Somebody runs into a large pane: a hollow boom of glass, plastic knocks on it, then a crack runs through it without breaking it."""
    n = samples(.75)
    t = np.arange(n) / SR
    y = [(0, 0, burst(rng, n, 105 / size ** .4, .5, .055)), (-2, 0, struck(rng, 'glass', 235 / size, .5, .22)), (-4, 0, struck(rng, 'board', 330, .8)), (-9, .012, struck(rng, 'board', 510, .7))]
    s = .05
    while s < .5:
        y += [(-9 - 16 * s + rng.normal(0, 3), s, burst(rng, samples(.03), rng.uniform(3000, 7000), 1.0, .0012)), (-13 - 16 * s, s, struck(rng, 'glass', rng.uniform(1900, 4200), .7, .05))]
        s += rng.exponential(.026) + .004
    return place(stack(*y)[:n] * np.minimum(1, (n - np.arange(n)) / samples(.1)), pan)


def tyre_catch(rng, pan=0):
    """A car wheel is caught by two plastic hands: rubber, air, weight; the arms give."""
    n = samples(.45)
    t = np.arange(n) / SR
    air_ = np.sin(TAU * np.cumsum(118 * (1 + .25 * np.exp(-t / .02))) / SR) * np.exp(-t / .055) * np.minimum(1, t / .002)
    return place(stack((0, 0, air_), (-2, 0, burst(rng, n, 300, .9, .016)), (-6, 0, burst(rng, n, 1050, .9, .006)), (-9, .012, struck(rng, 'board', 440, .6)), (-22, .06, band(rng, n, 520, .2, 1024) * bell(n, .10))), pan)


def hub(rng, last=False, pan=0):
    """The wheel sits on its hub: steel on steel, one clack, the car gives a little on its springs."""
    y = [(0, 0, struck(rng, 'metal', 285, .6, .13)), (-3, .001, struck(rng, 'metal', 760, .6, .07)), (-2, 0, burst(rng, samples(.2), 150, .7, .026)), (-9, .05, struck(rng, 'metal', 330, .4, .10))]
    if last:
        y += [(-8, .16, creak(rng, .3, 260, .3).sum(axis=1))]
    return place(stack(*y), pan)
