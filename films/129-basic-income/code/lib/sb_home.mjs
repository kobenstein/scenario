// S.55 to S.58, one move of the camera: your kitchen at twenty past ten on a Monday. Then the walls fall away and you stand on the poster of Geneva. Its second half is laid in gold, the first stays an outline.
import { art, canvas, form, halo, kf, lin, mix, orb, P, personF, prng, q4, rgba, sh, type, widthOf, withUnit, xo } from '../../../../bausatz/index.mjs';
import { above, flatOn } from './s2_parts.mjs';
import { skewed } from './s3b_parts.mjs';
import { folk } from './s6_parts.mjs';
import { mug, TONE, WHO } from './signs.mjs';
import { belongings, DAWN, DAWN_STOPS, glow, ground, inside, motes, outlined, nightfall, officeBox, placed, PRINT, rect, settle, stroke } from './sb_parts.mjs';

// ── the poster on the ground, in metres. The kitchen stands on it, its far left corner at 0/0 ──
const ROOM = { w: 6.2, d: 3.4, h: 2.72 };
const CLOTH = { w: 42, h: 23.4 };
const ROWS = [['WHAT WOULD', 520, 5.0], ['YOU DO', 520, 10.1], ['IF YOUR INCOME WERE', 400, 15.2], ['TAKEN CARE OF?', 470, 20.4]];
let measured = null;
/** Every letter of the poster: { ch, x, w, row, word } in metres on the cloth */
const letters = () => {
  if (measured) return measured;
  const [, c] = canvas(8, 8);
  let word = -1;
  measured = ROWS.flatMap(([text, size, y], row) => {
    const style = { size, sp: 6 };
    const left = CLOTH.w / 2 - widthOf(c, text, style) / 200;
    return [...text].map((ch, i) => {
      if (i === 0 || text[i - 1] === ' ') word++;
      const x = left + widthOf(c, text.slice(0, i), style) / 100;
      return { ch, row, y, size, word, x, w: widthOf(c, ch, style) / 100 };
    }).filter(({ ch }) => ch !== ' ');
  });
  return measured;
};
/** Where the cloth begins in the metres of the kitchen: the kitchen stands on the D of DO */
const origin = () => { const d = letters().find(({ ch, row }) => row === 1 && ch === 'D'); return [ROOM.w / 2 - d.x - d.w / 2, ROOM.d / 2 + 0.3 - d.y + d.size * 0.0035]; };
const UNITS = 40; // px per metre in the pictures below
const PAD = 40;
/** The letters of half 0 or 1 as a flat picture. kind 'ink' | 'line' | 'gold' | 'light' */
const lettersArt = (half, kind) => art(`129k poster ${half} ${kind}`, CLOTH.w * UNITS, CLOTH.h * UNITS, (c) => {
  c.scale(UNITS / 100, UNITS / 100);
  for (const { ch, x, y, size, row } of letters()) {
    if ((row < 2 ? 0 : 1) !== half) continue;
    if (kind === 'line') { type(c, ch, x * 100, y * 100, { size, color: rgba('#fff0cc', 0.06) }); outlined(c, ch, x * 100, y * 100, { size, width: 11, colour: '#fff0d0' }); continue; }
    if (kind === 'gold') { type(c, ch, x * 100 + 16, y * 100 + 22, { size, color: rgba('#2a1420', 0.55) }); type(c, ch, x * 100 + 7, y * 100 + 10, { size, color: '#7a4316' }); }
    type(c, ch, x * 100, y * 100, { size, color: { ink: '#1b1530', gold: '#e6a834', light: '#fff0b8' }[kind] });
  }
  if (kind === 'gold') { c.globalCompositeOperation = 'source-atop'; form(c, rect(0, 0, CLOTH.w * 100, CLOTH.h * 100), null, sh(3600, 1100, 900, 2300, '#ffe9a8', 0.75)); }
}, 1);

// ── Geneva from above ──
const TOWN = { w: 96, h: 64, x: -27, y: -20.5 }; // metres, from the corner of the cloth
const townArt = () => art('129k geneva', TOWN.w * UNITS, TOWN.h * UNITS, (c) => {
  const [w, h] = [TOWN.w * UNITS, TOWN.h * UNITS];
  c.drawImage(ground('k geneva ground', w / 2, h / 2, [[1250, 420, 620, 1.7, 0.42], [500, 900, 500, 1.4, 0.12]], { stops: [[0, '#2a2348'], [0.3, '#4c3a5c'], [0.6, '#7d5862'], [0.85, '#b98a72'], [1, '#e8bf90']], low: 0.26, seed: 1190 }), 0, 0, w, h);
  const chance = prng(77);
  // the lake at the upper edge with its quay
  form(c, (q) => { q.moveTo(0, 0); q.lineTo(w, 0); q.lineTo(w, 470); q.bezierCurveTo(w * 0.8, 590, w * 0.6, 560, w * 0.42, 500); q.bezierCurveTo(w * 0.25, 440, w * 0.1, 470, 0, 420); q.closePath(); }, '#3a5f92', sh(w * 0.62, 0, w * 0.5, 620, '#9fc4dc', 0.6), sh(0, 200, 1500, 260, '#1f2f62', 0.7));
  c.save(); Object.assign(c, { strokeStyle: '#e8d0b0', lineWidth: 16 }); c.beginPath(); c.moveTo(0, 424); c.bezierCurveTo(w * 0.1, 474, w * 0.25, 444, w * 0.42, 504); c.bezierCurveTo(w * 0.6, 564, w * 0.8, 594, w, 474); c.stroke(); c.restore();
  for (let i = 0; i < 120; i++) { const [x, y] = [chance() * w, 20 + chance() * 380]; form(c, rect(x, y, 30 + 70 * chance(), 3), rgba('#f4e4d0', 0.2 + 0.25 * chance())); }
  // roofs round the square, each with its shadow to the lower left
  const roof = (x, y, rw, rh, tone) => { form(c, [[x, y], [x - 46, y + 46], [x - 46, y + rh + 46], [x + rw - 46, y + rh + 46], [x + rw, y + rh]], rgba('#17132e', 0.6)); form(c, rect(x, y, rw, rh), tone, sh(x + rw, y, x + rw * 0.4, y + rh * 0.6, '#f4c8a0', 0.75)); form(c, [[x, y + rh], [x + rw, y + rh], [x + rw - rh * 0.4, y + rh / 2], [x + rh * 0.4, y + rh / 2]], rgba('#2a2048', 0.34)); };
  for (let i = 0; i < 15; i++) roof(-60 + i * 268 + 30 * chance(), 2290 + 60 * chance(), 210 + 30 * chance(), 170 + 30 * chance(), ['#8a5a62', '#74547a', '#9a6a5c', '#5f5484'][i % 4]);
  for (let i = 0; i < 6; i++) { roof(30 + 20 * chance(), 620 + i * 268, 190 + 60 * chance(), 218, ['#74547a', '#9a6a5c', '#5f5484'][i % 3]); roof(w - 290 + 20 * chance(), 620 + i * 268, 220 + 40 * chance(), 218, ['#9a6a5c', '#5f5484', '#8a5a62'][i % 3]); }
  // rails of the tram along the lower side
  for (const y of [2150, 2172]) form(c, rect(0, y, w, 5), '#d9b8a0');
  // trees along the square, from above
  const crown = (x, y, r) => { form(c, (q) => q.ellipse(x - r * 0.9, y + r * 0.9, r * 1.1, r, -0.7, 0, 7), rgba('#17132e', 0.5)); const bumps = Array.from({ length: 7 }, (_, k) => [x + r * 0.5 * Math.cos(k * 0.9), y + r * 0.5 * Math.sin(k * 0.9), r * (0.5 + 0.16 * chance())]); form(c, (q) => bumps.forEach(([a, b, e]) => { q.moveTo(a + e, b); q.arc(a, b, e, 0, 7); }), ['#4a7a72', '#5f8a6c', '#7a8a62'][Math.floor(chance() * 3)], orb(x + r * 0.5, y - r * 0.5, r * 1.3, '#ffe4a8', 0.85)); };
  for (let i = 0; i < 27; i++) { crown(520 + i * 108 + 20 * chance(), 660 + 60 * Math.sin(i * 0.24) + 14 * chance(), 40 + 12 * chance()); crown(470 + i * 112 + 20 * chance(), 2040 + 16 * chance(), 40 + 12 * chance()); }
  for (let i = 0; i < 10; i++) { crown(410 + 24 * chance(), 800 + i * 122, 42 + 12 * chance()); crown(w - 420 + 24 * chance(), 800 + i * 122, 42 + 12 * chance()); }
  // the cloth lies on the ground
  const [x, y, cw, ch] = [-TOWN.x * UNITS, -TOWN.y * UNITS + 0, CLOTH.w * UNITS, CLOTH.h * UNITS];
  form(c, rect(x - 14, y + 16, cw + 6, ch + 4), rgba('#17132e', 0.55));
}, 0.8);
const clothArt = () => art('129k cloth', CLOTH.w * 20, CLOTH.h * 20, (c) => { c.drawImage(ground('k cloth', CLOTH.w * 20, CLOTH.h * 20, [[600, 90, 330, 1.7, 0.4]], { stops: [[0, '#3c355e'], [0.4, '#665d86'], [0.75, '#a08aa0'], [1, '#dcbfae']], low: 0.3, seed: 1191 }), 0, 0); }, 2);

const nearArt = () => art('129k cloth near', 1920, 960, (c) => { c.drawImage(ground('k cloth near', 1920, 960, [[980, 380, 460, 1.8, 0.4]], { stops: [[0, '#3c355e'], [0.4, '#665d86'], [0.75, '#a08aa0'], [1, '#dcbfae']], low: 0.3, seed: 1195 }), 0, 0); }, 1);

// ── the kitchen ──
const WALL = 330; // units per metre of its pictures
const PANE = { x: 150, y: 120, w: 610, h: 450 };
const FACE = { x: 1010, y: 236, r: 112 };
const SHEET = { x: 1236, y: 104, w: 300, h: 420 };
const wallArt = () => art('129k kitchen', ROOM.w * WALL, ROOM.h * WALL, (c) => {
  const [w, h] = [ROOM.w * WALL, ROOM.h * WALL];
  c.drawImage(ground('k kitchen wall', Math.ceil(w), Math.ceil(h), [[1080, 380, 560, 1.35, 0.6]], { stops: [[0, '#241f48'], [0.3, '#4a3e6e'], [0.6, '#8a6a80'], [0.85, '#d99a7c'], [1, '#ffd9a4']], low: 0.16, seed: 1192 }), 0, 0);
  form(c, rect(0, 0, w, 26), '#3a3160', sh(1000, 30, 1000, 0, '#e0a88c', 0.5));
  // the window
  form(c, rect(PANE.x - 26, PANE.y - 26, PANE.w + 52, PANE.h + 52), '#6a5584', sh(PANE.x + PANE.w + 60, PANE.y, PANE.x + PANE.w * 0.6, PANE.y + 200, '#ffd9ac', 0.8));
  c.save(); c.beginPath(); c.rect(PANE.x, PANE.y, PANE.w, PANE.h); c.clip();
  c.drawImage(ground('k kitchen sky', PANE.w, PANE.h, [[390, 230, 210, 1.7, 0.85]], { stops: DAWN_STOPS, low: 0.36, seed: 1193 }), PANE.x, PANE.y);
  form(c, (q) => q.arc(PANE.x + 390, PANE.y + 210, 46, 0, 7), '#fffbe8');
  const chance = prng(5); for (let i = 0; i < 9; i++) { const high = 60 + 90 * chance(); form(c, rect(PANE.x + i * 74 - 20, PANE.y + PANE.h - high, 70, high), '#7a5c88', sh(PANE.x + 390, 0, PANE.x + (i > 4 ? 700 : 100), 0, '#ffc89c', 0.7)); }
  c.restore();
  for (const x of [PANE.x + PANE.w * 0.33, PANE.x + PANE.w * 0.67]) form(c, rect(x - 7, PANE.y, 14, PANE.h), '#6a5584', sh(x + 8, 0, x - 4, 0, '#ffd9ac', 0.7));
  form(c, rect(PANE.x - 60, PANE.y + PANE.h + 20, PANE.w + 120, 26), '#8a6f90', sh(0, PANE.y + PANE.h + 14, 0, PANE.y + PANE.h + 40, '#ffe6bc', 0.9));
  // the counter with sink and drawers, the cooker, two shelves
  form(c, rect(0, 640, 900, 260), '#4d5c8c', sh(960, 640, 300, 860, '#c9a2ac', 0.5), sh(0, 900, 0, 760, '#1f2450', 0.6));
  form(c, rect(-10, 618, 930, 30), '#c9a07a', sh(0, 612, 0, 646, '#fff0cc', 0.8));
  for (let i = 0; i < 4; i++) { form(c, rect(24 + i * 222, 676, 200, 196), rgba('#2a2f62', 0.35), sh(24 + i * 222 + 210, 676, 24 + i * 222 + 120, 780, '#e8bca4', 0.35)); form(c, rect(94 + i * 222, 700, 60, 8), '#ffd9a4'); }
  stroke(c, [[430, 618], [430, 540], [450, 516], [486, 520], [492, 552]], '#b9c4e0', 13, { smooth: 30 }); // the tap
  form(c, rect(1640, 610, 420, 290), '#59608e', sh(1630, 600, 1820, 800, '#e8bca4', 0.6), sh(0, 900, 0, 760, '#1f2450', 0.6)); form(c, rect(1690, 690, 320, 150), '#1d2048', sh(1690, 690, 1840, 800, '#8f86b0', 0.5));
  for (let i = 0; i < 4; i++) form(c, (q) => q.arc(1712 + i * 66, 650, 14, 0, 7), '#d9cbe0');
  form(c, rect(1700, 590, 130, 22), '#2a2a55'); form(c, (q) => { q.moveTo(1702, 588); q.quadraticCurveTo(1700, 500, 1766, 494); q.quadraticCurveTo(1830, 500, 1828, 588); q.closePath(); }, '#b9866a', sh(1690, 480, 1790, 580, '#ffe0b8', 0.9)); stroke(c, [[1722, 500], [1766, 444], [1812, 500]], '#4a3a5c', 11, { smooth: 20 }); // the kettle
  for (const [y, things] of [[250, 5], [400, 6]]) { form(c, rect(1650, y, 360, 16), '#a8846c', sh(0, y - 4, 0, y + 14, '#ffe6bc', 0.8)); for (let i = 0; i < things; i++) { const [tw, th] = [34 + 14 * chance(), 56 + 40 * chance()]; form(c, (q) => q.roundRect(1664 + i * 58, y - th, tw, th, 8), ['#6f8fae', '#d9b98c', '#8a6a94', '#5f9a94'][(i + things) % 4], sh(1664 + i * 58 - 10, 0, 1664 + i * 58 + tw, 0, '#ffe6c8', 0.7)); } }
  // the round face of the clock
  form(c, (q) => q.arc(FACE.x + 9, FACE.y + 14, FACE.r + 16, 0, 7), rgba('#1c1838', 0.4));
  form(c, (q) => q.arc(FACE.x, FACE.y, FACE.r + 16, 0, 7), '#33507a', sh(FACE.x - 130, FACE.y - 60, FACE.x + 40, FACE.y + 40, '#c9d8f0', 0.8));
  form(c, (q) => q.arc(FACE.x, FACE.y, FACE.r, 0, 7), '#f0dfc4', orb(FACE.x - 40, FACE.y - 40, FACE.r * 1.2, '#fffaf0', 0.9));
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; const big = i % 3 === 0; stroke(c, [[FACE.x + 96 * Math.sin(a), FACE.y - 96 * Math.cos(a)], [FACE.x + (big ? 76 : 84) * Math.sin(a), FACE.y - (big ? 76 : 84) * Math.cos(a)]], PRINT, big ? 10 : 6); }
  // the sheet of the day: ruled, and nothing on it
  form(c, rect(SHEET.x + 10, SHEET.y + 16, SHEET.w, SHEET.h), rgba('#1c1838', 0.4));
  form(c, rect(SHEET.x, SHEET.y, SHEET.w, SHEET.h), '#e6d6ba', sh(SHEET.x - 40, SHEET.y, SHEET.x + 260, SHEET.y + 260, '#fffaf0', 0.8), sh(SHEET.x + 330, SHEET.y + 450, SHEET.x + 200, SHEET.y + 280, '#a08aa4', 0.6));
  form(c, rect(SHEET.x, SHEET.y, SHEET.w, 34), '#2f8f96', sh(SHEET.x, 0, SHEET.x + 260, 0, '#d2fff0', 0.6));
  for (let i = 0; i < 6; i++) form(c, rect(SHEET.x + 28, SHEET.y + 178 + i * 38, SHEET.w - 56, 4), rgba(PRINT, 0.35));
}, 1.35);
const sideArt = (side) => art(`129k kitchen side ${side}`, ROOM.d * 100, ROOM.h * 100, (c) => { form(c, rect(0, 0, ROOM.d * 100, ROOM.h * 100), '#6a5580', sh(side < 0 ? 0 : 340, 0, 170, 160, '#f0b890', 0.6), sh(0, 290, 0, 160, '#2a2450', 0.6)); if (side > 0) { form(c, rect(90, 50, 110, 222), '#8a5f5c', sh(80, 60, 190, 160, '#ffd9ac', 0.6)); form(c, (q) => q.arc(186, 170, 5, 0, 7), '#ffe0a0'); } }, 1.5);

const flies = (s) => s.w('that poster') - 0.1; // the walls let go
const camera = (t, s) => {
  const [ox, oy] = origin();
  const mid = [ox + CLOTH.w / 2, oy + CLOTH.h / 2];
  const calm = (u) => u;
  const crane = (u) => u * u * u * (10 - 15 * u + 6 * u * u);
  const [x, y, z, tilt] = kf(t, [
    [s.a - 0.6, [3.35, 1.0, Math.log(396), 0.13]], [s.w('past') - 0.1, [3.1, 1.0, Math.log(362), 0.14]], [s.w('Monday') + 0.2, [3.3, 1.0, Math.log(372), 0.145]], [s.w('nothing') - 0.1, [3.0, 1.0, Math.log(345), 0.16]], [s.r('S.56') - 0.25, [3.1, 1.02, Math.log(338), 0.17], calm],
    [s.w('Geneva') + 0.3, [mid[0] + 2, mid[1] - 7.4, Math.log(26), 0.94], crane], [s.w('whole') - 0.1, [mid[0] + 1.6, mid[1] - 6.6, Math.log(27), 0.96], calm], [s.w('second') - 0.1, [mid[0] - 0.2, mid[1] - 0.6, Math.log(39), 1.03]], [s.w('taken') - 0.2, [mid[0], mid[1] - 0.1, Math.log(40.5), 1.05], calm], [s.b + 0.8, [mid[0], mid[1], Math.log(42), 1.06], calm],
  ]);
  const high = lin(0.17, 1, tilt);
  return above({ tilt, k: Math.exp(z), at: [x, y], px: [960, mix(905, 470, high)] });
};
/** Something flat between three points of the room, w × h of its own units */
const board = (ctx, o, ax, ay, w, h, draw) => { const area = Math.abs((ax[0] - o[0]) * (ay[1] - o[1]) - (ax[1] - o[1]) * (ay[0] - o[0])); if (area > 60) skewed(ctx, o, ax, ay, w, h, draw); };
const TABLE = { x: 3.95, y: 1.75, w: 1.75, d: 0.85, h: 0.76 };
/** Where you stand, in metres: first in the kitchen, then you walk down to the golden half */
const youAt = (t, s) => { const go = q4(lin(s.w('whole') - 0.2, s.w('second') + 0.5, t)); const [, oy] = origin(); return { x: mix(2.72, 0.4, go), y: mix(2.35, oy + 10.95, go), go }; };
const CROWD = (() => { const chance = prng(41); const list = []; for (let i = 0; i < 46; i++) { const side = i % 4; const u = chance(); list.push({ i, x: side === 0 ? -1.2 - 2.6 * chance() : side === 1 ? CLOTH.w + 1.2 + 2.6 * chance() : -1 + u * (CLOTH.w + 2), y: side < 2 ? 1 + 21 * u : side === 2 ? -1 - 1.6 * chance() : CLOTH.h + 1.1 + 1.5 * chance() }); } return list.sort((a, b) => a.y - b.y); })();

export function homeShot(ctx, t, s) {
  const S = camera(t, s);
  const { p, k, tilt } = S;
  const [ox, oy] = origin();
  const off = flies(s);
  const fold = q4(lin(off, off + 0.85, t));
  const gone = lin(off + 0.55, off + 1.35, t) ** 2 * 60;
  const out = settle(off, off + 0.5, t);
  form(ctx, rect(0, 0, 1920, 1080), '#17132e');
  // the town and the poster lie under everything
  if (tilt > 0.18) S.floor(ctx, 0, (c) => c.drawImage(townArt(), ox + TOWN.x, oy + TOWN.y, TOWN.w, TOWN.h));
  S.floor(ctx, 0, (c) => c.drawImage(clothArt(), ox, oy, CLOTH.w, CLOTH.h));
  if (k > 170) { ctx.save(); ctx.globalAlpha *= settle(170, 300, k); S.floor(ctx, 0, (c) => c.drawImage(nearArt(), -5, -2, 16, 8)); ctx.restore(); }
  const [peel, lay] = [s.w('whole') - 0.1, s.w('second') - 0.12];
  const hollow = settle(peel, peel + 0.7, t);
  if (k > 150) S.floor(ctx, 0, (c) => { c.translate(ox, oy); c.scale(0.01, 0.01); for (const { ch, x, y, size, row } of letters()) if (row < 3) type(c, ch, x * 100, y * 100, { size, color: '#1b1530' }); });
  else S.floor(ctx, 0, (c) => {
    c.translate(ox, oy);
    const sheet = (half, kind, a) => { if (a <= 0) return; c.save(); c.globalAlpha *= a; c.drawImage(lettersArt(half, kind), 0, 0, CLOTH.w, CLOTH.h); c.restore(); };
    sheet(0, 'ink', 1 - hollow); sheet(0, 'line', hollow); sheet(1, 'ink', 1 - lin(lay + 0.9, lay + 1.3, t));
  });
  // the second half is laid in gold, letter by letter, and lights up with the voice
  const leaves = homeShot.leaves ?? 0; // on the way to the calculator the words travel on their own
  if (t > lay && leaves < 1) {
    ctx.save();
    ctx.globalAlpha *= 1 - leaves;
    const list = letters().filter(({ row }) => row > 1);
    const said = [s.r('S.58'), s.w('your income'), s.w('income were'), s.w('were taken'), s.w('taken care'), s.w('care of'), s.w('care of') + 0.32];
    list.forEach(({ x, y, size, w, word }, i) => {
      const from = lay + 0.036 * i;
      const down = lin(from, from + 0.4, t);
      if (down <= 0) return;
      const z = 0.9 * (1 - down) ** 2; // it comes down on its own place and never over another word
      const seen = Math.min(1, down * 3);
      const cut = [(x - 0.1) * UNITS, (y - size * 0.0082) * UNITS, (w + 0.2) * UNITS, size * 0.0105 * UNITS];
      const at = [x - 0.1, y - size * 0.0082, w + 0.2, size * 0.0105];
      if (z > 0.05) S.floor(ctx, 0, (c) => { c.translate(ox, oy); c.globalAlpha *= 0.4 * down * seen; c.drawImage(lettersArt(1, 'ink'), ...cut, at[0] - z * 0.3, at[1] + z * 0.3, at[2], at[3]); });
      S.floor(ctx, z, (c) => { c.translate(ox, oy); c.globalAlpha *= seen; c.drawImage(lettersArt(1, 'gold'), ...cut, ...at); });
      const lit = settle(said[word - list[0].word] - 0.08, said[word - list[0].word] + 0.16, t);
      if (lit > 0) { S.floor(ctx, 0, (c) => { c.translate(ox, oy); c.globalAlpha *= 0.85 * lit; c.drawImage(lettersArt(1, 'light'), ...cut, ...at); }); const [gx, gy] = p(ox + x + w / 2, oy + y - size * 0.0035); glow(ctx, gx, gy, k * 3.6, P.g1, 0.36 * lit, { flat: 0.7 }); }
    });
    ctx.restore();
  }
  // the light of the window on the floor
  if (tilt < 0.6) { ctx.save(); ctx.globalAlpha *= 1 - lin(0.3, 0.6, tilt); form(ctx, flatOn(S, [[1.3, 0.1], [2.9, 0.1], [4.6, 3.4], [2.3, 3.4]]), rgba('#ffe0a8', 0.34)); ctx.restore(); }
  // the walls, hinged at the floor
  const [cos, sin] = [Math.cos(fold * 1.5707), Math.sin(fold * 1.5707)];
  if (gone < 60) {
    const H1 = ROOM.h;
    const away = gone;
    const shadeOf = (c, w, h) => { if (fold > 0) form(c, rect(0, 0, w, h), rgba('#17132e', 0.35 * fold)); };
    for (const side of [-1, 1]) { const x = side < 0 ? 0 : ROOM.w; const reach = (z) => x + side * (z * sin + away); board(ctx, p(reach(H1), 0, H1 * cos), p(reach(H1), ROOM.d, H1 * cos), p(reach(0), 0, 0), ROOM.d * 100, H1 * 100, (c) => { c.drawImage(sideArt(side), 0, 0, ROOM.d * 100, H1 * 100); shadeOf(c, ROOM.d * 100, H1 * 100); }); }
    const top = [-H1 * sin - away, H1 * cos];
    board(ctx, p(0, ...top), p(ROOM.w, ...top), p(0, -away, 0), ROOM.w * WALL, H1 * WALL, (c) => {
      c.drawImage(wallArt(), 0, 0, ROOM.w * WALL, H1 * WALL);
      // ten past, no: twenty past. The long hand takes the last minute when it is said
      const min = 19 + xo(lin(s.w('past') - 0.1, s.w('past') + 0.25, t)) + 0.12 * Math.sin(40 * Math.max(0, t - s.w('past'))) * Math.exp(-9 * Math.max(0, t - s.w('past')));
      for (const [a, l, wide] of [[(min / 60) * 2 * Math.PI, 84, 9], [((10 + min / 60) / 12) * 2 * Math.PI, 56, 13]]) stroke(c, [[FACE.x, FACE.y], [FACE.x + l * Math.sin(a), FACE.y - l * Math.cos(a)]], PRINT, wide);
      const tick = (Math.floor(t * 2) / 2 + 0.5 * xo(lin(0, 0.24, (t * 2) % 1))) * 0.62;
      stroke(c, [[FACE.x - 18 * Math.sin(tick), FACE.y + 18 * Math.cos(tick)], [FACE.x + 88 * Math.sin(tick), FACE.y - 88 * Math.cos(tick)]], '#d08a1e', 4);
      form(c, (q) => q.arc(FACE.x, FACE.y, 10, 0, 7), PRINT);
      const day = lin(s.w('Monday') - 0.12, s.w('Monday') + 0.2, t);
      if (day > 0) inside(c, rect(SHEET.x, SHEET.y + 40, SHEET.w * day, 120), (q) => type(q, 'MONDAY', SHEET.x + SHEET.w / 2, SHEET.y + 122, { size: 86, align: 'center', color: PRINT }));
      const free = lin(s.w('nothing') - 0.05, s.w('nothing') + 0.75, t); // light runs down the empty lines
      if (free > 0) for (let i = 0; i < 6; i++) { const a = Math.sin(Math.PI * lin(0.1 * i, 0.1 * i + 0.45, free)); if (a > 0) form(c, rect(SHEET.x + 28, SHEET.y + 174 + i * 38, SHEET.w - 56, 11), rgba('#f0b83c', a)); }
      // the curtain moves
      for (const [x, dir] of [[PANE.x - 40, 1], [PANE.x + PANE.w + 40, -1]]) { const sway = 20 * Math.sin(t * 1.5 + dir); form(c, (q) => { q.moveTo(x, 80); q.lineTo(x + dir * 120, 80); q.bezierCurveTo(x + dir * 130 + sway, 280, x + dir * 60 + sway, 460, x + dir * 104 + sway * 1.5, 612); q.lineTo(x - dir * 14 + sway, 612); q.closePath(); }, rgba('#c9a0b4', 0.86), sh(PANE.x + 390, 0, x, 0, '#ffe6c4', 0.8)); }
      form(c, rect(PANE.x - 70, 70, PANE.w + 140, 14), '#4a3e6e');
      shadeOf(c, ROOM.w * WALL, H1 * WALL);
    });
  }
  // the people who came to read it
  if (k < 90) for (const { i, x, y } of CROWD) {
    const walk = i % 5 === 0 ? 0.35 * (t - s.r('S.56')) * (i % 2 ? 1 : -1) : 0;
    const [px, py] = p(ox + x + walk, oy + y);
    if (px < -60 || px > 1980 || py < -10 || py > 1150) continue;
    const h = 1.75 * k * 0.78;
    form(ctx, [[px - h * 0.1, py], [px + h * 0.1, py], [px - h * 0.72, py + h * 0.62], [px - h * 0.92, py + h * 0.56]], rgba('#17132e', 0.4));
    ctx.save(); ctx.globalAlpha *= settle(90, 60, k); extraMan(ctx, i, px, py, h, 0.03 * Math.sin(t * 1.3 + i)); ctx.restore();
  }
  // the lake throws its water up
  const [jx, jy] = p(ox + 37, oy - 10.6);
  if (k < 60) {
    const high = 8.5 * k * Math.cos(tilt);
    const wave = (u, n) => 0.16 * k * u * Math.sin(u * 9 - t * 7 + n);
    const [left, right] = [[], []];
    for (let i = 0; i <= 16; i++) { const u = i / 16; const lean = -1.5 * k * u ** 2.4; left.push([jx + lean - k * (0.1 + 0.75 * u ** 1.6) + wave(u, 0), jy - high * Math.sin(1.45 * u)]); right.push([jx + lean + k * (0.1 + 0.42 * u ** 1.6) + wave(u, 2), jy - high * Math.sin(1.45 * u)]); }
    glow(ctx, jx, jy, 2.6 * k, '#e6ecff', 0.35, { flat: 0.4 });
    form(ctx, [...left, ...right.reverse()], rgba('#eef0ff', 0.72), sh(jx - 2.4 * k, 0, jx - 0.4 * k, 0, '#8fa8d8', 0.5));
    for (let i = 0; i < 14; i++) { const u = (t * 0.7 + i / 14) % 1; form(ctx, (c) => c.arc(jx - 1.3 * k - 1.6 * k * u + 5 * Math.sin(i * 3), jy - high * (1 - u * u), 0.12 * k * (1 + u), 0, 7), rgba('#eef0ff', 0.5 * (1 - u))); }
  }
  // the table with what came home from the office
  const T = TABLE;
  form(ctx, flatOn(S, [[T.x - 0.1, T.y + T.d], [T.x + T.w, T.y + T.d], [T.x + T.w - 0.6, T.y + T.d + 0.7], [T.x - 0.8, T.y + T.d + 0.7]]), rgba('#17132e', 0.4));
  for (const [x, y] of [[0.06, 0.06], [T.w - 0.14, 0.06], [0.06, T.d - 0.14], [T.w - 0.14, T.d - 0.14]]) S.box(ctx, [T.x + x, T.y + y, 0], [0.08, 0.08, T.h - 0.05], ['#a86f4c', '#6d4a50', '#4a3450']);
  S.box(ctx, [T.x, T.y, T.h - 0.06], [T.w, T.d, 0.06], ['#d9a06c', '#8f5f4c', '#5a3f4c']);
  { const [lx, ly] = p(T.x + 0.6, T.y + 0.4, T.h); glow(ctx, lx, ly, 0.9 * k, '#ffe6b0', 0.5, { flat: 0.3 }); }
  const squeeze = mix(1, 0.8, lin(0.2, 1, tilt));
  const [bx, by] = p(T.x + 1.28, T.y + 0.5, T.h);
  officeBox(ctx, bx, by, 0.62 * k * squeeze, { den: 1.4, more: belongings });
  // your mug is out of the box now
  const [mx, my] = p(T.x + 0.42, T.y + 0.5, T.h);
  mug(ctx, mx, my, 0.17 * k * squeeze, { steam: 1, t, den: 1.5 });
  // you, the jacket still on
  const me = youAt(t, s);
  const [px, py] = p(me.x, me.y);
  const h = 1.76 * k * mix(1, 0.86, lin(0.2, 1, tilt));
  const reach = mix(0.35, 0.85, lin(0.2, 1, tilt));
  form(ctx, [[px - h * 0.09, py - 2], [px + h * 0.09, py + 2], [px - h * 0.9, py + h * reach], [px - h * 1.12, py + h * reach * 0.9]], rgba('#17132e', 0.45));
  const jacket = settle(s.w('jacket') - 0.2, s.w('jacket') + 0.1, t) * (1 - settle(s.w('jacket') + 0.5, s.w('jacket') + 0.85, t));
  const speed = Math.sin(Math.PI * me.go) ** 0.7;
  const up = settle(off - 0.1, off + 0.5, t);
  personF(ctx, px, py, h, { t, ...WHO.you, ph: me.y * 0.5, amp: 0.9 * speed * (me.go > 0 && me.go < 1 ? 1 : 0), wind: 0.7 * out * (1 - out) * 4 * 0.5, arms: 'carry', loadW: 120, hold: jacket, turn: mix(-0.35 + 0.5 * settle(s.w('past') + 0.3, s.w('on a') + 0.1, t), 0.1, jacket) + 0.1 * Math.sin(t), nod: -0.5 * jacket - 0.4 * up * (1 - me.go) + 0.12 * settle(s.w('nothing') - 0.2, s.w('nothing') + 0.2, t), l: 1, r: 0.45, shade: 0.6 });
  if (tilt < 0.5) motes(ctx, t, { x: 500, y: 120, w: 900, h: 800, count: 24, seed: 8, a: 0.6 * (1 - lin(0.2, 0.5, tilt)) });
  const focus = p(me.x + 1, me.y);
  nightfall(ctx, mix(focus[0], 1000, out), mix(420, 470, out), mix(1350, 1250, out), mix(0.42, 0.62, out), '#17132e');
}
/** One of the many who stand round the poster */
function extraMan(ctx, i, x, y, h, rock) { const n = i % 14; placed(ctx, x, y, h / 1000, rock, (c) => c.drawImage(art(`129k reader ${n}`, 560, 1160, (q) => { q.translate(280, 1120); personF(q, 0, 0, 1000, { t: n, ...folk(n), back: n % 3 ? 1 : 0, away: 0.8, turn: [0.5, -0.5, 0][n % 3], nod: -0.3, l: 0.3, r: 1, shade: 0.7 }); }, 0.12), -280, -1120, 560, 1160)); }
/** Where the golden words are on the screen, for the way to the calculator: [{ text, x, y, size, sp, low }], x = left, y = baseline, low = how flat they look from up there */
export const goldWords = (t, s) => {
  const S = camera(t, s);
  const [ox, oy] = origin();
  const list = letters().filter(({ row }) => row > 1);
  const names = ['IF', 'YOUR', 'INCOME', 'WERE', 'TAKEN', 'CARE', 'OF?'];
  return names.map((text, i) => { const first = list.find(({ word }) => word === list[0].word + i); const [x, y] = S.p(ox + first.x, oy + first.y); return { text, x, y, size: (first.size / 100) * S.k, sp: 0.06 * S.k, low: Math.sin(S.tilt) }; });
};
