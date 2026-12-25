"""Instruments of station 3 (s3a.json, s3b.json): weather, stone and ice, glass, bread, soil, office machines, a train, a road roller.

Same rules as synth.py: the first argument is a random generator, the result a 48 kHz stereo array. Sample 0 is the moment of contact, or the start
of a movement whose fastest point lies `peak` seconds later. Everything is computed, nothing is sampled.
"""
import numpy as np

from kit_s1 import varied_from
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide

RAIN = {     # what it falls on: colour of the far drops in Hz, their level in dB · near drops from, to in Hz, how long each rings in s, how many per second
    'street': (5200, -2, 700, 3200, .0022, 150), 'glass': (6400, -11, 1300, 4200, .0040, 60),
    'roof': (3300, -7, 420, 1700, .0045, 110), 'cloth': (2600, -10, 260, 1000, .0036, 90),
}
BREAKS = {   # what gives way: its body in synth.MATERIAL · lowest and highest piece in Hz · how long a piece rings
    'stone': ('stone', 230, 1300, .8), 'ice': ('glass', 380, 2300, .10), 'wood': ('wood', 210, 1200, .7),
}


def soft(x, corner):
    """Distance, wet air, cloth in between: the highs above `corner` Hz fall away gently."""
    n = len(x)
    f = np.fft.rfftfreq(2 * n, 1 / SR)
    return np.fft.irfft(np.fft.rfft(x, 2 * n) / (1 + (f / corner) ** 2), 2 * n)[:n]


# ── weather, leaves, wings ───────────────────────────────────────────────────────────────────────────────────────────────
def rain(rng, dur=4, on='street', strength=.5):
    """Rain around us: the hiss of all the far drops, the near ones tap on what they hit."""
    hiss, far, low, high, ring, near = RAIN[on]
    n = samples(dur)
    return wide(lambda: soft(stack((far, 0, band(rng, n, hiss, 1.0) * wander(rng, n, 2.2, 1.5)), (far - 9, 0, band(rng, n, 950, .9) * wander(rng, n, 2, 2)),
                                   (0, 0, grains(rng, n, near * (.4 + 1.2 * strength), low, high, ring, .8)),
                                   (-9, 0, grains(rng, n, 9 * near * (.4 + 1.2 * strength), 2400, 9000, .0004, .8))), 9000), .3)


def gust(rng, dur=1.0, peak=.4, low=150, high=620, howl=.4, snow=0.0, pan=0):
    """A squall hits the house: it leans on the wall, whistles under the eaves, snow hisses along."""
    n = samples(dur)
    v = bell(n, peak)
    return place(stack((0, 0, band(rng, n, low * (high / low) ** v, .85) * v ** 1.7 * wander(rng, n, 11, 3)), (-3, 0, band(rng, n, 85, .7, 4096) * v * wander(rng, n, 7, 3)),
                       (-22 + 16 * howl, 0, band(rng, n, (430 + 420 * v) * wander(rng, n, 3, .8), .09, 4096) * v ** 2.2), (-15, 0, band(rng, n, 2600, .9) * v ** 2.5 * wander(rng, n, 21, 3)),
                       (-60 + 50 * snow, 0, grains(rng, n, 5200 * v, 4200, 11000, .0002, .7) * v)), pan, v)


def leaves(rng, dur=.8, peak=.3, size=1.0, dry=.4, pan=0):
    """Foliage, blossoms, vines: a crowd of soft small slaps with air between them; dry leaves crackle."""
    n = samples(dur)
    v = bell(n, peak, .8)
    return place(soft(stack((0, 0, grains(rng, n, 750 * v * wander(rng, n, 9, 5), 700 / size, 3600 / size ** .5, .0017, .8) * (.3 + .7 * v)),
                            (-3, 0, band(rng, n, 3300 / size ** .5, .8) * v ** 1.3 * wander(rng, n, 27, 5)), (-16 + 14 * dry, 0, grains(rng, n, 500 * v, 2600, 9500, .0005, 1.2)),
                            (-12, 0, band(rng, n, 330, .7) * v ** 1.5 * wander(rng, n, 12, 4))), 6500 + 5000 * dry), pan, v)


def wings(rng, dur=.8, rate=10, size=1.0, birds=1, pan=0):
    """Birds fly up: every beat slaps the air, feathers rustle after it, a flock falls out of step."""
    n, beats = samples(dur), np.zeros(samples(dur))
    for _ in range(birds):
        t, own = rng.uniform(0, .10) if birds > 1 else .004, rate * rng.uniform(.88, 1.14)
        while t < dur - .052 * size:            # a beat that would not come to its end is not begun
            w, i = samples(.052 * size), int(t * SR)
            beats[i:i + w] += (np.hanning(w) ** .8 * rng.uniform(.6, 1.2) * (1 - .6 * t / dur))[:n - i]
            t += rng.uniform(.9, 1.1) / own
    return place(stack((0, 0, band(rng, n, 520 / size, .8, 512) * beats), (-9, 0, band(rng, n, 1900 / size ** .5, .8, 512) * beats ** 1.6), (-13, 0, grains(rng, n, 420 * beats, 1800, 6500, .0006, .8))), pan)


# ── water ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
def drip(rng, pitch=900, into='pool', size=1.0, pan=0):
    """One drop. In water: a tick, then the bubble it has trapped rings and climbs. On stone or wood only the slap and a little spray."""
    n, late, f = samples(.32), .011 * size, hz(pitch) * rng.uniform(.96, 1.04)
    t = np.arange(n) / SR
    spray = (-19, .02, drops(rng, samples(.2), 45, 1800, 4800, .006))
    if into != 'pool':
        return place(stack((0, 0, burst(rng, n, 1900, 1.2, .0035)), (-3, 0, struck(rng, 'stone' if into == 'stone' else 'board', f, .3, .5)), (-5, 0, burst(rng, n, 300, .8, .010)), spray), pan)
    ring = np.sin(TAU * f * (t + 2.6 * t * t)) * np.exp(-t / (.030 * size)) * np.minimum(1, t / .0016)
    return place(stack((-13, 0, burst(rng, n, 3000, 1.1, .0022)), (-7, late, burst(rng, n, .55 * f, .7, .012)), (0, late, ring), spray), pan)


# ── things that break ────────────────────────────────────────────────────────────────────────────────────────────────────
def crack(rng, dur=.5, of='stone', size=1.0, pan=0):
    """Something stiff gives way: a hard snap with weight behind it, then the crack runs on, in smaller and quicker ones. Ice sings after it, high tones first."""
    body, low, high, ring = BREAKS[of]
    n, t = samples(dur + .3), .03
    y = [(0, 0, burst(rng, n, 2300, 1.5, .0045)), (-3, 0, burst(rng, n, 190 / size ** .5, .8, .035 * size)), (-1, 0, struck(rng, body, low / size ** .5, .85, ring))]
    while t < dur:
        k = -5 - 9 * t / dur + rng.normal(0, 3.5)
        y += [(k, t, struck(rng, body, low * (high / low) ** rng.random(), .9, .6 * ring)), (k - 2, t, burst(rng, samples(.05), rng.uniform(1300, 5200), 1.1, .0018)), (k - 5, t, burst(rng, samples(.12), 240, .8, .016))]
        t += rng.exponential(.046 * size ** .5 * (1.15 - t / dur)) + .005
    if of == 'ice':
        s = np.arange(samples(.5)) / SR
        y.append((-8, .002, np.sin(TAU * np.cumsum(420 + 3300 * np.exp(-s / .022)) / SR) * np.exp(-s / .10) * np.minimum(1, s / .002)))
    return place(stack(*y), pan)


def rockfall(rng, dur=2.0, peak=.5, size=1.0, pan=0):
    """Boulders tumble: the slope shakes, every bounce knocks on stone, gravel runs behind."""
    n, t = samples(dur), 0.0
    v = bell(n, peak, .7)
    y = [(0, 0, band(rng, n, 72 / size ** .3, .7, 4096) * v * wander(rng, n, 8, 4)), (-3, 0, band(rng, n, 270 / size ** .3, 1.0) * v * wander(rng, n, 15, 5)),
         (-8, 0, grains(rng, n, 1100 * v, 1100, 6200, .0009, 1.1) * (.4 + .6 * v)), (-7, 0, grains(rng, n, 150 * v, 280, 1300, .0045, 1.0))]
    while t < dur - .05:
        k, own = v[int(t * SR)], size * rng.uniform(.6, 1.6)
        level = -19 + 19 * k + rng.normal(0, 3)
        y += [(level, t, struck(rng, 'stone', rng.uniform(150, 420) / own, .7, 1.5)), (level + 1, t, burst(rng, samples(.25), rng.uniform(85, 150) / own ** .5, .7, .05))]
        t += rng.exponential(1 / (3 + 15 * k)) + .012
    return place(stack(*y)[:n], pan, v)


def shatter(rng, dur=1.4, size=1.0, far=0.0, pan=0):
    """Glass breaks, a pane or a whole bridge: the plate snaps, splinters ring, the rest rains down and clinks away. far 0 .. 1 takes weight and highs."""
    n = samples(dur)
    y = [(0, 0, burst(rng, n, 3600, 1.5, .007)), (-4, 0, burst(rng, n, 230 / size ** .5, .9, .028 * size)), (-4, 0, struck(rng, 'glass', 540 / size ** .5, .9, .22)),
         (-7, 0, grains(rng, n, 1700 * fall(n, .22 * size), 3000, 10500, .0010, 1.1))]
    for t in rng.exponential(.17 * size, int(46 * size)):
        if t < dur - .12:
            y.append((-5 - 17 * t / dur + rng.normal(0, 4), t, struck(rng, 'glass', rng.uniform(1300, 4600), .65, rng.uniform(.10, .32))))
    return place(soft(stack(*y)[:n], 14000 * (1 - .85 * far)) * np.minimum(1, (n - np.arange(n)) / samples(.1)), pan)


# ── contacts ─────────────────────────────────────────────────────────────────────────────────────────────────────────────
def loaf(rng, size=1.0, crust=.5, pan=0):
    """Bread lands on wood or tin: a soft round push, the crust crackles after it. crust 0 = raw dough, it slaps."""
    n = samples(.32)
    return place(stack((0, 0, burst(rng, n, 125 / size ** .5, .6, .032 * size)), (-5, 0, burst(rng, n, 430 / size ** .3, .8, .013)), (-9, 0, struck(rng, 'board', 210 / size ** .5, .15)),
                       (-9 - 9 * crust, 0, burst(rng, n, 1100, .9, .007)), (-34 + 25 * crust, .003, grains(rng, n, 620 * fall(n, .075), 1300, 6200, .0011, 1.2))), pan)


def spade(rng, weight=1.0, pan=0):
    """A spade goes into the soil: the blade hisses in, small stones grate on it, the clod gives way."""
    n = samples(.45)
    cut = curve(n, (0, .5), (.03, 1), (.17, .1), (n / SR, 0))
    return place(stack((0, 0, burst(rng, n, 135 / weight ** .3, .7, .035 * weight)), (-3, 0, band(rng, n, 1500, 1.1) * cut * wander(rng, n, 70, 6)), (-9, 0, struck(rng, 'metal', 610, .4, .09)),
                       (-5, .01, grains(rng, n, 620 * cut, 700, 4200, .0014, 1.1))), pan)


def key(rng, size=1.0, pan=0):
    """One stroke on a typewriter: the lever clacks, the type hits ribbon and platen, the bar falls back."""
    n, hit = samples(.16), .013
    return place(stack((-10, 0, struck(rng, 'wood', 880 / size, .5, .4)), (0, hit, burst(rng, n, 2300 / size ** .5, .9, .004)), (-2, hit, struck(rng, 'board', 310 / size, .8)),
                       (-10, hit, struck(rng, 'metal', 1650 / size, .5, .05)), (-13, .066, struck(rng, 'metal', 820 / size, .35, .06))), pan)


def string(rng, note='D3', dur=1.3, pull=.25, hard=.5, pan=0):
    """A slack cord is pulled tight: fibres rub, then it stands and sounds for a moment. pull = seconds until it stands."""
    n, f, k = samples(pull + dur), hz(note), np.arange(1, 10)
    m = samples(max(pull, .02))
    rub = band(rng, m, 1900, .9, 512) * (np.arange(m) / m) ** 2 * wander(rng, m, 60, 5)
    tone = modes(rng, n, f * k * (1 + .0004 * k * k), .8 * dur / k ** .8, (.45 + .3 * hard) ** (k - 1) * np.abs(np.sin(k * 1.1)) + .02, .0022 - .0015 * hard)
    return place(stack((0, pull, tone), (-13 if pull else -60, 0, rub), (-9, pull, burst(rng, samples(.1), 420, .9, .010)), (-15 + 6 * hard, pull, burst(rng, samples(.05), 2100, .8, .003))), pan)


# ── things that slide, roll, run ─────────────────────────────────────────────────────────────────────────────────────────
def drag(rng, dur=.5, peak=.2, pitch=170, grit=.4, pan=0):
    """Something with weight is pushed across a table: it sticks and slips, the board below hums along. pitch = the board, grit = crumbs and rough edges."""
    n = samples(dur)
    v = bell(n, peak, .7)
    slip = wander(rng, n, 58, 5)
    return place(stack((0, 0, band(rng, n, 3.4 * pitch * (.75 + .5 * v), .75) * v * slip), (-3, 0, band(rng, n, pitch, .4, 2048) * v * wander(rng, n, 23, 4)),
                       (-15 + 13 * grit, 0, grains(rng, n, 900 * v, 1300, 6000, .0007, 1.0) * v), (-13, 0, band(rng, n, 2700, .8) * v ** 1.5 * slip)), pan, v)


def coin(rng, dur=1.0, peak=.3, rate=9, size=1.0, spin=0.0, pan=0):
    """A coin rolls over stone: every turn ticks, the rim hisses. spin 1 = it topples round itself, quicker and quicker, until it lies."""
    n, t = samples(dur + .25), .0
    v = bell(samples(dur), peak, .5) if not spin else curve(samples(dur), (0, .8), (.7 * dur, 1), (dur, .55))
    v = np.r_[v, np.zeros(n - len(v))]
    y = [(-9, 0, band(rng, n, 2100 / size ** .5, .7) * v * wander(rng, n, 24, 4)), (-9, 0, band(rng, n, 420 / size, .7) * v * wander(rng, n, 18, 4))]
    while t < dur - .005:
        k = v[int(t * SR)]
        y += [(-5 + 5 * k + rng.normal(0, 1.5), t, struck(rng, 'metal', 2050 / size * rng.uniform(.98, 1.02), .45, .05 + .05 * k)), (-6 + 5 * k, t, struck(rng, 'stone', 760 / size, .5))]
        t += rng.uniform(.92, 1.08) / (rate * (.35 + .65 * k) * (1 + 3.2 * spin * (t / dur) ** 3))
    return place(stack(*y), pan)


def rails(rng, dur=4, pace=1.25):
    """In a train: the wheels hum under the floor, both axles knock over every joint, the coach rattles a little. pace = joints per second."""
    n, t = samples(dur), .12
    joints = [(-30, 0, np.zeros(n) + 1e-9)]
    while t < dur - .3:
        for late, level in ((0, 0), (.135, -2)):
            level += rng.normal(0, 1)
            joints += [(level, t + late, burst(rng, samples(.2), 105, .6, .035)), (level - 8, t + late, struck(rng, 'metal', 310, .45, .05)), (level - 9, t + late, burst(rng, samples(.05), 1200, 1.0, .004))]
        t += rng.uniform(.97, 1.03) / pace
    return stack((0, 0, wide(lambda: stack((0, 0, band(rng, n, 88, .7, 4096) * wander(rng, n, 4, 2)), (-9, 0, band(rng, n, 340, .9) * wander(rng, n, 6, 2)), (-22, 0, band(rng, n, 2300, .9) * wander(rng, n, 11, 3))))),
                 (5, 0, place(stack(*joints)[:n])))


def roller(rng, dur=4.0, peak=2.0, beat=6.2, pan=0):
    """A road roller comes: one big cylinder thumps, the drum growls over gravel and bursts the stones, its bearing squeals once a turn."""
    n, t, beats = samples(dur), 0.0, np.zeros(samples(dur))
    v = bell(n, peak, .55)
    while t < dur - .01:
        i = int(t * SR)
        beats[i:i + samples(.15)] += (rng.uniform(.8, 1.15) * fall(samples(.15), .045))[:n - i]
        t += rng.uniform(.95, 1.05) / beat
    turn = np.maximum(0, np.sin(TAU * .8 * np.arange(n) / SR)) ** 5
    return place(stack((0, 0, band(rng, n, 62, .5) * (beats + .1) * v), (0, 0, band(rng, n, 165, .8, 512) * (beats + .06) * v), (-7, 0, band(rng, n, 330, .9) * v ** 1.3 * wander(rng, n, 13, 4)),
                       (-6, 0, grains(rng, n, 520 * v ** 1.4, 480, 3400, .0022, 1.2)), (-19, 0, band(rng, n, 1150, .05, 4096) * turn * v)), pan, v)


def rush(rng, dur=1.0, peak=.4, note='D#3', rattle=.6, pan=0):
    """Pneumatic post: the column of air sings in the pipe, the capsule rattles over the joints."""
    n, t = samples(dur), .02
    v, f = bell(n, peak, .6), hz(note)
    y = [(0, 0, band(rng, n, 420 * (.7 + 1.6 * v), .8) * v ** 1.4 * wander(rng, n, 17, 3)), (-9, 0, band(rng, n, 3300, .8) * v ** 2 * wander(rng, n, 24, 3))]
    y += [(-3 - 3 * i, 0, band(rng, n, f * k * (.97 + .05 * v), .06, 4096) * v) for i, k in enumerate((1, 2, 3, 4))]
    while t < dur - .05:
        k = v[int(t * SR)]
        y.append((-22 + 6 * rattle + 9 * k + rng.normal(0, 3), t, struck(rng, 'metal', rng.uniform(420, 690), .5, .05)))
        t += rng.uniform(.6, 1.4) / (5 + 19 * k)
    return place(stack(*y)[:n], pan, v)


# ── electric things ──────────────────────────────────────────────────────────────────────────────────────────────────────
def copier(rng, dur=.5, note='D#3', pan=0):
    """The lamp of a copier travels under the glass: a small motor starts, runs and stops, its belt hisses, the carriage knocks at the end."""
    n = samples(dur + .12)
    run = curve(n, (0, 0), (.06, 1), (dur - .12, 1), (dur, 0), (n / SR, 0))
    turn = np.cumsum(hz(note) * (.72 + .28 * run)) / SR
    tone = sum(np.sin(TAU * k * turn + rng.uniform(0, TAU)) * a for k, a in ((1, .6), (2, 1), (3, .5), (4, .6), (6, .35), (9, .2), (13, .1)))
    return place(stack((-3, 0, tone * run * wander(rng, n, 34, 1.5)), (0, 0, band(rng, n, 900 + 700 * run, .8) * run * wander(rng, n, 41, 3)), (-7, 0, grains(rng, n, 1300 * run, 1900, 6500, .0005, .7)),
                       (-6, 0, struck(rng, 'metal', 690, .4, .05)), (-2, dur - .03, struck(rng, 'board', 185, .55))), pan)


def lamp(rng, dur=.6, note='A#2', on=0, flicker=.6, pan=0):
    """Electric light: the coil hums, the arc stutters. on 0 = it goes out with a tick of the cooling glass, on 1 = it comes on."""
    n = samples(dur + .25)
    t = np.arange(n) / SR
    level = curve(n, (0, .2), (.05, 1), (.75 * dur, .8), (dur, .5), (dur + .25, 0)) if on else curve(n, (0, 1), (.7 * dur, .8), (dur, 0), (dur + .25, 0))
    stutter = np.clip(wander(rng, n, 24, 9 * flicker), 0, 1.6)
    hum = sum(np.sin(TAU * hz(note) * k * t + rng.uniform(0, TAU)) / k ** .6 for k in (1, 2, 3, 4, 5, 7, 9, 12)) * level * stutter
    arc = grains(rng, n, 900 * level * stutter, 2200, 9500, .0004, 1.1)
    tick = (-3, dur - .03, struck(rng, 'glass', 2900, .5, .06)) if not on else (0, 0, struck(rng, 'glass', 2300, .5, .06))
    return place(stack((0, 0, hum), (-8, 0, arc), tick), pan)


varied = varied_from(globals())
