// 0:00–1:01 · The insiders' advice, the year as a ring, the nine years that circle above us.
import { dropOff, machineToGrille } from '../lib/hook_car.mjs';
import { eyeCloses, ringToWreath, sleep, yard, year } from '../lib/hook_year.mjs';

export default () => [
  { id: 'H.01', draw: sleep, out: eyeCloses },
  { id: 'H.02', draw: year, out: ringToWreath },
  { id: 'H.03', draw: yard, out: machineToGrille },
  { id: 'H.04', draw: dropOff },
];
