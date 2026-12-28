// The messiest problem of last week in 10.15 to 10.18: pipe, cable, paper and hose in one knot, and the same things pulled straight as one long line.
import { form, limb, mix, rgba, spline } from '../../../../bausatz/index.mjs';
import { GOLD, matter, oval, part, plank, put } from './signs.mjs';

/** What it is made of, in the order in which it comes out of the knot; the number = how thick against the others */
const PIECES = [
  [matter('#c7774e', '#ffd3a0', '#5a2a4a', '#fff2d8'), 1.25], // copper pipe
  [matter('#26377f', '#93a6ee', '#0c1244', '#ffffff'), 0.62], // cable
  [matter('#eadfca', '#fffaf0', '#9484b8', '#ffffff'), 1], //    paper
  [matter('#2f8f76', '#a9ecc4', '#12395a', '#eafff2'), 1.1], //  garden hose
  [matter('#8a4a86', '#efb0c4', '#33184f', '#ffe6f0'), 0.72], // another cable
];
const tube = (ctx, points, r, [material, thick], lamp) => part(ctx, limb(points, [r * thick, r * thick], 60), material, lamp, { edge: 0.12, wrap: 0.4 });
const STRANDS = 8;
/** One strand of the knot: a dented ring round the ball of radius 1, every one on its own tilted plane: [x, y, z] */
function walk(j, a) {
  const [turn, tilt] = [j * 2.4, 0.5 + 0.9 * ((j * 0.618) % 1)];
  const far = 0.76 + 0.2 * Math.sin(3 * a + j * 1.9) + 0.08 * Math.sin(5 * a + j);
  const [px, py] = [far * Math.cos(a), far * Math.sin(a) * Math.cos(tilt) + 0.22 * Math.sin(2 * a + j)];
  return [px * Math.cos(turn) - py * Math.sin(turn), px * Math.sin(turn) + py * Math.cos(turn), Math.sin(a) * Math.sin(tilt)];
}
/** Its loose ends: a plug, a tap, a nozzle and a sheet of paper stick out. angle, how far, which piece */
const ENDS = [[-2.5, 1.34, 1], [-0.62, 1.38, 3], [-1.62, 1.26, 0], [0.18, 1.3, 4], [2.95, 1.28, 2]];
function loose(ctx, x, y, size, r, lamp, stir, [angle, far, kind], i) {
  const sway = 0.09 * Math.sin(stir * 2.1 + i * 2);
  const out = (d, bend) => [x + Math.cos(angle + bend) * d * size, y + Math.sin(angle + bend) * d * size * 0.92];
  const way = spline([out(0.5, 0.5), out(0.85, 0.34), out(1.08, 0.06 + sway), out(far, -0.08 + sway)], 26);
  tube(ctx, way, r, PIECES[kind], lamp);
  const [ax, ay] = way[way.length - 2];
  const [bx, by] = way[way.length - 1];
  const at = (points) => put(points, [bx, by], Math.atan2(by - ay, bx - ax), r / 10);
  if (kind === 1 || kind === 4) { for (const s of [-5, 5]) part(ctx, at(plank(18, s - 1.6, 15, 3.2)), GOLD, lamp); part(ctx, at(plank(-3, -11, 23, 22, 5)), PIECES[1][0], lamp, { edge: 0.12 }); }
  if (kind === 0) { part(ctx, at(plank(-4, -15, 12, 30, 3)), GOLD, lamp, { edge: 0.1 }); part(ctx, at(plank(6, -20, 7, 40, 3)), PIECES[0][0], lamp, { edge: 0.1 }); }
  if (kind === 3) part(ctx, at([[-4, -13], [12, -13], [30, -7], [30, 7], [12, 13], [-4, 13]]), GOLD, lamp, { edge: 0.12 });
  if (kind === 2) { part(ctx, at([[-6, -26], [40, -32], [46, 24], [-2, 28]]), PIECES[2][0], lamp, { edge: 0.05 }); for (const row of [-14, -4, 6]) form(ctx, at(plank(4, row, 30, 2.4)), '#8c7ab0'); }
}
/** The knot. x, y = its middle, size = its radius in px, r = thickness of a strand in px, stir = it writhes (give t), ends = its loose ends stick out */
export function knot(ctx, x, y, size, r, lamp, { stir = 0, flat = 0.92, squeeze = 1, ends = true } = {}) {
  if (size < 3) return;
  const list = [];
  for (let j = 0; j < STRANDS; j++) for (let k = 0; k < 5; k++) {
    const points = Array.from({ length: 13 }, (_, i) => {
      const a = ((k + i / 11.5) / 5) * 2 * Math.PI;
      const [px, py, pz] = walk(j, a);
      const breathe = 1 + 0.035 * Math.sin(stir * 2.3 + j * 1.7 + a);
      return [x + px * size * breathe * squeeze, y + py * size * flat * breathe, pz];
    });
    list.push({ points, z: points[6][2], piece: PIECES[j % PIECES.length] });
  }
  if (ends) ENDS.forEach((end, i) => loose(ctx, x, y, size, r, lamp, stir, end, i));
  form(ctx, oval([x, y], size * 0.74 * squeeze, size * 0.72 * flat), '#1c1244');
  for (const { points, z, piece } of list.sort((a, b) => a.z - b.z)) {
    const way = points.map(([px, py]) => [px, py]);
    if (z > -0.4) form(ctx, limb(way.map(([px, py]) => [px + r * 0.5, py + r * 0.8]), [r * piece[1], r * piece[1]], 40), rgba('#0a0830', 0.4));
    tube(ctx, way, r, piece, lamp);
  }
}
/**
 * The same, pulled straight. at(m) = [x, y, px per metre] of the place m metres behind its front end, long = metres of it that are out, thick = metres. Its front end lies at m = 0, where a hand holds it
 */
export function line(ctx, at, long, lamp, { thick = 0.026, each = 1.15, shadow = 0.5 } = {}) {
  if (long <= 0.01) return;
  const sample = (from, to) => { const count = Math.max(3, Math.ceil((to - from) / 0.12)); return Array.from({ length: count + 1 }, (_, i) => at(mix(from, to, i / count))); };
  const all = sample(0, long);
  if (shadow) form(ctx, limb(all.map(([x, y, k]) => [x + 0.012 * k, y + 0.02 * k]), all.map(([, , k]) => thick * k), 90), rgba('#0a0830', shadow));
  for (let i = Math.ceil(long / each) - 1; i >= 0; i--) {
    const piece = PIECES[i % PIECES.length];
    const points = sample(i * each, Math.min(long, (i + 1) * each));
    if (points.every(([x]) => x < -100) || points.every(([x]) => x > 2020)) continue;
    part(ctx, limb(points.map(([x, y]) => [x, y]), points.map(([, , k]) => thick * k * piece[1]), 40), piece[0], lamp, { edge: 0.12, wrap: 0.4 });
    if (i > 0) { const [x, y, k] = points[0]; part(ctx, oval([x, y], thick * k * 1.7), GOLD, lamp, { edge: 0.12 }); }
  }
}
