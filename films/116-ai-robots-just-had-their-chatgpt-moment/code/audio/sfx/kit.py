"""Instruments on top of synth.py and foley.py: first the things of film 116 that come back (shared by all parts), then the kit of film 110. Same rules: the first argument is a random generator, the result a 48 kHz stereo array, sample 0 is
the moment of contact or the start of a movement whose fastest point lies `peak` seconds later. Everything is computed, nothing is sampled.

Film 116, always the same way, in every part (do not change them, other lists hang on them):
  plate_down      a plate comes down on the table. on = cloth, wood, plate, steel, stone
  pop             one corn of popcorn bursts. glass 1 = under the lid of the pan (the cork of film 110 is called cork now)
  never_drop      the word "Never." falls on the table: heavy wood on wood, exactly the same wave each time
  spring_out      the golden spring jumps out. note = pitch, down=True = it is pressed down and clicks
  mind_on         the disc in the robot's ear lights up. off=True = it goes out. note = pitch, in the key of the music
  robot_step      his heavy step. ground = wood, stone, metal, grass, sand, water
  giant_hand      his huge hand comes to lie, the palm and then the fingers. on = wood, steel, cloth
  lunchbox_latch  the two catches of your lunchbox. shut=False = they spring open. clicks = 1 or 2
  lunchbox_down   the box itself lands. on = wood, cloth, metal, straw. full 0 = empty, 1 = heavy, dull

Three of them belonged to the story of film 110:
  scan   the machine reads: a thin bright line that travels
  warm   gold, something is found or saved: a soft round tone
  rim    the open question, the scan: a wet finger on the rim of a glass
"""
import numpy as np

from foley import carry, crowd, on_path, pulses, rung, soft
from synth import SR, TAU, band, bell, burst, creak, curve, drops, fall, grains, hz, loud, modes, place, samples, stack, struck, wander


# ── film 116: the things that come back ──────────────────────────────────────────────────────────────────────────────────
def plate_down(rng, on='cloth', size=1.0, hard=.45, settle=.5, ring=1.0, pan=0):
    """A dinner plate comes down: the foot of the porcelain meets the table, the far edge follows a moment later, the table answers. size 1 = dinner plate, .6 = saucer or cup, 1.5 = platter.
    on = cloth (short, dull below), wood, plate (it rings on another plate), steel, stone. settle 0 .. 1 = how long it rattles until it lies."""
    f = 640 / size ** .8 * rng.uniform(.97, 1.03)
    damp = {'cloth': .45, 'wood': .8, 'plate': 1.25, 'steel': 1.1, 'stone': 1.0}[on] * ring
    y = [(0, 0, struck(rng, 'ceramic', f, hard, damp)), (-7, .001, struck(rng, 'ceramic', 2.37 * f, .8 * hard, .8 * damp))]
    late = rng.uniform(.034, .048) * size ** .5
    y.append((-6, late, struck(rng, 'ceramic', 1.03 * f, .75 * hard, .8 * damp)))
    if on == 'cloth':
        y += [(-3, 0, burst(rng, samples(.16), 190 / size ** .4, .7, .018)), (-11, late, burst(rng, samples(.08), 520, .8, .008))]
    elif on == 'plate':
        y += [(-3, .0015, struck(rng, 'ceramic', 1.31 * f, hard, damp)), (-10, 0, burst(rng, samples(.1), 330, .7, .009))]
    else:
        under, tone, level = {'wood': ('wood', 175, -4), 'steel': ('metal', 410, -11), 'stone': ('stone', 260, -5)}[on]
        y += [(level, 0, struck(rng, under, tone / size ** .3, .4, .8)), (level - 7, late, struck(rng, under, 1.1 * tone, .3, .7))]
    t, gap = late, late
    for _ in range(int(round(5 * settle))):         # the edge taps on, closer and closer, weaker and weaker
        t, gap = t + gap * rng.uniform(.75, .95), .82 * gap
        y.append((-9 - 90 * (t - late), t, struck(rng, 'ceramic', f * rng.uniform(1.0, 1.08), .4 * hard, .5 * damp)))
    return place(stack(*y), pan)


def pop(rng, size=1.0, glass=0.0, pan=0):
    """One corn bursts: the hull cracks dry, steam pushes the flake out with a small hollow puff, a crumb of hull falls after it. glass 0 .. 1 = it happens under the lid of the pan, the flake knocks against it.
    size 1 = one corn, 3 = the huge one."""
    n, k = samples(.13 * size ** .5 + .05), size ** .6
    t = np.arange(n) / SR
    puff = np.sin(TAU * np.cumsum(330 / k * (1 + .7 * np.exp(-t / (.007 * k)))) / SR) * np.exp(-t / (.013 * k)) * np.minimum(1, t / .0008)
    x = stack((0, 0, burst(rng, n, 1500 / k * rng.uniform(.85, 1.2), .9, .0028 * k)), (-3, .0006, puff), (-6, 0, burst(rng, n, 4300 / k ** .5, .8, .0011)), (-7, .001, burst(rng, n, 420 / k, .8, .012 * k)),
              (-17, .03, grains(rng, samples(.09), 130, 2200, 6000, .0008, .7)))
    if glass:
        x = stack((0, 0, soft(x, 9000 - 6500 * glass)), (-11 + 7 * glass, rng.uniform(.008, .014), struck(rng, 'glass', rng.uniform(1250, 1500), .5, .16)))
    return place(x, pan)


def never_drop(rng, pan=0):
    """The word "Never." comes down on the table. Six big wooden letters land as one: a blow of heavy timber, the whole table booms, the boards answer, what stands on it jumps. It is the same wave in the hook, in
    station 6 and wherever it returns: the generator is fixed, the cue only sets level and place."""
    rng = np.random.default_rng(116)
    n = samples(1.0)
    t = np.arange(n) / SR
    boom = np.sin(TAU * 58 * (t + .02 * (1 - np.exp(-t / .018)))) * np.exp(-t / .13) * np.minimum(1, t / .0015)
    y = [(0, 0, boom), (0, 0, struck(rng, 'wood', 148, .75, 1.5)), (-3, .001, struck(rng, 'board', 262, .8, 1.3)), (-2, 0, burst(rng, n, 210, .8, .035)), (-6, 0, burst(rng, n, 1300, 1.0, .007)),
         (-9, .062, struck(rng, 'wood', 205, .5, 1.1)), (-14, .105, struck(rng, 'wood', 236, .4, .9))]
    y += [(-21 - 14 * s, s, struck(rng, 'board', rng.uniform(420, 700), .4, .6)) for s in (.15, .19, .24)]
    return place(stack(*y)[:n], pan)


def spring_out(rng, note='D4', dur=1.1, snap_=.6, down=False, pan=0):
    """The golden spring: it is let go, shoots up and swings on its own wire, a bright metal tone that wobbles wide at first and comes to rest. note = its pitch (bigger springs lower), snap_ = how hard it breaks free.
    down=True: the other way round, it is pressed together (dur about .3) and catches with a click."""
    f, n = hz(note), samples(dur)
    t = np.arange(n) / SR
    if down:
        u = t / dur
        run = TAU * np.cumsum(f * (1.25 - .55 * u) * (1 + .02 * np.sin(TAU * 31 * t))) / SR
        v = np.sin(np.pi * np.clip(u, 0, 1) ** .7) ** .8
        x = sum(a * np.sin(k * run + rng.uniform(0, 6)) for k, a in ((1, 1), (2.76, .4), (5.4, .16)))
        return place(stack((0, 0, x * v), (-6, 0, band(rng, n, 3.2 * f * (1.2 - .4 * u), .3, 512) * v * wander(rng, n, 40, 4)), (1, .93 * dur, struck(rng, 'metal', 1500, .6, .06)), (-3, .93 * dur, struck(rng, 'wood', 330, .5))), pan)
    swing = 8.5 + 3.5 * np.minimum(1, t / dur)                       # it swings a little quicker the smaller the way gets
    way = np.exp(-t / (.30 * dur))
    bend = 1 + .16 * way * np.sin(TAU * np.cumsum(swing) / SR) - .30 * np.exp(-t / .028)
    run = TAU * np.cumsum(f * bend) / SR
    ring_ = np.minimum(1, t / .0015) * np.minimum(1, (n - np.arange(n)) / samples(.15))
    x = sum(a * np.sin(k * run + rng.uniform(0, 6)) * np.exp(-t / (d * dur)) for k, a, d in ((1, 1, .34), (2.0, .34, .26), (2.76, .42, .22), (5.40, .22, .13), (8.93, .10, .07)))
    beat = .72 + .28 * np.cos(2 * TAU * np.cumsum(swing) / SR)
    return place(stack((0, 0, x * ring_ * beat), (-13, 0, band(rng, n, 4.2 * f * bend, .25, 512) * way * ring_), (-15 + 13 * snap_, 0, struck(rng, 'metal', 1250, .7, .07)), (-12 + 9 * snap_, 0, burst(rng, n, 520, .9, .007))), pan)


def mind_on(rng, note='D3', dur=1.8, off=False, pan=0):
    """The disc in the robot's ear: a bowl of deep, warm glass is touched from inside, light runs round its rim, under it stands a fine electric hum. off=True: the hum sinks and the glass goes dark.
    Always the same generator, so it is always the same disc. note: keep to the key of the music (table in audio/README.md)."""
    rng = np.random.default_rng(1164)
    f, n = hz(note), samples(dur)
    t = np.arange(n) / SR
    out = np.minimum(1, (n - np.arange(n)) / samples(.35 * dur))
    if off:
        u = t / dur
        run = TAU * np.cumsum(f * 2 * 2 ** (-1.0 * u ** .7)) / SR
        v = np.exp(-3.2 * u) * np.minimum(1, t / .004) * out
        return place(stack((0, 0, sum(a * np.sin(k * run) for k, a in ((1, 1), (2, .35), (3, .16), (4.3, .08))) * v), (-12, 0, band(rng, n, 5 * f * 2 ** (-1.4 * u), .4, 1024) * v), (-5, 0, struck(rng, 'glass', 1150, .45, .08))), pan)
    rise = np.minimum(1, t / .018)
    bowl = sum(modes(rng, n, f * np.array([1, 2.0, 2.99, 4.16, 5.43]) * (1 + d), dur * np.array([1.1, .8, .5, .34, .22]), np.array([1, .6, .3, .2, .1]), .010) for d in (-.0014, .0016))
    v = rise * np.exp(-1.6 * t / dur) * out
    hum = sum(a * np.sin(TAU * k * f * t + rng.uniform(0, 6)) for k, a in ((2, 1), (4, .55), (6, .4), (8, .22), (12, .12))) * (1 + .22 * np.sin(TAU * 7.3 * t)) * v
    round_ = band(rng, n, 8 * f * 2 ** (.6 * np.minimum(1, t / .35)), .10, 4096) * np.minimum(1, t / .05) * np.exp(-t / (.28 * dur)) * out
    return place(stack((0, 0, bowl * out), (-10, 0, hum), (-12, 0, round_), (-13, 0, struck(rng, 'glass', 4 * f, .35, .3))), pan)


def robot_step(rng, weight=1.0, ground='wood', joint=.5, pan=0):
    """The robot sets his foot down: a broad iron sole, heel and ball almost at once, the ground gives, the ankle settles with a short soft whirr. weight .4 = a slim one far away, 1 = ours, 2 = the giant."""
    k = weight ** .35
    f = 66 / k * rng.uniform(.96, 1.04)
    n = samples(.42 * k + .1)
    t = np.arange(n) / SR
    push = np.sin(TAU * f * (t + .012 * (1 - np.exp(-t / .015)))) * np.exp(-t / (.055 * k)) * np.minimum(1, t / .002)
    late = .045 * k * rng.uniform(.85, 1.15)
    own = {'wood': [(-3, .001, struck(rng, 'wood', 165 / k, .5, 1.1)), (-9, late, struck(rng, 'wood', 190 / k, .4, .9)), (-21, .05, creak(rng, .22, 300 / k, .5).sum(axis=1))],
           'stone': [(-5, 0, struck(rng, 'stone', 330 / k, .5, 1.3)), (-12, late, burst(rng, samples(.08), 1500, .9, .007))],
           'metal': [(-3, 0, struck(rng, 'metal', 235 / k, .5, .35)), (-9, late, struck(rng, 'metal', 310 / k, .45, .25))],
           'grass': [(-5, 0, burst(rng, n, 420, .9, .022)), (-9, .005, grains(rng, samples(.18), 700, 1500, 5200, .0006, .8))],
           'sand': [(-6, 0, burst(rng, n, 300, .8, .03)), (-4, .004, grains(rng, samples(.22), 3200, 2600, 8500, .0003, .7) * bell(samples(.22), .05))],
           'water': [(-3, 0, burst(rng, n, 900, 1.1, .03)), (-6, .03, drops(rng, samples(.3), 90, 420, 2400, .014))]}[ground]
    m = samples(.20)
    whirr = np.sin(TAU * np.cumsum(230 + 90 * bell(m, .06)) / SR) + .4 * np.sin(TAU * 3 * np.cumsum(230 + 90 * bell(m, .06)) / SR)
    return place(stack((0, 0, push), (-7, 0, struck(rng, 'metal', 520 / k, .35, .07)), (-13, late, struck(rng, 'metal', 690 / k, .35, .05)), (-4, 0, burst(rng, n, 150 / k, .7, .024 * k)),
                       (-26 + 9 * joint, .05, whirr * bell(m, .06) * wander(rng, m, 45, 2)), *own), pan)


def giant_hand(rng, on='wood', weight=1.0, fingers=4, spread_=.16, pan=0):
    """His huge hand comes to lie on the edge of something: the palm first, heavy and slow, then finger after finger, metal tips with rubber on them, and what carries it groans. on = wood, steel, cloth."""
    k = weight ** .35
    n = samples(.9)
    t = np.arange(n) / SR
    push = np.sin(TAU * 50 / k * (t + .018 * (1 - np.exp(-t / .02)))) * np.exp(-t / (.10 * k)) * np.minimum(1, t / .003)
    under, tone, ring_, level = {'wood': ('wood', 130, 1.4, -2), 'steel': ('metal', 152, .55, -1), 'cloth': ('board', 120, .8, -7)}[on]
    y = [(0, 0, push), (level, .001, struck(rng, under, tone / k, .45, ring_)), (-3, 0, burst(rng, n, 175 / k, .7, .034)), (-10, 0, struck(rng, 'metal', 360 / k, .4, .12)), (-13, 0, burst(rng, n, 900, .9, .010))]
    for i in range(fingers):
        s = .05 + spread_ * (i / max(1, fingers - 1)) ** .85 + rng.uniform(-.006, .006)
        y += [(-7 - 1.3 * i, s, struck(rng, under, tone * (2.1 + .22 * i), .45, .6 * ring_)), (-12 - 1.3 * i, s, struck(rng, 'metal', (760 + 85 * i) / k, .4, .06))]
    if on != 'cloth':
        y.append((-20, .22, creak(rng, .45, 210 if on == 'wood' else 330, .3).sum(axis=1)))
    return place(stack(*y)[:n], pan)


def tin(rng, pitch=420, hard=.5, ring=.35):
    """Mono: a thin tin box is touched, its walls flap a little against each other. The body of the lunchbox."""
    x = struck(rng, 'metal', pitch * rng.uniform(.98, 1.02), hard, ring)
    return stack((0, 0, x), (-5, .0008, struck(rng, 'metal', 1.72 * pitch, .8 * hard, .8 * ring)), (-6, 0, struck(rng, 'board', .62 * pitch, .5, .8)), (-14, .004, grains(rng, samples(.07), 240, 1500, 4600, .0012, .8)))


def lunchbox_latch(rng, shut=True, clicks=2, gap=.11, pan=0):
    """The catches of your lunchbox: a wire hoop snaps over its hook, thin steel, the tin box answers. Two of them, left and right, `gap` seconds apart. shut=False: they spring open, lighter, the hoop swings after."""
    y = []
    for i in range(clicks):
        s = i * gap * rng.uniform(.93, 1.07)
        f = 1650 * (1 + .06 * i)
        if shut:
            y += [(-9, s, struck(rng, 'metal', .8 * f, .4, .04)), (0, s + .020, struck(rng, 'metal', f, .7, .06)), (-3, s + .020, tin(rng, 440, .5, .22)), (-6, s + .020, burst(rng, samples(.04), 3300, .8, .0018))]
        else:
            y += [(0, s, struck(rng, 'metal', 1.15 * f, .65, .07)), (-6, s, tin(rng, 470, .4, .25)), (-10, s + .035, struck(rng, 'metal', .74 * f, .4, .10)), (-15, s + .066, struck(rng, 'metal', .77 * f, .3, .08))]
    return place(stack(*y), pan)


def lunchbox_down(rng, on='wood', full=.4, handle=.6, pan=0):
    """Your lunchbox lands: tin on the table, its handle falls over and taps. full 0 = empty, it rings hollow; 1 = heavy and dull. on = wood, cloth, metal, straw. handle 0 = it stays up."""
    under = {'wood': [(-3, 0, struck(rng, 'wood', 170, .5))], 'cloth': [(-4, 0, burst(rng, samples(.15), 200, .7, .02))], 'metal': [(-4, 0, struck(rng, 'metal', 330, .5, .3))],
             'straw': [(-3, 0, burst(rng, samples(.2), 260, .8, .03)), (-4, 0, grains(rng, samples(.2), 900, 1500, 5500, .0007, .8) * bell(samples(.2), .03))]}[on]
    y = [(0, 0, tin(rng, 400 - 90 * full, .55, .5 - .32 * full)), (-12 + 10 * full, 0, burst(rng, samples(.25), 105, .7, .035)), (-9, .043, tin(rng, 430 - 90 * full, .4, .3 - .2 * full)), *under]
    if handle:
        y += [(-22 + 12 * handle, .12, struck(rng, 'metal', 1080, .45, .10)), (-28 + 12 * handle, .175, struck(rng, 'metal', 1120, .35, .08))]
    x = stack(*y)
    return place(soft(x, 2600) if on == 'straw' else x, pan)


# ── the three that come back ─────────────────────────────────────────────────────────────────────────────────────────────
def scan(rng, dur=1.5, peak=.5, note='A5', to=None, grain=.4, pan=0):
    """The machine reads: narrow noise that sings, an octave of light above it, fine ticks where it touches something. to = the note it glides to."""
    n = samples(dur)
    v, u = bell(n, peak * dur if peak < 1 else peak, .55), np.arange(n) / n
    f = hz(note) * (hz(to or note) / hz(note)) ** (u * u * (3 - 2 * u))
    return carry(stack((0, 0, band(rng, n, f, .022, 8192) * v), (-7, 0, band(rng, n, 1.5 * f, .018, 8192) * v ** 1.3), (-9, 0, band(rng, n, 2 * f, .02, 8192) * v ** 1.6 * wander(rng, n, 7, 2)),
                       (-19, 0, band(rng, n, 5200, .7) * v ** 2 * wander(rng, n, 19, 3)), (-27 + 14 * grain, 0, grains(rng, n, 46 * v, 2600, 7600, .0016, .7))), pan, v + .02)


def warm(rng, note='F4', dur=1.6, soft_=.5, pan=0):
    """Gold: a felt mallet on a bar of metal over wood, round and without an edge, two bars a hair apart so that the tone lives."""
    f, n = hz(note), samples(dur + .25)
    t = np.arange(n) / SR
    tone = sum(modes(rng, n, f * np.array([1, 2.0, 3.01, 4.02, 6.1]) * (1 + d), dur * np.array([1, .62, .36, .25, .12]), np.array([1, .42, .16, .12, .05]) * (1.25 - .6 * soft_) ** np.arange(5), .004 + .012 * soft_)
               for d in (-.0011, .0013))
    under = modes(rng, n, np.array([f / 2]), [.5 * dur], [1], .02)
    air = band(rng, n, 2 * f, .5) * fall(n, .16) * np.minimum(1, t / .012)
    return place(stack((0, 0, tone), (-13, 0, under), (-19, 0, air), (-24 + 8 * (1 - soft_), 0, burst(rng, n, 1500, .9, .006))) * np.minimum(1, (n - np.arange(n)) / samples(.2)), pan)


def rim(rng, dur=2.0, peak=.9, note='D5', turn=1.4, pan=0):
    """A wet finger runs round the rim of a glass: skin rubs, the glass answers slowly, swells once per turn and never stands quite still."""
    n = samples(dur)
    v, t = bell(n, peak, .75), np.arange(n) / SR
    swell = .72 + .28 * np.sin(TAU * t / turn + rng.uniform(0, 6))
    run = TAU * hz(note) * np.cumsum(1 + .0012 * np.log(wander(rng, n, 5, 6)) + .0009 * np.sin(TAU * 4.6 * t)) / SR
    tone = sum(a * np.sin(k * run + rng.uniform(0, 6)) * v ** (.7 + .3 * k) for k, a in ((1, 1), (2, .16), (2.76, .10), (3, .05)))
    return place(stack((0, 0, tone * swell * wander(rng, n, 11, 1.2)), (-17, 0, band(rng, n, hz(note), .10, 4096) * v), (-23, 0, band(rng, n, 2600, .7) * v * swell * wander(rng, n, 38, 4))), pan, v)


# ── many small things ────────────────────────────────────────────────────────────────────────────────────────────────────
def shower(rng, dur=1.0, peak=.3, rate=60, of='glass', low=1800, high=4200, hard=.45, ring=.25, on='wood', hop=.3, pan=0):
    """Many small things fall and roll: beads, dice, capsules, wooden letters. Each sounds in its own size, the ground answers dully, some hop once more."""
    n = samples(dur + .25)
    v, w = np.zeros(n), samples(dur)
    v[:w] = bell(w, peak, .7)
    y = [(-17, 0, grains(rng, n, 5 * rate * v, .8 * low, 1.6 * high, .0009, .8)), (-60, 0, np.ones(n) * 1e-6)]
    for i in np.flatnonzero(rng.random(n) < rate * v / SR):
        f, level = low * (high / low) ** rng.random(), rng.normal(-3, 3.2)
        blow = [(level, struck(rng, of, f, hard * rng.uniform(.6, 1.2), ring)), (level - 6, struck(rng, on, rng.uniform(.18, .3) * low if on != 'glass' else .6 * low, .3, .5))]
        y += [(k, i / SR, x) for k, x in blow]
        if rng.random() < hop and i / SR < dur - .08:
            y.append((level - rng.uniform(5, 9), i / SR + rng.uniform(.04, .09), struck(rng, of, 1.02 * f, .8 * hard, .8 * ring)))
    return carry(stack(*y)[:n], pan, v)


def flood(rng, dur=2.0, peak=1.0, size=1.0, pan=0):
    """Thousands of small blocks pour like surf: a dry roar of clacks, single ones on top, weight below."""
    n = samples(dur)
    v = bell(n, peak, .7)
    y = [(0, 0, rung(grains(rng, n, 900 * v * wander(rng, n, 6, 4), 500 / size, 2600 / size, .0016, .8), struck(rng, 'wood', 700 / size, .5, .5))), (-4, 0, band(rng, n, 260 / size, .9) * v ** 1.3 * wander(rng, n, 7, 4)),
         (-9, 0, band(rng, n, 80, .7, 4096) * v ** 1.5), (-11, 0, band(rng, n, 2300, .9) * v ** 1.6 * wander(rng, n, 13, 4))]
    for i in np.flatnonzero(rng.random(n) < 46 * v / SR):
        y.append((rng.normal(-7, 3), i / SR, struck(rng, 'wood', rng.uniform(520, 1500) / size, .5, .7)))
    return carry(stack(*y)[:n], pan, v)


def flap(rng, size=1.0, pan=0):
    """One leaf of a split-flap board falls: thin plastic slaps on plastic, the spindle ticks."""
    return place(stack((0, 0, struck(rng, 'board', 620 / size, .7, .7)), (-2, 0, burst(rng, samples(.05), 2100 / size ** .5, .9, .0042)), (-8, .004, struck(rng, 'board', 310 / size, .5)),
                       (-14, .009, struck(rng, 'metal', 1900, .3, .03))), pan)


def tick(rng, pitch=1500, of='metal', body=520, pan=0):
    """A catch, a tooth, a small key: one dry tick with a little wood behind it."""
    return place(stack((0, 0, struck(rng, of, hz(pitch), .5, .05)), (-5, .0006, struck(rng, 'wood', body, .45, .5)), (-9, 0, burst(rng, samples(.03), 3200, .9, .0014))), pan)


# ── thread, wool, ribbon, zip ────────────────────────────────────────────────────────────────────────────────────────────
def unravel(rng, dur=1.0, peak=.4, rate=38, heavy=0.0, pan=0):
    """A knitted thing runs open: the thread jumps out of loop after loop, quicker and quicker. heavy 0 = wool, 1 = rope."""
    n = samples(dur)
    v = bell(n, peak, .6)
    size = 1 + 2.2 * heavy
    y = [(-6, 0, band(rng, n, 2600 / size * (.7 + .5 * v), .7) * v * wander(rng, n, 36, 4)), (-9 + 6 * heavy, 0, band(rng, n, 210 / size ** .5, .8, 2048) * v * wander(rng, n, 14, 3)),
         (-13, 0, grains(rng, n, 700 * v, 1500 / size ** .5, 6500 / size ** .5, .0005, .8))]
    for t in on_path(v, max(3, int(rate * dur * .75))):
        if t < dur - .02:
            y += [(rng.normal(-2, 2), t, burst(rng, samples(.06), rng.uniform(620, 1100) / size ** .6, .7, .006 * size ** .5)), (rng.normal(-9, 2), t, burst(rng, samples(.03), 3400 / size ** .4, .8, .002))]
    return carry(stack(*y)[:n], pan, v)


def needles(rng, dur=.8, rate=13, of='metal', pan=0):
    """Knitting, far too fast: needle slides on needle and clicks, the wool follows."""
    n, t = samples(dur), 0.0
    y = [(-13, 0, band(rng, n, 1300, .9) * bell(n, .5 * dur, .3) * wander(rng, n, rate, 5))]
    while t < dur - .03:
        f = rng.uniform(2100, 2900) if of == 'metal' else rng.uniform(900, 1300)
        y += [(rng.normal(0, 1.8), t, struck(rng, of, f, .45, .035 if of == 'metal' else .5)), (rng.normal(-7, 1.5), t + .018, burst(rng, samples(.03), rng.uniform(3300, 4800), .5, .007))]
        t += rng.uniform(.8, 1.2) / rate
    return place(stack(*y)[:n], pan)


def zipper(rng, dur=1.2, peak=.5, size=1.0, stop=.8, pan=0):
    """A coarse metal zip: tooth after tooth, the pitch follows the hand, the slider knocks on its stop."""
    n = samples(dur)
    v = bell(n, peak, .5)
    turn = np.cumsum(30 + 150 * v) / SR
    teeth = np.exp(14 * (np.cos(TAU * turn) - 1))
    x = grains(rng, n, 5200 * teeth * v, 1500 / size, 6200 / size, .0007, .6)
    return carry(stack((0, 0, x), (-5, 0, band(rng, n, (900 + 1700 * v) / size, .45, 512) * v * (.3 + teeth)), (-9, 0, band(rng, n, 340 / size, .7) * v * (.4 + teeth)),
                       (-16 + 14 * stop, .96 * dur, struck(rng, 'metal', 1500 / size, .6, .08)), (-14 + 10 * stop, .96 * dur, struck(rng, 'board', 240, .5))), pan, v)


def tape(rng, dur=.5, size=1.0, stop=1.0, pan=0):
    """A steel tape measure springs back: the thin blade rattles faster and faster, the hook slams on the case after `dur` seconds."""
    n = samples(dur)
    u = np.arange(n) / n
    v = (.35 + .65 * u ** 1.3) * np.minimum(1, 12 * u) * np.minimum(1, 40 * (1 - u))
    beat = .5 + .5 * np.cos(TAU * np.cumsum(38 + 90 * u) / SR)
    return carry(stack((0, 0, rung(grains(rng, n, 1500 * v * beat, 1300, 5200, .0008, .8), struck(rng, 'metal', 780 / size, .7, .03))), (-4, 0, band(rng, n, (1200 + 2100 * u) / size, .4, 512) * v * (.4 + beat)),
                       (-12, 0, band(rng, n, 300, .7) * v), (-60 + 60 * stop, dur, struck(rng, 'metal', 930 / size, .7, .07)), (-60 + 59 * stop, dur, struck(rng, 'board', 330 / size, .7)),
                       (-60 + 50 * stop, dur + .045, struck(rng, 'metal', 1250 / size, .4, .05))), pan, v + .05)


def peel(rng, dur=.4, peak=.2, pan=0):
    """Sticky tape or a plaster lets go of skin or cloth: it holds, gives way, holds, hundreds of times."""
    n = samples(dur)
    v = bell(n, peak, .6)
    grip = np.exp(6 * (np.cos(TAU * np.cumsum(95 + 120 * v * wander(rng, n, 14, 2)) / SR) - 1))
    return place(stack((0, 0, band(rng, n, 2100 * (.8 + .5 * v), 1.0, 256) * v * grip), (-3, 0, grains(rng, n, 1800 * v * grip, 1400, 7500, .0006, .9)), (-10, 0, band(rng, n, 420, .8) * v)), pan, v)


# ── rubber, gum, the body ────────────────────────────────────────────────────────────────────────────────────────────────
def stretch(rng, dur=1.2, low=95, high=210, dry=.5, hold=.85, pan=0):
    """Rubber is pulled: it creaks along itself, the tighter the higher; `hold` = share of the way at which it is tightest."""
    n = samples(dur)
    u = np.arange(n) / n
    pull = np.clip(u / hold, 0, 1) ** 1.4
    v = np.minimum(1, 9 * u) * (.35 + .65 * pull) * np.minimum(1, 14 * (1 - u))
    x = pulses(rng, n, low * (high / low) ** pull * wander(rng, n, 21, 1.1), 16) * v * np.clip(wander(rng, n, 27, 6), 0, 2.5)
    return place(stack((0, 0, soft(x, 1300) - soft(x, 180)), (-5, 0, band(rng, n, 3.1 * low * (high / low) ** pull, .28, 2048) * v * wander(rng, n, 16, 3)),
                       (-20 + 10 * dry, 0, grains(rng, n, 420 * v, 900, 4200, .0011, .9)), (-8, 0, band(rng, n, 120, .6, 2048) * v)), pan)


def snap(rng, size=1.0, sting=.5, pan=0):
    """Rubber flies back and hits: a slap, a short twang that falls."""
    n = samples(.28 * size ** .5)
    t = np.arange(n) / SR
    twang = np.sin(TAU * np.cumsum((170 + 240 * np.exp(-t / .018)) / size) / SR) * np.exp(-t / (.035 * size)) * np.minimum(1, t / .0008)
    return place(stack((0, 0, burst(rng, n, 950 / size ** .6, .9, .007)), (-4, 0, twang), (-16 + 12 * sting, 0, burst(rng, n, 3300, .9, .003)), (-6, 0, burst(rng, n, 190 / size ** .5, .7, .018))), pan)


def ball(rng, size=1.0, hard=.5, pan=0):
    """Something bounces off a big rubber belly: a slap on skin, the air inside booms and sinks back."""
    n = samples(.6)
    t = np.arange(n) / SR
    f = 118 / size
    boom = sum(a * np.sin(TAU * k * f * (t + .010 * (1 - np.exp(-t / .03)))) * np.exp(-t / (d * size)) for k, a, d in ((1, 1, .10), (1.59, .55, .07), (2.14, .35, .05), (2.92, .2, .035)))
    return place(stack((0, 0, boom * np.minimum(1, t / .0015)), (-3, 0, burst(rng, n, 620, .9, .009)), (-18 + 14 * hard, 0, burst(rng, n, 2400, .9, .003)), (-13, .01, band(rng, n, 900, .3) * fall(n, .07))), pan)


def chew(rng, cool=0.0, pan=0):
    """One bite on gum, heard from inside the head: teeth meet softly, the gum gives and pulls off, spit clicks. cool = a breath of mint."""
    n = samples(.36)
    v = curve(n, (0, .3), (.04, 1), (.13, .35), (.22, .8), (.36, 0))
    x = stack((0, 0, burst(rng, n, 140, .7, .028)), (-4, 0, band(rng, n, 480 + 300 * v, .6, 1024) * v * wander(rng, n, 46, 5)), (-6, 0, grains(rng, n, 210 * v, 380, 1700, .0034, .9)),
              (-7, .05, drops(rng, samples(.25), 42, 500, 1600, .010, .3)))
    x = soft(x, 2300)
    return place(stack((0, 0, x), (-60 + 48 * cool, .05, band(rng, samples(.5), 4300, .6) * bell(samples(.5), .16) * wander(rng, samples(.5), 15, 2))), pan)


def crunch(rng, size=1.0, wet=0.0, pan=0):
    """Teeth go through a crust or a leaf of lettuce: a burst of breaks that thins out, the jaw shuts below it, crumbs fall."""
    n = samples(.5)
    v = curve(n, (0, .5), (.02, 1), (.07, .5), (.11, .9), (.2, .25), (.5, 0))
    return place(stack((0, 0, grains(rng, n, 1500 * v * wander(rng, n, 38, 5), 700 / size, 4600 / size ** .5, .0014, 1.1) * v), (-3, 0, burst(rng, n, 420 / size, .9, .014)), (-6, 0, burst(rng, n, 135 / size ** .5, .7, .03)),
                       (-60 + 50 * wet, .01, drops(rng, n, 130 * v, 900, 3600, .006, .2)), (-17, .12, grains(rng, samples(.38), 90, 1800, 6500, .001, .9))), pan)


def gulp(rng, size=1.0, pan=0):
    """One swallow: the throat closes, the sip goes down as one bubble, it opens again."""
    n = samples(.42)
    t = np.arange(n) / SR
    down = np.sin(TAU * np.cumsum(210 + 230 * np.exp(-t / .035)) / SR / size ** .3) * np.exp(-t / .045) * np.minimum(1, t / .006)
    return place(soft(stack((0, .035, down), (-5, 0, burst(rng, n, 520, .8, .008)), (-7, .16, burst(rng, n, 340, .7, .014)), (-10, .03, band(rng, n, 700, .6) * bell(n, .12) * wander(rng, n, 30, 4)),
                            (-12, .05, drops(rng, samples(.2), 40, 420, 1300, .012))), 2600), pan)


def squelch(rng, size=1.0, pan=0):
    """Something small and wet bursts: skin pops, the inside is flung out."""
    n = samples(.45)
    v = curve(n, (0, 1), (.05, .7), (.18, .25), (.45, 0))
    return place(stack((0, 0, burst(rng, n, 330 / size, .9, .018)), (-2, .002, burst(rng, n, 1250 / size, .9, .007)), (-3, 0, drops(rng, n, 190 * v, 380 / size, 2100, .016, .25)),
                       (-7, 0, band(rng, n, 900, .8, 512) * v * wander(rng, n, 60, 6))), pan)


def cork(rng, pitch=700, hollow=.5, pan=0):
    """A cork, a capsule, a small stopper: a dry puff out of a hollow, the pitch jumps up."""
    n = samples(.12)
    t = np.arange(n) / SR
    hole = np.sin(TAU * np.cumsum(hz(pitch) * (1.5 - .6 * np.exp(-t / .012))) / SR) * np.exp(-t / .016) * np.minimum(1, t / .0012)
    return place(stack((-10 + 8 * hollow, 0, hole), (0, 0, burst(rng, n, 1.9 * hz(pitch), .8, .004)), (-6, 0, burst(rng, n, 230, .8, .009))), pan)


def palm(rng, on='glass', soft_=.4, pan=0):
    """A flat hand comes to lie: skin first, then what is under it. on = a material of synth.MATERIAL, or 'skin'."""
    n = samples(.3)
    under = [] if on == 'skin' else [(-7 - 6 * soft_, .002, struck(rng, on, {'glass': 330, 'ceramic': 420, 'stone': 260, 'wood': 230}.get(on, 220), .2, .25))]
    return place(stack((0, 0, burst(rng, n, 260, .8, .016)), (-4 - 5 * soft_, 0, burst(rng, n, 1050, .9, .006)), (-13 - 6 * soft_, .001, burst(rng, n, 2700, .8, .003)), *under), pan)


# ── vessels, water ───────────────────────────────────────────────────────────────────────────────────────────────────────
def slosh(rng, dur=.9, rate=3.0, of='board', pitch=310, pan=0):
    """Water swings in a bottle that was pushed: a hollow knock first, then to and fro, weaker and weaker."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .02) * np.exp(-3 * t / dur) * np.minimum(1, 8 * (1 - t / dur))
    swing = np.abs(np.sin(TAU * rate * t)) ** 1.6
    return place(stack((0, 0, struck(rng, of, pitch, .5, 1.4)), (-3, 0, burst(rng, n, .55 * pitch, .5, .03)), (-5, 0, band(rng, n, 520 + 420 * swing, .6, 512) * swing * v * wander(rng, n, 17, 3)),
                       (-6, 0, drops(rng, n, 60 * v * (.3 + swing), 380, 1700, .02))), pan)


def bubbles(rng, dur=1.4, rate=6, low=230, high=420, pan=0):
    """A bottle hangs upside down and drinks air: glug after glug, each a little higher."""
    n, y, t = samples(dur), [(-20, 0, band(rng, samples(dur), 600, .8) * bell(samples(dur), .4 * dur, .4))], .02
    while t < dur - .12:
        f, s = low * (high / low) ** (t / dur) * rng.uniform(.93, 1.07), np.arange(samples(.11)) / SR
        y.append((rng.normal(-2, 1.5), t, np.sin(TAU * f * (s + 1.6 * s * s)) * np.exp(-s / .026) * np.minimum(1, s / .006)))
        y.append((-12, t + .03, drops(rng, samples(.08), 60, 700, 1900, .008)))
        t += rng.uniform(.75, 1.25) / rate
    return place(stack(*y)[:n], pan)


# ── machines ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def printer(rng, dur=.5, pan=0):
    """A dot matrix printer writes one line: pins drum in groups, the head runs along, it stops."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.03)) * np.minimum(1, (n - np.arange(n)) / samples(.02))
    letters = np.repeat(rng.random(int(dur * 34) + 1) > .24, samples(1 / 34))[:n] * 1.0
    letters = np.convolve(np.pad(letters, (0, n - len(letters))), np.ones(96) / 96, 'same')
    pins = pulses(rng, n, 440 * wander(rng, n, 40, .5), 24) * letters * wander(rng, n, 150, 4)
    x = rung(pins * (1 + .7 * rng.standard_normal(n)), struck(rng, 'board', 1150, .7, .5))
    return place(stack((0, 0, x), (-12, 0, band(rng, n, 210, .3) * v), (-14, 0, band(rng, n, 5200, .7) * letters), (-7, dur, struck(rng, 'board', 260, .5))), pan)


def ringback(rng, bursts=((0, .9),), small=.8, pan=0):
    """A telephone calls out: two tones a third apart, heard through a small earpiece. bursts = (second, length)."""
    y = []
    for at, dur in bursts:
        n = samples(dur)
        t = np.arange(n) / SR
        x = np.tanh(1.3 * (np.sin(TAU * 440 * t) + np.sin(TAU * 480 * t))) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .04) * wander(rng, n, 9, .5)
        x = x - small * soft(x, 420)
        y += [(0, at, x), (-26, at, band(rng, n, 1900, .8) * np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .04))]
    return place(stack(*y), pan)


def projector(rng, dur=1.0, rate=18, pan=0):
    """An old film projector: the claw pulls frame after frame, the film flutters, the fan blows."""
    n, t = samples(dur), 0.0
    y = [(-12, 0, band(rng, n, 420, .8) * wander(rng, n, 6, 1.5)), (-19, 0, band(rng, n, 2300, .9))]
    while t < dur - .03:
        y += [(rng.normal(-1, .8), t, struck(rng, 'metal', rng.uniform(1050, 1250), .4, .03)), (rng.normal(-3, .8), t + .012, struck(rng, 'board', rng.uniform(420, 500), .5, .6)), (-6, t + .02, burst(rng, samples(.03), 2700, .7, .004))]
        t += rng.uniform(.96, 1.04) / rate
    return place(stack(*y)[:n], pan)


def servo(rng, dur=.5, peak=.2, low=210, high=340, stop=.6, pan=0):
    """A small robot joint turns: motor and gears whine up and down with the speed, it stops with a tock."""
    n = samples(dur)
    v = bell(n, peak, .5)
    turn = np.cumsum(low * (high / low) ** v) / SR
    x = sum(a * np.sin(TAU * k * turn + rng.uniform(0, 6)) for k, a in ((1, 1), (2, .5), (3, .55), (5, .3), (8, .16))) * v * wander(rng, n, 45, 1.6)
    return place(stack((0, 0, x), (-5, 0, band(rng, n, 1500 * (.7 + .6 * v), .5) * v * wander(rng, n, 60, 3)), (-60 + 54 * stop, dur - .02, struck(rng, 'board', 420, .5)),
                       (-60 + 48 * stop, dur - .02, struck(rng, 'metal', 1300, .4, .04))), pan)


# ── snow, stone, paper, cloth ────────────────────────────────────────────────────────────────────────────────────────────
def ski(rng, dur=2.0, peak=.8, brake=0.0, pan=0):
    """Skis run through powder: a silky hiss that follows the speed, the wood hums, brake = the edges bite at the end."""
    n = samples(dur)
    v, u = bell(n, peak, .45), np.arange(n) / n
    bite = brake * np.clip(u * 2 - 1, 0, 1) * np.minimum(1, 9 * (1 - u))
    return carry(stack((0, 0, band(rng, n, 2600 * (.6 + .6 * v), .9) * v ** 1.3 * wander(rng, n, 9, 3)), (-5, 0, grains(rng, n, 3600 * v, 2400, 8500, .0004, .7) * v), (-6, 0, band(rng, n, 240, .7, 2048) * v * wander(rng, n, 13, 3)),
                       (-60 + 58 * min(1, brake), 0, band(rng, n, 1500, .6, 512) * bite * wander(rng, n, 70, 5))), pan, v)


def sink(rng, size=1.0, pan=0):
    """Something big is pressed into deep snow: the cold air is pushed out, the snow packs and creaks shut."""
    n = samples(.5 * size ** .5 + .1)
    v = curve(n, (0, .5), (.05, 1), (.16, .6), (.3, .2), (n / SR, 0))
    return place(soft(stack((0, 0, burst(rng, n, 85 / size ** .5, .7, .055 * size)), (-3, 0, burst(rng, n, 260, .8, .03)), (-5, 0, grains(rng, n, 1500 * v * wander(rng, n, 40, 4), 600, 3400, .0012, .9) * v),
                            (-9, 0, band(rng, n, curve(n, (0, 600), (.2, 1150), (n / SR, 1300)), .35, 512) * v * wander(rng, n, 80, 6))), 5200), pan)


def knuckle(rng, pitch=330, full=.7, pan=0):
    """A knuckle on stone: bone, hardly any ring, full = there is weight behind it, nothing hollow."""
    return place(stack((0, 0, struck(rng, 'stone', pitch, .45, 1.2)), (-6 + 5 * full, 0, burst(rng, samples(.18), .5 * pitch, .6, .014)), (-8, 0, burst(rng, samples(.04), 1500, .8, .0025))), pan)


def shove(rng, dur=.8, peak=.5, pitch=62, stop=.8, of='board', pan=0):
    """Something as heavy as a wall slides on a rail and closes softly: it rolls, it leans in, it stops `dur` seconds after the start."""
    n = samples(dur)
    v = bell(n, peak, .6)
    return carry(stack((0, 0, band(rng, n, 1.5 * pitch, .6, 4096) * v * wander(rng, n, 12, 2)), (-3, 0, band(rng, n, 5 * pitch * (.7 + .5 * v), .8) * v ** 1.2 * wander(rng, n, 27, 3)),
                       (-13, 0, band(rng, n, 1500, .9) * v ** 1.6 * wander(rng, n, 21, 3)), (-60 + 60 * stop, .97 * dur, struck(rng, of, 2.4 * pitch, .3)), (-60 + 61 * stop, .97 * dur, burst(rng, samples(.4), 1.3 * pitch, .6, .05))), pan, v)


def grow(rng, dur=1.0, peak=.8, low=45, of='stone', pan=0):
    """Stone rises out of the ground: pressure that swells, the mass grinds on itself, pebbles jump off."""
    n = samples(dur)
    v = bell(n, peak, .8)
    y = [(0, 0, band(rng, n, low * (1 + .5 * v), .6, 4096) * v * wander(rng, n, 9, 2)), (-3, 0, band(rng, n, 190 + 190 * v, .7) * v * wander(rng, n, 24, 5)), (-7, 0, grains(rng, n, 420 * v * wander(rng, n, 8, 4), 320, 1900, .003, 1.0)),
         (-14, 0, grains(rng, n, 700 * v, 1500, 5200, .0008, .9))]
    for t in on_path(v, int(9 * dur) + 2):
        y.append((rng.normal(-9, 3), t, struck(rng, of, rng.uniform(260, 620), .6, 1.3)))
    return carry(stack(*y)[:n], pan, v)


def sprout(rng, dur=.9, peak=.6, up=True, pan=0):
    """A flower opens or withers: stems and petals rustle, tiny; opening it climbs, withering it falls and gets dry."""
    n = samples(dur)
    v, u = bell(n, peak, .7), np.arange(n) / n
    f = 1300 * 2 ** ((u if up else 1 - u) * 1.3)
    return place(stack((0, 0, band(rng, n, f, .5, 1024) * v * wander(rng, n, 23, 5)), (-5 if up else 0, 0, grains(rng, n, 420 * v, .8 * f.mean(), 3 * f.mean(), .0012 if up else .0006, .9)), (-10, 0, band(rng, n, 420, .7) * v * wander(rng, n, 14, 4))), pan)


def chain(rng, dur=1.6, peak=.8, size=1.0, clasp_=.8, pan=0):
    """A fine metal chain runs over an edge, link by link, and closes with a click."""
    n = samples(dur)
    v = bell(n, peak, .5)
    y = [(-5, 0, rung(grains(rng, n, 420 * v * wander(rng, n, 12, 4), 2300, 7200, .0010, .8), struck(rng, 'metal', 2100 / size, .6, .03)))]
    for t in on_path(v, int(22 * dur)):
        y.append((rng.normal(-4, 2.5), t, struck(rng, 'metal', rng.uniform(1900, 3300) / size, .4, .05)))
    y += [(-60 + 62 * clasp_, .97 * dur, struck(rng, 'metal', 1150 / size, .6, .10)), (-60 + 56 * clasp_, .97 * dur, struck(rng, 'wood', 420, .5))]
    return carry(stack(*y), pan, v)


def wool(rng, dur=.7, peak=.25, pan=0):
    """Wool, a sleeve, a cushion: warm and dull, no folds that slap."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(stack((0, 0, band(rng, n, 330 * (.8 + .4 * v), .8) * v * wander(rng, n, 11, 3)), (-9, 0, band(rng, n, 1500, .8) * v ** 1.4 * wander(rng, n, 19, 4)), (-5, 0, burst(rng, n, 115, .7, .05))), pan, v)


def ember(rng, dur=.5, spits=5, pan=0):
    """Charred paper or coal: a few dry spits, a crumb falls."""
    n = samples(dur)
    y = [(-24, 0, band(rng, n, 1900, .9) * bell(n, .3 * dur))]
    for t in np.sort(rng.uniform(0, .8 * dur, spits)) * np.r_[0, np.ones(spits - 1)]:
        y += [(rng.normal(-3, 3), t, burst(rng, samples(.04), rng.uniform(1300, 3600), .8, .0016)), (rng.normal(-7, 3), t, struck(rng, 'board', rng.uniform(420, 900), .5, .4))]
    return place(stack(*y)[:n], pan)


# ── voices without a throat of ours: whale, parrot, pigeon ───────────────────────────────────────────────────────────────
def coda(rng, strong=1.0, pan=0):
    """One click of a sperm whale: a dry crack that comes back three times inside the huge head, every 6 ms, weaker each time."""
    y = [(-5, 0, burst(rng, samples(.05), 480, .7, .007))]
    for i in range(4):
        y += [(-6.5 * i, .0062 * i, burst(rng, samples(.02), 3600 - 500 * i, 1.0, .0009)), (-4 - 6.5 * i, .0062 * i, burst(rng, samples(.03), 1250, .8, .0022))]
    return place(soft(stack(*y), 5200 + 3200 * strong), pan)


def vowel(rng, note='E3', mouth='a', dur=1.0, peak=.35, pan=0):
    """A whale says a vowel: slow, round pushes through an opening that is wide (a) or narrow (i). No word, no human throat: every tone is broad and sinks a little."""
    n = samples(dur)
    v, u = bell(n, peak, .7), np.arange(n) / n
    run = TAU * hz(note) * np.cumsum((1.03 - .06 * u) * wander(rng, n, 6, .16)) / SR
    holes = {'a': ((620, 1.0, .55), (1080, .7, .45)), 'i': ((290, 1.0, .5), (1950, .42, .35), (2600, .22, .3))}[mouth]
    tone = 0
    for k in range(1, 30):
        f = k * hz(note)
        if f < 4200:
            tone = tone + sum(a * np.exp(-.5 * (np.log2(f / c) / w) ** 2) for c, a, w in holes) * np.sin(k * run + rng.uniform(0, 6)) / k ** .3
    breath_ = sum(a * band(rng, n, c, .3, 2048) for c, a, _ in holes)
    rough = 1 - .38 * (.5 + .5 * np.sin(TAU * np.cumsum(11.5 * wander(rng, n, 5, .8)) / SR)) * (1 - .6 * u)      # the pushes behind it, close to clicks
    return place(stack((0, 0, tone * v * rough * wander(rng, n, 9, 1.5)), (-13, 0, breath_ * v), (-9, 0, band(rng, n, hz(note) / 2, .3, 4096) * v)), pan, v)


def squawk(rng, size=1.0, pan=0):
    """A parrot says its line: three rough syllables, always the same tune. Small parrots sit far away and are higher."""
    y = []
    for t, dur, f, c in ((0, .075, 720, 1700), (.085, .06, 880, 2500), (.155, .13, 640, 1500)):
        n = samples(dur)
        u = np.arange(n) / n
        push = pulses(rng, n, f / size ** .4 * (1 + .14 * np.sin(np.pi * u)) * wander(rng, n, 90, .5), 9) * np.sin(np.pi * u) ** .5 * wander(rng, n, 160, 3)
        y += [(0, t, rung(push, burst(rng, samples(.012), c / size ** .4, .45, .0028))), (-10, t, band(rng, n, 1.7 * c / size ** .4, .5, 256) * np.sin(np.pi * u))]
    return place(stack(*y), pan)


def coo(rng, note='A3', pan=0):
    """A pigeon: one short, one long, one falling, rolled deep in the chest."""
    y = []
    for t, dur, up in ((0, .16, 1.0), (.24, .46, 1.12), (.78, .3, .97)):
        n = samples(dur)
        u = np.arange(n) / n
        run = TAU * np.cumsum(hz(note) * up * (1 + .05 * np.sin(np.pi * u))) / SR
        roll_ = .55 + .45 * np.sin(TAU * 23 * np.arange(n) / SR)
        y += [(0, t, (np.sin(run) + .16 * np.sin(2 * run)) * roll_ * np.sin(np.pi * u) ** .7), (-20, t, band(rng, n, 2 * hz(note), .5) * np.sin(np.pi * u))]
    return place(stack(*y), pan)


# ── tubes, strings, grooves ──────────────────────────────────────────────────────────────────────────────────────────────
def chime(rng, note='E5', ring=1.0, pan=0):
    """One tube of a wind chime, touched by its wooden clapper: thin metal, partials far apart, the high ones gone first."""
    f, n = hz(note), samples(1.5 * ring + .1)
    tone = modes(rng, n, f * np.array([1, 2.756, 5.404, 8.933]) * (1 + rng.normal(0, .0015, 4)), 1.5 * ring * np.array([1, .5, .24, .1]), np.array([1, .5, .2, .08]), .0012)
    return place(stack((0, 0, tone * np.minimum(1, (n - np.arange(n)) / samples(.15))), (-15, 0, struck(rng, 'wood', 900, .4, .5))), pan)


def vinyl(rng, dur=1.5, dust=.5, pan=0):
    """The needle runs in the groove: rumble of the plate, a little hiss, dust that ticks, once a turn the same scratch."""
    n, t = samples(dur), rng.uniform(.05, .3)
    y = [(0, 0, band(rng, n, 95, .7, 4096) * wander(rng, n, 3, 2)), (-8, 0, band(rng, n, 3400, 1.0) * wander(rng, n, 5, 1.5)), (-3 + 6 * dust, 0, grains(rng, n, 34 * (.4 + dust), 1200, 5200, .0008, 1.0))]
    while t < dur - .05:
        y += [(1, t, burst(rng, samples(.03), 1700, .9, .0016))]
        t += .6
    return place(stack(*y)[:n], pan)


def piano(rng, note='A3', hard=.4, glass=0.0, dur=.9, pan=0):
    """One key of an old upright: felt on three strings, wood behind it. glass 0 = under a hand, 1 = nobody sits there, thin and bright."""
    f, n = hz(note), samples(dur)
    k = np.arange(1, 11)
    k = k[k * f < 9000]
    part = k * np.sqrt(1 + .0004 * k ** 2)
    amps = (.42 + .32 * hard) ** (k - 1) * (1 - .5 * (k == 7))
    long = np.clip(2.6 * (220 / f) ** .55, .5, 3.2) / k ** .75
    tone = sum(modes(rng, n, f * part * (1 + d), long, amps, .0022 - .0012 * hard) for d in (-.0006, 0, .0007))
    y = [(0, 0, tone * np.minimum(1, (n - np.arange(n)) / samples(.12))), (-15 + 5 * hard, 0, burst(rng, n, 420, .9, .012)), (-21, 0, struck(rng, 'wood', 180, .3))]
    if glass:
        y.append((-20 + 14 * glass, 0, struck(rng, 'glass', 2 * f, .3, .4)))
    return place(stack(*y), pan)


# ── chalk, pencils, bristles ─────────────────────────────────────────────────────────────────────────────────────────────
def chalk(rng, dur=.6, thick=.6, tap=.6, pan=0):
    """A piece of chalk on asphalt: it touches down, sticks and slips over the grain, crumbs break off."""
    n = samples(dur)
    v = curve(n, (0, .5), (.12 * dur, 1), (.75 * dur, .8), (dur, 0)) * wander(rng, n, 9, 1.5)
    grit = wander(rng, n, 95, 5)
    return carry(stack((0, 0, band(rng, n, (2300 - 900 * thick) * (.8 + .35 * v), .9, 512) * v * grit), (-4, 0, grains(rng, n, 1900 * v, 1500, 6200, .0007, .9) * v), (-9 + 6 * thick, 0, band(rng, n, 430, .8) * v * grit),
                       (-14 + 12 * tap, 0, struck(rng, 'stone', 900, .45, .8))), pan, v)


def pencils(rng, dur=4, many=7, busy=.6):
    """A room full of people who write: every pencil in its own place and pace, a word, a pause, a word. It ends as if they all stopped."""
    n = samples(dur)
    ears = np.zeros((n, 2))
    for _ in range(many):
        t, side, far = rng.uniform(0, .4), rng.uniform(-.85, .85), rng.uniform(-7, 0)
        while t < dur - .12:
            for _ in range(rng.integers(3, 9)):
                x = pen_stroke(rng, rng.uniform(.06, .17))
                i = int(t * SR)
                if i + len(x) >= n:
                    break
                ears[i:i + len(x)] += 10 ** (far / 20) * place(x, side)
                t += len(x) / SR * rng.uniform(.9, 1.3)
            t += rng.exponential(.7 * (1.2 - busy))
    return ears + 1e-5 * rng.standard_normal((n, 2))


def pen_stroke(rng, dur):
    n = samples(dur)
    v = bell(n, .4 * dur, .6)
    return stack((0, 0, band(rng, n, rng.uniform(2300, 3600), .8, 512) * v * wander(rng, n, 120, 5)), (-7, 0, band(rng, n, 520, .7, 1024) * v))


def broom(rng, dur=.55, peak=.25, pan=0):
    """One stroke with a birch broom on stone: hundreds of twigs scrape, what lies there rolls along."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return carry(stack((0, 0, band(rng, n, 1700 * (.7 + .5 * v), 1.0) * v * wander(rng, n, 55, 4)), (-3, 0, grains(rng, n, 1300 * v, 1300, 5200, .0011, .9) * v), (-10, 0, band(rng, n, 380, .8) * v), (-12, .3 * dur, grains(rng, samples(.6 * dur), 120, 2400, 5200, .0016, .8))), pan, v)


# ── sleep, breath, small voices ──────────────────────────────────────────────────────────────────────────────────────────
def snore(rng, note='A1', dur=1.6, whistle=.4, pan=0):
    """Somebody sleeps: the palate flutters on the way in, the air goes out with a tiny whistle. note = how fast it flutters."""
    n = samples(dur)
    t = np.arange(n) / SR
    drawn, let = np.where(t < .5 * dur, np.sin(np.pi * np.clip(t / (.5 * dur), 0, 1)), 0) ** 1.4, np.where(t > .56 * dur, np.sin(np.pi * np.clip((t - .56 * dur) / (.44 * dur), 0, 1)), 0) ** 1.6
    beat = pulses(rng, n, hz(note) * (1 + .12 * drawn) * wander(rng, n, 7, .5), 7) * drawn * wander(rng, n, 26, 2)
    throat = rung(beat, burst(rng, samples(.03), 430, .4, .006)) + .5 * rung(beat, burst(rng, samples(.03), 980, .4, .004))
    return place(stack((0, 0, throat), (-9, 0, band(rng, n, 800, .7) * drawn * wander(rng, n, 30, 4)), (-9, 0, band(rng, n, 620, .5) * let), (-14, 0, band(rng, n, 2300, .6) * let ** 1.5),
                       (-30 + 20 * whistle, 0, band(rng, n, 1750 - 320 * t / dur, .025, 4096) * let ** 2)), pan)


def heart(rng, strong=.6, pan=0):
    """One beat of a heart at rest, heard through cloth: two soft pushes, the second shorter."""
    y = []
    for t, f, d, k in ((0, 92, .034, 0), (.29, 118, .022, -4)):
        y += [(k, t, burst(rng, samples(.22), f, .6, d)), (k - 8 + 5 * strong, t, burst(rng, samples(.1), 2.7 * f, .6, .5 * d))]
    return place(soft(stack(*y), 900), pan)


def whisper(rng, dur=.8, peak=.3, pan=0):
    """A whisper without a word, more silk than mouth: air through a narrow slit that opens and closes a few times."""
    n = samples(dur)
    v = bell(n, peak, .7) * np.clip(wander(rng, n, 7, 5), 0, 1.6)
    f = 1900 * wander(rng, n, 6, 1.6)
    return place(stack((0, 0, band(rng, n, f, .30, 1024) * v), (-5, 0, band(rng, n, 1.9 * f, .25, 1024) * v ** 1.2), (-9, 0, band(rng, n, 6200, .5) * v ** 1.5), (-14, 0, band(rng, n, 700, .5) * v)), pan, v)


def mumble(rng, dur=1.2, pan=0):
    """Somebody talks inside a telephone at an ear: the tune of speech, no words, no lows, no highs."""
    x = crowd(rng, dur + .3, 1, 0, 0).mean(axis=1)[samples(.15):][:samples(dur)]
    x = soft(x - soft(x, 1000), 2600)
    return place(x * np.minimum(1, (len(x) - np.arange(len(x))) / samples(.1)), pan)


def blare(rng, note='F#3', dur=.4, up=.2, harsh=.6, pan=0):
    """A trumpet flower shouts: a pushed, narrow, shouting tone out of a horn. Never a word, only the push."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .025) * np.minimum(1, (dur - t) / .07) * (.8 + .2 * np.cos(TAU * 2 * t / dur))
    x = pulses(rng, n, hz(note) * 2 ** (up * np.sin(np.pi * np.clip(1.2 * t / dur, 0, 1))) * wander(rng, n, 24, .25), 26) * v
    x = rung(x, burst(rng, samples(.02), 820, .35, .0030)) / loud(x) + .8 * rung(x, burst(rng, samples(.02), 1700, .35, .0022)) / loud(x)
    x = np.tanh((1 + 4 * harsh) * x / (3 * loud(x)))
    x = soft(x - soft(x, 420), 3400)
    return place(stack((0, 0, x), (-18, 0, band(rng, n, 1500, .7) * v)), pan)


def owl(rng, note='G4', pan=0):
    """An owl far off in the wood: one, a pause, one that shivers and falls."""
    y = []
    for t, dur, shake in ((0, .34, 0), (.95, .16, 0), (1.2, .85, 1)):
        n = samples(dur)
        u = np.arange(n) / n
        run = TAU * np.cumsum(hz(note) * (1 + .03 * np.sin(np.pi * u) - .05 * shake * u)) / SR
        v = np.sin(np.pi * u) ** .8 * (1 - shake * (.25 + .25 * np.sin(TAU * 13 * u * dur)) * np.minimum(1, 3 * u))
        y += [(0, t, (np.sin(run) + .07 * np.sin(2 * run)) * v), (-24, t, band(rng, n, hz(note), .3) * v)]
    return place(stack(*y), pan)


def bird(rng, pitch=3000, calls=3, slide=.2, pan=0):
    """One bird, alone: a short phrase of whistled notes, each with its own bend."""
    y, t = [], 0.0
    for _ in range(calls):
        n = samples(rng.uniform(.06, .15))
        u = np.arange(n) / n
        run = TAU * np.cumsum(pitch * 2 ** (rng.uniform(-.25, .25) + rng.choice([-1, 1]) * slide * (u - .4 * np.sin(np.pi * u)))) / SR
        y.append((rng.normal(0, 1.5), t, (np.sin(run) + .08 * np.sin(2 * run)) * np.sin(np.pi * u) ** .8))
        t += n / SR + rng.uniform(.03, .09)
    return place(soft(stack(*y), 6500), pan)


# ── thread, paint, bristles, tape ────────────────────────────────────────────────────────────────────────────────────────
def thread(rng, dur=.8, peak=.25, pitch=520, pan=0):
    """A thick thread is pulled through linen: the needle pops through, the twist rubs over the edge of the hole, higher where it runs faster."""
    n = samples(dur)
    v = bell(n, peak, .6)
    twist = .55 + .45 * np.sin(TAU * np.cumsum(20 + 42 * v) / SR)
    return carry(stack((0, 0, band(rng, n, pitch * (.75 + .55 * v), .28, 2048) * v * twist), (-3, 0, band(rng, n, 3.4 * pitch * (.8 + .4 * v), .55) * v ** 1.3 * twist * wander(rng, n, 33, 3)),
                       (-12, 0, grains(rng, n, 700 * v, 1800, 6500, .0005, .8)), (-6, 0, burst(rng, n, 620, .8, .006))), pan, v)


def roller(rng, dur=.7, peak=.3, wet=.6, pan=0):
    """A paint roller on plaster: the nap sticks and lets go a thousand times, the core turns, the frame ticks a little."""
    n = samples(dur)
    v = bell(n, peak, .55)
    turn = .75 + .25 * np.sin(TAU * np.cumsum(5.5 * v) / SR)
    y = [(0, 0, band(rng, n, 1250 * (.75 + .4 * v), .8, 512) * v * turn * wander(rng, n, 55, 4)), (-4, 0, grains(rng, n, 2300 * v * turn, 700, 3600, .0013, .8) * v), (-6, 0, band(rng, n, 210, .7, 2048) * v * turn),
         (-24 + 18 * wet, 0, drops(rng, n, 330 * v, 1400, 4200, .0035, .3))]
    for t in on_path(v, max(2, int(5 * dur))):
        y.append((rng.normal(-17, 2), t, struck(rng, 'metal', rng.uniform(900, 1300), .3, .03)))
    return carry(stack(*y)[:n], pan, v)


def brush(rng, dur=.6, peak=.22, wet=.6, size=1.0, pan=0):
    """A stroke with a brush full of paint on thick paper: bristles spread, drag, dry out towards the end."""
    n = samples(dur)
    v, u = bell(n, peak, .6), np.arange(n) / n
    return carry(stack((0, 0, band(rng, n, (1500 + 1300 * u) / size ** .4 * (.8 + .4 * v), .75, 512) * v * wander(rng, n, 70, 3)), (-6, 0, grains(rng, n, 1500 * v * (.4 + u), 1700, 6500, .0006, .7) * v),
                       (-22 + 18 * wet, 0, drops(rng, n, 260 * v * (1.1 - u), 900, 3300, .005, .3)), (-9, 0, band(rng, n, 260 / size ** .4, .7) * v * wander(rng, n, 15, 3))), pan, v)


def pencil(rng, dur=.25, press=.5, pan=0):
    """One line with a pencil on rough paper, the table hums under it."""
    n = samples(dur)
    v = bell(n, .35 * dur, .5)
    return carry(stack((0, 0, band(rng, n, 2500 * (.8 + .4 * v), .7, 512) * v * wander(rng, n, 130, 5)), (-5, 0, grains(rng, n, 2100 * v, 1700, 6000, .0005, .7) * v), (-11 + 5 * press, 0, band(rng, n, 430, .6, 1024) * v),
                       (-13 + 6 * press, 0, struck(rng, 'wood', 760, .35, .4))), pan, v)


def reel(rng, dur=2.4, turn=1.1, squeak=.5, pan=0):
    """Tape runs from one big wooden reel to the other: it whispers over its rollers, the spokes pass, the hub squeaks once a turn."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.25)) * np.minimum(1, (n - np.arange(n)) / samples(.2))
    y = [(0, 0, band(rng, n, 1900, .8) * v * wander(rng, n, 9, 2)), (-3, 0, band(rng, n, 170, .7, 2048) * v * wander(rng, n, 6, 3)), (-9, 0, grains(rng, n, 260 * v, 1500, 5200, .0007, .7))]
    for t in np.arange(.12, dur - .06, turn / 6):
        y.append((rng.normal(-9, 1.5), t, struck(rng, 'wood', rng.uniform(300, 360), .3, .5)))
    for t in np.arange(.4 * turn, dur - .2, turn):
        m = samples(.15)
        u = np.arange(m) / m
        y.append((-22 + 18 * squeak, t, soft(pulses(rng, m, 610 * (1 + .22 * np.sin(np.pi * u)) * wander(rng, m, 60, .3), 5), 2600) * np.sin(np.pi * u)))
    return place(stack(*y)[:n], pan)


# ── wheels, motors, flames ───────────────────────────────────────────────────────────────────────────────────────────────
def tyre(rng, dur=1.5, peak=.6, on='lino', free=.4, pan=0):
    """Rubber wheels roll: on lino (dull, a little sticky), wet, gravel, stone or boards. free = the freewheel ticks along."""
    n = samples(dur)
    v = bell(n, peak, .35)
    ground = {'lino': [(-2, 0, band(rng, n, 640, .5) * v * wander(rng, n, 19, 2))],
              'wet': [(0, 0, band(rng, n, 2700, .9) * v * wander(rng, n, 24, 3)), (-7, 0, drops(rng, n, 150 * v, 900, 3600, .005, .2))],
              'gravel': [(2, 0, grains(rng, n, 420 * v * wander(rng, n, 11, 3), 480, 2700, .0026, .9)), (-4, 0, grains(rng, n, 900 * v, 2200, 6500, .0007, .8))],
              'stone': [(-3, 0, band(rng, n, 1100, .8) * v * wander(rng, n, 30, 4)), (-8, 0, grains(rng, n, 180 * v, 700, 2600, .0018, .8))],
              'boards': [(-1, 0, band(rng, n, 330, .5) * v * wander(rng, n, 16, 4)), (-7, 0, rung(grains(rng, n, 9 * v, 500, 1500, .002, .5), struck(rng, 'wood', 260, .4, .7)))]}[on]
    y = [(0, 0, band(rng, n, 210 * (.7 + .4 * v), .6, 2048) * v * wander(rng, n, 8, 2)), *ground]
    for t in on_path(v, int(12 * dur)) if free else ():
        y.append((-26 + 15 * free + rng.normal(0, 1.5), t, struck(rng, 'metal', rng.uniform(2300, 2700), .4, .02)))
    return carry(stack(*y)[:n], pan, v)


def train(rng, dur=3.0, peak=1.4, rate=1.0, pan=0):
    """A train passes close by: iron on iron, a car a second, over the joint of the rails go four wheels, two and two."""
    n = samples(dur)
    v = bell(n, peak, .5)
    y = [(0, 0, band(rng, n, 82, .7, 4096) * v * wander(rng, n, 9, 2)), (-3, 0, band(rng, n, 330, .9) * v * wander(rng, n, 15, 2.5)), (-9, 0, band(rng, n, 1500, .9) * v ** 1.5 * wander(rng, n, 21, 3)),
         (-19, 0, band(rng, n, 2350 * wander(rng, n, 3, .3), .03, 4096) * v ** 2 * wander(rng, n, 5, 5))]
    for t in np.arange(.12, dur - .5, 1 / rate):
        for late, k in ((0, 0), (.095, -2), (.30, -1), (.395, -3)):
            here = v[min(n - 1, int((t + late) * SR))]
            y += [(k - 10 + 12 * here, t + late, burst(rng, samples(.16), 170, .7, .022)), (k - 13 + 12 * here, t + late, struck(rng, 'metal', rng.uniform(390, 430), .5, .09)),
                  (k - 14 + 12 * here, t + late, burst(rng, samples(.05), 1500, .8, .005))]
    return carry(stack(*y)[:n], pan, v)


def carhorn(rng, dur=1.0, notes=('A#4', 'D5'), pan=0):
    """The horn of a small old car, pressed long and happily: two thin plates in a third, a hair out of tune."""
    n = samples(dur + .06)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .022) * np.clip((dur + .05 - t) / .05, 0, 1)
    x = 0
    for note, d in zip(notes, (1.0, 1.004)):
        run = TAU * np.cumsum(hz(note) * d * (1 - .035 * np.exp(-t / .03))) / SR
        x = x + sum(np.sin(k * run + rng.uniform(0, 6)) * np.exp(-.5 * (np.log2(k * hz(note) / 1500) / 1.1) ** 2) for k in range(1, 13) if k * hz(note) < 9000)
    return place(stack((0, 0, soft(x, 4200) * v * wander(rng, n, 30, .5)), (-24, 0, band(rng, n, 2600, .8) * v), (-15, 0, struck(rng, 'metal', 780, .4, .05))), pan)


def wiper(rng, dur=.62, pan=0):
    """One sweep of a windscreen wiper: a small motor, rubber on wet glass, a soft knock where it turns."""
    n = samples(dur)
    v = bell(n, .45 * dur, .5)
    return carry(stack((0, 0, band(rng, n, 1050 * (.8 + .3 * v), .6) * v * wander(rng, n, 38, 3)), (-5, 0, band(rng, n, 180, .5, 2048) * v), (-12, 0, drops(rng, n, 160 * v, 900, 3000, .006)),
                       (-7, dur - .03, burst(rng, samples(.08), 240, .7, .014))), pan, v)


def burner(rng, dur=1.6, far=0.0, pan=0):
    """The burner of a balloon: the valve snaps open, a wide blue roar stands for `dur` seconds and shuts with a puff. far 1 = high above us."""
    n = samples(dur + .3)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .07) * np.where(t < dur, 1, np.exp(-(t - dur) / .07)) * (1 + .35 * np.exp(-t / .16)) * np.minimum(1, (n - np.arange(n)) / samples(.08))
    x = stack((0, 0, band(rng, n, 165, 1.0, 2048) * v * wander(rng, n, 13, 2)), (-2, 0, band(rng, n, 620, 1.1) * v * wander(rng, n, 27, 2.5)), (-8, 0, band(rng, n, 2300, 1.0) * v * wander(rng, n, 36, 2.5)),
              (-13 - 12 * far, 0, struck(rng, 'metal', 980, .6, .05)))
    return place(soft(x, 9000 - 7600 * far), pan)


def vibrate(rng, dur=.45, note='D#3', hollow=0.0, hand=0.0, pan=0):
    """A phone calls at night on a wooden sill: the motor turns, the whole board hums with it. hollow 1 = it hangs over the edge, higher and emptier; hand 1 = somebody holds it."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .045) * np.minimum(1, (dur - t) / .02)
    turn = np.cumsum(hz(note) * (1 + .12 * hollow) * (.8 + .2 * np.minimum(1, t / .07)) * wander(rng, n, 9, .06)) / SR
    push = np.exp(16 * (np.cos(TAU * turn) - 1)) * v * wander(rng, n, 45, 1.5)
    board = rung(push - push.mean(), struck(rng, 'wood', 175 * (1 + 1.1 * hollow), .75, 1.2 - .5 * hollow))
    x = stack((0, 0, board), (-6 - 6 * hollow, 0, sum(a * np.sin(TAU * k * turn) for k, a in ((1, 1), (2, .8), (3, .6), (4, .5), (6, .3))) * v), (-7 + 3 * hollow, 0, grains(rng, n, 5200 * push, 900, 4300, .0011, .9)),
              (-12, 0, band(rng, n, 1050, .7) * push))
    return place(soft(x, 9000 - 8000 * hand), pan)


# ── water in a glass, a comb of steel ────────────────────────────────────────────────────────────────────────────────────
def fill(rng, dur=2.2, low=330, high=1150, pan=0):
    """A glass is filled at the tap: the jet strikes, the air that is left above the water sings higher and higher."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .05) * np.minimum(1, (dur - t) / .12)
    f = low * (high / low) ** ((t / dur) ** 1.3)
    return place(stack((0, 0, band(rng, n, f, .10, 2048) * v * wander(rng, n, 14, 2)), (-6, 0, band(rng, n, 2.9 * f, .16, 1024) * v * wander(rng, n, 19, 2)), (-5, 0, band(rng, n, 2500, .9) * v * wander(rng, n, 25, 2) * (1.1 - .6 * t / dur)),
                       (-4, 0, drops(rng, n, 85 * v, 520, 2300, .012, .35))), pan)


def musicbox(rng, note='D6', ring=1.0, pan=0):
    """One tooth of a small music box: the pin lifts it, it snaps off and sings, thin and clear, the little wooden box under it."""
    f, n = hz(note), samples(1.5 * ring)
    tone = modes(rng, n, f * np.array([1, 2.0, 6.27, 9.1]), 1.5 * ring * np.array([1, .45, .12, .07]), np.array([1, .12, .2, .07]), .0009)
    return place(stack((0, 0, tone * np.minimum(1, (n - np.arange(n)) / samples(.2))), (-19, 0, struck(rng, 'wood', 640, .35, .5)), (-23, 0, burst(rng, samples(.02), 4200, .7, .001))), pan)
