// Place 18, rows 2.18 and 2.19: the line draws the tangle, so big in front of us that it does not fit into the picture. It tears a whole bottle apart while the one from nature, small and far back in the shade, gets hold of three pearls.
// Then the lens draws back, and between us and all of that stands a rack of test tubes: ONLY IN THE LAB. The last tube tips over, and what is in it runs onto your table (2.20, s2a_drink).
import {
  art, form, H, halo, limb, lin, memo, mix, osc, prng, q4, rgba, s2, scaled, sh, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD } from './look.mjs';
import { ALL, box, contact, sheet } from './s2a_parts.mjs';
import { ballAt, parade } from './s2a_lineup.mjs';
import { DULL, heap, knit, pearl, ROWS, strand, tangle } from './s2a_bottle.mjs';
import { falling, onceAgain } from './s2a_drink.mjs';
import { ballOutline, bottleOutline, cast, lens, panesOn, planks } from './s2a_sun.mjs';

// ── the place, in centimetres: X right, Y up from the bench, Z away from the lens ──
const BACK = 70; // so far the lens draws back for 2.19
const eyeAt = (back) => lens({ hy: 330, high: 34, f: 1400, back });
const SUN = { cx: 0.6, cz: 3 }; // it stands low behind the window
const WALL = 330;
const EDGE = 215; // the far edge of the bench
const WINDOW = { x0: -152, x1: 18, y0: 12, y1: 100, across: 4, down: 3, bar: 2.6 };
const PANES = Array.from({ length: WINDOW.across * WINDOW.down }, (_, i) => {
  const { x0, x1, y0, y1, across, down, bar } = WINDOW;
  const [w, h] = [(x1 - x0) / across, (y1 - y0) / down];
  const [x, y] = [x0 + (i % across) * w, y0 + Math.floor(i / across) * h];
  return [x + bar / 2, y + bar / 2, x + w - bar / 2, y + h - bar / 2];
});
const GOLDEN = { X: -30, Z: 73, r: 21 };
const PULLED = { X: 4, Z: 86, h: 38 }; // the bottle it tears apart
const FAR = { X: 93, Z: 178, h: 38, ball: 70, r: 6.6 }; // the same bottle, and the tangle that nature made
/** The tangle on the screen before the lens moves */
const BALL = (() => { const [x, y, k] = eyeAt(0)(GOLDEN.X, GOLDEN.r, GOLDEN.Z); return { x, y, r: GOLDEN.r * k }; })();

// ── the room ──
const UNIT = 5; // px per centimetre of the painted wall
const room = () => memo('2a evening lab', () => art('2a evening lab', 700 * UNIT, 190 * UNIT, (c) => {
  const p = (x, y) => [(x + 350) * UNIT, (150 - y) * UNIT];
  const rect = (x0, y0, x1, y1) => { const [[a, b], [d, e]] = [p(x0, y1), p(x1, y0)]; return box(a, b, d - a, e - b); };
  const { x0, x1, y0, y1 } = WINDOW;
  form(c, box(0, 0, 700 * UNIT, 190 * UNIT), '#24132f', sh(...p(60, 60), ...p(-60, 60), '#4a2440', 0.9), sh(...p(10, 40), ...p(130, 60), '#5b2c42', 0.8), sh(0, 0, 0, 30 * UNIT, '#160b22', 0.8));
  // cupboards to the right of the window, a shelf with glass on it
  for (const [a, b] of [[150, 208], [212, 270]]) form(c, rect(a, 70, b, 150), '#321a38', sh(...p(a - 2, 0), ...p(a + 14, 0), '#7a3f4e', 0.6), sh(0, p(0, 70)[1] + 6, 0, p(0, 90)[1], '#170c22', 0.7));
  form(c, rect(36, 22, 200, 25), '#5a2f42', sh(0, p(0, 26)[1], 0, p(0, 23)[1], '#c97a5c', 0.6));
  // the evening behind the panes: the sun stands above the picture on the left, so the sky is brightest there
  form(c, rect(x0, y0, x1, y1), '#e58a54', sh(...p(-130, 104), ...p(-10, 30), '#ffe0a0', 0.95), sh(0, p(0, y0)[1], 0, p(0, 44)[1], '#c25f52', 0.75));
  const random = prng(181);
  for (let i = 0; i < 26; i++) { const [a, w, h, own] = [x0 + i * 7, 5 + 5 * random(), 6 + 17 * random(), random()]; form(c, rect(a, y0, Math.min(a + w, x1), y0 + h), own > 0.5 ? '#8a4350' : '#9c5054', sh(...p(a, 0), ...p(a + 4, 0), '#ffb27a', 0.35)); }
  for (const [a, b, d, e] of PANES.map(([a, b, d, e]) => [a, b, d, e])) { // a thin line of light on every bar
    form(c, rect(a - WINDOW.bar, b - WINDOW.bar, d + WINDOW.bar, b), '#2a1532', sh(0, p(0, b)[1] - 2, 0, p(0, b - 1.6)[1], '#ffc88a', 0.7));
    form(c, rect(a - WINDOW.bar, b, a, e + WINDOW.bar), '#2a1532', sh(...p(a, 0), ...p(a - 1.4, 0), '#ffc88a', 0.5));
  }
  form(c, rect(x1 - 1, y0 - 3, x1 + 4, y1 + 4), '#2a1532', sh(...p(x1 - 1, 0), ...p(x1 + 1.6, 0), '#ffc88a', 0.7));
  form(c, rect(x0 - 4, y1 - 0.5, x1 + 4, y1 + 5), '#2a1532');
  form(c, rect(x0 - 8, y0 - 6, x1 + 10, y0 - 1), '#6b3547', sh(0, p(0, y0)[1], 0, p(0, y0 - 5)[1], '#ffc08a', 0.8));
}));
const BENCH = { base: '#43213a', dark: '#1d0f28', lit: '#dd8a55' };
/** The bench runs towards us and past us on both sides. What stands on it takes the light away: shadows(c) */
function bench(ctx, see, shadows) {
  const [y0, k0] = see(0, 0, EDGE).slice(1);
  form(ctx, box(-60, y0, W + 120, H + 60 - y0), BENCH.base, sh(0, H + 60, 0, 700, BENCH.dark, 0.75), sh(0, y0 - 30, 0, y0 + 120, '#6d3a48', 0.6));
  planks(ctx, see, Array.from({ length: 23 }, (_, i) => [(i - 11) * 24 + 5, EDGE, -65]), '#1a0d24', 0.18);
  form(ctx, panesOn(see, SUN, PANES, WALL), BENCH.lit, sh(0, H + 80, 0, 760, '#a8543f', 0.55), sh(0, y0 - 40, 0, y0 + 190, '#ffd79a', 0.75), (c) => {
    planks(c, see, Array.from({ length: 23 }, (_, i) => [(i - 11) * 24 + 5, EDGE, -65]), '#8f4a40', 0.18);
    shadows(c);
  });
  form(ctx, box(-60, y0 - 1.1 * k0, W + 120, 1.3 * k0), '#8a4a4c', sh(200, 0, 900, 0, '#ffce94', 0.8));
}
/** A flask far back on the bench, the light comes through it */
function flask(ctx, see, X, Z, h, tone) {
  const [x, y, k] = see(X, 0, Z);
  const p = (a, b) => [x + a * k, y - b * k];
  const w = h * 0.36;
  form(ctx, [p(-w, 0), p(w, 0), p(w, h * 0.1), p(w * 0.27, h * 0.66), p(w * 0.27, h), p(-w * 0.27, h), p(-w * 0.27, h * 0.66), p(-w, h * 0.1)], '#7d4450', (c) => {
    form(c, box(x - w * k, y - h * 0.34 * k, 2 * w * k, h * 0.4 * k), tone);
  }, sh(x - w * k, 0, x, 0, '#ffd9a4', 0.75), sh(x + w * k, 0, x + 0.2 * w * k, 0, '#2a1432', 0.75));
  form(ctx, box(x - w * 0.36 * k, y - h * 1.03 * k, w * 0.72 * k, 0.05 * h * k), '#ffd9a4');
}

// ── what happens ──
const N = 220;
const drawn = () => memo('2a the path of the tangle', () => Array.from({ length: N + 1 }, (_, i) => strand(i / N, 0.3)).map(([x, y]) => [BALL.x + BALL.r * x, BALL.y + BALL.r * y]));
const when = (s) => ({ computer: s.w('computer'), works: s.w('works'), more: s.w('more than thirty'), times: s.w('times better'), nature: s.w('from'), end: s.w('nature'), far: s.w('far'), only: s.w('only'), lab: s.w('in the lab') });
const undoneBy = (w) => [w.works + 0.06, w.times + 0.3]; // the golden one is through with a whole bottle
const rowsLeft = (t, w) => ROWS * (1 - lin(...undoneBy(w), t) ** 1.15);

/** The tangle in front: the old one unwinds, the line writes it anew in one stroke with gold behind it, and then it works. spin and roll = how the old one lies */
function rewritten(c, t, s, { spin = 0.3, roll = 0 } = {}) {
  const w = when(s);
  const writes = lin(w.computer + 0.36, w.works - 0.06, t);
  const undone = lin(w.computer + 0.04, w.computer + 0.38, t);
  if (undone < 1) tangle(c, BALL.x, BALL.y, BALL.r, { spin, roll, to: 1 - undone });
  const gold = Math.max(0, writes - 0.1) / 0.9;
  if (writes <= 0) return;
  const busy = lin(w.works, w.works + 0.2, t) * (1 - s2(lin(w.times + 0.2, w.times + 0.9, t)));
  const turned = 10.5 * s2(lin(w.works - 0.04, w.times + 0.8, t)) + 0.16 * Math.max(0, t - w.works);
  tangle(c, BALL.x + 3 * busy * Math.sin(t * 41), BALL.y - 6 * busy * Math.abs(Math.sin(t * 23)), BALL.r, { to: gold, spin: 0.3 + 0.3 * turned, roll: turned });
  if (writes < 1) line(c, drawn(), { t, w: 13, from: Math.max(0, gold * 0.98 - 0.02), to: writes });
}

const big = () => memo('2a big pearl', () => art('2a big pearl', 240, 240, (c) => pearl(c, 120, 120, 111)));
const PEARLS = 120;
/** Where the pearls of the torn bottle are at time t: they leave the tangle where it touches the bench, and roll on towards us. [X, Y, Z] from the back to the front */
function rolling(t, w) {
  const random = prng(182);
  const [from, to] = undoneBy(w);
  const list = [];
  for (let i = 0; i < PEARLS; i++) {
    const [aside, near, lift, slow] = [random(), random(), random(), random()];
    const leaves = mix(from + 0.02, to + 0.04, i / PEARLS);
    const u = lin(leaves, leaves + 1.05 + 0.5 * slow, t);
    if (u <= 0) continue;
    const passes = i % 3 === 0; // every third one rolls past us and out of the picture
    const end = passes ? [mix(-4, 26, aside), 14] : [mix(-7, 40, aside), mix(43, 74, near)];
    const gone = 1 - (1 - u) ** 2.6;
    const hop = Math.max(0, Math.sin(Math.PI * lin(0, 0.34, u))) * (7 + 9 * lift) + Math.max(0, Math.sin(Math.PI * lin(0.34, 0.52, u))) * 2.6;
    list.push([mix(-11, end[0], gone), PEARL + hop, mix(73, end[1], gone), u]);
  }
  return list.sort((a, b) => b[2] - a[2]);
}
const PEARL = 1.5;
const dolly = (t, w) => BACK * s2(lin(w.far - 0.56, w.far + 0.62, t));

/** Rows 2.18 and 2.19. ball: false leaves out the big tangle but not its shadow · tube: false the tube that tips over */
export function compared(ctx, t, s, { ball = true, tube = true } = {}) {
  const w = when(s);
  const back = dolly(t, w);
  const see = eyeAt(back);
  const rows = rowsLeft(t, w);
  // the slow one: once every 0.8 s it pulls, and what it gets is one pearl
  const pulls = Array.from({ length: 4 }, (_, i) => w.works + 0.16 + i * 0.8);
  const tug = pulls.reduce((sum, a) => sum + s2(lin(a, a + 0.42, t)) - s2(lin(a + 0.44, a + 0.6, t)), 0);
  const pearls = rolling(t, w);

  form(ctx, ALL, '#24132f');
  const [x0, y0, k] = see(-350, 150, WALL);
  ctx.drawImage(room(), x0, y0, 700 * k, 190 * k);
  const glow = see(-90, 78, WALL);
  halo(ctx, glow[0], glow[1], 150 * glow[2], '#ffcf92', 0.42, { grain: 0.2 });
  bench(ctx, see, (c) => {
    const shade = '#54283c';
    for (const [X, Z, h] of [[22, 206, 24], [46, 200, 17]]) form(c, cast(see, SUN, X, Z, [[-0.36 * h, 0], [0.36 * h, 0], [0.1 * h, 0.66 * h], [0.1 * h, h], [-0.1 * h, h], [-0.1 * h, 0.66 * h]]), '#a5553f');
    if (rows > 0.4) form(c, cast(see, SUN, PULLED.X, PULLED.Z, bottleOutline(PULLED.h, 0.93 * Math.min(1, rows / ROWS))), shade);
    const there = lin(w.computer + 0.3, w.works - 0.1, t); // it throws its shadow as soon as it is written
    if (there > 0) { c.save(); c.globalAlpha *= there; form(c, cast(see, SUN, GOLDEN.X, GOLDEN.Z, ballOutline(GOLDEN.r)), shade); c.restore(); }
    form(c, (q) => pearls.forEach(([X, Y, Z]) => { cast(see, SUN, X, Z, ballOutline(PEARL).map(([a, b]) => [a, b + Y - PEARL])).forEach((p, i) => q[i ? 'lineTo' : 'moveTo'](...p)); q.closePath(); }), '#8f4a40');
  });
  flask(ctx, see, 22, 206, 24, '#d98a6a');
  flask(ctx, see, 46, 200, 17, '#8a6ab0');

  // on the wall in the shade: how much better it is
  const leaves = 1 - s2(lin(w.far - 0.5, w.far - 0.2, t));
  const onWall = see(100, 0, WALL);
  const size = onWall[2] / eyeAt(0)(0, 0, WALL)[2];
  const rise = xo(lin(w.more + 0.1, w.more + 0.5, t));
  if (leaves > 0) {
    ctx.save();
    ctx.globalAlpha *= leaves;
    const [tx, ty] = [see(95, 0, WALL)[0], see(0, 38, WALL)[1]];
    words(ctx, t, [{ w: 'MORE', t: w.more - 0.04 }, { w: 'THAN', t: w.more + 0.06 }], tx, ty - 196 * size, { size: 84 * size, align: 'center', color: '#ffe6bd' });
    if (rise > 0) form(ctx, box(tx - 400 * size, ty - 200 * size, 800 * size, 240 * size), null, (q) => type(q, '30×', tx, ty + 14 * size + 270 * size * (1 - rise), { size: 280 * size, align: 'center', color: '#fff3cf' }));
    ctx.restore();
  }

  // far back in the shade, hardly touched
  const small = see(FAR.X, 0, FAR.Z);
  const got = pulls.reduce((sum, a) => sum + lin(a + 0.42, a + 0.5, t), 0);
  contact(ctx, small[0], small[1] + 4, FAR.h * 0.34 * small[2], '#12081c', 0.8, 0.16);
  const end = knit(ctx, small[0] + 3 * tug, small[1], FAR.h * small[2], { rows: ROWS - 0.36 - 0.2 * got, t, colours: ['#1c3340', '#5f9e98', '#cfeee0'] });
  const lies = see(FAR.ball, 0, FAR.Z - 4);
  const r = FAR.r * lies[2];
  const [px, py] = [lies[0] - 26 * tug * size, lies[1] - r];
  contact(ctx, px, lies[1] + 3, r * 1.3, '#12081c', 0.8, 0.18);
  const taken = [px + r * 0.5, py - r * 0.6];
  form(ctx, limb([end, [mix(end[0], taken[0], 0.5), mix(end[1], taken[1], 0.5) + 70 * size * (1 - tug)], taken], [3, 2.6, 3]), '#7fc4b4');
  tangle(ctx, px, py, r, { spin: 0.9, roll: -0.3 * tug, tones: DULL });
  pulls.forEach((a, i) => {
    const u = lin(a + 0.42, a + 0.86, t);
    if (u <= 0) return;
    const [bx, by, bk] = see(FAR.X - 4 - i * 4, PEARL, FAR.Z - 12);
    const at = 1.15 * PEARL * bk;
    ctx.drawImage(big(), mix(end[0], bx, xo(u)) - at, mix(end[1], by, u * u) - at, 2 * at, 2 * at);
  });
  if (leaves > 0) {
    ctx.save();
    ctx.globalAlpha *= leaves;
    const [lx, ly] = see(FAR.X + 6, 0, FAR.Z); // under it, on the part of the bench that the sun does not reach
    words(ctx, t, [{ w: 'FROM', t: w.nature - 0.03 }], lx, ly + 80, { size: 70, align: 'center', color: '#f3e4ea' });
    words(ctx, t, [{ w: 'NATURE', t: w.end - 0.03 }], lx, ly + 146, { size: 70, align: 'center', color: '#f3e4ea' });
    ctx.restore();
  }

  // in front: the whole bottle, and the golden one tears it down
  const stands = see(PULLED.X, 0, PULLED.Z);
  const [bx, by, bk] = stands;
  const works = rows < ROWS && rows > 1 ? 1 : 0;
  contact(ctx, bx, by + 6, PULLED.h * 0.32 * bk, '#2a1026', 0.75 * lin(0, 5, rows), 0.14);
  const scale = bk * see(GOLDEN.X, 0, GOLDEN.Z)[2] / bk / eyeAt(0)(GOLDEN.X, 0, GOLDEN.Z)[2];
  const [gx, gy] = see(GOLDEN.X, GOLDEN.r, GOLDEN.Z);
  contact(ctx, gx + 20, gy + 0.98 * BALL.r * scale, 0.72 * BALL.r * scale, '#2a1026', 0.85 * lin(w.computer + 0.4, w.works, t), 0.16);
  const top = knit(ctx, bx + 5 * works * Math.sin(t * 50), by, PULLED.h * bk, { rows, t });
  halo(ctx, gx, gy, BALL.r * 1.55 * scale, GOLD.base, 0.34 * lin(w.computer + 0.5, w.works, t), { grain: 0.2 });
  if (ball) scaled(ctx, gx - BALL.x * scale, gy - BALL.y * scale, scale, (c) => rewritten(c, t, s));
  if (top && works) { // the thread runs from the row that is just coming undone over the top of the tangle
    const goal = [gx + BALL.r * 0.62 * scale, gy - BALL.r * 0.62 * scale];
    const via = [mix(top[0], goal[0], 0.5), Math.min(top[1], goal[1]) + 30 + 26 * Math.sin(t * 27)];
    form(ctx, limb([top, via, goal], [8, 6, 8]), '#8fdcc6', sh(0, via[1] + 60, 0, via[1] - 20, '#1a5f64', 0.6));
  }
  for (const [X, Y, Z] of pearls) {
    if (Z + back < 15) continue;
    const [x, y, kk] = see(X, Y, Z);
    const at = 1.08 * PEARL * kk;
    ctx.drawImage(big(), x - at, y - at, 2 * at, 2 * at);
  }
  if (back > RISES[0]) { // the rack comes up from below while the camera draws back
    ctx.save();
    ctx.translate(0, (H + 160) * (1 - s2(lin(...RISES, back))));
    rack(ctx, Math.max(back, 46), tube);
    ctx.restore();
  }
  words(ctx, t, [{ w: 'ONLY', t: w.only - 0.24 }, { w: 'IN', t: w.only - 0.19 }, { w: 'THE', t: w.only - 0.14 }, { w: 'LAB', t: w.only - 0.09 }], 960, 838, { size: 204, align: 'center', color: '#fff3cf', dur: 0.32 });
}

// ── 2.19 · the rack between us and all of that ──
const RACK = { Z: -20, top: 24, deep: 13, tubes: [-59.5, -42.5, -25.5, -8.5, 8.5, 25.5, 42.5, 59.5], r: 5, lip: 42.8, filled: 4 };
const RISES = [4, 66]; // from where to where the camera is when the rack comes into the picture
const plank = () => memo('2a rack board', () => art('2a rack board', 2400, 760, (c) => {
  form(c, box(0, 0, 2400, 760), '#371a30', sh(0, 0, 0, 220, '#4d2539', 0.9), sh(0, 760, 0, 300, '#1c0d26', 0.85), sh(0, 0, 700, 0, '#1c0d26', 0.6), sh(2400, 0, 1800, 0, '#1c0d26', 0.6));
  const random = prng(183);
  for (let i = 0; i < 40; i++) { const [x, y, long] = [2400 * random(), 20 + 700 * random(), 260 + 700 * random()]; form(c, limb([[x, y], [x + long / 2, y + 6], [x + long, y]], [0.8, 2.8, 0.8]), i % 3 ? '#241129' : '#5a2d40'); }
}));
/** One tube, its mouth at (0, 0), the closed end below, half = half its width in px. full = how much of it is full of pearls, slid 0..1 = they have run down to its mouth */
function testTube(ctx, half, long, { full = 0, slid = 0 } = {}) {
  const shape = (inset) => (c) => { c.moveTo(-half + inset, 0); c.lineTo(-half + inset, long - half); c.arc(0, long - half, half - inset, Math.PI, 0, true); c.lineTo(half - inset, 0); c.closePath(); };
  form(ctx, shape(0), 'rgba(255,214,170,0.13)', sh(-half, 0, -half * 0.55, 0, '#ffe2b4', 0.75), sh(half, 0, half * 0.62, 0, '#3a1a34', 0.75));
  if (full > 0) form(ctx, shape(9), null, (c) => {
    const r = half * 0.235;
    const high = long * full;
    const run = -slid * (long - high);
    form(c, box(-half, long - high + r + run, 2 * half, high), '#1f5a5c');
    for (let row = 0; row * r * 1.74 < high; row++) { // they lie in rows
      const n = row % 2 ? 3 : 4;
      for (let i = 0; i < n; i++) c.drawImage(big(), (i - (n - 1) / 2) * 2.06 * r - r * 1.08, long - 9 - r - row * r * 1.74 + run - r * 1.08 + 3 * Math.sin(i * 5 + row * 3), r * 2.16, r * 2.16);
    }
  }, sh(half, 0, half * 0.35, 0, '#12333c', 0.55));
  form(ctx, limb([[-half * 0.7, long * 0.08], [-half * 0.74, long * 0.4], [-half * 0.7, long * 0.72]], [3, half * 0.075, 3]), '#fff3dc');
  form(ctx, limb([[half * 0.78, long * 0.1], [half * 0.8, long * 0.5]], [2, half * 0.035]), '#ffd2a0');
  form(ctx, (c) => c.ellipse(0, 0, half * 1.1, half * 0.2, 0, 0, 7), '#ffdfb4', sh(half * 1.1, 0, -half * 0.3, 0, '#8a4a50', 0.75));
  form(ctx, (c) => c.ellipse(0, 1, half * 0.92, half * 0.13, 0, 0, 7), '#4a2440', sh(-half, 0, half * 0.3, 0, '#c97a5c', 0.6));
}
/** Where a tube stands on the screen: x, y of its mouth, half its width, its length */
function tubeAt(see, i) {
  const [x, y, k] = see(RACK.tubes[i], RACK.lip, RACK.Z + RACK.deep / 2);
  return { x, y, half: RACK.r * k, long: (RACK.lip - 12) * k };
}
const FULL = 0.64;
function rack(ctx, back, tube) {
  const see = eyeAt(back);
  const [Z, top] = [RACK.Z, RACK.top];
  const [near, far] = [see(0, top, Z), see(0, top, Z + RACK.deep)];
  if (near[1] > H + 40 && far[1] > H + 40) return;
  const plate = [[-60, far[1]], [W + 60, far[1]], [W + 60, near[1]], [-60, near[1]]];
  form(ctx, plate, '#b8694a', sh(0, far[1] - 10, 0, near[1], '#ffd092', 0.8), (c) => { // the light comes from behind, so the tubes throw their shadows towards us
    for (const X of RACK.tubes) { const [a, b] = [see(X, top, Z + RACK.deep / 2), see(X + 0.8, top, Z)]; form(c, [[a[0] - RACK.r * a[2], a[1]], [a[0] + RACK.r * a[2], a[1]], [b[0] + RACK.r * b[2], b[1]], [b[0] - RACK.r * b[2], b[1]]], '#6b3344'); }
  });
  RACK.tubes.forEach((X, i) => {
    const at = tubeAt(see, i);
    if (at.x < -at.half * 1.2 || at.x > W + at.half * 1.2) return;
    if (i === RACK.filled && !tube) return;
    ctx.save();
    ctx.translate(at.x, at.y);
    testTube(ctx, at.half, at.long, { full: i === RACK.filled ? FULL : 0 });
    ctx.restore();
  });
  const wide = 90 * near[2];
  ctx.drawImage(plank(), 960 - wide / 2, near[1], wide, (760 / 2400) * wide);
  form(ctx, box(-60, near[1] - 0.05 * near[2], W + 120, 0.36 * near[2]), '#ffcf96');
}

/** 2.17 → 2.18: the camera goes down through the floor, only the tangle comes along */
export function throughTheFloor(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => parade(c, t, s, { ball: false })), sheet(1, (c) => compared(c, t, next, { ball: false }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#1d0f28', sh(0, y + H - 8, 0, y + H + 18, '#c97a5c', 0.6));
  const from = ballAt(t, s);
  const [x, by, r] = [mix(from.x, BALL.x, share), mix(from.y, BALL.y, share), mix(from.r, BALL.r, share)];
  contact(ctx, x, by + r * 0.95, r * 1.5, '#1d0f28', 0.8 * (1 - s2(lin(0, 0.5, u))), 0.22);
  halo(ctx, x, by, Math.min(520, r * 2.8), GOLD.base, mix(0.55, 0, share), { grain: 0.2 });
  const turned = s2(u);
  scaled(ctx, x - BALL.x * (r / BALL.r), by - BALL.y * (r / BALL.r), r / BALL.r, (c) => rewritten(c, t, next, { spin: mix(t * 0.9, 0.3, turned), roll: 7 * (1 - turned) }));
}

/** The tube on its way out of the rack: middle, rotation and mouth on the screen, u 0..1 of the way */
function tipping(u) {
  const { x, y, half, long } = tubeAt(eyeAt(BACK), RACK.filled);
  const angle = -2.06 * s2(lin(0.14, 0.4, u));
  const over = s2(lin(0.1, 0.42, u));
  const lifted = 380 * s2(lin(0, 0.22, u));
  const middle = [mix(x, 925, over), mix(y + long / 2 - lifted, 130, over) - 1250 * s2(lin(0.5, 1, u))];
  return { half, long, angle, middle, mouth: [middle[0] + Math.sin(angle) * (long / 2), middle[1] - Math.cos(angle) * (long / 2)] };
}
const sinks = (u) => -(H + 40) * q4(u);
/** 2.19 → 2.20: the full tube leaves the rack and tips over, and out of it the pearls run down onto your table */
export function poursOut(ctx, u, { t, s, start, end }, next) {
  const y = sinks(u);
  const [old, fresh] = [sheet(0, (c) => compared(c, t, s, { tube: u <= 0 })), sheet(1, (c) => onceAgain(c, t, next))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#1c0d26', sh(0, y + H - 8, 0, y + H + 18, '#c97a5c', 0.6));
  if (u <= 0) return;
  ctx.save();
  ctx.translate(0, y + H + 40);
  falling(ctx, t, next, (time) => { const v = lin(start, end, time); const { mouth } = tipping(v); return [mouth[0], mouth[1] - sinks(v) - H - 40]; });
  ctx.restore();
  const { half, long, angle, middle } = tipping(u);
  if (middle[1] < -900) return;
  const [, edge, k] = eyeAt(BACK)(0, RACK.top, RACK.Z);
  const board = edge - 0.05 * k + y; // until it is out, its lower end is behind the board
  ctx.save();
  ctx.beginPath();
  ctx.rect(-60, -900, W + 120, (u < 0.22 ? board : H + 200) + 900);
  ctx.clip();
  ctx.translate(...middle);
  ctx.rotate(angle);
  ctx.translate(0, -long / 2);
  testTube(ctx, half, long, { full: FULL * (1 - lin(0.3, 0.68, u)), slid: s2(lin(0.24, 0.34, u)) });
  ctx.restore();
}
