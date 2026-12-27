// What moves so quickly inside a picture of station 1 that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/s1.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture. Measured in a preview with optical flow, and then looked at: a small quick thing in a calm picture (the pencil in the newspaper, the falling sign in the measuring hall) is not in here.
import { bottlePlan } from './s1_bottle.mjs';
import { caliperPlan } from './s1_caliper.mjs';
import { cardPlan } from './s1_cards.mjs';
import { fencePlan } from './s1_fence.mjs';
import { fridayPlan } from './s1_friday.mjs';
import { gardenPlan } from './s1_garden.mjs';
import { hallPlan } from './s1_hall.mjs';
import { millPlan } from './s1_mill.mjs';
import { housePlan } from './s1_overhouse.mjs';
import { smokePlan } from './s1_skywriting.mjs';
import { takeoffPlan } from './s1_takeoff.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // close to the wheel, until its rim is the golden ring of the months and the disc has gone out of it
  mill: rides(millPlan, (p) => [[p.so - 0.4, p.years - 0.2]]),
  // up until we look straight down on the table, later six years of cards rush back into the disc
  cards: rides(cardPlan, (p) => [[p.rises + 0.2, p.rises + 0.85], [p.end - 0.14, p.end + 0.2]]),
  // the better disc comes out of the one from Friday
  friday: rides(fridayPlan, (p) => [[p.built - 0.12, p.better - 0.02]]),
  // from the sofa along the last bottle to the tip of the bowsprit, and a finger meets it
  sting: rides(bottlePlan, (p) => [[p.that - 0.6, p.stings + 0.2]]),
  // the shadows of the planes over your garden, then up and back until the street, the forest and the chain of landing lights are there
  house: rides(housePlan, (p) => [[p.six + 0.9, p.them - 0.2], [p.more + 0.1, p.more + 1.45]]),
  // from the pier back behind the first row of the beach · off the end of the banner and up its trail · the letters burst and are other letters · along the trail to the man on the hill
  july: rides(smokePlan, (p) => [[p.if - 0.5, p.holds], [p.but - 0.4, p.but + 0.75], [p.part + 0.12, p.prediction], [p.it + 0.04, p.clark + 0.26]]),
  // one ring further, to yours, and again, to Clark's
  caliper: rides(caliperPlan, (p) => [[p.and - 0.5, p.and + 0.26], [p.neither - 0.1, p.clark]]),
  // the last bit back until the fence is there · the discs shoot up and are planes · the camera goes up, and the great plane comes past until its windows are close
  garden: rides(gardenPlan, (p) => [[p.bed - 0.4, p.bed - 0.06], [p.every + 0.36, p.expects], [p.he - 0.35, p.hunch + 0.1]]),
  // to the one word on the screen (as soon as it stands alone it stays sharp, it is to be read), then round it until we sit in the first row
  hall: rides(hallPlan, (p) => [[p.small + 0.1, p.word + 0.32], [p.subEnd + 0.06, p.next + 0.24]]),
  // from the engine under the belly of the plane
  takeOff: rides(takeoffPlan, (p) => [[p.insiders + 0.3, p.takeoff - 0.16]]),
  // over the fence and along the runway up to the tower, then up to the window of the man who sits there
  tower: rides(fencePlan, (p) => [[p.so - 0.45, p.tower], [p.why - 0.38, p.why + 0.58]]),
};
