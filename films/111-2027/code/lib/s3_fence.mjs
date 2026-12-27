// 3.47 and 3.48 · The sheet from Delaware has folded itself into a house, right beside yours. Its owner is a machine, and it writes you a letter that does not end.
import {
  art, bk, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, personS, plate, prng, rgba, s2, scaled, sh, W, withUnit,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { PANE, smallHouse } from './home.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { delaware, delawarePlan, lastSheet, onScreen, SHEET } from './s3_delaware.mjs';
import { clipped, type } from './s3_teile.mjs';
import { crown } from './trees.mjs';

// ── the place: your garden, and behind the fence the one next door ──
const HORIZON = 468;
const F = 1250;
const see = eye({ at: [0, 1.75, -2], f: F, cy: HORIZON });
const FENCE = { z: 6, high: 1.12, right: 1392 };
/** The house next door and yours: on the ground under the middle, px per metre */
export const NEXT = { x: 640, y: 618, k: 84 };
const MINE = { x: 1752, y: 742, k: 128 };
const GATE = { x: 640, w: 236 };
/** Where you stand, and how big */
export const YOU = { x: 1652, y: 962, h: 486 };

/** When what happens in 3.47 and 3.48 */
export function fencePlan(s) {
  const a = s.r('3.47');
  const b = s.r('3.48');
  return { a, own: s.T.G('own', 0, a), house: s.T.G('house', 0, a), door: s.T.G('door', 0, a), b, sue: s.T.G('sue', 0, b), fence: s.T.G('fence', 0, b), end: s.r('3.49') };
}

// ── your house in summer ──
/** Your house without snow, for the garden pictures. Everything as in smallHouse() of home.mjs, tiles and flowers lie where the snow was. lit 0..1 = evening light on the roof from the left */
export function summerHouse(ctx, x, y, k, t, { inside, glow = 1, gold = 0, tiles = ['#5a4aa8', '#a9a0ea', '#2a2170'] } = {}) {
  smallHouse(ctx, x, y, k, t, { inside: inside ?? ((c) => warmRoom(c)), glow, gold });
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.roundRect(1.38, -6.98, 1.04, 0.52, 0.06), '#4d3f8c', sh(2.5, 0, 1.6, 0, '#241c5c', 0.85), sh(0, -7.05, 0, -6.8, '#a99be8', 0.7));
    const roof = (q) => { q.moveTo(-4.16, -1.98); q.lineTo(-4.08, -2.72); q.lineTo(0, -6.86); q.lineTo(4.08, -2.72); q.lineTo(4.16, -1.98); q.lineTo(3.78, -2.06); q.lineTo(0, -5.92); q.lineTo(-3.78, -2.06); q.closePath(); };
    form(c, roof, tiles[0], sh(4.4, -2, 0.2, -5.4, tiles[2], 0.9), sh(-4.6, -3.4, -2.2, -3.4, tiles[1], 0.75));
    for (let i = 1; i < 9; i++) { // rows of tiles, on both slopes
      const u = i / 9;
      for (const side of [-1, 1]) form(c, limb([[side * mix(0.02, 4.08, u), mix(-6.8, -2.7, u)], [side * mix(0.02, 3.8, u), mix(-5.98, -2.04, u)]], [0.025, 0.025], 3), rgba(tiles[2], 0.75));
    }
    form(c, limb([[-3.8, -1.98], [0, -5.84], [3.8, -1.98]], [0.06, 0.06, 0.06], 9), tiles[2]);
    // the door without its wreath, with a small round pane instead
    form(c, (q) => { q.moveTo(-2.36, 0.05); q.lineTo(-2.36, -1.68); q.arc(-1.95, -1.68, 0.41, Math.PI, 2 * Math.PI); q.lineTo(-1.54, 0.05); }, '#7a2f4e', sh(-1.5, 0, -2.1, 0, '#3a1436', 0.8));
    form(c, circlePts(-1.95, -1.5, 0.19, 24), '#4a1c3e');
    form(c, circlePts(-1.95, -1.5, 0.15, 24), '#ffc877', sh(-1.95, -1.3, -1.95, -1.6, '#d9793f', 0.8));
    form(c, circlePts(-1.66, -0.86, 0.045, 12), P.g2);
    // the flower box under the window
    const low = PANE.y + PANE.h / 2;
    const random = prng(471);
    form(c, (q) => q.roundRect(-1.42, low + 0.0, 2.84, 0.34, 0.05), '#6d4668', sh(1.6, 0, -0.4, 0, '#2f1c48', 0.8), sh(0, low - 0.05, 0, low + 0.1, '#e2a08a', 0.7));
    for (let i = 0; i < 26; i++) form(c, circlePts(-1.36 + 2.72 * random(), low - 0.02 - 0.16 * random(), 0.1 + 0.05 * random(), 12), ['#2f7a6a', '#1d5a58', '#4c9c7c'][i % 3]);
    for (let i = 0; i < 15; i++) form(c, circlePts(-1.32 + 2.64 * random(), low - 0.1 - 0.16 * random(), 0.055 + 0.02 * random(), 10), ['#ffd6de', '#ff9fb4', '#fff2e4'][i % 3]);
  });
}
/** Lamp light behind a curtain */
const warmRoom = (c) => {
  form(c, (q) => q.rect(-1.2, -0.7, 2.4, 1.4), '#ffce82', sh(0, 0.9, 0, -0.4, '#ec8f4e', 0.85));
  halo(c, 0.25, -0.3, 0.9, '#fff3c8', 0.9, { grain: 0 });
  for (const side of [-1, 1]) form(c, [[side * 1.2, -0.7], [side * 0.66, -0.7], [side * 0.78, 0], [side * 0.7, 0.7], [side * 1.2, 0.7]], '#f3b0a0', sh(side * 1.2, 0, side * 0.7, 0, '#a85a72', 0.7));
};

// ── the house of paper ──
const FRONT = [[-3.2, 0.3], [-3.2, -3], [0, -6.2], [3.2, -3], [3.2, 0.3]];
const PAPER = { base: '#efe6da', shade: '#a99bcb', back: '#d9cde0', ink: '#2a2a86' };
const stitched = (c, points, width = 0.045) => {
  c.save();
  c.setLineDash([0.2, 0.12]);
  c.lineCap = 'round';
  c.lineWidth = width;
  c.strokeStyle = PAPER.ink;
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
  c.restore();
};
/** The house next door: a folded sheet with dashed lines. on 0..1 = the light in its windows, lines 0..1 = its drawing, side 0..1 = how deep it has unfolded */
export function paperHouse(ctx, x, y, k, t, { on = 1, lines = 1, side = 1 } = {}) {
  scaled(ctx, x, y, k, (c) => {
    if (side > 0) { // it is as deep as a carton
      const d = 0.62 * side;
      form(c, [[3.2, 0.3], [3.2, -3], [0, -6.2], [d * 0.9, -6.2 - d * 0.3], [3.2 + d, -3 - d * 0.36], [3.2 + d, 0.18]], '#8f80bb', sh(3.2 + d, 0, 3.1, 0, '#5a4a94', 0.8));
      // the chimney grows out of the roof with it
      const [top, left, right] = [mix(-4.7, -6.5, side), mix(-4.84, -5.2, side), mix(-4.18, -4.6, side)];
      form(c, [[2.02, right], [2.02, top], [1.36, top], [1.36, left]], PAPER.back, sh(2.1, 0, 1.5, 0, '#8a7ab8', 0.8));
      form(c, [[2.02, right], [2.02, top], [2.02 + 0.22 * side, top - 0.06 * side], [2.02 + 0.22 * side, right + 0.1 * side]], '#8f80bb');
      if (lines > 0) stitched(c, [[1.42, left - 0.1], [1.42, top + 0.06], [1.98, top + 0.06]], 0.035);
    }
    form(c, FRONT, PAPER.base, sh(-3.8, 0.4, 0.4, -2, PAPER.shade, 0.75), sh(0, 0.9, 0, -2.6, PAPER.shade, 0.6), sh(3.6, 0, 2, 0, '#ffffff', 0.7));
    flaps(c, 1);
    if (on > 0) clipped(c, FRONT, (q) => { form(q, FRONT, null, orb(0, PANE.y, 2.5, '#5fcbea', 0.75 * on), orb(1.75, -1.25, 1.5, '#5fcbea', 0.7 * on), orb(-1.93, -1.52, 1.0, '#5fcbea', 0.6 * on)); });
    if (lines > 0) {
      c.save();
      c.globalAlpha *= lines;
      stitched(c, [[-3.02, 0.2], [-3.02, -2.94], [0, -5.96], [3.02, -2.94], [3.02, 0.2]]);
      stitched(c, [[-2.42, 0.1], [-2.42, -1.7], [-2.32, -2.0], [-2.12, -2.2], [-1.88, -2.24], [-1.64, -2.12], [-1.48, -1.86], [-1.44, -1.6], [-1.44, 0.1]]);
      form(c, circlePts(-1.66, -0.86, 0.05, 10), PAPER.ink);
      c.restore();
    }
    // the windows
    const frame = Math.round(on * 16) / 16;
    if (on > 0) {
      const { w, h } = PANE;
      halo(c, PANE.x, PANE.y, 3.4, P.c1, 0.5 * on, { grain: k > 100 ? 0.4 : 0 });
      form(c, (q) => q.rect(-w / 2, PANE.y - h / 2, w, h), mixHex(PAPER.back, '#123a86', frame), sh(0, PANE.y + h, 0, PANE.y - h / 2, mixHex(PAPER.back, '#0b1c56', frame), 0.8));
      clipped(c, (q) => q.rect(-w / 2, PANE.y - h / 2, w, h), (q) => {
        halo(q, 0, PANE.y, 1.3, P.c1, 0.75 * on, { grain: 0 });
        turbine(q, 0, PANE.y, 0.56 * Math.max(0.02, on), { turn: spin(t, 550, 5, 1), blur: 0.4, lit: on, glow: 0.3 });
      });
      form(c, circlePts(1.75, -1.25, 0.46, 30), mixHex(PAPER.back, '#7fdcff', frame), sh(1.75, -0.7, 1.75, -1.6, mixHex(PAPER.back, '#1f86c8', frame), 0.8));
      form(c, (q) => { q.rect(1.725, -1.71, 0.05, 0.92); q.rect(1.29, -1.275, 0.92, 0.05); }, rgba(PAPER.ink, 0.9 * on));
      halo(c, 1.75, -1.25, 1.3, P.c1, 0.6 * on, { grain: 0 });
      form(c, circlePts(-1.93, -1.52, 0.2, 20), mixHex(PAPER.back, '#7fdcff', frame));
      halo(c, -1.93, -1.52, 0.8, P.c1, 0.5 * on, { grain: 0 });
    }
    if (lines > 0) {
      c.save();
      c.globalAlpha *= lines;
      stitched(c, [[-1.16, PANE.y - 0.68], [1.16, PANE.y - 0.68], [1.16, PANE.y + 0.68], [-1.16, PANE.y + 0.68], [-1.16, PANE.y - 0.68]]);
      stitched(c, circlePts(1.75, -1.25, 0.53, 30).concat([[2.28, -1.25]]));
      c.restore();
    }
  });
}
/** The two corners that are folded down into the gable. u 0..1 = how far */
function flaps(c, u) {
  const angle = Math.PI * u;
  for (const side of [-1, 1]) {
    const tip = [side * (1.6 + 1.6 * Math.cos(angle)), -4.6 - 1.6 * Math.cos(angle)];
    const seen = Math.cos(angle) > 0;
    const colour = seen ? PAPER.base : PAPER.back;
    form(c, [[0, -6.2], [side * 3.2, -3], tip], colour, side < 0 ? sh(-2.6, -3, -0.6, -4.4, '#a090c4', seen ? 0.4 : 0.75) : sh(-0.4, -3, 1.4, -4.2, '#a090c4', seen ? 0.2 : 0.6), !seen && sh(tip[0], tip[1] + 0.2, tip[0] + side * 0.6, tip[1] - 0.5, '#ffffff', 0.6));
    if (!seen) form(c, limb([[0, -6.2], tip, [side * 3.2, -3]], [0.02, 0.025, 0.02], 8), rgba('#7a6aa8', 0.8));
  }
}

// ── garden, fence, gate ──
const sky = () => memo('fence sky', () => plate(W + 120, HORIZON + 230, (x, y) => clamp((y / 640) ** 0.9 - 0.16 * Math.abs(x - 1000) / 1000), [[0, '#0b1547'], [0.3, '#12286c'], [0.58, '#1f5590'], [0.82, '#3f94a8'], [1, '#8fd0b8']], { grain: 0.18, step: 6, seed: 472 }));
const LEAVES = ['#0a1f48', '#0f2f5a', '#15436a', '#1f5c78', '#2f7a84'];
const backdrop = () => art('fence backdrop', W + 120, 760, (c) => {
  c.translate(60, 60);
  c.drawImage(sky(), -60, -60);
  const random = prng(473);
  for (let i = 0; i < 60; i++) form(c, circlePts(W * random(), 330 * random(), 0.8 + 1.7 * random() ** 3, 8), rgba('#dff4ff', 0.35 + 0.5 * random()));
  for (const [x, y, wide, high, seed] of [[60, 640, 420, 400, 3], [1190, 660, 330, 420, 5], [1010, 650, 260, 250, 8], [300, 650, 300, 260, 9]]) {
    form(c, (q) => q.rect(x - 12, y - high * 0.4, 24, high * 0.5), '#0a1f48');
    crown(c, x, y - high * 0.62, wide, high * 0.8, LEAVES, { seed, count: 900, size: 10, light: -0.6 });
  }
}, 1);
const lawn = () => art('fence lawn', W + 120, H - 560, (c) => {
  c.translate(60, -600);
  form(c, (q) => q.rect(-60, 600, W + 120, H), '#17575c', sh(0, H + 40, 0, 700, '#0a2a44', 0.9), sh(-60, 0, 520, 0, '#0d3350', 0.5));
  const random = prng(474);
  for (let i = 0; i < 520; i++) {
    const y = 640 + 440 * random() ** 0.8;
    const k = (y - HORIZON) / 330;
    const x = -40 + (W + 80) * random();
    form(c, limb([[x, y], [x + 5 * k * (random() - 0.4), y - 12 * k], [x + 12 * k * (random() - 0.4), y - 22 * k]], [2 * k, 1.5 * k, 0.4]), ['#2a7a70', '#0d3d50', '#3f9480'][i % 3]);
  }
}, 1);
const picket = (c, x, y, w, high, lit) => {
  form(c, [[x - w / 2, y], [x - w / 2, y - high + w * 0.55], [x, y - high], [x + w / 2, y - high + w * 0.55], [x + w / 2, y]], '#8d8bd0', sh(0, y + 30, 0, y - high * 0.5, '#3a3a8c', 0.85), sh(x - w, 0, x + w * 0.1, 0, '#4b4a9c', 0.5), sh(x + w * 0.72, 0, x + w * 0.1, 0, '#ffdcb0', lit));
};
const fence = () => art('fence pickets', W + 120, 260, (c) => {
  c.translate(60, -540);
  const k = F / (FENCE.z + 2);
  const [low, high] = [HORIZON + 1.75 * k, FENCE.high * k];
  for (const up of [0.3, 0.78]) form(c, (q) => { q.rect(-60, low - up * k - 9, GATE.x - GATE.w / 2 + 60, 17); q.rect(GATE.x + GATE.w / 2, low - up * k - 9, FENCE.right - GATE.x - GATE.w / 2, 17); }, '#5553a8', sh(0, low - up * k + 10, 0, low - up * k - 8, '#26266c', 0.8));
  for (let x = -40; x < FENCE.right; x += 39) if (Math.abs(x - GATE.x) > GATE.w / 2 + 14) picket(c, x, low + 6, 27, high, clamp((x - 300) / 1100) * 0.95);
  // the gate: two posts, and between them a low wing
  for (let i = 0; i < 6; i++) picket(c, GATE.x - 84 + i * 33.6, low + 2, 24, high * (0.86 - 0.12 * Math.sin((Math.PI * (i + 0.5)) / 6)), 0.35);
  form(c, limb([[GATE.x - 96, low - 0.26 * k], [GATE.x + 96, low - 0.62 * k]], [7, 7]), '#5553a8', sh(0, low, 0, low - 0.6 * k, '#26266c', 0.6));
  for (const side of [-1, 1]) {
    const x = GATE.x + side * GATE.w * 0.5;
    form(c, (q) => q.rect(x - 15, low - high - 16, 30, high + 26), '#9a98dc', sh(0, low + 20, 0, low - high * 0.4, '#3a3a8c', 0.85), sh(x + 22, 0, x + 2, 0, '#ffdcb0', 0.5));
    form(c, circlePts(x, low - high - 26, 18, 24), '#9a98dc', sh(x - 14, low - high - 10, x + 4, low - high - 30, '#3a3a8c', 0.85), sh(x + 20, low - high - 40, x + 4, low - high - 26, '#ffdcb0', 0.7));
  }
}, 1);
/** Light from next door falls through the fence, so every picket throws a long shadow towards us */
function stripes(ctx, on) {
  if (on <= 0) return;
  const k = F / (FENCE.z + 2);
  const low = HORIZON + 1.75 * k;
  const from = [NEXT.x, 560];
  clipped(ctx, (c) => c.rect(-60, low - 2, W + 120, H), (c) => {
    c.save();
    c.globalAlpha *= on;
    halo(c, NEXT.x + 40, low + 60, 900, '#54d6ea', 0.62, { flat: 0.42, grain: 0.5 });
    for (let x = -40; x < FENCE.right; x += 39) {
      const [dx, dy] = [x - from[0], low - from[1]];
      const far = 3.1;
      form(c, [[x - 13, low], [x + 13, low], [from[0] + dx * far + 13 * far, from[1] + dy * far], [from[0] + dx * far - 13 * far, from[1] + dy * far]], rgba('#082238', 0.5));
    }
    c.restore();
  });
}
/** The plate at the gate. turned 0..1 = it has flipped over to its face */
function plateAtTheGate(ctx, turned, on) {
  const y = 652;
  const flat = Math.cos(Math.PI * (1 - turned));
  scaled(ctx, GATE.x, y, 1, (c) => {
    c.scale(1, Math.max(0.03, Math.abs(flat)));
    form(c, (q) => q.roundRect(-126, -38, 252, 84, 12), '#0c1f4c');
    form(c, (q) => q.roundRect(-128, -44, 256, 84, 12), flat > 0 ? '#0f4f7c' : '#6c5aa0', sh(130, 50, -60, -30, '#0b2350', 0.8), sh(0, -50, 0, -20, '#7fe0ff', 0.6));
    c.beginPath();
    c.roundRect(-120, -36, 240, 68, 8);
    c.lineWidth = 3;
    c.strokeStyle = rgba(P.c1, 0.9);
    c.stroke();
    if (flat > 0) type(c, 'OWNER', 0, 19, { size: 56, font: 'sans', weight: 800, sp: 5, align: 'center', color: P.c0 });
  });
  if (flat > 0) halo(ctx, GATE.x, y, 210, P.c1, 0.42 * on, { flat: 0.6, grain: 0.4 });
}

// ── the letter ──
const PAGE = { left: -1.05, right: 1.62, half: 0.5, every: 0.078, count: 17 }; // half a page long, one more every so many seconds
const MARK = '#27246e';
/** A flat piece between four points of the world, with steps of light */
const piece = (ctx, points, colour, ...steps) => {
  const area = points.map(see);
  if (area.every((point) => point[3] > 0.25)) form(ctx, area, colour, ...steps);
};
/** The folded letter as a packet in front of or behind the fence: its upper edge at y, seen from the front, with the edges of all its pages below */
function packet(ctx, y, turn, k = 1) {
  const [x0, x1] = [see([PAGE.left, FENCE.high, FENCE.z - 0.09])[0], see([PAGE.right, FENCE.high, FENCE.z - 0.09])[0]];
  const [w, h] = [x1 - x0, 176];
  scaled(ctx, (x0 + x1) / 2, y, k, (c) => {
    for (let i = 7; i >= 0; i--) form(c, (q) => q.roundRect(-w / 2 + (i % 2 ? 3 : 0), 8 + i * 5.5, w - (i % 2 ? 6 : 0), h, 5), i % 2 ? '#b3a5d4' : '#e6ddea', sh(0, h + 12 + i * 5.5, 0, h - 8 + i * 5.5, '#6f60a6', 0.8));
    form(c, (q) => q.roundRect(-w / 2, 0, w, h, 4), '#f4ecdf', sh(-w / 2 - 60, 0, -w * 0.06, 0, '#8fd0e4', 0.5), sh(0, h + 30, 0, h * 0.4, '#8d80bc', 0.55), sh(w / 2 + 40, 0, w * 0.16, 0, '#ffe0b4', 0.8));
    type(c, 'LAWSUIT', 0, 124, { size: 112, align: 'center', color: MARK, sp: 1 });
  }, turn);
}
/** When the letter does what */
const letterPlan = (plan) => ({ start: plan.sue - 0.4, over: plan.sue - 0.02, hangs: plan.sue + 0.22, opens: plan.sue + 0.32 });
const OVER = 214; // px above the pickets, so high it flies
/** Everything of the letter. where 'behind' = what we see of it through and above the fence, 'before' = in front of it: it flies over, hangs on the pickets, and then page by page it unfolds itself towards us */
function letter(ctx, t, plan, where) {
  const { start, over, hangs } = letterPlan(plan);
  if (t < start) return;
  const rests = see([0, FENCE.high + 0.02, FENCE.z - 0.09])[1];
  if (t < over) {
    const up = lin(start, over, t);
    const foot = see([0, 0, FENCE.z])[1] - 6; // it comes up from the ground on the other side
    if (where === 'behind') clipped(ctx, (c) => c.rect(-60, -60, W + 120, foot + 60), (c) => packet(c, mix(foot + 30, rests - OVER, 1 - (1 - up) ** 2.2), -0.12 + 0.1 * up, 0.95));
    return;
  }
  if (where === 'behind') return;
  strip(ctx, t, letterPlan(plan));
  const falls = lin(over, hangs, t);
  const swing = t > hangs ? 0.02 * Math.exp(-(t - hangs) * 7) * Math.sin((t - hangs) * 26) : -0.02 * (1 - falls);
  packet(ctx, mix(rests - OVER, rests, falls ** 2) + (t > hangs ? 7 * Math.exp(-(t - hangs) * 9) * Math.sin((t - hangs) * 30) : 0), swing, mix(0.95, 1, falls));
}
/** The strip on the lawn: folded pages that the packet at its front end pulls apart, first steep like roofs, then flat. It runs on out of the picture */
function strip(ctx, t, { opens }) {
  const { left, right, half, every, count } = PAGE;
  if (t <= opens) return;
  const pieces = [];
  let [z, y] = [FENCE.z - 0.1, 0.05];
  for (let j = 0; j < count; j++) {
    const born = opens + j * every;
    if (t < born) break;
    const grown = lin(born, born + every, t); // the last one is still coming out of the packet
    const slope = mix(0.62, 0.05, 1 - (1 - lin(born, born + 0.55, t)) ** 2.2);
    const up = j % 2 === 0;
    const next = [z - half * grown * Math.cos(slope), Math.max(0.03, y + (up ? 1 : -1) * half * grown * Math.sin(slope))];
    pieces.push({ from: [z, y], to: next, up, j });
    [z, y] = next;
  }
  piece(ctx, [[left - 0.2, 0.01, FENCE.z - 0.1], [right, 0.01, FENCE.z - 0.1], [right, 0.01, Math.max(-1.3, z - 0.3)], [left - 0.2, 0.01, Math.max(-1.3, z - 0.3)]], rgba('#06182e', 0.6)); // its shadow falls to the left, away from your window
  for (const { from, to, up, j } of pieces) {
    const at = (share, v) => [mix(left, right, share), mix(from[1], to[1], v), mix(from[0], to[0], v)];
    const area = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)].map(see);
    if (area.some((point) => point[3] < 0.25)) break;
    form(ctx, area, up ? '#d3c8e4' : '#f4ecdf', sh(area[0][0] - 60, 0, mix(area[0][0], area[1][0], 0.4), 0, '#8fd0e4', 0.45), sh(area[1][0] + 40, 0, mix(area[0][0], area[1][0], 0.66), 0, '#ffe0b4', 0.8), up && sh(0, area[2][1] + 4, 0, area[0][1], '#8d80bc', 0.6));
    const random = prng(480 + j);
    for (let row = 0; row < 3; row++) { // paragraphs: numbers in front, lines that end somewhere
      const [v, end] = [0.16 + row * 0.29, row === 2 && !up ? 0.3 + 0.4 * random() : 0.86 + 0.08 * random()];
      const first = up && row === 0;
      if (first) piece(ctx, [at(0.07, v), at(0.12, v), at(0.12, v + 0.13), at(0.07, v + 0.13)], MARK);
      piece(ctx, [at(first ? 0.16 : 0.07, v), at(end, v), at(end, v + 0.13), at(first ? 0.16 : 0.07, v + 0.13)], rgba(MARK, 0.7));
    }
  }
  // the packet that is still folded slides ahead
  const rest = 0.2 * (1 - 0.5 * lin(opens, opens + count * every, t));
  const box = (l, h) => [[left, y + h, z - l], [right, y + h, z - l]];
  piece(ctx, [...box(0, rest), ...box(half, rest).toReversed()], '#f4ecdf');
  piece(ctx, [...box(half, rest), ...box(half, 0).toReversed()], '#9d8fc6');
  for (const v of [0.2, 0.42, 0.64, 0.86]) piece(ctx, [...box(half + 0.003, rest * v), ...box(half + 0.003, rest * (v - 0.09)).toReversed()], '#5a4a94');
  for (let row = 0; row < 3; row++) piece(ctx, [[mix(left, right, 0.07), y + rest + 0.004, z - half * (0.16 + row * 0.29)], [mix(left, right, 0.9), y + rest + 0.004, z - half * (0.16 + row * 0.29)], [mix(left, right, 0.9), y + rest + 0.004, z - half * (0.29 + row * 0.29)], [mix(left, right, 0.07), y + rest + 0.004, z - half * (0.29 + row * 0.29)]], rgba(MARK, 0.7));
}
// ── you with the can ──
/** A watering can, origin in the middle of its handle, spout to the right, 200 units long */
export function wateringCan(c) {
  const zinc = ['#a9b0e2', '#f3f6ff', '#4b4f9c'];
  form(c, limb([[-44, 60], [-86, 74], [-84, 128], [-46, 142]], [7, 7, 7, 7]), zinc[2]); // handle at its back
  form(c, limb([[46, 138], [96, 92], [148, 30]], [15, 11, 8]), zinc[0], sh(0, 150, 60, 60, zinc[2], 0.85), sh(150, 20, 110, 60, '#ffdca8', 0.7));
  form(c, [[134, 26], [158, 6], [174, 26], [150, 46]], zinc[0], sh(150, 50, 156, 16, zinc[2], 0.8));
  form(c, (q) => q.ellipse(167, 15, 7, 17, 0.72, 0, 7), '#dfe4ff', sh(160, 30, 172, 6, zinc[2], 0.6));
  form(c, (q) => blob(q, [[-46, 46, 1], [46, 46, 1], [54, 152, 1], [0, 160], [-54, 152, 1]], { k: 0.3 }), zinc[0], sh(-70, 0, 10, 0, zinc[2], 0.9), sh(66, 0, 24, 0, '#ffdca8', 0.85));
  form(c, (q) => q.ellipse(0, 46, 46, 8, 0, 0, 7), '#39408c');
  for (const y of [72, 134]) form(c, (q) => q.rect(-51, y, 102, 5), rgba(zinc[2], 0.55));
  form(c, limb([[-40, 48], [-38, 8], [-16, -4], [16, -4], [38, 8], [40, 48]], [7, 7, 7, 7, 7, 7]), zinc[0], sh(0, 20, 0, -8, zinc[2], 0.7), sh(50, 0, 20, 0, '#ffdca8', 0.7));
}
/** Where its handle is in the hands, units of the body, and how far it is tipped */
const HELD = { x: 178, y: -546 };
/** The place of the spout on the screen while it pours */
export const spoutAt = (tip, { x, y, h } = YOU, turned = 0) => {
  const [px, py] = [168, 16];
  const [rx, ry] = [px * Math.cos(tip) - py * Math.sin(tip), px * Math.sin(tip) + py * Math.cos(tip)];
  return [x - (h / 1000) * (HELD.x + rx + turned), y + (h / 1000) * (HELD.y + ry)];
};
/** The water: thin threads out of the spout, drops on the ground. a 0..1 = how much */
export function sprinkle(ctx, t, [x, y], floor, a = 1, wide = 1) {
  if (a <= 0) return;
  for (let i = 0; i < 9; i++) {
    const out = (30 + i * 9) * wide;
    const line = Array.from({ length: 9 }, (_, j) => { const u = j / 8; return [x - out * u - 4 * i * 0.3, y - 10 + i * 2.4 + (floor - y + 8 - i * 2) * u * u]; });
    form(ctx, limb(line, line.map((_, j) => mix(2.1, 1.1, j / 8))), rgba(i % 2 ? '#dff6ff' : '#9fd2ff', 0.75 * a));
    for (let j = 0; j < 3; j++) {
      const u = (t * 2.3 + j / 3 + i * 0.19) % 1;
      form(ctx, circlePts(x - out * u, y - 10 + i * 2.4 + (floor - y + 8 - i * 2) * u * u, 3.4, 8), rgba('#ffffff', 0.9 * a));
    }
  }
}
const flowers = () => art('fence flowers', 460, 330, (c) => {
  c.translate(230, 300);
  const random = prng(475);
  form(c, (q) => blob(q, [[-210, 6], [-120, -22], [0, -30], [120, -24], [210, 4], [110, 22], [-110, 24]]), '#1b2c4c', sh(0, 30, 0, -20, '#0a1830', 0.8));
  for (let i = 0; i < 17; i++) {
    const x = -180 + 360 * (i / 16) + 22 * (random() - 0.5);
    const high = 90 + 120 * random() * (1 - 0.4 * Math.abs(x) / 200);
    const bend = 26 * (random() - 0.5);
    form(c, limb([[x, 0], [x + bend * 0.4, -high * 0.5], [x + bend, -high]], [4, 3.4, 2.6]), '#2a7a70', sh(x + 10, 0, x - 2, 0, '#8fd0a0', 0.6));
    for (const side of [-1, 1]) form(c, (q) => blob(q, [[x, -high * 0.3, 1], [x + side * 16, -high * 0.44], [x + side * 34, -high * 0.42, 1], [x + side * 18, -high * 0.3]]), side > 0 ? '#3f9480' : '#175058');
    const tone = [['#ffb9c8', '#d0607c'], ['#fff0e6', '#c09ac0'], ['#c9b4ff', '#6f58c0']][i % 3];
    const r = 13 + 7 * random();
    for (let p = 0; p < 6; p++) form(c, circlePts(x + bend + r * 0.8 * Math.cos(p * 1.047), -high + r * 0.8 * Math.sin(p * 1.047), r * 0.62, 14), tone[0], sh(x + bend - r, -high + r, x + bend + r * 0.3, -high - r * 0.2, tone[1], 0.75));
    form(c, circlePts(x + bend, -high, r * 0.42, 12), '#7a3a5c');
  }
  for (let i = 0; i < 90; i++) { // leaves round their feet
    const [x, y, long, turn] = [-196 + 392 * random(), 8 - 26 * random(), 24 + 26 * random(), -Math.PI * (0.15 + 0.7 * random())];
    scaled(c, x, y, 1, (q) => form(q, (p) => blob(p, [[0, 0, 1], [long * 0.5, -long * 0.2], [long, 0, 1], [long * 0.5, long * 0.2]]), ['#1b5a5c', '#2a7a70', '#123f50'][i % 3], sh(long, 0, long * 0.3, 0, '#7fc8a0', 0.35)), turn);
  }
}, 1.2);

/**
 * 3.47 and 3.48. For the passages: show.house false = the house next door is not there yet, show.house(ctx) = something else in its place, show.on 0..1 = its light, show.pour false = without the water
 */
export function garden(ctx, t, s, show = {}) {
  const plan = fencePlan(s);
  const here = t > plan.a - 0.2 ? 1 : 0;
  const on = show.on ?? 1;
  const push = 1 + 0.035 * lin(plan.a + 0.4, plan.end, t);
  ctx.save();
  ctx.translate(1000, 700);
  ctx.scale(push, push);
  ctx.translate(-1000, -700);
  withUnit(push, () => {
    ctx.drawImage(backdrop(), -60, -60);
    if (typeof show.house === 'function') show.house(ctx);
    else if (show.house !== false) paperHouse(ctx, NEXT.x, NEXT.y, NEXT.k, t, { on });
    // a hedge at the foot of the other house
    form(ctx, (c) => blob(c, [[-80, 700], [-60, 604], [120, 590], [330, 604], [520, 596], [760, 604], [980, 590], [1180, 600], [1420, 590], [1440, 700]]), '#113f56', sh(0, 720, 0, 610, '#082038', 0.9), sh(NEXT.x, 570, NEXT.x, 612, '#7fe0e8', 0.5 * on));
    ctx.drawImage(lawn(), -60, 600);
    stripes(ctx, on);
    summerHouse(ctx, MINE.x, MINE.y, MINE.k, t);
    halo(ctx, MINE.x - 80, MINE.y + 90, 620, '#ffb65c', 0.5, { flat: 0.3, grain: 0.5 });
    letter(ctx, t, plan, 'behind');
    ctx.drawImage(fence(), -60, 540);
    plateAtTheGate(ctx, here * bk(lin(plan.house + 0.02, plan.house + 0.3, t), 1.2), on);
    letter(ctx, t, plan, 'before');
    // you, and the flowers you came for
    const tip = 0.62;
    const back = bk(lin(plan.sue + 0.16, plan.sue + 0.5, t), 1.3); // you lean back from so much paper
    const [sx, sy] = spoutAt(tip, YOU);
    form(ctx, [[YOU.x - 60, YOU.y - 4], [YOU.x + 40, YOU.y - 8], [YOU.x + 160, YOU.y + 110], [YOU.x - 160, YOU.y + 130]], rgba('#061a30', 0.5));
    ctx.drawImage(flowers(), 1230, 756, 460 * 0.84, 330 * 0.66);
    if (show.pour !== false) sprinkle(ctx, t, [sx, sy], 932);
    personS(ctx, YOU.x, YOU.y, YOU.h, {
      t, look: CAST.you, flip: true, arms: 'carry', lean: 0.34 * back, turn: 1 - 0.12 * back, nod: mix(-0.35, 0.05, back), tip, loadH: 0, l: 1, r: 0.55, load: (c) => scaled(c, HELD.x, HELD.y, 1, wateringCan),
    });
    // leaves close to the lens
    ctx.drawImage(leaves(), -70, 770);
  });
  ctx.restore();
}
/** Dark leaves in the lower left corner, close to the lens */
const leaves = () => art('fence leaves', 460, 380, (c) => {
  const random = prng(476);
  for (let i = 0; i < 24; i++) {
    const [x, y, long, turn] = [-10 + 280 * random(), 200 + 190 * random(), 110 + 90 * random(), -1.9 + 1.7 * random()];
    scaled(c, x, y, 1, (q) => form(q, (p) => blob(p, [[0, 0, 1], [long * 0.4, -long * 0.17], [long, 0, 1], [long * 0.4, long * 0.17]]), i % 3 ? '#0a2340' : '#0d3350', sh(long, -30, long * 0.3, 10, '#2f8a92', 0.5)), turn);
  }
}, 1);

// ── 3.46 → 3.47 ──
/** A high hedge close to the lens. It passes by where the coast ends and your street begins: GAP px wide, nothing sticks out at its sides */
const GAP = 620;
const hedge = () => art('fence hedge', GAP, 1300, (c) => {
  const tones = ['#07163a', '#0a2146', '#0e2d54', '#143c62', '#1c4f70'];
  const random = prng(477);
  form(c, (q) => q.rect(84, 0, GAP - 168, 1300), tones[0]);
  for (let i = 0; i < 7; i++) crown(c, GAP / 2 + (i % 2 ? 50 : -50), 1230 - i * 190, 200, 210, tones, { seed: 21 + i, count: 420, size: 14, light: -0.6 });
  for (let i = 0; i < 21; i++) for (const side of [-1, 1]) {
    const size = 66 + 10 * random();
    crown(c, GAP / 2 + side * (GAP / 2 - size * 1.2), 1290 - i * 66, size, size * 1.1, tones, { seed: 40 + 2 * i + (side > 0 ? 1 : 0), count: 70, size: 12, light: -0.6 });
  }
}, 1);
/** The last sheet flies up, turns its empty side to us and folds itself into a house, while the camera goes along the coast to your street. */
export const sheetIsAHouse = {
  k: 'fn', lead: 0.42, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.47', '3.48');
    const share = s2(lin(0, 0.94, u));
    const width = W + GAP; // between the two pictures nothing but leaves
    const x = -width * share;
    const at = onScreen([SHEET.x, SHEET.y], t, delawarePlan(s));
    const flying = (c) => {
      const lands = s2(lin(0.05, 0.92, u));
      const k = mix(at[2], NEXT.k / (SHEET.w / 6.4), lands);
      const goal = [NEXT.x, NEXT.y - 6.2 * NEXT.k]; // the ridge
      const [px, py] = [mix(at[0] + 70 * at[2], goal[0], lands), mix(at[1], goal[1], lands) - 70 * Math.sin(Math.PI * lands) - 180 * smooth(0.03, 0.24, u) * (1 - smooth(0.3, 0.5, u))]; // the wind lifts it
      c.save();
      c.translate(px, py);
      c.rotate(0.12 * Math.sin(2 * Math.PI * lin(0.05, 0.9, u)));
      c.scale(k, k);
      withUnit(k, () => folding(c, t, s, u));
      c.restore();
    };
    /** The sheet in a picture that is drawn dx to the right */
    const inPicture = (dx) => (c) => {
      c.save();
      c.translate(-dx, 0);
      flying(c);
      c.restore();
    };
    const free = 0.24; // until then its foot is behind the lamps of the quay, from then on it is before everything
    if (x > -W - 260) {
      ctx.save();
      ctx.translate(x, 0);
      delaware(ctx, t, s, { sheet: false, behindTheQuay: u < free ? inPicture(x) : null });
      ctx.restore();
    }
    if (x < 0) {
      ctx.save();
      ctx.translate(x + width, 0);
      garden(ctx, t, next, { on: smooth(0.8, 1, u), house: u > 0.62 ? inPicture(x + width) : false });
      ctx.restore();
      ctx.drawImage(hedge(), x + W, -110);
    }
    if (u >= free && u <= 0.62) flying(ctx);
  },
};
/** The sheet while it folds, its upper edge in the middle at (0, 0), in units of the sheet */
function folding(c, t, s, u) {
  const turn = Math.cos(Math.PI * s2(lin(0.03, 0.36, u)));
  const half = Math.PI * s2(lin(0.3, 0.56, u)); // the lower half goes behind the upper one
  const corners = s2(lin(0.46, 0.74, u));
  const metre = SHEET.w / 6.4; // of the house, in px of the sheet
  const fold = 6.5 * metre;
  c.scale(Math.max(0.03, Math.abs(turn)), 1);
  if (half < Math.PI / 2) { // the part below the fold
    const low = (SHEET.h - fold) * Math.cos(half);
    c.save();
    c.translate(-SHEET.w / 2, fold);
    c.scale(1, low / (SHEET.h - fold));
    c.beginPath();
    c.rect(0, 0, SHEET.w, SHEET.h);
    c.clip();
    c.translate(0, -fold);
    lastSheet(c, t, s, turn < 0);
    if (half > 0) { c.fillStyle = rgba('#3a2a78', 0.55 * Math.sin(half)); c.fillRect(0, 0, SHEET.w, SHEET.h); }
    c.restore();
  }
  if (corners <= 0) {
    clipped(c, (q) => q.rect(-SHEET.w / 2, 0, SHEET.w, fold), (q) => { q.translate(-SHEET.w / 2, 0); lastSheet(q, t, s, turn < 0); });
    return;
  }
  // from here on it is the front of the house, in metres, with its ridge at the upper edge
  c.save();
  c.scale(metre, metre);
  c.translate(0, 6.2);
  withUnit(metre, () => {
    if (corners < 1) {
      form(c, FRONT, PAPER.base, sh(-3.8, 0.4, 0.4, -2, PAPER.shade, 0.75), sh(0, 0.9, 0, -2.6, PAPER.shade, 0.6), sh(3.6, 0, 2, 0, '#ffffff', 0.7));
      flaps(c, corners);
    } else paperHouse(c, 0, 0, 1, t, { on: smooth(0.8, 1, u), lines: smooth(0.74, 0.92, u), side: s2(lin(0.74, 0.94, u)) });
  });
  c.restore();
}
