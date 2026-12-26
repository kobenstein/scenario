"""Recipes for the opening (0:00 to 1:17). Each function is one moment; second 0 is the `at` of its cue in cues.json."""
from klang import *


def golden_door(rng):
    """A door as tall as a house is already swinging: its hinge groans under the weight, the leaf pushes the air of the hall, light comes with it."""
    groan = creak(rng, .80, 'timber', 96, ((0, 30), (.45, 58), (1, 34)), breath=-13)
    hinge = creak(rng, .62, 'iron', 240, ((0, 24), (.5, 47), (1, 30)), breath=-18)
    leaf = gust(rng, 1.1, .38, 85, 420, .45)
    return hall(rng, layers((0, 0, put(leaf, (-.2, .2))), (-2, 0, put(groan, -.12)), (-7, .03, put(hinge, .1))), 'golden hall', 2)


def last_step(rng):
    """He takes the last step out of the door and stands; pens and a mug knock in the box in his arms."""
    pens = scatter(rng, .10, 5, lambda r, u: strike(r, 'plastic', r.uniform(700, 1500), .0005, 1, -6), spread=.12)
    return hall(rng, layers((0, 0, put(step(rng), 0)), (-9, .012, pens), (-10, .004, put(strike(rng, 'carton', 130, .005), .05))), 'golden hall', 3)


def last_keys(rng):
    """The last two keys of the chat are struck, then both windows swing round."""
    key = lambda p: layers((0, 0, strike(rng, 'plastic', p, .0009, 1, -5)), (-4, .001, strike(rng, 'card', 210, .003)), (-9, .062, strike(rng, 'plastic', 1.25 * p, .0006, .8, -5)))
    swing = layers((0, 0, gust(rng, .40, .20, 210, 1000, .5)), (-6, .02, sheet(rng, .34, .17, 1.8, .3, -4)))
    return hall(rng, layers((0, 0, put(key(950), -.22)), (1.5, .068, put(key(820), .18)), (-1, .25, put(swing, (-.35, .35)))), 'night office')


def chain_on_jar(rng):
    """The jar with the gold comes close: the chain around it drops against the glass, the padlock swings and knocks."""
    links = chain(rng, .34, lambda n: line(n, (0, 70), (.12, 52), (.34, 5)), 2300, 1.1, -7)
    lock = layers((0, 0, strike(rng, 'iron', 640, .0006, .30, -8)), (-3, 0, strike(rng, 'glass', 880, .0009, .22, -12)), (-6, .055, strike(rng, 'iron', 700, .0005, .25, -8)))
    return hall(rng, layers((0, 0, put(links, (.40, .52))), (1, .15, put(lock, .5))), 'night office')


def box_on_bench(rng):
    """The cardboard box is set down on the park bench: a dull bottom, two slats that give, the things inside slide after."""
    box = layers((0, 0, strike(rng, 'carton', 88, .009, 1.2, -13)), (-3, .002, strike(rng, 'board', 165, .005, 1, -14)), (-7, .031, strike(rng, 'board', 190, .004, 1, -14)))
    inside = scatter(rng, .16, 9, lambda r, u: strike(r, *[('plastic', r.uniform(600, 1300), .0006), ('clay', 900, .0006), ('card', 260, .003)][r.integers(3)], .8, -7), spread=.15, falling=7)
    rustle = sheet(rng, .22, .05, 1.2, .8, -9)
    return hall(rng, layers((0, 0, put(box, -.38)), (-8, .012, inside * [1.15, .8]), (-10, 0, put(rustle, -.38))), 'open')


def ruler_stands(rng):
    """The ruler of the years shoots up from below and stops dead in the frame; it is wood, and it trembles once."""
    n = size(.20)
    run = drag(rng, .20, .13, 'board', 430, 1600, 3600)
    stop = layers((0, 0, strike(rng, 'board', 410, .0007, 1.2, -6)), (-6, .034, strike(rng, 'board', 440, .0008, 1, -6)), (-12, .060, strike(rng, 'board', 430, .0009, 1, -8)))
    return hall(rng, layers((-9, 0, put(run)), (0, n / SR - .012, put(stop))), 'paper world')


def ruler_bends(rng):
    """The same ruler bends: the fibres creak faster the further it goes."""
    return hall(rng, put(creak(rng, .30, 'board', 310, ((0, 26), (.6, 62), (1, 80)), lambda n: line(n, (0, .25), (.17, 1), (.25, .7), (.30, 0)), -13)), 'paper world')


def scale_chains(rng):
    """The scale sways with you and the monkey in its pans: thin chains tighten on both sides, a pan of brass hums a little."""
    side = lambda p: put(layers((0, 0, chain(rng, .30, 44, 3300, .7, -9)), (-7, .05, strike(rng, 'brass', 430, .003, .25, -14))), p)
    return hall(rng, layers((0, 0, side(-.55)), (-2, .06, side(.6)), (-6, .01, put(creak(rng, .28, 'brass', 700, ((0, 22), (1, 30))), 0))), 'stage')


def giant_boot(rng):
    """A boot as big as a house swings past in front of us, from left to right: air, leather, weight."""
    air = gust(rng, .72, .30, 48, 260, .30, 2)
    v = move(size(.72), .30)
    leather = creak(rng, .52, 'rubber', 210, ((0, 35), (.5, 72), (1, 40)), breath=-9)
    return hall(rng, layers((0, 0, put(air, (-.6, .7), v)), (-5, .02, put(leather, (-.5, .6))), (-6, 0, put(gust(rng, .60, .30, 300, 1500, .7), (-.6, .7), v[:size(.6)]))), 'valley')


def paper_roll(rng):
    """A roll of paper as wide as the hall runs down and unrolls: a hollow drum, the sheet peeling off it."""
    drum = roll(rng, .46, lambda n: line(n, (0, .25), (.16, 1), (.46, .25)), 'carton', 105, .7, 2.6, -16)
    return hall(rng, layers((0, 0, put(sheet(rng, .46, .15, 2.6, .8, -3), (-.1, .1))), (-1, 0, put(drum, 0))), 'big hall')


def giant_pen(rng):
    """The thought page: somebody we cannot see writes, a pen as tall as a house; three people stand in front of the sheet. Two groups of letters, as they appear."""
    first = [(.0, .10, .8), (.115, .09, .9), (.225, .13, 1)]
    second = [(.52, .10, .8), (.64, .13, 1), (.79, .09, .8), (.90, .15, 1), (1.07, .10, .7), (1.18, .10, .8)]
    pen = writing(rng, first + second, 'nib', 2.2)
    drum = shape(pen, (60, 8), (160, 4), (320, -6), (900, -24))      # the hanging sheet booms along
    return hall(rng, layers((0, 0, put(pen, (-.25, .3))), (-6, .006, put(drum, 0))), 'golden hall', 3)
