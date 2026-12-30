"""Recipes for chapter 3 (5:22 to 8:15), the girl behind the door in the year 2126. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def last_paint_falls(rng):
    """The last scale of old blue paint comes off the door and falls past the letter slot."""
    crack = flicks(rng, size(.12), 900 * fade(size(.12), .05), 1300, 5600, .0008, 1.0)
    bits = scatter(rng, .20, 6, lambda r, u: strike(r, 'card', r.uniform(700, 1500), .0008, .8, -8), 1, .3, 3, 5)
    return hall(rng, layers((0, 0, put(crack, .5)), (-1, .12, bits)), 'corridor', 1)


def steps_up_high(rng):
    """High up on the stairs of the years somebody goes on climbing: two steps, far away in the great staircase."""
    one_ = lambda: far(step(rng, 'hollow', 1.1, .7), 14)
    return hall(rng, layers((0, 0, put(one_(), .1)), (-1, .36, put(one_(), .16))), 'library', 5)


def door_still_shivers(rng):
    """She has just slammed the door: its glass rattles on, the hats on the rail settle, dust comes down."""
    pane = scatter(rng, .22, 8, lambda r, u: strike(r, 'pane', r.uniform(620, 980), .0008, .8, -9), 1.5, .3, 2, 9)
    hats = layers((0, 0, strike(rng, 'carton', 190, .008, 1, -14)), (-4, .10, strike(rng, 'carton', 215, .008, 1, -14)))
    return hall(rng, layers((0, 0, put(door(rng, 1.0, False), .45)), (-5, .02, pane), (-6, .11, put(hats, -.5))), 'corridor', 1)


def slam_through_the_house(rng):
    """SLAM, SLAM, SLAM: the blow climbs from floor to floor, in every kitchen the cups jump."""
    cups = scatter(rng, .30, 14, lambda r, u: strike(r, 'clay', r.uniform(900, 2100), .0006, .7, -8), 1, .7, 3, 5)
    up = layers((0, 0, put(door(rng, 1.0), 0)), (-4, .13, put(far(door(rng, .9, False), 20), .1)), (-8, .25, put(far(door(rng, .82, False), 40), -.05)))
    return hall(rng, layers((0, 0, up), (-6, .09, cups)), 'street', 2)


def note_on_a_string(rng):
    """A note comes down on a string: DINNER, 10 MIN. It stops with a jerk and swings."""
    n = size(.22)
    string = noise(rng, n, 1900, .8, .8, 512) * move(n, .11) * restless(rng, n, 60, 3)
    stop = layers((0, 0, strike(rng, 'card', 430, .0018, 1.1, -9)), (-4, .0, sheet(rng, .14, .04, .7, .6, -12)))
    return hall(rng, layers((-6, 0, put(string, .5)), (0, .19, put(stop, .5))), 'corridor', 2)


def page_becomes_river(rng):
    """The page fills like a sail, slips off its hold and runs out as water."""
    return hall(rng, layers((0, 0, put(sheet(rng, .24, .10, 2.4, .3, -3), 0)), (-1, .15, lapping(rng, .34, 8, 1.2)), (-4, .20, splash(rng, 1.0, .5, .24))), 'open', 1)


def river_in_the_city(rng):
    """The river runs through the middle of the city, otters roll in it."""
    return hall(rng, layers((0, 0, lapping(rng, .52, 7)), (-4, .20, put(drop(rng, 330, .7, 1.6), .5))), 'street', 2)


def shoe_goes_flying(rng):
    """The otter carries her orange shoe on its belly, tips it off and through a gate: water, leather, a hollow wall."""
    return hall(rng, layers((-2, 0, splash(rng, .8, .7, .26)), (0, .20, put(shoe(rng, 'box', 150, .8), .15))), 'street', 3)


def otter_workshop(rng):
    """The cave where otters look after shoes: brushes, a little hammer, water somewhere behind."""
    brush = lambda r, u: put(layers((0, 0, flicks(r, size(.09), 3000 * move(size(.09), .04), 1500, 5200, .0005, .5)), (-4, 0, noise(r, size(.09), 2300, .8, .8, 512) * move(size(.09), .04))), 0)
    brushes = layers(*[(-1.5 * (k % 2), .15 * k, np.roll(brush(rng, 0), 0) * [1 - .5 * (k % 2), .5 + .5 * (k % 2)]) for k in range(4)])
    tap = lambda k: put(layers((0, 0, strike(rng, 'reed', 640 + 30 * k, .0012, .8, -8)), (-4, 0, strike(rng, 'carton', 260, .003, 1, -12))), .45)
    return hall(rng, layers((0, 0, brushes), (-1, .09, tap(0)), (-2, .25, tap(1)), (-1, .41, tap(2)), (-14, 0, lapping(rng, .55, 4))), 'cabin', 5)


def steps_on_the_beam(rng):
    """Her father walks to work on a beam as long as a morning: it gives under him, then his heel comes down."""
    return hall(rng, layers((-6, 0, put(creak(rng, .28, 'timber', 160, ((0, 24), (.6, 46), (1, 30))), -.32)), (0, .265, put(step(rng, 'hollow', 1, .6), -.3))), 'open', 2)


def trumpet_through_ceiling(rng):
    """The bell of a trumpet has come through the ceiling: one note, wrong and proud; plaster trickles on two heads."""
    n = size(.30)
    t = np.arange(n) / SR
    f = 233 * (1 + .012 * np.exp(-t / .03) - .02 * np.clip((t - .2) / .1, 0, 1)) * (1 + .003 * np.sin(TAU * 21 * t))
    lips = np.cumsum(f) / SR
    blow = line(n, (0, 0), (.025, 1), (.10, .8), (.22, .85), (.30, 0))
    brass = sum(np.sin(TAU * k * lips) * blow ** (1 + .22 * k) / k ** .45 for k in range(1, 15)) * restless(rng, n, 30, .8)
    plaster = scatter(rng, .30, 14, lambda r, u: strike(r, 'stone', r.uniform(900, 2600), .0006, .6, -7), 1, .4, 3, 4)
    return hall(rng, layers((0, 0, put(shape(brass, (300, 0), (1500, 0), (4000, -7), (9000, -20)), -.1)), (-3, .05, plaster), (-7, 0, put(flicks(rng, n, 500, 2000, 8000, .0005, .9), -.1))), 'small room', 1)


def whale_passes(rng):
    """The side of a whale goes past like a wall: old skin through deep water."""
    n = size(.66)
    v = line(n, (0, 0), (.28, 1), (.48, .8), (.66, 0))
    skin = through(slips(rng, n, 26 + 26 * v, .3, .6) * v, body(rng, 'rubber', 95, 1.6))[:n]
    water = around(lambda: noise(rng, n, 210 + 260 * v, .8, 1.1, 2048) * v * restless(rng, n, 7, 3))
    bubbles = scatter(rng, .5, 8, lambda r, u: drop(r, r.uniform(300, 700), .1, 1.2), 1, .8, 3)
    return hall(rng, layers((0, 0, water), (-3, 0, put(skin, (-.4, .4))), (-6, .06, bubbles)), 'big hall', 1)


def whale_click(rng, p):
    """One click of a sperm whale: a hard short knock in the water, and its echo inside the head five milliseconds later."""
    k = lambda f: layers((0, 0, strike(rng, 'reed', f, .0004, .5, -4)), (-3, 0, strike(rng, 'stone', f * .55, .0009, .7, -6)))
    return layers((0, 0, k(p)), (-5, .0052, k(p * .94)), (-11, .0104, k(p * .9)))


def buoy_listens(rng):
    """The buoy hangs before the great eye and says the only word it has: click, click."""
    return hall(rng, layers((0, 0, put(whale_click(rng, 1500), -.45)), (-1, .15, put(whale_click(rng, 1520), -.45)), (-9, .03, lapping(rng, .28, 4, 1.8))), 'library', 0)


def whales_answer(rng):
    """Whales talk: five clicks, a pause in the right place, and another one answers from the other side."""
    a = layers(*[(-abs(k - 2), t, put(whale_click(rng, 1250), -.5)) for k, t in enumerate((0, .075, .15, .27, .315))])
    b = layers(*[(-4, t, put(far(whale_click(rng, 900), 25), .6)) for t in (.40, .455)])
    return hall(rng, layers((0, 0, a), (-1, 0, b)), 'library', 1)


def strawberry_on_a_spade(rng):
    """The great-grandfather lifts a strawberry on his spade out of the snow: iron scrapes, the fruit sits down with a soft thud."""
    scrape = layers((0, 0, drag(rng, .22, .10, 'iron', 620, 1100, 2100)), (-2, 0, flicks(rng, size(.22), 2300 * move(size(.22), .1), 800, 4000, .0009, .7)))
    sits = layers((0, 0, strike(rng, 'rubber', 130, .008, 1, -16)), (-4, .001, strike(rng, 'iron', 480, .003, .06, -14)))
    return hall(rng, layers((-2, 0, put(scrape, .1)), (0, .24, put(sits, .15))), 'open', 1)


def windows_go_open(rng):
    """In every window of the house something is going on: shutters clap, a wooden frame is pushed up."""
    clap = lambda p: layers((0, 0, strike(rng, 'board', p, .002, .9, -9)), (-6, .03, strike(rng, 'latch', 1200, .0006, .6, -8)))
    return hall(rng, layers((0, 0, put(clap(330), .6)), (-1, .11, put(clap(290), -.5)), (-3, .20, put(clap(360), .2)), (-6, .08, put(drag(rng, .22, .1, 'board', 380, 1200, 1800), -.1))), 'street', 3)


def street_at_work(rng):
    """A street that is being repaired: a handsaw goes twice through a board, water runs from a can on a pot of plants."""
    def pull(dur, up):
        n = size(dur)
        v = move(n, .45 * dur)
        teeth = slips(rng, n, 210 + 190 * v, .10, .3) * v
        return layers((0, 0, through(teeth, body(rng, 'board', 420 * up, .5))[:n]), (-4, 0, noise(rng, n, 2900 * up, .7, .7, 512) * v * restless(rng, n, 80, 3)))
    n = size(.50)
    can = around(lambda: flicks(rng, n, 330 * line(n, (0, .4), (.12, 1), (.50, .3)), 700, 3200, .0022, .6))
    return hall(rng, layers((0, 0, put(pull(.19, 1), .6)), (-2, .23, put(pull(.20, 1.1), .6)), (-7, 0, can)), 'street', 3)


def flap_returns(rng):
    """The paper goes through the slot marked RETURNS and the brass flap claps to."""
    flap = layers((0, 0, strike(rng, 'brass', 760, .0010, .10, -8)), (-2, .001, strike(rng, 'latch', 1350, .0006, .6, -8)), (-5, .055, strike(rng, 'brass', 800, .0009, .08, -9)))
    return hall(rng, layers((-4, 0, put(drag(rng, .13, .05, 'paper', 400, 2000, 3300), .6)), (0, .10, put(flap, .6))), 'street', 2)


def cards_rain(rng):
    """Answers keep falling on the heap on the stairs, card on card."""
    card = lambda r, u: layers((0, 0, strike(r, 'card', r.uniform(330, 620), .0016, 1, -8)), (-3, 0, sheet(r, .09, .02, .6, .5, -12)))
    return hall(rng, layers((0, 0, scatter(rng, .34, 8, card, 1, .8, 2.5)), (-7, 0, put(sheet(rng, .42, .2, 1.4, .4, -9), 0))), 'corridor', 1)


def keys_and_socks(rng):
    """Father walks round and round on the carpet of notes in his socks; the keys hang in the open door and tick."""
    sock = lambda: layers((0, 0, strike(rng, 'rubber', 84, .013, 1.1, -22)), (-6, .01, strike(rng, 'board', 125, .009, .9, -20)))
    keys = scatter(rng, .30, 7, lambda r, u: strike(r, 'latch', r.uniform(1700, 3300), .0004, .5, -7), 1, .2, 3, 4)
    return hall(rng, layers((0, 0, put(sock(), -.5)), (-1, .30, put(sock(), -.35)), (-3, .10, keys + 0)), 'small room', 2)


def stair_creaks(rng):
    """She sits down beside you on the stairs, the old step says something."""
    return hall(rng, layers((0, 0, put(creak(rng, .30, 'timber', 185, ((0, 30), (.35, 62), (1, 24))), .35)), (-5, .02, put(strike(rng, 'box', 118, .009, 1, -22), .35))), 'corridor', 1)
