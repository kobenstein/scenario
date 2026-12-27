"""Recipes for the opening (0:00 to 0:43). Each function is one moment; second 0 is the `at` of its cue in cues.json."""
from klang import *


def first_check(rng):
    """The very first sound: a night field before a sheet as tall as a gate. A spark lands in the first box and writes: two short strokes, alone in the wide air. Nobody is seen."""
    n = size(1.0)
    air = breeze(rng, 1.0, .22, 300) * line(n, (0, .7), (.12, 1), (.45, .55), (.72, .8), (1.0, 0))[:, None]
    grass = np.stack([flicks(rng, n, 420 * restless(rng, n, 5, 4), 2600, 8000, .0004, .8) for _ in 'LR'], axis=1) * line(n, (0, .8), (.3, .3), (1.0, .2))[:, None]
    check = hall(rng, put(haken(rng, .8), -.10), 'valley', 3)
    return layers((-14, 0, air), (-21, 0, grass), (0, .485, check))


def stopwatch_to_table(rng):
    """The hand runs over the dial, five ticks to the second; then the dial is the top of a round table and lies on the floor of the kitchen."""
    run = stopwatch(rng, [.0, .2 * .8, .2 * 1.6])
    top = layers((0, 0, strike(rng, 'timber', 104, .007, 1.0, -17)), (-4, .002, strike(rng, 'board', 215, .003, 1, -14)), (-9, .055, strike(rng, 'timber', 128, .005, .8, -16)))
    return layers((-2, .03, hall(rng, put(run, 0), 'open', 4)), (0, .44, hall(rng, put(top, 0), 'small room', 3)))


def thumb_on_phone(rng):
    """The thumb wipes the suggestion of the telephone away and comes to rest on the glass."""
    n = size(.10)
    wipe = noise(rng, n, 1500 + 900 * np.arange(n) / n, .7, .9, 512) * move(n, .05) * restless(rng, n, 90, 3)
    rest = fingertip(rng)
    return hall(rng, layers((-10, 0, put(wipe, (.15, .05))), (0, .115, put(rest, .06)), (-5, .20, put(fingertip(rng, hard=.006), -.08))), 'small room', 1)


def last_second(rng):
    """The last second: the same stopwatch, nearer with every tick."""
    beats = [.0, .16, .32, .48]
    near = [layers((0, 0, stopwatch(rng, [0], 1.15)), (-9 + 2 * k, .001, strike(rng, 'box', 240, .002, .8, -15))) for k in range(4)]
    return hall(rng, layers(*[(-6 + 2.2 * k, t, put(far(x, 45 - 15 * k), 0)) for k, (t, x) in enumerate(zip(beats, near))]), 'open', 3)


def finger_leaves_glass(rng):
    """The finger has pressed the shining disc and lets go: a bowl of thick glass goes on sounding, very softly, the light runs out over the water of the night."""
    bowl = layers((0, 0, strike(rng, 'glass', 392, .0042, .30, -22)), (-5, .003, strike(rng, 'glass', 611, .0035, .22, -22)))
    skin = layers((0, 0, puff(rng, size(.05), 1300, .9, .9, .010, .002)), (-3, 0, strike(rng, 'pane', 430, .005, .6, -14)))
    return hall(rng, layers((0, 0, put(bowl, .42)), (-5, .005, put(skin, .45))), 'valley', 4)


def lamp_out(rng):
    """The light above you goes out: the switch on the cord, the cord swings back, the shade ticks once as it cools."""
    switch = layers((0, 0, strike(rng, 'latch', 1050, .0006, .9, -7)), (-1, .0011, strike(rng, 'plastic', 390, .0018, 1.1, -11)), (-4, .034, strike(rng, 'latch', 1290, .0005, .7, -7)), (-6, .001, strike(rng, 'box', 175, .004, .9, -16)))
    shade = strike(rng, 'steel', 860, .0009, .07, -9)
    beads = chain(rng, .09, 90, 2600, .35, -20)
    return hall(rng, layers((0, 0, put(switch, -.45)), (-11, .16, put(beads, -.42)), (-9, .27, put(shade, -.45))), 'small room', 3)


def box_falls_out(rng):
    """One small box has come off the endless list; it turns over in the air and stays hanging alone, while the sheet draws away upwards."""
    sheet_ = sheet(rng, .46, .10, 2.4, .5, -5)
    frame = lambda p, c: layers((0, 0, strike(rng, 'reed', p, c, 1.1, -9)), (-4, .0006, strike(rng, 'card', 260, .003, 1.1, -12)))
    turn = layers((-3, .03, put(frame(560, .0012), -.1)), (0, .155, put(frame(640, .0010), .05)), (-6, .29, put(frame(600, .0014), .0)))
    air = gust(rng, .42, .14, 150, 700, .4)
    return hall(rng, layers((-4, 0, put(sheet_, (-.1, .1))), (0, 0, turn), (-7, .0, put(air, 0))), 'valley', 2)


def hall_at_847(rng):
    """The corridor in the morning, the clock on the wall says 8:47. A ring leaves its hook; what hangs on it we do not hear. Then only the clock, and the light on the wall becomes a sheet of paper."""
    n = size(1.40)
    room = still(rng, 1.40, 170, -16) * line(n, (0, 0), (.10, 1), (1.15, 1), (1.40, 0))[:, None]
    hook = layers((0, 0, strike(rng, 'brass', 1720, .0006, .10, -8)), (-3, .0008, strike(rng, 'board', 480, .0014, 1, -12)), (-7, .041, strike(rng, 'brass', 2060, .0005, .08, -8)))
    clock = ticks(rng, [.27, .77, 1.27], 1500, ('box', 265), .0005, .013)
    page_ = sheet(rng, .34, .15, .9, .4, -10)
    return layers((-15, 0, room), (0, 0, hall(rng, layers((-1, .01, put(hook, .62)), (0, 0, put(clock, -.12)), (-10, .93, put(page_, (.1, -.05)))), 'night office', 4)))
