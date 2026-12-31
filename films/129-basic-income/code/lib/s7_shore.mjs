// The word BEFORE: two of them that fit exactly (7.21, 7.22), then letters on a promenade before the storm (7.23, 7.24), and the storm itself (7.29).
import { art, form, halo, lin, mix, orb, P, personS, rgba, ring, sh, STRIDE, type, xo } from '../../../../bausatz/index.mjs';
import { chances, crowd, placed, stamp, WHO } from './signs.mjs';
import { filmed, longShadow, rect, track } from './s4_parts.mjs';
import { cloud, enamelSign, line } from './s3b_parts.mjs';
import { rain } from './s4_rain.mjs';
import { ai, blocks, DUSK, EVENING, glow, ground, held, settle, under } from './s7_parts.mjs';

const WORLD = [-300, -520, 4300, 2100]; // x, y, w, h of the painted land
const WALK = 905; // where the letters stand
const WORD = { x: 1010, size: 560 };
const wide = (1183.6 * WORD.size) / 400;
/** The front of the letters */
export const LETTERS = rect(WORD.x - wide / 2, WALK - 0.72 * WORD.size, wide, 0.72 * WORD.size);
const landArt = (storm) => art(`129i shore ${storm}`, WORLD[2], WORLD[3], (c) => {
  const stops = storm ? [[0, '#05081a'], [0.35, '#0f1a38'], [0.65, '#263c5e'], [0.9, '#53708a'], [1, '#a9c0c4']] : EVENING;
  c.drawImage(ground(`shore sky ${storm}`, WORLD[2], WORLD[3], storm ? [[1500, 1200, 1300, 1.6, 0.5]] : [[700, 1260, 900, 1.7, 0.95], [2200, 1250, 900, 1.6, 0.4]], { stops, seed: 750, den: 0.6, low: storm ? 0.04 : 0.12 }), 0, 0, WORLD[2], WORLD[3]);
  c.translate(-WORLD[0], -WORLD[1]);
  // the wall of cloud at the right end of the world
  const [base, lit, dark] = storm ? ['#141f40', '#4a6284', '#070b1c'] : ['#2a3568', '#f0a87a', '#0f1638'];
  for (const [bumps, tone] of [[[[2960, 420, 230], [3190, 210, 270], [3480, 80, 330], [3860, 40, 380], [3080, 640, 260], [3420, 460, 360], [3860, 420, 420], [3300, 700, 340], [3800, 760, 420]], base], [[[3220, 620, 210], [3480, 430, 240], [3800, 300, 280], [3560, 700, 270], [3940, 640, 330]], storm ? '#0c1430' : '#1d2856']]) cloud(c, bumps, tone, lit, dark);
  form(c, rect(2720, 690, 1500, 90), storm ? '#0b1330' : '#1b2550');
  // the sea
  form(c, rect(-400, 742, 4600, 180), storm ? '#13294a' : '#27407c', sh(storm ? 1500 : 500, 700, storm ? 2300 : 2100, 1100, storm ? '#7f9cb0' : '#ffbf80', 0.7));
  const v = chances(752, 300);
  for (let i = 0; i < 90; i++) form(c, rect(-300 + v[i] * 4300, 752 + 126 * v[i + 100] ** 1.4, 60 + 170 * v[i + 200], 3 + 3 * v[i + 100]), rgba(storm ? '#a9c0d8' : '#ffd9a0', 0.4));
  // the promenade with its slabs
  form(c, rect(-400, 872, 4600, 900), storm ? '#1c2c48' : '#3a3a62', sh(storm ? 1500 : 500, 800, storm ? 1900 : 1700, 1500, storm ? '#7f9cb0' : '#f0a870', 0.6), sh(1500, 1700, 1500, 1150, DUSK.ink, 0.8));
  form(c, rect(-400, 866, 4600, 16), storm ? '#5f7a94' : '#c98a78', sh(0, 862, 0, 880, '#ffe2b0', 0.7));
  for (let i = -14; i < 30; i++) form(c, [[1700 + i * 170, 882], [1704 + i * 170, 882], [1704 + i * 560 - 900, 1700], [1692 + i * 560 - 900, 1700]], rgba(DUSK.ink, 0.35));
  for (const y of [930, 1010, 1130]) form(c, rect(-400, y, 4600, 4), rgba(DUSK.ink, 0.3));
  for (let i = 0; i < 24; i++) { const x = -260 + i * 190; form(c, rect(x, 780, 10, 92), storm ? '#33486a' : '#54508a', sh(x - 3, 0, x + 8, 0, '#ffc890', 0.7)); }
  form(c, rect(-400, 776, 4600, 9), storm ? '#4a6284' : '#8a6f94', sh(0, 772, 0, 786, '#ffd9a0', 0.8));
}, 0.6);
/** The second word: only its outline, so that it fits exactly round the first */
const outlineArt = () => art('129i before outline', 1320, 420, (c) => {
  const text = (x, y, color) => type(c, 'BEFORE', 60 + x, 340 + y, { size: 400, sp: 10, color });
  for (let i = 0; i < 32; i++) { const a = (i / 32) * 2 * Math.PI; text(17 * Math.cos(a), 17 * Math.sin(a), '#f4a37c'); }
  c.globalCompositeOperation = 'source-atop';
  form(c, rect(0, 0, 1320, 420), null, sh(0, 20, 300, 360, '#ffe0c0', 0.7), sh(0, 420, 0, 180, '#b3543c', 0.6));
  c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; text(4 * Math.cos(a), 4 * Math.sin(a), '#000'); }
  text(0, 0, '#000');
}, 1.4);
const caseArt = (c) => { form(c, (q) => q.roundRect(4, 20, 92, 66, 9), '#6a4636', sh(0, 10, 60, 60, '#ffc890', 0.8), sh(100, 90, 40, 50, '#241a34', 0.6)); line(c, [[34, 20], [34, 8], [66, 8], [66, 20]], '#6a4636', 7); form(c, rect(44, 40, 12, 14), P.g1); };
/** Somebody who walks along with a briefcase. dir 1 = to the right */
function walker(ctx, t, { x, y, h, who, dir, pace = 90, bag = true, wind = 0, bow = 0 }) {
  const at = x + dir * pace * t;
  const ph = Math.abs(pace * t) / (STRIDE * h);
  longShadow(ctx, at, y, h * 0.8, 1.1, 0.16, DUSK.ink, 0.42);
  ctx.save();
  ctx.translate(at, y);
  held(ctx, `walker ${who} ${wind}`, t, h, (c, now) => personS(c, 0, 0, h, { t: now, ...crowd(who), flip: dir < 0, ph: Math.abs(pace * now) / (STRIDE * h), amp: 1, l: dir > 0 ? 1 : 0.2, r: dir > 0 ? 0.2 : 1, shade: 0.75, wind, bow }), wind && t < 0.8 ? 1e6 : 15);
  ctx.restore();
  if (bag) placed(ctx, at + dir * 0.07 * h, y - 0.42 * h, h / 520, 0.05 * Math.sin(ph * 6.3), (c) => stamp(c, 'shore walker briefcase', 100, 90, caseArt, -50, -8, 1, 1.5));
}
const kioskArt = (c) => {
  form(c, rect(40, 150, 520, 430), '#2c5a50', sh(0, 200, 260, 380, '#ffcf98', 0.7), sh(600, 560, 330, 420, '#0f2030', 0.7));
  form(c, rect(80, 200, 440, 200), '#0e1a2c', orb(300, 280, 260, '#f0b860', 0.8));
  form(c, rect(20, 396, 560, 30), '#a8785a', sh(0, 390, 0, 420, '#ffe6b8', 0.9));
  for (let i = 0; i < 9; i++) form(c, (q) => { const x = 10 + i * 64.4; q.moveTo(x + 8, 96); q.lineTo(x + 72 - 8, 96); q.lineTo(x + 66, 190); q.arc(x + 33, 190, 33, 0, Math.PI); q.closePath(); }, i % 2 ? '#e6dabb' : '#3a8a6a', sh(0, 90, 0, 226, '#fff0d0', 0.5), sh(600, 230, 380, 150, '#1d2a4c', 0.5));
  form(c, rect(20, 84, 560, 16), '#d8c7a0', sh(0, 80, 0, 100, '#ffffff', 0.7));
};
const bagArt = (c) => form(c, (q) => { q.moveTo(12, 14); q.quadraticCurveTo(70, 2, 128, 14); q.quadraticCurveTo(142, 36, 128, 58); q.quadraticCurveTo(70, 68, 12, 58); q.quadraticCurveTo(-2, 36, 12, 14); q.closePath(); }, '#b39a74', sh(10, 0, 70, 50, '#ffe6b8', 0.85), sh(140, 70, 70, 30, '#4a3a4c', 0.7));
const KIOSK = { x: 2230, y: 470 };
export const shoreShot = filmed(track((s) => { const [out, tax] = [s.r('7.23'), s.r('7.24')]; return [
  [s.a - 0.6, 1022, 650, 0.9], [s.w('they both') - 0.1, 1026, 640, 0.875, (u) => u], [out - 0.25, 1030, 630, 0.85, (u) => u], [s.w('people') + 0.2, 1660, 520, 0.6], [tax - 0.15, 1720, 520, 0.61, (u) => u], [s.w('new tax') + 0.1, 2390, 730, 1.18], [s.w('against') + 0.4, 2440, 725, 1.2, (u) => u], [s.b + 0.8, 2690, 610, 0.95]]; }), (ctx, t, s) => {
  ctx.drawImage(landArt(false), WORLD[0], WORLD[1], WORLD[2], WORLD[3]);
  const [out, tax] = [s.r('7.23'), s.r('7.24')];
  // heat lightning inside the cloud, too far away to be heard
  const flash = Math.max(0, Math.sin(t * 3.1) - 0.8) * 4 * lin(out + 0.4, out + 1, t);
  halo(ctx, 3420, 480, 460, '#ffe6c0', 0.42 * flash);
  // the first word stands, the second one is pushed over it
  form(ctx, [[LETTERS[0][0] + 30, WALK], [LETTERS[1][0] + 20, WALK], [LETTERS[1][0] + 420, WALK + 74], [LETTERS[0][0] + 330, WALK + 74]], rgba(DUSK.ink, 0.42));
  const land = s.w('before', 1);
  const fit = ring(t - land - 0.06, 5, 9);
  if (!shoreShot.gone) blocks(ctx, 'BEFORE', WORD.x, WALK, WORD.size, ['#dfe6ff', '#ffe2b0', '#2f55b0'], { deep: 0.085 });
  const slide = q3(lin(s.w('They both') - 0.15, land + 0.06, t));
  const off = mix(-2300, 0, slide) - 14 * fit;
  const k = WORD.size / 400;
  if (slide > 0) ctx.drawImage(outlineArt(), WORD.x - wide / 2 - 60 * k + off, WALK - 340 * k, 1320 * k, 420 * k);
  const leave = settle(out - 0.2, out + 0.8, t);
  // Gemini stands beside the first, Claude pushes the second
  if (leave < 1) {
    const g = xo(lin(s.a - 0.1, s.a + 0.4, t));
    const jump = 40 * Math.max(0, Math.sin(Math.PI * lin(land + 0.05, land + 0.4, t)));
    ai(ctx, 'gemini', LETTERS[1][0] + 124 + 700 * (1 - g), WALK + 60 - jump, 420, { t, flip: true, arms: 'hold', raise: 0.55, turn: -0.4, l: 1, r: 0.3 });
    if (slide > 0) { const x = LETTERS[0][0] - 130 + off; ai(ctx, 'claude', x, WALK + 60, 420, { t, arms: 'reach', raise: 0.25, lean: 40 * (1 - lin(land, land + 0.2, t)), ph: x / (STRIDE * 420), amp: 1 - lin(land - 0.15, land, t), turn: 0.6, l: 0.3, r: 1 }); }
  }
  const v = chances(8, 60);
  const puff = lin(land + 0.04, land + 0.7, t);
  if (puff > 0 && puff < 1) for (let i = 0; i < 24; i++) form(ctx, (c) => c.arc(LETTERS[0][0] + wide * v[i] + 60 * puff * (v[i + 24] - 0.5), WALK + 6 - 90 * puff * v[i + 30], (6 + 14 * v[i + 10]) * (1 - puff), 0, 7), rgba('#ffe2b0', 0.7));
  // the stall with the dike for sale
  form(ctx, [[KIOSK.x + 30, WALK + 118], [KIOSK.x + 560, WALK + 118], [KIOSK.x + 900, WALK + 170], [KIOSK.x + 330, WALK + 170]], rgba(DUSK.ink, 0.45));
  placed(ctx, KIOSK.x, KIOSK.y, 1, 0, (c) => {
    stamp(c, 'dike kiosk', 600, 600, kioskArt, 0, 0, 1, 1.25);
    c.save(); c.beginPath(); c.rect(80, 40, 440, 357); c.clip();
    const calls = 0.5 + 0.5 * Math.sin(t * 6);
    ai(c, 'astra', 300, 612, 420, { t, arms: 'reach', raise: 0.55 + 0.3 * calls * lin(tax, tax + 0.4, t), talk: lin(tax, tax + 0.2, t), turn: 0.5 * Math.sin(t * 2), l: 0.8, r: 0.6 });
    c.restore();
    form(c, rect(20, 396, 560, 30), '#a8785a', sh(0, 390, 0, 420, '#ffe6b8', 0.9));
    enamelSign(c, 300, 28, 520, 120, 'NEW TAX', { size: 104, base: '#1f4a3c', lit: '#8fd0a4', rot: 0.02 * Math.sin(t * 2) + 0.05 * ring(t - s.w('new tax'), 2, 3) });
  });
  for (let row = 0; row < 4; row++) for (let i = 0; i < 5 - row; i++) stamp(ctx, 'sandbag', 140, 68, bagArt, KIOSK.x + 600 + i * 116 + row * 58, WALK + 60 - row * 50, 1, 1.25);
  // everybody has work and walks by
  const wt = t - out;
  for (const one of [
    { x: 2230, y: 1010, h: 300, who: 4, dir: -1, pace: 190 }, { x: 2440, y: 1065, h: 330, who: 9, dir: -1, pace: 175 }, { x: 2760, y: 1000, h: 295, who: 2, dir: -1, pace: 185 }, { x: 4250, y: 1070, h: 335, who: 15, dir: -1, pace: 185 },
    { x: 2400, y: 1090, h: 345, who: 7, dir: 1, pace: 88 }, { x: 3150, y: 1080, h: 340, who: 12, dir: -1, pace: 112 }, { x: 3560, y: 1020, h: 310, who: 18, dir: -1, pace: 125 }]) walker(ctx, wt, one);
  // they have only heard about it: a small cloud in a bubble
  const heard = xo(lin(s.w('heard') - 0.25, s.w('heard') + 0.15, t)) * lin(tax, tax + 0.1, t);
  if (heard > 0) placed(ctx, 2400 + 88 * wt + 90, 640 + 8 * Math.sin(t * 2), heard * 0.95, 0.03 * Math.sin(t * 3), (c) => {
    form(c, (q) => { q.moveTo(-50, 70); q.lineTo(-78, 128); q.lineTo(0, 86); q.closePath(); }, '#f0e8cf');
    form(c, (q) => q.arc(0, 0, 98, 0, 7), '#f0e8cf', orb(-30, -40, 120, '#ffffff', 0.9), sh(100, 110, 10, 10, '#a99fb8', 0.6));
    cloud(c, [[-34, 8, 26], [0, -14, 34], [36, 6, 28], [0, 14, 26]], '#33427c', '#8fa4dc', '#141c44');
  });
}, (t, s) => { const o = lin(s.r('7.23') - 0.2, s.r('7.23') + 0.8, t); return [mix(960, 900, o), 520, mix(1350, 1650, o), mix(0.42, 0.34, o)]; });
const q3 = (u) => (u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2);
export const lettersOutline = shoreShot.on(LETTERS);
export const paintWord = (ctx, { x, y, h }, share) => {
  const size = h / 0.72;
  blocks(ctx, 'BEFORE', x, y + h / 2, size, ['#dfe6ff', '#ffe2b0', '#2f55b0'], { deep: 0.085 });
  const ink = 1 - lin(0.12, 0.6, share); // it is still the ink of the slip
  if (ink > 0) type(ctx, 'BEFORE', x, y + h / 2, { size, sp: size / 40, align: 'center', color: '#22307e', a: ink });
};
export const cloudOutline = shoreShot.on(rect(3010, 170, 420, 560));

// ── 7.29 · the storm is here, and nobody sits down ──
const TABLE = { x: 1640, y: 1010, w: 1240 };
const tableArt = (c) => {
  form(c, [[60, 130], [1180, 130], [1240, 190], [0, 190]], '#4a5a7c', sh(300, 110, 520, 200, '#dfeaf2', 0.8));
  form(c, rect(0, 190, 1240, 22), '#33446a', sh(0, 186, 0, 206, '#a9bcd0', 0.7));
  for (const x of [70, 1130]) form(c, rect(x, 212, 34, 180), '#1c2a4a', sh(x - 4, 0, x + 20, 0, '#6f88ac', 0.6));
};
const chair = (c) => { form(c, (q) => q.roundRect(10, 0, 100, 130, 16), '#3a4f7c', sh(0, -10, 70, 90, '#b4c8dc', 0.7)); form(c, (q) => q.roundRect(4, 136, 112, 24, 10), '#2a3a62', sh(0, 130, 0, 160, '#8fa6c4', 0.6)); form(c, rect(54, 160, 12, 90), '#1a2646'); form(c, (q) => q.ellipse(60, 254, 46, 9, 0, 0, 7), '#1a2646'); };
/** The bolt in world coordinates, the crack in the pane becomes it */
export const boltPoints = [[0.52, -0.02], [0.47, 0.16], [0.545, 0.27], [0.455, 0.47], [0.53, 0.58], [0.44, 0.82], [0.47, 1.02]];
export const stormShot = filmed(track((s) => [[s.a - 0.8, 1780, 640, 0.92], [s.w('nobody'), 1800, 660, 0.96, (u) => u], [s.w('sit') + 0.2, 1960, 800, 1.16], [s.b + 0.8, 2140, 800, 1.2, (u) => u]]), (ctx, t, s) => {
  ctx.drawImage(landArt(true), WORLD[0], WORLD[1], WORLD[2], WORLD[3]);
  const strikes = [s.a - 0.15, s.w('does'), s.w('work something')];
  const flash = strikes.reduce((sum, at) => sum + (t > at ? Math.exp(-(t - at) * 5) * (0.75 + 0.25 * Math.sin(t * 60)) : 0), 0);
  // the letters stand in the water now
  blocks(ctx, 'BEFORE', WORD.x, WALK + 30, WORD.size, ['#4a5f8c', '#a9c0d8', '#16244c'], { deep: 0.085, key: 'wet' });
  for (let i = 0; i < 3; i++) { // waves go over the promenade
    const y = 760 + i * 66;
    form(ctx, (c) => { c.moveTo(-300, 1300); for (let x = -300; x <= 1900; x += 40) c.lineTo(x, y + 0.0009 * Math.max(0, x - 1000) ** 2 + 26 * Math.sin(x / 130 + t * (3 + i) + i * 2)); c.lineTo(1900, 1300); c.closePath(); }, ['#1a3a5c', '#1f4a6c', '#2a5f80'][i], sh(900, y - 50, 900, y + 70, '#b9d4e0', 0.6));
  }
  form(ctx, rect(1200, 900, 2400, 500), null, sh(2300, 880, 2300, 1400, '#1c2c48', 0));
  glow(ctx, 2250, 300, 1400, '#dfeaff', 0.5 * flash);
  // the table at which nobody sits
  under(ctx, TABLE.x + TABLE.w / 2, 1190, 720, 0.55, 0.09);
  const v = chances(91, 80);
  for (let i = 0; i < 5; i++) { const fall = lin(s.w('nobody') + 0.12 * i, s.w('nobody') + 0.5 + 0.12 * i, t) ** 2; placed(ctx, TABLE.x + 130 + i * 220 + 60, 1050, 0.95, (i % 2 ? 1 : -1) * 1.35 * fall * (i === 2 ? 0 : 1), (c) => { c.translate(-60, -254); stamp(c, 'meeting chair', 120, 270, chair, 0, 0, 1, 1.25); }); }
  stamp(ctx, 'meeting table', 1240, 400, tableArt, TABLE.x, 800, 1, 1.25);
  // the calendar for one whole year loses its leaves
  const cal = [TABLE.x + 560, 742];
  form(ctx, [[cal[0] - 9, cal[1]], [cal[0] + 9, cal[1]], [cal[0] + 12, 960], [cal[0] - 12, 960]], '#1c2a4a', sh(cal[0] - 14, 0, cal[0] + 6, 0, '#8fa6c4', 0.6));
  placed(ctx, cal[0], cal[1], 1.4, 0.03 * Math.sin(t * 9), (c) => {
    form(c, [[-120, 34], [120, 34], [96, -190], [-96, -190]], '#24386a', sh(-130, -190, 40, 0, '#a9bcd8', 0.6));
    form(c, [[-108, 22], [108, 22], [90, -176], [-90, -176]], '#efe6d0', sh(-110, -190, 60, 0, '#ffffff', 0.9), sh(110, 60, 20, -60, '#8f9bc0', 0.6));
    type(c, 'A YEAR', 0, -58, { size: 72, align: 'center', color: '#22307e' });
  });
  for (let i = 0; i < 16; i++) { const start = s.w('year') - 0.1 + 0.075 * i; const u = lin(start, start + 1.1, t); if (u <= 0 || u >= 1) continue; placed(ctx, cal[0] + 1300 * u * (0.7 + 0.5 * v[i]), cal[1] - 90 - 330 * Math.sin(u * 2.4) * (0.4 + v[i + 20]), 1, 7 * u * (v[i + 40] - 0.3), (c) => form(c, [[-70, -50 * Math.cos(u * 14)], [70, -50 * Math.cos(u * 14 + 0.4)], [70, 50], [-70, 50]], '#e9e2d0', sh(-70, -50, 40, 40, '#ffffff', 0.8))); }
  // everybody runs
  for (const [x, y, h, who, pace] of [[1250, 1120, 350, 4, 560], [860, 1180, 390, 9, 600], [1750, 1240, 430, 2, 580], [420, 1130, 360, 15, 620], [120, 1230, 420, 7, 600], [-420, 1150, 370, 12, 640], [-760, 1220, 410, 18, 620], [-1180, 1140, 365, 6, 640]]) walker(ctx, t - s.a, { x, y, h, who, dir: 1, pace, bag: who % 3 === 0, wind: 0.9, bow: 0.22 });
  const mine = 40 + 520 * (t - s.a) - 260 * lin(s.w('sit') - 0.4, s.b, t);
  personS(ctx, mine, 1260, 450, { t, look: WHO.you.look, ph: mine / (STRIDE * 450), amp: 1, wind: 1, bow: 0.2, hood: 1, l: 0.4, r: 1, shade: 0.7 });
  form(ctx, rect(WORLD[0], WORLD[1], WORLD[2], WORLD[3]), rgba('#dfeaff', 0.22 * flash));
  rain(ctx, t, 1, { slant: 0.5, count: 190, w: 2400, x0: 500, h: 1250, seed: 6, colour: '#c9dcf0' });
}, () => [980, 520, 1450, 0.4]);
