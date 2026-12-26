// The ending · "Your line", S.01 to S.38 and the end screen
import { bus } from '../lib/s6_bus.mjs';
import { cab } from '../lib/s6_cab.mjs';
import { father } from '../lib/s6_father.mjs';
import { kitchen } from '../lib/s6_kitchen.mjs';
import { palm } from '../lib/s6_palm.mjs';
import { barIsStrut, doorIsWindow, intoTheDrawing, receiverToHand } from '../lib/s6_ways.mjs';

export default () => [
  { id: 'S.01', pre: 1.4, draw: kitchen, out: { k: 'fn', lead: 0.36, dur: 1.36, fn: intoTheDrawing } }, // with S.02. The camera goes down into the drawing on the table, and the bus in it is the real one
  { id: 'S.03', draw: bus, out: { k: 'fn', lead: 0.3, dur: 1.2, fn: doorIsWindow } }, // the door of the bus is the window of the living room
  { id: 'S.04', draw: father, out: { k: 'fn', lead: 0.5, dur: 1.06, fn: receiverToHand } }, // with S.05. The receiver of the doctor's telephone lies in your hand
  { id: 'S.06', draw: palm, out: { k: 'fn', lead: 0.46, dur: 1.0, fn: barIsStrut } }, // a copper bar of the lever is the strut of the cab
  { id: 'S.07', draw: cab }, // with S.08 and S.09: one ride from the tower down to the desk on the field
];
