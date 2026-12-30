"""Recipes for chapter 4 (8:15 to 9:59), the crossing, the planks and the century. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def picture_peels_off(rng):
    """The picture is a sheet: its corner curls, somebody turns it over, and the river underneath is the real one."""
    curl = sheet(rng, .40, .27, 2.2, .7, -5)
    return hall(rng, layers((0, 0, put(curl, (.5, -.2))), (-10, .16, lapping(rng, .24, 9))), 'open', 1)


def fish_dives(rng):
    """The pink swimming bag dives like a fish: it slaps the water with its tail and draws a gulp of air behind it."""
    return hall(rng, layers((-8, 0, lapping(rng, .22, 9)), (0, .15, splash(rng, 1.0, .7, .30))), 'open', 2)


def stripes_lift(rng):
    """The white stripes of the crossing lift off the road and are boards."""
    hit = lambda r, u: layers((0, 0, strike(r, 'board', r.uniform(230, 360), .002, .9, -10)), (-6, .002, strike(r, 'timber', r.uniform(140, 200), .003, .8, -14)))
    return hall(rng, layers((0, 0, scatter(rng, .13, 5, hit, 1, .7, 2)), (-7, 0, put(gust(rng, .20, .10, 220, 1100, .6), 0))), 'street', 1)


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


def lace_off_the_nail(rng):
    """The lace is tight round the nail, creaks, slips off and whips back."""
    tight = creak(rng, .24, 'reed', 520, ((0, 50), (.8, 130), (1, 150)))
    twang = layers((0, 0, strike(rng, 'reed', 330, .0022, 1.3, -10)), (-3, .0, lace(rng, .15, .03, .6)))
    return hall(rng, layers((-4, 0, put(tight, (.0, .2))), (0, .27, put(twang, (.4, -.4)))), 'open', 2)


def steps_on_planks(rng):
    """You walk on the boards that lie there so far: one shoe, one sock, water below."""
    return hall(rng, layers((0, .0, put(step(rng, 'hollow', 1, .8), -.08)), (-7, .26, put(strike(rng, 'box', 125, .012, 1, -22), .06)), (-13, 0, lapping(rng, .36, 7))), 'open', 1)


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


def bar_unlocks(rng):
    """The brass bar under the window DECIDED ONCE runs out of its lock, a last bolt falls."""
    slide = drag(rng, .13, .06, 'latch', 620, 1500, 2700)
    clack = layers((0, 0, strike(rng, 'brass', 980, .0008, .06, -7)), (-1, .001, strike(rng, 'iron', 330, .002, .12, -13)))
    return hall(rng, layers((-4, 0, put(slide, (.2, 0))), (0, .115, put(clack, 0))), 'valley', -1)


def intercom_lights_up(rng):
    """A pearl lies on your doormat; beside the door the intercom begins to shine."""
    return leuchten(rng, .42, 330, .16, .14, .6, .15)
