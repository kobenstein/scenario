// H.16 · At the end of our dark row stands the lever that feeds it. Somebody has a hand on it: up is YES, down is NO.
// The way out leads into the dark gap between the copper jaws of YES. It turns as we fall into it and becomes the slot of the box in H.17.
import { at, glide, lin, mix, osc, personF, s2, scaled } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { GROUND, planeOverRunway, runwayCamera } from './hook_runway.mjs';
import { CAST } from './people.mjs';
import { cable, GAP, gripAt, lever, leverAt } from './switch.mjs';

const FOOT = [12.7, GROUND[2] + 71.6];
const TURN = 0.32;
export const where = leverAt(FOOT, TURN);

export function leverPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('H.16') - 0.1);
  const next = s.r('H.17');
  return { goes: s.r('H.16') - 0.72, there: s.r('H.16') + 0.5, date: w('June') - 0.12, somebody: w('somebody') - 0.1, yes: w('yes') - 0.04, no: w('no') - 0.04, end: s.e('H.16'), dives: next - 0.62, swaps: next + 0.02, lands: next + 0.72 };
}
const smooth = (from, to, t) => { const x = lin(from, to, t); return x * x * x * (x * (6 * x - 15) + 10); };

/** The way through the gap, 0..1. Until 0.5 we see the lever, from then on the box. */
export const gapShare = (t, times) => smooth(times.dives, times.lands, t);
/** How much of the quarter turn is done, in radians */
export const gapTurn = (share) => share * Math.PI / 2;
/** Half the length of the gap on the screen when the pictures change, in px: then there is nothing but the dark and its two edges */
export const GAP_PX = 1800;

/** Along the dark row to the lever, then into its upper jaws */
export function leverCamera(t, s) {
  const times = leverPlan(s);
  if (t < times.goes) return runwayCamera(t, s);
  const start = runwayCamera(times.goes, s);
  const share = smooth(times.goes, times.there, t);
  const yaw = -0.25;
  const far = glide(t, [[times.there - 0.5, 7.5], [times.end + 0.4, 6.5]]);
  const aside = 1.42;
  const stand = [FOOT[0] - far * Math.sin(yaw) - aside * Math.cos(yaw), 1.62 + 0.012 * osc(t, 1, 0, 1.1), FOOT[1] - far * Math.cos(yaw) + aside * Math.sin(yaw)];
  const hop = 1.5 * Math.sin(Math.PI * smooth(times.goes + 0.15, times.there, t)) ** 2; // over the lamps, not between them
  const from = [mix(start.at[0], stand[0], smooth(times.goes + 0.25, times.there, t)), mix(start.at[1], stand[1], share) + hop, mix(start.at[2], stand[2], share)];
  const view = { yaw: mix(start.yaw, yaw, smooth(times.goes + 0.3, times.there + 0.1, t)), pitch: mix(start.pitch, 0.058, share) };
  const dive = gapShare(t, times);
  if (dive === 0) return eye({ at: from, ...view, f: 1250, near: 0.2 });
  // the gap itself, and the point in front of it from which it fills the picture
  const gap = where.put(GAP.middle);
  const close = 1250 * GAP.half / GAP_PX;
  const u = smooth(times.dives, (times.dives + times.lands) / 2, t); // comes to rest where the pictures change, only the turn goes on
  const away = Math.hypot(...from.map((value, i) => value - gap[i]));
  const metres = Math.exp(mix(Math.log(away), Math.log(close), u));
  const straight = where.put([GAP.middle[0] + 1, GAP.middle[1], GAP.middle[2]]).map((value, i) => value - gap[i]);
  const along = from.map((value, i) => mix((value - gap[i]) / away, straight[i], s2(u)));
  const size = Math.hypot(...along);
  const lens = gap.map((value, i) => value + along[i] / size * metres);
  // look at the point that moves from where we looked before into the middle of the gap
  const aim = { yaw: Math.atan2(gap[0] - lens[0], gap[2] - lens[2]), pitch: Math.atan2(gap[1] - lens[1], Math.hypot(gap[0] - lens[0], gap[2] - lens[2])) };
  const turned = 1 - (1 - u) ** 2.2;
  return eye({ at: lens, yaw: mix(view.yaw, aim.yaw, turned), pitch: mix(view.pitch, aim.pitch, turned), roll: gapTurn(dive), f: 1250, near: 0.02 });
}

/** The lever, its cable and the person at it, for the depth order of the runway: [z, draw(ctx)] */
export function theLever(t, s, see) {
  const times = leverPlan(s);
  const push = glide(t, [[times.somebody, 0], [times.yes - 0.1, 0.01], [times.yes + 0.28, 0.085], [times.no - 0.12, 0.05], [times.no + 0.2, -0.085], [times.no + 0.7, 0]]);
  const angle = push + 0.006 * osc(t, 1, 0, 9) * lin(times.somebody, times.yes, t);
  const no = at(t, times.no, 0.12, s2) * (1 - at(t, times.dives - 0.1, 0.3, s2));
  const yes = Math.max(at(t, times.yes, 0.12, s2) * (1 - at(t, times.no - 0.06, 0.16, s2)), at(t, times.dives - 0.1, 0.4, s2));
  return [FOOT[1], (ctx) => {
    cable(ctx, see, where, [7.7, FOOT[1] - 5.5]);
    lever(ctx, see, where, { angle, yes, no, date: at(t, times.date, 0.26), t, filled: s2(lin(0.1, 0.47, gapShare(t, times))) });
    const grip = where.put(gripAt(angle));
    const [x, y, k, deep] = see([grip[0] - 0.33, 0, grip[2] + 0.04]);
    if (deep < 1.6) return; // we have flown past
    const raise = 0.97 + 0.62 * angle * Math.PI / 2 * 1.9;
    scaled(ctx, x, y, k / 1000, (c) => personF(c, 0, 0, 1760, { look: CAST.dark, back: 1, t, arms: 'reach', raise, hair: 'short', nod: 0.35 + angle, lean: 2 + 10 * angle, l: 0.9, r: 0.4 + 0.6 * Math.max(yes, no) }));
  }];
}

/** H.13 to H.16: the plane over the runway, the lamps, the lever */
export function runwayToLever(ctx, t, s) {
  const see = leverCamera(t, s);
  planeOverRunway(ctx, t, s, { see, among: [theLever(t, s, see)] });
}
