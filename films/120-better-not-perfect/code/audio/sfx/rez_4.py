"""Recipes for chapter 4 (8:15 to 9:59), the crossing, the planks and the century. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def picture_peels_off(rng):
    """The picture is a sheet: its corner curls, somebody turns it over, and the river underneath is the real one."""
    curl = sheet(rng, .40, .27, 2.2, .7, -5)
    return hall(rng, layers((0, 0, put(curl, (.5, -.2))), (-10, .16, lapping(rng, .24, 9))), 'open', 1)


def fish_dives(rng):
    """The pink swimming bag dives like a fish: it slaps the water with its tail and draws a gulp of air behind it."""
    return hall(rng, layers((-8, 0, lapping(rng, .22, 9)), (0, .15, splash(rng, 1.0, .7, .30))), 'open', 2)


def bus_waits(rng):
    """The otter holds up its paw and the bus waits: its brake lets the air go, the engine turns over slowly, small claws hurry across the road."""
    n = size(.46)
    air = noise(rng, n, 3300 - 1300 * np.arange(n) / n, .9, .8, 512) * line(n, (0, 0), (.012, 1), (.09, .75), (.24, .22), (.46, 0)) * restless(rng, n, 80, 2)
    valve = strike(rng, 'latch', 760, .0012, .8, -9)
    engine = through(slips(rng, n, 24, .06, .3) * line(n, (0, 0), (.05, 1), (.36, 1), (.46, 0)), layers((0, 0, body(rng, 'steel', 95, .12)), (-4, 0, body(rng, 'box', 130, .8))))[:n]
    claws = scatter(rng, .36, 11, lambda r, u: strike(r, 'stone', r.uniform(900, 1700), .0009, .5, -8), 1, .7, 2)
    return hall(rng, layers((0, 0, put(air, -.1)), (-3, 0, put(valve, -.1)), (-4, 0, put(engine, -.1)), (-9, .05, claws)), 'street', 1)


def jetty_comes_apart(rng):
    """Board after board leaves the jetty and hangs in the air, below it there is water."""
    pull = creak(rng, .20, 'timber', 190, ((0, 55), (.6, 100), (1, 70)))
    off = layers((0, 0, strike(rng, 'timber', 175, .003, 1.2, -11)), (-2, .075, strike(rng, 'timber', 205, .003, 1.1, -11)), (-4, .15, strike(rng, 'timber', 232, .003, 1, -11)))
    return hall(rng, layers((-3, 0, put(pull, -.2)), (0, .11, put(off, 0)), (-8, .14, lapping(rng, .24, 9))), 'open', 2)


def board_laid(rng):
    """One more board comes to lie across the piles, short and heavy, and stays."""
    return hall(rng, layers((-9, 0, put(gust(rng, .14, .09, 160, 700, .3), 0)), (0, .12, put(plank(rng, 142, .06), .05))), 'open', 2)


def doormat_flips(rng):
    """At the end of the jetty there is no board, there is a doormat: stiff coir flops up on the wood."""
    n = size(.20)
    bristles = flicks(rng, n, 2300 * fade(n, .06, .004), 1200, 5200, .0007, .7) * fade(n, .07, .003)
    flop = layers((0, 0, strike(rng, 'carton', 120, .009, 1, -13)), (-2, .001, strike(rng, 'rubber', 95, .010, 1, -18)), (-4, .002, bristles))
    return hall(rng, layers((-7, 0, put(gust(rng, .13, .08, 200, 900, .5), (.2, 0))), (0, .09, put(flop, 0))), 'open', 1)


def feet_on_the_mat(rng):
    """A sock and a shoe on the mat: the shoe rubs its sole over the bristles, twice."""
    def rub(dur, pitch):
        n = size(dur)
        v = move(n, .4 * dur)
        return layers((0, 0, flicks(rng, n, 3200 * v, 1000, 4600, .0008, .7) * v), (-3, 0, through(slips(rng, n, 130 + 150 * v, .3, .5) * v, body(rng, 'carton', pitch, .8))[:n]))
    return hall(rng, layers((0, 0, put(rub(.17, 260), .25)), (-2, .22, put(rub(.15, 290), .2)), (-10, .01, put(strike(rng, 'board', 130, .008, 1, -20), .2))), 'small room', 1)


def note_and_pin(rng):
    """A note comes up behind the box; a brass pin holds it to the board."""
    pin = layers((0, 0, strike(rng, 'brass', 2300, .0004, .06, -8)), (0, .0006, strike(rng, 'board', 520, .0014, .8, -9)))
    return hall(rng, layers((-3, 0, put(sheet(rng, .19, .08, .8, .7, -10), 0)), (0, .13, put(pin, 0))), 'small room', 2)


def pin_becomes_nail(rng):
    """The brass pin jumps out of its note and falls past the edge of the table, growing as it turns: it will be the nail."""
    out = layers((0, 0, strike(rng, 'board', 560, .0012, .8, -8)), (-3, .0006, strike(rng, 'brass', 2300, .0004, .05, -8)))
    turn = lambda p, c: layers((0, 0, strike(rng, 'iron', p, c, .10, -9)), (-4, .0005, strike(rng, 'latch', 1.9 * p, .0005, .5, -9)))
    return hall(rng, layers((0, 0, put(out, 0)), (-3, .16, put(turn(1050, .0006), .15)), (-1, .29, put(turn(740, .0009), .25)), (-9, .05, put(gust(rng, .34, .24, 260, 1300, .5), .15))), 'small room', 2)


def lace_off_the_nail(rng):
    """The lace is tight round the nail, creaks, slips off and whips back."""
    tight = creak(rng, .24, 'reed', 520, ((0, 50), (.8, 130), (1, 150)))
    twang = layers((0, 0, strike(rng, 'reed', 330, .0022, 1.3, -10)), (-3, .0, lace(rng, .15, .03, .6)))
    return hall(rng, layers((-4, 0, put(tight, (.0, .2))), (0, .27, put(twang, (.4, -.4)))), 'open', 2)


def lifted_off_the_planks(rng):
    """You stand on the boards that lie there so far; the eye goes straight up, the water stays behind, the day shrinks to a spot of light."""
    n = size(.24)
    water = shape(lapping(rng, .24, 9), (500, 0), (4000, -6)) * fade(n, .11, .01)[:, None]
    return hall(rng, layers((-6, 0, water), (0, 0, put(gust(rng, .52, .24, 210, 1500, .55), (0, .1))), (-8, .02, put(creak(rng, .18, 'timber', 210, ((0, 40), (1, 24))), -.05))), 'valley', 0)


def strich_centuries(rng):
    """THE STROKE: above the city a hand sets the pencil to the post again."""
    return hall(rng, put(strich(rng, .8, .25), .15), 'open', 3)


def century_cracks(rng):
    """A crack runs down through the whole century; plaster and brick give way, behind it is the blackboard."""
    n = size(.48)
    v = line(n, (0, .5), (.05, 1), (.20, .6), (.32, .9), (.48, 0))
    run = flicks(rng, n, 900 * v, 700, 6000, .0012, 1.2) * v
    split = layers((0, 0, strike(rng, 'stone', 260, .0016, 1.4, -5)), (-3, .07, strike(rng, 'stone', 340, .0014, 1.2, -5)), (-2, .19, strike(rng, 'clay', 210, .002, .6, -7)))
    grit = scatter(rng, .30, 12, lambda r, u: strike(r, 'stone', r.uniform(800, 2400), .0006, .7, -7), .9, .6, 3, 5)
    return hall(rng, layers((0, 0, put(split, -.1)), (-3, 0, put(run, (-.2, .1))), (-7, .12, grit), (-6, .1, put(drag(rng, .36, .15, 'stone', 120, 700, 900), 0))), 'street', 3)


def match_burnt_out(rng):
    """The one match is burnt down: a last glow crackles, a thread of smoke hisses out."""
    n = size(.46)
    hiss = noise(rng, n, 4200 - 1500 * np.arange(n) / n, .8, .8, 512) * line(n, (0, 0), (.03, 1), (.16, .35), (.46, 0)) * restless(rng, n, 60, 3)
    glow = flicks(rng, n, 260 * line(n, (0, 1), (.2, .6), (.46, .1)), 900, 5200, .0011, 1.2)
    return hall(rng, layers((0, 0, put(glow, -.45)), (-3, 0, put(hiss, -.45)), (-9, 0, put(noise(rng, n, 420, .9, 1, 2048) * fade(n, .12, .02), -.45))), 'open', 2)


def bar_swings_open(rng):
    """The steel bar across the two halves, long as a street, jumps out of its catch, swings over on its pivot and falls against the wall."""
    catch = layers((0, 0, strike(rng, 'latch', 620, .0011, .9, -8)), (-4, .001, strike(rng, 'iron', 480, .0015, .10, -11)))
    pivot = creak(rng, .28, 'iron', 260, ((0, 45), (.6, 95), (1, 60)), breath=-12)
    falls = layers((0, 0, strike(rng, 'iron', 165, .0026, .22, -10)), (-2, .001, strike(rng, 'stone', 150, .004, 1.3, -14)), (-5, .055, strike(rng, 'iron', 190, .002, .15, -11)))
    return hall(rng, layers((-4, 0, put(catch, .25)), (-6, .03, put(pivot, (.2, -.2))), (-9, .03, put(gust(rng, .30, .20, 150, 800, .3), (.2, -.2))), (0, .305, put(falls, -.25))), 'valley', -1)


def intercom_lights_up(rng):
    """A pearl lies on your doormat; beside the door the intercom begins to shine."""
    return leuchten(rng, .42, 330, .16, .14, .6, .15)
