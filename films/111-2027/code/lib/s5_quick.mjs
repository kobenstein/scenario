// What moves so quickly inside a picture of station 5 that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/s5.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture. Measured in a preview with optical flow: a quarter of the picture moves by more than 14 px a frame, or a twentieth by more than 42.
import { cabPlan } from './s5_cab.mjs';
import { coachPlan } from './s5_coach.mjs';
import { cursorPlan } from './s5_cursor.mjs';
import { decadePlan } from './s5_decade.mjs';
import { eggsPlan } from './s5_eggs.mjs';
import { fieldPlan } from './s5_field.mjs';
import { hardestPlan } from './s5_hardest.mjs';
import { legsPlan } from './s5_legs.mjs';
import { nextPlan } from './s5_newbuilding.mjs';
import { pipesPlan } from './s5_pipes.mjs';
import { valvesPlan } from './s5_valves.mjs';
import { walkPlan } from './s5_walk.mjs';
import { yesPlan } from './s5_yes.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // over to the wrong letter
  pipes: rides(pipesPlan, (p) => [[p.itself + 0.2, p.wrong - 0.04]]),
  // the cursor flies up and is the last dash
  email: rides(cursorPlan, (p) => [[p.didnt - 0.16, p.exist - 0.08]]),
  // along the endless wall, then the ampoule swings and docks
  valves: rides(valvesPlan, (p) => [[p.a, p.letter + 0.25], [p.docks + 0.2, p.turned + 0.05]]),
  // the rings break off, we walk round the switch, the lever flies up
  decade: rides(decadePlan, (p) => [[p.falls + 0.1, p.later + 0.2], [p.fda + 0.05, p.fda + 0.7], [p.said + 0.04, p.yes + 0.05]]),
  // the running legs until the whole plane is seen, then up to its windows
  legs: rides(legsPlan, (p) => [[p.a, p.people + 0.1], [p.it + 0.25, p.exception + 0.3]]),
  // back from the egg until the whole field runs
  eggs: rides(eggsPlan, (p) => [[p.a, p.nobody + 0.27]]),
  // close past the switch of the FDA, low over the wet ground
  hardest: rides(hardestPlan, (p) => [[p.wasnt - 0.05, p.wasnt + 1.55]]),
  // down to the doctor, over to their own switch, back to the two of them
  cab: rides(cabPlan, (p) => [[p.quote - 0.44, p.quote - 0.1], [p.rest - 0.42, p.rest + 0.12], [p.kyle + 0.74, p.kyle + 1.28]]),
  // along the wall to the next window, then the lever
  yes: rides(yesPlan, (p) => [[p.questions + 0.45, p.said - 0.2], [p.said, p.yes + 0.06]]),
  // back from the bag until both of them are seen from their heads to their boots. The small jersey that flies to his back stays sharp, or nobody could read its 1
  walk: rides(walkPlan, (p) => [[p.b + 0.1, p.today + 0.47]]),
  // back from the pipe, the light folds open, the ball comes to him
  steamfitter: rides(coachPlan, (p) => [[p.b, p.pipes + 0.1], [p.side + 0.07, p.coaches + 0.04], [p.thrown, p.caught]]),
  // he comes up on his beam, back until both buildings stand there, up with the storeys until the cab lands
  nextdoor: rides(nextPlan, (p) => [[p.job, p.job + 0.4], [p.goes + 0.08, p.goes + 1.32], [p.up - 0.25, p.up2 - 0.05]]),
  // back until the whole tower stands there, over the edge and straight down along the shadow, the fall behind your shoulders, the light comes over the meadow
  field: rides(fieldPlan, (p) => [[p.leaves, p.seen + 0.04], [p.tips - 0.02, p.above - 0.03], [p.falls + 0.2, p.there - 0.15], [p.touches, p.stays]]),
};
