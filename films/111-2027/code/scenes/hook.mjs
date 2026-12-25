// 0:00–1:01 · The insiders' advice, the year as a ring, the nine years that circle above us.
import { dropOff, machineToGrille } from '../lib/hook_car.mjs';
import { lampToSun, morning } from '../lib/hook_morning.mjs';
import { complaints } from '../lib/hook_office.mjs';
import { runwayToLever } from '../lib/hook_lever.mjs';
import { outOfTheWindow, tenOverYou } from '../lib/hook_stack.mjs';
import { eyeCloses, ringToWreath, sleep, yard, year } from '../lib/hook_year.mjs';

export default () => [
  { id: 'H.01', draw: sleep, out: eyeCloses },
  { id: 'H.02', draw: year, out: ringToWreath },
  { id: 'H.03', draw: yard, out: machineToGrille },
  { id: 'H.04', draw: dropOff, out: lampToSun },
  { id: 'H.05', draw: morning, out: outOfTheWindow },
  { id: 'H.06', draw: tenOverYou },
  { id: 'H.13', draw: runwayToLever, out: { lead: 0.62, dur: 1.34, fn: (ctx, u, before, after, t, s) => (u < 0.5 ? runwayToLever(ctx, t, s) : complaints(ctx, t, s)) } },
  { id: 'H.17', draw: complaints },
];
