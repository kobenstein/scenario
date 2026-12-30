// Chapter 4, 10:25 to 12:27: half the pay is gone, and the floor breaks.
import { dive, pan } from '../lib/signs.mjs';
import { through } from '../lib/s2_ways.mjs';
import { barsWander, frameOf } from '../lib/s4_parts.mjs';
import { displayOutline, doorShot, paneOutline, queueShot } from '../lib/s4_door.mjs';
import { letterOutline, pipesShot, publicCard, quoteShot } from '../lib/s4_pipes.mjs';
import { breakShot, caughtShot, emptyPot, holeOutline, testShot, tipToEdge } from '../lib/s4_floor.mjs';
import { barsOnScreen, gateShot, lensOutline, scopeShot } from '../lib/s4_lens.mjs';
import { cartShot, rainToPaper, shaftsOnScreen, signShot } from '../lib/s4_rain.mjs';
import { billsShot, sealOutline, shaftShot, signToBucket } from '../lib/s4_tax.mjs';
import { carryShot, dayOutline, roomOutline, roomShot, thimbleToHelmet } from '../lib/s4_carry.mjs';
import { chainShot, discOutline, landShot, noShot, zeroOutline } from '../lib/s4_end.mjs';

/** Into a thing of the picture that is just leaving */
const into = (outline, { more = 1.04, lead = 0.5, dur = 1.2 } = {}) => dive({ shape: outline, rect: (t, s) => frameOf(outline(t, s), more), lead, dur });

export default (T) => [
  { id: '4.01', draw: doorShot, out: into(paneOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '4.03', draw: queueShot, out: into(displayOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '4.04', draw: pipesShot, out: into(letterOutline, { lead: 0.4, dur: 1.1 }) },
  { id: '4.06', draw: quoteShot, out: into(publicCard, { lead: 0.45, dur: 1.15 }) },
  { id: '4.08', draw: caughtShot, out: tipToEdge },
  { id: '4.10', draw: testShot, out: into(emptyPot, { lead: 0.5, dur: 1.15 }) },
  { id: '4.13', draw: breakShot, out: into(holeOutline, { lead: 0.5, dur: 1.2 }) },
  { id: '4.15', draw: scopeShot, out: through(lensOutline, { lead: 0.5, dur: 1.2 }) },
  { id: '4.17', draw: gateShot, out: barsWander({ from: barsOnScreen, to: shaftsOnScreen, gone: gateShot, colours: ['#101a30', '#c9d5e0'], lead: 0.6, dur: 1.3 }) },
  { id: '4.18', draw: cartShot, out: pan({ to: 'up', over: rainToPaper, lead: 0.5, dur: 1.15 }) },
  { id: '4.19', draw: signShot, out: signToBucket },
  { id: '4.22', draw: shaftShot, out: through(sealOutline, { lead: 0.5, dur: 1.15 }) },
  { id: '4.24', draw: billsShot, out: thimbleToHelmet },
  { id: '4.26', draw: carryShot, out: through(roomOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '4.29', draw: roomShot, out: through(dayOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '4.31', draw: chainShot, out: through(discOutline, { lead: 0.45, dur: 1.1 }) },
  { id: '4.33', draw: noShot, out: through(zeroOutline, { lead: 0.45, dur: 1.15 }) },
  { id: '4.34', draw: landShot },
];
