// Part 2a, rows 2.01 to 2.30: places twenty to sixteen. Every place has a file of its own with its things and its pictures, here they only come together.
import { feltRide } from '../lib/s2a_dice.mjs';
import { dish, doorway, getsUp, rimRises } from '../lib/s2a_dish.mjs';
import { way } from '../lib/s2a_parts.mjs';
import { intoTheShelf, pharmacy } from '../lib/s2a_pharmacy.mjs';
import { mirrored, opensWide } from '../lib/s2a_mirror.mjs';
import { swallowed, tasting } from '../lib/s2a_mouth.mjs';
import { morningHall, rollsOut } from '../lib/s2a_tape.mjs';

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
  { id: '2.07', draw: morningHall, out: way(0.45, 1.05, swallowed) },
  { id: '2.08', draw: tasting, out: (next) => way(0.4, 1.1, (ctx, u, how) => opensWide(ctx, u, how, next.s)) }, // and 2.09
  { id: '2.10', draw: mirrored }, // and 2.11
];
