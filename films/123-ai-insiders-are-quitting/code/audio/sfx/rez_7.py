"""Recipes for chapter 7 (11:55 to 12:57): the man who went back in, the committee, what is under the cloth."""
from klang import *


def against_the_stream(rng):
    """Everybody comes out with a box, one has gone in. Then the front of a house folds out around the golden door, stands, and the street slides in beside it."""
    crowd = [(rng.normal(-3, 2.5), t, put(far(step(rng, 'floor', rng.uniform(.8, 1.2), rng.uniform(.2, .8)), 18), rng.uniform(-.75, .75))) for t in np.sort(rng.uniform(0, .62, 15))]
    boxes = scatter(rng, .6, 6, lambda r, u: strike(r, 'carton', r.uniform(110, 170), .005), spread=.6)
    front = layers((0, 0, sheet(rng, .38, .20, 2.6, .9, -3)), (-1, 0, gust(rng, .38, .21, 85, 520, .5)))
    stands = layers((0, 0, strike(rng, 'carton', 105, .006, 1.1, -13)), (-4, .002, strike(rng, 'board', 190, .003, .9, -12)))
    street = drag(rng, .27, .15, 'carton', 160, 1300, 1900)
    return hall(rng, layers((-3, 0, layers(*crowd)), (-12, 0, boxes), (-1, .05, put(front, (.05, -.35))), (0, .405, put(stands, -.3)), (-6, .47, put(street, (-.05, .6)))), 'golden hall', 1)


def turntable(rng):
    """Six hands turn the big wooden wheel of the table with the house on it: spokes creak, the pawl runs, the wheel stops. The house lifts off and is a cardboard box."""
    pawl = ratchet(rng, .40, ((0, 13), (.45, 27), (1, 11)), 'latch', 820, ('box', 150), .0006)
    n = size(.46)
    disc = roll(rng, .46, lambda k: move(k, .20), 'timber', 98, .5, 2, -16)
    return hall(rng, layers((0, 0, put(pawl, .05)), (-1, 0, put(disc, 0)), (-4, .06, put(creak(rng, .34, 'timber', 170, ((0, 19), (.5, 36), (1, 18))), -.1)), (-5, .34, put(strike(rng, 'box', 112, .005, 1, -14), 0)), (-5, .36, put(sheet(rng, .27, .13, 1.6, .9, -6), 0))), 'night office', 5)


def tv_on(rng):
    """An old studio monitor is switched on: a knob, the tube charges with a soft thump, a breath of static."""
    n = size(.34)
    knob = layers((0, 0, strike(rng, 'latch', 990, .0005, .9, -6)), (-4, .001, strike(rng, 'plastic', 310, .002, 1.1, -11)))
    tube = layers((0, 0, puff(rng, n, 105, .6, .9, .06, .010)), (-5, .01, noise(rng, n, 5200, .8, .7, 512) * fade(n, .07, .03) * restless(rng, n, 90, 4)), (-8, .02, flicks(rng, n, 420 * fade(n, .09, .01), 2500, 9000, .0003, 1.1)))
    return hall(rng, layers((0, .01, put(knob, 0)), (-1, .045, put(tube, 0))), 'night office', 0)


def signal_lever(rng):
    """The committee has its hand on the signal lever at the track: the catch gives, the lever goes over tooth by tooth, the wire runs off over its rollers to the left. The arm falls when the voice is back."""
    catch = layers((0, 0, strike(rng, 'latch', 980, .0005, 1, -7)), (-7, .012, strike(rng, 'steel', 1650, .0004, .12, -8)))
    lever = ratchet(rng, .30, ((0, 20), (.5, 34), (1, 26)), 'latch', 740, ('iron', 190), .0007)
    wire = through(patter(rng, size(.34), 420 * move(size(.34), .16), .8), body(rng, 'steel', 520, .16))
    return hall(rng, layers((-5, .015, put(catch, .30)), (0, .09, put(lever, .28)), (-8, .12, put(wire, (.25, -.3)))), 'open', 6)


def leaves_gust(rng):
    """A gust blows the empty pages of the logbook away, and in the air they turn into autumn leaves."""
    n = size(.70)
    v = move(n, .28)
    pages = layers(*[(rng.normal(0, 2), rng.uniform(0, .26), put(sheet(rng, .26, .10, rng.uniform(.7, 1.3), .6, -4), (p, p + .35))) for p in (-.8, -.5, -.2, .1, -.6)])
    leaves = np.stack([flicks(rng, n, 2600 * line(n, (0, 0), (.25, .5), (.42, 1), (.70, 0)), 1300, 6000, .0012, .9) for _ in 'LR'], axis=1)
    return hall(rng, layers((0, 0, pages), (-2, 0, put(gust(rng, .70, .28, 130, 900, .7), (-.5, .5), v)), (-2, .02, leaves * [.75, 1.2])), 'open', 3)


def pendulum_and_cloth(rng):
    """After the cut a dark hall: under a cloth something beats once a second. Then the cloth is pulled away and slides to the floor."""
    air = still(rng, 1.75, 110, -24) * line(size(1.75), (0, 0), (.05, 1), (1.45, 1), (1.75, 0))[:, None]
    works = shape(ticks(rng, [.12, .62, 1.12], 640, ('box', 120), .0012, .016), (300, 0), (2500, -5), (7000, -16))
    cloth = layers((0, 0, fabric(rng, .60, .22, 2.4, .35)), (-3, .04, gust(rng, .52, .22, 90, 480, .4)), (-8, .40, fabric(rng, .26, .06, 1.6, .5)))
    return layers((-13, 0, air), (0, 0, hall(rng, layers((-3, 0, put(works, 0)), (0, 1.03, put(cloth, 0))), 'golden hall', 3)))
