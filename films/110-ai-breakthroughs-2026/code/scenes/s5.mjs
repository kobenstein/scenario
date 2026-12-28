// Part 5, rows S.01 to E.06 and the end picture: what else did we miss, your own scan, EARLY, and the balloon. Every place lives in its own file, lib/s5_*.mjs; here is only the order.
import { balloonScene, pullScene, upIntoIt, wordToHorizon } from '../lib/s5_balloon.mjs';
import { cursorScene, waveToCursor } from '../lib/s5_cursor.mjs';
import { dawnScene, earlyScene, paperToCouch, windowToPage } from '../lib/s5_dawn.mjs';
import { alongTheRows, fieldScene, numbersScene, wayIn } from '../lib/s5_field.mjs';
import { hornScene, outOfTheGrass } from '../lib/s5_horns.mjs';
import { meadowScene } from '../lib/s5_meadow.mjs';
import { afterTheLetters, paperScene } from '../lib/s5_paper.mjs';
import { breathToPaper, roomScene } from '../lib/s5_room.mjs';
import { seaScene, waterLevel } from '../lib/s5_sea.mjs';
import { outOfIt, skyScene } from '../lib/s5_sky.mjs';
import { intoTheWell, villageScene } from '../lib/s5_village.mjs';
import { gateOfStone, throughLetter, wallScene } from '../lib/s5_wall.mjs';
import { downToTheField, yoursScene } from '../lib/s5_yours.mjs';

export default () => [
  { id: 'S.01', wayIn, draw: fieldScene, out: alongTheRows },
  { id: 'S.02', draw: numbersScene, out: intoTheWell },
  { id: 'S.03', draw: villageScene, out: waterLevel },
  { id: 'S.04', draw: seaScene, out: gateOfStone },
  { id: 'S.05', draw: wallScene, out: throughLetter },
  { id: 'S.06', draw: meadowScene, out: outOfTheGrass },
  { id: 'S.07', draw: hornScene, out: waveToCursor }, // and S.08
  { id: 'S.09', draw: cursorScene, out: downToTheField },
  { id: 'S.10', draw: yoursScene, out: breathToPaper },
  { id: 'S.11', draw: roomScene, out: afterTheLetters }, // and S.12
  { id: 'S.13', draw: paperScene, out: paperToCouch },
  { id: 'S.14', draw: dawnScene, out: windowToPage },
  { id: 'S.15', draw: earlyScene, out: wordToHorizon },
  { id: 'E.01', draw: balloonScene, out: upIntoIt }, // and E.02
  { id: 'E.03', draw: pullScene, out: outOfIt },
  { id: 'E.04', draw: skyScene }, // to the end picture
];
