// 6.19 and 6.20: a country at night from above. Money runs from every house into one river, the river feeds seven tents, and in front you post a letter.
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, clamp, form, halo, lin, LOOK, mix, mixHex, P, personF, personS, prng, s2, spline, type, W } from '../../../../bausatz/index.mjs';
import { aged, blot, dusk, lineOf, LOOKS, page, upTo } from './f_kit.mjs';
import { body, fade, rim } from './signs.mjs';

const SKYLINE = 316;
const RIVER = spline([[1034, 334], [972, 384], [946, 446], [988, 520], [974, 590], [960, 652]], 60);
const HOUSES = (() => {
  const random = prng(619);
  const list = [];
  for (let tries = 0; tries < 9000 && list.length < 330; tries++) {
    const v = random() ** 1.35;
    const y = SKYLINE + 18 + v * 262;
    const x = -60 + random() * (W + 120);
    const size = 9 + v * 27;
    const [rx] = RIVER.reduce((best, p) => (Math.abs(p[1] - y) < Math.abs(best[1] - y) ? p : best));
    if (Math.abs(x - rx) < 26 + size * 1.6 || inWords(x, y, size)) continue;
    if (list.some(([hx, hy, hs]) => Math.abs(hx - x) < (hs + size) * 0.85 && Math.abs(hy - y) < (hs + size) * 0.5)) continue;
    list.push([x, y, size, random()]);
  }
  return list.toSorted((a, b) => a[1] - b[1]);
})();
function inWords(x, y, size) { return y > 402 - size && y < 520 + size && ((x > 196 && x < 826) || (x > 1078 && x < 1730)); }
/** Three side streams on either side of the river, the houses above them drip into them: [line, how late it starts] */
const SIDE = [-1, 1].flatMap((side) => [[372, 398, 0], [548, 566, 0.16], [606, 632, 0.3]].map(([out, meet, late]) => {
  const end = RIVER.find(([, y]) => y >= meet) ?? RIVER.at(-1);
  return { late, side, line: spline([[960 + side * 1040, out - 10], [960 + side * 700, out + 12], [960 + side * 330, out - 4], [mix(960 + side * 130, end[0], 0.3), out + 8], end], 48) };
}));
/** The way of a drop from its house down to the next stream */
const THREADS = HOUSES.map(([x, y, size, r], i) => {
  const below = SIDE.filter(({ side }) => side === Math.sign(x - 960)).map(({ line }) => line.reduce((best, p) => (Math.abs(p[0] - x) < Math.abs(best[0] - x) ? p : best))).find(([, py]) => py > y + size * 0.4);
  return below && i % 2 === 0 ? { size, late: 0.5 * r, line: [[x, y], [x + (r - 0.5) * 10, mix(y, below[1], 0.6)], [x + (x < 960 ? 1 : -1) * 16, below[1]]] } : null;
}).filter(Boolean);
/** The seven tents on their arc, the middle ones nearest: [x, y of the ground, width] */
export const TENTS = Array.from({ length: 7 }, (_, i) => { const n = Math.sin((Math.PI * i) / 6); return [138 + i * 274, 806 + 66 * n, 208 + 48 * n]; });
const ARMS = TENTS.map(([x, y], i) => spline([RIVER.at(-1), [mix(960, x, 0.34), 676 + 6 * Math.abs(3 - i)], [mix(960, x, 0.88), mix(676, y, 0.3)], [x + (x < 960 ? -1 : 1) * (i === 3 ? 0 : -6), y + 24]], 40));
/** What lies under the plain when the view goes up */
const under = (ctx) => page(ctx, 'night foot', (c) => dusk(c, 960, -200, 1500, [[0, '#1d1b52'], [1, '#2b2768']], { base: 0.1 }));
export { under };
const night = (ctx) => page(ctx, 'night land', (c) => {
  dusk(c, 980, 330, 1150, [[0, '#17184a'], [0.35, '#2c2a70'], [0.6, '#514088'], [0.82, '#9a6496'], [1, '#e8a08a']], { flat: 0.36, base: 0.06 });
  const random = prng(620);
  for (let i = 0; i < 90; i++) form(c, (q) => q.arc(random() * W, -100 + random() * 340, 1 + random() * 1.8, 0, 7), `rgba(255,240,214,${0.3 + 0.5 * random()})`);
  for (const [k, [left, right, colour, lit]] of [[270, 292, '#4a3c86', '#e0a0a0'], [300, 306, '#3a3278', '#b880a0']].entries()) {
    body(c, (q) => blob(q, [[-140, left + 20, 1], [260, left - 16 + k * 12], [700, left + 14], [1200, right - 22 + k * 12], [1640, right + 8], [W + 140, right - 8, 1], [W + 140, 460, 1], [-140, 460, 1]]), colour, fade(980, 250, 980 - 500, 420, lit, 0.45));
  }
  form(c, (q) => { q.moveTo(-140, SKYLINE + 8); q.bezierCurveTo(500, SKYLINE - 10, 1400, SKYLINE - 12, W + 140, SKYLINE + 8); q.lineTo(W + 140, 1240); q.lineTo(-140, 1240); }, '#372f78', fade(960, 300, 960, 760, '#7a5a9c', 0.75), fade(960, 1300, 960, 700, '#241f5c', 0.9), fade(-160, 700, 420, 640, '#1b1a50', 0.8), fade(W + 160, 700, 1500, 640, '#1b1a50', 0.8));
  for (let i = 0; i < 9; i++) form(c, (q) => { const y = 356 + i * i * 7 + i * 14; q.moveTo(-140, y); q.bezierCurveTo(480, y - 12, 1440, y + 14, W + 140, y - 4); q.lineTo(W + 140, y + 2 + i * 0.6); q.bezierCurveTo(1440, y + 16 + i, 480, y - 9, -140, y + 3); }, 'rgba(230,180,200,.10)');
});
/** A house of the plain, painted once per size */
const houseArt = (k) => art(`f house ${k}`, 120, 110, (c) => {
  body(c, [[14, 100], [14, 50], [106, 50], [106, 100]], ['#4b3f88', '#58458a', '#3f3a82'][k], fade(110, 0, 40, 0, '#c98a9c', 0.5));
  body(c, [[4, 54], [30, 14], [90, 14], [116, 54]], ['#2b2562', '#352a6a', '#252460'][k], fade(100, 10, 50, 50, '#b0788f', 0.5));
}, 1);
/**
 * lights 0..1 = windows lit · drops 0..1 = the threads run · river 0..1, arms 0..1 = how far the gold has come · tents 0..1 = they light up · rods 0..1 = the measuring sticks go in
 * lands 0..1 = rivers in other countries behind the horizon · words 0..1 = the name of the country
 */
export function teamsLand(ctx, t, { drops, river, arms, tents, rods, lands = 0, words = 1, bare = 0 }) {
  night(ctx);
  if (lands > 0) abroad(ctx, t, lands);
  // gold on its way
  for (const { line, late, size } of THREADS) {
    const go = clamp((drops * 1.8 - late) / 1.05);
    if (go > 0) lineOf(ctx, upTo(line, go), [[1.4 + size * 0.1, '#e8ae58', 0.8]]);
  }
  SIDE.forEach(({ line, late }, i) => { const go = clamp((river * 1.35 - late) / 1); if (go > 0) stream(ctx, upTo(line, go), 5, 11, t + i); });
  if (words > 0) landName(ctx, words);
  if (river > 0) stream(ctx, upTo(RIVER, river), 9, mix(12, 46, 1), t);
  ARMS.forEach((line, i) => { const go = clamp(arms * 1.5 - 0.09 * Math.abs(i - 3)); if (go > 0) stream(ctx, upTo(line, go), 21, 15, t + i); });
  for (const [i, [x, y, size, r]] of HOUSES.entries()) {
    ctx.drawImage(houseArt(i % 3), x - size, y - size * 1.7, size * 2, size * 1.84);
    const glow = 0.82 + 0.18 * Math.sin(t * 1.3 + r * 40);
    form(ctx, (c) => c.rect(x - size * 0.42, y - size * 0.72, size * 0.36, size * 0.42), mixHex('#ffb84e', '#ffe9a8', Math.round(glow * 8) / 8));
    if (r > 0.4) form(ctx, (c) => c.rect(x + size * 0.16, y - size * 0.72, size * 0.36, size * 0.42), '#ffd27a');
    if (size > 24 && r > 0.5) halo(ctx, x, y - size * 0.4, size * 2.2, '#e8953c', 0.35 * glow, { grain: 0.3 });
  }
  TENTS.forEach((place, i) => tentWith(ctx, t, i, place, s2(clamp(tents * 1.6 - 0.1 * Math.abs(i - 3))), s2(clamp(rods * 1.6 - 0.1 * i)), bare));
}
/** The name lies on the land like a field */
function landName(ctx, words) {
  for (const [text, x] of [['UNITED', 520], ['STATES', 1404]]) {
    ctx.save();
    ctx.globalAlpha *= words;
    ctx.translate(x, 512);
    ctx.scale(1, 0.66);
    type(ctx, text, 0, 0, { size: 176, align: 'center', color: '#e3bfcc', sp: 10 });
    ctx.restore();
  }
}
/** Gold that flows, narrow at its start */
function stream(ctx, line, from, to, t) {
  if (line.length < 2) return;
  const n = line.length;
  for (const [k, colour, a] of [[1.7, '#b0692c', 0.42], [1, '#e09a3a', 1], [0.52, '#ffd98a', 1]]) {
    ctx.save();
    ctx.globalAlpha *= a;
    ctx.strokeStyle = colour;
    ctx.lineCap = 'round';
    for (let i = 1; i < n; i++) {
      ctx.lineWidth = mix(from, to, i / 60) * k * (1 + 0.07 * Math.sin(i * 0.7 - t * 5));
      ctx.beginPath();
      ctx.moveTo(...line[i - 1]);
      ctx.lineTo(...line[i]);
      ctx.stroke();
      if (a < 1) continue;
    }
    ctx.restore();
  }
  for (let k = 0; k < 5; k++) { // glints run with it
    const p = line[Math.floor((((k / 5 + t * 0.32) % 1) + 1) % 1 * (n - 1))];
    form(ctx, (c) => c.ellipse(p[0], p[1], mix(from, to, 0.5) * 0.42, mix(from, to, 0.5) * 0.16, 0, 0, 7), '#fff6d6');
  }
}
/** Rivers that start in other countries, small and far on the horizon */
function abroad(ctx, t, share) {
  for (const [k, [x, y, w]] of [[210, 262, 260], [610, 276, 170], [1330, 268, 190], [1730, 258, 250]].entries()) {
    const go = s2(clamp(share * 1.9 - 0.3 * k));
    if (go <= 0) continue;
    halo(ctx, x, y, w * 0.95, '#f0a04a', 0.95 * go, { flat: 0.42, grain: 0.45 });
    for (const side of [-1, -0.45, 0.5, 1]) lineOf(ctx, upTo(spline([[x + side * w * 0.5, y - 20 + 8 * Math.abs(side)], [x + side * w * 0.2, y - 8], [x, y + 8]], 14), go), [[4, '#ffca70']]);
    lineOf(ctx, upTo(spline([[x, y + 8], [x + 22, y + 22], [x - 12, y + 40]], 14), clamp(go * 2 - 1)), [[9, '#c9822f'], [5, '#ffe09a']]);
  }
}
/** One team: a tent with a lamp, and before it a bed of bare earth in which something is tried */
function tentWith(ctx, t, i, [x, y, w], lit, rod, bare) {
  const step = Math.round(lit * 8) / 8;
  if (lit > 0) halo(ctx, x, y - w * 0.3, w * 1.25, '#e08a3a', 0.6 * lit, { grain: 0.45 });
  blot(ctx, x, y + 4, w * 0.72, w * 0.09, '#15133e', 0.7);
  const h = w * 0.82;
  const sheet = [[x - w * 0.6, y], [x - w * 0.46, y - h * 0.62], [x, y - h], [x + w * 0.46, y - h * 0.62], [x + w * 0.6, y]];
  body(ctx, sheet, mixHex('#4a4488', '#7a5c9c', step), fade(x, y - h, x, y - h * 0.2, mixHex('#6a62a8', '#e8b0a0', step), 0.7), fade(x - w * 0.62, y, x - w * 0.3, y - h * 0.3, '#262358', 0.7), fade(x + w * 0.62, y, x + w * 0.3, y - h * 0.3, '#262358', 0.7));
  const mouth = [[x - w * 0.36, y], [x - w * 0.3, y - h * 0.52], [x, y - h * 0.82], [x + w * 0.3, y - h * 0.52], [x + w * 0.36, y]];
  body(ctx, mouth, mixHex('#1f1d50', '#f0a24c', step), fade(x, y - h * 0.8, x, y - h * 0.1, mixHex('#1f1d50', '#fff0be', step), 0.9), rim(mouth, mixHex('#141340', '#a8542f', step), w * 0.07, 0.8));
  form(ctx, (c) => c.arc(x, y - h * 0.66, w * 0.035, 0, 7), mixHex('#3a3670', '#fffbe6', step));
  // the bed of earth
  const [bw, bh] = [w * 0.6, w * 0.17];
  const bed = [[x - bw * 0.84, y + 26], [x + bw * 0.84, y + 26], [x + bw, y + 26 + bh], [x - bw, y + 26 + bh]];
  body(ctx, bed, '#4a2c48', fade(x, y + 14, x, y + 26 + bh, mixHex('#5a4068', '#d98a58', step), 0.75), rim(bed, mixHex('#6a5a90', '#ffd08a', step), 5, 0.6 + 0.4 * bare));
  for (let k = 1; k < 4; k++) lineOf(ctx, [[x - bw * 0.84 + k * 3, y + 26 + (bh * k) / 4], [x + bw * 0.84 - k * 3, y + 26 + (bh * k) / 4]], [[3, '#2e1c3e', 0.65]]);
  const up = s2(lin(0.12, 0.75, lit)); // what they try grows out of the bed
  if (up > 0.02) { const foot = y + 26 + bh * 0.62; ctx.save(); ctx.translate(x, foot); ctx.scale(1, up); ctx.translate(-x, -foot); TRIED[i](ctx, t, x, foot, w); ctx.restore(); }
  if (rod > 0) { // the measuring stick
    const [rx, ry, long] = [x + bw * 0.98, y + 26 + bh * 0.7, w * 0.78];
    const top = ry - long * rod;
    body(ctx, (c) => c.rect(rx - w * 0.032, top, w * 0.064, ry - top), '#e8c078', fade(rx + w * 0.04, 0, rx - w * 0.02, 0, '#fff3cf', 0.8));
    for (let k = 0; k < 7 && ry - top > (k + 0.6) * long * 0.135; k++) lineOf(ctx, [[rx - w * 0.032, top + (k + 0.6) * long * 0.135], [rx + (k % 2 ? -0.004 : 0.012) * w, top + (k + 0.6) * long * 0.135]], [[2.6, '#4a2c48']]);
  }
}
const small = (c, side, x, y, h, options) => { const draw = side ? personS : personF; draw(c, x, y, h, { l: 0.7, r: 0.7, shade: 0.4, ...options }); };
/** What the seven try: walking, eating, sleeping, a remedy, strength, light, company */
const TRIED = [
  (c, t, x, y, w) => { const way = 0.3 * w * Math.sin(t * 0.9); small(c, 1, x + way, y, w * 0.62, { t, look: LOOKS.teal, flip: Math.cos(t * 0.9) < 0, ph: (t * 1.1) % 1, amp: 0.9 }); },
  (c, t, x, y, w) => { small(c, 1, x - w * 0.2, y, w * 0.62, { t, look: aged('rose'), hair: 'bun', sit: 1, arms: 'desk', nod: -0.2 + 0.2 * Math.sin(t * 2) }); form(c, (q) => q.rect(x - w * 0.02, y - w * 0.27, w * 0.36, w * 0.03), '#a86a4a'); form(c, (q) => q.rect(x + w * 0.28, y - w * 0.27, w * 0.03, w * 0.27), '#7a4a4a'); form(c, (q) => q.ellipse(x + w * 0.14, y - w * 0.3, w * 0.08, w * 0.05, 0, 0, Math.PI), '#f3e2c0'); form(c, (q) => q.ellipse(x + w * 0.14, y - w * 0.3, w * 0.075, w * 0.03, 0, Math.PI, 0), '#7fae6a'); },
  (c, t, x, y, w) => { form(c, (q) => q.roundRect(x - w * 0.42, y - w * 0.16, w * 0.84, w * 0.1, 5), '#8a6aa8'); form(c, (q) => q.arc(x - w * 0.3, y - w * 0.21, w * 0.06, 0, 7), '#c98f69'); form(c, (q) => q.arc(x - w * 0.32, y - w * 0.225, w * 0.06, 2.2, 5.6), '#ece6e2'); body(c, (q) => blob(q, [[x - w * 0.24, y - w * 0.14, 1], [x - w * 0.2, y - w * 0.27 - 2 * Math.sin(t * 1.6)], [x + w * 0.2, y - w * 0.24], [x + w * 0.42, y - w * 0.14, 1]]), '#4f7a9c', fade(x, y - w * 0.3, x, y - w * 0.12, '#ffe2b0', 0.7)); },
  (c, t, x, y, w) => { form(c, (q) => q.roundRect(x - w * 0.13, y - w * 0.4, w * 0.26, w * 0.38, 8), '#5f8f9c', fade(x + w * 0.14, 0, x - w * 0.08, 0, '#e2fff2', 0.7)); form(c, (q) => q.rect(x - w * 0.09, y - w * 0.48, w * 0.18, w * 0.09), '#f3e2c0'); form(c, (q) => q.rect(x - w * 0.13, y - w * 0.29, w * 0.26, w * 0.13), '#f3e2c0'); for (const k of [-1, 0, 1]) form(c, (q) => q.ellipse(x + w * (0.27 + 0.07 * k), y - w * 0.03 - w * 0.02 * Math.abs(k), w * 0.045, w * 0.024, 0, 0, 7), '#fff6dc'); },
  (c, t, x, y, w) => { const up = 0.5 + 0.5 * Math.sin(t * 2.2); small(c, 0, x, y, w * 0.6, { t, look: aged('moss'), arms: 'none' }); for (const side of [-1, 1]) lineOf(c, [[x + side * w * 0.07, y - w * 0.45], [x + side * w * 0.14, y - w * mix(0.42, 0.55, up)], [x + side * w * 0.13, y - w * mix(0.5, 0.7, up)]], [[w * 0.05, '#4f7a5c']]); const bar = y - w * mix(0.5, 0.7, up); lineOf(c, [[x - w * 0.3, bar], [x + w * 0.3, bar]], [[4, '#f3e2c0']]); for (const side of [-1, 1]) form(c, (q) => q.rect(x + side * w * 0.3 - w * 0.03, bar - w * 0.09, w * 0.06, w * 0.18), '#2a2250'); },
  (c, t, x, y, w) => { small(c, 0, x - w * 0.06, y, w * 0.6, { t, look: LOOKS.sky, hair: 'curl' }); for (const part of [0, 1, 2]) c.save(), c.globalAlpha *= 0.35 + 0.3 * Math.sin(t * 2 + part), lineOf(c, spline(Array.from({ length: 9 }, (_, k) => [x - w * 0.06 + Math.cos((k / 8) * 6.283) * w * 0.24, y - w * (0.16 + 0.16 * part) + Math.sin((k / 8) * 6.283) * w * 0.05]), 24), [[4, P.c1]]), c.restore(); },
  (c, t, x, y, w) => { small(c, 1, x - w * 0.17, y, w * 0.6, { t, look: LOOKS.plum, arms: 'open', act: 0.4 + 0.4 * Math.sin(t * 2.4) }); small(c, 1, x + w * 0.17, y, w * 0.57, { t: t + 2, look: aged('sand'), hair: 'bob', flip: true, nod: 0.2 * Math.sin(t * 3) }); },
];

// ── in front: the box for letters ──
export const SLOT = [1150, 872, 520]; // middle and length of the slot
/** come 0..1 = the box rises into the picture · post 0..1 = the letter goes in */
export function letterBox(ctx, t, { come, post }) {
  if (come <= 0) return;
  ctx.save();
  ctx.translate(0, 560 * (1 - s2(come)));
  const [x, y, long] = SLOT;
  ctx.drawImage(art('f letter box', W + 240, 620, (c) => {
    c.translate(120, -700);
    body(c, (q) => blob(q, [[x - 760, 1330, 1], [x - 690, 846, 1], [x - 640, 806], [x, 780], [x + 640, 806], [x + 690, 846, 1], [x + 760, 1330, 1]]), '#2c3f94', fade(x - 100, 760, x + 60, 1010, '#8f9be6', 0.85), fade(x - 780, 1000, x - 360, 960, '#14184e', 0.9), fade(x + 780, 1000, x + 420, 960, '#14184e', 0.9));
    const plate = (q) => q.roundRect(x - long * 0.68, y - 62, long * 1.36, 130, 18);
    body(c, plate, '#c08a3c', fade(x, y - 80, x, y + 60, '#ffe6a4', 0.95), rim(plate, '#6a3a34', 8, 0.7));
    form(c, (q) => q.roundRect(x - long / 2, y - 17, long, 34, 17), '#100d30', fade(x, y + 20, x, y - 6, '#5a3a4c', 0.8));
  }, 1), -120, 700);
  if (post > 0 || come > 0) {
    const far = 1 - s2(come);
    ctx.translate(760 * far, -560 * far - 820 * far); // hand and letter come from above
    // the letter comes from above and goes in, only what is above the slot is seen
    const down = s2(lin(0.12, 0.85, post));
    const top = mix(-330, 26, down);
    ctx.save();
    ctx.beginPath();
    ctx.rect(-200, -900, W + 400, y + 900);
    ctx.clip();
    const paper = [[x - 190, y + top - 0], [x + 190, y + top + 0], [x + 190, y + top + 252], [x - 190, y + top + 252]];
    if (down < 1) {
      body(ctx, paper, '#f3e4c4', fade(x + 200, y + top, x - 60, y + top + 200, '#fffaf0', 0.8), fade(x - 200, y + top + 260, x, y + top + 80, '#c9a0a8', 0.5));
      form(ctx, (c) => c.rect(x + 104, y + top + 26, 58, 70), '#5a7fc0', fade(x + 160, y + top, x + 100, y + top + 90, '#dcebff', 0.7));
      for (let k = 0; k < 3; k++) lineOf(ctx, [[x - 120, y + top + 120 + k * 32], [x + 60 - 40 * k, y + top + 120 + k * 32]], [[6, '#6a5a90']]);
    }
    ctx.restore();
    const away = lin(0.86, 1, post) ** 2;
    hand(ctx, x + 215 + 520 * away, y + top - 100 - 620 * away, 470, { pose: POSE.pinch3, yaw: 200, roll: 215, look: LOOK.yellow, t, l: 0.6, r: 0.5, top: 0.4 });
  }
  ctx.restore();
}
