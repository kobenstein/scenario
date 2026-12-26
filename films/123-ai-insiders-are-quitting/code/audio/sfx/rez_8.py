"""Recipes for chapter 8 (12:57 to 15:35): they want time, ten years in a month, one brake for all of them."""
from klang import *


def sand_streams(rng):
    """We go down into the glass where the million runs: a rope of golden sand that hisses on the heap."""
    n = size(.78)
    v = line(n, (0, 0), (.16, .7), (.42, 1), (.78, 0))
    ear = lambda: layers((0, 0, flicks(rng, n, 5200 * v * restless(rng, n, 18, 2), 2600, 9000, .00028, .7) * v), (-2, 0, noise(rng, n, 3000 - 700 * v, .8, .7) * v * restless(rng, n, 30, 2)), (-6, 0, noise(rng, n, 330, .8, .9, 2048) * v * restless(rng, n, 12, 2)))
    return hall(rng, around(ear, .7), 'small room', 4)


def step_in_snow(rng):
    """He leaves with his box at night: one step in deep, cold snow, right under us on the left."""
    return hall(rng, layers((0, 0, put(step(rng, 'snow'), -.55)), (-14, .02, put(strike(rng, 'carton', 135, .005), -.5))), 'open')


def night_motorway(rng):
    """Cars rush past on both sides of us, the wet hiss of tyres first, the engine underneath."""
    def car(dur, peak, side, pitch):
        n = size(dur)
        v = move(n, peak, 1.3)
        t = np.arange(n) / SR
        bend = 1.12 - .24 / (1 + np.exp(-(t - peak) / .035))        # the pitch falls as it passes
        hum = through(slips(rng, n, pitch * bend, .05, .15), body(rng, 'iron', 170, .15))[:n] * v
        return put(layers((0, 0, noise(rng, n, 1150 * bend * (.5 + .7 * v), .9, .9) * v ** 1.3), (-4, 0, noise(rng, n, 210 * bend, .7, .8, 2048) * v), (-9, 0, hum)), side, v)
    return hall(rng, layers((0, 0, car(.46, .17, (-.15, -.95), 92)), (-1, .17, car(.42, .19, (.15, .95), 108)), (-4, .30, car(.34, .15, (-.2, -.9), 121))), 'open')


def leporello(rng):
    """Ten years of paper fold up like an accordion, card on card, faster and faster."""
    out, t, gap = [], .035, .070
    for k in range(10):
        out.append((-7 + .7 * k, t, put(layers((0, 0, strike(rng, 'card', rng.uniform(260, 340) + 12 * k, .0016, 1.1, -6)), (-4, 0, sheet(rng, .07, .012, .8, .7, -8))), -.45 + .10 * k)))
        t, gap = t + gap, gap * .84
    return hall(rng, layers((0, 0, layers(*out)), (-9, 0, put(gust(rng, .46, .26, 160, 700, .5), (-.4, .4)))), 'small room', 4)


def hairdresser(rng):
    """The scissors close once more at the second head. Then ten years of books come down and press together, thump after thump."""
    n = size(.055)
    snip = layers((-3, 0, noise(rng, n, 6100, .7, .7, 512) * move(n, .018) * restless(rng, n, 140, 4)), (0, .018, strike(rng, 'steel', 2900, .0002, .14, -5)), (-9, .019, strike(rng, 'latch', 1100, .0005, .5, -8)))
    book = lambda p: layers((0, 0, strike(rng, 'book', p, .0045, 1.2, -9)), (-9, .004, sheet(rng, .09, .02, 1, .5, -4)))
    slide = drag(rng, .42, .33, 'book', 160, 1000, 1500)
    pile = layers(*[(-6 + 2 * k, t, put(book(128 + 13 * k), 0)) for k, t in enumerate((.10, .175, .24, .295))])
    return hall(rng, layers((-1, 0, put(snip, .5)), (-5, .40, put(slide, 0)), (0, .40, pile)), 'small room', 5)


def pot_breaks(rng):
    """The flower has grown too big for its pot: shards of clay tip over on the window sill, soil trickles after."""
    shard = lambda r, u: layers((0, 0, strike(r, 'clay', r.uniform(620, 1500), .0004, .8, -7)), (-6, .001, strike(r, 'board', 260, .0025, 1, -13)))
    shards = scatter(rng, .26, 9, shard, .8, .45, 3, 7)
    n = size(.40)
    soil = flicks(rng, n, 900 * line(n, (0, .4), (.12, 1), (.40, 0)), 700, 4200, .0010, 1.0)
    return hall(rng, layers((0, .005, shards), (-8, 0, put(soil, 0))), 'small room', 4)


def fuselage(rng):
    """The found parts of a plane are laid together again: ring after ring of the fuselage locks into the next."""
    ring = lambda p: layers((0, 0, strike(rng, 'iron', p, .0011, .30, -7)), (-3, .001, strike(rng, 'latch', 1050, .0004, .8, -7)), (-5, .001, strike(rng, 'card', 105, .006, 1, -18)))
    return hall(rng, layers((0, .015, put(ring(240), -.45)), (-1, .12, put(ring(215), 0)), (-3, .225, put(ring(196), .4)), (-12, 0, put(drag(rng, .24, .12, 'iron', 300, 700, 1900), 0))), 'workshop', 4)


def sheets_fly_up(rng):
    """The calendar sheets of ten years lift off the floor of the hall like a flock of birds."""
    sheets = [(rng.normal(-1, 2), t, put(sheet(rng, rng.uniform(.16, .28), .08, rng.uniform(.7, 1.4), .5, -3), (p, p + rng.uniform(-.3, .3)))) for t, p in zip(np.sort(rng.uniform(0, .32, 9)), rng.uniform(-.85, .85, 9))]
    return hall(rng, layers((0, .02, layers(*sheets)), (-3, 0, put(gust(rng, .62, .27, 110, 560, .5), (-.3, .3)))), 'workshop', 5)


def discs_off(rng):
    """Four of the five discs are off over the track, one stays; behind it the lines of the track flip into desks."""
    start = layers(*[(-1.5 * k, .045 * k, pass_by(rng, .50, .13, 104 + 16 * k, -.15 + .15 * k, .9, turns=6)) for k in range(4)])
    tiles = layers(*[(rng.normal(-1, 1.5), .60 + .030 * k + rng.uniform(0, .012), put(layers((0, 0, strike(rng, 'card', rng.uniform(300, 420), .0014, 1, -7)), (-6, .001, strike(rng, 'plastic', 900, .0006, .8, -8))), rng.uniform(-.7, .7))) for k in range(11)])
    return hall(rng, layers((0, 0, start), (-1, 0, tiles)), 'street', 3)


def wrenches(rng):
    """Hands from everywhere put a big brake lever together: a ratchet wrench runs back, a pin is tapped home."""
    run = ratchet(rng, .20, ((0, 44), (.5, 63), (1, 48)), 'steel', 2100, ('latch', 760), .0002)
    tap = layers((0, 0, strike(rng, 'iron', 480, .0006, .35, -6)), (-4, .001, strike(rng, 'board', 170, .003, 1, -14)))
    return hall(rng, layers((-2, 0, put(run, -.2)), (0, .235, put(tap, .15)), (-8, .06, put(ratchet(rng, .13, 52, 'steel', 2500, ('latch', 900), .0002), .45))), 'workshop', 3)


def all_wheels_stop(rng):
    """One brake for all: the shoes bite, the row of wheels stands still in the same moment, the hall answers."""
    squeal = creak(rng, .13, 'iron', 820, ((0, 210), (.6, 150), (1, 70)), lambda n: line(n, (0, 1), (.08, .6), (.13, 0)), -8, .06)
    stop = lambda p, s: layers((0, 0, strike(rng, 'iron', p, .0024, .7, -10)), (-3, .001, strike(rng, 'stone', 1.8 * p, .003, 1, -12)), (-3, 0, strike(rng, 'card', 62, .012, 1, -20)))
    row = layers((0, 0, put(stop(98, 1), -.3)), (-3, .014, put(stop(116, .8), .1)), (-6, .027, put(stop(133, .6), .35)), (-9, .039, put(stop(149, .5), .55)))
    return hall(rng, layers((-6, 0, put(squeal, (-.3, .3))), (0, .035, row), (-10, .10, put(chuff(rng, .3, 700, .02), -.3))), 'golden hall', 3)


def garden_swing(rng):
    """The swing hangs on a thick branch: two ropes rub over the bark, leaves above."""
    ropes = layers((0, 0, put(creak(rng, .34, 'timber', 205, ((0, 17), (.5, 33), (1, 19)), breath=-12), -.02)), (-4, .05, put(creak(rng, .28, 'reed', 330, ((0, 24), (1, 35)), breath=-13), .1)))
    n = size(.75)
    v = line(n, (0, 0), (.15, 1), (.45, .8), (.75, 0))
    leaves = np.stack([flicks(rng, n, 900 * v * restless(rng, n, 6, 4), 1800, 7000, .0008, .8) for _ in 'LR'], axis=1)
    return hall(rng, layers((0, 0, ropes), (-7, 0, leaves), (-9, 0, breeze(rng, .75, .3) * v[:, None])), 'open', 3)


def cash_register(rng):
    """The old till: keys, the bell in its belly, the drawer jumps out with everything loose in it."""
    lever = layers((0, 0, strike(rng, 'latch', 820, .0006, .9, -6)), (-3, .001, strike(rng, 'box', 180, .003, 1, -12)))
    gong = layers((0, 0, strike(rng, 'brass', 1240, .0005, .55, -12)), (-3, .0004, strike(rng, 'brass', 1730, .0004, .45, -12)), (-6, 0, strike(rng, 'steel', 2300, .0002, .12, -8)))
    drawer = layers((0, 0, drag(rng, .13, .09, 'box', 150, 1500, 1800)), (1, .12, strike(rng, 'box', 118, .004, 1.1, -12)), (-3, .125, scatter(rng, .10, 9, lambda r, u: strike(r, 'coin', r.uniform(2400, 4200), .0002, .25, -7), spread=.01)[:, 0]))
    return hall(rng, layers((-3, 0, put(lever, .45)), (-1, .035, put(gong, .2)), (0, .05, put(drawer, .18))), 'small room', 4)


def tug_of_war(rng):
    """Four people hang on a thick rope that pulls towards GO FASTER: hemp under load, shoes that look for a hold."""
    rope = layers((0, 0, creak(rng, .34, 'reed', 175, ((0, 31), (.4, 57), (1, 40)), breath=-8)), (-4, .03, creak(rng, .28, 'timber', 120, ((0, 22), (.6, 39), (1, 27)), breath=-12)))
    shoes = layers((0, .06, put(drag(rng, .16, .05, 'stone', 260, 1100, 1700), -.4)), (-2, .15, put(drag(rng, .15, .05, 'stone', 230, 1100, 1500), .35)))
    return hall(rng, layers((0, 0, put(rope, .05)), (-7, 0, shoes)), 'workshop', 0)


def prairie_dawn(rng):
    """After the cut: the prairie before sunrise, a hat behind the rail. Wind in the dry grass, a few crickets that have not stopped yet."""
    n = size(1.75)
    v = line(n, (0, 0), (.12, .8), (.7, 1), (1.25, .8), (1.75, 0))
    grass = np.stack([flicks(rng, n, 1100 * v * restless(rng, n, 5, 4), 2200, 8000, .0007, .8) for _ in 'LR'], axis=1)
    return layers((0, 0, breeze(rng, 1.75, .5, 360) * v[:, None]), (-7, 0, grass), (-8, 0, crickets(rng, 1.75, 5, 4700, 45) * v[:, None]))
