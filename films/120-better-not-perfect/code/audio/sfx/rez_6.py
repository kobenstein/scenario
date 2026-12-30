"""Recipes for chapter 6 (12:01 to 13:21), what helps: open mistakes, somebody who checks, many small cures. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def token_drops(rng):
    """One last coin falls out of the machine, bounces on the edge of its tray and rolls towards you."""
    n = size(.30)
    hit = lambda p, c: layers((0, 0, strike(rng, 'coin', p, c, .10, -8)), (-3, .0008, strike(rng, 'latch', 720, .001, .8, -12)))
    run = through(patter(rng, n, 500, .5) * line(n, (0, 0), (.04, 1), (.30, .2)), body(rng, 'coin', 2050, .06, 12))[:n]
    return hall(rng, layers((0, 0, put(hit(1850, .0004), .1)), (-3, .095, put(hit(1980, .0004), .05)), (-9, .10, put(run, (.05, -.05)))), 'street', 2)


def glovebox_button(rng):
    """In the parked car somebody presses the button of the glovebox: a click, the lid drops open."""
    click = layers((0, 0, strike(rng, 'latch', 1350, .0005, .8, -7)), (-2, .012, strike(rng, 'plastic', 520, .0015, 1, -10)))
    lid = layers((0, 0, strike(rng, 'plastic', 240, .003, 1.2, -13)), (-6, .04, strike(rng, 'plastic', 270, .003, 1, -14)))
    return hall(rng, layers((0, 0, put(click, .25)), (-4, .085, put(lid, .25))), 'cabin', 3)


def slips_on_umbrella(rng):
    """Penalty slips rain on the paper umbrella and slide off; nothing gets through to the two under it."""
    slap = lambda r, u: layers((0, 0, strike(r, 'carton', r.uniform(190, 260), .004, 1, -10)), (-3, .002, sheet(r, .10, .03, .7, .5, -10)))
    return hall(rng, layers((0, 0, scatter(rng, .24, 3, slap, 1, .4, 1.5, 3)), (-5, .14, put(sheet(rng, .32, .13, .8, .6, -12), (.1, .6)))), 'small room', 1)


def big_lever(rng):
    """Two people pull the lever down together: iron grates in its guide and falls into the notch."""
    grate = creak(rng, .40, 'iron', 210, ((0, 38), (.6, 75), (1, 50)), breath=-10)
    notch = layers((0, 0, strike(rng, 'iron', 175, .0028, .22, -10)), (-2, .001, strike(rng, 'timber', 110, .006, 1, -18)), (-5, .02, strike(rng, 'latch', 900, .0007, .8, -9)))
    return hall(rng, layers((-3, 0, put(grate, 0)), (0, .375, put(notch, 0))), 'street', 2)


def hatch_checked(rng):
    """The hatch is shut. The inspector presses the handle down all the same, and once more."""
    handle = lambda p: layers((0, 0, strike(rng, 'latch', p, .0009, .9, -8)), (-2, .001, strike(rng, 'steel', 210, .003, .05, -14)), (-3, .016, strike(rng, 'iron', 410, .0015, .1, -11)))
    return hall(rng, layers((0, 0, put(handle(760), .2)), (-1, .27, put(handle(800), .2))), 'night office', 3)


def cloth_sweeps(rng):
    """The heavy cloth over the thing nobody talks about sweeps across the whole picture."""
    return hall(rng, layers((0, 0, put(fabric(rng, .46, .16, 1.8, .4), (.6, -.4))), (-8, 0, put(gust(rng, .42, .16, 110, 480, .2), (.5, -.4)))), 'street', 1)


def into_the_cloud(rng):
    """You hold up the corner of the cloud IT WAS FINE; the ceiling is cloud too and comes down over the picture, soft wool all round."""
    return hall(rng, layers((0, 0, put(fabric(rng, .44, .24, 1.6, .15), (.2, -.1))), (-3, 0, put(gust(rng, .44, .26, 170, 760, .3), 0))), 'small room', 1)


def chain_runs_back(rng):
    """The lamp that lit the whole world is out. The pull chain lets go: its catch snaps, the brass beads run back, the great shade answers."""
    n = size(.30)
    catch = layers((0, 0, strike(rng, 'latch', 980, .0007, .9, -7)), (-3, .001, strike(rng, 'box', 210, .003, .9, -13)), (-4, .018, strike(rng, 'latch', 1240, .0006, .7, -8)))
    beads = chain(rng, .30, lambda k: 95 * fade(k, .13, .01) + 4, 2500, 1.0, -14)[:n + size(.12)]
    shade = strike(rng, 'steel', 340, .003, .05, -16)
    return hall(rng, layers((0, 0, put(catch, .05)), (1, .02, put(beads, (.05, -.1))), (-7, .004, put(shade, .1))), 'valley', 1)


def empty_spoon(rng):
    """You still hang on the chain, it ticks; below, the empty spoons stand in the dark, the nearest one catches a light and rings."""
    beads = chain(rng, .16, 40, 2700, 1.0, -16)
    spoon = layers((0, 0, strike(rng, 'coin', 1130, .0009, 1.5, -12)), (-5, .0005, strike(rng, 'latch', 640, .0015, .9, -12)))
    return hall(rng, layers((-12, 0, put(beads, -.1)), (0, .13, put(spoon, .05))), 'big hall', 1)


def net_under_water(rng):
    """The great net of question marks hangs in the sea: ropes work against each other, bubbles pass."""
    rope = creak(rng, .36, 'reed', 190, ((0, 26), (.5, 48), (1, 24)))
    bubbles = scatter(rng, .30, 9, lambda r, u: drop(r, r.uniform(420, 980), .1, r.uniform(.7, 1.2)), 1, .7, 3)
    return hall(rng, shape(layers((-2, 0, put(rope, -.1)), (0, 0, bubbles), (-9, 0, lapping(rng, .38, 4, 1.8))), (1500, 0), (6000, -9), (12000, -20)), 'big hall', 1)


def land_is_lifted(rng):
    """The light flips the carpet up by its edge, all of it in one pull, and the carpet is the land."""
    n = size(.36)
    v = line(n, (0, 0), (.13, 1), (.24, .45), (.36, 0))
    weave = through(slips(rng, n, 90 + 160 * v, .4, .6) * v, body(rng, 'carton', 210, .9))[:n]
    return hall(rng, layers((0, 0, put(fabric(rng, .36, .14, 2.2, .7), (.4, 0))), (-3, 0, put(weave, (.3, 0))), (-6, 0, put(gust(rng, .36, .15, 130, 620, .3), 0))), 'big hall', -1)


def strich_across_the_land(rng):
    """THE STROKE: of the whole land only one line stays, and it runs on into the dark."""
    return hall(rng, put(strich(rng, .5, .45, soft=1.6), (-.35, .35)), 'valley', 3)
