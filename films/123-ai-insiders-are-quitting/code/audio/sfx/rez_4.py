"""Recipes for chapter 4 (6:42 to 8:28): why they stay, the man without a plan."""
from klang import *


def stage_lift(rng):
    """A small platform with one man on it is let down under the big word BRAKE: a winch, two chains, planks that give."""
    n = size(.72)
    v = line(n, (0, 0), (.10, .8), (.50, 1), (.64, .5), (.72, 0))
    winch = ratchet(rng, .62, ((0, 17), (.4, 27), (1, 20)), 'latch', 900, ('iron', 170), .0006)
    motor = through(slips(rng, n, 84 * (.6 + .4 * v), .05, .2) * v, body(rng, 'iron', 126, .25))[:n]
    return hall(rng, layers((-1, 0, put(winch, -.05)), (-1, 0, put(motor, -.05)), (-5, .10, put(creak(rng, .45, 'timber', 145, ((0, 20), (.5, 34), (1, 22))), -.05)), (-9, 0, put(chain(rng, .6, 26, 1700, 1.4), -.1))), 'stage', 2)


def night_porch(rng):
    """He sits very still on the porch, money and heart hung around him: crickets behind the house, once the chair creaks."""
    night = crickets(rng, 1.0, 6) * line(size(1.0), (0, 0), (.08, 1), (.55, 1), (1.0, 0))[:, None]
    chair = creak(rng, .30, 'timber', 190, ((0, 15), (.5, 29), (1, 17)), breath=-14)
    return layers((-3, 0, night), (-8, 0, breeze(rng, 1.0, .2) * line(size(1.0), (0, 0), (.1, 1), (.6, 1), (1.0, 0))[:, None]), (0, .16, hall(rng, put(chair, 0), 'open')))


def chain_falls(rng):
    """The ring at his chair snaps open and the chain slides to the floor."""
    snap = layers((0, 0, strike(rng, 'latch', 1350, .0003, .9, -6)), (-3, .001, strike(rng, 'iron', 560, .0007, .3, -9)))
    fall = chain(rng, .34, lambda n: line(n, (0, 12), (.10, 95), (.20, 120), (.34, 4)), 1750, 1.3, -6)
    floor = scatter(rng, .20, 6, lambda r, u: strike(r, 'board', r.uniform(130, 190), .003, 1, -14), spread=.15)
    return hall(rng, layers((-2, .02, put(snap, 0)), (0, .10, put(fall, (0, .08))), (-5, .16, floor)), 'open', 6)


def beam_rocks(rng):
    """His answer lies on the long arm: the beam swings back over its block, once more a little, and is at rest."""
    back = creak(rng, .25, 'timber', 112, ((0, 14), (.5, 34), (1, 16)), breath=-13)
    again = creak(rng, .19, 'timber', 120, ((0, 11), (.5, 22), (1, 10)), breath=-14)
    grain = creak(rng, .20, 'board', 230, ((0, 21), (.5, 40), (1, 22)), breath=-15)
    return hall(rng, layers((0, .01, put(back, (.25, .05))), (-4, .04, put(grain, .05)), (-4, .225, put(strike(rng, 'timber', 96, .006, 1, -14), 0)), (-6, .27, put(again, (.05, .2)))), 'street', 3)


def out_of_the_door(rng):
    """He walks out through the golden door into the night: two steps in the hall, in front of him open air."""
    night = breeze(rng, .75, .3, 330) * line(size(.75), (0, 0), (.25, 1), (.45, .9), (.75, 0))[:, None]
    return layers((0, 0, hall(rng, layers((0, .015, put(step(rng), 0)), (-3, .375, put(step(rng, weight=.9), 0)), (-13, .02, put(strike(rng, 'carton', 140, .005), .04))), 'golden hall', 4)), (-9, 0, night))


def edges_come_off(rng):
    """The golden edges of four empty drawers come off and slide out over the wood: they will be the sleepers of a track."""
    bar = lambda p: layers((0, 0, strike(rng, 'board', p, .0014, 1.1, -9)), (-4, .001, strike(rng, 'box', .42 * p, .004, 1.2, -14)))
    loose = [(-1.4 * k, .075 + .047 * k, put(bar(p), pan)) for k, (p, pan) in enumerate(((300, 0), (345, -.15), (395, .15), (450, 0)))]
    slide = drag(rng, .46, .35, 'board', 210, 1500, 1700)
    return hall(rng, layers((0, 0, layers(*loose)), (-2, .06, put(slide, 0)), (-8, .06, put(gust(rng, .44, .34, 90, 420, .4), 0))), 'big hall', 2)


def plank_breaks(rng):
    """The scaffold with THE PLAN on it ends in the dark; the last plank has snapped, splinters rain down."""
    snap = layers((0, 0, strike(rng, 'board', 260, .0005, .9, -2)), (-2, .004, flicks(rng, size(.10), 900 * fade(size(.10), .03), 700, 6000, .0011, 1.3)))
    splinters = scatter(rng, .34, 13, lambda r, u: strike(r, 'reed', r.uniform(700, 1900), .0004, 1, -7), .9, .6, 3, 9)
    return hall(rng, layers((0, .01, put(snap, 0)), (-5, .05, splinters), (-8, .02, put(creak(rng, .22, 'timber', 140, ((0, 44), (1, 18))), 0))), 'valley', 5)


def lantern_off_hook(rng):
    """A hand takes the lantern off its hook: wire over iron, the glass ticks, a small squeak of the handle."""
    return hall(rng, layers((0, .015, put(strike(rng, 'iron', 760, .0006, .5, -8), .45)), (-3, .065, put(strike(rng, 'pane', 1350, .0005, 1, -9), .45)), (-4, .02, put(creak(rng, .19, 'reed', 820, ((0, 40), (.6, 72), (1, 50)), breath=-15), .43)),
                            (-7, .13, put(strike(rng, 'iron', 830, .0005, .4, -8), .42)), (-9, .19, put(strike(rng, 'pane', 1500, .0005, .8, -9), .4))), 'open', 6)


def big_button(rng):
    """A finger presses the big button under the lantern: it gives, locks, and springs back when the finger lets go."""
    down = layers((0, 0, strike(rng, 'plastic', 210, .003, 1.4, -13)), (-3, .006, strike(rng, 'latch', 720, .0006, .9, -9)), (-4, .001, strike(rng, 'card', 92, .008, 1, -18)))
    up = layers((0, 0, strike(rng, 'latch', 980, .0005, .8, -8)), (-3, .002, strike(rng, 'plastic', 330, .002, 1.2, -12)))
    return hall(rng, layers((0, .01, put(down, .08)), (-4, .31, put(up, .08))), 'small room', 3)
