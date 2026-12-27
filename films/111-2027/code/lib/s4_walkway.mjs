// 4.24 · A long corridor in an airport at night. On the moving walkway the discs rush past you, you go on foot. At its end some lab sits behind glass and decides. Nobody looks up, and then the blind comes down in front of you.
// Metres: x to the right, y up, z away from us. You stop at (0, 0, 0), one metre in front of the glass. The camera is the one of the garden (riseCamera in s4_rise.mjs), so that the corridor can become a path between hedges.
import {
  art, circlePts, clamp, form, H, halo, limb, lin, mix, mixHex, morph, orb, P, personF, rgba, s2, sh, W,
} from '../../../../bausatz/index.mjs';
import { STRIDE } from '../../../../bausatz/person-side.mjs';
import { eye } from './eye.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { carpetPlan, lampOnCarpet } from './s4_carpet.mjs';
import { riseCamera, risePlan } from './s4_rise.mjs';
import { CAST } from './people.mjs';
import { longShadow, type } from './s3_teile.mjs';

const HIGH = 4; // of the corridor
const [LEFT, RIGHT] = [-4.7, 4.9];
const GLASS = 1.05; // where the lab begins
const LAB = { from: -1.15, to: 4.35, top: 3.35, deep: 3.3 };
const WAY = { from: -3.7, to: -1.4, gate: 2.25 }; // the moving walkway
const TALL = 1.75;
const LAMPS = { first: -9.23, step: 2.4, r: 0.5 };
const DISC = 0.54;
const BLIND = '#1c4a4c';

export function walkwayPlan(s) {
  const start = s.r('4.24');
  const slow = s.w('too slow');
  return {
    start, slow, go: start + 0.1, stop: s.w('some lab') + 0.1, decides: s.w('decides'), shut: s.w('without') + 0.02, rise: risePlan(timesOf(s, '4.25', '4.27')),
    // when which disc passes you: every half a second one, the largest right at your side with "too slow"
    passes: [start + 0.62, start + 1.06, slow + 0.04, slow + 0.62, slow + 1.0, slow + 1.5, slow + 1.88, slow + 2.42].map((at, i) => ({ at, x: [-2.7, -2.35, -2.0, -2.75, -2.3, -2.62, -2.2, -2.6][i], r: DISC * [1, 0.92, 1.12, 0.95, 1.04, 0.9, 1, 0.96][i], speed: [7.4, 7.9, 7.6, 8.2, 7.5, 8, 7.6, 7.2][i] })),
  };
}
const WALK = 5.2;
/** Where you are on the way: a tired, even pace, and the last step is slow */
export function yourWay(t, p) {
  const BRAKE = 0.7;
  const speed = WALK / (p.stop - p.go - BRAKE / 2);
  const brake = clamp((t - (p.stop - BRAKE)) / BRAKE);
  const gone = speed * (clamp(t, p.go, p.stop - BRAKE) - p.go) + speed * BRAKE * (brake - (brake * brake) / 2);
  return { z: gone - WALK, gone, amp: 0.62 * lin(p.go, p.go + 0.3, t) * (1 - brake) };
}
/** First it looks up into the lamp, then it tilts down and follows you. When the blind is down the camera of the next picture takes over: it goes back until you are small, and up */
export function walkwayCamera(t, p) {
  const { z } = yourWay(t, p);
  const tilt = 1 - smooth(p.start + 0.02, p.start + 1.02, t);
  const near = mix(4.5, 3.7, s2(lin(p.start + 0.6, p.stop + 0.2, t)));
  if (t > p.rise.back) return riseCamera(t, p.rise);
  return eye({ at: [0, mix(1.737, 2.72, tilt), z - near], pitch: 1.3 * tilt, f: 1100, cy: 470, near: 0.05 });
}

// ── flat things in the room ──
const CLIP = 0.32;
/** A flat piece of the room as an outline on the screen, cut off in front of the lens */
function outlineOf(see, points) {
  const seen = points.map((point) => ({ point, deep: see(point)[3] }));
  const out = [];
  seen.forEach((one, i) => {
    const next = seen[(i + 1) % seen.length];
    if (one.deep >= CLIP) out.push(see(one.point).slice(0, 2));
    if (one.deep >= CLIP !== next.deep >= CLIP) {
      const share = (CLIP - one.deep) / (next.deep - one.deep);
      out.push(see(one.point.map((value, k) => mix(value, next.point[k], share))).slice(0, 2));
    }
  });
  return out;
}
const flat = (ctx, see, points, colour, ...steps) => {
  const shape = outlineOf(see, points);
  if (shape.length > 2) form(ctx, shape, colour, ...steps);
  return shape;
};
const onFloor = (x0, x1, z0, z1, y = 0) => [[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0]];
const onWall = (x, z0, z1, y0, y1) => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
const across = (z, x0, x1, y0, y1) => [[x0, y0, z], [x0, y1, z], [x1, y1, z], [x1, y0, z]];
const lampsFrom = (see) => Array.from({ length: 16 }, (_, i) => LAMPS.first + LAMPS.step * (i - 4)).filter((z) => z < GLASS && z > see.at[2] - 1.5);

/** The night outside the windows on the right: the apron with its lights, and the tail of a plane that waits there */
function outside(ctx, see) {
  const place = ([x, y, z]) => see([see.at[0] + x, y, z]);
  const [, line] = place([60, 0, 40]);
  form(ctx, (c) => c.rect(W * 0.4, -60, W, H + 60), '#10195c', sh(0, line + 10, 0, line - 420, '#7a4fb0', 0.9));
  form(ctx, (c) => c.rect(W * 0.4, line, W, H), '#0b1040', sh(0, line, 0, line + 200, '#2a3a8a', 0.6));
  const tail = [[15, 0.6, 8], [15, 5.6, 5.4], [15, 5.7, 3.9], [15, 2.2, 5.6], [15, 1.5, -4], [15, 0.2, -4], [15, 0.1, 7]].map(place);
  if (tail.every(([, , , deep]) => deep > 0.5)) form(ctx, tail.map(([x, y]) => [x, y]), '#4d49a6', sh(tail[1][0], tail[1][1], tail[0][0], tail[0][1] + 60, '#a9a2ea', 0.8));
  for (let i = 0; i < 18; i++) {
    const [x, y, k] = place([21 + 7 * (i % 3), 0.35, -14 + 5 * i]);
    if (k <= 0 || x > W + 60 || x < W * 0.4) continue;
    halo(ctx, x, y, Math.max(10, 0.9 * k), i % 4 ? P.c2 : P.g2, 0.7, { grain: 0 });
    form(ctx, (c) => c.arc(x, y, Math.max(2.4, 0.2 * k), 0, 7), i % 4 ? P.c1 : P.g1);
  }
}
/** The room itself. lit 0..1 = how far the lamps are on */
function corridor(ctx, see, t, p, lit) {
  const [z0, z1] = [see.at[2] - 0.5, GLASS];
  const line = 470;
  outside(ctx, see);
  // the wall on the right: posts between the windows
  flat(ctx, see, onWall(RIGHT, z0, z1, 0, 0.55), '#251c6e', sh(W, 0, W * 0.6, 0, '#110d42', 0.9));
  flat(ctx, see, onWall(RIGHT, z0, z1, 3.35, HIGH), '#1d1760');
  for (let z = -13.4; z < z1; z += 2.4) flat(ctx, see, onWall(RIGHT, Math.max(z, z0), Math.max(z + 0.34, z0), 0.4, 3.5), '#2f2680', sh(W, 0, W * 0.62, 0, '#15104c', 0.85));
  // the wall on the left
  flat(ctx, see, onWall(LEFT, z0, z1, 0, HIGH), '#2a2178', sh(-80, 0, 620, 0, '#0f0b3c', 0.95));
  for (let z = -13.4; z < z1; z += 2.4) flat(ctx, see, onWall(LEFT, Math.max(z, z0), Math.max(z + 0.07, z0), 0, HIGH), '#15104c');
  flat(ctx, see, onWall(LEFT, z0, z1, 1.32, 1.4), P.c3);
  // ceiling and floor
  flat(ctx, see, [[LEFT, HIGH, z0], [LEFT, HIGH, z1], [RIGHT, HIGH, z1], [RIGHT, HIGH, z0]], '#191356', sh(0, -80, 0, 330, '#0d0938', 0.7 * (see.pitch < 0.4 ? 1 : 0)));
  for (const z of lampsFrom(see)) flat(ctx, see, [[LEFT, HIGH, z + 1.18], [LEFT, HIGH, z + 1.23], [RIGHT, HIGH, z + 1.23], [RIGHT, HIGH, z + 1.18]], '#0f0b3e');
  const floor = flat(ctx, see, onFloor(LEFT, RIGHT, z0, z1), '#2a2380', sh(0, H + 60, 0, line + 60, '#110d45', 0.95));
  if (floor.length < 3) return;
  ctx.save();
  ctx.beginPath();
  floor.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  // the lab shines on the polished floor, and every lamp lies in it once more
  const open = 1 - s2(lin(p.shut, p.shut + 0.4, t));
  const [ax, ay] = see([LAB.from, 0, GLASS]);
  const [bx] = see([LAB.to, 0, GLASS]);
  if (open > 0) form(ctx, [[ax, ay], [bx, ay], [bx + (bx - 960) * 0.9, H + 40], [ax + (ax - 960) * 0.9, H + 40]], null, sh(0, ay - 10, 0, ay + 330, P.c2, 0.62 * open));
  for (const z of lampsFrom(see)) {
    const mirrored = outlineOf(see, circlePts(0, 0, 1, 30).map(([u, v]) => [u * LAMPS.r * 1.15, -HIGH * 0.72, z + v * LAMPS.r * 1.7]));
    if (mirrored.length > 2) form(ctx, mirrored, rgba('#ffb95e', 0.34 * lit));
    const [x, y, k] = see([0, 0, z]);
    if (see([0, 0, z])[3] > 0.6) halo(ctx, x, y, 1.5 * k, '#ff9a3c', 0.34 * lit, { flat: 0.3, grain: 0.3 });
  }
  ctx.restore();
}
/** Round lamps in the ceiling, one behind the other: the first of them is the one from beside your bed */
export function ceilingLamp(ctx, shape, [x, y, r], lit = 1) {
  if (lit > 0) halo(ctx, x, y, r * 2.6, '#ffae52', 0.75 * lit, { flat: clamp((Math.max(...shape.map(([, v]) => v)) - Math.min(...shape.map(([, v]) => v))) / (2 * r), 0.25, 1), grain: 0.3 });
  form(ctx, shape.map(([u, v]) => [x + (u - x) * 1.14, y + (v - y) * 1.14]), '#7d6cc0', sh(x + r, y - r, x - r * 0.4, y + r * 0.3, '#c9bcf2', 0.6));
  form(ctx, shape, mixHex('#4a4fa4', P.g1, lit), orb(x, y, r * 1.05, '#ffffff', 0.95 * lit));
}
export function lampOnScreen(see, z) {
  const shape = outlineOf(see, circlePts(0, 0, LAMPS.r, 48).map(([u, v]) => [u, HIGH, z + v]));
  const [x, y, k, deep] = see([0, HIGH, z]);
  return { shape, middle: [x, y, k * LAMPS.r], deep };
}

// ── the walkway and the discs on it ──
function walkway(ctx, see, t) {
  const [z0, z1] = [see.at[2] - 0.5, GLASS];
  flat(ctx, see, onFloor(WAY.from, WAY.to, z0, z1, 0.02), '#141048', sh(0, H, 0, 560, '#0a0730', 0.9));
  flat(ctx, see, onFloor(WAY.from + 0.24, WAY.to - 0.24, z0, z1, 0.03), '#1f4a78', sh(0, H + 40, 0, 540, '#0a1444', 0.95));
  const run = (t * 7) % 1.4; // the belt runs, its wide plates go away from us
  for (let z = Math.floor(z0 / 1.4) * 1.4 + run; z < z1; z += 1.4) flat(ctx, see, onFloor(WAY.from + 0.24, WAY.to - 0.24, Math.max(z, z0), Math.max(z + 0.16, z0), 0.032), rgba(P.c2, 0.34));
}
const rail = (ctx, see, x) => {
  const [z0, z1] = [see.at[2] - 0.5, GLASS - 0.25];
  flat(ctx, see, onWall(x, z0, z1, 0.03, 0.4), '#1d2c78', sh(0, H + 60, 0, 620, '#0b1046', 0.9));
  flat(ctx, see, onWall(x, z0, z1, 0.38, 0.46), '#0c0a34');
  flat(ctx, see, onWall(x, z0, z1, 0.445, 0.475), P.c2);
};
function disc(ctx, see, t, { at, x, r, speed }, z) {
  const place = [x, 0.05 + r, z];
  const [sx, sy, k, deep] = see(place);
  if (deep < 0.9 || sx + r * k < -40 || z > GLASS + 0.3) return;
  const gone = s2(lin(GLASS - 0.1, GLASS + 0.3, z));
  // a trail of light on the belt behind it
  flat(ctx, see, onFloor(x - r * 0.5, x + r * 0.5, Math.max(z - 2.6, see.at[2] + 0.9), z, 0.04), null, sh(sx, see([x, 0.04, z])[1], sx + (sx - 960) * 0.35, see([x, 0.04, z])[1] + 0.9 * k, P.c1, 0.6 * (1 - gone)));
  form(ctx, (c) => c.ellipse(sx, see([x, 0.04, z])[1], r * k * 0.62, r * k * 0.13, 0, 0, 7), rgba('#050424', 0.7));
  turbine(ctx, sx, sy, r * k, { turn: spin(t, at - 30, 9), blur: 0.2, lit: 1 - gone, glow: 1.1 });
}

// ── the end of the corridor ──
const QUESTION = { x: 2.28, y: 2.36, wide: 1.86, high: 1.13 }; // so large that no bar of the window cuts it, wherever we walk
/** The board on the wall of the lab: a question, and when it is decided, a tick */
const board = (done) => art(`board of some lab ${done}`, 500, 300, (c) => {
  form(c, (q) => q.roundRect(0, 0, 500, 300, 18), P.c5, sh(0, 320, 0, 120, '#04182e', 0.9), sh(520, -20, 300, 160, P.c4, 0.8));
  if (done) form(c, limb([[150, 158], [222, 226], [356, 82]], [25, 27, 24], 60), P.c1);
  else type(c, '?', 250, 236, { size: 270, align: 'center', color: P.c1 });
}, 1.4);
const LABS = [['#241a4a', 'bun', 0.9], ['#5b3520', 'short', 0.4], ['#a9aece', 'short', 0.2], ['#1a1230', 'bob', 0.7], ['#4a2616', 'curl', 0.5]];
const SKINS = [['#d3a07e', '#ffe6cd', '#8a5548'], ['#8c5b46', '#eabf9c', '#4a2a34'], ['#dcae90', '#ffeeda', '#946056'], ['#b98361', '#ffdcb8', '#6e4038'], ['#c99474', '#ffe2c4', '#7f4c42']];
const WHITE = ['#cfd9f0', '#ffffff', '#6f86bb'];
function lab(ctx, see, t, p) {
  const window = across(GLASS, LAB.from, LAB.to, 0, LAB.top);
  ctx.save();
  ctx.beginPath();
  outlineOf(see, window).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.clip();
  const back = GLASS + LAB.deep;
  const [cx, cy, k] = see([1.6, 1.7, back]);
  flat(ctx, see, across(back, LAB.from - 3, LAB.to + 3, 0, HIGH), '#2b86ad', orb(cx, cy - 1.6 * k, 5.2 * k, '#a9e6f6', 0.9), sh(cx, cy + 1.9 * k, cx, cy - 0.4 * k, '#125576', 0.85));
  flat(ctx, see, onFloor(LAB.from - 3, LAB.to + 3, GLASS, back), '#1a6488', sh(0, see([0, 0, GLASS])[1], 0, see([0, 0, back])[1], '#0b3f60', 0.8));
  flat(ctx, see, [[LAB.from - 3, HIGH, GLASS], [LAB.from - 3, HIGH, back], [LAB.to + 3, HIGH, back], [LAB.to + 3, HIGH, GLASS]], '#1c6f93');
  for (const x of [0.2, 2.9]) flat(ctx, see, [[x, HIGH - 0.02, GLASS + 0.6], [x, HIGH - 0.02, back - 0.5], [x + 1.1, HIGH - 0.02, back - 0.5], [x + 1.1, HIGH - 0.02, GLASS + 0.6]], P.c0);
  // the board turns once
  const flip = s2(lin(p.decides + 0.02, p.decides + 0.4, t));
  const [bx, by, bk] = see([QUESTION.x, QUESTION.y, back - 0.05]);
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(Math.max(0.02, Math.abs(Math.cos(Math.PI * flip))), 1);
  ctx.drawImage(board(flip > 0.5), (-QUESTION.wide / 2) * bk, (-QUESTION.high / 2) * bk, QUESTION.wide * bk, QUESTION.high * bk);
  ctx.restore();
  if (flip > 0 && flip < 1) form(ctx, across(back - 0.05, QUESTION.x - (QUESTION.wide / 2) * Math.abs(Math.cos(Math.PI * flip)), QUESTION.x + (QUESTION.wide / 2) * Math.abs(Math.cos(Math.PI * flip)), QUESTION.y - QUESTION.high / 2, QUESTION.y + QUESTION.high / 2).map((point) => see(point).slice(0, 2)), rgba('#8fe6ff', 0.35 * Math.sin(Math.PI * flip)));
  // they read, side by side, and all nod at once without looking up
  const nods = Math.sin(Math.PI * lin(p.decides + 0.1, p.decides + 0.52, t)) * 0.4;
  [-0.86, 0.98, 1.9, 2.82, 3.74].forEach((x, i) => {
    const at = GLASS + 0.95;
    const [px, py, pk] = see([x, 0, at]);
    const busy = 0.07 * Math.sin(t * (1.1 + 0.2 * i) + 2 * i);
    personF(ctx, px, py + 0.02 * pk, 1.72 * pk, {
      t, sit: 1, look: { ...CAST.weber, coat: WHITE, skin: SKINS[i], hair: LABS[i][0] }, hair: LABS[i][1], nod: -3.6 - 2.4 * nods + busy, turn: 0.22 * Math.sin(1.7 * i + 0.5 * t), arms: 'carry', loadW: 230,
      load: (c, lx, ly, wide, high) => form(c, (q) => q.roundRect(lx, ly, wide, high, 8), '#f4f7ff', sh(lx, ly + high, lx + wide * 0.4, ly, '#8fa6d8', 0.8)), l: 0.4, r: 0.6, shade: 0.55,
    });
  });
  // the table they sit at stands right behind the glass
  flat(ctx, see, onFloor(LAB.from - 1, LAB.to + 1, GLASS + 0.12, GLASS + 0.72, 0.8), '#bfe9f6', sh(0, see([0, 0.8, GLASS + 0.72])[1] - 4, 0, see([0, 0.8, GLASS + 0.12])[1], '#5aa9c9', 0.8));
  flat(ctx, see, across(GLASS + 0.12, LAB.from - 1, LAB.to + 1, 0, 0.8), '#0d4a6c', sh(0, see([0, 0, GLASS])[1], 0, see([0, 0.8, GLASS])[1], '#06243f', 0.9));
  // the blind: it comes down between the table and the glass
  const fall = lin(p.shut, p.shut + 0.42, t);
  if (fall > 0) {
    const down = Math.min(1, fall * fall * 1.02) - 0.035 * Math.sin(Math.PI * lin(p.shut + 0.42, p.shut + 0.6, t));
    const low = LAB.top * (1 - down);
    flat(ctx, see, across(GLASS + 0.05, LAB.from - 0.2, LAB.to + 0.2, low, HIGH), BLIND, sh(0, see([0, low, GLASS])[1], 0, see([0, low + 1.6, GLASS])[1], '#0d2a38', 0.55));
    flat(ctx, see, across(GLASS + 0.05, LAB.from - 0.2, LAB.to + 0.2, low, low + 0.11), '#4b8d86', sh(0, see([0, low, GLASS])[1], 0, see([0, low + 0.11, GLASS])[1], '#163f45', 0.9));
  }
  ctx.restore();
}
/** The wall round the glass, with the gate that is only for the discs */
function endWall(ctx, see) {
  const wall = (x0, x1, y0, y1, colour = '#241c70', ...steps) => flat(ctx, see, across(GLASS, x0, x1, y0, y1), colour, ...steps);
  wall(LEFT, LAB.from, 0, HIGH);
  wall(LAB.from, LAB.to, LAB.top, HIGH);
  wall(LAB.to, RIGHT, 0, HIGH);
  const [x0, y0] = see([WAY.from + 0.1, WAY.gate, GLASS]);
  const [x1, y1, k] = see([WAY.to - 0.1, 0, GLASS]);
  form(ctx, (c) => c.roundRect(x0 - 0.1 * k, y0 - 0.1 * k, x1 - x0 + 0.2 * k, y1 - y0 + 0.1 * k, [0.3 * k, 0.3 * k, 0, 0]), P.c2, sh(x0, y1, x0, y0, P.c3, 0.8));
  form(ctx, (c) => c.roundRect(x0, y0, x1 - x0, y1 - y0, [0.22 * k, 0.22 * k, 0, 0]), '#06142f', sh(0, y1 + 0.2 * k, 0, y0 + 0.9 * k, P.c4, 0.9));
  for (let x = LAB.from; x <= LAB.to + 0.01; x += (LAB.to - LAB.from) / 3) flat(ctx, see, across(GLASS - 0.02, x - 0.045, x + 0.045, 0, LAB.top), '#171252');
  flat(ctx, see, across(GLASS - 0.02, LAB.from - 0.05, LAB.to + 0.05, LAB.top - 0.04, LAB.top + 0.08), '#171252');
}
/** Two signs hang from the ceiling: the fast lane is for discs, the other one for people */
function signs(ctx, see) {
  const z = -2.7;
  const [, , k, deep] = see([0, 3, z]);
  if (deep < 0.5) return;
  const away = lin(0.5, 1, deep);
  const [fast, slow] = [see([(WAY.from + WAY.to) / 2, 3.18, z]), see([1.35, 3.18, z])];
  const plate = ([x, y], colour) => {
    for (const side of [-1, 1]) form(ctx, (c) => c.rect(x + side * 0.72 * k - 0.02 * k, y - 0.9 * k, 0.04 * k, 0.7 * k), '#0d0a38');
    form(ctx, (c) => c.roundRect(x - 0.98 * k, y - 0.3 * k, 1.96 * k, 0.6 * k, 0.07 * k), '#0f1450', sh(x - k, y + 0.4 * k, x + 0.2 * k, y - 0.1 * k, '#080a30', 0.9));
    form(ctx, (c) => c.roundRect(x - 0.98 * k, y + 0.24 * k, 1.96 * k, 0.06 * k, 0.03 * k), colour);
  };
  ctx.save();
  ctx.globalAlpha *= away;
  plate(fast, P.c2);
  turbine(ctx, fast[0] - 0.55 * k, fast[1] - 0.02 * k, 0.2 * k, { blur: 0, glow: 0 });
  for (const i of [0, 1, 2]) form(ctx, limb([[fast[0] + (-0.08 + 0.3 * i) * k, fast[1] - 0.16 * k], [fast[0] + (0.08 + 0.3 * i) * k, fast[1] - 0.02 * k], [fast[0] + (-0.08 + 0.3 * i) * k, fast[1] + 0.12 * k]], [0.035 * k, 0.035 * k, 0.035 * k], 24, 0), P.c1);
  plate(slow, P.g2);
  const [mx, my] = [slow[0] - 0.42 * k, slow[1] - 0.02 * k]; // somebody on foot
  form(ctx, (c) => c.arc(mx, my - 0.16 * k, 0.05 * k, 0, 7), P.g1);
  for (const [points, wide] of [[[[mx, my - 0.09 * k], [mx - 0.01 * k, my + 0.04 * k]], 0.045], [[[mx - 0.01 * k, my + 0.03 * k], [mx + 0.05 * k, my + 0.1 * k], [mx + 0.06 * k, my + 0.19 * k]], 0.024], [[[mx - 0.01 * k, my + 0.03 * k], [mx - 0.04 * k, my + 0.11 * k], [mx - 0.1 * k, my + 0.18 * k]], 0.024], [[[mx, my - 0.07 * k], [mx + 0.08 * k, my + 0.01 * k]], 0.018], [[[mx, my - 0.07 * k], [mx - 0.08 * k, my + 0.01 * k]], 0.018]]) form(ctx, limb(points, points.map(() => wide * k), 20), P.g1);
  const ax = slow[0] + 0.32 * k;
  form(ctx, limb([[ax, slow[1] + 0.13 * k], [ax, slow[1] - 0.14 * k]], [0.03 * k, 0.03 * k], 8), P.g1);
  form(ctx, limb([[ax - 0.1 * k, slow[1] - 0.05 * k], [ax, slow[1] - 0.16 * k], [ax + 0.1 * k, slow[1] - 0.05 * k]], [0.03 * k, 0.03 * k, 0.03 * k], 20, 0), P.g1);
  ctx.restore();
}

// ── you ──
function youOnFoot(ctx, see, t, p) {
  const { z, gone, amp } = yourWay(t, p);
  const [x, y, k] = see([0, 0, z]);
  const h = TALL * k;
  const wind = p.passes.reduce((sum, { at, x: side }) => sum + (side > -2.1 ? 1 : 0.45) * Math.exp(-(((t - at - 0.1) / 0.2) ** 2)), 0);
  const after = s2(lin(p.slow, p.slow + 0.3, t)) * (1 - s2(lin(p.slow + 0.75, p.slow + 1.2, t))); // your head goes after the one that has just passed
  const shut = s2(lin(p.shut + 0.05, p.shut + 0.5, t)); // your head sinks. Before the hedges come (overgrown) you stand exactly as in the garden
  const light = 1 - s2(lin(p.shut, p.shut + 0.4, t));
  const turn = -0.42 * after + 0.3 * s2(lin(p.stop - 0.2, p.stop + 0.3, t)) * (1 - shut);
  const pose = { t, back: 1, away: 1 - 0.4 * Math.abs(turn), look: CAST.you, arms: 'down', ph: gone / (STRIDE * TALL), amp, turn, nod: -0.32 + 0.3 * after + 0.3 * s2(lin(p.stop - 0.1, p.stop + 0.3, t)) - 0.36 * shut, wind: Math.min(1, wind) * 0.9, lean: 9 * wind - 4 * Math.sin(Math.PI * shut), l: 0.3 + 0.45 * light, r: 0.35 + 0.6 * light, shade: 0.65 + 0.05 * light };
  longShadow(ctx, [x, y], [x - 0.05 * k, y + 1.1 * k], h, (c, look) => personF(c, 0, 0, 1000, { ...pose, look }), { colour: '#0a0732', a: 0.62 * light, wide: 1.06 });
  halo(ctx, x, y + 0.012 * k, 0.5 * k, '#080528', 0.95, { flat: 0.2, op: 'source-over', grain: 0.4 });
  personF(ctx, x, y, h, pose);
}

export function corridorWalk(ctx, t, s) {
  const p = walkwayPlan(s);
  const see = walkwayCamera(t, p);
  corridor(ctx, see, t, p, 1);
  lab(ctx, see, t, p);
  endWall(ctx, see);
  walkway(ctx, see, t);
  rail(ctx, see, WAY.from + 0.08);
  const moving = p.passes.map((one) => ({ ...one, z: yourWay(one.at, p).z + one.speed * (t - one.at) })).filter((one) => one.z > see.at[2] + 0.8 && one.z < GLASS + 0.3).sort((a, b) => b.z - a.z);
  for (const one of moving) disc(ctx, see, t, one, one.z);
  rail(ctx, see, WAY.to - 0.08);
  for (const at of lampsFrom(see).toReversed()) {
    const { shape, middle, deep } = lampOnScreen(see, at);
    const number = Math.round((at - LAMPS.first) / LAMPS.step); // while the view tilts down past them, the far ones burn low: a row of bright lamps would flicker
    const lit = number < 2 ? 1 : mix(0.34, 1, smooth(p.start + 0.8, p.start + 1.6, t));
    if (deep > CLIP + 0.1 && shape.length > 8) ceilingLamp(ctx, shape, middle, lit);
  }
  signs(ctx, see);
  youOnFoot(ctx, see, t, p);
}

/**
 * 4.23 → 4.24: we come closer to the one lamp beside you until there is nothing else, and look straight into it. Then the view tilts down: it hangs in a ceiling, the first of a whole row.
 */
export const oneOfMany = {
  k: 'fn', lead: 0.54, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    const LOOK = 0.54;
    if (u >= LOOK) return after(ctx);
    const see = walkwayCamera(t, walkwayPlan(timesOf(s, '4.24', '4.25')));
    const { shape, middle: [x, y, r] } = lampOnScreen(see, LAMPS.first);
    const from = lampOnCarpet(t, carpetPlan(s));
    const now = zoomBetween(from, { x, y, r }, smooth(0, LOOK - 0.02, u));
    through(ctx, from, now, before);
    const dark = s2(lin(0.05, LOOK - 0.1, u));
    form(ctx, (c) => c.rect(-60, -60, W + 120, H + 120), rgba('#191356', dark));
    // the half dome fills up to a full disc
    const full = s2(lin(0.12, LOOK - 0.08, u));
    const own = circlePts(0, 0, 1, 48).map(([a, b]) => [now.x + a * now.r, now.y + (b > 0 ? b * full : b) * now.r]);
    const share = s2(lin(0.2, LOOK - 0.01, u));
    const seen = morph(own, shape.length === 48 ? shape : own, share);
    halo(ctx, now.x, now.y, now.r * 2.6, '#ffae52', 0.75 * s2(lin(0, 0.3, u)), { grain: 0.3 });
    const ring = s2(lin(0.22, LOOK - 0.06, u));
    if (ring > 0) form(ctx, seen.map(([a, b]) => [now.x + (a - now.x) * mix(1, 1.14, ring), now.y + (b - now.y) * mix(1, 1.14, ring)]), '#7d6cc0', sh(now.x + r, now.y - r, now.x - r * 0.4, now.y + r * 0.3, '#c9bcf2', 0.6));
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.1, u));
    form(ctx, seen, P.g1, orb(now.x, now.y - 0.34 * now.r * (1 - full), now.r * mix(0.95, 1.05, full), '#ffffff', 0.95));
    ctx.restore();
    return undefined;
  },
};
