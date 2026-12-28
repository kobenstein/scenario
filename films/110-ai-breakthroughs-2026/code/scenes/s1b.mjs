// Part 1b, rows 1.35 to 1.63: numbers 24 to 21. Every picture stands in lib/s1b_*.mjs, here they get their seconds and the ways between them.
import { bedtime, pulledUp, yourBed } from '../lib/s1b_bed.mjs';
import { bunkBed, bunkTimes, upTheThreads } from '../lib/s1b_bunk.mjs';
import { hubble, hubbleTimes, outOfTheDormer } from '../lib/s1b_hubble.mjs';

export default (T) => [
  { id: '1.35', wayIn: pulledUp(T), draw: (ctx, t) => yourBed(ctx, t, bedtime(T)), out: upTheThreads(bedtime(T)) }, // to 1.37
  { id: '1.38', draw: (ctx, t, s) => bunkBed(ctx, t, bunkTimes(s)), out: outOfTheDormer },
  { id: '1.39', draw: (ctx, t, s) => hubble(ctx, t, hubbleTimes(s)) },
];
