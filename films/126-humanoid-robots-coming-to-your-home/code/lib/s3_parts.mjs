// What only part 3 needs (3.01 to 3.48): the boards in the rain, your home in his chest, the towel of small print, the puppets, the hands full of strangers.
// The endless wall of doors is doorwall.mjs, the room of the man in the bed is henry.mjs.
import {
  art, bk, blob, canvas, circlePts, clamp, flatLook, form, H, halo, lin, limb, memo, mix, mixHex, orb, P, personF, personS, plate, prng, rgba, rrPts, s2, scaled, sh, spline, stage, STRIDE, trace, type, unit, vignette, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { ARM, giant, giantAt, giantHead, GIANT_STRIDE, pilot, pole, POSE } from './robot.mjs';
import { bath, bell, dog, doorStyle, hall, house, lounge, smallDoor, tree, YOURS } from './home.mjs';
import { bellOf, bellPlate, plateButton } from './doorwall.mjs';
import { page } from './home_stage.mjs';
import { betweenViews, henryCeiling, henryPillow, henryRoom } from './henry.mjs';
import { aim, hand, handPath, mixPose, POSE as HAND } from './hands.mjs';
import { SHELL, WHO } from './look.mjs';
import { brush, pillBottle, sock } from './things.mjs';
import { playing } from './hands_together.mjs';
import { disc, duck } from './s1b_parts.mjs';

const TAU = 2 * Math.PI;

// ═════════════════════════ tools ═════════════════════════
/** A drawing that is painted once: still(name, draw(c), width, height, density) */
const still = (name, draw, w = W, h = H, density = 1) => art(`s3 ${name} ${w}x${h}@${density}`, w, h, (c) => withUnit(density, () => draw(c)), density);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Draws only inside a path: points or fn(ctx) */
const within = (ctx, path, draw) => {
  ctx.save();
  ctx.beginPath();
  if (typeof path === 'function') path(ctx);
  else trace(ctx, path);
  ctx.clip();
  draw(ctx);
  ctx.restore();
};
let depth = 0;
/** Paints on a page as large as the canvas and lays it down in one go. The library now and then loses the inner one of two nested clips, and then the light of a small shape floods the whole opening for one frame. So figures and whole pictures are never painted straight into a clip */
const onItsPage = (ctx, draw) => {
  const [sheet, c] = page(`s3 page ${depth}`, ctx.canvas.width, ctx.canvas.height);
  depth += 1;
  c.setTransform(ctx.getTransform());
  draw(c);
  depth -= 1;
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
};
/** Shows figures or a whole picture only inside a path */
const framed = (ctx, path, draw) => within(ctx, path, (c) => onItsPage(c, draw));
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
/** Dust in the light: it drifts and glitters, nothing flies */
function dust(ctx, t, [x0, y0, x1, y1], { n = 34, colour = '#fff0c0', seed = 3, size = 1, a = 1 } = {}) {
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
    if (i % 2 === 1) for (const side of [-1, 1]) { // a round street tree of the row behind: it stands at the kerb, so the bay of this house does not cut its crown
      const at = rows[i - 1] - 0.5;
      const [x, y] = S.pt(side * 6.4, downhill(at), at);
      const k = S.k(at);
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
  if (flat) { const [a, b, low] = [at(0, 0), at(1, 0), at(0, 1)]; ctx.drawImage(picture, Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), low[1] - a[1]); } else { // measured like the slices, otherwise it jerks whenever it swings through the middle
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
function passer(ctx, x, y, h, way, { hat = false, light, wet = 0 }) {
  const long = hat ? 1.3 : 1; // she is in a hurry: longer steps, not more of them
  const ph = (way > 0 ? x : W - x) / (STRIDE * long * h); // the steps come from the way, so no foot slides
  const cycle = 2 * Math.PI * ph;
  const bob = [9 * long * Math.sin(2 * cycle), long * (6 - 13 * Math.abs(Math.sin(cycle)) + 3 * Math.sin(2 * cycle - 0.5)) - 4.6]; // as personS moves the head, so hat and umbrella go along
  const figure = (c, more) => personS(c, 0, 0, h, { ph, amp: long, ...(hat ? WHO.aya : WHO.georgena), flip: way < 0, arms: hat ? 'down' : 'carry', ...more });
  const cast = (a, ...lay) => faded(ctx, a, (c) => onItsPage(c, (q) => { // it lies as his does: down the hill in summer, a dark mirror in November
    q.transform(...lay, x, y - 6);
    figure(q, { look: flatLook('#0f1c58') });
    if (hat) form(q, (r) => r.ellipse(Math.sign(way) * 0.014 * h, -0.935 * h, 0.17 * h, 0.03 * h, 0, 0, 7), '#0f1c58');
  }));
  cast(0.5 * (1 - wet), 1, 0, -0.92, 0.3);
  cast(0.38 * wet, 1, 0, 0, -0.34);
  placed(ctx, [x, y], 1, [0, 0], (c) => figure(c, light));
  const k = h / 1000;
  const s = Math.sign(way);
  if (hat) {
    scaled(ctx, x + s * (14 + bob[0]) * k, y - (938 - bob[1]) * k, k, (c) => {
      form(c, (q) => q.ellipse(0, 6, 178, 30, 0.05, 0, 7), '#e9cf98', sh(-178, 0, 40, 0, '#fff6d6', 0.9), sh(120, 36, 0, 0, '#a17a66', 0.7));
      form(c, (q) => { q.moveTo(-88, 4); q.bezierCurveTo(-86, -106, 86, -106, 88, 4); q.closePath(); }, '#f3dca8', sh(-88, -40, 10, -20, '#fffbe6', 0.9), sh(90, 0, 10, -20, '#b08a72', 0.8));
      form(c, rect(-88, -20, 88, 5), '#2f63c4');
    }, 0, s < 0);
  } else {
    scaled(ctx, x + s * (110 + bob[0]) * k, y - (1010 - bob[1]) * k, k, (c) => {
      form(c, rect(-5, -140, 5, 420), '#0b2036');
      form(c, (q) => { q.moveTo(-330, 20); q.bezierCurveTo(-290, -220, 290, -220, 330, 20); for (let i = 3; i > -3; i--) q.quadraticCurveTo(i * 110 - 55, -34, (i - 1) * 110, 20); q.closePath(); }, '#2c6f8a', sh(-300, -120, 60, 0, '#a9d4de', 0.7), sh(330, 40, 60, -60, '#0c2a44', 0.9));
      for (const i of [-1, 1]) form(c, (q) => { q.moveTo(0, -160); q.quadraticCurveTo(i * 120, -110, i * 110, 20); q.quadraticCurveTo(i * 100, -110, 0, -160); }, rgba('#0c2a44', 0.6));
    }, 0, s < 0);
  }
}
/** Where he stands with his boards: near 1 = the front board fills the field of the cut, 0 = the whole of him */
const boardMan = (near) => ({ x: 960, y: mix(1024, 1112, near), h: mix(988, 1426, near) });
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
  drawBoard(ctx, him, swing, boards[1].out, boards[1].picture, tint, 0.5 * (1 - toUs));
  { // straps over the shoulders
    const at = onHim(him, swing, boards[1].out, 0, 26);
    for (const u of [0.2, 0.8]) form(ctx, limb([at(u, 0.02), at(u, -0.05), at(mix(u, 0.5, 0.05), -0.085)], [9 * k, 9 * k, 7 * k], 10), '#1a2a78', sh(at(u, 0)[0] - 9 * k, 0, at(u, 0)[0] + 4 * k, 0, '#6f8be0', 0.7));
    if (wet > 0.2) runs(ctx, t, at, k, lin(0.2, 1, wet) * toUs);
  }
  if (hatter >= 0) passer(ctx, -140 + 285 * hatter, 1046, 310, 1, { hat: true, wet, light: { l: 1, r: 0.1, shade: 0.5 } });
  if (umbrella >= 0) passer(ctx, 2130 - 165 * umbrella, 1050, 306, -1, { wet, light: { l: 0.4, r: 0.4, shade: 0.8 } });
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
    const far = Math.hypot(x - 500, y - 640); // the sun stands low behind them: long shadows run away from it, towards us
    const [dx, dy] = [((x - 500) / far) * 1.9 * h, ((y - 640) / far) * 1.9 * h + 0.1 * h];
    const [x0, x1] = [x - 0.36 * h, x + (x < 960 ? 0.36 : 0.62) * h];
    form(c, [[x0, y], [x1, y], [x1 + 1.35 * dx, y + 1.1 * dy], [(x0 + x1) / 2 + 1.55 * dx, y + 1.35 * dy], [x0 + 1.25 * dx, y + 1.1 * dy]], null, sh(x, y, x + 1.7 * dx, y + 1.7 * dy, '#120f3e', 0.75));
    if (i % 3 !== 1) tree(c, x + (x < 960 ? -0.52 : 0.55) * h, y + 4, 0.62 * h, ['#17143f', '#3a3470', '#ffb878'], { seed: i + 3, side: -1 });
    house(c, x, y, h, { light: 'evening', from: x < 960 ? 'front' : 'corner', lamp: 1, window: i % 4 === 2 ? 0 : 1 });
  });
  vignette(c, 0.28);
});

const ROOMS = { stairs: [-177, -104], dog: [-104, -50], pills: [-50, 0] }; // units of the opening in his chest: 100 wide, 177 high, 0 = threshold
/** Your home as a thing with three floors, drawn into the opening of his chest. wag = seconds, lit [stairs, dog, pills] 0..1 */
function smallHome(c, t, { lit = [1, 1, 1] } = {}) {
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
  form(c, rect(12.6, a + 10.6, 35.4, a + 36), '#ffe9bc', sh(36, 0, 20, 0, '#b98a86', 0.6)); // the window on the landing, the evening stands in it
  for (const x of [14, 24.6]) for (const y of [a + 12, a + 23.6]) form(c, rect(x, y, x + 9.4, y + 10.4), '#4a58b8', sh(0, a + 38, 0, a + 14, '#ff9f6a', 0.85));
  form(c, rect(11.4, a + 35, 36.6, a + 37.4), '#fff4d6', sh(0, a + 38, 0, a + 35, '#a8707c', 0.7));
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
  form(c, limb([[7, d1 - 3.9], [-10, d1 - 3.7], [-27, d1 - 3.4], [-42, d1 - 3.2]], [1.1, 1.5, 1.4, 0.8], 24), null, sh(4, 0, -48, 0, '#151248', 0.75)); // away from the lamp
  if (unit() > 5) dog(c, -2, d1 - 4, 25, { pose: 'stand', wag: 1, t, r: '#ffe3a8' });
  else c.drawImage(still('dog from afar', (q) => dog(q, 200, 380, 250, { pose: 'stand', r: '#ffe3a8' }), 400, 400), -22, d1 - 42, 40, 40); // as small as this its light would run out of its outline
  // ── the shelf at the bottom: the pills are the brightest thing in the box ──
  const [p0, p1] = ROOMS.pills;
  wall(p0, p1, ['#1d2a78', '#4f6cc8', '#e8a860', '#0e1448'], [6, p1 - 22], lit[2]);
  for (let i = -6; i <= 6; i++) form(c, rect(i * 9 - 0.25, p0, i * 9 + 0.25, p1 - 12), rgba('#0e1448', 0.55));
  for (let j = 1; j < 5; j++) form(c, rect(x0, p0 + j * 9 - 0.25, x1, p0 + j * 9 + 0.25), rgba('#0e1448', 0.55));
  form(c, rect(x0, p1 - 12, x1, p1), '#8f9ade', sh(6, p1 - 12, -34, p1 - 10, '#fff0cc', 0.8), sh(0, p1, 0, p1 - 9, '#26348c', 0.9));
  form(c, limb([[-33, p1 - 24], [-28, p1 - 40]], [0.8, 0.8], 6), '#e8ecff');
  form(c, (q) => q.roundRect(-30.4, p1 - 45, 4, 7, 1), '#3f6fe0');
  form(c, (q) => q.roundRect(-38, p1 - 26, 11, 15, 2), '#8fa7ee', sh(-26, 0, -36, 0, '#ffe3a8', 0.8)); // tooth glass, the brush stands in it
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
  const inside = (c) => onItsPage(c, (q) => smallHome(q, t, home));
  const only = k < 2.6 ? undefined : k < 7.8 ? ['torso', 'left', 'right'] : ['torso']; // the rest of him is outside the picture by then
  giant(ctx, x, y, h, { ...options, only, chest: { seam: 1, light: 1, open, hinge: 'left', inside } });
  if (k < 8) halo(ctx, at[0] - what[0] * k, at[1] - (what[1] + 90) * k, 150 * k, '#ffc46a', 0.4 * open, { grain: 0.3 });
}

// ═════════════════════════ 3.08, 3.09 · send him away, the pictures are out already ═════════════════════════
const DOWN = { x: -0.7, h: 4.7, d: 13.9, yh: 122, f: 1950, cx: 760 };
/** An instant photo: w wide, origin in its middle. dark 0..1 = not developed yet */
function instant(ctx, x, y, w, turn, { dark = 0, glow = 0, seed = 1 } = {}) {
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
const fromTheStairs = (open = 1, light = 'night') => hall({ view: DOWN, light, open, glow: 'moon', chain: 0, jacket: false, rail: false, stand: false }); // whatever hangs or stands behind his hand reads as a thing he holds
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
/** You from behind, your right arm goes out through the open door. show 0..1 = how far it is up, push 0..1 = you shove after it. (x, y) = your soles */
function showsHimOut(ctx, x, y, h, t, { show = 1, push = 0 } = {}) {
  const { coat, skin } = WHO.you.look;
  const lean = 9 * show + 16 * push;
  const [upper, fore] = [mix(82, -23, show), mix(94, -31, show) + 34 * Math.sin(Math.PI * clamp(show)) - 3 * push].map((degrees) => (degrees * Math.PI) / 180); // the forearm comes after
  const along = ([px, py], angle, length) => [px + length * Math.cos(angle), py + length * Math.sin(angle)];
  const shoulder = [102 + lean, -770];
  const elbow = along(shoulder, upper, 160 + 8 * push);
  const wrist = along(elbow, fore, 142 + 10 * push);
  scaled(ctx, x, y, h / 1000, (c) => {
    const sleeve = (points, ...light) => form(c, limb(spline(points, 14), [47, 47, 45, 41, 36], 40), coat[0], ...light);
    sleeve([[-98 + lean, -768], [-138 + 0.8 * lean, -606], [-134 + 0.5 * lean, -474]], sh(30, 0, -120, 0, coat[2], 0.75));
    form(c, (q) => q.ellipse(-134 + 0.5 * lean, -438, 21, 31, 0, 0, 7), skin[0], sh(-90, 0, -150, 0, skin[2] ?? coat[2], 0.6));
    personF(c, 0, 0, 1000, { t, ...WHO.you, back: 1, arms: 'none', turn: 0.75, l: 0.1, r: 0.95, shade: 0.8, lean });
    hand(c, ...along(wrist, fore, 46), 132, { look: WHO.you.look, side: 'right', pose: mixPose(HAND.relaxed, HAND.point, s2(lin(0.3, 0.9, show))), yaw: mix(110, 172, show), roll: (fore * 180) / Math.PI + 90, elbow, l: 0.35, r: 0.9, shade: 0.5 });
    sleeve([shoulder, elbow, wrist], sh(0, shoulder[1] + 90, 0, shoulder[1] - 30, coat[2], 0.55), sh(wrist[0] + 30, 0, elbow[0] - 30, 0, coat[1], 0.95)); // the light from the street runs up its cuff
  });
}
/** Where he stands in 3.08, 3.09: his soles, his height, his pose */
const senderIs = (S, t, turn, yaw = -8) => ({
  x: S.X(mix(2.95, 2.55, turn), -1.5), y: S.Y(0, -1.5), h: 5.25 * S.k(-1.5), k: S.k(-1.5),
  options: { ...SENDER, yaw: mix(yaw, -34, turn), turn: -0.12 * turn, nod: mix(0.3, 0.05, turn), t, ground: 1 },
});
/**
 * 3.08, 3.09. open 0..1 = the front door · point 0..1 = you show him out, push 0..1 = you shove after it · turn 0..1 = he turns to the door · out 0..1 = how far the photo has come out of the slot, 0.55 = it sticks, jam = px it shakes · lit 0..1 = the photos outside light up, the near ones first
 * chest = open of his chest door · yaw = how he stands before he turns, only = the parts of him that can be seen, bare = the place behind him is out of sight: for the ride out of his chest. Returns { spot = giantAt(), face = middle of the slot }
 */
export function sendAway(ctx, t, { open = 1, point = 1, push = 0, turn = 0, out = 0, lit = 1, chest = 0, jam = 0, yaw, only, bare = false }) {
  const place = fromTheStairs(open);
  const { S } = place;
  const { options, ...his } = senderIs(S, t, turn, yaw);
  const him = (c, more = {}) => giant(c, his.x, his.y, his.h, { ...options, ...more });
  if (!bare) {
    place.back(ctx, t, (c) => onItsPage(c, (q) => nightStreet(q, S, t, lit)));
    // the light comes through the door: his shadow goes over the whole wall on the right, and as far as he stands in the light, over the floor towards us
    const cast = still('sender shadow', (c) => giant(c, 420, 1060, 1000, { mode: 'flat', tint: '#050822', yaw: -40 }), 840, 1080, 0.4);
    faded(ctx, 0.8 * open, (c) => {
      within(c, rect(place.at.door.x1 + 30, 0, W, H), (q) => { q.transform(1.42, 0, -0.16 - 0.24 * turn, 1.3, his.x + mix(120, 420, turn), his.y + 250); q.drawImage(cast, -420, -1060, 840, 1080); });
    });
    place.shadow(ctx, his, (c) => him(c, { ground: 0 }));
    showsHimOut(ctx, S.X(-1.75, -2.6), S.Y(0, -2.6), 1.75 * S.k(-2.6), t, { show: point, push });
  }
  const chestIs = chest > 0 ? { seam: 1, light: 1, open: chest, hinge: 'left', inside: (c) => onItsPage(c, (q) => smallHome(q, t)) } : null;
  const spot = giantAt(his.x, his.y, his.h, options);
  him(ctx, { only, ...(chestIs ? { chest: chestIs } : {}) });
  // the slot under his visor and what comes out of it
  const face = [mix(...spot.eyes.map((eye) => eye[0]), 0.5), spot.head.y + 0.74 * spot.head.r];
  if (out > 0) {
    const w = 1.16 * spot.head.r;
    const shake = jam * Math.sin(38 * t);
    placed(ctx, face, 1, face, (c) => {
      c.translate(face[0], 0); c.scale(mix(1, 0.84, turn), 1); c.translate(-face[0], 0);
      halo(c, face[0], face[1] + 0.4 * out * w, 1.1 * w, '#ffe0a0', 0.48 * clamp(3 * out), { grain: 0.3 }); // it shines on his chin and his chest
      form(c, (q) => q.roundRect(face[0] - 0.6 * w, face[1] - 0.06 * w, 1.2 * w, 0.12 * w, 0.06 * w), '#0b1030');
      within(c, rect(face[0] - w, face[1], face[0] + w, face[1] + 4 * w), (q) => instant(q, face[0] + shake, face[1] + (1.16 * out - 0.58) * w, w, 0, { dark: 1 - lin(0.3, 1, out), seed: 0 }));
    }, 0.03 * shake);
  }
  return { spot, face };
}

/**
 * 3.07 to 3.08: the camera goes backwards out of his chest, past the shelf, the dog and the stairs, and round him your hall comes up. It is one ride: what we leave stands in the opening of his chest to the end.
 * state = what sendAway() gets
 */
export function outOfHisChest(ctx, u, before, after, t, state) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const { what, k, at } = LOOKS.pills;
  const e = s2(u);
  const yaw = mix(6, -8, s2(lin(0, 0.6, u))); // he stands as he stood
  const { options, ...his } = senderIs(fromTheStairs().S, t, 0, yaw);
  const { chest } = giantAt(his.x, his.y, his.h, options);
  const [o, a, b] = [chest.spot(0, 90.5), chest.spot(1, 90.5), chest.spot(0, 91.5)]; // measured as in homeInChest(), so the first picture of the ride is the last one of 3.07
  const spot = [0, 1].map((i) => o[i] + what[0] * (a[i] - o[i]) + what[1] * (b[i] - o[i]));
  const near = (k * 1000) / 0.92 / his.h;
  const zoom = near ** (1 - e);
  const fixed = [0, 1].map((i) => (near * spot[i] - at[i]) / (near - 1)); // the one point of the picture that stays where it is
  const seen = k * (zoom / near); // px per unit of the opening
  withUnit(zoom, () => placed(ctx, fixed, zoom, fixed, (c) => sendAway(c, t, { ...state, chest: 1, yaw, bare: seen > 9, only: seen > 7.8 ? ['torso'] : seen > 3.4 ? ['torso', 'left', 'right'] : undefined })));
  halo(ctx, ...[0, 1].map((i) => fixed[i] + zoom * (spot[i] - fixed[i])), 90 * seen, '#ffc46a', 0.4 * lin(1, 0.7, u) * lin(0.1, 0.3, u), { grain: 0.3 });
}

// ═════════════════════════ 3.10, 3.11 · the small print on a roll ═════════════════════════
/** The phone on the wall and the cloth that comes out of its slot, px. hands: how the cloth widens until it is as wide as the picture */
const DISPENSER = { x: 960, slot: 388, w: 470, top: -330, bottom: 412 };
const CLOTH = { w: 1100, line: 24, long: 5200 }; // the printed cloth
const PARAGRAPHS = ['1. WHO WE ARE', '2. HOW TO BOOK', '3. YOUR APPOINTMENT', '4. CHANGES AND CANCELLATIONS', '5. PAYMENT', '6. TIPS', '7. WHAT WE BRING', '8. WHAT YOU PROVIDE', '9. PETS', '10. STAIRS', '11. BREAKAGE', '12. WHAT WE DO WITH YOUR HOME', '13. HOW LONG WE KEEP IT', '14. WHO ELSE SEES IT', '15. LAW', '16. THE END'];
const SHORTER = { 12: 2, 13: 4 }; // the two after the one you should read lose these six lines and start six lines lower: when the roll stands still, the paper below it is empty, because the subtitle lies there
/** Where the paragraphs lie on the cloth: [title, y, lines, is it the one you should read] */
const LAID = (() => {
  const chance = prng(8);
  let y = 60;
  return PARAGRAPHS.map((title, i) => {
    const mine = i === 11;
    if (mine) y += 40;
    const lines = (mine ? 6 : 6 + Math.floor(6 * chance())) - (SHORTER[i] ?? 0);
    const spot = [title, y, lines, mine];
    y += lines * CLOTH.line + (mine ? 170 + 6 * CLOTH.line : 118);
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
  const ripple = (y) => tug * 5 * Math.sin(y / 46 - 14 * t) + 1.5 * Math.sin(y / 90 - 1.2 * t);
  if (shadow) onItsPage(ctx, (q) => {
    for (const y of lines) {
      const [v, next] = [back(y), back(y + 2)];
      const [, half] = fall(v);
      const from = top + v;
      if (from < 0 || from > CLOTH.long) continue;
      q.drawImage(plain, 0, from, CLOTH.w, Math.max(1, next - v), 960 - half + ripple(y), y, 2 * half, 2.6);
      if (lit) faded(q, warm, (c) => c.drawImage(lit, 0, from, CLOTH.w, Math.max(1, next - v), 960 - half + ripple(y), y, 2 * half, 2.6));
    }
    const edge = (y, side) => [960 + side * fall(back(y))[1], y];
    form(q, [edge(lines[0], -1), edge(lines[0], 1), edge(lines.at(-1), 1), edge(lines.at(-1), -1)], null,
      sh(0, DISPENSER.slot, 0, DISPENSER.slot + 70, '#16286c', 0.75), sh(1720, 900, 1000, 640, '#5a6cb4', 0.55), sh(150, 760, 700, 560, '#fffdf2', 0.5));
    for (let i = 0; i < 4; i++) { // folds that run down with the pull
      const y = mix(DISPENSER.slot + 60, H + 80, ((i / 4 + 0.2 * t * (0.2 + tug)) % 1));
      if (y < lines.at(-1)) form(q, [edge(y, -1), edge(y, 1), edge(Math.min(lines.at(-1), y + 26), 1), edge(Math.min(lines.at(-1), y + 26), -1)], null, sh(0, y + 26, 0, y, '#7f8fc8', 0.35 + 0.25 * tug));
    }
    // the strips of the print are two pixels high: cut along one smooth outline just inside them, or the slanted edges of the cloth have teeth
    const rim = (side) => [...lines, lines.at(-1) + 2.6].map((y) => [960 + side * (fall(back(y))[1] - 1.3) + ripple(y), y]);
    q.save();
    q.globalCompositeOperation = 'destination-in';
    q.fillStyle = '#000';
    q.beginPath();
    trace(q, [...rim(1), ...rim(-1).reverse()]);
    q.fill();
    q.restore();
  });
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
/** 3.09 to 3.10, o 0..1 = the same clock as in into(): first the last piece of the cloth comes out of the slot (px), then the wall opens around it */
export const firstCloth = (o) => mix(24, 320, s2(lin(0, 0.42, o)));
export const SLOT = [DISPENSER.x, DISPENSER.slot - 12, DISPENSER.w / 2 - 4]; // [x, y, half its width]
export function aroundTheCloth(q, o, at) {
  const { x, w, slot } = DISPENSER;
  const [ends, half] = fall(firstCloth(o));
  const [sides, below] = [s2(lin(0.42, 1, o)), s2(lin(0.3, 0.92, o))];
  const right = [[w / 2, slot - 34, -60, sides], [w / 2, slot + 6, 0.36 * H, sides], [half, ends, H + 60, below]];
  const corner = (side) => ([dx, y, far, u]) => at(mix(x + side * dx, 960 + side * (960 + 60), u), mix(y, far, u));
  trace(q, [...right.map(corner(1)), ...right.map(corner(-1)).reverse()]);
}
/** How far the print has come out when the paragraph lies in the middle of the picture */
export const READ_THIS = CLOTH.long - WARM + 560;

// ═════════════════════════ 3.12, 3.13 · open the door, or don't ═════════════════════════
const LOCK_VIEW = { x: -2.75, h: 1.5, d: 4.3, yh: 580, f: 3300, cx: 170 };
/**
 * The inside of your door, close to its lock. chain 1 … .35 = its knob slides to the hole … 0 = it hangs · handle, open 0..1 · swing −1..1 · hold 0..1 = your hand is at the lever · bare = without your hand
 */
export function chainDoor(ctx, t, { chain = 1, handle = 0, open = 0, swing = 0, rim = 0, hold = 0, bare = false }) {
  const place = hall({ view: LOCK_VIEW, light: 'evening', open, glow: 'gold', chain, handle, swing, rim, jacket: false, edge: '#d9964a' });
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
/** He rings at the door in column 1, seen from behind: his elbow stays at his side, his hand comes out from behind it and its finger lies on the bell */
export function ringer(ctx, t, { x, y, h }, press) {
  const [bx, by] = bellOf(1, 0);
  const tall = 0.92 * h;
  const px = x + 0.04 * h;
  const on = [((x + bx * h - px) / tall) * 1000, ((-(by + 0.026) * h) / tall) * 1000, -60]; // the wall is on his far side
  giant(ctx, px, y + 0.03 * h, tall, { yaw: 168, t, l: 0.25, r: 1, shade: 0.8, light: '#ffd27a', ground: 0.9, lean: -0.02, turn: 0.35, right: null, left: { mix: [null, { on, fingers: [-0.95, -0.2, 0.2], palm: [0, 0.2, 1], elbow: [0.2, 1, -0.5], hand: 'point' }, press] } });
}
/** The same from far away, where nothing moves any more: one picture, painted at the time `since`. He stands there until his door opens. Then its light takes him: he is solid all the way, first grey, then nothing but light, and as light he gets as narrow as the open door. gone 0..1 */
export function ringerInLight(ctx, since, spot, gone) {
  const far = () => still('ringer far', (q) => ringer(q, since, spot, 1));
  if (gone <= 0) return void ctx.drawImage(far(), 0, 0, W, H);
  const [gap, top, foot] = [spot.x + 0.03 * spot.h, spot.y - 1.02 * spot.h, spot.y + 0.04 * spot.h];
  halo(ctx, gap, spot.y - 0.46 * spot.h, 0.8 * spot.h, '#ffc45c', 0.9 * Math.sin(Math.PI * gone) ** 0.8, { grain: 0.5 }); // behind him: he stands before the light
  if (gone >= 1) return;
  onItsPage(ctx, (c) => {
    c.save();
    c.translate(gap, foot);
    c.scale(mix(1, 0.15, s2(lin(0.5, 0.95, gone))), mix(1, 0.92, s2(lin(0.5, 0.95, gone))));
    c.translate(-gap, -foot);
    c.drawImage(far(), 0, 0, W, H);
    c.restore();
    c.globalCompositeOperation = 'source-atop';
    c.globalAlpha *= s2(lin(0.06, 0.5, gone));
    const light = c.createLinearGradient(0, top, 0, foot);
    for (const [at, colour] of [[0, '#ffc658'], [0.5, '#ffdb84'], [1, '#fff2bc']]) light.addColorStop(at, colour);
    c.fillStyle = light;
    c.fillRect(spot.x - spot.h, top - spot.h, 2 * spot.h, 3 * spot.h);
  });
}
/** 3.17: you stand in your half open door and wave us in. (x, y, h) = threshold and height of the door · come 0..1 = you step into it out of your house, jamb = x of the edge you come from behind */
export function youInside(ctx, t, { x, y, h }, wave, come = 1, jamb = 0) {
  const tall = 0.42 * h; // the door has his size, not yours
  const you = (c) => personF(c, mix(jamb + 0.14 * h, x + 0.07 * h, come), y + 0.012 * h, tall, { t, ...WHO.you, arms: 'reach', raise: (0.72 + 0.2 * Math.sin(9 * t) * wave) * s2(lin(0.5, 1, come)), turn: -0.2 - 0.5 * (1 - come), l: 0.6, r: 1, shade: 0.35, lean: 8 * wave * Math.sin(4.5 * t) - 14 * Math.sin(Math.PI * come), ph: 0.75 * come, amp: 0.8 * Math.sin(Math.PI * come) });
  if (come < 1) framed(ctx, rect(x - h, y - h, jamb, y + 0.1 * h), you);
  else you(ctx);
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
    const [hx, hy] = aim([bx + 14 + 880 * away - 8 * press, by + 10 + 760 * away - 4 * press], 'index', 430, how);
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
const NOTE = { x: 1128, y: 344, w: 330, h: 236 };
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
    // the lamp hangs on the right: his shadow lies on the boards to the left of him
    form(c, (q) => blob(q, [[his.x + 150, his.y + 14, 1], [his.x + 120, his.y - 40], [his.x - 190, his.y - 58], [his.x - 700, his.y - 66, 1], [his.x - 700, his.y + 30, 1], [his.x - 120, his.y + 40]]), rgba('#0c0f36', 0.2), sh(his.x + 120, 0, his.x - 620, 0, '#0c0f36', 0.85));
    foldingChair(c, his.x, his.y, his.h, false);
    foldingChair(c, his.x, his.y, his.h, true); // his shins hang down in front of the seat
    const light = { l: 0.35, r: 1, shade: 0.55, light: mixHex('#ffc98a', '#ffe3ae', lamp) };
    giant(c, his.x, his.y + 14, his.h, { ...POSE.sit, yaw: 26, seat: 178, nod: 0.5 + 0.05 * Math.sin(1.4 * t), turn: 0.4, t, ...light, left: ARM.lapSide, eyes: 0, close: true });
    // you, the script in your hands
    const you = { x: 976, y: 948, h: 292 };
    form(c, limb([[you.x + 26, you.y + 2], [you.x - 60, you.y - 4], [you.x - 210, you.y - 14]], [9, 15, 17], 20), rgba('#0c0f36', 0.55));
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
/** The same light with its bars, four corners: the far edge left and right, the near edge right and left */
const WINDOW_LIGHT = [[1130, 604], [1500, 604], [1290, 1090], [560, 1090]];
/** Light that lies on the floor, and its glow round it. bars 0..1 = the cross of the window stands in it · cold 0..1 = from the light of a lamp to the light of the moon */
function lightOnTheFloor(c, [a, b, d, e] = WINDOW_LIGHT, bars = 1, cold = 1) {
  halo(c, (d[0] + e[0]) / 2 + 155, 860, 620, mixHex('#ffd488', '#9dbcff', cold), 0.3, { grain: 0.35, flat: 0.4 });
  const on = (u, v) => [mix(mix(a[0], e[0], v), mix(b[0], d[0], v), u), mix(mix(a[1], e[1], v), mix(b[1], d[1], v), u)];
  const [far, near] = [Math.min(a[1], b[1]), Math.max(d[1], e[1])];
  const long = (near - far) / 486;
  const tone = (warm, moon) => mixHex(warm, moon, cold);
  const panes = bars > 0.02 ? [[0, 0.5 - 0.03 * bars], [0.5 + 0.03 * bars, 1]].flatMap((u) => [[0, 0.27 - 0.03 * bars], [0.27 + 0.03 * bars, 1]].map((v) => [u, v])) : [[[0, 1], [0, 1]]];
  for (const [[u0, u1], [v0, v1]] of panes) form(c, [on(u0, v0), on(u1, v0), on(u1, v1), on(u0, v1)], tone('#ffdc98', '#8fb0f4'), sh(0, near, 0, near - 390 * long, tone('#fff4d0', '#dfeaff'), 0.85), sh(0, far - 4 * long, 0, far + 156 * long, tone('#eab36a', '#5b78cc'), 0.7));
}
/** Where the vacuum is in 3.22 */
export const underSofa = (t, out = 1) => ({ x: mix(1240, 800, out) + 5 * Math.sin(0.9 * t), y: mix(640, 868, out), w: mix(420, 820, out), hum: 0.8 * Math.sin(43 * t), eye: 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(2.4 * t)) });
/** The light of the moon goes over its lid */
const moonOnLid = (ctx, at, a) => faded(ctx, a, (c) => {
  within(c, (q) => q.ellipse(at.x, at.y - 0.168 * at.w, at.w / 2, 0.1 * at.w, 0, 0, 7), (q) => { form(q, [[at.x + 60, 560], [at.x + 430, 560], [at.x + 330, 900], [at.x - 60, 900]], rgba('#eef4ff', 0.6)); });
});
/**
 * 3.22: out 0..1 = the vacuum comes from under your sofa into the moonlight · moon 0..1
 * ray = { corners, bars, cold } instead of the moonlight: the light that is still on its way there · dark 0..1 = everything but this light lies in the dark · front 0..1 = the leg of the sofa has come before the light
 */
export function quietVacuum(ctx, t, { out = 1, moon = 1, ray = null, dark = 0, front = 1 }) {
  const room = lounge({ view: 'under', light: 'night' });
  const night = (c) => { if (dark > 0) faded(c, dark, (q) => { q.fillStyle = '#07082a'; q.fillRect(-60, -60, W + 120, H + 120); }); };
  room.back(ctx, t);
  night(ctx);
  const at = underSofa(t, out);
  const under = 1 - s2(lin(0.05, 0.6, out));
  faded(ctx, moon, (c) => { // the window lies on the carpet: two panes, their bars dark
    lightOnTheFloor(c, ray?.corners, ray?.bars, ray?.cold);
  });
  const inTheDark = (draw) => { if (dark > 0) onItsPage(ctx, (c) => { draw(c); c.globalCompositeOperation = 'source-atop'; night(c); }); else draw(ctx); }; // a solid dark thing before the light, never a transparent one
  inTheDark((c) => disc(c, { ...at, x: at.x + at.hum, h: 0.168 * at.w }, { eye: at.eye }));
  if (under > 0) faded(ctx, 0.72 * under * (1 - dark), (c) => within(c, (q) => { q.ellipse(at.x, at.y - 0.09 * at.w, 0.54 * at.w, 0.17 * at.w, 0, 0, 7); }, (q) => { q.fillStyle = '#0b1040'; q.fillRect(0, 0, W, H); }));
  moonOnLid(ctx, at, moon * s2(lin(0.45, 1, out)));
  if (front < 1) { // laid down as one picture, so nothing shines through in layers
    const [sheet, c] = page('s3 before the light', ctx.canvas.width, ctx.canvas.height);
    c.setTransform(ctx.getTransform());
    room.front(c, t);
    c.globalCompositeOperation = 'source-atop';
    night(c);
    ctx.save();
    ctx.resetTransform();
    ctx.globalAlpha *= front;
    ctx.drawImage(sheet, 0, 0);
    ctx.restore();
  } else inTheDark((c) => room.front(c, t));
  dust(ctx, t, [520, 80, 1500, 900], { n: 40, colour: '#cfe0ff', seed: 12, a: 0.8 * moon * (1 - dark) });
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
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.66 * Math.exp(-(((x - 1330) / 640) ** 2) - ((y - 60) / 210) ** 2), [[0, '#0e1040'], [0.4, '#40306e'], [0.75, '#a3667a'], [1, '#efb27a']], { grain: 0.32, seed: 52 }), 0, floor, W, H);
  // boards run away from us, and between wall and floor a skirting takes the light
  for (let X = -9; X <= 9; X += 0.62) form(c, [S.pt(X, 0, back), S.pt(X + 0.018, 0, back), S.pt(X + 0.018, 0, -1.2), S.pt(X, 0, -1.2)], rgba('#0c0d3a', 0.5));
  form(c, rect(0, floor - 17, W, floor + 2), '#2b2464', sh(1900, 0, 700, 0, '#e09a7a', 0.6));
  // the rug: rings, all lit from the lamp at the right
  const oval = (r) => circlePts(0, 0, r, 90).map(([x, z]) => S.pt(DRIVE.X + x * 1.75, 0, DRIVE.Z + z * 1.02));
  [[1, '#31306f'], [0.95, '#c98a7a'], [0.84, '#31306f'], [0.81, '#4a5fae'], [0.5, '#c98a7a'], [0.46, '#4a5fae']].forEach(([r, colour]) => form(c, oval(r), colour, sh(1500, floor + 60, 700, floor + 330, '#ffd9a0', 0.6), sh(260, 800, 900, 560, '#17154c', 0.8)));
  // a low shelf with books and a plant, a window with other people's lights
  form(c, rect(220, 70, 640, 330), '#0d1240', sh(220, 70, 640, 330, '#25409a', 0.7));
  const lights = prng(9);
  for (const [x, w, h, tone] of [[222, 74, 132, '#1b2a78'], [322, 58, 176, '#1b2a78'], [470, 84, 148, '#1b2a78'], [578, 62, 190, '#1b2a78'], [222, 46, 74, '#101650'], [280, 88, 104, '#101650'], [388, 70, 124, '#101650'], [476, 60, 82, '#101650'], [548, 92, 112, '#101650']]) { // the houses the lights belong to
    form(c, rect(x, 330 - h, x + w, 330), tone);
    for (let px = x + 9; px < x + w - 12; px += 17) for (let py = 330 - h + 12; py < 316; py += 21) if (lights() > 0.68) form(c, rect(px, py, px + 8, py + 11), mixHex('#ffcf7a', '#8fe6ff', lights() > 0.72 ? 1 : 0));
  }
  for (const bar of [rect(206, 56, 654, 76), rect(206, 324, 654, 346), rect(206, 56, 226, 346), rect(634, 56, 654, 346), rect(422, 70, 436, 330)]) form(c, bar, '#6a5488', sh(654, 0, 440, 0, '#e09a7a', 0.7));
  const shelf = S.Y(0.62, back);
  form(c, [[760, floor + 14], [1296, floor + 14], [1120, floor + 66], [470, floor + 66]], null, sh(1200, 0, 480, 0, '#0c0d3a', 0.8)); // its shadow falls away from the lamp
  form(c, [[690, floor], [762, floor], [762, shelf + 10], [690, shelf + 34]], null, sh(762, 0, 676, 0, '#0d0f42', 0.7));
  form(c, rect(760, shelf, 1300, floor + 14), '#5a3c68', sh(1300, 0, 900, 0, '#e0966c', 0.75));
  for (const x of [938, 1118]) form(c, rect(x, shelf + 10, x + 5, floor + 6), '#352456');
  for (const x of [902, 962, 1142]) form(c, rect(x, shelf + 50, x + 9, shelf + 82), '#ffd9a0', sh(x, 0, x + 9, 0, '#a86a6a', 0.7)); // two doors and a flap with their handles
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
/** His room, near or far: [stage, 0..1 = it is night and the others are on] */
const hisStage = (others) => [stage({ ...HIS, h: mix(HIS.h, FLOOR_7000.h, s2(others)), yh: mix(HIS.yh, FLOOR_7000.yh, s2(others)) }), s2(lin(0, 0.35, others))];
/** Where his own vacuum is in the picture of steering() with the same options */
export function hisVacuum({ rounds = 0, others = 0, close = 0 }) {
  const [[S, night], his, k] = [hisStage(others), eight(rounds), 1 + 0.1 * close];
  const [x, y] = S.pt(his.X, 0, his.Z + 4.4 * night);
  return { x: 960 + (x - 960) * k, y: 640 + (y - 640) * k, w: 0.8 * S.k(his.Z + 4.4 * night) * k, flip: Math.cos(his.way) < 0 };
}
/** The duck on its lid, its captain. falls 0..1 = it comes down and lands, still = seconds since then */
function captain(ctx, { x, y, w, flip }, { turn = 0, falls = 1, still = 9 }) {
  const flat = 0.2 * Math.exp(-9 * still) * Math.cos(16 * still);
  ctx.save();
  ctx.translate(x, y - 0.13 * w - (y + 0.5 * w) * (1 - falls * falls));
  if (still < 2) ctx.scale(1 + 0.6 * flat, 1 - flat);
  duck(ctx, 0, 0, 0.42 * w, { flip, turn });
  ctx.restore();
}
/**
 * 3.23, 3.24: rounds = how many figure eights it has driven · push = [x, y] of the right thumb, twitch 0..1 · others 0..1 = the seven thousand come on, from near to far · count = share of the number that stands on the horizon
 * near 0..1 = the camera goes past the hands to the lights · close 0..1 = it leans in towards the rug · alone = without his vacuum
 */
export function steering(ctx, t, { rounds = 0, push = [0, 0], twitch = 0, others = 0, count = 0, near = 0, close = 0, alone = false }) {
  if (close > 0) { const k = 1 + 0.1 * close; ctx.save(); ctx.translate(960, 640); ctx.scale(k, k); ctx.translate(-960, -640); steering(ctx, t, { rounds, push, twitch, others, count, near, alone }); ctx.restore(); return; }
  const [[S, night], his] = [hisStage(others), eight(rounds)];
  if (night < 1) ctx.drawImage(hisRoom(), 0, 0, W, H);
  if (night > 0) faded(ctx, night, (c) => {
    c.drawImage(plate(W, H, (x, y) => (y < 330 ? 0.05 + 0.6 * Math.exp(-((330 - y) / 90)) * Math.exp(-(((x - 960) / 900) ** 2)) : 0.06 + 0.5 * Math.exp(-(((x - 960) / 800) ** 2) - ((y - 330) / 260) ** 2)), [[0, '#070a22'], [0.35, '#0a2350'], [0.7, '#0a4a66'], [1, '#2f8fa8']], { grain: 0.3, seed: 53 }), 0, 0);
  });
  if (others > 0) {
    const reach = 0.45 * 154 ** (1.12 * others); // the light runs out to the horizon
    const [dx, dz] = [his.X - DRIVE.X, his.Z - DRIVE.Z];
    const [c0, s0] = [Math.cos(his.way), Math.sin(his.way)];
    const sizes = [[], [], [], []];
    for (const [X, Z, own] of seven) {
      if (Z > reach * (0.8 + 0.4 * own) || (Math.abs(X - 0.1) < 1.1 && Math.abs(Z - 5.7) < 1.5)) continue; // round his own one there is room
      const [px, pz] = [X + dx, Z + dz + 0.4];
      const k = S.k(pz);
      const x = S.X(px, pz);
      if (x < -60 || x > W + 60) continue;
      const born = xo(lin(0, 0.22, (reach - Z / (0.8 + 0.4 * own)) / (Z + 2))); // it comes on, it does not pop up
      sizes[k > 200 ? 0 : k > 90 ? 1 : k > 36 ? 2 : 3].push([x, S.Y(0, pz), k * born, px, pz]);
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
        const [bx, by] = [x + (S.X(px + 0.2 * c0, pz + 0.2 * s0) - x) * (k / S.k(pz)), y + (S.Y(0, pz + 0.2 * s0) - y) * (k / S.k(pz)) - up];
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
  if (!alone) {
    const own = hisVacuum({ rounds, others });
    halo(ctx, own.x, own.y - 20, own.w, night > 0.5 ? '#2fb4d4' : '#ffd9a0', 0.4, { grain: 0.3, flat: 0.4 });
    scaled(ctx, own.x, own.y, own.w / 700, (c) => disc(c, { x: 0, y: 0, w: 700, h: 118 }));
    captain(ctx, own, { turn: 0.06 * Math.sin(9 * t) * twitch });
  }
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
  const [pitch, h, cx, cz, f, cy] = [mix(0.17, Math.PI / 2, u), mix(2.05, 16, u ** 1.5), mix(0, 0.95, u), mix(-6.1, 1.5, s2(lin(0, 0.9, rise))), 1240, mix(560, 540, u)];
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
  { i: 2, j: 1, dx: 0.35, dz: 0.1, what: 'irons' }, { i: 4, j: 1, dx: -0.3, dz: 0.5, what: 'dance' }, { i: 3, j: 0, dx: 1.02, dz: 0.75, what: 'sleeps' },
  { i: 3, j: 2, dx: -0.55, dz: 0.4, what: 'waits' }, { i: 2, j: 3, dx: -0.4, dz: 0, what: 'reads' }, { i: 4, j: 3, dx: 0.6, dz: 0, what: 'carries' }, { i: 1, j: 2, dx: 0.4, dz: 0, what: 'carries' }, { i: 5, j: 2, dx: 0.5, dz: 0.2, what: 'reads' },
];
/** The others, seen only from above */
const ELSEWHERE = [[0, 0], [1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [1, 1], [5, 1], [0, 2], [2, 2], [4, 2], [0, 3], [1, 3], [3, 3], [5, 3]].map(([i, j], n) => ({ n: n + 11, X: (i - 3) * 3 + 0.62 * Math.sin(n * 2.3), Z: (j - 1) * 3 + 0.6 * Math.cos(n * 1.7) }));
/** The man with the controller, on the floor: legs crossed. (x, y) = where he sits, k = px per metre */
function onTheRug(c, x, y, k, t) {
  const { look } = WHO.brian;
  const lit = '#9adcf4';
  form(c, (q) => q.ellipse(x + 0.04 * k, y + 0.03 * k, 0.6 * k, 0.12 * k, 0, 0, 7), rgba('#070a22', 0.6));
  framed(c, rect(x - k, y - 2 * k, x + k, y - 0.05 * k), (q) => scaled(q, x, y + 0.77 * k, 1.78 * k / 1000, (g) => {
    personF(g, 0, 0, 1000, { t, ...WHO.brian, arms: 'none', nod: -0.55, l: 0.8, r: 0.8, shade: 0.55 });
    for (const s of [-1, 1]) form(g, limb(spline([[s * 98, -768], [s * 168, -648], [s * 118, -664 + 5 * Math.sin(9 * t + s)]], 12), [47, 44, 38, 31], 30), look.coat[0], sh(s * 210, 0, s * 120, 0, look.coat[1], 0.9), sh(0, -590, 0, -680, look.coat[2], 0.7)); // both arms go to the controller
  }));
  const trousers = ['#33449c', '#1a2560'];
  const leg = (points, radii, ...light) => form(c, limb(points.map(([px, py]) => [x + px * k, y + py * k]), radii.map((r) => r * k), 40), trousers[0], ...light);
  for (const s of [-1, 1]) leg([[s * 0.1, -0.14], [s * 0.45, -0.17]], [0.1, 0.085], sh(0, y - 0.28 * k, 0, y - 0.18 * k, lit, 0.7), sh(x, 0, x + s * 0.36 * k, 0, trousers[1], 0.9)); // the thighs go outwards
  for (const s of [1, -1]) { // the shins cross in front, and under each knee looks the other foot
    form(c, (q) => q.ellipse(x - s * 0.27 * k, y - 0.005 * k, 0.1 * k, 0.052 * k, s * 0.2, 0, 7), '#ffe2ac', sh(0, y + 0.06 * k, 0, y - 0.03 * k, '#b0755a', 0.7));
    leg([[s * 0.46, -0.14], [s * 0.12, -0.055], [-s * 0.18, -0.01]], [0.08, 0.064, 0.05], sh(0, y - 0.24 * k, 0, y - 0.09 * k, lit, 0.75), sh(0, y + 0.06 * k, 0, y - 0.05 * k, trousers[1], 0.95));
  }
  scaled(c, x, y - 0.44 * k, 0.00052 * k, (q) => { form(q, (r) => blob(r, [[-430, 130], [-400, -120], [-250, -170], [0, -140], [250, -170], [400, -120], [430, 130], [330, 160], [200, 30], [-200, 30], [-330, 160]]), '#f4f2ff', sh(0, 170, 0, -40, '#8d8fd0', 0.8)); });
  for (const s of [-1, 1]) form(c, circlePts(x + s * 0.19 * k, y - 0.4 * k, 0.05 * k, 20), look.skin[0], sh(x + s * 0.24 * k, y - 0.45 * k, x + s * 0.18 * k, y - 0.38 * k, look.skin[1], 0.8));
}
/** Somebody seen from right above */
function fromAbove(c, x, y, k, look, turn) {
  const light = look === LIGHTS; // people made of light glow from above too, he throws a shadow
  const [coat, lit] = light ? ['#8fdcf0', '#f4feff'] : look.coat;
  placed(c, [x, y], k / 100, [0, 0], (q) => {
    if (light) halo(q, 0, 0, 58, '#8fe6ff', 0.6, { grain: 0.3 });
    else form(q, (r) => r.ellipse(10, 14, 27, 15, 0, 0, 7), rgba('#0b0f38', 0.45));
    for (const side of [-1, 1]) { // the arms reach forward
      form(q, circlePts(side * 9, -25, 5, 14), look.skin[0]);
      form(q, limb([[side * 21, 0], [side * 24, -12], [side * 11, -22]], [7, 6, 5], 18), coat, sh(-26, -20, 6, 6, lit, 0.8));
    }
    form(q, (r) => r.ellipse(0, 0, 26, 12, 0, 0, 7), coat, sh(-25, -12, 8, 6, lit, 0.9));
    form(q, circlePts(0, -8, 5.5, 14), look.skin[light ? 1 : 0]); // the tip of the face before the hair
    form(q, circlePts(0, -1, 11, 24), light ? '#1f6f9c' : look.hair, sh(-10, -12, 2, 0, look.skin[1], 0.4));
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
  const upright = s2(lin(0.24, 0.48, stand)); // from the side and from above they change places without a jump
  if (upright > 0) for (const who of people) {
    const [x, y, k] = cam.at(who.X, 0, who.Z);
    ctx.save();
    ctx.globalAlpha *= upright;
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
  if (stand < 0.48) for (const who of [...people, ...ELSEWHERE]) { const [x, y, k] = cam.at(who.X, 0, who.Z); faded(ctx, s2(lin(0.48, 0.26, stand)), (c) => fromAbove(c, x, y, k * 1.25, who.him ? WHO.brian.look : LIGHTS, who.him ? 0 : who.n * 1.3)); }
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
  if (count > 0) faded(ctx, s2(lin(0, 0.4, count)), (c) => placed(c, [1668, 560], mix(0.86, 1, bk(count, 1)), [0, 0], (q) => {
    type(q, '24', 0, 0, { size: 330, align: 'center', color: '#eafbff' });
    type(q, 'COUNTRIES', 0, 74, { size: 50, font: 'sans', weight: 700, sp: 3, align: 'center', color: '#8fe6ff' });
  }));
}

// ═════════════════════════ 3.27 to 3.29 · one fist, one door, three states ═════════════════════════
const PORCH = { x: 0, h: 1.25, d: 1.2, yh: 700, f: 1400 };
const WALLWAY = (38 * Math.PI) / 180;
const [ALONG, INWARD] = [[Math.cos(WALLWAY), Math.sin(WALLWAY)], [Math.sin(WALLWAY), Math.cos(WALLWAY)]];
const NEAR_JAMB = [-0.12, 0];
const TALL = 2.1;
/** Where the knuckles meet the wood, px */
const KNOCK = [1086, 470];
/** The knob of that door when it is shut, px and radius */
export const KNOB = [899, 834, 46];
/**
 * open 0..1 = the leaf, hinged at the far side, swings inward · fist = [dx, dy] of the knuckles from the wood, px (null = no hand) · lift 0..1 = the fist has come up
 * leaves = seconds they have been blowing (−1 none), fallen = seconds since the slam (−1 = they still blow) · jolt −1..1 the whole wall shakes · rim 0..1 = the light round the shut door
 */
export function oneDoor(ctx, t, { open = 0, fist = [-120, 0], lift = 1, leaves = -1, fallen = -1, jolt = 0, zoom = 1, rim = 1 }) {
  const S = stage(PORCH);
  const at = (u, y, deep = 0) => S.pt(NEAR_JAMB[0] + u * ALONG[0] + deep * INWARD[0], y, NEAR_JAMB[1] + u * ALONG[1] + deep * INWARD[1]);
  const quad = (u0, y0, u1, y1, deep = 0) => [at(u0, y0, deep), at(u1, y0, deep), at(u1, y1, deep), at(u0, y1, deep)];
  const gold = clamp(open * 1.3);
  placed(ctx, [960 + 5 * jolt, 540], zoom, [960, 540], (c) => {
    // the wall of the house at night, moon from the upper left
    c.drawImage(still('porch wall', (q) => {
      q.drawImage(plate(W, H, (x, y) => 0.12 + 0.62 * Math.exp(-(((x - 330) / 620) ** 2) - ((y - 120) / 520) ** 2) + 0.1 * lin(1500, 1900, x), [[0, '#10163f'], [0.4, '#26387c'], [0.75, '#4c6cb8'], [1, '#9db8ee']], { grain: 0.32, seed: 71 }), 0, 0);
      for (let i = 0; i < 17; i++) { const y = 0.05 + i * 0.16; form(q, [at(-0.75, y), at(-0.11, y), at(-0.11, y + 0.012), at(-0.75, y + 0.012)], rgba('#0c1238', 0.5)); form(q, [at(1.11, y), at(3, y), at(3, y + 0.012), at(1.11, y + 0.012)], rgba('#0c1238', 0.5)); }
    }), 0, 0, W, H);
    faded(c, 0.15 + 0.85 * gold, (q) => halo(q, 1150, 520, 1000, '#ffc66e', 0.42, { grain: 0.3, flat: 0.5 }));
    // the opening: warm light, a floor, a rug, the small machine at the far end
    within(c, quad(0, 0, 1, TALL), (q) => {
      q.drawImage(plate(W, H, (x, y) => 0.4 + 0.6 * Math.exp(-(((x - 1330) / 330) ** 2) - ((y - 330) / 420) ** 2), [[0, '#8f4c4a'], [0.4, '#d98f56'], [0.7, '#ffcf7a'], [1, '#fff0c0']], { grain: 0.26, seed: 72 }), 0, 0);
      form(q, [[820, 0], [1010, 60], [1010, 900], [820, H]], rgba('#a8604c', 0.6), sh(820, 0, 1010, 0, '#7a3f4a', 0.6)); // the wall beside us, inside
      const wind = leaves >= 0 && fallen < 0 ? lin(0, 0.5, leaves) : 0;
      form(q, rect(1052, 330, 1196, 520), '#8a4a48', sh(1200, 320, 1100, 420, '#ffd68a', 0.8));
      form(q, rect(1068, 346, 1180, 504), '#e8a868', (g) => { form(g, circlePts(1130, 420, 34, 24), '#fff0c0'); form(g, (r) => blob(r, [[1060, 510], [1090, 466], [1130, 480], [1170, 450], [1200, 510]]), '#a8604c'); });
      const sway = 0.13 * wind * Math.sin(5.2 * t) + 0.05 * wind;
      placed(q, [1330, -30], 1, [0, 0], (g) => {
        form(g, rect(-3, 0, 3, 226), '#8a4a48');
        halo(g, 0, 300, 300, '#fffbe6', 0.8, { grain: 0.3 });
        form(g, [[-26, 220], [26, 220], [84, 300], [-84, 300]], '#c4684a', sh(90, 300, 0, 240, '#ffd68a', 0.7));
        form(g, (r) => r.ellipse(0, 300, 84, 15, 0, 0, 7), '#fffbe6');
      }, sway);
    });
    // casing
    for (const [u0, u1] of [[-0.11, 0], [1, 1.11]]) form(c, quad(u0, 0, u1, TALL + 0.1, -0.03), '#c7cdf0', sh(...at(u0, 1.6), ...at(u1 + 0.1, 1.6), '#ffffff', 0.4), sh(...at(u1, 0.5), ...at(u0, 0.7), '#5a68b0', 0.6));
    form(c, quad(-0.11, TALL, 1.11, TALL + 0.11, -0.03), '#c7cdf0', sh(...at(1.1, TALL), ...at(0, TALL), '#5a68b0', 0.7));
    form(c, [at(1, 0, -0.03), at(1, TALL, -0.03), at(1, TALL, 0.16), at(1, 0, 0.16)], mixHex('#5a68b0', '#ffe09a', gold));
    // the leaf turns about the far jamb
    const angle = open * 0.8;
    const dir = [-ALONG[0] * Math.cos(angle) + INWARD[0] * Math.sin(angle), -ALONG[1] * Math.cos(angle) + INWARD[1] * Math.sin(angle)];
    const out = [-INWARD[0] * Math.cos(angle) - ALONG[0] * Math.sin(angle), -INWARD[1] * Math.cos(angle) - ALONG[1] * Math.sin(angle)];
    const hinge = [NEAR_JAMB[0] + ALONG[0], NEAR_JAMB[1] + ALONG[1]];
    const on = (a, y, lift = 0) => S.pt(hinge[0] + a * dir[0] + lift * out[0], y, hinge[1] + a * dir[1] + lift * out[1]);
    const face = (a0, y0, a1, y1, lift = 0) => [on(a0, y0, lift), on(a1, y0, lift), on(a1, y1, lift), on(a0, y1, lift)];
    const [dark, base, lit] = [mixHex('#123f44', '#5c3c2a', 0.5 * gold), mixHex('#23767a', '#8a6a4c', 0.35 * gold), mixHex('#8fdcd0', '#ffd88e', gold)];
    c.save();
    c.beginPath();
    trace(c, quad(-0.002, 0, 1.002, TALL));
    c.clip();
    form(c, [on(0.99, 0.005, -0.05), on(0.99, 0.005, 0), on(0.99, TALL - 0.01, 0), on(0.99, TALL - 0.01, -0.05)], mixHex(lit, '#ffe6a6', gold));
    form(c, face(0.01, 0.005, 0.99, TALL - 0.01), base, sh(...on(1, 1.9), ...on(0.2, 1.1), lit, 0.75), sh(...on(0, 0.3), ...on(0.6, 1), dark, 0.75));
    for (const [a0, a1] of [[0.13, 0.45], [0.55, 0.87]]) for (const [y0, y1] of [[0.18, 0.92], [1.12, 1.92]]) {
      form(c, face(a0, y0, a1, y1), dark, sh(...on(a0, y0), ...on(a0 + 0.12, y0 + 0.14), lit, 0.55));
      form(c, face(a0 + 0.028, y0 + 0.03, a1 - 0.022, y1 - 0.022), base, sh(...on(a1, y1), ...on(a0 + 0.05, y0 + 0.3), lit, 0.6), sh(...on(a0, y0), ...on(a1 - 0.1, y1 - 0.5), dark, 0.55));
    }
    const [kx, ky] = on(0.885, 1.13, 0.05);
    const kr = 46 * Math.max(0.55, 1 - 0.45 * open);
    if (open < 0.92) {
      form(c, circlePts(kx + 14, ky + 20, kr, 40), rgba('#0a2a30', 0.6));
      form(c, circlePts(kx, ky, kr, 40), P.g2, sh(kx - kr, ky - kr, kx + 0.4 * kr, ky + 0.3 * kr, P.g0, 0.95), sh(kx + kr, ky + kr, kx, ky, P.g4, 0.9));
    }
    c.restore();
    if (open < 0.03) { // light in the cracks
      const glow = 1 - open / 0.03;
      faded(c, rim * glow * (fallen >= 0 ? 1 : 0.35), (q) => {
        for (const line of [quad(-0.006, 0, 0.008, TALL), quad(0.99, 0, 1.002, TALL), quad(0, TALL - 0.014, 1, TALL)]) form(q, line, '#fff0c0');
        const [a, b] = [at(0, 1.3), at(1, 1.3)];
        halo(q, a[0], a[1], 300, '#ffd27a', 0.5, { flat: 2.6, grain: 0.3 });
        halo(q, b[0], b[1], 210, '#ffd27a', 0.5, { flat: 2.6, grain: 0.3 });
      });
    }
    const blown = (n) => blownLeaves(c, t, leaves, fallen, n);
    blown(0);
    if (fist) {
      const [dx, dy] = fist;
      const down = 720 * (1 - lift);
      const look = { pose: HAND.knock, look: WHO.brian.look, yaw: -90, roll: 74, elbow: [KNOCK[0] - 760, KNOCK[1] + 640 + down], l: 0.75 - 0.4 * gold, top: 0.5, r: 0.2 + 0.8 * gold, shade: 0.8 };
      const place = [KNOCK[0] + dx - 168, KNOCK[1] + dy + 70 + down];
      if (open < 0.3) { const far = Math.max(12, -dx * 0.55); faded(c, 0.62 * (1 - open / 0.3), (q) => within(q, quad(-0.7, 0, 1, TALL), (g) => form(g, handPath(place[0] + far, place[1] + 26 + 0.5 * far, 620, look), '#081a38'))); }
      hand(c, ...place, 620, look);
    }
    blown(1);
  });
}
/** Dry leaves: the wind takes them through the open door, when it slams they lose the wind and drop */
function blownLeaves(ctx, t, since, fallen, layer) {
  if (since < 0) return;
  const chance = prng(23 + layer);
  for (let i = 0; i < 11; i++) {
    const [a, b, d, e] = [chance(), chance(), chance(), chance()];
    const run = (fallen >= 0 ? since - fallen : since) * (0.62 + 0.3 * a) - 0.55 * b;
    if (run < 0) continue;
    const u = run % 1.15;
    const drop = fallen >= 0 ? 1500 * fallen ** 2 * (0.6 + 0.5 * e) : 0;
    const near = layer ? 1.5 : 0.95;
    const size = 40 * near * (0.7 + 0.6 * d) * (1 - 0.45 * lin(0.5, 1.1, u));
    const x = mix(-160, layer ? 1180 : 1420, u) + (fallen >= 0 ? 90 * (1 - Math.exp(-2 * fallen)) * (e - 0.6) : 0);
    const y = mix(120 + 820 * e, 330 + 330 * e, s2(lin(0, 1, u))) + 46 * Math.sin(6 * u + 9 * a) + drop;
    if (y > H + 80) continue;
    const spin = 7 * u + 4 * a + 3 * Math.max(0, fallen);
    const wide = 0.35 + 0.65 * Math.abs(Math.sin(5 * u + 8 * b + 4 * Math.max(0, fallen)));
    const [base, lit, dark] = [['#c98a3c', '#ffe0a0', '#6a3a34'], ['#a8644a', '#ffc68a', '#4a2540'], ['#8f8a4c', '#f4eab0', '#3c4234']][i % 3];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    form(ctx, (q) => blob(q, [[-size, 0, 1], [-0.35 * size, -0.5 * size * wide], [0.4 * size, -0.42 * size * wide], [size, 0, 1], [0.4 * size, 0.42 * size * wide], [-0.35 * size, 0.5 * size * wide]]), base, sh(-size * 0.4, -size * 0.6, 0, 0, lit, 0.8), sh(size, size * 0.5, 0, 0, dark, 0.6));
    form(ctx, limb([[-1.35 * size, 0.06 * size], [0.8 * size, 0]], [0.04 * size, 0.02 * size], 8), dark);
    ctx.restore();
  }
}

// ═════════════════════════ 3.30 · twelve stars are the bolts ═════════════════════════
const VAULT = { x: 960, y: 520, lid: 318, frame: 482 };
/** Where the wheel stops, radians */
const VAULT_END = 0;
const star = (x, y, r, turn = 0) => Array.from({ length: 10 }, (_, i) => { const a = turn - Math.PI / 2 + (i * Math.PI) / 5; const d = i % 2 ? 0.42 * r : r; return [x + d * Math.cos(a), y + d * Math.sin(a)]; });
/** One golden star. lift = how high it is above what it throws its shadow on, 1 = it lies on the wheel */
const goldStar = (c, x, y, big, turn = 0, lift = 1) => {
  form(c, star(x + 8 * lift, y + 12 * lift, big, turn), rgba('#070b2c', 0.55 / lift ** 0.5));
  form(c, star(x, y, big, turn), P.g2, sh(x - big, y - big, x + 0.3 * big, y + 0.2 * big, P.g0, 0.95), sh(x + big, y + big, x, y, P.g4, 0.75));
};
/** Where star i stands: turn = how far the wheel has gone (radians), shot 0..1 = driven into the wall */
export const starAt = (i, turn, shot) => { const a = turn + (i * TAU) / 12 - Math.PI / 2; const r = mix(VAULT.lid + 6, VAULT.frame - 62, shot); return [VAULT.x + r * Math.cos(a), VAULT.y + r * Math.sin(a), 47, a]; };
const vaultWall = () => still('vault wall', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.8 * Math.exp(-(((x - 420) / 760) ** 2) - ((y - 60) / 620) ** 2), [[0, '#0b1140'], [0.35, '#1d2c78'], [0.7, '#3f62c0'], [1, '#8fb0f0']], { grain: 0.3, seed: 81 }), 0, 0);
  for (const x of [250, 1670]) form(c, rect(x - 3, 0, x + 3, H), rgba('#0b1140', 0.6));
  for (const y of [60, 540, 1010]) form(c, rect(0, y - 3, W, y + 3), rgba('#0b1140', 0.45));
  for (const x of [220, 280, 1640, 1700]) for (let y = 110; y < H; y += 106) form(c, circlePts(x, y, 11, 20), '#2c45a0', sh(x - 11, y - 11, x + 3, y + 3, '#c3d4ff', 0.9), sh(x + 12, y + 12, x, y, '#0b1140', 0.8));
  const { x, y, frame, lid } = VAULT;
  form(c, circlePts(x + 26, y + 36, frame + 6, 90), rgba('#070b2c', 0.6));
  form(c, circlePts(x, y, frame, 120), '#5a6cb8', sh(x - 420, y - 420, x + 60, y + 60, '#e6edff', 0.85), sh(x + 420, y + 420, x + 40, y + 40, '#141c58', 0.95));
  form(c, circlePts(x, y, frame - 26, 120), '#4a5aa6', sh(x + 420, y + 420, x, y, '#a9bcf4', 0.7), sh(x - 420, y - 420, x - 80, y - 80, '#1a2466', 0.8));
  form(c, circlePts(x, y, lid + 24, 120), '#0a0f38', sh(x + 260, y + 260, x + 90, y + 90, '#24358c', 0.8));
});
const vaultZoom = (near) => 1 + 0.045 * near;
/** Where a star [x, y, r] of starAt() lies in the picture, the camera has come so near */
export const onVault = ([x, y, r], near) => [960 + (x - 960) * vaultZoom(near), 540 + (y - 540) * vaultZoom(near), r * vaultZoom(near)];
/** turn = radians of the wheel, shot(i) 0..1 = bolt i is in the wall, law 0..1 = the seal in the middle lights up · stars 0..1 = their size */
export function vault(ctx, t, { turn = 0, shot = () => 0, law = 0, jolt = 0, stars = 1, near = 0 }) {
  placed(ctx, [960 + 4 * jolt, 540], vaultZoom(near), [960, 540], (c) => {
    c.drawImage(vaultWall(), 0, 0, W, H);
    const { x, y, lid, frame } = VAULT;
    for (let i = 0; i < 12; i++) { // the sockets wait where the wheel will stop
      const a = (i * TAU) / 12 - Math.PI / 2 + VAULT_END;
      const [sx, sy] = [x + (frame - 62) * Math.cos(a), y + (frame - 62) * Math.sin(a)];
      form(c, circlePts(sx, sy, 60, 40), '#0c1240', sh(sx + 50, sy + 50, sx, sy, '#8fa6ea', 0.7));
    }
    for (let i = 0; i < 12; i++) { // rods
      const out = shot(i);
      const [sx, sy, , a] = starAt(i, turn, out);
      const [bx, by] = [x + (lid - 60) * Math.cos(a), y + (lid - 60) * Math.sin(a)];
      if (stars > 0) form(c, limb([[bx, by], [sx, sy]], [23, 23], 8), '#8c9ad8', sh(bx - 20, by - 20, bx + 10, by + 10, '#eef3ff', 0.7));
    }
    // the lid is the flat machine itself, seen from above
    form(c, circlePts(x + 14, y + 20, lid + 4, 110), rgba('#070b2c', 0.75));
    form(c, circlePts(x, y, lid, 120), '#7f90d4', sh(x - 300, y - 300, x + 80, y + 80, '#f2f6ff', 0.95), sh(x + 300, y + 300, x + 20, y + 20, '#26348a', 0.9));
    form(c, circlePts(x, y, lid - 22, 120), '#8d9ede', sh(x + 260, y + 260, x, y, '#dfe8ff', 0.6), sh(x - 260, y - 260, x - 40, y - 40, '#4456a8', 0.6));
    form(c, circlePts(x, y, lid - 32, 120), '#6b7cc8', sh(x - 260, y - 260, x + 60, y + 60, '#dfe8ff', 0.75), sh(x + 280, y + 280, x + 30, y + 30, '#2a3890', 0.8));
    placed(c, [x, y], 1, [0, 0], (q) => { // wheel spokes of light turn with it
      for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; form(q, [[250 * Math.cos(a - 0.02), 250 * Math.sin(a - 0.02)], [276 * Math.cos(a - 0.02), 276 * Math.sin(a - 0.02)], [276 * Math.cos(a + 0.02), 276 * Math.sin(a + 0.02)], [250 * Math.cos(a + 0.02), 250 * Math.sin(a + 0.02)]], '#26348a'); }
    }, turn);
    form(c, circlePts(x, y - 178, 30, 40), '#1c2a72', sh(x - 30, y - 210, x, y - 176, '#5b78cc', 0.8));
    form(c, circlePts(x, y - 178, 15, 30), mixHex('#8fe6ff', P.g1, law));
    halo(c, x, y - 178, 90, mixHex('#8fe6ff', P.g1, law), 0.5);
    type(c, 'EUROPE', x, y - 18, { size: 128, align: 'center', color: '#0c1447' });
    form(c, rect(x - 150, y + 14, x + 150, y + 18), '#0c1447');
    type(c, 'LOCKED BY LAW', x, y + 82, { size: 50, font: 'sans', weight: 700, sp: 2, align: 'center', color: '#0c1447' });
    if (stars > 0) for (let i = 0; i < 12; i++) {
      const [sx, sy, r] = starAt(i, turn, shot(i));
      goldStar(c, sx, sy, r * stars);
      const hit = shot(i);
      if (hit > 0.9) halo(c, sx, sy, 110, P.g1, 0.24 * law, { grain: 0.3 });
    }
  });
}

// ═════════════════════════ 3.31 · the line on the road ═════════════════════════
export const LOW_SUN = [1216, 474, 128];
const ROADSIDE = { x: 0, h: 1.05, d: 2.2, yh: 540, f: 1300 };
const LINE_Z = 1.75;
const desert = () => still('desert road', (c) => {
  const S = stage(ROADSIDE);
  const [sx, sy, sr] = LOW_SUN;
  c.drawImage(plate(W, 560, (x, y) => 0.08 + 0.42 * (y / 540) ** 1.4 + 0.6 * Math.exp(-(((x - sx) / 620) ** 2) - ((y - sy) / 300) ** 2), [[0, '#2a2e78'], [0.25, '#6a4a94'], [0.5, '#c4688a'], [0.75, '#f29a72'], [1, '#ffd690']], { grain: 0.26, seed: 91 }), 0, 0);
  form(c, circlePts(sx, sy, sr, 80), '#ffe9ac', sh(0, sy + sr, 0, sy - 0.4 * sr, '#ffb26a', 0.7));
  // table mountains, the light behind them
  const mesa = (pts, base, lit, x0, x1) => form(c, pts, base, sh(x1, 0, x0, 0, lit, 0.75));
  mesa([[-20, 560], [40, 420], [70, 330], [330, 326], [356, 410], [440, 560]], '#5a3f86', '#c4688a', 100, 440);
  mesa([[420, 560], [500, 470], [520, 420], [690, 418], [706, 470], [800, 560]], '#7a4f90', '#e08a80', 520, 800);
  mesa([[1480, 560], [1530, 440], [1550, 372], [1790, 368], [1816, 440], [1940, 520], [1940, 560]], '#5a3f86', '#e08a80', 1760, 1480);
  c.drawImage(plate(W, 545, (x, y) => 0.12 + 0.2 * Math.exp(-y / 120) + 0.62 * Math.exp(-(((x - sx - (y * 0.1)) / (330 + y)) ** 2) - (y / 360) ** 2), [[0, '#3a2a6a'], [0.35, '#8a4a7a'], [0.7, '#d9806e'], [1, '#ffc88a']], { grain: 0.34, seed: 92 }), 0, 538);
  const road = (u) => [S.pt(u, 0, -1.4), S.pt(u, 0, 60)];
  form(c, [road(-2.1)[0], road(2.1)[0], road(2.1)[1], road(-2.1)[1]], '#3b3674', sh(0, 545, 0, 800, '#e79a86', 0.75), sh(-200, 1080, 700, 900, '#191a52', 0.8));
  for (const u of [-1.95, 1.95]) form(c, [S.pt(u - 0.04, 0, -1.4), S.pt(u + 0.04, 0, -1.4), S.pt(u + 0.04, 0, 60), S.pt(u - 0.04, 0, 60)], '#e8c8d8');
  for (let z = 4.2; z < 40; z += 2.6) form(c, [S.pt(-0.05, 0, z), S.pt(0.05, 0, z), S.pt(0.05, 0, z + 1.3), S.pt(-0.05, 0, z + 1.3)], '#ffe0a8');
  // cacti with long shadows towards us
  for (const [X, Z, tall] of [[-4.6, 5.2, 2], [6.6, 9, 2.2], [-7, 12, 2.4], [9.5, 13, 2]]) {
    const [x, y] = S.pt(X, 0, Z); const k = S.k(Z);
    form(c, [[x - 0.1 * k, y], [x + 0.1 * k, y], [x + (x - sx) * 0.5 + 0.2 * k, y + 0.9 * k], [x + (x - sx) * 0.5 - 0.1 * k, y + 0.9 * k]], rgba('#2a1f5c', 0.6));
    const green = ['#2f4a7c', X < 0 ? 1 : -1];
    for (const arm of [[[0, 0], [0, -tall]], [[0, -0.9], [0.42, -0.95], [0.44, -1.45]], [[0, -0.7], [-0.4, -0.72], [-0.42, -1.2]]]) form(c, limb(arm.map(([a, b]) => [x + a * k, y + b * k]), arm.map(() => 0.12 * k), 30), green[0], sh(x + 0.5 * green[1] * k, 0, x - 0.05 * k * green[1], 0, '#ffb58a', 0.8));
  }
  // the billboard
  const [bx0, by0, bx1, by1] = [136, 96, 852, 392];
  for (const x of [250, 730]) form(c, rect(x - 10, by1, x + 10, 640), '#2a2358', sh(x + 12, 0, x - 2, 0, '#ffb58a', 0.8));
  form(c, rect(bx0 - 14, by0 - 14, bx1 + 14, by1 + 14), '#2a2358', sh(bx1 + 20, 0, bx1 - 60, 0, '#ffb58a', 0.8));
  form(c, rect(bx0, by0, bx1, by1), '#fbe9d2', sh(bx1, by1, bx0 + 200, by0, '#ffc890', 0.6), sh(bx0, by0, bx0 + 260, by1, '#b89ac8', 0.5));
  type(c, 'AMERICA', (bx0 + bx1) / 2, 224, { size: 128, align: 'center', color: '#1f2a7a' });
  form(c, rect(276, 250, 712, 254), '#1f2a7a');
  type(c, 'DEPENDS ON YOUR STATE', (bx0 + bx1) / 2, 326, { size: 44, font: 'sans', weight: 700, sp: 0.6, align: 'center', color: '#1f2a7a' });
  // the line across, and its sign
  form(c, [S.pt(-2.1, 0, LINE_Z - 0.17), S.pt(2.1, 0, LINE_Z - 0.17), S.pt(2.1, 0, LINE_Z + 0.17), S.pt(-2.1, 0, LINE_Z + 0.17)], '#fff3dc', sh(1220, 800, 700, 830, '#ffffff', 0.5));
  const [px, py] = S.pt(2.36, 0, 2.4); const k = S.k(2.4); // just behind its right end, whole in the picture
  form(c, rect(px - 7, py - 1.0 * k, px + 7, py), '#2a2358', sh(px - 8, 0, px + 4, 0, '#ffb58a', 0.8));
  form(c, (q) => q.roundRect(px - 0.62 * k, py - 1.42 * k, 1.24 * k, 0.52 * k, 14), '#2c49b8', sh(px - 0.7 * k, 0, px, 0, '#8fa9ff', 0.7));
  type(c, 'STATE LINE', px, py - 1.1 * k, { size: 46, font: 'sans', weight: 700, align: 'center', color: '#fff3dc' });
});
/** The padlock on its lid. (x, y) = middle of its foot, w = width · open 0..1 the shackle jumps up */
function padlock(ctx, x, y, w, open) {
  scaled(ctx, x, y, w / 200, (c) => {
    const up = 74 * bk(open, 2.2);
    const turn = 0.5 * s2(lin(0.35, 1, open));
    placed(c, [62, -150 - up], 1, [62, -150], (q) => { for (const [wide, colour] of [[34, '#6a78c0'], [18, '#eef2ff']]) { q.strokeStyle = colour; q.lineWidth = wide; q.lineCap = 'butt'; q.beginPath(); q.moveTo(-62, -150 + 66 * (1 - open)); q.lineTo(-62, -190); q.arc(0, -190, 62, Math.PI, 0); q.lineTo(62, -60); q.stroke(); } }, -turn);
    form(c, (q) => q.roundRect(-100, -150, 200, 150, 26), P.g2, sh(110, -150, -10, -40, P.g0, 0.95), sh(-110, 0, 0, -80, P.g4, 0.85));
    form(c, circlePts(0, -88, 21, 30), '#4a2a30');
    form(c, [[-9, -84], [9, -84], [16, -34], [-16, -34]], '#4a2a30');
  });
}
/** roll 0..1 = from the front edge to the line · open 0..1 = the lock */
export function stateLine(ctx, t, { roll = 1, open = 0, near = 0, sun = 1 }) {
  const S = stage(ROADSIDE);
  const Z = mix(-0.35, LINE_Z, roll);
  const [x, y] = S.pt(mix(0.55, 0.22, roll), 0, Z);
  const w = 1.06 * S.k(Z);
  placed(ctx, [1010, 700], 1 + 0.06 * near, [1010, 700], (c) => {
    c.drawImage(desert(), 0, 0, W, H);
    const [sx, sy, sr] = LOW_SUN;
    halo(c, sx, sy, sr * (3.4 + 0.12 * Math.sin(1.3 * t)), '#fff0c0', 0.5 * sun, { grain: 0.3 });
    // the shadow comes towards us
    form(c, [[x - 0.5 * w, y - 0.02 * w], [x + 0.5 * w, y - 0.02 * w], [x + 0.5 * w - 0.1 * w, y + 0.62 * w], [x - 0.64 * w, y + 0.62 * w]], rgba('#1a1650', 0.62));
    scaled(c, x, y, w / 700, (q) => disc(q, { x: 0, y: 0, w: 700, h: 118 }, { eye: 0.7 }));
    form(c, (q) => q.ellipse(x, y - 0.17 * w, w / 2, 0.1 * w, 0, 0, 7), null, sh(x + 0.1 * w, y - 0.3 * w, x, y - 0.13 * w, '#ffdf9e', 0.9));
    form(c, (q) => q.ellipse(x - 0.02 * w, y - 0.145 * w, 0.17 * w, 0.03 * w, 0, 0, 7), rgba('#1a1650', 0.45));
    padlock(c, x, y - 0.15 * w, 0.33 * w, open);
    if (open > 0) { const flash = Math.sin(Math.PI * lin(0, 1, open)); halo(c, x, y - 0.33 * w, 0.5 * w, '#fff3c4', 0.5 * flash); }
  });
}

// ═════════════════════════ 3.32, 3.33 · the drop from the very first picture ═════════════════════════
/** The drop hangs here at first, stays in the middle while we fall with it and hits the tile here, px and radius */
export const DROP = { x: 960, y: 500, r: 128, hits: 792 };
const FALL = { sill: 2330, wall: 2760 }; // px below the first picture: sill of the window, foot of the wall
/** One drop, its middle at (x, y): long ≥ 1 pulls it upwards · neck = [y where it still hangs, thickness 0..1, 0..1 how far it is drawn thin]: the water it hangs from runs into it without an edge */
function bigDrop(ctx, x, y, r, long, tilt = 0, neck = null) {
  const body = (size, shift) => (c) => {
    c.moveTo(0, size + shift);
    c.bezierCurveTo(-size * 1.32, size + shift, -size * 1.04, -size * 0.75 + shift, 0, -size * long * 1.3 + shift);
    c.bezierCurveTo(size * 1.04, -size * 0.75 + shift, size * 1.32, size + shift, 0, size + shift);
  };
  const hangsBy = (share) => {
    const [top, thick, thin] = [neck[0] - y, neck[1] * share, neck[2]];
    const low = -0.8 * r;
    return limb([[0, top], [0, top + 60], [0, mix(top + 60, low, 0.5)], [0, low]], [70, mix(44, 32, thin), mix(25, 8, thin), mix(34, 20, thin)].map((one) => one * thick), 60);
  };
  placed(ctx, [x, y], 1, [0, 0], (c) => {
    form(c, body(r, 0), '#3f63c9', sh(r, r, 0, 0, '#1b2f8c', 0.7));
    if (neck) form(c, hangsBy(1), '#3f63c9');
    form(c, body(r * 0.8, r * 0.06), '#7fa6f2', sh(-r, -r, r * 0.2, r * 0.3, '#dfeaff', 0.8));
    if (neck) form(c, hangsBy(0.6), '#7fa6f2', sh(-20, 0, 8, 0, '#dfeaff', 0.8));
    within(c, body(r * 0.8, r * 0.06), (q) => { // the window stands upside down in it
      if (r < 40) return;
      for (const [a0, a1] of [[-0.42, -0.03], [0.03, 0.42]]) for (const [b0, b1] of [[-0.06, 0.24], [0.3, 0.58]]) form(q, (g) => { g.moveTo(a0 * r, b0 * r); g.quadraticCurveTo(((a0 + a1) / 2) * r, (b0 + 0.05) * r, a1 * r, b0 * r); g.lineTo(a1 * 0.9 * r, b1 * r); g.quadraticCurveTo(((a0 + a1) / 2) * r, (b1 + 0.08) * r, a0 * 0.9 * r, b1 * r); g.closePath(); }, '#ffd468', sh(0, 0.6 * r, 0, 0, '#fffdf4', 0.85));
    });
    form(c, (q) => q.ellipse(-0.36 * r, -0.28 * r, 0.12 * r, 0.24 * r, 0.5, 0, 7), '#fffdf4');
  }, tilt);
}
/** The upper end of the ride: gold window, his brush, his fist */
const highUp = () => still('brush at the window', (c) => {
  c.fillStyle = '#ffdf86';
  c.fillRect(0, 0, W, 2900);
  c.drawImage(plate(W, 2900, (x, y) => 0.3 + 0.62 * Math.exp(-(((x - 1080) / 640) ** 2) - ((y - 700) / 900) ** 2), [[0, '#d98f46'], [0.35, '#f2bc5c'], [0.7, '#ffdf86'], [1, '#fff4c8']], { grain: 0.26, seed: 101, step: 2 }), 0, 0, W, 2900);
  for (const x of [330, 1010, 1690]) form(c, rect(x - 15, 0, x + 15, FALL.sill), '#5a3a5c', sh(x + 18, 0, x - 4, 0, '#ffcf8a', 0.7));
  for (const y of [110, 850, 1590]) form(c, rect(0, y - 14, W, y + 14), '#5a3a5c', sh(0, y - 16, 0, y + 4, '#ffcf8a', 0.7));
  // foam slides down the glass
  const r = prng(6);
  const suds = Array.from({ length: 120 }, () => { const u = r(); return [120 + 900 * r() + 300 * u, 40 + 560 * u ** 2.2 * (0.4 + r()), mix(10, 44, r() ** 3)]; });
  for (const [grow, dx, dy, colour] of [[5, 6, 10, rgba('#a8642e', 0.5)], [0, 0, 0, '#f0dcc6'], [-6, -3, -4, '#fffdf4']]) form(c, (q) => { for (const [x, y, s] of suds) if (s + grow > 0) { q.moveTo(x + dx + s + grow, y + dy); q.arc(x + dx, y + dy, s + grow, 0, 7); } }, colour);
  for (const [x, y, long, r] of [[210, 700, 420, 13], [590, 900, 600, 10], [1240, 520, 760, 12], [1530, 1000, 500, 15], [830, 1500, 520, 11], [1800, 1300, 600, 12], [420, 1640, 430, 14]]) { // water runs down the glass
    form(c, limb([[x, y - long], [x + 14, y - 0.6 * long], [x - 6, y - 0.3 * long], [x, y]], [1, 0.35 * r, 0.6 * r, 0.8 * r], 50), rgba('#fff8dc', 0.75));
    form(c, circlePts(x, y, r, 20), '#a9c6ff', sh(x - r, y - r, x, y, '#ffffff', 0.9));
  }
  // the sill, the tiled wall below it
  c.drawImage(plate(W, 520, (x, y) => 0.12 + 0.5 * Math.exp(-(((x - 960) / 700) ** 2) - (y / 260) ** 2), [[0, '#0a1140'], [0.4, '#1c2f86'], [0.75, '#3f62c0'], [1, '#9db8ee']], { grain: 0.3, seed: 102 }), 0, FALL.sill, W, 520);
  for (let x = 20; x < W; x += 188) form(c, rect(x, FALL.sill, x + 5, 2900), rgba('#0a1140', 0.7));
  for (let y = FALL.sill + 130; y < 2900; y += 188) form(c, rect(0, y, W, y + 5), rgba('#0a1140', 0.7));
  for (const [x, w, h, base, lit] of [[300, 120, 300, '#3f62c0', '#cfe0ff'], [450, 96, 220, '#8a5a9e', '#ffd0c0'], [1500, 150, 250, '#2f7a86', '#c4f4ea']]) { // bottles on it, black against the light but for their edge
    form(c, (q) => q.roundRect(x, FALL.sill - 30 - h, w, h, 22), base, sh(x + w, 0, x + 0.4 * w, 0, lit, 0.8), sh(x, 0, x + 0.3 * w, 0, '#141c58', 0.7));
    form(c, rect(x + 0.3 * w, FALL.sill - 74 - h, x + 0.7 * w, FALL.sill - 28 - h), '#e8ddf0', sh(x, 0, x + 0.6 * w, 0, '#6a5a9e', 0.7));
  }
  form(c, rect(-10, FALL.sill - 30, W + 10, FALL.sill + 26), '#e8ddf0', sh(0, FALL.sill - 34, 0, FALL.sill, '#fff7dc', 0.9), sh(0, FALL.sill + 30, 0, FALL.sill + 6, '#6a5a9e', 0.8));
}, W, 2900);
const wetFloor = () => still('wet tile', (c) => {
  // one tile as large as a square, the gold window lies in it upside down
  const top = 0;
  const at = (u, v) => { const z = 1 / mix(1, 0.36, v); return [960 + (u - 0.5) * 1080 * (1 / z) * 2.4 / 1, top + 800 * ((1 / z - 0.36) / 0.64)]; };
  const quad = (u0, v0, u1, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
  c.fillStyle = '#0a1140';
  c.fillRect(0, 0, W, 820);
  for (let i = -3; i < 4; i++) for (let j = 0; j < 2; j++) {
    const one = quad(i + 0.012, j ? 0.9 : -0.35, i + 0.988, j ? 1.4 : 0.885);
    form(c, one, i ? '#152263' : '#1d2f7c', sh(...at(i + 0.5, 1.1), ...at(i + 0.5, 0.2), '#3f62c0', i ? 0.4 : 0.6));
  }
  within(c, quad(-0.8, -0.35, 1.8, 1.4), (q) => {
    const wavy = (u0, v0, u1, v1) => { const n = 60; const p = []; const w = (u, v) => at(u + 0.0035 * Math.sin(v * 44 + u * 9), v); for (let i = 0; i <= n; i++) p.push(w(mix(u0, u1, i / n), v0)); for (let i = 0; i <= n; i++) p.push(w(u1, mix(v0, v1, i / n))); for (let i = n; i >= 0; i--) p.push(w(mix(u0, u1, i / n), v1)); for (let i = n; i >= 0; i--) p.push(w(u0, mix(v0, v1, i / n))); return p; };
    halo(q, 960, 330, 900, '#ffc66e', 0.4, { flat: 0.5, grain: 0.3 });
    for (const [u0, u1] of [[0.14, 0.48], [0.52, 0.86]]) for (const [v0, v1] of [[0.44, 0.78], [0.04, 0.4], [-0.35, 0.0]]) form(q, wavy(u0, v0, u1, v1), '#f0b254', sh(...at(0.5, 0.0), ...at(0.5, 0.7), '#fff0ba', 0.95), sh(...at(0.5, 0.95), ...at(0.5, 0.55), '#8a5a72', 0.6));
  });
  for (const v of [0.9]) form(c, quad(-3, v, 4, v + 0.012), '#070b2c');
  for (const u of [0, 1]) form(c, quad(u - 0.01, -0.35, u + 0.01, 1.4), '#070b2c');
}, W, 820);
/**
 * One ride straight down. heavy 0..1 = the drop fills up · fall 0..1 = the way down · hit = seconds since it touched the tile (−1 not yet)
 * step 0..1 = your foot comes down · slip = seconds since it lost the hold (−1 not yet) · near = zoom of the first picture
 */
export function gravity(ctx, t, { heavy = 1, fall = 0, hit = -1, step = 0, slip = -1 }) {
  const last = FALL.wall - 250; // how far the camera goes
  const down = last * fall;
  ctx.save();
  ctx.translate(0, -down);
  ctx.drawImage(highUp(), 0, 0, W, 2900);
  if (down < 1000) { // his brush, his hand
    const wob = 3 * Math.sin(2 * t);
    scaled(ctx, 1530, 70 + wob, 1, (c) => {
      halo(c, -330, 200, 420, '#a8642e', 0.4, { grain: 0.3 });
      brush(c, 0, 0, 1500, { roll: 183, l: 0.6, r: 1, shade: 0.8, light: '#ffe39a' });
    });
    hand(ctx, 1800, 30 + wob, 560, { kind: 'robot', pose: HAND.grip, yaw: 150, roll: -100, elbow: [2300, -160], l: 1, r: 0.6, shade: 0.9 });
  }
  ctx.translate(0, FALL.wall);
  if (down > 1300) ctx.drawImage(wetFloor(), 0, 0, W, 820);
  ctx.restore();
  const ground = FALL.wall - down;
  if (hit >= 0) { // rings over the whole tile
    within(ctx, rect(0, ground, W, H), (c) => {
      for (let i = 0; i < 4; i++) {
        const u = (hit - 0.13 * i) / 1.5;
        if (u <= 0 || u >= 1) continue;
        const r = 940 * (1 - (1 - u) ** 2.1);
        for (const [grow, colour, a] of [[0, '#fff6d0', 0.95], [0.045, '#0c1a5a', 0.6]]) { c.strokeStyle = rgba(colour, a * (1 - u) ** 1.2); c.lineWidth = mix(17, 5, u); c.beginPath(); c.ellipse(DROP.x, DROP.hits, r * (1 + grow) + 4, (r * (1 + grow) + 4) * 0.3, 0, 0, 7); c.stroke(); }
      }
    });
    const chance = prng(44);
    for (let i = 0; i < 17; i++) { // the crown
      const [a, b, d] = [chance(), chance(), chance()];
      const go = (i / 16) * 2 - 1;
      const [vx, vy] = [go * (240 + 300 * a), -(520 + 640 * b) * (1.15 - 0.6 * Math.abs(go))];
      const y = DROP.hits + vy * hit + 1150 * hit * hit;
      if (y > DROP.hits + 60 * d - 10) continue;
      bigDrop(ctx, DROP.x + vx * hit, y, mix(9, 25, d), 1 + 0.2 * Math.abs(vy + 2300 * hit) / 700, Math.atan2(vx, -(vy + 2300 * hit)) + (vy + 2300 * hit > 0 ? 0 : 0));
    }
  } else {
    const swell = mix(0.72, 1, s2(heavy));
    const long = 1 + 0.55 * s2(lin(0.4, 1, heavy)) * (1 - lin(0, 0.16, fall)) + 0.5 * lin(0.1, 0.9, fall);
    const y = mix(DROP.y - 40 + 40 * heavy, DROP.y, 1) + (DROP.hits - DROP.y - 60) * lin(0.86, 1, fall) ** 1.6;
    const bead = s2(lin(0.1, 0.85, heavy)); // the small ones swell with it and let go with it
    if (bead > 0) for (const [dx, up, r, slow] of [[-420, -190, 26, 0.86], [330, -330, 20, 0.8], [560, 120, 34, 0.92], [-650, 210, 18, 0.84], [-220, 420, 15, 0.9]]) bigDrop(ctx, DROP.x + dx, y + up - (1 - slow) * down * 0.55 + 260 * lin(0, 0.2, fall) - 260, r * bead, mix(1.1, 1.5, lin(0, 0.08, fall))); // each a little slower or faster
    halo(ctx, DROP.x, y, 330, '#fff4c8', 0.35);
    bigDrop(ctx, DROP.x, y, DROP.r * swell, long, 0, fall < 0.03 ? [150, 1 - lin(0, 0.03, fall), s2(heavy)] : null);
  }
  if (step > 0) yourFeet(ctx, t, step, slip);
}
/** One of your legs from the side. (x, y) = under the heel, turn = the sole, knee and hip in px */
function yourLeg(ctx, x, y, turn, knee, hip, dim) {
  const trousers = ['#26357c', '#8fa4f0', '#0c1440'];
  form(ctx, limb([hip, knee, [x + 34 * Math.cos(turn) + 60 * Math.sin(turn), y - 118 * Math.cos(turn) + 20 * Math.sin(turn)]], [128, 98, 66], 60), trousers[0], sh(Math.max(hip[0], knee[0]) + 150, 0, knee[0], 0, trousers[1], 0.5 - 0.3 * dim), sh(Math.min(hip[0], x) - 130, 0, x + 10, 0, trousers[2], 0.8));
  placed(ctx, [x, y], 1.12, [0, 0], (c) => {
    form(c, (q) => blob(q, [[-34, -14, 1], [-44, -78], [-24, -142], [66, -146], [112, -96], [214, -74], [318, -50], [348, -14, 1]]), '#33407e', sh(330, -110, 130, -20, '#b4c4ff', 0.8), sh(-40, 0, 60, -60, '#121a50', 0.8));
    form(c, rrPts(-42, -20, 396, 24, 10), '#e8ecff', sh(360, 0, 100, 0, '#fff3cc', 0.8), sh(-50, 0, 40, 0, '#6a78c0', 0.7));
    for (let i = 0; i < 3; i++) form(c, limb([[80 + 32 * i, -112 + 13 * i], [116 + 32 * i, -70 + 6 * i]], [5, 5], 6), '#e8ecff');
  }, turn);
}
/** 3.33: the first foot lands on the wet spot and shoots away, the second one follows it into the air, and with a last swing all of you flies up out of the picture. The camera then looks after you: there is never a second you below */
function yourFeet(ctx, t, step, slip) {
  const ground = DROP.hits + 34;
  const go = Math.max(0, slip);
  ctx.save();
  ctx.translate(0, -900 * (1 - s2(lin(0, 0.5, step)))); // coat and shoes come from above
  const away = 1500 * go ** 1.7;
  const [x1, y1] = [mix(420, 700, s2(step)) + away, mix(300, ground, step ** 1.7) - 620 * Math.max(0, go - 0.12) ** 1.5];
  const second = Math.max(0, go - 0.17);
  const [x2, y2] = [mix(-240, 250, s2(step)) + 1500 * second ** 1.45, ground + 40 - 1150 * second ** 1.45];
  if (slip >= 0) { // the bright streak it wipes into the water
    const end = Math.min(W + 200, x1 + 300);
    form(ctx, limb([[640, ground + 8], [mix(640, end, 0.6), ground + 12], [end, ground + 2]], [3, 24, 34], 40).map(([x, y]) => [x, ground + (y - ground) * 0.55 * lin(0, 0.15, go)]), '#fff6d0', sh(620, 0, 1300, 0, '#7fa6f2', 0.8));
    const chance = prng(31);
    for (let i = 0; i < 22; i++) { const [a, b, d] = [chance(), chance(), chance()]; const age = go - 0.5 * a * 0.5; if (age <= 0) continue; const y = ground - 20 - (300 + 760 * b) * age + 1100 * age * age; if (y < ground + 60 * d) bigDrop(ctx, 720 + 1500 * (0.5 * a) ** 1.7 * 0.6 + (420 + 1050 * d) * age, y, mix(7, 22, d), 1.35, 1 - 1.5 * age); }
  }
  const under = step * (1 - lin(0, 0.3, go));
  if (step > 0.4 && under > 0) form(ctx, (q) => q.ellipse(x1 + 170, ground + 12, 250 * step, 24 * step, 0, 0, 7), rgba('#050a30', 0.6 * under));
  ctx.translate(120 * lin(0.56, 1.02, go) ** 2, -1500 * lin(0.56, 1.04, go) ** 2.1);
  yourLeg(ctx, x2, y2, -0.75 * lin(0, 0.4, second) + 0.25 * (1 - s2(step)), [x2 - 60 - 180 * second, y2 - 430 + 120 * second], [120 + 260 * go, 90 + 130 * go], 1);
  yourLeg(ctx, x1, y1, (-0.34 * (1 - step ** 3)) - 0.5 * lin(0.05, 0.4, go), [x1 - 120 - 220 * go, y1 - 400 + 90 * go], [330 + 380 * go, 20 + 160 * go], 0);
  // the hem of the coat
  const hem = [180 * go, 120 * go];
  form(ctx, (q) => blob(q, [[-60 + hem[0], -80, 1], [640 + 2 * hem[0], -80, 1], [650 + 2.4 * hem[0], 60 + hem[1]], [560 + 2 * hem[0], 190 + hem[1] + 10 * Math.sin(5 * t)], [300 + hem[0], 230 + hem[1]], [20 + hem[0], 200 + hem[1] + 12 * Math.sin(5 * t + 1)]]), '#f5a91c', sh(700 + 2 * hem[0], 60, 300, 60, '#ffe08a', 0.8), sh(-60, 200, 200, 60, '#a85a1e', 0.75));
  ctx.restore();
}

// ═════════════════════════ 3.34, 3.35 · half a second in the air: you, then he ═════════════════════════
const FLYING_ROOM = { x: -0.55, h: 0.85, d: 9, yh: 690, f: 1900 };
/** You in the air, on your back, head to the left. (x, y) = the hip, h = your height in px. Nothing about you moves */
function youInTheAir(ctx, x, y, h) {
  const [coat, deep, lit] = ['#f5a91c', '#a4551c', '#ffe79a'];
  const legs = ['#26357c', '#8fa4f0', '#0c1440'];
  const skin = WHO.you.look?.skin ?? ['#b67d57', '#f4c18b', '#68402f'];
  scaled(ctx, x, y, h / 1000, (c) => {
    const shoe = (px, py, turn, dim) => placed(c, [px, py], 0.36, [0, 0], (q) => {
      form(q, (g) => blob(g, [[-34, -14, 1], [-44, -78], [-24, -150], [66, -150], [112, -96], [214, -74], [318, -50], [348, -14, 1]]), '#33407e', sh(330, -110, 60, -20, '#ffe7a8', 0.85), sh(-40, 0, 90, -60, '#121a50', dim));
      form(q, rrPts(-42, -20, 396, 26, 10), '#e8ecff', sh(360, 0, 100, 0, '#fff3cc', 0.8), sh(-50, 0, 60, 0, '#6a78c0', 0.7));
    }, turn);
    const leg = (pts, r, dim) => form(c, limb(pts, r, 60), legs[0], sh(560, -200, 330, 0, '#ffe7a8', 0.55 - 0.3 * dim), sh(0, -200, 120, 20, legs[1], 0.45 - 0.2 * dim), sh(200, 160, 230, 20, legs[2], 0.85));
    const arm = (pts, dim) => {
      form(c, limb(pts, [46, 40, 32], 40), coat, sh(pts[0][0] + 90, pts[0][1], pts[1][0], pts[1][1], lit, 0.7 - 0.4 * dim), sh(pts[1][0] - 60, pts[1][1] + 60, pts[1][0] + 10, pts[1][1], deep, 0.8));
      const [hx, hy] = pts[2];
      const a = Math.atan2(hy - pts[1][1], hx - pts[1][0]);
      placed(c, [hx, hy], 1, [0, 0], (q) => { form(q, circlePts(20, 0, 25, 30), skin[0], sh(50, 20, 0, 0, skin[1], 0.8)); for (const f of [-0.75, -0.25, 0.2, 0.62]) form(q, limb([[26, 24 * f], [66, 46 * f]], [9, 7], 10), skin[0], sh(70, 20, 30, 0, skin[1], 0.8)); form(q, limb([[8, 14], [30, 48]], [9, 7], 10), skin[0]); }, a);
    };
    // far side first
    arm([[-285, -70], [-388, -226], [-352, -388]], 1);
    leg([[0, 10], [225, 52], [420, 116]], [82, 62, 42], 1);
    shoe(446, 142, -0.62, 0.8);
    // the coat, blown up like a sail
    form(c, (q) => blob(q, [[-350, -96], [-250, -150], [-160, -300], [20, -436], [190, -452], [300, -392], [262, -300], [246, -214], [160, -120], [128, 0], [70, 84], [-80, 108], [-260, 88], [-362, 34]]), coat,
      sh(330, -420, 90, -210, lit, 0.95), sh(-300, 130, -60, -60, deep, 0.85), sh(-330, -140, -160, -120, '#ffc94e', 0.5));
    form(c, (q) => blob(q, [[-150, -286], [18, -420], [180, -440], [292, -386], [150, -330], [20, -230], [-60, -120], [-120, -90]]), rgba('#7a3f2a', 0.55), sh(250, -430, 60, -280, '#ffc94e', 0.7)); // its lining
    for (const fold of [[[-30, -250], [60, -160], [90, -60]], [[70, -300], [150, -210], [160, -140]], [[-200, -80], [-60, -20], [60, 30]]]) form(c, limb(fold, [2, 9, 2], 30), rgba(deep, 0.6));
    leg([[20, -10], [250, -74], [462, -170]], [88, 66, 44], 0);
    shoe(492, -160, -0.86, 0.7);
    // head: hair away from us, no face
    form(c, limb([[-330, -20], [-400, -46]], [40, 34], 12), skin[0], sh(-380, 20, -360, -40, skin[2], 0.8));
    form(c, (q) => blob(q, [[-520, -86], [-486, -150], [-420, -160], [-372, -118], [-374, -56], [-420, -6], [-486, -10], [-522, -42]]), skin[0], sh(-370, -170, -440, -80, skin[1], 0.85), sh(-440, 10, -440, -70, skin[2], 0.6));
    form(c, (q) => blob(q, [[-548, -84], [-540, -140], [-496, -178], [-486, -134], [-466, -84], [-444, -46], [-430, 4], [-486, 22], [-536, -14]]), '#232d6e', sh(-430, -190, -520, -90, '#a9b8f4', 0.85), sh(-480, 30, -490, -60, '#0c1238', 0.8)); // hair flies back
    arm([[-262, -50], [-268, -236], [-150, -372]], 0);
  });
}
/** Drops that stand still in the air. a list of [x, y, r, turn] */
const FROZEN = [[1180, 742, 30, 0.9], [1262, 640, 17, 1.2], [1100, 842, 20, 0.7], [1370, 760, 24, 1.3], [1010, 780, 14, 0.4], [1310, 520, 13, 1.5], [420, 640, 13, -0.5], [560, 790, 18, -0.2], [1450, 610, 16, 1.4], [1220, 860, 12, 0.8], [340, 470, 10, -0.8], [1560, 720, 13, 1.5]];
const flyingRoom = () => bath({ view: FLYING_ROOM, curtain: null });
/** The hard shadow on the floor, nine points in the same order: yours, and his, wide 0.62 … 1.5 */
const YOUR_SHADOW = [[470, 1000], [600, 984], [800, 978], [980, 982], [1180, 996], [1210, 1008], [1000, 1016], [820, 1024], [620, 1018]];
const hisShadow = (wide, k = 1) => [[-820, 30], [-560, -44], [-120, -70], [330, -58], [800, -22], [860, 20], [420, 66], [-160, 84], [-600, 74]].map(([x, y]) => [880 + x * wide * k, 962 + y * wide * 1.35 * k]);
const floorShadow = (c, points, a) => form(c, (q) => blob(q, points), rgba('#04071f', a));
/** The drops that stand in the air and glint, and the dust. his 0..1 = they make room for him */
function hangingDrops(c, t, his) {
  for (const [x0, y0, r0, turn] of FROZEN) {
    const [x, y, r, live] = [x0 + 60 * his, y0 + 110 * his, r0 * (1 + 0.1 * his), 0.5 + 0.5 * Math.sin(1.7 * t + x0)];
    bigDrop(c, x, y, r, 1.5, -turn);
    if (live > 0.7) halo(c, x - 0.3 * r, y - 0.3 * r, 1.6 * r, '#ffffff', (live - 0.7) * 1.6);
  }
  dust(c, t, [500, 40, 1800, 900], { n: 60, size: 1.2 });
}
/** How far the camera has come to you and to him, one after the other */
const airZoom = { you: (near) => 1 + 0.03 * near, he: (near) => 1 + 0.035 * near };
/** Where you hang (the hip) and how tall you are, px of 3.34 */
const HANG = { x: 860, y: 640, h: 850 };
/** 3.34. words 0..1 */
export function youHang(ctx, t, { words = 1, near = 0 }) {
  placed(ctx, [960, 540], airZoom.you(near), [960, 560], (c) => {
    const room = flyingRoom();
    room.back(c);
    if (words > 0) room.onWall(c, (q) => { faded(q, s2(words), (g) => type(g, 'HALF A SECOND', 112, 194, { size: 114, color: '#dfe6ff' })); });
    room.front(c, t);
    halo(c, 1560, 330, 900, '#ffd97a', 0.2, { grain: 0.3 });
    floorShadow(c, YOUR_SHADOW, 0.9); // small and sharp, straight below you
    c.drawImage(youFixed(), 0, 0, W, H);
    hangingDrops(c, t, 0);
  });
}
const BIG = { x: 1600, y: 560, h: 1370 };
const hisPose = () => {
  const up = (x, y, z, f) => ({ at: [x, y, z], fingers: f, palm: [0, 1, 0.2], hand: 'open' });
  return { yaw: 82, tip: -1.5, sit: 0.24, eyes: 0, l: 0.35, r: 1, shade: 1, light: '#ffe39a', nod: -0.2, ground: false, left: up(230, -880, 330, [0.4, -0.7, 1]), right: up(250, -690, 400, [0.4, 0.2, 1]) };
};
const youFixed = () => still('you in the air', (q) => youInTheAir(q, HANG.x, HANG.y, HANG.h));
const heFixed = () => still('he in the air', (q) => {
  brush(q, 660, 150, 640, { roll: -24, l: 0.6, r: 1, shade: 0.9, light: '#ffe39a' });
  giant(q, BIG.x, BIG.y, BIG.h, hisPose());
});
const outline = (name, picture) => still(`${name}, only the outline`, (q) => { q.drawImage(picture(), 0, 0, W, H); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#0b0f3c'; q.fillRect(0, 0, W, H); });
/** A little of the morning on the tiles behind his head, so it does not sink into the dark */
const onTheTiles = (c, a) => { if (a > 0) halo(c, 560, 430, 600, '#5f7cf0', 0.34 * a, { grain: 0.35 }); };
/** 3.35: grow 0..1 = his shadow takes the bath · light 0..1 is left of the morning */
export function heHangs(ctx, t, { grow = 0, near = 0 }) {
  placed(ctx, [960, 540], airZoom.he(near), [960, 560], (c) => {
    const room = flyingRoom();
    room.back(c);
    room.front(c, t);
    halo(c, 1560, 330, 900, '#ffd97a', 0.2, { grain: 0.3 });
    onTheTiles(c, 1);
    // the shadow: over the whole floor, then up the wall and the tub
    const wide = mix(0.62, 1.5, grow);
    floorShadow(c, hisShadow(wide, 1.06), 0.45);
    floorShadow(c, hisShadow(wide), 0.9);
    if (grow > 0) { // it takes the light away, so it is multiplied: laid over like paint it would be fog
      c.save();
      c.globalCompositeOperation = 'multiply';
      c.globalAlpha *= 0.94 * s2(grow);
      c.drawImage(plate(W, H, (x, y) => mix(0.12, 1, lin(-60, 900, y)) * (0.78 + 0.22 * lin(1900, 900, x)), [[0, '#aab4ea'], [0.35, '#6a78c4'], [0.7, '#36408e'], [1, '#141a56']], { grain: 0.34, seed: 121 }), 0, 0);
      c.restore();
      faded(c, 0.26 * s2(grow), (q) => { q.fillStyle = '#141c62'; q.fillRect(-60, -60, W + 120, H + 120); });
    }
    c.drawImage(heFixed(), 0, 0, W, H);
    hangingDrops(c, t, 1);
  });
}

// ═════════════════════════ 3.36, 3.39, 3.40 · with Henry's eyes ═════════════════════════
/** The foot of his bed, seen from the pillow: two posts and a board. Whoever stands there stands behind it */
const footBoard = () => still('foot of the bed', (c) => {
  const [wood, lit, deep] = ['#4a3258', '#c98a64', '#1a1138'];
  form(c, rect(566, 660, 1314, 860), wood, sh(1330, 0, 760, 0, lit, 0.7), sh(560, 0, 900, 0, deep, 0.75), sh(0, 860, 0, 720, deep, 0.6));
  for (const x of [700, 1180]) form(c, rect(x - 3, 676, x + 3, 860), rgba(deep, 0.6));
  form(c, rrPts(548, 636, 784, 30, 12), wood, sh(1340, 620, 800, 660, '#ffce94', 0.85), sh(540, 0, 860, 0, deep, 0.6));
  for (const x of [566, 1314]) {
    form(c, rrPts(x - 19, 604, 38, 260, 10), wood, sh(x + 22, 0, x - 12, 0, lit, 0.9), sh(x - 20, 0, x, 0, deep, 0.6));
    form(c, circlePts(x, 594, 23, 30), wood, sh(x + 24, 578, x - 8, 600, '#ffce94', 0.95), sh(x - 24, 616, x, 596, deep, 0.6));
  }
});
/** How he stands over us in 3.36: his feet, his height, his lens. sway in radians, over 0..1 = he leans out above the bed */
const OVER_US = { x: 956, y: 1390, h: 1170 };
const overUs = (sway, over, t) => {
  const hang = (s) => ({ at: [330 - 150 * sway * s, -430 - 260 * sway * s, 110 + 90 * over], fingers: [0.16, 0.9, 0.35], palm: [-0.4, 0.3, -0.8], elbow: [1, 0.1, -0.5], hand: 'open' });
  return { yaw: -5, eye: 250, far: 1000, bow: 0.34 + 0.16 * over, lean: 1.1 * sway, tilt: -1.6 * sway, nod: 0.3, sway: 260 * sway, l: 0.1, r: 1, shade: 0.95, light: '#ffcf86', t, left: hang(-1), right: hang(1) };
};
/** Mirrored in his visor: the bed from its foot, somebody small in it, and the lamp beside him */
const usInTheVisor = (seen, t) => (c, { w, h }) => faded(c, seen, (q) => {
  const k = h / 100; // the glass is 100 high
  scaled(q, 0, 0, k, (g) => {
    halo(g, 34, -4, 62, '#ffc864', 0.85 * (1 + 0.03 * Math.sin(2.1 * t)));
    form(g, [[-31, 60], [31, 60], [19, -26], [-19, -26]], '#8a5a5c', sh(34, 0, -10, 0, '#ffce94', 0.8)); // the bed
    form(g, rrPts(-17, -25, 34, 17, 7), '#e6e2f0', sh(20, -20, -8, -10, '#ffffff', 0.9)); // the pillow, his head on it
    form(g, circlePts(0, -14, 7.4, 24), '#c98f69', sh(9, -18, -3, -12, '#ffd3a2', 0.9));
    form(g, (r) => blob(r, [[-7, -14], [-7, -20], [0, -23.5], [7, -20], [7, -14], [3, -18], [-3, -18]]), '#a9a2c0');
    form(g, (r) => blob(r, [[-20, -8], [-8, -11], [8, -11], [20, -8], [29, 60, 1], [-29, 60, 1]]), '#7f95c0', sh(32, 0, -14, 10, '#ffe2b0', 0.8), sh(-32, 40, -6, 20, '#47598f', 0.7));
    form(g, [[33, -20], [43, -20], [47, -5], [29, -5]], '#ffc864', sh(38, -4, 38, -18, '#fff3c4', 0.95)); // the lamp
    form(g, limb([[38, -5], [38, 14]], [2, 1.4], 6), '#3a2850');
  });
});
/** What falls on us in 3.39, as a shadow on the blanket: his legs still at the end of the bed, his arms thrown forward, his head at our chin */
const FALLEN = { x: 940, y: 560 }; // the foot of the bed, from here it grows
const fallenShape = () => still('what falls on us', (c) => {
  const ink = '#0a0d30';
  for (const s of [-1, 1]) {
    const X = (x) => FALLEN.x + s * x;
    form(c, limb([[X(146), 560], [X(118), 650], [X(70), 740]], [40, 56, 74], 40), ink); // legs, over his feet
    form(c, limb([[X(236), 812], [X(400), 826], [X(524), 900]], [64, 50, 40], 40), ink); // arms
    form(c, limb([[X(524), 900], [X(606), 950]], [40, 34], 20), ink);
    form(c, circlePts(X(262), 812, 76, 40), ink); // shoulders
    form(c, limb([[X(600), 942], [X(660), 962]], [44, 50], 14), ink); // hands
    for (const [x, y, r] of [[748, 938, 13], [762, 974, 14], [742, 1008, 14], [700, 1026, 13], [606, 1018, 14]]) form(c, limb([[X(650), 966], [X(x), y]], [24, r], 12), ink);
    form(c, rrPts(X(166) - 20, 900, 40, 92, 16), ink); // ears
  }
  form(c, (q) => blob(q, [[830, 700], [1050, 700], [1096, 762], [1190, 786], [1150, 838], [1010, 856], [870, 856], [730, 838], [690, 786], [784, 762]]), ink); // trunk
  form(c, rect(886, 830, 994, 880), ink);
  form(c, (q) => q.ellipse(940, 948, 160, 98, 0, 0, 7), ink); // head
});
/** share 0..1 = how far it has come over the blanket */
const fallsOnUs = (c, share) => {
  const [wide, long] = [mix(0.62, 1, share), mix(0.08, 1, share)];
  for (const [k, a] of [[1.035, 0.4], [1, 0.8]]) faded(c, a, (q) => q.drawImage(fallenShape(), FALLEN.x - FALLEN.x * wide * k, FALLEN.y - FALLEN.y * long * k, W * wide * k, H * long * k));
};
/** The view from the pillow: a little nearer to the end, up 0..1 = the eyes go up to his head */
const fromThePillow = (near, up) => [1 + 0.04 * near, 606 - 52 * up];
/** 3.36: he stands at the end of the bed again, on two legs, up to the ceiling. sway = radians, over 0..1 = he leans out over us, seen 0..1 = we lie in his visor, name 0..1
 *  3.39: there = false, shadow 0..1 = his shadow has climbed over the blanket · up 0..1 = the eyes on him instead of the blanket · him(q) paints him instead, for the way into 3.37 */
export function atTheFoot(ctx, t, { sway = 0, over = 0, seen = 0, name = 0, shadow = 0, dim = 0, there = true, near = 0, up = 0, him = null }) {
  const [zoom, level] = fromThePillow(near, up);
  placed(ctx, [960, 540], zoom, [960, level], (c) => {
    henryPillow(c, t, {
      shadow, dim, cast: fallsOnUs,
      foot: (q) => {
        if (name > 0) placed(q, [570, 140], 1, [0, 0], (g) => { // his name over his door
          faded(g, s2(name), (r) => {
            form(r, rect(-160, -46, 152, 56), rgba('#04071f', 0.55));
            form(r, rect(-154, -52, 154, 48), '#4a4480', sh(175, 76, -40, -20, '#ffc98a', 0.9));
            form(r, rect(-145, -43, 145, 39), '#b4acd8', sh(166, 66, -90, -30, '#ffedcc', 0.95));
            type(r, 'HENRY EVANS', 0, 11, { size: 36, font: 'sans', weight: 700, align: 'center', color: '#141c50' });
          });
        });
        if (him) him(q);
        else if (there) giant(q, OVER_US.x, OVER_US.y, OVER_US.h, { ...overUs(sway, over, t), reflect: usInTheVisor(seen, t) });
        q.drawImage(footBoard(), 0, 0, W, H);
      },
    });
  });
}
// 3.36 from the side of the bed: Henry on his pillow, and over him, from the end of the bed, somebody three times as high who has to keep his balance on two legs
const SIDE_ON = (near) => ({ x: mix(0.0, 0.05, near), h: 0.92, d: mix(3.1, 2.98, near), yh: 646, f: 1540 });
const BY_THE_BED = { X: -1.2, Z: 1.75, h: 2.86 }; // metres: where his feet are, how high he is
const WAVER = { left: { at: [420, -600, -70], fingers: [0.9, 0.2, -0.2], palm: [0, 1, 0.3], elbow: [0.3, 0.6, -1], hand: 'open' }, right: { at: [330, -800, 330], fingers: [0.3, -0.35, 1], palm: [0, 0.9, 0.5], elbow: [1, 0.8, 0], hand: 'open' } };
/** sway −1..1 = how he swings on his feet · over 0..1 = he tips far out over the bed · arms 0..1 = they row for balance */
const overHim = ({ sway = 0, over = 0, arms = 0 }, t) => ({ yaw: 68, tip: 0.07 + 0.055 * sway + 0.34 * over, bow: 0.14 + 0.12 * over, nod: -0.12 - 0.1 * over, tilt: 0.12 * sway, left: { mix: [null, WAVER.left, arms] }, right: { mix: [null, WAVER.right, arms] }, l: 0.22, r: 1, shade: 0.66, light: '#ffcf86', t });
const spotByTheBed = (room) => { const { x, y, k } = room.at.floor(BY_THE_BED.X, BY_THE_BED.Z); return [x, y, BY_THE_BED.h * k]; };
/** him(q) paints him instead, for the way into 3.37, and falls 1..0 takes his shadow off the blanket */
export function overHisBed(ctx, t, { sway = 0, over = 0, arms = 0, near = 0, him = null, falls = 1 } = {}) {
  const room = henryRoom({ view: SIDE_ON(near), hour: 0.1, nod: 0.25 + 0.75 * over, neat: true, evenMoon: true }); // he looks up at him
  const [x, y, h] = spotByTheBed(room);
  const pose = overHim({ sway, over, arms }, t);
  room.back(ctx, t);
  if (him) him(ctx);
  else giant(ctx, x, y, h, pose);
  room.bed(ctx, t);
  const { k } = room.at.blanket; // px per metre at the bed
  const at = (cx, cy) => [room.at.foot.x + ((cx - BED_FOOT[0]) * k) / 100, room.at.foot.y + ((cy - BED_FOOT[1]) * k) / 100];
  if (falls > 0) framed(ctx, (q) => blob(q, [[158, -104], [142, -104], [124, -97], [100, -92], [72, -95], [46, -87], [28, -91], [14, -103], [4, -97], [-4, -74], [-5, -44], [-3, -27, 1], [24, -31], [48, -26], [80, -32], [112, -27], [140, -33], [159, -31, 1], [165, -60], [167, -84]].map(([cx, cy, sharp]) => [...at(cx, cy), ...(sharp ? [sharp] : [])])), (c) => faded(c, 0.55 * falls, (q) => { // the moon stands behind him in the window: what falls on the blanket is he
    onItsPage(q, (z) => { z.translate(x - 34, y + 10); z.transform(1.05, 0, -0.06, 0.47, 0, 0); giant(z, 0, 0, h, { ...pose, mode: 'flat', tint: '#0b123f' }); });
  }));
  // his name, on the rail of his bed
  const [px, py] = at(167, -50.5);
  placed(ctx, [px, py], k / 348, [0, 0], (q) => {
    form(q, (g) => g.roundRect(-164, -26, 336, 84, 9), rgba('#060825', 0.5));
    form(q, (g) => g.roundRect(-170, -34, 340, 84, 9), '#4a4480', sh(190, 50, -40, -20, '#ffc98a', 0.95));
    form(q, (g) => g.roundRect(-161, -25, 322, 66, 5), '#c6bfe2', sh(186, 40, -90, -20, '#fff0d4', 0.95));
    for (const dx of [-148, 148]) form(q, circlePts(dx, 8, 5.5, 14), '#8a6a5c', sh(dx + 6, 2, dx - 2, 8, '#fff0c4', 0.9)); // two screws
    type(q, 'HENRY EVANS', 0, 21, { size: 38, font: 'sans', weight: 800, sp: 1, align: 'center', color: '#141c50' });
  });
}
const BED_FOOT = [0, -80];
/** 3.40: which of the four lamps hangs there, turned = seconds since it came round, words 0..1 */
export function sameCeiling(ctx, t, { which, turned = 9, words = 0, near = 0 }) {
  henryCeiling(ctx, t, {
    which, swap: 'turn', turned, zoom: 1 + 0.05 * near,
    letters: (c) => faded(c, s2(words), (q) => {
      type(q, 'MORE THAN', 846, 176, { size: 40, font: 'sans', weight: 700, sp: 4, color: '#c3cdf6' });
      type(q, '20 YEARS', 836, 330, { size: 176, color: '#fff0cf' });
    }),
  });
}

// ═════════════════════════ 3.37, 3.38 · two push puppets ═════════════════════════
const SHELF = 868;
const WHEELED = { x: 560 };
const LEGGED = { x: 1190 };
const TOY = { shell: ['#7c8ad0', '#e8edff', '#2f3a86'], wood: ['#a8684e', '#ffce94', '#54304c'], dark: '#141a52' };
/** The turned wooden base with its button on the left. in 0..1 = the button is pushed */
function toyBase(c, x, pressed) {
  form(c, (q) => q.ellipse(x + 40, SHELF + 4, 220, 24, 0, 0, 7), rgba('#0a0d30', 0.55));
  const bx = x - 168 + 34 * pressed;
  form(c, (q) => q.roundRect(bx - 34, SHELF - 100, 90, 70, 14), P.g2, sh(bx + 10, SHELF - 104, bx, SHELF - 60, P.g0, 0.9), sh(bx - 40, SHELF - 20, bx, SHELF - 60, P.g4, 0.8));
  form(c, (q) => { q.moveTo(x - 160, SHELF - 124); q.lineTo(x + 160, SHELF - 124); q.lineTo(x + 168, SHELF - 8); q.quadraticCurveTo(x, SHELF + 22, x - 168, SHELF - 8); q.closePath(); }, TOY.wood[0], sh(x + 180, 0, x - 30, 0, TOY.wood[1], 0.9), sh(x - 175, 0, x - 60, 0, TOY.wood[2], 0.8));
  for (const y of [-100, -18]) form(c, limb([[x - 164, SHELF + y], [x, SHELF + y + 14], [x + 164, SHELF + y]], [3, 3, 3], 24), TOY.wood[2]);
  form(c, (q) => q.ellipse(x, SHELF - 124, 160, 21, 0, 0, 7), '#c98a64', sh(x + 160, 0, x - 60, 0, '#ffe2b4', 0.85));
  type(c, 'STOP', x, SHELF - 34, { size: 66, font: 'sans', weight: 800, sp: 4, align: 'center', color: '#fff0d4' });
}
/** One wooden bead limb between two points */
const bead = (c, a, b, r0, r1, colours = TOY.shell) => form(c, limb([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b], [r0, (r0 + r1) / 2 + 3, r1], 40), colours[0], sh(Math.max(a[0], b[0]) + r0 * 1.2, Math.min(a[1], b[1]) - r0, (a[0] + b[0]) / 2 - 4, (a[1] + b[1]) / 2, colours[1], 0.85), sh(Math.min(a[0], b[0]) - r0, Math.max(a[1], b[1]) + r0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, colours[2], 0.75));
const strings = (c, a, b) => { for (const d of [-9, 9]) { c.strokeStyle = '#fff0d4'; c.lineWidth = 4; c.beginPath(); c.moveTo(a[0] + d, a[1]); c.lineTo(b[0] + d, b[1]); c.stroke(); } };
function toyHead(c, x, y, turn) {
  placed(c, [x, y], 1, [0, 0], (q) => {
    form(q, circlePts(0, -58, 62, 50), TOY.shell[0], sh(70, -110, -10, -50, TOY.shell[1], 0.9), sh(-64, 0, -10, -50, TOY.shell[2], 0.7));
    form(q, (g) => blob(g, [[6, -96], [50, -92], [62, -58], [44, -26], [6, -24], [-4, -60]]), TOY.dark, sh(70, -100, 24, -60, '#5b78cc', 0.6));
    form(q, circlePts(-30, -56, 17, 24), TOY.shell[0], sh(-10, -70, -34, -50, TOY.shell[1], 0.8));
  }, turn);
}
/** roll = px it stands beside the middle of its base, the wheels turn with it · tilt = radians its body lags behind */
function wheeledToy(c, x, roll, tilt = 0) {
  const y = SHELF - 128;
  const at = x + roll;
  for (const s of [-1, 1]) placed(c, [at + s * 62, y - 34], 1, [0, 0], (q) => { form(q, circlePts(0, 0, 36, 40), TOY.dark); for (let i = 0; i < 3; i++) form(q, limb([[-30 * Math.cos((i * Math.PI) / 3), -30 * Math.sin((i * Math.PI) / 3)], [30 * Math.cos((i * Math.PI) / 3), 30 * Math.sin((i * Math.PI) / 3)]], [4.5, 4.5], 6), i ? P.g3 : '#fff0d4'); form(q, circlePts(0, 0, 12, 20), P.g2); }, roll / 36);
  placed(c, [at, y - 40], 1, [at, y - 40], (q) => {
    form(q, (g) => g.roundRect(at - 106, y - 92, 212, 52, 24), TOY.shell[0], sh(at + 120, y - 100, at - 40, y - 60, TOY.shell[1], 0.85), sh(at - 110, y - 40, at - 40, y - 60, TOY.shell[2], 0.7));
    bead(q, [at, y - 88], [at, y - 300], 24, 20);
    form(q, (g) => g.roundRect(at - 74, y - 352, 148, 84, 34), TOY.shell[0], sh(at + 80, y - 360, at - 20, y - 300, TOY.shell[1], 0.9), sh(at - 80, y - 260, at - 20, y - 300, TOY.shell[2], 0.7));
    bead(q, [at + 50, y - 312], [at + 150, y - 268], 20, 15);
    form(q, limb([[at + 158, y - 290], [at + 186, y - 274], [at + 160, y - 250]], [8, 8, 8], 14), TOY.dark);
    strings(q, [at, y - 350], [at, y - 372]);
    toyHead(q, at, y - 366, 1.5 * tilt);
  }, tilt);
}
/** fold = [ankles, knees, hip, shoulders] 0..1 each, one after another it goes slack */
function leggedToy(c, x, fold, wobble) {
  const y = SHELF - 128;
  const [f1, f2, f3, f4] = fold;
  const point = ([px, py], a, long) => [px + long * Math.sin(a), py - long * Math.cos(a)];
  const ring = ['#3a56b8', '#8fa9ff', '#1b2a78'];
  const legs = [[-34, 1], [34, 0]].map(([dx, back]) => {
    const foot = [x + dx, y - 14];
    const knee = point([foot[0], foot[1] - 16], 1.2 * f1 + wobble - 0.08 * back * f1, 128);
    return { foot, knee, back };
  });
  const hipOf = (knee) => point(knee, -1.15 * f2 + wobble * 1.6, 132);
  const hips = legs.map(({ knee }) => hipOf(knee));
  const hip = [(hips[0][0] + hips[1][0]) / 2, (hips[0][1] + hips[1][1]) / 2];
  const lean = 1.98 * f3 + wobble * 2.2;
  const shoulder = point(hip, lean, 176);
  const arm = (dx, back) => { const a = mix(Math.PI - 0.16 + 0.1 * back, Math.PI + 0.55 - 0.2 * back, f4) + wobble * 3; const e = point([shoulder[0] + dx, shoulder[1]], a - 0.25 * (1 - f4), 92); const h = point(e, a + 0.1, 84); if (!back && f3 < 1) form(c, limb([[shoulder[0] + dx - 12, shoulder[1] + 16], [e[0] - 16, e[1] + 4], [h[0] - 16, h[1] + 4]], [24, 24, 20], 24), null, sh(e[0] - 14, e[1], e[0] - 46, e[1] + 12, TOY.shell[2], 0.85 * (1 - f3))); bead(c, [shoulder[0] + dx, shoulder[1]], e, 25, 20); bead(c, e, h, 21, 17); form(c, circlePts(h[0], h[1] + 6, 21, 24), TOY.shell[0], sh(h[0] + 22, h[1] - 12, h[0], h[1], TOY.shell[1], 0.8)); };
  arm(-10, 1);
  legs.forEach(({ foot, knee }, i) => {
    form(c, (q) => blob(q, [[foot[0] - 34, foot[1] + 14, 1], [foot[0] - 34, foot[1] - 14], [foot[0], foot[1] - 30], [foot[0] + 40, foot[1] - 14], [foot[0] + 56, foot[1] + 14, 1]]), ring[0], sh(foot[0] + 60, foot[1] - 30, foot[0], foot[1], ring[1], 0.7));
    bead(c, [foot[0], foot[1] - 22], knee, 27, 25);
    for (const u of [0.12, 0.36, 0.6]) { const [px, py] = [mix(foot[0], knee[0], u), mix(foot[1] - 22, knee[1], u)]; const a = Math.atan2(knee[1] - foot[1] + 22, knee[0] - foot[0]) + Math.PI / 2; const [ux, uy] = [Math.cos(a) * 28, Math.sin(a) * 28]; form(c, limb([[px - ux, py - uy], [px + ux, py + uy]], [8, 8], 8), ring[0], sh(px + 30, py - 10, px, py, ring[1], 0.6)); }
    bead(c, knee, hips[i], 28, 32);
    form(c, circlePts(...knee, 13, 20), P.g2, sh(knee[0] + 12, knee[1] - 12, knee[0], knee[1], P.g0, 0.9));
  });
  // the trunk
  const [ux, uy] = [Math.sin(lean), -Math.cos(lean)];
  const [vx, vy] = [Math.cos(lean), Math.sin(lean)];
  const on = (a, b) => [hip[0] + ux * a + vx * b, hip[1] + uy * a + vy * b];
  form(c, (q) => blob(q, [on(-26, -52), on(60, -86), on(170, -84), on(204, -40), on(204, 40), on(170, 84), on(60, 86), on(-26, 52)]), TOY.shell[0], sh(...on(170, 110), ...on(90, -10), TOY.shell[1], 0.85), sh(...on(0, -100), ...on(80, -20), TOY.shell[2], 0.75));
  strings(c, on(204, 0), on(222, 0));
  toyHead(c, ...on(214, 0), lean + 0.5 * f4);
  arm(14, 0);
}
/** The small wooden bed beside the base with somebody in it */
function toyBed(c, x) {
  form(c, (q) => q.ellipse(x + 150, SHELF + 4, 210, 20, 0, 0, 7), rgba('#0a0d30', 0.55));
  for (const [px, h] of [[x - 18, 104], [x + 318, 176]]) form(c, (q) => q.roundRect(px - 12, SHELF - h, 24, h, 9), TOY.wood[0], sh(px + 14, 0, px - 8, 0, TOY.wood[1], 0.9));
  form(c, rect(x - 14, SHELF - 62, x + 318, SHELF - 36), TOY.wood[0], sh(x + 330, 0, x + 60, 0, TOY.wood[1], 0.7));
  form(c, rrPts(x - 6, SHELF - 84, 320, 26, 10), '#e6e2f0');
  form(c, (q) => blob(q, [[x + 226, SHELF - 86], [x + 246, SHELF - 124], [x + 300, SHELF - 130], [x + 308, SHELF - 84]]), '#ffffff', sh(x + 220, SHELF - 80, x + 270, SHELF - 106, '#a3acd8', 0.7));
  form(c, circlePts(x + 256, SHELF - 118, 27, 34), '#c98f69', sh(x + 284, SHELF - 144, x + 250, SHELF - 112, '#ffd3a2', 0.8));
  form(c, (q) => blob(q, [[x + 250, SHELF - 146], [x + 278, SHELF - 142], [x + 286, SHELF - 116], [x + 272, SHELF - 100], [x + 268, SHELF - 124]]), '#6f687c');
  form(c, (q) => blob(q, [[x - 10, SHELF - 48, 1], [x - 10, SHELF - 96], [x + 20, SHELF - 116], [x + 110, SHELF - 104], [x + 200, SHELF - 114], [x + 236, SHELF - 96], [x + 232, SHELF - 48, 1], [x + 110, SHELF - 42]]), '#6f86b4', sh(x + 250, SHELF - 130, x + 60, SHELF - 80, '#d3e0f6', 0.8), sh(x, SHELF - 30, x + 40, SHELF - 90, '#2f3c6c', 0.7));
}
/** The thumb that pushes: its tip on the button. way 0..1 = in the picture, pressed 0..1 */
function thumbOn(c, x, way, pressed) {
  const tip = [x - 206 + 34 * pressed - 620 * (1 - s2(way)), SHELF - 62 + 640 * (1 - s2(way))];
  const look = { pose: HAND.thumb, look: WHO.engineer?.look ?? WHO.brian.look, side: 'right', yaw: 0, roll: 78, elbow: [tip[0] - 760, tip[1] + 460], l: 0.2, r: 1, top: 0.6, shade: 0.75 };
  hand(c, ...aim(tip, 'thumb', 470, look), 470, look);
}
/**
 * 3.37, 3.38: legged = false leaves the base on the right empty · cam = x of the middle of the picture · first, second = { way, pressed } of the thumb · roll = px the wheels still go to and fro · fold = the four joints of the one with legs · wobble = radians · quote 0..1 = the card has come up, lines = 0..1 for each of its lines, signed 0..1
 */
export function pushPuppets(ctx, t, { legged = true, cam = 960, zoom = 1, first = {}, second = {}, roll = 0, tilt = 0, fold = [0, 0, 0, 0], wobble = 0, quote = 0, lines = [0, 0, 0, 0], signed = 0 }) {
  placed(ctx, [960, 540], zoom, [cam, 540], (c) => {
    c.drawImage(still('toy shelf', (q) => {
      q.drawImage(plate(3000, H, (x, y) => 0.1 + 0.8 * Math.exp(-(((x - 1500) / 1100) ** 2) - ((y - 330) / 470) ** 2), [[0, '#0b0f3a'], [0.35, '#2a2a6c'], [0.65, '#75568a'], [0.85, '#c98a7c'], [1, '#ffd092']], { grain: 0.3, seed: 131, step: 2 }), 0, 0, 3000, H);
      form(q, rect(0, SHELF - 34, 3000, H), '#7a4a58', sh(0, SHELF - 36, 0, SHELF + 60, '#ffc88c', 0.75), sh(0, H, 0, SHELF + 40, '#2a1c4c', 0.8));
      form(q, rect(0, SHELF + 96, 3000, SHELF + 104), '#2a1c4c');
    }, 3000, H), -300, 0);
    toyBase(c, WHEELED.x, first.pressed ?? 0);
    wheeledToy(c, WHEELED.x, roll, tilt);
    toyBed(c, LEGGED.x + 192);
    toyBase(c, LEGGED.x, second.pressed ?? 0);
    if (legged) leggedToy(c, LEGGED.x, fold, wobble);
    if (quote > 0) { // the card leans against the wall
      const [x0, y0, w, h] = [1746, 190, 720, 560];
      const words = ['“collapses on', 'anything under it,', 'including', 'the patient.”'];
      const up = 1 - bk(quote, 1.1);
      placed(c, [x0 + w / 2, y0 + h + 90 + 700 * up], 1, [w / 2, h], (q) => {
        form(q, rect(18, 26, w + 22, h + 6), rgba('#1c1240', 0.5));
        form(q, rect(0, 0, w, h), '#fff3d8', sh(0, 0, 420, 300, '#ffffff', 0.6), sh(w, h, w - 340, h - 260, '#d9ae88', 0.55));
        words.forEach((line, i) => faded(q, lines[i], (g) => type(g, line, 62, 128 + 92 * i, { size: 88, color: '#1b2560' })));
        faded(q, signed, (g) => { form(g, rect(64, 452, 200, 456), '#1b2560'); type(g, 'HENRY EVANS · IEEE SPECTRUM', 64, 506, { size: 34, font: 'sans', weight: 700, sp: 1, color: '#1b2560' }); });
      }, -0.018);
    }
    if (first.way > 0) thumbOn(c, WHEELED.x, first.way, first.pressed);
    if (second.way > 0) thumbOn(c, LEGGED.x, second.way, second.pressed);
    dust(c, t, [cam - 860, 60, cam + 860, 800], { n: 44, seed: 9 });
  });
}

// ═════════════════════════ 3.41 to 3.43 · his room from the side ═════════════════════════
/** Things of his room that can slide away: table, stool, slippers = metres they have gone to the left */
function clutter(c, room, { table = 0, stool = 0, slippers = 0 }) {
  const put = (X, Z, draw) => { const { x, y, k } = room.at.floor(X, Z); if (x > -260) scaled(c, x, y, k / 100, draw); };
  const steel = ['#6f7fc4', '#e6ecff', '#232f72'];
  const fall = (q, x0, x1, long, deep = 0.7) => form(q, [[x1, 2], [x1 - 6, -4], [x0, -4], [x0 - long, -8], [x0 - long, 5], [x0, 2]], null, sh(x1, 0, x0 - 0.9 * long, 0, '#05071f', deep)); // the lamp is as low as they are: long shadows run away from it
  put(-1.55 - table, 1.0, (q) => {
    fall(q, -36, 42, 170, 0.8);
    for (const x of [-34, 34]) form(q, circlePts(x, -4, 4.5, 16), '#141a52');
    form(q, rrPts(-40, -13, 80, 6, 3), steel[0], sh(44, 0, -10, 0, steel[1], 0.8));
    form(q, rect(-34, -86, -28, -10), steel[0], sh(-27, 0, -33, 0, steel[1], 0.8));
    form(q, rrPts(-40, -92, 84, 7, 3), '#a8684e', sh(50, 0, -20, 0, '#ffce94', 0.85));
    form(q, rect(6, -108, 30, -92), '#e6e2f0', sh(32, 0, 8, 0, '#ffffff', 0.8)); // two books
    form(q, rect(2, -101, 34, -92), '#3f63c9', sh(36, 0, 8, 0, '#9fb8f4', 0.7));
  });
  put(-2.45 - stool, 1.5, (q) => {
    fall(q, -20, 24, 150, 0.8);
    for (const [a, b] of [[-14, -20], [14, 20], [0, 2]]) form(q, limb([[a, -46], [b, 0]], [2.6, 2.2], 8), '#a8684e', sh(b + 4, 0, a - 3, 0, '#ffce94', 0.8));
    form(q, rrPts(-22, -53, 44, 9, 4), '#a8684e', sh(24, 0, -14, 0, '#ffce94', 0.85));
  });
  put(-0.95 - slippers, 0.45, (q) => {
    for (const [dx, dy] of [[0, 0], [24, 3]]) placed(q, [dx, dy], 1, [0, 0], (g) => { fall(g, -12, 17, 34, 0.9); form(g, (r) => blob(r, [[-15, -1, 1], [-15, -5], [-2, -8], [10, -9], [17, -2, 1]]), '#a8474a', sh(18, -9, -5, -4, '#ff9d78', 0.85)); form(g, (r) => r.ellipse(-6, -6.5, 7, 2.2, -0.15, 0, 7), '#3a1838'); });
  });
}
/** A glass with a straw for the gripper, origin = where it is held, units of pole() */
const glassWithStraw = (c) => {
  form(c, limb([[14, 30], [30, -86], [74, -112]], [5, 5, 5], 20), '#ffe39a');
  form(c, [[-38, -52], [38, -52], [30, 62], [-30, 62]], rgba('#dff2ff', 0.55), sh(40, 0, -10, 0, '#ffffff', 0.8));
  form(c, [[-35, -14], [35, -14], [30, 58], [-30, 58]], rgba('#8fcdf0', 0.8), sh(38, 0, -10, 0, '#e6fcff', 0.7));
};
const BESIDE = (near) => ({ x: mix(-0.18, 0.02, near), h: 0.86, d: mix(2.9, 2.55, near), yh: 488, f: 1500 }); // the wheels stand above the subtitle that names them
/** 3.41, 3.42: gone = { table, stool, slippers } · come 0..1 = the pole rolls in, reach 0..1 = it hands him the glass · near 0..1 moves the view, view = another camera of the same room */
export function besideHim(ctx, t, { gone, come = 0, reach = 0, near = 0, view = BESIDE(near) }) {
  const room = henryRoom({ view, hour: 0.16, nod: 0.5 * reach, neat: true, evenMoon: true });
  room.back(ctx, t);
  clutter(ctx, room, gone);
  room.bed(ctx, t);
  if (come > 0) {
    const X = mix(-3.2, -0.02, s2(come));
    const { x, y, k } = room.at.floor(X, 0.72);
    const brake = 0.05 * Math.sin(Math.PI * lin(0.75, 1, come));
    pole(ctx, x, y, 1.5 * k, { yaw: 78, lift: mix(0.62, 0.97, reach), out: mix(0.12, 0.82, reach), grip: 0.7, look: 60, nod: 0.1, lean: brake, tag: null, holds: glassWithStraw, roll: X * k, light: 1, lamp: '#8fe6ff', tone: { l: 0.35, r: 1, shade: 0.6, light: '#ffcf86' }, ground: 0.7 });
  }
}
const AT_HIS_DOOR = (near) => ({ x: -2.35, h: 0.8, d: mix(0.5, 0.35, near), yh: 600, f: 1500 });
const lampFrom = (ctx, share) => halo(ctx, 1920, 760, 900, '#ffb84d', 0.42 * share, { grain: 0.32 });
/** 3.43: the stand beside his door, two legs wait in it. sag 0..1 = one knee gives way a little, out 0..1 = they climb out (for the way into the night) */
export function legsCanWait(ctx, t, { sag = 0, near = 0 }) {
  const room = henryRoom({ view: AT_HIS_DOOR(near), hour: 0.16, lamp: 1 });
  room.back(ctx, t);
  lampFrom(ctx, 1);
  standWithLegs(ctx, STAND, sag);
}
/** 3.42 → 3.43: the camera leaves the bed and goes along the wall to his door, and in front of it the stand comes into the picture. bed = the options of besideHim(), door = those of legsCanWait() */
export function toHisDoor(ctx, u, before, after, t, { bed, door }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(u);
  besideHim(ctx, t, { ...bed, view: betweenViews(BESIDE(bed.near), AT_HIS_DOOR(door.near), e) });
  lampFrom(ctx, e);
  const come = s2(lin(0.12, 1, u)); // it stands much nearer to us than the bed, so it goes faster
  standWithLegs(ctx, { x: mix(-1050, STAND.x, come), y: mix(1230, STAND.y, come), k: STAND.k * mix(1.32, 1, come) }, door.sag);
}
export const STAND = { x: 860, y: 1012, k: 640 };
/** The legs in it: [x, y, h] and the pose for giant() */
const legsInStand = ({ x, y, k }, sag) => ({ spot: [x + 0.01 * k, y - 0.31 * k, 2.6 * k], pose: { yaw: 16, eye: 200, far: 2600, amp: 0.34 * sag, ph: 0.08, crouch: 0.1 * sag, l: 0.2, r: 1, shade: 0.75, light: '#ffcf86' } });
/** inside(ctx) = instead of the two legs: whoever climbs out of it */
function standWithLegs(ctx, { x, y, k }, sag, inside = null) {
  const rim = y - 0.44 * k;
  form(ctx, (q) => blob(q, [[x + 0.34 * k, y + 0.02 * k, 1], [x + 0.3 * k, y - 0.06 * k], [x - 0.4 * k, y - 0.09 * k], [x - 1.7 * k, y - 0.13 * k, 1], [x - 1.7 * k, y + 0.07 * k, 1], [x - 0.3 * k, y + 0.05 * k]]), null, sh(x + 0.3 * k, 0, x - 1.55 * k, 0, '#05071f', 0.85)); // the lamp burns far on the right
  const umbrella = (dx, turn, colours, hook) => scaled(ctx, x + dx * k, y - 0.06 * k, k / 116, (q) => {
    form(q, (g) => blob(g, [[-8, -128, 1], [8, -128, 1], [13, -60], [3, 0, 1], [-3, 0, 1], [-13, -60]]), colours[0], sh(14, 0, -3, 0, colours[1], 0.8), sh(-14, 0, -2, 0, colours[2], 0.8));
    for (const s of [-1, 1]) form(q, limb([[4 * s, -126], [6 * s, -60], [1.5 * s, -8]], [0.5, 0.9, 0.5], 14), colours[2]);
    form(q, limb([[0, -126], [0, -156], [hook * 6, -168], [hook * 15, -164], [hook * 16, -154]], [2.6, 2.6, 2.6, 2.6, 2.6], 30), '#a8684e', sh(6, 0, -2, 0, '#ffce94', 0.8));
  }, turn);
  const ring = (wide, colour, ...steps) => form(ctx, (q) => q.ellipse(x, rim, wide * k, 0.07 * k, 0, 0, 7), colour, ...steps);
  ring(0.44, '#1a1238');
  umbrella(-0.27, -0.2, ['#2f7a86', '#c4f4ea', '#123f4c'], -1);
  framed(ctx, (q) => { q.moveTo(-50, -900); q.lineTo(W + 50, -900); q.lineTo(W + 50, rim); q.lineTo(x + 0.44 * k, rim); q.ellipse(x, rim, 0.44 * k, 0.07 * k, 0, 0, Math.PI); q.lineTo(-50, rim); q.closePath(); }, (c) => {
    const { spot, pose } = legsInStand({ x, y, k }, sag);
    if (inside) inside(c);
    else giant(c, ...spot, { ...pose, only: ['legs'], ground: false });
  });
  umbrella(0.27, 0.17, ['#8a5a9e', '#ffd0c0', '#3a2358'], 1);
  form(ctx, (q) => { q.moveTo(x - 0.44 * k, rim); q.ellipse(x, rim, 0.44 * k, 0.07 * k, 0, Math.PI, 0, true); q.lineTo(x + 0.35 * k, y - 0.02 * k); q.quadraticCurveTo(x, y + 0.08 * k, x - 0.35 * k, y - 0.02 * k); q.closePath(); }, '#8a5a5c', sh(x + 0.5 * k, 0, x - 0.05 * k, 0, '#ffce94', 0.85), sh(x - 0.46 * k, 0, x - 0.1 * k, 0, '#2a1c4c', 0.8));
  for (const u of [0.3, 0.72]) form(ctx, limb([[x - (0.44 - 0.09 * u) * k, mix(rim, y, u)], [x, mix(rim, y, u) + 0.075 * k], [x + (0.44 - 0.09 * u) * k, mix(rim, y, u)]], [6, 7, 6], 30), '#c9964a', sh(x + 0.4 * k, 0, x, 0, '#fff0b8', 0.8));
}

// ═════════════════════════ 3.44 to 3.47: he stands at your house by night, and he is full of strangers ═════════════════════════
const NIGHT_YARD = { x: 700, y: 912, h: 850, horizon: 742 }; // where he stands, how high he is, where the sky ends
/** Violet night: moon at the upper left, roofs and trees of the street */
const nightSky = () => still('night over the street', (c) => {
  c.drawImage(plate(W, H, (x, y) => 0.1 + 0.62 * Math.exp(-(((x - 700) / 900) ** 2)) * Math.min(1, y / NIGHT_YARD.horizon) ** 1.3 + 0.34 * Math.exp(-(((x - 250) / 300) ** 2) - ((y - 210) / 250) ** 2), [[0, '#17114e'], [0.26, '#33289a'], [0.52, '#5f49c8'], [0.78, '#9a7fe4'], [1, '#d0b6f4']], { grain: 0.3, seed: 344 }), 0, 0, W, H);
  const chance = prng(3440);
  for (let i = 0; i < 90; i++) { const [x, y] = [W * chance(), 560 * chance() ** 1.3]; if (Math.hypot(x - 250, y - 210) > 170) form(c, circlePts(x, y, 1.4 + 2.2 * chance() ** 3, 8), rgba('#e6dcff', 0.35 + 0.6 * chance())); }
  halo(c, 250, 210, 330, '#c9b6ff', 0.4);
  form(c, circlePts(250, 210, 74, 60), '#f0e6ff', sh(330, 290, 230, 190, '#a68ee0', 0.8));
  const foot = NIGHT_YARD.horizon;
  form(c, (q) => { q.moveTo(-40, foot + 40); q.lineTo(-40, foot - 60); q.bezierCurveTo(400, foot - 130, 700, foot - 20, 1100, foot - 40); q.bezierCurveTo(1500, foot - 60, 1700, foot - 120, W + 40, foot - 90); q.lineTo(W + 40, foot + 40); q.closePath(); }, '#2a2070', sh(0, foot - 130, 0, foot, '#3d2f92', 0.7));
  for (let x = -60; x < W + 60; x += 58 + 70 * chance()) { // the street behind: roofs between trees
    if (chance() < 0.45) { const [w, high] = [92 + 40 * chance(), 44 + 22 * chance()]; form(c, [[x, foot + 9], [x, foot - high], [x + w / 2, foot - high - 46], [x + w, foot - high], [x + w, foot + 9]], '#17114c'); x += 0.7 * w; } else { const r = 26 + 30 * chance(); form(c, circlePts(x, foot - r, r, 24), '#1a1454'); form(c, circlePts(x + r * 0.7, foot - r * 0.6, r * 0.8, 24), '#1a1454'); }
  }
  form(c, rect(-40, foot - 12, W + 40, H + 40), '#17114c');
  for (const [x, y] of [[92, 700], [1010, 712], [1745, 704]]) form(c, rect(x, y, x + 13, y + 16), '#ffc46a');
});
/** The dark grass in front of your house, moonlight on it; wider than the picture, foot = the line of his feet */
const nightGrass = () => still('grass by night', (c) => {
  c.drawImage(plate(3400, 900, (x, y) => 0.55 * Math.exp(-(((x - 1700) / 760) ** 2)) * Math.exp(-(y / 420)) + 0.16 + 0.5 * Math.exp(-(((x - 2490) / 260) ** 2) - ((y - 200) / 110) ** 2), [[0, '#141145'], [0.35, '#2a3180'], [0.7, '#5560ba'], [1, '#d09a80']], { grain: 0.4, seed: 345 }), 0, 0, 3400, 900);
}, 3400, 900);
/** The arm he lifts towards us */
const LIFTED = { at: [330, -600, 380], fingers: [0.12, -1, 0.25], palm: [0, 0.1, 1], elbow: [1, 0.9, 0], hand: 'open' };
/** He loses his balance, one arm up, one out, and then both of them reach for the ground. In front of them we lie */
const BALANCE = { left: { at: [430, -690, 60], fingers: [1, 0.05, 0.2], palm: [0, 1, 0.3], elbow: [0.3, 1, -0.4], hand: 'open' }, right: { at: [380, -900, 60], fingers: [0.75, -0.8, 0.2], palm: [0, 0.7, 0.7], elbow: [1, 0.6, -0.3], hand: 'open' } };
const CATCH = { at: [300, -770, 390], fingers: [0.2, -0.5, 1], palm: [0, 0.8, 0.8], elbow: [1, 0.6, 0], hand: 'open' };
/** Everybody in one of his hands: [x, y, own chance, how far up the hand 0..1], in px of the big hand, the back rows first */
const crowdIn = (side) => memo(`s3 crowd ${side}`, () => {
  const [, c] = canvas(8, 8);
  handPath(0, 0, BIG_HAND, bigHand(side))(c);
  const inside = (x, y) => c.isPointInPath(x, y);
  const chance = prng(side === 'left' ? 3451 : 3452);
  const list = [];
  for (let y = -560, row = 0; y < WRIST; y += 27, row++) for (let x = -430 + 10 * (row % 2); x < 430; x += 20) {
    const [px, py] = [x + 7 * (chance() - 0.5), y + 9 * (chance() - 0.5)];
    if (inside(px - 11, py) && inside(px + 11, py) && inside(px, py - 25) && inside(px, py + 8)) list.push([px, py, chance(), clamp((WRIST - py) / (WRIST + 540))]);
  }
  return list;
});
const BIG_HAND = 790;
const OWN_HAND = 0.145; // so large is the hand he really has, as a share of the big one, at 1 px per unit
const WRIST = 262; // below it he is only a machine again
const bigHand = (side) => ({ kind: 'robot', side, pose: HAND.open, elbow: [side === 'right' ? -200 : 200, 1150], l: side === 'right' ? 0.8 : 0.15, r: side === 'right' ? 0.15 : 0.5, shade: 0.95 });
/** [head, coat] from dim to bright, in twelve small steps: they glow and fade, nobody blinks */
const EMBERS = (() => {
  const main = [['#d9822e', '#8a4426'], ['#f2a843', '#a8562a'], ['#ffd27a', '#c9762e'], ['#fff0c0', '#e09a48']];
  return Array.from({ length: 12 }, (_, i) => { const at = (i / 11) * 3; const low = Math.min(2, Math.floor(at)); return [0, 1].map((part) => mixHex(main[low][part], main[low + 1][part], at - low)); });
})();
/** Cuts a picture of his hand off at the wrist, between from and to below the palm: the arm there is stretched() */
const handOnly = (c, from = WRIST - 10, to = WRIST + 60) => {
  c.globalCompositeOperation = 'destination-in';
  const g = c.createLinearGradient(0, 620 + from, 0, 620 + to);
  g.addColorStop(0, '#000000');
  g.addColorStop(1, rgba('#000000', 0));
  c.fillStyle = g;
  c.fillRect(0, 0, 1040, 1500);
  c.globalCompositeOperation = 'source-over';
};
/** His arm, stretched out to us: thin at his elbow, thick at the wrist, the hand hides most of it. near 0..1 = how much of the moon it gets */
function stretched(ctx, [x0, y0], r0, [x1, y1], r1, near) {
  form(ctx, limb([[x0, y0], [x1, y1]], [r0, r1], 24), mixHex('#666ba6', SHELL.base, near), sh(x1 + r1, y1, x1 - 0.1 * r1, y1 - 0.3 * r1, SHELL.dark, 0.85), sh(x1 - r1, y1, x1 - 0.35 * r1, y1, SHELL.lit, 0.8), sh(x1, y1 - 0.9 * r1, x1, y1 + 0.5 * r1, SHELL.dark, 0.9));
}
/** One hand full of strangers; on 0..1 = their light runs from the wrist to the fingertips, near 0..1 = as light as he is … held into the moon. Origin = middle of the palm */
function handFull(ctx, side, on, near, t) {
  const bright = still(`dark hand ${side}`, (c) => { c.save(); c.translate(520, 620); hand(c, 0, 0, BIG_HAND, bigHand(side)); c.restore(); handOnly(c); }, 1040, 1500, 1.5);
  ctx.drawImage(bright, -520, -620, 1040, 1500);
  if (near < 1) faded(ctx, 1 - near, (c) => c.drawImage(still(`his hand ${side}`, (q) => { q.drawImage(bright, 0, 0, 1040, 1500); q.globalCompositeOperation = 'source-atop'; q.fillStyle = rgba('#3a3f86', 0.55); q.fillRect(0, 0, 1040, 1500); }, 1040, 1500), -520, -620, 1040, 1500));
  if (on <= 0) return;
  const path = handPath(0, 0, BIG_HAND, bigHand(side));
  within(ctx, path, (c) => {
    c.beginPath();
    c.rect(-520, -640, 1040, 640 + WRIST);
    c.clip();
    const level = mix(WRIST + 60, -640, on); // so far up it is lit
    const g = c.createLinearGradient(0, level - 60, 0, level + 190);
    g.addColorStop(0, rgba('#5a2436', 0));
    g.addColorStop(1, rgba('#5a2436', 0.86));
    c.fillStyle = g;
    c.fillRect(-520, -640, 1040, 1500);
    const tones = EMBERS;
    const lit = tones.map(() => []);
    for (const [x, y, own, up] of crowdIn(side)) {
      const share = lin(up * 0.86 + 0.08 * own, up * 0.86 + 0.08 * own + 0.06, on);
      if (share > 0) lit[Math.min(tones.length - 1, Math.floor(tones.length * (0.55 * own + 0.45 * (0.5 + 0.5 * Math.sin(1.7 * t + 40 * own)))))].push([x + 1.6 * Math.sin(2.1 * t + 60 * own), y, share]);
    }
    lit.forEach((list, i) => { // coat first, then the heads: thousands of parts, two paths for each tone
      for (const [colour, part] of [[tones[i][1], (x, y, a) => { c.moveTo(x - 8.6 * a, y + 24); c.lineTo(x - 9.6 * a, y); c.quadraticCurveTo(x - 9 * a, y - 8 * a, x, y - 9 * a); c.quadraticCurveTo(x + 9 * a, y - 8 * a, x + 9.6 * a, y); c.lineTo(x + 8.6 * a, y + 24); c.closePath(); }], [tones[i][0], (x, y, a) => { c.moveTo(x + 6.4 * a, y - 16); c.arc(x, y - 16, 6.4 * a, 0, 7); }]]) {
        c.fillStyle = colour;
        c.beginPath();
        for (const who of list) part(...who);
        c.fill();
      }
    });
  });
  faded(ctx, s2(lin(0, 0.16, on)), (c) => c.drawImage(glassRim(side), -520, -620, 1040, 1500)); // the shell stays as a rim of glass, it lights up in a few pictures
}
/** Only the outer edge of his hand, 9 px wide: the hand minus the same hand made narrower */
const glassRim = (side) => still(`glass rim ${side}`, (c) => {
  const whole = still(`hand shape ${side}`, (q) => { q.translate(520, 620); form(q, handPath(0, 0, BIG_HAND, bigHand(side)), '#ddd4ff'); form(q, (g) => g.ellipse(0, -150, 90, 90, 0, 0, 7), '#ddd4ff'); }, 1040, 1500); // the palm has a gap between its plates
  c.drawImage(whole, 0, 0, 1040, 1500);
  const core = still(`hand core ${side}`, (q) => {
    q.drawImage(whole, 0, 0, 1040, 1500);
    q.globalCompositeOperation = 'destination-in';
    for (let i = 0; i < 64; i++) q.drawImage(whole, 9 * Math.cos((i * TAU) / 64), 9 * Math.sin((i * TAU) / 64), 1040, 1500); // close together: where two fingers meet the gap is thinner than a step, and the rim would fray
  }, 1040, 1500);
  c.globalCompositeOperation = 'destination-out';
  c.drawImage(core, 0, 0, 1040, 1500);
  handOnly(c, WRIST - 70, WRIST - 20);
}, 1040, 1500);
/** Behind his visor: somebody without a light, only an outline; leans 0..1 = how far he bends towards us, seen 0..1 = how much light there is behind him */
const darkOne = (leans, seen, t) => (c, { w, h }) => {
  if (seen <= 0) return;
  faded(c, seen, (q) => q.drawImage(memo('s3 behind the visor', () => plate(900, 560, (x, y) => 0.95 * Math.exp(-(((x - 470) / 330) ** 2) - ((y - 210) / 230) ** 2), [[0, '#0c0f3c'], [0.45, '#343c96'], [0.8, '#7670cc'], [1, '#a99fe8']], { grain: 0.35, seed: 346 })), -w * 0.62, -h * 0.7, w * 1.24, h * 1.4));
  const k = h * mix(1.55, 2.35, leans);
  pilot(c, -0.02 * w, h * mix(1.22, 2.02, leans), k, { pose: 'steer', yaw: 8, nod: mix(0.05, 0.42, leans), bow: 0.1 + 0.4 * leans, tint: mixHex(SHELL.visor, '#04051a', seen), glow: 0, t });
};
/** Mirrored in his visor while he comes down: your house with its light, and you before it. The glass comes five times as near as the rest of him, so all of it is painted that fine */
const youUnderHim = (seen, t) => (c) => faded(c, seen, (q) => withUnit(5, () => {
  halo(q, 16, -4, 92, '#6a55d0', 0.75, { grain: 0.3 });
  form(q, rect(-100, 20, 100, 70), '#1a1456', sh(0, 14, 0, 60, '#3b3a9a', 0.7));
  scaled(q, 27, 28, 0.1, (g) => house(g, 0, 0, 640, { from: 'corner', light: 'night' })); // painted large
  halo(q, -24, 20, 34, '#ffc46a', 0.6);
  personF(q, -24, 33, 31, { t, ...WHO.you, nod: 0.7, l: 0.3, r: 1, shade: 0.4 });
}));
/** 3.44 to 3.47: at = where he stands, him = his light and lens, body = everything he does. The same options as fullOfStrangers() */
function nightGiant(t, { near = 0, steer = 0, arms = 0, back = 0, lose = 0, rock = 0, tip = 0, seen = 0, legs = {} }) {
  const lens = { eye: mix(430, 170, back), far: mix(3400, 1250, back) };
  const him = { yaw: 0, l: 1, r: 0.2, shade: 0.8, light: '#dccfff', ...lens, t };
  const unit1 = giantAt(0, 0, 1000, him);
  const spots = [
    { h: NIGHT_YARD.h, x: NIGHT_YARD.x, y: NIGHT_YARD.y },
    { h: 1750, x: 960 - 1.75 * unit1.chest.x, y: 640 - 1.75 * unit1.chest.y },
    { h: 5000, x: 960 - 5 * unit1.head.x, y: 560 - 5 * unit1.head.y },
  ];
  const between2 = (a, b, u) => { const h = a.h * (b.h / a.h) ** u; const w = (h - a.h) / (b.h - a.h || 1); return { h, x: mix(a.x, b.x, w), y: mix(a.y, b.y, w) }; };
  let at = near <= 1 ? between2(spots[0], spots[1], near) : between2(spots[1], spots[2], near - 1);
  if (back > 0) at = between2(at, { h: 800, x: 900, y: 985 }, back);
  at.y += 132 * Math.sin(Math.PI * lin(0, 1.42, tip)); // our eyes go up with his head
  const held = { ...LIFTED, at: [330 - 60 * lin(0.9, 1.15, near) * (1 - back), -600, 380] }; // his own hands stay hidden behind the big ones
  const arm = (side) => (back > 0 ? { mix: [{ mix: [held, BALANCE[side], lose] }, CATCH, s2(lin(0.12, 0.8, tip))] } : { mix: [null, held, arms] });
  const chest = { seam: 1, open: 0.92 * s2(steer), light: steer, inside: (c, { w, h }) => atTheControls(c, w, h, steer, t) };
  // he looks at us all the time: near the ground his head goes far back, so the visor stays a visor
  const body = { ...him, tip, lean: rock * back, bow: -0.9 * Math.abs(rock) * back, nod: 0.98 * s2(lin(0.95, 1.36, tip)), throat: 1 - s2(lin(1.08, 1.26, tip)), left: arm('left'), right: arm('right'), chest, ...(seen > 0 && { reflect: youUnderHim(seen, t) }), ...legs };
  return { at, him, body };
}
/**
 * 3.44 to 3.47: near 0 = he and your house, 1 = his chest and his hands, 2 = his visor · steer 0..1 = the light in his chest · arms 0..1 = he lifts them · hands 0..1 = then his hands come close to us · full 0..1 = the strangers in them light up
 * leans 0..1 = the dark one behind the visor bends forward · back 0..1 = the camera falls back to your garden · lose 0..1 = his arms come down for the balance, only when the big hands are gone · rock = radians he rocks to the side before he falls · tip = how far he falls, radians · seen 0..1 = we lie in his visor · legs = { amp, ph } of giant(), the last steps out of the umbrella stand
 * alone = only the night, without him
 */
export function fullOfStrangers(ctx, t, options) {
  const { near = 0, hands = 0, full = 0, leans = 0, back = 0, tip = 0, alone = false } = options;
  const { at, him, body } = nightGiant(t, options);
  const z = at.h / NIGHT_YARD.h;
  const ground = at.y - 140 * z;
  const end = Math.min(ground + 8, 940); // where the sky meets the street
  const far = Math.max(z ** 0.22, (end + 4) / NIGHT_YARD.horizon);
  scaled(ctx, 960, end, far, (c) => c.drawImage(nightSky(), -960, -NIGHT_YARD.horizon, W, H));
  if (ground < H) ctx.drawImage(nightGrass(), at.x - 1700 * z, ground, 3400 * z, 900 * z);
  if (z < 2.4) {
    house(ctx, at.x + 660 * z, at.y - 14 * z, 430 * z, { from: 'corner', light: 'night' }); // its roof is much higher than the line of the grass: it leaves at the lower right on its own
    if (ground < H) {
      form(ctx, limb([[at.x + 455 * z, at.y + 33 * z], [at.x + 500 * z, at.y + 56 * z], [at.x + 540 * z, at.y + 76 * z]], [9 * z, 15 * z, 11 * z], 14), rgba('#05051e', 0.6));
      personF(ctx, at.x + 455 * z, at.y + 34 * z, 96 * z, { t, ...WHO.you, back: 1, nod: 0.6, l: 0.2, r: 1, shade: 0.8 });
      halo(ctx, at.x, at.y + 4 * z, 250 * z, '#05051e', 0.6, { flat: 0.12, op: 'source-over' });
      if (tip < 0.5) { // the moon stands behind him on the left: his shadow comes over the grass towards us, past you
        const cast = still('night shadow', (c) => giant(c, 400, 1060, 1000, { mode: 'flat', tint: '#05051e', only: ['torso', 'legs'] }), 800, 1080, 0.5);
        const s = at.h / 1000;
        faded(ctx, 0.72 * (1 - lin(0, 0.5, tip)), (c) => { c.transform(s, 0, -0.85 * s, -0.42 * s, at.x, at.y - 14 * s); c.drawImage(cast, -400, -1060, 800, 1080); });
      }
    }
  }
  if (tip > 0) { // his shadow comes down on all of it, the sky goes last
    const g = ctx.createLinearGradient(0, H, 0, 0);
    const deep = lin(0.1, 1.3, tip);
    [[0, 0.95], [0.4, 0.8], [1, 0.45]].forEach(([u, a]) => g.addColorStop(u, rgba('#05051e', a * deep)));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  halo(ctx, at.x, at.y - 0.62 * at.h, 0.62 * at.h, '#8f78e0', 0.34 * (1 - lin(1, 1.6, near)));
  if (alone) return;
  const closeHead = near > 1 && tip === 0;
  giant(ctx, at.x, at.y, at.h, { ...body, only: z > 2.4 ? ['torso', 'left', 'right'] : closeHead ? ['torso', 'legs', 'left', 'right'] : null });
  if (closeHead) {
    const calm = { ...him, lean: body.lean, bow: body.bow };
    const head = giantAt(at.x, at.y, at.h, calm).head;
    giantHead(ctx, head.x, head.y, 0.208 * at.h, { ...calm, reflect: darkOne(leans, lin(1.02, 1.5, near) * (1 - lin(0.5, 0.95, back)), t) });
  }
  if (tip > 0 || back > 0.4) for (const which of ['left', 'right']) { const p = giantAt(at.x, at.y, at.h, body).hands[which]; if (p) halo(ctx, ...p.palm, 0.15 * at.h, P.amber, 0.7 * lin(0.4, 0.9, back)); }
  if (hands > 0 && back < 0.9) { // his own hands, held up to us until they are much nearer than he is. When the camera falls back they are his again
    const own = giantAt(at.x, at.y, at.h, body).hands;
    const reach = s2(hands) * (1 - s2(lin(0, 0.62, back)));
    const wide = lin(1.1, 1.9, near); // they make room for the visor
    for (const side of ['right', 'left']) {
      const s = side === 'right' ? -1 : 1;
      const mine = own[s < 0 ? 'left' : 'right'];
      const small = OWN_HAND * mine.scale;
      const big = 1 + 0.9 * wide;
      const k = small * (big / small) ** reach;
      const way = (k - small) / (big - small); // straight for the eye
      const [x, y, turn] = [mix(mine.palm[0], 960 + s * (560 + 520 * wide), way), mix(mine.palm[1], 655 + 760 * wide + 7 * Math.sin(1.1 * t + s), way), (mine.angle + Math.PI / 2) * (1 - reach)];
      const low = (WRIST + 78) * k; // the middle of the wrist below the palm
      const moon = lin(0.04, 0.6, reach);
      faded(ctx, lin(0, 0.08, hands) * (1 - lin(0.62, 0.9, back)), (c) => {
        faded(c, lin(0.05, 0.25, reach), (q) => stretched(q, mine.elbow, 0.055 * at.h, [x - low * Math.sin(turn), y + low * Math.cos(turn)], 122 * k, moon));
        c.translate(x, y);
        c.rotate(turn);
        c.scale(k, k);
        if (full > 0) halo(c, 0, -40, 620, P.amber, 0.3 * full);
        handFull(c, side, full, moon, t);
      });
    }
  }
}
/** The small room in his chest: somebody of amber light, both hands on the controls */
function atTheControls(c, w, h, on, t) {
  form(c, rect(-w, -1.2 * h, w, 0.2 * h), '#3a1c34', sh(0, -h, 0, 0, '#8a4a34', 0.9 * on));
  halo(c, 0, -0.5 * h, 0.8 * h, P.amber, 0.7 * on);
  pilot(c, 0, 0.02 * h, 0.94 * h, { pose: 'steer', yaw: 22, glow: on, t });
}

// ═════════════════════════ 3.48 · why would you open ═════════════════════════
const SPY = { x: 1180, y: 430, r: 26 };
/**
 * 3.48: your hall from inside, the chain is on. out 0..1 = his shadow puts the ray in the peephole out · up 0..1 = your hand comes, hangs before the handle · dark 0..1 = everything else goes too · breath = seconds
 */
export function whyOpen(ctx, t, { out = 0, up = 0, dark = 0 }) {
  const light = 1 - s2(out);
  const place = hall({ view: 'door', light: 'night', chain: 1, ray: light, rayTo: [196, 1181], rim: 0.5 * light });
  place.back(ctx, t);
  const { x, y } = place.at.handle;
  const spot = [x + 375 + 5 * Math.sin(1.3 * t), y + 96 + 6 * Math.sin(0.9 * t) + 700 * (1 - up)];
  hand(ctx, ...spot, 520, { side: 'right', look: WHO.you.look, pose: HAND.reach, yaw: 150, roll: -62, elbow: [spot[0] + 900, spot[1] + 620], l: 0.75 * light + 0.1, r: 0.1, shade: 1, t });
  const deep = 0.28 * out + 0.3 * dark; // door and hand stay readable to the last frame
  faded(ctx, deep, (c) => { c.fillStyle = '#04051a'; c.fillRect(0, 0, W, H); });
  halo(ctx, SPY.x, SPY.y, 190, '#fff0c8', 0.55 * light);
  const hole = circlePts(SPY.x, SPY.y, SPY.r, 40);
  form(ctx, hole, '#fff4d0');
  within(ctx, hole, (c) => form(c, circlePts(SPY.x + 2.5 * SPY.r * light, SPY.y - 0.6 * SPY.r * light, 1.3 * SPY.r, 40), '#0a0c2c')); // his shadow slides before it
  form(ctx, hole, null, sh(SPY.x + 26, SPY.y + 26, SPY.x - 10, SPY.y - 10, '#2c3276', 0.7 * s2(lin(0.8, 1, out))));
}

// ═════════════════════════ the ways from picture to picture ═════════════════════════
/** Shapes for into(): paths round 0, 0, one half of the thing = 1 */
export const SHAPES = {
  box: (w = 1, h = 1) => (q) => q.rect(-w, -h, 2 * w, 2 * h),
  oval: (h = 0.3) => (q) => q.ellipse(0, 0, 1, h, 0, 0, 7),
  blanket: (q) => { q.moveTo(-1, 0.3); q.lineTo(-1, 0); q.bezierCurveTo(-0.6, -0.3, -0.35, -0.34, 0, -0.3); q.bezierCurveTo(0.5, -0.36, 0.8, -0.2, 1, 0.02); q.lineTo(1, 0.3); q.closePath(); },
  star: (q) => trace(q, Array.from({ length: 10 }, (_, i) => { const [a, r] = [(i * TAU) / 10 - Math.PI / 2, i % 2 ? 0.46 : 1]; return [r * Math.cos(a), r * Math.sin(a)]; })),
  drop: (q) => { q.moveTo(0, -1.75); q.bezierCurveTo(0.25, -1.05, 1, -0.65, 1, 0.05); q.arc(0, 0.05, 1, 0, Math.PI); q.bezierCurveTo(-1, -0.65, -0.25, -1.05, 0, -1.75); q.closePath(); },
};
/** Puts a finished picture down so that its spot [x, y] lies at p, k times as big, and never lets the frame look past its edge. spare = px it is painted beyond its frame on every side */
const putDown = (ctx, draw, [x, y], p, k, keep, spare = 0) => {
  const [tx, ty] = [p[0] - x * k, p[1] - y * k];
  const lay = (c, left, top) => { c.save(); c.translate(left, top); c.scale(k, k); draw(c); c.restore(); };
  if (keep) return lay(ctx, Math.min(0, Math.max(W * (1 - k), tx)), Math.min(0, Math.max(H * (1 - k), ty)));
  onItsPage(ctx, (c) => {
    lay(c, tx, ty);
    c.globalCompositeOperation = 'destination-out'; // some rooms are painted beyond their frame
    c.beginPath();
    c.rect(-9 * W, -9 * H, 19 * W, 19 * H);
    c.rect(tx - spare * k, ty - spare * k, (W + 2 * spare) * k, (H + 2 * spare) * k);
    c.fill('evenodd');
  });
};
/**
 * A thing in one picture is a thing in the next: the camera rides to it, and out of it opens what comes.
 * from, to = [x, y, half its size] in the two pictures · shape = one of SHAPES, turn in radians · open, ride = [from, to] of u in which the new picture opens, the camera rides · glow = colour the thing takes on the way
 * mask(q, o, at) = instead of the shape: the path in the frame through which the new picture is seen, o = 0..1, at(x, y) = where a spot of the new picture lies in the frame
 * spare = so many px the new picture goes on beyond its frame: an opening near its edge is not cut off straight there
 */
export function into(ctx, u, before, after, { from, to, shape = SHAPES.box(), open = [0.32, 0.97], turn = 0, glow = null, mask = null, ride = [0, 0.86], spare = 0 }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(...ride, u)); // it ends before the new picture is quite open, so nobody sees past its edge
  const size = Math.exp(mix(Math.log(from[2]), Math.log(to[2]), e));
  const p = [mix(from[0], to[0], e), mix(from[1], to[1], e)];
  putDown(ctx, before, from, p, Math.max(1, size / from[2]), true);
  const o = lin(...open, u);
  if (glow) halo(ctx, ...p, 2.6 * size, glow, 0.9 * Math.sin(Math.PI * lin(0, 0.6, u)), { grain: 0.3 });
  if (o <= 0) return;
  const most = Math.log(2900 / to[2]);
  const grown = size * (o < 0.26 ? s2(o / 0.26) : Math.exp(most * s2((o - 0.26) / 0.74)));
  const at = (x, y) => [p[0] + ((x - to[0]) * size) / to[2], p[1] + ((y - to[1]) * size) / to[2]];
  const path = mask ? (q) => mask(q, o, at) : (q) => { q.save(); q.translate(...p); q.rotate(turn); q.scale(grown, grown); shape(q); q.restore(); };
  ctx.save(); // it lies over the old picture, so it throws a small shadow on it
  ctx.beginPath();
  path(ctx);
  ctx.strokeStyle = rgba('#05051e', 0.3 * (1 - o));
  ctx.lineWidth = Math.min(34, 0.3 * grown);
  ctx.stroke();
  ctx.restore();
  within(ctx, path, (c) => putDown(c, after, to, p, size / to[2], false, spare));
}
/** The same way backwards: the old picture goes back into a thing of the new one */
export const outOf = (ctx, u, before, after, { from, to, ...more }) => into(ctx, 1 - u, after, before, { from: to, to: from, ...more });
/** The gaze goes up (way = 1) or down (−1), what comes hangs right above or below the old picture */
export function gaze(ctx, u, before, after, way = 1, roll = 0) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(u);
  ctx.save();
  ctx.translate(960, 540);
  ctx.rotate(roll * Math.sin(Math.PI * e));
  ctx.scale(1 + 0.1 * Math.sin(Math.PI * e), 1 + 0.1 * Math.sin(Math.PI * e));
  ctx.translate(-960, -540 + way * H * e);
  framed(ctx, rect(0, 0, W, H), before);
  ctx.translate(0, -way * H);
  framed(ctx, rect(0, 0, W, H), after);
  const seam = way > 0 ? H : 0;
  const g = ctx.createLinearGradient(0, seam - 300, 0, seam + 300); // the corner between the two lies in the dark
  const dark = 0.85 * lin(0, 0.22, u) * (1 - lin(0.78, 1, u));
  [[0, 0], [0.5, dark], [1, 0]].forEach(([at, a]) => g.addColorStop(at, rgba('#0a0d30', a)));
  ctx.fillStyle = g;
  ctx.fillRect(-200, seam - 300, W + 400, 600);
  ctx.restore();
}
/** 3.33 → 3.34: the camera goes up the wall after your feet, past the ledge under the window, and stops with you in the air. Only then it draws back until the floor is under you: there is never more than one floor in the picture */
export function upAfterYou(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const ledge = (H + 40) * s2(lin(0, 0.56, u));
  const back = s2(lin(0.42, 1, u));
  if (ledge < H + 30) {
    ctx.save();
    ctx.translate(0, ledge);
    framed(ctx, rect(0, 0, W, H), before);
    ctx.restore();
  }
  framed(ctx, rect(0, 0, W, ledge), (c) => placed(c, [0, Math.min(ledge, H)], 1 / mix(1 / 1.35, 1, back), [230 * (1 - s2(lin(0.36, 0.8, u))), mix(805, H, back)], after)); // sideways it is there first, so the words are never cut
  if (ledge < H + 30) {
    const k = lin(0, 70, ledge); // it comes in from above and has its thickness once it is there
    if (k > 0.02) {
      form(ctx, rect(0, ledge, W, ledge + 90 * k), null, sh(0, ledge, 0, ledge + 90 * k, '#070b2c', 0.8));
      form(ctx, rect(0, ledge - 18 * k, W, ledge + 14 * k), '#8f9ade', sh(0, ledge - 20 * k, 0, ledge + 4 * k, '#fff0cc', 0.8), sh(0, ledge + 16 * k, 0, ledge, '#3a4590', 0.9));
    }
  }
}
/** 3.03 → 3.04: we ride up to the board until it is all we see, it slides off his shoulders, and behind it stands he */
export function boardFalls(ctx, u, before, after) {
  if (u >= 1) return after(ctx);
  const near = s2(lin(0, 0.5, u));
  const k = Math.exp(Math.log(4.15) * near);
  const gone = lin(0.42, 1, u) ** 2;
  const board = [960, 580];
  const p = [mix(board[0], 960, near), mix(board[1], 560, near)];
  if (gone <= 0) return putDown(ctx, before, board, p, k, true);
  scaled(ctx, 960, 540, 1.14 - 0.14 * s2(lin(0.42, 1, u)), (c) => { c.translate(-960, -540); after(c); });
  const top = 560 - 312 * k + 30; // its upper edge
  const down = 1500 * gone;
  ctx.save();
  ctx.translate(960, 540);
  ctx.rotate(0.09 * gone);
  ctx.translate(-960, -540 + down);
  form(ctx, rect(-200, Math.max(-60, top) - 46, W + 200, Math.max(-60, top)), rgba('#05051e', 0.4));
  within(ctx, rect(-200, Math.max(-60, top), W + 200, H + 400), (c) => { putDown(c, before, board, p, k); });
  ctx.restore();
}
/** 3.13 → 3.14: we go backwards through the wood: inside only blue is left, outside the same blue is a door among many. leaf = [x, y] of the field in both pictures */
export function throughTheWood(ctx, u, before, after, { from, to }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  if (u < 0.5) putDown(ctx, before, from, [mix(from[0], 960, s2(2 * u)), mix(from[1], 540, s2(2 * u))], 9 ** ((2 * u) ** 2), true);
  if (u > 0.42) faded(ctx, lin(0.42, 0.5, u), (f) => onItsPage(f, (c) => putDown(c, after, to, [mix(960, to[0], s2(2 * u - 1)), mix(540, to[1], s2(2 * u - 1))], 9 ** ((2 - 2 * u) ** 2), true)));
}
/** 3.18 → 3.19: we walk round the edge of the wall of doors. It is as thin as a board, and behind it is the workshop */
export function roundTheEdge(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(u);
  scaled(ctx, 960, 540, 1.22 - 0.22 * e, (c) => { c.translate(-960 + 260 * (1 - e), -540); after(c); });
  const angle = 0.5 * Math.PI * e;
  const [sheet, sc] = page('s3 wall');
  before(sc);
  const see = (X) => { const [across, deep] = [(X + 300) * Math.cos(angle), (X + 300) * Math.sin(angle)]; const k = 1500 / (1500 + deep * 0.55); return [-300 - 500 * e + across * k * (1 + 0.2 * e), k * (1 + 0.25 * Math.sin(Math.PI * e))]; };
  const N = 60;
  for (let i = 0; i < N; i++) {
    const [a, b] = [(i * W) / N, ((i + 1) * W) / N];
    const [[xa, ka], [xb]] = [see(a), see(b)];
    if (xb < 0 || xa > W) continue;
    ctx.drawImage(sheet, a, 0, W / N, H, xa, 540 - 540 * ka, xb - xa + 1, H * ka);
  }
  const [x, k] = see(W);
  const thick = 74 * Math.sin(angle);
  const g = ctx.createLinearGradient(x + thick, 0, x + thick + 260, 0);
  g.addColorStop(0, rgba('#0a0720', 0.6 * (1 - e)));
  g.addColorStop(1, rgba('#0a0720', 0));
  ctx.fillStyle = g;
  ctx.fillRect(x + thick, 0, 260, H);
  form(ctx, rect(x - 1, 540 - 560 * k, x + thick, 540 + 560 * k), '#b98a5e', sh(x + thick, 0, x, 0, '#6a4038', 0.8), sh(0, 0, 0, 900, '#ffd9a0', 0.35));
}
/** The light under the work lamp at the end of 3.21, px: it begins under the shade, the lamp itself is an ellipse there */
const LAMP_LIGHT = [[1664, 562], [1944, 562], [2150, 1090], [1412, 1090]];
const LAMP_GLASS = [1822, 545, 206, 31];
/** 3.21 → 3.22: the workshop goes dark, only the light under the lamp is left. It turns cold and goes over the floor to its place, the cross of a window comes into it, and it is the moon on your carpet. room(ctx, { ray, dark }) = quietVacuum() with these options */
export function lampToMoon(ctx, u, before, after, room) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const go = s2(lin(0.16, 0.8, u));
  const ray = { corners: LAMP_LIGHT.map(([x, y], i) => [mix(x, WINDOW_LIGHT[i][0], go), mix(y, WINDOW_LIGHT[i][1], go)]), bars: s2(lin(0.5, 0.86, u)), cold: s2(lin(0.2, 0.62, u)) };
  if (u > 0.33) return room(ctx, { ray, dark: 1 - s2(lin(0.32, 0.8, u)), front: s2(lin(0.33, 0.48, u)) });
  before(ctx);
  const deep = s2(lin(0, 0.31, u));
  const [sheet, c] = page('s3 workshop goes dark', ctx.canvas.width, ctx.canvas.height);
  c.setTransform(ctx.getTransform());
  faded(c, deep, (q) => { q.fillStyle = '#07082a'; q.fillRect(-60, -60, W + 120, H + 120); });
  c.globalCompositeOperation = 'destination-out'; // the glass of the lamp shines to the last
  faded(c, 1 - s2(lin(0.14, 0.31, u)), (q) => { q.beginPath(); q.ellipse(...LAMP_GLASS, 0, 0, 7); q.fill(); });
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(sheet, 0, 0);
  ctx.restore();
  halo(ctx, LAMP_GLASS[0], LAMP_GLASS[1] + 20, 420, '#ffd488', 0.5 * deep * (1 - lin(0.16, 0.31, u)), { grain: 0.3 });
  faded(ctx, s2(lin(0, 0.24, u)), (q) => lightOnTheFloor(q, ray.corners, ray.bars, ray.cold));
}
/**
 * 3.22 → 3.23: the vacuum stays what it is, solid and in the picture all the way. The moon goes out round it, we draw back from it in the dark, a lamp goes on, and it is a different room. Then its captain lands.
 * sofa, his = where it is in the two pictures, room(ctx) = the new one without it, dur = seconds
 */
export function sameVacuum(ctx, u, before, after, { sofa, his, room, dur }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const night = '#090b30';
  const [out, on, go] = [s2(lin(0, 0.26, u)), s2(lin(0.3, 0.74, u)), s2(lin(0.22, 0.82, u))];
  const w = Math.exp(mix(Math.log(sofa.w), Math.log(his.w), go));
  const way = (sofa.w - w) / (sofa.w - his.w); // size and place go together, as when a camera draws back
  const at = { ...his, x: mix(sofa.x + sofa.hum, his.x, way), y: mix(sofa.y, his.y, way), w };
  const k = w / his.w;
  if (u < 0.28) {
    before(ctx);
    ctx.fillStyle = rgba(night, out);
    ctx.fillRect(-60, -60, W + 120, H + 120);
  } else {
    ctx.save();
    ctx.translate(at.x - his.x * k, at.y - his.y * k);
    ctx.scale(k, k);
    room(ctx);
    ctx.restore();
    const [x, y] = [at.x + (1600 - his.x) * k, at.y + (250 - his.y) * k]; // his lamp goes on, and its light comes over the floor to us
    const g = ctx.createRadialGradient(x, y, 0, x, y, 2300);
    [[0, lin(0, 0.45, on)], [0.35, lin(0.1, 0.8, on)], [1, lin(0.3, 1, on)]].forEach(([stop, light]) => g.addColorStop(stop, rgba(night, 1 - light)));
    ctx.fillStyle = g;
    ctx.fillRect(-60, -60, W + 120, H + 120);
  }
  halo(ctx, at.x, at.y - 20, w, '#ffd9a0', 0.4 * on, { grain: 0.3, flat: 0.4 });
  onItsPage(ctx, (c) => {
    const drawn = mix(sofa.w, 700, go); // it is painted in the size that either picture paints it in
    const h = mix(0.168 * sofa.w, 118, go);
    const body = (q) => disc(q, { x: 0, y: 0, w: drawn, h }, { eye: mix(sofa.eye, 1, go) });
    const own = (q) => { const r = drawn / 2; q.moveTo(r, -h); q.lineTo(r, -14); q.ellipse(0, -14, r, 0.2 * r, 0, 0, Math.PI); q.lineTo(-r, -h); q.ellipse(0, -h, r, 0.2 * r, 0, Math.PI, 2 * Math.PI); q.closePath(); };
    scaled(c, at.x, at.y, w / drawn, (q) => (u < 0.28 ? within(q, own, body) : body(q))); // as long as we see the old floor, its shadow is already there
    moonOnLid(c, { ...sofa }, 1 - out);
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = rgba(night, 0.5 * Math.min(out, 1 - on)); // in the dark between the two lights only its own one is left
    c.fillRect(-60, -60, W + 120, H + 120);
  });
  const lands = 0.78;
  if (u > 0.6) captain(ctx, at, { falls: lin(0.6, lands, u), still: Math.max(0, u - lands) * dur });
}
/** 3.24 → 3.25: every light on the floor opens, and in every one is a floor where somebody sits */
export function lightsOpen(ctx, u, before, after, { from, to }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(u);
  const k = Math.exp(Math.log(2.1) * e);
  putDown(ctx, before, from, [mix(from[0], to[0], e), mix(from[1], to[1], e)], k, true);
  const pools = []; // [x, y, half its width, half its height, how far it has opened]
  for (let row = 0; row < 9; row++) for (let i = -7; i <= 7; i++) {
    const far = 0.055 + 0.945 * (row / 8) ** 1.6;
    const open = xo(lin(0.12 + 0.3 * (1 - far) + 0.012 * Math.abs(i), 0.86, u));
    if (open > 0) pools.push([960 + (i + 0.5 * (row % 2)) * 460 * far, 400 + 760 * far, 440 * far * open, 230 * far * open * (1 + 1.2 * lin(0.55, 0.9, u)), open]);
  }
  const sheets = ['lights that open', 'where they are open'].map((name) => page(`s3 ${name}`, ctx.canvas.width, ctx.canvas.height));
  const [[picture, c], [mask, m]] = sheets;
  sheets.forEach(([, q]) => q.setTransform(ctx.getTransform()));
  putDown(c, after, to, to, 1.25 - 0.25 * e, true);
  m.fillStyle = '#000';
  m.beginPath();
  for (const [x, y, w, h] of pools) { m.moveTo(x + w, y); m.ellipse(x, y, w, h, 0, 0, 7); }
  m.fill();
  const sky = s2(lin(0.4, 0.95, u)); // and the dark over them comes down like dusk, without an edge
  if (sky > 0.001) { // a gradient without any length fills everything: for one frame the lights and their number were gone
    const g = m.createLinearGradient(0, 520 - 900 * sky, 0, 520 - 480 * sky);
    [[0, 0], [1, 1]].forEach(([stop, alpha]) => g.addColorStop(stop, `rgba(0,0,0,${alpha})`));
    m.fillStyle = g;
    m.fillRect(0, -10, W, 530);
  }
  c.resetTransform();
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(mask, 0, 0);
  ctx.save();
  ctx.resetTransform();
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
  for (const [x, y, w, h, open] of pools) { // each of them is one of the lamps, its light runs out to the rim
    const a = 0.7 * (1 - open) ** 1.4;
    if (a < 0.02) continue;
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.strokeStyle = '#a8f4ff';
    ctx.lineWidth = 2 + 7 * (h / 230);
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, 7);
    ctx.stroke();
    ctx.restore();
  }
}
/** Twelve pieces of the light round the shut door of oneDoor(), px: six on each side from top to bottom, [x, y, how long, how wide] */
const RIM = [[817, 15], [1485, 8]].flatMap(([x, wide]) => Array.from({ length: 6 }, (_, i) => [x, 90 + 180 * i, 180, wide]));
/**
 * 3.29 → 3.30: at the last knock the light round the shut door bursts into twelve pieces, and each of them is a star that flies into the ring. Behind them a second door closes, of steel, and stops with its wheel right under them.
 * star(i, at) = [x, y, r] where star i belongs at the second at · steel(ctx) = the vault without its stars · from, dur = when this way begins and how long it takes, seconds
 */
export function starsBurst(ctx, u, before, after, t, { star, steel, from, dur }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const now = u * dur;
  const [lands, shuts] = [0.8, 0.88];
  const shut = s2(lin(0.26, shuts, now));
  const there = now >= shuts + 0.02;
  if (there) after(ctx);
  else {
    before(ctx);
    faded(ctx, 0.42 * s2(lin(0.05, 0.4, now)), (c) => { c.fillStyle = '#070a2a'; c.fillRect(-60, -60, W + 120, H + 120); }); // their light is gone from the door
    if (shut > 0) {
      const edge = W * (1 - shut);
      const g = ctx.createLinearGradient(edge - 230, 0, edge - 40, 0);
      [[0, 0], [0.6, 0.3], [1, 0.75]].forEach(([at, a]) => g.addColorStop(at, rgba('#04061c', a)));
      ctx.fillStyle = g;
      ctx.fillRect(edge - 230, -60, 192, H + 120);
      framed(ctx, rect(edge, -60, W + 60, H + 60), (c) => { c.translate(edge, 0); steel(c); });
      form(ctx, rect(edge - 40, -60, edge + 2, H + 60), '#7f90d4', sh(edge - 44, 0, edge - 12, 0, '#eef3ff', 0.9), sh(edge + 6, 0, edge - 20, 0, '#141c58', 0.85)); // it is as thick as a safe
    }
  }
  const ring = Array.from({ length: 12 }, (_, i) => i);
  const rest = ring.map((i) => star(i, from + lands));
  const byHeight = (list) => list.sort((a, b) => rest[a][1] - rest[b][1]);
  const across = [...ring].sort((a, b) => rest[a][0] - rest[b][0]);
  const whose = [...byHeight(across.slice(0, 6)), ...byHeight(across.slice(6))]; // the left pieces fly to the left half of the ring, none crosses another
  const chance = prng(330);
  RIM.forEach(([x0, y0, long, wide], n) => {
    const [a, b, d] = [chance(), chance(), chance()];
    const [x1, y1, r] = star(whose[n], t);
    const side = n < 6 ? -1 : 1;
    const v = lin(0.05 + 0.05 * a, lands - 0.1 + 0.1 * b, now);
    const fly = 1 - (1 - v) ** 2.4;
    const mid = [x0 + side * (240 + 160 * d), y0 + (y0 - 540) * 0.25 - 60];
    const [x, y] = [0, 1].map((k) => (1 - fly) ** 2 * [x0, y0][k] + 2 * fly * (1 - fly) * mid[k] + fly ** 2 * [x1, y1][k]);
    const born = s2(lin(0, 0.3, fly));
    const lift = 1 - fly;
    if (born < 1) faded(ctx, lin(0, 0.06, now), (c) => form(c, rrPts(x - wide / 2, y - (long / 2) * (1 - born), wide, long * (1 - born) + 0.1, wide / 2), '#fff0c0')); // it takes over from the light round the door, which goes out by then
    if (!there) {
      halo(ctx, x, y, 2.6 * r, '#ffd97a', 0.75 * lin(0, 0.05, now) * (1 - s2(lin(0.75, 1, fly))));
      if (born > 0) goldStar(ctx, x, y, r * mix(0.3, 1, born) * (1 + 0.35 * Math.sin(Math.PI * fly)), side * 2.6 * lift ** 1.5, 1 + 5 * lift);
    }
  });
  const click = lin(shuts, shuts + 0.05, now) * (1 - s2(lin(shuts + 0.05, dur, now))); // it fits: all of them light up once
  if (click > 0) for (const i of ring) { const [x, y] = star(i, t); halo(ctx, x, y, 105, '#ffe9a8', 0.6 * click, { grain: 0.3 }); }
}
/** 3.34 → 3.35: only you turn into a dark outline, the outline grows into his, then the light finds him. The bath stays where it is */
export function outlineGrows(ctx, u, before, after, t, s) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const [yours, his] = [outline('you', youFixed), outline('he', heFixed)];
  const grow = s2(lin(0.2, 0.74, u));
  const zoom = mix(airZoom.you(lin(s.a, s.b, t)), airZoom.he(lin(s.b, s.r('3.36'), t)), grow);
  if (u < 0.2) before(ctx);
  else if (u > 0.74) after(ctx);
  else placed(ctx, [960, 540], zoom, [960, 560], (c) => { // the same bath, for as long as nobody is lit in it
    const room = flyingRoom();
    room.back(c);
    room.front(c, t);
    halo(c, 1560, 330, 900, '#ffd97a', 0.2, { grain: 0.3 });
    onTheTiles(c, grow);
    const shadow = (k) => { const his = hisShadow(0.62, k); return YOUR_SHADOW.map(([x, y], i) => [mix(x, his[i][0], grow), mix(y, his[i][1], grow)]); };
    floorShadow(c, shadow(1.06), 0.45 * grow);
    floorShadow(c, shadow(1), 0.9);
    hangingDrops(c, t, grow);
  });
  placed(ctx, [960, 540], zoom, [960, 560], (c) => faded(c, u < 0.5 ? lin(0, 0.18, u) : 1 - s2(lin(0.76, 1, u)), (q) => {
    if (grow < 0.98) scaled(q, mix(860, 940, grow), mix(600, 640, grow), (1 + 0.35 * grow) * (1 - s2(lin(0.3, 0.98, grow))), (g) => g.drawImage(yours, -860, -600, W, H));
    if (grow > 0.02) scaled(q, mix(860, 960, grow), mix(600, 560, grow), mix(0.42, 1, grow) - 0.22 * (1 - lin(0, 0.2, grow)) ** 2, (g) => g.drawImage(his, -960, -560, W, H)); // he starts small enough to be inside you: otherwise his boot stands between your legs from one picture to the next
  }));
}
/** 3.35 → 3.36: his shadow comes over the floor to us and climbs, its crest is already the hill of a blanket */
export function shadowClimbs(ctx, u, before, after) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const up = s2(lin(0, 0.72, u));
  const big = Math.sin(Math.PI * Math.min(1, up * 1.1)) ** 0.7; // his head and his shoulders, as a shadow throws them
  const round = (x, half, high) => high * Math.sqrt(Math.max(0, 1 - (x / half) ** 2));
  const crest = Array.from({ length: 161 }, (_, i) => { const x = (i * (W + 200)) / 160 - 100; const d = x - 900; const shape = Math.max(round(d, 620, 300), 236 + 0 * d - 400 * lin(90, 130, Math.abs(d)), Math.abs(d) < 190 ? 420 + round(d, 190, 190) - 210 * (1 - Math.sqrt(Math.max(0, 1 - (d / 190) ** 2))) : 0); return [x, mix(1180, -700, up) - shape * big]; });
  const path = [...crest, [W + 100, H + 60], [-100, H + 60]];
  form(ctx, path.map(([x, y]) => [x, y - 26]), rgba('#04071f', 0.45));
  framed(ctx, path, (c) => {
    after(c);
    const deep = 1 - s2(lin(0.3, 0.9, u)); // the small lamp is the first thing that burns through the shadow
    const g = c.createRadialGradient(1700, 600, 60, 1700, 600, 1700);
    [[0, 0.1], [0.2, 0.6], [0.5, 0.95], [1, 1]].forEach(([at, a]) => g.addColorStop(at, rgba('#060825', a * deep)));
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
  });
}
/**
 * 3.36 → 3.37: the bed sinks out of the picture and he stays. He grows small and turns, the shelf comes down and puts a base under his feet, and from the soles up he is a toy of wood.
 * bed, puppets = the options of overHisBed() and pushPuppets() at this moment
 */
export function heShrinks(ctx, u, before, after, t, { bed, puppets }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(0, 0.76, u));
  const wood = lin(0.74, 0.98, u);
  const [pan, near] = [H * e, puppets.zoom];
  const stands = spotByTheBed(henryRoom({ view: SIDE_ON(bed.near), hour: 0.1, neat: true, evenMoon: true }));
  const own = ctx.getTransform();
  const him = (c) => { // always in the frame, never in one of the two pictures
    const from = stands;
    const to = [960 + (LEGGED.x + 4 - puppets.cam) * near, 540 + (SHELF - 122 - 540) * near, 636 * near];
    const small = (from[2] / to[2]) ** -e; // even in scale
    const way = (1 - small) / (1 - to[2] / from[2]);
    const pose = overHim({ sway: bed.sway * (1 - e), over: bed.over * (1 - e), arms: bed.arms * (1 - e) }, t);
    const calm = (a, b2) => mix(a, b2, e);
    c.save();
    c.setTransform(own);
    giant(c, mix(from[0], to[0], way), mix(from[1], to[1], way) - 26 * Math.sin(Math.PI * lin(0.62, 0.86, u)), from[2] * small, {
      ...pose, yaw: calm(pose.yaw, 62), bow: calm(pose.bow, 0), tip: calm(pose.tip, 0), tilt: calm(pose.tilt, 0), nod: calm(pose.nod, 0), l: calm(pose.l, 0.25), shade: calm(pose.shade, 0.55), light: mixHex('#ffcf86', '#ffe9c4', e),
      left: pose.left, right: pose.right,
    });
    c.restore();
  };
  const corner = (c, y) => { // where the two pictures meet it is dark
    const g = c.createLinearGradient(0, y - 300, 0, y + 300);
    const dark = 0.9 * lin(0, 0.2, u) * (1 - lin(0.6, 0.76, u));
    [[0, 0], [0.5, dark], [1, 0]].forEach(([at, a]) => g.addColorStop(at, rgba('#0a0d30', a)));
    c.fillStyle = g;
    c.fillRect(-200, y - 300, W + 400, 600);
  };
  if (pan < H - 1) {
    ctx.save();
    ctx.translate(0, pan);
    overHisBed(ctx, t, { ...bed, falls: 1 - lin(0, 0.3, u), him: (q) => { corner(q, 0); him(q); } });
    ctx.restore();
  }
  const shelf = (c, path) => framed(c, path, (q) => { q.translate(0, pan - H); pushPuppets(q, t, { ...puppets, legged: false }); q.translate(0, H - pan); if (pan < H - 1) corner(q, pan); him(q); });
  if (wood <= 0) return shelf(ctx, rect(-10, -10, W + 10, pan));
  after(ctx);
  shelf(ctx, rect(-10, -10, W + 10, mix(SHELF - 90, 90, s2(wood))));
}
/** 3.43 → 3.44: the legs climb out of the stand, it drops away, and the night comes down over the room with a soft edge: out of it comes the rest of him. door, night = the options of legsCanWait() and fullOfStrangers() */
export function nightFalls(ctx, u, before, after, t, { door, night }) {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = s2(lin(0.06, 0.9, u));
  const edge = mix(-300, H + 40, s2(lin(0, 0.62, u))); // above it is night
  henryRoom({ view: AT_HIS_DOOR(door.near), hour: 0.16, lamp: 1 }).back(ctx, t);
  lampFrom(ctx, 1);
  faded(ctx, lin(0, 0.16, u), (c) => { // the room goes dark before it
    const g = c.createLinearGradient(0, edge, 0, edge + 900);
    [[0, 1], [0.35, 0.96], [1, 0]].forEach(([at, a]) => g.addColorStop(at, rgba('#0d0a3a', a)));
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
  });
  const above = (c0, draw) => onItsPage(c0, (c) => {
    draw(c);
    c.globalCompositeOperation = 'destination-in';
    const g = c.createLinearGradient(0, edge, 0, edge + 240);
    g.addColorStop(0, '#000000');
    g.addColorStop(1, rgba('#000000', 0));
    c.fillStyle = g;
    c.fillRect(-W, -H, 3 * W, 3 * H);
  });
  above(ctx, (c) => fullOfStrangers(c, t, { ...night, alone: true }));
  const { at, body } = nightGiant(t, night);
  const from = legsInStand(STAND, door.sag);
  const h = from.spot[2] * (at.h / from.spot[2]) ** e; // even in scale
  const way = (h - from.spot[2]) / (at.h - from.spot[2]);
  const spot = [mix(from.spot[0], at.x, way), mix(from.spot[1], at.y, way), h];
  const pose = { ...body };
  for (const key of ['yaw', 'eye', 'far', 'amp', 'ph', 'crouch', 'l', 'r', 'shade']) pose[key] = mix(from.pose[key], body[key] ?? 0, e);
  pose.light = mixHex(from.pose.light, body.light, e);
  standWithLegs(ctx, { ...STAND, y: STAND.y + 1180 * lin(0.08, 0.66, u) ** 2 }, door.sag, (c) => {
    giant(c, ...spot, { ...pose, only: ['legs'] });
    above(c, (q) => giant(q, ...spot, { ...pose, only: ['torso', 'left', 'right', 'head'] }));
  });
}
/** 3.47 → 3.48: we ride into his visor at the lit window of your house in it, the dark comes over all of it, and what is left of the light is the peephole of your door. visor = [x, y] of the ride: the window lies 44 px to the right of it and 22 above */
export function blackIsTheDoor(ctx, u, before, after, visor) {
  if (u >= 1) return after(ctx);
  const far = 60 * lin(0.29, 0.45, u) ** 2 + 2300 * s2(lin(0.45, 1, u));
  const light = (c, near, away) => {
    const g = c.createRadialGradient(SPY.x, SPY.y, 0.35 * far, SPY.x, SPY.y, far);
    g.addColorStop(0, near);
    g.addColorStop(1, away);
    c.fillStyle = g;
    c.fillRect(-W, -H, 3 * W, 3 * H);
  };
  if (u >= 0.45) {
    after(ctx);
    return light(ctx, rgba('#04051a', 0), rgba('#04051a', 1 - lin(0.8, 1, u)));
  }
  const near = lin(0, 0.42, u) ** 1.6;
  putDown(ctx, before, visor, [mix(visor[0], 960, near), mix(visor[1], 540, near)], 5 ** near, true);
  faded(ctx, lin(0.22, 0.42, u), (c) => { c.fillStyle = '#04051a'; c.fillRect(0, 0, W, H); });
  if (far > 1) onItsPage(ctx, (c) => {
    after(c);
    c.globalCompositeOperation = 'destination-in';
    light(c, '#000000', rgba('#000000', 0));
  });
}
