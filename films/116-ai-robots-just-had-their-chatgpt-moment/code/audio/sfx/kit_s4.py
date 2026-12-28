"""Instruments that only station 4 of film 116 needs: the cuckoo clock of the humanoids, the jars, the roundabouts, the flip book, the kitchen timer, the pepper mill. Same rules as kit.py."""
import numpy as np

from foley import carry, on_path, soft
from synth import SR, TAU, band, bell, burst, curve, db, fall, grains, hz, place, samples, stack, struck, wander


def cuckoo(rng, notes=('C6', 'G#5'), dur=.34, size=1.0, door=1.0, pan=0):
    """The little door springs open and the clock calls: two pipes of tin, breath in front of each tone, a thin ring of metal in it. size .6 = the small clock of last year, further away and lighter. door 0 = no door."""
    y, each = [(-60, 0, np.zeros(samples(dur + .25)) + 1e-9)], dur / 2
    for i, note in enumerate(notes):
        n = samples(each * (1.0 if i == 0 else 1.5))
        t = np.arange(n) / SR
        f = hz(note) * (1 - .035 * np.exp(-t / .012))
        v = np.minimum(1, t / .010) * np.minimum(1, (n - np.arange(n)) / samples(.4 * each)) * np.exp(-t / (1.6 * each))
        run = TAU * np.cumsum(f) / SR
        pipe = (np.sin(run) + .22 * np.sin(2 * run + 1) + .13 * np.sin(3 * run) + .07 * np.sin(5.02 * run)) * v
        y += [(-1.5 * i, i * each, pipe), (-15, i * each, band(rng, n, 2.1 * hz(note), .5, 512) * v * wander(rng, n, 60, 3)), (-17, i * each, struck(rng, 'metal', hz(note), .5, .18))]
    if door:
        s = -.045                                    # the door is quicker than the bird: everything moves back by this much
        y = [(k, at - s, x) for k, at, x in y] + [(-7 + 4 * door, 0, struck(rng, 'wood', 620 / size ** .4, .6, .7)), (-13, .004, struck(rng, 'metal', 1500, .5, .05))]
    return place(soft(stack(*y), 9000 if size > .8 else 3600), pan)


def carton_shut(rng, size=1.0, pan=0):
    """He drops into his carton, the cardboard gives, two flaps fall shut over him."""
    n = samples(.4)
    return place(stack((0, 0, struck(rng, 'board', 128 / size, .35, 1.2)), (-3, 0, burst(rng, n, 210, .8, .022)), (-9, .02, grains(rng, samples(.1), 420, 900, 3800, .0011, .8)),
                       (-6, .15, struck(rng, 'board', 260 / size, .4, .7)), (-7, .15, burst(rng, samples(.1), 900, 1.0, .008)), (-8, .235, struck(rng, 'board', 235 / size, .4, .7)), (-9, .235, burst(rng, samples(.1), 800, 1.0, .008))), pan)


def tock(rng, pitch=520, low=0, pan=0):
    """The pendulum passes: one tooth of a wooden clock. low=1 the way back."""
    f = pitch * (.84 if low else 1)
    return place(stack((0, 0, struck(rng, 'wood', f, .5, .7)), (-9, 0, struck(rng, 'metal', 3.4 * f, .4, .03)), (-10, .0, struck(rng, 'board', .4 * f, .4))), pan)


def carousel(rng, dur=2.0, turn=(1.0, 2.6), load=1.0, sand_=.5, squeak=.35, pan=0):
    """A roundabout on an iron bearing: it groans and hums with every turn, rollers click over the ring, sand flies off its rim. turn = turns per second at the start and at the end."""
    n = samples(dur)
    rate = np.linspace(*turn, n) if len(turn) == 2 else curve(n, *turn)
    way = np.cumsum(rate) / SR + rng.random()
    v = np.clip(rate / max(rate.max(), .1), 0, 1)
    edge = np.minimum(1, np.arange(n) / samples(.10)) * np.minimum(1, (n - np.arange(n)) / samples(.18))
    heave = .55 + .45 * np.cos(TAU * way)
    y = [(0, 0, band(rng, n, 96 * (.8 + .5 * v), .5, 4096) * v * (.4 + heave)), (-3, 0, band(rng, n, 265 * (.8 + .4 * v), .5, 2048) * v * heave * wander(rng, n, 14, 2)),
         (-9, 0, band(rng, n, 1150 * (.7 + .5 * v), .35, 1024) * v ** 1.5 * (.25 + heave ** 3)), (-19 + 14 * sand_, 0, grains(rng, n, 2600 * v ** 1.5 * (.5 + heave), 3200, 9000, .00025, .7))]
    for s in np.searchsorted(way, np.arange(np.ceil(6 * way[0]), 6 * way[-1]) / 6) / SR:      # six rollers a turn
        if s < dur - .05:
            y.append((-13 + rng.normal(0, 2), s, struck(rng, 'metal', rng.uniform(330, 390) / load ** .3, .45, .07)))
    if squeak:
        u = np.clip(np.cos(TAU * way + 1.2), 0, 1) ** 6
        cry = np.sin(TAU * np.cumsum(870 + 190 * u) / SR) + .5 * np.sin(TAU * np.cumsum(2.02 * (870 + 190 * u)) / SR)
        y.append((-34 + 20 * squeak, 0, cry * u * v * wander(rng, n, 50, 4)))
    return carry(stack(*y)[:n] * edge, pan, v + .05)


def scoop(rng, dur=.45, size=1.0, pan=0):
    """Somebody dives full length into the sand: tin plates knock once, the body ploughs on, the sand rains back."""
    n = samples(dur + .7)
    v = fall(n, .35 * dur)
    late = curve(n, (0, 0), (.12, .5), (.3, 1), (.62, .3), (n / SR, 0))
    return place(stack((0, 0, burst(rng, n, 118 / size ** .5, .7, .05)), (-3, 0, burst(rng, n, 360, .9, .035)), (-9, 0, struck(rng, 'metal', 310, .45, .14)), (-13, .07, struck(rng, 'metal', 420, .4, .10)),
                       (-3, 0, grains(rng, n, 6500 * v, 2200, 7500, .0003, .7) * v ** .5), (-6, 0, band(rng, n, 2300, 1.0) * v * wander(rng, n, 30, 3)), (-11, 0, grains(rng, n, 1500 * late, 3000, 9000, .00025, .8))), pan)


def leaf(rng, dur=.24, size=1.0, pan=0):
    """One stiff strip of a flip book is thrown over: it bends, whips through the air and slaps down on the others, its holes rattle along the wire of the binding."""
    n = samples(dur + .12)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), .62 * dur)
    ticks = [(-15 - rng.uniform(0, 5), s, struck(rng, 'metal', rng.uniform(1900, 2600), .4, .03)) for s in np.sort(rng.uniform(.03, .9 * dur, 5))]
    return place(stack((-6, 0, band(rng, n, 700 + 1500 * v, .9, 512) * v ** 1.5), (-6, 0, grains(rng, n, 700 * v, 1500, 7000, .0006, .9)), (0, .9 * dur, burst(rng, samples(.1), 620 / size, .9, .009)),
                       (-3, .9 * dur, burst(rng, samples(.1), 2600, 1.0, .004)), (-7, .9 * dur, struck(rng, 'board', 215 / size, .5, .8)), *ticks), pan)


def jar(rng, size=1.0, twist=.0, pan=0):
    """The lid of a jar lets go: glass and tin crunch for `twist` seconds, then the vacuum breaks with a round pop, the lid springs up with a tick and the glass rings a little."""
    f, y = 470 / size ** .8, []
    if twist:
        n = samples(twist)
        u = np.arange(n) / n
        y.append((-11, 0, (grains(rng, n, 160 + 420 * u, 900, 4200, .0016, 1.0) + .05 * band(rng, n, 1500 + 900 * u, .3, 512) * wander(rng, n, 60, 6)) * np.minimum(1, 8 * u) * (.4 + .6 * u)))
    n = samples(.16)
    t = np.arange(n) / SR
    hole = np.sin(TAU * np.cumsum(f * (1.6 - .7 * np.exp(-t / .014))) / SR) * np.exp(-t / .026) * np.minimum(1, t / .001)
    y += [(0, twist, hole), (-4, twist, burst(rng, n, 1500, .9, .004)), (-6, twist, burst(rng, n, 260, .8, .014)), (-9, twist + .012, struck(rng, 'metal', 1450 / size ** .5, .6, .10)), (-10, twist + .004, struck(rng, 'glass', 2.2 * f, .5, .30))]
    return place(stack(*y), pan)


def typing(rng, dur=3.0, rate=6.5, soft_=.5, pan=0):
    """Somebody types: flat keys, a word, a breath, a word. No two keys are alike."""
    y, t = [(-60, 0, np.zeros(samples(dur)) + 1e-9)], .02
    while t < dur - .08:
        y += [(rng.normal(-2, 2), t, struck(rng, 'board', rng.uniform(420, 640), .4, .45)), (rng.normal(-6, 2), t, burst(rng, samples(.03), rng.uniform(1900, 3000), .8, .0018)),
              (rng.normal(-13, 2), t + rng.uniform(.05, .075), struck(rng, 'board', rng.uniform(600, 820), .3, .4))]
        t += rng.exponential(.35 / rate) + .65 / rate + (rng.uniform(.15, .32) if rng.random() < .13 else 0)
    return place(soft(stack(*y)[:samples(dur)], 9000 - 6000 * soft_), pan)


def timer(rng, dur=3.0, rate=5.0, pan=0):
    """The kitchen clock in the tomato runs off: quick, thin, a little uneven, plastic round it."""
    y, t, i = [(-60, 0, np.zeros(samples(dur)) + 1e-9)], .01, 0
    while t < dur - .05:
        y += [(-1.5 * (i % 2), t, struck(rng, 'metal', (2150, 1880)[i % 2], .5, .022)), (-6, t, struck(rng, 'board', (640, 560)[i % 2], .5, .5))]
        t, i = t + (1 + rng.normal(0, .03)) / rate, i + 1
    return place(stack(*y)[:samples(dur)], pan)


def timer_bell(rng, dur=.42, note='F6', pan=0):
    """It is over: the small hammer in the kitchen clock drums on its bell."""
    n, y = samples(dur + .5), []
    for i, t in enumerate(np.arange(0, dur, 1 / 23)):
        y.append((rng.normal(0, 1) - 3 * (i % 2), t, struck(rng, 'metal', hz(note) * (1 + .004 * (i % 2)), .5, .55)[:n]))
    y.append((-12, 0, burst(rng, samples(dur), 1500, .8, .05)))
    x = stack(*y)
    return place(x * np.minimum(1, (len(x) - np.arange(len(x))) / samples(.2)), pan)


def ruled(rng, dur=.3, press=.4, pan=0):
    """One line of writing appears on the hanging sheet: a felt nib runs over paper, light, without a table under it."""
    n = samples(dur)
    v = bell(n, .3 * dur, .4)
    return place(stack((0, 0, band(rng, n, 2900 * (.8 + .3 * v), .5, 512) * v * wander(rng, n, 80, 5)), (-7, 0, grains(rng, n, 900 * v, 2600, 7500, .0004, .8)), (-10 + 6 * press, 0, burst(rng, samples(.08), 700, .8, .006))), pan)


def tables(rng, dur=1.4, pan=0):
    """Two endless tables are pushed edge to edge: heavy wood grinds over the ground, slows down and closes with one dull blow; far away the porcelain trembles after it."""
    n = samples(dur + .8)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), .35 * dur, .6)
    shiver = curve(n, (0, 0), (dur - .02, 0), (dur + .03, 1), (dur + .25, .35), (n / SR, 0))
    return place(stack((0, 0, band(rng, n, 82, .6, 4096) * v * wander(rng, n, 9, 2)), (-4, 0, band(rng, n, 310 * (.7 + .4 * v), .7) * v * wander(rng, n, 26, 5)), (-13, 0, grains(rng, n, 260 * v, 500, 2600, .002, .9)),
                       (2, dur, struck(rng, 'board', 92, .5, 1.5)), (0, dur, burst(rng, samples(.4), 140, .7, .05)), (-5, dur, struck(rng, 'wood', 210, .5, 1.1)),
                       *[(-15 + rng.normal(0, 3), dur + s, struck(rng, 'ceramic', rng.uniform(900, 1700), .35, .6)) for s in np.sort(rng.exponential(.12, 16))]), pan)


def card_down(rng, size=1.0, pan=0):
    """A thick card is slapped onto the cloth."""
    n = samples(.25)
    return place(stack((0, 0, burst(rng, n, 240 / size ** .5, .8, .020 * size)), (-2, 0, struck(rng, 'board', 205 / size ** .5, .5, .9)), (-4, 0, burst(rng, n, 1500, 1.0, .006)), (-11, .008, grains(rng, samples(.06), 700, 2200, 7000, .0005, .8))), pan)


def plate_run(rng, dur=1.6, count=46, low=560, high=1500, far=.75, pan=0):
    """Plate after plate is laid down the endless table, quicker than anybody could, each a little higher, smaller and further away."""
    y = []
    for i in range(count):
        u = i / (count - 1)
        f = low * (high / low) ** u * rng.uniform(.985, 1.015)
        hit = stack((0, 0, struck(rng, 'ceramic', f, .5 - .15 * u, .42)), (-6, .012, struck(rng, 'ceramic', 1.04 * f, .35, .3)), (-4 - 5 * u, 0, burst(rng, samples(.06), 210 + 300 * u, .7, .010)))
        y.append((-15 * far * u + rng.normal(0, 1), dur * u, hit))
    return place(soft(stack(*y), 9000), pan)


def light_wave(rng, dur=1.3, count=48, notes=('F5', 'G#5', 'C6', 'D#6', 'F6', 'G#6', 'C7'), pan=0):
    """Light runs along the rims of all the plates to the horizon: each is only just touched, closer and closer together, higher and further off."""
    y = []
    for i in range(count):
        u = i / (count - 1)
        f = hz(notes[int(u * (len(notes) - 1e-6))]) * rng.uniform(.997, 1.003)
        y.append((-17 * u + rng.normal(0, 1), dur * u ** .72, struck(rng, 'glass', f, .28, .30)))
        y.append((-13 - 14 * u, dur * u ** .72, struck(rng, 'ceramic', .5 * f, .3, .4)))
    return place(stack(*y), pan)


def pepper_mill(rng, dur=1.7, turns=2.2, pan=0):
    """A big wooden pepper mill: the crank goes round, the steel cone cracks corn after corn, the wood sings along, and what falls out patters on paper."""
    n = samples(dur + .25)
    v = np.zeros(n)
    v[:samples(dur)] = np.minimum(1, np.arange(samples(dur)) / samples(.08)) * np.minimum(1, (samples(dur) - np.arange(samples(dur))) / samples(.12))
    way = np.arange(n) / SR * turns
    bite = .45 + .55 * np.cos(TAU * way) ** 2                 # the arm pushes twice a turn
    teeth = stack((-60, 0, np.zeros(n) + 1e-9), *[(rng.normal(-3, 3) + 6 * (bite[int(s * SR)] - 1), s, struck(rng, 'wood', rng.uniform(420, 640), .55, .5)) for s in np.arange(.02, dur - .04, 1 / (11 * turns)) + rng.normal(0, .004, len(np.arange(.02, dur - .04, 1 / (11 * turns)))) if s > 0])[:n]
    return carry(stack((-2, 0, teeth), (0, 0, grains(rng, n, 520 * v * bite * wander(rng, n, 13, 3), 1100, 5200, .0013, 1.0)), (-7, 0, band(rng, n, 430, .5, 1024) * v * bite * wander(rng, n, 30, 4)),
                       (-12, 0, grains(rng, n, 900 * v, 3500, 9000, .0003, .7))), pan, v + .02)


def disc_in(rng, note='F3', pan=0):
    """The disc of the mind snaps into a socket: two rings of metal close, the glass bowl in it answers for a moment. Shorter than mind_on, which is for the head."""
    f = hz(note)
    n = samples(.7)
    t = np.arange(n) / SR
    tone = sum(a * np.sin(TAU * k * f * t) * np.exp(-t / d) for k, a, d in ((1, 1, .22), (2, .6, .16), (2.99, .3, .10), (4.16, .2, .06))) * np.minimum(1, t / .006)
    return place(stack((0, 0, struck(rng, 'metal', 610, .6, .10)), (-3, .021, struck(rng, 'metal', 455, .6, .13)), (-3, .021, struck(rng, 'board', 205, .5)), (-5, .015, tone * np.minimum(1, (n - np.arange(n)) / samples(.1)))), pan)


def big_step(rng, pan=0):
    """You climb onto the first step of a kitchen ladder: a boot on a hollow board, the hinge and the wood give."""
    n = samples(.5)
    return place(stack((0, 0, struck(rng, 'wood', 172, .45, 1.3)), (-2, 0, burst(rng, n, 135, .7, .03)), (-10, .05, struck(rng, 'wood', 228, .3)), (-14, .10, struck(rng, 'metal', 820, .35, .06))), pan)


def click_knob(rng, pitch=610, pan=0):
    """A stove knob goes over its detent: a small scrape of metal, then the click of the switch behind it."""
    n = samples(.16)
    return place(stack((-14, 0, grains(rng, n, 380 * bell(n, .08), 1100, 4200, .0012, .9)), (0, .10, struck(rng, 'metal', pitch, .6, .06)), (-3, .10, struck(rng, 'board', .5 * pitch, .5, .5)), (-7, .135, struck(rng, 'metal', 1.4 * pitch, .5, .05))), pan)


def crackle_open(rng, dur=.85, pan=0):
    """The popcorn unfolds like a blossom: dry foam bends, small skins snap, more at the beginning than at the end."""
    n = samples(dur)
    v = curve(n, (0, .3), (.18 * dur, 1), (.6 * dur, .45), (dur, 0))
    snaps = [(-6 * rng.random() - 3, t, struck(rng, 'board', rng.uniform(500, 1100), .5, .25)) for t in np.sort(dur * rng.random(9) ** 1.4 * .85)]
    return place(stack((0, 0, grains(rng, n, 260 * v, 700, 3800, .002, 1.1)), (-9, 0, band(rng, n, 1300, .8, 1024) * v * wander(rng, n, 24, 5)), *snaps)[:n], pan, .4)


def pencil_down(rng, pan=0):
    """A pencil is laid on cloth, bounces with its other end and rolls a quarter turn on its six edges."""
    return place(stack(*[(k, t, struck(rng, 'wood', f, .5, .5)) for k, t, f in ((0, 0, 1150), (-4, .055, 1400), (-11, .12, 1250), (-13, .16, 1240), (-16, .21, 1260))]), pan)
