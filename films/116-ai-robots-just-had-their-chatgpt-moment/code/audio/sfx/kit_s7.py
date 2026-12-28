"""Instruments that only station 7 of film 116 needs: the tandem, trembling lunch boxes, the wave of springs, the coffee counter, the car with the golden screw in its door, the week that went wrong. Same rules as kit.py.
screw_rattle is the voice of the golden screw: whoever needs it again (station 8) takes it from here."""
import numpy as np

from foley import carry, soft
from kit import spring_out, tin
from synth import SR, TAU, band, burst, curve, fall, grains, hz, place, samples, stack, struck, wander

STEPS = ('C#4', 'E4', 'F#4', 'G#4', 'B4', 'C#5', 'E5', 'F#5', 'G#5', 'B5', 'C#6', 'E6', 'F#6', 'G#6')      # the scale of the music in this part


def rung_of(u):
    """0 .. 1 -> a pitch in Hz on STEPS, in between it slides a little"""
    k = u * (len(STEPS) - 1)
    i = min(int(k), len(STEPS) - 2)
    return hz(STEPS[i]) * (hz(STEPS[i + 1]) / hz(STEPS[i])) ** (k - i)


def tandem(rng, dur=1.6, speed=(1.0, .2), pedal=.5, pan=0):
    """A tandem on a smooth road: two tyres, a long chain over its wheels, the freewheel ticks when nobody pedals. speed at the start and at the end, 1 = brisk; pedal 0 = it only rolls."""
    n = samples(dur)
    v = np.linspace(*speed, n)
    edge = np.minimum(1, np.arange(n) / samples(.25)) * np.minimum(1, (n - np.arange(n)) / samples(.12))
    way, y = np.cumsum(v) / SR, []
    for t in np.searchsorted(way, np.arange(.01, way[-1], .050)) / SR:
        i = min(n - 1, int(t * SR))
        y.append((-9 - 9 * pedal + 5 * edge[i] + rng.normal(0, 1), t, struck(rng, 'metal', 2650, .5, .018)))
    for t in np.searchsorted(way, np.arange(.02, way[-1], .083)) / SR:
        i = min(n - 1, int(t * SR))
        y.append((-20 + 10 * pedal + 5 * edge[i] + rng.normal(0, 2), t, struck(rng, 'metal', rng.uniform(980, 1250), .4, .04)))
    return carry(stack((0, 0, band(rng, n, 780, .9, 1024) * v * edge), (-7, 0, band(rng, n, 2900, .8) * v * edge), *y)[:n] * np.minimum(1, (n - np.arange(n)) / samples(.02)), pan, v)


def brake(rng, dur=.7, pan=0):
    """Rubber on the rim: it grips, squeaks up and down once, and the back wheel scatters dust."""
    n = samples(dur + .25)
    t = np.arange(n) / SR
    v = curve(n, (0, 0), (.05, 1), (.6 * dur, .7), (dur, 0), (n / SR, 0))
    f = curve(n, (0, 1450), (.10, 1720), (.6 * dur, 1580), (dur, 1180), (n / SR, 1150))
    run = TAU * np.cumsum(f * (1 + .012 * np.sin(TAU * 34 * t))) / SR
    cry = (np.sin(run) + .5 * np.sin(2 * run) + .22 * np.sin(3 * run)) * v * wander(rng, n, 45, 6)
    dust = curve(n, (0, 0), (.12, 1), (n / SR, 0))
    return place(stack((-4, 0, cry), (-3, 0, band(rng, n, 620, .8, 1024) * v), (-5, 0, grains(rng, n, 1900 * dust, 1500, 6500, .0004, .8))), pan)


def chain_run(rng, dur=1.8, pan=0):
    """The chain takes hold and goes faster."""
    n = samples(dur)
    u = np.arange(n) / n
    rate = 6 + 17 * u
    way, v = np.cumsum(rate) / SR, np.minimum(1, 6 * u) * np.minimum(1, 7 * (1 - u))
    links = [(-3 + 5 * np.log10(v[int(t * SR)] + .05) + rng.normal(0, 1.5), t, struck(rng, 'metal', (1080, 1240, 960)[i % 3], .45, .045)) for i, t in enumerate(np.searchsorted(way, np.arange(.3, way[-1], 1)) / SR) if t < dur - .05]
    return carry(stack((-3, 0, band(rng, n, 700 * (.8 + .5 * u), .8, 1024) * v), *links)[:n], pan, v)


def boxes_tremble(rng, dur=1.0, rate=14, strength=.5, pan=0):
    """Lunch boxes that have something in them they do not say: tin trembles on wood, lids chatter, in gusts."""
    n = samples(dur)
    gust = wander(rng, n, 5, 5)
    gust = gust / gust.max() * np.minimum(1, np.arange(n) / samples(.08)) * np.minimum(1, (n - np.arange(n)) / samples(.12))
    y, t = [(-60, 0, np.zeros((n)) + 1e-9)], .01
    while t < dur - .06:
        k = -8 + 8 * np.log10(gust[int(t * SR)] + .03)
        y += [(k + rng.normal(0, 1.5), t, tin(rng, rng.choice((455, 520, 590)), .35 + .3 * strength, .10)), (k - 7, t, struck(rng, 'wood', 320, .3, .4))]
        t += (1 + rng.normal(0, .22)) / rate
    return place(stack(*y)[:n], pan)


def knock_inside(rng, force=.6, pan=0):
    """Something knocks on the lid from inside: dull tin, the box leaves the board and comes down again."""
    return place(stack((0, 0, tin(rng, 300, .3 + .3 * force, .30)), (-2, 0, burst(rng, samples(.12), 230, .8, .018)), (-7, .075, tin(rng, 390, .5, .16)), (-7, .075, struck(rng, 'wood', 185, .4, .8)), (-14, .13, tin(rng, 410, .4, .1))), pan)


def flag(rng, size=1.0, pan=0):
    """A flag is torn open by a spring: one crack of cloth, then it flutters out."""
    n = samples(.62 * size ** .4)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .006) * np.exp(-t / (.10 * size ** .4)) + .35 * np.clip(np.sin(TAU * 9.5 / size ** .3 * t + 1), 0, 1) ** 2 * np.exp(-t / .22)
    v *= np.minimum(1, (n - np.arange(n)) / samples(.08))
    return place(stack((0, 0, band(rng, n, 620 / size ** .5, 1.1, 512) * v), (-7, 0, band(rng, n, 2300 / size ** .3, .9, 512) * v), (-3, 0, burst(rng, n, 330 / size ** .5, .8, .016))), pan)


def spring_wave(rng, moments=(0, .1, .2), low=.0, high=.9, plates=.5, pan=0):
    """Spring after spring jumps up along the endless table: the same wire as the golden spring, each a step higher, shorter and further away. moments = seconds after the start."""
    y = []
    for i, s in enumerate(moments):
        u = i / max(1, len(moments) - 1)
        f, n = rung_of(low + (high - low) * u), samples(.42 - .22 * u)
        t = np.arange(n) / SR
        bend = 1 + .10 * np.exp(-t / .10) * np.sin(TAU * 10 * t) - .28 * np.exp(-t / .016)
        run = TAU * np.cumsum(f * bend) / SR
        x = sum(a * np.sin(k * run + rng.uniform(0, 6)) * np.exp(-t / d) for k, a, d in ((1, 1, .13 - .06 * u), (2.76, .40, .08), (5.4, .16, .04))) * np.minimum(1, t / .0015) * np.minimum(1, (n - np.arange(n)) / samples(.04))
        y += [(-9 * u + rng.normal(0, .7), s, x), (-10 - 9 * u, s, struck(rng, 'metal', 1250 * (1 + .5 * u), .6, .05))]
        if plates and (i < 9 or i % 3 == 0):
            y.append((-22 + 14 * plates - 8 * u, s + .02, struck(rng, 'ceramic', 640 * (1 + 1.1 * u), .4, .35)))
    return place(stack(*y), pan)


def press_run(rng, moments=(0, .2, .4), low=.0, high=.9, pan=0):
    """He presses spring after spring back into its hole, each clicks in, each a step higher: like a thumb over all the keys of a piano."""
    y, ends = [], pan if isinstance(pan, list) else (pan, pan)
    for i, s in enumerate(moments):
        u = i / max(1, len(moments) - 1)
        f, n = rung_of(low + (high - low) * u), samples(.13)
        t = np.arange(n) / SR
        run = TAU * np.cumsum(f * (1.12 - .24 * np.minimum(1, t / .05))) / SR
        x = stack((-1, 0, (np.sin(run) + .4 * np.sin(2.76 * run)) * np.minimum(1, t / .003) * np.exp(-t / .032)), (0, .028, struck(rng, 'metal', 1500 * (1 + .25 * u), .6, .035)), (-3, .028, struck(rng, 'wood', 330 * (1 + .5 * u), .5, .45)))
        y.append((-3 * u + rng.normal(0, .8), s, place(x, ends[0] + (ends[1] - ends[0]) * u)))
    return stack(*y)


def fling(rng, note='E4', size=1.0, away=.9, pan=0):
    """One spring was too strong: it breaks free, throws its plate high into the air, the plate whirls away and sings like a coin."""
    big = spring_out(rng, note=note, dur=1.0 * size ** .3, snap_=1.0)
    n = samples(away)
    t = np.arange(n) / SR
    beat = 11 + 5 * t / away
    v = np.minimum(1, t / .05) * (1 - t / away) ** 1.3
    whirl = (.25 + .75 * np.clip(np.cos(TAU * np.cumsum(beat) / SR), 0, 1) ** 1.5) * v
    hum = np.sin(TAU * np.cumsum(720 / size ** .4 * (1 + .22 * t / away + .02 * np.cos(TAU * np.cumsum(beat) / SR))) / SR)
    plate = stack((0, 0, band(rng, n, 1150 / size ** .4, .5, 512) * whirl), (-9, 0, hum * whirl), (-3, 0, struck(rng, 'ceramic', 700 / size ** .4, .6, .8)))
    ends = pan if isinstance(pan, list) else (pan, pan)
    return stack((0, 0, place(big.mean(axis=1), ends[0])), (-3, .02, carry(plate[:n], list(ends), v + .02) if len(plate) >= n else place(plate, ends[0])), (-3, 0, place(burst(rng, samples(.3), 145, .8, .035), ends[0])))


def steam(rng, dur=4.0, pan=0):
    """An espresso machine at work: a jet of steam in milk, far behind it the voices of cups."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.4)) * np.minimum(1, (n - np.arange(n)) / samples(.4))
    f = 1050 * wander(rng, n, 3, 1.5)
    return place(stack((0, 0, band(rng, n, f, .45, 1024) * v * wander(rng, n, 24, 3)), (-6, 0, band(rng, n, 4300, .8, 512) * v), (-7, 0, band(rng, n, 240, .5, 2048) * v * wander(rng, n, 9, 2))), pan, .3)


def ice(rng, cubes=4, pan=0):
    """Ice cubes fall into a tall glass."""
    y = []
    for i, t in enumerate(np.cumsum(np.r_[0, rng.uniform(.045, .10, cubes - 1)])):
        y += [(-1.5 * i, t, struck(rng, 'glass', rng.uniform(1050, 1500), .5, .10)), (-3 - i, t + .004, struck(rng, 'ceramic', rng.uniform(2300, 3100), .5, .25)), (-9, t, burst(rng, samples(.06), 520, .8, .012))]
    return place(stack(*y), pan)


def tear_off(rng, dur=.13, pan=0):
    """The ticket is torn off against the comb of the printer: one short zip."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, 20 * u) * np.minimum(1, 10 * (1 - u))
    teeth = [(rng.normal(-2, 1), t, burst(rng, samples(.02), 3200 + 1500 * t / dur, .7, .0014)) for t in np.arange(.004, dur - .01, .0062)]
    return place(stack(*teeth, (-5, 0, band(rng, n, 2400 * 2 ** (.7 * u), .8, 512) * v)), pan)


def body_on_wall(rng, pan=0):
    """You walk into a wall that should not be there: shoulder and cloth against brick, no ring at all, crumbs of mortar run down."""
    n = samples(.8)
    return place(stack((0, 0, burst(rng, n, 105, .8, .040)), (-2, 0, burst(rng, n, 360, .9, .018)), (-6, 0, struck(rng, 'stone', 165, .3, 1.5)), (-11, .05, grains(rng, samples(.6), 420 * fall(samples(.6), .2), 1200, 5200, .0010, .9))), pan)


def car(rng, dur=4.0, turn=(26, 60), late=.55, pan=0):
    """The inside of a car. It hums along slowly; from late (share of dur) on somebody steps on it: the engine climbs, the wind comes up, the tin begins to drone."""
    n = samples(dur)
    u = np.arange(n) / n
    s = np.clip((u - late) / (1 - late), 0, 1)
    s = s * s * (3 - 2 * s)
    f = turn[0] * (turn[1] / turn[0]) ** s
    run = TAU * np.cumsum(f * wander(rng, n, 2, .15)) / SR
    engine = sum(np.sin(k * run + rng.uniform(0, 6)) / k ** .7 for k in (1, 2, 3, 4, 5, 6, 8)) * (.35 + .65 * s)
    edge = np.minimum(1, np.arange(n) / samples(.3)) * np.minimum(1, (n - np.arange(n)) / samples(.03))
    return place(stack((0, 0, engine * edge * wander(rng, n, 13, 1.2)), (-9, 0, band(rng, n, 420, .8, 2048) * (.25 + .75 * s) * edge), (-22, 0, band(rng, n, 1500, 1.0) * 10 ** (.9 * s) * edge * wander(rng, n, 6, 2))), pan, .4)


def screw_rattle(rng, dur=1.6, rate=10.5, swell=.25, tail=.12, pan=0):
    """THE GOLDEN SCREW. A long screw lies loose in the hollow door of a car: it hits the tin, bounces off, hits with its head, about ten times a second and never quite evenly. A hard small tick of brass (1500 Hz)
    in a big hollow tin (290 and 520 Hz), always as a pair: tack-a, tack-a. swell = seconds until it dances with full force, tail = until it lies still."""
    y, t, i = [(-60, 0, np.zeros(samples(dur + .3)) + 1e-9)], .0, 0
    own = np.random.default_rng(1160710)                                 # the screw is always the same screw
    while t < dur - .02:
        k = 14 * np.log10(np.clip(t / swell, .12, 1)) + 14 * np.log10(np.clip((dur - t) / tail, .15, 1))
        f = 1500 * (1, 1.09)[i % 2] * own.uniform(.985, 1.015)
        y += [(k + own.normal(0, 1), t, stack((0, 0, struck(rng, 'metal', f, .7, .075)), (-1, 0, tin(rng, 290, .55, .30)), (-3, 0, tin(rng, 520, .6, .20)), (-4, 0, burst(rng, samples(.05), 3300, .9, .0022)))),
              (k - 6 + own.normal(0, 1.2), t + .034 * own.uniform(.85, 1.2), stack((0, 0, struck(rng, 'metal', 1.32 * f, .6, .05)), (-4, 0, tin(rng, 540, .5, .15))))]
        t += (1 + own.normal(0, .13)) / rate
        i += 1
    return place(stack(*y), pan)


def comes_apart(rng, dur=.65, pan=0):
    """The car goes apart into all its pieces, and with them the noise: bolts let go one after the other, tin parts from tin, threads tighten, everything gets lighter."""
    n = samples(dur + .7)
    u = np.arange(n) / samples(dur)
    v = np.exp(-u * 1.5) * np.minimum(1, 40 * u)
    y = [(0, 0, burst(rng, n, 190, .8, .05)), (-5, 0, band(rng, n, 900 * 2 ** np.minimum(1.2, .9 * u), .9, 1024) * v)]
    for i, t in enumerate(np.sort(dur * rng.beta(1.2, 2.0, 15))):
        y.append((-2 - 9 * t / dur + rng.normal(0, 2), t, struck(rng, 'metal', np.exp(rng.uniform(np.log(320), np.log(2100))), .5, rng.uniform(.10, .35))))
    return place(stack(*y), pan, .8)


def mobile(rng, dur=1.7, notes=('C#6', 'G#5', 'E6', 'B5', 'F#6', 'C#7'), count=7, pan=0):
    """The pieces hang on their threads and touch each other now and then, thin as a wind chime."""
    y = [(-60, 0, np.zeros(samples(dur)) + 1e-9)]
    for i, t in enumerate(np.linspace(.03, .86 * dur, count) + rng.normal(0, .04, count)):
        y.append((rng.normal(-1.5 * (i % 3), 1), max(0, t), struck(rng, 'metal', hz(notes[i % len(notes)]) * rng.uniform(.997, 1.003), .35, .55)))
    x = stack(*y)[:samples(dur + .5)]
    return place(x * np.minimum(1, (len(x) - np.arange(len(x))) / samples(.3)), pan, .7)


def parts_drop(rng, moments=(0, .05, .1), pan=(-.8, .8)):
    """Piece after piece falls into a lunch box of tin."""
    y, ends = [], pan if isinstance(pan, (list, tuple)) else (pan, pan)
    for i, s in enumerate(moments):
        f = rng.uniform(330, 520)
        x = stack((0, 0, tin(rng, f, .6, .28)), (-3, 0, struck(rng, 'metal', rng.uniform(700, 1900), .6, .10)), (-9, .05, struck(rng, 'metal', rng.uniform(900, 1900), .4, .06)), (-6, 0, burst(rng, samples(.1), 240, .8, .012)))
        y.append((rng.normal(0, 1.3), s, place(x, ends[0] + (ends[1] - ends[0]) * i / max(1, len(moments) - 1))))
    return stack(*y)


def spill(rng, dur=.55, pan=0):
    """A box runs over: a gulp of water jumps the rim and slaps on wood."""
    n = samples(dur + .25)
    v = curve(n, (0, .2), (.05, 1), (.5 * dur, .5), (n / SR, 0))
    y = [(-4, 0, band(rng, n, 720, .9, 512) * v * wander(rng, n, 30, 5)), (-8, .02, band(rng, n - samples(.02), 2600, .9, 512) * v[samples(.02):]), (0, .10, burst(rng, samples(.2), 420, 1.0, .020)), (-5, .10, burst(rng, samples(.2), 1600, 1.0, .012))]
    for t in np.sort(rng.uniform(0, dur, 9)):
        m = samples(.06)
        s = np.arange(m) / SR
        y.append((-6 + rng.normal(0, 3), t, np.sin(TAU * (rng.uniform(420, 900) * s + rng.uniform(2500, 5200) * s * s)) * np.exp(-s / .014) * np.minimum(1, s / .002)))
    return place(stack(*y), pan)


def jammed(rng, dur=.42, pan=0):
    """A drawer goes in crooked: wood squeals on wood, sticks, a hand hits it, it sticks."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, 14 * u) * (1 - .4 * u) * np.minimum(1, (n - np.arange(n)) / samples(.008))
    run = TAU * np.cumsum(410 * (1 + .35 * u) * (1 + .03 * np.log(wander(rng, n, 30, 6)))) / SR
    return place(stack((-3, 0, (np.sin(run) + .6 * np.sin(2 * run) + .4 * np.sin(3 * run)) * v * wander(rng, n, 55, 8)), (-6, 0, band(rng, n, 640, .6, 512) * v), (2, dur, struck(rng, 'wood', 158, .5, 1.1)), (0, dur, burst(rng, samples(.15), 210, .8, .020)), (-5, dur + .13, struck(rng, 'wood', 192, .5, .9))), pan)


def cup_cracks(rng, pan=0):
    """A cup breaks into two halves: one dry crack, they tip apart and lie down on tin."""
    return place(stack((0, 0, burst(rng, samples(.06), 2300, 1.3, .003)), (-1, 0, struck(rng, 'ceramic', 880, .8, .14)), (-3, .003, struck(rng, 'ceramic', 1370, .7, .10)), (-6, .11, struck(rng, 'ceramic', 1010, .5, .25)), (-9, .11, tin(rng, 430, .4, .15)), (-8, .165, struck(rng, 'ceramic', 1190, .5, .25)), (-13, .22, struck(rng, 'ceramic', 1040, .4, .2))), pan)


def flamingo(rng, pan=0):
    """One call of a flamingo: a goose with a cold, two syllables, the second one lower and longer."""
    y = []
    for s, dur, f0 in ((0, .13, 415), (.17, .26, 370)):
        n = samples(dur)
        t = np.arange(n) / SR
        f = f0 * (1 + .10 * np.sin(np.pi * t / dur)) * (1 + .02 * np.sin(TAU * 43 * t))
        run = TAU * np.cumsum(f) / SR
        x = sum(a * np.sin(k * run + k) for k, a in ((1, .5), (2, .9), (3, 1), (4, .7), (5, .5), (6, .3), (7, .2)))
        v = np.minimum(1, t / .015) * np.minimum(1, (dur - t) / .05)
        y += [(0, s, x * v * (.75 + .25 * np.sin(TAU * 43 * t))), (-9, s, band(rng, n, 1500, .6, 512) * v)]
    return place(soft(stack(*y), 3800), pan)


def drips(rng, dur=3.0, every=.42, pan=0):
    """And from then on it drips: into a small puddle, never quite in time."""
    y, t = [(-60, 0, np.zeros(samples(dur)) + 1e-9)], .05
    while t < dur - .08:
        m = samples(.09)
        s = np.arange(m) / SR
        y += [(rng.normal(0, 1.5), t, np.sin(TAU * (rng.uniform(780, 1050) * s + 3600 * s * s)) * np.exp(-s / .017) * np.minimum(1, s / .0015)), (-9, t, burst(rng, samples(.03), 3400, .9, .0015))]
        t += every * rng.uniform(.8, 1.2)
    return place(stack(*y)[:samples(dur)], pan)


def rub_wall(rng, dur=.5, strokes=2, pan=0):
    """A flat hand feels along the bricks."""
    n = samples(dur)
    v = np.abs(np.sin(np.pi * strokes * np.arange(n) / n)) ** .8
    return place(stack((0, 0, band(rng, n, 1100, .9, 512) * v * wander(rng, n, 40, 4)), (-6, 0, grains(rng, n, 900 * v, 900, 4200, .0009, .8))), pan)


def tin_shut(rng, size=1.0, pan=0):
    """A lunch box is shut without its catch: tin on tin, flat."""
    return place(stack((0, 0, tin(rng, 470 / size, .5, .14)), (-3, 0, tin(rng, 610 / size, .5, .10)), (-4, 0, burst(rng, samples(.08), 320, .8, .010)), (-12, .035, tin(rng, 520 / size, .4, .08))), pan)


def bike_bell_far(rng, note='C#7', pan=0):
    """The bell of the tandem, already some way off."""
    y = [(-1.5 * abs(i - 1) - 3 * k, .19 * k + .02 * i, struck(rng, 'metal', hz(note) * (1, 1.01)[i % 2], .4, .4)) for k in range(2) for i in range(4)]
    return place(soft(stack(*y), 5200), pan)
