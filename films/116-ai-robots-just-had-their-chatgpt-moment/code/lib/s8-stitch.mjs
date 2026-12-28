// The needlework of station 8: a cloth with a weave, real cross stitches on its grid, whatever is drawn turned into stitches, strands of yarn, needles and the finished sampler LEARN A TRADE.
import { art, canvas, even, form, memo, mix, mixHex, prng, rgba, scaled, sh, spline, trace } from '../../../../bausatz/index.mjs';
import { handT, matter, oval, part, plank, put, robotF, SHELL, YOURS } from './signs.mjs';
import { STEEL } from './s6.mjs';

export const CELL = 12; // px of one stitch in units of the cloth
export const CLOTH = { w: 1920, h: 1296, columns: 160, rows: 108 };

// ── yarn ──
export const YARN = {
  plum: matter('#6a3578', '#c08ab4', '#341a4c', '#f0c4d8'), petrol: matter('#23616f', '#8ed0cf', '#0f2c48', '#e4fbff'), apricot: matter('#d98a63', '#ffd9a8', '#7a3f56', '#fff2dc'),
  lilac: matter('#9a90cc', '#ece4fb', '#4c4488', '#ffffff'), indigo: matter('#343c8c', '#8f9ae0', '#141a52', '#dfe6ff'), gold: matter('#eeb033', '#fff0a8', '#9a5a26', '#fffbe2'),
  cyan: matter('#3fc3dc', '#c8f8ff', '#12688c', '#ffffff'), leaf: matter('#5f8a63', '#e3dc8c', '#263c5c', '#fff6c0'),
};
/** A strand of twisted yarn along points, w = its thickness in px. shadow = how far its shade falls */
export function strand(ctx, points, w, yarn, { shadow = 0.5, twist = true } = {}) {
  const line = (width, colour, dx = 0, dy = 0, dash = null, a = 1) => {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(dx, dy);
    Object.assign(ctx, { lineWidth: width, strokeStyle: colour, lineCap: dash ? 'butt' : 'round', lineJoin: 'round' });
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    trace(ctx, points, false);
    ctx.stroke();
    ctx.restore();
  };
  if (shadow > 0) line(w, '#1a1240', w * shadow * 0.7, w * shadow, null, 0.36);
  line(w, yarn.dark);
  line(w * 0.74, yarn.ground, -w * 0.07, -w * 0.07);
  if (twist && w > 3) line(w * 0.5, yarn.lit, -w * 0.14, -w * 0.16, [w * 0.34, w * 0.42], w > 50 ? 0.3 : 0.55);
  else line(w * 0.26, yarn.lit, -w * 0.18, -w * 0.18, null, 0.7);
}
/** A needle. tip = where its point is, angle = where it points, long = its length in px. Returns its eye */
export function needle(ctx, tip, angle, long, { lamp = [tip[0] - 500, tip[1] - 700], light = STEEL } = {}) {
  const w = long * 0.034;
  const at = (points) => put(points, tip, angle, 1);
  part(ctx, at(even([[0, 0, 1], [-long * 0.3, -w], [-long * 0.94, -w * 1.25], [-long, 0], [-long * 0.94, w * 1.25], [-long * 0.3, w]], 90, 0.3)), light, lamp, { edge: 0.2, wrap: 0.5 });
  form(ctx, at(oval([-long * 0.92, 0], long * 0.045, w * 0.5)), '#2d1c46');
  return at([[-long * 0.92, 0]])[0];
}

// ── the cloth ──
const TILE = 10;
const CLOTHS = {
  day: { ground: '#ecd2b4', dark: '#b98a86', lit: '#fff3dc', hole: '#7d5270' },
  night: { ground: '#251c50', dark: '#140e34', lit: '#4a3f86', hole: '#070519' },
};
/** Ten by ten squares of the weave. Every square is a small cushion of four threads, with a hole at each corner */
const tile = (kind) => art(`station 8 weave ${kind}`, TILE * CELL, TILE * CELL, (c) => {
  const { ground, dark, lit, hole } = CLOTHS[kind];
  form(c, plank(-2, -2, 124, 124), ground);
  const random = prng(5);
  for (let row = 0; row < TILE; row++) for (let column = 0; column < TILE; column++) {
    const [x, y] = [column * CELL, row * CELL];
    for (let i = 0; i < 3; i++) {
      form(c, plank(x + 1.4, y + 1.7 + i * 3.1, 9.4, 2.4, 1.1), mixHex(ground, lit, Math.round((0.2 + 0.5 * random()) * 10) / 10));
      form(c, plank(x + 1.4, y + 3.8 + i * 3.1, 9.4, 0.6, 0.3), rgba(dark, 0.55));
    }
    for (const dx of [0, 6]) form(c, plank(x + dx + 2.6, y + 1.2, 1, 9.8, 0.5), rgba(dark, 0.3));
    form(c, oval([x, y], 1.5), hole);
  }
  for (const [x, y] of [[0, 120], [120, 0], [120, 120]]) form(c, oval([x, y], 1.5), hole);
}, 5);
/** The bare cloth between the squares [column, row] from and to */
export function weave(ctx, kind = 'day', [c0, r0, c1, r1] = [0, 0, CLOTH.columns, CLOTH.rows]) {
  const picture = tile(kind);
  const side = TILE * CELL;
  for (let y = Math.floor(r0 / TILE); y * TILE < r1; y++) for (let x = Math.floor(c0 / TILE); x * TILE < c1; x++) ctx.drawImage(picture, x * side, y * side, side + 0.3, side + 0.3);
}

// ── stitches ──
const PAD = 5;
/** One cross stitch in one colour: two short strands over the square, the upper one from the lower left to the upper right */
const crossOf = (colour, kind) => art(`station 8 cross ${colour} ${kind}`, CELL + 2 * PAD, CELL + 2 * PAD, (c) => {
  c.translate(PAD, PAD);
  const yarn = matter(colour, mixHex(colour, '#fff4dc', 0.5), mixHex(colour, '#1a1240', 0.5));
  const off = [0, 0.4, -0.35][kind];
  strand(c, [[0.8 + off, 0.8], [6, 6.2], [11.2, 11.2 - off]], 4.6, { ...yarn, ground: mixHex(colour, '#1a1240', 0.16) }, { shadow: 0.3 });
  strand(c, [[0.8, 11.2 + off], [6, 5.7], [11.2 + off, 0.8]], 4.9, yarn, { shadow: 0.34 });
}, 5);
/** A pixel in the same colour: a small lamp of a screen */
const pixelOf = (colour) => art(`station 8 pixel ${colour}`, CELL, CELL, (c) => form(c, plank(0.7, 0.7, CELL - 1.4, CELL - 1.4, 1), colour, sh(0, 0, 6, 9, mixHex(colour, '#ffffff', 0.5), 0.5), sh(12, 12, 6, 6, mixHex(colour, '#0a0a2c', 0.4), 0.5)), 5);

/** Whatever draw(ctx) paints on a cloth of 1920 x 1296 as squares of the nearest colours of the palette: [{ c, r, colour }] */
export const squaresOf = (key, palette, draw) => memo(`squares ${key}`, () => {
  const FINE = 4; // it is painted four times as fine as the grid, and the middle of every square counts
  const [picture, ctx] = canvas(CLOTH.columns * FINE, CLOTH.rows * FINE);
  ctx.scale(FINE / CELL, FINE / CELL);
  draw(ctx);
  const { data } = ctx.getImageData(0, 0, picture.width, picture.height);
  const colours = palette.map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)));
  const list = [];
  for (let r = 0; r < CLOTH.rows; r++) for (let c = 0; c < CLOTH.columns; c++) {
    let [red, green, blue, there] = [0, 0, 0, 0];
    for (const [dx, dy] of [[1, 1], [2, 1], [1, 2], [2, 2]]) {
      const i = ((r * FINE + dy) * picture.width + c * FINE + dx) * 4;
      [red, green, blue, there] = [red + data[i] / 4, green + data[i + 1] / 4, blue + data[i + 2] / 4, there + data[i + 3] / 4];
    }
    if (there < 128) continue;
    const far = colours.map(([x, y, z]) => (x - red) ** 2 + (y - green) ** 2 + (z - blue) ** 2);
    list.push({ c, r, colour: palette[far.indexOf(Math.min(...far))] });
  }
  return list;
});
/** Sews the first `count` squares of a list. as(square) → { pixel 0..1, a, colour } changes single ones, seen = [column, row, column, row] that are in the picture */
export function sew(ctx, squares, count = squares.length, { as = null, seen = null } = {}) {
  const whole = ctx.globalAlpha;
  for (let i = 0; i < Math.min(squares.length, count); i++) {
    const square = squares[i];
    const { c, r } = square;
    if (seen && (c < seen[0] - 1 || c > seen[2] + 1 || r < seen[1] - 1 || r > seen[3] + 1)) continue;
    const look = as ? as(square) : square;
    const [pixel, a, colour] = [look.pixel ?? 0, look.a ?? 1, look.colour ?? square.colour];
    if (a <= 0) continue;
    if (pixel < 1) {
      ctx.globalAlpha = whole * a * (1 - pixel);
      ctx.drawImage(crossOf(colour, (c * 7 + r * 5) % 3), c * CELL - PAD, r * CELL - PAD, CELL + 2 * PAD, CELL + 2 * PAD);
    }
    if (pixel > 0) {
      ctx.globalAlpha = whole * a * pixel;
      const w = CELL * mix(0.5, 1, pixel);
      ctx.drawImage(pixelOf(colour), c * CELL + (CELL - w) / 2, r * CELL + (CELL - w) / 2, w, w);
    }
  }
  ctx.globalAlpha = whole;
}

// ── so close that one stitch fills the picture ──
const NEAR = 60; // px of the kept pictures for one px of the cloth
/** One square of the bare cloth as one sees it from very near: three ropes over darker ones, a hole at each corner. fine = how sharp */
const nearSquare = (fine) => art(`station 8 near weave ${fine}`, CELL, CELL, (c) => {
  const { ground, dark, lit, hole } = CLOTHS.day;
  const rope = matter(ground, lit, mixHex(dark, '#6d4052', 0.25), '#ffffff');
  form(c, plank(-1, -1, CELL + 2, CELL + 2), mixHex(dark, '#4b2c5e', 0.45));
  for (const x of [3.3, 6, 8.7]) strand(c, [[x, -1], [x, CELL + 1]], 2.5, { ...rope, ground: mixHex(ground, dark, 0.45), lit: ground }, { shadow: 0.2 });
  for (const y of [3.1, 6, 8.9]) strand(c, [[-1, y], [0, y + 0.1], [CELL / 2, y - 0.25], [CELL, y + 0.1], [CELL + 1, y]], 2.5, rope, { shadow: 0.35 });
  for (const [x, y] of [[0, 0], [CELL, 0], [0, CELL], [CELL, CELL]]) form(c, oval([x, y], 1.7, 1.7, 0, 40), mixHex(hole, '#1d1540', 0.4), sh(x - 1, y - 1.7, x, y + 0.4, '#1a1240', 0.8));
}, fine);
/** The upper and the lower strand of one stitch from very near, round the middle of its square, PAD px larger than the square on every side */
const nearCross = (colour, fine) => art(`station 8 near cross ${colour} ${fine}`, CELL + 2 * PAD, CELL + 2 * PAD, (c) => {
  c.translate(PAD, PAD);
  const yarn = matter(colour, mixHex(colour, '#fff4dc', 0.5), mixHex(colour, '#1a1240', 0.5));
  strand(c, [[0.8, 0.8], [6, 6.2], [11.2, 11.2]], 4.6, { ...yarn, ground: mixHex(colour, '#1a1240', 0.16) }, { shadow: 0.3 });
  strand(c, [[0.8, 11.2], [6, 5.7], [11.2, 0.8]], 4.9, yarn, { shadow: 0.34 });
}, fine);
/** One such stitch whose square is `wide` px wide, round x, y */
export function crossNear(ctx, x, y, wide, colour) {
  const k = wide / CELL;
  ctx.drawImage(nearCross(colour, NEAR * 0.75), x - (CELL / 2 + PAD) * k, y - (CELL / 2 + PAD) * k, (CELL + 2 * PAD) * k, (CELL + 2 * PAD) * k);
}
/** The cloth with some squares sewn, drawn sharp for a look from very near. In units of the cloth, only what is in the picture */
export function clothNear(ctx, squares) {
  const { a, b, c, d, e, f } = ctx.getTransform();
  const [scale, shift] = [Math.hypot(a, b), a * d - b * c];
  const spots = [[0, 0], [ctx.canvas.width, 0], [0, ctx.canvas.height], [ctx.canvas.width, ctx.canvas.height]].map(([x, y]) => [(d * (x - e) - c * (y - f)) / shift, (a * (y - f) - b * (x - e)) / shift]);
  const [left, right] = [Math.min, Math.max].map((most) => Math.floor(most(...spots.map(([x]) => x)) / CELL));
  const [top, bottom] = [Math.min, Math.max].map((most) => Math.floor(most(...spots.map(([, y]) => y)) / CELL));
  const fine = scale > 16 ? NEAR : 15;
  const seam = 0.6 / scale;
  for (let r = top; r <= bottom; r++) for (let q = left; q <= right; q++) ctx.drawImage(nearSquare(fine), q * CELL, r * CELL, CELL + seam, CELL + seam);
  for (const square of squares) if (square.c >= left - 1 && square.c <= right + 1 && square.r >= top - 1 && square.r <= bottom + 1) ctx.drawImage(nearCross(square.colour, fine === NEAR ? NEAR * 0.75 : fine), square.c * CELL - PAD, square.r * CELL - PAD, CELL + 2 * PAD, CELL + 2 * PAD);
}

// ── the sampler ──
const GLYPHS = {
  L: ['####.....', '.##......', '.##......', '.##......', '.##......', '.##......', '.##......', '.##......', '.##.....#', '.##....##', '#########'],
  E: ['#########', '.##....##', '.##.....#', '.##......', '.##..#...', '.#####...', '.##..#...', '.##......', '.##.....#', '.##....##', '#########'],
  A: ['....#....', '...###...', '...###...', '..#.##...', '..#.##...', '..#..##..', '.######..', '.#...##..', '.#...##..', '.#....##.', '###..####'],
  R: ['#######..', '.##...##.', '.##....##', '.##....##', '.##...##.', '.######..', '.##.##...', '.##..##..', '.##...##.', '.##...##.', '####...##'],
  N: ['###...###', '.###...#.', '.###...#.', '.####..#.', '.#.##..#.', '.#.###.#.', '.#..##.#.', '.#..####.', '.#...###.', '.#...###.', '###...##.'],
  T: ['#########', '##.###.##', '#..###..#', '...###...', '...###...', '...###...', '...###...', '...###...', '...###...', '...###...', '..#####..'],
  D: ['#######..', '.##...##.', '.##....##', '.##....##', '.##....##', '.##....##', '.##....##', '.##....##', '.##....##', '.##...##.', '#######..'],
};
const PLUM = '#5f2f70';
/** A line of letters, 22 squares high, sewn letter by letter and column by column */
function lettersOf(text, c, r) {
  const list = [];
  let left = c;
  for (const letter of text) {
    if (letter === ' ') { left += 10; continue; }
    const glyph = GLYPHS[letter];
    for (let x = 0; x < 18; x++) for (let step = 0; step < 22; step++) {
      const y = x % 2 ? 21 - step : step; // down one column, up the next
      if (glyph[y >> 1][x >> 1] === '#') list.push({ c: left + x, r: r + y, colour: PLUM });
    }
    left += 21;
  }
  return list;
}
export const TRADE_END = [119, 51]; // the square after the last letter
export const LETTERS = memo('sampler letters', () => [...lettersOf('LEARN A', 13, 9), ...lettersOf('TRADE', 13, 40)]);
const SHELLS = ['#f3ecf2', '#c5b8dc', '#8d80b8', '#2f3274'];
/** The robot of the sampler, its size, and the hole in its chest: x, y = middle in units of the cloth */
export const SMALL = { x: 1500, y: 1258, h: 460 };
export const inHole = (dx, dy) => Math.abs(dx) + 0.8 * Math.abs(dy) < 66 + 12 * Math.sin(dx * 0.11 + 1) + 14 * Math.sin(dy * 0.14) && Math.abs(dy) < 72; // units of its body round its breastbone
export const robotSquares = (key, { x, y, h }) => memo(`robot squares ${key}`, () => {
  const all = squaresOf(`robot ${key}`, SHELLS, (c) => robotF(c, x, y, h, { who: SHELL.day, lamp: [x - 900, y - 1600], left: { to: [-236, -470], pose: 'rest' }, right: { to: [236, -470], pose: 'rest' }, disc: false, eye: 0 }));
  const hole = (square) => inHole((((square.c + 0.5) * CELL - x) * 1000) / h, (((square.r + 0.5) * CELL - y) * 1000) / h + 690);
  return { body: all.filter((square) => !hole(square)).sort((a, b) => b.r - a.r || (a.r % 2 ? a.c - b.c : b.c - a.c)), hole: all.filter(hole).sort((a, b) => b.r - a.r || a.c - b.c) };
});
export const HANDS = memo('sampler hands', () => squaresOf('hands', ['#f8ca97', '#d29a6c', '#a06a4c', '#6b4036', '#f4c04a', '#c08030'], (c) => {
  for (const [x, mirror] of [[430, false], [820, true]]) handT(c, x, 1110, 1.32, { who: YOURS, pose: 'open', palm: true, mirror, angle: -Math.PI / 2 + (mirror ? 0.12 : -0.12), lamp: [500, 200], arm: 300, armR: [44, 62] });
}).sort((a, b) => a.c + a.r * 0.6 - b.c - b.r * 0.6).reverse());
/** The middle of the very last stitch, on the cloth */
export const LAST = [(HANDS.at(-1).c + 0.5) * CELL, (HANDS.at(-1).r + 0.5) * CELL];

/** The finished parts as kept pictures: 'letters' | 'robot' | 'hands' | 'cyan' */
const layer = (name) => art(`sampler ${name}`, CLOTH.w, CLOTH.h, (c) => {
  if (name === 'cloth') {
    weave(c);
    form(c, plank(0, 0, CLOTH.w, CLOTH.h), null, sh(200, 100, 1900, 1300, '#a3627a', 0.4), sh(900, 700, 0, 0, '#fff6dc', 0.35));
  }
  if (name === 'letters') sew(c, LETTERS);
  if (name === 'robot') sew(c, robotSquares('small', SMALL).body);
  if (name === 'hands') sew(c, HANDS);
  if (name === 'cyan') sew(c, robotSquares('small', SMALL).hole.map((square) => ({ ...square, colour: '#3fc3dc' })));
}, 1);
/** How far everything is sewn, each 0..1 */
export function sampler(ctx, { letters = 1, robot = 1, hands = 1, cyan = 0 } = {}) {
  ctx.drawImage(layer('cloth'), 0, 0);
  const lists = { letters: () => LETTERS, robot: () => robotSquares('small', SMALL).body, hands: () => HANDS };
  for (const [name, share] of Object.entries({ letters, robot, hands })) {
    if (share >= 1) ctx.drawImage(layer(name), 0, 0);
    else if (share > 0) sew(ctx, lists[name](), Math.round(share * lists[name]().length));
  }
  if (cyan > 0) ctx.drawImage(layer('cyan'), 0, 0);
}
/** The square that is sewn at the moment, as a spot on the cloth */
export const sewnAt = (list, share) => {
  const near = list.slice(Math.max(0, Math.floor(share * list.length) - 14), Math.max(1, Math.floor(share * list.length)));
  return near.length ? [near.reduce((sum, { c }) => sum + c, 0) / near.length * CELL + 6, near.reduce((sum, { r }) => sum + r, 0) / near.length * CELL + 6] : [list[0].c * CELL, list[0].r * CELL];
};

const FRAME = matter('#a8644e', '#ffd9a0', '#51305a', '#fff6dc');
export const RIM = 62;
/** The wooden frame round the cloth, in units of the cloth. lamp in the same units */
export function woodenFrame(ctx, lamp = [-400, -700]) {
  const { w, h } = CLOTH;
  for (const outline of [[[-RIM, -RIM], [w + RIM, -RIM], [w, 0], [0, 0]], [[w + RIM, -RIM], [w + RIM, h + RIM], [w, h], [w, 0]], [[-RIM, h + RIM], [w + RIM, h + RIM], [w, h], [0, h]], [[-RIM, -RIM], [0, 0], [0, h], [-RIM, h + RIM]]]) part(ctx, outline, FRAME, lamp, { edge: 0.03, wrap: 0.4 });
  form(ctx, plank(0, 0, w, 12), rgba('#1a1240', 0.4));
  form(ctx, plank(0, 0, 12, h), rgba('#1a1240', 0.3));
}
/** Draws in units of a cloth that hangs with its middle at x, y and is w px wide */
export const onCloth = (ctx, { x, y, w }, draw) => scaled(ctx, x - w / 2, y - (w * CLOTH.h) / CLOTH.w / 2, w / CLOTH.w, draw);
/** Where a spot of the cloth is in the picture */
export const clothSpot = ({ x, y, w }, [px, py]) => [x + ((px - CLOTH.w / 2) * w) / CLOTH.w, y + ((py - CLOTH.h / 2) * w) / CLOTH.w];
/** A loose curve between two spots that hangs through by `sag` */
export const slack = (a, b, sag, count = 40) => spline([a, [mix(a[0], b[0], 0.3), mix(a[1], b[1], 0.3) + sag * 0.8], [mix(a[0], b[0], 0.7), mix(a[1], b[1], 0.7) + sag], b], count);
