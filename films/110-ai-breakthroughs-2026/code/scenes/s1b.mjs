// Part 1b, rows 1.35 to 1.63: numbers 24 to 21 of the board. Each picture lives in lib/s1b_*.mjs, here is only the order.
import { bedtime, pulledUp, yourBed } from '../lib/s1b_bed.mjs';
import { bunkBed, bunkTimes, upTheThreads } from '../lib/s1b_bunk.mjs';
import { driveTimes, drivingHome, inTheRain, rainTimes, rimToLight } from '../lib/s1b_car.mjs';
import { chipClock, greyAgain, greyTimes, nightCity, pointToSun, tracksToStreets } from '../lib/s1b_chip.mjs';
import { fridgeTimes, onTheFridge, rimToHole } from '../lib/s1b_fridge.mjs';
import { hubble, hubbleTimes, outOfTheDormer } from '../lib/s1b_hubble.mjs';
import { downThePorch, jerseyTimes, overTheHouses, porchStep, porchTimes, throughTheWindow } from '../lib/s1b_jersey.mjs';
import { atTheTap, intoTheRing, overTheRim, sinkTimes, tapTimes, theSink } from '../lib/s1b_kitchen.mjs';
import { fromTheCot, mobileTimes, ovalToRing } from '../lib/s1b_mobile.mjs';
import { afterTheHorn, atTheField, hornTimes, outOfTheBack, springRoad, springTimes } from '../lib/s1b_road.mjs';
import { againTimes, flagToStripe, jetToPaint, paintAgain, painting, stripeToGrain, thePainters } from '../lib/s1b_room.mjs';
import { bandTimes, bandToGlass, ownBand, petalsToTin } from '../lib/s1b_keepsake.mjs';
import { scopeTimes, underTheLens } from '../lib/s1b_sample.mjs';
import { greatWindow, intoThePanes, intoTheSlide, livingRoom, roomTimes, windowTimes } from '../lib/s1b_slides.mjs';

export default (T) => {
  const chip = chipClock(T);
  return [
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
    { id: '1.49', draw: (ctx, t, s) => porchStep(ctx, t, porchTimes(s)), out: petalsToTin },
    { id: '1.50', draw: (ctx, t, s) => ownBand(ctx, t, bandTimes(s)), out: bandToGlass },
    { id: '1.51', draw: (ctx, t, s) => underTheLens(ctx, t, scopeTimes(s)), out: rimToLight }, // to 1.52
    { id: '1.53', draw: (ctx, t, s) => inTheRain(ctx, t, rainTimes(s)), out: tracksToStreets(chip) },
    { id: '1.54', draw: (ctx, t) => nightCity(ctx, t, chip), out: pointToSun(chip) }, // to 1.56
    { id: '1.57', draw: (ctx, t, s) => drivingHome(ctx, t, driveTimes(s)), out: outOfTheBack },
    { id: '1.58', draw: (ctx, t, s) => atTheField(ctx, t, hornTimes(s)), out: afterTheHorn },
    { id: '1.59', draw: (ctx, t, s) => springRoad(ctx, t, springTimes(s)), out: flagToStripe },
    { id: '1.60', draw: (ctx, t, s) => paintAgain(ctx, t, againTimes(s)), out: stripeToGrain },
    { id: '1.61', draw: (ctx, t, s) => greyAgain(ctx, t, greyTimes(s)), out: ovalToRing },
    { id: '1.62', draw: (ctx, t, s) => fromTheCot(ctx, t, mobileTimes(s)) }, // to 1.63, a hard cut follows: part 2 begins with a die where the ring hangs
  ];
};
