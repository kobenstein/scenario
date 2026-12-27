// 0:00–1:01 · The insiders' advice, the year as a ring, the nine years that circle above us.
import { dropOff, machineToGrille } from '../lib/hook_car.mjs';
import { lampToMorning, morning } from '../lib/hook_morning.mjs';
import { runwayToLever } from '../lib/hook_lever.mjs';
import { complaints, intoTheBox } from '../lib/hook_office.mjs';
import { quick } from '../lib/hook_quick.mjs';
import { outOfTheWindow, tenOverYou } from '../lib/hook_stack.mjs';
import { atTheWreath, ringToWreath } from '../lib/hook_wreath.mjs';
import { lampToMachine, sleep, year } from '../lib/hook_year.mjs';
import { paperToWater } from '../lib/s1_mill.mjs';

export default () => [
  { id: 'H.01', draw: sleep, out: lampToMachine },
  { id: 'H.02', draw: year, out: ringToWreath },
  { id: 'H.03', draw: atTheWreath, out: machineToGrille },
  { id: 'H.04', draw: dropOff, fast: quick.car, out: lampToMorning },
  { id: 'H.05', draw: morning, out: outOfTheWindow },
  { id: 'H.06', draw: tenOverYou, fast: quick.stack },
  { id: 'H.13', draw: runwayToLever, fast: quick.runway, out: intoTheBox },
  { id: 'H.17', draw: complaints, fast: quick.office, out: paperToWater },
];
