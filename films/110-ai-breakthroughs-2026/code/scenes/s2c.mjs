// Part 2c, rows 2.57 to 2.79 and A.01 to A.10: places twelve and eleven, then you. Every place has a file of its own, lib/s2c_*.mjs, here they only come together.
import { openInto } from '../../../../bausatz/index.mjs';
import { brickHouse, windowToWindow } from '../lib/s2c_boston.mjs';
import { C2_SCREEN, cards, windowToTable } from '../lib/s2c_cards.mjs';
import { onTheTrolley } from '../lib/s2c_ceiling.mjs';
import { corridorOf, labelToFloor } from '../lib/s2c_corridor.mjs';
import { greyField, windowToField } from '../lib/s2c_field.mjs';
import { garden, outOfTheRoom } from '../lib/s2c_garden.mjs';
import { lampToJar, twoJars } from '../lib/s2c_jars.mjs';
import { downToLetters, fileToLap, reading, sentence } from '../lib/s2c_letters.mjs';
import { farFromTheHouse, meadowOf } from '../lib/s2c_meadow.mjs';
import { balloonToCaller, yourPhone } from '../lib/s2c_phone.mjs';
import { drawingTable, filmToPaper } from '../lib/s2c_desk.mjs';
import { amongTheFiles, intoTheDrawer, upFromTheRow, yourFile } from '../lib/s2c_files.mjs';
import { barsToNerves, behindTheEyes } from '../lib/s2c_nerves.mjs';
import { awake, lampToMilk } from '../lib/s2c_room.mjs';
import { backToHer, byTheWindow, notes, rings, wallToSill } from '../lib/s2c_sill.mjs';
import { edgesToNotes, FOLDER, pile } from '../lib/s2c_stack.mjs';
import { theatre, tubeToLamp } from '../lib/s2c_theatre.mjs';

export default (T) => [
  { id: '2.57', pre: T.G('For number twelve', 0, T.MR(4)) - T.MR(4), draw: onTheTrolley, out: lampToMilk },
  { id: '2.58', draw: awake, out: barsToNerves }, // and 2.59
  { id: '2.60', draw: behindTheEyes, out: tubeToLamp }, // and 2.61
  { id: '2.62', draw: theatre, out: lampToJar },
  { id: '2.63', draw: twoJars, out: labelToFloor },
  { id: '2.64', draw: (ctx, t, s) => corridorOf(ctx, t, s), out: windowToField },
  { id: '2.65', draw: (ctx, t, s) => greyField(ctx, t, s), out: backToHer },
  { id: '2.66', draw: byTheWindow, out: windowToWindow },
  { id: '2.67', draw: (ctx, t, s) => brickHouse(ctx, t, s), out: windowToTable },
  { id: '2.68', draw: (ctx, t, s) => cards(ctx, t, s), out: openInto(C2_SCREEN) }, // and 2.69
  { id: '2.71', pre: 0.76, screen: FOLDER, draw: pile, out: edgesToNotes }, // and 2.72
  { id: '2.73', draw: notes, out: wallToSill },
  { id: '2.74', draw: rings, out: downToLetters },
  { id: '2.75', draw: sentence, out: fileToLap }, // and 2.76
  { id: '2.77', draw: reading, out: outOfTheRoom },
  { id: '2.78', draw: garden, out: farFromTheHouse }, // and 2.79 and A.01
  { id: 'A.02', draw: meadowOf, out: balloonToCaller },
  { id: 'A.03', draw: yourPhone, out: filmToPaper }, // and A.04
  { id: 'A.05', draw: drawingTable, out: intoTheDrawer }, // and A.06 and A.07
  { id: 'A.08', draw: yourFile, out: upFromTheRow },
  { id: 'A.09', draw: amongTheFiles }, // and A.10. No way out: part 3 cuts in on the pale oval
];
