// Rows 4.50 to 4.52: the study. A clipboard on a nail in an old pink brick wall, its list so long that it hangs down to the pavement; an old hand signs line 1. Then the camera swings to the right, along the queue:
// a hundred grey heads, and the first of them puts his donut back into the box. The lid of the box becomes the front of the device that hands out a fresh, steaming sheet. In the end we are back at the list: RESULTS is empty.
import {
  art, blob, circlePts, clamp, dress, flatLook, form, H, halo, lin, limb, memo, mix, osc, personF, prng, q4, rgba, s2, scaled, sh, soft, type, W, words,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { scan } from './scan.mjs';
import { ALL, arm, between, block, camera, gloom, handArm, laid, onQuad, onWallQuad, shadowOn, sheet, swelling, through, way } from './s4b_parts.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.50'), spring: w('spring', '4.50'), study: w('study', '4.50'), toward: w('toward', '4.50'),
    b: s.r('4.51'), hundred: w('a hundred', '4.51'), over: w('over fifty', '4.51'), who: w('who', '4.51'), diabetes: w('diabetes', '4.51'), time: w('and this time', '4.51'), machine: w('machine', '4.51'), reads: w('reads', '4.51'), fresh: w('fresh', '4.51'),
    c: s.r('4.52'), results: w('results', '4.52'), e: s.r('4.53'),
  };
};

// ── the wall ── metres: the wall is z = 0 and runs along x, the pavement lies in front of it. The sun stands behind our left shoulder: shadows fall to the right and against the wall
const PINK = { base: '#b27f82', lit: '#ffd9c4', deep: '#5c3f5a', gap: '#bd9692' };
const FALL = [0.62, -0.7];
const bricks = () => art('4b study bricks', 1800, 1080, (c) => {
  form(c, ALL, PINK.gap);
  form(c, [[0, 0], [1800, 0], [1800, 1080], [0, 1080]], PINK.gap);
  const random = prng(4501);
  const [w, h] = [90, 36];
  for (let row = 0; row < 30; row++) {
    for (let k = -1; k < 21; k++) {
      const tone = ['#9c6a75', '#90606d', '#a8767f', '#86586a', '#b0837f'][Math.floor(random() * 5)];
      const [x, y] = [k * w + (row % 2) * 45 + 3, row * h + 3];
      const lit = random() > 0.55;
      form(c, (q) => q.roundRect(x + 1.4 * random(), y + 1.4 * random(), w - 6, h - 6, 3), tone, ...(lit ? [sh(x - 10, y - 14, x + 60, y + 30, PINK.lit, 0.45)] : random() > 0.6 ? [sh(x + w, y + h, x + 10, y, PINK.deep, 0.4)] : []));
    }
  }
}, 1);
const [TILE, HIGH] = [6, 3.6];
function wall(c, cam) {
  const { face, sh: light } = cam;
  for (let i = -1; i < 7; i++) {
    const [x0, x1] = [i * TILE, (i + 1) * TILE];
    const quad = [[x0, HIGH, 0], [x1, HIGH, 0], [x1, 0, 0], [x0, 0, 0]];
    if (quad.some((p) => cam.put(p)[3] < 0.2)) { // the piece next to the lens is cut off just in front of it
      if (cam.put([x1, 1, 0])[3] < 0.3) continue;
      let from = x0;
      while (cam.put([from, 1, 0])[3] < 0.35 && from < x1) from += 0.05;
      const share = (from - x0) / TILE;
      onWallQuad(c, bricks(), [[from, HIGH, 0], [x1, HIGH, 0], [x1, 0, 0], [from, 0, 0]].map((p) => cam.put(p).slice(0, 2)), { crop: [share * 1800, 0, (1 - share) * 1800, 1080] });
    } else onWallQuad(c, bricks(), quad.map((p) => cam.put(p).slice(0, 2)));
  }
  face(c, [[-6, HIGH + 0.16, 0.06], [42, HIGH + 0.16, 0.06], [42, HIGH, 0.06], [-6, HIGH, 0.06]], '#e6c3b2', light([0, HIGH, 0], [8, HIGH, 0], '#fff3dc', 0.6));
}
const SWING = { from: { eye: [0.02, 1.12, 1.86], at: [0.62, 1.5, 0], f: 1360, cx: 960, cy: 540 }, along: { eye: [0.45, 1.72, 2.0], at: [4.6, 1.18, 0.95], f: 1050, cx: 830, cy: 560 }, close: { eye: [0.84, 1.62, 1.6], at: [2.3, 1.42, 0.95], f: 1040, cx: 740, cy: 540 } };
function studyCam(t, m) {
  const swing = q4(lin(m.b - 0.55, m.b + 0.5, t));
  const push = s2(lin(m.over - 0.15, m.who + 0.3, t));
  const drift = lin(m.a - 0.6, m.b, t);
  const here = between({ ...SWING.from, eye: [0.2 - 0.42 * drift, 1.04 + 0.18 * drift, 2.04 - 0.36 * drift] }, { ...SWING.along, eye: [0.2 + 0.42 * lin(m.b - 0.5, m.who, t), 1.72, 2.0] }, swing);
  const near = between(here, SWING.close, push);
  const creep = 0.13 * lin(m.who, m.time, t);
  return camera({ ...near, eye: [near.eye[0] + creep, near.eye[1], near.eye[2]] });
}
/** Sky, houses and trees across the street; only seen once the camera looks along the wall */
function street(ctx, cam) {
  const { face, sh: light } = cam;
  const [, hy] = cam.put([200, cam.eye[1], 0]);
  form(ctx, ALL, '#3d6f97', sh(1100, hy + 30, 1160, hy - 260, '#ffe3b4', 0.95)); // deep above, so the type stands on calm ground
  const random = prng(77);
  for (let i = 13; i >= 0; i--) { // the houses on the other side
    const [x0, z, high] = [2 + i * 5, 11, 3 + 1.8 * random()];
    face(ctx, [[x0, high, z], [x0 + 5, high, z], [x0 + 5, 0, z], [x0, 0, z]], ['#a58a94', '#8f8ea2', '#b59c94', '#8089a3'][i % 4], light([x0, high, z], [x0 + 5, 0, z], '#ffe3c0', 0.5));
    for (let k = 0; k < 6; k++) face(ctx, [[x0 + 0.6 + (k % 3) * 1.5, high - 0.6 - 1.7 * Math.floor(k / 3), z - 0.02], [x0 + 1.4 + (k % 3) * 1.5, high - 0.6 - 1.7 * Math.floor(k / 3), z - 0.02], [x0 + 1.4 + (k % 3) * 1.5, high - 1.6 - 1.7 * Math.floor(k / 3), z - 0.02], [x0 + 0.6 + (k % 3) * 1.5, high - 1.6 - 1.7 * Math.floor(k / 3), z - 0.02]], '#5b6684');
  }
  face(ctx, [[-6, 0, 0], [60, 0, 0], [60, 0, 14], [-6, 0, 14]], '#635f7a', light([6, 0, 8], [2, 0, 3], '#b3a5b4', 0.6));
  face(ctx, [[-6, 0, 0], [60, 0, 0], [60, 0, 3.0], [-6, 0, 3.0]], '#a88a8a', light([1, 0, 2.6], [9, 0, 0.6], '#ffe2bd', 0.75));
  for (let i = -6; i < 42; i++) face(ctx, [[i, 0.002, 0], [i + 0.03, 0.002, 0], [i + 0.03, 0.002, 3], [i, 0.002, 3]], '#7f6673');
  face(ctx, [[-6, 0.002, 1.5], [60, 0.002, 1.5], [60, 0.002, 1.525], [-6, 0.002, 1.525]], '#7f6673');
  face(ctx, [[-6, 0.003, 2.86], [60, 0.003, 2.86], [60, 0.003, 3.0], [-6, 0.003, 3.0]], '#cdb3a8');
  for (const [i, x] of [30, 23, 17, 12, 8.2].entries()) cam.on(ctx, [x, 0, 3.6], (c) => c.drawImage(art(`4b study tree ${i}`, 640, 860, (q) => tree(q, i), 1), -320 / 370, -840 / 370, 640 / 370, 860 / 370)); // young trees in blossom, below the type
}
function tree(c, seed) {
  form(c, limb([[320, 840], [330, 593], [310, 422]], [19, 13, 9], 10), '#6a4a4e', sh(293, 650, 328, 650, '#d9b3a0', 0.6));
  const random = prng(60 + seed);
  for (let i = 0; i < 9; i++) { const [x, y, r] = [320 + 190 * mix(-0.95, 0.95, random()), 840 - 190 * (2.3 + 1.3 * random()), 190 * mix(0.42, 0.72, random())]; form(c, circlePts(x, y, r, 18), ['#f3cdd3', '#e9b6c3', '#fbe3e0'][i % 3], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#fffaf2', 0.85), sh(x + r, y + r, x, y, '#b683a0', 0.45)); }
}

// ── the clipboard ──
const BOARD = { x0: 0.2, x1: 0.84, y0: 1.1, y1: 1.94 };
const PAPER = { x0: 0.25, x1: 0.79, y1: 1.85, perM: 1300 }; // it hangs down to the ground
const ROW = 0.054;
const [PW, PH] = [Math.round((PAPER.x1 - PAPER.x0) * PAPER.perM), Math.round(PAPER.y1 * PAPER.perM)];
const COLUMN = 0.62; // share of the width where RESULTS begins
/** A name as an old hand writes it */
function scrawl(c, x, y, w, seed, to = 1) {
  const random = prng(900 + seed);
  const points = Array.from({ length: 34 }, (_, i) => { const u = i / 33; return [x + w * u + 5 * Math.sin(i * 1.9), y - (i % 2 ? 1 : 0.15) * (i === 1 || i === 15 ? 32 : 9 + 12 * random()) - 2 * u]; });
  const shown = points.slice(0, Math.max(2, Math.ceil(to * points.length)));
  if (to > 0) form(c, limb(shown, shown.map(() => 2.3), shown.length * 4), '#2f3a6e');
  return shown.at(-1);
}
/** names = how many have signed · letters = how much of RESULTS is written */
const list = (names, letters) => art(`4b study list ${names} ${letters}`, PW, PH, (c) => {
  form(c, [[0, 0], [PW, 0], [PW, PH], [0, PH]], '#fffaf0', sh(PW, PH * 0.5, PW * 0.3, PH * 0.2, '#e3cfc6', 0.45));
  form(c, [[24, 118], [PW - 24, 118], [PW - 24, 124], [24, 124]], '#2c5f68');
  form(c, [[PW * COLUMN, 40], [PW * COLUMN + 4, 40], [PW * COLUMN + 4, PH], [PW * COLUMN, PH]], '#a9bcc0');
  type(c, 'NAME', 74, 100, { size: 44, font: 'sans', weight: 700, color: '#2c5f68' });
  if (letters) type(c, 'RESULTS'.slice(0, letters), PW * COLUMN + 16, 100, { size: 43, font: 'sans', weight: 800, color: '#2c5f68' });
  for (let i = 0; i < 31; i++) {
    const y = 124 + (i + 1) * ROW * PAPER.perM;
    form(c, [[24, y], [PW - 24, y], [PW - 24, y + 2.5], [24, y + 2.5]], '#b9c6c8');
    type(c, String(i + 1), 58, y - 16, { size: 27, font: 'sans', weight: 600, align: 'right', color: '#7f9aa0' });
    if (i < names) scrawl(c, 78, y - 14, mix(170, 290, (i * 0.37) % 1), i);
  }
}, 1);
const [lineX, lineY] = [PAPER.x0 + 78 / PAPER.perM, PAPER.y1 - (124 + ROW * PAPER.perM - 14) / PAPER.perM];
function clipboard(ctx, cam, t, { names = 0, letters = 0, signed = 0, blank = false, tail = 1 } = {}) {
  const { face, sh: light } = cam;
  const { x0, x1, y0, y1 } = BOARD;
  face(ctx, [[x0 + 0.07, y1 - 0.05, 0.004], [x1 + 0.1, y1 - 0.05, 0.004], [x1 + 0.1, y0 - 0.08, 0.004], [x0 + 0.07, y0 - 0.08, 0.004]], 'rgba(74,40,66,0.5)');
  face(ctx, [[PAPER.x0 + 0.1, y0, 0.004], [PAPER.x1 + 0.06, y0, 0.004], [PAPER.x1 + 0.03, 0, 0.004], [PAPER.x0 + 0.06, 0, 0.004]], 'rgba(74,40,66,0.38)');
  cam.on(ctx, [(x0 + x1) / 2, y1 + 0.15, 0.03], (c) => { // the nail and the loop
    form(c, limb([[-0.09, 0.15], [0, 0.005], [0.09, 0.15]], [0.006, 0.006, 0.006], 3), '#e9d9c0');
    form(c, circlePts(0.045, 0.02, 0.02, 14), 'rgba(74,40,66,0.5)');
    form(c, circlePts(0, 0, 0.022, 18), '#4d5568', sh(-0.03, -0.03, 0.006, 0, '#eef4f6', 0.8));
  });
  block(cam, [x0, x1, y0, y1, 0, 0.03], (name, points) => face(ctx, points, name === 'front' ? '#a8714a' : '#6d4336', ...(name === 'front' ? [light([x0, y1, 0], [x1, y0 + 0.3, 0], '#ffdcae', 0.65)] : [])));
  const cut = (PAPER.y1 - 1.1) / PAPER.y1; // what the flying sheet does not cover: the tail that unrolls down to the ground
  if (!blank || tail > 0) laid(ctx, cam, list(names, letters), [PAPER.x0, PAPER.y1, 0.036], [PAPER.x1 - PAPER.x0, 0, 0], [0, -PAPER.y1, 0], { nu: 8, nv: 20, from: [0, blank ? cut : 0], to: [1, mix(cut, 1, tail)] });
  if (tail > 0 && tail < 1) { // its roll on the way down
    const y = PAPER.y1 * (1 - mix(cut, 1, tail));
    face(ctx, [[PAPER.x0, y + 0.03, 0.06], [PAPER.x1, y + 0.03, 0.06], [PAPER.x1, y - 0.03, 0.06], [PAPER.x0, y - 0.03, 0.06]], '#f3e6da', light([PAPER.x0, y + 0.04, 0.06], [PAPER.x0, y - 0.02, 0.06], '#ffffff', 0.7), light([PAPER.x0, y - 0.04, 0.06], [PAPER.x0, y + 0.01, 0.06], '#b893a0', 0.6));
  }
  if (signed > 0) cam.on(ctx, [lineX, lineY, 0.038], (c) => scaled(c, 0, 0, 1 / PAPER.perM, (q) => scrawl(q, 0, 0, 260, 0, signed)));
  block(cam, [0.4, 0.64, 1.82, 1.9, 0.03, 0.075], (name, points) => face(ctx, points, name === 'front' ? '#8fa0ae' : '#57677a', ...(name === 'front' ? [light([0.4, 1.9, 0.07], [0.6, 1.83, 0.07], '#f6fbff', 0.8)] : [])));
}
/** The pencil: from its point to its end on the screen, w px thick */
function pencil(c, [ax, ay], [bx, by], w) {
  const [dx, dy] = [bx - ax, by - ay];
  const long = Math.hypot(dx, dy) || 1;
  const [ux, uy] = [dx / long, dy / long];
  const at = (s, side) => [ax + ux * s - uy * side, ay + uy * s + ux * side];
  const h = w / 2;
  form(c, [at(0, 0), at(w * 1.9, h), at(w * 1.9, -h)], '#f0d2a4');
  form(c, [at(0, 0), at(w * 0.65, h * 0.34), at(w * 0.65, -h * 0.34)], '#2b2f4e');
  form(c, [at(w * 1.9, h), at(long - w * 1.1, h), at(long - w * 1.1, -h), at(w * 1.9, -h)], '#2f8c8a', sh(...at(long * 0.5, h * 1.3), ...at(long * 0.5, -h * 0.4), '#c8f2e2', 0.8));
  form(c, [at(long - w * 1.1, h), at(long - w * 0.6, h), at(long - w * 0.6, -h), at(long - w * 1.1, -h)], '#c6cfd8');
  form(c, [at(long - w * 0.6, h), at(long, h * 0.8), at(long, -h * 0.8), at(long - w * 0.6, -h)], '#dfa9a6');
}
const OLD = { coat: ['#3e4d72', '#ffe2b4', '#1b2443'], skin: 'light' };
const oldLook = () => memo('4b study old hand', () => dress(OLD.coat, OLD.skin, { hair: '#d4d0da' }));
/** The old hand writes into line 1, then it goes */
function signing(ctx, cam, t, m) {
  const come = q4(lin(m.a + 0.05, m.study - 0.2, t));
  const go = s2(lin(m.b - 0.5, m.b + 0.1, t));
  const written = lin(m.study - 0.2, m.toward + 0.5, t);
  const [px, py, k] = cam.put([lineX + 0.2 * written, lineY + 0.004 * Math.sin(t * 31) * (written > 0 && written < 1 ? 1 : 0), 0.045]);
  const away = 1 - come + go;
  const [tx, ty] = [px + away * 900, py + away * 620];
  const size = 0.42 * k;
  const options = { look: oldLook(), pose: POSE.pinch3, side: 'right', yaw: 152, pitch: 8, roll: -52, elbow: [tx + 1100, ty + 900], l: 1, r: 0.15, shade: 0.8, sleeve: 60, t };
  const at = handAt(0, 0, size, options);
  const grip = [mix(at.thumb[0], at.index[0], 0.5), mix(at.thumb[1], at.index[1], 0.5)];
  const [dx, dy] = [0.55, -0.84]; // the pencil leans to the right, over the hand
  const reach = size * 0.3;
  const [x, y] = [tx + dx * reach - grip[0], ty + dy * reach - grip[1]];
  const ends = [[tx, ty], [tx + dx * size * 0.98, ty + dy * size * 0.98]];
  form(ctx, limb([[tx + 6, ty + 6], [tx + 60 + size * 0.5, ty + 40 - size * 0.5]], [3, 12], 6), 'rgba(74,40,66,0.35)');
  hand(ctx, x, y, size, { ...options, only: 'behind' });
  pencil(ctx, ...ends, size * 0.05);
  hand(ctx, x, y, size, { ...options, only: 'before' });
}
/** A blossoming twig close to the lens, blurred, and its sharp shadow on the wall */
const twigDraw = (flat) => (c) => {
  const wood = flat ?? '#7a5560';
  const main = [[0, 60], [230, 170], [470, 210], [760, 330]];
  form(c, limb(main, [17, 13, 9, 4], 30), wood);
  form(c, limb([[300, 180], [420, 330], [470, 450]], [9, 6, 3], 20), wood);
  form(c, limb([[520, 220], [640, 180], [760, 130]], [7, 5, 3], 20), wood);
  const random = prng(4502);
  for (const [x, y, r] of [[120, 90, 46], [250, 210, 54], [360, 140, 48], [430, 300, 52], [470, 430, 46], [560, 260, 50], [650, 160, 46], [760, 130, 40], [770, 330, 48], [390, 220, 40], [660, 320, 38]]) {
    const turn = random() * 6;
    for (let i = 0; i < 5; i++) { const a = turn + (i / 5) * 6.283; const [px, py] = [x + 0.56 * r * Math.cos(a), y + 0.56 * r * Math.sin(a)]; form(c, circlePts(px, py, r * 0.52, 14), flat ?? ['#fbe3e4', '#f4c9d2'][i % 2], ...(flat ? [] : [sh(px - r, py - r, px + r * 0.2, py + r * 0.2, '#ffffff', 0.8), sh(px + r * 0.5, py + r * 0.5, px, py, '#c98ba6', 0.5)])); }
    if (!flat) form(c, circlePts(x, y, r * 0.2, 12), '#e8c978');
  }
};
function twig(ctx, t, m) {
  const come = q4(lin(m.a + 0.15, m.spring + 0.25, t));
  const go = s2(lin(m.b - 0.5, m.b + 0.2, t));
  if (come <= 0 || go >= 1) return;
  const wind = Math.sin(t * 1.35) + 0.4 * Math.sin(t * 2.9);
  ctx.save();
  ctx.translate(-130 - 800 * (1 - come) - 1100 * go, -120 + 5 * wind);
  ctx.rotate(0.016 * wind);
  ctx.drawImage(soft('4b study twig', 900, 560, twigDraw(null), 5, 2), 0, 0, 900, 560);
  ctx.restore();
}
/** Petals blow through the picture, the near ones large and quick */
const PETALS = memo('4b study petals', () => { const random = prng(4503); return Array.from({ length: 46 }, (_, i) => ({ x: random(), y: random(), near: 0.35 + 1.5 * random() ** 3, p: random() * 6.28, tone: i % 3 })); });
function petals(ctx, t, a) {
  if (a <= 0) return;
  for (const { x, y, near, p, tone } of PETALS) {
    const u = (x + t * 0.085 * near) % 1;
    const v = (y + t * 0.07 * near) % 1;
    const [px, py] = [mix(-60, W + 60, u) + 30 * near * Math.sin(t * 1.9 + p), mix(-60, H + 60, v) + 16 * near * Math.sin(t * 2.7 + p)];
    const [size, turn, tip] = [13 * near + 4, t * (0.8 + 0.5 * Math.sin(p)) + p, Math.cos(t * 2.3 + p)];
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.translate(px, py);
    ctx.rotate(turn);
    ctx.scale(1, 0.25 + 0.75 * Math.abs(tip));
    form(ctx, (c) => blob(c, [[-size, 0], [-size * 0.2, -size * 0.55], [size * 0.95, -size * 0.3], [size * 0.7, 0], [size * 0.95, size * 0.3], [-size * 0.2, size * 0.55]]), ['#fbe3e4', '#f4c9d2', '#fff2ee'][tone], ...(near > 0.9 ? [sh(-size, size, size * 0.2, -size * 0.2, '#d59cb4', 0.5)] : []));
    ctx.restore();
  }
}
function twigShadow(ctx, cam, t, m) {
  const come = q4(lin(m.a + 0.15, m.spring + 0.25, t));
  if (come <= 0) return;
  const wind = Math.sin(t * 1.35 - 0.2) + 0.4 * Math.sin(t * 2.9 - 0.2);
  const [x, y, k] = cam.put([-0.52 - 0.7 * (1 - come), 2.02, 0.04]);
  ctx.save();
  ctx.globalAlpha *= 0.3;
  ctx.translate(x, y);
  ctx.rotate(0.02 * wind);
  ctx.scale(k * 0.00125, k * 0.00125);
  ctx.drawImage(soft('4b study twig shadow', 900, 560, twigDraw('#4a2842'), 4, 2), 0, 0, 900, 560);
  ctx.restore();
}

// ── the queue ──
const GREY = ['#d9d6de', '#b9b7c4', '#eceaf0', '#a9a8b8', '#cfc8c8'];
const COATS = [['#3e4d72', '#ffe2b4', '#1b2443'], ['#5a3f66', '#ffd9c4', '#2a1b38'], ['#2f5c5c', '#dff3cf', '#123032'], ['#6b5348', '#ffe2ba', '#33241f'], ['#3f5a44', '#eef0b8', '#1b2c20'], ['#59607c', '#fff0d6', '#292e46'], ['#7a5566', '#ffdccc', '#3a2434']];
const HAIRDO = ['short', 'bun', 'bob', 'short', 'curl', 'short', 'bob', 'bun'];
const SKIN = ['light', 'brown', 'tan', 'light', 'deep', 'tan'];
const elder = (i) => memo(`4b study elder ${i}`, () => ({ look: dress(COATS[(i * 3) % 7], SKIN[(i * 5 + 1) % 6], { hair: GREY[(i * 2) % 5], jaw: i ? 0.92 + ((i * 7) % 10) / 100 : 1.05 }), hair: HAIRDO[(i * 3) % 8] }));
const placeAt = (i) => [2.3 + i * 0.86, 0, 0.92 + 0.16 * Math.sin(i * 2.4)];
const tallAt = (i) => (i ? 1.58 + 0.17 * (((i * 13) % 10) / 10) : 1.74);
const sprite = (i) => art(`4b study elder ${i} far`, 260, 420, (c) => personF(c, 130, 410, 390, { ...elder(i), t: i, turn: -0.3 - 0.3 * ((i * 3) % 4) / 4, arms: 'down', l: 0.1, r: 1, shade: 0.7 }), 1);
function queue(ctx, cam, t, m) {
  for (let i = 37; i >= 0; i--) {
    const [x, y, z] = placeAt(i);
    const [px, py, k, depth] = cam.put([x, y, z]);
    if (depth < 0.5 || px < -500 || px > W + 500) continue;
    const tall = tallAt(i) * k;
    // on the wall behind, to the side the sun sends it
    const [wx, wy, wk] = cam.put([x + 0.8, 0, 0.03]);
    if (i < 6) { ctx.save(); ctx.globalAlpha *= 0.34; ctx.translate(wx, wy); ctx.scale(0.55, 0.86); personF(ctx, 0, 0, tallAt(i) * wk, { ...elder(i), look: flatLook('#4a2842'), arms: 'down' }); ctx.restore(); }
    if (i < 6) shadowOn(ctx, cam, [x, 0.004, z], 1.1, FALL, (c) => personF(c, 0, 0, 1000, { look: flatLook('#4a2842'), arms: 'down' }), 0.4);
    if (i > 4) { ctx.drawImage(sprite(i), px - (130 / 390) * tall, py - (410 / 390) * tall + 0.004 * tall * Math.sin(t * 1.3 + i), (260 / 390) * tall, (420 / 390) * tall); continue; }
    if (!i) { first(ctx, cam, t, m); continue; }
    const turn = -0.42 + 0.3 * Math.sin(i * 2.1) + 0.12 * osc(t, 1, 3 + (i % 3), i);
    personF(ctx, px, py, tall, { ...elder(i), t: t + i * 1.7, turn, lean: 9 * Math.sin(t * 0.7 + i), nod: 0.05 * Math.sin(t * 0.8 + i * 2), arms: 'down', l: 0.1, r: 1, shade: 0.75 });
  }
}
const BOX = { x0: 1.74, x1: 2.1, y0: 1.06, y1: 1.15, z0: 0.84, z1: 1.32 };
const lidAt = (t, m) => s2(lin(m.diabetes + 0.12, m.diabetes + 0.55, t)); // 0 open, 1 shut
/** Its hinge lies on the side of the wall: the lid opens like the cover of a book and never hides him */
const lidQuad = (shut) => {
  const a = mix(2.15, 0, shut);
  const [dz, dy] = [Math.cos(a) * 0.48, Math.sin(a) * 0.48];
  const { x0, x1, y1, z0 } = BOX;
  return [[x0, y1 + 0.004, z0], [x1, y1 + 0.004, z0], [x1, y1 + dy + 0.004, z0 + dz], [x0, y1 + dy + 0.004, z0 + dz]];
};
/** A donut seen under an angle: flat 0..1 = how much of its height is left */
function donut(c, r, flat = 1) {
  const ring = (R, y = 0) => circlePts(0, 0, R, 30).map(([x, v]) => [x, v * flat + y]);
  const hole = ring(r * 0.32).reverse();
  form(c, (q) => { for (const p of [ring(r, r * 0.1), hole]) { p.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); } }, '#b9794a', sh(r, r, -r * 0.2, -r * 0.2, '#6e3f33', 0.6));
  const wavy = circlePts(0, 0, 1, 40).map(([x, y], i) => { const R = r * (0.9 + 0.035 * Math.sin(i * 1.3)); return [x * R, y * R * flat - r * 0.04]; });
  form(c, (q) => { for (const p of [wavy, ring(r * 0.36, -r * 0.03).reverse()]) { p.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); } }, '#b9a1d8', sh(-r, -r, r * 0.2, r * 0.3, '#fff3ff', 0.85), sh(r, r * 0.8, 0, 0, '#6f5aa4', 0.5));
  const random = prng(12);
  for (let i = 0; i < 34; i++) { const [a, R] = [random() * 6.283, r * mix(0.46, 0.82, random())]; const [x, y, w] = [Math.cos(a) * R, Math.sin(a) * R * flat - r * 0.04, r * 0.035]; form(c, [[x - w, y], [x, y - w], [x + w, y], [x, y + w]], '#ffffff'); }
}
/** The first in the queue: he looks at the donut in his hand, he looks at the list, and he puts it back */
function first(ctx, cam, t, m) {
  const [x, y, z] = placeAt(0);
  const [px, py, k] = cam.put([x, y, z]);
  const scale = (tallAt(0) * k) / 1000;
  const back = q4(lin(m.who + 0.72, m.diabetes + 0.02, t));
  const thinks = s2(lin(m.over - 0.2, m.who + 0.2, t));
  const sigh = Math.sin(Math.PI * lin(m.who + 0.35, m.who + 0.95, t));
  const lean = -4 + 8 * back;
  const { face, sh: light } = cam;
  const { x0, x1, y0, y1, z0, z1 } = BOX;
  const shut = lidAt(t, m);
  const local = (point) => { const [sx, sy] = cam.put(point); return [(sx - px) / scale, (sy - py) / scale]; };
  // the arm on the side of the wall holds the box from below, his body covers its shoulder
  scaled(ctx, px, py, scale, (c) => { c.translate(lean, 0); arm(c, elder(0).look, [-98, -768], local([x1 - 0.04, y0 + 0.02, z0 + 0.04]), { bend: 1, rim: 1, turn: 1.9, lit: 0.15 }); });
  personF(ctx, px, py, 1000 * scale, { ...elder(0), t, turn: -0.42, nod: 0.12 - 0.42 * thinks - 0.12 * back + 0.1 * sigh, lean, arms: 'none', l: 0.1, r: 1, shade: 0.8 });
  const slot = cam.put([1.83, y0 + 0.05, 1.2]);
  const flat = 0.5;
  const lid = lidQuad(shut);
  const inside = [[2.0, 0.96], [2.0, 1.2], [1.83, 0.96]];
  if (shut < 0.5) face(ctx, lid, '#e9dcd2', light([x0, y1 + 0.3, z0], [x1, y1, z0], '#ffffff', 0.7));
  face(ctx, [[x0, y0 + 0.012, z0], [x1, y0 + 0.012, z0], [x1, y0 + 0.012, z1], [x0, y0 + 0.012, z1]], '#b8a0a8');
  face(ctx, [[x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [x1, y0, z0]], '#cfbcbc');
  face(ctx, [[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]], '#dccac6');
  for (const [bx, bz] of inside) cam.on(ctx, [bx, y0 + 0.055, bz], (c) => donut(c, 0.068, flat));
  const [hx, hy] = [mix(px - (34 - 10 * thinks) * scale, slot[0], back), mix(py - (806 - 26 * thinks) * scale, slot[1] - 0.02 * k, back) - 30 * scale * Math.sin(Math.PI * back)]; // right in front of his mouth, then in the box
  const kd = mix(k * 1.12, slot[2], back);
  const held = (c) => scaled(c, hx, hy, kd, (q) => donut(q, 0.074, mix(0.93, flat, back)));
  const leave = s2(lin(m.diabetes + 0.02, m.diabetes + 0.32, t));
  if (leave > 0) held(ctx);
  scaled(ctx, px, py, scale, (c) => {
    const at = ([x0, y0]) => [(x0 - px) / scale, (y0 - py) / scale];
    const [dx, dy] = at([hx, hy]);
    const [sx, sy] = local([x1 + 0.01, y0 + 0.03, z1]);
    const palm = [mix(dx + mix(66, 58, back), sx, leave), mix(dy + mix(52, -62, back), sy, leave)];
    const elbow = [mix(190, 214, back) + lean, mix(-648, -590, back)];
    const shoulder = [94 + lean, -752];
    form(c, limb([[shoulder[0] - 16, shoulder[1] + 22], [elbow[0] - 18, elbow[1] + 24], [palm[0] + 14, palm[1] + 34]], [50, 48, 30]), 'rgba(16,20,48,0.45)'); // the arm throws its shadow onto the coat
    handArm(c, elder(0).look, shoulder, elbow, palm, 50, 128, {
      side: 'left', pose: mixPose(POSE.pinch3, POSE.relaxed, leave), yaw: mix(128, 160, back), roll: mix(-46, -128, back), l: 0.15, r: 1, sleeve: 26, t,
      holding: leave > 0 ? null : (q) => scaled(q, dx, dy, 1 / scale, (p) => { p.translate(-hx, -hy); held(p); }),
    });
  });
  // sugar falls from it, all the time
  const random = prng(33);
  for (let i = 0; i < 16; i++) {
    const [phase, off, pace] = [random(), random() - 0.5, mix(0.7, 1.1, random())];
    const u = (t * pace + phase) % 1;
    if (back >= 1 || t < m.b) continue;
    const [gx, gy, w] = [hx + off * 0.13 * kd, hy + 0.05 * kd + u * u * 0.42 * kd, mix(2.4, 4.2, random())];
    form(ctx, [[gx - w, gy], [gx, gy - w], [gx + w, gy], [gx, gy + w]], rgba('#ffffff', 0.95 * (1 - u * u)));
  }
  // the front walls of the box, cropped at the lower edge of the picture
  face(ctx, [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]], '#f1e4da', light([x0, y1, z1], [x0, y0, z0], '#ffffff', 0.7));
  face(ctx, [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]], '#fff6ea', light([x1, y0, z1], [x0, y1, z1], '#cdb4b6', 0.6));
  if (shut >= 0.5) face(ctx, lid, '#fffaf0', light([x1, y1, z0], [x0, y1, z1], '#d9c4c0', 0.5));
}
export function studyScene(ctx, t, s, { board = true, hand: withHand = true } = {}) {
  const m = when(s);
  if (t > m.time + 0.2) return deviceScene(ctx, t, s);
  const open = lin(m.diabetes + 0.48, m.time + 0.16, t);
  if (open > 0) sheet(1, (c) => wallScene(c, t, m, board, withHand));
  else wallScene(ctx, t, m, board, withHand);
  if (open <= 0) return null;
  // ── the lid of the donut box grows and is the front of the device ──
  ctx.drawImage(sheet(1, (c) => wallScene(c, t, m, board, withHand)), 0, 0);
  const lid = studyCam(t, m).outline(lidQuad(1));
  const now = swelling(lid, q4(open));
  form(ctx, now, '#fffaf0');
  const shown = s2(lin(0.12, 0.55, open));
  const picture = sheet(2, (c) => deviceScene(c, t, s));
  through(ctx, swelling(lid, q4(open) * 0.985), picture, shown);
  return null;
}
function wallScene(ctx, t, m, board, withHand) {
  const cam = studyCam(t, m);
  street(ctx, cam);
  wall(ctx, cam);
  twigShadow(ctx, cam, t, m);
  const [bx, , , depth] = cam.put([BOARD.x1, 1.5, 0]);
  if (depth > 0.3 && bx > -200) clipboard(ctx, cam, t, { signed: lin(m.study - 0.2, m.toward + 0.5, t), blank: !board, tail: s2(lin(m.a + 0.3, m.a + 0.76, t)) });
  if (t > m.b - 0.75) queue(ctx, cam, t, m);
  if (withHand && t < m.b + 0.15) signing(ctx, cam, t, m);
  twig(ctx, t, m);
  petals(ctx, t, s2(lin(m.a + 0.2, m.spring, t)));
  gloom(ctx, 760, 480, { a: 0.9, near: 260, far: 1350, tone: '#54407a' });
  ctx.save();
  ctx.globalAlpha *= 1 - s2(lin(m.b - 0.45, m.b - 0.1, t));
  words(ctx, t, [{ w: 'SINCE', t: m.spring - 0.32, e: m.spring }, { w: 'SPRING', t: m.spring, e: m.spring + 0.5 }], 1160, 330, { size: 116, dur: 0.32, color: '#fffaf0' });
  ctx.restore();
  words(ctx, t, [{ w: '100 PEOPLE', t: m.hundred, e: m.hundred + 0.6 }], 1180, 176, { size: 124, dur: 0.32, color: '#fffaf0' });
  words(ctx, t, [{ w: 'OVER 50', t: m.over, e: m.over + 0.5 }], 1186, 246, { size: 52, font: 'sans', weight: 700, dur: 0.28, color: '#ffe9c9' });
  words(ctx, t, [{ w: 'NEW DIABETES', t: m.diabetes - 0.12, e: m.diabetes + 0.4 }], 1186, 310, { size: 52, font: 'sans', weight: 700, dur: 0.26, color: '#ffe9c9' });
}

// ── 4.51, second half: the device hands out a sheet so fresh that it steams. The line is already there ──
const deviceCam = (t, m) => { const u = lin(m.time - 0.4, m.c + 0.6, t); return camera({ eye: [mix(1.2, 0.62, u), mix(1.56, 1.68, u), mix(2.12, 1.72, u)], at: [mix(0.1, 0.02, u), mix(0.88, 0.83, u), 0.22], f: 1260, cx: 960, cy: 540 }); };
const TRAY = 0.8;
const SHEET = { w: 0.86, d: 0.68 };
const freshPicture = () => art('4b study fresh sheet', 1000, 790, (c) => {
  form(c, [[0, 0], [1000, 0], [1000, 790], [0, 790]], '#fffdf6');
  form(c, (q) => q.roundRect(46, 42, 908, 706, 10), '#10182a');
  scan(c, 500, 395, 800, { lit: 1 });
}, 1);
const outAt = (t, m) => 0.16 + 0.84 * q4(lin(m.machine - 0.12, m.reads + 0.28, t));
export function deviceScene(ctx, t, s, { paper = true } = {}) {
  const m = when(s);
  const cam = deviceCam(t, m);
  const { face, sh: light } = cam;
  form(ctx, ALL, '#0f4a54');
  face(ctx, [[-4, 3, -1.5], [4, 3, -1.5], [4, 0.4, -1.5], [-4, 0.4, -1.5]], '#176571', light([2.4, 2.4, -1.5], [-1.5, 1.2, -1.5], '#8ad3c8', 0.75));
  face(ctx, [[-4, 0.5, -1.5], [4, 0.5, -1.5], [4, 0.5, 2], [-4, 0.5, 2]], '#1d6f78', light([1.6, 0.5, 0.6], [-1.2, 0.5, 1.2], '#a9e6d6', 0.6), light([-2.4, 0.5, 1.6], [-0.6, 0.5, 0.4], '#093840', 0.8));
  face(ctx, [[-1.95, 0.503, -0.8], [-0.8, 0.503, -0.8], [-0.8, 0.503, 0.1], [-1.5, 0.503, 0.22], [-1.95, 0.503, 0.1]], 'rgba(5,32,42,0.55)'); // the device throws its shadow to the left
  block(cam, [-1.02, 1.02, 0.5, 1.5, -0.9, 0], (name, points) => face(ctx, points, { top: '#fffdf2', front: '#e9e2cf', right: '#fff6df' }[name] ?? '#a9a68f', ...(name === 'front' ? [light([1, 1.5, 0], [-0.4, 0.9, 0], '#ffffff', 0.7), light([-1, 0.5, 0], [0, 1, 0], '#9aa79c', 0.6)] : [])));
  face(ctx, [[-0.86, 1.38, 0.004], [-0.3, 1.38, 0.004], [-0.3, 1.1, 0.004], [-0.86, 1.1, 0.004]], '#0d3f4b', light([-0.4, 1.38, 0], [-0.8, 1.1, 0], '#3b97a2', 0.6)); // its little window: a pulse that runs through while it works
  const wave = Array.from({ length: 30 }, (_, i) => cam.put([-0.83 + (i / 29) * 0.5, 1.24 + 0.05 * Math.sin(i * 0.9 - t * 7) * Math.sin((i / 29) * Math.PI), 0.008]).slice(0, 2));
  form(ctx, limb(wave, wave.map(() => 3), 60), '#8debf4');
  for (const [i, x] of [0.5, 0.66, 0.82].entries()) cam.on(ctx, [x, 1.26, 0.01], (c) => { form(c, circlePts(0.012, 0.012, 0.047, 22), '#a8a48f'); form(c, circlePts(0, 0, 0.045, 24), i === 1 ? '#35c3ea' : '#2c7a7d', sh(-0.06, -0.06, 0.015, 0.01, '#e4fff6', 0.8)); });
  face(ctx, [[-0.56, 0.97, 0.004], [0.56, 0.97, 0.004], [0.56, 0.78, 0.004], [-0.56, 0.78, 0.004]], '#1a2f3a');
  // the tray
  face(ctx, [[-0.86, 0.503, 0.2], [0.42, 0.503, 0.05], [0.42, 0.503, 0.9], [-0.86, 0.503, 1.0]], 'rgba(5,32,42,0.5)');
  block(cam, [-0.54, 0.54, TRAY - 0.035, TRAY, 0, 0.86], (name, points) => face(ctx, points, name === 'top' ? '#c9d9cc' : '#6e9a96', ...(name === 'top' ? [light([0.54, TRAY, 0.2], [-0.4, TRAY, 0.7], '#fffff2', 0.6)] : [])));
  const out = outAt(t, m);
  const tremble = 0.003 * Math.sin(t * 40) * (1 - lin(m.reads, m.reads + 0.3, t));
  if (paper) {
    const z0 = -SHEET.d + out * (SHEET.d + 0.09);
    const hidden = clamp(-z0 / SHEET.d);
    const x0 = -SHEET.w / 2 + tremble;
    face(ctx, [[x0 - 0.05, TRAY + 0.002, 0.003], [x0 + SHEET.w - 0.03, TRAY + 0.002, 0.003], [x0 + SHEET.w - 0.03, TRAY + 0.002, z0 + SHEET.d + 0.02], [x0 - 0.05, TRAY + 0.002, z0 + SHEET.d + 0.02]], 'rgba(9,50,60,0.45)');
    laid(ctx, cam, freshPicture(), [x0, TRAY + 0.014, Math.max(z0, 0)], [SHEET.w, 0, 0], [0, 0, SHEET.d], { nu: 9, nv: 8, from: [0, 0], to: [1, 1 - hidden] });
  }
  face(ctx, [[-0.6, 1.0, 0.03], [0.6, 1.0, 0.03], [0.6, 0.93, 0.05], [-0.6, 0.93, 0.05]], '#f7f1e0', light([0.6, 1, 0], [-0.4, 0.95, 0], '#ffffff', 0.6)); // the lip above the slot
  reading(ctx, cam, t, m);
  steam(ctx, cam, t, m);
  // the donut box, shut, right in front of us
  const near = soft('4b study shut box', 760, 420, (c) => { form(c, [[40, 130], [560, 60], [720, 190], [150, 290]], '#fff8ec', sh(720, 60, 250, 260, '#ffffff', 0.6)); form(c, [[40, 130], [150, 290], [150, 420], [40, 420]], '#a7a79c'); form(c, [[150, 290], [720, 190], [720, 420], [150, 420]], '#dcd6c4', sh(150, 420, 420, 260, '#8fa39c', 0.6)); }, 5, 2);
  ctx.drawImage(near, -260, 760 - 14 * lin(m.time, m.c, t), 760, 420);
  gloom(ctx, 860, 720, { a: 0.92, near: 230, far: 1150, tone: '#1c5a68' });
}
/** The line waits at the end of the tray like somebody who came too early, then it runs over the fresh sheet */
function reading(ctx, cam, t, m) {
  const go = s2(lin(m.reads - 0.02, m.c - 0.15, t));
  const wait = 1 - s2(lin(m.reads - 0.1, m.reads + 0.2, t));
  const tap = Math.max(0, Math.sin(t * 13)) * wait * 0.05;
  const [X, Z] = [0.6, 0.9];
  const run = Array.from({ length: 22 }, (_, i) => { const u = i / 21; return [mix(2.6, X, u), 0.52 + (TRAY - 0.5) * s2(lin(0.45, 1, u)), Z + 0.12 * Math.sin(u * 6) * (1 - u)]; });
  const neck = Array.from({ length: 18 }, (_, i) => { const u = i / 17; return [X - 0.05 - 0.13 * u * u, TRAY + 0.02 + (0.24 * Math.sin(u * 2.5) - tap * u) * wait, Z - 0.05 * u]; });
  const onSheet = Array.from({ length: 80 }, (_, i) => { const u = (i / 79) * go; return [mix(0.42, -0.4, 0.5 - 0.5 * Math.cos(u * Math.PI * 5)), TRAY + 0.022, mix(0.8, 0.12, u)]; });
  const points = [...run, ...neck, ...(go > 0 ? onSheet : [])].map((p) => cam.put(p).slice(0, 2));
  const [hx, hy, k] = cam.put(go > 0 ? onSheet.at(-1) : neck.at(-1));
  halo(ctx, hx, hy, k * 0.34, '#35c3ea', 0.5, { grain: 0.2 });
  line(ctx, points, { t, w: 8, glow: 1, alive: 0.6 });
}
function steam(ctx, cam, t, m) {
  const hot = s2(lin(m.machine + 0.1, m.reads, t)) * (1 - s2(lin(m.c - 0.64, m.c - 0.3, t)));
  if (hot <= 0) return;
  for (let i = 0; i < 7; i++) {
    const [x, y, k] = cam.put([-0.36 + i * 0.12, TRAY + 0.03, 0.14 + 0.5 * ((i * 0.37) % 1)]);
    const rise = (0.42 + 0.16 * ((i * 0.61) % 1)) * k * hot;
    const points = Array.from({ length: 14 }, (_, n) => { const u = n / 13; return [x + (0.02 + 0.06 * u) * k * Math.sin(u * 5.4 - t * 2.3 + i * 1.7), y - rise * u]; });
    form(ctx, limb(points, points.map((_, n) => 2 + 0.028 * k * Math.sin(Math.PI * (n / 13)) ** 1.2), 40), rgba('#f2fffb', 0.3 * hot));
  }
}

// ── 4.52: close to the list. One column is empty, the pencil swings on its string ──
const nearCam = (t, m) => { const u = s2(lin(m.c - 0.6, m.e + 0.4, t)); return camera({ eye: [mix(0.4, 0.5, u), mix(1.58, 1.62, u), mix(1.12, 0.96, u)], at: [mix(0.53, 0.56, u), mix(1.6, 1.63, u), 0], f: 1300, cx: 960, cy: 540 }); };
const written = (t, m) => Math.round(7 * lin(m.results - 0.14, m.results + 0.2, t)); // RESULTS, letter by letter
export function resultsScene(ctx, t, s, { board = true } = {}) {
  const m = when(s);
  const cam = nearCam(t, m);
  wall(ctx, cam);
  clipboard(ctx, cam, t, { names: 9, letters: written(t, m), blank: !board });
  if (board) {
    ctx.save();
    const [sx, sy, sk] = cam.put([-0.2, 2.06, 0.04]);
    ctx.globalAlpha *= 0.24;
    ctx.translate(sx, sy);
    ctx.rotate(0.03 * Math.sin(t * 1.35));
    ctx.scale(sk * 0.00085, sk * 0.00085);
    ctx.drawImage(soft('4b study twig shadow', 900, 560, twigDraw('#4a2842'), 4, 2), 0, 0, 900, 560);
    ctx.restore();
    // the empty column lies in the sun
    const [hx, hy, hk] = cam.put([0.69, 1.5, 0.04]);
    halo(ctx, hx, hy, hk * 0.24, '#fff0c0', 0.35 * s2(lin(m.results - 0.2, m.results + 0.3, t)), { grain: 0.2, flat: 1.7 });
  }
  const swing = 0.34 * Math.sin((t - m.c) * 4.1 + 0.6) * Math.exp(-0.16 * Math.max(0, t - m.c + 0.6));
  for (const [off, dark] of [[0.045, true], [0, false]]) {
    const [ax, ay, k] = cam.put([0.783 + off, 1.86 - off * 0.7, 0.08]);
    const at = (r) => [ax + Math.sin(swing) * r * k, ay + Math.cos(swing) * r * k];
    if (dark) { form(ctx, limb([[ax, ay], at(0.29)], [3, 3], 3), 'rgba(74,40,66,0.3)'); form(ctx, limb([at(0.29), at(0.5)], [11, 11], 3), 'rgba(74,40,66,0.38)'); } else {
      form(ctx, limb([[ax, ay], at(0.3)], [3, 3], 3), '#b9917c');
      pencil(ctx, at(0.51), at(0.285), 0.02 * k);
    }
  }
  gloom(ctx, 1240, 470, { a: 0.95, near: 170, far: 1150, tone: '#54407a' });
}

// ── two ways on which a sheet of paper flies from one place to the next and the new place opens round it ──
const quadOf = (cam, points) => points.map((p) => cam.put(p).slice(0, 2));
const boardQuad = (cam) => quadOf(cam, [[PAPER.x0, PAPER.y1, 0.036], [PAPER.x1, PAPER.y1, 0.036], [PAPER.x1, 1.1, 0.036], [PAPER.x0, 1.1, 0.036]]);
/** from, to = four corners each · a, b = the pictures on both sides · before, after = finished sheets without the flying one. The sheet turns over once on its way */
export function fly(ctx, u, { from, to, a, b, cropB, before, after }) {
  const go = q4(lin(0.02, 0.86, u));
  const squash = Math.max(0.03, Math.abs(Math.cos(Math.PI * go)));
  const flat = from.map((p, i) => [mix(p[0], to[i][0], go), mix(p[1], to[i][1], go) - 60 * Math.sin(Math.PI * go)]);
  const [left, right] = [[0, 3], [1, 2]].map(([i, j]) => [mix(flat[i][0], flat[j][0], 0.5), mix(flat[i][1], flat[j][1], 0.5)]);
  const card = flat.map((p, i) => { const c = i === 0 || i === 3 ? left : right; return [mix(c[0], p[0], squash), mix(c[1], p[1], squash)]; });
  ctx.drawImage(before, 0, 0);
  const wide = s2(lin(0.3, 0.95, u));
  if (wide > 0) through(ctx, swelling(flat, wide), after);
  form(ctx, card.map(([x, y]) => [x + 26 * Math.sin(Math.PI * go), y + 34 * Math.sin(Math.PI * go)]), rgba('#3a1e36', 0.4 * Math.sin(Math.PI * go)));
  if (go < 0.5) onQuad(ctx, a, card, { nu: 8, nv: 6 });
  else onQuad(ctx, b, card, { nu: 8, nv: 6, crop: cropB });
}
const listCrop = (picture) => [0, 0, picture.width, (picture.height * (PAPER.y1 - 1.1)) / PAPER.y1];
/** 4.49 ⇒ 4.50: your file folds up and is the list on the wall */
export const fileToList = ({ quad, page, scene }) => way(0.42, 1.2, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const picture = list(0, 0);
  fly(ctx, u, { from: quad(t, s), to: boardQuad(studyCam(t, m)), a: page(), b: picture, cropB: listCrop(picture), before: sheet(2, (c) => scene(c, t, s, { page: 0 })), after: sheet(3, (c) => studyScene(c, t, next, { board: false })) });
  return null;
});
/** 4.51 ⇒ 4.52: the fresh sheet flies up to the list */
export const freshToList = way(0.82, 0.92, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const z0 = -SHEET.d + outAt(t, when(s)) * (SHEET.d + 0.09);
  const from = quadOf(deviceCam(t, when(s)), [[-SHEET.w / 2, TRAY + 0.014, z0], [SHEET.w / 2, TRAY + 0.014, z0], [SHEET.w / 2, TRAY + 0.014, z0 + SHEET.d], [-SHEET.w / 2, TRAY + 0.014, z0 + SHEET.d]]);
  const picture = list(9, written(t, m));
  fly(ctx, u, { from, to: boardQuad(nearCam(t, m)), a: freshPicture(), b: picture, cropB: listCrop(picture), before: sheet(2, (c) => deviceScene(c, t, s, { paper: false })), after: sheet(3, (c) => resultsScene(c, t, next, { board: false })) });
  return null;
});
export { when as whenStudy };
