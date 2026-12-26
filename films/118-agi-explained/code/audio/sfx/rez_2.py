"""Recipes for chapter 2 (3:15 to 5:40): games without rules, a proof nobody has read, and a man with a blackboard full of questions."""
from klang import *


def joints_run_to_us(rng):
    """After the cut: the white plain gets its joints. One after the other they race from the horizon to our feet, a blade through plaster that knocks where it stops, and the first tiles sit loose."""
    runs = []
    for k, (t, side, p) in enumerate(((0, .05, 430), (.085, -.5, 480), (.165, .55, 455), (.235, -.8, 510))):
        n = size(.17)
        near = line(n, (0, 0), (.09, .35), (.155, 1), (.17, 0))
        cut = layers((0, 0, through(slips(rng, n, 90 + 330 * near, .25, .7) * near, body(rng, 'stone', p, .45))[:n]), (-8, 0, flicks(rng, n, 800 * near, 1100, 4200, .0008, 1.2) * near), (-13, 0, noise(rng, n, 1300 + 900 * near, .9, .8, 512) * near ** 2))
        stop = layers((0, 0, strike(rng, 'stone', p, .0013, .9, -11)), (-8, .001, strike(rng, 'clay', 2.2 * p, .0006, .28, -14)))
        runs += [(-3 - k, t, put(cut, (0, side))), (-1 - k, t + .155, put(stop, side))]
    loose = layers((0, 0, strike(rng, 'stone', 390, .0018, .9, -12)), (-5, .047, strike(rng, 'stone', 415, .0015, .8, -12)))
    return hall(rng, shape(layers(*runs, (-5, .50, put(loose, -.15))), (100, 0), (3000, 0), (9000, -9)), 'open', 7)


def sign_out_of_the_floor(rng):
    """RULES: between the blocks a wooden board rises out of a slot in the floor, runs in its grooves and stops with a knock. Nothing is written on it."""
    n = size(.27)
    v = line(n, (0, 0), (.06, 1), (.20, .8), (.27, .2))
    groove = layers((0, 0, drag(rng, .27, .08, 'timber', 310, 1500, 1900, v)[:n]), (-5, 0, noise(rng, n, 230 + 130 * v, .8, 1.0, 2048) * v))
    stop = layers((0, 0, strike(rng, 'board', 205, .0026, 1.0, -11)), (-5, .0, strike(rng, 'box', 98, .006, .8, -18)))
    return hall(rng, layers((-3, 0, put(groove, (-.05, .05))), (0, .245, put(stop, 0))), 'open', 5)


def cube_lands(rng):
    """You pressed a button and over there a cube jumped: as large as a wardrobe, hollow, it comes down on the tiles and tips once more."""
    down = layers((0, 0, strike(rng, 'box', 104, .005, 1.1, -14)), (-1, .0008, strike(rng, 'timber', 330, .0019, 1.0, -10)), (-6, .001, strike(rng, 'stone', 620, .0009, .9, -9)))
    again = layers((0, 0, strike(rng, 'timber', 365, .0016, .8, -10)), (-4, 0, strike(rng, 'box', 118, .004, .8, -16)))
    dust = scatter(rng, .16, 9, lambda r, u: strike(r, 'stone', r.uniform(1400, 3000), .0004, .3, -8), 1.2, .4, 3, 8)
    return hall(rng, layers((0, .008, put(down, .32)), (-8, .125, put(again, .34)), (-14, .185, put(again, .33)), (-15, .03, dust)), 'open', 6)


def bulbs_switch_on(rng):
    """The light of the game jumps into a bulb of the scoreboard, then into its neighbours: heavy relays pull, ring after ring, and cold glass ticks."""
    def bulb(r, u):
        return layers((0, 0, strike(r, 'latch', r.uniform(900, 1500), .0006, .6, -8)), (-7, .003, strike(r, 'glass', r.uniform(2100, 3300), .0003, .12, -9)))
    n = size(.40)
    hum = buzz(rng, n, 100, 520, 1.2, -16) * line(n, (0, 0), (.12, .4), (.34, 1), (.40, 0))
    ring_ = layers((-2, .0, scatter(rng, .004, 1, bulb, 1, .1, 1)), (-2, .105, scatter(rng, .030, 7, bulb, 1, .3, 2)), (-1, .195, scatter(rng, .034, 10, bulb, 1, .5, 2)), (0, .275, scatter(rng, .036, 14, bulb, 1, .7, 2)))
    relay = layers(*[(0, t, strike(rng, 'iron', 168, .0035, .16, -14)) for t in (.105, .195, .275)])
    return hall(rng, layers((0, 0, ring_), (-6, 0, put(relay, 0)), (-14, 0, put(hum, .1))), 'stadium', 5)


def half_a_bulb(rng):
    """Half a point: one single bulb burns, and only half of it. The filament sings unsteadily in the glass, all the others are dead."""
    n = size(.50)
    alive = line(n, (0, 0), (.05, 1), (.20, .8), (.25, .35), (.30, 1), (.42, .8), (.50, 0)) * restless(rng, n, 13, 3)
    wire = through(slips(rng, n, 100, .004, .12) * alive, body(rng, 'glass', 640, .25, 18))[:n]
    glow = layers((0, 0, buzz(rng, n, 100, 1100, 1.5, -10) * alive), (-3, 0, wire), (-12, 0, flicks(rng, n, 160 * alive, 2600, 7000, .0004, 1.0)))
    tick = layers((0, .235, strike(rng, 'glass', 2500, .0003, .10, -9)))
    return hall(rng, layers((0, 0, put(glow, -.15)), (-8, 0, put(tick, -.1))), 'stadium', 2)


def leaning_back(rng):
    """Be honest, that felt good: in the empty stands you lean back, the folding seat gives way, hinge and wood say so."""
    seat = creak(rng, .34, 'timber', 262, ((0, 26), (.35, 58), (.7, 40), (1, 24)), lambda n: line(n, (0, .1), (.08, 1), (.20, .55), (.27, .8), (.34, 0)), -13)
    hinge = creak(rng, .22, 'iron', 690, ((0, 44), (1, 62)), None, -16)
    coat = fabric(rng, .30, .10, 1.2, .5)
    heels = layers((0, 0, strike(rng, 'plastic', 260, .003, .7, -12)), (-3, .036, strike(rng, 'plastic', 285, .003, .7, -12)))
    return hall(rng, layers((0, .02, put(seat, .15)), (-8, .07, put(hinge, .18)), (-9, 0, put(coat, .1)), (-7, .37, put(heels, -.18))), 'stadium', 3)


def fence_sings(rng):
    """The golden wire between what it can and what is ours: every wire of the fence is taut, the wind plays on them, two posts pass close by."""
    n = size(.46)
    v = line(n, (0, 0), (.10, .8), (.30, 1), (.46, 0))
    y = np.zeros(n)
    for f in (281, 316, 354, 421, 473, 531, 630, 708):
        y += formant(rng.standard_normal(n), f * rng.uniform(.985, 1.015), .035) * restless(rng, n, 9, 5) + .5 * formant(rng.standard_normal(n), 2.01 * f, .03) * restless(rng, n, 9, 5)
    wires = scatter(rng, .34, 9, lambda r, u: strike(r, 'steel', r.uniform(560, 1500), .0006, .10, -10), 1, .8, 3)
    post = lambda: layers((0, 0, puff(rng, size(.11), 260, .9, 1.0, .026, .02)), (-9, .012, strike(rng, 'timber', 240, .003, .7, -14)))
    return hall(rng, layers((0, 0, put(y * v, (.3, -.2))), (-5, .02, wires), (-3, .20, put(post(), (.6, -.3))), (-3, .335, put(post(), (.6, -.4)))), 'open', 3)


def net_becomes_quilt(rng):
    """After the clip: the net fills like a sail over your bed, sinks and is the patchwork quilt, stitched, thick, warm."""
    n = size(.46)
    v = line(n, (0, 0), (.18, 1), (.34, .6), (.46, 0))
    sail = around(lambda: noise(rng, n, 170 + 290 * v, .8, 1.0, 2048) * v ** 1.4 * restless(rng, n, 10, 3), .4)
    down = layers((0, 0, strike(rng, 'card', 82, .012, 1.3, -20)), (-3, 0, puff(rng, size(.13), 300, .9, 1.0, .030, .005)))
    return hall(rng, layers((0, 0, sail), (-1, .02, put(fabric(rng, .42, .22, 2.6, .2), (.4, -.2))), (-3, .335, put(down, -.1))), 'small room', 2)


def climbers_hang_on_the_line(rng):
    """The best minds hang at every height of the line in the tower of books and get no farther: the rope takes their weight and groans, a shoe looks for hold on the spines."""
    rope = creak(rng, .36, 'timber', 150, ((0, 26), (.45, 58), (1, 30)), None, -13, .16)
    shoe = layers((0, 0, drag(rng, .11, .04, 'book', 250, 900, 1900)), (-3, .092, strike(rng, 'book', 190, .003, 1, -14)))
    return hall(rng, layers((0, 0, put(rope, .22)), (-4, .215, put(far(shoe, 9), .30))), 'library', 4)


def misses_by_a_hair(rng):
    """A million dollars on a card at the end of the line: fingertips brush along its lower edge, do not get hold of it, and it swings on its string."""
    n = size(.10)
    v = move(n, .04, .9)
    skin = layers((0, 0, noise(rng, n, 1500 + 700 * v, .9, .9, 512) * v * restless(rng, n, 60, 3)), (-3, 0, through(slips(rng, n, 190 * (1 + v), .25, .5) * v, body(rng, 'card', 330, 1))[:n]))
    swing = lambda w: layers((0, 0, puff(rng, size(.16), 300, .8, 1.0, .040, .035)), (-4, .02, flicks(rng, size(.12), 260 * move(size(.12), .05), 900, 3600, .0012, .9)))
    string = creak(rng, .30, 'reed', 540, ((0, 19), (.5, 30), (1, 20)), None, -18)
    return hall(rng, layers((0, 0, put(skin, (.10, .22))), (-4, .11, put(swing(1), (.1, -.15))), (-8, .36, put(swing(1), (-.1, .15))), (-8, .16, put(string, 0))), 'library', 3)


def night_over_the_roofs(rng):
    """The town sleeps, roof behind roof, no window is lit: night air in the lanes, before the new star rises."""
    n = size(.56)
    v = line(n, (0, 0), (.12, 1), (.38, 1), (.56, 0))
    lanes = around(lambda: layers((0, 0, noise(rng, n, 175, .9, 1.1, 4096) * restless(rng, n, 2, 2)), (-9, 0, noise(rng, n, 620, .8, .9, 2048) * restless(rng, n, 3, 3))), .3)
    vane = creak(rng, .24, 'iron', 880, ((0, 28), (1, 36)), None, -22)
    return hall(rng, layers((0, 0, lanes * v[:, None]), (-16, .16, put(far(vane, 90), .35))), 'valley', 4)


def line_does_not_hold(rng):
    """The wire that was our line has snapped: its end still whips and goes slack, the sign 80 slides off, falls and hits the ground."""
    whip = []
    for k, (t, p) in enumerate(((.0, 1340), (.052, 1080), (.100, 900), (.156, 770))):
        whip.append((-2.5 * k, t, put(layers((0, 0, strike(rng, 'steel', p, .0004, .055, -9)), (-4, .0, strike(rng, 'rail', .46 * p, .0011, .05, -14))), .45 - .1 * k)))
    n = size(.18)
    scrape = drag(rng, .18, .10, 'steel', 520, 1300, 2700)
    hits = layers((0, 0, strike(rng, 'steel', 296, .0012, .045, -8)), (-2, 0, strike(rng, 'board', 178, .003, .9, -12)), (-6, .058, strike(rng, 'steel', 322, .0010, .045, -8)))
    return hall(rng, layers((-2, 0, layers(*whip)), (-6, .13, put(scrape, (-.55, -.5))), (0, .455, put(hits, -.42))), 'open', 5)


def game_becomes_a_checkmark(rng):
    """The golden cube has jumped into the box A NEW GAME: there it is written, two strokes, larger and warmer than the others, and it sinks into the paper."""
    sink = layers((0, 0, strike(rng, 'paper', 150, .006, 1.4, -14)), (-2, 0, strike(rng, 'timber', 142, .005, .8, -16)), (-8, .008, flicks(rng, size(.10), 900 * fade(size(.10), .035, .002), 1200, 4200, .0010, .9)))
    return hall(rng, layers((0, 0, put(haken(rng, 1.0, .4, soft=1.3), -.38)), (-3, .225, put(sink, -.34))), 'open', 5)


def mark_by_hand(rng):
    """He has made the mark himself, now chalk writes behind it, S, O: hard lime on slate, a hand that presses, the board booms along."""
    pen = writing(rng, [(0, .050, .9), (.052, .052, 1.0), (.135, .100, 1.0)], 'chalk', 1.4)
    boom = through(patter(rng, size(.24), 120, .8), body(rng, 'box', 150, .9))[:size(.24)]
    return hall(rng, layers((0, 0, put(pen, (0, .22))), (-13, 0, put(boom, .1))), 'classroom', 4)


def twenty_five_of_them(rng):
    """25 of his 68 favourites: the whole blackboard is full of its checkmarks. The last ones run up the board one after the other, always the same two strokes, faster than anybody could write,
    and still every one can be told from the next."""
    out = []
    for k, (t, side) in enumerate(((0, -.5), (.116, .3), (.225, -.2), (.327, .5), (.422, .05))):
        out.append((-1.2 * k, t, put(far(haken(rng, 1 - .1 * k, 0, second=.043), 8 * k), side)))
    return hall(rng, layers(*out), 'classroom', 1)


def whole_thing_proved(rng):
    """On the other side of the abyss the question mark straightens itself and is a checkmark: two strokes, and this time the whole gorge gives them back."""
    h = haken(rng, .9, .05)
    n = size(.40)
    v = line(n, (0, 0), (.14, 1), (.40, 0))
    air = around(lambda: noise(rng, n, 150 + 60 * v, .8, 1.0, 4096) * v ** 1.4, .4)
    return layers((0, 0, hall(rng, put(h, .35), 'valley', 11)), (-10, .07, air))


def wiped_off(rng):
    """He wipes it off again: a wet sponge over slate, once there and once back, water runs down the board and drips."""
    def stroke(dur, peak, up):
        n = size(dur)
        v = move(n, peak, .8)
        rub = noise(rng, n, 760 + 520 * v, .9, 1.0, 1024) * v ** 1.2 * restless(rng, n, 24, 3)
        cry = through(slips(rng, n, (330 if up else 290) + 170 * v, .07, .3) * v ** 2, body(rng, 'pane', 760, .8))[:n]
        return layers((0, 0, rub), (-9, 0, cry), (-8, 0, flicks(rng, n, 500 * v, 600, 2400, .0022, .9) * v))
    drops = layers((-2, 0, put(drop(rng, 760, .6, .9), .05)), (0, .125, put(drop(rng, 610, .6, 1.0), -.08)), (-4, .205, put(drop(rng, 880, .6, .8), .12)))
    return hall(rng, layers((0, 0, put(stroke(.21, .08, True), (-.15, .10))), (-2, .205, put(stroke(.20, .10, False), (.10, -.12))), (-7, .33, drops)), 'big hall', 1)
