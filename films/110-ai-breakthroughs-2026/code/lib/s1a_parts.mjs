// What the pictures of part 1a (1.01 to 1.34) share: stills, floors seen at an angle, dust, light that falls through openings. The things themselves live in one file per place, lib/s1a_*.mjs.
// numbers and keepsakes for the other parts stand in lib/s1a_numbers.mjs, the stage of clip C1 in lib/s1a_deep.mjs. Both are passed on here.
import {
  canvas, form, freeze, halo, lin, mix, prng, scaled, sh,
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
/** Light that falls through an opening: a polygon, brightest at its source and gone in grain at its end. from, to = points on the axis of the light */
export const shaft = (ctx, points, from, to, colour, a = 0.5) => {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, points, null, sh(...from, ...to, colour, a, 1.1));
  ctx.restore();
};
