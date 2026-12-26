"""Recipes for chapter 1 (1:14 to 2:46): the page that thinks, the twelve hundred, the exam."""
from klang import *


def brick_wall(rng):
    """The written page becomes a wall: rows of bricks drop into their mortar, one after the other, the last ones lock."""
    brick = lambda r, u: layers((0, 0, strike(r, 'stone', r.uniform(520, 900), .0011, .8, -6)), (-4, .001, strike(r, 'stone', r.uniform(170, 240), .003, .8, -12)))
    wall = scatter(rng, .20, 13, brick, .8, .7, 3)
    grit = flicks(rng, size(.26), 900 * move(size(.26), .10), 1800, 7000, .0005, 1.0)
    return hall(rng, layers((0, 0, wall), (-10, 0, put(grit, .1))), 'street')


def back_door(rng):
    """A door that nobody should notice opens in the back of the wall: a latch let go with care, a dry hinge."""
    latch = layers((0, 0, strike(rng, 'latch', 1250, .0004, .7, -7)), (-3, .002, strike(rng, 'board', 240, .002, 1, -12)), (-6, .026, strike(rng, 'latch', 980, .0004, .6, -7)))
    hinge = creak(rng, .30, 'timber', 340, ((0, 48), (.4, 92), (.8, 118), (1, 84)), lambda n: line(n, (0, 0), (.05, .8), (.16, 1), (.27, .3), (.30, 0)), -15, .07)
    return hall(rng, layers((0, 0, put(latch, .02)), (-1, .045, put(hinge, .04)), (-9, .03, put(gust(rng, .4, .16, 120, 500, .4), 0))), 'street', 4)


def newspaper_page(rng):
    """A broad page of thin newsprint is turned."""
    return hall(rng, layers((0, 0, put(sheet(rng, .44, .17, 1.7, .45, -4), (.35, -.35))), (-6, .27, put(sheet(rng, .15, .05, 1.2, .8, -6), -.3))), 'paper world')


def letter_pressed(rng):
    """A capital I is stamped into the paper, so hard that the sheet bulges: lead, cardboard, the bed of the press."""
    press = layers((0, .006, strike(rng, 'card', 74, .011, 1.3, -16)), (-2, 0, strike(rng, 'iron', 150, .0022, .35, -9)), (-7, .004, strike(rng, 'board', 128, .005, 1, -14)))
    fibres = flicks(rng, size(.10), 1500 * move(size(.10), .018), 1100, 6500, .0007, 1.0)
    return hall(rng, layers((0, 0, put(press, -.45)), (-7, .002, put(fibres, -.45)), (-14, .11, put(sheet(rng, .16, .05, 1.2, .6), -.4))), 'paper world', 3)


def cloth_falls(rng):
    """A curtain drops over the page with the thoughts and swings out."""
    fall = fabric(rng, .46, .15, 1.8, .3)
    return hall(rng, layers((0, 0, put(fall, .15)), (-4, .10, put(puff(rng, size(.3), 190, .8, 1.0, .06, .012), .15)), (-11, 0, put(scatter_rings(rng), .12))), 'stage')


def scatter_rings(rng):
    """Curtain rings run along a rod."""
    n = size(.16)
    return chain(rng, .16, lambda k: line(k, (0, 90), (.08, 60), (.16, 10)), 2700, .7, -14)[:n + 2400]


def paper_road(rng):
    """The page swings out into a long road of paper that lies down in curves."""
    return hall(rng, layers((0, 0, put(sheet(rng, .52, .20, 3.0, .5, -1), (-.3, .25))), (-5, .16, put(fabric(rng, .36, .12, 2.2, .9), (0, .3)))), 'big hall')


def lamellae(rng):
    """A blind as wide as the room turns its slats to the other side, a wave of thin tin and card."""
    slat = lambda r, u: layers((0, 0, strike(r, 'card', r.uniform(420, 640), .0010, 1, -4)), (-4, .001, strike(r, 'latch', r.uniform(1500, 2300), .0003, .35, -8)))
    wave = [(rng.normal(0, 1.5), k * .0125 + rng.uniform(0, .004), put(slat(rng, 0), -.75 + 1.5 * k / 15)) for k in range(16)]
    return hall(rng, layers((0, .01, layers(*wave)), (-9, 0, put(gust(rng, .3, .11, 200, 800, .5), (-.6, .6)))), 'stage')


def job_done(rng):
    """On the roof of the word the job gets its check mark; the disc pushes off and is gone, straight up."""
    mark = writing(rng, [(.0, .024, .6), (.026, .042, 1)], 'marker')
    off = layers((0, 0, strike(rng, 'plastic', 330, .0016, 1.2, -9)), (-3, .001, strike(rng, 'card', 170, .004, 1, -14)))
    up = gust(rng, .38, .13, 190, 1500, .8)
    return hall(rng, layers((-2, 0, put(mark, .38)), (0, .075, put(off, .44)), (-3, .07, put(up, (.44, .36)))), 'stage', 2)


def flip_dots(rng):
    """Twelve hundred little discs flip over, a front that runs from left to right across the whole wall: a rain of tiny dry ticks, denser and denser."""
    n = size(.42)
    front, out = line(n, (0, .15), (.09, .8), (.19, 1), (.27, .7), (.36, .12), (.42, 0)), np.zeros((n + 4800, 2))
    kinds = [layers((0, 0, strike(rng, 'plastic', rng.uniform(1100, 2700), .00022, .8, -3)), (-5, .0005, strike(rng, 'latch', rng.uniform(2400, 4300), .00015, .3, -7))) for _ in range(12)]
    for i in np.flatnonzero(rng.random(n) < 1050 * front / SR):
        x = kinds[rng.integers(12)]
        out[i:i + len(x)] += (put(x, np.clip(-.8 + 1.5 * i / n + rng.normal(0, .16), -.95, .95)) / loud(x) * np.exp(.5 * rng.standard_normal()))[:len(out) - i]
    board = np.stack([noise(rng, n, 520, .9, .9, 2048) * front * restless(rng, n, 24, 3) for _ in 'LR'], axis=1)
    return hall(rng, layers((0, 0, out), (-9, 0, board)), 'stage', 1)


def classroom(rng):
    """A classroom before the exam, nobody says a word: the air of the room, the clock on the wall to the right, a chair that creaks under somebody."""
    clock = put(ticks(rng, [.12, .62, 1.12], 1700, ('box', 340)), .45)
    chair = creak(rng, .24, 'timber', 260, ((0, 22), (.5, 41), (1, 26)), breath=-15)
    room = still(rng, 1.95, 170, -18) * line(size(1.95), (0, 0), (.08, 1), (1.35, 1), (1.95, 0))[:, None]
    foot = drag(rng, .16, .06, 'board', 180, 900, 1500)
    return layers((-7, 0, room), (0, 0, hall(rng, layers((0, 0, clock), (-2, .74, put(chair, -.3)), (-6, .98, put(foot, -.35))), 'classroom', 3)))
