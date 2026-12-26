// 3.35 · Kaia hangs up her apron and goes. Where she stood, her outline stays as a bright hole in the middle of the store.
import {
  form, halo, lin, mix, personS, personT, rgba, scaled, sh, STRIDE, withUnit,
} from '../../../../bausatz/index.mjs';
import { between, hanging } from '../../../../bausatz/person-arms.mjs';
import { handShape } from '../../../../bausatz/person-parts.mjs';
import { limb } from '../../../../bausatz/shapes.mjs';
import { outlineAt, personHole } from './needed.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { barsAndPost, clothLight, SHADE, SINK } from './s3_bosses.mjs';
import { apron, goods, HOOK, HOOKS, storeRoom } from './s3_store.mjs';
import { longShadow } from './s3_teile.mjs';

/** Where the camera ends: the point `x`, `y` of the store lies at the upper left corner, z = its size */
const CAM = { x: 684, y: -58, z: 0.78 };
/** Her place in the px of the store, h = her height. On the screen her hole stands in the middle of the picture */
const HER = { x: 1915, y: 1103, h: 949 };
/** The same on the screen, once the camera stands still */
export const HOLE = { x: (HER.x - CAM.x) * CAM.z, y: (HER.y - CAM.y) * CAM.z, h: HER.h * CAM.z };
const PEG = [HOOKS[2] + 12, HOOK.y + 14]; // the hook she takes

/** When what happens in 3.35 */
export function withoutPlan(s) {
  const a = s.r('3.35');
  return { a, there: a + 0.08, hung: a + 0.36, turn: a + 0.52, front: a + 0.76, go: a + 0.9, kaia: s.T.G('kaia', 0, a), end: s.r('3.36') };
}
/** What one sees through the hole: light, and behind it the lab. near 0..1 = how far the light has drawn back */
export const inTheHole = (c) => {
  form(c, (q) => q.rect(-3000, -3000, 9000, 9000), '#fff4dc', sh(HOLE.x + 260, HOLE.y + 60, HOLE.x - 120, HOLE.y - 560, '#ffd99a', 0.7));
};
/** Her near arm, from hanging to the hook, in the units of the body. act 0 hangs … 1 = her hand is at `goal` */
function arm(c, act, goal) {
  const look = CAST.kaia;
  const pose = between(hanging([-10, -762], 0), { elbow: [96, -716], wrist: [goal[0] - 22, goal[1] + 10], cuff: 30, palm: [goal[0], goal[1], -0.5] }, act);
  const outline = limb([[-10, -762], pose.elbow, pose.wrist], [50, 46, pose.cuff]);
  const left = Math.min(...outline.map(([px]) => px));
  form(c, outline, look.coat[0], sh(left + 150, pose.elbow[1], left + 40, pose.elbow[1] - 20, look.coat[2], 0.45), sh(left - 4, 0, left + 34, 0, look.coat[1], 1));
  handShape(c, look, ...pose.palm, -1);
}
/** Kaia comes with the apron, hangs it up, turns round once and goes to the right */
function kaia(ctx, t, plan) {
  const walkIn = 1 - lin(plan.a - 0.5, plan.there, t);
  const out = Math.max(0, t - plan.go);
  const speed = 0.98 * HER.h * STRIDE; // px per second
  const wayOut = speed * (out < 0.3 ? (out * out) / 0.6 : out - 0.15);
  const x = HER.x + walkIn * 0.62 * speed + wayOut;
  const options = { t, look: CAST.kaia, hair: 'bun' };
  const lit = t < plan.front - 0.1 ? { l: 0.5, r: 0.9 } : { l: 1, r: 0.35 };
  if (t < plan.turn) { // she faces the hook, to the left: everything mirrored
    const goal = [(HER.x - PEG[0]) / (HER.h / 1000), (PEG[1] - HER.y) / (HER.h / 1000)];
    const act = smooth(plan.there - 0.16, plan.hung - 0.05, t) * (1 - smooth(plan.hung + 0.02, plan.turn, t));
    const carries = t < plan.hung;
    const held = [mix(150, goal[0], act), mix(-628, goal[1] - 6, act)]; // the hand with the apron
    const amp = clampUp(walkIn * 5);
    scaled(ctx, x, HER.y, HER.h / 1000, (c) => {
      personS(c, 0, 0, 1000, { ...options, ph: (walkIn * 0.62), amp, arms: carries ? 'none' : 'none', l: 0.4, r: 0.8 });
      if (carries) {
        apron(c, held[0] + 6, held[1] + 8, (500 / HER.h) * 1000, { swing: -0.16 * amp * Math.sin(walkIn * 7), lit: '#ffffff', shade: '#8d78b8', from: 1 });
        reach(c, held);
      } else arm(c, 1 - smooth(plan.hung + 0.02, plan.turn, t), goal);
    }, 0, true);
    return;
  }
  if (t < plan.go) {
    const second = t >= plan.front;
    const u = second ? 1 - smooth(plan.front + 0.02, plan.go + 0.02, t) : smooth(plan.turn, plan.front, t);
    personT(ctx, x, HER.y, HER.h, { ...options, u, side: second ? 1 : -1, ...lit });
    return;
  }
  personS(ctx, x, HER.y, HER.h, { ...options, ph: wayOut / (STRIDE * HER.h), amp: smooth(plan.go, plan.go + 0.3, t), l: 1, r: 0.5 });
}
const clampUp = (x) => Math.max(0, Math.min(1, x));
/** The arm that holds something at `hand`, elbow below */
function reach(c, hand) {
  const look = CAST.kaia;
  const [sx, sy] = [-10, -762];
  const far = Math.min(296, Math.hypot(hand[0] - sx, hand[1] - sy));
  const angle = Math.atan2(hand[1] - sy, hand[0] - sx);
  const bend = Math.acos(Math.min(1, (far / 2) / 150));
  const elbow = [sx + 150 * Math.cos(angle + bend), sy + 150 * Math.sin(angle + bend)];
  const way = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]);
  const wrist = [hand[0] - 24 * Math.cos(way), hand[1] - 24 * Math.sin(way)];
  const outline = limb([[sx, sy], elbow, wrist], [50, 45, 30]);
  form(c, outline, look.coat[0], sh(0, Math.max(sy, elbow[1]) + 70, 0, Math.min(sy, elbow[1]) - 20, look.coat[2], 0.6), sh(0, Math.min(sy, elbow[1]) - 60, 0, Math.min(sy, elbow[1]) + 4, look.coat[1], 0.8));
  handShape(c, look, hand[0], hand[1], way, -1);
}
/** 3.35. show = { cam: 0 as in 3.34 … 1, inside(c): what is seen through the hole, in px of the screen when the camera stands still, light(c, a): light that still lies in the store, on the wall a = 1, on the things before it less } */
export function without(ctx, t, s, { cam = 1, inside = inTheHole, before = null, light = null } = {}) {
  const plan = withoutPlan(s);
  const open = smooth(plan.front - 0.02, plan.front + 0.36, t); // the light that comes out of the hole
  const z = mix(1, CAM.z, cam);
  ctx.save();
  ctx.scale(z, z);
  ctx.translate(-CAM.x * cam, -CAM.y * cam);
  withUnit(z, () => {
    storeRoom(ctx, t, { wide: true, wake: mix(0.35, 0.9, cam), boss: 0.6, hung: false, sink: SINK * (1 - cam), light: light && ((c) => light(c, 1)) });
    ctx.save(); // evening in the store
    ctx.globalAlpha *= SHADE.a;
    ctx.fillStyle = SHADE.colour;
    ctx.fillRect(-10, CAM.y - 10, 3300, 1520);
    ctx.restore();
    light?.(ctx, 0.25);
    // the apron on its hook
    if (t >= plan.hung) apron(ctx, ...PEG, 500, { swing: 0.09 * Math.exp(-(t - plan.hung) * 3) * Math.sin((t - plan.hung) * 11), lit: '#fff6e0', shade: '#7d5f9e', from: 1 });
    if (open > 0) {
      // its light on the floor and on the wall
      halo(ctx, HER.x, HER.y - 470, 1000, '#ffdca0', 0.42 * open, { grain: 0.5 });
      ctx.save();
      ctx.beginPath();
      ctx.rect(1200, 930, 2200, 600);
      ctx.clip();
      halo(ctx, HER.x, HER.y + 60, 760, '#ffd998', 0.75 * open, { flat: 0.3, grain: 0.5 });
      const lying = outlineAt('kaia', 0, 0, HER.h).map(([px, py]) => [HER.x + px * (1 - 0.0005 * py) + 0.3 * py, HER.y - 6 - py * 0.19]);
      form(ctx, lying, rgba('#fff0c8', 0.9 * open)); // she lies there in light
      ctx.restore();
      ctx.save();
      ctx.scale(1 / CAM.z, 1 / CAM.z); // what is behind it does not care for the camera of the passage
      ctx.translate(CAM.x * CAM.z, CAM.y * CAM.z);
      withUnit(1 / CAM.z, () => personHole(ctx, 'kaia', HOLE.x, HOLE.y, HOLE.h, inside, { glow: open, edge: '#ffffff', dark: '#e8a878' }));
      ctx.restore();
    }
    const at = HER.x + 0.98 * HER.h * STRIDE * Math.max(0, t - plan.go - 0.15);
    if (t > plan.go) longShadow(ctx, [at, HER.y - 2], [at + 620, HER.y + 170], HER.h, (c, look) => personS(c, 0, 0, 1000, { t, ph: Math.max(0, t - plan.go - 0.15) * 0.98, amp: smooth(plan.go, plan.go + 0.3, t), look, hair: 'bun' }), { colour: '#1c1248', a: 0.6 * smooth(plan.go, plan.go + 0.3, t) });
    kaia(ctx, t, plan);
    before?.(ctx);
  });
  ctx.restore();
  // close to us: a table with goods, dark
  ctx.save();
  ctx.translate(mix(700, 0, cam), 0);
  goods(ctx, 1468, 1990, 872, 88, { light: [900, 500], lit: '#ffd9a0', high: 196, tones: ['#2c2060', '#352768', '#241a55'], shade: '#120b34' });
  form(ctx, (c) => c.rect(1430, 870, 620, 260), '#241a55', sh(1420, 860, 1580, 900, '#ffc98a', 0.75), sh(0, 1100, 0, 900, '#120b34', 0.7));
  form(ctx, (c) => c.rect(1430, 870, 620, 14), '#5a3f82', sh(1420, 0, 1760, 0, '#ffe3b0', 0.9));
  ctx.restore();
}

// ── 3.34 → 3.35 ──
/** The bars roll up again, the post goes out to the left, the camera steps back and finds Kaia, who comes with her apron. */
export const barsRollUp = {
  k: 'fn', lead: 0.42, dur: 1.0,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const back = [smooth(0, 0.46, u), smooth(0.05, 0.52, u)];
    without(ctx, t, timesOf(s, '3.35', '3.36'), { cam: smooth(0.2, 1, u), light: u < 0.54 ? (c, a) => clothLight(c, t, s, a, back) : null });
    const gone = smooth(0.4, 0.78, u);
    if (gone >= 1) return;
    ctx.save();
    ctx.translate(-240 * gone, 0);
    barsAndPost(ctx, t, s, back);
    ctx.restore();
  },
};
