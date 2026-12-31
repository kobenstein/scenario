// What only part 3 needs (3.01 to 3.48): the boards in the rain, your home in his chest, the towel of small print, the puppets, the hands full of strangers.
// The endless wall of doors is doorwall.mjs, the room of the man in the bed is henry.mjs.
import {
  art, bk, blob, circlePts, clamp, form, freeze, H, halo, lin, limb, memo, mix, mixHex, orb, orbIn, P, personF, personS, plate, prng, q4, rgba, s2, scaled, sh, soft, spline, stage, STRIDE, trace, type, vignette, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { ARM, chestDoor, giant, giantAt, GIANT_STRIDE, POSE } from './robot.mjs';
import { bell, dog, doorStyle, hall, house, lounge, smallDoor, tree, YOURS } from './home.mjs';
import { bellOf, bellPlate, endlessWall, plateButton } from './doorwall.mjs';
import { page } from './home_stage.mjs';
import { aim, hand, POSE as HAND } from './hands.mjs';
import { WHO } from './look.mjs';
import { pillBottle, sock } from './things.mjs';
import { playing } from './hands_together.mjs';
import { disc, duck } from './s1b_parts.mjs';

const TAU = 2 * Math.PI;

// ═════════════════════════ tools ═════════════════════════
/** A drawing that is painted once: still(name, draw(c), width, height, density) */
export const still = (name, draw, w = W, h = H, density = 1) => art(`s3 ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Draws only inside a path: points or fn(ctx) */
export const within = (ctx, path, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx);
  else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
export const faded = (ctx, alpha, draw) => {
  if (alpha <= 0.002) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  draw(ctx);
  ctx.restore();
};
/** Draws a picture so that its point `from` lies at `at`, zoom times as big */
export const placed = (ctx, at, zoom, from, draw, turn = 0) => {
  ctx.save();
  ctx.translate(...at);
  ctx.rotate(turn);
  ctx.scale(zoom, zoom);
  ctx.translate(-from[0], -from[1]);
  draw(ctx);
  ctx.restore();
};
export const veil = (ctx, colour, alpha) => { if (alpha > 0) { ctx.fillStyle = rgba(colour, Math.min(1, alpha)); ctx.fillRect(-W, -H, 3 * W, 3 * H); } };
/** A picture as one flat colour: how(c) draws it into w × h, origin at its upper left corner */
const flatOf = (name, w, h, colour, how) => still(`${name} flat ${colour}`, (c) => {
  how(c);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = colour;
  c.fillRect(0, 0, w, h);
}, w, h);
/** Dust in the light: it drifts and glitters, nothing flies */
export function dust(ctx, t, [x0, y0, x1, y1], { n = 34, colour = '#fff0c0', seed = 3, size = 1, a = 1 } = {}) {
  const chance = prng(seed);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < n; i++) {
    const [p, q, r, s] = [chance(), chance(), chance(), chance()];
    ctx.globalAlpha = base * a * (0.12 + 0.6 * Math.max(0, Math.sin(t * (0.6 + r) + 30 * p)) ** 2);
    ctx.beginPath();
    ctx.arc(mix(x0, x1, p) + 20 * Math.sin(t * 0.37 + 9 * r), mix(y0, y1, q) + 16 * Math.sin(t * 0.31 + 11 * s), size * mix(1.1, 3, s * s), 0, 7);
    ctx.fill();
  }
  ctx.restore();
}

// ═════════════════════════ 3.01 to 3.03 · the board turns in the rain ═════════════════════════
const HILL = { x: 0, h: 3.1, d: 6.6, yh: 432, f: 1250 };
/** The street falls away behind him: height of the ground at the depth Z */
const downhill = (Z) => (Z < 3 ? 0 : -0.2 * (Z - 3) - 0.0009 * (Z - 3) ** 2);
const SUMMER = {
  sky: [[0, '#ffe9b4'], [0.35, '#ffe3b0'], [0.62, '#c4d4f2'], [1, '#6f96e4']], sea: ['#8fb0e8', '#e8f0ff'], far: '#9aa9dc', tower: '#a3729a',
  house: ['#f7dcae', '#f2c9a8', '#d8d4ee', '#fbe8c4', '#c9dcea', '#eab9a4'], shade: '#4257b0', air: 0, lit: '#fff4d0', glass: ['#3350ae', '#a9c4fb'], roof: '#5a5fa8',
  road: [[0, '#4a59ae'], [0.35, '#8387c4'], [0.7, '#d9c8c4'], [1, '#fbe6bd']], rail: '#3a4694', walk: '#ffeac0',
};
const NOVEMBER = {
  sky: [[0, '#8fb0bf'], [0.35, '#6b92a8'], [0.7, '#3d647f'], [1, '#234560']], sea: ['#3c6480', '#7fa6b8'], far: '#3d6078', tower: '#4a5f7c',
  house: ['#5b7f95', '#55748e', '#4d6c8c', '#6388a0', '#4f7890', '#597591'], shade: '#0e2944', air: 0.25, lit: '#b9d6e0', glass: ['#0c2440', '#5b8aa4'], roof: '#17334e',
  road: [[0, '#0b2036'], [0.4, '#1a3c56'], [0.75, '#3f6d86'], [1, '#93b8c6']], rail: '#081a2e', walk: '#7fa7b8',
};
/** One narrow house of the hill, seen by S. side −1 = left row, 1 = right row. It has a bay window over two floors and a gable */
function hillHouse(c, S, side, Z, w, h, colour, T, seed) {
  const chance = prng(seed);
  chance();
  const x = side * 8.2;
  const back = side * 15;
  const top = downhill(Z) + h;
  const lit = side > 0; // the sun comes from the left, behind us
  const q = (xx, y, z) => S.pt(xx, y, Math.max(z, 0.6 - S.d));
  const wall = lit ? mixHex(colour, '#ffffff', 0.12) : mixHex(colour, T.shade, 0.5);
  const front = mixHex(colour, T.shade, 0.05 + T.air);
  const deep = mixHex(T.shade, colour, 0.12);
  const [z0, z1] = [Z, Z + w];
  const face = (points, col, ...steps) => form(c, points.map((p) => q(...p)), col, ...steps);
  // the wall that looks at us, then the one that looks at the street
  face([[x, top, z0], [back, top, z0], [back, downhill(z0), z0], [x, downhill(z0), z0]], front, sh(...q(x, top, z0), ...q(mix(x, back, 0.7), top, z0), mixHex(front, T.lit, 0.4), 0.7));
  const [a, b] = [q(x, top, z0), q(x, top, z1)];
  face([[x, top, z0], [x, top, z1], [x, downhill(z1), z1], [x, downhill(z0), z0]], wall, sh(a[0], a[1], b[0], b[1], lit ? T.lit : T.shade, lit ? 0.55 : 0.5), sh(...q(x, downhill(z0), z0), ...q(x, mix(downhill(z0), top, 0.5), z0), deep, 0.5));
  const mid = (z0 + z1) / 2;
  face([[x, top, z0 - 0.2], [x, top + 1.9, mid], [x, top, z1 + 0.2]], mixHex(wall, T.lit, lit ? 0.3 : 0.05));
  face([[x, top + 1.9, mid], [back, top + 1.9, mid], [back, top, z0 - 0.2], [x, top, z0 - 0.2]], T.roof, sh(...q(x, top + 1.9, mid), ...q(back, top, z0), mixHex(T.roof, T.lit, 0.3), 0.6));
  // bay: a box in front of the wall
  const out = x - side * 1.05;
  const [za, zb] = [z0 + 0.24 * w, z1 - 0.24 * w];
  for (let floor = 0; floor < 3; floor++) {
    const y0 = downhill(Z) + 1.2 + floor * 2.95;
    const y1 = y0 + 2.2;
    if (y1 > top) break;
    face([[x, y1 + 0.3, za], [out, y1 + 0.3, za], [out, y0 - 0.4, za], [x, y0 - 0.4, za]], mixHex(front, T.lit, 0.15));
    face([[out, y1 + 0.3, za], [out, y1 + 0.3, zb], [out, y0 - 0.4, zb], [out, y0 - 0.4, za]], mixHex(wall, T.lit, lit ? 0.5 : 0.1));
    const pane = (points) => face(points, T.glass[0], sh(...q(...points[0]), ...q(...points[2]), T.glass[1], lit ? 0.9 : 0.5));
    pane([[out, y1, za + 0.2], [out, y1, mid - 0.1], [out, y0, mid - 0.1], [out, y0, za + 0.2]]);
    pane([[out, y1, mid + 0.1], [out, y1, zb - 0.2], [out, y0, zb - 0.2], [out, y0, mid + 0.1]]);
    pane([[x - side * 0.25, y1, za], [out + side * 0.2, y1, za], [out + side * 0.2, y0, za], [x - side * 0.25, y0, za]]);
  }
}
const hillStreet = (name) => still(`hill ${name}`, (c) => {
  const T = name === 'summer' ? SUMMER : NOVEMBER;
  const S = stage(HILL);
  c.drawImage(plate(W, H, (x, y) => clamp(1 - y / 560 + 0.18 * ((x - 420) / 1500)), T.sky, { grain: 0.24, seed: 3 }), 0, 0);
  if (name === 'summer') form(c, (q) => q.arc(250, 90, 300, 0, 7), null, orb(250, 90, 300, '#fffbe6', 0.8, 1.4));
  // the bay, the hills behind it, the bridge
  const shore = 468;
  form(c, (q) => blob(q, [[600, shore], [820, shore - 66], [1010, shore - 40], [1210, shore - 92], [1420, shore - 50], [1600, shore + 6], [1600, shore + 40], [600, shore + 40]]), T.far, sh(700, shore - 90, 900, shore, T.lit, 0.35));
  form(c, rect(500, shore, 1500, 640), T.sea[0], sh(0, 640, 0, shore + 10, T.sea[1], 0.7));
  for (const x of [700, 1236]) for (const side of [-1, 1]) form(c, rect(x + side * 13 - 5, shore - 200, x + side * 13 + 5, shore + 22), T.tower, sh(x + side * 13 + 6, 0, x + side * 13 - 6, 0, T.shade, 0.6));
  for (const x of [700, 1236]) for (const y of [-190, -130, -70]) form(c, rect(x - 13, shore + y, x + 13, shore + y + 10), T.tower);
  form(c, rect(480, shore - 18, 1500, shore - 9), T.tower);
  c.strokeStyle = T.tower;
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(480, shore - 60); c.quadraticCurveTo(640, shore - 80, 700, shore - 196); c.quadraticCurveTo(968, shore + 130, 1236, shore - 196); c.quadraticCurveTo(1300, shore - 80, 1500, shore - 40);
  c.stroke();
  c.lineWidth = 1.6;
  c.beginPath();
  for (let x = 726; x < 1230; x += 26) { const u = (x - 700) / 536; const y = shore - 196 + 4 * 163 * u * (1 - u); c.moveTo(x, y); c.lineTo(x, shore - 12); }
  c.stroke();
  // the ground, strip by strip down the hill
  const strips = Array.from({ length: 60 }, (_, i) => 70 * (1 - i / 59) ** 1.6 - 5.7);
  for (let i = 0; i < strips.length - 1; i++) {
    const [far, near] = [strips[i], strips[i + 1]];
    const at = (x, Z) => S.pt(x, downhill(Z), Z);
    const tone = (Z) => { const u = clamp((12 - Z) / 40, 0, 1); return u; };
    form(c, [at(-15, far), at(15, far), at(15, near - 0.1), at(-15, near - 0.1)], mixHex(T.road[1][1], T.road[2][1], tone(near) * 0.5));
    for (const s of [-1, 1]) form(c, [at(s * 5.6, far), at(s * 8.2, far), at(s * 8.2, near), at(s * 5.6, near)], mixHex(T.walk, T.shade, s < 0 ? 0.5 : 0.12));
    for (const s of [-1, 1]) form(c, [at(s * 5.45, far), at(s * 5.6, far), at(s * 5.6, near), at(s * 5.45, near)], mixHex(T.rail, T.walk, 0.35));
    for (const x of [-0.95, 0.95]) form(c, [at(x - 0.07, far), at(x + 0.07, far), at(x + 0.07, near), at(x - 0.07, near)], T.rail);
  }
  // the light on the road: bright on the right, where no house stands in front of the sun
  const [road, r] = page('s3 road light', W, H);
  r.drawImage(plate(W, H, (x, y) => clamp(0.16 + 0.95 * lin(520, 1500, x + 0.7 * (y - 700)) - 0.25 * lin(900, 1080, y) * (name === 'summer' ? 0 : 1)), [[0, T.road[0][1], 0.75], [0.35, T.road[1][1], 0.35], [0.7, T.road[2][1], 0.35], [1, T.road[3][1], 0.85]], { grain: 0.5, seed: 8 }), 0, 0);
  const edge = [S.pt(-5.4, 0, 0), S.pt(-5.4, downhill(40), 40), S.pt(8.2, downhill(40), 40), S.pt(8.2, 0, 0), [W + 900, H + 10], [-500, H + 10]];
  form(c, edge, null, (q) => q.drawImage(road, 0, 0));
  // houses, the far ones first
  const rows = [44, 37.5, 31, 24.6, 18.4, 12.4, 6.6, 1.2];
  rows.forEach((Z, i) => {
    for (const side of [-1, 1]) hillHouse(c, S, side, Z, 5.7, 9 + ((i * 7 + (side > 0 ? 3 : 0)) % 4) * 0.8, T.house[(i * 5 + (side > 0 ? 2 : 0)) % T.house.length], T, 40 + i * 3 + side);
    if (i % 2 === 0) for (const side of [-1, 1]) { // a round street tree
      const [x, y] = S.pt(side * 6.4, downhill(Z - 0.5), Z - 0.5);
      const k = S.k(Z - 0.5);
      form(c, rect(x - 0.07 * k, y - 2.2 * k, x + 0.07 * k, y), mixHex(T.shade, '#000000', 0.2));
      form(c, circlePts(x, y - 3 * k, 1.15 * k, 40), mixHex('#3f7a7a', T.shade, 0.5), orb(x - 0.4 * k, y - 3.4 * k, 1.1 * k, mixHex('#e6e6a0', T.lit, 0.4), name === 'summer' ? 0.85 : 0.3), sh(x + k, y - 2.4 * k, x, y - 3 * k, T.shade, 0.7));
    }
  });
  vignette(c, 0.2);
});

const BOARD = { w: 480, h: 582, top: -752, out: 196 };
/** What is painted on the two boards. side: 'front' | 'back' */
const boardFace = (side) => still(`board ${side}`, (c) => {
  const [w, h] = [960, 1164];
  form(c, (q) => q.roundRect(0, 0, w, h, 26), '#2f479f', sh(0, 0, 0.5 * w, 0, '#7f9df0', 0.7), sh(w, h, w * 0.4, h * 0.5, '#16246a', 0.8));
  const paper = side === 'front' ? ['#ffeec4', '#fff9e4', '#eec98e'] : ['#e9ecee', '#ffffff', '#9fb8c8'];
  form(c, (q) => q.roundRect(30, 30, w - 60, h - 60, 12), paper[0], sh(0, 0, w * 0.8, h * 0.5, paper[1], 0.9), sh(w, h, w * 0.3, h * 0.4, paper[2], 0.55));
  for (const [x, y] of [[62, 62], [w - 62, 62], [62, h - 62], [w - 62, h - 62]]) form(c, circlePts(x, y, 11, 20), '#8f93b8', sh(x - 10, y - 10, x + 4, y + 4, '#ffffff', 0.9));
  const ink = side === 'front' ? '#1b3a9a' : '#123048';
  const line = (text, y, size) => type(c, text, w / 2, y, { size, align: 'center', color: ink, weight: 600 });
  const small = (text, y) => type(c, text, w / 2, y, { size: 53, font: 'sans', weight: 600, sp: 1.5, align: 'center', color: ink });
  if (side === 'front') {
    line('DOESN’T', 270, 200); line('SELL', 500, 260); line('YOUR DATA', 700, 176);
    form(c, rect(120, 800, w - 120, 806), ink);
    small('PRIVACY POLICY', 905); small('SUMMER 2026', 985); small('AS REPORTED', 1065);
  } else {
    line('“may also', 280, 190); line('sell or', 480, 210); line('license”', 690, 210);
    form(c, rect(120, 800, w - 120, 806), ink);
    small('PRIVACY POLICY', 930); small('27 NOVEMBER 2026', 1020);
  }
}, 960, 1164);

const LENS = { eye: 430, far: 3400 }; // the lens the giant is drawn with
/**
 * A sheet that hangs on him and turns with him. (x, y, h) = where he stands, yaw in radians, out = how far in front of his middle, drop = units it has slid down
 * Returns at(u, v) → screen point, u, v 0..1 across and down
 */
function onHim({ x, y, h }, yaw, out, drop = 0, tilt = 0) {
  const k = h / 1000;
  const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)];
  return (u, v) => {
    const X = (u - 0.5) * BOARD.w;
    const Z = out + Math.sign(out) * tilt * v;
    const near = Z * cos - X * sin;
    const s = LENS.far / (LENS.far - near);
    return [x + k * s * (X * cos + Z * sin), y + k * (-LENS.eye + s * (BOARD.top + BOARD.h * v + drop + LENS.eye))];
  };
}
function drawBoard(ctx, him, yaw, out, picture, shadeColour, shadeBy, more = {}) {
  const at = onHim(him, yaw, out, more.drop, 26);
  const toUs = Math.cos(yaw) * Math.sign(out);
  const [w, h] = [960, 1164];
  const edge = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  if (Math.abs(at(0, 0.5)[0] - at(1, 0.5)[0]) < 1.2) return;
  if (toUs <= 0) { form(ctx, edge, mixHex('#2f479f', shadeColour, 0.45), sh(...at(0, 0), ...at(0.7, 0.6), mixHex('#5a74c8', shadeColour, 0.3), 0.5)); return; }
  // thin slices, each as high as it is near
  const n = Math.max(6, Math.ceil(Math.abs(at(0, 0.5)[0] - at(1, 0.5)[0]) / 9));
  const flat = Math.abs(Math.sin(yaw)) < 0.004;
  if (flat) { const [a, b] = [at(0, 0), at(1, 1)]; const flip = a[0] > b[0]; ctx.drawImage(picture, Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]); if (flip) return; } else {
    const mirrored = out < 0; // the board on his back reads from its own side
    for (let i = 0; i < n; i++) {
      const [u0, u1] = [i / n, (i + 1) / n];
      const [a, b] = [at(mirrored ? 1 - u0 : u0, 0), at(mirrored ? 1 - u1 : u1, 0)];
      const low = at(mirrored ? 1 - u0 : u0, 1);
      ctx.drawImage(picture, u0 * w, 0, w / n, h, a[0], a[1], b[0] - a[0] + 0.8, low[1] - a[1]);
    }
  }
  if (shadeBy > 0) form(ctx, edge, rgba(shadeColour, shadeBy));
}
/** Rain: three layers of streaks, a 0..1, and rings where it hits the road */
export function rain(ctx, t, a, { colour = '#d6e8ee', ground = [800, 1070], rings = 60, seed = 1 } = {}) {
  if (a <= 0) return;
  for (let layer = 0; layer < 3; layer++) {
    const chance = prng(seed + layer * 31);
    const [n, long, speed, wide] = [[190, 40, 1500, 1.4], [120, 74, 2100, 2.2], [46, 130, 2900, 3.4]][layer];
    ctx.save();
    ctx.globalAlpha *= [0.38, 0.42, 0.34][layer];
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < n * a; i++) {
      const [p, q, r] = [chance(), chance(), chance()];
      const fall = ((q * 1400 + t * speed * (0.9 + 0.2 * r)) % 1400) - 160;
      const x = p * 2200 - 80 - 0.16 * fall;
      ctx.moveTo(x, fall);
      ctx.lineTo(x - 0.16 * long, fall + long);
    }
    ctx.stroke();
    ctx.restore();
  }
  const chance = prng(seed + 99);
  for (let i = 0; i < rings * a; i++) {
    const [p, q, r] = [chance(), chance(), chance()];
    const u = ((t / 0.55 + r) % 1);
    const turn = Math.floor(t / 0.55 + r);
    const [x, y] = [((p + turn * 0.618) % 1) * W, mix(...ground, (q + turn * 0.377) % 1)];
    const size = mix(0.5, 1.2, lin(...ground, y));
    form(ctx, (c) => { c.ellipse(x, y, size * (6 + 26 * u), size * (2 + 7 * u), 0, 0, 7); c.ellipse(x, y, size * (4.6 + 23 * u), size * (1.2 + 5.6 * u), 0, 7, 0, true); }, rgba(colour, 0.65 * (1 - u)));
  }
}
/** Water that runs down a board: single drops with a wet trail, in units of the board (0..1) */
function runs(ctx, t, at, k, a) {
  const chance = prng(12);
  for (let i = 0; i < 34; i++) {
    const [p, q, r, v] = [chance(), chance(), chance(), chance()];
    if (r > a) continue;
    const way = ((q + t * mix(0.16, 0.42, v)) % 1.25);
    const y = way + 0.02 * Math.sin(9 * way + 20 * p); // it stops and goes on
    if (y > 1) continue;
    const x = 0.05 + 0.9 * p + 0.006 * Math.sin(14 * y + 9 * r);
    const tail = Math.max(0.01, y - mix(0.1, 0.3, v));
    form(ctx, limb([at(x, tail), at(x + 0.003, (tail + y) / 2), at(x, y)], [0.4 * k, 1.6 * k, 2.6 * k], 12), rgba('#6f9fba', 0.5));
    const [dx, dy] = at(x, y);
    form(ctx, (c) => c.ellipse(dx, dy, 3.6 * k, 5.4 * k, 0, 0, 7), '#7fb0c8', sh(dx - 3 * k, dy - 5 * k, dx + 2 * k, dy + 3 * k, '#ffffff', 0.95), sh(dx + 4 * k, dy + 5 * k, dx, dy, '#1c4a68', 0.7));
  }
}
/** Someone passes on the pavement in front of him: a sun hat in summer, an umbrella in November */
function passer(ctx, x, y, h, way, { hat = false, light }) {
  const from = way * (x < 0 ? 0 : 1);
  personS(ctx, x, y, h, { ph: Math.abs(from) / (STRIDE * h), amp: 1, ...(hat ? WHO.aya : WHO.georgena), flip: way < 0, arms: hat ? 'down' : 'carry', ...light });
  const k = h / 1000;
  const s = Math.sign(way);
  if (hat) {
    scaled(ctx, x + s * 14 * k, y - 938 * k, k, (c) => {
      form(c, (q) => q.ellipse(0, 6, 178, 30, 0.05, 0, 7), '#e9cf98', sh(-178, 0, 40, 0, '#fff6d6', 0.9), sh(120, 36, 0, 0, '#a17a66', 0.7));
      form(c, (q) => { q.moveTo(-88, 4); q.bezierCurveTo(-86, -106, 86, -106, 88, 4); q.closePath(); }, '#f3dca8', sh(-88, -40, 10, -20, '#fffbe6', 0.9), sh(90, 0, 10, -20, '#b08a72', 0.8));
      form(c, rect(-88, -20, 88, 5), '#2f63c4');
    }, 0, s < 0);
  } else {
    scaled(ctx, x + s * 110 * k, y - 1010 * k, k, (c) => {
      form(c, rect(-5, -140, 5, 420), '#0b2036');
      form(c, (q) => { q.moveTo(-330, 20); q.bezierCurveTo(-290, -220, 290, -220, 330, 20); for (let i = 3; i > -3; i--) q.quadraticCurveTo(i * 110 - 55, -34, (i - 1) * 110, 20); q.closePath(); }, '#2c6f8a', sh(-300, -120, 60, 0, '#a9d4de', 0.7), sh(330, 40, 60, -60, '#0c2a44', 0.9));
      for (const i of [-1, 1]) form(c, (q) => { q.moveTo(0, -160); q.quadraticCurveTo(i * 120, -110, i * 110, 20); q.quadraticCurveTo(i * 100, -110, 0, -160); }, rgba('#0c2a44', 0.6));
    }, 0, s < 0);
  }
}
/** Where he stands with his boards: near 1 = the front board fills the field of the cut, 0 = the whole of him */
const boardMan = (near) => ({ x: 960, y: mix(1024, 1112, near), h: mix(988, 1426, near) });
/** Middle of the board that faces us, for the way into 3.04 */
export const boardAt = (near = 0) => { const { x, y, h } = boardMan(near); return { x, y: y + (h / 1000) * (BOARD.top + BOARD.h / 2), w: (BOARD.w * h) / 1000 * 1.06, h: (BOARD.h * h) / 1000 * 1.06 }; };
/**
 * 3.01 to 3.03: near 0..1 (1 = the cut out of the ad break) · wet 0..1 = summer turns into November · turn in half turns (1 = his back) · hatter, umbrella = seconds since they set out
 */
export function sandwichMan(ctx, t, { near = 0, wet = 0, turn = 0, hatter = -1, umbrella = -1, shake = 0 }) {
  const him = boardMan(near);
  const zoom = 1 + 0.32 * near;
  placed(ctx, [960, 470], zoom, [960, 470], (c) => { c.drawImage(hillStreet('summer'), 0, 0, W, H); faded(c, wet, (q) => q.drawImage(hillStreet('november'), 0, 0, W, H)); });
  const light = { l: mix(1, 0.55, wet), r: mix(0.2, 0.3, wet), shade: mix(0.35, 0.6, wet), light: mixHex('#fff3cf', '#cfe4ee', wet) };
  const k = him.h / 1000;
  const yaw = turn * Math.PI;
  // his shadow lies down the hill to the right, in November only a dark mirror is left
  const cast = still('sandwich shadow', (c) => { giant(c, 420, 1000, 1000, { mode: 'flat', tint: '#0f1c58' }); form(c, (q) => q.roundRect(420 - 262, 1000 + BOARD.top - 10, 524, BOARD.h + 26, 20), '#0f1c58'); }, 840, 1080, 0.6);
  faded(ctx, 0.5 * (1 - wet), (c) => { c.transform(k, 0, -0.92 * k, 0.3 * k, him.x, him.y - 12 * k); c.drawImage(cast, -420, -1000, 840, 1080); });
  faded(ctx, 0.35 * wet, (c) => { c.transform(k, 0, 0, -0.34 * k, him.x, him.y); c.drawImage(cast, -420, -1000, 840, 1080); });
  const stance = { yaw: (yaw * 180) / Math.PI, ...light, t, lean: 0.02 * Math.sin(t * 1.3) + shake, ground: 0.8, far: LENS.far, eye: LENS.eye, turn: -0.5 * Math.sin(Math.min(1, turn) * Math.PI) };
  const tint = wet > 0.5 ? '#123048' : '#24358f';
  const boards = [{ out: BOARD.out, picture: boardFace('front') }, { out: -BOARD.out, picture: boardFace('back') }].sort((a, b) => a.out * Math.cos(yaw) - b.out * Math.cos(yaw));
  const swing = yaw + shake * 1.5;
  drawBoard(ctx, him, swing, boards[0].out, boards[0].picture, tint, 0.2);
  giant(ctx, him.x, him.y, him.h, stance);
  const toUs = Math.abs(Math.cos(yaw));
  drawBoard(ctx, him, swing, boards[1].out, boards[1].picture, tint, 0.05 * wet + 0.5 * (1 - toUs));
  { // straps over the shoulders
    const at = onHim(him, swing, boards[1].out, 0, 26);
    for (const u of [0.2, 0.8]) form(ctx, limb([at(u, 0.02), at(u, -0.05), at(mix(u, 0.5, 0.05), -0.085)], [9 * k, 9 * k, 7 * k], 10), '#1a2a78', sh(at(u, 0)[0] - 9 * k, 0, at(u, 0)[0] + 4 * k, 0, '#6f8be0', 0.7));
    if (wet > 0.2) runs(ctx, t, at, k, lin(0.2, 1, wet) * toUs);
  }
  if (hatter >= 0) passer(ctx, -140 + 285 * hatter, 1046, 310, 1, { hat: true, light: { l: 1, r: 0.1, shade: 0.5 } });
  if (umbrella >= 0) passer(ctx, 2130 - 165 * umbrella, 1050, 306, -1, { light: { l: 0.4, r: 0.4, shade: 0.8 } });
  rain(ctx, t, wet, { ground: [820, 1075] });
}

// ═════════════════════════ 3.04 to 3.07 · a piece of your home goes with him ═════════════════════════
const wayHome = () => still('way home', (c) => {
  const horizon = 640;
  c.drawImage(plate(W, H, (x, y) => clamp((y / horizon) ** 1.3 * 0.72 + 0.42 * Math.exp(-(((x - 520) / 520) ** 2) - ((horizon - y) / 260) ** 2)), [[0, '#241f63'], [0.28, '#56408a'], [0.5, '#a85f7c'], [0.72, '#ee9a5c'], [0.9, '#ffc878'], [1, '#ffe7ac']], { grain: 0.24, seed: 21 }), 0, 0);
  form(c, circlePts(500, horizon - 46, 74, 60), '#fff1c4', orb(500, horizon - 46, 74, '#ffffff', 0.6));
  halo(c, 500, horizon - 46, 420, '#ffd48a', 0.5, { grain: 0.2 });
  for (const [points, colour, edge] of [
    [[[-60, 590], [240, 540], [520, 600], [860, 548], [1240, 596], [1600, 530], [2000, 580]], '#77508a', '#ffb878'],
    [[[-60, 660], [300, 618], [700, 660], [1100, 626], [1500, 668], [2000, 622]], '#4b3a80', '#e08f70'],
  ]) form(c, (q) => { blob(q, [[-80, 800, 1], ...points, [2000, 800, 1]]); }, colour, sh(0, 540, 0, 660, edge, 0.55));
  form(c, rect(0, 690, W, H), '#3a2f74', sh(0, H, 0, 760, '#1a1a52', 0.95), sh(460, 690, 700, 900, '#c9786a', 0.6));
  // the road, lit from behind
  form(c, [[880, 690], [990, 690], [1640, H], [250, H]], '#8a5a80', sh(700, 690, 860, 1000, '#ffb676', 0.75), sh(1500, H, 960, 780, '#352a6c', 0.95));
  // two rows of small houses, the lamps are lit
  const rows = [[640, 706, 96], [1238, 706, 96], [540, 728, 136], [1330, 728, 134], [396, 766, 194], [1478, 768, 196], [170, 830, 290], [1716, 838, 304]];
  rows.forEach(([x, y, h], i) => {
    form(c, (q) => q.ellipse(x + (x < 960 ? 0.16 : 0.26) * h, y + 0.02 * h, 0.52 * h, 0.05 * h, 0, 0, 7), rgba('#120f3e', 0.6));
    if (i % 3 !== 1) tree(c, x + (x < 960 ? -0.52 : 0.55) * h, y + 4, 0.62 * h, ['#17143f', '#3a3470', '#ffb878'], { seed: i + 3, side: -1 });
    house(c, x, y, h, { light: 'evening', from: x < 960 ? 'front' : 'corner', lamp: 1, window: i % 4 === 2 ? 0 : 1 });
  });
  vignette(c, 0.28);
});

const ROOMS = { stairs: [-177, -104], dog: [-104, -50], pills: [-50, 0] }; // units of the opening in his chest: 100 wide, 177 high, 0 = threshold
/** Your home as a thing with three floors, drawn into the opening of his chest. wag = seconds, lit [stairs, dog, pills] 0..1 */
export function smallHome(c, t, { lit = [1, 1, 1] } = {}) {
  const [x0, x1] = [-54, 54];
  const wall = (y0, y1, tones, lamp, on) => {
    const [w, h, d] = [x1 - x0, y1 - y0, 14]; // painted once in the size of the close view, so its grain stays fine there
    c.drawImage(still(`small wall ${y0} ${on}`, (q) => q.drawImage(plate(w * d, h * d, (px, py) => {
      const [x, y] = [x0 + px / d, y0 + py / d];
      const r = Math.hypot(x - lamp[0], (y - lamp[1]) * 1.1);
      return on * (0.72 * Math.exp(-((r / 40) ** 1.5)) + 0.28 * Math.exp(-((r / 13) ** 2))) + 0.02 - 0.1 * lin(y1 - 12, y1, y);
    }, [[0, tones[3]], [0.12, tones[0]], [0.5, mixHex(tones[0], tones[1], 0.75)], [0.74, tones[1]], [1, tones[2]]], { grain: 0.34, seed: 5 + Math.round(-y0) }), 0, 0), w * d, h * d), x0, y0, w, h);
  };
  // ── upstairs: every single step ──
  const [a, b] = ROOMS.stairs;
  wall(a - 4, b, ['#2b2a78', '#e79a4e', '#ffe6a8', '#16164e'], [-16, a + 9], lit[0]);
  form(c, [[14, a + 14], [34, a + 14], [34, a + 34], [14, a + 34]], '#ffe9b4', sh(14, a + 14, 34, a + 34, '#ffffff', 0.5)); // the window on the landing
  form(c, [[23.4, a + 14], [24.6, a + 14], [24.6, a + 34], [23.4, a + 34]], '#7a4a5c');
  for (const [px, py, w, h] of [[-38, a + 26, 9, 11], [-25, a + 20, 7, 9]]) { form(c, rect(px, py, px + w, py + h), '#1b1a56'); form(c, rect(px + 1.1, py + 1.1, px + w - 1.1, py + h - 1.1), '#f0c98a', sh(px, py + h, px + w, py, '#6f8be0', 0.8)); }
  const steps = 11;
  const [sx, sy, dx, dy] = [-40, b - 2, 7.6, 5.1];
  for (let i = steps - 1; i >= 0; i--) {
    const [x, y] = [sx + i * dx, sy - i * dy];
    form(c, rect(x, y - dy, x1, y + 0.2), mixHex('#5a4a9c', '#2a2670', i / steps), sh(x, 0, x + 11, 0, '#ffd08a', 0.75)); // riser and what is under it
    form(c, rect(x - 1.2, y - dy - 1.1, x1, y - dy + 0.4), '#ffe9bc', sh(x1, 0, x + 6, 0, '#a86f7c', 0.7));
    form(c, rect(x + 0.2, y - dy + 0.4, x + 13, y - dy + 1.1), rgba('#151248', 0.55));
  }
  for (let i = 0; i < steps; i++) { const [x, y] = [sx + i * dx + 3.6, sy - (i + 1) * dy - 1]; form(c, rect(x - 0.45, y - 15, x + 0.45, y), '#fff2d2', sh(x + 0.5, 0, x - 0.4, 0, '#b27c80', 0.8)); }
  form(c, limb([[sx + 2, sy - dy - 16], [sx + 10 * dx + 6, sy - 11 * dy - 16]], [1.3, 1.3], 12), '#ffcf7c', sh(0, sy - 20, 0, sy - 12, '#fff6d8', 0.8));
  form(c, circlePts(sx + 2.4, sy - dy - 17, 2.6, 24), '#ffd98e', orb(sx + 1.4, sy - dy - 18.2, 2.4, '#fffbe8', 0.9));
  form(c, limb([[-16, a - 4], [-16, a + 5]], [0.5, 0.5], 4), '#5a3a4c');
  form(c, (q) => { q.moveTo(-23, a + 11); q.quadraticCurveTo(-16, a + 1, -9, a + 11); q.closePath(); }, '#fff6da');
  // ── one floor lower: the dog ──
  const [d0, d1] = ROOMS.dog;
  wall(d0, d1, ['#27307e', '#d98d58', '#ffdf9c', '#151a56'], [31, d0 + 21], lit[1]);
  form(c, rect(x0, d1 - 9, x1, d1), '#4a3a80', sh(31, d1 - 9, -30, d1 - 4, '#ffcf8c', 0.8));
  form(c, (q) => q.ellipse(-4, d1 - 4.4, 34, 3.4, 0, 0, 7), '#8d9be8', sh(30, 0, -20, 0, '#fff0cc', 0.85));
  form(c, (q) => q.ellipse(-4, d1 - 4.4, 28, 2.4, 0, 0, 7), '#3d55bd', sh(24, 0, -10, 0, '#c9b4d8', 0.7));
  form(c, (q) => { q.roundRect(-52, d1 - 27, 27, 19, 5); }, '#6d4a96', sh(-22, 0, -40, 0, '#ffb98a', 0.7), sh(0, d1 - 6, 0, d1 - 16, '#241c58', 0.8)); // the arm of the sofa
  form(c, limb([[31, d1 - 6], [31, d0 + 26]], [0.7, 0.7], 6), '#c98f4a');
  form(c, (q) => q.ellipse(31, d1 - 5.6, 5.6, 1.4, 0, 0, 7), '#c98f4a');
  form(c, [[25, d0 + 15], [37, d0 + 15], [41, d0 + 28], [21, d0 + 28]], '#ffedbe', sh(21, 0, 31, 0, '#ffffff', 0.7), sh(42, 0, 33, 0, '#f0a65a', 0.7));
  form(c, (q) => q.ellipse(-1, d1 - 3.8, 14, 1.3, 0, 0, 7), rgba('#151248', 0.6));
  dog(c, -2, d1 - 4, 25, { pose: 'stand', wag: 1, t, r: '#ffe3a8' });
  // ── the shelf at the bottom: the pills are the brightest thing in the box ──
  const [p0, p1] = ROOMS.pills;
  wall(p0, p1, ['#1d2a78', '#4f6cc8', '#e8a860', '#0e1448'], [6, p1 - 22], lit[2]);
  for (let i = -6; i <= 6; i++) form(c, rect(i * 9 - 0.25, p0, i * 9 + 0.25, p1 - 12), rgba('#0e1448', 0.55));
  for (let j = 1; j < 5; j++) form(c, rect(x0, p0 + j * 9 - 0.25, x1, p0 + j * 9 + 0.25), rgba('#0e1448', 0.55));
  form(c, rect(x0, p1 - 12, x1, p1), '#8f9ade', sh(6, p1 - 12, -34, p1 - 10, '#fff0cc', 0.8), sh(0, p1, 0, p1 - 9, '#26348c', 0.9));
  form(c, (q) => q.roundRect(-38, p1 - 26, 11, 15, 2), '#8fa7ee', sh(-26, 0, -36, 0, '#ffe3a8', 0.8)); // tooth glass with a brush
  form(c, limb([[-33, p1 - 24], [-28, p1 - 40]], [0.8, 0.8], 6), '#e8ecff');
  form(c, (q) => q.roundRect(-30.4, p1 - 45, 4, 7, 1), '#3f6fe0');
  form(c, (q) => blob(q, [[24, p1 - 12], [22, p1 - 19], [30, p1 - 22], [44, p1 - 20], [46, p1 - 12]]), '#dfe5ff', sh(22, 0, 32, 0, '#fff0cc', 0.9), sh(48, 0, 34, 0, '#5a68b8', 0.8)); // a folded cloth
  halo(c, 5, p1 - 25, 30, '#ffc46a', 0.95 * lit[2], { grain: 0.3 });
  form(c, (q) => q.ellipse(9, p1 - 10.6, 12, 1.4, 0, 0, 7), rgba('#101850', 0.7));
  pillBottle(c, 5, p1 - 23 - 0.9 * Math.abs(Math.sin(5.6 * t)) ** 3, 27, { upright: true, label: null, light: '#fff0c4', l: 1, r: 1, shade: 0.25 });
  // floors between them
  for (const y of [b, d1]) { form(c, rect(x0, y - 1.6, x1, y + 1.4), '#c9a7b4', sh(x0, 0, 20, 0, '#fff2d6', 0.7), sh(0, y + 1.6, 0, y, '#3a2f70', 0.8)); }
}

/** Where the camera looks in 3.04 to 3.07: what = units of the opening, [0, 0] = middle of the threshold, k = px per unit, at = that point in the picture */
const LOOKS = {
  whole: { what: [0, -90], k: 0.83, at: [960, 446] },
  chest: { what: [0, -92], k: 3.3, at: [960, 520] },
  stairs: { what: [0, -140], k: 18.6, at: [960, 540] },
  dog: { what: [1, -76], k: 20, at: [960, 540] },
  pills: { what: [2, -26], k: 20.5, at: [960, 540] },
};
export const chestLook = (name) => LOOKS[name];
/** From one look to the other: the zoom goes evenly for the eye, u 0..1 */
export const between = (a, b, u) => {
  const k = a.k * (b.k / a.k) ** u;
  const share = Math.abs(b.k - a.k) < 0.01 ? u : (1 / k - 1 / a.k) / (1 / b.k - 1 / a.k); // so the spot we go to runs straight to its place
  return { what: [0, 1].map((i) => mix(a.what[i], b.what[i], share)), k, at: [0, 1].map((i) => mix(a.at[i], b.at[i], u)) };
};
/** 3.04 to 3.07: look = one of LOOKS or between() · open = his chest door 0..1 · way = px he has walked · back(c) draws another place behind him, more = more options of giant() */
export function homeInChest(ctx, t, { look, open = 0.8, way = 0, back = null, more = {}, home = {} }) {
  const { what, k, at } = look;
  const h = (k * 1000) / 0.92;
  const options = { yaw: 6, l: 1, r: 0.3, shade: 0.72, light: '#ffc682', t, amp: way > 0 ? 0.55 * (1 - s2(lin(0.95, 3.2, k))) : 0, ph: way / (GIANT_STRIDE * h), ground: 1, ...more };
  const near = giantAt(0, 0, h, { ...options, amp: 0, ph: 0 }).chest;
  const [o, a, b] = [near.spot(0, 90.5), near.spot(1, 90.5), near.spot(0, 91.5)]; // the opening is flat, his chest is not
  const [x, y] = [0, 1].map((i) => at[i] - o[i] - what[0] * (a[i] - o[i]) - what[1] * (b[i] - o[i]));
  if (k < 19) placed(ctx, [960, 640], 1 + 0.14 * Math.log(k / 0.87), [960, 640], back ?? ((c) => c.drawImage(wayHome(), 0, 0, W, H)));
  if (k < 2) faded(ctx, 0.75, (c) => { // his shadow comes towards us, the sun stands behind him
    const s = h / 1000;
    const cast = still('walker shadow', (q) => giant(q, 400, 1060, 1000, { mode: 'flat', tint: '#161447' }), 800, 1080, 0.5);
    c.transform(s, 0, 0.42 * s, -0.5 * s, x, y - 16 * s);
    c.drawImage(cast, -400, -1060, 800, 1080);
  });
  const inside = (c) => smallHome(c, t, home);
  giant(ctx, x, y, h, { ...options, chest: { seam: 1, light: 1, open, hinge: 'left', inside } });
  if (k < 8) halo(ctx, at[0] - what[0] * k, at[1] - (what[1] + 90) * k, 150 * k, '#ffc46a', 0.4 * open, { grain: 0.3 });
}

// ═════════════════════════ 3.08, 3.09 · send him away, the pictures are out already ═════════════════════════
const DOWN = { x: -0.7, h: 4.7, d: 13.9, yh: 122, f: 1950, cx: 760 };
/** An instant photo: w wide, origin in its middle. dark 0..1 = not developed yet */
export function instant(ctx, x, y, w, turn, { dark = 0, glow = 0, seed = 1 } = {}) {
  scaled(ctx, x, y, w / 100, (c) => {
    if (glow > 0) halo(c, 0, 0, 110, '#ffe0a0', 0.6 * glow, { grain: 0.3 });
    form(c, rect(-50, -58, 50, 58), '#fdf3dc', sh(-50, -58, 20, 20, '#ffffff', 0.9), sh(50, 58, 0, 0, '#c9a88e', 0.6));
    form(c, rect(-42, -50, 42, 34), mixHex('#3c55b4', '#1a2358', dark), sh(-42, 34, 30, -40, mixHex(['#ffb45c', '#ffd98a', '#8fd0e8'][seed % 3], '#3a4a94', dark), 0.9));
    const ink = mixHex('#141c58', '#20296a', dark);
    if (seed % 3 === 0) for (let i = 0; i < 5; i++) form(c, rect(-30 + i * 13, 24 - i * 12, 42, 34 - i * 12), mixHex(ink, '#ffd98a', 0.16 * i * (1 - dark))); // your stairs
    if (seed % 3 === 1) form(c, (q) => { q.roundRect(-13, -24, 26, 46, 5); q.rect(-16, -34, 32, 11); }, ink); // the pills
    if (seed % 3 === 2) form(c, (q) => { q.roundRect(-34, 2, 68, 22, 8); q.roundRect(-28, -14, 56, 20, 8); q.rect(-28, 22, 6, 9); q.rect(22, 22, 6, 9); }, ink); // your sofa
  }, turn);
}
/** The hall seen down from the stairs. at of hall() */
export const fromTheStairs = (open = 1, light = 'night') => hall({ view: DOWN, light, open, glow: 'moon', chain: 0, jacket: true });
/** The photos that lie outside: a trail down the whole street, in metres [x, Z, turn] */
const trail = () => memo('s3 photo trail', () => {
  const chance = prng(41);
  return Array.from({ length: 74 }, (_, i) => {
    const far = 2 + 46 * (i / 73) ** 1.55;
    return [-0.55 + 0.055 * far + 1.5 * Math.sin(far / 9) + (chance() - 0.5) * (1.1 + 0.02 * far), far, (chance() - 0.5) * 2.2, i];
  }).reverse();
});
function nightStreet(c, S, t, lit) {
  const at = (x, Z) => S.pt(x, 0, Z);
  const top = S.Y(0, 52);
  form(c, rect(-200, -400, W + 200, H), '#16286c', sh(0, top, 0, top - 260, '#6f8fe8', 0.55));
  form(c, [at(-30, 52), at(30, 52), at(12, 1.2), at(-12, 1.2)], '#1a2f80', sh(...at(0, 52), ...at(0, 14), '#5f7fe0', 0.8), sh(...at(0, 1.2), ...at(0, 7), '#0c1650', 0.7));
  form(c, [at(-0.9, 52), at(6.6, 52), at(2.4, 1.2), at(-2.4, 1.2)], '#4e68c4', sh(...at(2, 50), ...at(0, 8), '#a9bcf8', 0.75), sh(...at(0, 1.2), ...at(0, 5), '#1c2f86', 0.8));
  for (const [x, Z, h] of [[-6.4, 40, 9], [9.8, 36, 10], [-7.6, 26, 9], [10, 22, 9]]) { const [px, py] = at(x, Z); house(c, px, py, h * S.k(Z), { light: 'night', from: x < 0 ? 'front' : 'corner', lamp: 1, window: 1 }); }
  for (const [x, Z, turn, i] of trail()) {
    const [px, py] = at(x, Z);
    const w = 0.62 * S.k(Z);
    const on = clamp(lit * 1.6 - Z / 46);
    halo(c, px, py, w * 1.7, '#ffd98a', 0.5 * on * (0.85 + 0.15 * Math.sin(2 * t + i)), { flat: 0.6, grain: 0.3 });
    c.save();
    c.translate(px, py);
    c.scale(1, 0.62);
    c.rotate(turn);
    form(c, rect(-w / 2, -0.58 * w, w / 2, 0.58 * w), '#ffeec4', sh(-w / 2, 0, w / 2, 0, '#ffffff', 0.7));
    form(c, rect(-0.42 * w, -0.5 * w, 0.42 * w, 0.34 * w), ['#c67a4a', '#5a74c8', '#7a62a8'][i % 3], sh(-0.4 * w, 0.3 * w, 0.3 * w, -0.4 * w, '#ffe0a0', 0.7));
    c.restore();
  }
}
const SENDER = { yaw: -14, l: 1, r: 0.12, shade: 0.85, light: '#b9ccff' };
/**
 * 3.08, 3.09. open 0..1 = the front door · point 0..1 = you show him out · turn 0..1 = he turns to the door · out 0..1 = how far the photo has come out of the slot, 0.55 = it sticks, jam = px it shakes · lit 0..1 = the photos outside light up, the near ones first
 * chest = open of his chest door. Returns { spot = giantAt(), face = middle of the slot }
 */
export function sendAway(ctx, t, { open = 1, point = 1, turn = 0, out = 0, lit = 1, chest = 0, jam = 0 }) {
  const place = fromTheStairs(open);
  const { S } = place;
  place.back(ctx, t, (c) => nightStreet(c, S, t, lit));
  const his = { x: S.X(mix(2.95, 2.55, turn), -1.5), y: S.Y(0, -1.5), h: 5.25 * S.k(-1.5), k: S.k(-1.5) };
  const yours = { x: S.X(-1.75, -2.6), y: S.Y(0, -2.6), h: 1.75 * S.k(-2.6), k: S.k(-2.6) };
  const options = { ...SENDER, yaw: mix(-8, -34, turn), turn: -0.12 * turn, nod: mix(0.3, 0.05, turn), t, ground: 1 };
  const him = (c, more = {}) => giant(c, his.x, his.y, his.h, { ...options, ...more });
  // the light comes through the door: his shadow goes over the whole wall on the right, and as far as he stands in the light, over the floor towards us
  const cast = still('sender shadow', (c) => giant(c, 420, 1060, 1000, { mode: 'flat', tint: '#050822', yaw: -40 }), 840, 1080, 0.4);
  faded(ctx, 0.8 * open, (c) => {
    within(c, rect(place.at.door.x1 + 30, 0, W, H), (q) => { q.transform(1.42, 0, -0.16 - 0.24 * turn, 1.3, his.x + mix(120, 420, turn), his.y + 250); q.drawImage(cast, -420, -1060, 840, 1080); });
  });
  place.shadow(ctx, his, (c) => him(c, { ground: 0 }));
  const chestIs = chest > 0 ? { seam: 1, light: 1, open: chest, hinge: 'left', inside: (c) => smallHome(c, t) } : null;
  const spot = giantAt(his.x, his.y, his.h, options);
  personF(ctx, yours.x, yours.y, yours.h, { t, ...WHO.you, back: 1, arms: 'hold', raise: 0.9 * point, turn: 0.6, l: 0.1, r: 0.9, shade: 0.8, lean: 6 * point });
  him(ctx, chestIs ? { chest: chestIs } : {});
  // the slot under his visor and what comes out of it
  const face = [mix(...spot.eyes.map((eye) => eye[0]), 0.5), spot.head.y + 0.74 * spot.head.r];
  if (out > 0) {
    const w = 1.16 * spot.head.r;
    const shake = jam * Math.sin(38 * t);
    placed(ctx, face, 1, face, (c) => {
      c.translate(face[0], 0); c.scale(mix(1, 0.84, turn), 1); c.translate(-face[0], 0);
      form(c, (q) => q.roundRect(face[0] - 0.6 * w, face[1] - 0.06 * w, 1.2 * w, 0.12 * w, 0.06 * w), '#0b1030');
      within(c, rect(face[0] - w, face[1], face[0] + w, face[1] + 4 * w), (q) => instant(q, face[0] + shake, face[1] + (1.16 * out - 0.58) * w, w, 0, { dark: 1 - lin(0.3, 1, out), glow: 0.8, seed: 0 }));
    }, 0.03 * shake);
  }
  return { spot, face };
}

// ═════════════════════════ 3.10, 3.11 · the small print on a roll ═════════════════════════
/** The phone on the wall and the cloth that comes out of its slot, px. hands: how the cloth widens until it is as wide as the picture */
export const DISPENSER = { x: 960, slot: 388, w: 470, top: -330, bottom: 412 };
const CLOTH = { w: 1100, line: 24, long: 5200 }; // the printed cloth
const PARAGRAPHS = ['1. WHO WE ARE', '2. HOW TO BOOK', '3. YOUR APPOINTMENT', '4. CHANGES AND CANCELLATIONS', '5. PAYMENT', '6. TIPS', '7. WHAT WE BRING', '8. WHAT YOU PROVIDE', '9. PETS', '10. STAIRS', '11. BREAKAGE', '12. WHAT WE DO WITH YOUR HOME', '13. HOW LONG WE KEEP IT', '14. WHO ELSE SEES IT', '15. LAW', '16. THE END'];
/** Where the paragraphs lie on the cloth: [title, y, lines, is it the one you should read] */
const LAID = (() => {
  const chance = prng(8);
  let y = 60;
  return PARAGRAPHS.map((title, i) => {
    const mine = i === 11;
    if (mine) y += 40;
    const lines = mine ? 6 : 6 + Math.floor(6 * chance());
    const spot = [title, y, lines, mine];
    y += lines * CLOTH.line + (mine ? 170 : 118);
    return spot;
  });
})();
const WARM = LAID.find(([, , , mine]) => mine)[1];
/** Lines of tiny type as bars: nobody can read them, and that is the point */
function smallPrint(c, x, y, w, lines, seed, colour) {
  const chance = prng(seed);
  for (let i = 0; i < lines; i++) {
    let at = x;
    const end = i === lines - 1 ? x + w * mix(0.3, 0.7, chance()) : x + w;
    while (at < end - 20) {
      const word = Math.min(end - at, mix(16, 92, chance()));
      form(c, rect(at, y + i * CLOTH.line, at + word, y + i * CLOTH.line + 9), colour);
      at += word + 9;
    }
  }
}
const cloth = (warm) => still(`cloth ${warm}`, (c) => {
  form(c, rect(0, 0, CLOTH.w, CLOTH.long), '#f6ecd8');
  for (let i = 0; i < 90; i++) form(c, rect(0, i * 58, CLOTH.w, i * 58 + 1.2), rgba('#c9b7b0', 0.4)); // the weave
  LAID.forEach(([title, y, lines, mine], i) => {
    if (mine && warm) {
      form(c, (q) => q.roundRect(34, y - 40, CLOTH.w - 68, 268, 16), '#ffd88c', sh(0, y - 40, CLOTH.w, y + 200, '#fff0c0', 0.8), sh(0, y + 228, 0, y + 100, '#f0a85a', 0.5));
      type(c, title.slice(4), CLOTH.w / 2, y + 36, { size: 58, font: 'sans', weight: 800, align: 'center', color: '#5a2c12' });
      smallPrint(c, 90, y + 74, CLOTH.w - 180, lines, i * 7 + 3, '#a8642c');
    } else {
      type(c, mine ? title.slice(4) : title, mine ? CLOTH.w / 2 : 90, y + (mine ? 36 : 30), { size: mine ? 58 : 40, font: 'sans', weight: mine ? 800 : 700, align: mine ? 'center' : 'left', color: '#33407e' });
      smallPrint(c, 90, y + (mine ? 74 : 58), CLOTH.w - 180, lines, i * 7 + 3, '#8d93bb');
    }
  });
  // the very end, the only thing that looks out of the slot
  const end = CLOTH.long - 300;
  form(c, rect(90, end - 40, CLOTH.w - 90, end - 36), '#33407e');
  type(c, 'By booking,', CLOTH.w / 2, end + 90, { size: 132, align: 'center', color: '#1b2a78' });
  type(c, 'you agree.', CLOTH.w / 2, end + 220, { size: 132, align: 'center', color: '#1b2a78' });
}, CLOTH.w, CLOTH.long);

const washroom = () => still('washroom', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.8 * Math.exp(-((Math.hypot((x - 960) / 760, (y - 250) / 560)) ** 2)), [[0, '#050d2c'], [0.3, '#0a2452'], [0.62, '#0e5474'], [0.85, '#3f9ab0'], [1, '#a8e2e6']], { grain: 0.34, seed: 14 }), 0, 0);
  const size = 124;
  for (let i = -1; i < 17; i++) for (let j = -1; j < 10; j++) {
    const [x, y] = [i * size - 24, j * size - 30];
    const near = Math.exp(-((Math.hypot((x - 900) / 700, (y - 200) / 520)) ** 2));
    form(c, rect(x, y, x + 5, y + size), rgba('#041034', 0.6)); form(c, rect(x, y, x + size, y + 5), rgba('#041034', 0.6));
    form(c, rect(x + 5, y + 5, x + size, y + 8), rgba('#bff0f0', 0.08 + 0.3 * near)); form(c, rect(x + 5, y + 5, x + 8, y + size), rgba('#bff0f0', 0.05 + 0.2 * near));
  }
});
/** The phone as a towel dispenser. pulse 0..1 = the screen works while the cloth runs */
function wallPhone(ctx, t, pulse) {
  const { x, w, top, bottom } = DISPENSER;
  const [a, b] = [x - w / 2, x + w / 2];
  form(ctx, (q) => q.roundRect(a - 14, top + 26, w + 70, bottom - top, 60), rgba('#030822', 0.62));
  form(ctx, (q) => q.roundRect(a - 26, top, w + 52, bottom - top, 58), '#101a4e', sh(a - 26, 0, a + 50, 0, '#9fdce8', 0.8), sh(b + 26, 0, b - 40, 0, '#050a2c', 0.9), sh(0, bottom, 0, bottom - 60, '#3a5cc0', 0.7));
  within(ctx, (q) => q.roundRect(a, top + 26, w, bottom - top - 100, 36), (c) => {
    form(c, rect(a, top, b, bottom), '#eaf6ff', sh(0, bottom - 60, 0, top + 200, '#a9d8ee', 0.7));
    const run = (240 * pulse * t) % 74;
    for (let i = -1; i < 11; i++) { // the same page, much too fast
      const y = -20 + i * 74 - run;
      form(c, (q) => q.roundRect(a + 38, y, 150 + ((i * 53) % 90 + 90) % 90, 14, 7), '#33407e');
      for (const j of [1, 2]) form(c, (q) => q.roundRect(a + 38, y + 14 + j * 15, w - 76 - (j === 2 ? 120 : 0), 7, 3), '#8fa2d0');
    }
    form(c, rect(a, 184, b, bottom), '#dcf0fb', sh(0, bottom - 60, 0, 184, '#a9d8ee', 0.7));
    form(c, (q) => q.roundRect(a + 38, 208, w - 76, 74, 37), '#1f9fbe', sh(a, 200, a + 200, 290, '#7fe0ee', 0.8), sh(0, 284, 0, 240, '#0a5a78', 0.6));
    type(c, 'BOOK A CLEANING', x, 256, { size: 30, font: 'sans', weight: 800, align: 'center', color: '#ffffff' });
  });
  form(ctx, (q) => q.roundRect(a + 4, DISPENSER.slot - 34, w - 8, 44, 18), '#030822', sh(0, DISPENSER.slot - 34, 0, DISPENSER.slot, '#000000', 0.9));
}
/** Where a line of the cloth lies: v = px of cloth below the slot → [y on the screen, half its width] */
const fall = (v) => { const d = 1 / (1 - v / 2050); return [DISPENSER.slot + 0.36 * v * d, 0.5 * (DISPENSER.w - 40) * (1 + 1.0 * (d - 1) * 2.1)]; };
/**
 * 3.10, 3.11: out = px of cloth that hang out of the slot · shown = px of the print that has come out of it, counted from the end of the page · warm 0..1 = the paragraph lights up
 * tug = how hard the hand pulls right now 0..1 · hold 0..1 = the hand is at the cloth · bare = without the wall
 */
export function dispenser(ctx, t, { out, shown, warm = 0, tug = 0, hold = 1, bare = false }) {
  if (!bare) ctx.drawImage(washroom(), 0, 0, W, H);
  wallPhone(ctx, t, tug);
  const [ends] = fall(out);
  const top = CLOTH.long - shown; // the print that is in the slot right now
  const [plain, lit] = [cloth(false), warm > 0 ? cloth(true) : null];
  const lines = [];
  for (let y = DISPENSER.slot; y < Math.min(H, ends); y += 2) lines.push(y);
  const back = (y) => { // the cloth at a line of the screen
    const s = (y - DISPENSER.slot) / 0.36;
    return s / (1 + s / 2050);
  };
  const shadow = lines.length ? [lines[0], lines.at(-1)] : null;
  if (shadow) { // the shadow of the cloth on the wall
    const at = (y, side) => { const [, half] = fall(back(y)); return [960 + side * half + 26, y + 34]; };
    form(ctx, [at(shadow[0], -1), at(shadow[0], 1), at(shadow[1], 1), at(shadow[1], -1)], rgba('#030822', 0.5));
  }
  for (const y of lines) {
    const [v, next] = [back(y), back(y + 2)];
    const [, half] = fall(v);
    const ripple = tug * 5 * Math.sin(y / 46 - 14 * t) + 1.5 * Math.sin(y / 90 - 1.2 * t);
    const from = top + v;
    if (from < 0 || from > CLOTH.long) continue;
    ctx.drawImage(plain, 0, from, CLOTH.w, Math.max(1, next - v), 960 - half + ripple, y, 2 * half, 2.6);
    if (lit) faded(ctx, warm, (c) => c.drawImage(lit, 0, from, CLOTH.w, Math.max(1, next - v), 960 - half + ripple, y, 2 * half, 2.6));
  }
  if (shadow) {
    const edge = (y, side) => [960 + side * fall(back(y))[1], y];
    form(ctx, [edge(lines[0], -1), edge(lines[0], 1), edge(lines.at(-1), 1), edge(lines.at(-1), -1)], null,
      sh(0, DISPENSER.slot, 0, DISPENSER.slot + 70, '#16286c', 0.75), sh(1720, 900, 1000, 640, '#5a6cb4', 0.55), sh(150, 760, 700, 560, '#fffdf2', 0.5));
    for (let i = 0; i < 4; i++) { // folds that run down with the pull
      const y = mix(DISPENSER.slot + 60, H + 80, ((i / 4 + 0.2 * t * (0.2 + tug)) % 1));
      if (y < lines.at(-1)) form(ctx, [edge(y, -1), edge(y, 1), edge(Math.min(lines.at(-1), y + 26), 1), edge(Math.min(lines.at(-1), y + 26), -1)], null, sh(0, y + 26, 0, y, '#7f8fc8', 0.35 + 0.25 * tug));
    }
  }
  if (warm > 0) halo(ctx, 960, 690, 760, '#ffc46a', 0.34 * warm, { grain: 0.3, flat: 0.5 });
  if (hold > 0) { // your hand has the lower edge of the cloth, or a fold of it, and pulls towards you
    const y = Math.min(ends - 6, 846) + 70 * tug * Math.abs(Math.sin(7.2 * t));
    const [, half] = fall(back(Math.min(H, y)));
    const x = 960 + 0.96 * half;
    const how = { look: WHO.you.look, side: 'right', pose: HAND.pinch, yaw: 100, roll: -58, l: 0.9, r: 0.2, top: 0.8, shade: 0.7, t };
    const from = 1 - s2(hold);
    const [hx, hy] = aim([x + 520 * from, y + 420 * from], 'index', 470, how);
    hand(ctx, hx, hy, 470, { ...how, elbow: [hx + 700, hy + 760] });
  }
}
/** How far the print has come out when the paragraph lies in the middle of the picture */
export const READ_THIS = CLOTH.long - WARM + 560;

// ═════════════════════════ 3.12, 3.13 · open the door, or don't ═════════════════════════
const LOCK_VIEW = { x: -2.75, h: 1.5, d: 4.3, yh: 580, f: 3300, cx: 170 };
/**
 * The inside of your door, close to its lock. chain 1 … .35 = its knob slides to the hole … 0 = it hangs · handle, open 0..1 · swing −1..1 · hold 0..1 = your hand is at the lever · bare = without your hand
 */
export function chainDoor(ctx, t, { chain = 1, handle = 0, open = 0, swing = 0, rim = 0, hold = 0, bare = false }) {
  const place = hall({ view: LOCK_VIEW, light: 'evening', open, glow: 'gold', chain, handle, swing, rim, jacket: false });
  place.back(ctx, t);
  if (bare) return place;
  const { handle: lever } = place.at;
  const light = { l: mix(0.35, 1, clamp(open * 6)), r: 0.12, top: 0.5, shade: 0.85, t };
  if (hold > 0) {
    const how = { look: WHO.you.look, side: 'right', pose: HAND.grip, yaw: 82, roll: -64 - 10 * handle, ...light };
    const away = 1 - s2(hold);
    const [x, y] = aim([lever.x + 90 + 420 * away, lever.y + 26 * handle + 460 * away], 'grip', 640, how);
    hand(ctx, x, y, 640, { ...how, elbow: [x + 760, y + 820] });
  }
  return place;
}

// ═════════════════════════ 3.14 to 3.18 · one bell, then all of them ═════════════════════════
/** He rings at the door in column 1, seen from behind. far 0..1 = he fades into the crowd of doors */
export function ringer(ctx, t, { x, y, h }, press) {
  const [bx, by] = bellOf(1, 0);
  const tall = 0.92 * h;
  const px = x + 0.04 * h;
  const on = [((x + bx * h - px) / tall) * 1000, ((-by * h) / tall) * 1000, 90];
  giant(ctx, px, y + 0.03 * h, tall, { yaw: 168, t, l: 0.25, r: 1, shade: 0.8, light: '#ffd27a', ground: 0.9, lean: -0.02, turn: 0.35, right: null, left: { mix: [null, { on, fingers: [0, -0.6, 0.6], palm: [0, 0, 1], elbow: [-1, 0.6, 0.2], hand: 'point' }, press] } });
}

/** 3.17: you stand in your half open door and wave us in. (x, y, h) = threshold and height of the door */
export function youInside(ctx, t, { x, y, h }, wave) {
  const tall = 0.42 * h; // the door has his size, not yours
  personF(ctx, x + 0.07 * h, y + 0.012 * h, tall, { t, ...WHO.you, arms: 'reach', raise: 0.72 + 0.2 * Math.sin(9 * t) * wave, turn: -0.2, l: 0.6, r: 1, shade: 0.35, lean: 8 * wave * Math.sin(4.5 * t) });
}
/** 3.18: the plate beside it lights up and a finger presses it. grow 0..1 = the plate comes out of the wall round the bell · u = seconds since the press */
export function subscribe(ctx, t, { x, y, w }, { grow, near, since }) {
  if (grow <= 0) return;
  const press = lin(-0.05, 0.03, since) * (1 - 0.75 * lin(0.16, 0.34, since));
  const lit = Math.max(0.25 * grow, lin(-0.02, 0.1, since));
  const size = w * bk(grow, 1.2);
  for (const late of [0, 0.2, 0.4]) {
    const u = (since - late) / 1.1;
    if (u <= 0 || u >= 1) continue;
    const [bx, by] = plateButton(x, y, size);
    const r = 0.2 * w + 1.35 * w * (1 - (1 - u) ** 2);
    form(ctx, (q) => { q.arc(bx, by, r, 0, 7); q.arc(bx, by, Math.max(0, r - 46 * (1 - u) - 5), 7, 0, true); }, rgba('#ffd67a', 0.8 * (1 - u)));
    form(ctx, (q) => { q.arc(bx, by, r, 0, 7); q.arc(bx, by, r - 5, 7, 0, true); }, rgba('#fff8e0', 0.9 * (1 - u)));
  }
  bellPlate(ctx, x, y, size, { lit, press, text: 'SUBSCRIBE' });
  if (near > 0) {
    const [bx, by] = plateButton(x, y, size);
    const how = { look: WHO.you.look, side: 'right', pose: HAND.press ?? HAND.point, yaw: 100, roll: -52, l: 1, r: 0.2, top: 0.4, shade: 0.6, t };
    const away = 1 - s2(near);
    const [hx, hy] = aim([bx + 14 + 420 * away - 8 * press, by + 10 + 360 * away - 4 * press], 'index', 430, how);
    hand(ctx, hx, hy, 430, { ...how, elbow: [hx + 700, hy + 700] });
  }
}

// ═════════════════════════ 3.19 to 3.21 · behind the wall ═════════════════════════
const PINE = ['#6b4a54', '#b98a6a', '#f3cf94'];
/** A beam of raw wood from a to b, thick px, lit along its upper or left edge */
function beam(c, [ax, ay], [bx, by], thick, [dark, base, lit] = PINE) {
  const a = Math.atan2(by - ay, bx - ax);
  const [nx, ny] = [-Math.sin(a) * thick / 2, Math.cos(a) * thick / 2];
  form(c, [[ax + nx + 9, ay + ny + 12], [bx + nx + 9, by + ny + 12], [bx - nx + 9, by - ny + 12], [ax - nx + 9, ay - ny + 12]], rgba('#0c0f36', 0.45));
  form(c, [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], base, sh(ax - nx, ay - ny, ax + nx * 0.4, ay + ny * 0.4, lit, 0.75), sh(ax + nx, ay + ny, ax, ay, dark, 0.8));
}
export const NOTE = { x: 1128, y: 344, w: 330, h: 236 };
const SETBACK = { right: 1500, floor: 806 };
const behindWall = () => still('behind the wall', (c) => {
  const { right, floor } = SETBACK;
  // the dark studio, its floor
  c.drawImage(plate(2340, H, (x, y) => 0.12 + 0.5 * Math.exp(-(((x - 1760) / 420) ** 2) - ((y - 420) / 420) ** 2), [[0, '#0b0f38'], [0.4, '#1b2160'], [1, '#4a4a94']], { grain: 0.3, seed: 31 }), 0, 0);
  c.drawImage(plate(2340, 300, (x, y) => 0.18 + 0.75 * Math.exp(-(((x - 860) / 700) ** 2) - ((y - 60) / 190) ** 2), [[0, '#12133f'], [0.45, '#3f3468'], [0.8, '#96676e'], [1, '#d79a6a']], { grain: 0.4, seed: 32 }), 0, floor - 30);
  // the painted wall from behind: raw boards, and where doors stand open on the other side, golden light comes through the joints
  form(c, rect(-20, -20, right, floor), '#8a6266', (q) => q.drawImage(plate(right + 20, floor + 20, (x, y) => 0.2 + 0.62 * Math.exp(-(((x - 760) / 620) ** 2) - ((y - 380) / 460) ** 2), [[0, '#33294f'], [0.35, '#6a4c5e'], [0.7, '#a87a64'], [1, '#d9a878']], { grain: 0.34, seed: 33 }), -20, -20));
  for (let x = 40; x < right; x += 118) form(c, rect(x, -20, x + 4, floor), rgba('#2a2044', 0.7));
  const doors = [[-60, 90], [262, 90], [586, 90], [906, 90], [1226, 90], [100, 470], [424, 470], [748, 470], [1068, 470]];
  doors.forEach(([x, y], i) => {
    const [w, h] = [150, 292];
    halo(c, x + w / 2, y + h / 2, 190, '#ffc66e', i % 3 === 1 ? 0.5 : 0.32, { grain: 0.35, flat: 1 });
    form(c, (q) => { q.rect(x, y, w, h); q.rect(x + 7, y + 7, w - 14, h - 14); }, '#ffe6a6');
    form(c, rect(x + 7, y + 7, x + w - 7, y + h - 7), '#5d4358', sh(x, y, x + 60, y + 20, '#c98d62', 0.6), sh(x + w, y + h, x + w - 70, y + h - 40, '#c98d62', 0.6));
    form(c, rect(x + 7, y + h * 0.46, x + w - 7, y + h * 0.54), '#7a5862');
  });
  for (const y of [40, 428, 790]) beam(c, [-30, y], [right, y], 34);
  for (const x of [232, 556, 880, 1200, right - 18]) beam(c, [x, -30], [x, floor], 32);
  form(c, rect(right, -20, right + 12, floor), '#ffe0a0', sh(right + 14, 0, right, 0, '#c98d62', 0.7)); // the edge we came round
  // struts that hold it, sand bags on their feet
  for (const [x, foot] of [[232, 120], [1200, 1316]]) {
    beam(c, [x, 200], [foot, floor + 96], 26);
    beam(c, [x, floor + 40], [foot, floor + 96], 22);
    form(c, (q) => blob(q, [[foot - 66, floor + 104], [foot - 58, floor + 64], [foot, floor + 52], [foot + 58, floor + 66], [foot + 66, floor + 104], [foot, floor + 112]]), '#4d5fb4', sh(foot - 60, floor + 50, foot + 10, floor + 80, '#c3cdf6', 0.8), sh(foot + 60, floor + 112, foot, floor + 80, '#1a2260', 0.8));
  }
}, 2340);
/** The folding chair of a director, his size. seat 1000 = his height */
function foldingChair(c, x, y, h, front) {
  const k = h / 1000;
  const wood = PINE;
  if (!front) {
    form(c, [[x - 190 * k, y - 470 * k], [x + 176 * k, y - 470 * k], [x + 170 * k, y - 350 * k], [x - 184 * k, y - 350 * k]], '#2c49b8', sh(x - 190 * k, 0, x - 20 * k, 0, '#8fa9ff', 0.75), sh(x + 180 * k, 0, x + 40 * k, 0, '#122068', 0.9));
    for (const s of [-1, 1]) beam(c, [x + s * 186 * k, y - 490 * k], [x + s * 178 * k, y - 180 * k], 20 * k, wood);
    return;
  }
  for (const s of [-1, 1]) {
    beam(c, [x + s * 196 * k, y + 26 * k], [x - s * 170 * k, y - 172 * k], 21 * k, wood);
    beam(c, [x + s * 214 * k, y - 300 * k], [x + s * 196 * k, y - 172 * k], 18 * k, wood);
  }
  form(c, [[x - 200 * k, y - 188 * k], [x + 200 * k, y - 188 * k], [x + 186 * k, y - 150 * k], [x - 186 * k, y - 150 * k]], '#2c49b8', sh(0, y - 190 * k, 0, y - 160 * k, '#8fa9ff', 0.7), sh(0, y - 146 * k, 0, y - 170 * k, '#122068', 0.8));
}
/** The workbench beside him. lamp 0..1 = the lamp over it burns, swing = radians it still swings */
function bench(ctx, t, { lamp, swing, come }) {
  const [x0, x1, y] = [1356, 2340, 720];
  const joint = [1846, 250];
  const angle = 0.5 + swing + 1.1 * (1 - come);
  const head = [joint[0] - 300 * Math.cos(angle - 0.25), joint[1] + 170 * Math.sin(angle) + 20];
  // its light: a cone down on the bench
  const under = [head[0] - 16, head[1] + 40];
  faded(ctx, lamp, (c) => {
    form(c, [[under[0] - 60, under[1]], [under[0] + 60, under[1]], [under[0] + 330, H], [under[0] - 400, H]], rgba('#ffd890', 0.12), sh(under[0], under[1], under[0], 860, '#ffe6b0', 0.5));
    halo(c, under[0], under[1] + 30, 420, '#ffd488', 0.7, { grain: 0.3 });
  });
  const lit = mixHex('#6a5a8e', '#e9b87c', lamp);
  form(ctx, rect(x0, y, x1, y + 46), lit, sh(under[0], 0, x0 - 60, 0, mixHex('#3f3a78', '#7a5262', lamp), 0.8), sh(0, y, 0, y + 14, mixHex('#a59ad0', '#fff0c8', lamp), 0.9));
  form(ctx, rect(x0 + 26, y + 46, x0 + 62, H), '#54406c', sh(x0 + 26, 0, x0 + 50, 0, '#c9966e', 0.4 + 0.4 * lamp));
  form(ctx, rect(x0 + 62, y + 46, x1, y + 80), '#3a2f62');
  const shadowOf = (x, w) => form(ctx, (q) => q.ellipse(x + (x - under[0]) * 0.16, y + 8, w, 8, 0, 0, 7), rgba('#1c1240', 0.6));
  // the wall of doors as a model, as large as a hand
  shadowOf(1500, 124);
  const m = { x: 1392, y: y - 170, w: 210, h: 170 };
  form(ctx, [[m.x + m.w, m.y], [m.x + m.w + 16, m.y - 8], [m.x + m.w + 16, m.y + m.h - 2], [m.x + m.w, m.y + m.h]], '#c98d62');
  form(ctx, rect(m.x, m.y, m.x + m.w, m.y + m.h), '#4a4a9e', sh(m.x + m.w, m.y, m.x, m.y + m.h, mixHex('#6a6ab8', '#ffd9a0', lamp), 0.6));
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) smallDoor(ctx, m.x + 24 + i * 41, m.y + 76 + j * 84, 56, { style: i === 2 && j === 1 ? YOURS : doorStyle(3 + i + 5 * j), light: 'evening', open: i === 2 && j === 1 ? 0.7 : 1e-6 });
  beam(ctx, [m.x + m.w + 8, m.y + 40], [m.x + m.w + 52, y], 9);
  // the bell
  shadowOf(1702, 52);
  form(ctx, [[1652, y], [1662, y - 24], [1742, y - 24], [1752, y]], '#5a3a4c', sh(1650, 0, 1700, 0, '#d79a6a', 0.7));
  bell(ctx, 1702, y - 62, 48, { glow: 0.25 * lamp, light: -1.9 });
  // the arm of the lamp comes from the right, his socks hang over it to dry
  const elbow = [mix(joint[0], head[0], 0.02), joint[1]];
  form(ctx, limb([[1900, y + 10], [1886, 470], elbow], [9, 9, 9], 20), '#5b6bc0', sh(1870, 0, 1896, 0, '#dfe6ff', 0.8));
  form(ctx, limb([elbow, head], [8, 8], 10), '#5b6bc0', sh(0, elbow[1] - 14, 0, elbow[1] + 8, '#dfe6ff', 0.9));
  form(ctx, circlePts(...elbow, 16, 24), P.g3, sh(elbow[0] - 12, elbow[1] - 12, elbow[0] + 6, elbow[1] + 6, P.g0, 0.9));
  for (const [u, long, flip] of [[0.4, 210, false], [0.66, 200, true]]) {
    const [sx, sy] = [mix(elbow[0], head[0], u), mix(elbow[1], head[1], u)];
    placed(ctx, [sx, sy - 6], 1, [0, 0], (c) => sock(c, 0, long / 2 - 4, long, { upright: true, sway: 0.4 * swing, l: 0.8, r: 0.3, shade: 0.7 }), 0.35 * swing * (flip ? -1 : 1) + 0.02 * Math.sin(1.6 * t + u * 9));
  }
  placed(ctx, head, 1, [0, 0], (c) => {
    form(c, (q) => { q.moveTo(-30, -34); q.lineTo(26, -34); q.quadraticCurveTo(92, 0, 104, 52); q.lineTo(-112, 52); q.quadraticCurveTo(-92, 0, -30, -34); q.closePath(); }, '#2c49b8', sh(-112, 0, 10, 0, '#9fb4ff', 0.85), sh(110, 40, 20, 0, '#101c5c', 0.9));
    form(c, (q) => q.ellipse(-4, 52, 108, 15, 0, 0, 7), mixHex('#26306e', '#fff6d8', lamp));
  }, 0.24 * swing);
}
/**
 * 3.19 to 3.21: lamp, swing, come of the work lamp (come 1 = it hangs over the bench) · pinned = seconds since the pin went in, -1 = no note yet, note 0..1 = the note comes to the wall · cam = { at, zoom }
 */
export function backstage(ctx, t, { lamp = 0, swing = 0, come = 0, note = 0, pinned = -1, cam = { x: 960, y: 540, zoom: 1 } }) {
  placed(ctx, [960, 540], cam.zoom, [cam.x, cam.y], (c) => {
    c.drawImage(behindWall(), 0, 0, 2340, H);
    const his = { x: 560, y: 930, h: 900 };
    form(c, (q) => q.ellipse(his.x + 40, his.y + 6, 330, 42, 0, 0, 7), rgba('#0c0f36', 0.55));
    foldingChair(c, his.x, his.y, his.h, false);
    const light = { l: 0.35, r: 1, shade: 0.55, light: mixHex('#ffc98a', '#ffe3ae', lamp) };
    giant(c, his.x, his.y + 14, his.h, { ...POSE.sit, yaw: 26, seat: 178, nod: 0.5 + 0.05 * Math.sin(1.4 * t), turn: 0.4, t, ...light, left: ARM.lapSide, eyes: 0 });
    foldingChair(c, his.x, his.y, his.h, true);
    // you, the script in your hands
    const you = { x: 976, y: 948, h: 292 };
    form(c, (q) => q.ellipse(you.x + 14, you.y + 2, 84, 12, 0, 0, 7), rgba('#0c0f36', 0.55));
    personS(c, you.x, you.y, you.h, { t, ...WHO.you, flip: true, arms: 'carry', loadH: 120, nod: 0.3 + 0.12 * Math.sin(2.2 * t), l: 0.9, r: 0.5, shade: 0.5, load: (q, lx, ly, lw) => { form(q, [[lx - 78, ly - 36], [lx + 78, ly - 60], [lx + 84, ly + 64], [lx - 72, ly + 88]], '#fbf1da', sh(lx - 78, 0, lx + 40, 0, '#ffffff', 0.7), sh(lx + 90, 0, lx + 10, 0, '#c9a58e', 0.6)); for (let i = 0; i < 5; i++) form(q, limb([[lx - 54, ly - 10 + i * 17], [lx + 60 - (i % 2) * 34, ly - 28 + i * 17]], [3, 3], 6), '#5a64a8'); } });
    bench(c, t, { lamp, swing, come });
    if (note > 0) {
      const { x, y, w, h } = NOTE;
      const away = 1 - s2(note);
      const flap = pinned >= 0 ? 0.05 * Math.exp(-3.2 * pinned) * Math.sin(15 * pinned) : 0.05 * away;
      placed(c, [x + 260 * away, y - h / 2 + 620 * away ** 1.5], 1, [0, 0], (q) => {
        form(q, rect(-w / 2 + 12, 16, w / 2 + 14, h + 18), rgba('#1c1240', 0.5 * note));
        form(q, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h - 3]], '#fff3d2', sh(w / 2, h, -w * 0.2, 0, '#ffffff', 0.6), sh(-w / 2, h, 0, h * 0.4, '#d9ae88', 0.5));
        type(q, 'WAITLIST', 0, 122, { size: 74, align: 'center', color: '#1b3a9a', weight: 700 });
        form(q, rect(-112, 146, 112, 149), '#1b3a9a');
        type(q, 'PINNED COMMENT', 0, 190, { size: 28, font: 'sans', weight: 700, sp: 1.2, align: 'center', color: '#1b3a9a' });
        const pin = lin(-0.05, 0.02, pinned);
        if (pinned > -0.35) placed(q, [0, 26 - 60 * (1 - pin)], 1 + 0.5 * (1 - pin), [0, 0], (g) => { form(g, (r) => r.ellipse(7, 10, 17, 9, 0, 0, 7), rgba('#1c1240', 0.5)); form(g, circlePts(0, 0, 17, 30), P.g3, sh(-14, -14, 6, 6, '#fff0b8', 0.95), sh(14, 16, 0, 0, P.g4, 0.8)); });
      }, flap + 0.35 * away - 0.025);
    }
    if (lamp > 0) dust(c, t, [1360, 260, 1780, 700], { n: 26, a: lamp, seed: 8 });
  });
}

// ═════════════════════════ 3.22 to 3.24 · nobody in it, then seven thousand ═════════════════════════
/** Moonlight on the carpet before your sofa, px of the picture */
export const MOON = [[1010, 612], [1210, 612], [900, 1080], [430, 1080]];
/** 3.22: out 0..1 = the vacuum comes from under your sofa into the moonlight · moon 0..1 */
export function quietVacuum(ctx, t, { out = 1, moon = 1 }) {
  const room = lounge({ view: 'under', light: 'night' });
  room.back(ctx, t);
  const at = { x: mix(1240, 800, out) + 5 * Math.sin(0.9 * t), y: mix(640, 868, out), w: mix(420, 820, out) };
  const under = 1 - s2(lin(0.05, 0.6, out));
  faded(ctx, moon, (c) => { // the window lies on the carpet: two panes, their bars dark
    const on = (u, v) => { const y = mix(604, 1090, v); return [mix(mix(1130, 560, v), mix(1500, 1290, v), u), y]; };
    halo(c, 1080, 860, 620, '#9dbcff', 0.3, { grain: 0.35, flat: 0.4 });
    for (const [u0, u1] of [[0, 0.47], [0.53, 1]]) for (const [v0, v1] of [[0, 0.24], [0.3, 1]]) form(c, [on(u0, v0), on(u1, v0), on(u1, v1), on(u0, v1)], '#8fb0f4', sh(0, 1090, 0, 700, '#dfeaff', 0.85), sh(0, 600, 0, 760, '#5b78cc', 0.7));
  });
  const hum = 0.8 * Math.sin(43 * t);
  disc(ctx, { ...at, x: at.x + hum, h: 0.168 * at.w }, { eye: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(2.4 * t)) });
  if (under > 0) faded(ctx, 0.72 * under, (c) => within(c, (q) => { q.ellipse(at.x, at.y - 0.09 * at.w, 0.54 * at.w, 0.17 * at.w, 0, 0, 7); }, (q) => { q.fillStyle = '#0b1040'; q.fillRect(0, 0, W, H); }));
  faded(ctx, moon * s2(lin(0.45, 1, out)), (c) => { // the light goes over its lid
    within(c, (q) => q.ellipse(at.x, at.y - 0.168 * at.w, at.w / 2, 0.1 * at.w, 0, 0, 7), (q) => { form(q, [[at.x + 60, 560], [at.x + 430, 560], [at.x + 330, 900], [at.x - 60, 900]], rgba('#eef4ff', 0.6)); });
  });
  room.front(ctx, t);
  dust(ctx, t, [520, 80, 1500, 900], { n: 40, colour: '#cfe0ff', seed: 12, a: 0.8 * moon });
}

const HIS = { x: 0, h: 1.62, d: 2.6, yh: 235, f: 1180 };
const DRIVE = { X: 0.1, Z: 1.72, wide: 1.2, deep: 0.5 };
/** Where his vacuum is after u rounds of its figure eight, in metres, and which way it goes */
const eight = (u) => { const a = u * TAU; return { X: DRIVE.X + DRIVE.wide * Math.sin(a), Z: DRIVE.Z + DRIVE.deep * Math.sin(2 * a), way: Math.atan2(2 * DRIVE.deep * Math.cos(2 * a), DRIVE.wide * Math.cos(a)) }; };
const hisRoom = () => still('his room at night', (c) => {
  const S = stage(HIS);
  const back = 4.2;
  const floor = S.Y(0, back);
  c.drawImage(plate(W, 700, (x, y) => 0.1 + 0.8 * Math.exp(-(((x - 1440) / 520) ** 2) - ((y - 190) / 330) ** 2), [[0, '#151650'], [0.35, '#3a2f72'], [0.7, '#96607a'], [1, '#f2b272']], { grain: 0.3, seed: 51 }), 0, 0);
  c.drawImage(plate(W, H, (x, y) => 0.08 + 0.92 * Math.exp(-(((x - 1080) / 760) ** 2) - ((y - floor - 170) / 230) ** 2), [[0, '#0e1040'], [0.4, '#40306e'], [0.75, '#a3667a'], [1, '#efb27a']], { grain: 0.32, seed: 52 }), 0, floor, W, H);
  // the rug: rings, all lit from the lamp at the right
  const oval = (r) => circlePts(0, 0, r, 90).map(([x, z]) => S.pt(DRIVE.X + x * 1.75, 0, DRIVE.Z + z * 1.02));
  [[1, '#31306f'], [0.95, '#c98a7a'], [0.84, '#31306f'], [0.81, '#4a5fae'], [0.5, '#c98a7a'], [0.46, '#4a5fae']].forEach(([r, colour]) => form(c, oval(r), colour, sh(1500, floor + 60, 700, floor + 330, '#ffd9a0', 0.6), sh(260, 800, 900, 560, '#17154c', 0.8)));
  // a low shelf with books and a plant, a window with other people's lights
  form(c, rect(220, 70, 640, 330), '#0d1240', sh(220, 70, 640, 330, '#25409a', 0.7));
  const lights = prng(9);
  for (let i = 0; i < 30; i++) { const [x, y] = [236 + 384 * lights(), 190 + 120 * lights()]; form(c, rect(x, y, x + 9, y + 12), mixHex('#ffcf7a', '#8fe6ff', lights() > 0.7 ? 1 : 0)); }
  for (const bar of [rect(206, 56, 654, 76), rect(206, 324, 654, 346), rect(206, 56, 226, 346), rect(634, 56, 654, 346), rect(422, 70, 436, 330)]) form(c, bar, '#6a5488', sh(654, 0, 440, 0, '#e09a7a', 0.7));
  const shelf = S.Y(0.62, back);
  form(c, rect(760, shelf, 1300, floor + 14), '#5a3c68', sh(1300, 0, 900, 0, '#e0966c', 0.75));
  form(c, rect(760, shelf - 12, 1312, shelf + 6), '#7e557a', sh(1312, 0, 900, 0, '#ffcf92', 0.85));
  const book = prng(4);
  for (let x = 790; x < 1060; x += 17 + 12 * book()) { const h = 60 + 44 * book(); form(c, rect(x, shelf - 12 - h, x + 14, shelf - 12), ['#3b56a8', '#8f5a86', '#2f7a8e', '#c79a8a'][Math.floor(4 * book())], sh(x + 16, 0, x + 2, 0, '#ffd9a0', 0.7)); }
  form(c, [[1140, shelf - 72], [1210, shelf - 72], [1198, shelf - 12], [1152, shelf - 12]], '#3b56a8', sh(1212, 0, 1160, 0, '#ffd9a0', 0.7));
  for (const [a, long] of [[-2.5, 120], [-2.1, 160], [-1.7, 190], [-1.3, 170], [-0.9, 130]]) form(c, limb([[1175, shelf - 70], [1175 + 0.6 * long * Math.cos(a), shelf - 80 + 0.7 * long * Math.sin(a)], [1175 + long * Math.cos(a) * 1.1, shelf - 70 + long * Math.sin(a) * 0.9]], [5, 17, 2], 20), '#2f7a72', sh(1300, 0, 1150, 0, '#ffe0a0', 0.6));
  // the lamp
  const [lx, ly, lk] = [1560, S.Y(0, back - 0.4), S.k(back - 0.4)];
  form(c, (q) => q.ellipse(lx, ly, 0.24 * lk, 0.05 * lk, 0, 0, 7), '#2a1f52');
  form(c, rect(lx - 6, ly - 1.25 * lk, lx + 6, ly), '#2a1f52', sh(lx + 8, 0, lx, 0, '#ffcf92', 0.6));
  form(c, [[lx - 0.19 * lk, ly - 1.82 * lk], [lx + 0.19 * lk, ly - 1.82 * lk], [lx + 0.34 * lk, ly - 1.22 * lk], [lx - 0.34 * lk, ly - 1.22 * lk]], '#ffe0a0', sh(0, ly - 1.22 * lk, 0, ly - 1.6 * lk, '#fffbe6', 0.9), sh(lx - 0.4 * lk, 0, lx - 0.1 * lk, 0, '#e8925c', 0.6));
});
/** The approximately sign as a shape: the fonts have none */
const about = (c, x, y, w, colour) => { for (const dy of [-0.2, 0.2]) form(c, limb(Array.from({ length: 9 }, (_, i) => [x + (i / 8 - 0.5) * w, y + dy * w - 0.1 * w * Math.sin((i / 8) * TAU)]), [0.045, 0.062, 0.062, 0.062, 0.045].map((r) => r * w), 40), colour); };
const FLOOR_7000 = { x: 0, h: 3.3, d: 2.6, yh: 300, f: 1180 };
const FAR_7000 = 92;
/** The seven thousand, their places in metres: one on every square metre, a little out of line */
const seven = memo('s3 seven thousand', () => {
  const chance = prng(77);
  const list = [];
  for (let Z = 0.6; list.length < 7000; Z += 1) {
    const wide = 0.815 * (Z + 4.6);
    for (let X = -wide + (Math.round(Z) % 2) * 0.5; X < wide && list.length < 7000; X += 1.02) list.push([X + 0.34 * (chance() - 0.5), Z + 0.34 * (chance() - 0.5), chance()]);
  }
  return list;
});
/**
 * 3.23, 3.24: rounds = how many figure eights it has driven · push = [x, y] of the right thumb, twitch 0..1 · others 0..1 = the seven thousand come on, from near to far · count = share of the number that stands on the horizon
 * near 0..1 = the camera goes past the hands to the lights
 */
export function steering(ctx, t, { rounds = 0, push = [0, 0], twitch = 0, others = 0, count = 0, near = 0 }) {
  const night = s2(lin(0, 0.35, others));
  const [S, his] = [stage({ ...HIS, h: mix(HIS.h, FLOOR_7000.h, s2(others)), yh: mix(HIS.yh, FLOOR_7000.yh, s2(others)) }), eight(rounds)];
  if (night < 1) ctx.drawImage(hisRoom(), 0, 0, W, H);
  if (night > 0) faded(ctx, night, (c) => {
    c.drawImage(plate(W, H, (x, y) => (y < 330 ? 0.05 + 0.6 * Math.exp(-((330 - y) / 90)) * Math.exp(-(((x - 960) / 900) ** 2)) : 0.06 + 0.5 * Math.exp(-(((x - 960) / 800) ** 2) - ((y - 330) / 260) ** 2)), [[0, '#070a22'], [0.35, '#0a2350'], [0.7, '#0a4a66'], [1, '#2f8fa8']], { grain: 0.3, seed: 53 }), 0, 0);
  });
  if (others > 0) {
    const reach = 1.3 * 60 ** (1.12 * others); // the light runs out to the horizon
    const [dx, dz] = [his.X - DRIVE.X, his.Z - DRIVE.Z];
    const [c0, s0] = [Math.cos(his.way), Math.sin(his.way)];
    const sizes = [[], [], [], []];
    for (const [X, Z, own] of seven) {
      if (Z > reach * (0.8 + 0.4 * own) || (Math.abs(X - 0.1) < 1.1 && Math.abs(Z - 3.6) < 1.2)) continue; // round his own one there is room
      const [px, pz] = [X + dx, Z + dz + 0.4];
      const k = S.k(pz);
      const x = S.X(px, pz);
      if (x < -60 || x > W + 60) continue;
      sizes[k > 200 ? 0 : k > 90 ? 1 : k > 36 ? 2 : 3].push([x, S.Y(0, pz), k, px, pz]);
    }
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = rgba('#1f9fc0', 0.34); // their light on the floor
    ctx.beginPath();
    for (const list of sizes.slice(0, 3)) for (const [x, y, k] of list) { ctx.moveTo(x + 0.42 * k, y); ctx.ellipse(x, y, 0.42 * k, 0.13 * k, 0, 0, 7); }
    ctx.fill();
    ctx.restore();
    // near ones are seen as what they are: a flat body, a light at the front; far ones only as the light, which points where he steers
    ctx.fillStyle = '#23407e';
    ctx.beginPath();
    for (const [x, y, k] of [...sizes[0], ...sizes[1]]) { ctx.moveTo(x + 0.21 * k, y); ctx.ellipse(x, y - 0.03 * k, 0.21 * k, 0.085 * k, 0, 0, 7); }
    ctx.fill();
    ctx.fillStyle = '#5f86d0';
    ctx.beginPath();
    for (const [x, y, k] of [...sizes[0], ...sizes[1]]) { ctx.moveTo(x + 0.2 * k, y - 0.06 * k); ctx.ellipse(x, y - 0.075 * k, 0.2 * k, 0.07 * k, 0, 0, 7); }
    ctx.fill();
    ctx.lineCap = 'round';
    sizes.forEach((list, i) => {
      ctx.strokeStyle = ['#e4fbff', '#c8f5ff', '#a5ecff', '#8fe6ff'][i];
      ctx.lineWidth = [9, 5, 3.4, 2.3][i];
      ctx.beginPath();
      for (const [x, y, k, px, pz] of list) {
        const up = i < 2 ? 0.085 * k : 0;
        const [bx, by] = [S.X(px + 0.2 * c0, pz + 0.2 * s0), S.Y(0, pz + 0.2 * s0) - up];
        const u = i < 2 ? 0.45 : i === 2 ? -0.1 : 0;
        ctx.moveTo(mix(x, bx, u), mix(y - up, by, u));
        ctx.lineTo(bx + 0.4, by);
      }
      ctx.stroke();
    });
    if (count > 0) { // the number stands on the horizon in their light
      const foot = S.Y(0, FAR_7000) + 2;
      const lift = (1 - s2(count)) * 190;
      within(ctx, rect(0, 0, W, foot), (c) => {
        c.translate(0, lift);
        halo(c, 960, foot - 30, 520, '#2fb4d4', 0.35, { grain: 0.3, flat: 0.5 });
        type(c, '7,000', 1050, foot - 6, { size: 250, align: 'center', color: '#dff9ff' });
        about(c, 660, foot - 86, 150, '#dff9ff');
      });
    }
  }
  // his own one with the duck as its captain
  const [x, y] = S.pt(his.X, 0, his.Z + 2.3 * night);
  const w = 0.8 * S.k(his.Z + 2.3 * night);
  const lean = Math.cos(his.way);
  halo(ctx, x, y - 20, w, night > 0.5 ? '#2fb4d4' : '#ffd9a0', 0.4, { grain: 0.3, flat: 0.4 });
  scaled(ctx, x, y, w / 700, (c) => disc(c, { x: 0, y: 0, w: 700, h: 118 }));
  duck(ctx, x, y - 0.13 * w, 0.42 * w, { flip: lean < 0, turn: 0.06 * Math.sin(9 * t) * twitch });
  // his hands, as large as they are to him
  const drop = 760 * near ** 1.4;
  halo(ctx, 960, 960 + drop, 760, '#070a22', 0.55 + 0.25 * night, { flat: 0.55 });
  playing(ctx, 960 + 12 * push[0], 936 + drop + 6 * Math.sin(1.1 * t), 590, { sticks: [[0.5 * push[0], 0.3 * push[1]], push], look: WHO.brian.look, roll: 4 * push[0], l: 0.35 * (1 - 0.4 * night), r: 1 - 0.55 * night, top: 0.7, shade: 0.75, t, light: mixHex('#ffcf92', '#8fe6ff', night) });
}

// ═════════════════════════ 3.25, 3.26 · strangers made of light, each on his own floor ═════════════════════════
const PATCH = 2.72;
const GRID = { cols: 6, rows: 4, step: 3, his: [3, 1] };
/** A camera that can look straight down. rise 0 = at his eye level · 1 = above their heads. at(X, Y, Z) → [x, y, px per metre] */
function riser(rise) {
  const u = s2(rise);
  const [pitch, h, cx, cz, f, cy] = [mix(0.17, Math.PI / 2, u), mix(2.05, 14.6, u ** 1.5), mix(0, 0.72, u), mix(-6.1, 1.5, s2(lin(0, 0.9, rise))), 1240, mix(560, 540, u)];
  const [sn, cs] = [Math.sin(pitch), Math.cos(pitch)];
  return { pitch, at(X, Y, Z) { const [x, y, z] = [X - cx, Y - h, Z - cz]; const deep = Math.max(0.4, z * cs - y * sn); const k = f / deep; return [960 + x * k, cy - (z * sn + y * cs) * k, k]; } };
}
const FLOORS = ['boards', 'tatami', 'lino', 'clay', 'tiles', 'stripes', 'stars', 'bricks'];
const TONES = [['#7a4f5e', '#c98d72'], ['#3f7f86', '#7fc0b4'], ['#3b4aa0', '#8ea6ea'], ['#94586a', '#e0a07c'], ['#2c6a8e', '#a8dce4'], ['#6a4a98', '#b898d8'], ['#4a5a78', '#b4bcd4'], ['#8a6a4e', '#e6c08a']];
/** One floor in the grid. to(u, v) = px of a point of it, 0..1 */
function oneFloor(ctx, to, n) {
  const kind = FLOORS[(n * 5 + Math.floor(n / 6) * 3) % 8];
  const [base, lit] = TONES[(n * 3 + Math.floor(n / 6)) % 8];
  const quad = (u0, v0, u1, v1) => [to(u0, v0), to(u1, v0), to(u1, v1), to(u0, v1)];
  const [a, b] = [to(0, 1), to(1, 0)];
  form(ctx, quad(0, 0, 1, 1), base, sh(...a, ...b, lit, 0.55));
  const [dark, bright] = [mixHex(base, '#0b0f38', 0.55), mixHex(base, lit, 0.75)];
  const line = 0.014;
  if (kind === 'boards') for (let i = 1; i < 7; i++) { form(ctx, quad(0, i / 7, 1, i / 7 + line), dark); const u = (i * 0.37) % 0.8 + 0.1; form(ctx, quad(u, i / 7, u + line, (i + 1) / 7), dark); }
  if (kind === 'tatami') for (const [u0, v0, u1, v1] of [[0, 0, 0.66, 0.33], [0.66, 0, 1, 0.66], [0.33, 0.66, 1, 1], [0, 0.33, 0.33, 1], [0.33, 0.33, 0.66, 0.66]]) { form(ctx, quad(u0, v0, u1, v0 + 0.035), dark); form(ctx, quad(u0, v1 - 0.035, u1, v1), dark); form(ctx, quad(u0 + 0.01, v0 + 0.04, u1 - 0.01, v1 - 0.04), bright); }
  if (kind === 'lino') for (let i = 0; i < 6; i++) for (let j = i % 2; j < 6; j += 2) form(ctx, quad(i / 6, j / 6, (i + 1) / 6, (j + 1) / 6), bright);
  if (kind === 'clay') { const r = prng(n + 3); for (let i = 0; i < 9; i++) { const [u, v] = [0.12 + 0.7 * r(), 0.12 + 0.7 * r()]; const pts = Array.from({ length: 7 }, (_, q) => to(u + 0.09 * Math.cos(q * 0.9) * (0.6 + r()), v + 0.06 * Math.sin(q * 0.9) * (0.6 + r()))); form(ctx, (q) => blob(q, pts), i % 2 ? bright : dark); } }
  if (kind === 'tiles') for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const [u, v] = [(i + 0.5) / 4, (j + 0.5) / 4]; form(ctx, quad(u - 0.115, v - 0.115, u + 0.115, v + 0.115), bright); form(ctx, [to(u, v - 0.08), to(u + 0.08, v), to(u, v + 0.08), to(u - 0.08, v)], dark); }
  if (kind === 'stripes') for (let i = 0; i < 5; i++) form(ctx, quad(0.05, 0.06 + i * 0.19, 0.95, 0.14 + i * 0.19), i % 2 ? dark : bright);
  if (kind === 'stars') for (let i = 0; i < 9; i++) { const [u, v] = [0.18 + 0.32 * (i % 3), 0.18 + 0.32 * Math.floor(i / 3)]; form(ctx, Array.from({ length: 16 }, (_, q) => { const r = q % 2 ? 0.05 : 0.13; return to(u + r * Math.cos((q * Math.PI) / 8), v + r * Math.sin((q * Math.PI) / 8)); }), i % 2 ? bright : dark); }
  if (kind === 'bricks') for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const u = (i + (j % 2) * 0.5) / 4; form(ctx, quad(u + 0.01, j / 8 + 0.012, Math.min(0.995, u + 0.24), (j + 1) / 8 - 0.012), (i * 3 + j) % 4 ? mixHex(base, lit, 0.45) : bright); }
}
const LIGHTS = { coat: ['#4fb4d6', '#e6fcff', '#2a7fae'], legs: ['#3f9cc4', '#c4f4ff', '#226a9c'], skin: ['#8fdcf0', '#ffffff', '#4aa6cc'], shoe: '#3f9cc4', hair: '#2f8ab6', jaw: 1 };
const GLOWING = { look: LIGHTS, l: 0.9, r: 0.35, shade: 0.35 };
/** A stranger as light, feet at (x, y), k = px per metre. what they do is their whole story */
const doing = {
  irons(c, k, t) {
    const way = Math.sin(1.7 * t);
    personS(c, -0.42 * k, 0, 1.68 * k, { t, ...GLOWING, arms: 'desk', lean: 0.12 });
    form(c, [[-0.2 * k, -0.93 * k], [0.95 * k, -0.93 * k], [1.18 * k, -0.89 * k], [0.95 * k, -0.86 * k], [-0.2 * k, -0.86 * k]], '#bdf2ff');
    for (const [a, b] of [[0.05, 0.8], [0.8, 0.05]]) form(c, limb([[a * k, -0.86 * k], [b * k, 0]], [0.018 * k, 0.018 * k], 8), '#5cc0de');
    form(c, [[0.45 * k, -0.86 * k], [0.78 * k, -0.86 * k], [0.8 * k, -0.34 * k], [0.7 * k, -0.3 * k], [0.6 * k, -0.36 * k], [0.46 * k, -0.3 * k]], '#8fdcf0');
    const x = (0.26 + 0.13 * way) * k;
    form(c, [[x - 0.13 * k, -0.94 * k], [x + 0.17 * k, -0.94 * k], [x + 0.06 * k, -1.03 * k], [x - 0.12 * k, -1.05 * k]], '#ffffff');
    form(c, limb([[x - 0.1 * k, -1.05 * k], [x - 0.02 * k, -1.13 * k], [x + 0.06 * k, -1.04 * k]], [0.018 * k, 0.018 * k, 0.018 * k], 12), '#ffffff');
  },
  dance(c, k, t) {
    const a = 0.07 * Math.sin(2.6 * t);
    c.rotate(a);
    personS(c, -0.27 * k + 0.04 * k * Math.sin(2.6 * t), 0, 1.78 * k, { t, ...GLOWING, arms: 'desk', ph: 0.25 + 0.1 * Math.sin(2.6 * t), amp: 0.35 });
    personS(c, 0.3 * k + 0.04 * k * Math.sin(2.6 * t), 0, 1.62 * k, { t: t + 1, ...GLOWING, flip: true, arms: 'desk', ph: 0.7 + 0.1 * Math.sin(2.6 * t), amp: 0.35, hair: 'long' });
  },
  sleeps(c, k, t) {
    const up = 0.02 * Math.sin(1.5 * t);
    form(c, (q) => q.roundRect(-0.92 * k, -0.17 * k, 1.84 * k, 0.17 * k, 0.05 * k), '#3f9cc4');
    form(c, (q) => blob(q, [[-0.88 * k, -0.2 * k], [-0.7 * k, -0.33 * k], [-0.42 * k, -0.29 * k], [-0.36 * k, -0.17 * k], [-0.85 * k, -0.16 * k]]), '#e6fcff');
    form(c, circlePts(-0.56 * k, -0.37 * k, 0.125 * k, 30), '#a5e6f6', sh(-0.66 * k, -0.5 * k, -0.5 * k, -0.3 * k, '#ffffff', 0.7));
    form(c, (q) => blob(q, [[-0.7 * k, -0.4 * k], [-0.6 * k, -0.52 * k], [-0.45 * k, -0.48 * k], [-0.5 * k, -0.42 * k], [-0.62 * k, -0.38 * k]]), '#2f8ab6');
    form(c, (q) => blob(q, [[-0.44 * k, -0.17 * k], [-0.4 * k, (-0.42 - up) * k], [-0.05 * k, (-0.46 - up) * k], [0.35 * k, -0.4 * k], [0.8 * k, -0.33 * k], [0.92 * k, -0.17 * k], [0.2 * k, -0.15 * k]]), '#6fcbe6', sh(-0.4 * k, -0.5 * k, 0.1 * k, -0.2 * k, '#ffffff', 0.65));
  },
  reads: (c, k, t) => personF(c, 0, 0, 1.7 * k, { t, ...GLOWING, arms: 'phone' }),
  carries: (c, k, t) => personS(c, 0, 0, 1.72 * k, { t, ...GLOWING, arms: 'carry', ph: 0.6 * t, amp: 0.5 }),
  waits: (c, k, t) => personF(c, 0, 0, 1.62 * k, { t, ...GLOWING, back: 1, arms: 'pocket', hair: 'long' }),
};
/** Who stands on which floor: column, row, dx and dz from its middle in metres */
const STRANGERS = [
  { i: 2, j: 1, dx: 0.35, dz: 0.1, what: 'irons' }, { i: 4, j: 1, dx: -0.3, dz: 0.5, what: 'dance' }, { i: 3, j: 0, dx: 1.35, dz: 0.75, what: 'sleeps' },
  { i: 3, j: 2, dx: -0.55, dz: 0.4, what: 'waits' }, { i: 2, j: 3, dx: -0.4, dz: 0, what: 'reads' }, { i: 4, j: 3, dx: 0.6, dz: 0, what: 'carries' }, { i: 1, j: 2, dx: 0.4, dz: 0, what: 'carries' }, { i: 5, j: 2, dx: 0.5, dz: 0.2, what: 'reads' },
];
/** The man with the controller, on the floor: legs crossed. (x, y) = where he sits, k = px per metre */
function onTheRug(c, x, y, k, t) {
  const h = 1.78 * k;
  form(c, (q) => q.ellipse(x + 0.05 * k, y + 0.02 * k, 0.72 * k, 0.17 * k, 0, 0, 7), rgba('#070a22', 0.6));
  within(c, rect(x - k, y - 2 * k, x + k, y - 0.03 * k), (q) => personF(q, x, y + 0.77 * k, h, { t, ...WHO.brian, arms: 'hold', nod: 0.25, l: 0.8, r: 0.8, shade: 0.55, thing: () => {} }));
  const legs = ['#28357e', '#9adcf4', '#10173f'];
  for (const s of [-1, 1]) form(c, limb([[x + s * 0.13 * k, y - 0.13 * k], [x + s * 0.5 * k, y - 0.17 * k], [x + s * 0.56 * k, y - 0.06 * k], [x - s * 0.16 * k, y + 0.02 * k]], [0.11, 0.105, 0.09, 0.062].map((r) => r * k), 50), legs[0], sh(0, y - 0.28 * k, 0, y - 0.1 * k, legs[1], 0.6), sh(0, y + 0.08 * k, 0, y - 0.06 * k, legs[2], 0.8));
  scaled(c, x, y - 0.46 * k, 0.00052 * k, (q) => { form(q, (r) => blob(r, [[-430, 130], [-400, -120], [-250, -170], [0, -140], [250, -170], [400, -120], [430, 130], [330, 160], [200, 30], [-200, 30], [-330, 160]]), '#f4f2ff', sh(0, 170, 0, -40, '#8d8fd0', 0.8)); });
  for (const s of [-1, 1]) form(c, circlePts(x + s * 0.19 * k, y - 0.42 * k, 0.05 * k, 20), WHO.brian.look.skin[0], sh(x + s * 0.24 * k, y - 0.47 * k, x + s * 0.18 * k, y - 0.4 * k, WHO.brian.look.skin[1], 0.8));
}
/** Somebody seen from right above */
function fromAbove(c, x, y, k, look, turn) {
  placed(c, [x, y], k / 100, [0, 0], (q) => {
    form(q, (r) => r.ellipse(10, 14, 27, 15, 0, 0, 7), rgba('#0b0f38', 0.45));
    form(q, (r) => r.ellipse(0, 0, 25, 12, 0, 0, 7), look.coat[0], sh(-25, -12, 4, 4, look.coat[1], 0.8));
    form(q, circlePts(0, -2, 11, 24), look.hair, sh(-10, -12, 2, 0, look.skin[1], 0.4));
  }, turn);
}
/** 3.25, 3.26: rise 0..1 · there 0..1 the strangers light up · live 0..1 · hears = seconds since the word microphones · count 0..1 the number */
export function strangers(ctx, t, { rise = 0, there = 1, live = 0, hears = -1, count = 0 }) {
  const cam = riser(rise);
  const bright = s2(lin(0.15, 0.85, rise));
  ctx.drawImage(plate(W, H, (x, y) => 0.08 + 0.6 * Math.exp(-(((x - 960) / 760) ** 2) - ((y - 420) / 330) ** 2), [[0, '#070a22'], [0.4, '#0a2350'], [0.75, '#0a4a66'], [1, '#2b7f9e']], { grain: 0.3, seed: 61 }), 0, 0);
  const home = ([i, j]) => [(i - GRID.his[0]) * GRID.step, (j - GRID.his[1]) * GRID.step];
  for (let j = GRID.rows - 1; j >= 0; j--) for (let i = 0; i < GRID.cols; i++) {
    const [X, Z] = home([i, j]);
    if (cam.pitch < 1 && Z - PATCH / 2 < -5) continue;
    const mine = i === GRID.his[0] && j === GRID.his[1];
    const to = (u, v) => { const p = cam.at(X + (u - 0.5) * PATCH, 0, Z + (v - 0.5) * PATCH); return [p[0], p[1]]; };
    oneFloor(ctx, to, i + j * GRID.cols);
    form(ctx, [to(0, 0), to(1, 0), to(1, 1), to(0, 1)], rgba('#0a1748', (mine ? 0.35 : mix(0.72, 0.42, there)) * (1 - bright)));
  }
  // on every floor a small disc that shines
  for (let j = GRID.rows - 1; j >= 0; j--) for (let i = 0; i < GRID.cols; i++) {
    const [X, Z] = home([i, j]);
    const a = 0.5 * t + i * 2.1 + j * 1.3;
    const [x, y, k] = cam.at(X + 0.75 + 0.16 * Math.cos(a), 0.05, Z - 0.8 + 0.16 * Math.sin(a));
    if (x < -90 || x > W + 90 || y > H + 60) continue;
    const flat = Math.max(0.2, Math.sin(cam.pitch));
    halo(ctx, x, y, 0.75 * k, '#8fe6ff', 0.34 + 0.4 * bright, { grain: 0.3, flat: mix(0.35, 1, bright) });
    form(ctx, (q) => q.ellipse(x, y + 0.05 * k * (1 - bright), 0.2 * k, 0.2 * k * flat, 0, 0, 7), '#1d3a78');
    form(ctx, (q) => q.ellipse(x, y, 0.2 * k, 0.2 * k * flat, 0, 0, 7), '#cdeefb', sh(x + 0.2 * k, y + 0.1 * k, x - 0.1 * k, y, '#5f8fd0', 0.8));
    form(ctx, (q) => q.ellipse(x + 0.1 * k * Math.cos(a + 1.6), y + 0.1 * k * flat * Math.sin(a + 1.6), 0.045 * k, 0.045 * k * flat, 0, 0, 7), '#ffffff');
  }
  const stand = Math.cos(cam.pitch);
  const people = [...STRANGERS.map((who, n) => ({ ...who, n, X: home([who.i, who.j])[0] + who.dx, Z: home([who.i, who.j])[1] + who.dz })), { him: true, X: 0, Z: 0, n: 9 }].sort((a, b) => b.Z - a.Z);
  if (stand > 0.3) for (const who of people) {
    const [x, y, k] = cam.at(who.X, 0, who.Z);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, mix(0.35, 1, stand));
    if (who.him) onTheRug(ctx, 0, 0, k, t);
    else {
      const on = s2(lin(0.08 * who.n, 0.08 * who.n + 0.4, there));
      halo(ctx, 0, -0.8 * k, 1.25 * k, '#6fd8f4', 0.5 * on, { grain: 0.3 });
      form(ctx, (q) => q.ellipse(0, 0, 0.7 * k, 0.16 * k, 0, 0, 7), rgba('#8fe6ff', 0.34 * on));
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha *= 0.86 * on;
      doing[who.what](ctx, k, t + who.n);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
    if (live > 0 && !who.him && who.n < 5) {
      const up = { irons: [-0.42, 1.95], dance: [0, 2.05], sleeps: [-0.5, 0.86], waits: [0, 1.9], reads: [0, 1.95] }[who.what];
      const [lx, ly] = cam.at(who.X + up[0], up[1], who.Z);
      const pop = bk(lin(0.12 * who.n, 0.12 * who.n + 0.3, live), 1.4);
      if (pop > 0) placed(ctx, [lx, ly], pop * Math.min(1, (0.55 + k / 480)) * stand, [0, 0], (c) => {
        form(c, (q) => q.roundRect(-64, -26, 128, 48, 24), '#0c1c50');
        form(c, circlePts(-38, -2, 9 + 2.4 * Math.sin(6 * t + who.n), 20), '#8fe6ff');
        type(c, 'LIVE', 14, 9, { size: 30, font: 'sans', weight: 700, sp: 1.5, align: 'center', color: '#e6fcff' });
      });
    }
  }
  if (stand < 0.45) for (const who of people) { const [x, y, k] = cam.at(who.X, 0, who.Z); faded(ctx, lin(0.45, 0.2, stand), (c) => fromAbove(c, x, y, k * 1.25, who.him ? WHO.brian.look : LIGHTS, who.him ? 0 : who.n * 1.3)); }
  // the glass of water beside him hears everything
  if (rise < 0.4) {
    const [x, y, k] = cam.at(-0.98, 0, -2.5);
    const shake = hears >= 0 ? Math.exp(-0.7 * hears) * lin(0, 0.12, hears) : 0;
    placed(ctx, [x + 2.4 * shake * Math.sin(47 * t), y], k / 380, [0, 0], (c) => {
      form(c, (q) => q.ellipse(20, 2, 92, 20, 0, 0, 7), rgba('#050820', 0.6));
      form(c, [[-66, -196], [66, -196], [54, 0], [-54, 0]], rgba('#9fdcf4', 0.3), sh(-70, 0, -30, 0, '#ffffff', 0.7), sh(70, 0, 40, 0, '#ffffff', 0.35));
      form(c, [[-61, -128], [61, -128], [53, -6], [-53, -6]], rgba('#5fc4e6', 0.72), sh(-60, 0, 0, 0, '#e6fcff', 0.6));
      form(c, (q) => q.ellipse(0, -128, 61, 15, 0, 0, 7), '#c4f4ff');
      for (let i = 0; i < 3; i++) { const u = (t * 2.2 + i / 3) % 1; faded(c, shake * (1 - u), (q) => { q.strokeStyle = '#1f7fae'; q.lineWidth = 4.5; q.beginPath(); q.ellipse(0, -128, 58 * u, 14 * u, 0, 0, 7); q.stroke(); }); }
      c.strokeStyle = rgba('#e6fcff', 0.85); c.lineWidth = 4;
      c.beginPath(); c.ellipse(0, -196, 66, 15, 0, 0, 7); c.stroke();
    });
  }
  if (count > 0) faded(ctx, s2(lin(0, 0.4, count)), (c) => placed(c, [1716, 560], mix(0.86, 1, bk(count, 1)), [0, 0], (q) => {
    type(q, '24', 0, 0, { size: 330, align: 'center', color: '#eafbff' });
    type(q, 'COUNTRIES', 0, 74, { size: 50, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#8fe6ff' });
  }));
}
