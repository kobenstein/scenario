// Part 2a, rows 2.01 to 2.30: places twenty to sixteen. Every place has a file of its own with its things and its pictures, here they only come together.
import { bar, downToTheBar, lastHand } from '../lib/s2a_bar.mjs';
import { grainFalls, hardGerm, heapStays, intoTheGlove, mouseNight, rimToRoll, sandHill } from '../lib/s2a_germ.mjs';
import { feetToDays, rollsToUs, roundTheArm, yourArm } from '../lib/s2a_plaster.mjs';
import { basinMirror, intoTheGlass } from '../lib/s2a_basin.mjs';
import { glassToBottle, unravels } from '../lib/s2a_bottle.mjs';
import { feltRide } from '../lib/s2a_dice.mjs';
import { dish, doorway, getsUp, rimRises } from '../lib/s2a_dish.mjs';
import { way } from '../lib/s2a_parts.mjs';
import { intoTheShelf, pharmacy } from '../lib/s2a_pharmacy.mjs';
import { parade, rollsOver } from '../lib/s2a_lineup.mjs';
import { compared, poursOut, throughTheFloor } from '../lib/s2a_twice.mjs';
import { onceAgain } from '../lib/s2a_drink.mjs';
import { mirrored, opensWide } from '../lib/s2a_mirror.mjs';
import { swallowed, tasting } from '../lib/s2a_mouth.mjs';
import { morningHall, rollsOut } from '../lib/s2a_tape.mjs';
import { corridorNight, footUp, kneeZip, overTheSheet, toTheKnee, twoHands, upToTheWard } from '../lib/s2a_ward.mjs';

export default (T) => [
  {
    id: '2.01', // one ride, runs through 2.02 and 2.03
    pre: T.G('Number twenty', 0, T.MR(2)) - T.MR(2),
    draw: feltRide,
    fast: (s) => [[s.a, s.a + 0.7], [s.w('sixteen') - 0.4, s.w('sixteen') + 0.3], [s.r('2.03') - 0.3, s.r('2.03') + 0.6]],
    out: way(0.5, 1.1, rimRises),
  },
  { id: '2.04', draw: dish, out: (next) => way(0.4, 1.1, (ctx, u, how) => getsUp(ctx, u, how, next.s)) },
  { id: '2.05', draw: doorway, out: way(0.42, 1.1, intoTheShelf) },
  { id: '2.06', draw: pharmacy, out: way(0.5, 1.15, rollsOut) },
  { id: '2.07', draw: morningHall, out: (next) => way(0.45, 1.05, (ctx, u, how) => swallowed(ctx, u, how, next.s)) },
  { id: '2.08', draw: tasting, out: (next) => way(0.4, 1.1, (ctx, u, how) => opensWide(ctx, u, how, next.s)) }, // and 2.09
  { id: '2.10', draw: mirrored, out: (next) => way(0.45, 1.1, (ctx, u, how) => downToTheBar(ctx, u, how, next.s)) }, // and 2.11
  { id: '2.12', draw: bar, out: way(0.42, 1.0, (ctx, u, how) => intoTheGlass(ctx, u, how, lastHand(how.t, how.s))) }, // and 2.13
  { id: '2.14', draw: basinMirror, out: (next) => way(0.55, 1.35, (ctx, u, how) => glassToBottle(ctx, u, how, next.s)) },
  { id: '2.15', draw: unravels, out: (next) => way(0.55, 1.15, (ctx, u, how) => rollsOver(ctx, u, how, next.s)) }, // and 2.16
  { id: '2.17', draw: parade, out: (next) => way(0.4, 1.05, (ctx, u, how) => throughTheFloor(ctx, u, how, next.s)) },
  {
    id: '2.18', // and 2.19
    draw: compared,
    fast: (s) => [[s.w('works'), s.w('times better') + 0.4], [s.w('far') - 0.56, s.w('far') + 0.62]],
    out: (next) => way(0.1, 1.05, (ctx, u, how) => poursOut(ctx, u, how, next.s)), // it waits until ONLY IN THE LAB has been read
  },
  { id: '2.20', draw: onceAgain, out: (next) => way(0.5, 1.1, (ctx, u, how) => upToTheWard(ctx, u, how, next.s)) },
  { id: '2.21', draw: corridorNight, out: way(0.42, 1.05, toTheKnee) },
  { id: '2.22', draw: kneeZip, out: (next) => way(0.3, 1.0, (ctx, u, how) => overTheSheet(ctx, u, how, next.s)) },
  { id: '2.23', draw: twoHands, out: (next) => way(0.35, 1.0, (ctx, u, how) => intoTheGlove(ctx, u, how, next.s)) },
  { id: '2.24', draw: hardGerm, out: (next) => way(0.5, 1.25, (ctx, u, how) => heapStays(ctx, u, how, next.s)) },
  { id: '2.25', draw: sandHill, out: (next) => way(0.45, 1.05, (ctx, u, how) => grainFalls(ctx, u, how, next.s)) },
  { id: '2.26', draw: mouseNight, out: (next) => way(0.5, 1.35, (ctx, u, how) => rimToRoll(ctx, u, how, next.s)) }, // and 2.27
  { id: '2.28', draw: footUp, out: (next) => way(0.4, 1.0, (ctx, u, how) => rollsToUs(ctx, u, how, next.s)) },
  { id: '2.29', draw: feetToDays, out: (next) => way(0.6, 1.1, (ctx, u, how) => roundTheArm(ctx, u, how, next.s)) },
  { id: '2.30', draw: yourArm },
];
