// 6:24–9:42 · A star that people build, the biggest plane of all, a store without people, and the question what anybody still needs you for.
import { bolts, dialIsARing, half, handSetsTheGauge } from '../lib/s3_bolts.mjs';
import { calls, glassBeforeUs } from '../lib/s3_calls.mjs';
import { delaware, towerIsACard } from '../lib/s3_delaware.mjs';
import { boltIsALamp, crew, helmetOpens, IN_THE_HELMET, shrugging } from '../lib/s3_crew.mjs';
import { dome, valleyIsADome } from '../lib/s3_dome.mjs';
import { ringIsAnEngine } from '../lib/s3_engine.mjs';
import { garden, sheetIsAHouse } from '../lib/s3_fence.mjs';
import { everybody, lightFalls } from '../lib/s3_field.mjs';
import { blockIsAPropeller, firstOnes } from '../lib/s3_firstones.mjs';
import { growing, ringOpens } from '../lib/s3_grow.mjs';
import { hall } from '../lib/s3_hall.mjs';
import { needleIsAHammer, skipping } from '../lib/s3_skip.mjs';
import { lightIsAField, password } from '../lib/s3_password.mjs';
import { edgeIsARoad, golden, neededFor, sinksToYou } from '../lib/s3_road.mjs';
import { searching } from '../lib/s3_search.mjs';
import { overUs } from '../lib/s3_sky.mjs';
import { lightIsPaint, stencils } from '../lib/s3_stencils.mjs';
import { bossOfTheStore, wheelIsTheBoss } from '../lib/s3_store.mjs';
import { bosses, notesAreFrames, takenIn, tieIsTheAwning } from '../lib/s3_bosses.mjs';
import { bossTheBoss, dotIsTheBoss } from '../lib/s3_hoop.mjs';
import { interview, letterIsTheStore, noHands, tagIsAShirt } from '../lib/s3_interview.mjs';
import { fifteen, throughTheHole } from '../lib/s3_lab.mjs';
import { millions, sacksAreDiscs, waterFalls } from '../lib/s3_millions.mjs';
import { morning, roundHer } from '../lib/s3_morning.mjs';
import { nothing, underTheAwning } from '../lib/s3_nothing.mjs';
import { valley, wallTipsOver } from '../lib/s3_valley.mjs';
import { intoTheWall, wallCut } from '../lib/s3_wall.mjs';
import { borrowOne, downToTheGround } from '../lib/s3_wand.mjs';
import { barsRollUp, without } from '../lib/s3_without.mjs';

export default () => [
  { id: '3.01', pre: 1.4, draw: hall, out: intoTheWall }, // the picture changes exactly at the ad break, not at the first word
  { id: '3.03', draw: wallCut, out: wallTipsOver },
  { id: '3.04', draw: valley, out: valleyIsADome },
  { id: '3.05', draw: dome, out: handSetsTheGauge },
  { id: '3.08', draw: bolts, out: dialIsARing },
  { id: '3.09', draw: half, out: boltIsALamp },
  { id: '3.10', pre: -0.24, draw: crew, out: helmetOpens }, // he comes with the word "crew", so that HALF can be read
  { id: '3.12', pre: 0.76, draw: shrugging, screen: IN_THE_HELMET, out: ringIsAnEngine }, // the real film closes when its sound is over, not at the next word
  { id: '3.13', draw: overUs, out: lightFalls },
  { id: '3.14', draw: everybody, out: downToTheGround },
  { id: '3.15', draw: borrowOne, out: lightIsPaint },
  { id: '3.16', draw: stencils, out: needleIsAHammer }, // 3.16 to 3.18
  { id: '3.19', draw: skipping, out: blockIsAPropeller }, // 3.19 and 3.20
  { id: '3.21', draw: firstOnes, out: wheelIsTheBoss },
  { id: '3.22', draw: bossOfTheStore, out: tagIsAShirt }, // 3.22 and 3.23
  { id: '3.24', draw: interview, out: letterIsTheStore }, // 3.24 to 3.26
  { id: '3.27', draw: noHands, out: roundHer },
  { id: '3.28', draw: morning, out: lightIsAField },
  { id: '3.29', draw: password, out: dotIsTheBoss },
  { id: '3.30', draw: bossTheBoss, out: notesAreFrames }, // 3.30 and 3.31
  { id: '3.32', draw: bosses, out: tieIsTheAwning }, // 3.32 and 3.33
  { id: '3.34', draw: takenIn, out: barsRollUp },
  { id: '3.35', draw: without, out: throughTheHole },
  { id: '3.36', draw: fifteen, out: underTheAwning }, // 3.36 to 3.38
  { id: '3.39', draw: nothing, out: glassBeforeUs },
  { id: '3.40', draw: calls, out: ringOpens }, // 3.40 and 3.41
  { id: '3.42', draw: growing, out: towerIsACard }, // 3.42 to 3.44
  { id: '3.45', draw: delaware, out: sheetIsAHouse }, // 3.45 and 3.46
  { id: '3.47', draw: garden, out: waterFalls }, // 3.47 and 3.48
  { id: '3.49', draw: millions, out: sacksAreDiscs },
  { id: '3.50', draw: searching, out: edgeIsARoad }, // 3.50 and 3.51
  { id: '3.52', draw: golden, out: sinksToYou },
  { id: '3.53', draw: neededFor },
];
