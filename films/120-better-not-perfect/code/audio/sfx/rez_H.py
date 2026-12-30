"""Recipes for the opening (0:00 to 1:32). Each function is one moment; second 0 is the time of its cue in cues.json."""
from klang import *


def night_at_the_post(rng):
    """The very first sound: a night, a doorpost as tall as a tower, a pearl behind it as large as a moon. On the wood one stroke of a pencil, wide and far away, as if a giant had drawn it."""
    air = breeze(rng, .66, .15, 240) * line(size(.66), (0, .3), (.10, 1), (.45, .6), (.66, 0))[:, None]
    return layers((-13, 0, air), (0, .13, hall(rng, put(strich(rng, .75, .15), .15), 'valley', 5)))


def into_the_pearl(rng):
    """You fall into the pearl. Nothing blows, nothing rushes: only light that closes over you."""
    return leuchten(rng, .46, 262, .20, .16, .35, .12)


def intercom_first(rng):
    """The intercom beside the door comes close; before it says a word it shines."""
    return leuchten(rng, .46, 294, .18, .18, .55)


def wheat_grows(rng):
    """Wheat shoots up on both sides of the way, ear beside ear."""
    n = size(.38)
    v = line(n, (0, .2), (.10, 1), (.26, .7), (.38, 0))
    ears = np.stack([flicks(rng, n, 3000 * v, 1700, 7000, .0006, .8) * v for _ in 'LR'], axis=1)
    stalks = scatter(rng, .28, 12, lambda r, u: strike(r, 'reed', r.uniform(500, 1200), .0014, .6, -8), 1, .9, 3)
    return hall(rng, layers((0, 0, ears), (-6, 0, stalks), (-4, 0, around(lambda: noise(rng, n, 1300, 1, 1) * v * restless(rng, n, 20, 3)))), 'open', 1)


def wheat_roof_lifts(rng):
    """The roof of plaited wheat lifts like a blind and lets the evening street in."""
    n = size(.36)
    v = line(n, (0, 0), (.16, 1), (.28, .8), (.36, 0))
    straw = through(slips(rng, n, 120 + 240 * v, .4, .8) * v, body(rng, 'reed', 420, .8))[:n]
    rustle = np.stack([flicks(rng, n, 2600 * v, 1400, 6000, .0007, .8) * v for _ in 'LR'], axis=1)
    return hall(rng, layers((0, 0, rustle), (-3, 0, put(straw, (-.2, .2))), (-8, 0, put(gust(rng, .34, .17, 160, 700, .2), 0))), 'open', 1)


def porcelain_street(rng):
    """The perfect street is porcelain: it slides aside in one piece, two plates of it touch."""
    n = size(.40)
    slide = drag(rng, .40, .17, 'clay', 620, 1500, 3200)
    touch = layers((0, 0, strike(rng, 'clay', 1050, .0007, .8, -9)), (-4, .09, strike(rng, 'clay', 1240, .0006, .7, -9)))
    return hall(rng, layers((-4, 0, put(slide, (-.4, .4))), (0, .24, put(touch, .3)), (-12, 0, put(noise(rng, n, 500, .9, 1, 2048) * move(n, .17), 0))), 'small room', 2)


def question_goes_out(rng):
    """The ring of light that was your question sinks into the holes of the intercom and goes out."""
    return leuchten(rng, .50, 349, .04, .42, .5, -.5)


def ring_and_boards(rng):
    """The holes light up in a ring; then floorboards push in from below and above and close over the wall."""
    knock = lambda r, u: layers((0, 0, strike(r, 'board', r.uniform(170, 300), .003, .9, -12)), (-6, 0, drag(r, .07, .03, 'board', 320, 1500, 1800)))
    return hall(rng, layers((-7, 0, leuchten(rng, .40, 392, .16, .2, .5)), (0, .33, scatter(rng, .10, 5, knock, 1, .7, 2))), 'small room', 1)


def lace_whips(rng):
    """A shoelace as thick as a rope whips across the picture; behind it hangs the shoe."""
    return hall(rng, layers((0, 0, put(lace(rng, .17, .08, .5), (.7, -.6))), (-1, .115, put(aglet(rng, 'board', 620), -.4)), (-3, .10, put(strike(rng, 'carton', 150, .006, 1, -16), .1))), 'small room', 2)


def shoe_turns(rng):
    """The old shoe turns on the hand that holds it: leather creaks, the lace swings against it."""
    leather = creak(rng, .32, 'carton', 240, ((0, 34), (.4, 70), (1, 30)), breath=-20)
    return hall(rng, layers((0, 0, put(leather, -.2)), (-4, .19, put(aglet(rng, 'carton', 380), -.1))), 'small room', 2)


def strich_first(rng):
    """THE STROKE, near for the first time: somebody holds a pencil against the doorpost and draws a line."""
    return hall(rng, put(strich(rng, 1.0, .35), -.05), 'small room', 2)


def pencil_slips(rng):
    """On the wall of glaze the pencil finds no hold: it squeaks off, turns over in the air and lands on paper three quarters of a second later."""
    n = size(.12)
    v = move(n, .04)
    squeak = layers((0, 0, through(slips(rng, n, 520 + 700 * v, .12, .4) * v, body(rng, 'clay', 1300, .35, 14))[:n]), (-4, 0, noise(rng, n, 4200, .7, .7, 512) * v))
    lands = layers((0, 0, strike(rng, 'reed', 900, .0008, .7, -8)), (0, .0005, strike(rng, 'paper', 320, .002, 1.2, -8)), (-5, .052, strike(rng, 'reed', 1050, .0007, .6, -8)))
    return hall(rng, layers((-3, 0, put(squeak, .3)), (0, .735, put(lands, 0))), 'paper world', 2)


def tortoise_rises(rng):
    """The hill behind the picnic gets up. It is a tortoise: earth breaks, the plates of the shell grate."""
    earth = roll(rng, .42, lambda n: line(n, (0, .1), (.22, 1), (.42, .4)), 'stone', 95, .3, 1.5, -6)
    shell = creak(rng, .34, 'box', 130, ((0, 22), (.5, 36), (1, 26)))
    return hall(rng, layers((0, 0, put(earth, .3)), (-3, .05, put(shell, .3))), 'valley', 0)


def tortoise_turns(rng):
    """The very old tortoise turns its head to the banana: folds of leather, a breath through two small nostrils."""
    neck = creak(rng, .42, 'carton', 175, ((0, 20), (.5, 42), (1, 18)), breath=-18)
    n = size(.34)
    nose = noise(rng, n, 1250, .6, .8) * line(n, (0, 0), (.10, 1), (.34, 0)) * restless(rng, n, 25, 2)
    return hall(rng, layers((0, 0, put(neck, (.0, .4))), (-2, .30, put(nose, .45))), 'open', 2)


def strip_becomes_arc(rng):
    """The strip over the glasses of honey bends into an arc and is a rim of light."""
    return leuchten(rng, .38, 311, .22, .08, .5, .33)


def pearl_handed_over(rng):
    """The great hand has come in without a sound and holds a pearl out to you. Only the pearl shines."""
    return leuchten(rng, .74, 262, .34, .34, .30)
