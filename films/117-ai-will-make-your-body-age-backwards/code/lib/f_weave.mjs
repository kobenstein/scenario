// S.05: under the glass of the dish. Skin cells pull golden fibres behind them like weavers, the net grows dense, and some of them glide faster.
import { art, blob, clamp, form, H, halo, mix, prng, s2, soft, spline } from '../../../../bausatz/index.mjs';
import { dusk, lineOf, page, upTo } from './f_kit.mjs';
import { body, fade, rim } from './signs.mjs';

const YOUNG = ['#e8a548', '#fff0b8', '#8a4434', '#b0602c', '#ffe6a0'];
const DULL = ['#7a6aa8', '#d0bfe6', '#3a2f6c', '#4a3c7c', '#a898cc'];
/** A skin cell: a flat star with long arms and a kernel, 700 px wide, its front to the right */
const cellArt = (kind, bright) => art(`f skin cell ${kind} ${bright}`, 820, 520, (c) => {
  const random = prng(500 + kind * 13);
  const [base, lit, dark, kernel, shine] = bright ? YOUNG : DULL;
  c.translate(410, 260);
  const arms = [[372, -18], [300, 96], [-60, 168], [-352, 70], [-388, -44], [-120, -150], [220, -128]].map(([x, y]) => [x * (0.84 + 0.2 * random()), y * (0.8 + 0.5 * random())]);
  const outline = arms.flatMap(([x, y], i) => {
    const [nx, ny] = arms[(i + 1) % arms.length];
    const long = Math.hypot(x, y) || 1;
    const [ox, oy] = [(-y / long) * 13, (x / long) * 13];
    return [[x - ox, y - oy], [x + ox, y + oy], [((x + nx) / 2) * 0.44, ((y + ny) / 2) * 0.62]];
  });
  const shape = (q) => blob(q, outline);
  body(c, shape, base, fade(-90, -210, 60, 40, lit, 0.85), fade(140, 240, -30, 10, dark, 0.8), rim(shape, lit, 15, 0.7));
  c.save();
  c.beginPath();
  shape(c);
  c.clip();
  for (let i = 0; i < 15; i++) { const y = -90 + i * 13; lineOf(c, spline([[-330, y * 1.2 + 20], [-60, y * 0.72], [330, y * 0.9 - 10]], 20), [[2.6, i % 2 ? lit : dark, 0.34]]); }
  c.restore();
  body(c, (q) => q.ellipse(-8, 2, 74, 52, -0.12, 0, 7), kernel, fade(-60, -60, 10, 10, shine, 0.9), rim((q) => q.ellipse(-8, 2, 74, 52, -0.12, 0, 7), dark, 9, 0.6));
  for (const [x, y] of [[-26, -8], [16, 12]]) form(c, (q) => q.ellipse(x, y, 12, 9, 0, 0, 7), dark);
}, 1);
const farCell = (kind) => soft(`f far cell ${kind}`, 820, 520, (c) => c.drawImage(cellArt(kind, kind % 2), 0, 0), 14);

/** Tracks of the cells over the glass from left to right: [height at the left, middle, right, speed class 1 fast 0 same, kind, size, start 0..1] */
const TRACKS = [
  [170, 250, 190, 0, 0, 0.62, 0.16], [420, 330, 372, 1, 1, 0.9, 0.1], [690, 610, 660, 0, 2, 0.74, 0.3], [560, 520, 450, 1, 3, 0.66, 0.36], [905, 830, 900, 1, 4, 0.98, 0.02], [300, 420, 560, 0, 5, 0.56, 0.42], [790, 740, 560, 1, 6, 0.7, -0.08],
].map(([a, b, c, fast, kind, size, start]) => ({ fast, kind, size, start, line: spline([[-380, a], [420, (a + b) / 2 + 24], [960, b], [1500, (b + c) / 2 - 24], [2320, c]], 120) }));
export const isFast = (i) => TRACKS[i].fast === 1;
const placeOn = (line, share) => { const at = clamp(share) * (line.length - 1); const i = Math.min(line.length - 2, Math.floor(at)); const [a, b] = [line[i], line[i + 1]]; return [mix(a[0], b[0], at - i), mix(a[1], b[1], at - i), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
/** The warp: fibres across, spun one after the other */
const WARP = (() => { const random = prng(505); return Array.from({ length: 46 }, (_, i) => { const x = -120 + (i / 45) * 2160 + 30 * (random() - 0.5); const lean = 200 * (random() - 0.5); return { late: random(), wide: 5 + 7 * random(), line: spline([[x + lean, -60], [x + 30 * (random() - 0.5), 300], [x - lean * 0.4, 700], [x - lean, H + 80]], 26) }; }); })();
const fibre = (ctx, line, wide, alpha = 1) => lineOf(ctx, line, [[wide, '#7a3f34', 0.85 * alpha], [wide * 0.7, '#d9963c', alpha], [wide * 0.26, '#ffeeb0', alpha]]);

/** The three fibres that become the frames of the next picture, as lines from top to bottom */
export const CHOSEN = [10, 23, 36].map((i) => WARP[i].line);
/** go(i) = way of cell i along its track · spun 0..1 = how dense the net is · hurry 0..1 = the fast ones trail light · still = without the cells */
export function weave(ctx, t, { go, spun, hurry = 0, cells = 1 }) {
  page(ctx, 'weave glass', (c) => {
    dusk(c, 640, 300, 1180, [[0, '#24184c'], [0.3, '#4a2a5e'], [0.58, '#8a4c5e'], [0.82, '#d08a58'], [1, '#ffd994']], { flat: 0.75, base: 0.06, grain: 0.34 });
  });
  for (const [k, x, y, w] of [[0, 1500, 150, 560], [1, 1180, 860, 620], [2, 300, 90, 480]]) ctx.drawImage(farCell(k), x - w / 2 + 30 * Math.sin(t * 0.4 + k), y - w * 0.32, w, w * 0.634);
  for (const [i, { late, wide, line }] of WARP.entries()) {
    const share = s2(clamp((spun * 1.5 - late * 0.95) / 0.55));
    if (share > 0) fibre(ctx, upTo(i % 2 ? line : line.toReversed(), share), wide, 0.9);
  }
  TRACKS.forEach(({ line, size, fast }, i) => { // what each one leaves behind
    const upto = go(i);
    if (upto <= 0) return;
    for (let k = -2; k <= 2; k++) {
      const trail = line.slice(0, Math.max(2, Math.ceil(clamp(upto - 0.05) * 120))).map(([x, y], n) => [x, y + k * 17 * size + 7 * Math.sin(n * 0.19 + k * 1.7 + i)]);
      fibre(ctx, trail, (k ? 8 : 12) * size, 1);
    }
    if (fast && hurry > 0) { // the quick ones shine along their last stretch
      const last = line.slice(Math.max(0, Math.floor((upto - 0.2) * 120)), Math.max(2, Math.ceil(upto * 120)));
      if (last.length > 1) lineOf(ctx, last, [[46 * size, '#ffd98a', 0.3 * hurry], [16 * size, '#fff6d6', 0.75 * hurry]]);
    }
  });
  if (cells > 0) TRACKS.forEach(({ line, size, fast, kind }, i) => {
    const [x, y, turn] = placeOn(line, go(i));
    if (fast) halo(ctx, x, y, 420 * size, '#ffb84e', (0.4 + 0.35 * hurry) * cells, { grain: 0.3 });
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn + 0.05 * Math.sin(t * 1.4 + i * 2));
    const pull = 1 + 0.05 * Math.sin(t * (fast ? 5 : 2.6) + i); // it stretches and gathers itself
    ctx.scale(size * pull * (1 + 0.1 * hurry * fast), size / pull);
    ctx.globalAlpha *= cells;
    ctx.drawImage(cellArt(kind, fast), -410, -260);
    ctx.restore();
  });
}
/** Where cell i starts */
export const startOf = (i) => TRACKS[i].start;
