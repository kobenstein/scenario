// What moves so quickly inside a picture of the hook that sharp frames would stutter. The final render gives it motion blur (`fast` in scenes/hook.mjs), as it does by itself with every way from one picture into the next.
// Each of them is a list of [from, to] in seconds of the film, counted in the plan of its own picture or on its word. Measured in a preview with optical flow, and then looked at: a small quick thing in a calm picture (his arms at the wreath, the girl at the bed, our lamps that try twice) is not in here.
import { cityPlan } from './hook_city.mjs';
import { leverPlan } from './hook_lever.mjs';
import { officePlan } from './hook_office.mjs';
import { runwayPlan } from './hook_runway.mjs';

export const quick = {
  // the wiper pulls the summer over the whole picture, later December
  car: (s) => [s.w('in January') + 0.22, s.w('and in December') + 0.29].map((start) => [start + 0.05, start + 0.37]),
  // up until we stand under the nine rings · along your ring to your plane · past its windows to yours · through the glass to the city · over the roofs to the tower · over the runway, until H.13 goes on with it
  stack: (s) => {
    const p = cityPlan(s);
    const w = (phrase) => s.T.G(phrase, 0, s.r('H.06') - 0.2);
    return [[w('where') + 0.18, w('nine go') + 0.6], [w('circling') + 0.72, w('flight home') + 0.62], [w('flight home') + 0.72, s.r('H.11') + 0.5], [p.through + 0.14, p.through + 0.8], [p.leaves - 0.44, p.arrives - 0.12], [p.tips + 0.15, s.b]];
  },
  // straight down on the runway, and the plane comes under us · down to the one seat · up and back to the ground, the plane flies away · along our dark row to the lever
  runway: (s) => {
    const [p, lever] = [runwayPlan(s), leverPlan(s)];
    return [[s.a, p.here - 0.15], [p.dives + 0.15, p.close - 0.1], [p.leaves13 + 0.06, p.down - 0.04], [lever.goes + 0.2, lever.there - 0.06]];
  },
  // the last bit out of the slot, until the whole office stands behind the box
  office: (s) => {
    const p = officePlan(s);
    return [[p.lands - 0.04, p.lands + 0.5]];
  },
};
