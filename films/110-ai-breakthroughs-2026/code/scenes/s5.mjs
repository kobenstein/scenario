// Part 5, rows S.01 to E.06 and the end picture: what else did we miss, your own scan, EARLY, and the balloon. Every place lives in its own file, lib/s5_*.mjs; here is only the order.
import { alongTheRows, fieldScene, numbersScene, wayIn } from '../lib/s5_field.mjs';
import { meadowScene } from '../lib/s5_meadow.mjs';
import { seaScene, waterLevel } from '../lib/s5_sea.mjs';
import { intoTheWell, villageScene } from '../lib/s5_village.mjs';
import { gateOfStone, throughLetter, wallScene } from '../lib/s5_wall.mjs';

export default () => [
  { id: 'S.01', wayIn, draw: fieldScene, out: alongTheRows },
  { id: 'S.02', draw: numbersScene, out: intoTheWell },
  { id: 'S.03', draw: villageScene, out: waterLevel },
  { id: 'S.04', draw: seaScene, out: gateOfStone },
  { id: 'S.05', draw: wallScene, out: throughLetter },
  { id: 'S.06', draw: meadowScene },
];
