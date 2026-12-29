// Parts of the end of the hook, H.20 to H.22: the dial without numbers, the figure of flames, wax numbers that can turn into others, the cake as high as a house.
import { art, blob, canvas, clamp, form, H, halo, limb, memo, mix, morph, P, plate, prng, scaled, spline, trace, W } from '../../../../bausatz/index.mjs';
import { body, fade, flame, rim, you } from './signs.mjs';

const TAU = 2 * Math.PI;
const EDGE = 60; // every ground reaches this far over the page, the camera breathes

/** The shadow of a standing figure on the floor: draw(c) paints it upright at the origin, [ax, ay] = where one px of its height lies on the page */
export function laid(ctx, x, y, [ax, ay], draw) {
  ctx.save();
  ctx.transform(1, 0, -ax, -ay, x, y);
  draw(ctx);
  ctx.restore();
}

// ── H.20 ──
export const DIAL = { x: 1235, y: 330, r: 640, floor: 818 };
/** A dark wall with a huge dial that has ticks but no numbers and no hands. The flame at (1235, 330) is the only lamp, light 0..1 */
export function blankDial(ctx, light = 1) {
  const [wide, high] = [W + 2 * EDGE, H + 2 * EDGE];
  const { x, y, r, floor } = DIAL;
  const picture = (lit) => art(`a blank dial ${lit}`, wide, high, (c) => {
    c.translate(EDGE, EDGE);
    const stops = lit ? [[0, '#0a0e30'], [0.25, '#1a1848'], [0.5, '#4a2a56'], [0.74, '#9a5638'], [1, '#e2a24c']] : [[0, '#070a22'], [1, '#121a52']];
    const near = (px, py, k) => clamp(1.06 - Math.hypot(px - EDGE - x, py - EDGE - y) / k);
    c.drawImage(memo(`a dial wall ${lit}`, () => plate(wide, high, (px, py) => near(px, py, 860) ** 1.15, stops)), -EDGE, -EDGE);
    const face = (q) => q.arc(x, y, r, 0, 7);
    form(c, face, null, (q) => { q.globalAlpha *= 0.8; q.drawImage(memo(`a dial face ${lit}`, () => plate(wide, high, (px, py) => near(px, py, 1010) ** 0.95, lit ? [[0, '#1a1b52'], [0.3, '#3a2a62'], [0.55, '#8d5340'], [0.8, '#dda254'], [1, '#ffdf96']] : [[0, '#0e1546'], [1, '#1b2768']])), -EDGE, -EDGE); });
    rim(face, lit ? '#3a1c33' : '#070a22', 34, 0.95)(c);
    rim((q) => q.arc(x, y, r + 16, 0, 7), lit ? P.g3 : '#26347c', 13, 0.9)(c);
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      const big = i % 5 === 0;
      const [far, long, half] = [r - 62, big ? 92 : 34, big ? 11 : 4];
      const at = (d, off) => [x + Math.cos(a) * d - Math.sin(a) * off, y + Math.sin(a) * d + Math.cos(a) * off];
      form(c, [at(far, -half), at(far, half), at(far - long, half * 0.7), at(far - long, -half * 0.7)], lit ? '#2a1840' : '#090d30');
    }
    form(c, (q) => q.rect(-EDGE, floor, wide, 400), lit ? '#17163f' : '#080b28');
    if (lit) {
      c.save();
      c.beginPath();
      c.rect(-EDGE, floor, wide, 400);
      c.clip();
      halo(c, x, floor + 66, 980, '#c97a35', 0.95, { flat: 0.16, op: 'source-over', grain: 0.6 });
      halo(c, x, floor + 62, 520, '#ffd27c', 0.85, { flat: 0.16, op: 'source-over', grain: 0.5 });
      c.restore();
    }
    form(c, (q) => q.rect(-EDGE, floor - 9, wide, 13), lit ? '#4a2643' : '#0d1440');
  });
  ctx.drawImage(picture(0), -EDGE, -EDGE, wide, high);
  if (light <= 0) return;
  ctx.save();
  ctx.globalAlpha *= clamp(light);
  ctx.drawImage(picture(1), -EDGE, -EDGE, wide, high);
  ctx.restore();
}

// ── H.21 ──
/** Places inside the silhouette of the upright figure, 1000 units high: [x, y, height of the candle, turn] */
const wicks = () => memo('a figure wicks', () => {
  const [picture, c] = canvas(520, 1060);
  you(c, 260, 1030, 1000, { age: 60, yaw: 0.14, stoop: 0.12, arms: 'down', flat: '#ffffff' });
  const { data } = c.getImageData(0, 0, 520, 1060);
  picture.width = 1;
  const random = prng(33);
  const list = [];
  for (let row = 0; row < 17; row++) {
    for (let column = 0; column < 10; column++) {
      const px = 14 + column * 54 + (row % 2) * 27 + 10 * (random() - 0.5);
      const py = 96 + row * 58 + 10 * (random() - 0.5);
      if (px < 520 && py < 1050 && data[(Math.round(py) * 520 + Math.round(px)) * 4 + 3] > 128) list.push([px - 260, py - 1030, random(), random() * TAU]);
    }
  }
  return list;
});
const SPARKS = 4;
const spark = (i) => art(`a small flame ${i}`, 120, 170, (c) => flame(c, 60, 138, 74, { t: i * 0.61, glow: 0.5, lean: (i - 1.5) * 5 }), 1);
/** You as the machine sees you: a dark figure made of small candles, each burnt down to another height. Feet at (x, y), h = px, lit(x) 0..1 = how far a candle at this place burns */
export function flameFigure(ctx, x, y, h, { t = 0, lit = 1 } = {}) {
  scaled(ctx, x, y, h / 1000, (c) => {
    you(c, 0, 0, 1000, { age: 60, yaw: 0.14, stoop: 0.12, arms: 'down', flat: '#1a1c58' });
    for (const [px, py, tall, turn] of wicks()) {
      const long = 8 + 74 * tall ** 1.4;
      const wax = [[px - 9, py - long, 1], [px + 9, py - long, 1], [px + 11, py, 1], [px - 11, py, 1]];
      form(c, wax, '#e8c284', fade(px + 11, 0, px - 5, 0, '#6b3a52', 0.9));
      const size = (0.5 + 0.3 * tall) * (1 + 0.08 * Math.sin(t * 7 + turn)) * lit;
      if (size < 0.05) continue;
      const picture = spark(Math.floor(t * 9 + turn * 3) % SPARKS);
      c.drawImage(picture, px - 60 * size, py - long - 138 * size, 120 * size, 170 * size);
    }
  });
}

/** Low hills at the edge of the night and dark grass close to the lens */
export function nightHills(ctx, y, t) {
  const hills = art('a night hills', W + 2 * EDGE, 420, (c) => {
    c.translate(EDGE, 320);
    form(c, (q) => blob(q, [[-80, 60, 1], [-80, -96], [260, -158], [640, -84], [1010, -120], [1420, -214], [1800, -150], [2010, -120, 1], [2010, 60, 1]]), '#101c58', fade(0, -220, 0, -60, '#24368a', 0.75));
    form(c, (q) => blob(q, [[-80, 80, 1], [-80, -26], [340, -60], [820, -22], [1300, -66], [1750, -44], [2010, -76, 1], [2010, 80, 1]]), '#0b1444', fade(0, -80, 0, 0, '#182870', 0.7));
  });
  ctx.drawImage(hills, -EDGE, y - 320, W + 2 * EDGE, 420);
  const blades = memo('a night blades', () => { const random = prng(9); return Array.from({ length: 70 }, (_, i) => [-40 + i * 29 + 16 * random(), 40 + 92 * random() ** 2, random() * 6, (random() - 0.5) * 34]); });
  for (const [x, tall, turn, lean] of blades) form(ctx, limb([[x, 1110], [x + lean * 0.4, 1095 - tall * 0.6], [x + lean + 5 * Math.sin(t * 1.2 + turn), 1075 - tall]], [6, 4, 0.8], 8), '#050820');
}

// ── wax numbers ──
const TWO_PI_ARC = (x, y, rx, ry, from, to, count = 14) => Array.from({ length: count }, (_, i) => {
  const a = mix(from, to, i / (count - 1));
  return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
});
/** Centre lines of the figures in a box 100 wide and 160 high, foot at y = 0. One stroke each, so every figure can turn into every other */
const STROKES = {
  0: TWO_PI_ARC(50, -80, 36, 66, -0.5 * Math.PI, 1.5 * Math.PI, 24),
  3: [...TWO_PI_ARC(47, -113, 32, 33, -0.9 * Math.PI, 0.42 * Math.PI, 12), ...TWO_PI_ARC(47, -46, 37, 36, -0.42 * Math.PI, 0.88 * Math.PI, 13)],
  4: [[62, -146], [50, -122], [32, -86], [15, -54], [13, -44], [34, -44], [62, -44], [86, -44], [70, -45], [63, -66], [63, -92], [63, -50], [63, -10]],
  5: [[80, -146], [60, -146], [32, -146], [28, -120], [24, -88], [44, -96], [70, -88], [83, -60], [76, -26], [50, -10], [26, -15], [13, -30]],
  6: [[72, -146], [48, -128], [26, -98], [15, -62], [18, -30], [36, -11], [60, -12], [80, -30], [82, -56], [66, -78], [42, -80], [26, -72], [15, -58]],
  8: [[52, -146], [28, -134], [22, -112], [40, -90], [64, -72], [82, -46], [70, -18], [48, -10], [26, -20], [18, -46], [38, -74], [62, -92], [76, -114], [70, -136], [52, -146]],
  7: [[14, -146], [36, -146], [60, -146], [84, -146], [78, -128], [70, -108], [62, -88], [55, -66], [49, -44], [45, -24], [42, -8]],
};
const stroke = (digit, twice) => memo(`a stroke ${digit} ${twice}`, () => spline(twice && digit !== '0' ? [...STROKES[digit], ...STROKES[digit].toReversed().slice(1)] : STROKES[digit], 48));
/** Centre line of a figure on its way from one to the other, share 0..1. bend = px its head leans over, soft like warm wax · twice = the pen runs there and back, for figures that come from a 0 */
export const figureLine = (from, to = from, share = 0, { bend = 0, twice = false } = {}) => morph(stroke(from, twice), stroke(to, twice), share).map(([x, y]) => {
  const up = clamp(-y / 160);
  return [x + bend * up ** 1.8, y + 0.32 * Math.abs(bend) * up ** 2.2];
});
/** The figure as an outline. fat = half its thickness */
export const figureShape = (line, fat = 13) => limb(line, line.map(() => fat), 64);

// ── H.22 ──
export const TOWER = [[640, 1190, 372, 430], [640, 768, 296, 196], [640, 578, 216, 150]]; // middle, foot, half width and height of every layer
/** Outline of a layer seen from below: its edges bulge upwards */
export const layerPts = ([x, y, half, tall], bulge = 0.2) => {
  const arc = (py, side) => Array.from({ length: 13 }, (_, i) => {
    const a = side * mix(-1, 1, i / 12);
    return [x + a * half, py - Math.sqrt(Math.max(0, 1 - a * a)) * half * bulge];
  });
  return [...arc(y - tall, 1), ...arc(y, -1)];
};
/** One layer of the cake in the light from the left below */
export function cakeLayer(ctx, layer, i, lit = 1, bulge = 0.2) {
  const [x, y, half, tall] = layer;
  const shape = (c) => trace(c, layerPts(layer, bulge));
  const top = y - tall;
  const edge = (px) => top - Math.sqrt(Math.max(0, 1 - ((px - x) / half) ** 2)) * half * bulge;
  body(ctx, shape, ['#8a4c34', '#9a5638', '#a8603c'][i], fade(x - half, 0, x + half * 0.2, 0, '#f0b468', 0.95 * lit), fade(x + half, 0, x - half * 0.15, 0, '#1d123c', 0.95), fade(0, y + 6, 0, y - tall * 0.4, '#2a1540', 0.55));
  // cream between two layers of dough
  const seam = Array.from({ length: 13 }, (_, k) => { const px = x + half * mix(-0.985, 0.985, k / 12); return [px, edge(px) + tall * 0.6]; });
  form(ctx, limb(seam, seam.map(() => tall * 0.045), 40), '#f6e2bd', fade(x + half, 0, x - half * 0.1, 0, '#4a3260', 0.95));
  // the icing runs over the edge
  const drops = memo(`a drips ${i}`, () => { const random = prng(20 + i); return Array.from({ length: 13 }, () => 0.2 + 0.24 * random()); });
  const low = [];
  drops.forEach((long, k) => {
    const [a, b] = [mix(1, -1, (k + 0.18) / 13), mix(1, -1, (k + 0.82) / 13)];
    const [xa, xb] = [x + half * a, x + half * b];
    low.push([xa, edge(xa) + tall * 0.13], [xa - 2, edge(xa) + tall * long], [(xa + xb) / 2, edge((xa + xb) / 2) + tall * (long + 0.08)], [xb + 2, edge(xb) + tall * long], [xb, edge(xb) + tall * 0.13]);
  });
  const rimLine = Array.from({ length: 13 }, (_, k) => { const px = x + half * 1.02 * mix(-1, 1, k / 12); return [px, edge(clamp(px, x - half, x + half)) - 7]; });
  const icing = (c) => blob(c, [...rimLine, ...low], { k: 0.42 });
  body(ctx, icing, '#cbb6c8', fade(x - half, 0, x + half * 0.35, 0, '#fff3da', 0.98 * lit), fade(x + half, 0, x - half * 0.1, 0, '#3b2f74', 0.95), rim((c) => blob(c, low, { close: false, k: 0.42 }), '#6d4a78', 9, 0.6, { open: true }));
}
/** The wall behind the cake, lit from the left below */
export const cakeWall = () => memo('a cake wall', () => plate(W + 2 * EDGE, H + 2 * EDGE, (px, py) => clamp(1.12 - Math.hypot((px - EDGE - 1180) / 1150, (py - EDGE - 420) / 760)), [[0, '#0b0e33'], [0.28, '#231c58'], [0.52, '#5b3068'], [0.76, '#b0693f'], [1, '#e8b263']]));
