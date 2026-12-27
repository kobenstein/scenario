// The rides inside a picture of the ending that are so quick that sharp frames would stutter. The final render gives them motion blur (`fast` in scenes/s6.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture.
import { callPlan } from './s6_call.mjs';
import { cabPlan } from './s6_cab.mjs';
import { clarksPlan } from './s6_clarks.mjs';
import { everybodyPlan } from './s6_everybody.mjs';
import { fatherPlan } from './s6_father.mjs';
import { ninePlan } from './s6_nine.mjs';
import { palmPlan } from './s6_palm.mjs';
import { schoolPlan } from './s6_school.mjs';
import { stencilPlan } from './s6_stencil.mjs';
import { weekendPlan } from './s6_weekend.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // through his window and over the street into the practice
  father: rides(fatherPlan, (p) => [[p.shut + 0.14, p.doctor + 0.1]]),
  // the great lever swings over to YES
  palm: rides(palmPlan, (p) => [[p.kyle - 0.12, p.kyle + 0.26]]),
  // out through the glass of the tower, down to her desk until the first letter comes, then the letters fall out of the sky
  cab: rides(cabPlan, (p) => [[p.row9 - 0.52, p.person - 0.26], [p.sat + 0.34, p.wrote + 0.94]]),
  // up over your roof, then over to the sheet of paper
  call: rides(callPlan, (p) => [[p.done + 0.54, p.careful + 0.22], [p.careful + 0.52, p.paper + 0.08]]),
  // on between the people and up to the one as large as the sky, then the microphone comes and turns
  everybody: rides(everybodyPlan, (p) => [[p.after + 0.04, p.after + 0.72], [p.are - 0.45, p.are + 0.35]]),
  // the last metres to Clark's house, then your hand comes with the can
  clarks: rides(clarksPlan, (p) => [[p.start, p.house], [p.end - 0.3, p.end]]),
  // down to the fence, the hand that writes, over to the note, the needle, along the planks
  stencil: rides(stencilPlan, (p) => [[p.tilt[0], p.over[1]], [p.pinned - 0.1, p.pinned + 0.2], p.on]),
  // in through the round window, over to him, closer for the tea, the popsicles and the small hand three times, back for the machine, close to the drop, down after it
  attic: rides(weekendPlan, (p) => [[p.in - 0.68, p.in + 0.92], [p.spent - 0.36, p.spent + 0.96], [p.tea - 0.9, p.tea + 0.05], [p.first - 0.58, p.first + 1.78], [p.machine - 0.45, p.machine + 0.55], [p.inside + 0.1, p.inside + 1.1], [p.shorter + 0.04, p.end]]),
  // down through the nine rings
  nine: rides(ninePlan, (p) => [[p.falls, p.lands + 0.4]]),
  // his father comes past us
  school: rides(schoolPlan, (p) => [[p.b - 0.4, p.dad + 1.2]]),
};
