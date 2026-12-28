"""Instruments that only station 6 of film 116 needs: souffle, big toaster, charred slices that tip over, spotlight, bus, the robot that falls like a cupboard, the till, the tower of plates, the fridge. Same rules as kit.py."""
import numpy as np

from foley import carry, soft
from kit_s5 import iron_foot  # noqa: F401  the same foot as on the curve in 5.17
from synth import SR, TAU, band, bell, burst, curve, fall, grains, hz, place, samples, stack, struck, wander


def rise(rng, dur=.7, pan=0):
    """Dough goes up: skin of egg white stretches, small bubbles let go, the tone of the dish climbs."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, 5 * u) * np.minimum(1, 6 * (1 - u))
    tone = TAU * np.cumsum(150 * 2 ** (1.1 * u ** 1.3)) / SR
    return place(stack((0, 0, band(rng, n, 420 * 2 ** (1.2 * u), .5, 512) * v * wander(rng, n, 28, 5)), (-7, 0, (np.sin(tone) + .3 * np.sin(2 * tone)) * v * wander(rng, n, 18, 4)), (-6, 0, grains(rng, n, 190 * v, 380, 1500, .003, .9))), pan)


def collapse(rng, dur=.5, pan=0):
    """And it sinks into itself: warm air goes out, wet foam folds up, at the end it sits on the bottom of the dish."""
    n = samples(dur + .35)
    u = np.clip(np.arange(n) / samples(dur), 0, 1)
    v = np.minimum(1, 14 * u) * (1 - u) ** .8
    return place(stack((0, 0, band(rng, n, 1300 * 2 ** (-2.2 * u), .9, 512) * v * wander(rng, n, 16, 3)), (-4, 0, grains(rng, n, 420 * v, 300, 1300, .004, .9)), (-2, .72 * dur, burst(rng, samples(.3), 150, .8, .045)), (-9, .72 * dur, struck(rng, 'ceramic', 420, .2, .3))), pan)


def lever_down(rng, dur=.75, pan=0):
    """You hang on the lever of a toaster as big as a house: a thick spring is stretched, coil after coil, the slide grinds, then the catch grips."""
    n = samples(dur + .1)
    u = np.clip(np.arange(n) / samples(dur), 0, 1)
    v = np.where(np.arange(n) < samples(dur), np.minimum(1, 8 * u) * (.5 + .5 * u), 0) * np.clip((samples(dur) - np.arange(n)) / samples(.02), 0, 1)
    f = TAU * np.cumsum(190 * 2 ** (.8 * u) * (1 + .01 * np.log(wander(rng, n, 20, 6)))) / SR
    coils = [(-11 + 4 * k, k * dur, struck(rng, 'metal', 520 * 2 ** (.7 * k), .4, .05)) for k in np.linspace(.05, .95, 9) ** .8]
    return place(stack((-6, 0, (np.sin(f) + .5 * np.sin(2.7 * f) + .25 * np.sin(5.2 * f)) * v), (-4, 0, band(rng, n, 620, .6, 1024) * v * wander(rng, n, 35, 5)), *coils, (3, dur, struck(rng, 'metal', 172, .5, .22)), (1, dur, struck(rng, 'metal', 690, .6, .07)), (0, dur, burst(rng, samples(.2), 130, .8, .035))), pan)


def lever_up(rng, size=1.0, pan=0):
    """The catch lets go: the big spring throws the slice out, the slide hits the top, coils ring on inside the tin."""
    n = samples(1.1)
    t = np.arange(n) / SR
    sway = TAU * np.cumsum(118 / size * (1 + .10 * np.sin(TAU * 13 * t) * np.exp(-t / .2))) / SR
    spring = sum(a * np.sin(k * sway + k) for k, a in ((1, .7), (2.6, .9), (5.1, .6), (8.3, .3))) * np.exp(-t / .24) * np.minimum(1, t / .003)
    return place(stack((0, 0, struck(rng, 'metal', 640, .6, .06)), (0, .055, struck(rng, 'metal', 215 / size, .6, .20)), (1, .055, burst(rng, n, 175, .8, .030)), (-3, .05, spring), (-8, .02, band(rng, samples(.35), 900, 1.0) * bell(samples(.35), .10))), pan)


def toast(rng, burnt=1.0, size=1.0, pan=0):
    """A slice of toast lands: dry crust, hollow crumb. burnt 1 = coal, it clinks a little and crumbs break off."""
    n = samples(.35)
    return place(stack((0, 0, struck(rng, 'board', 340 / size, .5, .35)), (-2, 0, burst(rng, n, 780 / size, .9, .012)), (-9 + 6 * burnt, 0, struck(rng, 'ceramic', 980 / size, .4, .12)), (-10 + 5 * burnt, .01, grains(rng, n, 620 * np.exp(-np.arange(n) / samples(.07)), 1300, 5200, .0012, .9))), pan)


def tricycle(rng, dur=1.8, peak=.5, pan=0):
    """A tricycle crosses a tiled kitchen: hard small wheels knock over every joint, the pedal creaks once per turn, and it rings its bell."""
    n = samples(dur)
    v = bell(n, peak * dur, .45)
    way, y = np.cumsum(v) / SR, []
    for i, t in enumerate(np.searchsorted(way, np.arange(.02, way[-1], .062)) / SR):
        k = -5 + 6 * np.log10(v[min(n - 1, int(t * SR))] + .05)
        y.append((k + rng.normal(0, 1.5), t, struck(rng, 'board', (430, 365, 480)[i % 3], .5, .3)))
    y += [(0, 0, band(rng, n, 520 * (.6 + .5 * v), .5, 1024) * v * wander(rng, n, 24, 3)), (-15, 0, band(rng, n, 2300, .25, 512) * v * np.clip(np.sin(TAU * 1.7 * np.arange(n) / SR), 0, 1) ** 3)]
    return carry(stack(*y)[:n], pan, v)


def bike_bell(rng, note='A#6', pan=0):
    """The little bell on the handlebar: the thumb pulls the wheel, two small hammers whirl under the cap. Ding, ding."""
    f, y = hz(note), []
    for s, count, k in ((0, 7, 0), (.21, 6, -2)):
        for i in range(count):
            y.append((k - 1.3 * abs(i - 2) + rng.normal(0, .8), s + .017 * i, struck(rng, 'metal', f * (1, 1.012)[i % 2], .5, .42)))
        y.append((k - 9, s, burst(rng, samples(.1), 2600, .9, .02)))
    return place(stack(*y), pan)


def paws(rng, dur=1.2, rate=11, size=1.0, pan=0):
    """A dog runs over tiles: soft pads, hard nails, always two close together."""
    y, t, i = [(-60, 0, np.zeros(samples(dur + .1)) + 1e-9)], .01, 0
    while t < dur - .03:
        k = -4 * abs(2 * t / dur - 1) + rng.normal(0, 1.3)
        y += [(k, t, burst(rng, samples(.05), 330 / size * rng.uniform(.9, 1.1), .9, .009)), (k - 4, t + .004, struck(rng, 'stone', rng.uniform(1900, 2900), .6, .35)), (k - 7, t + .012, struck(rng, 'stone', rng.uniform(2300, 3300), .6, .3))]
        t, i = t + (.6 if i % 2 == 0 else 1.4) / rate * rng.uniform(.92, 1.08), i + 1
    return place(stack(*y), pan)


def bounce(rng, count=4, dur=1.1, size=1.0, pan=0):
    """A rubber ball hops away: every hop shorter and quieter, the skin sings a tiny bit."""
    q, y, t = .74, [], 0
    first = dur * (1 - q) / (1 - q ** max(1, count - 1))
    ends = pan if isinstance(pan, list) else (pan, pan)
    n = samples(.14)
    s = np.arange(n) / SR
    for i in range(count):
        f = 205 / size * (1 - .05 * i)
        tone = np.sin(TAU * np.cumsum(f * (1 + .35 * np.exp(-s / .012))) / SR) * np.exp(-s / .035) * np.minimum(1, s / .002)
        x = stack((0, 0, tone), (-5, 0, burst(rng, n, 620, .9, .007)), (-15, 0, struck(rng, 'glass', 5.1 * f, .3, .05)))
        y.append((-3.2 * i, t, place(x, ends[0] + (ends[1] - ends[0]) * i / max(1, count - 1))))
        t += first * q ** i
    return stack(*y)


def pulled_cloth(rng, dur=.75, pan=0):
    """The floor is pulled out from under the plates like a tablecloth: one long tight rip of cloth, the plates tremble and stay."""
    n = samples(dur + .5)
    u = np.clip(np.arange(n) / samples(dur), 0, 1)
    v = np.where(np.arange(n) < samples(dur), u ** 1.4 * np.clip((1 - u) * 12, 0, 1), 0)
    plates = [(-8 + rng.normal(0, 2) - 9 * max(0, t - dur), t, struck(rng, 'ceramic', rng.uniform(560, 1250), .35, .6)) for t in np.sort(np.r_[rng.uniform(.25 * dur, dur, 9), dur + rng.exponential(.10, 7)])]
    return place(stack((0, 0, band(rng, n, 700 * 2 ** (1.4 * u), .9, 512) * v * wander(rng, n, 50, 4)), (-7, 0, grains(rng, n, 1500 * v, 1500, 6500, .0007, .9)), *plates), pan)


def black_wave(rng, dur=.9, count=46, pan=0):
    """Slice after slice tips over onto its black side, from the front row to the back: a rattle of dry cards that runs away from you."""
    y = []
    for i in range(count):
        u = i / (count - 1)
        t = max(0, dur * u ** .8 + rng.normal(0, .006))
        f = 330 * (1 + .9 * u) * rng.uniform(.93, 1.07)
        y.append((-11 * u + rng.normal(0, 1.3), t, stack((0, 0, struck(rng, 'board', f, .5, .4)), (-3, 0, burst(rng, samples(.05), 900 * (1 + .7 * u), .9, .007)), (-9, 0, struck(rng, 'ceramic', 2.7 * f, .4, .1)))))
    n = samples(dur + .4)
    return place(stack(*y, (-13, 0, grains(rng, n, 420 * bell(n, .5 * dur, .6), 1300, 5000, .0012, .9))), pan, .4)


def bar_up(rng, dur=.62, pan=0):
    """The bar of the high jump shoots up in its rail: rollers over pegs, quicker and quicker, higher and higher, and it is out of the picture."""
    n = samples(dur)
    u = np.arange(n) / n
    v = np.minimum(1, 14 * u) * np.minimum(1, 5 * (1 - u))
    way = u ** 1.6
    pegs = [(-2 - 7 * k, t, struck(rng, 'wood', 300 * 2 ** (1.7 * k), .5, .35)) for k, t in ((k, dur * np.searchsorted(way, k) / n) for k in np.linspace(.02, .97, 19))]
    return place(stack(*pegs, (-4, 0, band(rng, n, 380 * 2 ** (1.8 * u), .5, 512) * v), (-9, 0, band(rng, n, 1500 * 2 ** (1.1 * u), .8, 512) * v)), pan)


def notes_fan(rng, dur=.3, count=7, pan=0):
    """Bank notes are fanned out with a thumb."""
    y = [(-60, 0, np.zeros(samples(dur + .1)) + 1e-9)]
    for i, t in enumerate(np.linspace(.01, dur, count)):
        y += [(rng.normal(-1, 1), t, burst(rng, samples(.06), 2500 * (1 + .05 * i), 1.0, .007)), (rng.normal(-6, 1), t, burst(rng, samples(.06), 720, .9, .006))]
    n = samples(dur)
    return place(stack(*y, (-10, 0, grains(rng, n, 900 * bell(n, .5 * dur), 2000, 8000, .0006, .9))), pan)


def spotlight(rng, note='A#2', pan=0):
    """A big theatre lamp is switched on: a heavy switch, the relay behind it, then the filament hums for a moment."""
    n = samples(1.0)
    t = np.arange(n) / SR
    v = np.minimum(1, t / .05) * np.exp(-t / .32) * np.minimum(1, (n - np.arange(n)) / samples(.1))
    hum = sum(np.sin(TAU * k * hz(note) * t + k) / k ** .8 for k in (1, 2, 3, 4, 6)) * v
    return place(stack((0, 0, struck(rng, 'metal', 265, .55, .16)), (-1, 0, burst(rng, n, 320, .9, .020)), (-5, .028, struck(rng, 'board', 520, .5)), (-9, .03, hum)), pan)


def lens(rng, dur=.45, up=True, pan=0):
    """A camera looks for its sharpness: a tiny motor to and fro, then a tick."""
    n = samples(dur)
    t = np.arange(n) / SR
    u = t / dur
    f = (1050 if up else 930) * (1 + .22 * np.where(u < .6, u / .6, 1 - .5 * (u - .6) / .4))
    run = TAU * np.cumsum(f) / SR
    v = np.minimum(1, t / .02) * np.minimum(1, (dur - t) / .03) * (1 - .8 * np.exp(-((u - .6) / .05) ** 2))
    return place(stack((0, 0, (np.sin(run) + .3 * np.sin(2.01 * run)) * v * wander(rng, n, 60, 3)), (-6, 0, band(rng, n, 3100, .4, 512) * v), (-3, dur - .02, struck(rng, 'metal', 1650, .5, .03))), pan)


def grip(rng, size=1.0, pan=0):
    """A gripper with two fingers snaps shut and open again."""
    return place(stack((0, 0, struck(rng, 'metal', 780 / size, .6, .07)), (-4, 0, struck(rng, 'board', 390 / size, .5, .4)), (-5, .085, struck(rng, 'metal', 640 / size, .5, .06))), pan)


def sock_flop(rng, size=1.0, pan=0):
    """A sock flies out of the basket and flops onto the others: a whiff of cloth, then only softness. The moment is the landing."""
    n = samples(.28)
    return place(stack((0, 0, burst(rng, n, 240 / size, .9, .022)), (-5, 0, burst(rng, n, 950, 1.0, .010)), (-8, .035, band(rng, samples(.12), 1500, .9) * bell(samples(.12), .03))), pan)


def curtain(rng, dur=1.0, pan=0):
    """A heavy curtain is drawn: twenty rings run along a pole of brass, metres of velvet follow and swing against each other."""
    n = samples(dur + .4)
    v = np.zeros(n)
    v[:samples(dur)] = bell(samples(dur), .55 * dur, .6)
    late = curve(n, (0, 0), (.8 * dur, .3), (dur, 1), (dur + .4, 0))
    rings = [(-9 + rng.normal(0, 2.5) + 5 * v[int(t * SR)], t, struck(rng, 'metal', rng.uniform(1150, 1750), .45, .06)) for t in np.sort(dur * rng.beta(2, 1.7, 26))]
    return place(stack((0, 0, band(rng, n, 330 * (.8 + .5 * v), .9, 1024) * v * wander(rng, n, 13, 3)), (-7, 0, band(rng, n, 1500, .9) * v * wander(rng, n, 18, 3)), (-4, 0, band(rng, n, 210, .9, 2048) * late), *rings), pan, .7)


def bus(rng, dur=2.0, pan=0):
    """The bus drives off without you: the doors have hissed shut, the diesel pulls, changes its note, gets smaller."""
    n = samples(dur)
    u = np.arange(n) / n
    f = 27 * (1 + 1.0 * np.minimum(1, u / .55) ** 1.2 - .32 * (u > .55) + .5 * np.clip(u - .55, 0, 1))
    f = np.convolve(np.pad(f, 1200, 'edge'), np.ones(2401) / 2401, 'valid')
    run = TAU * np.cumsum(f) / SR
    fire = sum(np.sin(k * run + rng.uniform(0, 6)) / k ** .55 for k in range(2, 15))
    v = curve(n, (0, .2), (.12 * dur, .8), (.45 * dur, 1), (dur, .1))
    return carry(stack((0, 0, fire * v * wander(rng, n, 22, 2)), (-5, 0, band(rng, n, 480, 1.0, 1024) * v * (.7 + .3 * np.sin(run))), (-12, 0, band(rng, n, 2100, .8) * v)), pan, v)


def door_hiss(rng, dur=.5, pan=0):
    """Air lets go of a folding door, rubber meets rubber."""
    n = samples(dur + .15)
    v = curve(n, (0, 0), (.03, 1), (.6 * dur, .5), (dur, 0))
    return place(stack((0, 0, band(rng, n, 4300, .8, 512) * v), (-5, 0, band(rng, n, 1500, .8, 512) * v), (-2, .85 * dur, burst(rng, samples(.15), 190, .8, .025)), (-8, .85 * dur, struck(rng, 'metal', 330, .3, .06))), pan)


def runner(rng, dur=1.55, gap=.238, pan=0):
    """Somebody runs with one shoe on: a hard sole, a bare foot, a hard sole, a bare foot."""
    y = []
    for i, t in enumerate(np.arange(0, dur + .01, gap)):
        if i % 2:
            x = stack((0, 0, burst(rng, samples(.12), 310, .8, .014)), (-2, 0, struck(rng, 'stone', 230, .5, 1.0)), (-6, 0, burst(rng, samples(.05), 1700, 1.0, .005)), (-11, .03, struck(rng, 'stone', 480, .4, .6)))
        else:
            x = stack((0, 0, burst(rng, samples(.12), 760, 1.0, .010)), (-3, 0, burst(rng, samples(.12), 170, .8, .018)), (-7, .004, burst(rng, samples(.05), 2100, 1.0, .006)))
        y.append((rng.normal(0, 1), t, x))
    return place(stack(*y), pan)


def crockery(rng, dur=.8, count=16, size=1.0, pan=0):
    """Everything on the table hops once: cups, saucers, spoons come down again, one after the other, and tremble until it is over."""
    y = []
    for i in range(count):
        t = min(.98 * dur, rng.exponential(.25 * dur)) + .02
        f = rng.uniform(620, 1750) / size
        y.append((-8 * t / dur + rng.normal(0, 2.5), t, struck(rng, 'ceramic' if i % 4 else 'metal', f if i % 4 else 1.6 * f, .4, .5 if i % 4 else .12)))
    return place(stack(*y), pan, .5)


def marble(rng, dur=2.3, stop=True, pan=0):
    """A glass marble rolls over bending boards, slow, then quicker, a tick at every joint, in the middle it wobbles and stays."""
    n = samples(dur)
    v = curve(n, (0, .15), (.35 * dur, .7), (.75 * dur, 1), (.93 * dur, .3), (dur, 0))
    way = np.cumsum(v) / SR
    joints = [(-7 + 5 * v[min(n - 1, int(t * SR))], t, stack((0, 0, struck(rng, 'glass', 2350, .5, .04)), (-3, 0, struck(rng, 'wood', 330, .4, .7)))) for t in np.searchsorted(way, np.arange(.08, way[-1], .24)) / SR]
    return carry(stack((-3, 0, band(rng, n, 820 * (.7 + .4 * v), .16, 1024) * v * wander(rng, n, 30, 3)), (-8, 0, band(rng, n, 2350, .08, 1024) * v * wander(rng, n, 40, 4)), (-9, 0, band(rng, n, 260, .4, 2048) * v), *joints)[:n], pan, v)


def topple(rng, dur=.62, pan=0):
    """Something as high as a cupboard loses its balance: one foot scrapes, the boards let go of the weight, the air gets out of the way, faster and faster. It ends in the moment of the blow."""
    n = samples(dur)
    u = np.arange(n) / n
    v = u ** 2.2 * np.minimum(1, (n - np.arange(n)) / samples(.025))
    scrape = bell(n, .12 * dur, .5) * (u < .5)
    return place(stack((0, 0, band(rng, n, 130 * 2 ** (1.7 * u), .8, 1024) * v), (-5, 0, band(rng, n, 520 * 2 ** (1.1 * u), .8, 512) * v), (-7, 0, band(rng, n, 340, .3, 1024) * scrape * wander(rng, n, 45, 7))), pan)


def robot_falls(rng, size=1.0, pan=0):
    """A full-size robot hits the floorboards at full length: a wide wooden blow, all his iron in one crash, an arm that comes after, dust that trickles from the joints."""
    n = samples(1.9)
    late = curve(n, (0, 0), (.12, .4), (.35, 1), (1.0, .35), (n / SR, 0))
    return place(stack((2, 0, burst(rng, n, 78 / size, .7, .11)), (0, 0, struck(rng, 'wood', 112 / size, .5, 1.6)), (0, 0, burst(rng, n, 420, 1.2, .022)), (-3, .004, struck(rng, 'metal', 196 / size, .7, .22)), (-5, .012, struck(rng, 'metal', 431, .7, .16)), (-7, .02, struck(rng, 'metal', 777, .6, .10)),
                       (-6, .19, struck(rng, 'metal', 318, .5, .13)), (-7, .19, struck(rng, 'wood', 205, .4, .9)), (-12, .31, struck(rng, 'metal', 355, .4, .09)), (-15, 0, grains(rng, n, 700 * late, 1700, 7000, .0006, .9))), pan, .3)


def pole_mark(rng, pitch=560, pan=0):
    """A mark snaps onto the pole."""
    return place(stack((0, 0, struck(rng, 'wood', pitch, .55, .7)), (-5, 0, burst(rng, samples(.05), 1500, .9, .005))), pan)


def helmet(rng, pan=0):
    """A hard hat is laid on a workbench: a shell of plastic, hollow, it rocks on its rim twice; the band inside creaks."""
    y = [(k, t, stack((0, 0, struck(rng, 'board', f, .5, 1.1)), (-4, 0, struck(rng, 'wood', 2.1 * f, .4, .5)), (-6, 0, burst(rng, samples(.05), 1300, .9, .006)))) for k, t, f in ((0, 0, 245), (-6, .12, 262), (-11, .205, 252), (-16, .27, 258))]
    return place(stack(*y), pan)


def till_belt(rng, dur=2.4, slows=.35, pan=0):
    """The belt of a till: rubber over rollers, a small motor; at the end it creeps and stops with a soft jolt."""
    n = samples(dur)
    v = curve(n, (0, 1), (dur - slows, 1), (dur - .03, .12), (dur, 0))
    run = TAU * np.cumsum(96 * (.25 + .75 * v)) / SR
    way = np.cumsum(v) / SR
    seams = [(-11, t, struck(rng, 'board', 190, .3, .5)) for t in np.searchsorted(way, np.arange(.1, way[-1], .31)) / SR]
    return place(stack((0, 0, band(rng, n, 210, .6, 2048) * v * wander(rng, n, 16, 2)), (-7, 0, (np.sin(run) + .5 * np.sin(3 * run) + .3 * np.sin(5 * run)) * v), (-9, 0, band(rng, n, 1250, .7) * v * wander(rng, n, 25, 3)), *seams, (-3, dur - .03, burst(rng, samples(.12), 150, .7, .02)))[:n + samples(.08)], pan)


def beep(rng, notes=('A#5', 'F6'), each=.085, pan=0):
    """The till asks: two short tones, the second one higher, out of a small loudspeaker."""
    y = []
    for i, note in enumerate(notes):
        n = samples(each * (1 if i == 0 else 1.7))
        t = np.arange(n) / SR
        v = np.minimum(1, t / .003) * np.minimum(1, (n - np.arange(n)) / samples(.02))
        y.append((0, i * (each + .015), sum(a * np.sin(TAU * k * hz(note) * t) for k, a in ((1, 1), (2, .25), (3, .33), (5, .10))) * v))
    return place(stack(*y), pan)


def divider(rng, pan=0):
    """The bar that parts your shopping from the next is put down across the belt: hollow plastic on rubber. Blunt, no echo."""
    n = samples(.2)
    return place(stack((0, 0, struck(rng, 'board', 178, .5, 1.0)), (-1, 0, burst(rng, n, 240, .8, .018)), (-4, .014, struck(rng, 'board', 415, .55, .6)), (-7, 0, burst(rng, n, 1500, 1.0, .005))), pan)


def marker(rng, dur=.7, strokes=6, pan=0):
    """A felt pen on cardboard: short strokes that squeak a little, each has its own direction."""
    n, y, t = samples(dur), [], 0
    lengths = rng.uniform(.7, 1.3, strokes)
    lengths *= .86 * dur / lengths.sum()
    for i, s in enumerate(lengths):
        m = samples(s)
        u = np.arange(m) / m
        v = np.minimum(1, 14 * u) * np.minimum(1, 8 * (1 - u))
        f = rng.uniform(820, 1250) * (1 + rng.choice((-1, 1)) * .22 * u)
        cry = TAU * np.cumsum(f * (1 + .01 * np.log(wander(rng, m, 40, 5)))) / SR
        y.append((rng.normal(0, 1), t, stack((0, 0, band(rng, m, 2.2 * f, .5, 512) * v), (-9, 0, (np.sin(cry) + .4 * np.sin(2 * cry)) * v * wander(rng, m, 60, 6)), (-3, 0, band(rng, m, 430, .7, 1024) * v), (-8, 0, burst(rng, samples(.04), 520, .8, .005)))))
        t += s + .14 * dur / max(1, strokes - 1) * (strokes > 1)
    return place(stack((-60, 0, np.zeros(n) + 1e-9), *y), pan)


def tower_tips(rng, dur=.8, pan=0):
    """The tower of plates leans over: china slides on china, plate after plate, quicker, louder, and nobody hears it arrive."""
    n = samples(dur)
    u = np.arange(n) / n
    v = u ** 1.2 * np.minimum(1, (n - np.arange(n)) / samples(.12))
    y = [(-9 + 9 * t / dur + rng.normal(0, 2), t, struck(rng, 'ceramic', rng.uniform(520, 1500), .5, .45)) for t in np.sort(dur * rng.beta(2.2, 1.1, 24)) if t < dur - .03]
    return carry(stack((-2, 0, band(rng, n, 1300 * 2 ** (.7 * u), .5, 512) * v * wander(rng, n, 40, 5)), (-9, 0, band(rng, n, 420, .6, 1024) * v), *y)[:n] * np.minimum(1, (n - np.arange(n)) / samples(.10)), pan, v + .05)


def march(rng, dur=2.4, many=9, rate=1.75, pan=0):
    """Robots walk over a hill, far away: soft steps in grass that never quite fall together, somewhere a pan taps on tin."""
    y = [(-60, 0, np.zeros(samples(dur + .2)) + 1e-9)]
    for k in range(many):
        own, t = rate * rng.uniform(.94, 1.06), rng.uniform(0, .5)
        f, loud = rng.uniform(120, 210), rng.uniform(-8, 0)
        while t < dur:
            y += [(loud + rng.normal(0, 1), t, burst(rng, samples(.12), f, .9, .022)), (loud - 6, t + .01, burst(rng, samples(.1), 1100, 1.1, .022))]
            t += 1 / own
    for t in np.arange(.3, dur, 1.14):
        y.append((-12, t, struck(rng, 'metal', 880, .35, .16)))
    return place(soft(stack(*y), 2600), pan, .6)


def foil(rng, dur=.5, pan=0):
    """A slice wrapped in foil is put on the glass shelf of the fridge."""
    n = samples(dur)
    v = bell(n, .3 * dur, .8)
    crumple = [(rng.normal(-4, 3), t, burst(rng, samples(.02), rng.uniform(2600, 6500), .5, .0016)) for t in np.sort(dur * rng.beta(1.6, 2.4, 26))]
    return place(stack((-10, 0, band(rng, n, 4600, .8, 512) * v * wander(rng, n, 50, 6)), *crumple, (0, .02, struck(rng, 'glass', 610, .3, .16)), (-3, .02, burst(rng, samples(.1), 240, .8, .012))), pan)


def fridge_shut(rng, dur=.6, pan=0):
    """The door of the fridge swings to: bottles in the door knock softly, then the rubber lip takes hold and sucks itself fast. The moment is `dur` after the start."""
    n = samples(dur + .5)
    u = np.clip(np.arange(n) / samples(dur), 0, 1)
    v = np.where(np.arange(n) < samples(dur), u ** 1.8, 0) * np.clip((samples(dur) - np.arange(n)) / samples(.02), 0, 1)
    bottles = [(k, dur + t, struck(rng, 'glass', f, .3, .12)) for k, t, f in ((-9, .006, 760), (-12, .03, 1010), (-15, .06, 880))]
    return place(stack((-9, 0, band(rng, n, 230, .9, 1024) * v), (0, dur, burst(rng, samples(.3), 112, .8, .045)), (-2, dur, struck(rng, 'board', 142, .4, 1.4)), (-8, dur + .02, band(rng, samples(.09), 900, .8, 512) * np.hanning(samples(.09))), *bottles), pan)


def spoon_down(rng, pan=0):
    """A spoon is laid on a wooden table: the bowl first, then the handle, a short thin ring."""
    return place(stack((0, 0, struck(rng, 'metal', 1240, .5, .11)), (-3, 0, struck(rng, 'wood', 340, .4, .6)), (-3, .07, struck(rng, 'metal', 1690, .5, .07)), (-9, .125, struck(rng, 'metal', 1310, .35, .06))), pan)


def snail(rng, dur=1.3, pan=0):
    """A sock crawls like a snail: it pulls itself together, pushes itself forward, wool on wood, twice."""
    n = samples(dur)
    v = np.clip(np.sin(TAU * 1.55 * np.arange(n) / SR - .4), 0, 1) ** 1.4 * np.minimum(1, (n - np.arange(n)) / samples(.1))
    return carry(stack((0, 0, band(rng, n, 760 * (.7 + .5 * v), .7, 1024) * v * wander(rng, n, 24, 5)), (-5, 0, grains(rng, n, 520 * v, 900, 3600, .0013, .8)), (-9, 0, band(rng, n, 210, .6, 2048) * v)), pan, v)


def tock(rng, pitch=760, pan=0):
    """One step of a kitchen clock."""
    return place(stack((0, 0, struck(rng, 'wood', pitch, .5, .5)), (-7, 0, struck(rng, 'metal', 3.1 * pitch, .5, .025))), pan)


def flame_oven(rng, dur=7.0, pan=0):
    """An oven: the fan turns behind the wall, the tin hums along on the mains, now and then it stretches with a tick."""
    n = samples(dur)
    t = np.arange(n) / SR
    hum = np.sin(TAU * 100 * t) + .45 * np.sin(TAU * 200 * t + 1) + .25 * np.sin(TAU * 300 * t + 2)
    ticks = [(-10 + rng.normal(0, 2), s, struck(rng, 'metal', rng.uniform(900, 1500), .4, .05)) for s in np.sort(rng.uniform(.4, dur - .4, max(1, int(dur / 1.8))))]
    return place(stack((0, 0, band(rng, n, 310, .8, 4096) * wander(rng, n, 9, 1.5)), (-8, 0, hum * wander(rng, n, 2, 1)), *ticks), pan, .4)


def idle_fridge(rng, dur=1.5, pan=0):
    """What is left in the dark: the compressor."""
    n = samples(dur)
    t = np.arange(n) / SR
    hum = sum(a * np.sin(TAU * f * t + f) for f, a in ((50, .5), (100, 1), (150, .4), (200, .35), (300, .2), (410, .08)))
    return place(stack((0, 0, hum * wander(rng, n, 6, 1.5)), (-10, 0, band(rng, n, 420, .8, 2048))), pan, .3)


def funfair(rng, dur=2.4, pan=0):
    """A fair behind the hill: a small organ of tin pipes plays two bars of a round dance, out of tune, the wind takes half of it away."""
    y = [(-60, 0, np.zeros(samples(dur + .3)) + 1e-9)]
    tune = (('A#4', 'D5', 'F5'), ('F4', 'D5', 'F5'), ('A#4', 'D5', 'G5'), ('F4', 'C5', 'F5'), ('D#4', 'C5', 'D#5'), ('F4', 'A#4', 'D5'))
    beat = .19
    for i in range(int(dur / beat)):
        chord = tune[i // 3 % len(tune)]
        for note in ((chord[0],) if i % 3 == 0 else chord[1:]):
            n = samples(beat * (1.0 if i % 3 == 0 else .7))
            t = np.arange(n) / SR
            f = hz(note) * rng.uniform(.994, 1.006)
            v = np.minimum(1, t / .015) * np.minimum(1, (n - np.arange(n)) / samples(.03))
            y.append((-3 * (i % 3 > 0), i * beat, sum(a * np.sin(TAU * k * f * t + k) for k, a in ((1, 1), (2, .4), (3, .35), (4, .1), (5, .12))) * v))
    x = stack(*y)
    return place(x * wander(rng, len(x), 2.2, 6), pan, .4)


def spread_butter(rng, dur=.34, pan=0):
    """A knife goes over toast: steel on crust, two strokes, soft in the middle."""
    n = samples(dur)
    v = np.abs(np.sin(TAU / dur * np.arange(n) / SR)) ** .7
    return place(stack((0, 0, grains(rng, n, 1500 * v, 1100, 5200, .0009, .9)), (-4, 0, band(rng, n, 1900, .7, 512) * v), (-13, 0, struck(rng, 'metal', 2100, .4, .12))), pan)
