"""Recipes for chapter 1 (1:32 to 2:28), two kinds of perfect. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def end_page_darkens(rng):
    """On the page that says THE END, tall as a gate, the dark castle comes through the paper: the big sheet works once and lies still."""
    return hall(rng, put(sheet(rng, .40, .20, 3.0, .35, -3), (-.45, -.2)), 'paper world', 2)


def cables_bloom(rng):
    """Black cables burst into blossom: one soft pop of paper petals after the other, then all of them."""
    pop = lambda r, u: layers((0, 0, strike(r, 'paper', r.uniform(260, 520), .003, 1.2, -6)), (-3, .004, puff(r, size(.05), r.uniform(1400, 3000), .8, .9, .013, .002)))
    return hall(rng, layers((0, 0, scatter(rng, .34, 17, pop, .8, .8, 2.5)), (-9, .04, put(sheet(rng, .36, .22, 1.2, .3, -8), 0))), 'paper world', 1)


def flourish_coils(rng):
    """The golden flourish under "happily ever after" leaves the page and coils round the castle: a broad nib in a hurry that ends as a rope being drawn tight."""
    n = size(.50)
    v = line(n, (0, 0), (.06, .8), (.30, 1), (.50, .1))
    nib = noise(rng, n, 2600 + 1300 * np.sin(np.linspace(0, 16, n)), .7, .7, 512) * v * (.6 + .4 * np.sin(np.linspace(0, 32, n)) ** 2) * restless(rng, n, 120, 3)
    rope = creak(rng, .34, 'reed', 420, ((0, 60), (.7, 150), (1, 170)))
    return hall(rng, layers((0, 0, put(nib, (-.5, .4))), (-3, .16, put(rope, (.4, -.2)))), 'paper world', 1)


def gold_thread_falls(rng):
    """The golden thread slips off the page, coils once on the floor and is the crest of a green sea that comes up behind it."""
    n = size(.40)
    v = line(n, (0, 0), (.24, .7), (.32, 1), (.40, 0))
    water = around(lambda: noise(rng, n, 420 + 500 * v, .9, 1.1) * v * restless(rng, n, 13, 3))
    falls = layers((0, 0, lace(rng, .22, .10, .5)), (-3, .13, strike(rng, 'reed', 420, .0025, .9, -9)), (-6, .19, strike(rng, 'reed', 510, .0022, .8, -9)))
    return hall(rng, layers((0, 0, put(falls, (.35, .5))), (-5, 0, water)), 'paper world', 1)


def cliffs_rise(rng):
    """Six letters of white rock push up through the water: stone grinds on stone, the sea runs off."""
    grind = drag(rng, .46, .22, 'stone', 150, 900, 1200)
    knocks = scatter(rng, .30, 5, lambda r, u: strike(r, 'stone', r.uniform(170, 330), .004, 1.3, -14), 1, .7, 2)
    return hall(rng, layers((0, 0, put(grind, (-.5, .5))), (-3, .04, knocks), (-4, .10, lapping(rng, .38, 9, 1.3))), 'valley', 0)


def waves_at_utopia(rng):
    """Small waves at the foot of the rocks, a boat's hull among them."""
    hull = strike(rng, 'box', 170, .006, 1, -20)
    return hall(rng, layers((0, 0, lapping(rng, .62, 6)), (-9, .25, put(hull, -.6))), 'valley', 1)


def ring_off_the_stake(rng):
    """A wooden ring lifts itself off its stake: it grates upwards along the wood, comes free with a knock and hangs in the air as a zero."""
    up = drag(rng, .26, .15, 'timber', 260, 1300, 1700)
    free = layers((0, 0, strike(rng, 'timber', 300, .0018, 1.4, -9)), (-4, .055, strike(rng, 'timber', 345, .0016, 1.2, -10)))
    return hall(rng, layers((-4, 0, put(up, 0)), (0, .25, put(free, .05))), 'open', 3)


def no_place_opens(rng):
    """In the O of NO PLACE a round hole goes open in the stone and grows."""
    n = size(.36)
    v = line(n, (0, 0), (.16, .7), (.30, 1), (.36, 0))
    stone = drag(rng, .36, .26, 'stone', 210, 1300, 1500, v)
    crumbs = scatter(rng, .28, 9, lambda r, u: strike(r, 'stone', r.uniform(700, 1700), .0008, .8, -8), 1, .5, 3)
    return hall(rng, layers((0, 0, put(stone, -.2)), (-6, .04, crumbs)), 'valley', 2)


def keys_swing(rng):
    """Seven brass keys on a ring, big as people, swing once and knock against each other."""
    knock = lambda r, u: layers((0, 0, strike(r, 'brass', r.uniform(780, 1900), .0005, .07, -7)), (-5, .001, strike(r, 'latch', r.uniform(1500, 2600), .0004, .4, -9)))
    return hall(rng, layers((0, .02, scatter(rng, .26, 8, knock, 1, .4, 3, 5)), (-7, 0, put(creak(rng, .22, 'iron', 330, ((0, 24), (1, 30))), -.3))), 'open', 3)


def ring_wakes(rng):
    """In the gap of the fence, seen from above, the ring of the machine comes on and sends its beams out."""
    return leuchten(rng, .44, 392, .12, .18, .6, .12)


def posts_shoot_up(rng):
    """The watchtower sinks away, a ring of posts as tall as trees shoots up round you: heavy trunks, one against the other."""
    post = lambda r, u: strike(r, 'timber', r.uniform(120, 215) * (1 + .3 * u), .0028, .9, -11)
    return hall(rng, layers((0, 0, put(post(rng, 0), -.4)), (-1, .035, scatter(rng, .11, 6, post, .9, .7, 2)), (-6, 0, put(gust(rng, .26, .08, 160, 900, .5), 0))), 'open', 1)


def dome_closes(rng):
    """The posts, smooth as mother-of-pearl by now, bend together over your head: they sweep up, slat after slat falls in, the last gap is shut."""
    slat = lambda r, u: layers((0, 0, strike(r, 'board', r.uniform(230, 300) * (1 + .9 * u), .0016, .8, -10)), (-5, .0005, strike(r, 'pane', r.uniform(900, 1300) * (1 + .4 * u), .0012, .6, -14)))
    shut = layers((0, 0, strike(rng, 'box', 118, .005, 1.2, -15)), (-2, .001, strike(rng, 'board', 330, .002, .9, -11)))
    return hall(rng, layers((-4, 0, put(gust(rng, .36, .22, 180, 1300, .5), 0)), (-3, .03, scatter(rng, .20, 9, slat, .7, .8, 2)), (0, .27, put(shut, 0))), 'corridor', 1)
