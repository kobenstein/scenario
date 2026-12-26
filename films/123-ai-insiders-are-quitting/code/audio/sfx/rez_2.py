"""Recipes for chapter 2 (2:48 to 4:37): the class that cheats."""
from klang import *


def searchlight(rng):
    """A searchlight as big as a house is switched on: the contactor slams, the arc catches with a growl and a crackle, the beam stands."""
    slam = layers((0, 0, strike(rng, 'iron', 175, .0014, .5, -7)), (-3, .0008, strike(rng, 'latch', 820, .0005, .8, -7)), (-4, .021, strike(rng, 'iron', 230, .0012, .4, -8)))
    n = size(.95)
    arc = buzz(rng, n, 100, 620, 1.5, -9) * line(n, (0, 0), (.035, .3), (.09, 1), (.25, .75), (.95, 0))
    air = gust(rng, .6, .14, 110, 900, .6)
    return hall(rng, layers((0, 0, put(slam, 0)), (-5, .02, put(arc, 0)), (-6, .02, put(air, (0, -.3)))), 'big hall', 2)


def pegged_sheets(rng):
    """Sheets of paper are clipped to a line all along the hall, pegs snap, the paper flaps."""
    peg = lambda r, u: layers((0, 0, strike(r, 'board', r.uniform(900, 1500), .0005, .9, -5)), (-6, .012, strike(r, 'latch', 2300, .0003, .3, -8)))
    pegs = [(rng.normal(0, 1), .05 + .055 * k + rng.uniform(0, .02), put(peg(rng, 0), -.55 + .36 * k)) for k in range(4)]
    flap = [(-3, .02 + .06 * k, put(sheet(rng, .19, .05, 1.0, .5, -3), -.5 + .33 * k)) for k in range(4)]
    return hall(rng, layers((0, 0, layers(*pegs)), (-2, 0, layers(*flap))), 'big hall')


def teenagers_door(rng):
    """Behind the door a party beat: only the bass gets through the wood. The door opens, and with it come the hiss of the cymbals and the voices of the room."""
    def beat(open_):
        n = size(.30)
        t = np.arange(n) / SR
        skin = np.sin(TAU * (54 * t + 2.2 * (1 - np.exp(-t / .018)))) * fade(n, .085, .004) + .5 * noise(rng, n, 95, .6, .8, 4096) * fade(n, .07, .004)
        door = through(skin * np.exp(-t / .03), body(rng, 'box', 105, 1.2))[:n]
        parts = [(0, 0, skin), (-2, .001, door), (-5, .004, noise(rng, n, 260, .9, 1.0, 2048) * fade(n, .06, .004))]
        return layers(*parts, *([(-4, 0, puff(rng, n, 2300, 1.0, 1.0, .020)), (-7, 0, puff(rng, n, 420, .8, .9, .05))] if open_ else []))
    handle = layers((0, 0, strike(rng, 'latch', 1050, .0005, .8, -7)), (-4, .024, strike(rng, 'board', 210, .002, 1, -12)))
    air = gust(rng, .40, .22, 110, 480, .3)
    cymbal = layers((0, 0, noise(rng, size(.16), 6800, .5, .6, 512) * fade(size(.16), .045)), (-9, 0, strike(rng, 'steel', 3900, .0002, .10, -6)))
    party = noise(rng, size(.50), 700, .9, 1.0) * line(size(.50), (0, 0), (.22, .8), (.30, 1), (.50, 0)) * restless(rng, size(.50), 9, 4)
    return hall(rng, layers((0, .02, put(beat(False), .2)), (-3, .17, put(handle, .12)), (-9, .20, put(creak(rng, .30, 'timber', 300, ((0, 30), (1, 55)), breath=-12), .15)), (-9, .16, put(air, .2)),
                            (-7, .264, put(cymbal, .22)), (-9, .18, put(party, .2)), (-7, .5078, put(beat(True), .2))), 'small room')


def chalk_line(rng):
    """House rule number two: the chalk runs along its wavy line to the end and lifts off, the board booms a little."""
    end = strike(rng, 'stone', 1650, .0003, .6, -6)
    return hall(rng, layers((0, 0, put(writing(rng, [(.0, .175, 1)], 'chalk'), (-.35, -.05))), (-8, .18, put(end, -.05))), 'classroom', 2)


def facade_slides(rng):
    """The front of the house slides apart in the middle: stone on rails, both halves outwards."""
    half = lambda: layers((0, 0, drag(rng, .44, .20, 'stone', 125, 1100, 1300)), (-3, 0, roll(rng, .44, lambda n: move(n, .20), 'iron', 92, .5, 4, -14)))
    stop = strike(rng, 'stone', 120, .004, 1, -12)
    return hall(rng, layers((0, 0, put(half(), (-.1, -.7))), (0, 0, put(half(), (.1, .7))), (-2, .015, put(stop, 0))), 'street', 3)


def vault_dial(rng):
    """The dial of a vault spins, the bolts fall, the round cover springs open."""
    dial = ratchet(rng, .19, ((0, 62), (.6, 44), (1, 24)), 'latch', 1700, ('iron', 330))
    bolt = layers((0, 0, strike(rng, 'iron', 128, .0025, .6, -9)), (-4, .003, strike(rng, 'iron', 390, .0009, .4, -8)), (-6, .045, strike(rng, 'iron', 150, .0025, .5, -10)))
    return hall(rng, layers((-3, 0, put(dial, 0)), (0, .185, put(bolt, 0)), (-10, .20, put(gust(rng, .3, .09, 120, 500, .3), 0))), 'workshop')


def stream_starts(rng):
    """Dozens of heavy discs start rolling over the cloth of the hall, more and more of them."""
    grow = lambda peak: (lambda n: line(n, (0, 0), (.10, .25), (peak, 1), (.62, .5), (.70, 0)))
    disc = lambda p, a, b, peak: put(roll(rng, .70, grow(peak), 'stone', p, .8, 3.5, -13), (a, b))
    return hall(rng, layers((0, 0, disc(96, -.5, .2, .34)), (-2, .03, disc(128, .6, -.1, .40)), (-3, .07, disc(150, -.1, -.7, .30)), (-4, .05, disc(112, .1, .75, .42))), 'big hall')


def one_refuses(rng):
    """The golden one has stopped; the stream of all the others parts and rolls past it on both sides."""
    stop = layers((0, 0, strike(rng, 'iron', 420, .001, .7, -9)), (-4, .001, strike(rng, 'stone', 160, .003, 1, -12)))
    return hall(rng, layers((0, 0, pass_by(rng, .60, .16, 110, -.2, -.95)), (0, .06, pass_by(rng, .60, .22, 135, .1, .95)), (-2, .20, pass_by(rng, .55, .20, 95, -.3, -.9)),
                            (-2, .25, pass_by(rng, .55, .19, 150, .2, .9)), (-4, .01, put(stop, -.12))), 'big hall')


def gate_settles(rng):
    """The portcullis is down. Its chains go slack, link by link, dust runs out of the wall."""
    links = chain(rng, .62, lambda n: line(n, (0, 60), (.18, 34), (.62, 3)), 1150, 2.0, -4)
    bars = layers((0, 0, strike(rng, 'iron', 118, .003, .7, -12)), (-5, .09, strike(rng, 'iron', 132, .003, .5, -12)))
    dust = flicks(rng, size(.5), 700 * line(size(.5), (0, 1), (.2, .5), (.5, 0)), 2200, 8000, .0004, .9)
    return hall(rng, layers((0, 0, put(links, (-.45, .1))), (-1, 0, put(bars, 0)), (-3, .05, put(chain(rng, .4, 22, 1000, 2.1, -6), .5)), (-13, .02, put(dust, 0))), 'street', 4)


def padlocks(rng):
    """The last locks of a whole wall of locks spring open: the shackle jumps, the body drops against its neighbour."""
    lock = lambda p: layers((0, 0, strike(rng, 'latch', 1.9 * p, .0003, 1, -6)), (-2, .0015, strike(rng, 'iron', p, .0007, .35, -8)), (-5, .046, strike(rng, 'iron', .9 * p, .0008, .3, -8)), (-9, .088, strike(rng, 'iron', .95 * p, .0009, .25, -8)))
    return hall(rng, layers((0, 0, put(lock(620), .45)), (-1, .055, put(lock(780), -.5)), (-3, .125, put(lock(540), .1)), (-7, .20, put(lock(860), .7))), 'stage')


def lantern_up(rng):
    """She lifts the lantern in front of the page that has gone blank: the wire handle squeaks, the glass ticks in its frame. Then nothing; the pen touches the sheet, far to the left, waits, and starts."""
    handle = creak(rng, .20, 'reed', 900, ((0, 34), (.5, 61), (1, 44)), breath=-16)
    glass = layers((0, .045, strike(rng, 'pane', 1500, .0004, .8, -9)), (-4, .10, strike(rng, 'pane', 1700, .0004, .8, -9)), (-3, .05, strike(rng, 'latch', 1300, .0005, .7, -8)))
    air = still(rng, 1.75, 120, -22) * line(size(1.75), (0, 0), (.25, 1), (1.45, 1), (1.75, 0))[:, None]
    nib = writing(rng, [(0, .05, .8), (.21, .11, 1)], 'nib', 1.4)
    return layers((-9, 0, air), (0, 0, hall(rng, layers((-2, 0, put(handle, -.28)), (0, 0, put(glass, -.25)), (-3, 1.185, put(nib, -.6))), 'golden hall', 3)))
