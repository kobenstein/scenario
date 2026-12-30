// S.09 to S.13: a trial in the villages of rural China. Terraces in the haze, a blood pressure cuff in a yard, two slopes of lanterns, and the table where everybody is still known.
import { art, blob, circlePts, clamp, form, halo, lin, mix, mixHex, personF, personS, prng, s2, scaled, spline, type, W } from '../../../../bausatz/index.mjs';
import { aged, blot, chance, dusk, faded, frameOf, lamplight, lampLight, lineOf, LOOKS, page, reachArm, tone } from './f_kit.mjs';
import { body, fade, rim } from './signs.mjs';

// ── S.09, S.10 · the terraces ──
const LEVELS = Array.from({ length: 13 }, (_, i) => 402 + 26 * i + 3.4 * i * i);
/** The edge of terrace i as a line from left to right */
export const terrace = (i, count = 90) => Array.from({ length: count + 1 }, (_, k) => {
  const x = -160 + ((W + 320) * k) / count;
  const swell = 8 + i * 4.6;
  return [x, LEVELS[i] + swell * Math.sin(x / (190 + i * 24) + i * 1.9) + swell * 0.55 * Math.sin(x / (92 + i * 13) + i * 0.8) + 0.00011 * (0.3 + i * 0.09) * (x - 1250) ** 2 * (i % 2 ? 0.7 : 1)];
});
const JADE = ['#2f6f74', '#3a8279', '#2a5f70'];
const land = (ctx) => page(ctx, 'terraces', (c) => {
  dusk(c, 1330, 300, 980, [[0, '#4a5a94'], [0.3, '#8a86b0'], [0.55, '#d8a8a0'], [0.8, '#ffd7a0'], [1, '#fff4cf']], { flat: 0.6, base: 0.12 });
  form(c, (q) => q.arc(1330, 268, 58, 0, 7), '#fff6d8', fade(1290, 220, 1360, 320, '#ffffff', 0.8));
  for (const [peaks, colour, lit] of [[[[-160, 330], [180, 210], [420, 300], [760, 180], [1010, 290], [1400, 330], [2080, 240]], '#8f92bc', '#ffe0b4'], [[[-160, 390], [260, 300], [560, 372], [900, 318], [1240, 390], [1660, 290], [2080, 360]], '#5f7ea2', '#f7cfa4']]) body(c, (q) => blob(q, [[...peaks[0], 1], ...peaks.slice(1, -1), [...peaks.at(-1), 1], [2080, 700, 1], [-160, 700, 1]]), colour, fade(1330, 200, 760, 520, lit, 0.6));
  LEVELS.forEach((_, i) => {
    const edge = terrace(i);
    const deep = 10 + i * 4.4; // the bank under the edge
    const near = i / 12;
    const field = [...edge, [W + 160, 1300], [-160, 1300]];
    body(c, field, mixHex('#6d9c9a', JADE[i % 3], 0.35 + 0.65 * near), fade(1330, LEVELS[i] - 40, 1330 - 900, LEVELS[i] + 160, mixHex('#fff0c0', '#ffdf9c', near), 0.85 - 0.2 * near)); // water that mirrors the sky
    const bank = [...edge, ...edge.toReversed().map(([x, y], k) => [x, y + deep * (1 + 0.25 * Math.sin(k * 0.7))])];
    body(c, bank, mixHex('#4d8583', '#1f4a58', near), fade(1330, LEVELS[i] - 20, 500, LEVELS[i] + 120, '#c9d89a', 0.5));
    lineOf(c, edge, [[2.4 + i * 0.32, '#e9efb4', 0.8]]);
    const random = prng(900 + i);
    if (i > 2) for (let k = 0; k < 90; k++) { // rice in rows
      const p = edge[Math.floor(random() * 90)];
      const [x, y, h] = [p[0] + random() * 24, p[1] + deep + 6 + random() * (14 + 3 * i), 3 + i * 1.1];
      lineOf(c, [[x - h * 0.3, y - h], [x, y], [x + h * 0.4, y - h * 1.1]], [[1.2 + i * 0.12, '#2c6a5c', 0.7]]);
    }
  });
});
/** The villages lie on the terraces: [x, y, size, chance]. Every second one gets the treatment */
export const VILLAGES = (() => {
  const random = prng(326);
  const list = [];
  for (let tries = 0; tries < 2600 && list.length < 66; tries++) {
    const i = 1 + Math.floor(random() ** 0.9 * 11);
    const p = terrace(i)[4 + Math.floor(random() * 82)];
    const size = 17 + i * 6.6;
    if (list.every(([x, y, s]) => Math.abs(x - p[0]) > (s + size) * 1.35 || Math.abs(y - p[1]) > (s + size) * 0.62)) list.push([p[0], p[1] + 3, size, random()]);
  }
  return list.toSorted((a, b) => a[1] - b[1]);
})();
export const YARD = VILLAGES.reduce((best, v, i) => (i % 2 === 0 && Math.hypot(v[0] - 760, v[1] - 700) < Math.hypot(best[0] - 760, best[1] - 700) ? v : best));
const hamlet = (kind) => art(`f hamlet ${kind}`, 420, 240, (c) => {
  c.translate(210, 214);
  for (const [x, y, w] of [[-92, -26, 118], [70, -34, 132], [-14, 0, 150]].slice(kind ? 0 : 1)) {
    body(c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - w * 0.36], [x - w / 2, y - w * 0.36]], '#c9b3a4', fade(x + w / 2, 0, x - w * 0.1, 0, '#fff2cf', 0.8), fade(x - w / 2, 0, x - w * 0.1, 0, '#6f6a92', 0.7));
    const roof = (q) => { q.moveTo(x - w * 0.66, y - w * 0.32); q.quadraticCurveTo(x - w * 0.36, y - w * 0.42, x - w * 0.3, y - w * 0.68); q.lineTo(x + w * 0.3, y - w * 0.68); q.quadraticCurveTo(x + w * 0.36, y - w * 0.42, x + w * 0.66, y - w * 0.32); q.closePath(); };
    body(c, roof, '#33466e', fade(x + w * 0.7, y - w * 0.7, x - w * 0.1, y - w * 0.4, '#e0b89c', 0.7));
    form(c, (q) => q.rect(x - w * 0.09, y - w * 0.26, w * 0.18, w * 0.26), '#4a3454');
  }
}, 1);
/** chosen 0..1 = every second village turns golden · name 0..1 */
export function villages(ctx, t, { chosen = 0, drift = 0 }) {
  land(ctx);
  VILLAGES.forEach(([x, y, size, r], i) => {
    const gold = i % 2 === 0 ? s2(clamp(chosen * 1.7 - 0.7 * r)) : 0;
    if (gold > 0) halo(ctx, x, y - size * 0.4, size * (3.4 + 0.3 * Math.sin(t * 2 + i)), '#ffb648', 0.95 * gold, { grain: 0.4 });
    ctx.drawImage(hamlet(i % 2), x - size * 1.4, y - size * 1.42, size * 2.8, size * 1.6);
    const lamp = size * (0.12 + 0.1 * gold);
    halo(ctx, x + size * 0.1, y - size * 0.3, size * 0.9, '#ff9e3c', 0.7, { grain: 0.2 });
    form(ctx, (c) => c.arc(x + size * 0.1, y - size * 0.3, lamp, 0, 7), gold > 0.5 ? '#fff6cf' : '#ffd884');
  });
  lamplight(ctx, 'f terraces', 1180, 560, 1150, { flat: 0.72, floor: 0.12, amount: 0.86, dark: '#2c4a86', half: '#a8b4cc' });
  if (chosen < 1) VILLAGES.forEach(([x, y, size]) => halo(ctx, x + size * 0.1, y - size * 0.3, size * 1.5, '#ff9e3c', 0.6 * (1 - 0.6 * chosen), { grain: 0.3 }));
  const haze = chance(9, 30);
  for (let i = 0; i < 7; i++) { // haze that moves through the valleys
    const [a, b, d] = haze.slice(i * 3, i * 3 + 3);
    const y = 420 + i * 66;
    halo(ctx, ((a * 2300 + t * (16 + 14 * d) + drift) % 2500) - 280, y, 420 + 260 * b, '#ffe6cc', 0.34 - 0.02 * i, { flat: 0.16, grain: 0.2, op: 'source-over' });
  }
}

/** The yard: she lays the cuff on, the doctor reads along. wrap 0..1 = the cuff closes, pump 0..1, read 0..1 = the doctor comes forward */
export function yard(ctx, t, { wrap, pump, read }) {
  page(ctx, 'yard', (c) => {
    dusk(c, 1500, 180, 1150, [[0, '#33507c'], [0.3, '#5f7f9a'], [0.55, '#b9b49a'], [0.8, '#f5d69a'], [1, '#fff2c8']], { flat: 0.8, base: 0.1 });
    for (const [x, y, w] of [[1650, 262, 300], [1330, 300, 190]]) { c.save(); c.translate(x, y); c.scale(w / 160, w / 160); c.drawImage(hamlet(1), -210, -214); c.restore(); }
    body(c, [[-140, 300], [W + 140, 300], [W + 140, 860], [-140, 860]], '#c9ae94', fade(1500, 260, 300, 700, '#ffeec2', 0.75), fade(-140, 600, 620, 520, '#56648e', 0.9)); // the wall of the yard
    for (let i = 0; i < 26; i++) body(c, (q) => q.roundRect(-140 + i * 86, 262, 80, 54, [26, 26, 4, 4]), '#34597a', fade(-60 + i * 86, 250, -130 + i * 86, 320, '#cfe0c0', 0.5));
    body(c, (q) => q.arc(560, 590, 178, 0, 7), '#f0cf9c', fade(640, 440, 560, 640, '#fff6d4', 0.9)); // the round gate: evening sky, and the terraces behind it
    c.save();
    c.beginPath();
    c.arc(560, 590, 178, 0, 7);
    c.clip();
    for (const [y, tone] of [[590, '#8a9ab8'], [640, '#5f9488'], [690, '#3d7d74']]) body(c, (q) => blob(q, [[360, y + 14, 1], [450, y - 18], [560, y + 8], [680, y - 24], [780, y, 1], [780, 800, 1], [360, 800, 1]]), tone, fade(700, y - 40, 520, y + 60, '#f2f0b8', 0.6));
    c.restore();
    lineOf(c, circlePts(560, 590, 186).concat([[560, 404]]), [[26, '#7a6a72'], [16, '#e9d9bc'], [5, '#fff6dc']]);
    form(c, (q) => q.rect(-140, 850, W + 280, 400), '#8d7f8e', fade(1300, 820, 500, 1160, '#ffe3ac', 0.8), fade(-140, 1000, 460, 940, '#3d4a7c', 0.85));
  });
  blot(ctx, 1010, 1000, 620, 60, '#3a3a68', 0.5);
  // the doctor behind her
  const dx = mix(420, 640, s2(read));
  personF(ctx, dx - 20, 936, 700, { t, look: LOOKS.white, hair: 'bun', arms: 'carry', turn: 0.35, nod: -0.55, amp: read < 1 && read > 0 ? 0.6 : 0, ph: read * 1.1, l: 0.1, r: 1, shade: 0.7, load: (c, x, y, w, h, light) => { body(c, (q) => q.rect(x - w * 0.42, y - h * 0.12, w * 0.84, h * 1.05), light.look ? '#000' : '#fbf0d8', fade(x + w * 0.4, y, x - w * 0.2, y + h, '#ffffff', 0.7)); for (let i = 0; i < 4; i++) form(c, (q) => q.rect(x - w * 0.3, y + h * (0.12 + i * 0.18), w * (0.56 - 0.1 * (i % 2)), h * 0.05), '#8a7ea8'); } });
  // he sits upright at the table, his arm lies on it
  const HE = { x: 1452, y: 1040, h: 1000 };
  scaled(ctx, 0, 0, 1, (c) => { body(c, (q) => q.roundRect(1360, 700, 250, 30, 8), '#7a5240', fade(1610, 690, 1400, 740, '#ffd9a0', 0.7)); for (const x of [1384, 1576]) form(c, (q) => q.rect(x, 730, 20, 320), '#5a3a42'); });
  personS(ctx, HE.x, HE.y, HE.h, { t, look: aged('moss', 'white'), hair: 'short', sit: 1, flip: true, arms: 'none', nod: 0.04, l: 0.8, r: 0.6, shade: 0.55 });
  body(ctx, [[640, 742], [1330, 742], [1330, 778], [640, 778]], '#a8704a', fade(1330, 720, 800, 800, '#ffe0a4', 0.85), fade(640, 0, 860, 0, '#4a3860', 0.6));
  for (const x of [690, 1262]) form(ctx, (c) => c.rect(x, 778, 28, 270), '#6b4450', fade(x + 28, 0, x, 0, '#e8b888', 0.6));
  gaugeOn(ctx, t, 800, 742, pump);
  const look = aged('moss', 'white');
  reachArm(ctx, [1452, 430], [1090, 716], look, { w: 62, first: 210, second: 262, bend: -1, l: 0.3, r: 0.8 });
  // the cuff round his upper arm, she closes it
  const c0 = [1392, 560];
  ctx.save();
  ctx.translate(...c0);
  ctx.rotate(2.1);
  const w = 118 + 14 * pump;
  body(ctx, (c) => c.roundRect(-58, -w / 2, 116, w * (0.45 + 0.55 * wrap), 14), '#2c5aa8', fade(40, 60, -30, -20, '#bfe0ff', 0.75), fade(-60, -70, 10, 0, '#16296a', 0.6));
  if (wrap > 0.6) { const band = s2(lin(0.6, 1, wrap)); form(ctx, (c) => c.roundRect(-16, -w / 2, 32, w * (0.45 + 0.55 * wrap) * band, 6), '#e9efff'); }
  ctx.restore();
  lineOf(ctx, spline([[1370, 616], [1290, 700], [1120, 690], [980, 730], [868, 700]], 30), [[13, '#1d2a5c'], [5, '#8fb0e8', 0.8]]);
  // the helper in her blue coat
  const her = { x: 1062, y: 1046, h: 900 };
  personS(ctx, her.x, her.y, her.h, { t, look: LOOKS.nurse, hair: 'bob', arms: 'none', bow: 0.2, nod: -0.25, l: 0.35, r: 1, shade: 0.6 });
  const reachTo = [mix(1300, 1352, wrap) + 5 * Math.sin(t * 5) * (1 - wrap), mix(520, 566, wrap) + 4 * Math.sin(t * 4) * pump];
  reachArm(ctx, [1160, 390], reachTo, LOOKS.nurse, { w: 48, first: 160, second: 170, bend: 1, l: 0.3, r: 1 });
  // leaves close to us
  lamplight(ctx, 'f yard', 1230, 480, 1080, { flat: 0.8, floor: 0.1, amount: 0.82, dark: '#2c4076', half: '#a5a8c4' });
  leaves(ctx, t);
}
function gaugeOn(ctx, t, x, y, pump) {
  body(ctx, (c) => c.roundRect(x - 74, y - 24, 148, 24, 8), '#54406e', fade(x + 80, y - 30, x - 40, y, '#ffd9a0', 0.6));
  body(ctx, (c) => c.arc(x, y - 108, 88, 0, 7), '#c08a4a', fade(x + 80, y - 190, x - 30, y - 90, '#fff0bc', 0.85));
  body(ctx, (c) => c.arc(x, y - 108, 70, 0, 7), '#fbf2dc', fade(x - 70, y - 40, x + 10, y - 110, '#c9b0b8', 0.5));
  for (let i = 0; i < 9; i++) { const a = -2.3 + i * 0.575; lineOf(ctx, [[x + 50 * Math.sin(a), y - 108 - 50 * Math.cos(a)], [x + 62 * Math.sin(a), y - 108 - 62 * Math.cos(a)]], [[4, '#33265e']]); }
  const a = -2.3 + 3.1 * pump + 0.09 * Math.sin(t * 7.2) * pump;
  lineOf(ctx, [[x - 14 * Math.sin(a), y - 108 + 14 * Math.cos(a)], [x + 54 * Math.sin(a), y - 108 - 54 * Math.cos(a)]], [[7, '#c8641c']]);
  form(ctx, (c) => c.arc(x, y - 108, 9, 0, 7), '#33265e');
}
const leafArt = () => art('f bamboo', 620, 760, (c) => {
  const random = prng(91);
  lineOf(c, spline([[40, 780], [120, 480], [170, 160], [150, -40]], 30), [[26, '#1d4a58'], [10, '#7fb08a', 0.6]]);
  for (let i = 0; i < 26; i++) {
    const [x, y, a, long] = [90 + 90 * random() + (i % 3) * 20, 40 + 620 * random(), -0.5 + 1.5 * random(), 150 + 150 * random()];
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    body(c, (q) => blob(q, [[x, y, 1], [x + dx * long * 0.4 - dy * 17, y + dy * long * 0.4 + dx * 17], [x + dx * long, y + dy * long, 1], [x + dx * long * 0.4 + dy * 17, y + dy * long * 0.4 - dx * 17]]), ['#1f5560', '#2c6f6a', '#255b5c'][i % 3], fade(x + dx * long, y + dy * long - 40, x, y, '#cfe6a4', 0.55));
  }
}, 1);
function leaves(ctx, t) {
  ctx.save();
  ctx.translate(-120, 330);
  ctx.rotate(0.02 * Math.sin(t * 1.1));
  ctx.drawImage(leafArt(), 0, 0);
  ctx.restore();
}

// ── S.11 · two slopes ──
const ROWS = 12;
const PER = 16; // 12 × 16 = 192 lanterns on each slope
/** Lantern n of a slope, left one. The right slope is its mirror picture */
const spot = (n) => {
  const [row, k] = [Math.floor(n / PER), n % PER];
  const v = row / (ROWS - 1);
  const far = mix(330, 900, v ** 0.9);
  return [-20 + (far * (k + 0.5 + 0.3 * Math.sin(row * 2.2))) / PER, 330 + 420 * v + 60 * ((k / PER) ** 1.4) * (1 - 0.5 * v) + 9 * Math.sin(k * 1.3 + row), 7.4 + 5 * v];
};
const OUT = [17, 20]; // of 192: 8.85 and about 10.5 of a hundred, that is 15 percent less
const ORDER = [0, 1].map((side) => { const random = prng(1152 + side); return Array.from({ length: ROWS * PER }, (_, n) => [n, random()]).toSorted((a, b) => a[1] - b[1]).slice(0, OUT[side]).map(([n]) => n); });
const slope = (ctx) => page(ctx, 'two slopes', (c) => {
  dusk(c, 960, 560, 900, [[0, '#0f1a44'], [0.35, '#1f3266'], [0.65, '#3f5a86'], [0.86, '#a88a92'], [1, '#e8b58c']], { flat: 0.6, base: 0.05 });
  const random = prng(111);
  for (let i = 0; i < 130; i++) form(c, (q) => q.arc(random() * W, random() * 460 - 60, 0.8 + random() * 1.9, 0, 7), `rgba(255,243,214,${0.3 + 0.55 * random()})`);
  for (const flip of [1, -1]) {
    c.save();
    c.translate(960, 0);
    c.scale(flip, 1);
    c.translate(-960, 0);
    for (let row = 0; row < ROWS; row++) {
      const v = row / (ROWS - 1);
      const line = [[-160, 318 + 420 * v], [150 + 260 * v, 336 + 424 * v], [330 + 420 * v, 366 + 420 * v], [420 + 560 * v ** 0.95, 470 + 360 * v], [560 + 480 * v, 700 + 170 * v]];
      body(c, (q) => blob(q, [[...line[0], 1], ...line.slice(1, -1), [...line.at(-1), 1], [1000, 1240, 1], [-160, 1240, 1]]), mixHex('#1f4a68', '#143050', v), fade(760, 300 + 420 * v, 80, 560 + 420 * v, mixHex('#6fa79a', '#3f7c84', v), 0.55));
      lineOf(c, spline(line, 40), [[3, '#8fc0a4', 0.5]]);
    }
    c.restore();
  }
  body(c, (q) => blob(q, [[-160, 836, 1], [500, 868], [960, 846], [1420, 868], [W + 160, 836, 1], [W + 160, 1240, 1], [-160, 1240, 1]]), '#101f48', fade(960, 820, 960, 1050, '#4a6a88', 0.6));
});
function lantern(ctx, x, y, r, lit, sway = 0) {
  if (lit > 0) halo(ctx, x, y, r * 4, '#ff9a34', 0.55 * lit, { grain: 0 });
  form(ctx, (c) => c.ellipse(x + sway, y, r, r * 1.12, 0, 0, 7), lit > 0.5 ? '#ffb347' : tone('#8a92c4', '#ffb347', lit));
  if (lit > 0.5) form(ctx, (c) => c.ellipse(x + sway + r * 0.1, y + r * 0.1, r * 0.5, r * 0.66, 0, 0, 7), '#fff0b4');
  form(ctx, (c) => c.rect(x + sway - r * 0.45, y - r * 1.34, r * 0.9, r * 0.3), '#2a2452');
}
/** come 0..1 = the lanterns light up · years 0..1 = the seven years pass, some go out and sink to the foot · names, claim 0..1 = the words */
export function twoSlopes(ctx, t, { come, years, names, claim, seven }) {
  slope(ctx);
  for (const side of [0, 1]) {
    const gone = new Map(ORDER[side].map((n, i) => [n, i]));
    const page = (x) => (side ? W - x : x);
    for (let n = 0; n < ROWS * PER; n++) {
      const [x, y, r] = spot(n);
      const lit = s2(clamp(come * 2 - (n % PER) * 0.03 - Math.floor(n / PER) * 0.05));
      if (lit <= 0) continue;
      const i = gone.get(n);
      if (i === undefined) { lantern(ctx, page(x), y, r, lit * (0.86 + 0.14 * Math.sin(t * 2 + n * 1.7)), Math.sin(t * 1.3 + n) * 1.4); continue; }
      const off = clamp(years * (OUT[side] + 4) - i) / 1; // one after the other
      const down = s2(clamp((years * (OUT[side] + 4) - i - 0.6) / 3.2));
      const [tx, ty] = [92 + i * 40, 874];
      if (down > 0 && down < 1 || down === 1) lantern(ctx, page(mix(x, tx, down)), mix(y, ty, down) - 40 * Math.sin(Math.PI * down), mix(r, 16, down), 1 - s2(off), 0);
      else lantern(ctx, page(x), y, r, lit * (1 - s2(off)), 0);
    }
  }
  if (names > 0) faded(ctx, names, (c) => {
    type(c, 'TREATMENT ADJUSTED', 72, 842, { size: 28, font: 'sans', weight: 600, sp: 3, color: '#ffe0a4' });
    type(c, 'OTHER VILLAGES', W - 72, 842, { size: 28, font: 'sans', weight: 600, sp: 3, align: 'right', color: '#dfe6f2' });
  });
  if (seven > 0) type(ctx, '7 years', 960, 180 + 20 * (1 - seven), { size: 150, align: 'center', color: '#ffe0a4', a: seven });
  if (claim > 0) {
    type(ctx, 'about 15%', 960, 196 + 22 * (1 - claim), { size: 172, align: 'center', color: '#ffd98a', a: claim });
    type(ctx, 'less dementia', 960, 306 + 22 * (1 - claim), { size: 104, align: 'center', color: '#fff3d6', a: s2(clamp(claim * 1.6 - 0.5)) });
  }
}

// ── S.12, S.13 · the table ──
export const LAMP = [960, 214];
const room = (c) => {
  dusk(c, 960, 420, 860, [[0, '#17294f'], [0.3, '#2c4c6c'], [0.56, '#5f7c78'], [0.8, '#d9a86c'], [1, '#ffe2a0']], { flat: 0.85, base: 0.05 });
  form(c, (q) => q.rect(-140, 780, W + 280, 460), '#4a3a50', fade(960, 760, 960, 1160, '#c98a5c', 0.6));
  for (const x of [230, 1690]) { frameOf(c, { x: x - 110, y: 190, w: 220, h: 380 }, { wood: '#5a3a44', across: [0.33, 0.66], down: [0.33, 0.66], thick: 18, sill: 0 }); }
  for (const x of [470, 1430]) form(c, (q) => q.rect(x, -140, 26, 940), '#4d3340', fade(x < 960 ? x + 26 : x, 0, x < 960 ? x : x + 26, 0, '#f0b878', 0.7));
};
const bowlOf = (ctx, x, y, w, t, i, steam = 1) => {
  body(ctx, (c) => { c.moveTo(x - w / 2, y - w * 0.3); c.bezierCurveTo(x - w * 0.42, y, x + w * 0.42, y, x + w / 2, y - w * 0.3); c.closePath(); }, ['#e9dcc8', '#4f94a0', '#d8b46a'][i % 3], fade(x, y - w * 0.4, x, y - w * 0.02, '#fff6da', 0.7), fade(x - w / 2, y, x - w * 0.1, y - w * 0.2, '#4a5a80', 0.5));
  body(ctx, (c) => c.ellipse(x, y - w * 0.3, w / 2, w * 0.12, 0, 0, 7), '#fbeccc', rim((c) => c.ellipse(x, y - w * 0.3, w / 2, w * 0.12, 0, 0, 7), '#c98a4a', w * 0.09, 0.8));
  if (steam <= 0) return;
  for (const k of [-1, 1]) { // steam as two thin threads
    const line = Array.from({ length: 11 }, (_, n) => [x + k * w * 0.13 + Math.sin(n * 0.75 - t * 2.2 + k + i) * n * w * 0.014, y - w * 0.36 - n * w * 0.09]);
    lineOf(ctx, line, [[w * 0.075, '#fff3d6', 0.2 * steam], [w * 0.03, '#fff8e8', 0.42 * steam]], { curved: true });
  }
};
/** give 0..1 = the bowl goes from the old man to the child · nod 0..1 */
export function familyTable(ctx, t, { give, nod, lamp = 1 }) {
  page(ctx, 'family room', room);
  lampLight(ctx, LAMP[0], LAMP[1] + 40, 620, 0.9 * lamp);
  const warm = { l: 0.25, r: 0.25, shade: 0.6 };
  // behind the table: a daughter and her husband, they look on
  personF(ctx, 786, 1006, 700, { t, look: LOOKS.rose, hair: 'bun', arms: 'down', turn: 0.35 - 0.5 * give, nod: -0.2, ...warm, r: 0.9 });
  personF(ctx, 1122, 1010, 730, { t: t + 2, look: LOOKS.slate, hair: 'short', arms: 'down', turn: 0.3, nod: -0.25, ...warm, l: 0.9 });
  const TABLE = 690;
  // the old man on the left, a child on the right
  const old = aged('teal', 'white');
  for (const [x, w] of [[352, 210], [1560, 170]]) { body(ctx, (c) => c.roundRect(x - w / 2, 800, w, 30, 8), '#7a4a3c', fade(x, 790, x, 850, '#f0b878', 0.6)); for (const k of [-0.4, 0.34]) form(ctx, (c) => c.rect(x + k * w, 828, 18, 240), '#5a3440'); }
  personS(ctx, 392, 1052, 960, { t, look: old, hair: 'short', sit: 1, arms: 'none', nod: -0.12 - 0.55 * nod, lean: 0.12 * give, l: 0.05, r: 1, shade: 0.7 });
  personS(ctx, 1508, 1050, 700, { t: t + 1, look: LOOKS.sand, hair: 'bob', sit: 1, flip: true, arms: 'none', nod: 0.34, l: 0.05, r: 1, shade: 0.6 });
  body(ctx, (c) => c.ellipse(960, TABLE + 26, 540, 104, 0, 0, 7), '#6b3a3c', fade(960, 800, 960, 720, '#3a2048', 0.8));
  body(ctx, (c) => c.ellipse(960, TABLE, 540, 100, 0, 0, 7), '#b8683f', fade(960, TABLE - 160, 960, TABLE + 100, '#ffd98c', 0.95), rim((c) => c.ellipse(960, TABLE, 540, 100, 0, 0, 7), '#ffe6a8', 9, 0.8));
  body(ctx, [[900, TABLE + 122], [1020, TABLE + 122], [1060, 1100], [860, 1100]], '#5a3040', fade(960, 780, 960, 960, '#c07848', 0.5));
  for (const [i, [x, y, w]] of [[820, 668, 130], [1096, 660, 122], [962, 706, 176], [740, 726, 118], [1190, 722, 118]].entries()) bowlOf(ctx, x, y + 14, w, t, i);
  // the bowl he hands over
  const e = s2(give);
  const [bx, by] = [mix(764, 1196, e), mix(604, 612, e) - 74 * Math.sin(Math.PI * e)];
  reachArm(ctx, [398, 470], [mix(bx - 62, 700, s2(lin(0.72, 1, give))), by - 6 + 40 * lin(0.72, 1, give)], old, { w: 58, first: 220, second: 230, bend: 1, l: 0.1, r: 1 });
  bowlOf(ctx, bx, by + 22, 150, t, 0, 0.8);
  const meets = s2(lin(0.35, 0.8, give));
  reachArm(ctx, [1500, 620], [mix(1330, bx + 66, meets), mix(664, by - 4, meets)], LOOKS.sand, { w: 40, first: 158, second: 166, bend: -1, l: 1, r: 0.1 });
  lampOver(ctx, LAMP[0], LAMP[1], 1);
}
/** The lantern as a lamp over the table, (x, y) = its middle */
export function lampOver(ctx, x, y, k, cord = true) {
  if (cord) lineOf(ctx, [[x, y - 900], [x, y - 60 * k]], [[7 * k, '#3a2440']]);
  halo(ctx, x, y, 270 * k, '#ff9a34', 0.8, { grain: 0.35 });
  body(ctx, (c) => c.ellipse(x, y, 96 * k, 82 * k, 0, 0, 7), '#f29a3c', fade(x, y + 90 * k, x, y - 30 * k, '#fff2bc', 0.95), rim((c) => c.ellipse(x, y, 96 * k, 82 * k, 0, 0, 7), '#b8502c', 12 * k, 0.6));
  for (const a of [-0.62, -0.24, 0.24, 0.62]) lineOf(ctx, Array.from({ length: 13 }, (_, n) => { const v = -1 + n / 6; return [x + 96 * k * a * Math.sqrt(Math.max(0, 1 - v * v * 0.94)), y + 82 * k * v * 0.98]; }), [[3 * k, '#b8502c', 0.55]]);
  for (const [dy, w] of [[-80, 78], [80, 70]]) form(ctx, (c) => c.roundRect(x - (w / 2) * k, y + dy * k - 9 * k, w * k, 18 * k, 5 * k), '#4a2440');
}

// ── S.13 · the same table in the next house, in the next town ──
/** Windows of the town that all show this table: [middle x, y, width, tone] near to far */
export const HOUSES = (() => {
  const random = prng(1313);
  const list = [];
  for (const [row, [y, w]] of [[742, 312], [478, 206], [304, 136], [192, 90], [120, 60]].entries()) {
    const gap = w * 1.74;
    const n = Math.ceil(1200 / gap);
    for (let i = -n; i <= n; i++) list.push({ x: 960 + (i + (row % 2 ? 0.5 : 0)) * gap, y, w, row, tall: 0.92 + 0.16 * random(), kind: Math.floor(random() * 3) });
  }
  return list.toReversed();
})();
const miniTable = () => art('f table small', 480, 270, (c) => { c.scale(0.25, 0.25); familyTable(c, 3, { give: 1, nod: 0 }); }, 1);
/** Outline of the window in the middle, in which the picture lands */
export const HOME_WINDOW = [960, 742, 312, 175.5];
export function sameEverywhere(ctx, t, { on: lit, own = true }) {
  page(ctx, 'china night', (c) => {
    dusk(c, 960, 90, 1150, [[0, '#0f1c48'], [0.35, '#223a70'], [0.65, '#4f6690'], [0.86, '#c08f8c'], [1, '#f2c08c']], { flat: 0.45, base: 0.06 });
    body(c, (q) => blob(q, [[-160, 130, 1], [200, 40], [560, 96], [980, 14], [1400, 90], [1760, 34], [2080, 110, 1], [2080, 700, 1], [-160, 700, 1]]), '#2a4676', fade(960, 160, 500, 460, '#c99a94', 0.5));
  });
  let row = -1;
  for (const { x, y, w, row: r, tall, kind } of HOUSES) {
    if (r !== row) { row = r; form(ctx, (c) => c.rect(-200, y + w * 0.52, W + 400, 900), mixHex('#142248', '#3a5078', r / 5)); }
    if (x < -w || x > W + w) continue;
    const on = s2(clamp(lit * 1.7 - 0.13 * r - Math.abs(x - 960) / 2600));
    const deep = r / 5;
    const h = w * 0.98 * (r ? tall : 1);
    const wall = [[x - w * 0.74, y + w * 0.6], [x - w * 0.74, y - h * 0.44], [x + w * 0.74, y - h * 0.44], [x + w * 0.74, y + w * 0.6]];
    body(ctx, wall, mixHex(['#3c5a78', '#476a7c', '#3a4f78'][kind], '#4a628c', deep), fade(x, y + w * 0.1, x + w * 0.8, y - h * 0.3, '#1c2c58', 0.55));
    const roof = (c) => { c.moveTo(x - w * 0.94, y - h * 0.4); c.quadraticCurveTo(x - w * 0.62, y - h * 0.52, x - w * 0.5, y - h * 0.86); c.lineTo(x + w * 0.5, y - h * 0.86); c.quadraticCurveTo(x + w * 0.62, y - h * 0.52, x + w * 0.94, y - h * 0.4); c.closePath(); };
    body(ctx, roof, mixHex('#1d2f5a', '#3a4f80', deep), fade(x, y - h * 0.94, x, y - h * 0.46, '#c9a0a0', 0.62));
    if (on > 0.02) halo(ctx, x, y, w * 1.05, '#ff9a3c', 0.6 * on, { flat: 0.8, grain: 0.35 });
    if (r === 0 && Math.abs(x - 960) < 2 && !own) continue;
    form(ctx, (c) => c.rect(x - w / 2, y - w * 0.28, w, w * 0.5625), '#1b2850');
    if (on > 0.02) faded(ctx, on, (c) => c.drawImage(miniTable(), x - w / 2, y - w * 0.28125, w, w * 0.5625));
    windowFrame(ctx, x, y, w);
  }
}
export function windowFrame(ctx, x, y, w) {
  const h = w * 0.5625;
  for (const [a, b, c1, d] of [[x - w / 2 - w * 0.035, y - h / 2 - w * 0.035, w * 1.07, w * 0.035], [x - w / 2 - w * 0.035, y + h / 2, w * 1.07, w * 0.05], [x - w / 2 - w * 0.035, y - h / 2, w * 0.035, h], [x + w / 2, y - h / 2, w * 0.035, h]]) form(ctx, (c) => c.rect(a, b, c1, d), '#6b3f44');
}
