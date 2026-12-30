"""Recipes for chapter 5 (9:59 to 12:01), smooth pearls, reports that are never written, and the hatch in the rain. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def hands_find_no_hold(rng):
    """You stand between two worlds without a seam and feel for a hold: palms on polished glass."""
    def palm(dur, p):
        n = size(dur)
        v = move(n, .4 * dur)
        return layers((0, 0, through(slips(rng, n, 85 + 120 * v, .35, .5) * v, body(rng, 'pane', p, .5))[:n]), (-3, 0, noise(rng, n, 1500, .8, .8, 512) * v * restless(rng, n, 50, 2)))
    return hall(rng, layers((0, 0, put(palm(.22, 420), -.4)), (-2, .20, put(palm(.20, 470), .4))), 'big hall', 0)


def sheet_unfolds(rng):
    """You take a folded sheet and pull it open: COULD WE STILL CHANGE IT TOMORROW?"""
    return hall(rng, layers((0, 0, put(sheet(rng, .22, .08, 1.0, .8, -10), (0, -.3))), (-1, .15, put(sheet(rng, .26, .08, 1.3, .8, -8), (0, .3)))), 'street', 1)


def rain_on_the_question(rng):
    """It rains on the question; the drops tick on the paper."""
    n = size(.50)
    return hall(rng, rain(rng, .50, 'paper', 130, .8) * line(n, (0, 0), (.10, 1), (.36, 1), (.50, 0))[:, None], 'street', 0)


def row_undone(rng):
    """You pull on the wool and undo the last row: stitch after stitch jumps out."""
    n = size(.32)
    v = line(n, (0, 0), (.06, 1), (.24, 1), (.32, 0))
    stitch = through(slips(rng, n, 34, .18, .4) * v, layers((0, 0, body(rng, 'carton', 300, .5)), (-3, 0, puff(rng, size(.02), 2100, .8, .8, .005, .0005))))[:n]
    return hall(rng, layers((0, 0, put(stitch, (.3, .7))), (-7, 0, put(noise(rng, n, 1700, .8, .8, 512) * v * restless(rng, n, 40, 4), .6))), 'small room', 1)


def tray_on_rollers(rng):
    """Your shoes lie in the plastic tray and run over the rollers to the scanner."""
    n = size(.56)
    v = line(n, (0, .3), (.12, 1), (.40, .8), (.56, 0))
    rollers = through(slips(rng, n, 26 * v + 4, .12, .5) * v, layers((0, 0, body(rng, 'steel', 330, .025)), (-1, 0, body(rng, 'plastic', 190, 1))))[:n]
    return hall(rng, layers((0, 0, put(rollers, (-.3, .3))), (-5, 0, put(noise(rng, n, 520, .8, 1.1) * v * restless(rng, n, 24, 3), (-.3, .3)))), 'factory', -3)


def last_note_lands(rng):
    """The last of fifteen notes slips into its pigeonhole."""
    return hall(rng, layers((0, 0, put(layers((0, 0, strike(rng, 'card', 420, .0018, 1.1, -8)), (-2, .001, strike(rng, 'box', 240, .004, .9, -14)), (-6, .05, strike(rng, 'card', 470, .0016, .9, -9))), 0)), (-6, .02, put(sheet(rng, .15, .04, .6, .6, -12), 0))), 'archive', 1)


def drawer_closes(rng):
    """The logbook with its one entry LANDED SAFELY disappears; the drawer is pushed shut."""
    n = size(.24)
    v = line(n, (0, .3), (.12, 1), (.24, .8))
    return hall(rng, layers((-3, 0, put(drag(rng, .24, .12, 'timber', 180, 1100, 1300, v), 0)), (0, .215, put(layers((0, 0, strike(rng, 'box', 130, .005, 1.1, -16)), (-4, .001, strike(rng, 'timber', 240, .003, 1, -12))), 0))), 'archive', 1)


def typing(rng):
    """Somebody types on, not in a hurry: four keys, then a new line."""
    key = lambda p: layers((0, 0, strike(rng, 'plastic', p, .0011, .8, -7)), (-4, .001, strike(rng, 'box', p * .42, .003, .6, -15)), (-7, .045, strike(rng, 'plastic', 1.25 * p, .0007, .6, -8)))
    return hall(rng, layers((-1, 0, put(key(620), -.2)), (-2, .125, put(key(660), .25)), (-2, .225, put(key(640), -.25)), (-1, .33, put(key(650), .2)), (0, .465, put(key(520), .4))), 'night office', 2)


def letters_fan_out(rng):
    """Everybody writes: the letters fan out and fly into the pigeonholes on the other wall."""
    land = lambda r, u: layers((0, 0, strike(r, 'card', r.uniform(340, 560), .0016, 1, -8)), (-6, 0, strike(r, 'box', r.uniform(190, 260), .004, .7, -15)))
    return hall(rng, layers((-3, 0, put(sheet(rng, .38, .16, 1.4, .8, -7), (-.5, .4))), (0, .13, scatter(rng, .36, 11, lambda r, u: land(r, u), .9, .8, 2.5) * [.6, 1.3])), 'archive', 1)


def reports_on_the_umbrella(rng):
    """Paper falls all round; what falls on the umbrella slides off, and under it a captain stands dry."""
    slap = lambda r, u: layers((0, 0, strike(r, 'carton', r.uniform(170, 250), .004, 1.1, -10)), (-3, .002, sheet(r, .11, .03, .7, .6, -10)))
    return hall(rng, layers((0, 0, scatter(rng, .28, 6, slap, 1, .7, 2.5)), (-5, .05, put(sheet(rng, .34, .16, .9, .6, -12), (-.4, .6)))), 'stage', 1)


def wet_steps(rng):
    """The engineer walks towards the light with wet soles, three quick steps, the last one held back."""
    def wet():
        return layers((0, 0, step(rng, 'floor', 1, .7)[:size(.17)] * fade(size(.17), .09)), (-5, .03, flicks(rng, size(.10), 1500 * fade(size(.10), .035, .004), 900, 4200, .0014, .8)))
    return hall(rng, layers((0, 0, put(wet(), -.45)), (-1, .185, put(wet(), -.35)), (-5, .365, put(wet(), -.25))), 'corridor', 1)


def hatch_rings_on(rng):
    """The hatch has just fallen shut: its sheet of steel still hums, the handle snaps in, outside the rest of the light goes out in the rain."""
    steel = layers((0, 0, strike(rng, 'steel', 128, .006, .16, -20)), (-3, 0, strike(rng, 'box', 92, .007, 1.2, -20)))
    handle = layers((0, 0, strike(rng, 'latch', 720, .0010, .9, -8)), (-2, .018, strike(rng, 'iron', 390, .0018, .12, -11)))
    n = size(.40)
    out = around(lambda: flicks(rng, n, 1900 * line(n, (0, 1), (.40, 0)), 1800, 7000, .0006, .6) * line(n, (0, 0), (.05, 1), (.40, 0)))
    return hall(rng, layers((0, 0, put(steel, .1)), (-1, .0, put(handle, .1)), (-9, 0, out)), 'corridor', 2)


def puddle_inside(rng):
    """The room is tidy again. Only a drop falls into a puddle that should not be here."""
    return hall(rng, layers((0, 0, put(drop(rng, 520, .5, 1.3), -.1)), (-5, .16, put(drop(rng, 640, .5, 1.0), -.05)), (-9, .02, lapping(rng, .26, 5))), 'corridor', 4)


def engine_cools(rng):
    """He sits in the car and does not drive off: rain on the roof, the engine ticks as it cools."""
    n = size(.50)
    roof = rain(rng, .50, 'roof', 170, .7) * line(n, (0, 0), (.08, 1), (.40, 1), (.50, 0))[:, None]
    tick = lambda p: strike(rng, 'iron', p, .0005, .10, -6)
    return hall(rng, layers((0, 0, roof), (-1, .12, put(tick(1450), .1)), (-3, .36, put(tick(1620), .1))), 'street', 0)


def blind_comes_down(rng):
    """In the lit bathroom somebody lets the blind down."""
    run = ratchet(rng, .20, ((0, 60), (.5, 95), (1, 70)), 'plastic', 900, ('carton', 300), .0006)
    foot = layers((0, 0, strike(rng, 'board', 330, .002, .9, -10)), (-4, .03, strike(rng, 'carton', 260, .004, 1, -12)))
    return hall(rng, layers((-3, 0, put(far(run, 14), 0)), (0, .225, put(far(foot, 14), 0))), 'street', 4)


def drop_and_stone(rng):
    """FORGOT, CAME BACK, FOUND have tipped against each other. The drop through which we saw it draws back into the air; the last stone settles by a hair."""
    stone = lambda p: layers((0, 0, strike(rng, 'clay', p, .0010, .9, -8)), (-3, .0008, strike(rng, 'timber', .45 * p, .002, .9, -11)))
    return hall(rng, layers((-1, 0, put(drop(rng, 480, .5, 1.5), .3)), (-6, .02, put(puff(rng, size(.10), 1500, .9, .9, .025, .01), .35)), (0, .21, put(stone(720), .3)), (-7, .265, put(stone(780), .35))), 'small room', 3)
