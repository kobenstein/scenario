// Part 3, rows 3.01 to 3.46: places ten to four. Every place has a file of its own with its things and its pictures, here they only come together.
import { badgeShots, wheelsToWindows } from '../lib/s3_badge.mjs';
import { callShots, intoTheLine } from '../lib/s3_call.mjs';
import { coastShots, rimToWall } from '../lib/s3_coast.mjs';
import { forceShots } from '../lib/s3_force.mjs';
import { handToHouse, houseShots } from '../lib/s3_house.mjs';
import { knotShots, shellToKnot } from '../lib/s3_knot.mjs';
import { lanternShots } from '../lib/s3_lantern.mjs';
import { underTheLamp } from '../lib/s3_light.mjs';
import { armToBar, lockShots } from '../lib/s3_lock.mjs';
import { maryShots, wordStays } from '../lib/s3_mary.mjs';
import { noodleShots } from '../lib/s3_noodles.mjs';
import { snowShots } from '../lib/s3_snow.mjs';
import { leafToGarden, sofaShots } from '../lib/s3_sofa.mjs';
import { paperFlies, stackShots } from '../lib/s3_stack.mjs';
import { roofToSea, stormShots } from '../lib/s3_storm.mjs';
import { screenToPage, studiesShots } from '../lib/s3_studies.mjs';
import { ropeToInk, studyShots } from '../lib/s3_study.mjs';
import { throneShots } from '../lib/s3_throne.mjs';
import { comesUndone, voiceShots } from '../lib/s3_voice.mjs';
import { tipsOver, windShots } from '../lib/s3_wind.mjs';

export default (T) => underTheLamp([
  ...snowShots(T),
  ...forceShots(handToHouse),
  ...houseShots(roofToSea),
  ...stormShots((next) => rimToWall(next.s)),
  ...coastShots((next) => shellToKnot(next.s)),
  ...knotShots((next) => ropeToInk(next.s)),
  ...studyShots(),
  ...throneShots((next) => armToBar(next.s)),
  ...lockShots((next) => wheelsToWindows(next.s)),
  ...badgeShots((next) => screenToPage(next.s)),
  ...studiesShots(),
  ...noodleShots((next) => paperFlies(next.s)),
  ...stackShots((next) => tipsOver(next.s)),
  ...windShots((next) => wordStays(next.s)),
  ...maryShots((next) => comesUndone(next.s)),
  ...voiceShots((next) => intoTheLine(next.s)),
  ...callShots(),
  ...lanternShots((next) => leafToGarden(next.s)),
  ...sofaShots(),
]);
