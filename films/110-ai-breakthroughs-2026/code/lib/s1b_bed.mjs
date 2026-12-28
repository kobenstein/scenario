// Rows 1.35 to 1.37, one flight of the camera: your bed from straight above, the same bed in the sleep lab, the cloth from so near that its threads are ropes.
// Metres. X right, Y up, Z towards the foot of the bed. The mattress lies from Z −1.2 to 1.2, X −0.8 to 0.8, its top at Y 0.55. You lie on your back at X = LIE.
import {
  art, blob, circlePts, clamp, form, halo, kf, limb, lin, memo, mix, mixHex, morph, orb, prng, q4, rgba, s2, sh, spline, type, W, H, xo,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD } from './look.mjs';
import { ALL, between, block, box, camera, contact, flatOn, inHeaps, inside, laid, lamp, motes, placed, way } from './s1b_kit.mjs';

const LIE = 0.26;
const TOP = 0.55;
const CELL = 0.14;
const [ACROSS, ALONG] = [10, 13]; // 130 patches
const [LEFT, CHIN] = [-0.7, -0.6];

/** How high the cloth lies over the mattress: chest, belly, two legs, two feet under it */
const bump = (x, z) => {
  const d = x - LIE;
  const hill = (cx, cz, wx, wz, high) => high * Math.exp(-(((d - cx) / wx) ** 2) - (((z - cz) / wz) ** 2));
  const leg = (side) => 0.12 * Math.exp(-(((d - side * 0.1) / 0.085) ** 2)) * lin(0.1, 0.3, z) * (1 - lin(0.95, 1.12, z));
  return hill(0, -0.42, 0.24, 0.26, 0.17) + hill(0, -0.08, 0.21, 0.3, 0.15) + leg(1) + leg(-1) + hill(0.11, 0.93, 0.085, 0.13, 0.1) + hill(-0.11, 0.95, 0.085, 0.13, 0.1);
};
const cloth = (x, z) => [x, TOP + 0.045 + bump(x, z), z];
/** Lit from the window on the left: −1 … 1 */
const slope = (x, z) => clamp((bump(x + 0.05, z) - bump(x - 0.05, z)) * 7 + (bump(x, z + 0.05) - bump(x, z - 0.05)) * 2.5, -1, 1);

// ── the three places of the camera ──
const ABOVE = { eye: [-0.1, 3.2, -0.62], at: [-0.1, 0, -0.621], f: 1960, cy: 500, roll: -0.09 };
const LAB = { eye: [-0.95, 2.0, 2.95], at: [0.16, 1.0, -0.6], f: 1610, cy: 500 };
const NEAR = { eye: [0.3, 0.9, 0.283], at: [0.68, 0.6, 0.305], f: 1700, cy: 485 }; // the words on the patches stay above the subtitles
const NEAR_END = { eye: [0.36, 0.875, 0.286], at: [0.74, 0.6, 0.308], f: 1700, cy: 470 }; // a little after the threads
function viewAt(t, when) {
  const drift = lin(when.start, when.lab, t);
  const above = { ...ABOVE, f: ABOVE.f * mix(1.05, 0.86, drift), roll: ABOVE.roll + 0.15 * drift }; // you drift off
  const lab = { ...LAB, eye: [mix(-1.05, -0.6, lin(when.lab, when.near, t)), LAB.eye[1], LAB.eye[2] - 0.4 * lin(when.lab, when.near, t)] };
  const near = between(NEAR, NEAR_END, s2(lin(when.near, when.end + 0.6, t)));
  if (t < when.near) return between(above, lab, q4(lin(when.lab - 0.15, when.lab + 1.2, t)));
  return between(lab, near, q4(lin(when.near, when.near + 1.25, t)));
}

// ── colours: your bedroom turns into the lab while the camera flies ──
const TONES = {
  board: ['#5a4c9c', '#1f5560'], gap: ['#2c2360', '#0f3340'], glow: ['#8f8ade', '#3f8f94'], frame: ['#3a2d72', '#d5dbe8'], frameLit: ['#a9a0ec', '#ffffff'], frameDark: ['#1d1648', '#4c6480'],
};
const tone = (name, lab) => mixHex(...TONES[name], Math.round(lab * 16) / 16);
const QUILT = ['#6d74c8', '#4a4f9f', '#8d92dc', '#3c5a8c', '#5b4a98', '#7ea2c8', '#363a80', '#8a6fb6'];
const patchTone = memo('1b patch tones', () => { const random = prng(130); return Array.from({ length: ACROSS * ALONG }, () => QUILT[Math.floor(random() * QUILT.length)]); });
const DOT = '#241a4e';
const LINEN = '#8d88d6';

/** Panes of moonlight. at = where the moon stands, 0 … 1: they wander over the bed from the foot to the pillow. lift(x, z) = height of what they fall on */
const FALL = [0.75, 0.42]; // metres to the right and down the bed for each metre of height
function panes(ctx, cam, at, lift, colour, a) {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    const [x0, z0] = [-1.0 + i * 0.58 + 1.0 * at, -1.55 + j * 0.6 + 0.9 * (0.5 - at)];
    const ring = [];
    const corners = [[0, 0], [0.5, 0.1], [0.5, 0.62], [0, 0.52]];
    corners.forEach(([ax, az], k) => {
      const [bx, bz] = corners[(k + 1) % 4];
      for (let n = 0; n < 7; n++) {
        const [gx, gz] = [x0 + mix(ax, bx, n / 7), z0 + mix(az, bz, n / 7)];
        let high = 0.5;
        for (let r = 0; r < 3; r++) high = lift(gx - FALL[0] * high + 0.4, gz - FALL[1] * high + 0.3);
        ring.push([gx - FALL[0] * high + 0.4, high, gz - FALL[1] * high + 0.3]);
      }
    });
    cam.face(ctx, ring, rgba(colour, a));
  }
}

// ── the room ──
function floor(ctx, cam, lab, at) {
  const [near, far] = [cam.eye[2] + 1, -1.75];
  form(ctx, ALL, tone('gap', lab));
  // one shading for the whole floor, the boards only change its tone: twenty shaded boards took the library 100 ms
  cam.face(ctx, [[-2.8, 0, far], [3.4, 0, far], [3.4, 0, near], [-2.8, 0, near]], mixHex(tone('board', lab), tone('gap', lab), 0.2), cam.sh([-1.7, 0, -0.6], [1.2, 0, 0.3], tone('glow', lab), 0.4));
  for (let i = -9; i < 11; i++) {
    const x = i * 0.31;
    const shade = 0.5 + 0.5 * Math.sin(i * 7.3);
    cam.face(ctx, [[x, 0, far], [x + 0.3, 0, far], [x + 0.3, 0, near], [x, 0, near]], rgba(tone('gap', lab), 0.4 * shade));
    cam.face(ctx, [[x + 0.3, 0, far], [x + 0.31, 0, far], [x + 0.31, 0, near], [x + 0.3, 0, near]], tone('gap', lab));
  }
  panes(ctx, cam, at, () => 0, mixHex('#c9ccff', '#bff0ea', lab), 0.42);
  // the bed throws its shadow to the right
  cam.face(ctx, [[-0.7, 0, 1.26], [0.84, 0, 1.26], [1.42, 0, 1.5], [1.42, 0, -0.85], [0.84, 0, -1.2]], rgba(mixHex('#150e3c', '#051c26', lab), 0.72));
}
function wall(ctx, cam, lab, t, when) {
  if (lab <= 0) return;
  const Z = -1.75;
  const face = (x0, y0, x1, y1, colour, ...steps) => cam.face(ctx, [[x0, y1, Z], [x1, y1, Z], [x1, y0, Z], [x0, y0, Z]], colour, ...steps);
  face(-4, 0, 4.4, 3.4, '#1b4f59', cam.sh([-1.2, 1.7, Z], [1.9, 1.3, Z], '#5fa7a4', 0.55), cam.sh([3.2, 1, Z], [1.0, 1.4, Z], '#0a2635', 0.9));
  face(-4, 0, 4.4, 0.86, '#123f4b', cam.sh([-1.2, 0.86, Z], [1.6, 0.4, Z], '#3b8286', 0.5));
  face(-4, 0.86, 4.4, 0.9, '#6fb3ac');
  // window: the night goes by in it, the moon from left to right
  const [x0, x1, y0, y1] = [-1.62, -0.42, 0.98, 2.2];
  face(x0 - 0.07, y0 - 0.07, x1 + 0.07, y1 + 0.07, '#d9e6ea', cam.sh([x1, y0, Z], [x0, y1, Z], '#5d8c9c', 0.8));
  const pane = cam.outline([[x0, y1, Z], [x1, y1, Z], [x1, y0, Z], [x0, y0, Z]]);
  inside(ctx, pane, (c) => {
    form(c, ALL, '#141c56', cam.sh([-1, y0 - 0.2, Z], [-1, y1, Z], '#4a5cb8', 0.9));
    const go = lin(when.line - 0.6, when.end - 5.2, t);
    const [mx, my, k] = cam.put([mix(-1.55, -0.5, go), 1.36 + 0.4 * Math.sin(Math.PI * mix(0.12, 0.9, go)), Z]);
    for (const [sx, sy] of [[-1.5, 2.06], [-1.2, 1.62], [-0.86, 2.1], [-0.6, 1.4], [-1.38, 1.24], [-0.98, 1.84]]) { const p = cam.put([sx, sy, Z]); form(c, circlePts(p[0], p[1], 2.4, 12), '#dfe6ff'); }
    halo(c, mx, my, 0.55 * k, '#aab8ff', 0.8);
    form(c, circlePts(mx, my, 0.135 * k, 60), '#f6f3e4', sh(mx + 0.16 * k, my + 0.1 * k, mx - 0.02 * k, my, '#a9a4d0', 0.7), orb(mx - 0.03 * k, my + 0.03 * k, 0.05 * k, '#cfc8dd', 0.7));
  });
  for (const x of [-1.02]) face(x - 0.02, y0, x + 0.02, y1, '#c3d6dd');
  face(x0, 1.58, x1, 1.62, '#c3d6dd');
  face(x0 - 0.12, y0 - 0.13, x1 + 0.12, y0 - 0.06, '#eef6f4', cam.sh([-1, y0 - 0.16, Z], [-1, y0 - 0.07, Z], '#6f9aa6', 0.9));
}
/** The box on the wall that all the thin wires run to, with its paper strip */
const BOX = [1.18, 1.42, -1.72];
function labThings(ctx, cam, lab, t, when) {
  if (lab <= 0) return;
  block(cam, [BOX[0] - 0.02, BOX[0] + 0.62, 1.12, 1.62, -1.75, -1.6], (name, points) => cam.face(ctx, points, name === 'front' ? '#c9d6dc' : name === 'top' ? '#f2f8f6' : '#5b7f90', cam.sh([BOX[0], 1.62, -1.6], [BOX[0] + 0.6, 1.1, -1.6], '#ffffff', 0.55), cam.sh([BOX[0] + 0.7, 1.1, -1.6], [BOX[0] + 0.3, 1.4, -1.6], '#4d6f85', 0.7)));
  const [a, b] = [cam.put([BOX[0] + 0.12, 1.54, -1.6]), cam.put([BOX[0] + 0.56, 1.24, -1.6])];
  form(ctx, box(a[0], a[1], b[0] - a[0], b[1] - a[1]), '#0d2f3c', sh(a[0], b[1], a[0], a[1], '#1c6068', 0.7));
  inside(ctx, box(a[0], a[1], b[0] - a[0], b[1] - a[1]), (c) => {
    for (let r = 0; r < 4; r++) {
      const y = mix(a[1], b[1], (r + 0.7) / 4.4);
      const points = Array.from({ length: 34 }, (_, i) => [mix(a[0] - 4, b[0] + 4, i / 33), y + (b[1] - a[1]) * 0.075 * Math.sin(i * (0.7 + 0.45 * r) + t * (3 + r)) * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.31 + r + t * 0.8)))]);
      form(c, limb(points, [2.2, 2.2], 44), '#e7e2c6');
    }
  });
  // the wires: from the cap in loose bows to the box
  for (let i = 0; i < 6; i++) {
    const from = [LIE - 0.09 + i * 0.035, 0.86, -0.92 - 0.02 * i];
    const to = [BOX[0] + 0.02, 1.2 + i * 0.06, -1.6];
    const sag = 0.2 + 0.05 * i + 0.012 * Math.sin(t * 1.4 + i);
    const points = Array.from({ length: 12 }, (_, n) => { const u = n / 11; return cam.put([mix(from[0], to[0], u), mix(from[1], to[1], u) - 4 * sag * u * (1 - u) * (1 - 0.4 * u) + 0.3 * Math.sin(Math.PI * u) * (1 - u), mix(from[2], to[2], u)]).slice(0, 2); });
    form(ctx, limb(points, [3.4, 3, 3], 40), i % 2 ? '#e9e4ff' : '#9fc9d2', sh(0, points[4][1] + 6, 0, points[4][1] - 4, '#2c5063', 0.5));
  }
}
function bedFrame(ctx, cam, lab) {
  const wood = (name) => ({ top: tone('frameLit', lab), front: tone('frame', lab), left: mixHex(tone('frame', lab), tone('frameLit', lab), 0.45), right: tone('frameDark', lab), back: tone('frameDark', lab) }[name] ?? tone('frameDark', lab));
  const plank = (size) => block(cam, size, (name, points) => cam.face(ctx, points, wood(name), cam.sh([-0.95, 0.5, 1], [0.7, 0.3, 1], tone('frameLit', lab), name === 'front' ? 0.6 : 0.2)));
  plank([-0.86, 0.86, 0, 0.98, -1.32, -1.25]);
  plank([-0.82, 0.82, 0.16, 0.38, -1.25, 1.24]);
  // mattress and sheet
  block(cam, [-0.8, 0.8, 0.36, TOP, -1.24, 1.22], (name, points) => cam.face(ctx, points, name === 'top' ? '#cfcdf6' : name === 'left' ? '#aeb0e8' : '#7f7fc6', cam.sh([-0.9, TOP, -0.9], [0.7, TOP, -0.3], '#f3f2ff', 0.6)));
}

// ── the pillow with its number ──
const TWO = [[-92, -86], [-70, -134], [-20, -148], [30, -128], [44, -78], [14, -24], [-52, 40], [-100, 92]];
const TWO_FOOT = [[-104, 94], [-40, 88], [54, 96]];
const FOUR = [[[176, -148], [126, -54], [82, 24]], [[80, 26], [150, 30], [246, 24]], [[196, -96], [198, 0], [196, 104]]];
/** 24 as folds in cloth, about 370 × 260 units round the origin. on 0..1 = how deep the folds are */
export function foldedNumber(c, on, { lit = '#ffffff', deep = '#4a4390', mid: middle = '#9a96de' } = {}) {
  if (on <= 0.01) return;
  c.save();
  c.translate(-72, 14);
  const strokes = [TWO, TWO_FOOT, ...FOUR];
  strokes.forEach((points, i) => {
    const u = s2(lin(0.1 * i, 0.1 * i + 0.55, on));
    if (u <= 0.02) return;
    const run = spline(points, 30).slice(0, Math.max(3, Math.ceil(31 * u)));
    const wide = [5, 17 * u, 19 * u, 15 * u, 4];
    form(c, limb(run.map(([x, y]) => [x + 13, y + 11]), wide.map((w) => w * 1.3), 40), rgba(middle, 0.8));
    form(c, limb(run.map(([x, y]) => [x - 9, y - 8]), wide.map((w) => w * 0.9), 40), lit);
    form(c, limb(run, wide, 40), deep, sh(run[0][0] + 60, 160, run[0][0] - 30, -120, middle, 0.55));
  });
  // small folds that run out of the ends into the cloth
  for (const [x, y, a, long] of [[-104, 96, 2.6, 90], [54, 96, 0.3, 80], [-92, -86, 3.6, 80], [246, 24, 0.1, 100], [196, 106, 1.5, 70], [176, -150, -1.2, 90], [-20, -150, -1.7, 70], [44, -76, -0.2, 60]]) {
    const end = [x + long * on * Math.cos(a), y + long * on * Math.sin(a)];
    form(c, limb([[x, y], [mix(x, end[0], 0.5) + 6, mix(y, end[1], 0.5)], end], [8 * on, 5 * on, 0.8], 14), rgba(deep, 0.7));
    form(c, limb([[x - 6, y - 7], [mix(x, end[0], 0.5), mix(y, end[1], 0.5) - 7], [end[0] - 4, end[1] - 6]], [6 * on, 4 * on, 0.8], 14), rgba(lit, 0.8));
  }
  c.restore();
}
function pillow(ctx, cam, on, t) {
  flatOn(ctx, cam, [0, TOP + 0.13, -0.92], [1, 0, 0], [0, -0.12, 1], (c) => {
    const puff = 1 + 0.02 * Math.sin(t * 1.85);
    const shape = (dx, dy) => (q) => blob(q, [[-720 + dx, -260 + dy], [-380 + dx, -276 + dy], [0 + dx, -262 + dy], [420 + dx, -280 + dy], [718 + dx, -256 + dy], [742 + dx, 0 + dy], [716 + dx, 236 * puff + dy], [380 + dx, 262 + dy], [0 + dx, 246 + dy], [-400 + dx, 264 + dy], [-722 + dx, 238 * puff + dy], [-744 + dx, -10 + dy]]);
    form(c, shape(46, 40), 'rgba(52,44,112,0.6)');
    form(c, shape(0, 0), '#c5c3f2', sh(-760, -300, 60, 60, '#f7f5ff', 0.9), sh(800, 320, 260, -20, '#6f6abc', 0.85));
    for (const [x, y, a] of [[-712, -244, 0.7], [706, -240, 2.4], [-706, 226, -0.7], [704, 226, -2.4]]) form(c, limb([[x, y], [x + 60 * Math.cos(a), y + 60 * Math.sin(a)], [x + 150 * Math.cos(a + 0.2), y + 150 * Math.sin(a + 0.2)]], [10, 7, 1], 14), '#8d88cf');
    // the dent of your head
    form(c, (q) => q.ellipse(LIE * 1000 + 16, 30, 190, 180, 0, 0, 6.29), null, orb(LIE * 1000 + 22, 40, 210, '#6f6abc', 0.75));
    c.save();
    c.translate(-296, -6);
    c.scale(1.18, 1.18);
    foldedNumber(c, on);
    c.restore();
  });
}
/** Your head on the pillow: face up, the yellow cap down over the eyes */
function sleeper(ctx, cam, t) {
  const breathe = 2.5 * Math.sin(t * 1.85);
  flatOn(ctx, cam, [LIE, 0.76, -0.88], [1, 0, 0], [0, -0.34, 0.94], (c) => {
    const skin = ['#c58a5f', '#f2c49a', '#6d4336'];
    c.rotate(0.07);
    c.scale(1.12, 1.12);
    form(c, (q) => blob(q, [[-40, 90], [40, 90], [62, 210], [-62, 210]]), skin[2]); // neck
    for (const s of [-1, 1]) form(c, (q) => q.ellipse(s * 98, 18, 17, 30, s * 0.12, 0, 6.29), skin[0], sh(s * 98 - 20, 0, s * 98 + 10, 10, skin[1], 0.7));
    form(c, (q) => blob(q, [[-94, -40], [-92, 30], [-70, 96], [-28, 132], [28, 132], [70, 96], [92, 30], [94, -40], [0, -120]]), skin[0], sh(-110, 0, 10, 40, skin[1], 0.85), sh(116, 90, 40, 20, skin[2], 0.75));
    // cap: a wide band over the eyes, the long end falls to the left on the pillow
    const cap = ['#f0b02c', '#ffe9a0', '#8f5716'];
    form(c, (q) => blob(q, [[-96, -20], [-104, -70], [-70, -140], [0, -168], [70, -146], [104, -72], [96, -20]]), cap[0], sh(-120, -110, 20, -40, cap[1], 0.9), sh(120, -20, 40, -80, cap[2], 0.75));
    const tail = [[-30, -140], [-96, -206], [-190, -214 + breathe], [-262, -160 + breathe], [-286, -92 + 2 * breathe]];
    form(c, limb(tail.map(([x, y]) => [x + 16, y + 20]), [70, 58, 40, 26, 14], 40), 'rgba(72,62,140,0.55)');
    form(c, limb(tail, [72, 60, 42, 27, 14], 40), cap[0], sh(-190, -290, -120, -170, cap[1], 0.9), sh(-120, -90, -160, -190, cap[2], 0.7));
    form(c, circlePts(-290, -76 + 2 * breathe, 32, 40), '#fff1c4', sh(-250, -40, -300, -90, '#c08a2c', 0.8));
    form(c, (q) => blob(q, [[-108, -46], [0, -66], [108, -46], [110, -2], [0, -16], [-110, -2]]), '#fff1c4', sh(116, 0, 30, -30, '#c08a2c', 0.8), sh(-116, -60, -40, -30, '#ffffff', 0.6));
    for (let i = -5; i < 6; i++) form(c, limb([[i * 19, -58 + 0.12 * (i * 3) ** 2 * 0.4], [i * 19.6, -20 + 0.12 * (i * 3) ** 2 * 0.4]], [1.6, 1.6], 6), 'rgba(160,110,36,0.6)');
  });
}

// ── the blanket: dots that grow into 130 patches ──
const crumbs = memo('1b crumbs', () => { const random = prng(71); return Array.from({ length: 210 }, () => [mix(LEFT - 0.05, LEFT + 1.45, random()), mix(CHIN + 0.03, CHIN + 1.85, random()), mix(0.006, 0.017, random())]); });
const cellAt = (i) => [i % ACROSS, Math.floor(i / ACROSS)];
/** Outline of the cloth on the mattress, hanging a little over its edge */
const hem = () => {
  const rows = Array.from({ length: 16 }, (_, i) => CHIN - 0.02 + (i / 15) * 1.9);
  const out = 0.12;
  return [
    ...rows.map((z) => [LEFT - out, TOP - 0.13 + 0.02 * Math.sin(z * 14), z]).toReversed(),
    ...Array.from({ length: 24 }, (_, i) => cloth(LEFT - 0.06 + (i / 23) * 1.52, CHIN - 0.02)),
    ...rows.map((z) => [LEFT + 1.4 + out, TOP - 0.13 + 0.02 * Math.sin(z * 14 + 1), z]),
    ...Array.from({ length: 12 }, (_, i) => [LEFT + 1.4 + out - (i / 11) * (1.4 + 2 * out), TOP - 0.12, 1.3]),
  ];
};
/** A patch from near: weave and a border of ropes. word = what is stitched into it, sewn 0..1 */
const PATCH = 520;
const weave = (key, colour) => art(`1b weave ${key} ${colour}`, PATCH, PATCH, (c) => {
  const [lit, deep] = [mixHex(colour, '#e8dcff', 0.4), mixHex(colour, '#140c30', 0.55)];
  form(c, box(0, 0, PATCH, PATCH), colour, sh(-40, 0, PATCH, PATCH * 0.7, lit, 0.55));
  for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) {
    const [x, y] = [i * 26, j * 26];
    if ((i + j) % 2) form(c, (q) => q.roundRect(x + 1, y + 5, 26, 15, 7), mixHex(colour, lit, 0.45), sh(x, y + 22, x, y + 9, deep, 0.7));
    else form(c, (q) => q.roundRect(x + 5, y + 1, 15, 26, 7), mixHex(colour, deep, 0.12), sh(x + 22, y, x + 9, y, deep, 0.7));
  }
}, 1);
const WORDS = [['PARKINSON’S', 84], ['HEART', 128, 'ATTACK'], ['PROSTATE', 108, 'CANCER']];
/** Gold thread: the words filled, cut by slanting gaps into stitches, with a dark side */
const stitched = (key, w, h, draw, gap = 9) => art(`1b stitched ${key}`, w, h, (c) => {
  draw(c, GOLD.base);
  c.globalCompositeOperation = 'source-atop';
  form(c, box(0, 0, w, h), null, sh(0, h, 0, h * 0.2, GOLD.deep, 0.55), sh(0, 0, 0, h * 0.6, GOLD.core, 0.7));
  for (let x = -h; x < w + h; x += gap) form(c, limb([[x, h], [x + h * 0.45, 0]], [1.15, 1.15], 4), 'rgba(98,52,20,0.75)');
}, 1);
/** The same words as a flat shadow under the thread */
const flatWord = (key, w, h, draw) => art(`1b shadow ${key}`, w, h, (c) => draw(c, '#150a30'), 1);
const sewnWord = (i, shadow = false) => (shadow ? flatWord : stitched)(`word ${i}`, PATCH, PATCH, (c, colour) => {
  const [first, size, second] = WORDS[i];
  type(c, first, PATCH / 2, second ? 236 : 292, { size, align: 'center', color: colour });
  if (second) type(c, second, PATCH / 2, 372, { size, align: 'center', color: colour });
});
/** The three patches at the right edge of the bed: rows of the grid, all in the last column. Seen from the bed they stand side by side */
const NAMED = [5, 6, 7];
const cornerOf = (row) => { const z = CHIN + row * CELL; return [LEFT + ACROSS * CELL, z]; };

function blanket(ctx, cam, t, when, lab, close, at) {
  const grown = s2(lin(when.lab - 0.2, when.lab + 0.95, t));
  const base = mixHex(LINEN, '#2b2862', Math.round(grown * 16) / 16);
  const outline = cam.outline(hem());
  form(ctx, outline, base, cam.sh([-0.9, TOP, -0.4], [0.3, TOP, 0.2], '#c9c6f8', 0.75 * (1 - grown)), cam.sh([1.0, TOP, 0.5], [0.35, TOP, 0.1], '#3a3288', 0.8 * (1 - grown)));
  const mapped = (points) => points.map(([x, z]) => cam.put(cloth(x, z)).slice(0, 2));
  inside(ctx, outline, (c) => {
    if (grown < 1) { // folds and the body under the plain cloth
      c.save();
      c.globalAlpha *= 1 - grown;
      const [bx, by, k] = cam.put(cloth(LIE - 0.02, -0.34));
      form(c, (q) => q.ellipse(bx, by, 0.4 * k, 0.4 * k, 0, 0, 6.29), null, orb(bx - 0.11 * k, by - 0.06 * k, 0.34 * k, '#d9d6ff', 0.65), orb(bx + 0.3 * k, by + 0.1 * k, 0.26 * k, '#3f378e', 0.8));
      for (const [points, wide] of [
        [[[-0.72, -0.36], [-0.42, -0.33], [-0.16, -0.37], [0.0, -0.45]], 0.014], [[[-0.7, -0.16], [-0.4, -0.16], [-0.1, -0.24], [0.02, -0.33]], 0.018], [[[0.7, -0.34], [0.58, -0.34], [0.5, -0.4]], 0.014], [[[-0.6, 0.06], [-0.3, 0.02], [0.02, -0.1]], 0.014],
      ]) {
        form(c, limb(mapped(points), [0.4 * wide * k, wide * k, 0.2 * wide * k], 30), '#5a51ac');
        form(c, limb(mapped(points.map(([x, z]) => [x - 0.012, z - 0.022])), [0.3 * wide * k, 0.8 * wide * k, 0.2 * wide * k], 30), '#cdcafa');
      }
      inHeaps(c, crumbs.map(([x, z, r]) => [...cam.put(cloth(x, z)), r]), DOT, (q, [x, y, scale, , r]) => { q.moveTo(x + r * scale, y); q.arc(x, y, r * scale, 0, 6.29); });
      c.restore();
    }
    const front = when.sweep(t); // Z of the line, it comes from the foot of the bed
    for (let i = 0; i < ACROSS * ALONG; i++) {
      const [column, row] = cellAt(i);
      const [x, z] = [LEFT + (column + 0.5) * CELL, CHIN + (row + 0.5) * CELL];
      const own = s2(lin(0.012 * column + 0.02 * row, 0.5 + 0.012 * column + 0.02 * row, grown));
      const half = mix(0.027, CELL * 0.487, own);
      const round = circlePts(0, 0, 0.032 * (1 + 0.25 * Math.sin(i * 3.1)), 24, -Math.PI * 0.75);
      const square = Array.from({ length: 24 }, (_, n) => { const side = Math.floor(n / 6); const u = (n % 6) / 6; return [[-half + 2 * half * u, -half], [half, -half + 2 * half * u], [half - 2 * half * u, half], [-half, half - 2 * half * u]][side]; });
      const shape = (own >= 1 ? square : morph(round, square, own)).map(([dx, dz]) => cam.put(cloth(x + dx, z + dz)));
      if (shape.some((p) => p[3] < 0.16)) continue;
      const gold = when.passed(i, t);
      const light = slope(x, z);
      const own2 = patchTone[i];
      const body = mixHex(mixHex(DOT, own2, own), light > 0 ? '#e4e1ff' : '#171040', Math.min(0.55, Math.abs(light)) * own);
      const glow = 0.86 * gold * mix(1, close ? 0.2 : 1, close);
      const colour = mixHex(body, light > 0 ? GOLD.light : GOLD.base, Math.round(glow * 20) / 20);
      const [a, b] = [shape[0], shape[12]];
      form(c, shape.map(([px, py]) => [px, py]), colour, own > 0.4 && sh(a[0], a[1], mix(a[0], b[0], 0.9), mix(a[1], b[1], 0.9), mixHex(colour, '#ffffff', 0.35), 0.5 * own), glow > 0.1 && sh(b[0], b[1], mix(b[0], a[0], 0.7), mix(b[1], a[1], 0.7), GOLD.deep, 0.35 * glow));
    }
    panes(c, cam, at, (px, pz) => cloth(px, pz)[1], '#e4e6ff', mix(0.34, 0.22, grown) * (1 - close));
  });
  // the white fold of the sheet at your chin
  if (close < 1) {
    const edge = (dz, lift) => Array.from({ length: 20 }, (_, i) => { const x = LEFT - 0.05 + (i / 19) * 1.5; const p = cloth(x, CHIN + dz + 0.012 * Math.sin(i * 1.3)); return cam.put([p[0], p[1] + lift, p[2]]).slice(0, 2); });
    form(ctx, [...edge(-0.06, 0.02), ...edge(0.12, 0.012).toReversed()], '#d8d6fa', cam.sh([-0.8, TOP, -0.6], [0.4, TOP, -0.5], '#ffffff', 0.8), cam.sh([0.9, TOP, -0.5], [0.3, TOP, -0.56], '#7a74c4', 0.8));
  }
}

// ── close to the cloth ──
const THREAD_AT = (i) => { const [x, z] = cornerOf(NAMED[i]); return [x, z + CELL * 0.5]; };
/** Way of golden thread i over the edge of the bed and away, in metres, and up to the words */
const threadWay = (i) => { const [x, z] = THREAD_AT(i); return [[x - 0.012, TOP + 0.05, z], [x + 0.05, TOP + 0.052, z + 0.02], [x + 0.13 - 0.02 * i, TOP + 0.03, z + 0.12 - 0.035 * i], [x + 0.32, TOP, 0.56 + 0.035 * i], [x + 0.9, TOP - 0.02, 0.76 + 0.07 * i], [x + 2.6, TOP + 0.1, 1.0 + 0.16 * i]]; };
/** Screen points of thread i at t, and its thickness */
export function threadOnScreen(t, when, i) {
  const cam = camera(viewAt(t, when));
  const path = threadWay(i);
  const [flat, high] = [spline(path.map(([x, , z]) => [x, z]), 40), spline(path.map(([, y], n) => [n, y]), 40)];
  const points = flat.map(([x, z], n) => cam.put([x, high[n][1], z]));
  return points.map(([x, y, k]) => [x, y, 0.0052 * k]);
}
function goldThread(ctx, points, to, t) {
  const cut = points.slice(0, Math.max(2, Math.ceil(points.length * to)));
  if (to <= 0.01) return;
  const at = (n) => cut[Math.min(cut.length - 1, Math.round((n / 5) * (cut.length - 1)))][2];
  const born = s2(lin(0.01, 0.07, to)); // it comes out of the cloth, it is not there at once
  const radii = Array.from({ length: 6 }, (_, n) => Math.max(1.6, at(n)) * mix(0.15, 1, born));
  form(ctx, limb(cut.map(([x, y, r]) => [x + 1.4 * r, y + 1.6 * r]), radii, 60), 'rgba(12,6,30,0.55)');
  form(ctx, limb(cut.map(([x, y]) => [x, y]), radii, 60), GOLD.base, sh(cut[0][0] - 60, 0, cut[0][0] + 60, 0, GOLD.light, 0.5));
  // twisted: short slanting shadows along it
  let walked = 0;
  for (let n = 1; n < cut.length; n++) {
    const [[ax, ay], [bx, by, r]] = [cut[n - 1], cut[n]];
    const long = Math.hypot(bx - ax, by - ay);
    const step = Math.max(5, 1.9 * r);
    for (let d = step - (walked % step); d < long; d += step) {
      const [x, y] = [mix(ax, bx, d / long), mix(ay, by, d / long)];
      const [nx, ny] = [-(by - ay) / long, (bx - ax) / long];
      const [tx, ty] = [(bx - ax) / long, (by - ay) / long];
      form(ctx, limb([[x - nx * r * 0.9 - tx * r * 0.7, y - ny * r * 0.9 - ty * r * 0.7], [x + nx * r * 0.9 + tx * r * 0.7, y + ny * r * 0.9 + ty * r * 0.7]], [0.16 * r, 0.24 * r], 4), GOLD.deep);
    }
    walked += long;
  }
  const [hx, hy] = cut.at(-1);
  if (to < 0.98) halo(ctx, hx, hy, 60 + 8 * Math.sin(t * 9), GOLD.base, 0.8 * born);
}
const ahead = () => stitched('years ahead', 1240, 210, (c, colour) => type(c, 'YEARS AHEAD', 620, 168, { size: 196, sp: 6, align: 'center', color: colour }), 11);
function closeUp(ctx, cam, t, when, close, threads) {
  if (close <= 0) return;
  // ropes of the seams and the weave, only on the patches that we see from near
  ctx.save();
  ctx.globalAlpha *= s2(lin(0.35, 0.8, close));
  for (let row = 2; row < 11; row++) for (let column = 6; column < 10; column++) {
    const i = row * ACROSS + column;
    const [x0, z0] = [LEFT + column * CELL + 0.003, CHIN + row * CELL + 0.003];
    const inner = CELL - 0.006;
    const named = column === 9 ? NAMED.indexOf(row) : -1;
    const colour = named >= 0 ? ['#3d2f7c', '#2d3f86', '#4a2c74'][named] : mixHex(patchTone[i], '#2c2360', 0.45);
    // as read from the bed: right on the picture = towards the foot, up = to the edge
    const from = cloth(x0 + inner, z0);
    laid(ctx, cam, weave('plain', colour), from, [0, 0, inner], [-inner, cloth(x0, z0)[1] - from[1], 0], { nu: 3, nv: 3 });
    if (named >= 0) {
      const sewn = lin(when.named[named] - 0.12, when.named[named] + 0.55, t);
      if (sewn > 0) {
        laid(ctx, cam, sewnWord(named, true), [from[0] - 0.0006, from[1] - 0.0004, from[2] + 0.0006], [0, 0, inner], [-inner, cloth(x0, z0)[1] - from[1], 0], { nu: 6, nv: 6, to: [Math.max(0.04, sewn), 1] });
        laid(ctx, cam, sewnWord(named), [from[0], from[1] + 0.002, from[2]], [0, 0, inner], [-inner, cloth(x0, z0)[1] - from[1], 0], { nu: 6, nv: 6, to: [Math.max(0.04, sewn), 1] });
      }
    }
  }
  // big stitches along the seams
  for (let row = 3; row < 11; row++) for (let n = 0; n < 8; n++) for (const [dx, dz] of [[0, n * CELL / 4], [n * CELL / 4, 0]]) {
    const [x, z] = [LEFT + 8 * CELL + dx, CHIN + row * CELL + (dx ? 0 : dz)];
    if (x > LEFT + ACROSS * CELL - 0.01 || (dx === 0 && n > 3)) continue;
    const along = dx || n === 0 ? [0.017, 0] : [0, 0.017];
    for (const shift of dx === 0 ? [0, CELL] : [0]) {
      const [a, b] = [cam.put(cloth(x + shift, z + 0.008)), cam.put(cloth(x + shift + along[0], z + 0.008 + along[1]))];
      if (a[3] < 0.2 || b[3] < 0.2) continue;
      form(ctx, limb([[a[0] + 3, a[1] + 5], [b[0] + 3, b[1] + 5]], [0.0042 * a[2], 0.0042 * b[2]], 6), 'rgba(14,8,34,0.6)');
      form(ctx, limb([a.slice(0, 2), b.slice(0, 2)], [0.004 * a[2], 0.004 * b[2]], 6), '#b9b4ec', sh(a[0], a[1] + 14, a[0], a[1] - 8, '#5a4ca0', 0.7));
    }
  }
  ctx.restore();
  const written = lin(when.ahead - 0.1, when.ahead + 0.75, t);
  if (written > 0) {
    const [x, y] = [690, 200 + 6 * Math.sin(t * 0.9)];
    halo(ctx, x, y - 30, 700, GOLD.deep, 0.5 * written, { flat: 0.4 });
    inside(ctx, box(x - 700, 0, 1400 * written, 400), (c) => {
      c.drawImage(ahead(), x - 620 + 6, y - 160 + 8);
      c.save();
      c.globalCompositeOperation = 'source-over';
      c.drawImage(ahead(), x - 620, y - 160);
      c.restore();
    });
  }
  if (threads) NAMED.forEach((_, i) => goldThread(ctx, threadOnScreen(t, when, i), 0.98 * s2(lin(when.named[i] + 0.3, when.named[i] + 1.5, t)) + 0.02 * lin(when.named[i] + 1.4, when.named[i] + 1.6, t), t));
}

// ── beside the bed ──
const besideBed = () => art('1b night table', 700, 700, (c) => { // from above: table, lamp shade, glass of water
  form(c, box(70, 80, 520, 520), 'rgba(24,16,60,0.6)');
  form(c, (q) => q.roundRect(20, 30, 520, 520, 26), '#4a3a88', sh(0, 0, 420, 420, '#a59df0', 0.75), sh(560, 580, 300, 300, '#231a56', 0.8));
  for (const y of [120, 236, 380, 470]) form(c, limb([[30, y], [250, y + 14], [530, y - 6]], [2, 3, 1.6], 30), 'rgba(36,26,88,0.6)');
  form(c, circlePts(250, 250, 170, 90), 'rgba(24,16,60,0.5)');
  form(c, circlePts(216, 214, 168, 90), '#8d86de', sh(60, 60, 300, 320, '#e8e6ff', 0.9), sh(400, 390, 250, 260, '#4a4098', 0.85));
  form(c, circlePts(216, 214, 82, 60), '#3a2f7c', sh(290, 290, 190, 190, '#8d86de', 0.8));
  form(c, circlePts(216, 214, 30, 40), '#cfcdfb', sh(240, 240, 206, 204, '#7a74c4', 0.7));
  form(c, circlePts(440, 456, 66, 60), 'rgba(24,16,60,0.5)');
  form(c, circlePts(424, 438, 62, 60), '#a6a2ea', sh(370, 390, 440, 460, '#ffffff', 0.9));
  form(c, circlePts(424, 438, 50, 60), '#7f8ae0', sh(470, 480, 400, 410, '#f2f4ff', 0.8));
}, 1);
function slippers(ctx, cam, a) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  for (const [x, z, turn] of [[-1.13, 0.02, 0.25], [-1.0, 0.1, 0.08]]) flatOn(ctx, cam, [x, 0.02, z], [Math.cos(turn), 0, Math.sin(turn)], [-Math.sin(turn), 0, Math.cos(turn)], (c) => {
    const sole = [[-42, -120], [0, -140], [42, -116], [50, -30], [38, 70], [40, 124], [0, 142], [-38, 124], [-34, 60], [-50, -30]];
    form(c, (q) => blob(q, sole.map(([px, py]) => [px + 26, py + 18])), 'rgba(24,16,60,0.6)');
    form(c, (q) => blob(q, sole), '#fff1c4', sh(60, 100, -10, 0, '#8a6fb6', 0.8));
    form(c, (q) => blob(q, [[-48, -126], [0, -150], [50, -122], [56, -20], [0, 4], [-56, -20]]), '#f0b02c', sh(-70, -150, 20, -50, '#ffe9a0', 0.9), sh(70, 0, 10, -60, '#8f5716', 0.8));
  });
  ctx.restore();
}

/** Rows 1.35 to 1.37. when = bedtime(T) */
export function yourBed(ctx, t, when, { threads = true } = {}) {
  const view = viewAt(t, when);
  const cam = camera(view);
  const lab = s2(lin(when.lab - 0.1, when.lab + 1.0, t));
  const close = s2(lin(when.near + 0.2, when.near + 1.2, t));
  const at = mix(0.35, 1.05, lin(when.lab, when.near + 1.4, t)) + 0.05 * lin(when.start, when.lab, t);
  floor(ctx, cam, lab, at);
  wall(ctx, cam, lab, t, when);
  if (close > 0) form(ctx, ALL, rgba('#150b38', 0.5 * close));
  if (close > 0) panes(ctx, cam, 1.55, () => 0, '#cfe0ff', 0.22 * close);
  if (lab < 0.5) flatOn(ctx, cam, [-1.36, 0.5, -0.33], [1, 0, 0], [0, 0, 1], (c) => { c.globalAlpha *= 1 - 2 * lab; c.drawImage(besideBed(), 0, 0, 640, 640); });
  slippers(ctx, cam, 1);
  if (close < 1) {
    labThings(ctx, cam, lab, t, when);
  }
  bedFrame(ctx, cam, lab);
  if (close < 1) {
    pillow(ctx, cam, lin(when.number - 0.15, when.number + 0.75, t), t);
    sleeper(ctx, cam, t);
  }
  blanket(ctx, cam, t, when, lab, close, at);
  closeUp(ctx, cam, t, when, close, threads);
  if (close < 1) block(cam, [-0.86, 0.86, 0, 0.74, 1.27, 1.33], (name, points) => cam.face(ctx, points, { top: tone('frameLit', lab), front: mixHex(tone('frame', lab), '#1c3a4a', 0.35 * lab) }[name] ?? tone('frameDark', lab), cam.sh([-0.95, 0.7, 1.33], [0.5, 0.2, 1.33], tone('frameLit', lab), 0.55)));

  // the line wanders from the foot of the bed to the chin
  if (t > when.line - 0.5 && t < when.stop + 0.8) {
    const z = when.sweep(t);
    const a = lin(when.line - 0.5, when.line - 0.2, t) * (1 - lin(when.stop + 0.35, when.stop + 0.8, t));
    const points = Array.from({ length: 30 }, (_, i) => { const p = cloth(-0.86 + (i / 29) * 1.72, z); return cam.put([p[0], p[1] + 0.05, p[2]]).slice(0, 2); });
    const [x, y] = points[15];
    halo(ctx, x, y, 460, '#35c3ea', 0.34 * a, { flat: 0.4 });
    line(ctx, points, { t, w: 6, a, alive: t < when.stop ? 1 : 0 });
  }
  // what the night brings, on the wall over the bed
  const wallType = lab * (1 - lin(when.near + 0.1, when.near + 0.6, t));
  if (wallType > 0) {
    const counted = when.count(t);
    const [x, y, k] = cam.put([0.0, 1.42, -1.74]);
    const on = lin(when.line + 0.05, when.line + 0.35, t) * wallType;
    type(ctx, String(counted), x, y, { size: 0.62 * k, color: mixHex('#e8f3ee', GOLD.light, lin(when.stop - 0.2, when.stop + 0.2, t)), a: on });
    type(ctx, 'DISEASES', x + 6, y + 0.17 * k, { size: 0.115 * k, font: 'sans', weight: 600, sp: 0.02 * k, color: '#cfe6e2', a: on * lin(when.diseases - 0.15, when.diseases + 0.15, t) });
    const [nx, ny, nk] = cam.put([-1.02, 2.37, -1.74]);
    type(ctx, 'ONE NIGHT', nx, ny, { size: 0.135 * nk, font: 'sans', weight: 600, sp: 0.03 * nk, align: 'center', color: '#dff2ec', a: lin(when.night + 0.6, when.night + 0.95, t) * wallType });
  }
  if (close < 1) motes(ctx, t, { seed: 5, count: 26, from: [200, 100, 1300, 800], fly: [40, 50], colour: '#e6e4ff', a: 0.5 });
  const [lx, ly] = [mix(mix(620, 480, lab), 960, close), mix(mix(330, 300, lab), 300, close)];
  const asleep = s2(lin(when.start + 0.5, when.start + 2.6, t)) * (1 - lab); // your eyes close, the room goes darker with them
  lamp(ctx, lx, ly, { a: mix(mix(mix(0.5, 0.95, asleep), 0.62, lab), 0.35, close), tone: mixHex('#3b3576', '#2a2460', Math.round(asleep * 24) / 24), near: mix(300, 230, asleep), far: mix(1500, 1120, asleep) });
}

/** The seconds of the three rows. T = the timing of the film */
export function bedtime(T) {
  const start = T.G('Twenty-four is');
  const at = (phrase) => T.G(phrase, 0, start);
  const after = (phrase) => T.GE(phrase, 0, start);
  const night = at('One night');
  const [run, stop] = [night + 0.95, after('hundred and thirty')];
  const sweep = (t) => mix(1.3, CHIN - 0.03, kf(t, [[run, 0], [stop, 1, (u) => mix(u, s2(u), 0.6)]]));
  const passed = (i, t) => { const [column, row] = cellAt(i); return s2(lin(0, 0.22, CHIN + (row + 0.5) * CELL - sweep(t) - 0.02 * ((column * 5) % 7))); };
  return {
    start, number: start + 0.15, night, lab: night - 0.5, line: run, stop, diseases: at('diseases'), sweep, passed,
    count: (t) => Math.round(130 * lin(run + 0.12, stop, t)),
    near: at('Some show') - 0.45, ahead: at('years ahead'), named: [at("Parkinson's"), at('heart attacks'), at('prostate')], end: at('One bad sign'),
  };
}

// ── the way in from row 1.34 ──
/** Its floor with all the corns is pulled up over the picture like a blanket, then the camera draws back and it lies on your bed */
export const pulledUp = (T) => ({
  k: 'fn', lead: 0.75, dur: 1.35,
  fn(ctx, u, before, after, t) {
    if (u <= 0) { before(ctx); return; }
    if (u >= 1) { after(ctx); return; }
    const pull = s2(lin(0, 0.52, u));
    const back = q4(lin(0.3, 1, u));
    placed(ctx, before, 1 + 0.05 * pull, [960, 800], [960, 800 - 60 * pull]);
    const size = Math.exp(mix(Math.log(2.7), 0, back));
    const [px, py] = [1000, 830]; // a plain piece of the cloth
    const edge = (x, shift = 0) => mix(1130, -330, pull) + shift + 70 * Math.sin(x / 260 + 5 * pull) + 34 * Math.sin(x / 97 + 2.1) * (1 - 0.6 * pull) + 60 * ((x - 960) / 960) ** 2;
    const rim = (shift) => Array.from({ length: 34 }, (_, i) => { const x = -60 + i * 62; return [x, edge(x, shift)]; });
    const area = (shift) => [...rim(shift), [W + 60, H + 700], [-60, H + 700]];
    if (pull < 1) for (const [shift, a] of [[-90, 0.2], [-56, 0.25], [-26, 0.35]]) form(ctx, area(shift), rgba('#2a1440', a));
    const at = [mix(960, px, back), mix(560, py, back)];
    inside(ctx, area(0), (c) => {
      form(c, ALL, LINEN);
      placed(c, after, size, [px, py], at);
      // folds that run with the pull
      const folds = (1 - lin(0, 0.3, back)) * Math.min(1, pull * 4);
      if (folds > 0.02) for (let i = 0; i < 5; i++) {
        const x = 160 + i * 400 + 70 * Math.sin(i * 2.7);
        const points = [[x - 60, edge(x) + 40], [x + 20 * Math.sin(i), edge(x) + 330], [x + 50, edge(x) + 700], [x + 90 * Math.sin(i * 1.7), edge(x) + 1100]];
        form(c, limb(points, [8 * folds, 34 * folds, 26 * folds, 6 * folds], 40), rgba('#4a4098', 0.4));
        form(c, limb(points.map(([fx, fy]) => [fx - 34, fy - 10]), [6 * folds, 26 * folds, 20 * folds, 4 * folds], 40), rgba('#dcdaff', 0.35));
      }
      // the warm light of the hall goes out on the cloth
      form(c, ALL, rgba('#c98a96', 0.5 * (1 - s2(lin(0.05, 0.6, u)))));
    });
    // its turned over hem
    if (pull < 1) form(ctx, [...rim(-14), ...rim(64).toReversed()], '#d8d6fa', sh(0, edge(960) - 20, 0, edge(960) + 60, '#ffffff', 0.7));
    const land = lin(0.9, 1, u);
    if (land > 0) { ctx.save(); ctx.globalAlpha *= land; after(ctx); ctx.restore(); }
  },
});
