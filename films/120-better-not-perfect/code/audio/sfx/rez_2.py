"""Recipes for chapter 2 (2:28 to 5:22), a little better, day after day. Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def board_across(rng):
    """The child is gone, one shoe stays behind; a board swings in across the empty frame."""
    return hall(rng, layers((-7, 0, put(gust(rng, .16, .11, 200, 900, .4), (.6, 0))), (0, .11, put(plank(rng, 188, .05), .1))), 'open', 1)


def slip_slides(rng):
    """Another slip of paper slides off the spoon and sails down into the crowd: NO, THANK YOU."""
    return hall(rng, layers((0, 0, put(drag(rng, .16, .08, 'card', 420, 1700, 3400), (.1, .0))), (-2, .10, put(sheet(rng, .22, .09, .7, .6, -9), (.0, -.3)))), 'big hall', -2)


def board_pushed_in(rng):
    """Under the sign PERFECT a rough board is pushed in from the right, wood on wood."""
    n = size(.36)
    v = line(n, (0, 0), (.05, .7), (.22, 1), (.36, .3))
    return hall(rng, layers((0, 0, put(drag(rng, .36, .2, 'timber', 170, 1200, 1500, v), (.9, .3))), (-7, .02, put(creak(rng, .30, 'timber', 230, ((0, 45), (1, 70))), .6))), 'night office', 3)


def crossbar_set(rng):
    """The last A of PROTOPIA gets its crossbar: a wooden pin slides in and sits."""
    sits = layers((0, 0, strike(rng, 'timber', 290, .0018, 1.2, -9)), (-3, .001, strike(rng, 'board', 520, .0014, .9, -10)), (-8, .05, strike(rng, 'timber', 310, .002, .8, -12)))
    return hall(rng, layers((-6, 0, put(drag(rng, .22, .12, 'board', 420, 1500, 2100), (.9, .6))), (0, .215, put(sits, .55))), 'workshop', 1)


def spoon_in_cup(rng):
    """The spoon goes into the pot of yogurt: a soft gulp, the handle taps on the plastic rim."""
    return hall(rng, layers((0, 0, put(drop(rng, 300, .5, 1.6), .1)), (-3, .012, put(puff(rng, size(.06), 700, .9, 1, .016, .003), .1)), (-1, .15, put(layers((0, 0, strike(rng, 'plastic', 430, .0016, 1, -10)), (-4, 0, strike(rng, 'steel', 1500, .0004, .03, -8))), .15)), (-6, .235, put(strike(rng, 'plastic', 450, .0016, .8, -10), .15))), 'kitchen', 2)


def hammers_on_scaffold(rng):
    """On the scaffold of the newest house people are at work: three blows on a nail, the planks under them answer."""
    blow = lambda k: layers((0, 0, strike(rng, 'timber', 330 + 25 * k, .0012, 1, -8)), (-3, 0, strike(rng, 'iron', 1300 + 160 * k, .0004, .06, -7)), (-6, .001, strike(rng, 'box', 150, .004, .8, -16)))
    return hall(rng, layers((0, 0, put(far(blow(0), 12), .75)), (-1, .135, put(far(blow(1), 12), .75)), (0, .27, put(far(blow(2), 12), .75))), 'street', 4)


def strip_tips_over(rng):
    """One of the painted strips tips out of the row like a loose board and falls across."""
    return hall(rng, layers((-5, 0, put(creak(rng, .16, 'timber', 210, ((0, 40), (1, 90))), .2)), (-6, .04, put(gust(rng, .16, .11, 170, 800, .4), (.2, 0))), (0, .15, put(plank(rng, 150, .055), 0))), 'street', 1)


def can_in_basket(rng):
    """The dented can lies among the leftovers in the wire basket and gives a little: a dull pop of tin, the wire ticks."""
    tin = layers((0, 0, strike(rng, 'steel', 310, .0018, .035, -9)), (-3, .002, strike(rng, 'plastic', 210, .004, 1, -14)))
    wire = lambda r, u: strike(r, 'steel', r.uniform(1300, 2600), .0003, .035, -7)
    return hall(rng, layers((0, .02, put(tin, -.1)), (-7, .05, scatter(rng, .20, 5, wire, 1, .4, 3)), (-4, .24, put(strike(rng, 'steel', 345, .002, .03, -9), -.1))), 'small room', 1)


def light_out(rng):
    """The two put their cards down; the lamp in the hallway goes out."""
    click = layers((0, 0, strike(rng, 'latch', 1050, .0006, .9, -7)), (-1, .0011, strike(rng, 'plastic', 390, .0018, 1.1, -11)), (-6, .001, strike(rng, 'box', 175, .004, .9, -16)))
    return hall(rng, put(click, .5), 'small room', 3)


def two_fingers(rng):
    """The book is taken off her head; two fingers slide off the wood above the last line."""
    skin = drag(rng, .16, .06, 'timber', 300, 700, 1300)
    book = layers((0, 0, strike(rng, 'book', 230, .005, 1.2, -13)), (-4, .01, sheet(rng, .16, .05, .8, .4, -10)))
    return hall(rng, layers((0, .02, put(book, -.4)), (-3, .24, put(skin, (.2, .6))), (-2, .23, put(strike(rng, 'timber', 240, .006, .8, -16), .2))), 'small room', 2)


def thousand_layers(rng):
    """The mountain is layered from days, thin as paper; they whisper one over the other."""
    n = size(.46)
    v = line(n, (0, 0), (.16, 1), (.32, .8), (.46, 0))
    return hall(rng, layers((0, 0, np.stack([flicks(rng, n, 2400 * v, 1500, 6500, .0005, .6) * v for _ in 'LR'], axis=1)), (-3, 0, around(lambda: drag(rng, .46, .2, 'paper', 300, 1500, 2300, v)))), 'valley', 0)


def cane_tap(rng):
    """AGE 70: you stand before the stack as an old man, the cane is set on the boards."""
    cane = layers((0, 0, strike(rng, 'rubber', 190, .004, 1, -12)), (-1, .0008, strike(rng, 'timber', 230, .003, 1.1, -12)), (-7, .001, strike(rng, 'reed', 700, .0012, .7, -10)))
    return hall(rng, layers((0, 0, put(cane, -.1)), (-6, .27, put(strike(rng, 'board', 150, .007, 1, -18), -.05))), 'big hall', 0)


def soles_ready(rng):
    """Hundreds of small shoes on the start; rubber soles scrape, they are about to run."""
    scrape = lambda r, u: layers((0, 0, drag(r, .09, .03, 'rubber', r.uniform(260, 420), 1800, 2200)), (-5, 0, strike(r, 'rubber', r.uniform(170, 260), .005, 1, -14)))
    return hall(rng, scatter(rng, .30, 12, scrape, .75, .9, 2.5), 'open', 1)


def banner_flies(rng):
    """The man has rolled the banner up; the wind takes the cloth and lays it over the hill."""
    return hall(rng, layers((0, 0, put(fabric(rng, .46, .28, 1.7, .5), (-.6, .3))), (-7, 0, put(gust(rng, .44, .28, 130, 600, .3), (-.5, .3)))), 'open', 1)


def pebble_from_shoe(rng):
    """On the top of the hill you shake your shoe out: leather, a rattle, and a pebble falls on the rock you sit on."""
    shake = layers((0, 0, strike(rng, 'carton', 170, .006, 1.1, -11)), (-4, 0, strike(rng, 'rubber', 150, .006, 1, -13)))
    pebble = lambda p: strike(rng, 'stone', p, .0008, .8, -8)
    return hall(rng, layers((0, 0, put(shake, .5)), (-5, .04, put(pebble(1300), .5)), (-1, .13, put(shake, .5)), (-6, .17, put(pebble(1500), .5)), (1, .32, put(pebble(1150), .45)), (-5, .375, put(pebble(1400), .45))), 'open', 2)


def lampshade_tips(rng):
    """In your hallway the lampshade tips on its wire and slides down: it is a telephone. Tin, a creak, then glass."""
    tin = layers((0, 0, strike(rng, 'steel', 540, .0014, .05, -9)), (-4, .001, strike(rng, 'latch', 1200, .0007, .7, -9)))
    glass = layers((0, 0, strike(rng, 'pane', 620, .0014, .8, -9)), (-3, .001, strike(rng, 'plastic', 330, .002, 1, -11)))
    return hall(rng, layers((-4, 0, put(creak(rng, .20, 'iron', 420, ((0, 40), (.6, 80), (1, 55)), breath=-14), .45)), (0, .06, put(tin, .45)), (-7, .15, put(gust(rng, .22, .12, 250, 1100, .4), .4)), (-1, .36, put(glass, .35))), 'small room', 2)


def knock_on_strawberry(rng):
    """The woman of 1926 knocks on the giant strawberry of today: beautiful, and hollow."""
    knock = lambda: layers((0, 0, strike(rng, 'box', 165, .0045, 1.6, -13)), (-3, .0005, strike(rng, 'carton', 330, .003, 1, -10)))
    return hall(rng, layers((0, 0, put(knock(), 0)), (-2, .14, put(knock(), 0))), 'small room', 3)


def door_to_the_snow(rng):
    """She opens the door: the latch, then cold air from a white field."""
    latch = layers((0, 0, strike(rng, 'latch', 940, .0006, .9, -8)), (-3, .015, strike(rng, 'iron', 360, .002, .1, -11)), (-4, .03, strike(rng, 'timber', 170, .004, .9, -16)))
    cold = around(lambda: gust(rng, .36, .2, 220, 1200, .5, 2))
    return hall(rng, layers((0, 0, put(latch, .3)), (-3, .08, cold)), 'small room', 1)


def blanket_of_pictures(rng):
    """A blanket sewn from strips of film, picture on picture; it breathes and crackles."""
    n = size(.46)
    v = line(n, (0, 0), (.14, 1), (.30, .6), (.46, 0))
    film_ = through(patter(rng, n, 210 * v, .8), body(rng, 'plastic', 420, .8))[:n]
    return hall(rng, layers((0, 0, np.stack([flicks(rng, n, 1100 * v, 1500, 6500, .0006, .8) * v for _ in 'LR'], axis=1)), (-1, 0, put(film_, 0)), (-6, 0, put(fabric(rng, .44, .16, 1.3, .3), 0))), 'small room', 1)


def blanket_becomes_snow(rng):
    """She pulls the blanket up and it is snow: cloth, then thousands of fine crystals that settle."""
    n = size(.34)
    v = line(n, (0, 0), (.10, 1), (.34, 0))
    return hall(rng, layers((0, 0, put(fabric(rng, .30, .12, 1.8, .2), (-.3, .3))), (-3, .10, np.stack([flicks(rng, n, 2600 * v, 900, 4200, .0009, .6) * v for _ in 'LR'], axis=1)), (-6, .1, put(noise(rng, n, 420, .8, 1, 2048) * v, 0))), 'open', 1)


def bucket_leaves_the_pump(rng):
    """She steps through the snow; the bucket swings, comes off her hand and flies over to the stones."""
    handle = layers((0, 0, strike(rng, 'iron', 760, .0007, .09, -7)), (-3, .035, strike(rng, 'steel', 420, .0014, .035, -10)), (-6, .11, strike(rng, 'iron', 830, .0006, .07, -8)))
    return hall(rng, layers((-1, 0, put(step(rng, 'snow'), -.2)), (0, .17, put(handle, (.0)))), 'open', 2)


def sand_from_shoe(rng):
    """The last grains run out of the shoe and tick on the floor."""
    n = size(.40)
    v = line(n, (0, .2), (.08, 1), (.24, .5), (.40, 0))
    return hall(rng, layers((0, 0, put(flicks(rng, n, 420 * v, 1600, 7000, .0006, .8), -.15)), (-2, 0, put(through(patter(rng, n, 150 * v, .8), body(rng, 'board', 420, .6))[:n], -.15))), 'small room', 2)
