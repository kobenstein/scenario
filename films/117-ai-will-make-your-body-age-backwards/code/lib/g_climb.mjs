// S.70 to the end, the figure: you on stairs. you() walks on level ground only, so here two own legs reach from the hip to wherever each foot stands, and the coat lies over the raised thigh.
import { blob, form, limb, LOOK, mix, s2, clamp } from '../../../../bausatz/index.mjs';
import { smooth, suitcase } from './g_kit.mjs';
import { body, fade, you } from './signs.mjs';
import { joint } from '../../../../bausatz/person-parts.mjs';

const [, LEGLIT, LEGDARK] = LOOK.yellow.legs;
/** One leg from the hip to the ankle of a foot at (x, y), k = px of a unit. roll turns the shoe, far = the leg behind */
function leg(c, hip, [x, y, roll = 0], k, far) {
  const ankle = [x - 6 * k + Math.sin(roll) * 30 * k, y - 46 * k - Math.max(0, roll) * 12 * k];
  const knee = joint(hip, ankle, 230 * k, 219 * k, 1);
  const shape = smooth(limb([hip, knee, ankle], [62 * k, 47 * k, 31 * k], 16));
  form(c, shape, far ? LEGDARK : LOOK.yellow.legs[0], fade(knee[0] + 60 * k, knee[1] - 40 * k, knee[0] - 10 * k, knee[1] + 40 * k, LEGLIT, far ? 0.35 : 0.65), fade(ankle[0] - 45 * k, 0, ankle[0] - 5 * k, 0, LEGDARK, 0.6));
  c.save();
  c.translate(x, y);
  c.rotate(roll);
  c.scale(k, k);
  c.translate(0, -44);
  form(c, (q) => blob(q, [[-25, 0], [24, 0], [62, 24], [84, 34], [84, 46], [-40, 46], [-42, 30]]), LOOK.yellow.shoe, fade(88, 20, 40, 34, LOOK.yellow.coat[1], 0.45));
  c.restore();
  return knee;
}
/**
 * climber(ctx, options): h = your upright height in px, hip = [x, y], near and far = the feet [x, y, roll], stoop, lean, look and nod as in you(),
 * hand = [forward, up] of the hand with the suitcase in body units from the hip, other = the free hand [forward, up], carry = { rot, h } the suitcase in it, null = empty
 */
export function climber(ctx, t, { h, hip, near, far, stoop = 0.1, lean = 0, nod = 0.1, hand, other = [-70, 40], carry = null, front = 1 }) {
  const k = h / 1000;
  const ground = hip[1] + 500 * k;
  leg(ctx, [hip[0] + 4 * k, hip[1]], far, k, true);
  const raised = near[1] < far[1] - 12 * k; // the near thigh is the one that is lifted
  if (!raised) leg(ctx, hip, near, k, false);
  if (carry && front < 0.5) suitcase(ctx, ...carryAt(hip, hand, carry, k), carry.h, { rot: carry.rot, handle: 0, lit: 0.7 });
  ctx.save();
  ctx.beginPath();
  ctx.rect(hip[0] - 900 * k, hip[1] - 900 * k, 1800 * k, (900 + 222) * k);
  ctx.clip();
  you(ctx, hip[0] + 24 * stoop * k * 0.8 - lean * 0.4 * k, ground - 14 * stoop * k, h, { t, yaw: 1, age: 60, stoop, lean, nod, arms: { r: [other[0], -120, 500 + other[1]], l: [hand[0], 60, 500 + hand[1]] }, wind: 0.05, l: 0.3, r: 1, top: 0.7, shade: 0.55 });
  ctx.restore();
  if (raised) { // the raised leg lies in front, the coat over its thigh
    const knee = leg(ctx, hip, near, k, false);
    const up = clamp((hip[1] + 250 * k - knee[1]) / (180 * k));
    const [dx, dy] = [knee[0] - hip[0], knee[1] - hip[1]];
    const cloth = smooth([[hip[0] - 96 * k, hip[1] - 70 * k], [hip[0] + 40 * k, hip[1] - 96 * k], [hip[0] + dx * 0.62 + 30 * k, hip[1] + dy * 0.62 - 66 * k], [hip[0] + dx * 0.88 + 34 * k, hip[1] + dy * 0.88 - 34 * k], [hip[0] + dx * 0.8, hip[1] + dy * 0.8 + 62 * k], [hip[0] + dx * 0.3, hip[1] + dy * 0.3 + mix(210, 120, up) * k], [hip[0] - 110 * k, hip[1] + 214 * k], [hip[0] - 118 * k, hip[1] + 60 * k]]);
    const [coat, lit, dark] = LOOK.yellow.coat;
    body(ctx, cloth, coat, fade(knee[0] + 40 * k, knee[1] - 60 * k, hip[0] - 20 * k, hip[1] + 90 * k, lit, 0.75), fade(hip[0] - 60 * k, hip[1] + 230 * k, hip[0] + 10 * k, hip[1] + 40 * k, dark, 0.75));
  }
  if (carry && front >= 0.5) suitcase(ctx, ...carryAt(hip, hand, carry, k), carry.h, { rot: carry.rot, handle: 0, lit: 0.7 });
}
/** Middle of the lower edge of the suitcase whose grip lies in the hand */
function carryAt(hip, [f, u], { rot, h }, k) {
  const [gx, gy] = [hip[0] + f * k, hip[1] - u * k];
  const down = h * 0.99;
  return [gx - down * Math.sin(rot), gy + down * Math.cos(rot)];
}
/** From one state of numbers to the next: like kf(), but for lists. keys = [[time, [numbers …]], …] */
export function posesAt(t, keys) {
  const next = keys.findIndex(([at]) => t < at);
  if (next === 0) return keys[0][1];
  if (next < 0) return keys.at(-1)[1];
  const u = s2((t - keys[next - 1][0]) / (keys[next][0] - keys[next - 1][0]));
  return keys[next][1].map((value, i) => mix(keys[next - 1][1][i], value, u));
}
