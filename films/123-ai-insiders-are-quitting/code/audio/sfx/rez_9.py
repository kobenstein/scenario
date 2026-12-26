"""Recipes for chapter 9 (15:35 to 18:39): the farmer and the air brake, dinner in the garden, the people in the morning light."""
from klang import *


def train_on_trestle(rng):
    """A freight train runs over a wooden trestle, men on the roofs: wheel sets over the rail joints, the timber below answers; then a car close by."""
    far_ = layers(*[(-4 + 1.2 * k, t, put(far(joint(rng, 1.2), 30), -.5 + .12 * k)) for k, t in enumerate((.03, .085, .23, .285))])
    near_ = layers((0, .43, put(joint(rng), -.15)), (-1, .492, put(joint(rng), .2)))
    n = size(.95)
    v = line(n, (0, 0), (.10, .5), (.36, .6), (.50, 1), (.95, 0))
    bed = layers((0, 0, noise(rng, n, 115, .7, .9, 4096) * v * restless(rng, n, 15, 2)), (-3, 0, through(patter(rng, n, 420 * v, .9), body(rng, 'timber', 88, 1.1))[:n]), (-9, 0, noise(rng, n, 1500, .9, .9) * v * restless(rng, n, 24, 3)))
    return hall(rng, layers((0, 0, far_), (0, 0, near_), (-4, 0, put(bed, (-.2, .2)))), 'valley')


def tape_measure(rng):
    """The tape that measured half a mile snaps back into its case: thin steel that sings up, and a hard end."""
    n = size(.26)
    v = line(n, (0, .5), (.16, 1), (.26, .9))
    run = through(slips(rng, n, 160 + 560 * (np.arange(n) / n) ** 1.6, .22, .6) * v, body(rng, 'steel', 1050, .10))[:n]
    end = layers((0, 0, strike(rng, 'latch', 1050, .0004, .9, -6)), (-3, .001, strike(rng, 'plastic', 360, .0016, 1.1, -10)), (-9, .034, strike(rng, 'latch', 1200, .0004, .7, -6)))
    return hall(rng, layers((-3, 0, put(run, (.5, .05))), (-7, 0, put(noise(rng, n, 5200, .8, .7, 512) * v * restless(rng, n, 80, 3), (.5, .05))), (0, .255, put(end, 0))), 'open', 4)


def air_brake(rng):
    """The air brake of the passenger train: the shoes sit on the wheels, the air leaves the pipe."""
    n = size(.72)
    v = line(n, (0, 0), (.022, 1), (.14, .75), (.40, .35), (.72, 0))
    air = layers((0, 0, noise(rng, n, 3300 * (.65 + .35 * v), .9, .9) * v * restless(rng, n, 40, 2)), (-5, 0, noise(rng, n, 520, .7, .9) * v ** 1.4))
    shoes = layers((0, 0, strike(rng, 'iron', 205, .0018, .35, -9)), (-4, .021, strike(rng, 'iron', 176, .002, .35, -9)))
    return hall(rng, layers((0, .02, put(air, .45)), (-1, 0, put(shoes, .55)), (-6, .012, put(far(strike(rng, 'iron', 190, .002, .35, -9), 20), -.2))), 'open', 5)


def board_falls(rng):
    """The board TOO EXPENSIVE comes off, turns over in the air and lands: it is the lid of a coffin."""
    nails = layers((0, 0, strike(rng, 'board', 420, .0008, 1, -5)), (-4, .05, strike(rng, 'latch', 1100, .0004, .7, -7)))
    fall = gust(rng, .50, .40, 90, 520, .5)
    slam = layers((0, 0, strike(rng, 'box', 92, .004, 1.5, -10)), (-2, .001, strike(rng, 'board', 235, .0016, 1.2, -8)), (-4, .031, strike(rng, 'box', 99, .004, 1.2, -13)), (-10, .004, puff(rng, size(.2), 700, .9, 1, .05, .01)))
    return hall(rng, layers((-9, 0, put(nails, .1)), (-9, .12, put(fall, (.1, -.1))), (0, .592, put(slam, -.08))), 'workshop', 3)


def coffin_lid(rng):
    """Something pushes from inside: the lid of the coffin lifts by a finger, its wood groans; he leans on it and it drops back."""
    inside = strike(rng, 'box', 96, .008, 1.2, -18)
    groan = creak(rng, .35, 'timber', 148, ((0, 15), (.45, 37), (1, 19)), breath=-14)
    drop = layers((0, 0, strike(rng, 'box', 124, .004, 1.3, -11)), (-5, .001, strike(rng, 'board', 340, .0013, 1, -10)), (-13, .012, strike(rng, 'latch', 900, .0005, .6, -8)))
    return hall(rng, layers((-5, 0, put(inside, -.1)), (-3, .02, put(groan, (-.2, -.05))), (0, .395, put(drop, -.1))), 'workshop', 2)


def telegraph_strip(rng):
    """The sounder clicks out its last letters, then the managers pull the paper strip tight."""
    sounder = lambda down: layers((0, 0, strike(rng, 'latch', 1350 if down else 1050, .0004, .8, -6)), (-4, .0008, strike(rng, 'box', 270, .002, 1, -10)))
    code = layers(*[(rng.normal(0, .8), t, put(sounder(k % 2 == 0), .65)) for k, t in enumerate((.02, .075, .135, .19, .25, .36))])
    pull = layers((0, 0, sheet(rng, .16, .09, .9, .9, -8)), (-2, .10, strike(rng, 'paper', 340, .0012, 1.4, -4)))
    return hall(rng, layers((0, 0, code), (-1, .29, put(pull, (-.4, .3)))), 'small room', 4)


def couplers(rng):
    """The test train is braked by hand and too late: the cars run into each other, coupling after coupling, from left to right."""
    hit = lambda p: layers((0, 0, strike(rng, 'iron', p, .0009, .5, -6)), (-2, .0008, strike(rng, 'iron', 2.4 * p, .0005, .3, -7)), (-4, .001, strike(rng, 'box', 98, .005, 1, -16)))
    return hall(rng, layers((0, .008, put(hit(172), -.6)), (-1, .072, put(hit(188), -.15)), (-2, .128, put(hit(165), .25)), (-4, .18, put(hit(196), .6))), 'open', 7)


def fifty_cars_stand(rng):
    """Fifty cars, and all of them stand: the couplings take up their last slack along the whole train, steam sinks out of the engine."""
    slack = layers(*[(-1.3 * k, .02 + .058 * k + rng.uniform(0, .012), put(far(strike(rng, 'iron', rng.uniform(165, 235), .0011, .4, -8), 12 + 14 * k), -.6 + .2 * k)) for k in range(7)])
    n = size(1.0)
    steam = noise(rng, n, 1900, 1.0, .9) * line(n, (0, 0), (.13, 1), (.40, .5), (1.0, 0)) * restless(rng, n, 25, 2)
    return hall(rng, layers((0, 0, slack), (-3, .03, put(steam, .4)), (-5, .02, put(chuff(rng, .5, 300, .03), .4))), 'valley', 2)


def out_of_the_tunnel(rng):
    """The steam train comes out of the page of law as out of a tunnel: three strokes of the engine, wheels on the joints."""
    strokes = layers(*[(-1.0 * abs(1 - k), .02 + .165 * k, put(chuff(rng, .30, 430 - 25 * k), .1 + .15 * k)) for k in range(3)])
    wheels = layers(*[(-1.5, t, put(joint(rng), p)) for t, p in ((.08, -.3), (.135, -.1), (.315, .1), (.37, .25))])
    rods = roll(rng, .56, lambda n: line(n, (0, .4), (.25, 1), (.56, .1)), 'iron', 105, .7, 3, -14)
    return hall(rng, layers((0, 0, strokes), (-2, 0, wheels), (-6, 0, put(rods, .1))), 'big hall', 1)


def express(rng):
    """A modern express runs into the station towards us: air first, then the hum of the bogies, clean welded rails."""
    n = size(1.0)
    v = line(n, (0, 0), (.20, .45), (.44, 1), (.60, .7), (1.0, 0))
    train = layers((0, 0, noise(rng, n, 420 + 520 * v, .8, .9) * v ** 1.2 * restless(rng, n, 11, 1.5)), (-2, 0, noise(rng, n, 120, .7, .8, 4096) * v), (-8, 0, noise(rng, n, 2600, .9, .8) * v ** 1.8 * restless(rng, n, 30, 2)),
                   (-9, 0, through(slips(rng, n, 118 + 70 * v, .03, .1), body(rng, 'iron', 230, .2))[:n] * v))
    return hall(rng, put(train, (-.25, .75), v), 'big hall', -2)


def band_flies(rng):
    """The paper band with the six days is torn off the street and flies away over the roofs, fluttering."""
    n = size(.80)
    v = line(n, (0, .5), (.14, 1), (.50, .8), (.80, 0))
    beat = .35 + .65 * np.abs(np.sin(np.pi * np.cumsum(line(n, (0, 15), (.25, 24), (.80, 17))) / SR)) ** 1.6
    band = layers((0, 0, noise(rng, n, 620 + 500 * v, .8, 1.0) * v * beat), (-3, 0, flicks(rng, n, 1200 * v * beat, 1400, 7500, .0006, 1.0) * beat), (-3, 0, through(patter(rng, n, 240 * v * beat, .8) * beat, body(rng, 'paper', 240, 1.3))[:n]))
    return hall(rng, layers((-2, 0, put(tear(rng, .10, 360), -.1)), (0, .06, put(band, (0, .8), v)), (-5, .02, put(gust(rng, .7, .25, 110, 620, .5), (-.1, .6)))), 'street', 2)


def table_slap(rng):
    """They laugh: a flat hand comes down on the garden table, the glasses jump and land again one after the other."""
    slap = layers((0, 0, strike(rng, 'timber', 118, .0035, .9, -9)), (-1, 0, puff(rng, size(.06), 1100, .9, .8, .010, .0004)), (-5, .001, strike(rng, 'box', 84, .006, .8, -18)))
    glass = lambda p: layers((0, 0, strike(rng, 'glass', p, .0004, .20, -8)), (-4, .0005, strike(rng, 'timber', 240, .002, .8, -12)))
    seats = ((.30, 1610, 0), (.12, 1440, .012), (-.12, 1520, .027), (-.35, 1340, .046), (-.5, 1230, .060))
    jump = [(rng.normal(-3, 1.5), .012 + t, put(glass(p), pan)) for pan, p, t in seats]
    land = [(rng.normal(0, 1.5), .150 + t, put(glass(.98 * p), pan)) for pan, p, t in seats]
    plates = scatter(rng, .12, 5, lambda r, u: strike(r, 'clay', r.uniform(900, 1500), .0005, .6, -8), 1, .5)
    return hall(rng, layers((0, 0, put(slap, .35)), (-7, 0, layers(*jump)), (-3, 0, layers(*land)), (-12, .01, plates)), 'open', 5)


def salt_in_glass(rng):
    """Two wine glasses, one upside down on the other: salt runs through the stems from one into the other, an hourglass for the table."""
    n = size(.95)
    v = line(n, (0, 0), (.10, .9), (.45, 1), (.72, .8), (.95, 0))
    grains = flicks(rng, n, 3800 * v * restless(rng, n, 21, 2), 4200, 11000, .00026, .7) * v
    bowl = through(patter(rng, n, 900 * v, .8), body(rng, 'glass', 980, .20))[:n]
    return hall(rng, layers((0, 0, put(grains, .1)), (-3, 0, put(bowl, .12)), (-8, 0, put(noise(rng, n, 2300, .8, .8) * v, .1))), 'small room', 2)


def they_walk(rng):
    """People with boxes in the morning light, side by side towards us: many soft steps in short grass, no two together."""
    steps = [(rng.normal(-1, 2), t, put(step(rng, 'earth', rng.uniform(.8, 1.2)), p)) for t, p in zip((.0, .055, .13, .19, .245, .30, .36, .43, .50), (.05, -.6, .5, -.25, .75, -.05, -.75, .35, .0))]
    return hall(rng, layers((0, 0, layers(*steps)), (-10, 0, breeze(rng, .85, .3) * line(size(.85), (0, 0), (.1, 1), (.5, 1), (.85, 0))[:, None])), 'open', 3)


def tag_turns(rng):
    """The luggage tag at the box turns round on its string: stiff card, a flick, a tap against the cardboard."""
    turn = layers((0, 0, sheet(rng, .20, .09, .7, .9, -6)), (-4, .03, gust(rng, .18, .08, 300, 1300, .5)))
    tap = layers((0, 0, strike(rng, 'card', 340, .0014, 1.1, -7)), (-5, .001, strike(rng, 'carton', 140, .004, 1, -14)))
    return hall(rng, layers((-2, 0, put(turn, (-.1, .1))), (0, .20, put(tap, .02)), (-9, .245, put(strike(rng, 'card', 390, .0012, 1, -8), .02))), 'open', 4)


def yellow_strip(rng):
    """The pen has written TIME and leaves the card, the sleeve goes with it. From the left a yellow strip of paper slides in under the perforation."""
    lift = writing(rng, [(0, .045, .8)], 'pencil')
    sleeve = fabric(rng, .19, .08, .7, .55)
    strip = layers((0, 0, sheet(rng, .22, .10, .8, .8, -9)), (-4, .01, drag(rng, .20, .09, 'paper', 300, 2300, 3400)))
    return hall(rng, layers((-7, .015, put(lift, .15)), (-5, .035, put(sleeve, (.2, .6))), (0, .25, put(strip, (-.35, .10)))), 'open', 3)


def film_strips(rng):
    """Strips of film shoot in from the right, perforation after perforation, whip through the air and pull straight: they go on drawing the town."""
    n = size(.24)
    v = line(n, (0, .3), (.09, 1), (.20, .8), (.24, 0))
    rattle = layers((0, 0, through(slips(rng, n, 70 + 85 * v, .10, .5) * v, body(rng, 'plastic', 520, .7))[:n]), (-6, 0, flicks(rng, n, 1500 * v, 1900, 7000, .0005, .9) * v))
    whip = gust(rng, .26, .15, 210, 1250, .8)
    taut = lambda p: layers((0, 0, strike(rng, 'plastic', p, .0009, 1.1, -5)), (-3, .001, strike(rng, 'card', 1.9 * p, .0008, 1, -8)))
    return hall(rng, layers((-2, .01, put(rattle, (.75, .25))), (-3, .01, put(whip, (.8, .2), v)), (0, .205, put(taut(390), .25)), (-4, .248, put(taut(450), .6)), (-8, .285, put(taut(520), .75))), 'open', 4)


def button_and_theatre(rng):
    """The paper button is pressed and springs back; under it a paper theatre unfolds, wing after wing, and stands."""
    down = layers((0, 0, strike(rng, 'card', 190, .003, 1.2, -9)), (-2, .005, strike(rng, 'latch', 820, .0005, .9, -8)), (-5, 0, strike(rng, 'plastic', 240, .003, 1.2, -13)))
    up = layers((0, 0, strike(rng, 'latch', 1050, .0004, .7, -7)), (-3, .001, strike(rng, 'card', 310, .0018, 1, -9)))
    fold = [(-5 + .9 * k, .47 + .062 * k, put(layers((0, 0, sheet(rng, .13, .04, 1.0, .9, -5)), (0, .045, strike(rng, 'card', 330 - 18 * k, .0014, 1.1, -8))), (-.4, .4, -.2, .25, 0)[k])) for k in range(5)]
    return hall(rng, layers((0, .02, put(down, .1)), (-5, .385, put(up, .1)), (-1, 0, layers(*fold))), 'paper world', 6)


def quiet_morning(rng):
    """A pause: we go through the gold of the pin into the morning. Only air."""
    n = size(1.70)
    return breeze(rng, 1.70, .25, 340) * line(n, (0, 0), (.45, .8), (1.05, 1), (1.70, 0))[:, None]
