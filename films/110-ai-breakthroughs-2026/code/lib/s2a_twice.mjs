// Place 18, rows 2.18 to 2.20: the line draws the tangle, two bottles are taken apart in the same time, all of it stands in one test tube. And one day the same bottle on your table, again and again.
import {
  art, form, H, halo, limb, lin, memo, mix, osc, personF, prng, q4, rgba, s2, scaled, sh, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, arm, box, contact, litPlate, sheet, swing } from './s2a_parts.mjs';
import { ballAt, parade } from './s2a_lineup.mjs';
import { bead, DULL, heap, knit, ROWS, smooth, strand, tangle } from './s2a_bottle.mjs';

// ── 2.18 ──
const BALL = { x: 960, y: 360, r: 180 };
const BENCH = 716; // rear edge of the workbench, it is 90 deep on the screen
const FLOOR = 770; // on it both bottles stand
const PAIR = [{ x: 430, y: FLOOR, h: 580 }, { x: 1400, y: FLOOR, h: 580 }];
const SLOW = { x: 690, y: FLOOR - 84, r: 96 }; // the tangle that nature made
const [WIDE, HIGH] = [2600, 2600];
/** Its walls go on far beyond the picture, because later the camera draws back */
const dark = () => memo('2a two bottles', () => art('2a two bottles', WIDE, HIGH, (c) => {
  c.drawImage(litPlate('two bottles', WIDE, HIGH, [WIDE / 2, 1090], 900, [[0, '#0a2632'], [0.4, '#12454c'], [0.8, '#2c7f72'], [1, '#69b894']], { low: 0.06, high: 0.92, seed: 131 }), 0, 0);
}));
/** The workbench: its top runs towards us, on its front edge stand the names. In the middle the sheet with the plan */
const bench = () => memo('2a bench', () => art('2a bench', WIDE, 420, (c) => {
  c.drawImage(litPlate('bench top', WIDE, 90, [WIDE / 2, 20], 900, [[0, '#3a2a34'], [0.35, '#84583f'], [0.7, '#d09a62'], [1, '#ffe2ac']], { flat: 0.2, low: 0.14, high: 1.2, power: 1.2, seed: 165 }), 0, 0);
  const middle = WIDE / 2;
  form(c, [[middle - 170, 16], [middle + 170, 16], [middle + 230, 78], [middle - 230, 78]], '#efe6cf', sh(middle - 260, 0, middle - 60, 0, '#8f8a9a', 0.6));
  c.strokeStyle = '#6f7f94';
  c.lineWidth = 2.4;
  for (const [rx, ry] of [[104, 22], [104, 8], [46, 22]]) { c.beginPath(); c.ellipse(middle, 47, rx, ry, 0, 0, 7); c.stroke(); }
  form(c, limb([[middle + 196, 34], [middle + 330, 58]], [5, 5]), '#5fae9f', sh(0, 28, 0, 50, '#e6fff2', 0.8));
  form(c, box(0, 90, WIDE, 112), '#6a4438', sh(0, 84, 0, 116, '#ffcf9a', 0.85), sh(0, 220, 0, 130, '#2f1c2a', 0.7), sh(middle - 1300, 0, middle - 700, 0, '#1c1a2c', 0.8), sh(middle + 1300, 0, middle + 700, 0, '#1c1a2c', 0.8));
  form(c, box(0, 202, WIDE, 218), '#0a2029', sh(0, 200, 0, 330, '#12343c', 0.8));
}));
/** A lamp hangs over it, its cable comes from far above */
const lamp = (c) => {
  form(c, box(956, -760, 8, 800), '#0b2430');
  halo(c, 960, 120, 560, '#ffe0a8', 0.3, { grain: 0.2 });
  form(c, [[930, 22], [990, 22], [1110, 96], [810, 96]], '#1d5a5c', sh(830, 0, 940, 0, '#9fe0c4', 0.7), sh(1120, 0, 1000, 0, '#0a2632', 0.7));
  form(c, (q) => q.ellipse(960, 96, 150, 13, 0, 0, 7), '#fff0c8');
};
const N = 220;
const drawn = Array.from({ length: N + 1 }, (_, i) => strand(i / N, 0.3)).map(([x, y]) => [BALL.x + BALL.r * x, BALL.y + BALL.r * y]);
const when = (s) => ({ computer: s.w('computer'), drew: s.w('drew'), works: s.w('works'), more: s.w('more than thirty'), times: s.w('times better'), nature: s.w('from'), end: s.w('nature'), only: s.w('only'), lab: s.w('in the lab') });

/** The tangle in the middle: the old one unwinds, then the line writes it anew in one stroke, gold behind it. spin and roll = how the old one lies */
function rewritten(c, t, s, { spin = 0.3, roll = 0 } = {}) {
  const w = when(s);
  const writes = lin(w.computer + 0.36, w.works - 0.06, t);
  const undone = lin(w.computer + 0.04, w.computer + 0.38, t);
  if (undone < 1) tangle(c, BALL.x, BALL.y, BALL.r, { spin, roll, to: 1 - undone });
  const gold = Math.max(0, writes - 0.12) / 0.88;
  if (writes > 0 && writes < 1) {
    tangle(c, BALL.x, BALL.y, BALL.r, { to: gold, spin: 0.3 });
    line(c, drawn, { t, w: 8, from: Math.max(0, gold * 0.98 - 0.02), to: writes });
  }
}
const TALL = 0.93 / ROWS; // one row of stitches, in heights of the bottle
/** The left bottle: the dull tangle sits beside it and pulls, once every 0.8 s, and what it gets is one pearl */
function slowly(c, t, w) {
  const { x, y, h } = PAIR[0];
  const pulls = Array.from({ length: 5 }, (_, i) => w.works + 0.16 + i * 0.8);
  const tug = pulls.reduce((sum, a) => sum + s2(lin(a, a + 0.42, t)) - s2(lin(a + 0.44, a + 0.6, t)), 0);
  const got = pulls.reduce((sum, a) => sum + lin(a + 0.42, a + 0.5, t), 0);
  contact(c, x, y + 8, h * 0.3, '#1a1420', 0.75, 0.14);
  const end = knit(c, x + 5 * tug, y + 6, h, { rows: ROWS - 0.36 - 0.2 * got, t });
  const [px, py] = [SLOW.x + 44 * tug, SLOW.y + 5 * tug];
  contact(c, px, FLOOR + 6, 130, '#1a1420', 0.75, 0.16);
  const taken = [px - SLOW.r * 0.5, py - SLOW.r * 0.66];
  const thread = [end, [mix(end[0], taken[0], 0.5), mix(end[1], taken[1], 0.5) + 130 * (1 - tug)], taken];
  form(c, limb(thread, [6, 5, 6]), '#7fd0bc', sh(0, end[1], 0, taken[1], '#0f4a50', 0.35));
  tangle(c, px, py, SLOW.r, { spin: 0.9, roll: 0.3 * tug, tones: DULL });
  pulls.forEach((a, i) => {
    const u = lin(a + 0.42, a + 0.86, t);
    if (u > 0) bead(c, mix(end[0], 556 + i * 28, xo(u)), mix(end[1], FLOOR + 20, u * u) - 60 * Math.sin(Math.PI * u), 13); // it drops at the foot of the bottle
  });
}
/** The right one: the golden tangle drops onto it and tears it down to the last row */
function fast(c, t, w) {
  const { x, y, h } = PAIR[1];
  const lands = w.works + 0.12;
  const run = lin(lands, w.times + 0.2, t);
  const rows = ROWS - (ROWS - 1.5) * run ** 1.1;
  const works = run > 0 && run < 1 ? 1 : 0;
  contact(c, x, y + 8, h * 0.3, '#1a1420', 0.75, 0.14);
  knit(c, x + 5 * works * Math.sin(t * 50), y + 6, h, { rows, t });
  const pile = heap(78, 13);
  const sits = (at) => y + 6 - h * TALL * at - 88;
  pile.forEach(([px, py], i) => {
    const a = lands + 0.04 + (i / 78) * (w.times + 0.1 - lands);
    const u = lin(a, a + 0.46, t);
    if (u <= 0) return;
    const from = sits(ROWS - (ROWS - 1.5) * lin(lands, w.times + 0.2, a) ** 1.1);
    bead(c, mix(x + 70, 1712 + px * 13, u), mix(from, FLOOR + 20 + py * 13, u * u) - 190 * Math.sin(Math.PI * u), 13);
  });
  if (t < w.works - 0.06) return;
  const u = s2(lin(w.works - 0.06, lands, t));
  const [gx, gy, r] = [mix(BALL.x, x, u), mix(BALL.y, sits(rows), u) - 170 * Math.sin(Math.PI * u) - 5 * works * Math.abs(Math.sin(t * 24)), mix(BALL.r, 122, u)];
  halo(c, gx, gy, r * 2.8, GOLD.base, 0.36, { grain: 0.2 });
  tangle(c, gx, gy, r, { spin: 0.3 + 0.7 * (t - w.works + 0.06), roll: 9 * run + 1.6 * u });
}
function comparison(c, t, s, { ball = true } = {}) {
  const w = when(s);
  c.drawImage(dark(), (W - WIDE) / 2, -760);
  lamp(c);
  c.drawImage(bench(), (W - WIDE) / 2, BENCH);
  const big = xo(lin(w.more + 0.1, w.more + 0.5, t));
  if (big > 0) form(c, box(560, 340, 800, 330), null, (q) => type(q, '30×', BALL.x - 10, 608 + 280 * (1 - big), { size: 290, align: 'center', color: '#fff3cf' }));
  words(c, t, [{ w: 'MORE', t: w.more - 0.04 }, { w: 'THAN', t: w.more + 0.06 }], BALL.x - 10, 356, { size: 76, align: 'center', color: '#fff3cf' });
  halo(c, BALL.x, BALL.y, 520, GOLD.base, 0.3 * s2(lin(w.computer + 0.36, w.works, t)) * (1 - s2(lin(w.works, w.works + 0.3, t))), { grain: 0.2 });
  if (ball) rewritten(c, t, s);
  // the same time for both
  slowly(c, t, w);
  fast(c, t, w);
  words(c, t, [{ w: 'DRAWN', t: w.drew - 0.03 }], PAIR[1].x, 884, { size: 80, align: 'center', color: '#ffe79a' });
  words(c, t, [{ w: 'FROM', t: w.nature - 0.03 }, { w: 'NATURE', t: w.end - 0.03 }], 560, 884, { size: 80, align: 'center', color: '#cfe0dc' });
}

// ── 2.19 · all of it stands in a test tube ──
const TUBE = { x: 960, half: 372, top: 70, floor: 880 };
const K = 0.372;
const lab = () => memo('2a lab', () => art('2a lab', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('lab wall', W + 120, H + 120, [1020, 380], 680, [[0, '#0d2c36'], [0.4, '#2a6a64'], [0.75, '#8cc4a0'], [1, '#e4efca']], { low: 0.12, high: 0.94, seed: 132 }), 0, 0);
  c.translate(60, 60);
  for (const [x, tone] of [[-120, '#2f8f86'], [2040, '#6f64b0']]) { // its neighbours in the stand
    form(c, (q) => { q.moveTo(x - 372, -80); q.lineTo(x - 372, 560); q.arc(x, 560, 372, Math.PI, 0, true); q.lineTo(x + 372, -80); }, '#a5cfb6', sh(x - 372, 0, x, 0, '#ffffff', 0.4), sh(x + 372, 0, x + 100, 0, '#2f6660', 0.6));
    form(c, (q) => { q.moveTo(x - 350, 180); q.lineTo(x - 350, 560); q.arc(x, 560, 350, Math.PI, 0, true); q.lineTo(x + 350, 180); }, tone, sh(x + (x < 0 ? 400 : -400), 200, x, 500, '#f0fff0', 0.5));
  }
}));
/** The wooden stand: behind = the rear board, then the tube, then the front one */
const stand = (front) => memo(`2a stand ${front}`, () => art(`2a stand ${front}`, W + 120, 260, (c) => {
  const wood = front ? ['#a8713f', '#ffdca0', '#4b2a2a'] : ['#6e4838', '#d9a870', '#2f1c26'];
  form(c, box(0, 40, W + 120, front ? 150 : 90), wood[0], sh(0, 30, 0, 110, wood[1], 0.75), sh(0, 200, 0, 110, wood[2], 0.7));
  const random = prng(133);
  for (let i = 0; i < 26; i++) { const [x, y, long] = [random() * W, 56 + (front ? 118 : 60) * random(), 200 + 420 * random()]; form(c, limb([[x, y], [x + long / 2, y + 5], [x + long, y]], [0.8, 2.6, 0.8]), wood[2]); }
}));

/** Rows 2.18 and 2.19 */
export function compared(ctx, t, s, options) {
  const w = when(s);
  const back = s2(lin(w.end + 0.42, w.only - 0.02, t));
  if (back <= 0) {
    form(ctx, ALL, '#0a2632');
    comparison(ctx, t, s, options);
    return;
  }
  const near = mix(1 / K, 1, back ** 0.6); // everything in the lab, as seen by a camera that draws back
  const [cx, cy] = [960, 540];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.transform(near, 0, 0, near, 0, 0);
  ctx.translate(-cx, -cy);
  ctx.drawImage(lab(), -60, -60);
  ctx.drawImage(stand(false), -60, 640);
  const { x, half, top, floor } = TUBE;
  const glass = (inset, from) => (q) => { q.moveTo(x - half + inset, from); q.lineTo(x - half + inset, floor - half + 60); q.bezierCurveTo(x - half + inset, floor - 30, x - half * 0.6, floor + 60 - inset, x, floor + 60 - inset); q.bezierCurveTo(x + half * 0.6, floor + 60 - inset, x + half - inset, floor - 30, x + half - inset, floor - half + 60); q.lineTo(x + half - inset, from); };
  contact(ctx, x, floor + 90, 460, '#0a2632', 0.5, 0.2);
  form(ctx, glass(0, top), '#9fcdb6', sh(x - half, 0, x - half + 60, 0, '#ffffff', 0.8), sh(x + half, 0, x + half - 50, 0, '#2c6a66', 0.7));
  form(ctx, glass(18, 128), '#12454c', (c) => scaled(c, cx - 960 * K, cy - 540 * K, K, (q) => comparison(q, t, s, options)), sh(x + half, 0, x + half * 0.62, 0, '#06222c', 0.6));
  form(ctx, (c) => c.ellipse(x, 128, half - 20, 26 + 2 * osc(t), 0, 0, 7), '#4fa58e', sh(x - half, 0, x + 100, 0, '#d8ffe4', 0.75));
  form(ctx, limb([[x - half + 46, 190], [x - half + 40, 420], [x - half + 48, 600]], [5, 13, 5]), '#e8fff2');
  form(ctx, limb([[x + half - 40, 220], [x + half - 38, 380]], [3, 7]), '#bfeadb');
  form(ctx, (c) => c.roundRect(x - half - 30, top - 34, 2 * half + 60, 40, 20), '#cfeedd', sh(0, top - 40, 0, top, '#ffffff', 0.9), sh(0, top + 12, 0, top - 14, '#4d8f82', 0.6));
  ctx.drawImage(stand(true), -60, 896);
  ctx.restore();
  words(ctx, t, [{ w: 'ONLY', t: w.only - 0.04 }, { w: 'IN', t: w.lab - 0.06 }], 84, 470, { size: 132, color: '#12343c' });
  words(ctx, t, [{ w: 'THE', t: w.lab + 0.06 }, { w: 'LAB', t: w.lab + 0.18 }], 84, 606, { size: 132, color: '#12343c' });
}

/** 2.17 → 2.18: the camera goes down through the floor, only the tangle comes along */
export function throughTheFloor(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => parade(c, t, s, { ball: false })), sheet(1, (c) => compared(c, t, next, { ball: false }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#0b2430', sh(0, y + H - 8, 0, y + H + 18, '#5da085', 0.6));
  const from = ballAt(t, s);
  const [x, by, r] = [mix(from.x, BALL.x, share), mix(from.y, BALL.y, share), mix(from.r, BALL.r, share)];
  contact(ctx, x, by + r * 0.95, r * 1.5, '#0a2530', 0.8 * (1 - s2(lin(0, 0.5, u))), 0.22);
  halo(ctx, x, by, Math.min(520, r * 2.8), GOLD.base, mix(0.55, 0.0, share), { grain: 0.2 });
  const turned = s2(u);
  scaled(ctx, x - BALL.x * (r / BALL.r), by - BALL.y * (r / BALL.r), r / BALL.r, (c) => rewritten(c, t, next, { spin: mix(t * 0.9, 0.3, turned), roll: 7 * (1 - turned) }));
}

// ── 2.20 · on your table, again and again ──
const TABLE = 812;
const YOU = { x: 960, y: 1450, h: 1330 };
const kitchen = () => memo('2a kitchen', () => art('2a kitchen', W + 120, TABLE + 80, (c) => {
  c.drawImage(litPlate('kitchen wall', W + 120, TABLE + 80, [1500, 330], 600, [[0, '#123c44'], [0.4, '#265e5b'], [0.75, '#74a882'], [1, '#e0dcae']], { low: 0.12, high: 0.95, seed: 134 }), 0, 0);
}));
/** The window behind you: the light in it runs from morning to evening with every bottle. low 1 = night */
function windowLight(ctx, day, low) {
  const [x, y, w, h] = [1330, 90, 440, 480];
  form(ctx, box(x - 22, y - 22, w + 44, h + 44), '#8a6a50', sh(x, y, x + 90, y + 90, '#ffe2b0', 0.7));
  form(ctx, box(x, y, w, h), '#8fd0c4', sh(0, y, 0, y + h, '#2c4f86', 0.9 * low), sh(0, y + h, 0, y + h * 0.3, '#fff0c0', 0.9 * (1 - low)));
  const a = Math.PI * (day % 1);
  form(ctx, box(x, y, w, h), null, (c) => { form(c, (q) => q.arc(x + w / 2 - Math.cos(a) * w * 0.62, y + h * 0.95 - Math.sin(a) * h * 0.72, 46, 0, 7), low > 0.5 ? '#f1ecd8' : '#fff6d0'); });
  for (const [a1, b, c1, d] of [[x + w / 2 - 8, y, 16, h], [x, y + h * 0.45, w, 14]]) form(ctx, box(a1, b, c1, d), '#8a6a50');
}
const tableTop = () => memo('2a table', () => art('2a table', W + 120, 340, (c) => {
  c.drawImage(litPlate('table light', W + 120, 340, [1300, 30], 660, [[0, '#442828'], [0.4, '#7c5038'], [0.8, '#be8a58'], [1, '#f0cb92']], { flat: 0.3, low: 0.15, high: 0.95, seed: 135 }), 0, 0);
  form(c, box(0, 0, W + 120, 10), '#ffe2ac', sh(0, 0, 900, 0, '#8a5a3e', 0.6));
  const random = prng(136);
  for (let i = 0; i < 30; i++) { const [x, y, long] = [random() * W, 24 + 290 * random(), 220 + 500 * random()]; form(c, limb([[x, y], [x + long / 2, y + 5], [x + long, y]], [0.8, 2.6, 0.8]), '#6a4032'); }
}));
const GREY = ['#0c1132', '#5a5a70', '#a5a3ad', '#e6e1dc'];
/** Every turn: starts knitting, is whole, is lifted, is drunk empty, is undone, has gone. Each one faster than the one before */
const cycles = (s) => {
  const [one, again, last] = [s.w('new one'), s.w('one again') + 0.5, s.w('and again') + 0.2];
  const turn = (a, ...steps) => Object.fromEntries(['a', 'whole', 'up', 'drunk', 'down', 'gone'].map((name, i) => [name, i ? a + steps[i - 1] : a]));
  const never = 1e9;
  return [
    turn(one - 1.66, 0.46, 0.48, 1.04, 1.24, 1.48), turn(one - 0.18, 0.24, 0.25, 0.52, 0.64, 0.77), turn(again - 0.24, 0.2, 0.21, 0.46, 0.58, 0.72),
    { a: Math.max(last - 0.34, again + 0.49), whole: last + 0.04, up: never, drunk: never, down: never, gone: never },
  ];
};
export const LAST_BOTTLE = { x: 1322, y: TABLE + 96, h: 500 };
export function onceAgain(ctx, t, s, { pour = 1, lastBottle = true } = {}) {
  const turns = cycles(s);
  const i = Math.max(0, turns.findLastIndex(({ a }) => t >= a));
  const one = turns[i];
  const before = t < turns[0].a;
  const day = before ? 0.3 : i + 0.3 + lin(one.a, Math.min(one.gone, one.a + 2.4), t);
  // the faster the days go by, the paler their nights: nothing flashes
  const depth = mix(1, 0.05, s2(lin(turns[0].drunk, turns[1].whole, t)));
  const low = mix(0.35, Math.cos(2 * Math.PI * day) * 0.5 + 0.5, depth);
  form(ctx, ALL, '#123c44');
  ctx.drawImage(kitchen(), -60, -60);
  windowLight(ctx, day, low);
  form(ctx, box(-60, -60, W + 120, TABLE + 60), rgba('#12284e', Math.round(low * 48) / 100));

  const rows = before ? 0 : ROWS * lin(one.a, one.whole, t) * (1 - lin(one.down, one.gone, t));
  const lifted = before ? 0 : s2(lin(one.up, one.up + (one.drunk - one.up) * 0.6, t)) * (1 - s2(lin(one.drunk, one.down, t)));
  const reach = before ? 0 : s2(lin(one.whole - 0.16, one.up, t)) * (1 - s2(lin(one.down, one.down + 0.18, t)));
  const water = before ? 0.8 : mix(0.8, 0.04, lin(mix(one.up, one.drunk, 0.4), one.drunk, t));
  // your hair, a little greyer after every one
  const age = Math.min(3, before ? 0 : i + (t > one.down ? s2(lin(one.down, one.gone, t)) : 0));
  const step = Math.min(2, Math.floor(age));
  const look = { ...WHO.you.look, hair: mixTone(GREY[step], GREY[step + 1], age - step) };
  const seat = [YOU.x, YOU.y];
  const unit = YOU.h / 1000;
  const headBack = 0.55 * lifted;
  personF(ctx, ...seat, YOU.h, { t, look, hair: WHO.you.hair, arms: 'none', nod: -0.15 + headBack, turn: 0.12, l: 0.3, r: 1 });
  ctx.drawImage(tableTop(), -60, TABLE);
  scaled(ctx, ...seat, unit, (c) => arm(c, look, [-98, -768], [-150, -468 + 2 * osc(t)], { bend: 1, rim: -1, turn: 0.5, thumb: -1, lit: 0.5 }));

  // the bottle on the table, at the mouth, on the table
  const { x, y, h } = LAST_BOTTLE;
  const rest = [x, y];
  const drink = [seat[0] + 26 + 0.985 * h, seat[1] - 906 * unit - 0.17 * h]; // then its neck is at your mouth
  const [bx, by] = swing(rest, drink, lifted, -30);
  const tilt = -1.74 * lifted;
  const grip = [bx + Math.sin(tilt) * 0.36 * h + 0.1 * h * Math.cos(tilt), by - Math.cos(tilt) * 0.36 * h + 0.1 * h * Math.sin(tilt)];
  const palm = swing([152, -468], [(grip[0] - seat[0]) / unit, (grip[1] - seat[1]) / unit], reach, -20);
  contact(ctx, x, y + 6, 0.26 * h, '#3a2028', 0.7 * (1 - lifted), 0.16);
  if (rows > 0.5 && (lastBottle || i < 3)) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(tilt);
    const solid = s2(lin(one.whole - 0.06, one.whole + 0.06, t)) * (1 - s2(lin(one.down - 0.08, one.down + 0.02, t)));
    if (solid < 1) knit(ctx, 0, 0, h, { rows, t });
    if (solid > 0) { ctx.save(); ctx.globalAlpha *= solid; smooth(ctx, 0, 0, h, { t, water: Math.max(0.04, water), closed: i === 3 }); ctx.restore(); }
    ctx.restore();
  }
  scaled(ctx, ...seat, unit, (c) => arm(c, look, [98, -768], palm, { bend: 1, rim: 1, thumb: -1, turn: mix(1.9, -2.6, reach), lit: 1 }));

  // the pearls: they roll in at the start, knit up into the bottle and run down again
  const pile = heap(54, 11);
  pile.forEach(([px, py], n) => {
    const r = 12;
    const home = [x - 720 + px * r, y + 20 + py * r];
    const late = n / 54;
    let u; // 0 = in the heap, 1 = in the bottle
    if (before) u = 0;
    else u = lin(mix(one.a, one.whole, late * 0.8), mix(one.a, one.whole, late * 0.8 + 0.2), t) - lin(mix(one.down, one.gone, late * 0.7), mix(one.down, one.gone, late * 0.7 + 0.3), t);
    if (u >= 1) return;
    const inBottle = [x, y - h * 0.9 * late];
    const rolled = xo(lin(0.25 + 0.4 * late, 0.62 + 0.38 * late, pour));
    if (rolled <= 0) return;
    bead(ctx, mix(mix(home[0], inBottle[0], u), 420 + 50 * Math.sin(n), 1 - rolled), mix(mix(home[1], inBottle[1], u) - 70 * Math.sin(Math.PI * u), -60, (1 - rolled) ** 1.4), r);
  });
}
const mixTone = (a, b, u) => {
  const part = (hex, i) => parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `#${[0, 1, 2].map((i) => Math.round(mix(part(a, i), part(b, i), Math.round(u * 12) / 12)).toString(16).padStart(2, '0')).join('')}`;
};

/** 2.19 → 2.20: the tube is tipped, and out of it the pearls roll down onto your table */
export function poursOut(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => compared(c, t, s)), sheet(1, (c) => onceAgain(c, t, next, { pour: u }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#4b2a2a', sh(0, y + H - 8, 0, y + H + 18, '#ffdca0', 0.6));
}
