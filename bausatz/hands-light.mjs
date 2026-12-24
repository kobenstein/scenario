// Light on hands. Same grain as sh() of the kit, drawn from ready pictures instead of a pattern: a third of the time, and a hand has sixty of these edges.
import { canvas, lin } from './base.mjs';
import { add, unitOf } from './hands-bones.mjs';
import { freeze, sh, unit, withUnit } from './light.mjs';
import { s2 } from './time.mjs';

/** The direction of (x, y) in the picture, length 1, or [0, 0] for something that points straight at us */
export const flat = ([x, y]) => {
  const length = Math.hypot(x, y);
  return length > 1e-6 ? [x / length, y / length] : [0, 0];
};
/** 0 below `from`, 1 above `to`, soft in between */
export const rise = (from, to, value) => s2(lin(from, to, value));

const LENGTHS = [48, 96, 192, 384, 768];
const TILE = 1024;
const KEPT = 90; // pictures of up to 3 MB
const strips = new Map();
/** One colour that breaks up into stipple from left to right */
function strip(colour, length) {
  const key = `${colour} ${length}`;
  let picture = strips.get(key);
  if (picture) {
    strips.delete(key); // back in at the young end
  } else {
    const [made, ctx] = canvas(length, TILE);
    withUnit(1 / unit(), () => sh(0, 0, length, 0, colour)(ctx));
    picture = freeze(made);
    if (strips.size >= KEPT) strips.delete(strips.keys().next().value);
  }
  strips.set(key, picture);
  return picture;
}

/** A shading step for form(), used like sh(): full colour at (x0, y0) and everything behind it, gone in grain at (x1, y1). reach = how far it goes to both sides, in units */
export const fall = (x0, y0, x1, y1, colour, alpha = 1, reach = 330) => (ctx) => {
  if (alpha <= 0.01) return;
  const px = unit();
  const length = Math.hypot(x1 - x0, y1 - y0) || 1;
  const width = LENGTHS.find((candidate) => candidate >= length * px * 0.8) ?? 768;
  const picture = strip(colour, width);
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.translate(x0, y0);
  ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.fillStyle = colour;
  ctx.fillRect(-4 * reach, -reach, 4 * reach + (0.6 * alpha ** 3) / px, 2 * reach);
  const tiles = Math.ceil((reach * px) / TILE - 0.5); // on both sides of the one in the middle
  for (let i = -tiles; i <= tiles; i++) { // a little over each other, or a seam shows
    const [from, to] = [Math.max((i - 0.5) * TILE, -reach * px), Math.min((i + 0.5) * TILE, reach * px)];
    if (to > from) ctx.drawImage(picture, 0, from - (i - 0.5) * TILE, width, to - from, 0, from / px, length, (to - from + 0.6 * alpha ** 3) / px);
  }
  ctx.restore();
};

/** The lamps from the four edges of the picture, 0..1 each. key = where most of the light comes from, side = the same in the picture */
export function lampsFrom({ l = 0, r = 0, top = 0, under = 0 }) {
  const lamps = [[-0.8, -0.42, l], [0.8, -0.42, r], [0, -0.9, top], [0, 0.9, under]]
    .filter(([, , strength]) => strength > 0)
    .map(([x, y, strength]) => ({ to: unitOf([x, y, 0.42]), strength }));
  const key = unitOf(lamps.reduce((sum, { to, strength }) => add(sum, to, strength), [0, 0, 1e-3]));
  return { lamps, key, side: flat(key), bright: Math.max(0, ...lamps.map(({ strength }) => strength)) };
}
