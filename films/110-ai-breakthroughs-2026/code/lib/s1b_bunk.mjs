// Row 1.38: a bunk bed in the dark. Upstairs a brain is asleep, downstairs a heart sits bolt upright with a torch, and the whole bed shakes with its beat. The torch is the only light.
// Room in metres, the wall at Z 0. In screen px: the ladder (LADDER) takes over the golden threads of 1.37, the beam leaves through the ceiling into row 1.39.
import {
  art, blob, circlePts, form, halo, limb, lin, mix, mixHex, orb, prng, rgba, s2, sh, spline, type, H, W, xo,
} from '../../../../bausatz/index.mjs';
import { AMBER, GOLD } from './look.mjs';
import { threadOnScreen, yourBed } from './s1b_bed.mjs';
import { ALL, block, box, camera, contact, inside, lamp, motes, shaft, still, way } from './s1b_kit.mjs';

const VIEW = { eye: [-1.35, 1.0, 4.5], at: [0.12, 1.32, 0.4], f: 1590, cy: 438 };
const RAIL = [0.62, 1.0]; // the two sides of the ladder, X
const FRONT = 1.0; // Z of the open side of the bed
const TORCH = [0.125, 0.8, 0.45];
const PINK = { base: '#b0587f', lit: '#ffd0a8', deep: '#4c1f4a' };
const GREY = { base: '#a08cc4', lit: '#e9d6e6', deep: '#4b3a7c' };

/** Seconds since the last beat and how hard it was: two knocks, then a rest */
const beatAt = (t, from) => {
  const age = (((t - from) % 0.86) + 0.86) % 0.86;
  const knock = (since, hard) => (since < 0 ? 0 : hard * Math.exp(-9 * since) * Math.sin(Math.min(1, since * 12) * Math.PI * 0.5));
  return knock(age, 1) + knock(age - 0.24, 0.62);
};

const wall = (cam, key) => art(`1b bunk room ${key}`, W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, ALL, '#24401f', sh(1500, 100, 300, 900, '#3c5c2c', 0.6));
  // wallpaper: stripes and small sprigs
  for (let i = 0; i < 44; i++) {
    const x = -3.4 + i * 0.16;
    cam.face(c, [[x, 0, 0], [x + 0.08, 0, 0], [x + 0.08, 3.4, 0], [x, 3.4, 0]], i % 2 ? '#2f4f28' : '#294722');
    if (i % 2) for (let j = 0; j < 16; j++) {
      const [px, py, k] = cam.put([x + 0.04, 0.3 + j * 0.2 + (i % 4 ? 0.1 : 0), 0]);
      for (const s of [-1, 1]) form(c, (q) => blob(q, [[px, py, 1], [px + s * 0.02 * k, py - 0.022 * k], [px + s * 0.034 * k, py - 0.05 * k, 1], [px + s * 0.008 * k, py - 0.034 * k]]), '#6d8a48');
    }
  }
  cam.face(c, [[-4, 3.1, 0], [4.4, 3.1, 0], [4.4, 3.4, 0], [-4, 3.4, 0]], '#4f6a3a');
  cam.face(c, [[-4, 3.3, 0], [4.4, 3.3, 0], [4.4, 3.3, 4.2], [-4, 3.3, 4.2]], '#1d3420', cam.sh([1.8, 3.3, 0.3], [-1.6, 3.3, 1], '#55703a', 0.8));
  // floor and rug
  cam.face(c, [[-4, 0, 0], [4.4, 0, 0], [4.4, 0, 4.2], [-4, 0, 4.2]], '#3a2a24', cam.sh([0, 0, 1.2], [-2, 0, 3], '#7c5a34', 0.6));
  for (let i = -12; i < 14; i++) cam.face(c, [[i * 0.34, 0, 0], [i * 0.34 + 0.014, 0, 0], [i * 0.34 + 0.014, 0, 4.2], [i * 0.34, 0, 4.2]], '#1f1518');
  cam.face(c, [[-4, 0, 0.01], [4.4, 0, 0.01], [4.4, 0.16, 0.01], [-4, 0.16, 0.01]], '#5d7a45', cam.sh([-2, 0.02, 0.01], [-2, 0.16, 0.01], '#25381f', 0.8));
  const rug = Array.from({ length: 40 }, (_, i) => { const a = (i / 40) * 6.283; return [-0.1 + 1.65 * Math.cos(a), 0.012, 1.75 + 0.66 * Math.sin(a)]; });
  cam.face(c, rug.map(([x, y, z]) => [x + 0.05, 0, z + 0.03]), '#170f16');
  cam.face(c, rug, '#6a5a2c', cam.sh([0.2, 0, 1.2], [-1.2, 0, 2.2], '#c9a250', 0.7));
  cam.face(c, rug.map(([x, y, z]) => [-0.1 + (x + 0.1) * 0.8, y, 1.75 + (z - 1.75) * 0.8]), '#4d5c2b', cam.sh([0.2, 0, 1.2], [-1.2, 0, 2.2], '#a8a04c', 0.7));
  cam.face(c, rug.map(([x, y, z]) => [-0.1 + (x + 0.1) * 0.56, y, 1.75 + (z - 1.75) * 0.56]), '#7a6530', cam.sh([0.2, 0, 1.2], [-1.2, 0, 2.2], '#dcb45e', 0.6));
}, 1);

const WOOD = { top: '#c9975a', front: '#8d5f38', left: '#6d4630', right: '#4a2f28', bottom: '#d9a25c', back: '#4a2f28' };
const plank = (c, cam, size, dark = 0, lamp = 0.7) => block(cam, size, (name, points) => {
  const [x, y, z] = [mix(size[0], size[1], 0.5), mix(size[2], size[3], 0.5), size[5]];
  cam.face(c, points, mixHex(WOOD[name], '#1c1420', dark), lamp && cam.sh([TORCH[0], y, z], [TORCH[0] + (x > TORCH[0] ? 1.5 : -1.5), y, z], '#ffcf86', lamp));
});

/** The heart: a real one, with the stump of its great vessel, sitting under a blanket. push = its beat, 0 … 1 */
function heart(c, push, t) { // units: 1000 = 1 m, origin on the mattress
  const s = 1 + 0.07 * push;
  c.save();
  c.scale(s, 1 + 0.045 * push);
  const vessel = (points, radii, colour) => form(c, limb(points, radii, 30), colour, sh(points[0][0] + 60, 0, points[0][0] - 40, -30, PINK.lit, 0.6), sh(points[0][0] - 80, 0, points[0][0] - 10, 0, PINK.deep, 0.7));
  vessel([[-40, -470], [-70, -590], [-150, -640], [-210, -590]], [52, 50, 44, 40], '#8d6aa8');
  form(c, (q) => q.ellipse(-214, -578, 40, 17, 0.35, 0, 6.29), '#3d2350');
  vessel([[60, -460], [70, -590], [92, -690]], [46, 44, 42], '#c77a86');
  form(c, (q) => q.ellipse(94, -712, 42, 16, 0.1, 0, 6.29), '#4c1f3f');
  form(c, (q) => blob(q, [[-20, -500], [90, -520], [200, -440], [226, -300], [150, -140], [30, 0], [-90, -60], [-190, -190], [-226, -330], [-160, -460]]), PINK.base, sh(240, -260, 10, -300, PINK.lit, 0.95), sh(-260, -120, -20, -260, PINK.deep, 0.9), orb(96, -330, 150, '#ffe0ba', 0.45));
  for (const run of [[[-10, -490], [20, -360], [80, -250], [92, -130]], [[24, -350], [-60, -260], [-90, -150]], [[60, -290], [140, -240], [160, -180]]]) form(c, limb(run, [15, 11, 4], 26), '#8a3a68', sh(run[0][0] + 30, 0, run[0][0] - 20, 0, '#e59a9a', 0.5));
  c.restore();
}
/** Its two thin arms and the torch, in front of the blanket */
function torchArms(c, t, push) {
  const jump = -12 * push;
  const sleeve = (points) => { form(c, limb(points, [26, 22, 19], 34), PINK.base, sh(points[1][0] + 40, points[1][1] - 40, points[1][0] - 30, points[1][1] + 20, PINK.lit, 0.8), sh(points[1][0] - 60, points[1][1] + 60, points[1][0], points[1][1], PINK.deep, 0.6)); };
  sleeve([[170, -330 + jump], [262, -200 + jump], [196, -120 + jump]]);
  sleeve([[-150, -300 + jump], [-70, -150 + jump], [92, -108 + jump]]);
}
function torch(c) { // origin in the grip, shines to the right and up
  form(c, limb([[-150, 0], [40, 0]], [34, 34], 6), '#3f4e58', sh(0, -44, 0, 6, '#cfe0e4', 0.7), sh(0, 46, 0, 0, '#16202a', 0.8));
  for (const x of [-120, -96, -72]) form(c, limb([[x, -32], [x, 32]], [4, 4], 4), '#1c2832');
  form(c, [[34, -36], [104, -62], [120, -62], [120, 62], [104, 62], [34, 36]], '#54666f', sh(0, -64, 0, 0, '#e2eef0', 0.8), sh(0, 70, 0, 10, '#16202a', 0.8));
  form(c, (q) => q.ellipse(121, 0, 15, 62, 0, 0, 6.29), '#fff2c9');
}
const knob = (c, x, y, r, thumb) => { // a mitten hand, its thumb over the torch
  form(c, circlePts(x, y, r, 30), '#c77a86', sh(x + r, y - r, x - r * 0.3, y, PINK.lit, 0.8), sh(x - r, y + r, x, y, PINK.deep, 0.6));
  form(c, limb([[x - 4, y - r * 0.6], [x + thumb, y - r * 1.1]], [12, 11], 10), '#c77a86', sh(x + 20, y - 60, x, y - 20, PINK.lit, 0.7));
};
/** The brain on its pillow, blanket up to where its chin would be. up = breath */
function brain(c, up, hop) {
  form(c, (q) => blob(q, [[-560, 10], [-590, -110], [-520, -190], [-330, -206], [-170, -180], [-140, -60], [-170, 14]]), '#cfc7e6', sh(-600, -240, -300, -60, '#fff6e0', 0.75), sh(-120, 40, -300, -60, '#5c4d86', 0.8));
  c.save();
  c.translate(-330, -150 - hop);
  c.rotate(-0.12);
  const s = 1 + 0.02 * up;
  c.scale(s, s);
  const shape = [[-190, 30], [-214, -60], [-170, -160], [-60, -216], [70, -214], [180, -150], [216, -50], [180, 50], [90, 86], [-90, 90]];
  form(c, (q) => blob(q, shape), GREY.base, sh(240, 40, 0, -60, GREY.lit, 0.8), sh(-240, 60, -40, -60, GREY.deep, 0.75));
  for (const run of [
    [[-176, -20], [-120, -60], [-150, -120], [-90, -150], [-60, -100]], [[-60, -196], [-20, -150], [-50, -90], [10, -60], [40, -110]], [[30, -204], [80, -160], [60, -110], [120, -80], [170, -120]],
    [[-150, 40], [-100, 0], [-40, 20], [-20, -30], [40, -14]], [[60, 60], [70, 10], [130, 0], [150, -40], [200, -50]], [[-60, 74], [-30, 50], [20, 60]],
  ]) {
    form(c, limb(run.map(([x, y]) => [x + 5, y + 6]), [9, 11, 9], 40), GREY.deep);
    form(c, limb(run.map(([x, y]) => [x + 11, y + 13]), [4, 6, 4], 40), GREY.lit);
  }
  // a small nightcap, blue
  c.translate(-40, -196);
  c.rotate(-0.25);
  form(c, limb([[0, -20], [-60, -110], [-150, -120], [-196, -60]], [84, 56, 30, 12], 40), '#3f5a9a', sh(60, -160, -60, -40, '#c4d4ff', 0.7), sh(-160, 20, -80, -60, '#1b2656', 0.7));
  form(c, circlePts(-200, -46, 25, 30), '#e6e2f4', sh(-160, -10, -210, -56, '#7d7ab4', 0.8));
  form(c, limb([[-92, 2], [0, 22], [92, 0]], [23, 25, 23], 30), '#e6e2f4', sh(-100, 40, 0, 0, '#7d7ab4', 0.7));
  c.restore();
}
const cover = (c, x0, x1, high, colour, lit, deep, up = 0) => {
  form(c, (q) => blob(q, [[x0, 30, 1], [x0 - 10, -high], [mix(x0, x1, 0.25), -high - 40 - up], [mix(x0, x1, 0.55), -high + 10], [mix(x0, x1, 0.8), -high - 24], [x1, -high * 0.4], [x1 + 6, 30, 1]]), colour, sh(0, -high - 60, 0, 0, lit, 0.7), sh(x0 - 30, 60, mix(x0, x1, 0.3), 0, deep, 0.7));
  for (let i = 1; i < 6; i++) { const x = mix(x0, x1, i / 6); form(c, limb([[x + 10, -high * 0.8], [x - 8, -high * 0.3], [x + 6, 26]], [3, 9, 5], 20), rgba(deep, 0.6)); }
};

const seen = (t, when) => camera({ ...VIEW, eye: [VIEW.eye[0] + 0.16 * lin(when.start, when.end, t), VIEW.eye[1], VIEW.eye[2] - 0.2 * lin(when.start, when.end, t)] });

/** gold 0..1 = the ladder is still made of the golden threads · torch 0..1 */
export function bunkBed(ctx, t, when, { gold = 0, bed = 1 } = {}) {
  const cam = seen(t, when);
  const on = 0.55 + 0.45 * s2(lin(when.heart - 0.12, when.heart + 0.12, t)); // it shines from the start, but under the blanket until the heart is named
  const push = beatAt(t, when.heart) * mix(0.55, 1, s2(lin(when.heart - 0.3, when.heart + 0.3, t)));
  const shake = 0.02 * push * Math.sin(t * 41);
  ctx.drawImage(wall(camera(VIEW), 'still'), -80 + 26 * lin(when.start, when.end, t), -80, W + 160, H + 160);

  // the light: a cone out of the torch to the upper right, on wall and ceiling the ladder stands in it as a shadow
  const [tx, ty] = cam.put(TORCH);
  const sway = 0.03 * Math.sin(t * 1.3) + 0.6 * shake;
  const dir = (a, long) => [tx + long * Math.cos(a + sway), ty + long * Math.sin(a + sway)];
  const [low, high] = [-0.16, -1.02];
  const spot = [tx + 1080, ty - 720];
  ctx.save();
  ctx.globalAlpha *= on;
  halo(ctx, ...spot, 760, AMBER.light, 0.75);
  inside(ctx, [[tx, ty], dir(low, 2300), dir(high, 2300)], (c) => {
    form(c, ALL, null, sh(tx, ty, tx + 1500, ty - 900, '#ffdf9e', 0.62, 0.9));
  });
  // shadows of rails and rungs, fanned out from the torch, only on the wall behind
  const far = (X, Y, z = FRONT) => { const [x, y] = cam.put([X, Y, z]); const k = 1.62; return [tx + (x - tx) * k, ty + (y - ty) * k]; };
  inside(ctx, [[tx, ty], dir(low, 2300), dir(high, 2300)], (c) => {
    for (const X of RAIL) form(c, [far(X - 0.03, 0.8), far(X + 0.03, 0.8), far(X + 0.03, 2.4), far(X - 0.03, 2.4)], 'rgba(20,34,18,0.72)');
    for (let i = 0; i < 6; i++) form(c, [far(RAIL[0], 0.94 + i * 0.26), far(RAIL[1], 0.94 + i * 0.26), far(RAIL[1], 1.0 + i * 0.26), far(RAIL[0], 1.0 + i * 0.26)], 'rgba(20,34,18,0.66)');
  });
  ctx.restore();

  // ── the bed, it rocks round its feet ──
  const [fx, fy] = cam.put([0, 0, 0.5]);
  ctx.save();
  ctx.transform(1, 0, shake, 1 - 0.006 * push, -shake * fy, 0.006 * push * fy);
  // the bed throws its shadow on the floor towards us
  cam.face(ctx, [[-1.3, 0, 0.1], [1.3, 0, 0.1], [1.6, 0, 1.5], [-1.9, 0, 1.45]], 'rgba(14,8,18,0.62)');
  for (const X of [-1.24, 1.16]) plank(ctx, cam, [X, X + 0.08, 0, 2.42, 0.06, 0.14], 0.45);
  const deck = (y) => {
    plank(ctx, cam, [-1.2, 1.2, y - 0.09, y, 0.08, 0.94], y > 1 ? 0 : 0.5, y > 1 ? 0.9 : 0.3);
    if (y > 1) for (let i = 0; i < 9; i++) cam.face(ctx, [[-1.1 + i * 0.26, y - 0.092, 0.1], [-0.98 + i * 0.26, y - 0.092, 0.1], [-0.98 + i * 0.26, y - 0.092, 0.94], [-1.1 + i * 0.26, y - 0.092, 0.94]], '#5a3a2c');
    block(cam, [-1.18, 1.18, y, y + 0.13, 0.1, 0.92], (name, points) => cam.face(ctx, points, name === 'top' ? '#cfc6dd' : '#8f83ac', cam.sh([0.1, y + 0.1, 0.9], [-1.3, y + 0.1, 0.9], '#ffe7ba', y > 1 ? 0.25 : 0.8)));
  };
  // lower bunk
  deck(0.45);
  const lit = cam.put([0.0, 0.8, 0.1]);
  halo(ctx, lit[0] + 60, lit[1] - 40, 560, '#ffc27a', 0.5 * on);
  cam.on(ctx, [-0.12, 0.58, 0.45], (c) => { c.scale(0.001, 0.001); // the pillow behind its back
    form(c, (q) => blob(q, [[-640, -20], [-700, -200], [-650, -380], [-500, -420], [-330, -470], [-240, -300], [-250, -90], [-300, 0]]), '#bdb2d4', sh(-200, -260, -480, -260, '#ffe9c0', 0.8), sh(-640, 0, -460, -200, '#4a3c6c', 0.8));
    for (const run of [[[-640, -340], [-560, -300], [-500, -220]], [[-300, -430], [-350, -340], [-420, -280]], [[-660, -60], [-560, -100], [-480, -90]]]) form(c, limb(run, [4, 12, 3], 20), '#7d6ea0');
    c.translate(-20, 24 - 16 * push);
    heart(c, push, t);
    c.translate(20, -24 + 16 * push);
    cover(c, -300, 1200, 150, '#5b6f3a', '#f0d88c', '#22331c', 6 * push);
    torchArms(c, t, push);
    c.save();
    c.translate(150, -140 - 12 * push);
    c.rotate(-0.66 + sway);
    torch(c);
    c.restore();
    knob(c, 188, -118 - 12 * push, 36, 30);
    knob(c, 92, -100 - 12 * push, 34, 34);
  });
  halo(ctx, tx + 60, ty - 44, 300, '#fff0c4', 0.95 * on);
  // upper bunk
  deck(1.62);
  const up = Math.sin(t * 1.5);
  cam.on(ctx, [-0.3, 1.75, 0.5], (c) => { c.scale(0.00118, 0.00118);
    brain(c, up, 26 * push);
    c.translate(0, -5 * push);
    cover(c, -400, 1110, 138, '#4c4a86', '#c9c4ee', '#201d4c', 16 * up);
  });
  // side boards, their front carries the words
  plank(ctx, cam, [-1.24, 1.24, 1.5, 1.76, 0.94, 1.0], 0.06, 0.9);
  plank(ctx, cam, [-1.24, 1.24, 0.34, 0.6, 0.94, 1.0], 0.06, 0.95);
  const label = (text, y, from) => {
    const u = xo(lin(from - 0.08, from + 0.3, t));
    if (u <= 0) return;
    const [a, b, d] = [cam.put([-1.14, y, 1.001]), cam.put([1.14, y, 1.001]), cam.put([-1.14, y + 0.2, 1.001])];
    ctx.save();
    ctx.transform((b[0] - a[0]) / 1000, (b[1] - a[1]) / 1000, 0, 1, a[0], a[1]);
    const size = (a[1] - d[1]) * 0.96;
    for (const [dx, dy, colour] of [[1.6, 2.4, '#f2c88a'], [0, 0, '#2c1720']]) type(ctx, text, 20 + dx, -4 + dy, { size, sp: 4, color: colour, a: u });
    ctx.restore();
  };
  label('BRAIN ASLEEP', 1.545, when.brain);
  label('HEART AWAKE', 0.385, when.heart + 0.05);
  // posts in front, ladder
  for (const X of [-1.27, 1.19]) plank(ctx, cam, [X, X + 0.08, 0, 2.42, 0.94, 1.03], X < 0 ? 0.25 : 0.05, 0.8);
  ladder(ctx, cam, gold);
  ctx.restore();

  slipper(ctx, cam, t, push);
  motes(ctx, t, { seed: 9, count: 34, from: [tx + 60, ty - 700, 900, 680], fly: [40, -50], colour: '#ffe9b8', a: 0.8 });
  // the post of another bed, right in front of the lens
  const post = [[-60, -40], [96, -40], [120, H + 40], [-60, H + 40]];
  form(ctx, post, '#120c14', sh(130, 300, 60, 330, '#6d4a2c', 0.7));
  lamp(ctx, tx + 220, ty - 160, { a: 0.72, tone: '#2c2a44', near: 330, far: 1260 });
}
function ladder(ctx, cam, gold) {
  for (let i = 0; i < 7; i++) plank(ctx, cam, [RAIL[0], RAIL[1], 0.3 + i * 0.27, 0.35 + i * 0.27, 1.05, 1.1], 0, 0.9);
  for (const X of RAIL) plank(ctx, cam, [X - 0.03, X + 0.03, 0, 2.3, 1.04, 1.1], 0, 0.9);
  if (gold <= 0) return;
  ctx.save();
  ctx.globalAlpha *= gold;
  for (const X of RAIL) { const points = Array.from({ length: 14 }, (_, i) => cam.put([X, -0.02 + (i / 13) * 2.32, 1.11])); cord(ctx, points.map(([x, y, k]) => [x, y, 0.03 * k])); }
  for (let i = 0; i < 7; i++) { const points = Array.from({ length: 6 }, (_, n) => cam.put([mix(RAIL[0], RAIL[1], n / 5), 0.325 + i * 0.27, 1.11])); cord(ctx, points.map(([x, y, k]) => [x, y, 0.024 * k])); }
  ctx.restore();
}
/** A twisted golden cord through [x, y, radius] */
export function cord(ctx, points) {
  const radii = Array.from({ length: 6 }, (_, n) => points[Math.round((n / 5) * (points.length - 1))][2]);
  form(ctx, limb(points.map(([x, y]) => [x, y]), radii, 60), GOLD.base, sh(points[0][0] + 20, 0, points[0][0] - 10, 0, GOLD.deep, 0.5));
  for (let n = 1; n < points.length; n++) {
    const [[ax, ay], [bx, by, r]] = [points[n - 1], points[n]];
    const long = Math.hypot(bx - ax, by - ay) || 1;
    const [tx, ty] = [(bx - ax) / long, (by - ay) / long];
    for (let d = r; d < long; d += Math.max(6, 1.9 * r)) {
      const [x, y] = [ax + tx * d, ay + ty * d];
      form(ctx, limb([[x + ty * r * 0.9 - tx * r * 0.7, y - tx * r * 0.9 - ty * r * 0.7], [x - ty * r * 0.9 + tx * r * 0.7, y + tx * r * 0.9 + ty * r * 0.7]], [0.16 * r, 0.24 * r], 4), GOLD.deep);
    }
  }
}
function slipper(ctx, cam, t, push) {
  cam.on(ctx, [-0.62, 0.02 + 0.03 * push, 1.7], (c) => {
    c.scale(0.001, 0.001);
    contact(c, 20, 10, 210, '#0c0710', 0.8, 0.22);
    form(c, (q) => blob(q, [[-170, 0, 1], [-176, -30], [-60, -40], [40, -44], [150, -70], [196, -30], [180, 4, 1]]), '#5f3f7a', sh(200, -90, 20, -20, '#f0c9a8', 0.8));
    form(c, (q) => blob(q, [[10, -40, 1], [40, -110], [130, -112], [200, -50], [190, 0, 1], [30, -4, 1]]), '#7a4f92', sh(210, -130, 60, -40, '#ffd9b0', 0.8), sh(0, 0, 80, -40, '#2b1a40', 0.7));
  });
}

export function bunkTimes(s) {
  return { start: s.a, brain: s.w('sleeping'), heart: s.w('with a heart') + 0.24, end: s.b };
}

/** 1.37 ⇒ 1.38: the camera follows the golden threads up and out of the picture. They hang down from a bunk bed and are its ladder */
export const upTheThreads = (sleep) => way(0.62, 1.2, (ctx, u, { before, t, next }) => {
  const v = s2(u);
  const lift = H * 1.0;
  const [lower, upper] = [still(0, u > 0.02 ? (c) => yourBed(c, t, sleep, { threads: false }) : before), still(1, (c) => bunkBed(c, t, bunkTimes(next), { gold: 1 - lin(0.86, 1, u) }))];
  ctx.drawImage(upper, 0, -lift * (1 - v));
  ctx.drawImage(lower, 0, lift * v);
  // the floor of one room runs into the dark of the other
  const seam = lift * v;
  form(ctx, box(-60, seam - 180, W + 120, 184), null, sh(0, seam + 4, 0, seam - 175, '#1a1230', 1, 1));
  form(ctx, box(-60, seam - 2, W + 120, 150), null, sh(0, seam - 2, 0, seam + 140, '#1a1230', 1, 1));
  const cam = seen(t, bunkTimes(next));
  [0, 1, 2].forEach((i) => {
    const thread = threadOnScreen(t, sleep, i);
    const bend = Math.max(2, thread.findIndex(([, y]) => y < 210)); // from here on it leaves its old way
    const kept = thread.slice(0, bend).map(([x, y, r]) => [x, y + seam, r]);
    const last = kept.at(-1);
    const [x, y, k] = cam.put([[RAIL[0], RAIL[1], mix(...RAIL, 0.5)][i], 0.02, 1.11]);
    const goal = [x, y - lift * (1 - v), 0.03 * k];
    const path = spline([[last[0], last[1]], [mix(last[0], goal[0], 0.3), mix(last[1], goal[1], 0.34)], [mix(last[0], goal[0], 0.88), mix(last[1], goal[1], 0.7)], [goal[0], goal[1]]], 18);
    const free = s2(lin(0, 0.3, u));
    const old = (n) => { const p = thread[Math.min(thread.length - 1, bend + n)]; return [p[0], p[1] + seam, p[2]]; };
    let whole = [...kept, ...path.slice(1).map(([px, py], n) => { const from = old(n); return [mix(from[0], px, free), mix(from[1], py, free), mix(from[2], mix(last[2], goal[2], n / 17), free)]; })];
    // where old and new way meet, the cord bends softly
    for (let round = 0; round < 10; round++) whole = whole.map((p, n) => { const near = free * lin(9, 5, Math.abs(n - bend + 1)); if (!near || !n || n === whole.length - 1) return p; return [0, 1].map((k0) => mix(p[k0], (whole[n - 1][k0] + p[k0] + whole[n + 1][k0]) / 3, near)).concat(p[2]); });
    cord(ctx, whole);
  });
});
