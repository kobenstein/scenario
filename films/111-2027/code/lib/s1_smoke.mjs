// Writing made of smoke: a pilot's alphabet of single strokes, filled with puffs that can drift, scatter and form something else.
import { art, clamp, form, memo, orb, prng, spline } from '../../../../bausatz/index.mjs';

const TURN = 2 * Math.PI;
const arc = (cx, cy, rx, ry, from, to, count = 22) => Array.from({ length: count + 1 }, (_, i) => { const a = (from + ((to - from) * i) / count) * TURN; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const bow = (points, count = 26) => spline(points, count);
/** [width, strokes…]: capital height 1, the line it stands on at y = 0, up is negative. Angles in turns, 0 = right, 0.25 = down */
const LETTERS = {
  A: [0.72, [[0, 0], [0.36, -1], [0.72, 0]], [[0.125, -0.33], [0.595, -0.33]]],
  C: [0.78, arc(0.46, -0.5, 0.46, 0.5, -0.12, -0.88)],
  D: [0.74, [[0, 0], [0, -1], [0.24, -1], ...arc(0.24, -0.5, 0.5, 0.5, -0.25, 0.25), [0, 0]]],
  E: [0.54, [[0.54, -1], [0, -1], [0, 0], [0.54, 0]], [[0, -0.52], [0.45, -0.52]]],
  H: [0.66, [[0, -1], [0, 0]], [[0.66, -1], [0.66, 0]], [[0, -0.51], [0.66, -0.51]]],
  I: [0.02, [[0.01, -1], [0.01, 0]]],
  M: [0.86, [[0, 0], [0.05, -1], [0.43, -0.28], [0.81, -1], [0.86, 0]]],
  N: [0.66, [[0, 0], [0, -1], [0.66, 0], [0.66, -1]]],
  O: [0.96, arc(0.48, -0.5, 0.48, 0.5, -0.25, 0.75, 34)],
  P: [0.56, [[0, 0], [0, -1], [0.28, -1], ...arc(0.28, -0.73, 0.28, 0.27, -0.25, 0.25), [0, -0.46]]],
  R: [0.6, [[0, 0], [0, -1], [0.28, -1], ...arc(0.28, -0.73, 0.28, 0.27, -0.25, 0.25), [0, -0.46]], [[0.26, -0.46], [0.6, 0]]],
  S: [0.56, bow([[0.54, -0.82], [0.42, -0.97], [0.24, -1], [0.07, -0.9], [0.06, -0.7], [0.24, -0.55], [0.44, -0.43], [0.55, -0.27], [0.48, -0.08], [0.28, 0], [0.1, -0.04], [0, -0.18]])],
  T: [0.68, [[0, -1], [0.68, -1]], [[0.34, -1], [0.34, 0]]],
  Y: [0.7, [[0, -1], [0.35, -0.47], [0.7, -1]], [[0.35, -0.47], [0.35, 0]]],
  0: [0.68, arc(0.34, -0.5, 0.34, 0.5, -0.25, 0.75, 34)],
  1: [0.27, [[0, -0.77], [0.27, -1], [0.27, 0]]],
  Z: [0.6, [[0, -1], [0.6, -1], [0, 0], [0.6, 0]]],
  '?': [0.56, bow([[0, -0.76], [0.06, -0.92], [0.27, -1], [0.48, -0.93], [0.56, -0.74], [0.47, -0.57], [0.33, -0.46], [0.28, -0.36], [0.28, -0.25]]), [[0.275, -0.035], [0.285, -0.03]]],
  '“': [0.2, [[0.02, -0.84], [0, -0.92], [0.05, -1.04]], [[0.2, -0.84], [0.18, -0.92], [0.23, -1.04]]],
  '”': [0.2, [[0.03, -1.02], [0.05, -0.95], [0, -0.83]], [[0.21, -1.02], [0.23, -0.95], [0.18, -0.83]]],
};
const GAP = 0.28;
const SPACE = 0.5;

/** How wide a line gets when its capitals are 1 high */
export const lineWidth = (text) => [...text].reduce((sum, letter, i) => sum + (letter === ' ' ? SPACE - GAP : LETTERS[letter][0] + (i ? GAP : 0)), 0);

/**
 * A line of smoke writing as `count` places along its strokes, in the order in which it is written: [x, y, word, share of the word].
 * (x, y) = left end of the line it stands on, high = height of the capitals. Dots (?) get more than their share, or they would vanish.
 */
export function written(text, x, y, high, count) {
  const strokes = [];
  let [at, word] = [0, 0];
  for (const letter of text) {
    if (letter === ' ') { at += SPACE - GAP; word++; continue; }
    const [wide, ...lines] = LETTERS[letter];
    if (at) at += GAP;
    for (const points of lines) {
      const line = points.map(([px, py]) => [x + (at + px) * high, y + py * high]);
      const gone = [0];
      for (let i = 1; i < line.length; i++) gone.push(gone[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
      strokes.push({ line, gone, long: Math.max(gone.at(-1), 0.12 * high), word });
    }
    at += wide;
  }
  const all = strokes.reduce((sum, { long }) => sum + long, 0);
  const places = [];
  let before = 0;
  for (const { line, gone, long, word: own } of strokes) {
    const many = Math.round(((before + long) / all) * count) - Math.round((before / all) * count);
    before += long;
    for (let n = 0; n < many; n++) {
      const way = ((n + 0.5) / many) * gone.at(-1);
      let i = 0;
      while (i < gone.length - 2 && gone[i + 1] < way) i++;
      const u = clamp((way - gone[i]) / (gone[i + 1] - gone[i] || 1));
      places.push([line[i][0] + (line[i + 1][0] - line[i][0]) * u, line[i][1] + (line[i + 1][1] - line[i][1]) * u, own]);
    }
  }
  const first = {};
  const many = {};
  places.forEach(([, , own], i) => { first[own] ??= i; many[own] = (many[own] ?? 0) + 1; });
  return places.map(([px, py, own], i) => [px, py, own, (i - first[own]) / many[own]]);
}

const puff = (colour) => art(`puff of smoke ${colour}`, 128, 128, (c) => form(c, (q) => q.rect(0, 0, 128, 128), null, orb(64, 64, 64, colour, 1, 0.62)), 1);
/** A cloud that goes away. gone 0 … 1 = the whole cloud, n = one of natures() → 0 … 1 = this puff. Each has its own moment, so the cloud breaks up; if all of them grew faint together, it would stay thick for a long time, turn grey and then vanish at once */
export const parting = (gone, n) => clamp((gone - 0.55 * n.a) / 0.45);
/** What every puff has of its own, always the same: size, a little place beside the line, a rhythm */
export const natures = memo.bind(null, 'natures of the puffs', () => {
  const random = prng(1903);
  return Array.from({ length: 1400 }, () => ({ size: 0.72 + 0.56 * random(), dx: random() - 0.5, dy: random() - 0.5, beat: random() * TURN, a: random(), b: random() - 0.5, c: random() - 0.5 }));
});
/**
 * Draws puffs [x, y, radius, alpha]: first their shaded side, then their body, then the side to the light, so that they grow together like a cloud.
 * tones = [shade, body, light] · sun = [dx, dy], the direction to the light, about 1 long
 */
export function smoke(ctx, puffs, { tones = ['#7fa9de', '#dce9fa', '#fffdf4'], sun = [0.5, -0.8] } = {}) {
  const before = ctx.globalAlpha;
  const [shade, body, light] = tones.map(puff);
  for (const [picture, size, off, strong] of [[shade, 1.12, -0.24, 0.95], [body, 0.92, 0.12, 0.9], [light, 0.6, 0.42, 0.9]]) {
    for (const [x, y, r, a] of puffs) {
      if (a <= 0.01) continue;
      const own = r * size;
      ctx.globalAlpha = before * a * strong;
      ctx.drawImage(picture, x + sun[0] * off * r - own, y + sun[1] * off * r - own, 2 * own, 2 * own);
    }
  }
  ctx.globalAlpha = before;
}
