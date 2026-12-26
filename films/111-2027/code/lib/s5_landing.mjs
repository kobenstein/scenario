// 5.12 · Ten years in one. The camera backs away from the switch onto the middle of the wet runway and looks at what comes: both rows are lit, cyan and gold, and a plane lands towards us, from the front and very large.
// The light of the medicine has met it out there and is now its landing light. No number on the runway: that was 2025.
import { circlePts, clamp, form, glide, halo, H, kf, lin, mix, P, prng, q4, rgba, s2, W, words } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { plane } from './plane.mjs';
import { decadePlan, decadeWorld, sinking, switchPose } from './s5_decade.mjs';
import { mirrored, onTheHinge, RUNWAY, streak } from './s5_night.mjs';
import { once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
/** Where the wheels would touch: metres along the runway. The middle of the plane is then so high */
const TOUCH = 25;
const HIGH = 5.25;

export function landingPlan(s) {
  const w = (phrase) => s.T.G(phrase, 0, s.r('5.12') - 0.1);
  const a = s.r('5.12');
  return { a, turns: a - 0.62, there: a + 0.5, ten: w('ten'), years: w('years'), one: w('one'), looks: w('looks'), touch: w('one') + 0.05, end: s.r('5.13') };
}
/** From the switch back onto the middle of the runway */
export function landingEye(t, s) {
  const p = landingPlan(s);
  const from = onTheHinge(switchPose(t, decadePlan(s)));
  const u = q4(lin(p.turns, p.there, t));
  if (u <= 0) return from;
  const to = { at: [RUNWAY.x + 0.5 * Math.sin(t * 0.7), 1.12 + 0.02 * Math.sin(t * 2.3), -31 - 0.9 * (t - p.there)], yaw: 0.004 * Math.sin(t * 0.9), pitch: 0.047, f: 1700, cx: W / 2, cy: 602 };
  const { x: cx, y: cy } = switchPose(t, decadePlan(s));
  return eye({
    at: from.at.map((value, i) => mix(value, to.at[i], u) + (i === 1 ? 0.5 * Math.sin(Math.PI * u) : 0)),
    yaw: mix(from.yaw, to.yaw, u), pitch: mix(from.pitch, to.pitch, u), roll: -0.03 * Math.sin(Math.PI * u) + 0.0, f: mix(1500, 1700, u), cx: mix(cx, to.cx, u), cy: mix(cy, to.cy, u), near: 0.15,
  });
}
/** The plane: out of the dark, down, then it rolls towards us */
export function landingPlane(t, p) {
  const z = glide(t - p.touch, [[-2.6, 360], [-1.75, 236], [-1.2, 160], [-0.7, 88], [0, TOUCH], [0.35, 9], [0.8, -6], [1.2, -17], [1.7, -30], [2.4, -48]]);
  const high = HIGH + 0.085 * Math.max(0, z - TOUCH) * smooth(TOUCH, TOUCH + 60, z) - 0.32 * Math.sin(Math.PI * clamp((t - p.touch) / 0.5)) * Math.exp(-3 * Math.max(0, t - p.touch));
  const settle = smooth(p.touch + 0.05, p.touch + 0.7, t);
  return { z, high, where: place({ at: [RUNWAY.x, high, z], heading: -Math.PI / 2, bank: 0.012 + 0.05 * Math.sin(t * 1.9) * (1 - settle), climb: 0.085 * (1 - settle) }) };
}

const drops = () => once('spray of the landing', () => {
  const random = prng(5120);
  return Array.from({ length: 240 }, () => ({ side: random() < 0.5 ? -1 : 1, late: 0.95 * random(), out: 1.2 + 6.5 * random(), up: 1.4 + 4.6 * random(), size: 0.03 + 0.09 * random(), life: 0.45 + 0.5 * random(), back: random() }));
});
const puffs = () => once('mist of the landing', () => {
  const random = prng(5121);
  return Array.from({ length: 34 }, (_, i) => ({ side: i % 2 ? -1 : 1, late: 0.022 * i + 0.04 * random(), out: 0.6 + 4.6 * random(), up: 0.7 + 1.5 * random(), size: 1.4 + 2 * random(), warm: random() }));
});
/** The water that flies up where it touches: mist and drops in the light of the lamps */
function spray(ctx, see, t, p, z) {
  const u = t - p.touch;
  if (u <= 0) return;
  for (const { side, late, out, up, size, warm } of puffs()) {
    const age = u - late;
    if (age <= 0) continue;
    const grown = 1 - Math.exp(-3.2 * age);
    const [x, y, k, deep] = see([RUNWAY.x + side * (2.6 + out * grown), 0.25 + up * grown, z + 2 + 5 * age]);
    if (deep < 2) continue;
    halo(ctx, x, y, size * (0.6 + 1.5 * grown) * k, warm > 0.45 ? '#ffc27c' : '#b9b4f2', 0.42 * smooth(0, 0.12, age) * Math.exp(-0.9 * age), { flat: 0.62, grain: 0.35 });
  }
  form(ctx, (c) => {
    for (const { side, late, out, up, size, life, back } of drops()) {
      const age = (u - late) / life;
      if (age <= 0 || age >= 1) continue;
      const s = age * life;
      const [x, y, k, deep] = see([RUNWAY.x + side * (3 + out * s * 1.6), Math.max(0, up * s - 4.9 * s * s) + 0.05, z + 3 * back + 6 * s]);
      if (deep < 1.2) continue;
      const r = Math.min(9, size * k) * (1 - 0.6 * age);
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, TURN);
    }
  }, '#ffe9b8');
}

/** Two lights in the roots of its wings. They look straight at us, so they are the brightest thing until we stand below it */
function landingLights(ctx, see, where, t, p) {
  const on = smooth(p.touch - 1.3, p.touch - 0.95, t);
  if (on <= 0) return;
  for (const side of [-1, 1]) {
    const point = where.put([6.4, -1.7, side * 3.5]);
    const [x, y, k, deep] = see(point);
    if (deep < 4) continue;
    const near = smooth(8, 34, deep);
    const strong = on * mix(0.35, 1, near);
    streak(ctx, see, point, 1.3, '#ffb85c', 0.75 * strong, { long: 3.2 });
    halo(ctx, x, y, Math.max(70, 6.4 * k), '#ff9d45', 0.62 * strong, { grain: 0.3 });
    halo(ctx, x, y, Math.max(24, 2.2 * k), '#ffe6b0', 0.95 * strong, { grain: 0 });
    halo(ctx, x, y, Math.max(90, 7.5 * k), '#ffe6b0', 0.5 * strong, { flat: 0.05, grain: 0 });
    form(ctx, circlePts(x, y, Math.max(3, 0.36 * k), 24), '#fffdf0');
  }
}

/** The whole picture. see = the camera */
export function landingWorld(ctx, t, s, { see = landingEye(t, s), type: withType = true } = {}) {
  const p = landingPlan(s);
  const { z, where } = landingPlane(t, p);
  const draw = (c) => plane(c, see, where, { t, lit: 1, bright: 0.42 + 0.2 * smooth(p.touch - 0.4, p.touch + 0.3, t), who: () => 'nobody' });
  const thing = [z, (c) => {
    if (t < p.touch - 2.4) return;
    const [, foot, , deep] = see([RUNWAY.x, 0, z + 4]);
    if (deep > 12) mirrored(c, foot, 0.3 * smooth(150, 60, deep), draw);
    draw(c);
    landingLights(c, see, where, t, p);
    spray(c, see, t, p, z);
  }];
  decadeWorld(ctx, t, s, { see, type: withType, among: [thing] });
  if (withType) text(ctx, t, p);
}
function text(ctx, t, p) {
  const gone = (late) => lin(p.end - 0.34 + late, p.end - 0.12 + late, t);
  sinking(ctx, gone(0), 236, 150, (c) => words(c, t, [{ w: 'TEN', t: p.ten }, { w: 'YEARS', t: p.years }], 868, 236, { size: 150, align: 'right' }));
  sinking(ctx, gone(0.04), 236, 150, (c) => words(c, t, [{ w: 'IN', t: p.one - 0.16 }, { w: 'ONE', t: p.one }], 1052, 236, { size: 150, color: P.g1 }));
}
export const landing = (ctx, t, s) => landingWorld(ctx, t, s);

// ── 5.11 → 5.12: one world, one way of the camera ──
export const backOntoTheRunway = {
  k: 'fn', lead: 0.62, dur: 1.14,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    return landingWorld(ctx, t, timesOf(s, '5.12', '5.13'));
  },
};
