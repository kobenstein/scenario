// The ending · "Your line", S.01 to S.38 and the end screen
import { awake } from '../lib/s6_awake.mjs';
import { bus } from '../lib/s6_bus.mjs';
import { cab } from '../lib/s6_cab.mjs';
import { callPicture } from '../lib/s6_call.mjs';
import { clarks } from '../lib/s6_clarks.mjs';
import { everybody } from '../lib/s6_everybody.mjs';
import { father } from '../lib/s6_father.mjs';
import { kitchen } from '../lib/s6_kitchen.mjs';
import { palm } from '../lib/s6_palm.mjs';
import { pathPicture } from '../lib/s6_path.mjs';
import {
  barIsStrut, doorIsWindow, intoTheDrawing, keyIsSwitch, lampsAreRings, outOfTheWindow, pathIsRunway, receiverToHand, sheetIsPhone,
} from '../lib/s6_ways.mjs';

export default () => [
  { id: 'S.01', pre: 1.4, draw: kitchen, out: { k: 'fn', lead: 0.36, dur: 1.36, fn: intoTheDrawing } }, // with S.02. The camera goes down into the drawing on the table, and the bus in it is the real one
  { id: 'S.03', draw: bus, out: { k: 'fn', lead: 0.3, dur: 1.2, fn: doorIsWindow } }, // the door of the bus is the window of the living room
  { id: 'S.04', draw: father, out: { k: 'fn', lead: 0.52, dur: 0.92, fn: receiverToHand } }, // with S.05. The receiver of the doctor's telephone lies in your hand
  { id: 'S.06', draw: palm, out: { k: 'fn', lead: 0.46, dur: 1.0, fn: barIsStrut } }, // a copper bar of the lever is the strut of the cab
  { id: 'S.07', draw: cab, out: { k: 'fn', lead: 0.3, dur: 1.36, fn: lampsAreRings } }, // with S.08 and S.09: one ride from the tower down to the desk on the field. Its lamps rise and are the two rings over your house
  { id: 'S.10', draw: callPicture, out: { k: 'fn', lead: 0.36, dur: 1.16, fn: sheetIsPhone } }, // with S.11. The sheet on the ring is your phone
  { id: 'S.12', draw: pathPicture, out: { k: 'fn', lead: 0.4, dur: 1.4, fn: pathIsRunway } }, // the garden path grows into the great runway
  { id: 'S.13', draw: everybody, out: { k: 'fn', lead: 0.3, dur: 0.95, fn: keyIsSwitch } }, // with S.14 and S.15. The talk key of the microphone is the switch of the lamp beside your bed
  { id: 'S.16', draw: awake, out: { k: 'fn', lead: 0.5, dur: 1.3, fn: outOfTheWindow } }, // out through your window
  { id: 'S.17', draw: clarks },
];
