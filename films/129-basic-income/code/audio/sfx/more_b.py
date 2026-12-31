"""Instruments for s5 to s8. Same rules as synth.py: def name(rng, …, pan=0) returns stereo samples.

All names begin with b_, so that they never meet one of more_a.py. Nothing here imitates a human voice."""
import numpy as np

from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide


def b_path(y, pan, v):
    """Not an instrument: puts a stack on its way across the picture, also where its last contacts ring on after the movement."""
    return place(y, pan, np.r_[v, np.zeros(max(0, len(y) - len(v)))][:len(y)])


# ── machines ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def b_hum(rng, dur=3, note='D2', breath=.5, peak=None, pan=0):
    """A calm machine or a lamp: low partials that beat against each other, a little air. Dark, no beep. peak = second of the fullest sound."""
    n = samples(dur)
    t, f = np.arange(n) / SR, hz(note)
    v = bell(n, dur / 2 if peak is None else peak, .5)
    tone = sum(np.sin(TAU * f * k * d * t + rng.uniform(0, TAU)) * np.exp(-.75 * (k - 1)) * wander(rng, n, 2.5, 1.5) for k in (1, 2, 3, 4) for d in (1, 1.004))
    return place(stack((0, 0, tone * v), (-16 + 10 * breath, 0, band(rng, n, 3.5 * f, .8, 2048) * v * wander(rng, n, 4, 2))), pan)


def b_reader(rng, no=False, pan=0):
    """The badge reader: a very short soft tone from a small plastic case, or two low ones that mean no."""
    y = [(-9, 0, struck(rng, 'board', 520, .3))]
    for start, f in ((.0, 392), (.15, 311)) if no else ((.0, 988),):
        n = samples(.11 if no else .075)
        t = np.arange(n) / SR
        y.append((0, .012 + start, (np.sin(TAU * f * t) + .25 * np.sin(TAU * 2 * f * t) + .08 * np.sin(TAU * 3 * f * t)) * np.sin(np.pi * t / t[-1]) ** .7))
    return place(stack(*y), pan)


def b_bell(rng, dur=1.2, rate=21, size=1.0, pan=0):
    """An old telephone rings: a clapper between two small gongs, the case rattles along, the gongs ring out."""
    y = [(-60, 0, np.zeros(samples(dur + .9)))]
    for i in range(int(dur * rate)):
        t = max(0, (i + rng.normal(0, .05)) / rate)
        y += [(rng.normal(0, .8), t, struck(rng, 'metal', (1180 if i % 2 else 1420) / size, .45, .35)), (-15, t, struck(rng, 'board', 340, .5))]
    return place(stack(*y), pan)


def b_key(rng, size=1.0, bell_rings=False, pan=0):
    """One key of a typewriter: the lever, the type on paper and roller; at the end of a line the little bell."""
    y = [(-8, 0, struck(rng, 'metal', 900 / size * rng.uniform(.9, 1.1), .4, .05)), (0, .018, struck(rng, 'board', 310 / size * rng.uniform(.93, 1.07), .75)),
         (-5, .018, burst(rng, samples(.05), 2400, 1.0, .004)), (-14, .07, struck(rng, 'metal', 640 / size, .3, .05))]
    if bell_rings:
        y.append((-3, .05, struck(rng, 'metal', 2100, .3, .9)))
    return place(stack(*y), pan)


def b_train(rng, dur=3, rate=5.0, peak=None, size=1.0, pan=0):
    """A toy railway on wooden boards: light wheels hum, at every joint of the rails two axles click."""
    n = samples(dur)
    v = bell(n, dur / 2 if peak is None else peak, .4)
    y, t = [(-3, 0, band(rng, n, 620 / size, .6) * v * (1 + .3 * np.sin(TAU * 2 * rate * np.arange(n) / SR))), (-10, 0, band(rng, n, 2300 / size, .6) * v * wander(rng, n, 18, 3))], 0.0
    while t < dur - .12:
        k = v[int(t * SR)]
        for late, level in ((0, 0), (.055, -3)):
            y.append((-14 + 14 * k + level + rng.normal(0, 1), t + late, struck(rng, 'metal', 1250 / size * rng.uniform(.96, 1.04), .4, .05)))
            y.append((-15 + 14 * k + level, t + late, struck(rng, 'wood', 330 / size, .4)))
        t += rng.uniform(.96, 1.04) / rate
    return b_path(stack(*y), pan, v)


# ── things that move ─────────────────────────────────────────────────────────────────────────────────────────────────────
def b_roll(rng, dur=1.2, peak=.4, pitch=240, bumps=14, smooth=.5, pan=0):
    """Something rolls: a marble, a door on its rail, a cot, a sheet round its core. pitch = colour of the floor, bumps per second at full speed."""
    n = samples(dur)
    v, t = bell(n, peak, .6), 0.0
    y = [(0, 0, band(rng, n, pitch * (.75 + .35 * v), .55, 2048) * v * wander(rng, n, 16, 3)), (-9 - 9 * smooth, 0, grains(rng, n, 650 * v, 3 * pitch, 14 * pitch, .001, .9)),
         (-11, 0, band(rng, n, 5 * pitch, .8) * v ** 1.5 * wander(rng, n, 26, 3))]
    while t < dur - .02:
        k = v[int(t * SR)]
        y.append((-16 + 12 * k - 6 * smooth + rng.normal(0, 2), t, struck(rng, 'wood', 1.6 * pitch * rng.uniform(.9, 1.1), .35)))
        t += rng.uniform(.7, 1.3) / (2 + bumps * k)
    return b_path(stack(*y), pan, v)


def b_slide(rng, dur=.6, peak=.3, pitch=120, rough=.5, pan=0):
    """A heavy board, crate or pillar is pushed: it sticks, gives way, drags dust along."""
    n = samples(dur)
    v = bell(n, peak, .6)
    return b_path(stack((0, 0, band(rng, n, pitch * (1 + .3 * v), .6, 2048) * v * wander(rng, n, 24, 5)), (-5, 0, band(rng, n, 4.5 * pitch, .8) * v * wander(rng, n, 38, 5)),
                       (-17 + 12 * rough, 0, grains(rng, n, 700 * v, 900, 5200, .0008, 1.0)), (-9, 0, grains(rng, n, 60 * v, 1.5 * pitch, 5 * pitch, .006, .7))), pan, v)


def b_curtain(rng, dur=.6, peak=.22, pan=0):
    """A curtain is drawn: wooden rings run over the rod, the cloth follows and swings out."""
    n = samples(dur + .25)
    v, t = bell(n, peak, .7), 0.0
    y = [(0, 0, band(rng, n, 520 * (1 + .8 * v), .9) * v * wander(rng, n, 13, 4)), (-12, 0, band(rng, n, 2600, .9) * v ** 1.6 * wander(rng, n, 22, 4)), (-9, 0, band(rng, n, 170, .7, 2048) * v)]
    while t < dur:
        k = v[int(t * SR)]
        y.append((-13 + 10 * k + rng.normal(0, 2), t, struck(rng, 'wood', rng.uniform(900, 1300), .45, .5)))
        t += rng.uniform(.6, 1.4) / (6 + 34 * k)
    return b_path(stack(*y), pan, v)


def b_saw(rng, dur=1.6, strokes=5, size=1.0, pan=0):
    """A hand saw in a board: push and pull, teeth in dry wood, the board hums along."""
    n = samples(dur)
    t = np.arange(n) / SR
    u = (t / dur * strokes) % 1
    v = np.sin(np.pi * u) ** .8 * np.where((t / dur * strokes).astype(int) % 2, .6, 1.0)
    teeth = .55 + .45 * np.sin(TAU * 95 / size * np.cumsum(v) / SR * 1.0) * v
    return place(stack((0, 0, band(rng, n, 1500 / size * (.8 + .5 * v), .8, 512) * v * teeth * wander(rng, n, 40, 3)), (-4, 0, grains(rng, n, 1500 * v, 1800 / size, 7000 / size, .0005) * v),
                       (-7, 0, band(rng, n, 290 / size, .5) * v * wander(rng, n, 30, 4))), pan)


def b_plane(rng, dur=1.2, peak=.6, size=1.0, pan=0):
    """A long stroke of a plane: the blade sings low in the wood, the shaving curls and rustles."""
    n = samples(dur)
    v = bell(n, peak, .5)
    return b_path(stack((0, 0, band(rng, n, 2100 / size * (.7 + .4 * v), .7) * v * wander(rng, n, 45, 3)), (-3, 0, band(rng, n, 420 / size, .5) * v * wander(rng, n, 20, 3)),
                       (-8, 0, grains(rng, n, 420 * v ** 2, 1500, 6000, .0009, .8)), (-6, 0, band(rng, n, 180 / size, .5, 2048) * v)), pan, v)


def b_snip(rng, dur=.6, peak=.4, pan=0):
    """Large scissors close: steel slides on steel, paper gives way, the grips meet."""
    n = samples(dur)
    v = bell(n, peak, .7)
    return place(stack((0, 0, band(rng, n, 3600 + 2400 * np.arange(n) / n, .45, 512) * v * wander(rng, n, 30, 3)), (-5, 0, grains(rng, n, 900 * v, 2200, 8000, .0006)),
                       (-10, 0, band(rng, n, 700, .7) * v), (-1, .82 * dur, struck(rng, 'metal', 1050, .5, .12))), pan)


def b_scrub(rng, dur=2.4, slow=2.6, fast=2.6, pan=0):
    """A wet brush on porcelain, back and forth: strokes per second at the beginning and at the end."""
    n = samples(dur)
    turn = np.cumsum(slow + (fast - slow) * np.linspace(0, 1, n) ** 2) / SR
    v = np.abs(np.sin(np.pi * turn)) ** .8
    return place(stack((0, 0, band(rng, n, 1700 + 700 * v, .8) * v * wander(rng, n, 24, 3)), (-7, 0, grains(rng, n, 900 * v, 1400, 5200, .0008)), (-8, 0, drops(rng, n, 30 * v, 500, 1900, .015)),
                       (-10, 0, band(rng, n, 420, .6) * v)), pan)


# ── small contacts ───────────────────────────────────────────────────────────────────────────────────────────────────────
def b_pop(rng, pitch=420, soft=.5, pan=0):
    """A bubble opens or bursts: a tiny hollow tone that glides up, a puff behind it."""
    n = samples(.12)
    t = np.arange(n) / SR
    f = hz(pitch) * rng.uniform(.93, 1.07) * (1 + .9 * (1 - np.exp(-t / .02)))
    return place(stack((0, 0, np.sin(TAU * np.cumsum(f) / SR) * fall(n, .018) * np.minimum(1, t / .0015)), (-8 - 8 * soft, 0, burst(rng, n, 1800, 1.0, .004)), (-12, 0, burst(rng, n, 320, .8, .02))), pan)


def b_drip(rng, pitch=900, bowl=.4, pan=0):
    """One drop into a little water: the tick of the surface, then the bubble that rings and glides up."""
    n = samples(.4)
    t = np.arange(n) / SR
    f = pitch * rng.uniform(.94, 1.06) * (1 + .35 * np.minimum(1, t / .05))
    ring = np.sin(TAU * np.cumsum(f) / SR) * fall(n, .035) * np.minimum(1, np.maximum(0, t - .012) / .003)
    return place(stack((0, 0, ring), (-12, 0, burst(rng, n, 3800, .9, .002)), (-22 + 14 * bowl, .012, modes(rng, n, [2.1 * pitch, 3.4 * pitch], [.25, .16], [1, .5]))), pan)


def b_jingle(rng, dur=.5, peak=.12, pan=0):
    """A bunch of keys: a handful of small flat metals that hit each other."""
    n = samples(dur + .15)
    v = bell(n, peak, .7)
    y = [(-60, 0, np.zeros(n))]
    for i in np.flatnonzero(rng.random(n) < 42 * v / SR):
        y.append((-12 + 11 * v[i] + rng.normal(0, 3), i / SR, struck(rng, 'metal', rng.uniform(2100, 4300), .5, .10)))
    return place(stack(*y), pan)


def b_crown(rng, size=1.0, pan=0):
    """A bottle is opened: the cap bends and lets go, gas hisses out, the cap rings."""
    n = samples(.45)
    return place(stack((0, 0, burst(rng, n, 1500 / size, 1.0, .006)), (-2, .004, struck(rng, 'metal', 1900 / size * rng.uniform(.92, 1.08), .5, .06)),
                       (-5, .008, band(rng, n, 5200, .7) * fall(n, .10) * wander(rng, n, 30, 3)), (-9, .012, struck(rng, 'glass', 700 / size, .2, .25))), pan)


def b_crack(rng, size=1.0, pan=0):
    """Glass gets a crack: one dry blow, then lines that run on and tick."""
    n = samples(.9)
    run = curve(n, (0, 1), (.06, .8), (.25, .25), (.9, 0))
    return place(stack((0, 0, burst(rng, n, 3200 / size, 1.0, .005)), (-2, 0, struck(rng, 'glass', 620 / size, .8, .3)), (-4, .004, grains(rng, n, 170 * run, 2600, 9000, .0022, 1.1) * run),
                       (-9, 0, burst(rng, n, 210 / size, .7, .03))), pan)


def b_clap(rng, size=1.0, pan=0):
    """One person claps once: two hollow palms."""
    n = samples(.12)
    f = 1050 / size * rng.uniform(.85, 1.15)
    return place(stack((0, 0, burst(rng, n, f, .55, .010)), (-6, 0, burst(rng, n, 2.6 * f, .8, .004)), (-10, 0, burst(rng, n, .4 * f, .6, .014))), pan)


# ── weather, gold ────────────────────────────────────────────────────────────────────────────────────────────────────────
def b_rain(rng, dur=4, hard=.6):
    """Rain on paving: a broad hiss that breathes, single heavy drops near us."""
    n = samples(dur)
    return wide(lambda: stack((0, 0, band(rng, n, 2900, 1.2) * wander(rng, n, 2, 2)), (-9 + 5 * hard, 0, grains(rng, n, 900 * hard, 1200, 7000, .0007, .9)),
                              (-7, 0, band(rng, n, 480, .9) * wander(rng, n, 3, 2)), (-13, 0, drops(rng, n, 40 * hard, 500, 2200, .012))), .3)


def b_thunder(rng, dur=3.0, near=.5, pan=0):
    """Thunder behind the houses: a torn edge, then pressure that rolls away in several waves. No blow."""
    n = samples(dur)
    v = curve(n, (0, 0), (.05 + .25 * (1 - near), 1), (.3 * dur, .55), (.45 * dur, .75), (.7 * dur, .3), (dur, 0))
    return place(stack((0, 0, band(rng, n, 62, .7, 4096) * v * wander(rng, n, 5, 4)), (-2, 0, band(rng, n, 170 - 60 * np.linspace(0, 1, n), .8, 2048) * v * wander(rng, n, 9, 4)),
                       (-16 + 10 * near, 0, band(rng, n, 620, 1.0) * v ** 2.5 * wander(rng, n, 24, 5))), pan)


def b_gold(rng, dur=2, peak=.7, rate=26, pan=0):
    """Gold runs through a pipe or into a pot: a soft dense stream, warm little discs in it, never a jackpot."""
    n = samples(dur)
    v = bell(n, peak, .45)
    y = [(0, 0, band(rng, n, 1150, .9) * v * wander(rng, n, 17, 3)), (-4, 0, band(rng, n, 340, .7, 2048) * v * wander(rng, n, 8, 3)), (-8, 0, grains(rng, n, 1500 * v, 2600, 7600, .0005, .7) * v)]
    for i in np.flatnonzero(rng.random(n) < rate * v / SR):
        y.append((rng.normal(-13, 3), i / SR, struck(rng, 'metal', hz(('D6', 'F6', 'A6', 'C7', 'D7')[rng.integers(5)]) * rng.uniform(.99, 1.01), .3, .14)))
    return b_path(stack(*y), pan, v)


# ── a little music, played by amateurs ───────────────────────────────────────────────────────────────────────────────────
def b_pluck(rng, note='E1', dur=1.6, slap=.4, pan=0):
    """One string of a double bass: a finger, the string, the large wooden body."""
    n, f = samples(dur), hz(note)
    k = np.arange(1, 11)
    tone = modes(rng, n, f * k * (1 + .0004 * k * k), dur * .8 / k ** .7, np.sin(np.pi * k * .22) / k ** .9, .004)
    return place(stack((0, 0, tone), (-12 + 8 * slap, 0, struck(rng, 'wood', 190, .4)), (-9, 0, modes(rng, n, [102, 178], [.3, .2], [1, .6]))), pan)


def b_flute(rng, note='B5', dur=.4, off=0.0, squeak=False, pan=0):
    """A school recorder: breath, a chiff, a tone that is not quite in tune (off in semitones). squeak: it jumps up and breaks."""
    n = samples(dur)
    t = np.arange(n) / SR
    f = hz(note) * 2 ** (off / 12) * (1 + .006 * np.sin(TAU * 5.3 * t + rng.uniform(0, 6)) - .03 * np.exp(-t / .02)) * wander(rng, n, 9, .06)
    if squeak:
        f = f * curve(n, (0, 1), (.05, 1.02), (.09, 2.02), (.6 * dur, 2.1), (.75 * dur, 1.93), (dur, 2.04))
    v = curve(n, (0, 0), (.025, 1), (max(.03, dur - .06), .85), (dur, 0)) * wander(rng, n, 14, 1.4 if squeak else .6)
    p = TAU * np.cumsum(f) / SR
    return place(stack((0, 0, (np.sin(p) + .10 * np.sin(2 * p) + .14 * np.sin(3 * p)) * v), (-19 + 5 * squeak, 0, band(rng, n, np.minimum(2 * f, 6000), .5, 512) * v), (-13, 0, burst(rng, n, 2.4 * hz(note), .7, .012))), pan)


def b_horn(rng, note='F4', dur=.35, off=0.0, mute=.5, pan=0):
    """A small-town trumpet across the street: lips that find the note a little late, dull with distance. off = semitones beside it."""
    n = samples(dur)
    t = np.arange(n) / SR
    f = hz(note) * 2 ** (off / 12) * (1 - .035 * np.exp(-t / .03)) * (1 + .004 * np.sin(TAU * 5.6 * t) * np.minimum(1, t / .2))
    v = curve(n, (0, 0), (.035, 1), (.09, .8), (max(.1, dur - .07), .7), (dur, 0))
    p = TAU * np.cumsum(f) / SR
    tone = sum(np.sin(k * p + rng.uniform(0, .6)) * v ** (1 + .22 * k) * np.exp(-(.26 + .3 * mute) * (k - 1)) for k in range(1, 12) if k * hz(note) < 9000)
    return place(stack((0, 0, tone), (-20, 0, band(rng, n, 2 * hz(note), .8) * v)), pan)


def b_drum(rng, pitch=72, size=1.0, pan=0):
    """The bass drum of a marching band: a felt mallet, a slack skin."""
    n = samples(.5 * size)
    return place(stack((0, 0, modes(rng, n, np.array([1, 1.59, 2.14, 2.65]) * pitch, [.38, .22, .16, .12], [1, .5, .3, .2], .003)), (-9, 0, burst(rng, n, 700, .9, .006))), pan)
