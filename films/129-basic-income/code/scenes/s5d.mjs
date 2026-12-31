// Chapter 5, the end, 18:10 to 18:50: everything at once. The floor shrinks and still lies under everybody.
import { breakShot, slabOutline } from '../lib/s5d_break.mjs';
import { floorSlab, loseShot } from '../lib/s5d_lose.mjs';
import { lowBoard, paintSlab, shelfShot, topBoard } from '../lib/s5d_shelf.mjs';
import { glideOn } from '../lib/s6_parts.mjs';
import { turnInto } from '../lib/s5c_parts.mjs';

/** A board stays where it is and is part of the next picture */
const board = (from, to) => turnInto({ from: (t, s) => [from(t, s)], to: (t, s) => [to(t, s)], paint: paintSlab, fit: 'w', lead: 0.5, dur: 1.2 });
export default () => [
  { id: '5.111', draw: breakShot, out: board(slabOutline, topBoard) },
  { id: '5.116', draw: shelfShot, out: board(lowBoard, floorSlab) },
  { id: '5.117', draw: loseShot, out: glideOn({ dir: [1, 0], edge: 900, lead: 0.55, dur: 1.25 }) },
];
