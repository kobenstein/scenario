// S.01 and S.02: the files at night once more. This time you turn round, and the gold falls on you from the front. Then the thirty place numbers stand there in a row, and in one after the other a small light goes on.
import {
  art, canvas, clamp, form, freeze, H, halo, lin, memo, mix, mixHex, osc, personF, personT, prng, q4, rgba, s2, scaled, sh, stage, W, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handAt } from '../../../../bausatz/hands.mjs';
import { field, GRID, heaven, MOOD } from './files.mjs';
import { dressed } from './hook_archive.mjs';
import { GOLD } from './look.mjs';
import { askScene, cube, HAND, holding } from './s4b_desk.mjs';
import { arm, gloom, heard, inside, numberSprite, placeNumber, spark, still, way } from './s5_parts.mjs';

// ── S.01 ──
const EYE = { x: 0.72, h: 1.72, d: 2.62, yh: 262, f: 1400 };
const YOU = { x: 1.06, z: 1.42, h: 1.72 };
/** The golden folders around you: [column, row, how late it opens 0..1] */
const OPEN = [[1, -3, 0.1], [0, -1, 0.0], [2, -2, 0.35], [1, 1, 0.2], [-1, 1, 0.5], [3, 1, 0.55], [0, 3, 0.3], [2, 3, 0.45], [-2, 4, 0.75], [4, 4, 0.7], [-1, 6, 0.85], [3, 7, 0.9]];
const LATE = new Map(OPEN.map(([column, row, late]) => [`${column} ${row}`, late]));
const turned = (s) => {
  const w = heard(s);
  return { a: s.r('S.01'), from: w('what else', 'S.01') + 0.06, to: w('we miss', 'S.01') + 0.05, light: w('else', 'S.01') - 0.12, e: s.r('S.02') };
};
/** How far the folder of this delay has opened, 0..1 */
const opening = (t, m, late) => xo(lin(0, 0.7, t - m.light - 0.75 * late));

/** rise(column, row) = how far a file has come up out of the ground, 0..1 */
export function fieldScene(ctx, t, s, { rise = null } = {}) {
  const m = turned(s);
  const push = s2(lin(m.a - 0.7, m.e + 0.5, t));
  const S = stage({ ...EYE, d: EYE.d - 0.2 * push, x: EYE.x + 0.05 * push });
  heaven(ctx, S.yh, 'late', 1500);
  const each = (column, row) => {
    const late = LATE.get(`${column} ${row}`);
    if (late === undefined) return null;
    const open = opening(t, m, late);
    return { gold: open * (1 + 0.05 * osc(t, 1, column + row, 3)), open: 0.72 * open, beam: 0.85 * open };
  };
  const glow = clamp(opening(t, m, 0.2));
  field(ctx, S, t, { mood: 'late', lamp: 1500, each, rise, things: [{ z: YOU.z, draw: (c) => you(c, S, t, m, glow) }] });
  halo(ctx, S.X(YOU.x - 0.1, 0), H - 60, 980, GOLD.deep, 0.3 * glow, { flat: 0.5, grain: 0.2 });
}
function you(ctx, S, t, m, glow) {
  const [x, y] = S.pt(YOU.x, 0, YOU.z);
  const h = YOU.h * S.k(YOU.z);
  const { look, hair } = dressed('you', 0.5 * (1 - glow), '');
  halo(ctx, x, y - 0.1 * h, 0.62 * h, '#02041a', 0.5, { flat: 0.4, op: 'source-over', grain: 0.2 });
  const u = lin(m.from, m.to, t);
  const light = { l: mix(0.1, 0.9, glow), r: mix(0.1, 1, glow), shade: mix(0.95, 0.45, glow) };
  if (u < 0.5) personT(ctx, x, y, h, { look, hair, t, u: 1 - s2(u * 2), back: 1, side: -1, ...light });
  else personT(ctx, x, y, h, { look, hair, t, u: s2(u * 2 - 1), side: -1, ...light });
  if (glow > 0) halo(ctx, x, y - 0.42 * h, 0.5 * h, GOLD.light, 0.34 * glow * s2(lin(0.45, 1, u)), { flat: 1.2, grain: 0.25 }); // the gold lies on your coat
}

// ── out of 4.55: the desk rises, its grain furrows into rows, the wall falls over backwards ──
/** The desk in the last picture of 4.55: left and right end of its edge, and its colours */
const DESK = { left: 968, right: 912, wood: '#b98354', light: '#ffe2ac', dark: '#5b3634' };
const FARTHEST = 74; // metres to the last row
export const wayIn = {
  k: 'fn', lead: 0.6, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const up = q4(lin(0, 0.66, u));
    const [left, right] = [mix(DESK.left, EYE.yh, up), mix(DESK.right, EYE.yh, up)];
    // far away the files stand up first, and the wood has gone as far as they have come
    const come = lin(0.14, 0.84, u);
    const near = (row) => 1 - clamp(Math.log(1 + Math.max(0, row * GRID.away + 1.6)) / Math.log(1 + FARTHEST));
    ctx.drawImage(still(1, (c) => fieldScene(c, t, s, { rise: (column, row) => s2(lin(0.72 * near(row), 0.72 * near(row) + 0.28, come)) })), 0, 0); // you and the night have been waiting behind the wall
    const fall = s2(lin(0.12, 0.64, u));
    if (fall < 0.98) {
      const old = still(0, (c) => askScene(c, t, s, { raised: 0 }));
      const foot = (left + right) / 2;
      const cut = DESK.left + 4;
      const high = Math.max(0.004, 1 - fall);
      inside(ctx, [[-80, -80], [W + 80, -80], [W + 80, right + 1], [-80, left + 1]], (c) => {
        c.save();
        c.transform(1, 0, -0.1 * fall, high, 0.1 * fall * foot, foot - ((DESK.left + DESK.right) / 2) * high); // it lies down behind the edge
        c.drawImage(old, 0, 0, old.width, cut, 0, 0, W, cut);
        c.fillStyle = rgba('#0a1040', 0.62 * s2(lin(0, 0.7, fall)));
        c.fillRect(-10, 0, W + 20, cut);
        c.restore();
      });
    }
    desk(ctx, u, left, right, mix(EYE.yh - 6, H + 200, s2(lin(0.1, 0.86, come)) ** 1.8));
    halo(ctx, HAND.x + 190, 1010, 330, '#4a2430', 0.5 * (1 - s2(lin(0, 0.18, u))), { flat: 0.16, grain: 0.2, op: 'source-over' }); // its shadow on the desk
    if (up < 1) yourHand(ctx, t, 1000 * s2(lin(0, 0.5, u)));
    return null;
  },
};
/** The top of the desk while the camera rises over it: first wood, then every groove is a furrow at night. gone = the y down to which the field has taken its place */
function desk(ctx, u, left, right, gone) {
  const night = Math.round(s2(lin(0.16, 0.6, u)) * 16) / 16;
  const [l, r] = [Math.max(left, gone), Math.max(right, gone)];
  if (l > H) return;
  const steps = 24;
  const edge = gone > EYE.yh ? Array.from({ length: steps }, (_, i) => [mix(-80, W + 80, i / (steps - 1)), l + 7 * Math.sin(i * 0.7)]) : [[-80, l], [W + 80, r]];
  inside(ctx, [...edge, [W + 80, H + 80], [-80, H + 80]], (c) => {
    form(c, [[-80, left], [W + 80, right], [W + 80, H + 80], [-80, H + 80]], mixHex(DESK.wood, '#0b1038', night), sh(0, left - 40, 300, left + 160, mixHex(DESK.light, '#2a357e', night), 0.8), sh(W + 80, H, 1100, right + 60, mixHex(DESK.dark, '#050822', night), 0.7));
    const grown = s2(lin(0.06, 0.45, u));
    for (let i = 0; i < 24; i++) { // closer to each other towards the edge
      const deep = (i / 24) ** 1.7;
      const y = mix(0, H - Math.min(left, right), deep);
      const thick = mix(3, 44, deep) * grown;
      form(c, [[-80, left + y], [W + 80, right + y], [W + 80, right + y + thick], [-80, left + y + thick]], rgba(mixHex('#7c4a34', '#04061c', night), 0.75), sh(0, left + y - 2, 0, left + y + thick, mixHex('#e7b983', '#4555a8', night), 0.5));
    }
  });
  if (gone <= EYE.yh) form(ctx, [[-80, left - 2], [W + 80, right - 2], [W + 80, right + 10], [-80, left + 12]], mixHex('#ffeac0', '#2c3a8c', night));
}
/** Your hand with the grey cube, exactly as 4.55 leaves it, goes down out of the picture */
function yourHand(ctx, t, down) {
  const [x, y] = [HAND.x, HAND.y + 5 * osc(t, 1, 3, 1.4)];
  const options = holding(t);
  const at = handAt(x, y, HAND.size, options);
  const drop = [-0.06 * down, down];
  options.elbow = [options.elbow[0] + drop[0], options.elbow[1] + drop[1]];
  hand(ctx, x + drop[0], y + drop[1], HAND.size, { ...options, only: 'behind' });
  cube(ctx, mix(at.thumb[0], at.index[0], 0.5) + drop[0], mix(at.thumb[1], at.index[1], 0.5) - 26 + drop[1], 124, 0.06 * osc(t, 1, 5));
  hand(ctx, x + drop[0], y + drop[1], HAND.size, { ...options, only: 'before' });
}

// ── S.02 ── the row winds from the thirty in front of us up the slope to the one, in four bends that keep clear of each other
/**
 * One bend: the numbers from … to, between which two edges they share the room, y of their feet and their height at both ends.
 * step = px by which every second one stands further back or further in front, like stones across a brook: two numbers of the same stuff at the same height are read as one, 20 and 21 as a year
 * wide = { n: how many times the usual gap is left between n and n − 1 }
 */
const BENDS = [
  { from: 30, to: 30, edges: [62, 738], y: [948, 948], h: [640, 640] },
  { from: 29, to: 27, edges: [816, 1784], y: [852, 768], h: [276, 206] },
  { from: 26, to: 20, edges: [1788, 796], y: [554, 500], h: [108, 92], step: 23, wide: { 21: 2.6, 22: 1.7 } },
  { from: 19, to: 12, edges: [816, 1784], y: [364, 372], h: [88, 80], step: -13, wide: { 19: 2.4 } },
  { from: 11, to: 1, edges: [1776, 850], y: [242, 214], h: [68, 58], step: 7 },
];
const NARROW = { 27: 0.5, 24: 0.86, 21: 0.84, 16: 0.86, 9: 0.9, 6: 0.86 }; // the number plate is three times as wide as the others, so it stands lower
/** Where all thirty stand: { n, x, y, h }. The gaps are measured between their real widths */
const PLACES = () => memo('5 row of numbers', () => BENDS.flatMap(({ from, to, edges: [a, b], y, h, step = 0, wide = {} }) => {
  const list = Array.from({ length: from - to + 1 }, (_, i) => {
    const n = from - i;
    const share = from === to ? 0 : i / (from - to);
    const high = mix(h[0], h[1], share);
    const one = numberSprite(n, 160);
    const k = (high * (NARROW[n] ?? 1)) / one.h;
    return { n, h: high, y: mix(y[0], y[1], share) + step * (i % 2 ? -1 : 1), left: (one.foot[0] - one.left) * k, right: (one.right - one.foot[0]) * k };
  });
  if (from === to) return [{ ...list[0], x: 400 }];
  const side = Math.sign(b - a);
  const after = ({ n }) => (n === to ? 0 : wide[n] ?? 1);
  const gap = (Math.abs(b - a) - list.reduce((sum, { left, right }) => sum + left + right, 0)) / list.reduce((sum, one) => sum + after(one), 0);
  let edge = a;
  return list.map((one) => {
    const x = edge + side * (side > 0 ? one.left : one.right);
    edge += side * (one.left + one.right + gap * after(one));
    return { ...one, x };
  });
}));
/** The number as a dark shape without light, for its shadow */
const darkNumber = (n) => memo(`5 dark number ${n}`, () => {
  const { picture } = numberSprite(n, 160);
  const [flat, c] = canvas(picture.width, picture.height);
  c.drawImage(picture, 0, 0);
  c.globalCompositeOperation = 'source-in';
  c.fillStyle = '#02030f';
  c.fillRect(0, 0, flat.width, flat.height);
  return freeze(flat);
});
/** The shadows of all of them on the files: the light stands far behind them on the right, so they fall towards us and to the left */
const shadows = () => art('5 number shadows', W, H + 200, (c) => {
  for (const { n, x, y, h } of [...PLACES()].reverse()) {
    const { foot, h: own } = numberSprite(n, 160);
    const k = (h * (NARROW[n] ?? 1)) / own;
    c.save();
    c.translate(x, y - 0.015 * h);
    c.transform(1, 0, 0.55, -0.5, 0, 0); // laid down before its feet
    c.globalAlpha = 0.62;
    c.drawImage(darkNumber(n), -foot[0] * k, -foot[1] * k, 576 * k, 224 * k);
    c.restore();
  }
}, 1);

const listed = (s) => {
  const w = heard(s);
  return { a: s.r('S.02'), ear: w('heard', 'S.02'), first: w('whisper', 'S.02') + 0.04, run: w('find it', 'S.02'), all: w('list', 'S.02') + 0.12, e: s.r('S.03') };
};
/** 0..1 how bright the light in number i = 0 … 29 is */
const lampAt = (t, m, i) => {
  const start = i === 0 ? m.first : mix(m.run, m.all, ((i - 1) / 28) ** 0.72);
  return xo(lin(0, 0.55, t - start));
};
/** The slope behind the front field: rows of files up to the sky, as one still picture */
const slope = () => art('5 slope', W + 160, 560, (c) => {
  const M = MOOD.late;
  const top = (x) => 118 + 26 * Math.sin(x * 0.0031 + 0.8) + 12 * Math.sin(x * 0.0083);
  form(c, [...Array.from({ length: 60 }, (_, i) => [i * 36 - 20, top(i * 36) + 4]), [W + 200, 600], [-40, 600]], '#0a1238');
  for (let row = 0; row < 26; row++) {
    const u = row / 25;
    const wide = mix(11, 64, u ** 1.3);
    const fall = mix(0, 330, u ** 1.25);
    const shift = prng(900 + row * 13)() * wide;
    const [front, rim, tab] = [mixHex('#141c54', M.front, u), mixHex('#26327c', M.rim, 0.25 + 0.2 * u), mixHex('#232c6c', M.tab, 0.24 + 0.3 * u)];
    const list = [];
    for (let x = -wide + shift; x < W + 200; x += wide * 1.17) list.push([x, top(x) + fall + 5 * Math.sin(x * 0.006 + row)]);
    const boxes = (colour, add) => {
      c.fillStyle = colour;
      c.beginPath();
      for (const [x, y] of list) add(x, y);
      c.fill();
    };
    boxes(tab, (x, y) => c.rect(x + wide * (0.2 + 0.34 * ((row % 3) / 2)), y - wide * 0.16, wide * 0.36, wide * 0.2));
    boxes(front, (x, y) => c.rect(x, y, wide, wide * 0.72));
    boxes(rim, (x, y) => c.rect(x, y, wide, Math.max(1, wide * 0.045)));
  }
}, 1);
const ground = () => art('5 numbers ground', W, H, (c) => {
  const S = stage({ x: 0.4, h: 1.75, d: 4.4, yh: 420, f: 1400 });
  heaven(c, 330, 'late', 1560);
  c.drawImage(slope(), -80, 0);
  field(c, S, 0, { mood: 'late', lamp: 1560, hills: 0, reach: 30, shade: 0.7 });
  form(c, [[-80, 380], [W + 80, 380], [W + 80, 520], [-80, 520]], null, (q) => {
    const haze = q.createLinearGradient(0, 380, 0, 520);
    haze.addColorStop(0, rgba('#0c1745', 0));
    haze.addColorStop(0.35, rgba('#13205c', 0.75));
    haze.addColorStop(1, rgba('#0c1745', 0));
    q.fillStyle = haze;
    q.fillRect(-80, 380, W + 160, 140);
  });
}, 1);

const CLOSER = 1.09; // how much the camera comes up to them
/** left = 1 … 0 how much of its light the thirty still has, before it falls into the ground */
export function numbersScene(ctx, t, s, { left = 1 } = {}) {
  const m = listed(s);
  const u = s2(lin(m.a - 0.4, m.e + 0.4, t));
  const zoom = mix(1, CLOSER, u);
  ctx.save();
  ctx.translate(400, 620); // slowly towards you and the first of them
  ctx.scale(zoom, zoom);
  ctx.translate(-400 - 14 * u, -620);
  ctx.drawImage(ground(), 0, 0);
  ctx.drawImage(shadows(), 0, 0);
  const all = PLACES();
  for (let i = 29; i >= 0; i--) {
    const { n, x, y, h } = all[i];
    const lit = lampAt(t, m, i) * (0.92 + 0.08 * osc(t, 1, i, 3)) * (i === 0 ? left : 1);
    halo(ctx, x, y + 0.01 * h, h * 0.75, '#02030f', 0.72, { flat: 0.2, op: 'source-over', grain: 0.2 });
    if (n === 29) halo(ctx, x, y - 0.46 * h, h * 0.85, '#070b34', 0.85, { op: 'source-over', grain: 0.2 }); // it is made of bubbles, so nothing may be read through it
    halo(ctx, x, y - 0.4 * h, h * 1.05, GOLD.base, 0.42 * lit, { grain: 0.2 });
    halo(ctx, x, y + 0.03 * h, h * 0.95, GOLD.base, 0.62 * lit, { flat: 0.24, grain: 0.35 });
    const heart = placeNumber(ctx, n, x, y, h * (NARROW[n] ?? 1), lit);
    spark(ctx, ...heart, Math.max(1.6, h * 0.016), lit);
    if (i === 0) listener(ctx, t, m);
  }
  ctx.restore();
  gloom(ctx, mix(420, 900, s2(lin(m.run, m.all, t))), 560, { a: 0.5, near: 420, far: 1500, tone: '#123a52' });
}
/** Where the small light of the thirty stands on the screen when S.02 ends */
export function thirtyLight() {
  const { n, x, y, h } = PLACES()[0];
  const { foot, heart, h: own } = numberSprite(n, 660);
  return [400 + CLOSER * (x + ((heart[0] - foot[0]) * h) / own - 414), 620 + CLOSER * (y + ((heart[1] - foot[1]) * h) / own - 620)];
}
/** You with your ear at the thirty: the whole body leans over to it, one hand lies flat on the stone */
function listener(ctx, t, m) {
  const lean = s2(lin(m.a + 0.1, m.ear + 0.35, t));
  const { look, hair } = dressed('you', 0.28, '');
  const lit = lampAt(t, m, 0);
  const [x, y, h] = [mix(60, 78, lean), 990, 588];
  scaled(ctx, x, y, h / 1000, (c) => {
    c.rotate(0.13 * lean);
    personF(c, 0, 0, 1000, { look, hair, t, back: 1, away: 1, turn: 0.62 * lean, lean: 12 * lean, arms: 'none', l: 0.12, r: mix(0.35, 1, lit), shade: 0.85 });
    arm(c, look, [-98 + 12 * lean, -768], [-124, -442], { bend: 1, rim: 1, lit: 0.1, turn: 1.6 });
    arm(c, look, [98 + 12 * lean, -768], [mix(118, 232, lean), mix(-442, -648, lean)], { bend: 1, rim: 1, lit: mix(0.4, 0.95, lit), turn: mix(1.5, -1.2, lean) });
  });
}

// ── S.01 ⇒ S.02: the camera swings along the rows to the right, two folders pass close to the lens ──
/** A folder seen from the side, so near that only its back, its lit fold and the papers in it fill the height */
const nearFolder = (i) => art(`5 near folder ${i}`, 900, H + 240, (c) => {
  const tilt = [60, 24][i];
  const strip = (a, b, colour, ...lights) => form(c, [[a + tilt, 0], [b + tilt, 0], [b, H + 240], [a, H + 240]], colour, ...lights);
  strip(120, 640, '#2a3377', sh(150, 0, 620, 0, '#7f8ae2', 0.6), sh(760, 0, 330, 0, '#070a2a', 0.9), sh(0, H + 240, 0, 500, '#070a2a', 0.6));
  strip(120, 138, '#b9c2ff', sh(0, H + 240, 0, 420, '#3b4590', 0.9));
  strip(636, 786, '#1b2160');
  for (let k = 0; k < 6; k++) strip(646 + k * 22, 662 + k * 22, k % 2 ? '#a5a0c9' : '#6d6fae', sh(0, H + 240, 0, 200, '#0a0d30', 0.8), sh(640 + k * 22, 0, 664 + k * 22, 0, '#e8dcf0', 0.3));
}, 1);
export const alongTheRows = way(0.3, 1.2, (ctx, u, { before, t, next }) => {
  const edge = mix(W + 620, -620, s2(u));
  const old = still(0, before);
  const fresh = still(1, (c) => numbersScene(c, t, next));
  const gone = Math.max(0, W + 250 - edge); // the old picture begins to slide when the first folder covers its right side
  ctx.drawImage(old, (-0.55 * gone * gone) / (gone + 200), 0);
  inside(ctx, [[edge, -80], [W + 80, -80], [W + 80, H + 80], [edge, H + 80]], (c) => c.drawImage(fresh, (edge + 620) * 0.55, 0));
  ctx.drawImage(nearFolder(0), edge - 430, -100);
  ctx.drawImage(nearFolder(1), edge + mix(900, -200, lin(0.3, 1, u)), -100);
});
