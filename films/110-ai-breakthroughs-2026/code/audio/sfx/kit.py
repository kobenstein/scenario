"""Instruments that film 110 needed on top of synth.py and foley.py. Same rules: the first argument is a random generator, the result a 48 kHz stereo array, sample 0 is
the moment of contact or the start of a movement whose fastest point lies `peak` seconds later. Everything is computed, nothing is sampled.

Three of them belong to the story and come back through the whole film, always the same way:
  scan   the machine reads: a thin bright line that travels
  warm   gold, something is found or saved: a soft round tone
  rim    the open question, the scan: a wet finger on the rim of a glass
"""
import numpy as np

from foley import carry, on_path, pulses, rung, soft
from synth import SR, TAU, band, bell, burst, curve, drops, fall, grains, hz, modes, place, samples, stack, struck, wander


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


def pop(rng, pitch=700, hollow=.5, pan=0):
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
