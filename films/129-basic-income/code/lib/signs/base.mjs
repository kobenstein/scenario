// Ground for all signs of film 129: cached drawings at the right density, a perspective floor for flat pictures, the colours they share.
import { art, clamp, mix, prng, rgba, unit } from './kit.mjs';

/** Colours of the things in this film, on top of the palette P of the kit. Three tones each: base, lit, shadow. */
export const TONE = {
  paper: ['#ead9b4', '#fff6dc', '#a88a72'],
  plank: ['#d79f38', '#fbdc84', '#8a5422'],
  thread: '#f2c65a',
  earth: ['#3b2d5c', '#c9874a', '#120f33'],
  board: ['#6b4327', '#b97a42', '#331d1d'],
  steel: ['#8f9ac6', '#e6ecff', '#39427a'],
  brass: ['#c4892f', '#ffe39a', '#5a3517'],
  curtain: ['#33478f', '#6f8bdc', '#131d55'],
  enamel: ['#dfe4ee', '#ffffff', '#7f88b8'],
  pen: '#2b46a8',
  print: '#4a3b52',
};

/** Pictures are painted at one of these densities, never in between: so the grain of a thing does not depend on the frame that draws it first. */
const DENSITIES = [0.25, 0.5, 1, 1.5, 2, 3];
/** The density for a thing that is drawn `size` screen px per unit right now */
export const densityFor = (size) => DENSITIES.find((step) => step >= size * unit() * 0.92) ?? 3;

/**
 * A cached drawing put down as a picture: stamp(ctx, key, width, height, draw, x, y, size). draw(c) paints in its own units, top left at 0/0, once per density.
 * den: fixed density, for a thing the camera zooms at (take the largest it gets), otherwise the grain changes on the way.
 */
export function stamp(ctx, key, width, height, draw, x = 0, y = 0, size = 1, den = densityFor(size)) {
  ctx.drawImage(art(`129 ${key} ${den}`, width, height, draw, den), x, y, width * size, height * size);
}

/** Runs draw with the origin at x, y, turned and scaled, without telling the kit about the scale. For stamps and flat fills. */
export function placed(ctx, x, y, size, rot, draw) {
  ctx.save();
  ctx.translate(x, y);
  if (rot) ctx.rotate(rot);
  if (size !== 1) ctx.scale(size, size);
  draw(ctx);
  ctx.restore();
}

/** Night round a pool of light: darkens everything drawn so far with growing distance from x, y, fully at r. So a large sheet of paper is not the brightest thing of the film. a = how dark */
export function dusk(ctx, x, y, r, a = 0.8) {
  const dark = ctx.createRadialGradient(x, y, r * 0.14, x, y, r);
  for (const [at, share] of [[0, 0], [0.22, 0.3], [0.58, 0.75], [1, 1]]) dark.addColorStop(at, rgba('#2b1c5a', a * share));
  ctx.save();
  ctx.fillStyle = dark;
  ctx.fillRect(x - 3000, y - 3000, 6000, 6000);
  ctx.restore();
}

/** Repeatable chance: `count` numbers 0..1 for a seed */
export function chances(seed, count) {
  const random = prng(seed * 7919 + 13);
  random();
  return Array.from({ length: count }, random);
}

/**
 * Lays a flat picture on the floor of a stage in true perspective: lay(ctx, S, picture, { x, z, w, d }). x = its middle, z = its near edge, w × d metres, its lower edge towards us.
 * lift(v) metres above the floor at 0 (near) … 1 (far), shift(v) metres to the right: so paper can run in waves. from, to = only this part of the depth. step = screen px per slice
 */
export function lay(ctx, S, picture, { x = 0, z = 0, w = 4, d = 6, lift = null, shift = null, from = 0, to = 1, step = 2 } = {}) {
  const near = Math.max(z + from * d, 0.3 - S.d);
  const far = z + to * d;
  if (far <= near) return;
  const top = S.Y(0, far);
  const bottom = Math.min(1140, S.Y(0, near));
  const depthAt = (y) => (S.h * S.f) / Math.max(0.5, y - S.yh) - S.d;
  const slices = Math.max(1, Math.ceil((bottom - top) / step));
  const high = (bottom - top) / slices;
  for (let i = 0; i < slices; i++) {
    const y0 = top + i * high;
    const v0 = clamp((depthAt(y0) - z) / d);
    const v1 = clamp((depthAt(y0 + high) - z) / d);
    const v = (v0 + v1) / 2;
    const Z = z + v * d;
    const k = S.k(Z);
    const left = S.X(x + (shift?.(v) ?? 0) - w / 2, Z);
    const sy = (1 - v0) * picture.height;
    const sh = Math.max(0.5, (v0 - v1) * picture.height);
    // paper that rises stretches the slice, so no gap opens between it and the next
    const [up0, up1] = lift ? [lift(v0) * S.k(z + v0 * d), lift(v1) * S.k(z + v1 * d)] : [0, 0];
    const [y1, y2] = [y0 - up0, y0 + high - up1];
    if (y2 <= y1) continue; // it leans away from us
    ctx.drawImage(picture, 0, clamp(sy, 0, picture.height - 0.5), picture.width, Math.min(sh, picture.height - sy), left, y1, w * k, y2 - y1 + 0.8);
  }
}

/** A jagged line between two points: `bite` px deep, for torn paper and broken planks */
export function jagged([x0, y0], [x1, y1], bite, seed = 1, count = 14) {
  const random = chances(seed, count + 1);
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const [nx, ny] = [-(y1 - y0) / length, (x1 - x0) / length];
  return random.map((value, i) => {
    const u = i / count;
    const off = i === 0 || i === count ? 0 : (value - 0.5) * 2 * bite * (i % 2 ? 1 : -1);
    return [mix(x0, x1, u) + nx * off, mix(y0, y1, u) + ny * off];
  });
}
