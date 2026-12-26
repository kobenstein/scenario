"""Recipes for chapter 3 (4:37 to 6:42): the page goes blank, the man who checks from outside."""
from klang import *


def dry_nib(rng):
    """The pen goes on writing, but there is no ink in it: it only presses the letters into the sheet."""
    pen = writing(rng, [(.0, .08, .8), (.10, .09, 1), (.205, .07, .8)], 'nib', 1.5)
    return hall(rng, layers((0, 0, put(shape(pen, (200, 2), (1000, 0), (5000, -5), (12000, -12)), (.3, .5))), (-8, .004, put(shape(pen, (80, 6), (240, 2), (700, -18)), .4))), 'paper world', 4)


def pencil_and_strip(rng):
    """The last figure of the sum, the line below it, and the first strip of the sheet is torn off."""
    write = writing(rng, [(.0, .09, .8), (.115, .09, 1), (.235, .15, 1)], 'pencil')
    strip = tear(rng, .19, 380)
    return hall(rng, layers((-3, 0, put(write, (.05, .25))), (0, .395, put(strip, (.2, .45))), (-9, .55, put(sheet(rng, .22, .06, 1.1, .5), .5))), 'paper world', 2)


def shelves(rng):
    """Rows of shelves full of paper rolls come in from both sides on iron wheels and stop with a knock."""
    side = lambda p: layers((0, 0, put(roll(rng, .34, lambda n: line(n, (0, .2), (.13, 1), (.26, .7), (.34, 0)), 'timber', 118, .5, 7, -12), (p, .7 * p))), (-4, .240, put(strike(rng, 'box', 104, .005, 1, -13), .7 * p)))
    squeak = creak(rng, .20, 'iron', 780, ((0, 52), (1, 74)), breath=-18)
    return hall(rng, layers((0, 0, side(-.7)), (-1, .02, side(.75)), (-13, .03, put(squeak, .5))), 'big hall')


def pencil_laid_down(rng):
    """The pencil is laid on the pad: it touches with the tip, falls flat, rolls over two of its six edges and lies still."""
    wood = lambda p, c: layers((0, 0, strike(rng, 'reed', p, c, 1.1, -7)), (-5, .0004, strike(rng, 'card', 250, .002, 1, -12)))
    return hall(rng, layers((-2, 0, put(wood(1180, .0005), .03)), (0, .047, put(wood(990, .0006), -.03)), (-9, .125, put(wood(1300, .0004), -.05)), (-13, .195, put(wood(1350, .0004), -.07))), 'night office', 4)


def snow_wind(rng):
    """A wide field of snow at night; the wind drives fine crystals over the crust."""
    n = size(1.15)
    v = line(n, (0, 0), (.22, .8), (.45, 1), (.75, .7), (1.15, 0))
    crystals = np.stack([flicks(rng, n, 2300 * v ** 2 * restless(rng, n, 7, 5), 3500, 11000, .0002, .7) * v for _ in 'LR'], axis=1)
    return hall(rng, layers((0, 0, breeze(rng, 1.15, .7, 420) * v[:, None]), (-11, 0, crystals)), 'open')


def scissors(rng):
    """Two snips: the blades slide along each other, the paper gives, the points meet."""
    def snip(hard):
        n = size(.115)
        v = move(n, .06)
        blades = noise(rng, n, 4600 + 2400 * v, .8, .7, 512) * v * restless(rng, n, 130, 4)
        return layers((-3, 0, blades), (-4, .012, tear(rng, .085, 620)), (0, .092, strike(rng, 'steel', 2500 + 500 * hard, .0002, .13, -5)), (-7, .093, strike(rng, 'latch', 900, .0006, .6, -8)))
    return hall(rng, layers((-1, 0, put(snip(0), .5)), (0, .165, put(snip(1), .56))), 'workshop', 2)


def lamp_goes_out(rng):
    """His window is the only bright one in the dark wall. We come close: night air, then the pull chain of the lamp, the light is out and the real man stands there."""
    night = breeze(rng, .85, .25, 300) * line(size(.85), (0, 0), (.30, .8), (.47, 1), (.62, .5), (.85, 0))[:, None]
    beads = chain(rng, .10, 150, 2500, .35, -20)
    switch = layers((0, 0, strike(rng, 'latch', 1150, .0005, .9, -7)), (-3, .0010, strike(rng, 'plastic', 430, .0016, 1, -11)), (-5, .038, strike(rng, 'latch', 1420, .0004, .7, -7)))
    swing = [(-4 * k, .56 + .075 * k, put(strike(rng, 'brass', p, .0005, .10, -6), -.24)) for k, p in enumerate((1250, 1190))]
    return layers((-13, 0, night), (0, 0, hall(rng, layers((-9, .385, put(beads, -.24)), (0, .468, put(switch, -.24)), (-13, 0, layers(*swing))), 'small room', 2)))


def pencil_lifts(rng):
    """The hand has finished. The lead leaves the sheet, the sleeve goes back, the pencil turns over in the air and is as big as a tower."""
    off = writing(rng, [(0, .035, .9)], 'pencil')
    sleeve = fabric(rng, .17, .06, .8, .55)
    turn = layers((0, 0, gust(rng, .52, .29, 95, 560, .5)), (-9, .05, creak(rng, .22, 'timber', 210, ((0, 22), (.6, 44), (1, 30)), breath=-14)))
    return hall(rng, layers((-4, .015, put(off, -.35)), (-5, .03, put(sleeve, (-.25, .1))), (0, .055, put(turn, (-.35, -.05)))), 'street', 2)


def disc_overtakes(rng):
    """The disc shoots past the little house in the snow from the left, the mast beside it is left trembling."""
    rush = gust(rng, .44, .16, 110, 1300, .8)
    mast = creak(rng, .24, 'timber', 150, ((0, 70), (.3, 46), (1, 22)), lambda n: line(n, (0, .2), (.03, 1), (.24, 0)), -14)
    knock = layers((0, 0, strike(rng, 'timber', 128, .003, 1.1, -11)), (-6, .002, strike(rng, 'iron', 510, .0008, .3, -9)))
    return hall(rng, layers((0, 0, put(rush, (-.7, .6), move(size(.44), .16))), (-2, .03, pass_by(rng, .40, .14, 105, -.7, .7, turns=5)), (-1, .235, put(knock, .25)), (-6, .245, put(mast, .2))), 'open', 5)


def hangar_doors(rng):
    """Doors as big as a hangar run shut on their rails and meet."""
    run = roll(rng, .24, lambda n: line(n, (0, .5), (.12, 1), (.24, .8)), 'iron', 84, .4, 5, -10)
    meet = layers((0, 0, strike(rng, 'iron', 82, .004, .8, -9)), (-3, .0015, strike(rng, 'iron', 270, .0011, .55, -7)), (-5, .028, strike(rng, 'iron', 205, .0013, .45, -8)), (-4, 0, strike(rng, 'card', 58, .012, 1, -20)))
    return hall(rng, layers((-4, 0, put(run, (-.6, -.1))), (0, .175, put(meet, -.1))), 'golden hall', 1)


def plane_rolls(rng):
    """The cabin lights run along the fuselage, relay after relay, the gate goes up, the plane rolls out: turbines far back, tyres on concrete."""
    relays = layers(*[(rng.normal(0, 1), .045 * k, put(layers((0, 0, strike(rng, 'latch', 1500 + 60 * k, .0003, .5, -6)), (-6, .001, strike(rng, 'plastic', 480, .0012, 1, -10))), -.45 + .13 * k)) for k in range(7)])
    n = size(.95)
    v = line(n, (0, 0), (.25, .5), (.43, 1), (.62, .65), (.95, 0))
    turbine = layers((0, 0, noise(rng, n, 310 + 160 * v, .7, .9, 2048) * v), (-5, 0, noise(rng, n, 1750 + 700 * v, .28, .35) * v * restless(rng, n, 26, 2)), (-6, 0, noise(rng, n, 85, .6, .8, 4096) * v))
    gate = ratchet(rng, .25, 34, 'latch', 760, ('iron', 210), .0006)
    return hall(rng, layers((-4, 0, relays), (-4, .25, put(gate, .4)), (0, .08, put(turbine, (-.35, .2)))), 'big hall', -1)


def rows_get_up(rng):
    """One sentence too honest from the cockpit, the belts are open: row after row gets up, further and further back. Cushions breathe out, coats rustle, loose buckles knock against the seats."""
    buckle = lambda p: layers((0, 0, strike(rng, 'latch', p, .0003, .8, -6)), (-4, .0008, strike(rng, 'plastic', 390, .0016, 1, -12)))
    seat = lambda p: layers((-2, 0, puff(rng, size(.15), 460, .9, .9, .05, .018)), (0, .01, fabric(rng, .13, .05, 1.0, .6)), (-4, .02, creak(rng, .10, 'plastic', p, ((0, 24), (1, 46)), breath=-10)))
    rows = [(-1.6 * k, .082 * k, put(far(seat(p), 5 + 5 * k), pan)) for k, (p, pan) in enumerate(((240, -.3), (262, .45), (228, -.5), (275, .2), (250, -.1)))]
    metal = [(-1.5 * k, .035 + .083 * k, put(far(buckle(p), 5 + 5 * k), pan)) for k, (p, pan) in enumerate(((1500, .35), (1720, -.4), (1390, .5), (1610, -.15)))]
    return hall(rng, layers((-3, 0, layers(*rows)), (0, 0, layers(*metal))), 'cabin', 1)


def coin_tips(rng):
    """A coin as tall as a tower wobbles on its edge above the town; every swing is shorter than the last, then it goes over."""
    out, t, gap = [], .0, .17
    while t < .50:
        out.append((-5 + 9 * t, t, put(layers((0, 0, strike(rng, 'iron', rng.uniform(148, 168), .003, .5, -12)), (-4, .001, strike(rng, 'brass', rng.uniform(300, 330), .0018, .45, -12))), .42)))
        t, gap = t + gap, gap * .74
        if gap < .03:
            break
    hum = roll(rng, .60, lambda n: line(n, (0, .3), (.45, 1), (.60, 0)), 'iron', 118, .9, 5, -16)
    return hall(rng, layers((0, 0, layers(*out)), (-3, 0, put(hum, .42)), (-7, .16, put(gust(rng, .46, .28, 90, 420, .4), .4))), 'valley', 3)


def night_office(rng):
    """After the cut: the whole hall is still at work at night. Two keyboards close by, dozens further back, the air of the machines."""
    air = still(rng, 1.85, 190, -17) * line(size(1.85), (0, 0), (.06, 1), (1.25, 1), (1.85, 0))[:, None]
    def key(r, p):
        return layers((0, 0, strike(r, 'plastic', p, .0008, .9, -5)), (-5, .001, strike(r, 'card', 230, .003)), (-10, .055, strike(r, 'plastic', 1.3 * p, .0005, .7, -5)))
    left = layers(*[(rng.normal(0, 2), t, key(rng, rng.uniform(780, 1150))) for t in (.10, .21, .29, .44, .52, .80, .91, 1.02)])
    right = layers(*[(rng.normal(0, 2), t, key(rng, rng.uniform(700, 1000))) for t in (.33, .48, .66, .74, .97, 1.12, 1.19)])
    others = scatter(rng, 1.48, 84, lambda r, u: far(key(r, r.uniform(640, 1250)), r.uniform(14, 48)), 1, .95, 3.5)
    return layers((-14, 0, air), (0, 0, hall(rng, layers((0, 0, put(left, -.45)), (-4, 0, put(far(right, 12), .5)), (-3, .02, others)), 'night office', 3)))
