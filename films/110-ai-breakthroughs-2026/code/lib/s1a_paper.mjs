// Rows 1.29 to 1.31: a sheet of paper as wide as a square, and you with a pencil as long as a tree. First from the side, then the camera climbs until the sheet lies flat below us.
// World of the sheet: one unit = one inch, X right, Z towards us, Y up. The dots are counted for real: PAIRS says how many of them lie exactly one unit apart.
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, mix, personS, prng, q4, rgba, s2, sh, soft, spline, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { arm, box, dust, eye } from './s1a_parts.mjs';
import { GOLD, WHO } from './look.mjs';
import { walker } from './parking.mjs';

const YOU = WHO.you.look;
const SHADE = '#30275f'; // every shadow on the paper, dark enough for the shaded part of it too
/** The sun stands low on the left, a little behind: a thing `Y` high throws its shadow this far */
const SUN = [1.25, 0.34];

// ── the camera ──
const FIRST = { at: [-1.15, 0, 0.5], y: 690, k: 196, up: 29, far: 6.6 };
const ABOVE = { at: [5.2, 0, 0], y: 500, k: 186, up: 90, far: 15 };
export const camera = (t, when) => {
  const u = s2(lin(when.rise, when.flat, t));
  const near = s2(lin(when.exactly - 0.55, when.exactly - 0.05, t)) - s2(lin(when.apart, when.apart + 0.55, t));
  const [px, pz] = middle(PAIR);
  const k = Math.exp(mix(Math.log(mix(FIRST.k, ABOVE.k, u)), Math.log(780), near));
  const at = [mix(mix(FIRST.at[0], ABOVE.at[0], s2(lin(0.12, 1, u))), px, near), 0, mix(mix(FIRST.at[2], 0, u), pz, near)];
  return { ...eye({ at, px: [960, mix(mix(FIRST.y, ABOVE.y, u), 500, near)], k, up: mix(FIRST.up, ABOVE.up, u), far: mix(FIRST.far, ABOVE.far, u) }), near, u };
};
const flatTo = (see) => ([X, Z]) => see([X, 0, Z]).slice(0, 2);

// ── the dots ──
const [COLUMNS, ROWS] = [6, 4];
const COUNT = COLUMNS * ROWS;
const GRID = Array.from({ length: COUNT }, (_, i) => [2.7 + (i % COLUMNS), -1.5 + Math.floor(i / COLUMNS)]);
/** Where they lie before it gets neat: bent chains from left to right, every link one inch long */
const LOOSE = (() => {
  const random = prng(41);
  const all = [];
  for (let r = 0; r < ROWS; r++) {
    let [x, z] = [2.75 + 0.5 * (random() - 0.5), -1.62 + r * 1.12];
    const first = z;
    for (let c = 0; c < COLUMNS; c++) {
      all.push([x, z]);
      const angle = r === 1 && c === 2 ? 0.05 : (c % 2 ? -1 : 1) * (0.12 + 0.34 * random()) - 0.5 * (z - first);
      [x, z] = [x + Math.cos(angle), z + Math.sin(angle)];
    }
  }
  return all;
})();
const PAIR = [8, 9]; // the pair we look at from near
const middle = ([a, b]) => [(LOOSE[a][0] + LOOSE[b][0]) / 2, (LOOSE[a][1] + LOOSE[b][1]) / 2];
/** These still lie wrong when they fall. You push them where they belong: [dot, seconds after `many`, wrong by] */
const PUSHED = [[19, 0.25, [-0.2, 0.34]], [15, 0.72, [-0.12, 0.36]], [9, null, [0.32, -0.27]], [4, 1, [0.1, -0.36]], [11, 2, [0.36, -0.12]], [22, 3, [0.16, 0.36]]];
const pushes = (when) => PUSHED.map(([dot, later, off]) => ({ dot, off, at: later === null ? when.exactly + 0.04 : later < 1 ? when.many + later : when.apart + 0.28 + 0.3 * later }));
const fallen = (i, when) => when.dots - 0.12 + ((i * 7) % COUNT) * 0.068 + 0.05 * Math.sin(i * 5); // the second at which dot i lands
const landed = (t, i, when) => lin(fallen(i, when) - 0.32, fallen(i, when), t);
/** Where dot i lies now, and whether it rests */
function dotAt(i, t, when) {
  const neat = q4(lin(when.neat - 0.1 + 0.018 * (i % COLUMNS), when.neat + 0.28 + 0.018 * (i % COLUMNS), t));
  const push = pushes(when).find(({ dot }) => dot === i);
  const share = push ? 1 - s2(lin(push.at - 0.3, push.at, t)) : 0;
  const loose = push ? [LOOSE[i][0] + push.off[0] * share, LOOSE[i][1] + push.off[1] * share] : LOOSE[i];
  return [mix(loose[0], GRID[i][0], neat), mix(loose[1], GRID[i][1], neat)];
}
const PAIRS = Array.from({ length: COUNT }, (_, a) => Array.from({ length: COUNT }, (__, b) => [a, b])).flat().filter(([a, b]) => a < b);
const oneInch = ([ax, az], [bx, bz]) => Math.abs(Math.hypot(ax - bx, az - bz) - 1) < 0.004;
/** The pairs that are right, each with the second at which the ruler has found it */
function found(when) {
  const loose = PAIRS.filter(([a, b]) => oneInch(LOOSE[a], LOOSE[b]));
  const moved = pushes(when);
  const calm = loose.filter((pair) => !pair.some((i) => moved.some(({ dot }) => dot === i)));
  return loose.map((pair) => {
    const waits = pair.map((i) => moved.find(({ dot }) => dot === i)?.at ?? 0);
    return { pair, at: Math.max(...waits) + 0.02 || 0, order: calm.indexOf(pair) };
  }).map(({ pair, at, order }) => ({ pair, at: order >= 0 ? when.pairs - 0.75 + order * 0.15 : at }));
}

// ── things ──
const PENCIL = { long: 3.7, r: 0.17 };
/** The pencil from its point A to its end B, both in the world */
function pencil(ctx, see, A, B) {
  const [a, b] = [see(A), see(B)];
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const long = Math.hypot(dx, dy) || 1;
  const n = [-dy / long, dx / long];
  const at = (u, side) => { const r = PENCIL.r * mix(a[2], b[2], u); return [a[0] + dx * u + n[0] * r * side, a[1] + dy * u + n[1] * r * side]; };
  const strip = (from, to, low, high, colour, ...steps) => form(ctx, [at(from, low), at(to, low), at(to, high), at(from, high)], colour, ...steps);
  const up = n[1] < 0 ? 1 : -1; // which side looks at the sky
  strip(0.17, 0.9, -1, 1, '#2c8a86', sh(...at(0.5, up * 1.2), ...at(0.5, up * 0.1), '#a5e6cf', 0.75), sh(...at(0.5, -up * 1.2), ...at(0.5, 0), '#0f4152', 0.8));
  strip(0.17, 0.9, up * 0.36, up * 0.44, '#c9f3de');
  strip(0.17, 0.9, -up * 0.38, -up * 0.32, '#0f4152');
  strip(0.9, 0.95, -1.04, 1.04, '#a9a6b8', sh(...at(0.92, up), ...at(0.92, -up * 0.3), '#ffffff', 0.8));
  form(ctx, (c) => blob(c, [[...at(0.95, -1), 1], at(0.99, -0.95), at(1.005, 0), at(0.99, 0.95), [...at(0.95, 1), 1]]), '#d98a9f', sh(...at(0.98, up), ...at(0.98, -up * 0.4), '#ffdbe0', 0.8));
  form(ctx, [at(0, 0), at(0.17, -1), at(0.182, -0.6), at(0.165, -0.2), at(0.182, 0.25), at(0.165, 0.6), at(0.17, 1)], '#e2bd8b', sh(...at(0.14, up), ...at(0.14, -up * 0.5), '#fff0cb', 0.7));
  form(ctx, [at(0, 0), at(0.055, -0.33), at(0.055, 0.33)], '#363145');
}
const shadowOnPaper = (ctx, see, points, a = 0.4) => form(ctx, points.map(([X, Y, Z]) => see([X + SUN[0] * Y, 0, Z + SUN[1] * Y]).slice(0, 2)), rgba(SHADE, a));
const pencilShadow = (ctx, see, A, B, a) => {
  const [sa, sb] = [A, B].map(([X, Y, Z]) => see([X + SUN[0] * Y, 0, Z + SUN[1] * Y]));
  form(ctx, limb([[sa[0], sa[1]], [mix(sa[0], sb[0], 0.17), mix(sa[1], sb[1], 0.17)], [sb[0], sb[1]]], [2, PENCIL.r * sa[2], PENCIL.r * sb[2]], 24), rgba(SHADE, a));
};
const INCH = { long: 700, high: 190 };
/** The ruler: exactly one inch long. Its left end lies at 0, 0, its upper edge on the line between the two dots */
const ruler = () => art('1a ruler', INCH.long + 40, INCH.high + 40, (c) => {
  c.translate(20, 20);
  form(c, (q) => q.roundRect(0, 0, INCH.long, INCH.high, 8), '#caa37a', sh(0, -60, 0, 130, '#ffeccb', 0.8), sh(0, 230, 0, 110, '#7d5566', 0.5));
  for (let i = 1; i < 16; i++) form(c, box((INCH.long * i) / 16 - 2, 0, 4, i % 8 === 0 ? 62 : i % 4 === 0 ? 48 : i % 2 === 0 ? 36 : 24), '#4b3247');
}, 1.2);
/** From one pair to the next, then a while with the pair that we see from near */
function rulerAt(t, when) {
  const list = found(when).filter(({ at }) => at > 0).sort((a, b) => a.at - b.at);
  const next = list.findIndex(({ at }) => at > t);
  const now = next < 0 ? list.length : next;
  const spot = (i) => {
    const [a, b] = list[clamp(i, 0, list.length - 1)].pair.map((dot) => LOOSE[dot]).sort((p, q) => p[0] - q[0]);
    return [...a, Math.atan2(b[1] - a[1], b[0] - a[0])];
  };
  const pair = list.findIndex(({ pair: [a, b] }) => a === PAIR[0] && b === PAIR[1]);
  if (t > when.exactly - 0.75 && t < when.apart + 0.6) { // it lies ready and waits for the dot
    const u = s2(lin(when.exactly - 0.75, when.exactly - 0.4, t));
    const [from, to] = [spot(list.findLastIndex(({ at }) => at <= when.exactly - 0.75)), spot(pair)];
    return { x: mix(from[0], to[0], u), z: mix(from[1], to[1], u), turn: mix(from[2], to[2], u), high: Math.sin(Math.PI * u) };
  }
  const [from, to] = [spot(t < when.apart + 0.9 && t >= when.apart + 0.6 ? pair : now - 1), spot(now)];
  const [start, end] = [list[now - 1]?.at ?? list[0].at - 0.4, list[now]?.at ?? Infinity];
  const u = end === Infinity ? 0 : s2(lin(Math.max(start + 0.03, end - 0.3), end - 0.04, t));
  return { x: mix(from[0], to[0], u), z: mix(from[1], to[1], u), turn: mix(from[2], to[2], u), high: Math.sin(Math.PI * u) };
}

// ── the paper ──
/** Behind the far edge of the sheet: a desk in the morning, far too large to see it sharp */
const desk = () => soft('1a desk', W + 160, 560, (c) => {
  form(c, box(0, 0, W + 160, 560), '#8d6a86', sh(0, 40, 800, 200, '#ffcf9c', 0.85), sh(W + 160, 0, 1000, 300, '#463a72', 0.8));
  form(c, box(0, 250, W + 160, 310), '#84545f', sh(0, 260, 900, 420, '#f2b080', 0.75), sh(W + 160, 300, 1100, 460, '#3b2a5c', 0.8));
  form(c, (q) => { q.roundRect(1330, -120, 330, 420, 50); q.ellipse(1690, 90, 110, 120, 0, 0, 6.29); }, '#4f7f8d', sh(1310, 0, 1500, 60, '#d5f3e2', 0.7), sh(1800, 300, 1600, 200, '#2b3f66', 0.7));
  form(c, (q) => blob(q, [[330, 296, 1], [350, 60], [430, -30], [560, 40], [600, 296, 1]]), '#7fa06b', sh(320, 0, 460, 60, '#eaf3b4', 0.7), sh(620, 300, 500, 200, '#38586a', 0.7));
  form(c, limb([[1660, 300], [1980, 330], [2100, 420]], [6, 40, 70], 20), 'rgba(86,64,118,0.5)');
  form(c, limb([[590, 300], [860, 320], [1080, 350]], [40, 34, 4], 20), 'rgba(120,84,118,0.45)');
}, 16, 3);
const DIM = '#7f79a0'; // white paper where the sun does not reach it
const inShade = () => art('1a sheet in the shade', W, H, (c) => form(c, box(0, 0, W, H), DIM, sh(-260, -100, 900, 560, '#b0a9c9', 0.85), sh(W + 160, H + 100, 700, 340, '#5f588c', 0.5)), 1);
const inSun = () => art('1a sheet in the sun', W, H, (c) => form(c, box(0, 0, W, H), '#ffdfb0', sh(-200, -60, 1000, 560, '#fff4da', 0.9), sh(W + 200, H + 100, 900, 480, '#eeab8c', 0.75)), 1);
/** The sheet lies on a dark table, its two corners towards us are bent up */
const SHEET = { x0: -4.3, x1: 8.95, z0: -2.42, z1: 2.72, bent: 0.62 };
const CORNERS = [[SHEET.x1, -1], [SHEET.x0, 1]]; // [X, which way the sheet lies from there]
const { x0, x1, z0, z1, bent } = SHEET;
const EDGE = [[x0, z0], [x1, z0], [x1, z1 - bent], [x1 - bent, z1], [x0 + bent, z1], [x0, z1 - bent]];
export const SQUARED = '#c08420'; // the thin lines of the squares, dark enough for paper in the sun
/** The outline of the sheet in the picture */
export const sheetEdge = (see) => EDGE.map(flatTo(see));
const table = () => art('1a paper table', W, H, (c) => form(c, box(0, 0, W, H), '#4a3150', sh(-200, -100, 900, 500, '#8a5a66', 0.8), sh(W + 100, H + 60, 800, 400, '#231a3c', 0.85)), 1);
export function ground(ctx, see, t) {
  const flat = flatTo(see);
  const edge = sheetEdge(see);
  ctx.drawImage(table(), 0, 0);
  for (const Z of [-5, 3.5]) { // the joints between its boards
    const [a, b] = [flat([-14, Z]), flat([16, Z])];
    form(ctx, limb([a, b], [2.5, 2.5], 4), rgba('#170f2c', 0.6));
  }
  form(ctx, EDGE.map(([X, Z]) => flat([X + 0.13, Z + 0.1])), rgba('#120b26', 0.6));
  ctx.save();
  ctx.beginPath();
  trace(ctx, edge);
  ctx.clip();
  ctx.drawImage(inShade(), 0, 0);
  // the sun falls on it past the frame of a window: one slanting edge, which wanders while we count
  const away = 0.06 * (t - 190);
  ctx.beginPath();
  trace(ctx, [flat([-9, -4]), flat([9.1 + away, -4]), flat([7.6 + away, 4]), flat([-9, 4])]);
  ctx.clip();
  ctx.drawImage(inSun(), 0, 0);
  ctx.restore();
  form(ctx, limb([edge[0], edge[1]], [2.5, 2.5], 4), '#fff6e2');
  for (const [X, side] of CORNERS) {
    const [a, b] = [[X, z1 - bent], [X + side * bent, z1]];
    const tip = [X + side * bent * 0.86, z1 - bent * 0.8];
    const high = 0.24;
    form(ctx, [a, [tip[0] + SUN[0] * high, tip[1] + SUN[1] * high], b].map(flat), rgba(SHADE, 0.45));
    const [p, q, r] = [flat(a), see([tip[0], high, tip[1]]).slice(0, 2), flat(b)];
    form(ctx, (c) => { c.moveTo(...p); c.quadraticCurveTo(mix(p[0], q[0], 0.6), mix(p[1], q[1], 0.35), ...q); c.quadraticCurveTo(mix(r[0], q[0], 0.35), mix(r[1], q[1], 0.6), ...r); c.closePath(); }, '#e9d3c4', sh(...p, ...r, '#fffaf0', 0.8), sh(...q, mix(p[0], r[0], 0.5), mix(p[1], r[1], 0.5), '#a892b4', 0.5));
  }
}
function paper(ctx, see, { u = 1, t = 0 } = {}) {
  ground(ctx, see, t);
  if (u < 0.7) {
    const edge = see([0, 0, -8.6])[1];
    if (edge > -40) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-10, -10, W + 20, edge + 10);
      ctx.clip();
      ctx.drawImage(desk(), -80, edge - 452, W + 160, 560);
      ctx.restore();
      form(ctx, box(-10, edge - 5, W + 20, 9), '#b67f7c', sh(W, 0, 700, 0, '#4d3560', 0.8)); // the far edge of the table
    }
  }
}
/** The eraser in the corner, near the lens */
const eraser = () => art('1a eraser', 620, 420, (c) => {
  form(c, [[90, 150], [560, 60], [620, 300], [170, 420]], 'rgba(120,104,170,0.45)');
  form(c, (q) => blob(q, [[30, 120, 1], [470, 20, 1], [520, 210, 1], [90, 330, 1]]), '#dfa0ab', sh(20, 60, 260, 170, '#ffe9e2', 0.8), sh(520, 300, 300, 200, '#8d5c8c', 0.6));
  form(c, [[210, 79], [470, 20], [520, 210], [264, 281]], '#3d6f94', sh(200, 40, 360, 140, '#c5e6ee', 0.6), sh(540, 280, 380, 180, '#1f3767', 0.6));
}, 1);

// ── the number ──
const TWO = spline([[-3.35, -0.75], [-3.0, -1.35], [-2.35, -1.3], [-2.15, -0.7], [-2.6, 0.05], [-3.35, 0.95]], 26).concat(spline([[-3.35, 0.95], [-2.7, 0.93], [-1.95, 0.9]], 10));
const FIVE = [...spline([[-1.5, -1.22], [-0.9, -1.25], [-0.2, -1.3]], 8), ...spline([[-1.5, -1.22], [-1.55, -0.7], [-1.58, -0.22]], 8), ...spline([[-1.58, -0.22], [-0.95, -0.5], [-0.3, -0.1], [-0.3, 0.6], [-0.85, 1.0], [-1.6, 0.8]], 24)];
const [T1, F1] = [TWO.length, FIVE.length];
const written = (t, when) => (T1 + F1) * lin(when.number - 0.34, when.number + 0.26, t);
const nib = (n) => (n < T1 ? TWO[Math.min(T1 - 1, Math.floor(n))] : FIVE[Math.min(F1 - 1, Math.floor(n - T1))]);
function number(ctx, see, n) {
  const flat = flatTo(see);
  const strokes = [TWO.slice(0, n), ...(n > T1 ? [FIVE.slice(0, Math.min(8, n - T1)), FIVE.slice(8, n - T1)] : [])].filter((s) => s.length > 1);
  for (const stroke of strokes) for (const [wide, a] of [[0.1, 0.35], [0.066, 0.85]]) {
    form(ctx, limb(stroke.map(flat), stroke.map(([X, Z], i) => see([X, 0, Z])[2] * wide * (0.85 + 0.15 * Math.sin(i * 1.7))), Math.min(90, stroke.length * 4)), rgba('#2a2148', a));
  }
}

// ── you ──
const TALL = 2.1;
/** Second by second: where the point of the pencil is, where you stand, how steep you hold it */
function holding(t, when) {
  const caught = when.pencil + 0.28;
  const n = written(t, when);
  // the heavy pencil glides from the end of one stroke to the beginning of the next
  const [nx, nz] = [-3, -2, -1, 0, 1, 2, 3].map((step) => nib(written(t + step * 0.022, when))).reduce(([x, z], p) => [x + p[0] / 7, z + p[1] / 7], [0, 0]);
  const down = s2(lin(when.number - 0.62, when.number - 0.34, t)) * (1 - s2(lin(when.number + 0.26, when.number + 0.62, t)));
  const stagger = Math.exp(-2.6 * Math.max(0, t - caught)) * s2(lin(caught, caught + 0.14, t));
  const x = 0.95 + 0.42 * Math.sin((t - caught) * 7) * stagger + 0.24 * (nx + 1.8) * down;
  const z = 0.75 + 0.1 * (nz) * down;
  const hands = [x - 0.34, 1.42 - 0.24 * stagger * Math.abs(Math.sin((t - caught) * 7)), z + 0.12];
  const free = [hands[0] - 1.75, 1.5 + 0.35 * Math.sin((t - caught) * 5.4) * stagger, z + 0.1];
  const tip = [mix(free[0], nx, down), mix(free[1], 0, down), mix(free[2], nz, down)];
  return { x, z, hands, tip, stagger, caught, down, n };
}
const along = (tip, hands, long) => { const d = tip.map((v, i) => hands[i] - v); const size = Math.hypot(...d) || 1; return tip.map((v, i) => v + (d[i] / size) * long); };
function carrying(ctx, see, t, when, a = 1) {
  const { x, z, hands, tip, stagger, caught } = holding(t, when);
  const falls = 1 - lin(caught - 0.5, caught, t) ** 2; // it comes from above and turns while it falls
  const spin = 0.9 * falls;
  let [A, B] = [tip, along(tip, hands, PENCIL.long)];
  if (falls > 0) {
    const mid = A.map((v, i) => (v + B[i]) / 2);
    [A, B] = [A, B].map((p) => { const [dx, dy] = [p[0] - mid[0], p[1] - mid[1]]; return [mid[0] + dx * Math.cos(spin) - dy * Math.sin(spin), mid[1] + dx * Math.sin(spin) + dy * Math.cos(spin) + 2.3 * falls, p[2]]; });
  }
  ctx.save();
  ctx.globalAlpha *= a;
  // you run onto the sheet from the right and are there just in time to catch it
  const run = 5.6 * (1 - Math.sin((Math.PI / 2) * lin(when.start - 0.02, caught - 0.04, t)));
  const mine = x + run;
  const [fx, fy, k] = see([mine, 0, z]);
  const tall = TALL * k;
  // shadows first: yours and that of the pencil
  shadowOnPaper(ctx, see, [[mine - 0.26, 0, z], [mine - 0.3, 1.5, z], [mine - 0.16, 1.68, z], [mine - 0.17, 2.0, z], [mine, 2.14, z], [mine + 0.17, 2.0, z], [mine + 0.16, 1.68, z], [mine + 0.3, 1.5, z], [mine + 0.26, 0, z]], 0.42);
  pencilShadow(ctx, see, A, B, 0.42);
  const bend = 0.1 * stagger * Math.sin((t - caught) * 7) - 0.12 * clamp(run * 0.8);
  const walk = run > 0.02 ? { ph: -run * 0.62, amp: clamp(run * 2.5) } : stagger > 0.06 ? { ph: (t - caught) * 1.3, amp: 0.8 * stagger } : { ph: 0, amp: 0 };
  personS(ctx, fx, fy, tall, { t, look: YOU, hair: WHO.you.hair, flip: true, arms: 'none', lean: 0.16 * stagger - 0.1 * (1 - stagger), nod: falls > 0 ? 0.8 * falls : -0.25, l: 0.2, r: 1, shade: 0.5, ...walk });
  const before = B[0] < A[0];
  if (!before) pencil(ctx, see, A, B);
  // both arms: open before it arrives, around it afterwards
  const inBody = ([X, Y, Z]) => { const [sx, sy] = see([X, Y, Z]); return [-(sx - fx) / (tall / 1000), (sy - fy) / (tall / 1000)]; };
  const open = s2(clamp(falls * 1.6));
  const hold = (share) => { const on = inBody(A.map((v, i) => mix(v, B[i], share))); return [mix(on[0], 190, open), mix(on[1] + 34, -930 + 120 * share, open)]; };
  ctx.translate(fx, fy);
  ctx.rotate(bend);
  ctx.scale(-tall / 1000, tall / 1000);
  arm(ctx, YOU, [14, -764], hold(0.36), { bend: 1, rim: 1, cuff: 30 });
  arm(ctx, YOU, [-10, -762], hold(0.5), { bend: 1, rim: 1, cuff: 32 });
  ctx.restore();
}
/** From above: the point of the pencil goes from push to push, you run behind it */
function running(ctx, see, t, when) {
  const list = pushes(when).sort((a, b) => a.at - b.at);
  const spots = [{ at: when.flat, p: [4.3, 0.95] }, ...list.map(({ dot, off, at }) => ({ at, p: LOOSE[dot], from: [LOOSE[dot][0] + off[0], LOOSE[dot][1] + off[1]] }))];
  const next = spots.findIndex(({ at }) => at > t);
  const [a, b] = next < 0 ? [spots.at(-1), spots.at(-1)] : [spots[Math.max(0, next - 1)], spots[next]];
  const gap = b.at - a.at;
  const walk = s2(lin(a.at + 0.04, Math.max(a.at + 0.1, b.at - 0.3), t));
  const target = b.from ?? b.p;
  const push = b.from ? s2(lin(b.at - 0.3, b.at, t)) : 1;
  const tip = gap > 0 ? [mix(mix(a.p[0], target[0], walk), b.p[0], push), mix(mix(a.p[1], target[1], walk), b.p[1], push)] : b.p;
  // he pushes away from the place where the dot lay
  const headingOf = (spot) => (spot.from ? Math.atan2(spot.p[1] - spot.from[1], spot.p[0] - spot.from[0]) : -0.4);
  const turn = (() => { const [h0, h1] = [headingOf(a), headingOf(b)]; const d = ((h1 - h0 + 9.4248) % 6.2832) - 3.1416; return h0 + d * walk; })();
  const done = s2(lin(when.neat - 0.05, when.neat + 0.5, t));
  const speed = clamp(Math.sin(Math.PI * walk) * 1.4 + 0.5 * Math.sin(Math.PI * push));
  const reach = 0.06;
  const A = [tip[0] - reach * Math.cos(turn) - 0.4 * done, 0.12 + 0.05 * Math.sin(t * 9) * speed, tip[1] - reach * Math.sin(turn) + 3.6 * done * done];
  const B = [A[0] - PENCIL.long * Math.cos(turn), 0.85, A[2] - PENCIL.long * Math.sin(turn)];
  pencilShadow(ctx, see, A, B, 0.42);
  const [place, beside] = [1.3, 0.4]; // he runs next to it, not under it
  const me = [tip[0] - (place + reach) * Math.cos(turn) + beside * Math.sin(turn), tip[1] - (place + reach) * Math.sin(turn) - beside * Math.cos(turn)];
  const [x, y, k] = see([me[0], 0, me[1]]);
  const size = 0.52 * k;
  form(ctx, (c) => blob(c, [[x - 0.3 * size, y - 0.4 * size], [x + 0.5 * size, y - 0.35 * size], [x + 3.0 * size, y + 0.42 * size], [x + 3.2 * size, y + 0.86 * size], [x + 2.8 * size, y + 1.1 * size], [x + 0.2 * size, y + 0.6 * size]]), rgba(SHADE, 0.42));
  const clap = s2(lin(when.grid - 0.16, when.grid + 0.1, t));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  const beat = Math.sin((t - when.grid) * 17);
  if (clap <= 0) walker(ctx, 0, 0, size, { look: YOU, t: t * (0.25 + 1.6 * clamp(speed)), calling: 0 });
  else { // the work is done: hands together, dust flies
    for (const side of [-1, 1]) {
      const palm = [mix(0.16, 0.66, clap) * size, side * mix(0.52, 0.07 + 0.07 * (1 + beat), clap) * size]; // up from the sides of the body
      form(ctx, limb([[-0.04 * size, side * 0.42 * size], [mix(0.06, 0.3, clap) * size, side * 0.58 * size], palm], [0.17 * size, 0.15 * size, 0.1 * size], 24), YOU.coat[0], sh(0, 0.8 * size, 0, 0.2 * size, YOU.coat[1], 0.7));
      form(ctx, circlePts(palm[0] + 0.05 * size, palm[1], 0.1 * size, 16), YOU.skin[0]);
    }
    walker(ctx, 0, 0, size, { look: YOU, t: 0, calling: 0 });
  }
  ctx.restore();
  pencil(ctx, see, A, B);
  if (clap > 0) dust(ctx, t, { seed: 3, count: 40, from: [x + size * 0.6 * Math.cos(turn) - 20, y + size * 0.6 * Math.sin(turn) - 20, 40, 40], fly: [70, 60], life: 0.7, sway: 60, size: [3, 9], colour: '#a89cc4', a: 0.7, on: (born) => (born > when.grid ? 1 : 0) });
}

/** when = { start, pencil, number, rise, flat, dots, many, pairs, exactly, inch, apart, neat, grid, end } */
export function onPaper(ctx, t, when) {
  const cam = camera(t, when);
  const { see, u } = cam;
  paper(ctx, see, { u, t });
  const flat = flatTo(see);
  const n = written(t, when);
  if (n > 1 && see([0, 0, 0])[0] > -60) number(ctx, see, n);

  // squared paper: from the dots outwards over the whole sheet
  const squares = s2(lin(when.neat + 0.12, when.grid + 0.35, t));
  if (squares > 0) {
    const reach = 1 + 9 * squares;
    ctx.save();
    ctx.beginPath();
    trace(ctx, sheetEdge(see));
    ctx.clip();
    ctx.globalAlpha *= 0.75;
    for (let i = -7; i <= 8; i++) {
      const X = 5.2 + i - 0.5;
      const Z = i - 0.5;
      if (Math.abs(X - 5.2) < reach) form(ctx, limb([flat([X, -reach]), flat([X, reach])], [3, 3], 6), SQUARED);
      if (Math.abs(Z) < reach) form(ctx, limb([flat([5.2 - reach, Z]), flat([5.2 + reach, Z])], [3, 3], 6), SQUARED);
    }
    ctx.restore();
  }

  // golden strokes between two dots that are right
  const dots = Array.from({ length: COUNT }, (_, i) => dotAt(i, t, when));
  const right = found(when).filter(({ at }) => t >= at);
  const neat = lin(when.neat + 0.2, when.neat + 0.45, t);
  const k = see([5.2, 0, 0])[2];
  const stroke = (a, b, u1, glow = 0) => {
    const [p, q] = [flat(a), flat(b)];
    const end = [mix(p[0], q[0], u1), mix(p[1], q[1], u1)];
    if (glow > 0.02) halo(ctx, (p[0] + end[0]) / 2, (p[1] + end[1]) / 2, k * 0.7, GOLD.base, Math.round(0.5 * glow * 40) / 40, { op: 'source-over' });
    form(ctx, limb([[p[0] + 5, p[1] + 6], [end[0] + 5, end[1] + 6]], [0.03 * k, 0.03 * k], 8), rgba(SHADE, 0.45));
    form(ctx, limb([p, end], [0.034 * k, 0.034 * k], 8), GOLD.deep);
    form(ctx, limb([p, end], [0.024 * k, 0.024 * k], 8), GOLD.base);
  };
  const loosened = 1 - lin(when.neat - 0.22, when.neat - 0.02, t);
  let count = 0;
  ctx.save();
  ctx.globalAlpha *= loosened;
  if (loosened > 0) for (const { pair: [a, b], at } of right) { count++; stroke(dots[a], dots[b], s2(lin(at, at + 0.22, t)), lin(at, at + 0.12, t) - lin(at + 0.14, at + 0.55, t)); }
  ctx.restore();
  if (neat > 0) for (const [a, b] of PAIRS) if (oneInch(GRID[a], GRID[b])) { count++; stroke(dots[a], dots[b], neat); }

  // the dots
  const r = 0.095 * k;
  dots.forEach((dot, i) => {
    const down = landed(t, i, when);
    if (down <= 0) return;
    const [x, y] = flat(dot);
    const high = (1 - down) ** 1 * 2.4 * k * (1 - down * 0.2);
    form(ctx, (c) => c.ellipse(x + 0.06 * k + high * 0.5, y + 0.05 * k + high * 0.14, r * 1.05, r * 0.9, 0.3, 0, 6.29), rgba(SHADE, 0.5));
    const splash = lin(fallen(i, when), fallen(i, when) + 0.3, t);
    if (splash > 0 && splash < 1) form(ctx, (c) => { c.arc(x, y, r * (1.2 + 2.2 * splash), 0, 6.29); c.arc(x, y, r * (1.2 + 2.2 * splash) - 5 * (1 - splash) - 0.5, 0, 6.29, true); }, rgba(SHADE, 0.7 * (1 - splash)));
    form(ctx, circlePts(x, y - high * 0.4, r * (1 + 0.7 * (1 - down)), 30), '#2c2742', sh(x - r * 1.4, y - high * 0.4 - r * 1.4, x + r * 0.2, y - high * 0.4 + r * 0.1, '#a79fd0', 0.85));
  });

  // the ruler
  const inHand = s2(lin(when.pairs - 1.25, when.pairs - 0.85, t)) * (1 - s2(lin(when.neat - 0.55, when.neat - 0.15, t)));
  if (inHand > 0) {
    const at = rulerAt(t, when);
    const [x, y] = flat([at.x, at.z]);
    const s = (k * (1 + 0.22 * at.high)) / INCH.long;
    ctx.save();
    ctx.translate(x, y + 700 * (1 - inHand));
    ctx.rotate(at.turn);
    ctx.save();
    ctx.globalAlpha *= 0.42;
    ctx.translate((14 + 40 * at.high) * (k / 186), (14 + 40 * at.high) * (k / 186));
    form(ctx, (c) => c.roundRect(0, 0, INCH.long * s, INCH.high * s, 8 * s), SHADE);
    ctx.restore();
    ctx.scale(s, s);
    ctx.translate(0, -44 * at.high);
    ctx.drawImage(ruler(), -20, -20, INCH.long + 40, INCH.high + 40);
    for (const [text, said, x0] of [['EXACTLY', when.exactly, 0], ['ONE INCH', when.inch, 1]]) {
      const come = q4(lin(said - 0.12, said + 0.12, t));
      const go = lin(when.apart + 0.35, when.apart + 0.6, t);
      if (come <= 0 || go >= 1) continue;
      const style = { size: 66, font: 'sans', weight: 700, sp: 1, color: '#3b2440' };
      const all = widthOf(ctx, 'EXACTLY', style) + 20 + widthOf(ctx, 'ONE INCH', style);
      ctx.save();
      ctx.globalAlpha *= come * (1 - go);
      type(ctx, text, INCH.long / 2 - all / 2 + x0 * (widthOf(ctx, 'EXACTLY', style) + 20), 146 + 10 * (1 - come), style);
      ctx.restore();
    }
    ctx.restore();
  }

  // you, first from the side, then from above
  const side = 1 - s2(lin(0.42, 0.56, u));
  if (side > 0 && t > when.start - 1) carrying(ctx, see, t, when, side);
  if (side < 1) { ctx.save(); ctx.globalAlpha *= 1 - side; running(ctx, see, Math.max(t, when.flat), when); ctx.restore(); }

  // the counter in the corner of the sheet, and the eraser
  const corner = s2(lin(0.7, 1, u)) * (1 - cam.near);
  if (corner > 0) ctx.drawImage(eraser(), -150 - 500 * (1 - corner), 800 + 200 * (1 - corner), 620, 420);
  const shown = lin(when.pairs - 0.15, when.pairs + 0.1, t) * (1 - s2(lin(0, 0.4, cam.near)));
  if (shown > 0) {
    ctx.save();
    ctx.globalAlpha *= shown;
    type(ctx, 'PAIRS', 1846, 118, { size: 46, font: 'sans', weight: 700, sp: 4, align: 'right', color: '#ffffff' });
    const [was, all] = [found(when).length, PAIRS.filter(([a, b]) => oneInch(GRID[a], GRID[b])).length];
    type(ctx, String(loosened >= 1 ? count : Math.round(mix(was, all, lin(when.neat - 0.1, when.neat + 0.45, t)))), 1850, 262, { size: 150, align: 'right', color: '#ffffff' });
    ctx.restore();
  }
}

/** 1.28 ⇒ 1.29: we go into the bright face of the tablet until there is nothing but paper */
export function tabletToPaper(ctx, u, { before, after }, screen) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = s2(lin(0, 0.7, u)) ** 1.5;
  const zoom = Math.exp(Math.log(2.7) * v);
  const [cx, cy] = [screen.x + screen.w / 2, screen.y + screen.h / 2];
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(zoom, zoom);
  ctx.translate(-mix(960, cx, v), -mix(540, cy, v));
  before(ctx);
  ctx.restore();
  // on its face the game goes out and the sheet lies there in the sun, empty. You come running into it a moment later
  const [x, y] = [960 + (screen.x - mix(960, cx, v)) * zoom, 540 + (screen.y - mix(540, cy, v)) * zoom];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, screen.w * zoom, screen.h * zoom, screen.r * zoom);
  ctx.clip();
  ctx.globalAlpha *= s2(lin(0.04, 0.38, u));
  const push = mix(1.25, 1, s2(lin(0, 0.9, u)));
  ctx.translate(960, 540);
  ctx.scale(push, push);
  ctx.translate(-960, -540);
  after(ctx);
  ctx.restore();
}
export { ABOVE as FROM_ABOVE, GRID };
