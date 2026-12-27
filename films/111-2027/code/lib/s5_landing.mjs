// 5.12 · Ten years in one. The camera backs away from the switch onto the middle of the wet runway and looks at what comes: both rows are lit, cyan and gold, and a plane lands towards us, from the front and very large.
// The light of the medicine has met it out there and is now its landing light. No number on the runway: that was 2025. Then the camera dives under its belly, where dozens of legs run instead of wheels.
import { circlePts, form, glide, halo, lin, mix, P, prng, q4, W, words } from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { lightOver, ringOfLight } from './s2_light.mjs';
import { decadePlan, decadeWorld, switchPose } from './s5_decade.mjs';
import { BELLY, bellyMarks, frontPlane } from './s5_front.mjs';
import { legsWorld } from './s5_legs.mjs';
import { mirrored, onTheHinge, RUNWAY, streak } from './s5_night.mjs';
import { runnerFromFront } from './s5_run.mjs';
import { once, ringGlow } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
/** Where it touches down: metres along the runway. The middle of the plane is then so high above the ground */
const TOUCH = 25;
const HIGH = 5.25;

export function landingPlan(s) {
  const a = s.r('5.12');
  const w = (phrase) => s.T.G(phrase, 0, a - 0.1);
  return { a, turns: a - 0.62, there: a + 0.5, ten: w('ten'), years: w('years'), one: w('one'), looks: w('looks'), touch: w('one') + 0.05, end: s.r('5.13') };
}
/** How far the camera has dived under the plane */
const dive = (t, p) => q4(lin(p.end - 0.5, p.end + 0.5, t));
/** From the switch back onto the middle of the runway, then down and under the belly */
export function landingEye(t, s) {
  const p = landingPlan(s);
  const from = onTheHinge(switchPose(t, decadePlan(s)));
  const u = smooth(p.turns, p.there, t);
  if (u <= 0) return from;
  const v = dive(t, p);
  const to = { at: [RUNWAY.x + 0.12 * Math.sin(t * 0.7), mix(1.12, 0.66, v) + 0.02 * Math.sin(t * 2.3) * (1 - v), -31 - 0.9 * (t - p.there) + 8 * v], yaw: 0.004 * Math.sin(t * 0.9), pitch: mix(0.047, 0.11, v) };
  const { x: cx, y: cy } = switchPose(t, decadePlan(s));
  return eye({
    at: from.at.map((value, i) => mix(value, to.at[i], u) + (i === 1 ? 0.5 * Math.sin(Math.PI * u) : 0)),
    yaw: mix(from.yaw, to.yaw, u), pitch: mix(from.pitch, to.pitch, u), roll: -0.03 * Math.sin(Math.PI * u), f: mix(1500, 1700, u), cx: mix(cx, W / 2, u), cy: mix(cy, 602, u), near: 0.15,
  });
}
/** The plane: out of the dark, down, then it brakes towards us */
export function landingPlane(t, p) {
  const z = glide(t - p.touch, [[-2.6, 2600], [-2.2, 1150], [-1.75, 480], [-1.2, 186], [-0.62, 83], [0, TOUCH], [0.3, 14.5], [0.62, 8], [1, 2.2], [1.4, -5.5], [2, -15]]);
  const high = HIGH + 0.085 * Math.max(0, z - TOUCH) * smooth(TOUCH, TOUCH + 60, z) + 0.05 * Math.sin(t * 17) * smooth(p.touch, p.touch + 0.3, t);
  const settle = smooth(p.touch + 0.05, p.touch + 0.7, t);
  return { z, high, where: place({ at: [RUNWAY.x, high, z], heading: -Math.PI / 2, bank: 0.012 + 0.05 * Math.sin(t * 1.9) * (1 - settle), climb: 0.085 * (1 - settle) }) };
}

const drops = () => once('spray of the landing', () => {
  const random = prng(5120);
  return Array.from({ length: 260 }, () => ({ side: random() < 0.5 ? -1 : 1, late: 1.3 * random(), out: 1.2 + 6.5 * random(), up: 1.4 + 4.6 * random(), size: 0.03 + 0.08 * random(), life: 0.45 + 0.5 * random(), back: random() }));
});
const puffs = () => once('mist of the landing', () => {
  const random = prng(5121);
  return Array.from({ length: 30 }, (_, i) => ({ side: i % 2 ? -1 : 1, late: 0.03 * i + 0.04 * random(), out: 0.6 + 4.6 * random(), up: 0.5 + 1.2 * random(), size: 1.3 + 1.7 * random() }));
});
/** The water that flies up where it touches: mist, coloured by the row of lamps on its side */
function spray(ctx, see, t, p, z) {
  const u = t - p.touch;
  if (u <= 0) return;
  for (const { side, late, out, up, size } of puffs()) {
    const age = u - late;
    if (age <= 0) continue;
    const grown = 1 - Math.exp(-3.2 * age);
    const [x, y, k, deep] = see([RUNWAY.x + side * (2.6 + out * grown), 0.2 + up * grown, z + 3 + 6 * age]);
    if (deep < 3) continue;
    halo(ctx, x, y, size * (0.6 + 1.4 * grown) * k, side > 0 ? '#ffb566' : '#7fd6f4', 0.24 * smooth(0, 0.14, age) * Math.exp(-0.8 * age) * lin(3, 9, deep), { flat: 0.6, grain: 0.35 });
  }
  for (const side of [-1, 1]) form(ctx, (c) => {
    for (const drop of drops()) {
      if (drop.side !== side) continue;
      const age = (u - drop.late) / drop.life;
      if (age <= 0 || age >= 1) continue;
      const s = age * drop.life;
      const [x, y, k, deep] = see([RUNWAY.x + side * (3 + drop.out * s * 1.6), Math.max(0, drop.up * s - 4.9 * s * s) + 0.05, z + 4 * drop.back + 6 * s]);
      if (deep < 1.6) continue;
      const r = Math.min(8, drop.size * k) * (1 - 0.6 * age);
      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, TURN);
    }
  }, side > 0 ? '#ffe2ab' : '#c9f5ff');
}

/** Two lights in the roots of its wings. They look straight at us and are the brightest thing until we stand below it */
function landingLights(ctx, see, where, t, p) {
  const on = smooth(p.touch - 1.3, p.touch - 0.95, t);
  if (on <= 0) return;
  for (const side of [-1, 1]) {
    const point = where.put([6.6, -1.75, side * 3.7]);
    const [x, y, k, deep] = see(point);
    if (deep < 4) continue;
    const strong = on * smooth(12, 44, deep);
    streak(ctx, see, point, 1.2, '#ffb85c', 0.6 * strong, { long: 3.2 });
    halo(ctx, x, y, Math.max(70, 5.6 * k), '#ff9d45', 0.5 * strong, { grain: 0.3 });
    halo(ctx, x, y, Math.max(24, 2 * k), '#ffe6b0', 0.95 * strong, { grain: 0 });
    halo(ctx, x, y, Math.max(90, 7 * k), '#ffe6b0', 0.45 * strong, { flat: 0.05, grain: 0 });
    const r = Math.max(3, 0.3 * k) * smooth(9, 22, deep);
    if (r > 0.5) form(ctx, circlePts(x, y, r, 28), '#fff6dc');
  }
}

/** Who runs under its belly: [metres before the middle, metres to the side, share of a round, kind] */
const TEAM = Array.from({ length: 11 }, (_, row) => (row % 2 ? [-0.85, 2.1] : [-2.1, 0.85]).map((side, i) => [-8 + 1.7 * row, side, (row * 0.37 + i * 0.55) % 1, (row + 3 * i) % 4])).flat();
const COATS = ['#b9b4f2', '#a9a4ec', '#5a97c8', '#c9c4f8'];
const SHOE = [['#3a93b8', '#e6e3ff'], ['#8d86dc', '#c9c4f2'], ['#23246a', '#6a66c0'], ['#d9d6f8', '#8d88d6']];
function team(ctx, see, where, t, p) {
  const [mx, my, mk, md] = see(where.put([-10, -4.1, 0]));
  const light = smooth(p.touch + 0.1, p.touch + 0.8, t);
  if (md > 3) halo(ctx, mx, my, 9.5 * mk, '#ffb765', 0.75 * light, { flat: 0.42, grain: 0.3 }); // they run in front of the light of the lamps behind them
  for (const [ahead, side, phase, kind] of TEAM) {
    const [x, y, k, deep] = see(where.put([ahead, -HIGH, side]));
    if (deep < 1.8 || k < 9) continue;
    runnerFromFront(ctx, x, y, (HIGH - BELLY + 0.15) * k, phase + t / 0.56, [deep > 16 ? '#4b3f93' : '#37307f', COATS[kind], SHOE[kind], side > 0 ? '#a8ecff' : '#ffc583']);
  }
}

/** The whole picture. see = the camera */
export function landingWorld(ctx, t, s, { see = landingEye(t, s), type: withType = true } = {}) {
  const p = landingPlan(s);
  const { z, where } = landingPlane(t, p);
  const glow = 0.25 + 0.55 * smooth(p.touch - 0.5, p.touch + 0.25, t);
  const draw = (c) => {
    team(c, see, where, t, p);
    frontPlane(c, see, where, { t, glow, cyan: smooth(150, 60, z), gold: smooth(150, 60, z) });
    bellyMarks(c, see, where, smooth(p.touch + 0.6, p.touch + 1.1, t));
  };
  const thing = [z - 9, (c) => {
    const there = smooth(-2.24, -1.95, t - p.touch); // more than a kilometre out it comes from the dark
    if (there <= 0) return;
    const [, foot, , deep] = see([RUNWAY.x, 0, z + 4]);
    if (deep > 12) mirrored(c, foot, 0.3 * smooth(150, 60, deep) * smooth(12, 24, deep), draw);
    c.save();
    c.globalAlpha *= there;
    draw(c);
    c.restore();
    landingLights(c, see, where, t, p);
    spray(c, see, t, p, z);
  }];
  decadeWorld(ctx, t, s, { see, type: withType, among: [thing] });
  if (withType) text(ctx, t, p, see, where);
}
/** The nose comes up between the two halves of the line and pushes them apart, in the end out of the picture */
function text(ctx, t, p, see, where) {
  const [, , k, deep] = see(where.put([13.5, 0, 0]));
  const aside = deep > 0.6 ? Math.max(76, 3 * k + 48) : 4000;
  if (aside > 1500) return;
  words(ctx, t, [{ w: 'TEN', t: p.ten }, { w: 'YEARS', t: p.years }], W / 2 - aside, 236, { size: 150, align: 'right' });
  words(ctx, t, [{ w: 'IN', t: p.one - 0.16 }, { w: 'ONE', t: p.one }], W / 2 + aside, 236, { size: 150, color: P.g1 });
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
// ── 5.12 → 5.13: under the belly. The light behind the runners opens, and we run beside them ──
export const underTheBelly = {
  k: 'fn', lead: 0.2, dur: 0.9,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    landingWorld(ctx, t, s);
    const [x, y] = [W / 2, mix(634, 720, smooth(0.1, 0.7, u))]; // it opens light on light, on a white coat under the pale belly
    const radius = 1500 * u ** 2.1;
    lightOver(ctx, 'under the belly', (c) => legsWorld(c, t, timesOf(s, '5.13', '5.15')), ringOfLight(x, y, 0, radius, Math.min(60, 2 * radius) + 0.45 * radius));
    ringGlow(ctx, x, y, radius, 90 + 0.35 * radius, '#ffb861', 0.55 * Math.sin(Math.PI * u));
    return undefined;
  },
};
