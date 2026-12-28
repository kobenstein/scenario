// Part 2c, rows 2.57 to 2.79 and A.01 to A.10: places twelve and eleven, then you. Every place has a file of its own, lib/s2c_*.mjs, here they only come together.
import { onTheTrolley } from '../lib/s2c_ceiling.mjs';
import { corridorOf, labelToFloor } from '../lib/s2c_corridor.mjs';
import { greyField, windowToField } from '../lib/s2c_field.mjs';
import { lampToJar, twoJars } from '../lib/s2c_jars.mjs';
import { barsToNerves, behindTheEyes } from '../lib/s2c_nerves.mjs';
import { awake, lampToMilk } from '../lib/s2c_room.mjs';
import { byTheWindow, notes, noteToPhone, rings, tabToPhone } from '../lib/s2c_sill.mjs';
import { theatre, tubeToLamp } from '../lib/s2c_theatre.mjs';

export default (T) => [
  { id: '2.57', pre: T.G('For number twelve', 0, T.MR(4)) - T.MR(4), draw: onTheTrolley, out: lampToMilk },
  { id: '2.58', draw: awake, out: barsToNerves }, // and 2.59
  { id: '2.60', draw: behindTheEyes, out: tubeToLamp }, // and 2.61
  { id: '2.62', draw: theatre, out: lampToJar },
  { id: '2.63', draw: twoJars, out: labelToFloor },
  { id: '2.64', draw: (ctx, t, s) => corridorOf(ctx, t, s), out: windowToField },
  { id: '2.65', draw: (ctx, t, s) => greyField(ctx, t, s), out: tabToPhone },
  { id: '2.66', draw: byTheWindow },
  { id: '2.73', draw: notes, out: noteToPhone },
  { id: '2.74', draw: rings },
];
