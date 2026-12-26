"""Recipes for chapter 6 (13:53 to 16:58): with you or without you, which line and who checked it, his reason, and why you do it."""
from klang import *
from rez_4 import lapping


def cards_on_the_lake(rng):
    """After the cut: a lake at night, small water at the edge of the reeds. Ten cards come down like leaves, and the first ones lie down on the water: a soft flat smack, a ring that opens."""
    n = size(1.38)
    on = line(n, (0, 0), (.16, 1), (1.05, 1), (1.38, 0))[:, None]
    water = lapping(rng, 1.38, 3.2, 1.5)[:n]
    water = np.pad(water, ((0, n - len(water)), (0, 0))) * on
    reeds = around(lambda: flicks(rng, n, 170 * np.clip(restless(rng, n, 2.2, 6), 0, 3), 1500, 5200, .0012, .7)[:n], .3)[:n] * on
    lies = lambda p: layers((0, 0, puff(rng, size(.05), 900, .9, .9, .011, .0015)), (-2, .001, strike(rng, 'paper', 260, .0035, 1.1, -14)), (-5, .008, drop(rng, p, .5, .45)))
    cards = layers((0, .985, put(lies(760), -.55)), (-2, 1.105, put(lies(690), -.30)), (0, 1.205, put(lies(820), .02)))
    return hall(rng, layers((-4, 0, water), (-13, 0, reeds), (0, 0, cards)), 'open', 4)


def it_flies_at_us(rng):
    """The checkmarks have lifted off like cranes; one straggler comes straight at the lens, its two gold arms beat like wings."""
    out = []
    for k, (t, l) in enumerate(((.02, -9), (.165, -5), (.295, -1.5), (.405, 0))):
        n = size(.13)
        v = line(n, (0, 0), (.035, 1), (.075, .35), (.13, 0))
        beat = layers((0, 0, noise(rng, n, 260 + 330 * v, .8, 1.0, 1024) * v), (-7 + 2 * k, 0, flicks(rng, n, 520 * v, 1100, 4600, .0011, .9) * v), (-12, .02, strike(rng, 'steel', 610, .0012, .05, -14)))
        out.append((l, t, put(far(beat, 90 - 28 * k), (.30 - .09 * k, .26 - .09 * k))))
    return hall(rng, layers(*out), 'open', 2)


def ball_draws_its_circle(rng):
    """Without you it learns to drive in circles: the machine, a heavy ball of glass, rolls its round on the floor of the ward at night, from the back over the right side to the front, and meets its own line."""
    n = size(.50)
    v = line(n, (0, .55), (.10, .9), (.30, 1), (.44, .5), (.50, 0))
    floor_ = roll(rng, .50, v, 'stone', 165, .45, 5, -12)[:n]
    glass = through(patter(rng, n, 900 * v, .7) * v, body(rng, 'glass', 760, .12, 14))[:n]
    meets = layers((0, 0, strike(rng, 'glass', 690, .0016, .16, -16)), (-4, .001, strike(rng, 'stone', 260, .002, .9, -14)))
    return hall(rng, layers((0, 0, put(layers((0, 0, floor_), (-7, 0, glass)), (-.12, .42))), (-5, .435, put(meets, .12))), 'corridor', 4)


def checkmark_without_a_place(rng):
    """For some lines there is no test yet. The golden checkmark has found no box, drops out of the picture and hits the ground: no stroke, no writing, a bent piece of metal that jumps once, tips to and fro and lies."""
    hit = lambda p, c, r: layers((0, 0, strike(rng, 'brass', p, c, r, -9)), (-3, .0006, strike(rng, 'stone', 310, .0018, .9, -13)))
    fall = [(0, 0, 1480, .0008, .20), (-6, .128, 1690, .0006, .16), (-10, .200, 1560, .0006, .13), (-13, .246, 1720, .0005, .11), (-16, .280, 1600, .0005, .10)]
    return hall(rng, layers(*[(l, t, put(hit(p, c, r), -.52 + .05 * k)) for k, (l, t, p, c, r) in enumerate(fall)]), 'open', 7)


def picture_lies_in_the_chalk(rng):
    """After the clip: its picture grows small, slides over the rough asphalt into one of the chalk boxes and lies there like a photograph, till the street has soaked it up. Evening air."""
    n, m = size(.36), size(.85)
    away = line(n, (0, 0), (.07, 1), (.24, .8), (.36, 0))
    slide = drag(rng, .36, .15, 'card', 260, 1300, 2700, away)[:n]
    lies = layers((0, 0, strike(rng, 'card', 215, .0030, 1.0, -12)), (-3, .001, puff(rng, size(.09), 620, .9, .9, .020, .002)), (-8, .004, flicks(rng, size(.10), line(size(.10), (0, 900), (.10, 0)), 1800, 6000, .0006, 1.0)))
    air = breeze(rng, .85, .25, 430)[:m] * line(m, (0, 0), (.15, 1), (.55, 1), (.85, 0))[:, None]
    return hall(rng, layers((-4, 0, put(slide, (-.05, .08))), (0, .345, put(lies, .08)), (-12, 0, air)), 'street', 4)


def rain_takes_the_chalk(rng):
    """Nobody in the world knows for sure: rain on wet asphalt, near drops with their rings, many far ones behind, and the chalk is gone."""
    n = size(.40)
    v = line(n, (0, 0), (.09, 1), (.27, 1), (.40, 0))
    many = around(lambda: layers((0, 0, flicks(rng, n, 2100 * v, 1800, 8500, .0009, .8) * v), (-3, 0, noise(rng, n, 3100, 1.2, 1.0) * v * restless(rng, n, 18, 2))), .3)
    near = scatter(rng, .27, 8, lambda r, u: layers((0, 0, drop(r, r.uniform(520, 1100), .8, r.uniform(.6, 1))), (-4, 0, strike(r, 'stone', r.uniform(900, 1900), .0007, .3, -8))), 1, .75, 3)
    return hall(rng, layers((-4, 0, many), (0, .02, near)), 'street', 3)


def point_bursts(rng):
    """I don't know deserves a point: the golden point goes off like a paper cracker, confetti sails down."""
    pop = layers((0, 0, puff(rng, size(.07), 760, .9, 1.1, .010, .0006)), (-3, 0, strike(rng, 'carton', 235, .0022, 1.1, -9)), (-8, 0, flicks(rng, size(.05), 3000 * fade(size(.05), .014, .0006), 1500, 7000, .0006, .8)))
    n = size(.30)
    v = line(n, (0, 0), (.05, 1), (.18, .5), (.30, 0))
    bits = around(lambda: flicks(rng, n, 520 * v, 1900, 8000, .0012, .9) * v, .15)
    return hall(rng, layers((0, 0, put(pop, .34)), (-9, .03, bits)), 'small room', 3)


def they_cheer_you_look_down(rng):
    """AGI HAS ARRIVED, the whole street cheers; you look down at your hands, the noise stays above you, and a slip of paper sails into them."""
    cheer = layers((0, 0, hands(rng, .42, 380, lambda n: line(n, (0, .7), (.08, 1), (.24, .5), (.42, 0)), 6)), (-3, 0, murmur(rng, .42, 20, 1.25) * line(size(.42), (0, .4), (.08, 1), (.24, .5), (.42, 0))[:, None]))
    slip = layers((0, 0, sheet(rng, .20, .09, .5, .8, -10)), (-5, .155, strike(rng, 'rubber', 240, .005, .9, -14)))
    return hall(rng, layers((0, 0, shape(cheer, (200, 0), (2500, -2), (9000, -8))), (-4, .255, put(slip, (-.35, -.1)))), 'street', 5)


def chalk_stub_meets_key(rng):
    """One shelf for both of them: a stub of chalk rolls from his blackboard along the wood into your hallway and knocks against your car key."""
    n = size(.25)
    v = line(n, (0, .9), (.14, .8), (.25, .3))
    corners, t = [], 0.0
    while t < .235:
        corners.append((rng.normal(0, 1.2) - 9 * t, t, layers((0, 0, strike(rng, 'clay', rng.uniform(880, 1010), .0009, .5, -10)), (-3, .0004, strike(rng, 'timber', 330, .0018, .7, -14)))))
        t += .026 + .05 * t
    run = through(patter(rng, n, 620 * v, .7) * v, body(rng, 'timber', 290, .7))[:n]
    knock = layers((0, 0, strike(rng, 'steel', 2650, .0004, .06, -8)), (-2, .0004, strike(rng, 'plastic', 790, .0010, .7, -10)), (-7, .052, strike(rng, 'steel', 3150, .0003, .05, -8)))
    return hall(rng, layers((-3, 0, put(layers(*corners), (-.75, -.42))), (-6, 0, put(run, (-.75, -.42))), (0, .262, put(knock, -.40))), 'corridor', 2)


def eight_forty_seven(rng):
    """You look at the clock, 8:47: one stroke of its works in the quiet hallway, and the next one is already due."""
    n = size(.42)
    air = still(rng, .42, 150, -17) * line(n, (0, 0), (.06, 1), (.30, 1), (.42, 0))[:, None]
    return hall(rng, layers((0, .05, put(ticks(rng, (.0, .30), 1750, ('box', 290)), -.12)), (-10, 0, air)), 'corridor', 5)


def drum_runs_down(rng):
    """The zoetrope runs down: slot after slot passes, slower each time, the spindle rubs in its wooden bearing, then it stands."""
    out, t, gap = [], .0, .072
    while t < .50:
        out.append((-6 * t, t, layers((0, 0, strike(rng, 'carton', 310, .0024, .8, -12)), (-5, .001, strike(rng, 'timber', 520, .0016, .6, -13)))))
        t, gap = t + gap, gap * 1.24
    n = size(.52)
    v = line(n, (0, 1), (.30, .45), (.52, 0))
    rub = layers((0, 0, noise(rng, n, 330 + 260 * v, .9, 1.0, 1024) * v ** 1.2 * restless(rng, n, 11, 3)), (-8, 0, creak(rng, .40, 'timber', 410, ((0, 34), (1, 14)), lambda m: line(m, (0, .6), (.25, 1), (.40, 0)), -16)))
    return hall(rng, layers((0, 0, put(layers(*out), .05)), (-4, 0, put(rub, 0))), 'small room', 2)


def his_reason_is_open(rng):
    """The seal is broken: the stiff flap of the envelope stands up, crumbs of wax patter on the wood beside the candle."""
    flap = layers((0, 0, sheet(rng, .20, .05, 1.0, .9, -10)), (-4, .035, strike(rng, 'card', 285, .0026, 1.1, -10)))
    crumbs = scatter(rng, .30, 12, lambda r, u: layers((0, 0, strike(r, 'plastic', r.uniform(1300, 2700), .0005, .5, -8)), (-5, .0004, strike(r, 'board', r.uniform(340, 520), .0016, .6, -13))), .9, .5, 3, 7)
    return hall(rng, layers((0, 0, put(flap, 0)), (-3, .07, crumbs)), 'small room', 2)


def they_were_all_right(rng):
    """There was nothing wrong with his checkmarks: the last two come back on the slate, each with its two strokes, each one right."""
    return hall(rng, layers((-1.5, 0, put(haken(rng, .7, .25), .42)), (0, .125, put(haken(rng, .85, .25), .10))), 'classroom', 4)


def one_long_wipe(rng):
    """He lifts his own arm: the sleeve, a breath, and then one single stroke of the sponge over the whole board."""
    n = size(.25)
    v = line(n, (0, 0), (.09, 1), (.25, .85))
    v[-size(.02):] *= np.linspace(1, 0, size(.02))
    rub = layers((0, 0, noise(rng, n, 720 + 460 * v, .9, 1.0, 1024) * v ** 1.2 * restless(rng, n, 21, 3)), (-9, 0, through(slips(rng, n, 270 + 150 * v, .07, .3) * v ** 2, body(rng, 'pane', 720, .8))[:n]), (-8, 0, flicks(rng, n, 460 * v, 600, 2400, .0022, .9) * v))
    return hall(rng, layers((-7, 0, put(fabric(rng, .32, .16, 1.1, .45), (.6, .5))), (0, .43, put(rub, (.62, .15)))), 'classroom', 4)


def meadow_under_the_questions(rng):
    """They lie in the grass at night and go on wondering: crickets, a light wind over the meadow, nothing else."""
    n = size(.62)
    v = line(n, (0, 0), (.12, 1), (.42, 1), (.62, 0))[:, None]
    return hall(rng, layers((0, 0, crickets(rng, .62, 7, 3700, 45) * v), (-4, 0, breeze(rng, .62, .3, 460) * v)), 'open', 2)


def towel_gets_its_checkmark(rng):
    """The falling star writes it into the box FOLD A TOWEL, and it sounds different from all the others: near, warm, two strokes as on cloth over wood. The machine has practised."""
    cloth = layers((0, 0, puff(rng, size(.09), 320, .9, 1.0, .020, .002)), (-5, 0, fabric(rng, .12, .04, .8, .2)))
    return hall(rng, layers((0, 0, put(haken(rng, 1.0, .85, soft=1.8), -.06)), (-9, .02, put(cloth, -.05))), 'small room', 2)


def tucked_in(rng):
    """It doesn't say you have to stop: your blanket is drawn up over her shoulders, soft and thick, and lies."""
    pull = fabric(rng, .34, .15, 1.8, .12)
    lies = layers((0, 0, strike(rng, 'card', 92, .013, 1.2, -22)), (-4, 0, puff(rng, size(.12), 260, .9, 1.0, .030, .006)))
    return hall(rng, layers((0, 0, put(pull, (0, .35))), (-6, .27, put(lies, .3))), 'small room', 1)


def first_steps(rng):
    """She is one year old and lets go: small bare wet feet on the floorboards, too fast, not in time, towards your hands."""
    def foot(heavy):
        return layers((0, 0, strike(rng, 'rubber', 235 * rng.uniform(.94, 1.06), .0045, 1.0, -9)), (-3, .001, puff(rng, size(.05), 1150, .9, .9, .008, .0008)), (-3, .001, strike(rng, 'board', 168, .005, .8 * heavy, -15)),
                      (-9, .035, flicks(rng, size(.05), 700 * fade(size(.05), .02, .004), 1300, 4200, .0011, .8)))
    return hall(rng, layers((-3, .02, put(foot(1), .06)), (-1.5, .205, put(foot(1.1), -.08)), (0, .355, put(foot(1.2), .06)), (-2, .485, put(foot(1), -.05))), 'corridor', 2)


def candle_goes_out(rng):
    """He never found out. The flame has just died: the wick glows on for a moment, spits twice, a thread of smoke leaves it, and there is only the dark room."""
    n, m = size(.40), size(.54)
    t = np.arange(n) / n
    hiss = noise(rng, n, 3000 - 1500 * t, .8, .8, 512) * fade(n, .13, .004) * restless(rng, n, 40, 4)
    spit = flicks(rng, n, line(n, (0, 420), (.06, 160), (.18, 40), (.40, 0)), 1400, 6200, .0008, 1.5)
    breath = puff(rng, size(.16), 420, .9, .9, .045, .010)
    room = still(rng, .54, 125, -18)[:m] * line(m, (0, 0), (.10, 1), (.36, 1), (.54, 0))[:, None]
    return hall(rng, layers((0, 0, put(hiss, .52)), (1, 0, put(spit, .52)), (-4, 0, put(breath, .50)), (-9, 0, room)), 'small room', 3)


def golden_points_on_the_boards(rng):
    """Nobody grades this morning: the empty circle on the wall has closed to a small golden point and dropped off. It hops over the floorboards and rolls to a stop, a second one farther down the corridor."""
    hop = lambda p, c: layers((0, 0, strike(rng, 'timber', p, c, .7, -10)), (-9, .0004, strike(rng, 'brass', 3.1 * p, .0004, .05, -10)))
    n = size(.20)
    rolls = roll(rng, .20, line(n, (0, .9), (.12, .6), (.20, 0)), 'timber', 210, .5, 5, -10)[:n]
    near = layers((0, 0, hop(640, .0009)), (-4, .078, hop(690, .0008)), (-7, .128, hop(660, .0007)), (-9, .160, hop(700, .0007)), (-8, .170, rolls))
    back = layers((0, 0, hop(730, .0007)), (-5, .062, hop(760, .0006)), (-9, .100, hop(740, .0006)))
    return hall(rng, layers((0, .0, put(near, (-.55, -.42))), (-8, .105, put(far(back, 16), -.12))), 'corridor', 4)


def lift_opens(rng):
    """The trail of points has ended and the machine with it. A line of light: the doors of a lift slide apart, felt and steel, Monday."""
    n = size(.34)
    v = line(n, (0, 0), (.09, .8), (.24, 1), (.34, 0))
    doors = layers((0, 0, noise(rng, n, 360 + 240 * v, .8, 1.0, 2048) * v ** 1.3), (-5, 0, roll(rng, .34, v, 'steel', 240, .25, 9, -15)[:n]), (-10, 0, drag(rng, .34, .2, 'rubber', 300, 600, 1500, v)[:n]))
    start = layers((0, 0, strike(rng, 'iron', 190, .0032, .20, -13)), (-4, .012, strike(rng, 'latch', 870, .0009, .7, -10)))
    return hall(rng, layers((-2, 0, put(start, .45)), (0, .03, put(doors, (.35, .55)))), 'corridor', 3)


def page_between_you(rng):
    """The whole page falls like a wall between your hand and hers: a sheet as high as a house, the air in front of it, the lower edge on the floor."""
    n = size(.30)
    v = line(n, (0, 0), (.20, 1), (.30, .25))
    air = around(lambda: noise(rng, n, 130 + 300 * v, .8, 1.0, 2048) * v ** 1.5 * restless(rng, n, 12, 3), .4)
    edge = layers((0, 0, strike(rng, 'paper', 118, .006, 1.6, -13)), (-3, 0, strike(rng, 'board', 104, .008, .9, -19)), (-6, 0, flicks(rng, size(.07), 1500 * fade(size(.07), .022, .001), 1200, 5200, .0009, .9)))
    return hall(rng, layers((-3, 0, air), (-1, 0, put(sheet(rng, .30, .18, 2.6, .8, -5), (-.2, .05))), (0, .245, put(edge, 0))), 'corridor', 3)


def look_at_the_clock(rng):
    """The hallway, tomorrow morning: the clock says one more time what it always says. Her box stays empty, no checkmark comes."""
    return hall(rng, put(ticks(rng, (.03,), 1750, ('box', 290)), .10), 'corridor', 7)


def look_at_her(rng):
    """You look at her: three steps over the boards, the coat, and you crouch down to her height. After that there are no more sounds."""
    foot = lambda w: layers((0, 0, step(rng, 'floor', w, .35)), (-4, .001, strike(rng, 'board', 150, .005, .8, -15)))
    down = layers((0, 0, fabric(rng, .46, .18, 1.5, .5)), (-9, .20, creak(rng, .16, 'timber', 190, ((0, 26), (1, 18)), None, -15)), (-6, .36, strike(rng, 'card', 112, .010, 1, -19)))
    return hall(rng, layers((-1, .03, put(foot(1), .36)), (0, .40, put(foot(1.05), .20)), (-2, .79, put(foot(1), .06)), (-4, 1.09, put(foot(.9), .0)), (-4, 1.22, put(down, -.05))), 'corridor', 1)
