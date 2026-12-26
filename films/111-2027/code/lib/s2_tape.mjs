// The recipe: a paper tape with the letters A C G T on it, on any way through the picture. It comes out of the spot on the skin (2.02), winds round the ampoule (2.03), lies wet in the rain (2.27) and runs out of the disc (2.30).
import { art, clamp, form, memo, mix, mixHex, P, prng, rgba, trace, type } from '../../../../bausatz/index.mjs';

/** Letter number i of the recipe. The first eight are the ones that can be read in the spot: A C G T T A G C */
export const letterAt = (i) => {
  if (i >= 0 && i < 8) return 'ACGTTAGC'[i];
  const all = memo('the whole recipe', () => {
    const random = prng(1914);
    return Array.from({ length: 4099 }, () => 'ACGT'[Math.floor(random() * 4)]);
  });
  return all[((i % all.length) + all.length) % all.length];
};
const BOX = [110, 130];
/** One letter as a frozen picture, so that hundreds of them cost nothing */
export const glyph = (letter, tone) => art(`recipe letter ${letter} ${tone}`, ...BOX, (c) => type(c, letter, BOX[0] / 2, 112, { size: 130, font: 'sans', weight: 800, color: tone, align: 'center' }), 1.4);

/** Gives every row its middle and its distance from the beginning. Rows that already know their distance (s) keep it */
function measured(rows) {
  const all = rows.map((row) => ({ ...row, here: [(row.a[0] + row.b[0]) / 2, (row.a[1] + row.b[1]) / 2] }));
  let sum = 0;
  all.forEach((row, i) => {
    if (i) sum += Math.hypot(row.here[0] - all[i - 1].here[0], row.here[1] - all[i - 1].here[1]);
    row.s ??= sum;
  });
  return all;
}

/** A smooth line through a few points, as many small steps */
export function flowing(points, count = 60) {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))];
  return Array.from({ length: count + 1 }, (_, n) => {
    const place = (n / count) * (points.length - 1);
    const i = Math.min(points.length - 2, Math.floor(place));
    const u = place - i;
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return [0, 1].map((axis) => 0.5 * (2 * p1[axis] + (p2[axis] - p0[axis]) * u + (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * u * u + (3 * p1[axis] - p0[axis] - 3 * p2[axis] + p3[axis]) * u ** 3));
  });
}
/** Length of a line of points */
export const lengthOf = (points) => points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);
/** The part of a line between two distances from its beginning, with the exact ends */
export function partOf(points, from, until) {
  const part = [];
  let sum = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [one, two] = [points[i], points[i + 1]];
    const long = Math.hypot(two[0] - one[0], two[1] - one[1]) || 1e-6;
    const [u0, u1] = [clamp((from - sum) / long), clamp((until - sum) / long)];
    if (u1 > u0) {
      if (!part.length) part.push([mix(one[0], two[0], u0), mix(one[1], two[1], u0)]);
      part.push([mix(one[0], two[0], u1), mix(one[1], two[1], u1)]);
    }
    sum += long;
  }
  return part;
}

/** Rows of a tape that follows a line on the screen: points = [[x, y], …], wide = px or a function of 0..1 along the way, turning(u) = 1: we see its face, 0: its edge, below 0: its back · light(u) −1 … 1 · start = its distance at the first point */
export function along(points, wide, { turning = () => 1, light = () => 0, start = 0 } = {}) {
  let s = start;
  return points.map(([x, y], i) => {
    const [px, py] = points[Math.max(0, i - 1)];
    const [nx, ny] = points[Math.min(points.length - 1, i + 1)];
    if (i) s += Math.hypot(x - px, y - py);
    const long = Math.hypot(nx - px, ny - py) || 1;
    const u = i / (points.length - 1);
    const half = ((typeof wide === 'function' ? wide(u) : wide) / 2) * turning(u);
    const [ox, oy] = [((ny - py) / long) * half, (-(nx - px) / long) * half];
    return { a: [x + ox, y + oy], b: [x - ox, y - oy], light: light(u), face: half >= 0, s };
  });
}

/**
 * Rows of a tape wound round something upright. x, y = the middle of its beginning (on the left), r = radius, rise = px it climbs per turn, wide = px, squash = how flat the turns look
 * from, until = the turns that are there · start = distance along the tape where the winding begins
 * Returns a list of runs: part 'back' = behind the thing, 'front' = before it. The letters go on from run to run, because every row knows how far it is along the tape
 */
export function wound(x, y, r, { from = 0, until = 3, rise = 190, wide = 110, squash = 0.2, start = 0, part = 'front', steps = 40 } = {}) {
  const runs = [];
  if (until <= from) return runs;
  let run = [];
  const places = [from];
  for (let n = Math.floor(from * steps) + 1; n < until * steps; n++) places.push(n / steps);
  places.push(until);
  for (const turn of places) {
    const angle = turn * 2 * Math.PI;
    const front = Math.sin(angle + 1e-6) >= 0;
    const middle = y - turn * rise + r * squash * Math.sin(angle);
    const px = x - r * Math.cos(angle);
    const row = { a: [px, middle - wide / 2], b: [px, middle + wide / 2], light: front ? -0.8 * Math.abs(Math.cos(angle)) ** 3 : -0.55, face: front, squeeze: Math.abs(Math.sin(angle)), s: start + angle * r };
    if (front === (part === 'front')) run.push(row);
    else if (run.length) {
      runs.push([...run, { ...row, face: part === 'front' }]);
      run = [];
    }
  }
  if (run.length > 1) runs.push(run);
  return runs;
}

/** Lighter and darker where the tape bends. A piece that runs from one side to the other gets it as one gradient, so that no stripes can be seen. Any other piece gets it in small steps */
function bends(ctx, rows, bright, shade) {
  const [first, last] = [rows[0], rows.at(-1)];
  const [x0, x1] = [first.here[0], last.here[0]];
  const way = Math.sign(x1 - x0);
  const level = Math.abs(x1 - x0) > 2 && rows.every(({ here, squeeze }, i) => {
    if (!i) return true;
    const [dx, dy] = [way * (here[0] - rows[i - 1].here[0]), Math.abs(here[1] - rows[i - 1].here[1])];
    return squeeze === undefined ? dx >= 1.2 * dy : dx >= 0;
  });
  if (level) {
    if (rows.every(({ light }) => Math.abs(light) < 0.02)) return;
    const across = ctx.createLinearGradient(x0, 0, x1, 0);
    for (const { here, light } of rows) across.addColorStop(clamp((here[0] - x0) / (x1 - x0)), rgba(light > 0 ? bright : shade, Math.min(1, Math.abs(light))));
    ctx.fillStyle = across;
    ctx.beginPath();
    trace(ctx, [...rows.map((row) => row.a), ...rows.toReversed().map((row) => row.b)]);
    ctx.fill();
    return;
  }
  for (let i = 1; i < rows.length; i++) {
    const light = (rows[i - 1].light + rows[i].light) / 2;
    if (Math.abs(light) < 0.04) continue;
    ctx.fillStyle = rgba(light > 0 ? bright : shade, Math.round(Math.min(1, Math.abs(light)) * 24) / 24);
    ctx.beginPath();
    trace(ctx, [rows[i - 1].a, rows[i].a, rows[i].b, rows[i - 1].b]);
    ctx.fill();
  }
}

/** Where the free tape touches something it winds round, its edges stand upright as those of the winding do. So the two meet without a gap. s = the distance along the tape where they meet, over = px on which it turns that way */
export function meeting(rows, s, over = 200) {
  return rows.map((row) => {
    const share = clamp(1 - Math.abs(row.s - s) / over);
    if (share <= 0) return row;
    const middle = [(row.a[0] + row.b[0]) / 2, (row.a[1] + row.b[1]) / 2];
    const half = Math.hypot(row.a[0] - row.b[0], row.a[1] - row.b[1]) / 2;
    return { ...row, a: [mix(row.a[0], middle[0], share), mix(row.a[1], middle[1] - half, share)], b: [mix(row.b[0], middle[0], share), mix(row.b[1], middle[1] + half, share)] };
  });
}

/**
 * Draws the tape. rows = [{ a: [x, y] upper edge, b: [x, y] lower edge, light: −1 … 1 (how bright it is there), face: true = the printed side, s = distance along the tape }, …], from left to right where it has to be read
 * pitch = distance of two letters in px (default 0.62 of its width), shift = distance of letter 0 · lit(i, s) 0..1 = how much letter i already stands there
 * size = height of the letters as a share of the width · wet 0..1 = darker paper · count = at most so many letters
 */
export function tape(ctx, rows, { pitch = null, shift = 0, lit = () => 1, size = 0.66, paper = P.cream, shade = '#7f76bd', back = '#c3bae2', ink = '#1a1f66', bright = '#ffffff', wet = 0, count = 400 } = {}) {
  if (rows.length < 2) return;
  const all = measured(rows);
  const [face, reverse] = [mixHex(paper, '#9d98c9', 0.55 * wet), mixHex(back, '#6d66a8', 0.4 * wet)];
  let start = 0;
  for (let i = 1; i <= all.length; i++) { // the paper: one piece for every run of the same side
    if (i < all.length && all[i].face === all[start].face) continue;
    const run = all.slice(start, Math.min(all.length, i + 1));
    if (run.length > 1) {
      form(ctx, [...run.map((row) => row.a), ...run.toReversed().map((row) => row.b)], all[start].face ? face : reverse);
      bends(ctx, run, bright, shade);
    }
    start = i;
  }
  const step = pitch ?? 0.62 * Math.max(...all.map(({ a, b }) => Math.hypot(a[0] - b[0], a[1] - b[1])));
  const first = Math.ceil((all[0].s - shift) / step - 0.5);
  for (let i = first, j = 1; i < first + count; i++) {
    const s = (i + 0.5) * step + shift;
    if (s > all.at(-1).s) break;
    while (j < all.length - 1 && all[j].s < s) j++;
    const [one, two] = [all[j - 1], all[j]];
    const there = one.face ? clamp(lit(i, s)) : 0;
    if (there <= 0) continue;
    const u = clamp((s - one.s) / (two.s - one.s || 1));
    const at = (edge) => [mix(one[edge][0], two[edge][0], u), mix(one[edge][1], two[edge][1], u)];
    const [up, down] = [at('a'), at('b')];
    const [dx, dy] = [two.here[0] - one.here[0], two.here[1] - one.here[1]];
    const way = Math.hypot(dx, dy) || 1;
    const high = (Math.hypot(down[0] - up[0], down[1] - up[1]) * size) / BOX[1];
    if (high * BOX[1] < 2) continue;
    const flat = clamp(one.squeeze ?? 1, 0.05, 1);
    ctx.save();
    ctx.globalAlpha *= there;
    ctx.transform((dx / way) * high * flat, (dy / way) * high * flat, ((down[0] - up[0]) * size) / BOX[1], ((down[1] - up[1]) * size) / BOX[1], (up[0] + down[0]) / 2, (up[1] + down[1]) / 2);
    ctx.drawImage(glyph(letterAt(i), ink), -BOX[0] / 2, -BOX[1] / 2, ...BOX);
    ctx.restore();
  }
}
