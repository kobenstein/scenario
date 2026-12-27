// What moves so quickly inside a picture of station 3 that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/s3.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture. Measured in a preview with optical flow, and then looked at: a small quick thing in a calm picture is not in here.
import { bossesPlan } from './s3_bosses.mjs';
import { shrugPlan } from './s3_crew.mjs';
import { delawarePlan } from './s3_delaware.mjs';
import { domePlan } from './s3_dome.mjs';
import { landingPlan } from './s3_firstones.mjs';
import { growPlan } from './s3_grow.mjs';
import { hallPlan } from './s3_hall.mjs';
import { hoopPlan } from './s3_hoop.mjs';
import { callPlan } from './s3_interview.mjs';
import { labPlan } from './s3_lab.mjs';
import { morningPlan } from './s3_morning.mjs';
import { roadPlan } from './s3_road.mjs';
import { searchPlan } from './s3_search.mjs';
import { skipPlan } from './s3_skip.mjs';
import { flightPlan } from './s3_sky.mjs';
import { stencilPlan } from './s3_stencils.mjs';
import { storePlan } from './s3_store.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // back from the ring until the whole hall and the woman at the railing are there
  hall: rides(hallPlan, (p) => [[p.back + 0.35, p.there - 0.3]]),
  // up into the plaster of the dome, then the hand comes into the light
  dome: rides(domePlan, (p) => [[p.up + 0.1, p.hand + 0.45]]),
  // the helmet goes over his face
  shrug: rides(shrugPlan, (p) => [[p.up, p.on - 0.2]]),
  // the biggest plane of all turns in over our heads
  plane: rides(flightPlan, (p) => [[p.turn[0] + 1.15, p.turn[0] + 1.85]]),
  // three stencils and two cans, then over to the note
  stencils: rides(stencilPlan, (p) => [[p.passes[0].till, p.passes[2].gone], [p.note - 0.1, p.note + 0.42]]),
  // the hammer comes down and a block shoots out, three times
  skip: rides(skipPlan, (p) => p.hits.map((hit) => [hit - 0.12, hit + 0.28])),
  // three hops over the meadow and through the hedge to the bakery
  landing: rides(landingPlan, (p) => [[p.a + 1, p.stop - 0.25]]),
  // closer to Luna over the till
  store: rides(storePlan, (p) => [[p.near + 0.2, p.near + 1.05]]),
  // the moon rises in the dark window while we go in, then it flies to its place in the sentence
  interview: rides(callPlan, (p) => [[p.moon, p.moon + 0.85], [p.i - 0.32, p.i + 0.2]]),
  // past the counter to the door
  morning: rides(morningPlan, (p) => [[p.comes - 0.15, p.comes + 0.85]]),
  // the great note slaps down before us
  hoop: rides(hoopPlan, (p) => [[p.stumble, p.stumble + 0.32]]),
  // along the wall of bosses to ours
  bosses: rides(bossesPlan, (p) => [[p.ours - 0.28, p.ours + 0.5]]),
  // the stripes roll back and the store lies open
  bars: rides(bossesPlan, (p) => [[p.store - 0.12, p.store + 0.45]]),
  // close along the beam with its number, then back until all fifteen are there
  lab: rides(labPlan, (p) => [[p.b + 0.22, p.run - 0.1], [p.machines - 0.15, p.days + 0.05]]),
  // back while the smallest store grows through the glass
  grow: rides(growPlan, (p) => [[p.ten + 0.08, p.c + 0.1]]),
  // the gust turns all cards over, the flight to the last one, then the pencil round its edge
  delaware: rides(delawarePlan, (p) => [[p.paper - 0.55, p.paper + 0.02], [p.near[0] + 0.1, p.near[1] - 0.1], [p.write + 0.9, p.write + 3.1]]),
  // the last steps of the camera down to you, then back until the wall has no end
  search: rides(searchPlan, (p) => [[p.a + 1.15, p.a + 1.5], [p.b - 0.12, p.b + 0.9]]),
  // up to the empty line on your sign
  needed: rides(roadPlan, (p) => [[p.any - 0.1, p.you + 0.2]]),
};
