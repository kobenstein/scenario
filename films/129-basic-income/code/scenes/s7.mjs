// Chapter 7, 20:47 to 22:52: two percent. Why nobody believes in it, and what has to lie ready.
import { outOf, through } from '../lib/s2_ways.mjs';
import { becomes } from '../lib/s5b_parts.mjs';
import { adShot, adSofa, bigSofa, countryShot, drawSofa, sawnGap, tvOutline } from '../lib/s7_ad.mjs';
import { boardOutline, boardToBill, clipOutline, oddsShot, paidShot } from '../lib/s7_odds.mjs';
import { boxMouth, boxShot, drawPlate, zeroOutline, lunchPlate, lunchShot, plateOutline, senateShot, sliverShot } from '../lib/s7_senate.mjs';
import { lineOutline, pagesShot, sentenceShot, shortShot, slipWord } from '../lib/s7_copy.mjs';
import { cloudOutline, lettersOutline, paintWord, shoreShot, stormShot } from '../lib/s7_shore.mjs';
import { breaks, shower } from '../lib/s7_glass.mjs';
import { pageOver, unfolds } from '../lib/s7_parts.mjs';
import { checkShot, mathField, shelfShot, slotOutline } from '../lib/s7_shelf.mjs';
import { boardOnMap, globeShot, homeOutline, mapShot, planOutline, plankOutline, planShot, plankShot } from '../lib/s7_plan.mjs';
import { floorShot, toMorning } from '../lib/s7_floor.mjs';
import { pan } from '../lib/signs.mjs';

/** The way into the next picture whose shape lies in that picture: it is asked with the times of the next shot */
const into = (shape, more) => (next) => outOf((t) => shape(t, next.s), more);
export default () => [
  { id: '7.01', draw: oddsShot, out: becomes({ from: boardOutline, to: clipOutline, paint: boardToBill, tall: false, fade: [0.56, 0.98], lead: 0.45, dur: 1.15 }) },
  { id: '7.05', draw: paidShot, out: into(tvOutline, { lead: 0.5, dur: 1.2 }) },
  { id: '7.08', draw: adShot, out: unfolds({ from: adSofa, to: bigSofa, paint: drawSofa, lead: 0.4, dur: 1.0 }) },
  { id: '7.10', draw: countryShot, out: through(sawnGap, { lead: 0.5, dur: 1.1 }) },
  { id: '7.11', draw: boxShot, out: through(boxMouth, { lead: 0.5, dur: 1.1 }) },
  { id: '7.12', draw: senateShot, out: through(zeroOutline, { lead: 0.5, dur: 1.2 }) },
  { id: '7.13', draw: lunchShot, out: becomes({ from: lunchPlate, to: plateOutline, paint: drawPlate, tall: false, fade: [0.6, 0.99], lead: 0.4, dur: 0.9 }) },
  { id: '7.15', draw: sliverShot, out: pageOver({ lead: 0.3, dur: 0.85 }) },
  { id: '7.16', draw: pagesShot, out: through(lineOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '7.18', draw: sentenceShot, out: pageOver({ lead: 0.4, dur: 1.0 }) },
  { id: '7.19', draw: shortShot, out: unfolds({ from: slipWord, to: lettersOutline, paint: paintWord, lead: 0.5, dur: 1.2 }) },
  { id: '7.21', draw: shoreShot, out: through(cloudOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '7.25', draw: shower, out: breaks() },
  { id: '7.29', draw: stormShot, out: pan({ to: 'right', lead: 0.45, dur: 0.95 }) },
  { id: '7.30', draw: shelfShot, out: through(slotOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '7.34', draw: checkShot, out: through(mathField, { lead: 0.36, dur: 1.05 }) },
  { id: '7.36', draw: planShot, out: through(planOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '7.38', draw: globeShot, out: through(homeOutline, { lead: 0.5, dur: 1.2 }) },
  { id: '7.39', draw: mapShot, out: through(boardOnMap, { lead: 0.45, dur: 1.1 }) },
  { id: '7.40', draw: plankShot, out: through(plankOutline, { lead: 0.5, dur: 1.15 }) },
  { id: '7.42', draw: floorShot, out: toMorning },
];
