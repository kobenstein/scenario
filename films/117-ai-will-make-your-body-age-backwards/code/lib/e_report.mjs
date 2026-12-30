// 5.44, 5.45 and 5.48: the printout of the machine. Eleven candles side by side, a line at the height of all the others, a golden flag at the one that burns lower.
import { art, canvas, clamp, form, freeze, halo, H, lin, memo, mix, P, plate, s2, scaled, type, W } from '../../../../bausatz/index.mjs';
import { drop } from './a_blood.mjs';
import { organ, ORGANS } from './chandelier.mjs';
import { faded, lamplight, lineOf, near } from './e_kit.mjs';
import { ageAt, body, candle, fade, flame, hoop, rim } from './signs.mjs';

const INK = '#1d1348';
/** The candles on the sheet: foot, height of the band, thickness */
export const SHEET = { x: 128, step: 157, foot: 806, h: 470, wide: 0.115, rest: 48 };
export const columnAt = (i) => SHEET.x + i * SHEET.step;
export const heightOf = (age) => SHEET.foot - ageAt(age) * SHEET.h;
const TICK = (SHEET.h * 0.86) / 60; // px of one year
const WIDE = 2500;
const STRIP = [26, 922]; // upper and lower edge of the paper on the page
/** One long strip of printer paper on a dark desk, holes along both edges */
const paper = () => art('e report strip', WIDE, H + 240, (c) => {
  c.drawImage(plate(WIDE, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 1000, 1000, 1200, 0.6, 1.2), [[0, '#2c2560'], [0.5, '#5a3f80'], [1, '#b0708c']], { grain: 0.3, seed: 90 }), 0, 0);
  const [top, low] = STRIP;
  form(c, [[0, low + 120], [WIDE, low + 120], [WIDE, low + 176], [0, low + 176]], null, fade(0, low + 118, 0, low + 172, '#0c0a2c', 0.85));
  c.drawImage(plate(WIDE, low - top, (x, y) => 0.12 + 0.88 * near(x - 120, y + top, 1000, 420, 1500, 0.62, 1.3), [[0, '#a8768a'], [0.4, '#d9a898'], [0.75, '#f3d2a6'], [1, '#fff0cf']], { grain: 0.24, seed: 91 }), 0, top + 120);
  c.translate(120, 120);
  form(c, [[-120, top], [WIDE, top], [WIDE, top + 5], [-120, top + 5]], '#fff6e0');
  form(c, [[-120, low - 6], [WIDE, low - 6], [WIDE, low], [-120, low]], '#8a5a78');
  for (const y of [top + 26, low - 24]) {
    for (let k = 0; k < 42; k++) form(c, (q) => q.arc(-90 + k * 60, y, 10, 0, 7), '#33265f', fade(-90 + k * 60, y + 10, -90 + k * 60, y - 8, '#8a5a78', 0.6));
  }
}, 1);
/** A golden pennant with a clip, (x, y) = where it is clipped on. fall 0..1 = it comes off and drops */
function flag(c, x, y, w, { come = 1, fall = 0, t = 0 } = {}) {
  if (come <= 0 || fall >= 1) return;
  const wave = 0.05 * Math.sin(t * 3);
  faded(c, clamp(come * 1.1) * (1 - clamp(fall * 4 - 3)), (q) => scaled(q, x + 60 * fall, y + 620 * fall * fall, (w / 100) * (1 + 0.5 * (1 - clamp(come))), (p) => {
    halo(p, 40, 0, 110, '#ffce5c', 0.6, { grain: 0.25 });
    form(p, [[6, -30], [104, -24], [76, 4], [104, 32], [6, 28]], 'rgba(90,40,90,.3)');
    const cloth = [[0, -36], [100, -30], [72, -2], [100, 26], [0, 22]];
    body(p, cloth, P.g3, fade(0, -36, 80, 20, P.g1, 0.9), rim(cloth, '#8a4a1c', 4, 0.6, { fall: 1 }));
    body(p, (z) => z.roundRect(-16, -48, 24, 82, 7), '#5a3f92', fade(10, -40, -14, 20, '#c9b0e8', 0.8));
  }, wave + 2.2 * fall));
}
const SHARP = 2.4; // the pictures of candles and organs stay sharp in the close view
/** The wax of one candle of the sheet as a picture, without flame and glow: eleven of them drawn anew would take a third of a second */
const waxPicture = (age) => memo(`e report wax ${age}`, () => {
  const [w, h] = [140, SHEET.h + 60];
  const paint = (lit) => { // lit wax with its glow, unlit wax without: the second one cuts the glow off the first
    const [picture, c] = canvas(w * SHARP, h * SHARP);
    scaled(c, 70 * SHARP, (SHEET.h + 30) * SHARP, SHARP, (q) => candle(q, 0, 0, SHEET.h, { age, wide: SHEET.wide, lit, run: 0.35, puddle: 0.35, flameSize: 0.01, glow: 0, tone: 1 }));
    return [picture, c];
  };
  const [picture, c] = paint(1);
  c.globalCompositeOperation = 'destination-in';
  c.drawImage(paint(0)[0], 0, 0);
  return freeze(picture);
});
/** Candle i with its organ and its name on the paper. there 0..1 = printed */
function column(c, i, t, { there, age }) {
  if (there <= 0) return;
  const x = columnAt(i);
  faded(c, there, (q) => {
    q.drawImage(art(`e report organ ${i}`, 140, 140, (o) => { o.translate(70, 70); organ(o, ORGANS[i].id, 0, 0, 104, { warm: 1, own: 0.15 }); }, SHARP), x - 70, 296, 140, 140);
    q.drawImage(waxPicture(age), x - 70, SHEET.foot - SHEET.h - 30, 140, SHEET.h + 60);
    flame(q, x, heightOf(age) + 1, SHEET.h * 0.17, { t: t + i * 1.7, glow: 1.9 });
    const [one, two] = ORGANS[i].label.split(' ');
    type(q, one, x, 844, { size: 28, font: 'sans', weight: 700, align: 'center', color: INK });
    if (two) type(q, two, x, 872, { size: 28, font: 'sans', weight: 700, align: 'center', color: INK });
  });
}
/**
 * chol 0..1 = the line at the top · there(i) 0..1 · lined 0..1 = the line at the height of all the others · flagged 0..1 · nine 0..1 = the nine ticks and what they mean, from close by
 */
export function report(ctx, t, { chol = 1, head = 1, there = () => 1, lined = 1, flagged = 1, nine = 0 }) {
  ctx.drawImage(paper(), -120, -120);
  lamplight(ctx, 'report strip', 1050, 460, 1150, { flat: 0.6, power: 1.8, floor: 0.3, dark: '#4a3570', half: '#c79aa4' }); // only the candles light the sheet
  halo(ctx, 960 + 40 * Math.sin(t * 0.55), 380, 1050, '#ffb85c', 0.2 + 0.03 * Math.sin(t * 6), { flat: 0.3, grain: 0.35 });
  if (nine > 0) halo(ctx, columnAt(10) + 130, heightOf(SHEET.rest) + 60, 340, '#ffb46a', 0.5 * clamp(nine * 2), { flat: 0.7, grain: 0.35 }); // the light goes to the words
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
  c.drawImage(plate(W + 240, H + 240, (x, y) => 0.1 + 0.9 * near(x - 120, y - 120, 760, 420, 1200, 0.8, 1.15), [[0, '#1f1d58'], [0.35, '#40367e'], [0.7, '#80588c'], [1, '#d59a92']], { grain: 0.3, seed: 95 }), 0, 0);
  c.translate(120, 120);
  form(c, [[-120, 946], [W + 120, 946], [W + 120, 1200], [-120, 1200]], '#33296a', fade(600, 940, 900, 1160, '#c98a90', 0.75));
  form(c, [[-120, 690], [W + 120, 690], [W + 120, 704], [-120, 704]], '#2a2460', fade(560, 0, -100, 0, '#a97a9c', 0.7));
  for (let i = 0; i < 6; i++) form(c, [[-20 + i * 210, 704], [-15 + i * 210, 704], [-15 + i * 210, 946], [-20 + i * 210, 946]], '#251f58', fade(-14 + i * 210, 0, -22 + i * 210, 0, '#8a6296', 0.6));
  const { x, y, w, h } = PANEL;
  form(c, (q) => q.rect(x + 20, y + 26, w, h), 'rgba(50,20,80,.4)');
  body(c, (q) => q.rect(x, y, w, h), '#c99888', fade(x + w * 0.1, y + h * 0.2, x + w, y + h, '#f0cfa2', 0.85), fade(x + w, y + h, x + w * 0.5, y + h * 0.4, '#8f5f86', 0.6));
  for (let i = 0; i < 20; i++) form(c, (q) => q.arc(x + 28, y + 30 + i * 48, 8, 0, 7), '#c99a90');
  body(c, (q) => q.roundRect(x + w / 2 - 70, y - 26, 140, 52, 10), '#5a3f92', fade(x + w / 2, y - 30, x + w / 2, y + 26, '#c9b0e8', 0.7));
}, 1);
/** fall 0..1 = the way of the fresh drop from above into the dish · flash 0..1 · moved 0..1 = the flame has climbed to the line · off 0..1 the flag drops · label 0..1 · ring 0..1 = the hoop is there */
export function sixMonths(ctx, t, { fall, flash, moved, off, label, ring = 1, full = fall >= 1 ? 1 : 0 }) {
  ctx.drawImage(roomArt(), -120, -120);
  const { x, y, r } = HOOPAT;
  halo(ctx, x, y, 620, '#bff0ee', 0.35 + 0.5 * flash, { grain: 0.35 });
  const tilt = 0.27;
  // the dish that catches the drop
  form(ctx, (c) => c.ellipse(x + 10, 968, 150, 20, 0, 0, 7), 'rgba(50,20,80,.4)');
  const dish = [[x - 130, 900], [x - 104, 962], [x + 104, 962], [x + 130, 900]];
  body(ctx, dish, '#b9a3d8', fade(x + 130, 900, x - 60, 960, '#fff3dc', 0.9));
  form(ctx, (c) => c.ellipse(x, 900, 130, 20, 0, 0, 7), '#efe2ee', fade(x, 920, x, 880, '#a98cc8', 0.6));
  if (full > 0) form(ctx, (c) => c.ellipse(x, 902, 84 * full, 12 * full, 0, 0, 7), '#ef9a3c', fade(x + 70, 890, x - 20, 906, '#ffe39a', 0.8));
  hoop(ctx, x, y, r, { tilt, part: 'back', t, thick: 0.03, lit: ring });
  if (fall > 0 && fall < 1) { const sink = s2(lin(0.93, 1, fall)); faded(ctx, s2(lin(0, 0.14, fall)) * (1 - 0.7 * sink), (c) => drop(c, x, mix(-70, 880, fall ** 1.6), 44 * (1 - 0.6 * sink), 1.25)); }
  hoop(ctx, x, y, r, { tilt, part: 'front', t, thick: 0.03, lit: ring, scan: 0.35 + 0.65 * flash, scanDepth: 0.75 });
  // a line of light from the machine to the sheet
  if (flash > 0) faded(ctx, flash, (c) => lineOf(c, [[x + r, y], [x + r + 90, y - 40], [PANEL.x + 40, levelBig(57)], [BIG.x - 100, levelBig(57)]], [[22, '#bff0ee', 0.4], [6, '#f4fffb']], { curved: true }));
  if (label > 0) for (const [i, line] of ['SIX MONTHS', 'LATER'].entries()) type(ctx, line, 104, 132 + i * 58, { size: 46, font: 'sans', weight: 700, sp: 4, color: '#fbeed6', a: label });
  // the sheet: one candle, one line
  const level = levelBig(48);
  const tick = (BIG.h * 0.86) / 60;
  for (let k = 0; k <= 12; k++) lineOf(ctx, [[BIG.x + 130, level + k * tick], [BIG.x + (k % 9 === 0 ? 186 : 160), level + k * tick]], [[4, INK, 0.75]]);
  lineOf(ctx, [[PANEL.x + 60, level], [PANEL.x + PANEL.w - 40, level]], [[13, '#fff6dc', 0.8], [6, '#8a5ab0']]);
  type(ctx, 'THE REST OF YOU', PANEL.x + PANEL.w - 44, level - 22, { size: 30, font: 'sans', weight: 700, sp: 3, align: 'right', color: '#4a2580' });
  if (moved > 0) halo(ctx, BIG.x, level - 70, 380, '#ffd98a', 0.7 * moved, { grain: 0.3 });
  candle(ctx, BIG.x, BIG.foot, BIG.h, { t, age: mix(57, 48, moved), wide: BIG.wide, lit: 1, run: 0.5 - 0.4 * moved, puddle: 0.4, flameSize: 0.15, glow: 2 });
  organ(ctx, 'immune', PANEL.x + 130, 150, 120, { warm: 1, own: 0.2 });
  type(ctx, 'IMMUNE SYSTEM', PANEL.x + 216, 166, { size: 46, font: 'sans', weight: 700, sp: 3, color: INK });
  flag(ctx, BIG.x + 96, levelBig(57) + 60, 170, { fall: off, t });
}
