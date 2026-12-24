// What the rooms of the hook are built from: light that falls off in grain, tiles, boards, windows at night. Everything here is large and calm, the things that act stand in front of it.
import { clamp, form, H, halo, memo, mix, mixHex, orb, P, plate, prng, sh, trace, W } from '../../../../bausatz/index.mjs';
import { matter, oval, part, plank } from './matter.mjs';

const SPARE = 90; // px that a full plate reaches over the edge of the picture, so that it may move a little
/** Brightness round a spot, 1 in the middle, 0 at the radii */
export const around = (x, y, rx, ry = rx, power = 1) => (px, py) => clamp(1 - Math.hypot((px - x) / rx, (py - y) / ry)) ** power;

/** A graded picture that fills the frame: value(x, y) 0..1 in px of the frame, stops as in plate(). Painted once per key. dx, dy move it, at most 90 px */
export function backdrop(ctx, key, value, stops, { grain = 0.24, dx = 0, dy = 0, step = 6, op = 'source-over', a = 1, seed = 0 } = {}) {
  if (a <= 0) return;
  const picture = memo(`hook ${key}`, () => plate(W + 2 * SPARE, H + 2 * SPARE, (x, y) => value(x - SPARE, y - SPARE), stops, { grain, step, seed }));
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.globalAlpha *= a;
  ctx.drawImage(picture, -SPARE + dx, -SPARE + dy);
  ctx.restore();
}
/** Darkness that leaves free what value(x, y) lights. strong = how dark it gets */
export const gloom = (ctx, key, value, { colour = P.ink, strong = 0.92, ...options } = {}) => backdrop(ctx, `gloom ${key}`, value, [[0, colour, strong], [1, colour, 0]], options);
