// Station B, 3.24 to 3.26: a candle clock in every cell, all of them run backwards, and the archive with the projector.
import { art, blob, clamp, form, H, halo, lin, limb, mix, mixHex, P, prng, s2, scaled, type, W } from '../../../../bausatz/index.mjs';
import { box, clipTo, faded, ground, near, shot, TAU } from './b_kit.mjs';
import { body, candle, fade, flame, rim } from './signs.mjs';

// ── 3.24, 3.25 ──
const CELL = 312; // px from cell to cell
const GRID = [];
for (let row = -9; row <= 9; row++) for (let i = -11; i <= 11; i++) {
  const [x, y] = [960 + (i + (Math.abs(row) % 2) / 2) * CELL, 540 + row * CELL * 0.87];
  GRID.push({ x, y, far: Math.hypot(x - 960, y - 540), i: GRID.length });
}
/** still 0..1 = everything stands, from the second `frozen` on · rise 0..1 = the wax climbs in all of them · bright 0..1 = from amber dusk to gold */
export function manyClocks(ctx, t, { cam, still, frozen, rise, bright }) {
  const time = rise > 0 ? t : mix(t, Math.min(t, frozen), still);
  ground(ctx, 'b cells dark', (x, y) => clamp(0.2 + 0.5 * near(x, y, 960, 540, 800)), [[0, '#4e2358'], [0.5, '#8a4660'], [1, '#c8785a']]);
  ground(ctx, 'b cells gold', (x, y) => clamp(0.3 + 0.65 * near(x, y, 960, 540, 900)), [[0, '#a04a5c'], [0.5, '#e58f4a'], [1, '#ffd98a']], { alpha: bright });
  const step = Math.round(bright * 6) / 6;
  const [w, h] = [W / cam.s, H / cam.s];
  const [left, top] = [-cam.x / cam.s, -cam.y / cam.s];
  const close = cam.s > 0.8;
  shot(ctx, cam, (c) => {
    for (const { x, y, far, i } of GRID) {
      if (x < left - CELL / 2 || x > left + w + CELL / 2 || y < top - CELL / 2 || y > top + h + CELL / 2) continue;
      const mine = s2(lin(0.1 * Math.min(1, far / 3000), 0.75 + 0.1 * Math.min(1, far / 3000), rise));
      const age = mix(57 + ((i * 7) % 9), 21 + ((i * 5) % 8), mine);
      const breathe = 1 + 0.012 * Math.sin(time * 1.7 + i);
      const r = CELL * 0.5 * breathe;
      c.drawImage(cellArt(i % 3, step), x - r * 1.04, y - r * 1.04, r * 2.08, r * 2.08);
      const foot = y + CELL * 0.3;
      const size = CELL * 0.5;
      const shown = Math.round(age);
      c.drawImage(art(`b cell candle ${shown} ${close}`, 220, 240, (q) => { candle(q, 110, 206, 170, { t: 0, age: shown, lit: 0, wide: 0.36, run: clamp((shown - 22) / 45), tone: 1 }); }, close ? 2 : 0.7), x - (110 * size) / 170, foot - (206 * size) / 170, (220 * size) / 170, (240 * size) / 170);
      const wick = foot - candleHeight(age) * size - 2;
      if (close) flame(c, x, wick, 44 + 10 * mine, { t: time + i * 1.3, glow: 2.6 + mine, smoke: 0.9 * (1 - mine) * lin(1.1, 1.5, cam.s), suck: mine });
      else {
        halo(c, x, wick - 20, 120 + 40 * mine, P.amber, 0.45 + 0.4 * mine, { grain: 0.2 });
        c.drawImage(art('b far flame', 40, 70, (q) => flame(q, 20, 64, 54, { t: 1, glow: 0 }), 1.5), x - 20 - 2 * Math.sin(time * 8 + i), wick - 62, 40, 70);
      }
    }
  });
}
const candleHeight = (age) => 1 - ((age - 20) / 60) * HEIGHT_LOSS;
const HEIGHT_LOSS = 0.8;
const cellArt = (kind, step) => art(`b clock cell ${kind} ${step}`, 320, 320, (c) => {
  c.translate(160, 160);
  const random = prng(80 + kind);
  const path = Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * TAU; const r = 142 + random() * 14; return [Math.cos(a) * r, Math.sin(a) * r]; });
  const skin = (q) => blob(q, path);
  body(c, skin, mixHex('#b0685c', '#f2a850', step), fade(130, 140, -40, -40, mixHex('#5a2a5a', '#b05a44', step), 0.75), rim(skin, mixHex('#f0b888', '#fff2c0', step), 20, 0.85));
  form(c, (q) => q.arc(0, 4, 112, 0, 7), mixHex('#56285c', '#8a3c56', step), fade(0, 120, 0, -60, mixHex('#a05a58', '#e08a4a', step), 0.8));
}, 1.8);
/** The sentence, big, on a dark glow */
export function backwards(ctx, { they, back, small, gone }) {
  if (they <= 0 || gone >= 1) return;
  faded(ctx, 1 - gone, (c) => {
    faded(c, they, () => c.drawImage(art('b words shade', 480, 200, (q) => {
      const g = q.createLinearGradient(0, 0, 0, 200); // dusk over the whole width: a dark spot behind words looks like dirt
      g.addColorStop(0, 'rgba(58,18,66,0)');
      g.addColorStop(0.42, 'rgba(58,18,66,.86)');
      g.addColorStop(1, 'rgba(44,14,58,.96)');
      q.fillStyle = g;
      q.fillRect(0, 0, 480, 200);
    }), -100, 520, 2120, 620));
    type(c, 'They ran', 530, 815, { size: 190, align: 'center', color: P.cream, a: they });
    if (back > 0.01) type(c, 'backwards', 1230 + 190 * (1 - back), 815, { size: 190, align: 'center', color: P.g1, a: clamp(back) });
    if (small > 0) type(c, 'MOUSE CELLS · CELL 2023', 960, 880, { size: 32, font: 'sans', weight: 700, sp: 7, align: 'center', color: '#ffe2b0', a: small });
  });
}

// ── 3.26 ──
export const REEL = { x: 566, y: 262, r: 206 };
const REEL2 = { x: 196, y: 336, r: 168 };
const LENS = [842, 600];
export const SCREEN = [1000, 196, 800];
export const archiveWall = (ctx) => ground(ctx, 'b archive', (x, y) => clamp(0.14 + 0.55 * near(x, y, 1400, 420, 640) + 0.4 * near(x, y, 560, 560, 460)), [[0, '#1e1440'], [0.4, '#4a2c5e'], [0.7, '#7e4a62'], [1, '#c07c60']]);
/** beam 0..1 = its light reaches the wall · bright 0..1 = and grows full · label 0..1 */
export function archive(ctx, t, { beam, bright, label, cam, film = null }) {
  const [sx, sy, sw] = SCREEN;
  const sh = (sw * 9) / 16;
  shot(ctx, cam, (c) => {
    archiveWall(c);
    c.drawImage(art('b archive shelves', W + 240, H + 240, (q) => {
      q.translate(120, 120);
      const random = prng(44);
      for (const [x0, x1] of [[-120, 420], [1830, 2040]]) for (let row = 0; row < 6; row++) {
        const y = 60 + row * 172;
        form(q, box(x0, y, x1 - x0, 14), '#5a3450', fade(0, y + 14, 0, y, '#a8685c', 0.6));
        for (let x = x0 + 36; x < x1 - 20; x += 66 + random() * 24) shelfReel(q, x, y - 50, 44 + random() * 10, random());
      }
      for (let row = 0; row < 3; row++) { // a low shelf under the light
        const y = 830 + row * 120;
        form(q, box(880, y, 960, 12), '#5a3450', fade(0, y + 12, 0, y, '#b87860', 0.7));
        for (let x = 920; x < 1820; x += 62 + random() * 26) shelfReel(q, x, y - 44, 38 + random() * 8, random());
      }
    }), -120, -120, W + 240, H + 240);
    // its light on the wall
    if (beam > 0) {
      const half = (v) => [mix(LENS[1] - 16, sy, v), mix(LENS[1] + 16, sy + sh, v)];
      const [reach, there] = [lin(0, 0.5, beam), lin(0.45, 1, beam)];
      const far = mix(LENS[0], sx, reach);
      const [y0, y1] = half(reach);
      halo(c, sx + sw / 2, sy + sh / 2, 900, '#ffe0a8', 0.6 * there * (0.7 + 0.3 * bright), { grain: 0.35 });
      form(c, [[LENS[0], LENS[1] - 16], [far, y0], [far, y1], [LENS[0], LENS[1] + 16]], `rgba(255,232,186,${0.26 + 0.06 * Math.sin(t * 23)})`);
      faded(c, there, (q) => form(q, box(sx, sy, sw, sh), '#fff0cc', fade(sx + sw, sy + sh, sx + sw * 0.3, sy + sh * 0.3, '#f2c896', 0.5 * (1 - bright))));
      if (film) faded(c, there, (q) => { // what it shows, in the brown of an old film
        clipTo(q, box(sx, sy, sw, sh));
        scaled(q, sx, sy, sw / W, film);
        q.globalCompositeOperation = 'color';
        form(q, box(sx, sy, sw, sh), 'rgba(206,146,84,.72)');
        q.globalCompositeOperation = 'soft-light';
        form(q, box(sx, sy, sw, sh), `rgba(255,240,204,${0.5 + 0.06 * Math.sin(t * 19)})`);
        q.globalCompositeOperation = 'source-over';
        form(q, box(sx, sy, sw, sh), null, fade(sx, 0, sx + 130, 0, '#4a2434', 0.55), fade(sx + sw, 0, sx + sw - 130, 0, '#4a2434', 0.55), fade(0, sy + sh, 0, sy + sh - 90, '#4a2434', 0.5));
        const worn = prng(Math.floor(t * 12)); // scratches and dust of the print
        for (let i = 0; i < 2; i++) form(q, box(sx + worn() * sw, sy, 1.6, sh), 'rgba(255,244,214,.35)');
        for (let i = 0; i < 5; i++) form(q, (p) => p.arc(sx + worn() * sw, sy + worn() * sh, 1 + worn() * 2.6, 0, 7), 'rgba(58,28,40,.55)');
      });
      const random = prng(5);
      for (let i = 0; i < 40; i++) { // dust in the light
        const v = (random() + t * (0.02 + 0.03 * random())) % 1;
        const [a, b] = half(v);
        const y = mix(a, b, 0.1 + 0.8 * random());
        if (v < reach) form(c, (q) => q.arc(mix(LENS[0], sx, v), y + 6 * Math.sin(t + i), 1.6 + random() * 2.4, 0, 7), 'rgba(255,246,214,.75)');
      }
    }
    projector(c, t);
    if (label > 0) type(c, 'HARVARD MEDICAL SCHOOL', sx + sw / 2, sy + sh + 74, { size: 36, font: 'sans', weight: 700, sp: 8, align: 'center', color: '#ffe6bc', a: label });
  });
}
const shelfReel = (q, x, y, r, k) => {
  form(q, (p) => p.arc(x, y, r, 0, 7), ['#6a4064', '#7c4c60', '#54365e'][Math.floor(k * 3)], fade(x + r, y + r, x - r * 0.4, y - r * 0.4, '#2c1a48', 0.75), fade(x - r, y - r, x, y, '#d08c6c', 0.5));
  for (let i = 0; i < 3; i++) form(q, (p) => p.arc(x + Math.cos(i * 2.094 + k * 5) * r * 0.55, y + Math.sin(i * 2.094 + k * 5) * r * 0.55, r * 0.22, 0, 7), '#2a1a46');
  form(q, (p) => p.arc(x, y, r * 0.14, 0, 7), '#e0a878');
};
/** A reel full of film: it turns backwards, against the clock */
function reel(ctx, t, { x, y, r }, full, speed) {
  halo(ctx, x, y, r * 1.5, '#e09a4c', 0.35);
  form(ctx, (c) => c.arc(x + 10, y + 14, r, 0, 7), 'rgba(16,8,36,.5)');
  form(ctx, (c) => c.arc(x, y, r * full, 0, 7), '#3a2350', fade(x + r, y + r, x - r * 0.3, y - r * 0.3, '#1a1034', 0.8));
  ctx.save();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(224,160,120,.35)';
  for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.arc(x, y, r * mix(0.3, full, i / 9), 0, 7); ctx.stroke(); }
  ctx.translate(x, y);
  ctx.rotate(-t * speed);
  ctx.drawImage(art('b reel', 440, 440, (c) => {
    c.translate(220, 220);
    c.beginPath();
    c.arc(0, 0, 210, 0, 7);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; const [px, py] = [Math.cos(a) * 124, Math.sin(a) * 124]; c.moveTo(px + 56, py); c.arc(px, py, 56, 0, 7); }
    c.moveTo(20, 0);
    c.arc(0, 0, 20, 0, 7);
    c.clip('evenodd');
    form(c, (q) => q.arc(0, 0, 210, 0, 7), '#d9964a', fade(170, 180, -40, -40, '#7a3f52', 0.8), fade(-190, -180, 10, 10, '#ffe2a4', 0.8));
    rim((q) => q.arc(0, 0, 208, 0, 7), '#fff0bc', 10, 0.9)(c);
  }, 1.4), -r, -r, 2 * r, 2 * r);
  ctx.restore();
  form(ctx, (c) => c.arc(x, y, r * 0.09, 0, 7), '#ffe9b4');
}
function projector(ctx, t) {
  form(ctx, box(-160, 884, 1130, 400), '#4a2a4c', fade(0, 884, 0, 980, '#a8685c', 0.7), fade(970, 0, 700, 0, '#2a1840', 0.5));
  form(ctx, box(-160, 872, 1130, 16), '#d8946c');
  form(ctx, (c) => c.ellipse(440, 884, 430, 18, 0, 0, 7), 'rgba(16,8,36,.5)');
  // film from reel to reel, through the gate
  const run = [[REEL2.x + 60, REEL2.y + REEL2.r - 30], [330, 560], [470, 640], [640, 610], [REEL.x + 150, REEL.y + 150]];
  ctx.save();
  ctx.lineWidth = 15;
  ctx.strokeStyle = '#2a1840';
  ctx.beginPath();
  blob(ctx, run, { close: false });
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#e8b47c';
  ctx.setLineDash([9, 12]);
  ctx.lineDashOffset = -t * 160;
  ctx.stroke();
  ctx.restore();
  for (const [a, b] of [[[330, 560], [REEL2.x, REEL2.y]], [[560, 520], [REEL.x, REEL.y]]]) form(ctx, limb([a, b], [24, 13], 4), '#6a4a74', fade(a[0] + 40, a[1], b[0] - 30, b[1], '#2c1a48', 0.6));
  reel(ctx, t, REEL2, 0.62, 2.6);
  reel(ctx, t, REEL, 0.84, 1.9);
  const housing = (c) => c.roundRect(176, 500, 520, 300, 34);
  body(ctx, housing, '#7a5682', fade(0, 810, 0, 560, '#2e1c4c', 0.85), fade(150, 480, 420, 640, '#e8b08c', 0.55), rim(housing, '#ffe0b0', 10, 0.8));
  for (let i = 0; i < 6; i++) form(ctx, (c) => c.roundRect(214 + i * 24, 540, 11, 110, 5), '#ffb54a', fade(0, 650, 0, 560, '#c0603a', 0.6)); // the lamp glows through its slits
  halo(ctx, 280, 596, 190, P.amber, 0.7 + 0.06 * Math.sin(t * 21));
  for (const [x, y, r] of [[470, 716, 44], [590, 716, 30]]) { const knob = (c) => c.arc(x, y, r, 0, 7); body(ctx, knob, '#d9a05a', fade(x + r, y + r, x - r * 0.3, y - r * 0.3, '#6a3a50', 0.8), rim(knob, '#fff0c0', 6, 0.7)); form(ctx, limb([[x, y], [x + Math.cos(-t * 2) * r * 0.7, y + Math.sin(-t * 2) * r * 0.7]], [4, 3], 4), '#5a2f4c'); }
  form(ctx, (c) => c.roundRect(690, 552, 96, 96, 12), '#5a3c68', fade(0, 648, 0, 560, '#24163e', 0.8));
  form(ctx, (c) => c.roundRect(780, 562, 60, 76, 10), '#c98f56', fade(0, 640, 0, 566, '#5a3050', 0.8));
  halo(ctx, LENS[0], LENS[1], 130, '#fff0c8', 0.95, { grain: 0.2 });
  form(ctx, (c) => c.ellipse(LENS[0], LENS[1], 9, 32, 0, 0, 7), '#fffbe8');
  for (const x of [220, 620]) form(ctx, [[x, 798], [x + 34, 798], [x + 44, 876], [x - 10, 876]], '#3c2654');
}
