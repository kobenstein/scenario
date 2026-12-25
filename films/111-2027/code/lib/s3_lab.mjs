// 3.36 to 3.38 · A lab in winter puts fifteen tiny companies under a glass cover, each run by a machine. Three days, no help, no profit.
import {
  art, blob, circlePts, clamp, dress, form, H, halo, limb, lin, mix, mixHex, P, personF, personS, personT,
  plate, prng, rgba, s2, scaled, sh, STRIDE, W, widthOf, withUnit,
} from '../../../../bausatz/index.mjs';
import { collar } from '../../../../bausatz/coat.mjs';
import { aim, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { seenFrom as bodyFrom } from '../../../../bausatz/slices.mjs';
import { spin, turbine } from './machine.mjs';
import { personHole } from './needed.mjs';
import { smooth, timesOf } from './passage.mjs';
import { clipped, fullArm, type } from './s3_teile.mjs';
import { HOLE, inTheHole, without } from './s3_without.mjs';
import { firTree } from './trees.mjs';
import { snow } from './winter.mjs';

/** The row of stores: how many, how far apart, on which line they stand, and how wide one is */
export const ROW = { count: 15, pitch: 113, y: 762, wide: 98 };
/** The middle of store i, 0 to 14, px of the lab */
export const storeX = (i) => 960 + (i - (ROW.count - 1) / 2) * ROW.pitch;
/** The glass cover: x from … to, y = its top and its lower edge */
export const COVER = { x: 88, right: 1832, top: 470, low: 766 };
/** The two brass bars on top of it: x = the middle of each, half their length, how far above the glass */
const GRIPS = { x: [262, 1658], half: 96, up: 44 };
/** The beam below it that carries the words. It has four sides and turns */
export const BEAM = { x: 66, right: 1854, y: 766, high: 108 };
/** The smallest store, the one that grows later */
export const SMALLEST = 6;

/** When what happens in 3.36 to 3.38 */
export function labPlan(s) {
  const a = s.r('3.36');
  const [b, c] = [s.r('3.37'), s.r('3.38')];
  const w = (word, from, nth = 0) => s.T.G(word, nth, from - 0.05);
  return { a, test: w('test', a), b, run: w('run', b), machines: w('machines', b), days: w('three', b), no: w('no', b), human: w('human', b), c, one: w('one', c), profit: w('profit', c), end: s.r('3.39') };
}

// ── the lab ──
/** The two who put the cover down, in white coats */
const PEOPLE = [dress(['#b9c6f0', '#ffffff', '#4a58ac'], 'light', { hair: '#3a2430' }), dress(['#aebde8', '#fdfcff', '#434f9e'], 'brown', { hair: '#120e24' })];
const PANES = [[352, 392], [764, 392], [1176, 392]]; // x and width of the three windows
const winter = () => art('lab winter', 1300, 560, (c) => {
  c.drawImage(plate(1300, 560, (x, y) => clamp(y / 520 + 0.16 * Math.abs(x - 760) / 760), [[0, '#101a58'], [0.42, '#26429a'], [0.74, '#5b86d4'], [1, '#a9cdf2']], { grain: 0.15, step: 5, seed: 336 }), 0, 0);
  halo(c, 900, 150, 200, '#cfe6ff', 0.6, { op: 'source-over', grain: 0.5 });
  form(c, circlePts(900, 150, 52, 60), '#f3f8ff', sh(960, 200, 890, 140, '#a9c8f2', 0.8));
  // hills with snow, firs in front of them
  form(c, (q) => blob(q, [[-40, 420, 1], [180, 356], [430, 404], [690, 340], [980, 396], [1340, 350, 1], [1340, 600, 1], [-40, 600, 1]]), '#8fb4ea', sh(0, 330, 0, 470, '#dceaff', 0.9));
  for (const [x, y, h, tone] of [[90, 470, 190, '#2b4c93'], [212, 482, 150, '#345ba3'], [384, 474, 210, '#264688'], [520, 486, 130, '#3a63ab'], [668, 476, 170, '#2b4c93'], [812, 490, 236, '#223f80'], [1002, 482, 160, '#345ba3'], [1134, 476, 214, '#264688'], [1252, 488, 150, '#345ba3']]) firTree(c, x, y, h, { seed: Math.round(x), tone, lit: '#e6f1ff', snowy: 1 });
  form(c, (q) => blob(q, [[-40, 468, 1], [260, 486], [640, 470], [980, 492], [1340, 472, 1], [1340, 600, 1], [-40, 600, 1]]), '#dfeaff', sh(0, 600, 0, 470, '#7fa4e2', 0.75));
}, 1);
/** Wall with the holes of the three windows, shelves with instruments at both sides */
const wall = () => art('lab wall', W + 200, H + 160, (c) => {
  c.translate(100, 80);
  c.beginPath();
  c.rect(-100, -80, W + 200, H + 160);
  for (const [x, wide] of PANES) { // cut out: the other way round
    c.moveTo(x, -60);
    for (const [px, py] of [[x, 430], [x + wide, 430], [x + wide, -60]]) c.lineTo(px, py);
    c.closePath();
  }
  c.clip('evenodd');
  c.drawImage(plate(W + 200, H + 160, (x, y) => clamp(0.12 + 0.62 * Math.abs(x - 1060) / 1060 + 0.34 * clamp((y - 480) / 700)), [[0, '#3a4db0'], [0.36, '#2a3790'], [0.7, '#1b2468'], [1, '#121845']], { grain: 0.15, step: 5, seed: 337 }), -100, -80);
  for (const [x, wide] of PANES) { // frames
    form(c, (q) => { q.rect(x - 22, -80, 22, 532); q.rect(x + wide, -80, 22, 532); }, '#4c62c4', sh(x + 40, 0, x - 30, 0, '#a9c8ff', 0.6), sh(0, 460, 0, 300, '#1b2468', 0.4));
  }
  const [left, right] = [PANES[0][0] - 34, PANES[2][0] + PANES[2][1] + 34];
  form(c, (q) => q.rect(left, 430, right - left, 30), '#6f8be0', sh(0, 462, 0, 434, '#232f82', 0.85), sh(left, 0, left + 760, 0, '#dceaff', 0.6));
  for (const [x, wide] of PANES) form(c, (q) => blob(q, [[x + 6, 432, 1], [x + 50, 414], [x + 150, 420], [x + 262, 410], [x + wide - 8, 432, 1]]), '#eaf3ff', sh(0, 436, 0, 414, '#8fb2ea', 0.7)); // snow on it
  // shelves
  for (const [x0, x1] of [[-100, 262], [1660, 2020]]) for (const y of [150, 330]) {
    form(c, (q) => q.rect(x0, y, x1 - x0, 14), '#3c4fae', sh(0, y + 16, 0, y, '#121845', 0.8));
    const random = prng(x0 + y);
    for (let x = x0 + 16; x < x1 - 40;) {
      const w = 26 + 40 * random();
      const h = 46 + 70 * random();
      const kind = Math.floor(random() * 3);
      const tone = ['#24307e', '#2f3f98', '#1d2769'][Math.floor(random() * 3)];
      if (kind === 0) form(c, (q) => blob(q, [[x + w * 0.36, y - h, 1], [x + w * 0.64, y - h, 1], [x + w * 0.64, y - h * 0.6], [x + w, y - 8], [x + w * 0.9, y, 1], [x + w * 0.1, y, 1], [x, y - 8], [x + w * 0.36, y - h * 0.6]], { k: 0.4 }), tone, sh(x - 6, 0, x + w * 0.5, 0, '#9fc0ff', 0.55));
      else if (kind === 1) form(c, (q) => q.roundRect(x, y - h * 0.7, w, h * 0.7, 5), tone, sh(x - 4, 0, x + w * 0.4, 0, '#9fc0ff', 0.5));
      else for (let i = 0; i < 3; i++) form(c, (q) => q.rect(x + i * (w / 3), y - h * (0.6 + 0.12 * i), w / 3 - 2, h * (0.6 + 0.12 * i)), tone, sh(x - 4, 0, x + w * 0.4, 0, '#9fc0ff', 0.5));
      x += w + 12;
    }
  }
}, 1);
/** The table, from its far edge on */
const table = () => art('lab table', W + 200, 420, (c) => {
  form(c, (q) => q.rect(0, 0, W + 200, 420), '#2a2f78', sh(0, 130, 0, 0, '#141a4e', 0.7));
  form(c, (q) => q.rect(0, 0, W + 200, 100), '#3d46a0', sh(1060, 0, 300, 0, '#1b2160', 0.7), sh(1060, 0, 1820, 0, '#1b2160', 0.7), sh(0, -20, 0, 60, '#7f93e6', 0.5));
  form(c, (q) => q.rect(0, 100, W + 200, 16), '#8fa4ee', sh(500, 0, -100, 0, '#2a3283', 0.8), sh(1620, 0, 2220, 0, '#2a3283', 0.8));
}, 1);
/** Only the table, for somebody who stands behind it */
export const tableTop = (ctx) => ctx.drawImage(table(), -100, 776);
export { PANES, winter };
/** Winter and the wall with its windows */
function behindTheTable(ctx, t, falling = 1) {
  ctx.drawImage(winter(), 314, -92);
  ctx.save();
  ctx.beginPath();
  for (const [x, wide] of PANES) ctx.rect(x, -60, wide, 492);
  ctx.clip();
  snow(ctx, t * 0.8, { amount: falling, count: 120, near: false, wind: -18, seed: 12, bottom: 460 });
  ctx.restore();
  ctx.drawImage(wall(), -100, -80);
}
/** Everything behind the row of stores: winter, wall, table */
export function lab(ctx, t, { falling = 1 } = {}) {
  behindTheTable(ctx, t, falling);
  tableTop(ctx);
}

// ── the tiny stores ──
const FRONTS = [['#d9b6d8', '#fff0f2', '#7a5aa8'], ['#8fb6e8', '#e8f6ff', '#3f5cb0'], ['#e6c9a0', '#fff4d8', '#a5708a'], ['#a49ce0', '#ece4ff', '#4d44a4'], ['#8ccfc9', '#e6fff6', '#33789c']];
/** The two colours of the awnings, five kinds */
export const CLOTHS = [['#fff3df', '#6a55b8'], ['#fff3df', '#2f7fb8'], ['#fff3df', '#c98a3c'], ['#fff3df', '#3f8f8a'], ['#fff3df', '#a05a9c']];
/** Height of store i. The smallest is SMALLEST */
export const storeHigh = (i) => (i === SMALLEST ? 122 : 146 + ((i * 53) % 5) * 13);
/** Its front without awning, painted at `density` px for each px of the lab */
export const facade = (i, density = 2) => art(`lab store ${i} ${density}`, 130, 260, (c) => {
  c.translate(65, 246);
  const h = storeHigh(i);
  const [base, lit, shade] = FRONTS[(i * 3) % 5];
  const w = ROW.wide / 2;
  if (i % 3 === 1) form(c, [[-w, -h + 2], [0, -h - 32], [w, -h + 2]], base, sh(w, -h, -10, -h - 20, shade, 0.7), sh(-w, -h, -10, -h - 20, lit, 0.8));
  form(c, (q) => q.rect(-w, -h, 2 * w, h), base, sh(w + 6, 0, -w * 0.2, 0, shade, 0.75), sh(-w - 4, 0, -w + 26, 0, lit, 0.9), sh(0, 0, 0, -h * 0.5, shade, 0.3));
  form(c, (q) => q.rect(-w - 4, -h - 4, 2 * w + 8, 10), lit, sh(0, -h + 8, 0, -h - 2, shade, 0.7));
  if (h > 135) for (const x of h > 160 ? [-28, 0, 28] : [-22, 22]) form(c, (q) => q.rect(x - 7, -h + 18, 14, 20), '#2a2f78', sh(x - 7, -h + 14, x + 8, -h + 38, '#8fa4ee', 0.7));
  form(c, (q) => q.rect(-w + 4, -92, 2 * w - 8, 12), mixHex(base, shade, 0.7), sh(-w, 0, 0, 0, lit, 0.5)); // the board with the name
  form(c, (q) => q.rect(-w + 6, -74, 60, 60), '#141b54'); // shop window and door
  form(c, (q) => q.rect(22, -74, 23, 74), '#e9a86a', sh(48, 0, 24, -20, '#a85f5c', 0.8));
  form(c, (q) => q.rect(26, -68, 15, 34), '#ffe2a0');
  form(c, (q) => q.rect(-w + 4, -14, 64, 14), mixHex(base, shade, 0.45), sh(-w, 0, 10, 0, lit, 0.5));
}, density);
const STEPS = 24; // pictures of the small disc between one blade and the next
const lights = (phase, awake = true) => art(`lab disc ${phase} ${awake}`, 60, 60, (c) => {
  form(c, (q) => q.rect(0, 0, 60, 60), '#ffe2a0', sh(30, 70, 30, 6, '#f2a86a', 0.7));
  turbine(c, 30, 31, 25, { turn: (phase / STEPS) * (Math.PI / 8), blur: awake ? 0.3 : 0, lit: awake ? 1 : 0.35, glow: 0 });
  form(c, (q) => { q.rect(0, 0, 60, 3); q.rect(0, 0, 3, 60); }, rgba('#8a4a5a', 0.5));
}, 3);
const phaseAt = (steps) => ((Math.floor(steps) % STEPS) + STEPS) % STEPS;
/** The awning of store i in the same place. open 1 = out … 0 = it hangs down · above 1 it is rolled up */
export function tinyAwning(ctx, i, open) {
  const w = ROW.wide / 2;
  const cloth = CLOTHS[i % 5];
  const [top, low, out] = [-82, mix(-6, -56, open), 7 * Math.sin(Math.PI * clamp(open * 0.5 + 0.02))];
  const n = 8;
  if (open > 0.05 && open <= 1.05) form(ctx, [[-w + 2, top + 10], [w - 2, top + 10], [w - 2, top + 10 + 44 * open], [-w + 2, top + 10 + 34 * open]], rgba('#0f1444', 0.45 * open));
  for (let k = 0; k < n; k++) { // four pairs of stripes, a wavy lower edge
    const at = (j, front) => (front ? -w - out + (j / n) * 2 * (w + out) : -w + (j / n) * 2 * w);
    const [a, b] = [at(k, 1), at(k + 1, 1)];
    form(ctx, (q) => { q.moveTo(at(k, 0), top); q.lineTo(at(k + 1, 0) + 0.3, top); q.lineTo(b + 0.3, low); q.quadraticCurveTo((a + b) / 2, low + 9, a, low); q.closePath(); }, cloth[k % 2]);
  }
  form(ctx, [[-w, top], [w, top], [w + out, low + 4], [-w - out, low + 4]], null, sh(0, low + 16, 0, top + 10, '#2a2468', 0.5), sh(0, top - 4, 0, top + 12, '#ffffff', 0.5));
}
/**
 * Store i with its feet in the middle at (0, 0). open 1 = the awning is out … 0 = it hangs down before window and door
 * light 0..1 = its window is lit · awake = seconds since its machine started, below 0 it stands still · day 0..1 = daylight on the front
 * density = how finely it is painted · awning: false leaves it out
 */
export function tinyStore(ctx, i, t, { open = 1, light = 1, awake = Infinity, day = 0.5, density = 2, awning = true } = {}) {
  const w = ROW.wide / 2;
  ctx.drawImage(facade(i, density), -65, -246, 130, 260);
  if (light > 0) {
    ctx.save();
    ctx.globalAlpha *= light;
    if (awake < 0.2) ctx.drawImage(lights(phaseAt(i * 9), false), -w + 6, -74, 60, 60);
    if (awake > 0) {
      ctx.globalAlpha *= clamp(awake / 0.2);
      ctx.drawImage(lights(phaseAt(i * 9 + (awake === Infinity ? t * 36 : spin(awake, 0, 60, 0.5)))), -w + 6, -74, 60, 60);
    }
    ctx.restore();
  }
  if (awning) tinyAwning(ctx, i, open);
  // night or day
  if (day < 1) {
    ctx.save();
    ctx.globalAlpha *= 0.3 * (1 - day);
    form(ctx, [[-w - 2, 0], [-w - 2, -storeHigh(i) - 4], ...(i % 3 === 1 ? [[0, -storeHigh(i) - 33]] : []), [w + 2, -storeHigh(i) - 4], [w + 2, 0]], '#141a54');
    ctx.restore();
  }
}

// ── the cover, its beam and the sun in it ──
/** Outline of the glass, `inset` px inside its edge */
const dome = (c, inset = 0) => {
  const { x, right, top, low } = COVER;
  const r = 96 - inset;
  c.moveTo(x + inset, low);
  c.lineTo(x + inset, top + inset + r);
  c.quadraticCurveTo(x + inset, top + inset, x + inset + r, top + inset);
  c.lineTo(right - inset - r, top + inset);
  c.quadraticCurveTo(right - inset, top + inset, right - inset, top + inset + r);
  c.lineTo(right - inset, low);
  c.closePath();
};
/** The glass cover, dy = how far it is above its place */
export function cover(ctx, dy, { shine = 1, crack = null } = {}) {
  const { x, right, top, low } = COVER;
  ctx.save();
  ctx.translate(0, dy);
  form(ctx, (c) => dome(c), rgba('#cfe6ff', 0.07), sh(x - 60, 0, x + 150, 0, '#e6f6ff', 0.3 * shine), sh(right + 60, 0, right - 130, 0, '#bfe0ff', 0.22 * shine), sh(0, top - 40, 0, top + 74, '#ffffff', 0.3 * shine));
  clipped(ctx, (c) => dome(c), (c) => {
    for (const [px, w, a] of [[250, 92, 0.16], [372, 26, 0.16], [1180, 150, 0.1], [1360, 34, 0.12]]) form(c, [[px + 150, top], [px + 150 + w, top], [px + w - 60, low], [px - 60, low]], rgba('#f2faff', a * shine));
    crack?.(c);
  });
  ctx.strokeStyle = rgba('#e9f6ff', 0.85);
  ctx.lineWidth = 5;
  ctx.beginPath();
  dome(ctx, 1);
  ctx.stroke();
  ctx.strokeStyle = rgba('#9fc6ff', 0.4);
  ctx.lineWidth = 2;
  ctx.beginPath();
  dome(ctx, 11);
  ctx.stroke();
  // rim of brass, two bars to lift it by
  form(ctx, (c) => c.roundRect(x - 8, low - 12, right - x + 16, 14, 6), P.g3, sh(0, low + 4, 0, low - 10, '#7a4a4a', 0.7), sh(x, 0, 900, 0, P.g1, 0.5));
  const bar = top - GRIPS.up;
  for (const px of GRIPS.x) {
    for (const side of [-1, 1]) {
      const at = px + side * (GRIPS.half - 14);
      form(ctx, limb([[at, top], [at, bar]], [7, 7]), P.g3, sh(at + 12, 0, at - 4, 0, '#7a4a4a', 0.75));
      form(ctx, (c) => c.roundRect(at - 15, top - 7, 30, 10, 4), P.g3, sh(0, top + 6, 0, top - 6, '#7a4a4a', 0.7));
    }
    form(ctx, limb([[px - GRIPS.half, bar], [px + GRIPS.half, bar]], [9, 9]), P.g3, sh(0, bar + 13, 0, bar - 3, '#7a4a4a', 0.75), sh(0, bar - 12, 0, bar - 2, P.g0, 0.8));
  }
  ctx.restore();
}
const INK = '#ffe9b8';
const WOOD = '#52356a';
/** Words cut into one side of the beam: a list of [text, 0..1 how bright, 'plain' = no dot after it]. They share the width. A word that has not been said yet leaves its place empty */
function engraved(c, words, wide) {
  const text = words.map(([word]) => word);
  const gap = 58;
  const at = (size) => text.reduce((sum, word) => sum + widthOf(c, word, { size, font: 'sans', weight: 800, sp: 2.5 }), 0) + gap * (text.length - 1);
  const size = Math.min(84, (78 * (wide - 110)) / (at(78) - gap * (text.length - 1)) - 1.5 * text.length);
  let x = -at(size) / 2;
  text.forEach((word, i) => {
    const step = Math.round(words[i][1] * 16) / 16;
    if (step > 0) {
      type(c, word, x, 3 + size * 0.36, { size, font: 'sans', weight: 800, sp: 2.5, color: mixHex(WOOD, '#1a1040', step) });
      type(c, word, x, size * 0.36, { size, font: 'sans', weight: 800, sp: 2.5, color: mixHex(WOOD, INK, step) });
    }
    x += widthOf(c, word, { size, font: 'sans', weight: 800, sp: 2.5 }) + gap / 2;
    const both = i < text.length - 1 && words[i][2] !== 'plain' ? Math.round(Math.min(words[i][1], words[i + 1][1]) * 16) / 16 : 0;
    if (both > 0) form(c, circlePts(x - 4, 0, 6, 16), mixHex(WOOD, INK, both));
    x += gap / 2;
  });
}
/** The beam below the cover. sides = the words of its sides, turn = which one is in front (0, 1, 2 …), in between it is rolling over */
export function beam(ctx, sides, turn) {
  const { x, right, y, high } = BEAM;
  const wide = right - x;
  const share = turn - Math.floor(turn);
  const angle = (share * Math.PI) / 2;
  const [near, next] = [Math.cos(angle), Math.sin(angle)]; // how high each side looks
  const total = high * (near + next);
  form(ctx, [[x + 20, y + high], [right + 26, y + high], [right + 60, y + high + 44], [x + 70, y + high + 44]], rgba('#0c1140', 0.55));
  const mid = y + high / 2;
  const side = (words, from, tall, lit) => {
    if (tall < 0.02 * high) return;
    ctx.save();
    ctx.translate(x + wide / 2, from + tall / 2);
    ctx.scale(1, tall / high);
    form(ctx, (c) => c.roundRect(-wide / 2, -high / 2, wide, high, 8), '#4a2f63', sh(0, high * 0.75, 0, -high * 0.1, '#241548', 0.85), sh(0, -high * 0.62, 0, -high * 0.22, '#a06f9c', 0.55 + 0.3 * lit), sh(-wide / 2, 0, -wide * 0.2, 0, '#7a5590', 0.4));
    form(ctx, (c) => { c.rect(-wide / 2 + 12, -high / 2 + 9, wide - 24, 3); c.rect(-wide / 2 + 12, high / 2 - 12, wide - 24, 3); }, rgba(P.g3, 0.75));
    if (words) engraved(ctx, words, wide);
    ctx.restore();
  };
  // it rolls towards us: the old side goes down, the new one comes from above
  side(sides[Math.floor(turn) + 1], mid - total / 2, high * next, 1);
  side(sides[Math.floor(turn)], mid - total / 2 + high * next, high * near, 0);
  for (const px of [x - 6, right + 6]) form(ctx, circlePts(px, mid, 40, 50), P.g3, sh(px + 34, mid + 40, px - 8, mid - 12, '#6e3f48', 0.85), sh(px - 30, mid - 40, px, mid - 4, P.g0, 0.7));
}
/** Where the little sun of the lab stands: p 0 = it rises on the left … 1 = it goes down on the right */
const sunAt = (p) => [mix(150, 1770, p), COVER.low + 26 - 262 * Math.sin(Math.PI * clamp(p)) ** 0.7];

/** 3.37: which day it is. { p = place of the sun or null, light 0..1 = how bright it is } */
export function dayAt(t, plan) {
  const each = 0.86;
  const start = plan.days - 0.45;
  const day = (t - start) / each;
  if (day < 0 || day >= 3) return { p: null, light: 0.12 * (1 - smooth(start - 0.3, start, t)) };
  const p = day % 1;
  return { p, light: Math.sin(Math.PI * p) ** 0.6, day: Math.floor(day) };
}
/** 3.38: when the awning of store i comes down */
const shutAt = (i, plan) => plan.one - 0.16 + i * 0.062;
const hop = (t, start) => (t < start || t > start + 0.34 ? 0 : Math.abs(Math.sin(((t - start) / 0.34) * 2 * Math.PI)) * (1 - (t - start) / 0.34));

/** One of the two who put the cover down. side −1 left, 1 right. up = px the cover is above its place, gone = seconds since they left */
const LIFT = 214; // so high over its place they hold the cover at first: under the chin, so their faces stay free
const HOLD = { size: 128, h: 840, y: 914 }; // their hands in units of the body, and how they stand behind the table
/** Roll of a hand that holds a level bar with its fingers up */
const levelRoll = (name, yaw, pitch) => {
  const angle = (handAt(0, 0, 1000, { pose: POSE.mic, side: name, yaw, pitch }).grip.angle * 180) / Math.PI;
  return -((((angle + 90) % 180) + 180) % 180) + 90;
};
/**
 * One of the two who put the cover down. side −1 left, 1 right. They stand behind the table, both hands at the brass bar. dy = where the cover is above its place
 * part: 'body' = everything that lies behind the bar · 'fingers' = what goes round it in front
 */
function helper(ctx, t, side, dy, plan, part = 'body') {
  const i = side < 0 ? 0 : 1;
  const look = PEOPLE[i];
  const { size, h, y } = HOLD;
  const x = GRIPS.x[i];
  const free = plan.test + 0.24; // they let go
  const turn = free + 0.24;
  const go = turn + 0.26;
  const hair = i ? 'bob' : 'curl';
  const light = i ? { l: 0.95, r: 0.25 } : { l: 0.25, r: 0.95 }; // from the windows
  if (t < turn) {
    const drop = smooth(free, turn, t);
    if (part === 'fingers' && drop > 0) return; // the hands go down behind the glass
    const bar = (COVER.top - GRIPS.up + dy - y) / (h / 1000);
    scaled(ctx, x, y, h / 1000, (c) => {
      if (part === 'body') personF(c, 0, 0, 1000, { t, look, hair, arms: 'none', turn: -side * 0.42 * (1 - drop), ...light, shade: 0.6, nod: mix(0.7, -0.45, s2(clamp(1 + dy / LIFT))) * (1 - drop) });
      for (const arm of [-1, 1]) {
        const name = arm < 0 ? 'right' : 'left';
        const [yaw, pitch] = [0, -30];
        const grips = { pose: POSE.mic, side: name, yaw, pitch, roll: levelRoll(name, yaw, pitch) };
        const held = aim([arm * 46, bar], 'grip', size, grips);
        const palm = [mix(held[0], arm * 134, drop) + arm * 40 * Math.sin(Math.PI * drop), mix(held[1], -440, drop)];
        const shoulder = [arm * 98, -768];
        const low = s2(clamp(1 + dy / LIFT)); // they hold it before them: the elbows hang down, first the forearms go up from there, at the end they come towards us
        const elbow = [arm * mix(mix(148, 170, low), 138, drop), mix(mix(-636, -612, low), -606, drop)];
        const how = { ...grips, pose: mixPose(POSE.mic, POSE.relaxed, drop), yaw: -arm * 100 * drop, pitch: mix(pitch, 0, drop), roll: mix(grips.roll, arm * 180, drop) };
        fullArm(c, look, shoulder, palm, part === 'body' ? { ...how, only: drop > 0 ? null : 'behind' } : { ...how, only: 'before' }, { elbow, size, wide: [46, 42, 29], sun: i ? [-0.86, -0.4] : [0.86, -0.4], shine: 0.95, rim: 0.2, shade: 0.75, part: part === 'body' ? 'all' : 'front' });
      }
      if (part === 'body') collar(c, look, bodyFrom(0), light);
    });
    return;
  }
  if (part === 'fingers') return;
  const u = 1 - smooth(turn, go, t);
  const out = Math.max(0, t - go + 0.1);
  if (out > 1.4) return;
  const way = 560 * (out < 0.3 ? (out * out) / 0.6 : out - 0.15);
  if (u > 0) personT(ctx, x, y, h, { t, u, side, look, hair, ...light });
  else personS(ctx, x + side * way, y, h, { t, flip: side < 0, ph: way / (STRIDE * h), amp: smooth(0, 0.3, out), look, hair, l: 0.95, r: 0.25 });
}

/** When the machine of store i starts: one after the other, from the left */
const startAt = (i, plan) => plan.run - 0.04 + i * 0.098;

// ── the camera ──
const CLOSE = { z: 2.62, x: 372, y: 727 }; // how close it comes, and what is in the middle of the screen then (px of the lab)
const DEEP = 0.8; // how far the window is behind the row, measured in distances between row and camera
const SINK = -0.2; // the window sinks behind the row when the camera comes closer
/** How large the whole row is drawn, about (960, 700): a little closer while the cover goes on, and slowly back again under the three suns */
export const wideAt = (t, plan) => 1 + 0.05 * s2(lin(plan.a, plan.b + 0.2, t)) - 0.045 * s2(lin(plan.days + 0.2, plan.end + 0.5, t));
/**
 * The whole row, then close to its left end where the first words are, then back while one machine after the other starts, so that the words never leave the picture.
 * z = size, (x, y) = the px of the lab in the middle of the screen, home = its y for the whole row
 */
function cameraAt(t, plan) {
  const wide = wideAt(t, plan);
  const home = 700 - 160 / wide;
  const near = smooth(plan.b + 0.12, plan.run - 0.02, t) - smooth(plan.run + 0.04, plan.days + 0.3, t);
  const z = wide * Math.exp(near * Math.log(CLOSE.z / wide));
  const along = near > 0 ? (1 / wide - 1 / z) / (1 / wide - 1 / CLOSE.z) : 0; // so that it flies straight towards its goal
  return { wide, home, z, x: mix(960, CLOSE.x, along), y: mix(home, CLOSE.y, along) };
}
/** Draws in the px of the lab, `size` px on the screen for each of them, with (x, y) in the middle of the screen */
function seenFrom(ctx, size, x, y, draw) {
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(size, size);
  ctx.translate(-x, -y);
  withUnit(size, draw);
  ctx.restore();
}

/** 3.36 to 3.38. show = { store: i } leaves this store out · { closed: false } for the passage */
export function fifteen(ctx, t, s, show = {}) {
  const plan = labPlan(s);
  const { p, light } = dayAt(t, plan);
  const cam = cameraAt(t, plan);
  const ahead = cam.z / cam.wide;
  // the window is far behind the row: it grows less and moves less
  const far = (1 + DEEP) / (1 / ahead + DEEP);
  seenFrom(ctx, cam.wide * far, 960 + (cam.x - 960) / (1 + DEEP), cam.home + (cam.y - cam.home) * SINK, () => behindTheTable(ctx, t));
  seenFrom(ctx, cam.z, cam.x, cam.y, () => {
    const fall = clamp((t - plan.a - 0.5) / (plan.test - plan.a - 0.5));
    const dy = t < plan.test ? -LIFT * (1 - fall ** 1.7) : -7 * Math.exp(-(t - plan.test) * 9) * Math.abs(Math.sin((t - plan.test) * 26));
    for (const side of [-1, 1]) helper(ctx, t, side, dy, plan);
    tableTop(ctx);
    // the light of the row on the wall behind it and on the table
    halo(ctx, 960, 640, 1000, '#ffcf8a', 0.16 + 0.3 * light, { flat: 0.34, grain: 0.5 });
    halo(ctx, 960, 800, 900, mixHex('#6fc9ff', '#ffd08a', Math.round(light * 8) / 8), 0.4, { flat: 0.2, grain: 0.5 });
    form(ctx, (c) => c.rect(BEAM.x + 20, ROW.y - 6, BEAM.right - BEAM.x - 40, 12), '#7f5f9a');
    for (let i = 0; i < ROW.count; i++) { // their windows shine on the table in front of the beam
      const lit = 1 - smooth(shutAt(i, plan) + 0.06, shutAt(i, plan) + 0.24, t);
      if (lit > 0) halo(ctx, storeX(i) - 12, 1010, 62, '#ffd38c', (0.3 + 0.2 * smooth(startAt(i, plan), startAt(i, plan) + 0.4, t)) * lit, { flat: 2.3, grain: 0.5 });
    }
    if (p !== null) { // the little sun runs on its rail
      ctx.strokeStyle = rgba('#ffe7b8', 0.28);
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) ctx.lineTo(...sunAt(i / 60));
      ctx.stroke();
      clipped(ctx, (c) => dome(c, 3), (c) => { // its light stays inside the glass
        const [sx, sy] = sunAt(p);
        halo(c, sx, sy, 330, '#ffd98a', 0.95 * light, { grain: 0.4 });
        form(c, circlePts(sx, sy, 27, 50), '#fff3c4', sh(sx + 24, sy + 30, sx - 6, sy - 6, '#ffb75c', 0.8));
      });
    }
    for (let i = 0; i < ROW.count; i++) {
      if (show.store === i) continue;
      const x = storeX(i);
      const shut = shutAt(i, plan);
      const close = lin(shut, shut + 0.15, t);
      const open = 1 - close * close + 0.1 * Math.exp(-Math.max(0, t - shut - 0.15) * 14) * Math.sin(Math.max(0, t - shut - 0.15) * 40) * (close >= 1 ? 1 : 0);
      const awake = t - startAt(i, plan);
      ctx.save();
      ctx.translate(x, ROW.y - 6 * hop(t, plan.test + Math.abs(i - 7) * 0.012) - 4 * hop(t, startAt(i, plan)));
      const here = p === null ? light : light * (0.55 + 0.45 * Math.exp(-(((sunAt(p)[0] - x) / 560) ** 2)));
      if (p !== null && light > 0.1) form(ctx, [[-44, 0], [44, 0], [44 - (sunAt(p)[0] - x) * 0.09, 14], [-44 - (sunAt(p)[0] - x) * 0.09, 14]], rgba('#1b1040', 0.5 * light));
      tinyStore(ctx, i, t, { open: clamp(open), light: 1 - smooth(shut + 0.06, shut + 0.2, t), awake, day: 0.25 + 0.75 * here, density: ahead > 1.12 ? 3 : 2 });
      if (awake > 0 && awake < 1.1) halo(ctx, -13, -43, 74, '#7fe6ff', 0.65 * clamp(awake / 0.12) * (1 - smooth(0.12, 1.1, awake))); // its machine starts
      ctx.restore();
    }
    cover(ctx, dy, { shine: 0.75 + 0.25 * light });
    for (const side of [-1, 1]) helper(ctx, t, side, dy, plan, 'fingers');
    const on = (time) => s2(lin(time - 0.1, time + 0.16, t));
    beam(ctx, [
      null,
      [['15 COMPANIES', on(plan.b + 0.04)], ['3 DAYS', on(plan.days)], ['NO HUMAN HELP', on(plan.no)]],
      [['0', 1, 'plain'], ['MADE A PROFIT', 1]],
    ], smooth(plan.b - 0.34, plan.b + 0.04, t) + smooth(plan.c - 0.06, plan.c + 0.34, t));
  });
  closeToUs(ctx, t, cam);
}
/** What stands on the table close to us, dark: a mug that steams, and pencils. They fly past when the camera moves in */
function closeToUs(ctx, t, cam) {
  const push = cam.wide;
  const fast = (cam.z / push) ** 1.7;
  ctx.save();
  ctx.translate(960, 540);
  ctx.scale(fast, fast);
  ctx.translate(-960 - (cam.x - 960) * push, -540 - (cam.y - cam.home) * push);
  withUnit(fast, () => {
    scaled(ctx, 960 + 742 * push ** 2, 1112, push, (c) => {
      for (let i = 0; i < 4; i++) { // steam: every puff rises, grows and is gone before it starts again
        const up = (t / 2.7 + i / 4) % 1;
        halo(c, 16 * Math.sin(t * 0.9 + i * 2 + 3 * up), -206 - 150 * up, 36 + 40 * up, '#bcd4ff', 0.3 * Math.sin(Math.PI * up), { flat: 1.5 });
      }
      form(c, limb([[96, -150], [164, -146], [166, -46], [92, -34]], [15, 15, 15, 15]), '#161c56', sh(30, 0, 120, 0, '#3f56bd', 0.5));
      form(c, (q) => blob(q, [[-112, -196, 1], [112, -196, 1], [104, 40, 1], [-104, 40, 1]], { k: 0.1 }), '#1b2266', sh(-150, 0, -40, 0, '#ffca8a', 0.55), sh(0, 40, 0, -120, '#0c1140', 0.8));
      form(c, (q) => q.ellipse(0, -196, 112, 22, 0, 0, 7), '#3f56bd', sh(-120, 0, 20, 0, '#ffd9a0', 0.7));
      form(c, (q) => q.ellipse(2, -193, 96, 16, 0, 0, 7), '#120d36');
    });
    scaled(ctx, 960 - 690 * push ** 2, 1062, push, (c) => {
      for (const [y, turn, tone] of [[-6, -0.14, '#1b2266'], [26, -0.05, '#232c7c']]) {
        c.save();
        c.translate(0, y);
        c.rotate(turn);
        form(c, [[-260, -15], [196, -15], [244, 0], [196, 15], [-260, 15]], tone, sh(0, -26, 0, 0, '#ffca8a', 0.6));
        form(c, [[196, -15], [244, 0], [196, 15]], '#6f7fd0', sh(0, -20, 0, 4, '#ffe2b0', 0.7));
        c.restore();
      }
    });
  });
  ctx.restore();
}

// ── 3.35 → 3.36 ──
/** Through the bright hole: the light draws back, and behind it lies the lab. */
export const throughTheHole = {
  k: 'fn', lead: 0.14, dur: 1.16,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.36', '3.37', '3.38');
    const share = s2(u);
    const z = Math.exp(Math.log(11) * share);
    const [fx, fy] = [HOLE.x, HOLE.y - 0.56 * HOLE.h];
    const at = [mix(fx, 960, share), mix(fy, 540, share)];
    const veil = 1 - smooth(0.04, 0.62, u);
    const inside = (c) => { // drawn in the px of the store: first undo its camera
      c.save();
      c.translate(fx, fy);
      c.scale(1 / z, 1 / z);
      const k = mix(0.72, 1, share);
      c.scale(k, k);
      c.translate(-960, -540);
      withUnit(k / z, () => fifteen(c, t, next)); // on the screen it is k times as big, not z times
      c.restore();
      if (veil <= 0) return;
      c.save();
      c.globalCompositeOperation = 'screen'; // it is light, not fog
      c.globalAlpha *= veil;
      inTheHole(c);
      c.restore();
      if (u > 0.2) return;
      c.save(); // at first there is nothing but light
      c.globalAlpha *= 1 - smooth(0, 0.2, u);
      inTheHole(c);
      c.restore();
    };
    ctx.save();
    ctx.translate(...at);
    ctx.scale(z, z);
    ctx.translate(-fx, -fy);
    withUnit(z, () => {
      if (z < 7) without(ctx, t, s, { inside });
      else personHole(ctx, 'kaia', HOLE.x, HOLE.y, HOLE.h, inside, { glow: 0, edge: '#ffffff', dark: '#e8a878' });
    });
    ctx.restore();
  },
};
