import { lin, mix, s2 } from '../../../../bausatz/index.mjs';
import { pan } from '../lib/signs.mjs';
import { morning } from '../lib/s2_parts.mjs';
import { moved, outOf, through } from '../lib/s2_ways.mjs';
import { chalkShot, doorOutline, hallShot } from '../lib/s2_hall.mjs';
import { boatShot, rideShot } from '../lib/s2_rest.mjs';
import { homesShot, houseShot, newDoor } from '../lib/s2_rent.mjs';
import { littleBoat, potMouth, yachtShot } from '../lib/s2_yacht.mjs';
import { counterShot } from '../lib/s2_counter.mjs';
import { stairsShot, tillShot } from '../lib/s2_steps.mjs';
import { coupleLot, lastPaycheck, loopShot } from '../lib/s2_loop.mjs';
import { fridgeShot, pencilShines, planShape, postOfPencil, postShines, saltShot } from '../lib/s2_salt.mjs';
import { ballShape, buildShot, showShot } from '../lib/s2_house.mjs';
import { lastBed, mondayShot, sourceShot } from '../lib/s2_monday.mjs';
import { edgeShot, floorComes, myPlank } from '../lib/s2_land.mjs';
import { flatDoor, flatShot } from '../lib/s2_home.mjs';
import { formShot, hallwayShot, iceShot, rollShines, rollUnrolls, sheetRises, slipShape } from '../lib/s2_walk.mjs';

/** How far the slow push of a picture has come, 0..1. It begins after the way in, so an opening in the new picture stays where the way expects it */
const pushed = (t, s) => s2(lin(s.a + 0.7, s.b + 0.8, t));
/** The camera floats: how much, 0..1. It is at rest before the ways and after them */
const afloat = (t, s) => s2(lin(s.a + 1.5, s.a + 2.5, t)) * (1 - s2(lin(s.b - 2.2, s.b - 1.2, t)));
/**
 * A picture in the morning light: light = [x, y, r, how deep the dusk around it] or fn(t, s). The light wanders a little, like the sun does,
 * and the camera goes towards it, floating. push = how much larger the picture is at the end · float = px it floats to the sides
 */
const inLight = (draw, light, push = 0, float = 40) => (ctx, t, s) => {
  const [x, y, r, a] = typeof light === 'function' ? light(t, s) : light;
  const [u, e, age] = [pushed(t, s), float * afloat(t, s), t - s.a];
  moved(ctx, 1 + push * u + 0.0012 * e, [x, y], [x + e * Math.sin(age * 1.45), y + 0.5 * e * Math.sin(age * 1.15 + 1)], (c) => draw(c, t, s));
  morning(ctx, [x + mix(-150, 150, u) + 3 * e * Math.sin(age * 0.6), y, r, a]);
};
/** An opening of such a picture, for the way out of it */
const pushedShape = (shape, [x, y], push) => (t, s) => {
  const size = 1 + push * pushed(t, s);
  return (typeof shape === 'function' ? shape(t, s) : shape).map(([px, py]) => [x + (px - x) * size, y + (py - y) * size]);
};

/** A picture and what shines above its light */
const under = (draw, over) => (ctx, t, s) => { draw(ctx, t, s); over(ctx, t, s); };

export default (T) => [
  { id: '2.01', pre: 130.64 - T.MR(1), draw: inLight(hallShot, [760, 430, 1200, 0.75], 0.02), out: pan({ to: 'down', lead: 0.45, dur: 1.1 }) },
  { id: '2.03', draw: inLight(chalkShot, [960, 560, 1120, 0.75], 0.04, 18), out: through(pushedShape(doorOutline, [960, 560], 0.04), { lead: 0.35, dur: 1.1 }) },
  { id: '2.05', draw: inLight(floorComes, [960, 620, 1240, 0.9], 0.04), out: through(pushedShape(myPlank, [960, 620], 0.04), { lead: 0.2, dur: 1.2 }) },
  { id: '2.06', pre: -0.45, draw: inLight(flatShot, [840, 670, 1340, 0.82], 0.06, 30), out: through(pushedShape(flatDoor, [840, 670], 0.06), { lead: 0.45, dur: 1.1 }) },
  { id: '2.11', draw: inLight(hallwayShot, [700, 420, 1200, 0.7], 0.1), out: through(pushedShape(slipShape, [700, 420], 0.1), { lead: 0.35, dur: 1.15 }) },
  { id: '2.12', draw: inLight(iceShot, [960, 700, 1200, 0.85], 0, 0), out: sheetRises },
  { id: '2.13', draw: under(inLight(formShot, [1000, 480, 1030, 0.95]), rollShines), out: rollUnrolls },
  { id: '2.14', draw: inLight(houseShot, [960, 640, 1120, 0.9], 0.09), out: pan({ to: 'left', lead: 0.45, dur: 1.2 }) },
  { id: '2.15', draw: inLight(homesShot, [1000, 520, 1200, 0.88], 0.07), out: through(pushedShape(newDoor, [1000, 520], 0.07), { lead: 0.35, dur: 1.1 }) },
  { id: '2.16', draw: inLight(rideShot, (t, s) => [960, 480, 1120, mix(0.95, 0.3, s2(lin(s.r('2.17') - 0.1, s.r('2.17') + 0.8, t)))], 0, 0), out: pan({ to: 'right', lead: 0.3, dur: 1.1 }) },
  { id: '2.18', draw: inLight(boatShot, [1000, 480, 1120, 0.8], 0.09), out: outOf(littleBoat, { lead: 0.6, dur: 1.2 }) },
  { id: '2.19', draw: inLight(yachtShot, [900, 660, 1100, 0.95], 0.03, 26), out: through(pushedShape(potMouth, [900, 660], 0.03), { lead: 0.3, dur: 1.05 }) },
  { id: '2.22', draw: inLight(counterShot, [960, 620, 1120, 0.9], 0.07, 26), out: pan({ to: 'up', lead: 0.4, dur: 1.1 }) },
  { id: '2.27', draw: inLight(tillShot, [900, 400, 1120, 0.85], 0, 16), out: pan({ to: 'down', lead: 0.35, dur: 1.15 }) },
  { id: '2.29', draw: inLight(stairsShot, [1160, 520, 1320, 0.8], 0, 24), out: outOf(coupleLot, { lead: 0.35, dur: 1.1 }) },
  { id: '2.33', draw: inLight(loopShot, [960, 480, 1120, 0.75], 0, 0), out: through(lastPaycheck, { lead: 0.3, dur: 0.95 }) },
  { id: '2.35', draw: inLight(edgeShot, [980, 420, 1160, 0.8], 0, 0), out: outOf(planShape, { lead: 0.25, dur: 1 }) },
  { id: '2.37', draw: inLight(fridgeShot, [1150, 420, 970, 0.88], 0.09), out: pan({ to: 'down', lead: 0.3, dur: 1.1 }) },
  { id: '2.38', draw: under(inLight(saltShot, [860, 420, 1120, 0.92], 0, 28), pencilShines), out: postOfPencil },
  { id: '2.41', draw: under(inLight(buildShot, [1400, 480, 1140, 0.94], 0.07), postShines), out: through(pushedShape(ballShape, [1400, 480], 0.07), { lead: 0.3, dur: 1.05, from: 1.15, meet: [1290, 372] }) },
  { id: '2.43', draw: inLight(showShot, [1250, 400, 1120, 0.7], 0.07), out: pan({ to: 'down', lead: 0.3, dur: 1.1 }) },
  { id: '2.45', draw: inLight(sourceShot, [900, 420, 1120, 0.68], 0, 0), out: through(lastBed, { lead: 0.4, dur: 1.15 }) },
  { id: '2.47', draw: inLight(mondayShot, [760, 480, 1300, 0.66], 0, 0) },
];
