// S.18 to S.20: a window sill in the evening. Bottles on the left, a bowl and running shoes on the right, above them a row of candle clocks that is only drawn, on a sheet at the window.
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, circlePts, clamp, form, halo, LOOK, mixHex, prng, s2, type, W } from '../../../../bausatz/index.mjs';
import { apple } from './g_kit.mjs';
import { blot, faded, holed, frameOf, lineOf, page, step } from './f_kit.mjs';
import { eveningSky } from './f_fair.mjs';
import { body, fade, rim } from './signs.mjs';

export const PANE = { x: 110, y: 40, w: 1700, h: 660 };
export const SHEET = { x: 190, y: 116, w: 1540, h: 430 };
const SILL = 742;
const FLAMES = 16;
const FLAT = 236; // height of the flat line, where a flame stands that is neither older nor younger
export const flameX = (i) => SHEET.x + 78 + i * 92.4;
/** The wall with its window; the evening outside is the sky of S.17 */
function room(ctx) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(PANE.x, PANE.y, PANE.w, PANE.h);
  ctx.clip();
  eveningSky(ctx);
  ctx.restore();
  page(ctx, 'sill wall', (c) => {
    holed(c, [PANE], (q) => {
      form(q, (p) => p.rect(-140, -140, W + 280, 1360), '#3a2b66', fade(960, 1120, 960, 780, '#1f1a4c', 0.9), fade(-140, 300, 160, 300, '#1f1a4c', 0.8));
      for (let i = 0; i < 12; i++) form(q, (p) => p.rect(-140 + i * 190, 800, 5, 400), 'rgba(20,16,50,.5)');
    });
    frameOf(c, PANE, { wood: '#6a4a86', lit: '#ffcf98', thick: 34, across: [0.5], sill: 0 });
    body(c, [[-140, SILL - 42], [W + 140, SILL - 42], [W + 140, SILL + 34], [-140, SILL + 34]], '#a8708c', fade(1500, SILL - 70, 900, SILL + 50, '#ffe0a8', 0.95), fade(-140, 0, 380, 0, '#4a3474', 0.8));
    form(c, (q) => q.rect(-140, SILL + 34, W + 280, 40), '#54407c', fade(1500, 0, 500, 0, '#c98a8c', 0.6));
  });
}
const TONES = [['#c8743c', '#ffe0a0'], ['#4f8f9c', '#d8fff2'], ['#8a6ab8', '#ecdcff'], ['#7f9a5c', '#f0ffc4'], ['#c06a86', '#ffe0da']];
const bottle = (k) => art(`f bottle ${k}`, 120, 220, (c) => {
  const [base, lit] = TONES[k % 5];
  const h = [150, 124, 166][k % 3];
  const w = [78, 88, 66][k % 3];
  body(c, (q) => q.roundRect(60 - w / 2, 214 - h, w, h, 12), base, fade(60 + w / 2, 0, 60 - w * 0.1, 0, lit, 0.9), fade(60 - w / 2, 0, 60 - w * 0.05, 0, '#2a1f58', 0.75));
  body(c, (q) => q.roundRect(60 - w * 0.36, 214 - h - 30, w * 0.72, 32, 6), '#e9dcd0', fade(60 + w / 2, 0, 50, 0, '#ffffff', 0.7), fade(60 - w / 2, 0, 60, 0, '#6a5a90', 0.7));
  form(c, (q) => q.rect(60 - w / 2, 214 - h * 0.66, w, h * 0.38), '#f6ead2', fade(60 - w / 2, 0, 60, 0, '#a890b0', 0.5));
  for (const [y, k2] of [[0.54, 0.5], [0.42, 0.34]]) form(c, (q) => q.roundRect(60 - w * k2 / 2, 214 - h * y, w * k2, 6, 3), '#6a5a90');
}, 1);
/** One candle on the sheet, (x, base) = its foot, top = where the flame stands. ink 0 = it burns … 1 = a drawing in ink */
function clockOn(ctx, t, i, x, base, top, ink) {
  const live = 1 - ink;
  const wide = 34;
  if (live > 0) {
    halo(ctx, x, top - 22, 86, '#ff9e3c', 0.75 * live, { grain: 0.25 });
    faded(ctx, live, (c) => {
      body(c, (q) => q.roundRect(x - wide / 2, top, wide, base - top, 5), '#e6c088', fade(x, top - 10, x, top + 90, '#fff6d2', 0.9), fade(x - wide / 2, 0, x + 2, 0, '#8a5a70', 0.6));
      const f = Math.sin(t * 9 + i * 2.1) * 2.4;
      form(c, (q) => blob(q, [[x, top + 2], [x + 11, top - 14], [x + f + 4, top - 32], [x + f, top - 50, 1], [x + f - 5, top - 32], [x - 11, top - 14]]), '#ffc04e');
      form(c, (q) => blob(q, [[x, top], [x + 6, top - 10], [x + f * 0.7, top - 30, 1], [x - 6, top - 10]]), '#fffbe6');
    });
  }
  if (ink > 0) lineOf(ctx, [[x - wide / 2, base], [x - wide / 2, top + 4], [x - wide / 2 + 6, top], [x + wide / 2 - 6, top], [x + wide / 2, top + 4], [x + wide / 2, base]], [[4.5, '#33265e', ink]]);
  if (ink > 0) { ctx.save(); ctx.globalAlpha *= ink; ctx.strokeStyle = '#33265e'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.beginPath(); blob(ctx, [[x, top - 2], [x + 10, top - 15], [x, top - 48, 1], [x - 10, top - 15]]); ctx.stroke(); ctx.restore(); }
}
/**
 * come 0..1 = the bottles are there · shake 0..1 = the flames over the bottles tremble · food, shoes 0..1 = they arrive on the right · rise 0..1 = the right half climbs step by step · word 0..1 = YOUNGER
 * paper 0..1 = the sheet is seen · wipe = page x up to which the hand has passed · hold = [x, y] of the hand, null = none
 */
export function windowSill(ctx, t, { come = () => 1, shake, food, shoes, rise, word, paper, wipe = -1e4, hold = null, flames = 1 }) {
  room(ctx);
  // the sheet, thin enough for the evening to shine through
  const solid = 0.3 + 0.62 * paper;
  if (flames > 0) sheetAt(ctx, SHEET, solid * flames, paper);
  const base = SHEET.y + SHEET.h - 34;
  const line = base - FLAT + 34;
  if (flames > 0) lineOf(ctx, [[SHEET.x + 34, line], [SHEET.x + SHEET.w - 34, line]], [[4, mixHex('#fff0c0', '#8a6ab0', step(paper)), 0.75 * flames]]);
  for (let i = 0; i < FLAMES; i++) {
    const x = flameX(i);
    const left = i < 8;
    const wobble = left ? 26 * shake * Math.sin(t * (4.2 + (i % 3)) + i * 2.4) * (i % 2 ? 1 : -1) : 0;
    const k = i - 8;
    const own = left ? 0 : s2(clamp(rise * 1.9 - 0.11 * k));
    const ink = s2(clamp((wipe - x + 40) / 90));
    if (flames > 0) faded(ctx, flames, (c) => clockOn(c, t, i, x, base, line + wobble * (1 - ink) - own * (22 + 13.4 * k), ink));
  }
  if (word > 0) type(ctx, 'YOUNGER', SHEET.x + SHEET.w - 330, SHEET.y + 62, { size: 58, font: 'sans', weight: 700, sp: 8, align: 'right', color: '#33265e', a: word });
  for (let i = 0; i < 9; i++) {
    const k = come(i);
    if (k <= 0) continue;
    const x = 214 + i * 86;
    blot(ctx, x, SILL - 6, 52, 9, '#3a2458', 0.7 * k);
    ctx.drawImage(bottle(i), x - 60, SILL - 220 + 3 + 30 * (1 - k), 120, 220);
  }
  if (food > 0) bowl(ctx, 1170, SILL + 6, 330, food);
  if (shoes > 0) pair(ctx, 1530, SILL + 8, 330, shoes);
  if (hold) hand(ctx, hold[0], hold[1], 700, { pose: POSE.flat, yaw: 178, pitch: 8, roll: -16, look: LOOK.yellow, t, l: 0.2, r: 1, top: 0.8, shade: 0.75, elbow: [hold[0] - 300, 1700] });
}
/** The sheet itself with two strips of tape */
export function sheetAt(ctx, { x, y, w, h }, solid, paper = 1) {
  faded(ctx, solid, (c) => {
    const curl = 22 * paper;
    const shape = [[x, y], [x + w, y], [x + w, y + h - curl], [x + w - curl * 1.4, y + h], [x, y + h]];
    body(c, shape, mixHex('#c99aa0', '#ecdcc8', step(paper)), fade(x + w * 0.9, y + h, x + w * 0.25, y, '#fff3cc', 0.9), rim(shape, '#fff8e4', 10, 0.6 * paper));
    if (paper > 0.1) form(c, [[x + w, y + h - curl], [x + w - curl * 1.4, y + h], [x + w - curl * 1.3, y + h - curl * 1.1]], '#a88aa4');
  });
  if (paper > 0) for (const [px, r] of [[x + 40, -0.5], [x + w - 40, 0.5]]) faded(ctx, 0.85 * paper, (c) => { c.save(); c.translate(px, y + 4); c.rotate(r); form(c, (q) => q.rect(-52, -17, 104, 34), '#e6c48c', fade(60, 0, -20, 0, '#fff4d0', 0.6)); c.restore(); });
}
function bowl(ctx, x, y, w, come) {
  const k = s2(come);
  const dy = 60 * (1 - k);
  blot(ctx, x, y - 4, w * 0.56, 16, '#3a2458', 0.8 * k);
  faded(ctx, clamp(come * 3), (c) => {
    c.translate(0, dy);
    for (const [px, py, r, tones] of [[-104, -196, 50, ['#7f9a4c', '#f0f8a8', '#33466a']], [106, -192, 52, undefined], [4, -214, 56, ['#d8a03c', '#fff2b0', '#7a3a4c']]]) apple(c, x + px, y + py, r, { tones });
    const random = prng(181);
    for (let i = 0; i < 13; i++) { const a = -2.9 + (i / 12) * 2.65; const [px, py] = [x + Math.cos(a) * 138, y - 134 + Math.sin(a) * 46]; body(c, (q) => blob(q, [[px - 34, py + 26], [px - 18, py - 26 - 24 * random()], [px + 16, py - 30 - 18 * random()], [px + 34, py + 24]]), ['#3f7a5c', '#5a9a5c', '#2f6a64'][i % 3], fade(px + 34, py - 40, px - 10, py + 10, '#e0f4a4', 0.7)); }
    const shell = (q) => { q.moveTo(x - w / 2, y - 128); q.bezierCurveTo(x - w * 0.42, y + 8, x + w * 0.42, y + 8, x + w / 2, y - 128); q.closePath(); };
    body(c, (q) => blob(q, [[x - 84, y - 44, 1], [x + 84, y - 44, 1], [x + 72, y - 2, 1], [x - 72, y - 2, 1]]), '#8a4a40', fade(x + 90, y - 20, x - 10, y - 20, '#ffcf98', 0.7)); // its foot stands on the sill
    body(c, shell, '#c87848', fade(x + w * 0.5, y - 120, x - w * 0.1, y - 40, '#ffe4a8', 0.85), fade(x - w * 0.5, y - 60, x - w * 0.02, y - 60, '#4a2450', 0.75));
    lineOf(c, circlePts(x, y - 128, 1, 40, 0).slice(0, 21).map(([px, py]) => [x + (px - x) * w * 0.5, y - 128 + (py - y + 128) * 12]), [[9, '#ffd9a0', 0.8]]);
  });
}
const shoeArt = () => art('f run shoe', 420, 230, (c) => {
  const sole = (q) => blob(q, [[24, 178, 1], [22, 150], [120, 160], [250, 166], [396, 156], [404, 184, 1], [360, 204], [60, 204]]);
  const top = (q) => blob(q, [[26, 166, 1], [30, 64, 1], [78, 50], [118, 62, 1], [176, 94], [250, 114], [350, 124], [400, 152], [398, 168, 1]]);
  body(c, top, '#2f8f94', fade(340, 60, 160, 170, '#d8fff0', 0.8), fade(20, 120, 130, 120, '#1f3a70', 0.7));
  body(c, (q) => blob(q, [[30, 66, 1], [78, 50], [118, 62, 1], [96, 84], [48, 90]]), '#1f3a70');
  for (const [a, b] of [[[150, 128], [96, 162]], [[196, 134], [150, 166]], [[240, 140], [204, 168]]]) lineOf(c, [a, b], [[13, '#ffd98a']]);
  for (let i = 0; i < 4; i++) lineOf(c, [[136 + i * 27, 74 + i * 11], [160 + i * 27, 100 + i * 9]], [[8, '#fff6e0']]);
  body(c, sole, '#fbf0dc', fade(200, 210, 200, 160, '#a88ab0', 0.7));
}, 1);
function pair(ctx, x, y, w, come) {
  const k = s2(come);
  blot(ctx, x, y - 4, w * 0.6, 15, '#3a2458', 0.8 * k);
  for (const [dx, dy] of [[46, -20], [-26, 0]]) ctx.drawImage(shoeArt(), x + dx - w / 2 + 500 * (1 - k), y + dy - w * 0.49, w, (w * 230) / 420);
}
