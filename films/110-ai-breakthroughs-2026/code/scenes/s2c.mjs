// Part 2c, 9:44 to 11:56: numbers twelve and eleven, then the pages about you.
// The pictures live in lib/s2c_*.mjs, one file per place. This file is the running order: which picture stands on which row and how it leaves.
import { openInto } from '../../../../bausatz/index.mjs';
import * as boston from '../lib/s2c_boston.mjs';
import * as table from '../lib/s2c_cards.mjs';
import * as trolley from '../lib/s2c_ceiling.mjs';
import * as corridor from '../lib/s2c_corridor.mjs';
import * as desk from '../lib/s2c_desk.mjs';
import * as field from '../lib/s2c_field.mjs';
import * as drawer from '../lib/s2c_files.mjs';
import * as outside from '../lib/s2c_garden.mjs';
import * as jars from '../lib/s2c_jars.mjs';
import * as letters from '../lib/s2c_letters.mjs';
import * as meadow from '../lib/s2c_meadow.mjs';
import * as nerves from '../lib/s2c_nerves.mjs';
import * as phone from '../lib/s2c_phone.mjs';
import * as waking from '../lib/s2c_room.mjs';
import * as sill from '../lib/s2c_sill.mjs';
import * as stack from '../lib/s2c_stack.mjs';
import * as operation from '../lib/s2c_theatre.mjs';

// One row: the picture and the movement that carries it into the next one. `extra` holds what only a few rows need.
const row = (id, draw, out, extra = {}) => ({ id, draw, ...(out && { out }), ...extra });

// Twelve: the brain operation, 2.57 to 2.63
const twelve = (T) => {
  const firstWord = T.G('For number twelve', 0, T.MR(4)), rowStart = T.MR(4);
  return [
    row('2.57', trolley.onTheTrolley, waking.lampToMilk, { pre: firstWord - rowStart }),
    row('2.58', waking.awake, nerves.barsToNerves),            // stays for 2.59
    row('2.60', nerves.behindTheEyes, operation.tubeToLamp),   // stays for 2.61
    row('2.62', operation.theatre, jars.lampToJar),
    row('2.63', jars.twoJars, corridor.labelToFloor),
  ];
};

// Eleven: the child without a diagnosis, 2.64 to 2.79. The clip C2 plays on the screen of 2.68 and 2.69.
const eleven = () => [
  row('2.64', corridor.corridorOf, field.windowToField),
  row('2.65', field.greyField, sill.backToHer),
  row('2.66', sill.byTheWindow, boston.windowToWindow),
  row('2.67', boston.brickHouse, table.windowToTable),
  row('2.68', table.cards, openInto(table.C2_SCREEN)),
  row('2.71', stack.pile, stack.edgesToNotes, { pre: 0.76, screen: stack.FOLDER }), // stays for 2.72
  row('2.73', sill.notes, sill.wallToSill),
  row('2.74', sill.rings, letters.downToLetters),
  row('2.75', letters.sentence, letters.fileToLap),            // stays for 2.76
  row('2.77', letters.reading, outside.outOfTheRoom),
  row('2.78', outside.garden, meadow.farFromTheHouse),         // stays for 2.79 and A.01
];

// You: A.02 to A.10. The last picture has no way out, part 3 cuts in on the pale oval.
const you = () => [
  row('A.02', meadow.meadowOf, phone.balloonToCaller),
  row('A.03', phone.yourPhone, desk.filmToPaper),              // stays for A.04
  row('A.05', desk.drawingTable, drawer.intoTheDrawer),        // stays for A.06 and A.07
  row('A.08', drawer.yourFile, drawer.upFromTheRow),
  row('A.09', drawer.amongTheFiles),                           // stays for A.10
];

export default (T) => [...twelve(T), ...eleven(), ...you()];
