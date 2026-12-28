// 6.24: the meal of the stranger's kitchen on the table where it is judged. The robot pushes it forward, and a hand writes on its card what it was: a test, not a product.
import { form, H, kf, limb, lin, mix, osc, ring, s2, scrawl, sh, spline, type, W } from '../../../../bausatz/index.mjs';
import { capsule, GOLD, matter, other, oval, part, plank, robotS, SHELL, steam } from './signs.mjs';
import { sleeve } from './hook-parts.mjs';
import { fit } from './s4.mjs';
import { armsOf, around, INKED, shade, wall, WOODS } from './s6.mjs';

const LAMP = [300, -300];
const BACK = 640; // the far edge of the table
const FRONT = 846; // and the near one
export const PLATE24 = [660, 716, 372]; // where the plate comes to rest: x, y, radius
export const TAG = [1090, 236, 660]; // where the clip closes: x, y, width, 16 : 9
const plateX = (t, s) => kf(t, [[s.a - 0.5, 520], [s.w('meal') - 0.1, 520], [s.w('meal') + 0.45, PLATE24[0], s2]]);

function kitchen(ctx) {
  wall(ctx, 'the kitchen where it is judged', (x, y) => 0.12 + 0.72 * around(300, 120, 1050, 0.85)(x, y));
  // a window over the worktop, and the cupboards of someone we do not know
  part(ctx, plank(96, -40, 470, 470, 8), WOODS.white, LAMP, { edge: 0.03 });
  form(ctx, plank(126, -40, 410, 440), '#a9bcf0', sh(0, 400, 0, 0, '#fff0d2', 0.85), (c) => {
    for (const [x, y, r, colour] of [[180, 420, 96, '#8fb6b8'], [490, 420, 92, '#8fb6b8'], [330, 440, 120, '#7ea6b2']]) form(c, oval([x, y], r, r * 0.8), colour);
  });
  for (const line of [plank(324, -40, 14, 440), plank(126, 176, 410, 12)]) form(ctx, line, '#efe6f0');
  part(ctx, plank(76, 400, 510, 34, 5), WOODS.white, LAMP, { edge: 0.05 });
  for (const x of [820, 1210, 1600]) {
    part(ctx, plank(x, -40, 380, 226, 6), matter('#8d86cc', '#d3c6ea', '#5d56a4', '#fff0e0'), LAMP, { edge: 0.02, wrap: 0.5 });
    form(ctx, plank(x + 26, -40, 328, 196, 4), null, sh(0, 160, 0, -40, '#5a5296', 0.28));
    part(ctx, plank(x + 164, 126, 52, 12, 5), GOLD, LAMP, { edge: 0.1 });
  }
}
function table(ctx) {
  part(ctx, plank(-60, BACK, W + 120, FRONT - BACK), WOODS.pale, [500, 300], { edge: 0, wrap: 0.8, dark: 0.4 });
  for (const y of [686, 744, 802]) form(ctx, plank(-60, y, W + 120, 3), 'rgba(140,96,110,.32)');
  form(ctx, plank(-60, BACK, W + 120, 5), '#fff3dc');
  form(ctx, plank(-60, FRONT, W + 120, 44), '#a97a72', sh(300, 0, 1700, 0, '#e2b48e', 0.7));
  form(ctx, plank(-60, FRONT + 44, W + 120, H), '#6d64a8', sh(200, FRONT, 1500, H + 60, '#9b8cc6', 0.8), sh(0, FRONT + 44, 0, FRONT + 120, '#4b4590', 0.6));
}
const SLEEVE = armsOf(other(4));
/** The hand with the pen. Its tip is at `tip` */
function writer(ctx, tip, away) {
  const at = [tip[0] + 260 * away, tip[1] + 420 * away];
  const back = [at[0] + 96, at[1] - 92];
  const wrist = [at[0] + 150, at[1] + 40];
  part(ctx, capsule([at[0] + 10, at[1] - 9], back, 7, 9), INKED, LAMP, { edge: 0.12 });
  form(ctx, [[at[0], at[1]], [at[0] + 6, at[1] - 16], [at[0] + 17, at[1] - 6]], '#171a4c');
  sleeve(ctx, [wrist[0] + 470, 1330], wrist, { who: SLEEVE, wide: [112, 66], size: 1.02, bend: 1, long: [400, 420], pose: 'pinch', flip: true, turn: 0.62, lamp: LAMP });
}
/** served(ctx, x, y, r, flat, lamp) draws the plate with the meal */
export const testTable = (served) => function tagged(ctx, t, s) {
  kitchen(ctx);
  // the robot behind the table: pushes the plate forward, then waits for the verdict
  const x = plateX(t, s);
  const go = lin(s.w('meal') + 0.5, s.w('meal') + 0.95, t);
  const verdict = s2(lin(s.w('product') + 0.2, s.w('product') + 0.6, t));
  const eager = s2(lin(s.w('test') - 0.2, s.w('test') + 0.2, t));
  const body = [250, 1196, 1130];
  const wrist = [mix(x - 330, 330, s2(go)), mix(PLATE24[1] - 44, 690, s2(go))];
  const near = [((wrist[0] - body[0]) * 1000) / body[2], ((wrist[1] - body[1]) * 1000) / body[2]];
  robotS(ctx, ...body, { who: SHELL.day, lamp: LAMP, bow: 0.1 + 0.07 * lin(s.w('meal') - 0.2, s.w('meal') + 0.4, t) * (1 - go) + 0.05 * verdict, nod: 0.1 - 0.16 * eager + 0.3 * verdict, mind: 0.6, far: { to: [near[0] + 24, near[1] - 8], pose: 'rest' } });
  table(ctx);
  // the card with the verdict
  const [cx, cy, w] = TAG;
  const h = (w * 9) / 16;
  const knock = ring(t - s.w('not') - 0.02, 3, 6);
  shade(ctx, [[cx - 40, cy + h + 70], [cx + w - 30, cy + h + 70], [cx + w + 70, cy + h + 112], [cx - 150, cy + h + 112]], 0.4);
  form(ctx, [[cx + 40, cy + h - 10], [cx + w - 40, cy + h - 10], [cx + w - 10, cy + h + 88], [cx + 10, cy + h + 88]], '#8f82bb');
  ctx.save();
  ctx.translate(cx + w / 2, cy + h + 88);
  ctx.rotate(0.006 * knock);
  ctx.translate(-cx - w / 2, -cy - h - 88);
  part(ctx, plank(cx, cy, w, h, 14), matter('#f3e7d8', '#fffdf4', '#c3b0d4', '#ffffff'), LAMP, { edge: 0.015, wrap: 0.5 });
  part(ctx, plank(cx - 6, cy + h - 2, w + 12, 26, 6), WOODS.oak, LAMP, { edge: 0.1 });
  const size = fit(ctx, 'PRODUCT', 470);
  const strike = s2(lin(s.w('not') + 0.02, s.w('product') + 0.02, t));
  const base = cy + 136;
  type(ctx, 'PRODUCT', cx + 62, base, { size, color: strike > 0.6 ? '#9a92c0' : '#3d3a86' });
  const [from, to] = [cx + 40, cx + 62 + 494];
  if (strike > 0) form(ctx, limb(spline([[from, base - 26], [mix(from, to, strike * 0.4), base - 42], [mix(from, to, strike * 0.75), base - 34], [mix(from, to, strike), base - 52]], 18), [6, 10, 9, 5]), '#c0601f');
  const wrote = lin(s.w('test') - 0.22, s.w('test') + 0.5, t);
  const ink = scrawl(ctx, 'test', cx + 190, cy + 312, 92, { u: wrote, color: '#c0601f', lw: 0.17 });
  ctx.restore();
  // the plate, tied to the card
  const plate = [x, PLATE24[1], PLATE24[2]];
  const hang = 30 + 6 * osc(t, 0.6, 0);
  form(ctx, limb(spline([[x + 330, PLATE24[1] - 40], [(x + 330 + cx) / 2, PLATE24[1] + hang], [cx + 30, cy + h - 30]], 20), [4, 4, 4]), INKED.ground);
  part(ctx, oval([cx + 30, cy + h - 34], 15), GOLD, LAMP, { edge: 0.1 });
  served(ctx, ...plate, 0.27, LAMP);
  steam(ctx, x - 30, PLATE24[1] - 86, 230, t, { strength: 0.75, colour: '#ffffff', strands: 3 });
  // the writer: first the word, then the line through the other one
  const lift = s2(lin(s.w('test') + 0.5, s.w('not') + 0.02, t));
  const tip = [mix(mix(ink[0], from, lift), to, strike), mix(ink[1], base - 26, lift) - 26 * strike];
  const away = 1 - s2(lin(s.w('was') - 0.35, s.w('test') - 0.2, t)) + s2(lin(s.w('product') + 0.2, s.w('product') + 0.7, t)) * 0.7;
  if (away < 1) writer(ctx, tip, away);
};
