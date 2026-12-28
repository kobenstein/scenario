// Places with depth and one low sun: a lens over a table or a bench, a window whose panes fall onto it, and shadows with the shape of the things that throw them. For rows 2.18 to 2.20.
//   const see = lens({ hy: 330, high: 34, f: 1400 });   see(X, Y, Z) → [x, y, px per unit]     X right, Y up from the table, Z away from the lens
//   const sun = { cx: 0.6, cz: 3 };                     one unit of height throws a shadow cx to the right and cz towards us
import { form } from '../../../../bausatz/index.mjs';
import { girth } from './s2a_bottle.mjs';

const NEAREST = 5;
export const lens = ({ hy, high, f, vx = 960, back = 0 }) => (X, Y, Z) => {
  const k = f / Math.max(NEAREST, Z + back);
  return [vx + X * k, hy + (high - Y) * k, k];
};
/** Where the light that passes (X, Y, Z) lands on the table */
export const lands = (see, { cx, cz }, X, Y, Z) => see(X + cx * Y, 0, Z - cz * Y);

/** The panes of a window as a path on the table. panes = [[X0, Y0, X1, Y1], …] in a wall at distance Z */
export const panesOn = (see, sun, panes, Z) => (c) => panes.forEach(([x0, y0, x1, y1]) => {
  [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](...lands(see, sun, x, y, Z).slice(0, 2)));
  c.closePath();
});
/** Shadow of an outline [[x, y], …] that stands upright at (X, Z), its x from its middle, its y from the table */
export const cast = (see, sun, X, Z, outline) => outline.map(([x, y]) => lands(see, sun, X + x, y, Z).slice(0, 2));
export const bottleOutline = (h, to = 1) => {
  const list = Array.from({ length: 25 }, (_, i) => (i / 24) * to);
  return [...list.map((v) => [-girth(v) * h, v * h]), ...list.toReversed().map((v) => [girth(v) * h, v * h])];
};
export const ballOutline = (r) => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 6.2832; return [r * Math.sin(a), r - r * Math.cos(a)]; });

/** Grain of a wooden surface: long thin lines that run into the depth. lines = [[X, from Z, to Z], …] */
export const planks = (ctx, see, lines, colour, thick = 0.12) => lines.forEach(([X, from, to]) => {
  const [a, b] = [see(X, 0, from), see(X, 0, to)];
  form(ctx, [[a[0] - thick * a[2], a[1]], [a[0] + thick * a[2], a[1]], [b[0] + thick * b[2], b[1]], [b[0] - thick * b[2], b[1]]], colour);
});
