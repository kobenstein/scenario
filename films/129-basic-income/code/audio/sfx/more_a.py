"""Instruments for hook, s1 to s4. Same rules as synth.py: def name(rng, …, pan=0) returns stereo samples.

Drawing and sweeping: chalk_line, bristles, hand_saw · things that roll or run: rolling, chain_run, car_motor, car_starter, needle_buzz, machine_hum
Small bodies: desk_bell, alarm_clock, folding_chair, door_refuses, car_horn, single_drop, thin_ice · places: rain_on, crickets"""
import numpy as np

from synth import *  # noqa: F401,F403
from synth import SR, TAU, band, bell, burst, creak, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander, wide


# ── drawing, sweeping, sawing ────────────────────────────────────────────────────────────────────────────────────────────
def chalk_line(rng, dur=.6, press=.5, pan=0):
    """Chalk over a wooden floor: it is put down, then it grates and skips, the boards hum along."""
    n = samples(dur)
    v = bell(n, .35 * dur, .45)
    skips = wander(rng, n, 85, 5) * wander(rng, n, 9, 2.5)
    return place(stack((0, 0, band(rng, n, 2300 * (.75 + .45 * v), .6, 512) * v * skips), (-4, 0, grains(rng, n, 1300 * v, 1500, 6000, .0006, .9) * v),
                       (-12 + 6 * press, 0, band(rng, n, 420, .7) * v * wander(rng, n, 40, 5)), (-5, 0, struck(rng, 'board', 340, .5))), pan, v)


def bristles(rng, dur=.6, peak=.22, size=1.0, pan=0):
    """A broom (size 1) or a paint brush (.4): hundreds of hairs drag along and flick off at the end."""
    n = samples(dur)
    v = bell(n, peak, .6)
    return place(stack((0, 0, band(rng, n, 2400 / size ** .4 * (.7 + .6 * v), .9, 512) * v ** 1.2 * wander(rng, n, 32, 3)), (-3, 0, grains(rng, n, 2600 * v, 1300 / size ** .3, 7000, .0004, .8) * v),
                       (-9, 0, band(rng, n, 480 / size ** .5, .8) * v ** 1.5 * wander(rng, n, 14, 4))), pan, v)


def hand_saw(rng, dur=.42, teeth=150, pan=0):
    """One push of a saw: tooth after tooth bites, the plank sings a little."""
    n = samples(dur)
    v = bell(n, .5 * dur, .5)
    bites = .5 + .5 * np.sin(TAU * np.cumsum(teeth * (.45 + .55 * v)) / SR)
    return place(stack((0, 0, band(rng, n, 1900 * (.7 + .4 * v), .8, 512) * v * bites ** 2 * wander(rng, n, 26, 3)), (-5, 0, grains(rng, n, 900 * v, 1200, 5200, .0007, .9) * v),
                       (-7, 0, band(rng, n, 340, .35) * v * wander(rng, n, 18, 3))), pan)


# ── wheels, chains, motors ───────────────────────────────────────────────────────────────────────────────────────────────
def rolling(rng, dur=1.0, peak=.4, size=1.0, ground='wood', bumps=9, pan=0):
    """Something round and heavy rolls: a rumble that follows the speed, grit under it, joints that knock. ground: wood, rail, stone, coin"""
    n = samples(dur)
    v = bell(n, peak, .55)
    low, grit, body, pitch, hard = {'wood': (150, -13, 'board', 170, .3), 'rail': (190, -10, 'metal', 260, .35), 'stone': (170, -6, 'stone', 300, .3), 'coin': (900, -7, 'metal', 2300, .3)}[ground]
    y = [(0, 0, band(rng, n, low / size ** .5 * (.7 + .6 * v), .8, 2048) * v * wander(rng, n, 13, 3)), (-7, 0, band(rng, n, 3.1 * low, .7) * v ** 1.3 * wander(rng, n, 24, 4)),
         (grit, 0, grains(rng, n, 420 * v, 4 * low, 22 * low, .0009, .9) * v)]
    t = .02
    while bumps and t < dur - .06:
        k = v[int(t * SR)]
        y.append((-15 + 9 * k + rng.normal(0, 1.5), t, struck(rng, body, pitch / size ** .4 * rng.uniform(.9, 1.1), hard, .16 if body == 'metal' else .7)))
        t += rng.uniform(.8, 1.2) / (1.5 + bumps * k)
    x = stack(*y)
    return place(x, pan, np.r_[v, np.zeros(max(0, len(x) - n))][:len(x)])


def chain_run(rng, dur=.8, peak=.3, size=1.0, rate=26, pan=0):
    """Links run over an edge or pull tight: many small dull clinks, none of them rings on."""
    n = samples(dur)
    v, t = bell(n, peak, .6), .004
    y = [(-9, 0, grains(rng, n, 520 * v, 1300 / size, 5200, .0013, 1.0) * v), (-13, 0, band(rng, n, 620 / size, .8) * v * wander(rng, n, 22, 5))]
    while t < dur - .02:
        k = v[int(t * SR)]
        y.append((-13 + 13 * k + rng.normal(0, 2.5), t, struck(rng, 'metal', rng.uniform(760, 1500) / size, .45, .075)))
        t += rng.uniform(.5, 1.5) / (4 + rate * k)
    x = stack(*y)
    return place(x, pan, np.r_[v, np.zeros(max(0, len(x) - n))][:len(x)])


def turning(revs, n):
    """Phase in turns of something whose speed in Hz runs through (second, value) points."""
    return np.cumsum(curve(n, *revs)) / SR


def car_motor(rng, dur=3.0, revs=((0, 24), (3, 24)), load=.5, pan=0):
    """A small car: every firing is a push of air, four of them never alike; the body hums, the tyres hiss with load."""
    n = samples(dur)
    knots = np.arange(0, n + 2400, 2400)
    phase = turning(revs, n) + .02 * np.interp(np.arange(n), knots, rng.standard_normal(len(knots)))
    strength = np.array([1, .72, .9, .64])[phase.astype(int) % 4] * wander(rng, n, 14, 1.2)
    push = np.exp(-5 * (phase % 1)) * np.minimum(1, (phase % 1) / .06) * strength
    tone = sum(np.sin(TAU * k * phase + rng.uniform(0, TAU)) * (.45 if k == 1 else .72 ** k) for k in range(1, 8)) * (.6 + .4 * strength)
    return place(stack((0, 0, band(rng, n, 150, .9, 2048) * push), (-3, 0, tone), (-8, 0, band(rng, n, 520, .8) * push), (-22 + 14 * load, 0, band(rng, n, 1900, 1.0) * wander(rng, n, 9, 3))), pan)


def car_starter(rng, dur=.8, pan=0):
    """It cranks and does not catch: a whine that labours nine times a second, a cough in between."""
    n = samples(dur)
    t = np.arange(n) / SR
    work = .55 + .45 * np.sin(TAU * 9 * t + .6 * np.sin(TAU * 2.1 * t))
    whine = sum(np.sin(TAU * np.cumsum(f * (1 - .13 * work)) / SR) * a for f, a in ((310, 1), (622, .6), (1240, .25)))
    y = [(-6, 0, whine * work * wander(rng, n, 20, 2)), (0, 0, band(rng, n, 780, .8) * work ** 2 * wander(rng, n, 30, 3)), (-3, 0, band(rng, n, 130, .7, 2048) * work ** 2)]
    y += [(-3, at, burst(rng, samples(.16), 240, .9, .035)) for at in np.arange(.22, dur - .16, .37) + rng.uniform(-.04, .04)]
    return place(stack(*y), pan)


def machine_hum(rng, dur=3.0, pitch=98, breath=.4, turn=1.7, pan=0):
    """The machine of this film: a soft low tone out of many blurred ones, it breathes slowly, air runs over its rim. Never a plain tone."""
    n = samples(dur)
    t, layers = np.arange(n) / SR, []
    slow = .82 + .18 * np.sin(TAU * turn * t / 2 + rng.uniform(0, TAU))
    for k, level in ((1, 0), (2, -4), (3, -9), (4, -13), (6, -18)):
        f = k * hz(pitch)
        blur = 5 + .012 * f
        x = np.arange(int(dur * blur) + 3)
        a, b = (np.interp(t * blur, x, rng.standard_normal(len(x))) for _ in 'ab')
        layers.append((level, 0, slow * ((.5 + a) * np.cos(TAU * f * t) + b * np.sin(TAU * f * t))))
    return place(stack(*layers, (-16 + 10 * breath, 0, band(rng, n, 4.5 * hz(pitch), .8) * slow ** 2 * wander(rng, n, 5, 2.5))), pan)


def needle_buzz(rng, dur=2.0, rate=92, press=.5, pan=0):
    """A tattoo machine in the hand: a small hammer, about ninety beats a second, softer as soon as the needle is in the skin."""
    n = samples(dur)
    phase = np.cumsum(rate * (1 - .06 * press * bell(n, .5 * dur, .4)) * wander(rng, n, 7, .25)) / SR
    beat = np.exp(-6 * (phase % 1)) * np.minimum(1, (phase % 1) / .05)
    tone = sum(np.sin(TAU * k * phase) * .66 ** k for k in range(1, 7))
    return place(stack((0, 0, tone * wander(rng, n, 9, 1)), (-4, 0, band(rng, n, 900 - 350 * press, .8) * beat), (-13, 0, band(rng, n, 2600, .8) * beat * wander(rng, n, 12, 2))), pan)


# ── small bodies ─────────────────────────────────────────────────────────────────────────────────────────────────────────
def desk_bell(rng, pitch='A6', ring=1.0, pan=0):
    """The brass bell on a counter: the knob clicks, the dome rings on, slightly out of round."""
    f, n = hz(pitch), samples(1.5 * ring)
    dome = sum(modes(rng, n, f * d * np.array([1, 2.32, 3.86, 5.4]), ring * np.array([1.3, .7, .34, .16]), [1, .5, .3, .16], .0007) for d in (1, 1.0028))
    return place(stack((0, 0, dome), (-9, 0, struck(rng, 'metal', 1500, .4, .06)), (-12, 0, struck(rng, 'board', 260, .4))), pan)


def alarm_clock(rng, dur=.7, rate=21, pan=0):
    """A wind-up alarm: the hammer runs between two bells, the tin case rattles on the wood."""
    y = [(-12, 0, band(rng, samples(dur), 420, .9) * wander(rng, samples(dur), 42, 5))]
    for i in range(int(dur * rate)):
        f = 1720 if i % 2 else 1980
        y += [(rng.normal(0, 1.2), max(0, (i + rng.normal(0, .06)) / rate), modes(rng, samples(.34), f * np.array([1, 2.41, 3.9, 5.6]), [.30, .17, .09, .05], [1, .6, .4, .2], .0006)),
              (-9, i / rate, struck(rng, 'metal', 640, .5, .06))]
    return place(stack(*y)[:samples(dur + .22)], pan)


def folding_chair(rng, pan=0):
    """A steel chair opens: the joint squeaks, the seat falls into its frame, the feet reach the floor."""
    return place(stack((-15, 0, creak_mono(rng, .13, rng.uniform(820, 1050))), (0, .12, struck(rng, 'metal', rng.uniform(360, 430), .5, .12)), (-1, .122, struck(rng, 'board', 210, .6)),
                       (-7, .185, struck(rng, 'metal', rng.uniform(760, 900), .4, .07)), (-6, .20, struck(rng, 'board', 150, .4))), pan)


def creak_mono(rng, dur, pitch):
    return creak(rng, dur, pitch, .7).sum(axis=1)


def door_refuses(rng, dur=.11, pitch=104, pan=0):
    """The lock says no: a relay drops, the magnet hums dully against the frame for a moment. No beep."""
    n = samples(dur + .05)
    t = np.arange(n) / SR
    held = curve(n, (0, 0), (.008, 1), (dur, .9), (dur + .045, 0))
    return place(stack((0, 0, sum(np.sin(TAU * pitch * k * t + rng.uniform(0, TAU)) * .7 ** k for k in range(1, 9)) * held), (-9, 0, band(rng, n, 620, .8) * held * wander(rng, n, 60, 4)),
                       (-4, 0, struck(rng, 'board', 230, .5)), (-9, .002, struck(rng, 'metal', 900, .4, .05))), pan)


def car_horn(rng, dur=.28, notes=('F4', 'A4'), pan=0):
    """Two small horns behind the grille: a buzzing membrane each, warm, not shrill."""
    n = samples(dur)
    t = np.arange(n) / SR
    v = curve(n, (0, 0), (.014, 1), (dur - .05, .92), (dur, 0))
    run = t + .0009 * (1 - np.exp(-t / .02))
    tone = sum(np.sin(TAU * hz(f) * k * d * run + rng.uniform(0, TAU)) * np.exp(-.42 * k) for f in notes for k in range(1, 9) for d in (1, 1.004))
    return place(stack((0, 0, tone * v * wander(rng, n, 25, .6)), (-20, 0, band(rng, n, 1500, .9) * v * wander(rng, n, 30, 3))), pan)


def single_drop(rng, pitch=620, vessel='metal', size=1.0, pan=0):
    """One drop falls into a nearly empty vessel: a tick, the bubble that rings up, the walls answer."""
    n = samples(.7)
    t = np.arange(n) / SR
    bubble = np.sin(TAU * pitch * (t + 1.1 * t * t)) * np.exp(-t / (.032 * size)) * np.minimum(1, t / .002)
    late = np.sin(TAU * 1.42 * pitch * (t + 1.6 * t * t)) * np.exp(-t / (.02 * size)) * np.minimum(1, t / .002)
    return place(stack((0, .012, bubble), (-7, .055, late), (-9, 0, burst(rng, samples(.05), 2600, .9, .003)), (-11, .004, struck(rng, vessel, .8 * pitch, .25, .28)), (-13, .02, drops(rng, samples(.3), 14, 900, 2400, .01))), pan)


def thin_ice(rng, dur=.9, pan=0):
    """Ice under a boot: a dry crack, then finer ones that run away from it, the sheet twangs low."""
    n = samples(dur)
    t = np.arange(n) / SR
    spread = np.exp(-t / (.32 * dur))
    twang = np.sin(TAU * (190 * t + 34 * (1 - np.exp(-t / .03)))) * np.exp(-t / .11) * np.minimum(1, t / .002)
    y = [(0, 0, burst(rng, n, 2100, 1.2, .007)), (-3, 0, struck(rng, 'glass', 640, .7, .10)), (-6, 0, twang), (-5, 0, grains(rng, n, 330 * spread, 1100, 7000, .0011, 1.2))]
    y += [(rng.uniform(-12, -5), at, struck(rng, 'glass', rng.uniform(700, 1500), .8, .06)) for at in np.sort(rng.uniform(.05, .7 * dur, 6))]
    return place(stack(*y), pan)


# ── places ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
def rain_on(rng, dur=4.0, on='street', heavy=.5):
    """Rain all around: a soft hiss far away, single drops near by. on: street, cloth (an awning over us), window"""
    n = samples(dur)
    low, high, ring, body = {'street': (1500, 7500, .0005, -16), 'cloth': (260, 1500, .0024, -6), 'window': (900, 4200, .0010, -11)}[on]
    return wide(lambda: stack((0, 0, band(rng, n, 4300, 1.1) * wander(rng, n, 1.5, 1.5)), (-2, 0, grains(rng, n, 150 + 500 * heavy, low, high, ring, .9)), (body, 0, band(rng, n, 380, .9, 2048) * wander(rng, n, 2, 2))))


def crickets(rng, dur=4.0):
    """An evening in the country: a few crickets, each at its own place and pace, air over the fields."""
    n, y = samples(dur), []
    for i in range(4):
        f, pace, far, side, t = rng.uniform(3500, 4300), rng.uniform(1.5, 2.3), -4 * i, rng.uniform(-.9, .9), rng.uniform(0, .5)
        song = np.zeros(n)
        while t < dur - .2:
            for k in range(3):
                j, m = int((t + .034 * k) * SR), samples(.021)
                m = min(m, n - j)
                if m > 9:
                    song[j:j + m] += np.hanning(m) * np.sin(TAU * f * np.arange(m) / SR + 1.4 * np.cumsum(rng.standard_normal(m)) / 40) * (.75 + .25 * k)
            t += rng.uniform(.9, 1.1) / pace
        y.append((far, 0, place(song, side)))
    air = wide(lambda: band(rng, n, 420, .9) * wander(rng, n, .8, 3))
    return stack(*y, (-9, 0, air))
