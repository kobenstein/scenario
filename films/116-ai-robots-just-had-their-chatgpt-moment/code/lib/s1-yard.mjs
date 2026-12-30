// The place of 1.05 to 1.12: an evening kitchen with a barn door, the yard behind it with a plaster wall and an apple tree. All in metres, seen through eye().
import { clamp, even, form, H, halo, limb, lin, memo, mix, orb, P, plate, s2, scaled, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { matter, oval, part, plank } from './signs.mjs';
import { between } from './matter.mjs';
import { DUSK, seen, solid, solidIn } from './s1.mjs';

export const ROOM = { left: -2.6, right: 4.6, back: 2.3, front: -6, high: 3.1, door: [-2.3, 1.35, 2.5] }; // door = [z from, z to, height]
const HORIZON = 1000;
const sky = () => memo('yard sky', () => plate(W + 200, 1900, (x, y) => clamp(0.12 + 0.86 * (y / HORIZON) ** 2.1 + 0.1 * Math.exp(-(((x - 700) / 700) ** 2 + ((y - HORIZON) / 260) ** 2))), [[0, '#221a5a'], [0.35, '#4c3a86'], [0.62, '#9a5c92'], [0.84, '#e58a72'], [1, '#ffc98a']], { grain: 0.22 }));
/** Sky, far hills and the ground of the yard. S = eye() */
export function outside(ctx, S, { ground = '#3a2a62', near = '#1a1340' } = {}) {
  ctx.drawImage(sky(), -100, S.yh - HORIZON);
  const drift = S.rot * S.f;
  [[0.5, 34, '#8a5a8e', '#e8937e'], [0.9, 18, '#5c3f7c', '#b8688a']].forEach(([wide, high, colour, lit], i) => {
    const line = Array.from({ length: 60 }, (_, n) => { const x = -160 + n * 38; const a = (x + drift) / (300 * wide + 160) + i * 2; return [x, S.yh + 6 - high * (1.5 + Math.sin(a) + 0.5 * Math.sin(a * 2.3 + 1))]; });
    form(ctx, [...line, [2100, S.yh + 60], [-160, S.yh + 60]], colour, sh(960, S.yh - 80, 960, S.yh + 20, lit, 0.7));
  });
  form(ctx, plank(-160, S.yh, W + 320, 1500), ground, sh(960, S.yh, 960, S.yh + 260, '#c8786e', 0.62), sh(960, 1160, 960, S.yh + 260, near, 0.8));
}
/** The kitchen from the inside: back wall with stove, shelf and pans, left wall, the wall with the barn door through which the sun comes */
export function kitchen(ctx, S) {
  const { left, right, back, front, high, door } = ROOM;
  const [sx, sy] = S.to(right - 0.4, 1.2, back);
  const k = S.size(1, back);
  solid(ctx, S, [[left, 0, front], [right, 0, front], [right, 0, back], [left, 0, back]], '#2c2058', sh(...S.to(right, 0, -0.6), ...S.to(-0.6, 0, 1), '#c87862', 0.8));
  // the sun lies on the floor as a long tongue
  solid(ctx, S, [[right, 0.002, door[1] - 0.3], [right, 0.002, door[0] + 0.2], [-0.9, 0.002, 0.5], [-0.9, 0.002, 1.9]], null, sh(...S.to(right, 0, 0), ...S.to(-1.2, 0, 1.2), '#ffc37e', 0.8));
  solid(ctx, S, [[left, 0, back], [right, 0, back], [right, high, back], [left, high, back]], '#3a2a6c', sh(sx, sy, sx - 5 * k, sy - 1.3 * k, '#d98a6e', 0.9), sh(...S.to(0, high, back), ...S.to(0, high - 1.6, back), '#1a1244', 0.8));
  solid(ctx, S, [[left, 0, front], [left, 0, back], [left, high, back], [left, high, front]], '#241a52', sh(...S.to(left, 0, back), ...S.to(left, 0, -0.4), '#7a4a74', 0.6));
  const sun = S.to(right + 1, 1.7, back - 1);
  const box = (x0, y0, x1, y1, material, z = back - 0.02, light = { edge: 0.04, deep: 260 }) => solidIn(ctx, S, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], material, sun, light);
  // the shelf with jars
  box(-1.9, 1.62, 0.15, 1.67, DUSK.wood);
  [[-1.7, 0.26, 0.2], [-1.38, 0.19, 0.17], [-1.1, 0.3, 0.15], [-0.78, 0.22, 0.22], [-0.42, 0.28, 0.16], [-0.12, 0.17, 0.18]].forEach(([x, tall, wide], i) => box(x - wide / 2, 1.67, x + wide / 2, 1.67 + tall, [DUSK.metal, DUSK.wood, DUSK.wall][i % 3]));
  // counter with drawers, the stove in it
  box(left, 0, 3.1, 0.9, DUSK.dark, back - 0.6);
  box(left, 0.86, 3.14, 0.92, DUSK.wood, back - 0.62);
  for (const x of [-1.9, -1.2, -0.5, 0.2, 2.2]) box(x - 0.31, 0.12, x + 0.31, 0.8, DUSK.wall, back - 0.61, { edge: 0.02, s: 0.55, deep: 200 });
  box(0.8, 0.1, 1.62, 0.82, DUSK.metal, back - 0.61, { edge: 0.02, s: 0.7, deep: 200 });
  box(0.95, 0.24, 1.47, 0.58, matter('#120f36', '#c87a50', '#0a0826', '#ffb060'), back - 0.612);
  // the hood and the pot under it
  solidIn(ctx, S, [[0.72, 1.75, back - 0.3], [1.7, 1.75, back - 0.3], [1.45, 2.35, back - 0.3], [1.45, high, back - 0.3], [0.97, high, back - 0.3], [0.97, 2.35, back - 0.3]], DUSK.metal, sun, { edge: 0.03, deep: 200 });
  box(1.0, 0.92, 1.4, 1.2, DUSK.metal, back - 0.5);
  box(0.96, 1.19, 1.44, 1.23, DUSK.wood, back - 0.5);
  // pans on a rail
  box(2.0, 2.18, 3.9, 2.21, DUSK.dark);
  [[2.25, 0.17], [2.72, 0.22], [3.22, 0.15], [3.6, 0.2]].forEach(([x, r]) => {
    box(x - 0.018, 2.18 - 0.42, x + 0.018, 2.18, DUSK.dark);
    const [px, py] = S.to(x, 2.18 - 0.4 - r, back - 0.03);
    part(ctx, oval([px, py], r * k, undefined, 0, 40), DUSK.metal, sun, { edge: 0.08 });
    part(ctx, oval([px, py], r * 0.78 * k, undefined, 0, 40), DUSK.dark, sun, { edge: 0.05 });
  });
  doorWall(ctx, S, true);
}
/** The wall with the door, from inside or from the yard: three pieces round the opening, their edges have the depth of the wall */
function doorWall(ctx, S, inside) {
  const { right, back, front, high, door: [z0, z1, tall] } = ROOM;
  const thick = 0.34;
  const x = inside ? right : right + thick;
  const colour = inside ? '#1e164a' : '#5b3f7e';
  const light = inside ? [] : [sh(...S.to(x, 0, z1 + 2), ...S.to(x, 4, z0 - 3), '#e8a088', 0.7)];
  const top = inside ? high : 3.3;
  const wide = inside ? [front, back] : [front - 2, back + 1.6];
  // the reveal of the opening glows in the sun
  solid(ctx, S, [[right, 0, z1], [right + thick, 0, z1], [right + thick, tall, z1], [right, tall, z1]], '#f0b080', sh(...S.to(right, 0, z1), ...S.to(right + thick, 0, z1), '#8a4f70', 0.6));
  solid(ctx, S, [[right, tall, z0], [right + thick, tall, z0], [right + thick, tall, z1], [right, tall, z1]], '#6a4070');
  if (!inside) solid(ctx, S, [[right, 0, z0], [right + thick, 0, z0], [right + thick, tall, z0], [right, tall, z0]], '#2a1c58');
  solid(ctx, S, [[x, 0, z1], [x, 0, wide[1]], [x, top, wide[1]], [x, top, z1]], colour, ...light);
  solid(ctx, S, [[x, 0, wide[0]], [x, 0, z0], [x, top, z0], [x, top, wide[0]]], colour, ...light);
  solid(ctx, S, [[x, tall, z0], [x, tall, z1], [x, top, z1], [x, top, z0]], colour, ...light);
}
/** The house from the yard with the warm kitchen in its open door */
export function house(ctx, S) {
  const { right, back, front, door: [z0, z1, tall] } = ROOM;
  const x = right + 0.34;
  const [w0, w1] = [front - 2, back + 1.6];
  // what we see of the kitchen
  solid(ctx, S, [[ROOM.left, 0, back], [ROOM.left, ROOM.high, back], [ROOM.left, ROOM.high, front], [ROOM.left, 0, front]], '#f0a860', orb(...S.to(ROOM.left, 1.6, -0.4), 2.6 * S.size(ROOM.left, 0), '#fff0c0', 0.95, 1));
  solid(ctx, S, [[ROOM.left, 0, back], [right, 0, back], [right, 0, front], [ROOM.left, 0, front]], '#b8704e');
  doorWall(ctx, S, false);
  // the gable and the roof
  const ridge = (w0 + w1) / 2;
  solid(ctx, S, [[x, 3.3, w0], [x, 3.3, w1], [x, 5.6, ridge]], '#5b3f7e', sh(...S.to(x, 3, w1), ...S.to(x, 5.6, w0), '#e8a088', 0.65));
  for (const [z, y0] of [[w0 - 0.4, 3.02], [w1 + 0.4, 3.02]]) solid(ctx, S, [[x + 0.3, y0, z], [x + 0.3, y0 + 0.22, z], [x + 0.3, 5.95, ridge], [x + 0.3, 5.62, ridge]], '#1d1548');
  const [cx, cy] = S.to(x, tall * 0.55, (z0 + z1) / 2);
  halo(ctx, cx, cy, 3.6 * S.size(x, 0), P.amber, 0.7, { grain: 0.4 });
}
/** The plaster wall along the yard, z = where it stands */
export function yardWall(ctx, S, { z = 5.2, from = 6, to = 60, high = 1.55 } = {}) {
  const outline = seen(S, [[from, 0, z], [to, 0, z], [to, high, z], [from, high, z]]);
  if (outline.length < 3) return;
  const ys = outline.map(([, y]) => y);
  form(ctx, outline, '#8a5c8c', sh(960, Math.min(...ys), 960, Math.max(...ys), '#e79a86', 0.75), sh(960, Math.max(...ys), 960, mix(Math.max(...ys), Math.min(...ys), 0.5), '#3a2768', 0.8));
  for (let x = from; x < to; x += 3.6) { // pillars, so that one sees how fast we go
    solid(ctx, S, [[x, 0, z - 0.1], [x + 0.42, 0, z - 0.1], [x + 0.42, high + 0.1, z - 0.1], [x, high + 0.1, z - 0.1]], '#5d3d7c');
    solid(ctx, S, [[x + 0.24, 0, z - 0.11], [x + 0.42, 0, z - 0.11], [x + 0.42, high + 0.1, z - 0.11], [x + 0.24, high + 0.1, z - 0.11]], '#d88f86');
  }
  solid(ctx, S, [[from, high, z - 0.16], [to, high, z - 0.16], [to, high + 0.13, z - 0.16], [from, high + 0.13, z - 0.16]], '#efb08e');
}

// ── the apple tree ──
const BARK = matter('#4a3264', '#e59a78', '#1f164a', '#ffd9a4');
const CROWN = [matter('#e2b3cb', '#fff0e6', '#7a5296', '#ffffff'), matter('#4f7a78', '#f0c888', '#232c66', '#fff0b8'), matter('#c77f42', '#ffd98c', '#5a3064', '#fff3c4')];
// [x, y, r, order of falling] in units of 100 = height of the tree, foot in the origin
const PUFFS = [[-25, -60, 15, 0.5], [25, -62, 15, 0.2], [-12, -80, 15, 0.75], [14, -83, 14, 0.4], [-34, -47, 11, 0.1], [36, -48, 11, 0.6], [0, -64, 17, 0.9], [-20, -44, 10, 0.3], [20, -45, 11, 0.8], [1, -95, 10, 0.05]];
const BRANCHES = [
  [[0, 0], [1, -20], [-1, -36], [0, -52]], [[-1, -34], [-10, -46], [-24, -56], [-31, -68]], [[0, -36], [12, -48], [25, -56], [33, -70]], [[0, -50], [-5, -66], [-13, -80], [-16, -92]], [[0, -50], [6, -66], [14, -80], [15, -94]],
  [[-14, -49], [-26, -48], [-37, -52]], [[15, -51], [28, -48], [39, -54]], [[-6, -68], [1, -80], [1, -96]], [[-26, -58], [-34, -62], [-40, -60]], [[26, -57], [36, -62], [42, -60]],
];
const lump = (x, y, r, i) => Array.from({ length: 40 }, (_, n) => { const a = (n / 40) * 2 * Math.PI; const own = r * (1 + 0.09 * Math.sin(4 * a + i) + 0.05 * Math.sin(7 * a + 2 * i)); return [x + own * Math.cos(a), y + own * 0.86 * Math.sin(a)]; });
/** How much of puff i is still there in this part of the year */
const leftOf = (order, year) => 1 - s2(lin(2 + order * 0.55, 2.3 + order * 0.55, year));
/** The shade of the tree on a wall behind it, given like appleTree() */
export function treeShade(ctx, x, y, h, { year = 1, colour = '#3a235f', a = 0.4 } = {}) {
  scaled(ctx, x, y, h / 100, (c) => {
    c.globalAlpha *= a;
    form(c, (d) => {
      for (const line of BRANCHES.slice(0, 5)) trace(d, limb(spline(line, 12), [3, 1.4], 20));
      PUFFS.forEach(([px, py, r, order], i) => { const left = leftOf(order, year); if (left > 0.03) trace(d, lump(px, py, r * (0.55 + 0.45 * left), i)); });
    }, colour);
  });
}
/** x, y = foot, h = height in px. year 0 = blossom, 1 = apples, 2 = the last leaves in autumn, 3 = bare. t = the wind */
export function appleTree(ctx, x, y, h, { year = 1, t = 0, lamp = [x + 2 * h, y - 1.2 * h] } = {}) {
  scaled(ctx, x, y, h / 100, (c) => {
    const near = [(lamp[0] - x) / (h / 100), (lamp[1] - y) / (h / 100)];
    BRANCHES.forEach((line, i) => part(c, limb(spline(line, 12), i === 0 ? [5.4, 3.6, 3, 2.4] : i < 5 ? [2.3, 1.5, 0.5] : [1.2, 0.7, 0.3], 26), BARK, near, { edge: 0.2 }));
    const green = year < 1 ? between(CROWN[0], CROWN[1], year * 1.3 - 0.2) : between(CROWN[1], CROWN[2], year - 1);
    PUFFS.forEach(([px, py, r, order], i) => {
      const left = leftOf(order, year);
      if (left < 0.03) return;
      const sway = 0.5 * Math.sin(t * 1.4 + i);
      part(c, lump(px + sway, py, r * (0.55 + 0.45 * left), i), green, near, { edge: 0.06, wrap: 0.6, dark: 0.5 });
    });
    const fruit = lin(0.45, 1, year) * (1 - lin(1.9, 2.6, year));
    if (fruit > 0) PUFFS.forEach(([px, py, r], i) => [0.4, 2.2, 4].forEach((a, n) => { if ((i + n) % 3) part(c, oval([px + r * 0.62 * Math.cos(a + i), py + r * 0.6 * Math.sin(a + i)], 2.1 * fruit, undefined, 0, 18), matter('#e8a23c', '#fff0ae', '#8a4a3a', '#ffffff'), near, { edge: 0.1 }); }));
    const bloom = 1 - lin(0.1, 0.8, year);
    if (bloom > 0) PUFFS.forEach(([px, py, r], i) => { for (let n = 0; n < 9; n++) { const a = n * 2.4 + i; const away = r * (0.25 + 0.7 * ((n * 0.618) % 1)); form(c, oval([px + away * Math.cos(a), py + away * 0.86 * Math.sin(a)], 1.25 * bloom, 1.05 * bloom, a, 10), n % 3 ? '#fffaf4' : '#ffd9b0'); } });
  });
}
/** One leaf, long = its length in px */
export function leaf(ctx, x, y, long, angle, lamp = [x + 500, y - 700]) {
  scaled(ctx, x, y, long / 100, (c) => {
    part(c, even([[-50, 0, 1], [-20, -24], [20, -20], [50, 0, 1], [20, 20], [-20, 24]], 40), CROWN[2], [(lamp[0] - x) / (long / 100), (lamp[1] - y) / (long / 100)], { edge: 0.08 });
    form(c, [[-66, -2], [44, -1], [44, 1], [-66, 2]], '#5a3064');
  }, angle);
}

// ── the plaster wall as a picture of its own ──
const plaster = () => memo('long plaster wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.2 + 0.62 * Math.exp(-((Math.hypot((x - 1500) / 1250, (y - 330) / 820)) ** 1.8)) + 0.03 * Math.sin(x / 90 + Math.sin(y / 60)) + 0.02 * Math.sin(y / 23 + x / 200)), [[0, '#33245f'], [0.35, '#6a457e'], [0.65, '#b9707f'], [1, '#f2ad84']], { grain: 0.34 }));
/** The wall fills the picture, `foot` = y of its foot. Below it lies the yard */
export function longWall(ctx, foot) {
  ctx.drawImage(plaster(), -100, -100);
  form(ctx, plank(-120, foot, W + 240, 900), '#2c1f58', sh(960, foot, 960, foot + 330, '#a8647a', 0.7));
  form(ctx, plank(-120, foot - 14, W + 240, 26), null, sh(960, foot + 12, 960, foot - 14, '#1a1244', 0.6));
}
