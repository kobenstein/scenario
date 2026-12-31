// Chapter 5, second part, 13:11 to 15:36: you own the machine now. Who pays, and why.
import { pan } from '../lib/signs.mjs';
import { outOf, through } from '../lib/s2_ways.mjs';
import { benchShot, eyeShot, loanShot, marbleToEye, pupilOutline } from '../lib/s5b_ask.mjs';
import { bandOutline, bookShot, pillarShot, pillarToWages, sandShot } from '../lib/s5b_book.mjs';
import { callShot, corridorShot, waitShot, windowOutline } from '../lib/s5b_call.mjs';
import { clipShot, holeShot, rentShot } from '../lib/s5b_fair.mjs';
import { dialToMoon, heatShot, windowBox } from '../lib/s5b_heat.mjs';
import { bathShot, islandShot, mapShot, moonBox, paneOutline } from '../lib/s5b_island.mjs';
import { flushShot, hallShot, windowsShot } from '../lib/s5b_night.mjs';
import { curtainShot, notesShot } from '../lib/s5b_notes.mjs';
import { doorToLetter, letterShot, ticketOutline, yearShot } from '../lib/s5b_year.mjs';

export default (T) => [
  { id: '5.17', draw: yearShot, out: doorToLetter },
  { id: '5.19', draw: letterShot, out: through(ticketOutline, { lead: 0.5, dur: 1.15 }) },
  { id: '5.22', draw: pillarShot, out: pillarToWages },
  { id: '5.24', draw: bookShot, out: through(bandOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '5.27', draw: sandShot, out: pan({ to: 'left', lead: 0.4, dur: 1.1 }) },
  { id: '5.28', draw: callShot, out: pan({ to: 'right', lead: 0.55, dur: 1.0 }) },
  { id: '5.29', draw: corridorShot, out: through(windowOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '5.30', draw: waitShot, out: outOf(heatShot.on(windowBox), { lead: 0.5, dur: 1.15 }) },
  { id: '5.31', draw: heatShot, out: dialToMoon(islandShot.on(moonBox)) },
  { id: '5.35', draw: islandShot, out: pan({ to: 'down', lead: 0.55, dur: 1.0 }) },
  { id: '5.38', draw: mapShot, out: through(paneOutline, { lead: 0.3, dur: 1.0 }) },
  { id: '5.39', draw: bathShot, out: pan({ to: 'left', lead: 0.4, dur: 1.05 }) },
  { id: '5.40', draw: loanShot, out: pan({ to: 'up', lead: 0.45, dur: 1.1 }) },
  { id: '5.43', draw: benchShot, out: marbleToEye },
  { id: '5.45', draw: eyeShot, out: through(pupilOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '5.47', draw: hallShot, out: pan({ to: 'up', lead: 0.3, dur: 0.95 }) },
  { id: '5.49', draw: windowsShot, out: pan({ to: 'down', lead: 0.45, dur: 1.1 }) },
  { id: '5.51', draw: flushShot, out: pan({ to: 'right', lead: 0.45, dur: 1.1 }) },
  { id: '5.52', draw: curtainShot, out: pan({ to: 'right', lead: 0.4, dur: 1.05 }) },
  { id: '5.53', draw: notesShot, out: pan({ to: 'down', lead: 0.45, dur: 1.1 }) },
  { id: '5.56', draw: clipShot, out: pan({ to: 'right', lead: 0.4, dur: 1.05 }) },
  { id: '5.57', draw: rentShot, out: pan({ to: 'down', lead: 0.45, dur: 1.05 }) },
  { id: '5.58', draw: holeShot },
];
