// H.16 · At the end of our dark row stands the lever that feeds it. Somebody has a hand on it: up is YES, down is NO.
// The way out leads into the dark gap between the copper jaws of YES. It turns as we fall into it and becomes the slot of the box in H.17.
import { at, glide, lin, mix, osc, personF, s2, scaled } from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { GROUND, planeOverRunway, runwayCamera } from './hook_runway.mjs';
import { CAST } from './people.mjs';
import { cable, GAP, gripAt, lever, leverAt, standing, STEP } from './switch.mjs';
import { smooth } from './passage.mjs';

const FOOT = [12.7, GROUND[2] + 71.6];
const TURN = 0.44;
export const where = leverAt(FOOT, TURN);

/** The way out of this picture, for the shot list. It does not begin earlier: NO is the last word of the sentence and wants to be read */
export const INTO = { lead: 0.54, dur: 1.62 };

export function leverPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('H.16') - 0.1);
  const next = s.r('H.17');
  return { goes: s.r('H.16') - 0.62, there: s.r('H.16') + 0.58, date: w('June') - 0.12, somebody: w('somebody') - 0.1, yes: w('yes') - 0.04, no: w('no') - 0.04, end: s.e('H.16'), dives: next - INTO.lead, lands: next - INTO.lead + INTO.dur };
}

/** The way through the gap, 0..1. Until 0.5 we see the lever, from then on the box. */
export const gapShare = (t, times) => smooth(times.dives, times.lands, t);
/** How much of the quarter turn is done, in radians */
export const gapTurn = (share) => share * Math.PI / 2;
/** Half the length of the gap on the screen when the pictures change, in px */
export const GAP_PX = 420;

/** Along the dark row to the lever, then into its upper jaws */
export function leverCamera(t, s) {
  const times = leverPlan(s);
  if (t < times.goes) return runwayCamera(t, s);
  const start = runwayCamera(times.goes, s);
  const share = smooth(times.goes, times.there, t);
  const yaw = -0.25;
  const far = glide(t, [[times.there - 0.5, 7.5], [times.end + 0.4, 6.1]]);
  const aside = 1.42;
  const stand = [FOOT[0] - far * Math.sin(yaw) - aside * Math.cos(yaw), 1.62 + 0.012 * osc(t, 1, 0, 1.1), FOOT[1] - far * Math.cos(yaw) + aside * Math.sin(yaw)];
  const hop = 1.5 * Math.sin(Math.PI * smooth(times.goes + 0.15, times.there, t)) ** 2; // over the lamps, not between them
  const from = [mix(start.at[0], stand[0], smooth(times.goes + 0.25, times.there, t)), mix(start.at[1], stand[1], share) + hop, mix(start.at[2], stand[2], share)];
  const view = { yaw: mix(start.yaw, yaw, smooth(times.goes + 0.3, times.there + 0.1, t)), pitch: mix(start.pitch, 0.058, share) };
  const dive = gapShare(t, times);
  if (dive === 0) return eye({ at: from, ...view, f: 1250, near: 0.2 });
  // the gap itself, and the point straight in front of it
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

/** Somebody at the lever. The row of the machines on our left throws its light on this back. */
const SOMEBODY = { ...CAST.dark, coat: ['#1d2660', '#8fe0f2', '#0a0e2c'] };
const TALL = 1.76;
/** `raise` in personF for a palm at this height above the feet: 0.582 of his height at 0 and 0.902 at 1 */
const raiseFor = (height) => (height / TALL - 0.582) / 0.32;

/** The lever, its cable and the person at it, for the depth order of the runway: [z, draw(ctx)] */
export function theLever(t, s, see) {
  const times = leverPlan(s);
  const push = glide(t, [[times.somebody, 0], [times.yes - 0.14, -0.02], [times.yes + 0.3, 0.24], [times.no - 0.16, 0.2], [times.no + 0.24, -0.24], [times.no + 0.86, 0]]);
  const angle = push + 0.006 * osc(t, 1, 0, 9) * lin(times.somebody, times.yes, t);
  const no = at(t, times.no, 0.14, s2) * (1 - at(t, times.dives + 0.12, 0.26, s2));
  const yes = Math.max(at(t, times.yes, 0.22, s2) * (1 - at(t, times.no - 0.06, 0.24, s2)), at(t, times.dives + 0.12, 0.36, s2));
  const grip = gripAt(angle);
  const still = where.put(gripAt(0)); // his feet stay where they are
  const foot = [still[0] - 0.42, STEP, still[2] + 0.04];
  return [FOOT[1], (ctx) => {
    cable(ctx, see, where, [7.7, FOOT[1] - 5.5]);
    lever(ctx, see, where, { angle, yes, no, date: at(t, times.date, 0.26), t, filled: s2(lin(0.1, 0.47, gapShare(t, times))), steps: true, thrown: standing(where.local(foot), grip) });
    const [x, y, k, deep] = see(foot);
    if (deep < 1.6) return; // we have flown past
    scaled(ctx, x, y, k / 1000, (c) => personF(c, 0, 0, TALL * 1000, { look: SOMEBODY, back: 1, t, arms: 'hold', raise: raiseFor(grip[1] - STEP - 0.05), hair: 'short', nod: -0.2 + 1.1 * angle, lean: 2 - 14 * angle, l: 0.95, r: 0.7 * Math.max(yes, no) }));
  }];
}

/** H.13 to H.16: the plane over the runway, the lamps, the lever */
export function runwayToLever(ctx, t, s) {
  const see = leverCamera(t, s);
  planeOverRunway(ctx, t, s, { see, among: [theLever(t, s, see)] });
}
