"""What only station 10 needs: the show behind a wall, your thumb on the glass, the cards on the table, his fingers on the cloth, the drawer that sticks, and the one full chord of the film when his hands open."""
import numpy as np

from foley import soft
from kit import tin
from kit_hook import cards, gas  # noqa: F401  (the card "? MIN" and the burner of the first scene)
from kit_s4 import card_down, pepper_mill, timer, timer_bell  # noqa: F401  (the same cards, the same kitchen timer and the same mill as in station 4)
from kit_s9 import crt_off  # noqa: F401  (the same old television set as in station 9)
from synth import SR, TAU, band, bell, burst, creak, curve, drops, fall, grains, hz, place, samples, stack, struck, wander


# ── the show, the phone, the cards ───────────────────────────────────────────────────────────────────────────────────────
def stagebeat(rng, dur=3.0, bpm=120, dull=0.0, pan=0):
    """Dance music from behind a wall: only its kick, a handclap and the shaker come through, never a note, so it cannot quarrel with the music of the film. dull 1 = somebody has closed the door."""
    n, y, step = samples(dur), [], 60 / bpm
    for i in range(int(np.ceil(dur / step))):
        m = samples(.22)
        t = np.arange(m) / SR
        run = TAU * np.cumsum(66 + 95 * np.exp(-t / .018)) / SR
        y.append((0, i * step, (.7 * np.sin(run) + .7 * np.sin(2 * run) + .35 * np.sin(3 * run)) * np.exp(-t / .06) * np.minimum(1, t / .002)))
        if i % 2:
            y.append((-4, i * step, burst(rng, samples(.12), 1300, .8, .020)))
        y += [(-12, (i + .5) * step, burst(rng, samples(.05), 6000, .7, .010)), (-17, (i + .25) * step, burst(rng, samples(.05), 6500, .7, .007)), (-17, (i + .75) * step, burst(rng, samples(.05), 6500, .7, .007))]
    x = soft(stack(*y)[:n], 2600 - 2150 * dull)
    return place(np.pad(x, (0, n - len(x))), pan)


def swipe(rng, dur=.34, peak=.09, stretch_=0.0, pan=0):
    """A fingertip pushes a picture over glass: skin rubs, warm and close, a trace of squeak. stretch_ 1 = two fingers pull it open, the tone goes up with the picture."""
    n = samples(dur)
    v = bell(n, peak, .7)
    u = np.arange(n) / n
    c = 900 * (1 + .9 * v) * 2 ** (1.1 * stretch_ * u)
    return place(stack((-3, 0, burst(rng, n, 210, .7, .014)), (0, 0, band(rng, n, c, .7, 512) * v * wander(rng, n, 70, 4)), (-9, 0, band(rng, n, 3.1 * c, .8, 512) * v ** 2 * wander(rng, n, 90, 4)),
                       (-10, 0, band(rng, n, 230 * 2 ** (.8 * stretch_ * u), .6, 2048) * v)), pan, v)


def leaf(rng, pitch=330, pan=0):
    """One stiff leaf of a card turns over and claps down on the one below."""
    m = samples(.12)
    n = samples(.2)
    return place(stack((-15, 0, grains(rng, m, 700 * bell(m, .09), 1800, 7000, .0006, .8)), (0, .10, struck(rng, 'board', pitch, .5, 1.0)), (-4, .10, burst(rng, n, 900 * pitch / 330, .9, .007)), (-5, .10, burst(rng, n, 180, .7, .016)),
                       (-10, .128, struck(rng, 'board', 1.2 * pitch, .3, .8))), pan)


def turn_card(rng, pan=0):
    """The card spins once round its upright edge and stands again: board cuts the air, its foot taps the table."""
    n = samples(.36)
    v = bell(n, .16)
    return place(stack((-5, 0, band(rng, n, 700 + 900 * v, .8, 512) * v ** 1.5), (-9, 0, grains(rng, n, 500 * v, 1500, 6500, .0007, .8)), (0, .28, struck(rng, 'board', 300, .4, .9)), (-6, .28, burst(rng, samples(.1), 170, .7, .016))), pan)


def sock(rng, pan=0):
    """A foot in a thick sock lands on a pile of paper: soft, the pile gives, its pages breathe out."""
    n = samples(.4)
    return place(stack((0, 0, burst(rng, n, 105, .7, .045)), (-6, .002, burst(rng, n, 360, .8, .018)), (-14, .01, band(rng, n, 1500, .9) * fall(n, .07)), (-17, .02, grains(rng, n, 420 * fall(n, .08), 1800, 6000, .0006, .8))), pan)


def stamp(rng, pan=0):
    """A wooden stamp comes down: the block hits the paper, the table answers, the ink lets go with a tiny smack."""
    n = samples(.4)
    return place(stack((0, 0, struck(rng, 'wood', 236, .55, 1.0)), (-2, 0, burst(rng, n, 118, .7, .030)), (-6, 0, burst(rng, n, 760, .9, .008)), (-17, .13, burst(rng, samples(.05), 2300, .8, .0035))), pan)


def pare(rng, dur=1.4, pan=0):
    """A knife peels an apple in one long band: the blade runs through crisp flesh, wet and even, and never sets off."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.08)) * np.minimum(1, (n - np.arange(n)) / samples(.10)) * (.75 + .25 * np.sin(TAU * 1.7 * np.arange(n) / SR))
    return place(stack((0, 0, band(rng, n, 3300 + 700 * v, .6, 512) * v * wander(rng, n, 45, 4)), (-3, 0, grains(rng, n, 420 * v, 1700, 5600, .0011, .9)), (-11, 0, drops(rng, n, 34 * v, 900, 2600, .008)), (-10, 0, band(rng, n, 620, .7) * v * wander(rng, n, 20, 3))), pan)


def tangle(rng, dur=1.0, pan=0):
    """The lid flies up and everything you sorted out last week shoots out: a hose uncoils, cables whip, paper, plugs knock on the tin."""
    n = samples(dur)
    v = bell(n, .14, .6)
    t = np.arange(n) / SR
    hose = sum(a * np.sin(TAU * k * np.cumsum(95 * (1 + 1.5 * np.exp(-t / .10)) * wander(rng, n, 16, 1.2)) / SR) for k, a in ((1, 1), (2, .6), (3, .45), (5, .25), (8, .12))) * v * wander(rng, n, 38, 5)
    y = [(-3, 0, hose), (0, 0, burst(rng, n, 160, .8, .05)), (-2, 0, band(rng, n, 520 + 1300 * v, .9) * v * wander(rng, n, 30, 4)), (-8, 0, grains(rng, n, 900 * v, 1500, 7000, .0009, 1.0)), (-3, 0, tin(rng, 380, .7, .3))]
    for s in np.sort(rng.uniform(.03, .75 * dur, 11)):
        y.append((-9 - 11 * s / dur + rng.normal(0, 2), s, struck(rng, rng.choice(['board', 'board', 'metal', 'wood']), rng.uniform(320, 1100), .5, .3)))
    return place(stack(*y)[:n] * np.minimum(1, (n - np.arange(n)) / samples(.2)), pan)


def fingertip(rng, pan=0):
    """The robot hand walks on two fingers: a metal tip with rubber on it on a cloth over wood. Small, exact, not a foot."""
    n = samples(.22)
    return place(stack((0, 0, struck(rng, 'wood', 245, .4, .8)), (-3, 0, burst(rng, n, 200, .7, .014)), (-7, 0, struck(rng, 'metal', 830, .35, .035)), (-13, .001, burst(rng, n, 1700, .8, .003)), (-24, .05, creak(rng, .07, 900, .7).sum(axis=1))), pan)


def touch_tin(rng, pan=0):
    """One metal fingertip on the lid of your box: a tiny click, the tin answers and is still."""
    return place(stack((0, 0, struck(rng, 'metal', 1420, .45, .07)), (-3, .001, tin(rng, 520, .3, .28)), (-12, 0, burst(rng, samples(.03), 3200, .8, .0012))), pan)


def newspaper(rng, pan=0):
    """A rolled newspaper hits the front door flat: a broad paper slap, the hollow door booms, the pages rustle after it."""
    n = samples(.7)
    return place(stack((0, 0, burst(rng, n, 1250, 1.3, .012)), (-1, 0, burst(rng, n, 330, .9, .022)), (-1, 0, struck(rng, 'wood', 112, .6, 1.5)), (-5, .001, struck(rng, 'board', 205, .6, 1.4)), (-12, .02, grains(rng, n, 1500 * fall(n, .12), 1900, 8500, .0006, 1.0)),
                       (-15, .05, struck(rng, 'metal', 690, .4, .10))), pan)


def pour_cup(rng, dur=.42, size=1.0, pan=0):
    """Coffee runs into a cup: the jet strikes at once, the air that is left in the porcelain sings higher as it fills, one drop after the end."""
    n = samples(dur)
    t = np.arange(n) / SR
    u = t / dur
    v = np.minimum(1, t / .012) * np.minimum(1, (dur - t) / .05).clip(0)
    f = 620 / size * 2 ** (1.15 * u)
    return place(stack((0, 0, band(rng, n, f, .20, 1024) * v * wander(rng, n, 24, 3)), (-2, 0, drops(rng, n, 190 * v, 520 / size, 2600, .013) * (.5 + .5 * v)), (-8, 0, band(rng, n, 2900, .9, 512) * v * wander(rng, n, 40, 3)), (-7, 0, burst(rng, n, 900, 1.0, .010)),
                       (-13, dur + .07, drops(rng, samples(.05), 24, 1100, 1500, .012))), pan)


def cup_down(rng, pan=0):
    """The coffee mug lands upright, full and heavy, on the wooden table: thick porcelain, the table booms, coffee sloshes once."""
    n = samples(.8)
    t = np.arange(n) / SR
    boom = np.sin(TAU * 74 * (t + .012 * (1 - np.exp(-t / .015)))) * np.exp(-t / .07) * np.minimum(1, t / .002)
    return place(stack((-1, 0, boom), (0, 0, struck(rng, 'ceramic', 760, .7, .55)), (-3, 0, struck(rng, 'wood', 185, .7, 1.2)), (-4, 0, burst(rng, n, 420, .9, .012)), (-9, .052, struck(rng, 'ceramic', 800, .5, .4)), (-13, .09, struck(rng, 'ceramic', 780, .4, .3)),
                       (-17, .05, drops(rng, n, 60 * bell(n, .16), 380, 1300, .025))), pan)


# ── the drawer ───────────────────────────────────────────────────────────────────────────────────────────────────────────
def jam(rng, hard=.6, pan=0):
    """You pull at a drawer that sticks: it gives as far as a finger is wide and jams, swollen wood on wood, the cutlery inside slides forward and stops."""
    n = samples(.36)
    slip = creak(rng, .10, 230, .75).sum(axis=1)
    y = [(-8, 0, slip), (0, .055, struck(rng, 'wood', 158, .4 + .3 * hard, 1.0)), (-3, .055, burst(rng, n, 140, .7, .022)), (-9, .062, struck(rng, 'board', 330, .5, .8))]
    for s in np.sort(rng.uniform(.065, .17, 5)):
        y.append((-19 + 5 * hard + rng.normal(0, 2), s, struck(rng, 'metal', rng.uniform(1500, 2900), .4, .10)))
    return place(stack(*y), pan)


def release(rng, run=.24, pan=0):
    """The extra tug: the wood lets go with a crack, the drawer shoots out on its rollers, pans slide forward, it stops hard."""
    n = samples(run + 1.0)
    v = np.pad(bell(samples(run), .06, .6), (0, n - samples(run)))
    y = [(-3, 0, struck(rng, 'wood', 270, .8, .8)), (-6, 0, burst(rng, n, 1500, 1.1, .005)), (-6, .01, band(rng, n, 240, .8) * v * wander(rng, n, 40, 3)), (-10, .01, grains(rng, n, 420 * v, 420, 1900, .003, .9)),
         (0, run, struck(rng, 'wood', 128, .7, 1.4)), (0, run, burst(rng, n, 105, .7, .045)), (-4, run, struck(rng, 'board', 270, .7, 1.0)), (-7, run + .030, struck(rng, 'metal', 310, .5, .26)), (-10, run + .034, struck(rng, 'metal', 545, .5, .20)),
         (-14, run + .13, struck(rng, 'metal', 330, .4, .18)), (-19, run + .22, struck(rng, 'metal', 322, .3, .15))]
    return place(stack(*y)[:n], pan)


def notch(rng, pan=0):
    """The little steel roller climbs over the notch in the rail and drops behind it: a short run, one soft click."""
    m = samples(.13)
    return place(stack((-13, 0, band(rng, m, 850, .6, 512) * bell(m, .09) * wander(rng, m, 60, 3)), (0, .13, struck(rng, 'metal', 1080, .45, .05)), (-3, .13, struck(rng, 'wood', 330, .4, .7)), (-10, .16, struck(rng, 'metal', 1190, .3, .04))), pan)


# ── the hands are next ───────────────────────────────────────────────────────────────────────────────────────────────────
def two_arms(rng, dur=1.7, note='C3', pan=0):
    """The light runs from his head down both arms: a deep electric hum that sets out narrow, grows, climbs an octave and stands."""
    n = samples(dur)
    u = np.arange(n) / n
    f = hz(note) * 2 ** (u * u * (3 - 2 * u))
    v = u ** 1.4 * np.minimum(1, (n - np.arange(n)) / samples(.22))
    out = []
    for side in (-1, 1):
        run = TAU * np.cumsum(f * (1 + .0016 * side)) / SR
        x = sum(a * (u ** (.35 * k)) * np.sin(k * run + rng.uniform(0, 6)) for k, a in ((1, 1), (2, .5), (3, .30), (4, .18), (6, .08)))
        out.append(place(stack((0, 0, x * v * (1 + .15 * np.sin(TAU * 7.3 * np.arange(n) / SR))), (-17, 0, band(rng, n, 6 * f, .3, 1024) * v * wander(rng, n, 20, 3))), (.1 * side, .7 * side), v))
    return stack((0, 0, out[0]), (0, 0, out[1]))


def bloom(rng, dur=4.6, peak=.62, notes=('C2', 'G2', 'C3', 'G3', 'C4', 'E4', 'G4', 'D5'), pan=0):
    """Both hands open: the one full chord of the film. The bowls of deep glass that were the disc in his ear, now all of them, wide from left to right, they swell, stand and take a long time to go; air opens over them, no edge anywhere."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = curve(n, (0, 0), (peak, 1), (peak + .9, .62), (dur, 0)) ** 1.5
    layers = []
    for i, note in enumerate(notes):
        f, late = hz(note), .035 * i
        side = (0, 0, -.35, .35, -.6, .6, -.85, .85)[i % 8]
        rise = np.clip((t - late) / peak, 0, 1) ** 1.3
        tone = sum(a * np.sin(TAU * k * f * (1 + d) * t + rng.uniform(0, 6)) * np.exp(-t / (dur * s)) for k, a, s in ((1, 1, .9), (2.0, .30, .55), (2.99, .12, .35), (4.16, .05, .22)) for d in (-.0011, .0013))
        layers.append((-.7 * i - (0 if i else 5), 0, place(tone * rise * v * wander(rng, n, 1.7, .8), side)))
    air_ = lambda: band(rng, n, 1500 * (1 + .8 * v), .9) * v ** 2
    layers += [(-20, 0, np.stack([air_(), air_()], axis=1)), (-12, 0, place(band(rng, n, 95, .6, 4096) * v, 0))]
    return stack(*layers) * np.minimum(1, (n - np.arange(n)) / samples(.3))[:, None]


# ── the street ───────────────────────────────────────────────────────────────────────────────────────────────────────────
def stool(rng, pan=0):
    """Somebody sits down: a wooden stool scrapes a hand's breadth over the pavement, takes the weight, a coat settles."""
    m = samples(.16)
    return place(stack((-9, 0, band(rng, m, 620, .5, 512) * bell(m, .09) * wander(rng, m, 80, 6)), (0, .15, struck(rng, 'wood', 250 * rng.uniform(.9, 1.1), .4, .9)), (-4, .15, burst(rng, samples(.15), 170, .7, .02)), (-8, .19, struck(rng, 'wood', 290, .35, .8)),
                       (-14, .20, band(rng, samples(.3), 900, .9) * bell(samples(.3), .08))), pan)
