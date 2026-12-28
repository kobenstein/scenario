// Part 1b, rows 1.35 to 1.63: numbers 24 to 21 of the board. Each picture lives in lib/s1b_*.mjs, here is only the order.
import { bedtime, pulledUp, yourBed } from '../lib/s1b_bed.mjs';
import { bunkBed, bunkTimes, upTheThreads } from '../lib/s1b_bunk.mjs';
import { hubble, hubbleTimes, outOfTheDormer } from '../lib/s1b_hubble.mjs';
import { greatWindow, intoThePanes, intoTheSlide, livingRoom, roomTimes, windowTimes } from '../lib/s1b_slides.mjs';
import { atTheTap, intoTheRing, overTheRim, sinkTimes, tapTimes, theSink } from '../lib/s1b_kitchen.mjs';
import { fridgeTimes, onTheFridge, rimToHole } from '../lib/s1b_fridge.mjs';
import { jetToPaint, painting, thePainters } from '../lib/s1b_room.mjs';
import { downThePorch, jerseyTimes, overTheHouses, porchStep, porchTimes, throughTheWindow } from '../lib/s1b_jersey.mjs';

export default (T) => [
  { id: '1.35', wayIn: pulledUp(T), draw: (ctx, t) => yourBed(ctx, t, bedtime(T)), out: upTheThreads(bedtime(T)) }, // to 1.37
  { id: '1.38', draw: (ctx, t, s) => bunkBed(ctx, t, bunkTimes(s)), out: outOfTheDormer },
  { id: '1.39', draw: (ctx, t, s) => hubble(ctx, t, hubbleTimes(s)), out: intoTheSlide },
  { id: '1.40', draw: (ctx, t, s) => livingRoom(ctx, t, roomTimes(s)), out: intoThePanes },
  { id: '1.41', draw: (ctx, t, s) => greatWindow(ctx, t, windowTimes(s)), out: intoTheRing },
  { id: '1.42', draw: (ctx, t, s) => atTheTap(ctx, t, tapTimes(s)), out: overTheRim }, // to 1.43
  { id: '1.44', draw: (ctx, t, s) => theSink(ctx, t, sinkTimes(s)), out: rimToHole }, // to 1.45
  { id: '1.46', draw: (ctx, t, s) => onTheFridge(ctx, t, fridgeTimes(s)), out: jetToPaint },
  { id: '1.47', draw: (ctx, t, s) => thePainters(ctx, t, painting(s)), out: throughTheWindow },
  { id: '1.48', draw: (ctx, t, s) => overTheHouses(ctx, t, jerseyTimes(s)), out: downThePorch },
  { id: '1.49', draw: (ctx, t, s) => porchStep(ctx, t, porchTimes(s)) },
];
