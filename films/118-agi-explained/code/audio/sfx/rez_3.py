"""Recipes for chapter 3 (5:40 to 8:46): a robot loses to a towel, the machine practises alone all night, and the grade nobody can print."""
from klang import *


def lecture_hall_in_the_morning(rng):
    """After the cut: the lecture hall, early. The reading lamp on the empty table still hums; the old rows of seats take the first warmth of the sun and crack, far up, twice."""
    dur = 1.30
    n = size(dur)
    on = line(n, (0, 0), (.16, 1), (.95, .9), (dur, 0))
    air = still(rng, dur, 95, -20)[:n] * on[:, None]
    lamp = put(buzz(rng, n, 100, 700, 1.1, -20) * on, .20)
    crack = lambda p: layers((0, 0, strike(rng, 'timber', p, .0010, .9, -10)), (-5, .031, strike(rng, 'board', .78 * p, .0013, .9, -13)), (-8, .058, strike(rng, 'timber', 1.1 * p, .0009, .7, -10)))
    seats = layers((0, .42, put(far(crack(300), 18), -.45)), (-5, .84, put(far(crack(345), 26), -.10)))
    return layers((-9, 0, air), (-11, 0, lamp), (0, 0, hall(rng, seats, 'big hall', 8)))


def seal_glows(rng):
    """The wax seal on his letter grows warm although nobody touches it: it ticks and crackles as it softens, the air above it begins to rise, then it is the sun."""
    n = size(.86)
    v = line(n, (0, 0), (.15, .35), (.50, 1), (.72, .7), (.86, 0))
    crack = flicks(rng, n, 230 * v, 1000, 5200, .0012, 1.1) * (.3 + .7 * v)
    wax = through(patter(rng, n, 44 * v, 1.2), body(rng, 'plastic', 760, .7))[:n]
    warm = around(lambda: noise(rng, n, 150 + 190 * v, .8, 1.0, 4096) * v ** 1.5 * restless(rng, n, 9, 2.5), .5)
    return hall(rng, layers((0, 0, put(crack, .02)), (-3, 0, put(wax, -.05)), (-2, 0, warm)), 'small room', 2)


def towel_mountain(rng):
    """The claw has lost the summit: a towel as large as a mountain slides back into itself and lies, terry cloth, heavy, without any edge."""
    n = size(.44)
    v = move(n, .10, .8)
    slide = layers((0, 0, fabric(rng, .44, .10, 3.4, .12)), (-4, 0, noise(rng, n, 760, .9, .9, 1024) * v ** 1.3 * restless(rng, n, 26, 4)))
    fall = layers((0, 0, strike(rng, 'card', 74, .012, 1.3, -20)), (-5, 0, puff(rng, size(.16), 230, .8, 1.0, .035, .006)))
    return hall(rng, layers((0, 0, put(slide, (-.18, .14))), (-1, .135, put(fall, .05))), 'open', 3)


def into_the_toys(rng):
    """Head first into the toy basket: wooden bricks give way and knock against each other, the wicker complains."""
    brick = lambda r, u: layers((0, 0, strike(r, 'board', r.uniform(460, 1050), .0009, .8, -9)), (-6, .0008, strike(r, 'timber', r.uniform(300, 520), .0016, .8, -14)))
    n = size(.42)
    v = line(n, (0, .3), (.16, 1), (.30, .6), (.42, 0))
    wicker = flicks(rng, n, 210 * v, 900, 3200, .0016, 1.0) * v
    return hall(rng, layers((0, .0, scatter(rng, .30, 11, brick, .85, .55, 2.5, 5)), (-9, 0, put(wicker, (.2, -.2))), (-12, 0, put(noise(rng, n, 420, .9, 1.0, 2048) * v, 0))), 'small room', 3)


def his_small_line(rng):
    """BOOK A RESTAURANT squeezed between two lines: the last letters of a pencil that writes small, the full stop, then sleeve and hand leave the paper."""
    pen = writing(rng, [(0, .042, .8), (.066, .040, .9), (.128, .055, 1)], 'pencil')
    stop = strike(rng, 'card', 520, .0010, 1, -8)
    sleeve = layers((0, 0, fabric(rng, .30, .10, .9, .55)), (-6, .03, sheet(rng, .22, .07, .6, .4, -14)))
    return hall(rng, layers((0, 0, put(pen, (.05, .20))), (-2, .215, put(stop, .20)), (-3, .30, put(sleeve, (.18, .55)))), 'night office', 2)


def out_of_the_ground(rng):
    """After the clip an open field before sunrise. Something round pushes up through the soil, crumbs roll off, it stands there."""
    n = size(.95)
    air = breeze(rng, .95, .25, 380) * line(n, (0, 0), (.16, 1), (.62, .9), (.95, 0))[:, None]
    m = size(.20)
    v = move(m, .07, .8)
    push_ = layers((0, 0, noise(rng, m, 360 + 260 * v, .8, 1.0, 1024) * v * restless(rng, m, 42, 4)), (-2, 0, flicks(rng, m, 900 * v, 700, 3600, .0014, 1.0) * v))
    pop = layers((0, 0, strike(rng, 'rubber', 150, .006, 1.3, -14)), (-6, 0, puff(rng, size(.05), 700, .9, .9, .010, .001)))
    crumbs = scatter(rng, .34, 13, lambda r, u: strike(r, 'stone', r.uniform(900, 2600), .0006, .4, -8), 1.1, .35, 3, 9)
    return hall(rng, layers((-3, .29, put(push_, .06)), (0, .40, put(pop, .06)), (-9, .45, crumbs), (-11, 0, air)), 'open', 3)


def sheet_flies_up(rng):
    """A bed sheet is thrown up in front of the two trees: both hands tear it upwards, the cloth cracks once and stands in the air like a sail."""
    n = size(.36)
    v = line(n, (0, 0), (.09, 1), (.18, .7), (.36, 0))
    crack = layers((0, 0, puff(rng, size(.07), 640, .9, 1.1, .013, .0015)), (-3, 0, flicks(rng, size(.05), 2600 * fade(size(.05), .016, .001), 900, 5200, .0010, .8)))
    billow = around(lambda: noise(rng, n, 210 + 520 * v, .8, 1.0, 2048) * v ** 1.4 * restless(rng, n, 15, 3), .4)
    return hall(rng, layers((0, .0, put(fabric(rng, .34, .09, 2.2, .5), (-.25, .2))), (-1, 0, billow), (-3, .095, put(crack, .05))), 'open', 4)


def banner_unrolls(rng):
    """A strip of cloth rolls down the tower of blankets and is a banner: canvas that beats faster and faster, a wooden rod at the end pulls it straight."""
    n = size(.36)
    beat, t, gap = np.zeros(n), .012, .078
    while t < .27:
        w = size(gap * .95)
        i = int(t * SR)
        beat[i:i + w] = np.maximum(beat[i:i + w], (.55 + 1.6 * t) * (np.hanning(w) ** 1.5)[:n - i])
        t, gap = t + gap, gap * .80
    cloth = layers((0, 0, noise(rng, n, 340 + 460 * beat, .8, 1.0, 1024) * beat), (-5, 0, noise(rng, n, 1700, .9, .9) * beat ** 2.2), (-8, 0, flicks(rng, n, 700 * beat ** 2, 900, 4600, .0009, .9)))
    rod = layers((0, 0, strike(rng, 'timber', 250, .0024, .9, -12)), (-2, 0, puff(rng, size(.06), 420, .9, 1.0, .014, .002)))
    return hall(rng, layers((0, 0, put(cloth, (.05, -.05))), (-2, .285, put(rod, -.04))), 'open', 4)


def certificate_leaves(rng):
    """The last framed certificate is lifted off its nail: the wire slips, the frame scrapes over the wallpaper, the pane trembles in its rebate."""
    wire = layers((0, 0, strike(rng, 'steel', 1650, .0004, .05, -6)), (-5, .034, strike(rng, 'steel', 1980, .0004, .04, -6)))
    frame = layers((0, 0, strike(rng, 'timber', 430, .0018, .8, -11)), (-3, .012, drag(rng, .20, .05, 'timber', 430, 900, 1900)))
    pane = scatter(rng, .16, 7, lambda r, u: strike(r, 'pane', r.uniform(1250, 1700), .0006, .7, -11), 1, .05, 2, 7)
    return hall(rng, layers((-3, 0, put(wire, .22)), (0, .016, put(frame, (.22, .34))), (-6, .03, pane * [.75, 1.0])), 'small room', 3)


def tile(rng, pitch, weight=0.0):
    """A domino as tall as a tower, seen from the table top: a hard tile that knocks on wood, with weight behind it."""
    return layers((0, 0, strike(rng, 'stone', pitch, .0007, 1.3, -8)), (-3, .0006, strike(rng, 'board', .52 * pitch, .0014, .9, -13)), (-9 + weight, .001, strike(rng, 'box', 118, .005, .8, -20)))


def sets_up_its_proof(rng):
    """It sets up its own proof: tile after tile, ten to the second, evenly as no hand could, and nearer each time."""
    return hall(rng, layers(*[(-6 + 1.5 * k, .012 + .1 * k, put(tile(rng, 900 - 38 * k, 1.2 * k), -.10 + .05 * k)) for k in range(5)]), 'small room', 1 + 1)


def proof_holds(rng):
    """After a whole night the row runs through: the last tiles come down one upon the other, nearer and heavier, the last one lies, and in the box at the end the machine writes its checkmark."""
    at, fall = 0.0, []
    for k, t in enumerate((.0, .027, .053, .078, .101, .122)):
        fall.append((-9 + 1.4 * k, t, put(tile(rng, 1050 - 62 * k, 1.4 * k), .10 - .09 * k)))
    lies = layers((0, 0, strike(rng, 'timber', 172, .003, .9, -14)), (-4, 0, tile(rng, 640, 5)))
    return hall(rng, layers((-3, 0, layers(*fall)), (-2, .140, put(lies, -.42)), (1, .205, put(haken(rng, 1.0, .15), .10))), 'small room', 3)


def breath_takes_the_coin(rng):
    """The grade, one tiny coin, NEXT TO NOTHING: a breath over the table is enough, and it is on its edge and gone."""
    n = size(.32)
    v = move(n, .17, 1.1)
    breath = layers((0, 0, noise(rng, n, 520 + 700 * v, .9, 1.0, 1024) * v ** 1.5 * restless(rng, n, 24, 3)), (-7, 0, noise(rng, n, 3000, .9, .8) * v ** 2.4))
    m = size(.13)
    rim = through(slips(rng, m, 74, .25, .5) * line(m, (0, 0), (.02, 1), (.09, .6), (.13, 0)), body(rng, 'coin', 4300, .5))[:m + size(.03)]
    ring = layers((0, 0, strike(rng, 'coin', 4300, .0003, .30, -9)), (-4, .012, rim))
    return hall(rng, layers((0, 0, put(breath, (-.65, .35))), (-4, .215, put(ring, (.05, .25)))), 'small room', 2)


def grade_card(rng):
    """The robot has folded the towel once and lets go; the card beside the table gets its checkmark, then the arm swings back in its joints."""
    n = size(.22)
    v = move(n, .09, .9)
    arm = layers((0, 0, joint(rng, .9)), (-9, .03, noise(rng, n, 520 + 260 * v, .5, .6, 1024) * v * restless(rng, n, 30, 2)), (-10, .03, drag(rng, .20, .08, 'steel', 520, 700, 1800)))
    return hall(rng, layers((0, .0, put(haken(rng, 1.0, .1), -.42)), (-8, .215, put(arm, (-.35, -.5)))), 'workshop', 1)


def coins_on_the_towel(rng):
    """The last grade coins land on the hill of gold, a few slide over each other, the towel below swallows the rest."""
    one = lambda r, u: layers((0, 0, strike(r, 'coin', r.uniform(1900, 3300), .0004, r.uniform(.20, .42), -8)), (-6, .001, strike(r, 'coin', r.uniform(900, 1300), .0009, .16, -14)))
    n = size(.34)
    v = line(n, (0, 1), (.10, .6), (.34, 0))
    slide = layers((0, 0, flicks(rng, n, 420 * v, 2200, 6800, .0016, .9) * v), (-3, 0, noise(rng, n, 420, .9, 1.0, 2048) * v * restless(rng, n, 22, 4)))
    return hall(rng, layers((0, .0, scatter(rng, .30, 9, one, 1.5, .5, 2.5, 10)), (-9, 0, put(slide, (.1, .3))), (-7, .012, put(strike(rng, 'card', 92, .010, 1.1, -20), .1))), 'small room', 2)


def your_laundry(rng):
    """Deep in the shade the washing machine turns: motor, water, wet cloth that falls once per turn; the claw holds the shrunken coat, the hanger creaks."""
    n = size(.60)
    v = line(n, (0, 0), (.06, 1), (.46, .9), (.60, 0))
    motor = buzz(rng, n, 50, 210, 1.2, -16) * v
    t = np.arange(n) / SR
    lift = .5 - .5 * np.cos(TAU * (t / .40 + .1))
    water = layers((0, 0, noise(rng, n, 520 + 380 * lift, .8, 1.0, 1024) * v * (.25 + lift) * restless(rng, n, 22, 4)), (-6, 0, flicks(rng, n, 420 * v * lift, 700, 2600, .0024, .9)))
    flop = layers((0, 0, strike(rng, 'rubber', 96, .010, 1.2, -13)), (-5, .004, puff(rng, size(.09), 620, .9, 1.0, .018, .002)))
    hanger = creak(rng, .16, 'latch', 1350, ((0, 26), (1, 40)), None, -20)
    drum = layers((-5, 0, motor), (0, 0, water), (0, .235, flop))
    return hall(rng, layers((0, 0, put(drum, -.42)), (-13, .30, put(hanger, .02))), 'small room', 3)


def corridor_without_hands(rng):
    """8:47, the corridor at home, before the clock has its hands: the house is quiet, your coat hangs there, the works tick all the same."""
    n = size(.74)
    air = still(rng, .74, 150, -17) * line(n, (0, 0), (.08, 1), (.60, 1), (.74, 0))[:, None]
    return hall(rng, layers((0, 0, put(ticks(rng, (.09, .59), 1750, ('box', 290)), -.10)), (-8, 0, air)), 'corridor', 5)


def car_keys(rng):
    """The car keys, large in your hand: two keys and the plastic fob on one ring, they swing and knock together, then the hand closes round them."""
    def knock(r, u):
        return layers((0, 0, strike(r, 'steel', r.uniform(2300, 4300), .0003, .06, -6)), (-4, .0007, strike(r, 'plastic', r.uniform(700, 1100), .0010, .7, -11)))
    jingle = layers((0, 0, scatter(rng, .10, 6, knock, 1, .1, 2, 3)), (-3, .21, scatter(rng, .09, 5, knock, 1, .1, 2, 5)))
    hand = layers((0, 0, strike(rng, 'rubber', 210, .006, 1, -14)), (-3, 0, scatter(rng, .035, 4, knock, 1, .1, 2, 6)[:, 0]))
    return hall(rng, layers((0, .0, jingle * [1.0, .55]), (-5, .37, put(hand, -.35))), 'corridor', 1)


def front_door_opens(rng):
    """The front door, seen from the stairs: the latch springs back, the hinge gives one short note, morning air comes in."""
    latch_ = layers((0, 0, strike(rng, 'latch', 1150, .0005, .9, -7)), (-3, .016, strike(rng, 'latch', 860, .0007, .9, -8)), (-3, .004, strike(rng, 'timber', 190, .003, .8, -14)))
    hinge = creak(rng, .22, 'iron', 480, ((0, 46), (.5, 88), (1, 70)), lambda n: line(n, (0, 0), (.06, .9), (.15, .7), (.22, 0)), -10)
    return hall(rng, layers((0, .0, put(latch_, -.55)), (-7, .045, put(hinge, (-.6, -.75))), (-6, .05, put(gust(rng, .24, .13, 180, 620, .4), (-.7, -.3)))), 'corridor', 3)


def front_door_closes(rng):
    """The door falls shut behind you: the light on the floor narrows to a line, the leaf meets the frame, the latch drops in. She stands inside."""
    n = size(.26)
    v = line(n, (0, .2), (.14, .8), (.24, 1), (.26, 0))
    swing = layers((0, 0, noise(rng, n, 210 + 160 * v, .8, .9, 2048) * v ** 1.2), (-9, 0, creak(rng, .24, 'iron', 420, ((0, 60), (1, 34)), lambda k: line(k, (0, .5), (.12, .8), (.24, 0)), -12)))
    shut = layers((0, 0, strike(rng, 'timber', 142, .005, .9, -14)), (-2, .004, strike(rng, 'board', 205, .003, .9, -12)), (-3, .021, strike(rng, 'latch', 980, .0006, .9, -8)))
    return hall(rng, layers((-9, 0, put(swing, (-.7, -.5))), (0, .27, put(shut, -.55))), 'corridor', 3)


def last_letter(rng):
    """You write the line yourself: the last S, a curve there and a curve back, and the pen is lifted. In the box in front of it nothing follows."""
    pen = writing(rng, [(0, .085, 1), (.088, .095, .9)], 'nib')
    lift = layers((0, 0, strike(rng, 'paper', 260, .004, 1.3, -14)), (-4, .01, fabric(rng, .24, .08, .9, .5)))
    return hall(rng, layers((0, 0, put(pen, (.10, .22))), (-7, .215, put(lift, (.2, .5)))), 'kitchen', 2)


def push_the_swing(rng):
    """In the last sun you push your daughter: hands on her back, the ropes creak on the branch as the swing goes out, crickets in the grass."""
    n = size(.80)
    v = line(n, (0, 0), (.08, 1), (.56, 1), (.80, 0))
    grass = crickets(rng, .80, 5, 3900, 40) * v[:, None]
    push_ = layers((0, 0, strike(rng, 'rubber', 165, .009, 1.1, -15)), (-4, 0, fabric(rng, .16, .05, 1.0, .4)))
    rope = creak(rng, .30, 'timber', 205, ((0, 30), (.45, 52), (1, 24)), None, -13)
    back = creak(rng, .17, 'timber', 188, ((0, 34), (1, 26)), None, -13)
    return hall(rng, layers((-5, .11, put(push_, -.05)), (0, .20, put(rope, (.12, .20))), (-7, .515, put(back, (.2, .15))), (-9, 0, grass)), 'open', 3)


def hours_race(rng):
    """The hands of the wall clock run through a whole day while the light crosses the wall: the works rattle, slow down, stop; you come in, one step."""
    n_at, t = [], 0.0
    while t < .27:
        n_at.append(t)
        t += .019 + .034 * (t / .27) ** 2
    works = layers(*[(-1.6 * (k > 9) + rng.normal(0, .8), at, strike(rng, 'latch', 1650 * (.92 if k % 2 else 1), .0004, .45, -8)) for k, at in enumerate(n_at)])
    case = layers(*[(rng.normal(0, 1), at, strike(rng, 'box', 300, .0018, .6, -15)) for at in n_at[::2]])
    return hall(rng, layers((0, 0, put(works, .22)), (-4, 0, put(case, .22)), (-3, .375, put(step(rng, 'floor', .9), -.25))), 'corridor', 3)
