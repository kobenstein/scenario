"""Recipes for chapter 5 (8:28 to 9:55): is it only advertising?"""
from klang import *


def three_leave(rng):
    """Seen from high above: three people with boxes walk out of the door over the square, small steps on stone, far below us."""
    steps = [(rng.normal(0, 1.5), t, put(far(step(rng, 'floor', rng.uniform(.9, 1.1), .4), 28), p)) for t, p in ((.02, .1), (.11, -.1), (.21, .15), (.33, .08), (.42, -.12), (.50, .13))]
    return hall(rng, layers((0, 0, layers(*steps)), (-9, .05, put(far(scatter(rng, .35, 5, lambda r, u: strike(r, 'plastic', r.uniform(700, 1400), .0006, .8, -8), spread=.1)[:, 0], 28), 0))), 'street', 6)


def sold_sign(rng):
    """The sign SOLD comes off one of its hooks and swings down over the bidders: a nail gives, the board turns in the air."""
    nail = layers((0, 0, strike(rng, 'latch', 1250, .0004, .8, -6)), (-3, .001, strike(rng, 'board', 330, .0014, 1.1, -10)))
    swing = layers((0, 0, gust(rng, .34, .20, 120, 620, .5)), (-4, .01, creak(rng, .24, 'board', 280, ((0, 34), (.5, 61), (1, 40)), breath=-14)))
    return hall(rng, layers((0, .01, put(nail, -.38)), (-2, .05, put(swing, (-.35, -.15)))), 'stage', 2)


def gold_from_jar(rng):
    """Plates of gold leave the jar one after the other, fly in an arc over the park and are caught by the sign on the left."""
    plate = lambda r, p: layers((0, 0, strike(r, 'coin', p, .0002, .55, -7)), (-4, .0006, strike(r, 'glass', .43 * p, .0005, .3, -10)))
    leave = [(-2 * k, .015 + .052 * k + rng.uniform(0, .012), put(plate(rng, rng.uniform(2300, 3300)), -.05)) for k in range(5)]
    fly = [(-9, .06 + .07 * k, put(gust(rng, .28, .12, 500, 2400, .8), (-.05, -.5))) for k in range(4)]
    land = [(-1.5 * k, .30 + .115 * k + rng.uniform(0, .02), put(layers((0, 0, strike(rng, 'coin', rng.uniform(2000, 2900), .0003, .4, -6)), (-2, .0008, strike(rng, 'board', 420, .0014, 1, -12))), -.5)) for k in range(4)]
    return hall(rng, layers((0, 0, layers(*leave)), (-4, 0, layers(*fly)), (0, 0, layers(*land))), 'open', 6)


def umbrella_turns(rng):
    """The umbrella swings round until it fills the picture: taut cloth on eight ribs, a push of air, the ribs click."""
    swing = layers((0, 0, gust(rng, .40, .17, 95, 520, .5)), (-2, .02, fabric(rng, .30, .14, 1.3, .8)), (-5, .10, through(patter(rng, size(.12), 70, .8), body(rng, 'paper', 180, 1.6))))
    ribs = layers(*[(rng.normal(0, 2), t, put(strike(rng, 'steel', rng.uniform(1700, 2600), .0004, .10, -7), p)) for t, p in ((.09, -.3), (.125, .2), (.15, -.1), (.19, .4))])
    return hall(rng, layers((0, 0, put(swing, (.25, -.05), move(size(.4), .17))), (-9, 0, ribs)), 'open', 5)


def run_out(rng):
    """The others run for it: the last one is just going through the door under EXIT, all their steps fade away behind the wall."""
    last = [(-2.0 * k, .015 + .153 * k + rng.uniform(-.008, .008), put(far(step(rng, 'floor', .95, .3), 9 + 9 * k), .2)) for k in range(4)]
    others = [(-5 - 2.5 * k, .085 + .158 * k + rng.uniform(-.01, .01), put(far(step(rng, 'floor', 1.1, .3), 26 + 9 * k), .22)) for k in range(4)]
    return hall(rng, layers(*last, *others), 'night office', 4)


def balloon_leaks(rng):
    """The needle has found the balloon: it does not burst, it lets its air go with a thin wet flutter and goes limp."""
    n = size(.50)
    v = line(n, (0, 0), (.03, 1), (.22, .75), (.50, 0))
    lips = through(slips(rng, n, 210 * (.55 + .45 * v) * restless(rng, n, 16, 1.2), .16, .4) * v, body(rng, 'rubber', 330, 1.4))[:n]
    return hall(rng, layers((0, 0, put(noise(rng, n, 2600 * (.6 + .4 * v), .8, .8, 512) * v * restless(rng, n, 60, 3), -.25)), (-3, 0, put(lips, -.27)), (-10, 0, put(noise(rng, n, 420, .8, .8) * v, -.25))), 'small room')


def frosted_door(rng):
    """After the cut: the front door in the sun, shadows of leaves play on the wall. Behind the frosted glass somebody comes closer; his steps reach us through the door."""
    n = size(1.85)
    v = line(n, (0, 0), (.06, 1), (1.25, 1), (1.85, 0))
    leaves = around(lambda: flicks(rng, n, 240 * restless(rng, n, 1.7, 4), 1900, 6500, .0007, .9) * v)
    behind = lambda: shape(step(rng, 'floor', 1.0, .4), (100, 0), (400, -2), (1200, -12), (4000, -32), (12000, -60))
    steps = [(level, t, put(behind(), pan)) for level, t, pan in ((-6, .16, .12), (-3, .70, .06), (0, 1.22, 0))]
    return layers((-12, 0, breeze(rng, 1.85, .22) * v[:, None]), (-15, 0, leaves), (0, 0, hall(rng, layers(*steps), 'small room', 4)))
