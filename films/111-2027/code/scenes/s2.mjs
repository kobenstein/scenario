// 3:41–6:22 · One of the nine planes is taken out of its ring: a medicine for one person. The wait that protects, and the paper that only lies on a desk.
import { answerPicture, augustPicture, bulbsPicture, juneFirst, windowIsTheBulb, yearsPicture } from '../lib/s2_bulbs.mjs';
import { cabinetPicture, glassCloses } from '../lib/s2_cabinet.mjs';
import { flight } from '../lib/s2_closed.mjs';
import { crowdPicture, lettersRunOut } from '../lib/s2_crowd.mjs';
import { deskPicture, ringsPicture, roadIsADesk, shadowIsTheNight } from '../lib/s2_desk.mjs';
import { dust, mirrorIsTheMachine } from '../lib/s2_dust.mjs';
import { meadowPicture, tapeFliesOff } from '../lib/s2_meadow.mjs';
import { downToThePebble } from '../lib/s2_pebble.mjs';
import { coneOpens, podiumPicture, sheetLandsHere } from '../lib/s2_podium.mjs';
import { quick } from '../lib/s2_quick.mjs';
import { rainPicture, shadowsAreGroups } from '../lib/s2_rain.mjs';
import { frameIsARoad, roadPicture } from '../lib/s2_road.mjs';
import { overHome, rimIsTheRope } from '../lib/s2_rope.mjs';
import { beamsAreShadows, sistersPicture } from '../lib/s2_shadows.mjs';
import { downToYourDesk, signPicture } from '../lib/s2_sign.mjs';
import { glowIsALamp, skinPicture } from '../lib/s2_skin.mjs';
import { cradleIsABin, storePicture } from '../lib/s2_store.mjs';
import { take } from '../lib/s2_take.mjs';
import { lightIsATrail, trailsPicture } from '../lib/s2_trails.mjs';
import { filmPicture, finderCloses, finderOpens, glassIsTheSky, sunIsTheLamp, windowPicture } from '../lib/s2_weber.mjs';

export default () => [
  { id: '2.01', pre: 1.4, draw: take, fast: quick['2.01'], out: glowIsALamp }, // the picture changes exactly at the ad break, not at the first word
  { id: '2.02', draw: skinPicture, fast: quick['2.02'], out: lettersRunOut },
  { id: '2.03', draw: crowdPicture, fast: quick['2.03'], out: glassCloses },
  { id: '2.04', draw: cabinetPicture, out: mirrorIsTheMachine },
  // 2.05 and 2.06 are one picture
  { id: '2.05', draw: dust, fast: quick['2.05'] },
  { id: '2.06', draw: dust, fast: quick['2.06'], out: rimIsTheRope },
  // 2.07 to 2.09 are one place with one camera
  { id: '2.07', draw: overHome, fast: quick['2.07'] },
  { id: '2.08', draw: overHome, fast: quick['2.08'] },
  { id: '2.09', draw: overHome, fast: quick['2.09'], out: windowIsTheBulb },
  { id: '2.10', draw: bulbsPicture, fast: quick['2.10'], out: sunIsTheLamp },
  // the corridor before and after the real film of Dr. Weber, 2.13 and 2.14 are one move through it
  { id: '2.11', draw: filmPicture, out: finderOpens },
  { id: '2.13', pre: 0.76, draw: windowPicture, fast: quick['2.13'], fromClip: finderCloses },
  { id: '2.14', draw: windowPicture, fast: quick['2.14'], out: glassIsTheSky },
  // 2.15 to 2.18 are one place, the camera of 2.10 stands where it stood
  { id: '2.15', draw: augustPicture },
  { id: '2.16', draw: yearsPicture, fast: quick['2.16'] },
  { id: '2.17', draw: answerPicture, fast: quick['2.17'] },
  { id: '2.18', draw: juneFirst, fast: quick['2.18'], out: downToThePebble },
  // 2.19 to 2.23 are one flight with one camera
  { id: '2.19', draw: flight, fast: quick['2.19'] },
  { id: '2.20', draw: flight, fast: quick['2.20'] },
  { id: '2.21', draw: flight, fast: quick['2.21'] },
  { id: '2.22', draw: flight, fast: quick['2.22'] },
  { id: '2.23', draw: flight, fast: quick['2.23'], out: beamsAreShadows },
  { id: '2.24', draw: sistersPicture, out: shadowsAreGroups },
  // 2.25 to 2.28 are one place in the rain, seen from straight above
  { id: '2.25', draw: rainPicture, fast: quick['2.25'] },
  { id: '2.26', draw: rainPicture, fast: quick['2.26'] },
  { id: '2.27', draw: rainPicture },
  { id: '2.28', draw: rainPicture, out: lightIsATrail },
  // 2.29 and 2.30 are one sky with one camera
  { id: '2.29', draw: trailsPicture, fast: quick['2.29'] },
  { id: '2.30', draw: trailsPicture, fast: quick['2.30'], out: tapeFliesOff },
  // 2.31 to 2.34 is one meadow: first from straight above, then from the side
  { id: '2.31', draw: meadowPicture },
  { id: '2.32', draw: meadowPicture },
  { id: '2.33', draw: meadowPicture, fast: quick['2.33'] },
  { id: '2.34', draw: meadowPicture, out: sheetLandsHere },
  { id: '2.35', draw: podiumPicture, out: coneOpens }, // 2.36 is the real film of Marty Makary
  { id: '2.37', pre: 0.76, draw: roadPicture, fast: quick['2.37'], fromClip: frameIsARoad, out: roadIsADesk },
  { id: '2.38', draw: deskPicture, out: shadowIsTheNight },
  { id: '2.39', draw: ringsPicture, fast: quick['2.39'], out: downToYourDesk },
  // 2.40 to 2.42 are one flight: from your desk out of the window and into the hold of the last plane
  { id: '2.40', draw: signPicture, fast: quick['2.40'] },
  { id: '2.41', draw: signPicture, fast: quick['2.41'] },
  { id: '2.42', draw: signPicture, out: cradleIsABin },
  { id: '2.43', draw: storePicture },
];
