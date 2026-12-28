// What the pictures of part 1b (1.35 to 1.63) share: stills, ways, the light over a picture, drawings that lie on something, stitches. The things live in one file per place, lib/s1b_*.mjs.
// The files of part 1b take these from here. Other parts take lib/s1b_parts.mjs, which also hands on the numbers: the numbers are made of these pictures, so they cannot stand in one file with their tools.
import {
  canvas, clamp, form, freeze, lin, mix, prng, scaled, sh, trace, W, H,
} from '../../../../bausatz/index.mjs';

export { arm, box, contact, dim, hull, swing, turnBy } from './s2a_parts.mjs';
export { between, block, camera, laid, mid, shadowOn } from './s4a_parts.mjs';

export const ALL = [[-80, -80], [W + 80, -80], [W + 80, H + 80], [-80, H + 80]];

// ── stills ──
const PAGES = Array.from({ length: 4 }, () => canvas());
/** A whole picture that is cut into pieces or drawn many times in one frame. Valid until the same number is used again */
export function still(i, draw) {
  const [picture, ctx] = PAGES[i];
  ctx.reset();
  draw(ctx);
  return freeze(picture);
}
const [veil, veilCtx] = canvas();
/** A picture as one sheet over what is there, so that its layers do not shine through one another */
export function laidOver(ctx, a, draw) {
  if (a <= 0) return;
  veilCtx.reset();
  draw(veilCtx);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.drawImage(freeze(veil), 0, 0);
  ctx.restore();
}
/**
 * A way into the next shot, for out: draw(ctx, u, { before, after, t, s, next, start, end }). s belongs to the shot that ends, next to the one that begins.
 * Its first and last `soft` seconds blend out of the old picture and into the new one: small things that only one of the two has do not pop
 */
export const way = (lead, dur, draw, soft = 0.12) => (next) => ({
  k: 'fn', lead, dur,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    ctx.save();
    draw(ctx, u, { before, after, t, s, next: next.s, start: next.a - lead, end: next.a - lead + dur });
    ctx.restore();
    laidOver(ctx, 1 - lin(0, soft / dur, u), before);
    laidOver(ctx, lin(1 - soft / dur, 1, u), after);
  },
});
/** The picture `s` times as large, with its point `from` at `to` on the screen */
export function placed(ctx, draw, s, from, to, turn = 0) {
  scaled(ctx, to[0], to[1], s, (c) => { c.translate(-from[0], -from[1]); draw(c); }, turn);
}
/** Draws only inside a path (points or fn) */
export function inside(ctx, path, draw) {
  ctx.save();
  ctx.beginPath();
  if (Array.isArray(path)) trace(ctx, path); else path(ctx);
  ctx.clip();
  draw(ctx);
  ctx.restore();
}
/** From size a to size b so that it looks even */
export const grow = (a, b, u) => Math.exp(mix(Math.log(a), Math.log(b), u));

// ── light over a finished picture ──
/** Everything far from the lamp at [x, y] sinks into the dark colour `tone`: a = how deep, near = px that stay clear, far = px at which it is darkest. Laid over the whole picture, last */
export function lamp(ctx, x, y, { a = 0.6, tone = '#3a3470', near = 180, far = 1250, flat = 1, over = 100 } = {}) { // over = px beyond the edge: more if a way moves the picture and nothing else lies beside it
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.globalCompositeOperation = 'multiply';
  ctx.translate(x, y);
  ctx.scale(1, flat);
  const fall = ctx.createRadialGradient(0, 0, near, 0, 0, far);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(tone.slice(i, i + 2), 16));
  for (const [stop, share] of [[0, 0], [0.35, 0.4], [0.7, 0.84], [1, 1]]) fall.addColorStop(stop, `rgb(${[r, g, b].map((v) => Math.round(mix(255, v, share))).join(',')})`);
  ctx.fillStyle = fall;
  ctx.fillRect(-x - over, (-y - over) / flat, W + 2 * over, (H + 2 * over) / flat);
  ctx.restore();
}
/** Light that falls through an opening: a polygon, brightest at `from`, gone in grain at `to` */
export const shaft = (ctx, points, from, to, colour, a = 0.5, hardness = 1.1) => {
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  form(ctx, points, null, sh(...from, ...to, colour, a, hardness));
  ctx.restore();
};

// ── drawings that lie on something ──
/** A drawing on a flat piece of the room: origin and two vectors in metres for 1000 units to the right and 1000 units down */
export function flatOn(ctx, cam, [X, Y, Z], across, down, draw) {
  const step = 0.02; // the vectors are measured close to the origin, so perspective does not bend them
  const place = (v) => cam.put([X + v[0] * step, Y + v[1] * step, Z + v[2] * step]);
  const [o, a, b] = [cam.put([X, Y, Z]), place(across), place(down)];
  if (o[3] < 0.2) return;
  const k = 1000 * step;
  ctx.save();
  ctx.transform((a[0] - o[0]) / k, (a[1] - o[1]) / k, (b[0] - o[0]) / k, (b[1] - o[1]) / k, o[0], o[1]);
  draw(ctx);
  ctx.restore();
}

// ── small things ──
/** Hundreds of small forms of one colour. In heaps of 24, because one outline with a thousand parts takes the library a second */
export function inHeaps(ctx, list, colour, one) {
  for (let i = 0; i < list.length; i += 24) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (const part of list.slice(i, i + 24)) one(ctx, part);
    ctx.fill();
  }
}
/** Dust in the light: count grains out of the box [x, y, w, h], drifting by [dx, dy] px in `life` seconds */
export function motes(ctx, t, { seed = 1, count = 30, from: [x, y, w, h], fly: [dx, dy] = [30, -40], life = 6, size = [1.4, 3.6], colour = '#fff0cf', a = 0.6 }) {
  const random = prng(seed * 7919 + 13);
  ctx.save();
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < count; i++) {
    const [px, py, offset, r, wave] = Array.from({ length: 5 }, random);
    const age = (((t / life + offset) % 1) + 1) % 1;
    ctx.globalAlpha = base * a * Math.sin(Math.PI * age) * mix(0.4, 1, r);
    ctx.beginPath();
    ctx.arc(x + px * w + dx * age + 16 * Math.sin(wave * 6.3 + t * 0.7), y + py * h + dy * age, mix(size[0], size[1], r), 0, 6.2832);
    ctx.fill();
  }
  ctx.restore();
}
/** Turns running through a chain of seconds: how much of it lies behind t, smooth */
export const share = (from, to, t) => clamp((t - from) / (to - from));
