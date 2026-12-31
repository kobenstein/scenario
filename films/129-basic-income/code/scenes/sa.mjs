// The end of the film, first half, 22:52 to 24:55: what do you do on the day after that? Bergmann in Flint, and the hallway in which there is nothing left to fix.
import { blanketOutline, morningShot, roomShot, wallsRise } from '../lib/sa_room.mjs';
import { hallShot, pageOutline, posterShot, windowOutline } from '../lib/sa_poster.mjs';
import { plantShot, reallys, yearShot } from '../lib/sa_plant.mjs';
import { doorShot, doorWords, reallyOnItsWay, shutDoor } from '../lib/sa_doors.mjs';
import { doorToGate, emptyBubble, fenceShot, gateBox } from '../lib/sa_fence.mjs';
import { outOf, through } from '../lib/s2_ways.mjs';
import { finderBubble, openShop, shopShot } from '../lib/sa_shops.mjs';
import { coil, shavingShot } from '../lib/sa_shaving.mjs';
import { yogaShot } from '../lib/sa_yoga.mjs';
import { firstTown, landShot } from '../lib/sa_land.mjs';
import { envelopeToPillow, hallDoor, houseShot, pillow } from '../lib/sa_house.mjs';
import { askShot, endDoor, lightOnItsWay, longShot, twoBubbles } from '../lib/sa_hall.mjs';
import { dockShot, hangingPen, hangingReceiver, lineShot, receiverToPen, writtenLine } from '../lib/sa_dock.mjs';
import { intoDrop, twoWindows, windowsShot } from '../lib/sa_windows.mjs';
import { cabShot, envelopeBox, truckGlass, windscreen, yardShot } from '../lib/sa_truck.mjs';
import { dashedBubble } from '../lib/sa_parts.mjs';
import { turnInto } from '../lib/s5c_parts.mjs';
import { becomes } from '../lib/s5b_parts.mjs';
import { pan } from '../lib/signs.mjs';

export default () => [
  { id: 'S.01', draw: morningShot, out: wallsRise },
  { id: 'S.03', draw: roomShot, out: through(blanketOutline, { lead: 0.6, dur: 1.35 }) },
  { id: 'S.05', draw: posterShot, out: through(pageOutline, { lead: 0.35, dur: 1.0 }) },
  { id: 'S.06', draw: hallShot, out: through(windowOutline, { lead: 0.45, dur: 1.1 }) },
  { id: 'S.07', draw: plantShot, out: pan({ to: 'right', lead: 0.4, dur: 0.95 }) },
  { id: 'S.10', draw: yearShot, out: turnInto({ from: reallys, to: doorWords, paint: reallyOnItsWay, hide: [yearShot, doorShot], fit: 'w', fade: [0.16, 0.78], lead: 0.45, dur: 1.05 }) },
  { id: 'S.12', draw: doorShot, out: becomes({ from: shutDoor, to: gateBox, paint: doorToGate, lead: 0.4, dur: 1.0 }) },
  { id: 'S.14', draw: fenceShot, out: turnInto({ from: (t, s) => [emptyBubble(t, s)], to: (t, s) => [finderBubble(t, s)], paint: dashedBubble, fade: [0.16, 0.78], lead: 0.45, dur: 1.05 }) },
  { id: 'S.18', draw: shopShot, out: through(openShop, { lead: 0.45, dur: 1.1 }) },
  { id: 'S.20', draw: shavingShot, out: through(coil, { lead: 0.4, dur: 1.05 }) },
  { id: 'S.21', draw: yogaShot, out: outOf(firstTown, { lead: 0.35, dur: 1.0 }) },
  { id: 'S.23', draw: landShot, out: outOf(windscreen, { lead: 0.45, dur: 1.05 }) },
  { id: 'S.26', draw: cabShot, out: outOf(truckGlass, { lead: 0.45, dur: 1.05 }) },
  { id: 'S.27', draw: yardShot, out: becomes({ from: envelopeBox, to: pillow, paint: envelopeToPillow, tall: false, lead: 0.4, dur: 1.0 }) },
  { id: 'S.30', draw: houseShot, out: through(hallDoor, { lead: 0.35, dur: 1.0 }) },
  { id: 'S.32', draw: longShot, out: through(endDoor, { lead: 0.35, dur: 1.1 }) },
  { id: 'S.34', draw: dockShot, out: becomes({ from: hangingReceiver, to: hangingPen, paint: receiverToPen, lead: 0.4, dur: 1.0 }) },
  { id: 'S.36', draw: lineShot, out: through(writtenLine, { lead: 0.3, dur: 1.0 }) },
  { id: 'S.37', draw: askShot, out: turnInto({ from: twoBubbles, to: twoWindows, paint: lightOnItsWay, fit: 'w', lead: 0.4, dur: 1.05 }) },
  { id: 'S.39', draw: windowsShot, out: intoDrop },
];
