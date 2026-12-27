// What moves so quickly inside a picture of station 4 that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/s4.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture. Measured in a preview with optical flow, and then looked at: a small quick thing in a calm picture is not in here.
import { askedPlan, bossPlan } from './s4_boss.mjs';
import { carouselPlan } from './s4_carousel.mjs';
import { chainPlan } from './s4_chain.mjs';
import { dovesPlan } from './s4_doves.mjs';
import { hallPlan } from './s4_hall.mjs';
import { insurerPlan } from './s4_insurer.mjs';
import { lostPlan } from './s4_lost.mjs';
import { pocketPlan } from './s4_pocket.mjs';
import { queuePlan } from './s4_queue.mjs';
import { relayPlan } from './s4_relay.mjs';
import { risePlan } from './s4_rise.mjs';
import { stormPlan } from './s4_storm.mjs';
import { surveyPlan } from './s4_survey.mjs';
import { tablePlan } from './s4_table.mjs';
import { walkwayPlan } from './s4_walkway.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // over to the hedge where Clark comes up, then the bouquet is pulled down to you
  lost: rides(lostPlan, (p) => [[p.jack - 1, p.jack + 0.05], [p.politely + 0.45, p.clip - 0.45]]),
  // the blossoms fall off, then the long flight over all desks until we stand before the rack
  hall: rides(hallPlan, (p) => [[p.part - 0.34, p.part], [p.fly - 0.4, p.out - 1.25]]),
  // the great chair turns round
  boss: rides(bossPlan, (p) => [[p.machine - 0.36, p.machine - 0.04]]),
  // down along the questionnaire, over to its last field, then sheet after sheet lands on it
  survey: rides(surveyPlan, (p) => [[p.all - 0.08, p.section + 0.48], [p.weeks - 0.95, p.weeks + 0.15], ...p.landings.slice(1).map((at) => [at - 0.16, at + 0.05])]),
  // the camera goes up to his face while the folders fly
  asked: rides(askedPlan, (p) => [[p.once - 0.46, p.once + 0.54]]),
  // the ride through all ages, then on to those who wait for the planes
  queue: rides(queuePlan, (p) => [[p.ones - 0.38, p.doctor + 0.1], [p.now - 0.1, p.now + 1.12]]),
  // along the endless table, until your folder has fallen
  table: rides(tablePlan, (p) => [[p.wrong - 0.34, p.down + 0.93]]),
  // out of the lamp, and the blind that comes down before you
  walkway: rides(walkwayPlan, (p) => [[p.start + 0.82, p.start + 0.98], [p.shut + 0.15, p.shut + 0.42]]),
  // up over the hedges, down with the light, then the dive to the height of the ducks
  rise: rides(risePlan, (p) => [[p.up + 0.22, p.slow + 0.06], [p.sun + 0.5, p.sun + 1], [p.next.dive + 0.08, p.next.low - 0.2]]),
  // along the planes until they are a chain, then the pincers and the link that falls
  chain: rides(chainPlan, (p) => [[p.fly, p.slow + 0.15], [p.snap - 0.04, p.snap + 0.41]]),
  // with every hand the sun sets and rises
  relay: rides(relayPlan, (p) => Array.from({ length: 6 }, (_, n) => [p.first + n * p.step - 0.2, p.first + n * p.step + 0.2])),
  // the paper flies off, and we go in to the railing
  doves: rides(dovesPlan, (p) => [[p.desk, p.how - 0.12]]),
  // back until the whole hall is there, and again to the counter
  insurer: rides(insurerPlan, (p) => [[p.easy - 0.2, p.easy + 0.9], [p.no - 0.34, p.no + 0.56]]),
  // back until the whole carousel is there
  carousel: rides(carouselPlan, (p) => [[p.start + 1.44, p.music + 0.4]]),
  // three letters drop, then you pull one out and your coat fills the picture
  letters: rides(pocketPlan, (p) => [[p.drops[0] - 0.12, p.drops[0] + 0.46], [p.drops[1] - 0.1, p.drops[1] + 0.84], [p.drops[2] - 0.1, p.drops[2] + 0.76], [p.comes + 0.25, p.hold + 0.7]]),
  // the plane goes over our heads, and we fly to the tower
  storm: rides(stormPlan, (p) => [[p.over - 0.5, p.on + 0.24]]),
};
