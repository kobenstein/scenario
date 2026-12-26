"""Recipes for chapter 6 (9:55 to 11:55): the paper nobody could talk about, the machines that build machines."""
from klang import *


def poster_peels(rng):
    """A poster as high as a house comes off its wall: the glue lets go in jerks, then the whole sheet sags."""
    n = size(.40)
    v = line(n, (0, .2), (.12, .8), (.28, 1), (.40, 0))
    glue = layers((0, 0, flicks(rng, n, 1500 * v, 1700, 8000, .0005, 1.0) * v), (-2, 0, through(slips(rng, n, 90 + 170 * v, .35, .8) * v, body(rng, 'paper', 300, 1.4))[:n]))
    return hall(rng, layers((0, 0, put(glue, (.1, .3))), (-1, .10, put(sheet(rng, .46, .20, 3.0, .7, -1), .15))), 'big hall')


def passport_lands(rng):
    """A passport comes flying in from the left, slaps onto the kitchen table and slides a hand's breadth."""
    flutter = through(patter(rng, size(.17), 95, .5) * move(size(.17), .10), body(rng, 'book', 260, 1))
    slap = layers((0, 0, strike(rng, 'book', 165, .003, 1.4, -5)), (-2, .001, strike(rng, 'board', 128, .005, 1.1, -14)), (-7, .028, strike(rng, 'book', 240, .002, 1, -7)))
    slide = drag(rng, .13, .02, 'board', 260, 1200, 2400)
    return hall(rng, layers((-7, 0, put(flutter, (-.95, -.65))), (0, .175, put(slap, -.62)), (-9, .19, put(slide, (-.62, -.52)))), 'small room', 3)


def pen_cap(rng):
    """He has not signed. The cap goes back on the pen, it is a giant pen, and it clicks shut; then the sleeves draw back over the paper."""
    click = layers((0, 0, strike(rng, 'plastic', 620, .0005, 1.4, -5)), (-2, .0125, strike(rng, 'latch', 1150, .0003, 1, -6)), (-3, .013, strike(rng, 'box', 210, .0022, 1, -11)), (-14, .062, strike(rng, 'plastic', 700, .0008, 1, -8)))
    sleeves = fabric(rng, .50, .18, 1.0, .6)
    return hall(rng, layers((0, .01, put(click, .02)), (-13, .11, put(sleeves, (-.3, .3)))), 'night office', 5)


def band_tears(rng):
    """The paper band across the door rips; both ends swing down and tap against the frame."""
    ends = layers((0, 0, put(sheet(rng, .24, .07, 1.0, .7, -3), -.5)), (-3, .05, put(sheet(rng, .24, .08, 1.0, .7, -3), .6)), (-6, .19, put(strike(rng, 'card', 240, .002, 1, -9), -.5)))
    return hall(rng, layers((0, 0, put(tear(rng, .12, 430), (-.4, .4))), (-3, .09, ends)), 'small room', 3)


def fog_bridge(rng):
    """The bridge only goes as far as he walks: with every second step another block of stone sets itself under his foot. Wind pushes the fog over the edge."""
    def block(weight):
        return layers((0, 0, step(rng, 'floor', weight)), (-1, .006, strike(rng, 'stone', 172 * weight, .0035, .6, -12, 3)), (-9, .028, strike(rng, 'stone', 246, .002, .5, -8)), (-13, .012, patter(rng, size(.12), 900 * fade(size(.12), .04), .8)))
    wind = breeze(rng, 1.05, .6, 300) * line(size(1.05), (0, 0), (.16, .9), (.55, 1), (1.05, 0))[:, None]
    return layers((-4, 0, wind), (0, 0, hall(rng, layers((0, .152, put(block(1.0), .10)), (-1, .512, put(block(.93), .14))), 'valley', 4)))


def machines_build(rng):
    """One machine builds a bigger one: two wheels as high as mountains turn, tooth after tooth, the little screen between them goes dark."""
    n = size(.52)
    v = line(n, (0, .7), (.18, 1), (.40, .8), (.52, 0))
    wheel = lambda p, r, side: layers((0, 0, put(roll(rng, .52, v, 'iron', p, .5, 2, -14), side)), (-1, .02, put(ratchet(rng, .44, r, 'iron', 300, ('stone', 96), .0014), side)))
    off = layers((0, 0, strike(rng, 'latch', 880, .0005, .8, -6)), (-4, .002, noise(rng, size(.16), 2100, .6, .6) * fade(size(.16), .035)), (-6, 0, strike(rng, 'plastic', 260, .002, 1, -12)))
    return hall(rng, layers((0, 0, wheel(62, 15, -.6)), (-1, .01, wheel(74, 21, .65)), (-3, .385, put(off, .02))), 'golden hall', -6)


def iris_closes(rng):
    """The blades of a giant iris slide over each other and close."""
    n = size(.24)
    v = line(n, (0, .3), (.13, 1), (.24, .35))
    blades = through(patter(rng, n, 2600 * v, .8) * v, body(rng, 'steel', 640, .22))[:n]
    ticks_ = ratchet(rng, .22, ((0, 34), (1, 62)), 'steel', 1500, ('latch', 700))
    shut = layers((0, 0, strike(rng, 'steel', 940, .0005, .22, -6)), (-3, .001, strike(rng, 'iron', 210, .002, .4, -11)))
    return hall(rng, layers((-5, 0, put(blades, 0)), (-4, 0, put(ticks_, 0)), (0, .235, put(shut, 0))), 'stage', 2)


def revolving_doors(rng):
    """Three revolving doors turn and turn, brushes sweep over the floor at every quarter, sheets of paper are blown through."""
    def door(side, first, beat, count):
        sweep = lambda: layers((0, 0, noise(rng, size(.26), 1500 + 900 * move(size(.26), .12), .8, .8) * move(size(.26), .12) ** 1.4 * restless(rng, size(.26), 50, 3)), (-2, .0, gust(rng, .26, .12, 100, 420, .3)), (-6, .13, strike(rng, 'rubber', 120, .006, 1, -14)))
        return layers(*[(-1.5 * k, first + beat * k, put(sweep(), side)) for k in range(count)])
    papers = [(-3 - k, .10 + .27 * k, put(sheet(rng, .30, .12, .9, .6, -6), (p, q))) for k, (p, q) in enumerate(((-.5, -.2), (-.1, .3), (.2, .6), (-.6, -.3)))]
    axle = creak(rng, .60, 'iron', 260, ((0, 16), (.5, 25), (1, 14)), breath=-16)
    return hall(rng, layers((0, 0, door(-.62, .0, .37, 3)), (0, 0, door(0, .16, .37, 3)), (-1, 0, door(.65, .29, .37, 2)), (-3, 0, layers(*papers)), (-7, .1, put(axle, -.1))), 'big hall', 2)
