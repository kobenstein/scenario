// 5.44, 5.45 and 5.48: the printout of the machine. Eleven candles side by side, a line at the height of all the others, a golden flag at the one that burns lower.
import { art, clamp, form, halo, H, mix, P, plate, scaled, type, W } from '../../../../bausatz/index.mjs';
import { drop } from './a_blood.mjs';
import { organ, ORGANS } from './chandelier.mjs';
import { faded, lineOf, near } from './e_kit.mjs';
import { ageAt, body, candle, fade, hoop, rim } from './signs.mjs';

const INK = '#2c1f5e';
/** The candles on the sheet: foot, height of the band, thickness */
export const SHEET = { x: 128, step: 157, foot: 806, h: 470, wide: 0.115, rest: 48 };
export const columnAt = (i) => SHEET.x + i * SHEET.step;
export const heightOf = (age) => SHEET.foot - ageAt(age) * SHEET.h;
const TICK = (SHEET.h * 0.86) / 60; // px of one year
const WIDE = 2500;
const paper = () => art('e report paper', WIDE, H + 240, (c) => {
  c.drawImage(plate(WIDE, H + 240, (x, y) => 0.2 + 0.8 * near(x - 120, y - 120, 1000, 420, 1700, 0.7, 1.2), [[0, '#d9a99c'], [0.4, '#f3d2b0'], [0.75, '#fdebcd'], [1, '#fffaec']], { grain: 0.26, seed: 91 }), 0, 0);
  c.translate(120, 120);
  // pale stripes and the holes of printer paper along its left edge
  for (let i = 0; i < 13; i++) if (i % 2) form(c, [[-120, -120 + i * 104], [WIDE, -120 + i * 104], [WIDE, -16 + i * 104], [-120, -16 + i * 104]], 'rgba(232,170,130,.17)');
  for (let i = 0; i < 26; i++) form(c, (q) => q.arc(26, -100 + i * 50, 9, 0, 7), '#c99a90');
}, 1);
/** A golden pennant with a clip, (x, y) = where it is clipped on. fall 0..1 = it comes off and drops */
function flag(c, x, y, w, { come = 1, fall = 0, t = 0 } = {}) {
  if (come <= 0 || fall >= 1) return;
  const wave = 0.05 * Math.sin(t * 3);
  faded(c, clamp(come * 3) * (1 - clamp(fall * 4 - 3)), (q) => scaled(q, x + 60 * fall, y + 620 * fall * fall, (w / 100) * (1 + 0.5 * (1 - clamp(come))), (p) => {
    halo(p, 40, 0, 110, '#ffce5c', 0.6, { grain: 0.25 });
    form(p, [[6, -30], [104, -24], [76, 4], [104, 32], [6, 28]], 'rgba(90,40,90,.3)');
    const cloth = [[0, -36], [100, -30], [72, -2], [100, 26], [0, 22]];
    body(p, cloth, P.g3, fade(0, -36, 80, 20, P.g1, 0.9), rim(cloth, '#8a4a1c', 4, 0.6, { fall: 1 }));
    body(p, (z) => z.roundRect(-16, -48, 24, 82, 7), '#5a3f92', fade(10, -40, -14, 20, '#c9b0e8', 0.8));
  }, wave + 2.2 * fall));
}
/** Candle i with its organ and its name on the paper. there 0..1 = printed, lit 0..1 */
function column(c, i, t, { there, age, lit = 1 }) {
  if (there <= 0) return;
  const x = columnAt(i);
  faded(c, there, (q) => {
    organ(q, ORGANS[i].id, x, 366, 104, { warm: 1, own: 0.15 });
    candle(q, x, SHEET.foot, SHEET.h, { t: t + i * 1.7, age, wide: SHEET.wide, lit, run: 0.35, puddle: 0.35, flameSize: 0.17, glow: 1.5, tone: 1 });
    const [one, two] = ORGANS[i].label.split(' ');
    type(q, one, x, 842, { size: 26, font: 'sans', weight: 700, align: 'center', color: INK });
    if (two) type(q, two, x, 870, { size: 26, font: 'sans', weight: 700, align: 'center', color: INK });
  });
}
/**
 * chol 0..1 = the line at the top · there(i) 0..1 · lined 0..1 = the line at the height of all the others · flagged 0..1 · nine 0..1 = the nine ticks and what they mean, from close by
 */
export function report(ctx, t, { chol = 1, head = 1, there = () => 1, lined = 1, flagged = 1, nine = 0 }) {
  ctx.drawImage(paper(), -120, -120);
  halo(ctx, 960 + 900 * Math.sin(t * 0.55), 480, 620, '#ffc98a', 0.5, { grain: 0.3, op: 'source-over' }); // the light of the early sun wanders over the paper
  if (chol > 0) faded(ctx, chol, (c) => {
    type(c, 'CHOLESTEROL', 92, 122, { size: 34, font: 'sans', weight: 700, sp: 5, color: INK });
    form(c, (q) => q.roundRect(470, 96, 1000 * chol, 26, 13), '#dcb4b0');
    form(c, (q) => q.roundRect(800, 96, Math.max(0, 1000 * chol - 330) * 0.5, 26, 13), '#a68ac8');
    if (chol > 0.8) body(c, (q) => q.arc(960, 109, 24, 0, 7), '#5a3f92', fade(980, 90, 950, 116, '#cdb8f0', 0.8));
  });
  faded(ctx, head, (c) => { type(c, 'ORGAN AGES', 92, 236, { size: 44, font: 'sans', weight: 700, sp: 7, color: INK }); lineOf(c, [[92, 262], [92 + 1716 * head, 262]], [[4, INK, 0.7]]); });
  const level = heightOf(SHEET.rest);
  if (lined > 0) lineOf(ctx, [[70, level], [70 + 2100 * lined, level]], [[7, '#fff6dc', 0.8], [3.4, '#8a5ab0']]);
  for (let i = 0; i < 11; i++) column(ctx, i, t, { there: there(i), age: i === 10 ? SHEET.rest + 9 : SHEET.rest });
  const x = columnAt(10);
  flag(ctx, x + 26, 716, 74, { come: flagged, t });
  if (nine > 0) {
    for (let k = 1; k <= 9; k++) { const on = clamp(nine * 9 - k + 1); if (on > 0) lineOf(ctx, [[x + 38, level + k * TICK], [x + 38 + (k === 9 ? 34 : 18) * on, level + k * TICK]], [[k === 9 ? 4 : 2.6, k === 9 ? '#b8741c' : INK]]); }
    lineOf(ctx, [[x + 38, level], [x + 38, level + 9 * TICK * nine]], [[3, INK]]);
  }
}
/** Scale and place of the camera at the flagged line, and where the words stand then */
export const CLOSEUP = { x: columnAt(10), y: heightOf(SHEET.rest + 4), s: 2.35 };

// ── 5.48 · the same machine, half a year later ──
export const HOOPAT = { x: 520, y: 500, r: 300 };
const PANEL = { x: 1010, y: 70, w: 830, h: 960 };
const BIG = { x: 1330, foot: 962, h: 1020, wide: 0.17 };
const levelBig = (age) => BIG.foot - ageAt(age) * BIG.h;
const roomArt = () => art('e six months', W + 240, H + 240, (c) => {
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 760, 420, 1200, 0.8, 1.15), [[0, '#5f4a9c'], [0.35, '#a87cb2'], [0.7, '#efb096'], [1, '#ffe0b0']], { grain: 0.3, seed: 95 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, 946], [W + 120, 946], [W + 120, 1200], [-120, 1200]], '#6a4a86', fade(600, 940, 900, 1160, '#f7bd8c', 0.8));
  const { x, y, w, h } = PANEL;
  form(c, (q) => q.rect(x + 20, y + 26, w, h), 'rgba(50,20,80,.4)');
  body(c, (q) => q.rect(x, y, w, h), '#f7dcb8', fade(x, y, x + w * 0.8, y + h, '#fffaec', 0.9));
  for (let i = 0; i < 20; i++) form(c, (q) => q.arc(x + 28, y + 30 + i * 48, 8, 0, 7), '#c99a90');
  body(c, (q) => q.roundRect(x + w / 2 - 70, y - 26, 140, 52, 10), '#5a3f92', fade(x + w / 2, y - 30, x + w / 2, y + 26, '#c9b0e8', 0.7));
}, 1);
/** fall 0..1 = the way of the fresh drop from above into the dish · flash 0..1 · moved 0..1 = the flame has climbed to the line · off 0..1 the flag drops · label 0..1 · ring 0..1 = the hoop is there */
export function sixMonths(ctx, t, { fall, flash, moved, off, label, ring = 1 }) {
  ctx.drawImage(roomArt(), -120, -120);
  const { x, y, r } = HOOPAT;
  halo(ctx, x, y, 620, '#bff0ee', 0.35 + 0.5 * flash, { grain: 0.35 });
  const tilt = 0.27;
  // the dish that catches the drop
  form(ctx, (c) => c.ellipse(x + 10, 968, 150, 20, 0, 0, 7), 'rgba(50,20,80,.4)');
  const dish = [[x - 130, 900], [x - 104, 962], [x + 104, 962], [x + 130, 900]];
  body(ctx, dish, '#b9a3d8', fade(x + 130, 900, x - 60, 960, '#fff3dc', 0.9));
  form(ctx, (c) => c.ellipse(x, 900, 130, 20, 0, 0, 7), '#efe2ee', fade(x, 920, x, 880, '#a98cc8', 0.6));
  if (fall >= 1) form(ctx, (c) => c.ellipse(x, 902, 84, 12, 0, 0, 7), '#ef9a3c', fade(x + 70, 890, x - 20, 906, '#ffe39a', 0.8));
  hoop(ctx, x, y, r, { tilt, part: 'back', t, thick: 0.03, lit: ring });
  if (fall > 0 && fall < 1) drop(ctx, x, mix(-70, 880, fall ** 1.6), 44, 1.25);
  hoop(ctx, x, y, r, { tilt, part: 'front', t, thick: 0.03, lit: ring, scan: 0.35 + 0.65 * flash, scanDepth: 0.75 });
  // a line of light from the machine to the sheet
  if (flash > 0) faded(ctx, flash, (c) => lineOf(c, [[x + r, y], [x + r + 90, y - 40], [PANEL.x + 40, levelBig(57)], [BIG.x - 100, levelBig(57)]], [[22, '#bff0ee', 0.4], [6, '#f4fffb']], { curved: true }));
  if (label > 0) for (const [i, line] of ['SIX MONTHS', 'LATER'].entries()) type(ctx, line, 72, 126 + i * 62, { size: 50, font: 'sans', weight: 700, sp: 4, color: '#3a2470', a: label });
  // the sheet: one candle, one line
  const level = levelBig(48);
  const tick = (BIG.h * 0.86) / 60;
  for (let k = 0; k <= 12; k++) lineOf(ctx, [[BIG.x + 130, level + k * tick], [BIG.x + (k % 9 === 0 ? 186 : 160), level + k * tick]], [[4, INK, 0.75]]);
  lineOf(ctx, [[PANEL.x + 60, level], [PANEL.x + PANEL.w - 40, level]], [[13, '#fff6dc', 0.8], [6, '#8a5ab0']]);
  type(ctx, 'THE REST OF YOU', PANEL.x + PANEL.w - 44, level - 22, { size: 30, font: 'sans', weight: 700, sp: 3, align: 'right', color: '#6a3f98' });
  if (moved > 0) halo(ctx, BIG.x, level - 70, 380, '#ffd98a', 0.7 * moved, { grain: 0.3 });
  candle(ctx, BIG.x, BIG.foot, BIG.h, { t, age: mix(57, 48, moved), wide: BIG.wide, lit: 1, run: 0.5 - 0.4 * moved, puddle: 0.4, flameSize: 0.15, glow: 2 });
  organ(ctx, 'immune', PANEL.x + 130, 150, 120, { warm: 1, own: 0.2 });
  type(ctx, 'IMMUNE SYSTEM', PANEL.x + 216, 166, { size: 46, font: 'sans', weight: 700, sp: 3, color: INK });
  flag(ctx, BIG.x + 96, levelBig(57) + 60, 170, { fall: off, t });
}
