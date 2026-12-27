"""Recipes for chapter 5 (11:10 to 13:53): a test that takes two years, a machine that learned to guess, and who gives out the points."""
from klang import *


def light_wall_parts(rng):
    """The wall of light is two panes as tall as a gate; they part on their rail, and behind them stands a whole hall full of women."""
    n = size(.38)
    v = line(n, (0, 0), (.10, .8), (.26, 1), (.38, 0))
    rail = layers((0, 0, roll(rng, .38, v, 'iron', 150, .4, 7, -13)[:n]), (-6, 0, drag(rng, .38, .2, 'steel', 610, 1300, 2600, v)[:n]))
    shiver = scatter(rng, .30, 9, lambda r, u: strike(r, 'pane', r.uniform(620, 1150), .0010, .8, -12), .9, .5, 2)
    return hall(rng, layers((0, 0, put(rail, 0)), (-7, .02, shiver), (-8, 0, around(lambda: noise(rng, n, 190 + 160 * v, .8, 1.0, 2048) * v ** 1.4))), 'corridor', 3)


def lottery_drum(rng):
    """A hundred thousand lots in a drum of glass: it goes round once more, paper slides up its wall and falls back, the crank squeaks in its bearing."""
    n = size(.42)
    v = line(n, (0, .2), (.12, .8), (.25, 1), (.42, 0))
    tumble = v * restless(rng, n, 9, 3)
    paper = layers((0, 0, flicks(rng, n, 1500 * tumble, 1300, 6500, .0008, 1.0) * tumble), (-3, 0, noise(rng, n, 1500 + 700 * v, .9, .9, 1024) * tumble ** 1.4 * restless(rng, n, 31, 4)))
    wall = through(patter(rng, n, 130 * tumble, .8), body(rng, 'pane', 480, .8))[:n]
    crank = creak(rng, .30, 'iron', 760, ((0, 38), (.5, 62), (1, 44)), None, -16)
    return hall(rng, layers((0, 0, put(paper, (-.12, .12))), (-4, 0, put(wall, 0)), (-10, .05, put(crank, .28))), 'big hall', 4)


def crowd_with_the_gold(rng):
    """A whole crowd carries a golden checkmark as large as a barn door into the hall: many shoes on marble in one rhythm, the poles groan under it."""
    walk = []
    for beat in (.02, .235):
        for _ in range(8):
            walk.append((rng.normal(-3, 2), max(0, beat + rng.normal(.02, .022)), put(step(rng, 'floor', rng.uniform(.9, 1.5), rng.uniform(.3, .9)), rng.uniform(-.75, -.2))))
    poles = creak(rng, .36, 'timber', 128, ((0, 24), (.5, 42), (1, 30)), None, -15)
    gold = through(patter(rng, size(.30), 26, .8), body(rng, 'steel', 260, .05))[:size(.40)]
    return hall(rng, layers((0, 0, layers(*walk)), (-5, .03, put(poles, -.45)), (-13, .03, put(gold, -.35))), 'big hall', 2)


def alone_through_the_snow(rng):
    """She was told that she is fine and walks away through the snow, a small light under the coat that nobody sees. Two steps, winter air."""
    n = size(.86)
    air = breeze(rng, .86, .25, 620) * line(n, (0, 0), (.12, 1), (.6, .9), (.86, 0))[:, None]
    return hall(rng, layers((0, .05, put(step(rng, 'snow', 1.0), -.06)), (-2, .475, put(step(rng, 'snow', .9), .06)), (-14, 0, air)), 'open', 1)


def the_answer_on_paper(rng):
    """After two years the answer is a letter in her hand: the envelope gives way, stiff paper is unfolded once and stands."""
    flap = tear(rng, .10, 520)
    unfold = layers((0, 0, sheet(rng, .24, .08, .9, 1.0, -12)), (-4, .085, strike(rng, 'paper', 300, .0022, 1.4, -8)))
    return hall(rng, layers((-6, 0, put(flap, -.05)), (0, .13, put(unfold, (-.05, .05)))), 'big hall', 3)


def along_the_dark_boxes(rng):
    """She turns away on her sole, the white coat swings round, and the first step goes along the wall of dark light boxes. Stone floor, and nobody follows."""
    one = layers((0, 0, step(rng, 'floor', .85, .25)), (-7, 0, strike(rng, 'stone', 410, .0011, 1.1, -10)))
    sole, coat, n = drag(rng, .20, .09, 'stone', 340, 1100, 2300), fabric(rng, .28, .12, .7, .35), size(.48)
    hum = buzz(rng, n, 100, 700, 1.2, -18) * line(n, (0, 0), (.05, 1), (.30, .8), (.48, 0))
    return hall(rng, layers((0, .275, put(one, .10)), (-8, 0, put(sole, .04)), (-9, .01, put(coat, .05)), (-15, 0, put(hum, -.35))), 'archive', 6)


def child_guesses(rng):
    """You as a child, a blank field gets zero points, so: a cross at B. Two strokes of a soft pencil, the second one harder, and the pencil lies down."""
    cross = writing(rng, [(0, .045, .75), (.078, .105, 1.1)], 'pencil')
    lies = layers((0, 0, strike(rng, 'timber', 820, .0009, .6, -10)), (-4, .048, strike(rng, 'timber', 850, .0009, .6, -10)), (-9, .083, strike(rng, 'timber', 835, .0009, .6, -10)))
    return hall(rng, layers((0, 0, put(cross, .12)), (-7, .27, put(lies, -.05))), 'classroom', 3)


def machine_goes_on_drawing(rng):
    """Now the pencil does not stop: with a sure even line it draws an animal that does not exist, one stroke, no lifting, no doubt."""
    n = size(.46)
    v = (.55 + .45 * np.abs(np.sin(TAU * np.array(np.arange(n) / SR) * 3.4 + .4))) * line(n, (0, 0), (.02, 1), (.42, 1), (.46, 0))
    lead = layers((0, 0, noise(rng, n, 2500 + 2300 * v, .8, .8, 512) * v ** 1.3 * restless(rng, n, 120, 3)), (-4, 0, flicks(rng, n, 1500 * v, 1700, 6400, .0004, .8) * v))
    grain = through(slips(rng, n, 240 + 260 * v, .3, .5) * v, body(rng, 'timber', 640, .5, 14))[:n]
    table = through(patter(rng, n, 190 * v, .7), body(rng, 'board', 240, .7))[:n]
    return hall(rng, layers((0, 0, put(lead, (-.05, .35))), (-3, 0, put(grain, (-.05, .35))), (-7, 0, put(table, .1))), 'classroom', 1)


def animal_held_to_the_sun(rng):
    """The pencil rolls off the sheet, edge after edge of its six sides; then the sheet with the invented animal is taken up."""
    edges, t, gap = [], 0.0, .040
    while t < .20:
        edges.append((rng.normal(-5 * t / .2, .8), t, layers((0, 0, strike(rng, 'timber', rng.uniform(880, 960), .0007, .5, -8)), (-5, 0, strike(rng, 'card', 260, .002, .8, -14)))))
        t, gap = t + gap, gap * .84
    up = layers((0, 0, sheet(rng, .32, .17, 1.3, .7, -8)), (-8, .10, strike(rng, 'paper', 210, .003, 1.6, -12)))
    return hall(rng, layers((-2, 0, put(layers(*edges), (.35, .6))), (0, .43, put(up, (.05, -.05)))), 'classroom', 2)


def sheet_over_the_table(rng):
    """The old test paper is pushed across the kitchen table between the cups."""
    n = size(.26)
    v = line(n, (0, .1), (.08, 1), (.17, .7), (.26, 0))
    slide = layers((0, 0, noise(rng, n, 1900 + 900 * v, .9, .9, 1024) * v ** 1.3 * restless(rng, n, 24, 3)), (-6, 0, flicks(rng, n, 520 * v, 1500, 5200, .0007, .9) * v), (-3, 0, through(patter(rng, n, 300 * v, .7), body(rng, 'board', 215, .7))[:n]))
    return hall(rng, layers((0, 0, put(slide, (.75, .25))), (-9, .185, put(strike(rng, 'clay', 1450, .0008, .5, -12), .30))), 'kitchen', 2)


def points_pour_down(rng):
    """Golden points, round as chewing gum balls, pour over the test paper, first a few, then all of them: hard sugar on paper on wood."""
    def ball(r, u):
        p = r.uniform(1150, 2300)
        one = layers((0, 0, strike(r, 'clay', p, .0006, .35, -9)), (-4, .0004, strike(r, 'card', .27 * p, .0019, .9, -13)))
        return layers((0, 0, one), (-8, r.uniform(.035, .07), one)) if r.random() < .5 else one
    n = size(.50)
    v = line(n, (0, 0), (.30, .8), (.44, 1), (.50, 0))
    mass = layers((0, 0, through(patter(rng, n, 420 * v, .9), body(rng, 'board', 190, .8))[:n]), (-4, 0, flicks(rng, n, 520 * v, 1300, 3800, .0013, .9) * v))
    return hall(rng, layers((0, .015, scatter(rng, .43, 40, ball, .72, .85, 2.5, -4)), (-8, 0, put(mass, 0))), 'kitchen', 1)


def company_at_the_screw(rng):
    """In the base of the tower the company walks round its own large screw: wood turns in wood and groans, above them the balls shift in the glass."""
    groan = creak(rng, .40, 'timber', 96, ((0, 17), (.4, 30), (1, 21)), None, -13)
    pawl = ratchet(rng, .34, 11, 'latch', 760, ('iron', 210), .0006)
    balls = scatter(rng, .30, 14, lambda r, u: strike(r, 'clay', r.uniform(1300, 2300), .0007, .3, -10), 1, .5, 2.5, 3)
    return hall(rng, layers((0, 0, put(groan, -.08)), (-8, .04, put(pawl, -.02)), (-8, .13, balls)), 'factory', 1)


def stage_sinks(rng):
    """The auction is over: the stage goes down with frame and hammer, heavy, on its spindles; the curtain behind it is drawn apart."""
    n = size(.48)
    v = line(n, (0, 0), (.12, .8), (.34, 1), (.48, 0))
    lift = layers((0, 0, roll(rng, .48, v, 'timber', 88, .35, 6, -16)[:n]), (-6, 0, noise(rng, n, 135, .6, .8, 4096) * v), (-11, 0, drag(rng, .48, .3, 'iron', 280, 700, 1500, v)[:n]))
    m = size(.26)
    return hall(rng, layers((0, 0, put(lift, 0)), (-3, .20, put(fabric(rng, .27, .15, 2.2, .3), (0, -.5))), (-4, .20, put(fabric(rng, .27, .15, 2.2, .3), (0, .5))), (-9, .19, rings_on_rail(rng, .25, 13, 1900, 3))), 'stage', 3)


def homework_blown_away(rng):
    """The fridge of your childhood hums; then a gust pulls your homework from under the magnet and takes it along, nobody paid for it."""
    n = size(.72)
    on = line(n, (0, 0), (.06, 1), (.52, .9), (.72, 0))
    fridge = layers((0, 0, buzz(rng, n, 50, 190, 1.1, -18) * on), (-6, 0, through(patter(rng, n, 24, .5), body(rng, 'steel', 330, .06))[:n] * on), (-9, 0, noise(rng, n, 420, .9, 1.0, 2048) * on))
    pulled = layers((0, 0, strike(rng, 'plastic', 760, .0010, .8, -10)), (-2, .012, sheet(rng, .28, .12, 1.0, .75, -6)))
    wind = gust(rng, .32, .18, 210, 820, .5)
    return hall(rng, layers((-9, 0, put(fridge, .12)), (0, .43, put(pulled, (.08, -.25))), (-3, .42, put(wind, (.4, -.6)))), 'kitchen', 2)


def boots_run_past(rng):
    """The car is gone, the crew runs after it: boots past the sheet with the one box that nobody has ticked, close to the ground."""
    boot = lambda w: layers((0, 0, step(rng, 'floor', w, .9)), (-3, 0, strike(rng, 'rubber', 132, .006, 1.1, -13)), (-7, .012, flicks(rng, size(.07), 1500 * fade(size(.07), .03, .004), 1100, 4200, .0012, .9)))
    return hall(rng, layers((0, .03, put(boot(1.4), -.45)), (-1, .205, put(boot(1.5), -.05)), (-5, .365, put(boot(1.3), .45))), 'street', 3)


def points_into_the_snow(rng):
    """A giant sows golden points over the ridge like a farmer: a handful leaves the hand, then they drop into the snow, each with a small dull hole."""
    n = size(.44)
    v = line(n, (0, 0), (.08, 1), (.30, .6), (.44, 0))
    throw = layers((0, 0, noise(rng, n, 900 + 500 * v, .9, .9, 1024) * v ** 2 * restless(rng, n, 18, 3)))
    holes = scatter(rng, .30, 17, lambda r, u: layers((0, 0, puff(r, size(.035), r.uniform(900, 1700), .8, .9, .007, .0008)), (-4, 0, strike(r, 'card', r.uniform(330, 560), .0025, .8, -14))), .9, .7, 2.5, 2)
    return hall(rng, layers((-6, 0, put(throw, (.3, .55))), (0, .12, holes), (-12, 0, breeze(rng, .44, .25, 560) * v[:, None])), 'open', 1)


def kitchen_at_night(rng):
    """Your kitchen at night, the lamp is on over the table: a room in which nothing happens yet, the glass of the bulb still ticks as it warms up."""
    n = size(.54)
    on = line(n, (0, 0), (.08, 1), (.38, 1), (.54, 0))
    air = still(rng, .54, 135, -15) * on[:, None]
    hum = layers((0, 0, buzz(rng, n, 50, 170, 1.0, -20)), (-10, 0, buzz(rng, n, 100, 900, 1.2, -16))) * on
    bulb = layers((0, .13, strike(rng, 'glass', 3100, .0003, .10, -10)), (-4, .33, strike(rng, 'glass', 2750, .0003, .10, -10)))
    return hall(rng, layers((0, 0, air), (-5, 0, put(hum, .1)), (-6, 0, put(bulb, .12))), 'kitchen', 3)


def names_struck_out(rng):
    """The felt pen draws its black bars over the last three names: broad, wet, it squeaks at the end of every stroke."""
    bars = writing(rng, [(0, .058, 1), (.078, .058, 1), (.155, .085, 1.2)], 'marker')
    n = size(.10)
    squeak = through(slips(rng, n, 620 + 260 * line(n, (0, 0), (.06, 1), (.10, .4)), .05, .2) * line(n, (0, 0), (.02, .8), (.07, 1), (.10, 0)), body(rng, 'plastic', 1900, .5))[:n]
    return hall(rng, layers((0, 0, put(bars, (.10, -.35))), (-9, .15, put(squeak, -.30)), (-6, .31, put(layers((0, 0, strike(rng, 'rubber', 210, .006, .9, -14)), (-5, 0, strike(rng, 'board', 190, .004, .7, -16))), -.32))), 'kitchen', 1)


def builders_at_the_window(rng):
    """Outside in the dark the builders of the machine press against your kitchen window: palms squeak on the pane, their voices stay behind the glass; you lower the sheet."""
    n = size(.74)
    v = line(n, (0, 0), (.08, 1), (.44, .9), (.74, 0))
    talk = shape(murmur(rng, .74, 9, 1.0), (150, 2), (500, 0), (900, -9), (2000, -22), (6000, -40)) * v[:, None]
    m = size(.11)
    skin = layers((0, 0, through(slips(rng, m, 410 + 150 * move(m, .05), .06, .3) * move(m, .05), body(rng, 'pane', 980, .7))[:m]), (-5, 0, noise(rng, m, 1700, .8, .8) * move(m, .05) ** 1.5))
    palm = layers((0, 0, strike(rng, 'pane', 240, .006, .9, -15)), (-4, 0, strike(rng, 'rubber', 170, .008, 1, -16)))
    return hall(rng, layers((0, .05, put(palm, -.45)), (-4, .20, put(skin, (-.40, -.32))), (-3, .33, put(palm, -.2)), (-8, 0, talk), (-5, .44, put(sheet(rng, .26, .12, .9, .4, -14), (.45, .5)))), 'kitchen', 2)
