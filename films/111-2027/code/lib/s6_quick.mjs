// The rides inside a picture of the ending that are so quick that sharp frames would stutter. The final render gives them motion blur (`fast` in scenes/s6.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture.
import { callPlan } from './s6_call.mjs';
import { cabPlan } from './s6_cab.mjs';
import { clarksPlan } from './s6_clarks.mjs';
import { everybodyPlan } from './s6_everybody.mjs';
import { fatherPlan } from './s6_father.mjs';
import { ninePlan } from './s6_nine.mjs';
import { schoolPlan } from './s6_school.mjs';
import { stencilPlan } from './s6_stencil.mjs';
import { weekendPlan } from './s6_weekend.mjs';

const rides = (plan, list) => (s) => list(plan(s));

export const quick = {
  // through his window and over the street into the practice
  father: rides(fatherPlan, (p) => [[p.shut + 0.3, p.doctor + 0.1]]),
  // out through the glass of the tower, down to her desk
  cab: rides(cabPlan, (p) => [[p.row9 - 0.4, p.person - 0.6]]),
  // up over your roof, then over to the sheet of paper
  call: rides(callPlan, (p) => [[p.done + 0.12, p.careful + 0.05], [p.careful + 0.5, p.paper + 0.08]]),
  // on between the people and up to the one as large as the sky, then the microphone comes and turns
  everybody: rides(everybodyPlan, (p) => [[p.after - 0.1, p.after + 0.66], [p.are - 0.45, p.are + 0.35]]),
  // the last metres to Clark's house
  clarks: rides(clarksPlan, (p) => [[p.start, p.house]]),
  // down to the fence, over to the note, along the planks
  stencil: rides(stencilPlan, (p) => [p.tilt, p.over, p.on]),
  // in through the round window, over to him, closer for the tea, the small hand three times, back for the machine, close to the drop, down after it
  attic: rides(weekendPlan, (p) => [[p.in - 0.68, p.in + 0.92], [p.spent - 0.36, p.spent + 0.96], [p.tea - 0.9, p.tea + 0.05], [p.first - 0.3, p.first + 1.78], [p.machine - 0.45, p.machine + 0.55], [p.inside + 0.1, p.inside + 1.1], [p.shorter + 0.04, p.end]]),
  // down through the nine rings
  nine: rides(ninePlan, (p) => [[p.falls, p.lands + 0.4]]),
  // his father comes past us
  school: rides(schoolPlan, (p) => [[p.b - 0.4, p.dad + 0.7]]),
};
