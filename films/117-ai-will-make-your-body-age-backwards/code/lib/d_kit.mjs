// Station D (4.22 to 5.23), what several of its pictures use: skies, moving light over people, and the small helpers of the neighbours.
import { art, H, memo, personF, plate, prng, W } from '../../../../bausatz/index.mjs';
import { near } from './c_kit.mjs';

export { box, boxPts, clipTo, dive, faded, HOME, near, on, paged, shot, through } from './c_kit.mjs';
export { between, blendOf, lineOf, smooth, way } from './e_kit.mjs';

export const TAU = 2 * Math.PI;
/** A sky or a wall for the whole page, 120 px larger on every side, lit from (x, y). Stops as in plate() */
export const sky = (key, x, y, reach, stops, { base = 0.1, flat = 0.75, seed = 4, grain = 0.32 } = {}) => memo(`d sky ${key}`, () => plate(W + 240, H + 240, (px, py) => base + (1 - base) * near(px - 120, py - 120, x, y, reach, flat, 1.35), stops, { grain, seed, step: 8 }));
export const laySky = (ctx, picture) => ctx.drawImage(picture, -120, -120);

/** The dawn of this station, dark to light */
export const DAWN = [[0, '#2c2a6a'], [0.28, '#6a4f94'], [0.52, '#c47f92'], [0.76, '#f5b483'], [1, '#fff0c4']];

/** A person painted once, seen from behind or in front, height = px it is painted at. tint = [colour, strength] laid over it. Draw it with putPerson() */
const personArt = (key, height, options, tint) => art(`d person ${key} ${height}`, height * 0.7, height * 1.12, (c) => {
  personF(c, height * 0.35, height * 1.06, height, options);
  if (!tint) return;
  c.save();
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = tint[1];
  c.fillStyle = tint[0];
  c.fillRect(0, 0, height, height * 1.2);
  c.restore();
});
const SIZES = [56, 150, 420];
/** (x, y) = its feet, h = px high */
export function putPerson(ctx, key, x, y, h, options, tint = null) {
  const height = SIZES.find((size) => size >= h * 0.9) ?? 620;
  const k = h / height;
  ctx.drawImage(personArt(key, height, options, tint), x - height * 0.35 * k, y - height * 1.06 * k, height * 0.7 * k, height * 1.12 * k);
}
/** Scattered numbers that stay the same: random01(seed) → [0..1, …] */
export const chance = (seed, count) => memo(`d chance ${seed} ${count}`, () => { const random = prng(seed); return Array.from({ length: count }, random); });
/** The helpers s of another shot, which starts with the row `first` and ends where the row `after` starts, for a transition that draws the next picture in a state of its own */
export const shotOf = (s, first, after) => ({ ...s, id: first, a: s.r(first), b: s.r(after), w: (phrase, nth) => s.T.G(phrase, nth, s.r(first) - 1.5) });
