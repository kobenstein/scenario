// Rows 1.18 and 1.19: the printed lung grows out of the newspaper as a tree. Its leaves turn to bark from below, the bark is a staircase, and in the wall next to it the line finds a hollow spot.
import {
  art, blob, clamp, form, H, halo, lin, limb, memo, mix, osc, personF, plate, prng, q4, rgba, ring, s2, scaled, sh, soft, spring, trace, type, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { box, still } from './s1a_parts.mjs';
import { line, lit } from './line.mjs';
import { crowd, GOLD } from './look.mjs';
import { breakfast, firstPage, frontPage, LOBES, PAGE, printedLung } from './s1a_papers.mjs';

// ── the tree ──
const TREE = { x: 960, y: 410, k: 2.55 }; // where the middle of the lung lies, upside down
const CROWNS = LOBES.map((lobe) => lobe.map(([x, y]) => [TREE.x + x * TREE.k * 1.12, TREE.y - y * TREE.k]));
const land = () => art('1a lung hill', W + 120, H + 120, (c) => {
  c.drawImage(plate(W + 120, H + 120, (x, y) => clamp(0.2 + 0.5 * (y / 900) + 0.5 * Math.exp(-(((x - 420) / 620) ** 2) - (((y - 760) / 380) ** 2))), [[0, '#5c7a5a'], [0.35, '#9aa865'], [0.65, '#e3cf82'], [1, '#fff1bd']], { grain: 0.26, seed: 44 }), 0, 0);
  c.translate(60, 60);
  form(c, (q) => blob(q, [[-80, 800], [300, 770], [760, 812], [1200, 786], [2000, 820], [2000, 1200], [-80, 1200]]), '#8a9a5c', sh(200, 700, 700, 1000, '#f3dc94', 0.6));
  form(c, (q) => blob(q, [[-80, 1010], [420, 930], [960, 890], [1500, 930], [2000, 1020], [2000, 1200], [-80, 1200]]), '#55652f', sh(300, 860, 800, 1080, '#d9cf7a', 0.75), sh(2000, 1200, 1100, 960, '#26331f', 0.8));
}, 1);
/** Leaves: [x, y, size, turn, shade 0..2, share of the way up] */
const LEAVES = memo('1a leaves', () => {
  const random = prng(1818);
  const [probe] = [art('1a crowns', W, H, (c) => CROWNS.forEach((crown) => form(c, (q) => blob(q, crown), '#ffffff')), 0.25)];
  const data = probe.getContext('2d').getImageData(0, 0, probe.width, probe.height);
  const inside = (x, y) => data.data[(Math.floor((y / H) * probe.height) * probe.width + Math.floor((x / W) * probe.width)) * 4 + 3] > 100;
  const list = [];
  for (let i = 0; list.length < 300 && i < 9000; i++) {
    const [x, y] = [mix(480, 1440, random()), mix(40, 800, random())];
    if (!inside(x, y) || list.some(([a, b]) => Math.hypot(a - x, b - y) < 27)) continue;
    list.push([x, y, mix(62, 98, random()), random() * 6.28, Math.floor(random() * 3), clamp((780 - y) / 720)]);
  }
  return list.toSorted((a, b) => b[1] - a[1]);
});
const leaf = (i) => art(`1a leaf ${i}`, 120, 120, (c) => {
  c.translate(60, 60);
  const [base, light] = [['#6f8436', '#e6dd84'], ['#56702f', '#c9cf6c'], ['#86943e', '#f6e79a']][i];
  form(c, (q) => blob(q, [[-52, 8], [-24, -26], [16, -30], [54, -6, 1], [18, 26], [-24, 30]]), base, sh(-70, -40, 24, 10, light, 0.75), sh(60, 60, 0, 6, '#2c3d1e', 0.5));
  form(c, limb([[-46, 8], [6, -2], [46, -6]], [2.4, 2, 0.8], 14), rgba('#f4eaa6', 0.6));
}, 1);
const barkFlake = (i) => art(`1a flake ${i}`, 120, 120, (c) => {
  c.translate(60, 60);
  const [base, light] = [['#6b6a6c', '#cfc8b8'], ['#575860', '#aeb0b2'], ['#7d7872', '#e0d5bf']][i];
  form(c, [[-50, 12], [-38, -22], [-6, -34], [34, -28], [52, 2], [30, 30], [-14, 34]], base, sh(-70, -50, 10, 6, light, 0.8), sh(60, 60, 0, 6, '#2b2c35', 0.7));
  for (const y of [-10, 8, 20]) form(c, limb([[-34, y + 4], [0, y - 3], [34, y + 2]], [1, 3, 1], 10), 'rgba(34,34,44,0.6)');
}, 1);
const trunk = (c, hard) => {
  const wood = [sh(700, 700, 960, 720, '#e9cf8c', 0.7), sh(1160, 760, 960, 720, '#2e2a22', 0.8)];
  const { x, y, k } = TREE;
  form(c, limb([[x, 1010], [x - 4, 880], [x, y + 160 * k * 0.9], [x, y + 60 * k]], [92, 58, 46, 38], 40), hard ? '#6b6764' : '#6d5b3e', ...wood);
  for (const side of [-1, 1]) for (const [pts, r] of [[[[0, 66], [30, 44], [70, -6], [96, -66]], [32, 25, 14, 4]], [[[40, 32], [56, -20], [50, -76]], [17, 11, 3]], [[[62, 8], [100, 10], [128, -14]], [14, 9, 3]]]) form(c, limb(pts.map(([px, py]) => [x + side * px * k * 1.12, y + py * k]), r, 36), hard ? '#6b6764' : '#6d5b3e', ...wood);
};
const trunkArt = (hard) => art(`1a trunk ${hard}`, W, H + 60, (c) => trunk(c, hard), 1);
const branch = () => soft('1a near branch', 700, 460, (c) => {
  form(c, limb([[710, 20], [470, 90], [250, 210], [120, 260]], [22, 16, 9, 3], 40), '#3c3a22');
  const random = prng(5);
  for (let i = 0; i < 24; i++) { const u = random(); const [x, y, a] = [mix(700, 120, u), mix(20, 260, u ** 0.9), random() * 6.3]; form(c, (q) => blob(q, [[x, y], [x + 40 * Math.cos(a - 0.4), y + 40 * Math.sin(a - 0.4)], [x + 86 * Math.cos(a), y + 86 * Math.sin(a), 1], [x + 40 * Math.cos(a + 0.4), y + 40 * Math.sin(a + 0.4)]]), random() > 0.5 ? '#46552a' : '#33421f', sh(x - 80, y + 60, x + 20, y, '#d9c86c', 0.5)); }
}, 8);
/** when = { start, slowly: bark begins, scars: it is done, flight, much, end } */
const hardAt = (t, { slowly, scars }) => mix(-0.12, 1.12, s2(lin(slowly - 0.2, scars + 0.75, t)));
export function lungTree(ctx, t, when, { bg = true, leaves = 1 } = {}) {
  const front = hardAt(t, when);
  const stiff = clamp(front);
  if (bg) {
    ctx.drawImage(land(), -60 + osc(t, 4), -60);
    halo(ctx, 400, 760, 700, '#fff0b8', 0.6 * (1 - 0.4 * stiff));
    // the shadow of the tree runs towards us
    form(ctx, (c) => blob(c, [[900, 985], [1030, 985], [1330, 1110], [1560, 1200], [1080, 1200], [980, 1100]]), 'rgba(30,38,22,0.5)');
    if (stiff > 0) form(ctx, box(-60, -60, W + 120, H + 120), rgba('#6d6c74', Math.round(stiff * 0.34 * 60) / 60));
  }
  const breath = Math.sin((t - when.start) * 2.5);
  ctx.save();
  ctx.drawImage(trunkArt(0), 0, 0, W, H + 60);
  if (stiff > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, mix(1080, 100, stiff), W, H); ctx.clip(); ctx.drawImage(trunkArt(1), 0, 0, W, H + 60); ctx.restore(); }
  for (const [x, y, size, turn, shade, up] of LEAVES) {
    const gone = s2(lin(up - 0.05, up + 0.1, front));
    const free = 1 - s2(clamp((front - up) * 3 + 0.2)) * 0.85; // what is still above the bark moves, less and less
    const side = x < TREE.x ? -1 : 1;
    const swell = 0.06 * breath * free * (1 - 0.45 * stiff);
    const px = x + (x - TREE.x) * swell + 5 * free * Math.sin(t * 2.1 + x * 0.01 + y * 0.013);
    const py = y + (y - 560) * swell * 0.9 + 4 * free * Math.sin(t * 1.7 + x * 0.02);
    const k = (size / 100) * leaves;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(turn * (1 - gone) + gone * (0.2 * side) + 0.12 * free * Math.sin(t * 2.6 + turn * 3));
    if (gone < 1) { ctx.save(); ctx.scale(k * (1 - gone), k); ctx.drawImage(leaf(shade), -60, -60, 120, 120); ctx.restore(); }
    if (gone > 0) { ctx.scale(k * gone * 1.02, k * 1.02); ctx.drawImage(barkFlake(shade), -60, -60, 120, 120); }
    ctx.restore();
  }
  ctx.restore();
  if (bg) ctx.drawImage(branch(), 1290 + osc(t, 9), -70 + osc(t, 6, 2), 700, 460);
}

/** 1.17 ⇒ 1.18: the first newspaper falls over towards us. Upside down the lung is a tree, and the paper is its sky */
export function pageToTree(ctx, u, { before, after, t }, was, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  breakfast(ctx, t, was, { first: false });
  const { x, y, k } = firstPage(t, was);
  const v = q4(lin(0, 0.94, u));
  const fall = Math.cos(Math.PI * s2(lin(0, 0.62, u))); // 1 upright … −1 fallen over
  const big = mix(k, TREE.k / 0.86, v);
  const [ax, ay] = [mix(x, TREE.x - PAGE.lung[0] * big, v), mix(y, TREE.y + PAGE.lung[1] * (TREE.k / 0.86), v)];
  const spread = mix(1, 2.4, s2(lin(0.45, 1, u)));
  const corner = ([px, py]) => [ax + px * big * spread - (spread - 1) * 300, ay + py * big * fall * spread + (spread - 1) * -260];
  const page = [[-280, 0], [280, 0], [280, -700], [-280, -700]].map(corner);
  form(ctx, page.map(([px, py]) => [px + 40, py + 46]), rgba('#14201e', 0.4 * (1 - v)));
  form(ctx, page, '#ece7d8');
  ctx.save();
  ctx.beginPath();
  trace(ctx, page);
  ctx.clip();
  ctx.save();
  ctx.translate(ax, ay);
  ctx.scale(big, big * fall);
  ctx.drawImage(frontPage(), -PAGE.w / 2 - 10, -PAGE.h - 10, PAGE.w + 20, PAGE.h + 20);
  ctx.restore();
  const alive = s2(lin(0.5, 0.95, u));
  if (alive > 0) {
    ctx.globalAlpha *= alive;
    ctx.drawImage(land(), -60 + osc(t, 4), -60);
    halo(ctx, 400, 760, 700, '#fff0b8', 0.6);
    form(ctx, (c) => blob(c, [[900, 985], [1030, 985], [1330, 1110], [1560, 1200], [1080, 1200], [980, 1100]]), 'rgba(30,38,22,0.5)');
  }
  ctx.restore();
  if (u > 0.5) { // print turns to leaves
    ctx.save();
    ctx.globalAlpha *= 1 - alive;
    scaled(ctx, ax + PAGE.lung[0] * big, ay + PAGE.lung[1] * big * fall, 1, (c) => { c.scale(big * 0.86, big * 0.86 * fall); printedLung(c); });
    ctx.restore();
    ctx.save();
    ctx.globalAlpha *= s2(lin(0.5, 0.72, u));
    lungTree(ctx, t, when, { bg: false, leaves: Math.max(0.05, spring(lin(0.5, 1, u) * 0.9, 1.4, 5)) });
    ctx.restore();
    ctx.drawImage(branch(), 1290 + osc(t, 9), -70 - 420 * (1 - s2(lin(0.6, 1, u))) + osc(t, 6, 2), 700, 460);
  }
}

// ── the stairs ──
const STEPS = 11;
const stepAt = (i) => { const f = 0.875 ** i; return { y: 1010 - 1010 * (1 - f) * 0.92, half: 1010 * f, x: 900 + 130 * (1 - f), high: 126 * f }; };
const relief = (seed) => plate(1200, 220, (x, y) => {
  const a = Math.sin(x * 0.033 + 2.4 * Math.sin(x * 0.007 + seed) + 0.5 * Math.sin(y * 0.03));
  const b = Math.sin(x * 0.085 + y * 0.02 + 3 * Math.sin(x * 0.013 + seed * 2));
  return clamp(0.42 + 0.3 * a * Math.abs(a) + 0.17 * b - 0.22 * (y / 220));
}, [[0, '#2f2d38'], [0.4, '#5f5c62'], [0.72, '#928a80'], [1, '#d9cbb0']], { grain: 0.3, step: 4, seed });
const stairsArt = () => art('1a bark stairs', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  form(c, box(-60, -60, W + 120, H + 120), '#6f6a74', sh(420, -200, 700, 900, '#e3d2ae', 0.75), sh(-60, H, 500, 500, '#2c2a38', 0.7), sh(W, H, 1300, 300, '#35323f', 0.7));
  // the door at the top, far away, with light behind it
  const top = stepAt(STEPS);
  form(c, box(top.x - 120, top.y - 236, 240, 240), '#4b434a');
  form(c, box(top.x - 104, top.y - 222, 208, 226), '#fff0c4', sh(top.x, top.y + 60, top.x, top.y - 160, '#f3c77c', 0.6));
  for (let i = STEPS; i >= 0; i--) {
    const [a, b] = [stepAt(i), stepAt(i + 1)];
    form(c, [[a.x - a.half, a.y - a.high], [a.x + a.half, a.y - a.high], [b.x + b.half, b.y], [b.x - b.half, b.y]], '#a89c8c', sh(b.x, b.y - 30, a.x, a.y - a.high + 20, '#f6e6c0', 0.7)); // tread
    c.save();
    c.beginPath();
    c.rect(a.x - a.half, a.y - a.high, 2 * a.half, a.high + 2);
    c.clip();
    c.drawImage(memo(`1a relief ${i % 4}`, () => relief(3 + (i % 4) * 5)), a.x - a.half, a.y - a.high, 2 * a.half, a.high + 2);
    form(c, box(a.x - a.half, a.y - a.high, 2 * a.half, a.high + 2), null, sh(0, a.y + 8, 0, a.y - a.high * 0.7, '#1d1b28', 0.6));
    c.restore();
    form(c, limb([[a.x - a.half, a.y - a.high], [a.x, a.y - a.high + 3], [a.x + a.half, a.y - a.high]], [5, 6, 5], 20), '#efe0bd');
  }
  // light from the door runs down the steps
  c.save();
  c.globalCompositeOperation = 'screen';
  form(c, [[top.x - 104, top.y], [top.x + 104, top.y], [1500, H + 60], [330, H + 60]], null, sh(top.x, top.y, 920, 980, '#f0c98a', 0.42, 1.1));
  c.restore();
  // the rail on the left, held by bars
  const rail = [[-60, 420], [300, 270], [620, 150], [820, 76]];
  for (let i = 0; i < 9; i++) { const u = i / 9; const { x, y, half } = stepAt(i); form(c, limb([[x - half * 0.94, y - 40 * (1 - u)], [x - half * 0.94 + 4, y - 560 * 0.875 ** i]], [9 * (1 - u * 0.7), 8 * (1 - u * 0.7)], 8), '#463f48', sh(x, 0, x - half * 0.94, 0, '#d9c39a', 0.5)); }
  form(c, limb(rail, [27, 20, 12, 7], 60), '#5b4a42', sh(500, 60, 440, 260, '#f3d59a', 0.7));
}, 1);
const SITS = 21;
export function stairs(ctx, t, when, { person = true } = {}) {
  ctx.drawImage(stairsArt(), -60, -60);
  halo(ctx, stepAt(STEPS).x, stepAt(STEPS).y - 110, 420, '#ffe2a4', 0.5);
  if (!person) return;
  const { look, hair } = crowd(SITS);
  const heave = Math.sin((t - when.flight) * 6.2);
  halo(ctx, stepAt(STEPS).x, stepAt(STEPS).y - 60, 1150, '#ffdf9e', 0.13 + 0.11 * heave, { grain: 0 }); // the door up there swims before the eyes, in the beat of the breath
  const third = stepAt(2);
  const h = 560;
  form(ctx, (c) => blob(c, [[third.x - 116, third.y - 20], [third.x + 124, third.y - 20], [third.x + 190, 940], [third.x + 220, H + 60], [third.x - 200, H + 60], [third.x - 170, 930]]), 'rgba(24,20,34,0.5)');
  ctx.save();
  ctx.translate(third.x, third.y + 74);
  ctx.scale(1 + 0.012 * heave, 1 + 0.024 * heave);
  personF(ctx, 0, 0, h, { look, hair, t: t * 2.4, sit: 1, nod: -0.55 + 0.22 * heave, turn: 0.16, l: 0.85, r: 0.55, shade: 0.7, arms: 'down', lean: -6 });
  ctx.restore();
  // short breath
  const puff = clamp((heave + 0.2) * 0.8);
  const u = (((t - when.flight) * 6.2) / 6.2832) % 1;
  if (puff > 0) for (let i = 0; i < 3; i++) halo(ctx, third.x + 46 + 60 * u + i * 26, third.y - 268 - 24 * u - i * 10, 26 + 20 * u + 8 * i, '#fff3d8', 0.4 * puff * (1 - u), { grain: 0.5 });
}
/** Inside of row 1.18: the ridges of the bark fold out into steps, from below upwards */
export function treeThenStairs(ctx, t, when) {
  const u = lin(when.flight - 0.55, when.flight + 0.4, t);
  if (u >= 1) { stairs(ctx, t, when); return; }
  if (u <= 0) { lungTree(ctx, t, when); return; }
  const near = 1 + 1.9 * u ** 2;
  ctx.save();
  ctx.translate(960, 940);
  ctx.scale(near, near);
  ctx.translate(-960, -940);
  lungTree(ctx, t, when);
  ctx.restore();
  const picture = still(1, (c) => stairs(c, t, when));
  const fold = 14;
  for (let i = 0; i < fold; i++) {
    const own = q4(lin(0.06 + 0.045 * i, 0.42 + 0.045 * i, u));
    if (own <= 0) continue;
    const [low, high] = [H + 4 - (i * (H + 4)) / fold, H + 4 - ((i + 1) * (H + 4)) / fold];
    const now = mix(low - 6, high, own);
    ctx.drawImage(picture, 0, (high / H) * picture.height, picture.width, ((low - high) / H) * picture.height, 0, now, W, low - now + 1);
    if (own < 1) form(ctx, limb([[-20, now], [960, now - 6], [W + 20, now]], [6, 9, 6], 12), rgba('#efe0bd', 1 - own));
  }
}

// ── the wall of bark ──
const ridge = (x, y) => {
  const u = x * 0.0052 + y * 0.0016 + 0.55 * Math.sin(y * 0.0043 + x * 0.0011) + 0.2 * Math.sin(y * 0.013 + x * 0.004);
  const v = y * 0.0046 + 0.7 * Math.sin(x * 0.0062) + 0.25 * Math.sin(x * 0.019 + y * 0.006);
  return Math.abs(Math.sin(u * 3.1)) ** 0.55 + 0.42 * Math.abs(Math.sin(v * 3.1 + 1.6 * Math.floor(u * 3.1 / Math.PI))) ** 0.5 + 0.05 * Math.sin(x * 0.021 + 2.6 * Math.sin(y * 0.017 + x * 0.004)) + 0.03 * Math.sin(y * 0.037 + 3 * Math.sin(x * 0.011));
};
const wall = () => memo('1a bark wall', () => plate(W + 120, H + 120, (x, y) => {
  const slope = ridge(x + 9, y + 9) - ridge(x - 9, y - 9);
  const deep = ridge(x, y);
  return clamp(0.36 + 0.95 * slope + 0.16 * (deep - 0.9) + 0.2 * Math.exp(-Math.hypot(x - 300, y - 60) / 900) - 0.16 * (x / W) * (y / H));
}, [[0, '#14161f'], [0.25, '#343a4a'], [0.5, '#5f6570'], [0.74, '#a48a62'], [1, '#f3d79c']], { grain: 0.3, step: 3, seed: 6 }));
const CRACK = [[1096, 330], [1084, 392], [1112, 446], [1094, 506], [1122, 566], [1104, 628], [1130, 690], [1116, 748]];
/** The crack from the upper to the lower edge of the picture, for the way out */
export const crackLine = () => [[1090, -80], [1102, 180], ...CRACK, [1096, 900], [1112, H + 80]];
const GLOVE = { skin: ['#5fa7a4', '#dff7e6', '#1f4f5c'], coat: ['#dfe6e0', '#ffffff', '#7c8f94'] };
const capsuleHand = () => art('1a capsule hand', 1100, 1000, (c) => {
  c.save(); // the capsule sticks out between thumb and finger, towards the crack
  c.translate(296, 704);
  c.rotate(-0.12);
  form(c, (p) => p.roundRect(-128, -42, 256, 84, 42), '#7a55b8', sh(0, 66, 0, -10, '#3a2468', 0.7), sh(0, -56, 0, -20, '#d9c2ff', 0.8));
  form(c, (p) => p.roundRect(-128, -42, 134, 84, [42, 0, 0, 42]), '#f2ead8', sh(0, 66, 0, -10, '#9b8f9c', 0.6), sh(-150, 0, -90, 0, '#ffe79a', 0.9));
  form(c, limb([[-100, -24], [-60, -29], [90, -29]], [3, 6, 3], 16), '#ffffff');
  c.restore();
  hand(c, 640, 560, 760, { look: GLOVE, plain: true, sleeve: false, girth: 1.05, pose: POSE.fine, yaw: 100, pitch: 0.6, roll: -62, elbow: [1640, 1260], l: 0.9, r: 0.15, top: 0.7, shade: 0.8 });
}, 1);
/** The line on the wall: the seconds at which it knocks, the places, and where it is now */
export function lineOnWall(t, when) {
  const knocks = [when.found - 0.28, when.found + 0.06, when.weak - 0.04];
  const spots = [420, 760, 1106];
  const x = t < knocks[1] - 0.16 ? spots[0] : t < knocks[2] - 0.2 ? mix(spots[0], spots[1], q4(lin(knocks[1] - 0.16, knocks[1] - 0.02, t))) : mix(spots[1], spots[2], q4(lin(knocks[2] - 0.2, knocks[2] - 0.02, t)));
  return { knocks, spots, x };
}
/** when = { found, weak, spot, drug, aimed, there, phases: [3], testing } */
export function barkWall(ctx, t, when) {
  ctx.drawImage(wall(), -60, -60);
  // the line knocks: dull, dull, hollow
  const { knocks, spots, x } = lineOnWall(t, when);
  const last = knocks.reduce((best, k) => (t >= k ? k : best), knocks[0] - 1);
  const hit = Math.max(0, 1 - (t - last) / 0.18);
  const glow = s2(lin(when.weak, when.weak + 0.7, t));
  const rest = 1 - lin(when.aimed, when.aimed + 0.5, t);
  if (rest > 0) {
    lit(ctx, [x, 150], [x, 930], { reach: 190, strength: 0.6 * rest });
    line(ctx, Array.from({ length: 41 }, (_, i) => [x + 13 * hit * Math.sin(i * 0.078 * Math.PI) + (last === knocks[2] ? 1 : 0.3) * 9 * ring(t - last, 9, 7) * Math.sin(i * 0.24), 120 + i * 21]), { t, w: 5, a: rest });
  }
  spots.forEach((sx, i) => { // a knock throws a ring, the hollow one goes on ringing
    const age = t - knocks[i];
    if (age < 0 || age > (i === 2 ? 1.3 : 0.4)) return;
    for (let k = 0; k < (i === 2 ? 3 : 1); k++) {
      const u = clamp((age - k * 0.16) / (i === 2 ? 0.95 : 0.4));
      if (u <= 0 || u >= 1) continue;
      ctx.lineWidth = 5 * (1 - u) + 1;
      ctx.strokeStyle = rgba(i === 2 ? '#ffe79a' : '#97eaff', 0.7 * (1 - u));
      ctx.beginPath();
      ctx.ellipse(sx, 540, 30 + (i === 2 ? 420 : 90) * u, 44 + (i === 2 ? 520 : 130) * u, 0.05, 0, 6.29);
      ctx.stroke();
    }
  });
  if (glow > 0) {
    const alive = 0.78 + 0.22 * Math.sin((t - when.weak) * 5.4); // it beats like something alive behind the wall
    halo(ctx, 1106, 540, 1000, GOLD.base, 0.2 * glow * (1 - 0.6 * Math.cos((t - when.weak) * 5.4)), { grain: 0 });
    halo(ctx, 1106, 540, 520, GOLD.base, 0.5 * glow * alive, { flat: 1.25 });
    halo(ctx, 1106, 540, 230, GOLD.light, 0.5 * glow * alive, { flat: 1.6 });
    const open = CRACK.map(([px, py], i) => [mix(1106, px, 1), mix(540, py, glow), 1.5 + 6 * glow * Math.sin((Math.PI * (i + 0.4)) / 8)]);
    form(ctx, limb(open.map(([px, py]) => [px, py]), open.map(([, , r]) => r * 2.1), 60), GOLD.base);
    form(ctx, limb(open.map(([px, py]) => [px, py]), open.map(([, , r]) => r), 60), GOLD.core);
    for (const pts of [[CRACK[2], [1160, 470], [1184, 520]], [CRACK[4], [1066, 592], [1040, 640]]]) form(ctx, limb(pts.map(([px, py]) => [px, mix(540, py, glow)]), [5 * glow, 3 * glow, 1], 20), GOLD.light);
  }
  // WEAK SPOT
  const style = { size: 132 };
  [['WEAK', when.weak, 500], ['SPOT', when.spot, 628]].forEach(([text, said, y]) => {
    const u = q4(lin(said - 0.1, said + 0.32, t));
    if (u <= 0) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(560, y - 106, 480, 128);
    ctx.clip();
    type(ctx, text, 1004, y + 4 + 130 * (1 - u), { ...style, align: 'right', color: '#10121c', a: 0.7 });
    type(ctx, text, 1000, y + 130 * (1 - u), { ...style, align: 'right', color: GOLD.light });
    ctx.restore();
  });
  // the hand with the capsule comes from the right
  const come = q4(lin(when.drug - 0.15, when.there + 0.05, t));
  if (come > 0) {
    const [hx, hy] = [mix(2050, 962, come) + osc(t, 3), mix(480, -62, come) + osc(t, 3, 2)];
    form(ctx, (c) => c.ellipse(hx + 560, hy + 800, 330, 70, 0.5, 0, 6.29), rgba('#0c0f18', 0.4 * come));
    ctx.drawImage(capsuleHand(), hx, hy, 1100, 1000);
  }
  // three stations click in along the upper edge
  const places = [430, 960, 1490];
  const y = 150;
  const bar = q4(lin(when.phases[0] - 0.35, when.phases[2], t));
  if (bar > 0) form(ctx, limb([[places[0], y], [mix(places[0], places[2], bar), y]], [5, 5], 6), '#e9ddc0', sh(0, y + 14, 0, y, '#4b4a55', 0.6));
  places.forEach((px, i) => {
    const said = when.phases[i];
    const u = spring(t - said + 0.05, 3, 9);
    if (u <= 0.02) return;
    const label = `PHASE ${i + 1}`;
    const s = { size: 50, font: 'sans', weight: 700, sp: 3 };
    const w = widthOf(ctx, label, s) + 76;
    ctx.save();
    ctx.translate(px, y - 60 * (1 - u));
    ctx.globalAlpha *= clamp(u * 2);
    form(ctx, (c) => c.roundRect(-w / 2 + 8, -38, w, 92, 14), 'rgba(10,12,20,0.5)');
    form(ctx, (c) => c.roundRect(-w / 2, -48, w, 92, 14), i === 2 ? '#f0e6cc' : '#8fb7a8', sh(-w / 2 - 20, -60, w * 0.2, 30, i === 2 ? '#ffffff' : '#e3f6e4', 0.6), sh(0, 60, 0, 6, i === 2 ? '#b59a72' : '#3f6a68', 0.5));
    type(ctx, label, 1, 17, { ...s, align: 'center', color: '#1b2230' });
    ctx.restore();
  });
  const u = q4(lin(when.testing - 0.08, when.testing + 0.35, t));
  if (u > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(1200, 204, 600, 62);
    ctx.clip();
    type(ctx, 'STILL BEING TESTED', places[2], 248 - 60 * (1 - u), { size: 40, font: 'sans', weight: 700, sp: 2.5, align: 'center', color: '#fff3cf' });
    ctx.restore();
  }
}
/** 1.18 ⇒ 1.19: the camera leaves the step and goes along to the wall beside it */
export function toTheWall(ctx, u, { before, after }) {
  const v = q4(u);
  const seam = W * (1 - v);
  ctx.save();
  ctx.translate(-W * 0.98 * v, 0);
  before(ctx);
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  const edge = Array.from({ length: 28 }, (_, i) => [seam + 14 * Math.sin(i * 0.9) + 8 * Math.sin(i * 2.3), -40 + i * 43]);
  trace(ctx, [...edge, [W + 80, H + 60], [W + 80, -60]]);
  ctx.clip();
  ctx.translate(W * (1 - v) * 0.55, 0);
  after(ctx);
  ctx.restore();
  if (v < 0.99) {
    form(ctx, [...edge, ...edge.toReversed().map(([x, y]) => [x - 90, y])], null, sh(seam + 6, 0, seam - 90, 0, '#0e0f18', 0.6));
    form(ctx, limb(edge, [5, 7, 5], 50), '#e8cf9a');
  }
}
