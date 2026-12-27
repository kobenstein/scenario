"""Recipes for chapter 4 (8:46 to 11:10): Monday at nine, a contract that is nearly perfect, and a boat that drives in circles for points."""
from klang import *


def monday_from_the_bottom(rng):
    """After the cut: Monday morning at the foot of a tower of glass. The city is awake, but far off; the wind goes round the edge of the front, and where the sun slides down floor by floor a pane ticks."""
    dur = 1.32
    n = size(dur)
    on = line(n, (0, 0), (.18, 1), (.96, 1), (dur, 0))
    city = around(lambda: layers((0, 0, noise(rng, n, 150, .8, 1.1, 8192) * restless(rng, n, 1.2, 2)), (-12, 0, noise(rng, n, 520, .8, 1.1, 4096) * restless(rng, n, 2, 3))), .3)[:n] * on[:, None]
    edge = around(lambda: gust(rng, 1.15, .55, 190, 560, .12, 4), .35)
    pane_ = lambda p: layers((0, 0, strike(rng, 'pane', p, .0006, .9, -9)), (-5, .0008, strike(rng, 'steel', .55 * p, .0008, .05, -13)), (-7, .024, strike(rng, 'pane', 1.13 * p, .0005, .7, -9)))
    heat = layers(*[(-2 * k, t, put(far(pane_(p), 14), s)) for k, (t, p, s) in enumerate(((.26, 700, .0), (.62, 610, .10), (.97, 540, -.06)))])
    return hall(rng, layers((-6, 0, city), (-9, .05, edge), (0, 0, heat)), 'street', 6)


def coin_in_the_fist(rng):
    """They pay you: the sun has slid into your hand as a coin, the fingers close over it, gold knocks once against a ring and is gone."""
    skin = layers((0, 0, fabric(rng, .20, .09, .6, .3)), (-4, .10, strike(rng, 'rubber', 178, .008, 1.1, -15)))
    knock = layers((0, 0, strike(rng, 'coin', 2350, .0004, .20, -9)), (-7, .031, strike(rng, 'coin', 2410, .0004, .10, -10)))
    shut = shape(knock, (400, 0), (1500, -2), (5000, -7), (12000, -14))
    return hall(rng, layers((-5, 0, put(skin, 0)), (0, .075, put(shut, .04))), 'street', 2)


def mark_under_the_contract(rng):
    """Good work, too: under the finished contract the machine sets its checkmark, small, on the smooth paper of a clean copy."""
    return hall(rng, put(haken(rng, .8, .1), .22), 'night office', 2)


def empty_box_on_the_pane(rng):
    """You wonder what you are for: your finger closes a box on the fogged window, skin squeaks on wet glass, drops run down from it. It stays empty."""
    n = size(.115)
    v = line(n, (0, .5), (.05, 1), (.115, 0))
    cry = through(slips(rng, n, 470 + 330 * v, .05, .25) * v, body(rng, 'pane', 890, .8))[:n]
    wet = noise(rng, n, 1500 + 900 * v, .9, .9, 512) * v ** 1.3 * restless(rng, n, 50, 3)
    runs = layers((0, 0, drop(rng, 980, .7, .7)), (-3, .115, drop(rng, 1130, .7, .6)), (-5, .235, drop(rng, 870, .7, .7)))
    return hall(rng, layers((0, 0, put(layers((0, 0, wet), (-3, 0, cry)), .30)), (-8, .112, put(fingertip(rng, 'glass', .004), .30)), (-9, .19, put(runs, .32))), 'night office', 2)


def pane_after_pane(rng):
    """Forty panes, forty jobs, and it tries one after the other: a knock on glass, dull, dull, dull, and only one of them rings."""
    dull = lambda k: layers((0, 0, strike(rng, 'pane', 560 + 35 * k, .0017, .55, -10)), (-6, 0, strike(rng, 'timber', 310, .003, .5, -16)))
    good = layers((0, 0, strike(rng, 'glass', 1180, .0009, .26, -9)), (-5, 0, strike(rng, 'pane', 620, .0015, .8, -11)))
    return hall(rng, layers(*[(-5 + .6 * k, .012 + .076 * k, put(dull(k), .55 - .17 * k)) for k in range(4)], (0, .325, put(good, -.12))), 'street', 4)


def lunch_in_its_paper(rng):
    """Everything somebody could check by lunch: your sandwich in greaseproof paper is laid across the middle of the list, the paper goes on opening by itself."""
    lay = layers((0, 0, strike(rng, 'card', 128, .009, 1.1, -16)), (-3, 0, sheet(rng, .15, .04, .6, 1.0, -14)))
    n = size(.34)
    v = line(n, (0, .5), (.08, 1), (.20, .35), (.34, 0))
    settle = layers((0, 0, flicks(rng, n, 230 * v, 1700, 7200, .0008, 1.2)), (-6, 0, through(patter(rng, n, 60 * v, 1), body(rng, 'paper', 420, 1.1))[:n]))
    return hall(rng, layers((0, 0, put(lay, .22)), (-4, .08, put(settle, .24))), 'night office', 2)


def hairline_crack(rng):
    """Almost every detail right. Almost: a crack as fine as a hair runs through the engraved glass, jumps, branches off, and it is quiet again."""
    jumps = []
    for t, f, l in ((.0, 2350, 0), (.031, 3100, -7), (.052, 2700, -4), (.083, 3600, -9), (.112, 2900, -5), (.171, 3900, -11)):
        jumps.append((l, t, put(layers((0, 0, strike(rng, 'pane', f, .00012, .9, -3)), (-5, .0004, strike(rng, 'glass', .62 * f, .0003, .22, -9))), rng.uniform(-.1, .2))))
    n = size(.24)
    v = line(n, (0, .6), (.03, 1), (.12, .5), (.24, 0))
    splinter = flicks(rng, n, 900 * v ** 2, 3200, 9500, .0003, 1.2) * v
    plate = strike(rng, 'pane', 330, .0009, 1.3, -14)
    return hall(rng, layers((0, 0, layers(*jumps)), (-9, .004, put(splinter, (-.05, .15))), (-6, .001, put(plate, 0))), 'corridor', 4)


def coin_on_the_key_ring(rng):
    """The car keys in your hand again, only this time a gold coin hangs on the ring and knocks against them."""
    key = lambda: layers((0, 0, strike(rng, 'steel', rng.uniform(2400, 3900), .0003, .05, -7)), (-5, .001, strike(rng, 'plastic', rng.uniform(720, 980), .0011, .6, -12)))
    coin = lambda: strike(rng, 'coin', 1980 * rng.uniform(.98, 1.02), .0005, .30, -10)
    return hall(rng, layers((-3, 0, put(key(), .30)), (0, .042, put(coin(), .33)), (-6, .105, put(key(), .28)), (-7, .235, put(key(), .30)), (-5, .272, put(coin(), .33)), (-13, .38, put(key(), .3))), 'corridor', 2)


def stick_in_wet_concrete(rng):
    """The contract is written into fresh concrete with a stick: a wet, sandy, slow stroke, the last one of the sentence. Quiet, somebody is speaking to you."""
    n = size(.30)
    v = line(n, (0, .5), (.07, 1), (.15, .15), (.21, .8), (.30, 0))
    sand = layers((0, 0, noise(rng, n, 820 + 420 * v, .9, 1.0, 1024) * v ** 1.2 * restless(rng, n, 30, 3)), (-3, 0, flicks(rng, n, 1300 * v, 700, 3200, .0016, .9) * v), (-8, .24, puff(rng, size(.05), 380, .8, .9, .012, .002)))
    return hall(rng, put(sand, (.15, .30)), 'open', 1)


def ceiling_of_paper(rng):
    """What a whole floor used to write: sheet after sheet streams over the heads of the many to one single pen."""
    out = []
    for k, t in enumerate((0, .06, .105, .165, .21, .27, .315)):
        out.append((rng.normal(-1, 1.5), t, put(far(sheet(rng, rng.uniform(.16, .24), rng.uniform(.06, .1), rng.uniform(1, 1.7), rng.uniform(.3, .8), -8), rng.uniform(5, 40)), (rng.uniform(-.8, -.2), rng.uniform(.1, .7)))))
    n = size(.52)
    v = line(n, (0, 0), (.16, 1), (.36, .9), (.52, 0))
    stream = around(lambda: noise(rng, n, 640, .9, 1.0, 1024) * v * restless(rng, n, 17, 4), .4)
    return hall(rng, layers((0, 0, layers(*out)), (-7, 0, stream)), 'big hall', 3)


def floor_is_tipped(rng):
    """Somebody tips the whole floor over a waste paper basket: crumpled sheets slide down the board and drop into the wire."""
    n = size(.42)
    v = line(n, (0, .4), (.12, 1), (.30, .7), (.42, 0))
    slide = layers((0, 0, noise(rng, n, 1300 + 600 * v, .9, .9, 1024) * v ** 1.3 * restless(rng, n, 24, 4)), (-4, 0, through(patter(rng, n, 420 * v, .9), body(rng, 'board', 150, .9))[:n]))
    ball = lambda r, u: layers((0, 0, flicks(r, size(.05), 1300 * fade(size(.05), .016, .001), 1200, 6000, .0008, 1.0)), (-3, 0, strike(r, 'paper', r.uniform(230, 420), .004, 1.2, -10)), (-9, .002, strike(r, 'steel', r.uniform(700, 1250), .0010, .04, -13)))
    return hall(rng, layers((-4, 0, put(slide, (.3, -.35))), (0, .03, scatter(rng, .36, 8, ball, .9, .12, 2.5, 3) * [1.0, .55])), 'big hall', 1)


def engine(rng, n, rate, open_, load):
    """An old outboard motor: single explosions through a wet pipe, a clatter of valves on top. rate per second, open_ 0..1 how bright, load its level."""
    bang = slips(rng, n, rate, .07, .22) * load
    pipe = through(np.convolve(bang, np.hanning(int(150 - 90 * open_))[1:-1], 'same'), body(rng, 'iron', 118, .10, 18))[:n]
    return layers((0, 0, pipe), (-6 + 4 * open_, 0, through(bang, body(rng, 'plastic', 520, .5))[:n]), (-10, 0, noise(rng, n, 460, .9, 1.0, 1024) * load * (.4 + .6 * np.minimum(1, np.convolve(bang, np.hanning(900), 'same')))))


def lapping(rng, dur, rate=5, big=1.0):
    """Small waves against wood: water that swells, gurgles and falls back."""
    n = size(dur)
    v = np.clip(restless(rng, n, rate, 6), 0, 2.5) / 2.5
    gurgle = scatter(rng, max(.05, dur - .26), int(9 * dur + 2), lambda r, u: drop(r, r.uniform(330, 720) / big, .4, r.uniform(.7, 1.1)), 1, .6, 3)
    v *= line(n, (0, 0), (.09, 1), (dur - .16, 1), (dur, 0))
    return layers((0, 0, around(lambda: noise(rng, n, 620 / big, .9, 1.1, 1024) * v * restless(rng, n, 12, 3), .4)), (-7, .04, gurgle))


def boats_at_the_start(rng):
    """The camera dives into the game, four boats lie at the line: motors idle, water laps against the hulls."""
    n = size(.56)
    v = line(n, (0, 0), (.12, .7), (.38, 1), (.56, 0))
    motors = layers((0, 0, put(engine(rng, n, 27, .2, v), -.30)), (-4, 0, put(engine(rng, n, 23, .1, v), -.05)))
    return hall(rng, layers((0, 0, motors), (-3, 0, lapping(rng, .50, 6))), 'open', 3)


def round_and_round(rng):
    """It has found its lagoon and drives in circles: one motor, now near and bright, now turned away, and its own wake again and again."""
    n = size(.60)
    near = line(n, (0, .35), (.13, 1), (.30, .35), (.45, .95), (.60, .1))
    v = near * line(n, (0, 0), (.05, 1), (.48, 1), (.60, 0))
    motor = put(engine(rng, n, 44 + 7 * near, .6, v), (-.55, .55), None)
    wake = around(lambda: noise(rng, n, 760 + 520 * near, .9, 1.0, 1024) * v ** 1.2 * restless(rng, n, 22, 3), .4)
    return hall(rng, layers((0, 0, motor), (-3, 0, wake)), 'open', 4)


def on_fire_and_going(rng):
    """The boat is on fire and still collects points: flames flap in its own wind, wood cracks, the motor misses and goes on."""
    n = size(.48)
    v = line(n, (0, .2), (.08, 1), (.34, .9), (.48, 0))
    flap = np.clip(restless(rng, n, 13, 6), 0, 3) / 2
    flames = around(lambda: layers((0, 0, noise(rng, n, 230 + 190 * flap, .9, 1.1, 2048) * flap * v), (-6, 0, noise(rng, n, 1500, 1.0, 1.0, 1024) * flap ** 1.6 * v)), .4)
    crack = scatter(rng, .40, 13, lambda r, u: strike(r, 'timber', r.uniform(620, 1900), .0004, .5, -5), 1, .4, 4)
    miss = v * np.where((np.arange(n) / SR > .20) & (np.arange(n) / SR < .27), .12, 1)
    return hall(rng, layers((0, 0, flames), (-4, .01, crack), (-4, 0, put(engine(rng, n, 36, .5, miss), .25))), 'open', 3)


def only_the_raincoat(rng):
    """The lamp is on and it was only your raincoat: the little chain of the switch swings against the foot of the lamp, slower and slower."""
    tick = lambda p: layers((0, 0, strike(rng, 'brass', p, .0004, .12, -8)), (-3, .0005, strike(rng, 'clay', .55 * p, .0010, .5, -11)))
    beads = chain(rng, .07, 130, 3300, .8, -18)
    return hall(rng, layers((-6, 0, put(beads, -.62)), (0, .055, put(tick(2250), -.62)), (-5, .185, put(tick(2310), -.62)), (-10, .33, put(tick(2280), -.62))), 'small room', 4)


def boat_on_the_night_shift(rng):
    """THE PICTURE THAT STAYS: a hospital corridor at night, and in the circle of light on the floor the small boat drives its rounds. Its motor, its water, long walls, and nobody comes."""
    n = size(1.18)
    t = np.arange(n) / SR
    turn = .5 + .5 * np.sin(TAU * (t / .98 - .12))
    v = (.45 + .55 * turn) * line(n, (0, 0), (.12, 1), (.86, 1), (1.18, 0))
    motor = put(engine(rng, n, 31 + 4 * turn, .25, v), 0)
    pan = .5 * np.sin(TAU * (t / .98 + .12))
    motor = motor[:n] * np.stack([np.sqrt(.5 * (1 - pan)), np.sqrt(.5 * (1 + pan))], axis=1)
    water = shape(lapping(rng, 1.05, 5, .8), (100, 0), (3000, 0), (9000, -5))
    room = still(rng, 1.18, 120, -18) * line(n, (0, 0), (.15, 1), (.9, 1), (1.18, 0))[:, None]
    lamp = buzz(rng, n, 100, 1300, 1.0, -20) * line(n, (0, 0), (.1, 1), (.9, .8), (1.18, 0))
    return hall(rng, layers((0, 0, motor), (-5, .03, water), (-7, 0, room), (-17, 0, put(lamp, .3))), 'corridor', 7)
