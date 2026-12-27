// The ending · "Your line", S.01 to S.38 and the end screen
import { asleep } from '../lib/s6_asleep.mjs';
import { awake } from '../lib/s6_awake.mjs';
import { bus } from '../lib/s6_bus.mjs';
import { cab } from '../lib/s6_cab.mjs';
import { callPicture } from '../lib/s6_call.mjs';
import { everybody } from '../lib/s6_everybody.mjs';
import { father } from '../lib/s6_father.mjs';
import { kitchen } from '../lib/s6_kitchen.mjs';
import { landing, quickInLanding } from '../lib/s6_landing.mjs';
import { midnight } from '../lib/s6_midnight.mjs';
import { palm } from '../lib/s6_palm.mjs';
import { pathPicture } from '../lib/s6_path.mjs';
import { clarksHouseAndHand, stencil } from '../lib/s6_stencil.mjs';
import { walk } from '../lib/s6_walk.mjs';
import { advice } from '../lib/s6_winter.mjs';
import { nine } from '../lib/s6_nine.mjs';
import { quick } from '../lib/s6_quick.mjs';
import { school } from '../lib/s6_school.mjs';
import {
  backThroughYourWindow, barIsStrut, blossomIsWindow, busDrivesOff, dropFalls, intoTheDrawing, keyIsSwitch, lampsAreRings, nightIsStencil, outOfTheWindow, pastDecember, pathIsRunway, receiverToHand, ringIsSun, sheetIsPhone, slatsAreLamps, sunIsLamp,
} from '../lib/s6_ways.mjs';

export default () => [
  { id: 'S.01', pre: 1.4, draw: kitchen, out: { k: 'fn', lead: 0.36, dur: 1.36, fn: intoTheDrawing } }, // with S.02. The camera goes down into the drawing on the table, and the bus in it is the real one
  { id: 'S.03', draw: bus, out: { k: 'fn', lead: 0.3, dur: 1.3, fn: busDrivesOff } }, // the bus drives off with her, past the window of your father's living room
  { id: 'S.04', draw: father, fast: quick.father, out: { k: 'fn', lead: 0.58, dur: 0.98, fn: receiverToHand } }, // with S.05. We go away from the lit window of the practice, and the receiver of her telephone lies in your hand
  { id: 'S.06', draw: palm, fast: quick.palm, out: { k: 'fn', lead: 0.46, dur: 1.0, fn: barIsStrut } }, // a copper bar of the lever is the strut of the cab
  { id: 'S.07', draw: cab, fast: quick.cab, out: { k: 'fn', lead: 0.3, dur: 1.36, fn: lampsAreRings } }, // with S.08 and S.09: one ride from the tower down to the desk on the field. Its lamps rise and are the two rings over your house
  { id: 'S.10', draw: callPicture, fast: quick.call, out: { k: 'fn', lead: 0.36, dur: 1.16, fn: sheetIsPhone } }, // with S.11. The sheet on the ring is your phone
  { id: 'S.12', draw: pathPicture, out: { k: 'fn', lead: 0.4, dur: 1.4, fn: pathIsRunway } }, // the garden path grows into the great runway
  { id: 'S.13', draw: everybody, fast: quick.everybody, out: { k: 'fn', lead: 0.3, dur: 0.84, fn: keyIsSwitch } }, // with S.14 and S.15. From the talk key of the microphone we go with your finger to the switch of the lamp beside your bed
  { id: 'S.16', draw: awake, out: { k: 'fn', lead: 0.2, dur: 1.25, fn: outOfTheWindow } }, // out through your window
  { id: 'S.17', draw: clarksHouseAndHand, fast: quick.clarks, out: { k: 'fn', lead: 0, dur: 1.36, fn: nightIsStencil } }, // the whole night is a stencil, and the light in the window is paint
  { id: 'S.18', draw: stencil, fast: quick.stencil, out: { k: 'fn', lead: 0.5, dur: 1.3, fn: slatsAreLamps } }, // with S.19 and S.20: one ride along the fence. Its planks are the lamps of runway 27
  { id: 'S.21', draw: walk, out: { k: 'fn', lead: 0.2, dur: 1.1, fn: pastDecember } }, // over the last hill to the harbour that stood behind December all the time
  { id: 'S.22', draw: midnight, out: { k: 'fn', lead: 0.42, dur: 1.15, fn: backThroughYourWindow } }, // with S.23. The firework stands behind your window
  { id: 'S.24', draw: asleep, out: { k: 'fn', lead: 0.42, dur: 1.05, fn: blossomIsWindow } }, // the last golden blossom, and in the middle of it the round window of Jack Clark's house
  { id: 'S.25', draw: advice, fast: quick.attic, out: { k: 'fn', lead: 0.5, dur: 0.6, fn: dropFalls } }, // with S.26 to S.31: one ride through the window into the attic, to him, to the tea, back to the machine outside, up to one drop. The camera falls after it into the night
  { id: 'S.32', draw: nine, fast: quick.nine, out: { k: 'fn', lead: 0.43, dur: 1.4, fn: ringIsSun } }, // one of the nine rings sinks and is the sun over a school
  { id: 'S.33', draw: school, fast: quick.school, out: { k: 'fn', lead: 0.5, dur: 1.15, fn: sunIsLamp } }, // with S.34: behind him to the gate, there his father stays with us. Then we fly into the sun, and it is the lamp beside your bed
  { id: 'S.35', draw: landing, fast: quickInLanding }, // with S.36 to S.38 and the end screen: one camera, from the ceiling of your room to the last of the nine that lands
];
