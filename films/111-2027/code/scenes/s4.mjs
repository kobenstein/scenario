// Station 4 · You feel too slow for all of this, and that is the best news of 2027
import { ask, stepsAside } from '../lib/s4_ask.mjs';
import { asked, boss, zeroTurnsChair } from '../lib/s4_boss.mjs';
import { carousel, turntable } from '../lib/s4_carousel.mjs';
import { carpetNight, shadowIsBed } from '../lib/s4_carpet.mjs';
import { chainOfPlanes } from '../lib/s4_chain.mjs';
import { cooler, intoTheBottle } from '../lib/s4_cooler.mjs';
import { doves, upTheTower } from '../lib/s4_doves.mjs';
import { blossomCloses, hall } from '../lib/s4_hall.mjs';
import { hardYes, lampsGoOut } from '../lib/s4_hardyes.mjs';
import { engineIsWall, openJob } from '../lib/s4_hole.mjs';
import { insurer, stoneCloses } from '../lib/s4_insurer.mjs';
import { roofIsLamp } from '../lib/s4_letters.mjs';
import { blossomOpens, lost } from '../lib/s4_lost.mjs';
import { letters } from '../lib/s4_pocket.mjs';
import { folderIsRock, waitingForUs } from '../lib/s4_queue.mjs';
import { quick } from '../lib/s4_quick.mjs';
import { relay, tableIsSun } from '../lib/s4_relay.mjs';
import { overgrown, slowGarden } from '../lib/s4_rise.mjs';
import { linkIsTable, roundTable } from '../lib/s4_round.mjs';
import { storm, upTheLight } from '../lib/s4_storm.mjs';
import { alongTheLight, sheetTips, survey } from '../lib/s4_survey.mjs';
import { onAndOn, signIsTable } from '../lib/s4_table.mjs';
import { corridorWalk, oneOfMany } from '../lib/s4_walkway.mjs';

export default () => [
  { id: '4.01', pre: 1.4, draw: lost, fast: quick.lost, out: blossomOpens }, // with 4.02
  { id: '4.04', pre: 0.76, draw: hall, fast: quick.hall, fromClip: blossomCloses, out: zeroTurnsChair }, // with 4.05
  { id: '4.06', draw: boss, fast: quick.boss, out: intoTheBottle },
  { id: '4.07', draw: cooler, out: alongTheLight },
  { id: '4.08', draw: survey, fast: quick.survey, out: sheetTips }, // with 4.09 and 4.10
  { id: '4.11', draw: asked, fast: quick.asked, out: folderIsRock }, // with 4.12 and 4.13
  { id: '4.14', draw: waitingForUs, fast: quick.queue, out: engineIsWall }, // with 4.15 and 4.16
  { id: '4.17', draw: openJob, out: signIsTable }, // with 4.18
  { id: '4.19', draw: onAndOn, fast: quick.table, out: shadowIsBed }, // with 4.20 and 4.21
  { id: '4.22', draw: carpetNight, out: oneOfMany }, // with 4.23
  { id: '4.24', draw: corridorWalk, fast: quick.walkway, out: overgrown },
  { id: '4.25', draw: slowGarden, fast: quick.rise }, // with 4.26 and 4.27
  { id: '4.28', pre: 0.6, draw: chainOfPlanes, fast: quick.chain, out: linkIsTable }, // with 4.29
  { id: '4.30', draw: roundTable, out: tableIsSun }, // with 4.31 and 4.32
  { id: '4.33', draw: relay, fast: quick.relay, out: upTheTower }, // with 4.34, 4.35 and 4.36
  { id: '4.37', draw: doves, fast: quick.doves, out: stoneCloses }, // with 4.38
  { id: '4.39', draw: insurer, fast: quick.insurer, out: turntable }, // with 4.40 and 4.41
  { id: '4.42', draw: carousel, fast: quick.carousel, out: roofIsLamp }, // with 4.43 and 4.44
  { id: '4.45', draw: letters, fast: quick.letters, out: stepsAside }, // with 4.46 and 4.47
  { id: '4.48', draw: ask, out: lampsGoOut },
  { id: '4.49', draw: hardYes, out: upTheLight },
  { id: '4.50', draw: storm, fast: quick.storm }, // with 4.51
];
