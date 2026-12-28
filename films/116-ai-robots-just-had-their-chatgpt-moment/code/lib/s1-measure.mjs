// 1.01 to 1.04, how the number is measured: a kitchen made of light inside his head, a person who steers, the robot alone, and three tables of different length.
import { at, bk, circlePts, clamp, even, form, H, halo, lin, mix, orb, P, personS, rgba, s2, scaled, sh, stage, trace, type, W, xo } from '../../../../bausatz/index.mjs';
import { above, capsule, card, cloth, cutlery, dish, glass, GOLD, label, LINEN, matter, mindDisc, other, oval, palmOf, part, PITCH, plank, robotS, robotT, SHELL, tableOn, tomato, towards } from './signs.mjs';
import { sleeve } from './hook-parts.mjs';
import { blend } from './hands.mjs';
import { ghost } from './s4.mjs';
import { DUSK, everything, ground, lay, roundJoin, shade, spots } from './s1.mjs';

// ── 1.01: a second kitchen, all lines of light ──
const LINE = { near: '#d8f8ff', far: '#2a9cc4' };
const inside = () => ground('kitchen of light', spots(0.05, [960, 560, 900, 560, 0.62, 1.5], [960, 500, 300, 260, 0.3]), [[0, '#030a20'], [0.35, '#062548'], [0.7, '#0c5474'], [1, '#2394b0']], { grain: 0.3 });
const boxOf = (x0, y0, z0, x1, y1, z1) => [
  [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [x0, y0, z1]],
  [[x0, y1, z0], [x0, y1, z1]], [[x1, y1, z0], [x1, y1, z1]], [[x0, y0, z0], [x0, y0, z1]], [[x1, y0, z0], [x1, y0, z1]],
];
const ringOf = (x, y, z, r, flat = 0.22, count = 26) => Array.from({ length: count + 1 }, (_, i) => [x + r * Math.cos((i / count) * 2 * Math.PI), y + r * flat * Math.sin((i / count) * 2 * Math.PI), z]);
const upright = (x, y, z, r, count = 26) => ringOf(x, y, z, r, 1, count);
/** All things of this kitchen as lines in metres: [start 0..1 = when it is drawn, line] */
const KITCHEN = [
  // the room: corners, floor, ceiling
  [0, [[-2.6, 0, -1.4], [-2.6, 0, 4.2], [2.6, 0, 4.2], [2.6, 0, -1.4]]], [0.05, [[-2.6, 2.7, -1.4], [-2.6, 2.7, 4.2], [2.6, 2.7, 4.2], [2.6, 2.7, -1.4]]],
  [0.1, [[-2.6, 0, 4.2], [-2.6, 2.7, 4.2]]], [0.1, [[2.6, 0, 4.2], [2.6, 2.7, 4.2]]],
  // on the left the counter with drawers, the stove and the hood
  ...boxOf(-2.6, 0, 0.4, -1.95, 0.92, 4.2).map((line) => [0.12, line]),
  ...[1, 1.6, 2.2, 2.8, 3.4].map((z, i) => [0.2 + i * 0.05, [[-1.95, 0, z], [-1.95, 0.92, z]]]),
  ...[0.3, 0.6].map((y) => [0.24, [[-1.95, y, 0.4], [-1.95, y, 4.2]]]),
  ...[1.3, 1.9, 2.5, 3.1].map((z) => [0.36, [[-1.94, 0.76, z - 0.12], [-1.94, 0.76, z + 0.12]]]),
  ...boxOf(-2.6, 1.6, 0.4, -2.25, 2.35, 1.7).map((line) => [0.3, line]), ...boxOf(-2.6, 1.6, 3, -2.25, 2.35, 4.2).map((line) => [0.34, line]),
  [0.36, [[-2.6, 1.9, 1.8], [-2.1, 1.7, 1.8], [-2.1, 1.7, 2.9], [-2.6, 1.9, 2.9]]], [0.38, [[-2.1, 1.7, 1.8], [-2.45, 2.7, 2.1]]], [0.38, [[-2.1, 1.7, 2.9], [-2.45, 2.7, 2.6]]],
  // a pan on it
  [0.44, ringOf(-2.22, 1.02, 2.2, 0.2)], [0.46, [[-2.42, 1.02, 2.2], [-2.36, 0.94, 2.2], [-2.08, 0.94, 2.2], [-2.02, 1.02, 2.2], [-1.6, 1.06, 2.1]]],
  // at the back the window over the sink, a shelf with plates on their edges
  [0.3, [[-1.5, 1.05, 4.2], [-0.62, 1.05, 4.2], [-0.62, 2.2, 4.2], [-1.5, 2.2, 4.2], [-1.5, 1.05, 4.2]]], [0.36, [[-1.06, 1.05, 4.2], [-1.06, 2.2, 4.2]]], [0.36, [[-1.5, 1.7, 4.2], [-0.62, 1.7, 4.2]]],
  [0.3, [[0.55, 1.35, 4.2], [1.7, 1.35, 4.2]]], [0.32, [[0.55, 1.85, 4.2], [1.7, 1.85, 4.2]]], ...[0.72, 1.0, 1.28, 1.56].map((x, i) => [0.4 + i * 0.03, upright(x, 1.5, 4.19, 0.14)]), ...[0.72, 1.0, 1.28, 1.56].map((x, i) => [0.44 + i * 0.03, upright(x, 1.5, 4.19, 0.085)]),
  ...[0.7, 0.92, 1.14, 1.4].map((x, i) => [0.46 + i * 0.02, [[x - 0.06, 2.05, 4.19], [x - 0.05, 1.86, 4.19], [x + 0.05, 1.86, 4.19], [x + 0.06, 2.05, 4.19], [x - 0.06, 2.05, 4.19]]]),
  ...boxOf(-1.6, 0, 3.6, 1.75, 0.92, 4.2).map((line) => [0.24, line]), ...[-0.9, -0.2, 0.5, 1.2].map((x) => [0.3, [[x, 0, 3.6], [x, 0.92, 3.6]]]),
  // on the right the fridge and open boards with jars
  ...boxOf(1.9, 0, 2.7, 2.6, 2.05, 3.6).map((line) => [0.18, line]), [0.3, [[1.9, 1.32, 2.7], [1.9, 1.32, 3.6]]], [0.34, [[1.89, 1.45, 2.8], [1.89, 1.8, 2.8]]], [0.34, [[1.89, 0.9, 2.8], [1.89, 1.2, 2.8]]],
  ...[1.15, 1.6, 2.05].map((y, i) => [0.3 + i * 0.05, [[2.6, y, 0.6], [2.25, y, 0.6], [2.25, y, 2.4], [2.6, y, 2.4]]]),
  ...[[0.85, 1.15], [1.35, 1.15], [1.9, 1.15], [1.05, 1.6], [1.7, 1.6], [2.15, 1.6]].map(([z, y], i) => [0.42 + i * 0.03, [[2.36, y, z - 0.09], [2.36, y + 0.24, z - 0.09], [2.36, y + 0.24, z + 0.09], [2.36, y, z + 0.09]]]),
  // floor tiles
  ...[-1.6, -0.9, -0.2, 0.5, 1.2, 1.9].map((x, i) => [0.1 + i * 0.03, [[x, 0, -1.2], [x, 0, 3.6]]]), ...[-0.6, 0.1, 0.8, 1.5, 2.2, 2.9].map((z, i) => [0.1 + i * 0.03, [[-1.95, 0, z], [2.6, 0, z]]]),
  // a rail with ladles and pans over our heads
  [0.4, [[-1.7, 2.3, 0.9], [1.7, 2.3, 0.9]]],
  ...[-1.5, -1.12, 1.16, 1.54].flatMap((x, i) => [[0.46 + i * 0.03, [[x, 2.3, 0.9], [x, 1.98, 0.9]]], [0.5 + i * 0.03, i % 2 ? upright(x, 1.86, 0.9, 0.12) : [[x - 0.13, 1.98, 0.9], [x - 0.11, 1.78, 0.9], [x + 0.11, 1.78, 0.9], [x + 0.13, 1.98, 0.9], [x - 0.13, 1.98, 0.9]]]]),
];
const TABLE_Z = 1.5;
const TABLE = boxOf(-1.75, 0.46, TABLE_Z, 1.75, 0.86, 2.4);
const insideView = (t, s) => stage({ x: 0.05 * Math.sin(t * 0.4), h: 1.36, d: mix(2.75, 1.95, s2(lin(s.a - 0.6, s.b, t))), yh: 505, f: 1330 });
/** A line in the air, `share` of it is drawn. Bright and thick when near */
function glowLine(ctx, S, points, share, a = 1) {
  if (share <= 0) return;
  const spots3 = points.filter(([, , z]) => z + S.d > 0.25).map(([x, y, z]) => [...S.pt(x, y, z), S.k(z)]);
  if (spots3.length < 2) return;
  const near = clamp((spots3.reduce((sum, [, , k]) => sum + k, 0) / spots3.length - 190) / 420);
  strokeOf(ctx, spots3, share, mix(1.6, 5.2, near), near, a);
}
function strokeOf(ctx, points, share, width, near, a) {
  const lengths = points.slice(1).map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));
  let left = share * lengths.reduce((sum, long) => sum + long, 0);
  const path = [points[0]];
  for (let i = 0; i < lengths.length && left > 0; i++) {
    const u = Math.min(1, left / (lengths[i] || 1));
    path.push([mix(points[i][0], points[i + 1][0], u), mix(points[i][1], points[i + 1][1], u)]);
    left -= lengths[i];
  }
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [more, alpha, colour] of [[5, 0.13, LINE.far], [2.4, 0.2, LINE.far], [1, mix(0.5, 1, near), near > 0.4 ? LINE.near : '#7fdcf2']]) {
    ctx.save();
    ctx.globalAlpha *= alpha * a;
    ctx.strokeStyle = colour;
    ctx.lineWidth = width * more;
    ctx.beginPath();
    trace(ctx, path, false);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
const drawnAt = (t, s, start) => s2(lin(0, 1, (t - (s.a - 0.35) - start * 2.6) / 0.95));
/** The hidden light in the counters and walls: big quiet faces, so that the lines stand on something */
function faces(ctx, S) {
  const face = (corners, a, ...steps) => form(ctx, corners.filter(([, , z]) => z + S.d > 0.2).map((p) => S.pt(...p)), rgba('#041a38', a), ...steps);
  const [cx, cy] = S.pt(0, 1.3, TABLE_Z);
  const lit = (a) => orb(cx, cy, 1050, '#1c86a8', a, 1.3);
  face([[-1.95, 0, -1.2], [-1.95, 0, 4.2], [-1.95, 0.92, 4.2], [-1.95, 0.92, -1.2]], 0.75, lit(0.6));
  face([[-2.6, 0.92, -1.2], [-2.6, 0.92, 4.2], [-1.95, 0.92, 4.2], [-1.95, 0.92, -1.2]], 0.55, lit(0.85));
  face([[-1.95, 0, 3.6], [1.75, 0, 3.6], [1.75, 0.92, 3.6], [-1.95, 0.92, 3.6]], 0.7, lit(0.7));
  face([[1.9, 0, 2.7], [1.9, 0, 3.6], [1.9, 2.05, 3.6], [1.9, 2.05, 2.7]], 0.7, lit(0.55));
  face([[-1.5, 1.05, 4.2], [-0.62, 1.05, 4.2], [-0.62, 2.2, 4.2], [-1.5, 2.2, 4.2]], 0.6);
}
/** a = the lines, sign = the letters and the light they give */
function kitchenOfLight(ctx, t, s, { a = 1, sign = 1 } = {}) {
  const S = insideView(t, s);
  lay(ctx, inside());
  const [pi, name] = [s.w('pi one'), s.w('physical')];
  const lit = bk(lin(pi - 0.08, pi + 0.34, t)) * sign;
  faces(ctx, S);
  for (const [start, line] of KITCHEN) glowLine(ctx, S, line, drawnAt(t, s, start), a);
  const [cx, foot] = S.pt(0, 0.86, TABLE_Z + 0.4);
  const k = S.k(TABLE_Z + 0.4);
  halo(ctx, cx, foot - 0.45 * k, 900, P.c2, 0.6 * clamp(lit), { grain: 0.4 });
  // the letters stand on the table and light its top
  const top = [[-1.75, 0.86, TABLE_Z], [1.75, 0.86, TABLE_Z], [1.75, 0.86, 2.4], [-1.75, 0.86, 2.4]].map((p) => S.pt(...p));
  form(ctx, top, '#0a3f60', orb(cx, foot, 1.6 * k, P.c1, 0.75 * clamp(lit), 1.2));
  if (lit > 0.01) {
    const size = 1.98 * k;
    scaled(ctx, cx, foot, 1, (c) => {
      c.save();
      c.globalAlpha *= clamp(lit * 1.4);
      c.transform(1, 0, 0, -0.3, 0, 4);
      label(c, 'π1', 0, 0, { size, align: 'center', color: '#1f86a6', a: 0.55 }); // it mirrors in the polished top
      c.restore();
      c.save();
      c.scale(1, mix(0.7, 1, lit));
      label(c, 'π1', 0.022 * k, 0, { size, align: 'center', color: P.c3, a: clamp(lit * 1.5) });
      label(c, 'π1', 0, 0, { size, align: 'center', color: '#eafcff', a: clamp(lit * 1.5) });
      c.restore();
    });
  }
  const front = [[-1.75, 0.46, TABLE_Z], [1.75, 0.46, TABLE_Z], [1.75, 0.86, TABLE_Z], [-1.75, 0.86, TABLE_Z]].map((p) => S.pt(...p));
  form(ctx, front, '#05213f', sh(front[3][0], front[3][1] - 10, front[3][0], front[0][1], '#1b7ea0', 0.75 * clamp(lit)));
  TABLE.forEach((line, i) => glowLine(ctx, S, line, drawnAt(t, s, 0.3 + i * 0.03), a));
  const kf = S.k(TABLE_Z);
  const [nx, ny] = S.pt(0, 0.58, TABLE_Z);
  const spelled = s2(lin(name - 0.12, s.w('intelligence') + 0.24, t)) * sign;
  if (spelled > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(nx - 1.75 * kf, ny - 0.3 * kf, 3.5 * kf * spelled, 0.45 * kf);
    ctx.clip();
    type(ctx, 'PHYSICAL INTELLIGENCE', nx, ny, { size: 0.262 * kf, align: 'center', color: P.c0 });
    ctx.restore();
  }
}
const brain = { id: '1.01', draw: (ctx, t, s) => {
  kitchenOfLight(ctx, t, s);
  porthole(ctx, mix(1010, 1500, s2(lin(s.a + 0.9, s.a + 4.4, t))));
} };
/** The rim of the disc we came through, just outside of our sight */
function porthole(ctx, r) {
  if (r > 1240) return;
  form(ctx, (c) => { c.rect(-200, -200, W + 400, H + 400); trace(c, circlePts(960, 540, r, 120).reverse()); }, '#050a26');
  form(ctx, (c) => { trace(c, circlePts(960, 540, r + 26, 120)); trace(c, circlePts(960, 540, r, 120).reverse()); }, P.c2, orb(960, 540, r + 30, P.c0, 0.4, 0.4));
}

// ── the way in: the edge of the last plate is the ring of the disc ──
const EDGE = { x: 960, y: 470, r: 150 };
/** H.30 to 1.01: in the dark the shining edge of the plate turns cyan, it is the disc at his ear, and we go right through its dark middle */
export const throughTheDisc = {
  k: 'fn', lead: 0.45, dur: 1.35,
  fn(ctx, u, before, after) {
    if (u >= 1) { after(ctx); return; }
    const turned = s2(lin(0, 0.34, u));
    const go = s2(lin(0.3, 1, u));
    const r = Math.exp(mix(Math.log(EDGE.r), Math.log(2060), go)); // at the end the hole reaches past the corners of the frame
    const [x, y] = [mix(EDGE.x, 960, go), mix(EDGE.y, 540, go)];
    before(ctx);
    if (u <= 0) return;
    everything(ctx, rgba('#04061c', turned * 0.999));
    halo(ctx, x, y, 3.1 * r, P.c2, 0.62 * turned * turned, { grain: 0.2 });
    ghost(ctx, turned, (c) => mindDisc(c, x, y, r, { on: turned, turn: 1.2 * (1 - u), lamp: [700, 100], who: SHELL.moon, glow: false }));
    const open = s2(lin(0.3, 0.56, u));
    if (open <= 0) return;
    const hole = 0.56 * r;
    const size = Math.min(1, mix(0.32, 1, s2(lin(0.3, 1, u))));
    ctx.save();
    ctx.beginPath();
    trace(ctx, circlePts(x, y, hole, 120));
    ctx.clip();
    ghost(ctx, open, (c) => scaled(c, x - 960 * size, y - 540 * size, size, after));
    ctx.restore();
  },
};

// ── 1.02, 1.03: somebody steers, then nobody does ──
const S2 = stage({ h: 1.78, d: 4.02, yh: 262, f: 1300 });
const K = S2.k(0);
const FLOOR = S2.Y(0, 0);
const SUN = [960, 330];
const NEARER = [960, 250];
const practice = () => ground('practice room', spots(0.05, [960, 330, 900, 430, 0.75, 1.5]), [[0, '#17123f'], [0.35, '#3a2866'], [0.7, '#8a4f78'], [1, '#e08a62']], { grain: 0.28 });
const evening = () => ground('evening behind glass', (x, y) => 0.98 - (y - 40) / 560 * 0.1 - Math.abs(y - 420) / 640, [[0, '#4a3a86'], [0.45, '#8a5690'], [0.75, '#e58a62'], [1, '#ffd28a']], { grain: 0.24 });
const PANES = { x: 470, y: 40, w: 980, h: 470, cols: 5 };
const BOARD = { x: 960, y: 128, w: 700, h: 168 };
const DESK = { x: 640, top: FLOOR - 0.92 * K };
const chores = tableOn(S2, { at: [0.72, 0.12], length: 1.42, width: 0.78, height: 0.78, lamp: [0, 1.7, 1.2] });
const WAITING = [{ u: 1.14, v: 0, grip: 0.12 }, { u: 1.02, v: -0.12, grip: 0.03 }, { u: 1.27, v: 0.12, grip: 0.05 }]; // where the things wait on the tray, and how far beside its middle he takes each one
const ON_TRAY = 0.015;
const GOALS = [{ u: 0.5, v: -0.04 }, { u: 0.25, v: -0.04 }, { u: 0.74, v: 0.16 }];
const helper = palmOf('#c98f69', '#ffd3a2', '#74483a', matter('#4a5a8e', '#ffe0c0', '#222c5c', '#fff0d8'));
const PERSON = { ...other(3) };
/** The chore from 0 to 1: three things go from the tray to the table. Returns where the hand is and which things are there */
function chore(p) {
  const step = Math.min(2, Math.floor(clamp(p, 0, 0.9999) * 3));
  const own = clamp(p * 3 - step);
  const go = s2(lin(0.06, 0.56, own)); // there with something, back with nothing
  const back = s2(lin(0.66, 1, own));
  const share = go * (1 - back);
  const goal = GOALS[step];
  const home = WAITING[own < 0.6 ? step : Math.min(2, step + 1)]; // empty, the hand already goes to the next thing
  return {
    step, holds: own > 0.02 && own < 0.6, closed: s2(lin(0, 0.06, own) * (1 - lin(0.57, 0.68, own))), share, grip: mix(home.grip, WAITING[step].grip, share),
    u: mix(home.u, goal.u, share), v: mix(home.v, goal.v, share),
    up: mix(ON_TRAY, 0, share) + 0.3 * Math.sin(Math.PI * share) * (own < 0.6 ? 1 : 0.7),
    there: [0, 1, 2].map((i) => i < step || (i === step && own >= 0.6)),
  };
}
/** Where the chore stands at t: once through with the person, back to the start, then alone */
function progress(t, s) {
  const [again, tries, end] = [s.r('1.03'), s.w('tries'), s.r('1.04') + 0.3];
  if (t < again + 0.05) return 0.92 * lin(s.a + 0.35, again + 0.05, t);
  if (t < tries + 0.05) return 0.92 * (1 - s2(lin(again + 0.05, tries + 0.05, t)));
  return 0.99 * lin(tries + 0.12, end, t);
}
const letGo = (s) => s.w('tries') - 0.1;
function practiceRoom(ctx, t, s) {
  const p = progress(t, s);
  const go = letGo(s);
  const alone = s2(lin(go, go + 0.5, t));
  const gone = s2(lin(go + 0.1, s.w('nobody') + 0.25, t));
  // the wall with its tall window
  lay(ctx, practice());
  const { x, y, w, h, cols } = PANES;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  lay(ctx, evening());
  halo(ctx, SUN[0] - 6 * (t - s.a), SUN[1] + 5 * (t - s.a), 330, '#fff2c0', 0.9, { grain: 0.3 });
  form(ctx, oval([SUN[0] - 6 * (t - s.a), SUN[1] + 5 * (t - s.a)], 74), '#fff3cc');
  form(ctx, [[x, 470], [x + 160, 440], [x + 200, 380], [x + 230, 440], [x + 420, 462], [x + 640, 430], [x + 700, 452], [x + 980, 420], [x + 980, 540], [x, 540]], '#5a3a72', sh(960, 400, 960, 540, '#a8587a', 0.7));
  ctx.restore();
  for (let i = 0; i <= cols; i++) part(ctx, plank(x + (i * w) / cols - 7, y - 10, 14, h + 20), DUSK.dark, SUN, { edge: 0.2 });
  for (const py of [y - 10, y + 210, y + h - 4]) part(ctx, plank(x - 16, py, w + 32, 14), DUSK.dark, SUN, { edge: 0.2 });
  // the floor with the light of the window on it
  const back = S2.Y(0, 1.9);
  form(ctx, plank(-120, back, W + 240, 700), '#241a50', sh(960, back - 10, 960, back + 330, '#8a4f70', 0.75));
  form(ctx, [[x + 60, back], [x + w - 60, back], [x + w + 260, 1010], [x - 260, 1010]], null, sh(960, back, 960, 1000, '#f0a068', 0.62));
  for (let i = -8; i <= 8; i++) form(ctx, [[960 + i * 90, back], [960 + i * 90 + 3, back], [960 + i * 218 + 6, 1090], [960 + i * 218, 1090]], rgba('#120d38', 0.35));
  form(ctx, plank(-120, back - 16, W + 240, 18), '#1c1546');
  // the sign over the room says who is in charge
  for (const side of [-1, 1]) form(ctx, plank(BOARD.x + side * 260 - 3, -60, 6, 130), '#120e38');
  const flips = lin(s.w('nobody') - 0.18, s.w('nobody') + 0.16, t);
  const high = Math.abs(Math.cos(Math.PI * flips));
  const word = flips < 0.5 ? 'BY REMOTE' : 'ALONE';
  const glow = flips < 0.5 ? P.g2 : P.c1;
  const on = s2(lin(s.w('remote') - 0.12, s.w('remote') + 0.16, t));
  halo(ctx, BOARD.x, BOARD.y, 520, glow, 0.5 * on * high, { flat: 0.5, grain: 0.3 });
  const plate0 = plank(BOARD.x - BOARD.w / 2, BOARD.y - (BOARD.h / 2) * Math.max(0.04, high), BOARD.w, BOARD.h * Math.max(0.04, high), 10);
  part(ctx, plate0, matter('#1a1546', '#a4607a', '#0b0a2a', '#ffcf9a'), [960, 900], { edge: 0.05 });
  scaled(ctx, BOARD.x, BOARD.y, 1, (c) => {
    c.scale(1, Math.max(0.04, high));
    type(c, word, 0, 41, { size: 124, sp: 3, align: 'center', color: flips < 0.5 ? P.g1 : P.c0, a: mix(0.16, 1, on) });
  });
  // his table, and the tray with the things
  castFloor(ctx, 1190, 1660);
  cloth(ctx, chores, { light: LINEN.dusk, sway: t, hem: 0.4 });
  const now = chore(p);
  const things = [
    (u, v, lift) => dish(ctx, chores, u, v, { lift, r: 0.2 }),
    (u, v, lift) => { cutlery(ctx, chores, 'fork', u, v, { lift }); cutlery(ctx, chores, 'knife', u + 0.045, v, { lift }); },
    (u, v, lift) => glass(ctx, chores, u, v, { lift, tall: 0.19, r: 0.055, fill: 0.6 }),
  ];
  part(ctx, [chores.spot(0.94, -0.2, 0.012), chores.spot(1.36, -0.2, 0.012), chores.spot(1.36, 0.22, 0.012), chores.spot(0.94, 0.22, 0.012)], DUSK.wood, SUN, { edge: 0.05 });
  [2, 1, 0].forEach((i) => { // far things first
    if (now.there[i]) things[i](GOALS[i].u, GOALS[i].v, 0);
    else if (!(now.holds && now.step === i)) things[i](WAITING[i].u, WAITING[i].v, ON_TRAY);
  });
  if (now.holds) things[now.step](now.u, now.v, now.up); // behind his hand and his body, so it never changes its layer
  // the robot: a warm light in the disc while a person thinks for him, cyan when he does it alone
  const [rx, size] = [1590, 1.9 * K];
  const [hx, hy] = chores.spot(now.u + now.grip, now.v, now.up + 0.1);
  const target = [((rx - hx) / size) * 1000, ((hy - FLOOR) / size) * 1000];
  robotS(ctx, rx, FLOOR, size, {
    who: SHELL.hall, flip: true, lamp: NEARER, bow: 0.1 + 0.1 * now.share, nod: 0.16, eye: 1, mind: Math.abs(1 - 2 * alone), mindLight: alone > 0.5 ? undefined : WARM, light: { s: 1 },
    near: { to: target, pose: blend('hover', 'pinch', now.closed), angle: 0.9 }, far: { to: [190, -470], pose: 'rest' },
  });
  // the desk with the two levers, and who moves them
  const swing = (side) => -0.42 + 0.72 * (t < go ? now.share : 0.35 + 0.05 * Math.sin(t)) + side * 0.06;
  const knob = (side) => towards([DESK.x + 26 + side * 34, DESK.top + 6], -Math.PI / 2 - swing(side), 116);
  shade(ctx, oval([DESK.x - 60, FLOOR + 10], 330, 34), [DESK.x - 60, FLOOR - 20], [DESK.x - 60, FLOOR + 44], '#0b0930', 0.7);
  const walk = 420 * gone;
  const [px, tall] = [440 - walk, 1.76 * K];
  const facing = mix(1, -0.9, s2(lin(go + 0.05, go + 0.5, t)));
  const stride = Math.sin(Math.PI * clamp(gone)) * 0.9;
  // both arms from the lever to the side of the coat in one move, so that they never change hands with the drawing
  const arm = (side) => {
    const [kx, ky] = knob(side);
    const off = s2(lin(go - 0.35, go + 0.1, t));
    const hang = s2(lin(go - 0.12, go + 0.34, t));
    const across = -side * 0.07 * tall * Math.sqrt(1 - facing * facing); // from the front the shoulders stand apart
    const shoulder = [px + mix(side < 0 ? 26 : -4, side < 0 ? 4 : -20, (1 - facing) / 1.9) + across, FLOOR - 0.757 * tall];
    const swing = side * 0.34 * stride * Math.sin((2 * Math.PI * walk) / (0.6 * tall));
    const held = [mix(kx - 40, px + 90, off), mix(ky - 16, FLOOR - 0.52 * tall, off)];
    const low = [shoulder[0] + 0.302 * tall * Math.sin(swing) + 8 * facing, shoulder[1] + 0.302 * tall * Math.cos(swing)];
    sleeve(ctx, shoulder, [mix(held[0], low[0], hang), mix(held[1], low[1], hang)], { who: helper, wide: [29, 19], size: 0.42, long: [0.16 * tall, 0.155 * tall], bend: facing < 0 ? 1 : -1, pose: off > 0.3 ? 'rest' : 'cup', lamp: SUN });
  };
  if (facing < 0) arm(1);
  personS(ctx, px, FLOOR + 6, tall, { ...PERSON, t, arms: 'none', turn: facing, ph: -walk / (0.6 * tall), amp: stride, nod: -0.05, l: 0.15, r: 1, front: 0.6 });
  const lever = (side) => {
    const [kx, ky] = knob(side);
    part(ctx, capsule([DESK.x + 26 + side * 34, DESK.top + 6], [kx, ky], 8, 6), DUSK.metal, SUN, { edge: 0.2 });
    part(ctx, oval([kx, ky], 19), side < 0 ? matter('#8a5a4a', '#ffc98a', '#3c2450') : GOLD, SUN, { edge: 0.12 });
  };
  arm(-1);
  lever(-1);
  part(ctx, even([[DESK.x - 60, DESK.top, 1], [DESK.x + 120, DESK.top, 1], [DESK.x + 96, DESK.top + 40, 1], [DESK.x + 60, FLOOR + 8, 1], [DESK.x - 4, FLOOR + 8, 1], [DESK.x - 34, DESK.top + 40, 1]], 80), DUSK.metal, SUN, { edge: 0.05 });
  part(ctx, plank(DESK.x - 72, DESK.top - 12, 204, 22, 6), DUSK.dark, SUN, { edge: 0.12 });
  lever(1);
  if (facing >= 0) arm(1);
  // when nobody is there, their side of the room lies in the dark
  if (gone > 0) form(ctx, plank(-120, -120, 1000, 1400), null, sh(-60, 500, 860, 520, '#0c0930', 0.88 * gone, 1.2));
  // the clock in front of us
  part(ctx, plank(-120, 928, W + 240, 300), DUSK.dark, SUN, { edge: 0.01, deep: 120, wrap: 0.3 });
  const minutes = 0.4 + 52 * p;
  tomato(ctx, 958, 948, 400, { turn: Math.floor(minutes) + bk(clamp((minutes % 1) * 3)) - 0.5, lamp: [960, 100] });
}
const WARM = matter('#f0a53c', '#ffe9a8', '#8a4a20', '#ffffff');
const castFloor = (ctx, from, to) => shade(ctx, [[from, FLOOR - 6], [to, FLOOR - 6], [to + 90, FLOOR + 74], [from + 10, FLOOR + 74]], [(from + to) / 2, FLOOR], [(from + to) / 2, FLOOR + 90], '#0b0930', 0.8);

/** 1.01 to 1.02: the lines of the kitchen of light move to the edges of the practice room, then colour rises between them */
const linesToRoom = () => {
  const { x, y, w, h, cols } = PANES;
  const back = S2.Y(0, 1.9);
  const T = chores;
  const ROOM = [
    ...Array.from({ length: cols + 1 }, (_, i) => [[x + (i * w) / cols, y], [x + (i * w) / cols, y + h]]), ...[y, y + 214, y + h].map((py) => [[x, py], [x + w, py]]),
    [[-80, back], [2000, back]], plank(BOARD.x - BOARD.w / 2, BOARD.y - BOARD.h / 2, BOARD.w, BOARD.h), [T.spot(0, -0.39), T.spot(1.42, -0.39), T.spot(1.42, 0.39), T.spot(0, 0.39), T.spot(0, -0.39)],
    [T.spot(0, -0.39), T.spot(0, -0.39, -0.4), T.spot(1.42, -0.39, -0.4), T.spot(1.42, -0.39)], [[DESK.x - 72, DESK.top - 12], [DESK.x + 132, DESK.top - 12], [DESK.x + 60, FLOOR + 8], [DESK.x - 4, FLOOR + 8], [DESK.x - 72, DESK.top - 12]],
    oval([960, 760], 200, 164, 0, 40), [[-80, 928], [2000, 928]], ...[-4, -2, 2, 4].map((i) => [[960 + i * 90, back], [960 + i * 218, 1090]]),
  ];
  const evenly = (points, count = 26) => {
    const long = points.slice(1).map(([px, py], i) => Math.hypot(px - points[i][0], py - points[i][1]));
    const total = long.reduce((sum, value) => sum + value, 0) || 1;
    let [i, passed] = [0, 0];
    const spread = Array.from({ length: count }, (_, n) => {
      const goal = (n / (count - 1)) * total;
      while (i < long.length - 1 && passed + long[i] < goal) passed += long[i++];
      const u = clamp((goal - passed) / (long[i] || 1));
      return [mix(points[i][0], points[i + 1][0], u), mix(points[i][1], points[i + 1][1], u)];
    });
    // a corner takes the point next to it, otherwise every box loses its corners in the first frame
    let gone = 0;
    long.slice(0, -1).forEach((value, corner) => {
      gone += value;
      spread[Math.round((gone / total) * (count - 1))] = points[corner + 1].slice(0, 2);
    });
    return spread;
  };
  const targets = ROOM.map((line) => evenly(line));
  return {
    k: 'fn', lead: 0.36, dur: 1.2,
    fn(ctx, u, before, after, t, s) {
      if (u <= 0) return before(ctx);
      if (u >= 1) return after(ctx);
      const move = s2(lin(0.06, 0.6, u));
      const others = 1 - s2(lin(0, 0.26, u));
      const loose = lin(0, 0.12, u); // the lines come loose from the things softly: before, some of them lie behind the table
      kitchenOfLight(ctx, t, s, { a: 1 - lin(0.06, 0.14, u), sign: 1 - lin(0, 0.22, u) });
      everything(ctx, rgba('#061a3c', 0.6 * move));
      const S = insideView(t, s);
      const old = KITCHEN.concat(TABLE.map((line) => [0, line])).flatMap(([, line]) => {
        const spots3 = line.filter(([, , z]) => z + S.d > 0.25);
        return spots3.length < 2 ? [] : [{ from: evenly(spots3.map((p) => S.pt(...p))), near: clamp((spots3.reduce((sum, [, , z]) => sum + S.k(z), 0) / spots3.length - 190) / 420) }];
      });
      // every edge of the new room takes the old line that lies most like it, the rest goes out
      const far = (from, goal) => from.reduce((sum, p, n) => sum + (n % 5 ? 0 : Math.hypot(p[0] - goal[n][0], p[1] - goal[n][1])), 0);
      const taken = new Set();
      for (const goal of targets) {
        let best = null;
        old.forEach(({ from }, i) => {
          if (taken.has(i)) return;
          for (const turned of [from, [...from].reverse()]) { const d = far(turned, goal); if (!best || d < best.d) best = { d, i, from: turned }; }
        });
        taken.add(best.i);
        const { near } = old[best.i];
        strokeOf(ctx, best.from.map((p, n) => [mix(p[0], goal[n][0], move), mix(p[1], goal[n][1], move)]), 1, mix(mix(1.6, 5.2, near), 3.4, move), mix(near, 0.9, move), loose);
      }
      if (others > 0) old.forEach(({ from, near }, i) => { if (!taken.has(i)) strokeOf(ctx, from, 1, mix(1.6, 5.2, near), near, others * loose); });
      const level = mix(1240, -160, s2(lin(0.42, 0.98, u)));
      const wave = Array.from({ length: 33 }, (_, i) => [-120 + i * 68, level + 26 * Math.sin(i * 0.7 + u * 9) + 14 * Math.sin(i * 1.9 - u * 6)]);
      ctx.save();
      ctx.beginPath();
      trace(ctx, [...wave, [2060, 1300], [-120, 1300]]);
      ctx.clip();
      after(ctx);
      ctx.restore();
      strokeOf(ctx, wave, 1, 6, 1, 1 - lin(0.85, 1, u));
      return undefined;
    },
  };
};

// ── 1.04: which chore gives the number ──
const TOP = { k: 226, rot: -0.035 };
const CHORES = [{ count: 3, done: 3, z: 1.2 }, { count: 7, done: 4, z: 0 }, { count: 12, done: 3, z: -1.2 }];
const topCamera = (t, s) => above({ at: [0, 0], px: [960, 520],k: TOP.k * (1 + 0.012 * Math.max(0, t - s.a)), rot: TOP.rot, rise: 0.05 });
const topTable = (S, { count, z }) => tableOn(S, { at: [(-count * PITCH) / 2, z], length: count * PITCH, width: 0.84, lamp: [2.5, 3, 3] });
/** Where the card with the word for the number comes to lie: under the edge of the job it belongs to, so that it covers none of its plates */
const cardSpot = (S) => topTable(S, CHORES[1]).spot(5.5 * PITCH, -0.86);
const longDark = () => ground('floor of the measure', spots(0.06, [1400, 160, 1300, 800, 0.85, 1.4]), [[0, '#130f38'], [0.4, '#2c2058'], [0.75, '#5c3a70'], [1, '#a8627a']], { grain: 0.3 });
/** When a plate comes down: all three robots lay one after the other, but two of them stop */
const dealAt = (s, i) => mix(s.a + 0.35, s.w('least') + 0.2, i / 3);
function threeChores(ctx, t, s) {
  const S = topCamera(t, s);
  lay(ctx, longDark());
  for (let i = -12; i <= 12; i++) form(ctx, [[-6, i * 0.42], [6, i * 0.42], [6, i * 0.42 + 0.014], [-6, i * 0.42 + 0.014]].map(([a, b]) => S.pt(a, 0, b)), rgba('#0c0930', 0.4));
  const half = s.w('half');
  const drawn = s2(lin(half - 0.14, half + 0.26, t));
  const judged = s2(lin(half + 0.4, half + 0.8, t));
  CHORES.forEach((job, row) => {
    const T = topTable(S, job);
    const { count, done, z } = job;
    ctx.save();
    ctx.translate(-16, 22);
    form(ctx, [[0, -0.42], [count * PITCH, -0.42], [count * PITCH, 0.42], [0, 0.42]].map(([u, v]) => T.spot(u, v)), rgba('#080624', 0.55));
    ctx.restore();
    cloth(ctx, T, { light: LINEN.dusk });
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) * PITCH;
      const land = dealAt(s, i);
      const drop = lin(land - 0.3, land, t);
      const [px, py] = T.spot(u, 0);
      if (i >= done || drop < 1) { // what is still missing
        ctx.save();
        ctx.globalAlpha *= 0.5;
        ctx.strokeStyle = '#6a4a86';
        ctx.lineWidth = 3;
        ctx.setLineDash([11, 9]);
        ctx.beginPath();
        trace(ctx, circlePts(px, py, 0.135 * S.k(), 50));
        ctx.stroke();
        ctx.restore();
      }
      if (i < done && drop > 0) {
        const wobble = 0.12 * Math.exp(-7 * Math.max(0, t - land)) * Math.sin(26 * (t - land)) * (t > land ? 1 : 0);
        ctx.save();
        ctx.globalAlpha *= lin(0, 0.3, drop);
        cutlery(ctx, T, 'fork', u - 0.2, 0, { lift: 0.5 * (1 - drop) ** 2 });
        cutlery(ctx, T, 'knife', u + 0.2, 0, { lift: 0.5 * (1 - drop) ** 2 });
        dish(ctx, T, u, 0, { lift: 0.6 * (1 - drop) ** 2, roll: wobble });
        ctx.restore();
      }
    }
    // what is under the line steps back, the longest job over it stands in the light
    if (judged > 0 && row !== 1) form(ctx, [[-0.02, -0.44], [count * PITCH + 0.02, -0.44], [count * PITCH + 0.02, 0.44], [-0.02, 0.44]].map(([u, v]) => T.spot(u, v)), rgba('#1c1546', 0.62 * judged));
    if (judged > 0 && row === 1) halo(ctx, 960, S.pt(0, 0, 0)[1], 900, P.amber, 0.42 * judged, { flat: 0.3, grain: 0.4 });
    // he stands where he has come to
    const steps = Math.min(done - 1, Math.max(0, [1, 2, 3].reduce((sum, i) => sum + (i < done ? s2(lin(dealAt(s, i) - 0.55, dealAt(s, i) - 0.12, t)) : 0), 0)));
    const at0 = (Math.min(steps, done - 1) + 0.5) * PITCH;
    const [rx, ry] = S.pt(T.at[0] + at0, 0, z - 0.6);
    const busy = Math.sin(Math.PI * clamp((t - s.a) * 1.1 % 1)) * (t < dealAt(s, done - 1) ? 1 : 0);
    // the golden measure of the next picture lies on the longest job that counts, from its first plate to its last
    const measured = row === 1 ? s2(lin(half + 0.42, half + 1.02, t)) : 0;
    if (measured > 0) {
      const to = mix(0.12, count * PITCH - 0.02, measured);
      const bar = (u0, u1, v0, v1) => [T.spot(u0, v1), T.spot(u1, v1), T.spot(u1, v0), T.spot(u0, v0)];
      const pieces = [bar(0.02, to, -0.375, -0.335), bar(0.02, 0.06, -0.375, -0.2), bar(to - 0.04, to, -0.375, -0.2)];
      for (const piece of pieces) form(ctx, piece.map(([x, y]) => [x + 4, y + 7]), rgba('#2a1650', 0.45));
      for (const piece of pieces) form(ctx, piece, P.g1);
    }
    robotT(ctx, rx, ry + 6, 372, { who: SHELL.hall, angle: -Math.PI / 2 - TOP.rot, lamp: [1500, -300], mind: row === 1 ? 1 : 1 - judged, eye: row === 1 ? 1 : 1 - 0.8 * judged, left: { to: [150 + 70 * busy, -96], pose: 'rest' }, right: { to: [170 + 60 * (1 - busy), 88], pose: 'rest' }, turn: row === 0 ? 0 : 0.12 * Math.sin(t * 1.3 + row) });
  });
  // half of every job lies on one line
  if (drawn > 0) {
    const [ax, ay] = S.pt(0, 0, 2.6);
    const [bx, by] = S.pt(0, 0, -2.6);
    const end = [mix(ax, bx, drawn), mix(ay, by, drawn)];
    form(ctx, [[ax + 3, ay + 7], [ax + 27, ay + 7], [end[0] + 27, end[1] + 7], [end[0] + 3, end[1] + 7]], rgba('#0a0728', 0.4));
    part(ctx, [[ax - 13, ay], [ax + 13, ay], [end[0] + 13, end[1]], [end[0] - 13, end[1]]], GOLD, [1500, 300], { edge: 0.2 });
    const tag = mix(-120, 38, s2(lin(0, 0.6, drawn)));
    form(ctx, plank(860, tag + 10, 224, 92, 8), rgba('#0a0728', 0.45));
    part(ctx, plank(852, tag, 224, 92, 8), GOLD, [1500, -300], { edge: 0.04 });
    type(ctx, 'HALF', 964, tag + 74, { size: 88, align: 'center', color: '#3a1f4a' });
  }
  const [first, there] = [s.a + 0.3, s.w('done') + 0.12];
  const come = lin(first, first + 0.5, t);
  if (come > 0) {
    const land = s2(lin(there - 0.75, there, t));
    const drift = s2(lin(s.w('longest') - 0.1, half - 0.1, t));
    const [gx, gy] = cardSpot(S);
    const high = [mix(1500, 1590, drift), mix(130, 700, drift) - 200 * (1 - xo(come))];
    const [cx, cy] = [mix(high[0], gx, land), mix(high[1], gy, land) - 60 * Math.sin(Math.PI * land)];
    const w = 400 * (1 + 0.2 * (1 - land));
    const knock = 0.03 * Math.exp(-6 * Math.max(0, t - there)) * Math.sin(20 * (t - there)) * (t > there ? 1 : 0);
    const up = 1 - land;
    scaled(ctx, cx, cy, w / 100, (c) => {
      form(c, plank(-49 - 5 * up, -18 + 14 * up, 100, 41, 2), rgba('#080624', 0.5));
      part(c, plank(-50, -21, 100, 42, 2), matter('#efe4cf', '#fffaf0', '#a99cc6', '#ffffff'), [80, -120], { edge: 0.02 });
      type(c, 'ITS NUMBER', 0, 6.2, { size: 18.4, align: 'center', color: P.ink });
    }, -0.05 * up + knock);
  }
}
/** Where the plate that he has just laid down is, seen from the side and from above */
const laidPlate = () => { const [x, y] = chores.spot(GOALS[0].u, GOALS[0].v, 0.02); return [x, y, 0.2 * chores.k(GOALS[0].u), 0.24]; };
const middlePlate = (t, s) => { const S = topCamera(t, s); const T = topTable(S, CHORES[1]); const [x, y] = T.spot(0.5 * PITCH, 0); return [x, y, 0.135 * S.k(), 1]; };
const plateUp = roundJoin(laidPlate, middlePlate, {
  m: [960, 540, 470], lead: 0.45, dur: 1.05,
  draw(ctx, [x, y, r], flat) {
    const china = matter('#ecd9cc', '#fff6e2', '#8a6f9f', '#ffffff');
    part(ctx, oval([x, y + r * 0.06 * (1 - flat)], r, r * flat, 0, 100), { ...china, ground: china.dark }, [x + 500, y - 900]);
    part(ctx, oval([x, y], r, r * flat, 0, 100), china, [x + 500, y - 900], { edge: 0.04, wrap: 0.34, dark: 0.4 });
    part(ctx, oval([x, y], r * 0.7, r * 0.7 * flat, 0, 90), china, [x - 500, y + 900], { edge: 0.05, wrap: 0.3, dark: 0.34 });
  },
});

export { cardSpot, topCamera };
export default (onwards) => [
  { ...brain, out: linesToRoom() },
  { id: '1.02', draw: practiceRoom, out: plateUp },
  { id: '1.04', draw: threeChores, out: onwards },
];
