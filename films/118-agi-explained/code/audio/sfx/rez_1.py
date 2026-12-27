"""Recipes for chapter 1 (0:43 to 3:15): you fill the page, two founders count it differently, General means the whole page."""
from klang import *


def pen_fills_page(rng):
    """The last line of the list by hand, FOLD A TOWEL: a person writes, every letter different and in a hurry."""
    pen = writing(rng, [(.0, .055, .8), (.085, .045, .9), (.150, .07, 1), (.245, .04, .7), (.300, .075, 1), (.400, .05, .8), (.465, .06, .9)], 'nib')
    return hall(rng, layers((0, 0, put(pen, (-.12, .22))), (-11, .002, put(shape(pen, (90, 6), (230, 2), (700, -14)), .05))), 'kitchen', 2)


def ink_blot(rng):
    """The nib stops in the middle of the line, the ink wells up, the pen is lifted; the drop swells and is a cloud as heavy as a mountain."""
    stop = writing(rng, [(0, .045, 1)], 'nib')
    n = size(.55)
    swell = line(n, (0, .1), (.10, .35), (.26, 1), (.36, .8), (.55, 0))
    cloud = layers((0, 0, noise(rng, n, 95 + 60 * swell, .7, 1.0, 4096) * swell * restless(rng, n, 11, 3)), (-7, 0, noise(rng, n, 420, .9, 1.0, 2048) * swell ** 1.6 * restless(rng, n, 19, 4)))
    return layers((-3, 0, hall(rng, layers((-4, 0, put(stop, .15)), (0, .055, put(drop(rng, 430, .3, 1.5), .15))), 'kitchen', 1)), (0, .10, around(lambda: cloud * 1.0, .5)))


def full_plate(rng):
    """Two hands and one enamel plate, FULL: pressed down it hits the gold, then the other side levers it up again in its rails."""
    hit = layers((0, 0, strike(rng, 'steel', 236, .0016, .035, -9)), (-1, .0012, strike(rng, 'timber', 168, .003, .9, -13)), (-7, .024, strike(rng, 'brass', 910, .0007, .08, -9)))
    lever = creak(rng, .30, 'iron', 330, ((0, 34), (.5, 72), (1, 58)), lambda n: line(n, (0, .1), (.10, .8), (.22, 1), (.30, .1)), -9)
    return hall(rng, layers((0, .012, put(hit, -.05)), (-3, .215, put(lever, (-.1, .2))), (-8, .24, put(drag(rng, .26, .14, 'steel', 420, 1500, 2700), (-.05, .15)))), 'open', 5)


def flag(rng):
    """The golden flag WE'RE HERE in the evening wind over the land of lines: heavy cloth, the line knocks on the pole."""
    n = size(.86)
    beat = np.zeros(n)
    for t, h in ((.03, .7), (.17, 1), (.30, .65), (.45, .9), (.60, .55), (.72, .35)):
        w = size(.10)
        i = int(t * SR)
        beat[i:i + w] = np.maximum(beat[i:i + w], h * (np.hanning(w) ** 1.3)[:n - i])
    slap = flicks(rng, n, 900 * beat ** 2, 900, 4200, .0010, .9) * beat
    cloth = layers((0, 0, noise(rng, n, 430 + 380 * beat, .8, 1.0, 2048) * beat), (-5, 0, noise(rng, n, 1900, .9, .9) * beat ** 2.4), (-7, 0, slap))
    pole = layers((0, .235, strike(rng, 'steel', 640, .0009, .05, -9)), (-4, .565, strike(rng, 'steel', 655, .0009, .05, -9)))
    wind = breeze(rng, .86, .35, 330) * line(n, (0, 0), (.1, 1), (.6, .8), (.86, 0))[:, None]
    return hall(rng, layers((0, 0, put(cloth, .02)), (-13, 0, put(pole, .12)), (-9, 0, wind)), 'open', 3)


def moon_boot(rng):
    """The moon: a boot as tall as a house stands in the dust. The weight settles, powder packs under the ribs; then it peels off and grains trickle back. No air, so no echo."""
    press = step(rng, 'snow', 1.6)
    deep = strike(rng, 'rubber', 74, .012, 1.1, -22)
    n = size(.30)
    v = line(n, (0, 0), (.09, 1), (.30, 0))
    peel = layers((0, 0, flicks(rng, n, 1900 * v, 600, 3300, .0013, .9) * v), (-3, 0, noise(rng, n, 520, .8, 1.0, 1024) * v * restless(rng, n, 40, 4)))
    grains = scatter(rng, .20, 16, lambda r, u: strike(r, 'stone', r.uniform(1500, 3600), .0003, .3, -9), 1.0, .45, 3, 9)
    return layers((0, 0, put(shape(press, (100, 3), (900, 0), (4000, -5), (9000, -12)), .12)), (-1, .008, put(deep, .10)), (-4, .52, put(peel, (.1, .3))), (-13, .56, grains))


def steps_under_the_bar(rng):
    """After the clip: the stadium holds its breath. A single person walks in from the dark, cinders under the shoes."""
    walk = layers((-2, .10, put(step(rng, 'gravel', .9), .42)), (0, .47, put(step(rng, 'gravel', 1.0), .34)))
    n = size(.95)
    hush = murmur(rng, .95, 26) * line(n, (0, 0), (.15, .8), (.55, 1), (.95, 0))[:, None]
    return layers((0, 0, hall(rng, walk, 'stadium', 6)), (-13, 0, hall(rng, hush, 'stadium', 6)))


def applause_then_dark(rng):
    """The stands applaud; then somebody throws the main switch, one bank of floodlights after the other is dead and their glow ticks."""
    clap = hands(rng, .46, 420, lambda n: line(n, (0, .8), (.10, 1), (.33, .9), (.46, .0)), 12)
    breaker = lambda p: layers((0, 0, strike(rng, 'iron', p, .0016, .30, -8)), (-1, .001, strike(rng, 'box', 92, .005, 1.0, -15)), (-5, .017, strike(rng, 'latch', 760, .0007, .8, -7)))
    n = size(.30)
    hum = buzz(rng, n, 100, 520, 1.3, -20) * fade(n, .07, .001)
    return layers((-3, 0, hall(rng, clap, 'stadium', 3)), (0, .325, hall(rng, layers((0, 0, put(breaker(182), -.7)), (-2, .075, put(breaker(168), .7))), 'stadium', 7)), (-13, .33, put(hum, 0)))


def coin_settles(rng):
    """The third coin has dropped into its box: it spins down on the wooden floor, faster and faster, and lies."""
    out, t, gap, k = [], .0, .060, 0
    while t < .40 and gap > .011:
        out.append((-10 * t / .40 + rng.normal(0, .8), t, layers((0, 0, strike(rng, 'coin', 1980 * rng.uniform(.985, 1.015), .00035, .16, -9)), (-4, .0004, strike(rng, 'board', 520, .0012, .8, -12)))))
        t, gap, k = t + gap, gap * .87, k + 1
    return hall(rng, put(layers(*out), -.25), 'small room', 2)


def tiny_floors(rng):
    """A hundred floors, in each one somebody does something for nothing: a chessman is put down, a ball is caught, needles click, a pot lid, a camera, a rope slaps the boards. All of it tiny."""
    things = [lambda r: strike(r, 'timber', r.uniform(780, 1000), .0008, .9, -9), lambda r: strike(r, 'rubber', r.uniform(240, 330), .004, 1.2, -9),
              lambda r: layers((0, 0, strike(r, 'reed', 2300, .0003, .7, -8)), (-2, .055, strike(r, 'reed', 2050, .0003, .7, -8))), lambda r: strike(r, 'steel', r.uniform(900, 1300), .0006, .06, -8),
              lambda r: layers((0, 0, strike(r, 'latch', 1600, .0003, .6, -6)), (-3, .032, strike(r, 'latch', 1250, .0004, .6, -6))), lambda r: strike(r, 'board', r.uniform(300, 420), .0014, 1, -7),
              lambda r: strike(r, 'clay', r.uniform(1100, 1700), .0005, .7, -8), lambda r: puff(r, size(.08), 2100, .8, .8, .02, .004)]
    order = list(rng.permutation(8)) * 4
    out = scatter(rng, .50, 24, lambda r, u: far(things[order[int(u * 23.9)]](r), r.uniform(10, 40)), 1.0, .9, 3.0, 3)
    return hall(rng, out, 'night office', 2)


def checks_keep_coming(rng):
    """Below the two who argue two more golden checkmarks jump up, one floor after the other. The two strokes, small and quick."""
    return hall(rng, layers((-1, .005, put(far(haken(rng, .3), 14), -.12)), (0, .175, put(far(haken(rng, .35), 8), -.06))), 'open', 6)


def one_given_away(rng):
    """Your own message hops from the telephone onto the page, lies on the box of SMALL TALK for a blink and is the checkmark. Close by, on your table."""
    lands = layers((0, 0, strike(rng, 'card', 250, .0035, 1.1, -13)), (-6, .001, fingertip(rng, 'paper', .004)))
    return hall(rng, layers((-6, .0, put(lands, .22)), (0, .098, put(haken(rng, 1.0, .1), .22))), 'kitchen', 2)


def tag_falls(rng):
    """The tag HUMAN has slipped off its string, slaps flat on the boards of the stage, tips once more and lies."""
    flat = layers((0, 0, strike(rng, 'card', 210, .0016, 1.2, -7)), (-1, 0, puff(rng, size(.05), 900, .9, .8, .009, .0004)), (-3, .001, strike(rng, 'box', 104, .005, .9, -17)))
    tip = layers((0, 0, strike(rng, 'card', 330, .0011, 1, -8)), (-6, .001, strike(rng, 'board', 260, .002, .8, -13)))
    return hall(rng, layers((0, .02, put(flat, -.1)), (-8, .125, put(tip, -.06)), (-13, .185, put(tip, -.08)), (-11, .06, put(drag(rng, .12, .03, 'card', 300, 1500, 2600), (-.1, -.04)))), 'stage', 4)


def phone_buzzes(rng):
    """Noon in the park. The telephone lies face down on the table and buzzes twice, the ice in the glass beside it trembles; nobody picks it up."""
    def buzzes(dur):
        n = size(dur)
        v = line(n, (0, 0), (.025, 1), (dur - .04, .95), (dur, 0))
        motor = slips(rng, n, 164 + 7 * v, .015, .12) * v
        return layers((0, 0, through(motor, body(rng, 'plastic', 330, .55))[:n + 900]), (-4, 0, through(motor * restless(rng, n, 33, 2), body(rng, 'box', 150, .6))[:n + 900]), (-10, 0, flicks(rng, n, 700 * v, 1500, 5000, .0006, .8) * v))
    ice = scatter(rng, .62, 13, lambda r, u: strike(r, 'glass', r.uniform(2300, 3400), .0003, .10, -9), 1, .1, 3) * [1.0, .6]
    n = size(.86)
    park = breeze(rng, .86, .30, 700) * line(n, (0, .5), (.12, 1), (.6, 1), (.86, 0))[:, None]
    phone = layers((0, 0, put(buzzes(.21), .45)), (.5, .45, put(buzzes(.27), .45)))
    return layers((0, 0, hall(rng, layers((0, 0, phone), (-14, .03, ice)), 'open', 3)), (-14, 0, park))


def onto_general(rng):
    """Everybody skips the middle step; you are the first to tread on it. Coat, dry leaves that give way, then the whole foot on the stone. After that the word: General."""
    n = size(.40)
    v = line(n, (0, .1), (.13, .8), (.30, .5), (.40, .1))
    leaves = layers((0, 0, flicks(rng, n, 1100 * v, 1300, 6500, .0008, 1.0) * v), (-4, 0, noise(rng, n, 2300, .9, .9) * v ** 1.5 * restless(rng, n, 30, 5)))
    foot = layers((0, 0, step(rng, 'floor', 1.5, .8)), (-3, 0, strike(rng, 'stone', 128, .006, 1.2, -16)), (-3, .004, sheet(rng, .16, .03, .5, 1.0, -14)))
    return hall(rng, layers((-10, 0, put(fabric(rng, .30, .12, 1.1, .5), (-.3, 0))), (-8, .05, put(leaves, (-.1, .2))), (0, .365, put(foot, .08))), 'stadium', 5)


def bill_becomes_box(rng):
    """The slip with the wrong sum turns over and is the lid of a game nobody knows: thin paper that whips round, then stiff cardboard on the cloth."""
    turn = layers((0, 0, sheet(rng, .22, .11, .75, .9, -8)), (-8, .02, gust(rng, .20, .10, 260, 1100, .5)))
    box = layers((0, 0, strike(rng, 'carton', 146, .005, 1.2, -11)), (-4, .001, strike(rng, 'card', 270, .0022, 1, -9)), (-9, .020, strike(rng, 'timber', 132, .006, .7, -18)))
    return hall(rng, layers((-3, 0, put(turn, (-.12, .12))), (0, .185, put(box, 0))), 'kitchen', 2)


def evening_meadow(rng):
    """Seven ages of you on a hill in the last sun: a meadow in the evening, crickets, a light wind in the string of the kite."""
    n = size(.95)
    v = line(n, (0, 0), (.10, 1), (.55, 1), (.95, 0))[:, None]
    return hall(rng, layers((0, 0, crickets(rng, .95, 6, 3900, 34) * v), (-3, 0, breeze(rng, .95, .3, 420) * v)), 'open', 2)


def page_in_the_canyon(rng):
    """A canyon of books, and far below you turn a page of the only one you hold; the shelves give it back late."""
    page_ = layers((0, 0, sheet(rng, .32, .13, 1.0, .75, -8)), (-5, .235, strike(rng, 'paper', 230, .004, 1.4, -10)))
    return hall(rng, put(page_, (.14, -.14)), 'library', 5)
