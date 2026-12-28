// What the pictures of part 1a (1.01 to 1.34) share: stills, floors seen at an angle, dust, light that falls through openings. The things themselves live in one file per place, lib/s1a_*.mjs.
// numbers and keepsakes for the other parts stand in lib/s1a_numbers.mjs, the stage of clip C1 in lib/s1a_deep.mjs. Both are passed on here.
import {
  canvas, clamp, form, freeze, H, halo, lin, memo, mix, mixHex, plate, prng, rgba, scaled, sh, W,
} from '../../../../bausatz/index.mjs';
import { way as bareWay } from './s2a_parts.mjs';

export { ALL, arm, box, contact, dim, eye, hull, swing, turnBy } from './s2a_parts.mjs';
export { stageC1 } from './s1a_deep.mjs';
export { keepsakes, numbers } from './s1a_numbers.mjs';

// ── stills ──
const PAGES = Array.from({ length: 3 }, () => canvas());
/** A whole picture that is cut into pieces or drawn many times in one frame. Valid until the same number is used again */
export function still(i, draw) {
  const [picture, ctx] = PAGES[i];
  ctx.reset();
  draw(ctx);
  return freeze(picture);
}
const EDGE = [canvas()];
const SHADES = Array.from({ length: 8 }, () => canvas()); // a page must not be painted again before the picture is finished, so they take turns
const sheet = (pages, turn = 0) => (ctx, a, draw, op = 'source-over') => { // the picture as one sheet, so that its layers do not shine through one another
  const [picture, page] = pages[turn++ % pages.length];
  page.reset();
  draw(page);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = op;
  ctx.drawImage(freeze(picture), 0, 0);
  ctx.restore();
};
const laidOver = sheet(EDGE);
/** Shadows made of several forms, or anything else that is to be seen through as one: draw(c) paints them opaque, a is how much of them arrives. At most eight in one picture */
export const oneSheet = sheet(SHADES);
/**
 * A way into the next shot: draw(ctx, u, { before, after, t, s, start, end }), start and end are the seconds at which it leaves and lands.
 * Its first and its last `soft` seconds blend out of the old picture and into the new one: small things that only one of the two has do not pop
 */
export const way = (lead, dur, draw, soft = 0.13) => bareWay(lead, dur, (ctx, u, how) => {
  draw(ctx, u, how);
  const [first, last] = [1 - lin(0, soft / dur, u), lin(1 - soft / dur, 1, u)];
  if (first > 0 && u > 0) laidOver(ctx, first, how.before);
  if (last > 0 && u < 1) laidOver(ctx, last, how.after);
});
/** The picture `s` times as large, with its point `from` at `to` on the screen */
export function placed(ctx, picture, s, from, to, turn = 0) {
  ctx.save();
  ctx.translate(...to);
  if (turn) ctx.rotate(turn);
  ctx.scale(s, s);
  ctx.drawImage(picture, -from[0], -from[1]);
  ctx.restore();
}

// ── floors ──
/** Draws flat on a floor or a table: see = eye().see, [X, Z] the spot, units of the world. The drawing lies there with x to the right and y towards us, `per` of its units are one of the world */
export function onFloor(ctx, see, [X, Z], per, draw, turn = 0, high = 0) {
  const step = 0.02;
  const [o, a, b] = [see([X, high, Z]), see([X + step, high, Z]), see([X, high, Z + step])];
  const k = step * per;
  ctx.save();
  ctx.transform((a[0] - o[0]) / k, (a[1] - o[1]) / k, (b[0] - o[0]) / k, (b[1] - o[1]) / k, o[0], o[1]);
  scaled(ctx, 0, 0, 1, draw, turn);
  ctx.restore();
}

// ── air ──
/**
 * Dust that drifts: count grains out of a box [x, y, w, h], each lives `life` seconds and flies [dx, dy] px meanwhile, with a sway of `sway` px.
 * on(born) 0..1 = how much dust was let out at that second · size [small, large] · colour
 */
export function dust(ctx, t, { seed = 1, count = 60, from: [x, y, w, h], fly: [dx, dy], life = 2.4, sway = 30, size = [2, 7], colour = '#e8c987', a = 0.8, on = () => 1, swell = 1.6 }) {
  const random = prng(seed * 7919 + 13);
  for (let i = 0; i < count; i++) {
    const [px, py, offset, r, wave, fast] = Array.from({ length: 6 }, random);
    const age = (((t / life + offset) % 1) + 1) % 1;
    const strength = on(t - age * life) * Math.sin(Math.PI * age) ** 0.7;
    if (strength < 0.02) continue;
    const reach = mix(0.6, 1.3, fast) * (1 - (1 - age) ** 1.7);
    const radius = mix(size[0], size[1], r ** 2) * mix(0.7, swell, age);
    ctx.save();
    ctx.globalAlpha *= a * strength;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x + px * w + dx * reach + sway * Math.sin(wave * 6.3 + age * 4 + t * 0.6), y + py * h + dy * reach + 0.4 * sway * Math.cos(wave * 9 + age * 3), radius, 0, 6.2832);
    ctx.fill();
    ctx.restore();
  }
}
/** Slow puffs of the same dust, soft as breath */
export function puffs(ctx, t, { seed = 1, count = 9, from: [x, y, w, h], fly: [dx, dy], life = 3, size = [60, 150], colour = '#f0c66a', a = 0.35, on = () => 1, op = 'screen' }) {
  const random = prng(seed * 6131 + 5);
  for (let i = 0; i < count; i++) {
    const [px, py, offset, r, wave] = Array.from({ length: 5 }, random);
    const age = (((t / life + offset) % 1) + 1) % 1;
    const strength = on(t - age * life) * Math.sin(Math.PI * age);
    if (strength < 0.02) continue;
    halo(ctx, x + px * w + dx * age + 26 * Math.sin(wave * 6.3 + age * 4), y + py * h + dy * age, mix(size[0], size[1], r) * mix(0.5, 1.4, age), colour, Math.round(a * strength * 50) / 50, { grain: 0.7, op });
  }
}

// ── light ──
/** The shadow of a tree in the wind: all its leaves are one form, so none of them is darker than the others. area = [x, y, w, h], flat = how much the ground presses them together */
export function foliage(ctx, t, { area: [x, y, w, h], count = 40, size = [40, 90], colour = '#2a1f48', a = 0.3, seed = 1, sway = 1, flat = 0.5 }) {
  if (a <= 0.01) return;
  const random = prng(seed * 977 + 3);
  form(ctx, (c) => {
    for (let i = 0; i < count; i++) {
      const [px, py, turn, r, phase] = Array.from({ length: 5 }, random);
      const gust = Math.sin(t * 1.35 + px * 3) + 0.45 * Math.sin(t * 2.9 + phase * 6.3);
      const angle = turn * 3.1 + 0.4 * sway * gust;
      const long = mix(size[0], size[1], r);
      const [cx, cy] = [x + px * w + 34 * sway * gust, y + py * h + 12 * sway * Math.sin(t * 1.9 + phase * 6.3)];
      const at = (u, v) => [cx + long * (u * Math.cos(angle) - v * Math.sin(angle)), cy + long * flat * (u * Math.sin(angle) + v * Math.cos(angle))];
      const points = [at(-1, 0), at(-0.3, -0.4), at(1, 0), at(-0.3, 0.4)];
      c.moveTo(...points[0]);
      c.quadraticCurveTo(...points[1], ...points[2]);
      c.quadraticCurveTo(...points[3], ...points[0]);
      c.closePath();
    }
  }, rgba(colour, a));
}
const DUSK = () => memo('1a dusk', () => plate(W * 1.6, H * 1.6, (x, y) => { // white in the middle, a violet evening towards the edges
  const r = Math.hypot((x - W * 0.8) / (W * 0.62), (y - H * 0.8) / (H * 0.66));
  return clamp(1.12 - 0.62 * r ** 1.5);
}, [[0, '#2f2650'], [0.45, '#6f6390'], [0.8, '#c9bdd2'], [1, '#fff6ea']], { grain: 0.2, step: 8, seed: 12 }));
/** Lets the light of a picture fall on one place and takes it from the rest. a 0..1, x, y = the place */
export function dusk(ctx, [a, x = 960, y = 520]) {
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(DUSK(), clamp(x, 420, 1500) - W * 0.8, clamp(y, 260, 820) - H * 0.8, W * 1.6, H * 1.6);
  ctx.restore();
}
/** Time goes by: day and night run across the picture, one after the other. phase = how many of them have passed, a = how dark a night is, wide = px from one day to the next */
export function daysPass(ctx, phase, a, { lean = 0.42, wide = 2300, dark = '#3a3168' } = {}) {
  if (a <= 0.01) return;
  const [dx, dy] = [Math.cos(lean), Math.sin(lean)];
  const from = ((phase % 1) - 1) * wide;
  const rounds = 3;
  const light = ctx.createLinearGradient(from * dx, from * dy, (from + rounds * wide) * dx, (from + rounds * wide) * dy);
  for (let i = 0; i < rounds; i++) for (const [at, night] of [[0, 0], [0.3, 0], [0.4, 0.5], [0.52, 1], [0.76, 1], [0.88, 0.5], [1, 0]]) light.addColorStop((i + at) / rounds, mixHex('#ffffff', dark, night));
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = light;
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.restore();
}
/** Light that falls through an opening: a polygon, brightest at its source and gone in grain at its end. from, to = points on the axis of the light */
export const shaft = (ctx, points, from, to, colour, a = 0.5) => {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, points, null, sh(...from, ...to, colour, a, 1.1));
  ctx.restore();
};
