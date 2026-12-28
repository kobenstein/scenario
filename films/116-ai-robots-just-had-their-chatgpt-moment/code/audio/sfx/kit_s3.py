"""Instruments of station 3: the giant music box, the welding line, the bar, the clock at the gate, the sheets of the hall. Everything of kit_hook.py, kit_s1.py and kit_s2.py is here as well."""
import numpy as np

from kit_s2 import *  # noqa: F401,F403
from foley import carry, on_path, pulses, rung, soft
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide


def barrel(rng, dur=3.0, pan=0):
    """A wooden drum as large as a hall turns in its bearing: a deep slow roll, brass pins tick past, the axle groans once a turn."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.3)) * np.minimum(1, (n - np.arange(n)) / samples(.25))
    y = [(0, 0, band(rng, n, 105, .6, 4096) * v * wander(rng, n, 2.2, 2.5)), (-4, 0, band(rng, n, 300, .5, 2048) * v * wander(rng, n, 5, 3)), (-12, 0, band(rng, n, 720, .25, 2048) * v * np.clip(np.sin(TAU * .55 * np.arange(n) / SR), 0, 1) ** 2)]
    y += [(rng.normal(-15, 2), t, struck(rng, 'metal', rng.uniform(900, 1500), .4, .10)) for t in np.arange(.15, dur - .1, .155) + rng.uniform(-.03, .03, len(np.arange(.15, dur - .1, .155)))]
    return place(stack(*y)[:n], pan)


def comb_tone(rng, note='C4', pan=0):
    """One steel tongue of the giant music box, plucked by its pin. It is the same wave every time: that is the joke of AGAIN AGAIN AGAIN and of MON = TUE = WED."""
    rng = np.random.default_rng(1161)
    f = hz(note)
    n = samples(1.5)
    return place(stack((0, .02, modes(rng, n, f * np.array([.5, 1, 2.0, 3.01, 6.27, 9.1]), [.9, 1.1, .55, .35, .16, .07], [.5, 1, .45, .22, .30, .14])), (-8, 0, struck(rng, 'metal', 1350, .5, .05)), (-5, .02, struck(rng, 'wood', 175, .5, 1.1))), pan)


def weld(rng, dur=.5, air=0.0, size=1.0, pan=0):
    """One weld spot: copper clacks on the sheet, the arc bites and hisses, sparks scatter. air = 1: nothing is there, no clack, only a thin fizz."""
    n = samples(dur + .25)
    v = np.zeros(n)
    m = samples(dur)
    v[:m] = curve(m, (0, 0), (.008, 1), (.4 * dur, .65), (dur, .1)) * np.minimum(1, (m - np.arange(m)) / samples(.02))
    hum = np.sign(np.sin(TAU * 100 * np.arange(n) / SR)) * .5 + .5
    y = [(0 - 4 * air, 0, band(rng, n, 3000 + 1400 * air, .8, 512) * v * (.35 + .65 * hum) * wander(rng, n, 60, 3)), (-5 - 12 * air, 0, band(rng, n, 480, .7) * v * (.3 + .7 * hum)), (-6, .03, grains(rng, n, 300 * v, 2200, 6500, .0014, 1.0))]
    if air < .9:
        y += [(1, 0, struck(rng, 'metal', 470 / size, .6, .16)), (-3, 0, struck(rng, 'board', 170 / size, .6, 1.0)), (-9, dur, struck(rng, 'metal', 620 / size, .4, .12))]
    return place(stack(*y), pan)


def lift_door(rng, dur=.45, shut=True, pan=0):
    """Two leaves of a steel lift door run together (or apart): rollers in a rail, the hollow leaves boom softly when they meet, rubber on rubber."""
    n = samples(dur)
    v = bell(n, .55 * dur, .6)
    y = [(-3, 0, band(rng, n, 240 * (.7 + .5 * v), .6, 2048) * v), (-6, 0, band(rng, n, 950 * (.7 + .5 * v), .7) * v * wander(rng, n, 33, 3)), (-15, 0, grains(rng, n, 200 * v, 1200, 3600, .0013, .7))]
    end = .95 * dur
    y += [(0, end, burst(rng, samples(.4), 115, .7, .05)), (-4, end, struck(rng, 'board', 160, .5, 1.3)), (-9, end, struck(rng, 'metal', 390, .4, .25))] if shut else [(-8, .0, burst(rng, samples(.1), 420, .8, .012)), (-8, end, struck(rng, 'board', 190, .4, .8))]
    return place(stack(*y), pan)


def ding(rng, note='C6', pan=0):
    """The bell of a lift: one bright round tone."""
    f = hz(note)
    return place(stack((0, 0, modes(rng, samples(1.6), f * np.array([1, 2.0, 2.76, 5.4]), [1.2, .5, .3, .1], [1, .25, .3, .12], .001)), (-16, 0, burst(rng, samples(.05), 2600, .8, .003))), pan)


def phone_beat(rng, dur=4.0, near=0.0, period=.52, many=7, first=0.0, notes=('F4', 'G#4', 'C5', 'G#4')):
    """The same dance clip on many phones at once: a drum, a clap, a cheap synth out of tiny speakers, each phone a hair late. near = curve points or 0 .. 1: we fly into one of them and it gets a bottom."""
    n = samples(dur)
    k = curve(n, *near) if isinstance(near, (list, tuple)) else np.full(n, float(near))
    t0 = np.arange(first, dur - .05, period)
    thin, full = [(-90, 0, np.ones(n) * 1e-6)], [(-90, 0, np.ones(n) * 1e-6)]
    for i, t in enumerate(t0):
        m = samples(.20)
        s = np.arange(m) / SR
        f = hz(notes[i % len(notes)])
        tone = sum(np.sin(TAU * f * h * s) / h for h in (1, 2, 3, 5)) * np.exp(-s / .07) * np.minimum(1, s / .003)
        kick = np.sin(TAU * (55 * s + 7 * (1 - np.exp(-s / .02)))) * np.exp(-s / .07) * np.minimum(1, s / .002)
        clap = burst(rng, m, 1700, .7, .022)
        thin += [(-3, t, tone), (0, t + period / 2, clap), (-6, t, burst(rng, m, 520, .5, .02))]
        full += [(0, t, kick), (-6, t, tone), (-5, t + period / 2, clap)]
    thin, full = stack(*thin)[:n], stack(*full)[:n]
    f = np.fft.rfftfreq(2 * n, 1 / SR)
    small = np.fft.irfft(np.fft.rfft(thin, 2 * n) / (1 + (620 / np.maximum(f, 1)) ** 4) / (1 + (f / 5200) ** 4), 2 * n)[:n]
    y = np.zeros((n, 2))
    for j in range(many):
        d = int(rng.uniform(0, .022) * SR)
        y += place(np.r_[np.zeros(d), small][:n], rng.uniform(-.8, .8)) * rng.uniform(.5, 1) / many ** .5
    return y * (1 - .55 * k)[:, None] + place(full, 0) * (.9 * k)[:, None] * np.abs(y).max() / (np.abs(full).max() + 1e-9)


def fill(rng, dur=1.5, low=420, high=1250, stop=.12, pan=0):
    """Something is poured into a glass until it is full: the stream gurgles, and the tone of the glass climbs with it."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, u * dur / .06) * np.minimum(1, (1 - u) * dur / stop)
    f = low * (high / low) ** (u ** 1.4)
    return place(stack((0, 0, band(rng, n, f, .22, 1024) * v * wander(rng, n, 22, 3)), (-4, 0, drops(rng, n, 85 * v, 500, 1900, .012, .3)), (-9, 0, band(rng, n, 2.1 * f, .3, 512) * v * wander(rng, n, 30, 3)), (-13, 0, grains(rng, n, 260 * v * u, 2600, 6000, .0008, .6))), pan)


def lever(rng, back=False, pan=0):
    """A hand lever in its notches: an iron rod tips over, two teeth pass, it drops in. back = it returns, lighter."""
    y = [(-6, 0, struck(rng, 'metal', 760, .5, .06)), (-4, .045, struck(rng, 'metal', 690, .5, .06)), (0, .09, struck(rng, 'wood', 210 if not back else 260, .6, 1.0)), (-3, .09, struck(rng, 'metal', 410 if not back else 520, .6, .12)), (-14, 0, burst(rng, samples(.1), 1100, .8, .03))]
    return place(stack(*y), pan)


def roomba(rng, dur=2.0, pan=0):
    """A small vacuum robot: a thin motor, brushes, felt wheels."""
    n = samples(dur)
    v = np.minimum(1, np.arange(n) / samples(.25)) * np.minimum(1, (n - np.arange(n)) / samples(.25))
    return place(stack((0, 0, band(rng, n, 415 * (.8 + .2 * v), .05, 4096) * v), (-3, 0, band(rng, n, 1050, .7) * v * wander(rng, n, 11, 1.5)), (-9, 0, band(rng, n, 2600, .6) * v * wander(rng, n, 27, 2)), (-14, 0, grains(rng, n, 90 * v, 900, 3000, .0015, .8))), pan)


def beep(rng, note='D#6', dur=.09, cheap=.5, pan=0):
    """A small round tone out of a device. cheap = 1: the piezo of a toy."""
    n = samples(dur + .05)
    t = np.arange(n) / SR
    f = hz(note)
    e = np.minimum(1, t / .003) * np.clip((dur + .03 - t) / .03, 0, 1)
    x = np.sin(TAU * f * t) + cheap * (.5 * np.sin(3 * TAU * f * t) + .25 * np.sin(5 * TAU * f * t))
    return place(stack((0, 0, x * e), (-28, 0, band(rng, n, f, .4, 256) * e)), pan)


def battery(rng, pan=0):
    """A battery is pressed into its bed: the coil spring creaks, plastic gives, it clicks home."""
    m = samples(.09)
    return place(stack((-9, 0, band(rng, m, curve(m, (0, 1100), (.09, 1900)), .2, 256) * bell(m, .06)), (0, .085, struck(rng, 'board', 520, .7, .8)), (-5, .085, struck(rng, 'metal', 1500, .5, .05)), (-7, .10, burst(rng, samples(.06), 900, .8, .007))), pan)


def egg_crush(rng, pan=0):
    """A machine closes its hand on an egg: the shell bursts everywhere at once, the inside squirts out, bits rattle on porcelain."""
    n = samples(.75)
    v = curve(n, (0, 1), (.05, .7), (.16, .25), (.40, .05), (.75, 0))
    y = [(0, 0, grains(rng, n, 1500 * v, 1300, 4600, .0016, 1.0) * v), (-2, 0, burst(rng, n, 1500, .9, .012)), (-3, .03, drops(rng, n, 150 * v, 350, 1500, .016, .3)), (-4, .02, burst(rng, n, 480, .8, .04))]
    y += [(rng.uniform(-14, -9), t, struck(rng, 'ceramic', rng.uniform(1300, 2300), .3, .15)) for t in np.sort(rng.uniform(.12, .55, 7))]
    return place(stack(*y), pan)


def egg_open(rng, pan=0):
    """You open an egg on the rim of a bowl: one tap, one clean crack, the yolk drops into the porcelain."""
    n = samples(.12)
    return place(stack((0, 0, struck(rng, 'ceramic', 1180, .55, .7)), (-2, 0, burst(rng, n, 1900, .8, .005)), (-4, .07, grains(rng, n, 900 * bell(n, .02), 1500, 4200, .0014, .8)), (-1, .25, burst(rng, samples(.2), 330, .7, .022)), (-6, .255, drops(rng, samples(.15), 60, 400, 900, .02, .1)), (-10, .25, struck(rng, 'ceramic', 760, .2, .5))), pan)


def sheet(rng, size=1.0, on='steel', wobble=.5, pan=0):
    """A pressed car panel lands: a broad steel slap, the sheet booms and wobbles, a rivet jumps. on = steel (a table) or sheet (another panel). size 1.5 = the heaviest."""
    f = 128 / size
    n = samples(.5 + .5 * size)
    t = np.arange(n) / SR
    wob = band(rng, n, 260 / size * (1 + .25 * np.sin(TAU * 7.5 * t)), .16, 1024) * np.exp(-t / (.16 * size))
    y = [(0, 0, modes(rng, n, f * np.array([1, 1.57, 2.31, 3.4, 4.9, 7.3, 10.6]), size * np.array([.55, .45, .38, .27, .18, .10, .06]), [1, .9, .8, .65, .5, .4, .3], .0008)), (-1, 0, burst(rng, n, 1900 / size ** .5, 1.0, .008)),
         (-3, 0, burst(rng, n, 105 / size ** .5, .7, .05)), (-10 + 6 * wobble, .01, wob), (-8, .055, struck(rng, 'metal', 640 / size, .5, .14))]
    if on == 'sheet':
        y += [(-4, .018, struck(rng, 'metal', 350 / size, .6, .3)), (-9, .09, struck(rng, 'metal', 900 / size, .4, .12))]
    return place(stack(*y), pan)


def sheet_lift(rng, dur=.5, pan=0):
    """The panel is pulled off the stack: steel slides on steel, it comes free and swings, a low wobbling hum."""
    n = samples(dur + .6)
    t = np.arange(n) / SR
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), .4 * dur, .6)
    w = np.clip((t - .6 * dur) / .06, 0, 1) * np.exp(-np.maximum(0, t - .6 * dur) / .22)
    return place(stack((0, 0, band(rng, n, 2300 * (.7 + .5 * v), .5, 512) * v * wander(rng, n, 55, 3)), (-5, 0, band(rng, n, 620, .6) * v), (-3, 0, band(rng, n, 170 * (1 + .3 * np.sin(TAU * 6.5 * t)), .18, 1024) * w), (-9, .6 * dur, struck(rng, 'metal', 420, .4, .3))), pan)


def punch_clock(rng, pan=0):
    """The clock at the factory gate stamps a card: the lever clacks, the stamp drops, a small bell."""
    return place(stack((-6, 0, struck(rng, 'metal', 830, .5, .06)), (0, .07, struck(rng, 'board', 210, .8, 1.0)), (-2, .07, struck(rng, 'metal', 520, .7, .12)), (-4, .10, modes(rng, samples(1.0), 1244.5 * np.array([1, 2.7, 5.1]), [.75, .3, .12], [1, .4, .2])), (-9, .17, struck(rng, 'wood', 340, .5, .8))), pan)


def clock_race(rng, dur=.8, start=6, end=48, pan=0):
    """The hands of the clock run off: ticking that gets faster and faster until it is a whirr."""
    y, t = [(-60, 0, np.ones(samples(dur)) * 1e-6)], 0.0
    while t < dur - .02:
        u = t / dur
        y += [(-5 * u, t, struck(rng, 'metal', 1500 * (1 + .25 * u) * rng.uniform(.97, 1.03), .5, .05)), (-4 - 5 * u, t, struck(rng, 'wood', 560 * (1 + .25 * u), .4, .5))]
        t += 1 / (start * (end / start) ** u)
    return place(stack(*y), pan)


def dawn(rng, dur=5.0, rate=26):
    """One pane after the other of a huge factory window fills with sun: 26 fine glass ticks a second that wander from left to right and grow denser, the panes sing under them."""
    n = samples(dur)
    y = [(-20, 0, wide(lambda: band(rng, n, 1244, .03, 4096)) * (np.arange(n) / n)[:, None])]
    notes = [hz(x) for x in ('C6', 'D#6', 'F6', 'G6', 'G#6', 'C7')]
    for t in np.arange(0, dur - .06, 1 / rate):
        u = t / dur
        y.append((-7 + 5 * u + rng.normal(0, 2), t, place(struck(rng, 'glass', rng.choice(notes) * rng.uniform(.995, 1.005), .25, .10 + .12 * u), -.7 + 1.4 * u)))
    return stack(*y)[:n] * np.minimum(1, (n - np.arange(n)) / samples(.2))[:, None]


def march(rng, dur=3.0, rate=2.6, feet=5, pan=0):
    """Several robots walk in file, far away: small iron feet, nearly in step."""
    y = [(-60, 0, np.ones(samples(dur)) * 1e-6)]
    for t in np.arange(.05, dur - .2, 1 / rate):
        for _ in range(feet):
            y.append((rng.uniform(-8, -2), t + abs(rng.normal(0, .014)), struck(rng, 'metal', rng.uniform(300, 480), .4, .06)))
        y.append((-3, t, burst(rng, samples(.12), 190, .7, .014)))
    return place(soft(stack(*y), 3200), pan)


def needle(rng, dur=3.6, pan=0):
    """The needle of a measuring instrument that cannot decide: a hair spring sings, fine ticks run along the scale, it knocks when it turns back."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = np.abs(np.sin(np.pi * t / .62)) * np.minimum(1, t / .1) * np.minimum(1, (dur - t) / .1)
    y = [(-8, 0, band(rng, n, 1050 * (1 + .18 * np.sin(np.pi * t / .62)), .06, 1024) * v)]
    y += [(-3 + rng.normal(0, 1), i / SR, struck(rng, 'metal', 2300 * rng.uniform(.96, 1.04), .4, .03)) for i in np.searchsorted(np.cumsum(v) / SR, np.arange(.03, np.sum(v) / SR, .058)) if i < n - samples(.05)]
    y += [(-1, s, struck(rng, 'wood', 620, .4, .5)) for s in np.arange(.62, dur - .1, .62)]
    return place(stack(*y)[:n], pan)


def hook_grow(rng, dur=.7, low='D#3', high='G#3', pan=0):
    """A huge golden hook bends itself out of a drop of light: a metal tone that is drawn upwards, the iron creaks, then it hangs and its chain jerks."""
    n = samples(dur)
    u = np.arange(n) / n
    f = hz(low) * (hz(high) / hz(low)) ** (u ** 1.3)
    run = TAU * np.cumsum(f) / SR
    v = np.minimum(1, u * dur / .08) * (.4 + .6 * u) * np.minimum(1, (1 - u) * dur / .05)
    x = sum(a * np.sin(k * run) for k, a in ((1, 1), (2.01, .6), (3.02, .4), (5.4, .2))) * v
    y = [(0, 0, x), (-9, 0, band(rng, n, 5.4 * f, .15, 512) * v * wander(rng, n, 30, 4)), (-3, .97 * dur, struck(rng, 'metal', hz(high), .5, .9))]
    y += [(-8 - 2 * i, .97 * dur + .05 + .045 * i, struck(rng, 'metal', rng.uniform(1100, 1700), .5, .07)) for i in range(4)]
    return place(stack(*y), pan)


def squeal(rng, dur=.45, pitch=840, pan=0):
    """The ring of a hanging thing turns on its hook: a thin dry squeak, once per swing."""
    n = samples(dur)
    v = bell(n, .45 * dur, .8)
    f = pitch * (1 + .12 * np.sin(np.pi * np.arange(n) / n))
    return place(stack((0, 0, band(rng, n, f, .04, 1024) * v * wander(rng, n, 22, 4)), (-7, 0, band(rng, n, 2.3 * f, .05, 512) * v ** 1.5 * wander(rng, n, 27, 4)), (-9, 0, band(rng, n, 330, .5) * v)), pan)
