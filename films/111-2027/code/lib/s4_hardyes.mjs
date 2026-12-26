// 4.49 · That leaves the hard yes. In the hall of the insurance one lamp after the other goes out, the question on the glass last. What is left is the empty line under LOOKED AT BY. We draw back from it, high above us a light goes on, and the line is the blade of a copper switch.
// The board is twice as high as a person, the blade stands level between YES and NO: nobody has decided. THE HARD stands on top of the board, and the YES below it lights up.
// In metres: the foot of the switch stands at [0, 0, 0], x to the right, y up, z away from us.
import { form, H, halo, lin, mix, rgba, s2, sh, W, words } from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { askCamera, askPicture, askPlan, nearAt, onBoard } from './s4_ask.mjs';
import { rain, rayInto } from './s4_beam.mjs';
import { STONE } from './s4_facade.mjs';
import { LETTER } from './s4_letters.mjs';
import { onFace } from './solid.mjs';
import { HINGE, lever, leverAt } from './switch.mjs';

export function hardPlan(s) {
  const start = s.r('4.49');
  return { start, the: s.w('the hard yes'), hard: s.w('hard yes'), yes: s.w('yes so'), end: s.r('4.50') };
}

/** The lamp high above the switch [x, y, z], how large it is, and the circle of its light on the floor */
const LAMP = { at: [0, 11.4, 2.2], r: 0.16, pool: 3.05 };
const LIGHT = '#c4f5de';
export const NIGHT = '#050b18';
const SWITCH = leverAt([0, 0], 0.66);
/** At the height of the hinge, so that the level blade is a level line. tilt = how far we look up, in radians · rises = metres that the camera has gone up, and the lamp with it */
export function hardCamera(t, p, { tilt = 0, rises = 0 } = {}) {
  return Object.assign(eye({ at: [0, HINGE + rises, -8.15 + 0.1 * (t - p.start)], pitch: tilt, f: 1560, cx: 960, cy: 566 }), { lamp: [LAMP.at[0], LAMP.at[1] + rises, LAMP.at[2]] });
}
const ring = (see, r, [x, y, z] = [0, 0, 0]) => Array.from({ length: 64 }, (_, i) => see([x + r * Math.cos((i / 32) * Math.PI), y, z + r * Math.sin((i / 32) * Math.PI)]));

/** A column of the hall: only the side that looks to the light can be seen */
function column(ctx, see, x, z, light) {
  const [a, b, c, d] = [[x - 0.8, 0], [x + 0.8, 0], [x + 0.8, 24], [x - 0.8, 24]].map(([px, py]) => see([px, py, z]));
  if (Math.min(a[3], c[3]) < 0.5) return;
  const [to, from] = x < 0 ? [a[0], b[0]] : [b[0], a[0]]; // the light comes from the middle
  form(ctx, [a, b, c, d], '#081521', sh(from + (from - to) * 0.1, 0, mix(from, to, 0.75), 0, '#2f6f6b', light));
}
const PILLARS = [[13, 0.34], [7.5, 0.5], [2.6, 0.62]].flatMap(([z, light]) => [[-5.4, z, light], [5.4, z, light]]);

/** The dark hall. back 0..1 = how much there is of its walls and its floor */
function hall(ctx, see, back) {
  ctx.save();
  ctx.globalAlpha *= back;
  if (back >= 1) form(ctx, (c) => c.rect(-40, -40, W + 80, H + 80), NIGHT);
  const [, line] = see([0, 0, 400]);
  if (line < H + 40) form(ctx, (c) => c.rect(-40, line, W + 80, H + 80 - line), '#071521');
  for (const [x, z, light] of PILLARS) column(ctx, see, x, z, light);
  ctx.restore();
  const pool = ring(see, LAMP.pool);
  const [mx, my, k] = see([0, 0, 0]);
  if (my > H + 700 || pool.some((point) => point[3] < 0.1)) return;
  halo(ctx, mx, my, 5.4 * k, '#2f7f78', 0.55 * back, { flat: 0.24, grain: 0.35 }); // what the polished stone throws around
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of pool) ctx.lineTo(x, y);
  ctx.clip();
  form(ctx, pool, '#3d8a80', sh(mx, my + 3.2 * k, mx, my - 0.2 * k, '#1c4c50', 0.9));
  for (let n = -2; n <= 2; n++) { // the joints between the slabs
    const [p, q] = [see([-3.2, 0, 1.5 * n]), see([3.2, 0, 1.5 * n])];
    form(ctx, [[p[0], p[1] - 1.1], [q[0], q[1] - 1.1], [q[0], q[1] + 1.1], [p[0], p[1] + 1.1]], rgba(STONE.line, 0.5));
    const [u, v] = [see([1.5 * n, 0, -3.2]), see([1.5 * n, 0, 3.2])];
    form(ctx, [[u[0] - 1.6, u[1]], [u[0] + 1.6, u[1]], [v[0] + 1, v[1]], [v[0] - 1, v[1]]], rgba(STONE.line, 0.5));
  }
  halo(ctx, mx, my, 3 * k, LIGHT, 0.6, { flat: 0.3, grain: 0.3 });
  ctx.restore();
}
/** The light one can see in the air. a = how strong */
function cone(ctx, see, a) {
  if (a <= 0) return;
  const points = outline([...ring(see, LAMP.r, see.lamp), ...ring(see, LAMP.pool)]);
  if (points.length < 3) return;
  const [from, to] = [see(see.lamp), see([0, 0, 0])];
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const long = Math.hypot(dx, dy);
  const first = Math.max(0, (-300 - from[1]) / Math.max(1, dy)); // the lamp can be far above the picture: the texture begins just outside of it
  const last = Math.min(1.5, first + 2400 / long);
  rayInto(ctx, points, [from[0] + dx * first, from[1] + dy * first], [from[0] + dx * last, from[1] + dy * last], [[LIGHT, 1]], a, 0.5);
}
/** THE HARD on the upper edge of the board, as letters of brass, so that it reads on into the YES on the board */
function sign(ctx, see, t, p) {
  const to = (point) => see(SWITCH.put(point));
  const said = [{ w: 'THE', t: p.the }, { w: 'HARD', t: p.hard }];
  for (const [out, color] of [[-0.17, '#7a4a1c'], [-0.135, '#7a4a1c'], [-0.1, '#a06a28'], [-0.06, '#ffe7a8']]) {
    onFace(ctx, to, [out, 3.715, 0.15], (c) => words(c, t, said, 0, 0, { size: 69, align: 'center', color }));
  }
}
/** The blade is not quite still: it cannot make up its mind */
const doubt = (t, p) => 0.016 * Math.sin(2.1 * (t - p.start) + 0.4) * smooth(p.start + 0.8, p.start + 1.4, t);
const inCone = ([x, y, z]) => {
  const share = (LAMP.at[1] - y) / LAMP.at[1]; // 0 at the lamp, 1 on the floor
  return Math.hypot(x - LAMP.at[0] * (1 - share), z - LAMP.at[2] * (1 - share)) < mix(LAMP.r, LAMP.pool, share) ? 1 : 0;
};

/** Everything of 4.49, for any camera of this hall. wet 0..1 = the first drops in the light · back 0..1 = how much there is of the hall · beam 0..1 = how strong the light in the air is */
export function hardPicture(ctx, t, p, see, { wet = smooth(p.yes + 0.35, p.yes + 0.8, t), back = 1, beam = 1 } = {}) {
  hall(ctx, see, back);
  cone(ctx, see, 0.52 * beam);
  if (wet > 0) rain(ctx, see, t, { room: [[-3, 3], [0, 11], [0.4, 3]], count: 170, lit: inCone, a: wet });
  if (see([0, 4.6, 0])[1] < H + 40) {
    sign(ctx, see, t, p); // the letters come up behind the edge of the board
    lever(ctx, see, SWITCH, { angle: doubt(t, p), yes: lin(p.yes - 0.03, p.yes + 0.13, t), date: 0, t });
  }
  cone(ctx, see, 0.1 * beam);
  if (wet > 0) rain(ctx, see, t + 7, { room: [[-3, 3], [0, 11], [-3, 0]], count: 130, lit: (point) => (Math.abs(point[0] - 0.05) > 1.35 ? inCone(point) : 0), a: wet }); // no drop falls across the words
}
export function hardYes(ctx, t, s) {
  const p = hardPlan(s);
  hardPicture(ctx, t, p, hardCamera(t, p));
}

// ── the lamps go out ──
/** One lamp after the other goes out, your hand draws back, at last the question on the glass goes dark as well. Only the empty line is still there. We draw back from it, the light falls from above, and it is the upper edge of the blade */
export const lampsGoOut = {
  k: 'fn', lead: 0.46, dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = askPlan(s);
    const q = hardPlan(timesOf(s, '4.49', '4.50'));
    const since = t - q.start;
    const off = (from, long) => 1 - s2(lin(from, from + long, since));
    const title = off(0.19, 0.2);
    const falls = lin(0.38, 0.76, since); // the light, from above to below
    if (title > 0) {
      const lamps = [-0.42, -0.3, -0.18, -0.06].map((from) => off(from, 0.24));
      askPicture(ctx, t, p, { lamps, warm: off(-0.02, 0.22), gone: smooth(-0.45, 0.02, since) });
      const lit = lamps.reduce((sum, one) => sum + one, 0) / 4;
      form(ctx, (c) => c.rect(-20, 186, W + 40, H), rgba(NIGHT, 1 - lit)); // the stone gets darker with every lamp
      if (title < 1) form(ctx, (c) => c.rect(-20, -20, W + 40, 206), rgba(NIGHT, 1 - title));
    }
    const see = hardCamera(t, q);
    const goes = s2(lin(0.12, 0.84, since));
    const at = onBoard(askCamera(nearAt(t, p)));
    const [a, b] = [0, 1].map((end) => at([LETTER.line[end], LETTER.line[2] + 4])); // the line on the letter
    const [c, d] = [1.94, 0.08].map((out) => see(SWITCH.put([out, HINGE + 0.09, -0.72]))); // the upper edge of the lever
    const long = Math.exp(mix(Math.log(b[0] - a[0]), Math.log(d[0] - c[0]), goes));
    const share = (long - (d[0] - c[0])) / (b[0] - a[0] - d[0] + c[0]); // 1 = still on the letter, 0 = the blade
    const from = [mix(c[0], a[0], share), mix(c[1], a[1], share)];
    const size = long / (d[0] - c[0]);
    if (title <= 0) {
      form(ctx, (r) => r.rect(-20, -20, W + 40, H + 40), NIGHT);
      if (falls > 0) {
        ctx.save();
        ctx.translate(from[0], from[1]);
        ctx.scale(size, size);
        ctx.translate(-c[0], -c[1]);
        hardPicture(ctx, t, q, see);
        ctx.restore();
        const front = mix(-260, H + 260, s2(falls));
        if (falls < 1) form(ctx, (r) => r.rect(-20, -20, W + 40, H + 40), null, sh(0, front + 240, 0, front - 240, NIGHT, 1));
      }
    }
    // the line itself
    const glows = s2(lin(-0.34, 0.1, since)) * (1 - s2(lin(0.62, 0.84, since)));
    if (glows <= 0) return;
    const [x, y] = [from[0] + long / 2, from[1]];
    ctx.save();
    ctx.globalAlpha *= glows;
    halo(ctx, x, y, 0.72 * long, '#ff9a4c', 0.5, { flat: 0.16, grain: 0.3 });
    form(ctx, (r) => r.rect(from[0], y - 3.4, long, 6.8), '#ffcf8c');
    ctx.restore();
  },
};
