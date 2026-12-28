// The place numbers of part 4a in the stuff of their place: 3 = burned papyrus wound into a three, 2 = chalk on asphalt. Used again in S.02.
//   numbers[3](ctx, x, y, h)                       x, y = the middle of the foot, h = height in px, 60 to 700
//   wound3(ctx, x, y, h, { glow })                 the windings alone, their middle at (x, y)
//   chalkFigure(ctx, place, '7', { to, wide })     a figure as a child writes it: place([u, v]) → [x, y, k], u 0 … .62 to the right, v 0 (top) … 1 (foot). wide in the units of k
import { art, canvas, circlePts, clamp, form, freeze, memo, mix, mixHex, orb, prng, sh, spline, trace, unit } from '../../../../bausatz/index.mjs';
import { AMBER } from './look.mjs';

// ── three: a scroll that was rolled up in the shape of its own number ──
const THREE = spline([[-0.27, -0.3], [-0.2, -0.43], [0.02, -0.47], [0.2, -0.38], [0.22, -0.2], [0.08, -0.06], [-0.07, -0.02], [0.12, 0.03], [0.27, 0.2], [0.22, 0.4], [0.0, 0.48], [-0.21, 0.43], [-0.29, 0.27]], 90);
/** glow 0..1 = embers light the edges of the sheets · colour of that light · from = angle it comes from */
export function wound3(ctx, x, y, h, { glow = 1, colour = AMBER.light, deep = '#5a2a16', from = 0.2 } = {}) {
  const points = THREE.map(([px, py]) => [x + px * h, y + py * h]);
  const line = (list, wide, tone, a = 1) => {
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.lineWidth = Math.max(0.5 / unit(), wide);
    ctx.strokeStyle = tone;
    ctx.beginPath();
    trace(ctx, list, false);
    ctx.stroke();
    ctx.restore();
  };
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const [dx, dy] = [Math.cos(from) * h * 0.006, Math.sin(from) * h * 0.006];
  line(points, 0.225 * h, '#070406');
  const SHEETS = 5;
  for (let i = 0; i < SHEETS; i++) { // every sheet: its lit edge, then the dark gap to the next one
    const wide = mix(0.2, 0.028, i / (SHEETS - 1)) * h;
    line(points.map(([px, py]) => [px + dx, py + dy]), wide, mixHex(deep, colour, clamp(0.25 + 0.75 * glow)), mix(0.35, 1, glow));
    if (i < SHEETS - 1) line(points, wide - 0.02 * h, '#140b0e');
  }
  ctx.restore();
}
/** The end of the roll with the three in it: a crooked black disc */
export function rollEnd(c, r, { glow = 1, colour = AMBER.light, three = 1 } = {}) {
  const rim = (k, seed) => circlePts(0, 0, 1, 60).map(([px, py], i) => {
    const wob = 1 + 0.03 * Math.sin(i * 0.52 + seed) + 0.018 * Math.sin(i * 1.37 + 2 * seed);
    return [px * r * k * wob * 1.02, py * r * k * wob * 0.97];
  });
  form(c, rim(1, 1), '#1b1418', sh(r * 0.9, 0, -r * 0.3, -r * 0.1, mixHex('#3a2024', colour, 0.35), 0.75 * glow), sh(-r, r * 0.2, 0, 0, '#08060a', 0.9));
  for (let i = 0; i < 4; i++) { // the outer turns
    const k = 0.94 - i * 0.065;
    c.lineWidth = r * 0.02;
    c.strokeStyle = mixHex('#2a1a1e', colour, 0.55 * glow);
    c.beginPath();
    trace(c, rim(k, 1 + i * 0.4).slice(4, 34), false);
    c.stroke();
    c.strokeStyle = '#070406';
    c.beginPath();
    trace(c, rim(k - 0.028, 1 + i * 0.4));
    c.stroke();
  }
  if (three > 0) wound3(c, 0, 0.01 * r, 1.36 * r, { glow: glow * three, colour });
}

// ── two: chalk ──
/** The strokes of a child's figures, u to the right, v down, 1 high */
const STROKES = {
  0: [[[0.32, 0.02], [0.08, 0.2], [0.04, 0.55], [0.14, 0.9], [0.34, 0.98], [0.56, 0.8], [0.6, 0.42], [0.5, 0.1], [0.32, 0.02]]],
  1: [[[0.12, 0.24], [0.36, 0.02], [0.37, 0.5], [0.36, 1]]],
  2: [[[0.05, 0.26], [0.1, 0.09], [0.31, 0.01], [0.53, 0.1], [0.57, 0.3], [0.44, 0.53], [0.22, 0.76], [0.02, 0.97], [0.03, 0.985], [0.3, 0.965], [0.64, 0.98]]],
  3: [[[0.07, 0.12], [0.28, 0.01], [0.52, 0.12], [0.5, 0.34], [0.26, 0.46], [0.5, 0.54], [0.59, 0.76], [0.42, 0.96], [0.2, 0.98], [0.03, 0.86]]],
  5: [[[0.54, 0.03], [0.14, 0.03], [0.1, 0.42], [0.32, 0.38], [0.55, 0.5], [0.57, 0.76], [0.38, 0.96], [0.16, 0.97], [0.03, 0.87]]],
  7: [[[0.05, 0.05], [0.58, 0.03], [0.44, 0.34], [0.3, 0.68], [0.24, 1]]],
};
const paths = Object.fromEntries(Object.entries(STROKES).map(([name, strokes]) => [name, strokes.map((points) => spline(points, name === '7' || name === '1' ? 60 : 110))]));
/** A stroke with the side of a piece of chalk: many thin tracks beside each other, broken where the ground is rough.
 *  points = [[x, y, k], …], wide = its width in the units of k, to 0..1 = how much is drawn */
export function chalkLine(ctx, points, wide, { to = 1, from = 0, colour = '#f4ecdc', a = 0.9, seed = 1, rough = 0.42 } = {}) {
  if (to <= from) return;
  const count = points.length;
  const [first, last] = [from * (count - 1), to * (count - 1)];
  const cut = [];
  for (let i = Math.floor(first); i <= Math.ceil(last); i++) {
    const at = clamp(i, first, last);
    const n = Math.min(count - 2, Math.floor(at));
    cut.push(points[n].map((v, k) => mix(v, points[n + 1][k], at - n)));
  }
  const edge = (side) => cut.map(([x, y, k], i) => {
    const [p, q] = [cut[Math.max(0, i - 1)], cut[Math.min(cut.length - 1, i + 1)]];
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const end = Math.min(1, 0.55 + 0.28 * Math.min(i, cut.length - 1 - i)); // round ends
    const wob = 1 + 0.07 * Math.sin(x * 0.021 + y * 0.017 + seed + 2 * side) + 0.05 * Math.sin(x * 0.037 - y * 0.041 + side);
    const off = 0.5 * side * wide * k * end * wob;
    return [x - ((q[1] - p[1]) / long) * off, y + ((q[0] - p[0]) / long) * off];
  });
  const [x0, y0] = points[0];
  const shape = [...edge(1), ...edge(-1).toReversed()].map(([x, y]) => [x - x0, y - y0]);
  ctx.save();
  ctx.translate(x0, y0); // the grain moves along with the line
  ctx.globalAlpha *= a;
  ctx.beginPath();
  trace(ctx, shape);
  ctx.save();
  ctx.globalAlpha *= mix(0.62, 0.2, rough);
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.restore();
  const k = 1 / unit();
  ctx.clip();
  ctx.scale(k, k);
  ctx.fillStyle = dust(colour, rough);
  const box = shape.reduce(([l, t, r, b], [x, y]) => [Math.min(l, x), Math.min(t, y), Math.max(r, x), Math.max(b, y)], [1e9, 1e9, -1e9, -1e9]).map((v) => v / k);
  ctx.fillRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
  ctx.restore();
}
/** Chalk on rough ground: a tile of grains that repeats without a seam */
const dust = (colour, rough) => memo(`4a dust ${colour} ${Math.round(rough * 20)}`, () => {
  const side = 384;
  const [tile, c] = canvas(side, side);
  const random = prng(4401);
  const raw = Float32Array.from({ length: (side / 2) ** 2 }, () => random());
  const h = side / 2;
  const cell = (x, y) => raw[((y + h) % h) * h + ((x + h) % h)];
  const image = c.createImageData(side, side);
  const tone = [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
  for (let y = 0, i = 0; y < side; y++) {
    for (let x = 0; x < side; x++, i += 4) {
      const [cx, cy] = [x >> 1, y >> 1];
      const grain = (2 * cell(cx, cy) + cell(cx + 1, cy) + cell(cx, cy + 1) + cell(cx + 1, cy + 1)) / 5;
      image.data.set([...tone, 255 * clamp((grain - 0.16 - 0.5 * rough) * 8)], i);
    }
  }
  c.putImageData(image, 0, 0);
  return { pattern: canvas(1, 1)[1].createPattern(freeze(tile), 'repeat') };
}).pattern;
export function chalkFigure(ctx, place, figure, { to = 1, wide = 0.09, ...how } = {}) {
  let left = 0;
  [...figure].forEach((sign, n) => {
    paths[sign].forEach((points, k) => {
      const at = to * figure.length - n;
      if (at > 0) chalkLine(ctx, points.map(([u, v]) => place([left + u, v])), wide, { to: Math.min(1, at), seed: 3 * n + k + Number(sign), ...how });
    });
    left += sign === '1' ? 0.5 : 0.78;
  });
}
/** How wide a figure is, in heights */
export const figureWide = (figure) => [...figure].reduce((sum, sign) => sum + (sign === '1' ? 0.5 : 0.78), 0) - 0.16;
/** Where the chalk is while a figure of one sign is written */
export const chalkAt = (figure, to) => {
  const points = paths[figure][0];
  const i = Math.min(points.length - 1.001, to * (points.length - 1));
  const [p, q] = [points[Math.floor(i)], points[Math.floor(i) + 1]];
  return [mix(p[0], q[0], i % 1), mix(p[1], q[1], i % 1)];
};

const thing = (key, half, draw) => (ctx, x, y, h) => {
  const high = h > 260 ? 700 : 240;
  const k = high / 1000;
  const picture = art(`4a number ${key} ${high}`, (2 * half + 80) * k, 1100 * k, (c) => {
    c.scale(k, k);
    c.translate(half + 40, 1040);
    draw(c, k);
  });
  const size = h / 1000;
  ctx.drawImage(picture, x - (half + 40) * size, y - 1040 * size, (2 * half + 80) * size, 1100 * size);
};
const three = thing('three', 420, (c) => {
  wound3(c, 0, -500, 860, { glow: 1 });
  const random = prng(33);
  for (let i = 0; i < 26; i++) {
    const [px, r] = [mix(-330, 330, random()), 5 + 13 * random() ** 2];
    form(c, circlePts(px, -r * 0.4, r, 6, random() * 3), '#1b1418', orb(px + r * 0.4, -r, r, AMBER.light, 0.7));
  }
});
const two = thing('two', 360, (c, k) => chalkFigure(c, ([u, v]) => [(u - 0.33) * 940, (v - 1) * 940 - 20, 940], '2', { wide: 0.15, rough: k > 0.5 ? 0.3 : 0.12, a: 1 }));
export const numbers = { 3: three, 2: two };
