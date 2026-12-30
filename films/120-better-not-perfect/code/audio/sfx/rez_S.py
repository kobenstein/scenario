"""Recipes for the end (13:21 to 15:33): the question the machine does not answer, and one more line on the post. Each function is one moment; second 0 is the time of its cue in cues.json.
Between 851.8 and 865.3 there is no sound on purpose: she asks, and nobody answers."""
from klang import *


def intercom_breathes(rng):
    """The hallway at night. The intercom shines and waits."""
    return leuchten(rng, .44, 262, .18, .20, .45)


def ring_flies_off(rng):
    """A ring of light had closed round one person; it comes off the post and flies away."""
    return leuchten(rng, .46, 330, .10, .26, .6, .5)


def tag_swings(rng):
    """CHANGED TODAY: the tag at the house turns on its string; on the roof a panel folds open."""
    panel = layers((0, 0, strike(rng, 'steel', 360, .0016, .03, -9)), (-2, .001, strike(rng, 'board', 240, .003, .9, -12)))
    return hall(rng, layers((-1, 0, put(sheet(rng, .24, .09, .9, .3, -8), (-.7, -.5))), (0, .17, put(panel, .4)), (-5, .05, put(strike(rng, 'carton', 330, .003, 1, -10), -.6))), 'street', 2)


def lights_through_the_globe(rng):
    """Rows of lights come through the globe on which people are building; it is the front of the intercom."""
    return leuchten(rng, .40, 294, .26, .10, .65, .2)


def brass_switch(rng):
    """The hand turns the old brass switch in the hallway."""
    turn = layers((0, 0, strike(rng, 'brass', 1250, .0008, .07, -8)), (-1, .0012, strike(rng, 'latch', 880, .0008, .9, -8)), (-3, .028, strike(rng, 'latch', 1120, .0006, .8, -8)), (-4, .001, strike(rng, 'box', 190, .004, 1, -15)))
    return hall(rng, layers((-9, 0, put(fingertip(rng, 'latch', .004), .4)), (0, .09, put(turn, .4))), 'small room', 3)


def ring_rises(rng):
    """The light comes off the intercom and floats up the dark stairs, past two shoes with their laces."""
    return leuchten(rng, .56, 262, .20, .20, .4, .42)


def lights_answer(rng):
    """After the long silence: down on the dark earth one point of light after the other comes on."""
    return layers((0, 0, leuchten(rng, .46, 349, .16, .22, .5, .16)), (-6, .09, leuchten(rng, .37, 523, .10, .22, .4)))


def letter_comes_near(rng):
    """The child at the door holds out a letter; it comes so near that it fills the picture."""
    return hall(rng, layers((0, 0, put(sheet(rng, .38, .16, 1.3, .6, -8), (-.2, 0)))), 'small room', 2)


def dot_of_the_question(rng):
    """The pencil has set the dot under the question mark; the hand lifts off."""
    dot = layers((0, 0, strike(rng, 'reed', 640, .0011, .8, -7)), (0, .0006, strike(rng, 'paper', 260, .003, 1.4, -9)), (-1, .001, strike(rng, 'board', 190, .003, 1, -14)))
    return hall(rng, layers((0, 0, put(dot, .2)), (-7, .09, put(fabric(rng, .26, .1, .6, .3), (.2, .5)))), 'small room', 2)


def back_against_the_post(rng):
    """She steps back against the doorpost: cloth, a heel, the wood takes her weight."""
    return hall(rng, layers((-3, 0, put(fabric(rng, .18, .08, .7, .3), -.3)), (0, .10, put(strike(rng, 'timber', 128, .011, 1.1, -20), -.35)), (-4, .11, put(shoe(rng, 'board', 160, .8), -.3))), 'small room', 1)


def heels_down(rng):
    """No standing on tiptoe: the heel in the orange shoe comes down on the boards."""
    return hall(rng, layers((0, 0, put(shoe(rng, 'timber', 118, .85), -.15)), (-6, .03, put(creak(rng, .16, 'timber', 200, ((0, 30), (1, 24))), -.2))), 'small room', 1)


def strich_warm(rng):
    """THE STROKE at the end: the same line, the same wood, now warm and as near as if your own ear lay on the post."""
    return hall(rng, layers((0, 0, put(strich(rng, 1.0, 1.0), -.08)), (-12, .02, put(strike(rng, 'timber', 112, .010, 1.6, -26), -.05))), 'cabin', 2)


def two_fingers_on_wood(rng):
    """Two fingers lie down on the wood between the old line and the new one."""
    tip = lambda p: layers((0, 0, strike(rng, 'timber', p, .0055, .9, -15)), (-5, .0, strike(rng, 'rubber', 210, .006, .8, -16)), (-4, .001, puff(rng, size(.04), 1500, .9, .9, .008, .001)), (-5, .0005, strike(rng, 'board', 620, .002, .8, -12)))
    return hall(rng, layers((0, 0, put(tip(235), -.25)), (-1, .062, put(tip(255), -.2))), 'small room', 1)


def strokes_down_the_hall(rng):
    """THE STROKE, many times: in every doorway of the long hall a child stands against a post, and everywhere somebody draws a line."""
    many = [(0, .0, 6, -.35), (-3, .07, 18, .35), (-6, .13, 34, -.15), (-8, .18, 50, .12)]
    return hall(rng, layers(*[(level, at, put(far(strich(rng, .6, .6), m), p)) for level, at, m, p in many]), 'corridor', 4)


def page_and_strich(rng):
    """In the album a page has turned; then the line is drawn, right across the picture."""
    return hall(rng, layers((-4, 0, put(sheet(rng, .22, .06, 1.0, .5, -9), (.0, -.2))), (0, .20, put(strich(rng, .9, .75), (-.3, .3)))), 'small room', 1)


def dashes(rng):
    """Above SUBSCRIBE the pencil makes a row of short dashes: room for the next line."""
    row = [(.075 * k, .040, .8 + .2 * (k % 2)) for k in range(6)]
    return hall(rng, layers((0, 0, put(writing(rng, row, 'pencil'), (-.1, .35))), (-4, .0, put(layers(*[(0, s, strike(rng, 'timber', 235, .003, .8, -13)) for s, _, _ in row]), .1))), 'small room', 1)


def note_is_pinned(rng):
    """Above the shoebox the note is pinned up."""
    pin = layers((0, 0, strike(rng, 'brass', 2200, .0004, .06, -8)), (0, .0006, strike(rng, 'board', 480, .0015, .9, -9)), (-4, .001, strike(rng, 'carton', 210, .004, 1, -13)))
    return hall(rng, layers((-6, 0, put(sheet(rng, .12, .05, .7, .6, -12), .1)), (0, .08, put(pin, .1))), 'small room', 2)


def house_at_night(rng):
    """The end screen: the hallway at night, two shoes under the post. The house settles once, wood on wood."""
    n = size(2.4)
    room = still(rng, 2.4, 170, -15) * line(n, (0, 0), (.5, 1), (1.6, 1), (2.4, 0))[:, None]
    wood = layers((0, 0, creak(rng, .30, 'timber', 165, ((0, 26), (.5, 44), (1, 20)))), (-3, .38, strike(rng, 'timber', 150, .006, 1.2, -18)))
    return layers((-9, 0, room), (0, .75, hall(rng, put(wood, .1), 'corridor', 3)))
