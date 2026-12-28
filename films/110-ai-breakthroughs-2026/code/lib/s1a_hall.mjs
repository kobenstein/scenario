// Rows 1.32 to 1.34: the squared paper is the tiled floor of a colonnade without an end. Mathematicians of eighty years nod at it, then the line spills pepper over all the joints, and the pepper wins.
// World of the hall: one unit = one tile = the inch of the sheet before it, X right, Z towards us, Y up. The golden strokes are true: every one of them is exactly one unit long.
import {
  art, blob, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, personF, prng, q4, rgba, s2, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { ALL, arm, box, dust, eye, foliage } from './s1a_parts.mjs';
import { line } from './line.mjs';
import { crowd, GOLD } from './look.mjs';
import { FROM_ABOVE, ground, sheetEdge, SQUARED } from './s1a_paper.mjs';

// ── the hall ──
const VIEW = { at: [0, 0, 0], y: 812, k: 172, up: 14.6, far: 9 };
const standing = eye({ at: VIEW.at, px: [960, VIEW.y], k: VIEW.k, up: VIEW.up, far: VIEW.far });
const SIDE = 4.5; // the columns stand on this line, left and right
const PLACES = Array.from({ length: 13 }, (_, i) => 2.4 - i * 4);
const quad = (see, x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([X, Z]) => see([X, 0, Z]).slice(0, 2));
/** A column with its base. grown 0..1 = how far it has risen out of the floor */
function column(ctx, see, X, Z, grown = 1) {
  const [x, y, k] = see([X, 0, Z]);
  const high = 9.4 * grown * k;
  if (high < 2) return;
  const r = 0.52 * k;
  const far = clamp(-Z / 46);
  const [base, lit, deep] = ['#1f6153', '#c4efc0', '#0c2b3a'].map((colour) => mixHex(colour, '#e9b49a', 0.62 * far));
  form(ctx, box(x - r * 1.5, y - 0.34 * k * Math.min(1, grown * 6), r * 3, 0.42 * k), mixHex('#b98579', '#f0c3a4', far), sh(x - r * 2, 0, x, 0, '#ffe7c2', 0.8), sh(x + r * 1.6, 0, x, 0, '#6b4163', 0.7));
  form(ctx, box(x - r, y - 0.3 * k - high, r * 2, high), base, sh(x - r * 1.25, 0, x + r * 0.1, 0, lit, 0.9), sh(x + r * 1.1, 0, x - r * 0.1, 0, deep, 0.85));
  if (k > 60) for (const s of [-0.62, -0.28, 0.1, 0.46, 0.76]) form(ctx, box(x + s * r - 0.02 * k, y - 0.3 * k - high, 0.045 * k, high), rgba(s < 0 ? deep : '#061d2b', 0.35));
}
const hall = () => art('1a colonnade', W + 120, H + 120, (c) => {
  c.translate(60, 60);
  const { see } = standing;
  const flat = (X, Z) => see([X, 0, Z]).slice(0, 2);
  const horizon = see([0, 0, -400])[1];
  // the light at the end, garden on the left, wall on the right
  form(c, ALL, '#8a5570', sh(960, horizon + 60, 960, -200, '#3f2a56', 0.85));
  form(c, [[-60, -60], [900, horizon - 60], [900, horizon + 20], [-60, H + 60]], '#f4cfa0', sh(-60, 0, 700, 300, '#fff2cf', 0.8), sh(0, 620, 0, 430, '#8fae78', 0.9));
  for (const [x, w, h] of [[40, 70, 330], [250, 58, 270], [420, 48, 220], [560, 38, 160], [665, 30, 120], [750, 22, 84]]) form(c, (q) => blob(q, [[x - w / 2, 470, 1], [x - w * 0.55, 440 - h * 0.35], [x, 440 - h, 1], [x + w * 0.55, 440 - h * 0.35], [x + w / 2, 470, 1]]), '#6f9a7c', sh(x - w * 0.7, 0, x + w * 0.2, 0, '#e9f3b0', 0.8), sh(x + w * 0.6, 0, x, 0, '#3b5f73', 0.6));
  form(c, [[W + 60, -60], [1020, horizon - 60], [1020, horizon + 20], [W + 60, H + 60]], '#9c627a', sh(1000, 0, 1500, 0, '#e8a994', 0.7), sh(W + 100, 0, 1500, 0, '#4a2c58', 0.8));
  // ceiling: beams, each lit from the left
  form(c, [[-60, -60], [W + 60, -60], [1030, horizon - 52], [890, horizon - 52]], '#5c3a63', sh(300, 0, 960, 300, '#c9828c', 0.5));
  for (const Z of PLACES.toReversed()) {
    if (Z > -9) continue;
    const [a, b, d] = [see([-SIDE - 0.5, 9, Z]), see([SIDE + 0.5, 9, Z]), see([SIDE + 0.5, 8.1, Z])];
    form(c, [a, b, d, [a[0], d[1]]].map(([x, y]) => [x, y]), mixHex('#7d4a68', '#e9b49a', clamp(-Z / 60)), sh(a[0], 0, mix(a[0], b[0], 0.7), 0, '#ffd9b0', 0.7));
  }
  // the floor, tile by tile
  form(c, [[-60, H + 60], [-60, horizon + 6], [W + 60, horizon + 6], [W + 60, H + 60]], '#7c4c64');
  const random = prng(77);
  for (let Z = -44; Z < 5; Z++) for (let X = -14; X < 14; X++) {
    const shade = random();
    const [x] = flat(X + 0.5, Z);
    if (x < -300 || x > W + 300) continue;
    form(c, quad(see, X - 0.5 + 0.02, Z - 0.5 + 0.02, X + 0.5 - 0.02, Z + 0.5 - 0.02), mixHex(mixHex('#a9687a', '#bd7a7c', shade), '#e0a08c', clamp(-Z / 40)));
  }
  // the sun falls between the columns, in stripes
  PLACES.forEach((Z) => {
    const [z0, z1] = [Z - 3.3, Z - 0.75];
    const long = 11.5;
    const stripe = [[-SIDE - 9, z0 - 1.6], [SIDE + long - 7, z0 + 3.1], [SIDE + long - 7, z1 + 3.1], [-SIDE - 9, z1 - 1.6]].map(([X, zz]) => flat(X, Math.min(4.6, zz)));
    form(c, stripe, 'rgba(255,214,160,0.62)', sh(0, 0, 900, 0, '#fff3cf', 0.5));
  });
  for (let X = -14; X < 14; X++) form(c, limb([flat(X + 0.5, 4.5), flat(X + 0.5, -10), flat(X + 0.5, -44)], [3.2, 1.6, 0.6], 20), 'rgba(98,52,84,0.75)');
  for (let Z = -44; Z < 5; Z++) { const y = flat(0, Z + 0.5)[1]; form(c, box(-60, y - 0.012 * see([0, 0, Z + 0.5])[2], W + 120, Math.max(0.8, 0.02 * see([0, 0, Z + 0.5])[2])), `rgba(98,52,84,${Z > -26 ? 0.7 : 0.3})`); }
  halo(c, 960, horizon - 8, 330, '#ffe2b2', 0.95);
  for (const Z of PLACES.toReversed()) for (const s of [1, -1]) column(c, see, s * SIDE, Z);
  halo(c, 200, 160, 900, '#ffe9bd', 0.35);
}, 1);

// ── the people, from far to near ──
const suit = (coat, i, more = {}) => ({ look: { ...dress(coat, 'light', { hair: '#2b1c20', ...more }), skin: crowd(i).look.skin }, hair: 'short' });
const GUESTS = [ // X, Z, what he wears, from which time
  { X: -0.5, Z: -17, who: crowd(6), era: 'pack' },
  { X: 1.45, Z: -14, who: crowd(3), era: 'pack' },
  { X: -1.75, Z: -11, who: crowd(12), era: '' },
  { X: 1.8, Z: -8.4, who: crowd(5), era: '' },
  { X: -2.6, Z: -6.2, who: crowd(8), era: 'flares' },
  { X: 2.35, Z: -4.3, who: crowd(1), era: 'flares' },
  { X: -1.15, Z: -2.9, who: suit(['#6d7a58', '#eef0c2', '#353f35'], 2), era: 'cardigan' },
  { X: -2.65, Z: 1.0, who: suit(['#4b5686', '#e6e9ff', '#20264f'], 3), era: 'suit', broom: true },
  { X: 3.25, Z: 2.9, who: suit(['#6a4a63', '#f6d3c4', '#33203c'], 7), era: 'suit' },
];
const TALL = 2.5;
/** What makes a decade, drawn over the figure in units of its body */
const ERA = {
  suit: (c, [coat, lit, deep], nod) => {
    form(c, [[-34, -812], [34, -812], [0, -628]], '#f5efe2', sh(-30, -800, 10, -760, '#ffffff', 0.8));
    form(c, [[-9, -806], [9, -806], [13, -690], [0, -650], [-13, -690]], '#7b3f6e');
    for (const s of [-1, 1]) {
      form(c, (q) => blob(q, [[s * 30, -826, 1], [s * 66, -790, 1], [s * 78, -738, 1], [s * 56, -728, 1], [s * 4, -604, 1], [s * 16, -690]]), s < 0 ? mixHex(coat, lit, 0.35) : mixHex(coat, deep, 0.3), sh(s * 80, -700, s * 30, -760, deep, 0.5));
      for (const y of [-590, -540, -490]) form(c, circlePts(s * 30, y, 8, 16), '#e5cfa0', sh(s * 30 + 9, y + 9, s * 30, y, '#6b4a4a', 0.7));
    }
    form(c, limb([[4, -604], [30, -560], [34, -470]], [2, 3, 2], 14), rgba(deep, 0.8));
    const y = -972 - 9 * nod; // and a hat
    form(c, (q) => blob(q, [[-60, y + 6, 1], [-54, y - 44], [-22, y - 62], [0, y - 52], [22, y - 62], [54, y - 44], [60, y + 6, 1]]), mixHex(coat, deep, 0.25), sh(-70, y - 40, 0, y - 20, lit, 0.7));
    form(c, box(-59, y - 14, 118, 18), deep);
    form(c, (q) => q.ellipse(0, y + 5, 96, 14, 0, 0, 6.29), mixHex(coat, deep, 0.35), sh(-100, y, -10, y + 6, lit, 0.7));
  },
  cardigan: (c, [coat, , deep]) => {
    form(c, [[-30, -816], [30, -816], [0, -560]], '#efe3cb');
    form(c, limb([[-32, -818], [0, -560], [0, -440]], [5, 5, 4], 20), mixHex(coat, deep, 0.5));
    form(c, limb([[32, -818], [0, -560]], [5, 5], 20), mixHex(coat, deep, 0.5));
    for (const y of [-540, -495, -450]) form(c, circlePts(10, y, 7, 14), '#e5cfa0');
  },
  flares: (c) => {
    for (const s of [-1, 1]) form(c, (q) => blob(q, [[s * 16, -330, 1], [s * 80, -330, 1], [s * 82, -230], [s * 116, -8, 1], [s * 6, -8, 1], [s * 22, -220]]), '#5b4a94', sh(s * 60 - 60, -100, s * 60, -100, '#c9b6f2', 0.6), sh(s * 60 + 60, -60, s * 60 + 10, -100, '#2b1f56', 0.7));
  },
  pack: (c, [, , deep]) => {
    for (const s of [-1, 1]) form(c, limb([[s * 58, -812], [s * 74, -720], [s * 82, -610]], [13, 14, 11], 20), mixHex('#3f8a8f', deep, 0.2), sh(s * 60 - 30, -700, s * 60, -700, '#c5f2e4', 0.7));
  },
  '': () => {},
};
/** lift 0..1 = he does not know where to put his feet · bow 0..1 = he agrees with his whole body · see = another camera, up 0..1 = how far he stands up out of the picture, like a figure in a pop-up book */
function guest(ctx, man, i, t, when, { nod, lift, bow = 0, broomUp = null, see = standing.see, up = 1 }) {
  if (up < 0.02) return;
  const [x, y, k] = see([man.X, 0, man.Z]);
  const tall = TALL * k;
  const { look, hair } = man.who;
  const hop = lift * Math.max(0, Math.sin(t * 11 + i * 2.1));
  const sit = 0.13 * bow;
  // his shadow lies across the floor to the right
  form(ctx, [[-0.2, 0], [0.2, 0], [2.3, 0.52], [2.62, 0.74], [2.3, 0.84], [1.9, 0.86]].map(([dx, dz]) => see([man.X + dx * mix(1, up, clamp(dx)), 0, man.Z + dz * up]).slice(0, 2)), 'rgba(84,40,78,0.5)');
  ctx.save();
  if (up < 1) { ctx.translate(0, y); ctx.scale(1, up); ctx.translate(0, -y); }
  const [sx, sy] = [x + (lift > 0 ? 3 * Math.sin(t * 13 + i) * lift : 0), y - 0.15 * tall * hop];
  if (man.era === 'pack') scaled(ctx, sx, sy + 0.214 * sit * tall, tall / 1000, (c) => form(c, (q) => q.roundRect(-150, -812, 300, 330, 60), '#3f8a8f', sh(-170, -700, -60, -700, '#c5f2e4', 0.8), sh(170, -500, 60, -600, '#143f52', 0.8)));
  const pocket = i % 3 === 1;
  personF(ctx, sx, sy, tall, { // with pepper underfoot the hands fly up in front of the chest
    t: t + i, look, hair, arms: man.broom ? 'none' : pocket ? 'pocket' : lift > 0 ? 'carry' : 'down', hold: lift, loadW: 170, short: man.era === 'suit' || man.era === 'flares' ? 1 : 0, nod, turn: clamp(-man.X / 7, -0.4, 0.4) + 0.5 * lift * Math.sin(t * 5 + i * 1.7), l: 1, r: 0.2, shade: 0.6, ph: t * 1.9 + i * 0.37, amp: lift, sit,
  });
  scaled(ctx, sx, sy, tall / 1000, (c) => {
    c.translate(0, 214 * sit + (lift ? lift * (7 - 15 * Math.abs(Math.sin(2 * Math.PI * (t * 1.9 + i * 0.37)))) : -1.6 * Math.sin((t + i) * 1.85)));
    ERA[man.era](c, look.coat, nod);
    if (man.broom) broomman(c, look, broomUp);
  });
  ctx.restore();
}
/** Both arms and the broom. up = { fetch 0..1, sweep −1..1, stop 0..1 }, in units of the body */
function broomman(c, look, { fetch, sweep, stop }) {
  const foot = [mix(-470, mix(150 + 120 * sweep, 210, stop), fetch), mix(14, mix(6 - 26 * Math.abs(sweep), -330, stop), fetch)];
  const top = [mix(-560, mix(-60 + 20 * sweep, -96, stop), fetch), mix(-1090, mix(-985, -1010, stop), fetch)];
  const on = (u) => [mix(foot[0], top[0], u), mix(foot[1], top[1], u)];
  const taken = s2(lin(0.12, 0.42, fetch));
  const reach = (u, rest) => { const p = on(u); return [mix(rest[0], p[0], taken), mix(rest[1], p[1], taken)]; };
  arm(c, look, [-98, -768], reach(0.6, [-138, -446]), { bend: 1, rim: -1, far: false });
  form(c, limb([foot, top], [13, 11], 12), '#c39a6b', sh(foot[0] - 40, 0, foot[0] + 40, 0, '#ffe7bd', 0.6));
  const angle = Math.atan2(top[1] - foot[1], top[0] - foot[0]) + Math.PI / 2;
  c.save();
  c.translate(...foot);
  c.rotate(angle);
  form(c, (q) => blob(q, [[-40, -96, 1], [40, -96, 1], [92, 8, 1], [60, 16], [0, 8], [-60, 16], [-92, 8, 1]]), '#8f7a4a', sh(-90, -60, 20, -40, '#f3e2a2', 0.8), sh(100, 10, 10, -40, '#4a3344', 0.6));
  for (const x of [-52, -20, 14, 48]) form(c, limb([[x * 0.45, -88], [x, 10]], [2, 3], 8), 'rgba(74,51,68,0.6)');
  form(c, box(-46, -104, 92, 18), '#8a3f7c');
  c.restore();
  arm(c, look, [98, -768], reach(0.42, [138, -446]), { bend: -1, rim: 1, far: false });
}

// ── the pepper ──
/** Points that are reached from one another by steps of exactly one inch in a few odd directions. That is why so many of them lie one inch apart */
const CORNS = memo('1a pepper corns', () => {
  const steps = [0.13, 0.61, 1.19, 1.74, 2.42, 2.87].map((a) => [Math.cos(a), Math.sin(a)]);
  const inside = ([x, z]) => Math.abs(x) < 3.95 && z > -15 && z < 3.5;
  const list = [[0.31, 1.13], [0.67, -7.2]];
  const cells = new Map();
  const free = ([x, z]) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const p of cells.get(`${Math.floor(x / 0.25) + i} ${Math.floor(z / 0.25) + j}`) ?? []) if (Math.hypot(p[0] - x, p[1] - z) < 0.25) return false; return true; };
  const keep = (p) => { const key = `${Math.floor(p[0] / 0.25)} ${Math.floor(p[1] / 0.25)}`; cells.set(key, [...(cells.get(key) ?? []), p]); };
  list.forEach(keep);
  for (let i = 0; i < list.length && list.length < 900; i++) for (const [dx, dz] of steps) for (const s of [1, -1]) {
    const p = [list[i][0] + s * dx, list[i][1] + s * dz];
    if (inside(p) && free(p)) { list.push(p); keep(p); }
  }
  return list;
});
const STROKES = memo('1a pepper strokes', () => CORNS.flatMap((a, i) => CORNS.slice(i + 1).filter((b) => Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1]) - 1) < 1e-6).map((b) => [a, b])));
/** How many true pairs one corn has. In the squared paper it is two at most */
export const PER_CORN = STROKES.length / CORNS.length;
/** Every corn: where it lies, when it lands, how large it is. Dust of pepper without strokes among them */
const FALLING = memo('1a pepper falling', () => {
  const random = prng(1946);
  const crumbs = Array.from({ length: 620 }, () => [mix(-4.1, 4.1, random()), mix(-15, 3.7, random() ** 0.7)]);
  return [...CORNS, ...crumbs].map(([X, Z], i) => ({ X, Z, corn: i < CORNS.length, late: clamp(0.62 * ((X + 4) / 8) + 0.32 * random()), r: i < CORNS.length ? mix(0.04, 0.062, random()) : mix(0.016, 0.034, random()), spin: random() * 3 }));
});
const FALL = 0.46;
/** The line as a shaker: where its two ends are */
function shaker(t, when) {
  const come = q4(lin(when.computer - 0.12, when.computer + 0.7, t));
  const tip = s2(lin(when.spilled - 0.5, when.spilled - 0.12, t)) * (1 - s2(lin(when.wins - 0.75, when.wins - 0.3, t)));
  const over = s2(lin(when.spilled - 0.2, when.spilled + 0.85, t));
  const leave = s2(lin(when.wins - 0.6, when.wins + 0.1, t));
  const shake = tip * Math.sin((t - when.spilled) * 34) * 12;
  const [x, y] = [mix(mix(-420, 760, come), 1240, over), mix(170, 206, tip) + shake - 420 * leave + 6 * Math.sin(t * 2)];
  const angle = 0.5 * (1 - come) + 0.92 * tip + 0.012 * shake;
  const half = 270;
  return { a: [x - half * Math.cos(angle), y - half * Math.sin(angle)], b: [x + half * Math.cos(angle), y + half * Math.sin(angle)], tip };
}
function pepper(ctx, t, when) {
  const first = when.spilled - 0.18;
  if (t < first) return;
  const { see } = standing;
  const span = 1.0;
  const lying = [];
  const flying = [];
  for (const { X, Z, corn, late, r, spin } of FALLING) {
    const start = first + late * span;
    const u = lin(start, start + FALL, t);
    if (u <= 0) continue;
    const [x, y, k] = see([X, 0, Z]);
    const size = Math.max(corn ? 1.6 : 0.7, r * k);
    if (u >= 1) {
      const bounce = Math.exp(-9 * (t - start - FALL)) * Math.abs(Math.sin((t - start - FALL) * 15)) * 0.16 * k;
      lying.push([x, y - bounce, size, spin, y]);
    } else {
      const from = shaker(start, when).b;
      flying.push([mix(from[0], x, u), mix(from[1], y, u * u * 0.75 + u * 0.25), size * mix(1.5, 1, u), spin + 9 * u, y]);
    }
  }
  inHeaps(ctx, lying, 'rgba(84,40,78,0.5)', (c, [x, , r, , y]) => { c.moveTo(x + 2.6 * r, y + 0.35 * r); c.ellipse(x + 0.9 * r, y + 0.35 * r, 1.7 * r, 0.6 * r, 0.12, 0, 6.29); });
  const all = [...lying, ...flying];
  inHeaps(ctx, all, '#1d1530', (c, [x, y, r, spin]) => { c.moveTo(x + r * Math.cos(spin), y - 0.4 * r + 0.86 * r * Math.sin(spin)); c.ellipse(x, y - 0.4 * r, r, 0.86 * r, spin, 0, 6.29); });
  inHeaps(ctx, all.filter(([, , r]) => r > 3), 'rgba(224,196,222,0.75)', (c, [x, y, r]) => { c.moveTo(x - 0.05 * r, y - 0.7 * r); c.arc(x - 0.35 * r, y - 0.75 * r, 0.3 * r, 0, 6.29); });
}
/** Hundreds of small forms of one colour. In heaps of 24, because one outline with a thousand parts takes the library a second */
function inHeaps(ctx, list, colour, one) {
  for (let i = 0; i < list.length; i += 24) form(ctx, (c) => { for (const part of list.slice(i, i + 24)) one(c, part); }, colour);
}
/** The true pairs: strokes that jump up between the corns, from the front to the back */
function strokes(ctx, t, when) {
  const from = when.pepper - 0.05;
  if (t < from) return;
  const { see } = standing;
  const parts = [[], []];
  for (const [i, [a, b]] of STROKES.entries()) {
    const z = (a[1] + b[1]) / 2;
    const start = from + 0.42 * lin(3.5, -13, z) + 0.12 * ((i * 0.618) % 1);
    const u = q4(lin(start, start + 0.22, t));
    if (u <= 0) continue;
    const [p, q] = [see([a[0], 0, a[1]]), see([b[0], 0, b[1]])];
    const e = [mix(p[0], q[0], u), mix(p[1], q[1], u)];
    const lift = -0.055 * p[2];
    const [dx, dy] = [e[0] - p[0], e[1] - p[1]];
    const long = Math.hypot(dx, dy) || 1;
    const w = Math.max(0.35, 0.0085 * p[2]);
    const [nx, ny] = [(-dy / long) * w, (dx / long) * w];
    for (const [k, [grow, down]] of [[1.7, 0.6], [0.95, 0]].entries()) parts[k].push([[p[0] + nx * grow, p[1] + lift + ny * grow + down * w], [e[0] + nx * grow, e[1] + lift + ny * grow + down * w], [e[0] - nx * grow, e[1] + lift - ny * grow + down * w], [p[0] - nx * grow, p[1] + lift - ny * grow + down * w]]);
  }
  const one = (c, [a, ...rest]) => { c.moveTo(...a); for (const p of rest) c.lineTo(...p); c.closePath(); };
  const glow = s2(lin(from, when.wins + 0.2, t));
  halo(ctx, 960, 800, 1150, GOLD.base, Math.round(0.34 * glow * 40) / 40, { flat: 0.45 });
  inHeaps(ctx, parts[0], rgba('#7a3f3a', 0.75), one);
  const gold = ctx.createLinearGradient(500, 1000, 960, 560); // the strokes are too thin for grain, a plain gradient does it
  gold.addColorStop(0, GOLD.base);
  gold.addColorStop(1, GOLD.light);
  inHeaps(ctx, parts[1], gold, one);
  // it sparkles
  for (let i = 0; i < 26; i++) {
    const [X, Z] = CORNS[(i * 37) % CORNS.length];
    const beat = Math.max(0, Math.sin(t * 5.2 + i * 2.4)) ** 6 * glow;
    if (beat < 0.05) continue;
    const [x, y, k] = see([X, 0.05, Z]);
    const r = 0.16 * k * beat;
    form(ctx, [[x, y - r * 1.5], [x + r * 0.16, y - r * 0.16], [x + r, y], [x + r * 0.16, y + r * 0.16], [x, y + r * 1.5], [x - r * 0.16, y + r * 0.16], [x - r, y], [x - r * 0.16, y - r * 0.16]], GOLD.core);
  }
}

// ── the picture ──
const pushed = (ctx, t, when) => { // slowly on into the hall
  const push = 1 + 0.035 * s2(lin(when.start - 0.5, when.wins + 1.5, t));
  const horizon = standing.see([0, 0, -400])[1];
  ctx.translate(960, horizon);
  ctx.scale(push, push);
  ctx.translate(-960, -horizon);
};
/** All of them. up(man) and see for the way in */
function guests(ctx, t, when, { up = () => 1, see } = {}) {
  const gone = 1 - s2(lin(when.computer - 0.1, when.computer + 0.35, t));
  const nodding = lin(when.start + 0.2, when.start + 0.7, t) * gone;
  const lifting = s2(lin(when.spilled + 0.12, when.spilled + 0.4, t)) * (1 - s2(lin(when.wins - 0.8, when.wins - 0.1, t)));
  const looking = s2(lin(when.computer + 0.05, when.computer + 0.4, t)) * (1 - s2(lin(when.spilled, when.spilled + 0.3, t)));
  const down = s2(lin(when.spilled + 0.1, when.spilled + 0.4, t));
  const stop = q4(lin(when.wins - 0.14, when.wins + 0.1, t));
  const broomUp = { fetch: s2(lin(when.spilled + 0.35, when.spilled + 1.0, t)), sweep: Math.sin((t - when.spilled - 0.9) * 8.5) * lin(when.spilled + 0.95, when.spilled + 1.1, t) * (1 - stop), stop };
  GUESTS.forEach((man, i) => { // the nod runs through the rows, from the oldest in front to those of 2026
    const beat = Math.sin((t - when.start) * 6.6 - (3 - man.Z) * 0.32);
    const nod = 0.85 * nodding * beat - 0.15 * nodding + 0.75 * looking - 0.7 * down;
    guest(ctx, man, i, t, when, { nod, bow: nodding * Math.max(0, -beat), lift: 0.95 * lifting, broomUp, up: up(man), see });
  });
}
/** when = { start, mathematicians, eighty, years, computer, back, looks, spilled, pepper, wins, end } */
export function inTheHall(ctx, t, when, { people = true } = {}) {
  ctx.save();
  pushed(ctx, t, when);
  ctx.drawImage(hall(), -60, -60, W + 120, H + 120);
  const air = 1 - s2(lin(when.wins - 0.7, when.wins - 0.1, t));
  foliage(ctx, t, { area: [-160, 660, 2200, 470], count: 58, size: [60, 150], colour: '#54284e', a: 0.36 * air, seed: 4, flat: 0.34, sway: 1.5 }); // the cypresses of the garden move on the floor
  if (air > 0) dust(ctx, t, { seed: 32, count: 60, from: [60, 160, 1500, 640], fly: [90, 60], life: 5, sway: 30, size: [2, 6], colour: '#fff3cf', a: 0.75 * air });
  strokes(ctx, t, when);
  pepper(ctx, t, when);

  // eighty years: one dot for ten of them, from the front to the back
  const gone = 1 - s2(lin(when.computer - 0.1, when.computer + 0.35, t));
  const years = [['1946', when.eighty - 0.22, [0.62, 1.05], 118], ['2026', when.years + 0.12, [0.5, -15.4], 92]];
  if (gone > 0) {
    ctx.save();
    ctx.globalAlpha *= gone;
    for (let i = 1; i < 8; i++) {
      const at = when.eighty + 0.04 + i * 0.075;
      const u = q4(lin(at, at + 0.2, t));
      if (u <= 0) continue;
      const [x, y, k] = standing.see([mix(0.6, 0.45, i / 8), 0, 0.5 - 14 * (i / 8) ** 0.95]);
      form(ctx, (c) => c.ellipse(x + 0.05 * k, y + 0.03 * k, 0.13 * k * u, 0.05 * k * u, 0, 0, 6.29), 'rgba(84,40,78,0.6)');
      form(ctx, circlePts(x, y - 0.08 * k - 0.4 * k * (1 - u), 0.1 * k * u, 24), '#fff3da', sh(x + 0.12 * k, y, x, y - 0.1 * k, '#b06a80', 0.6));
    }
    ctx.restore();
  }

  if (people) guests(ctx, t, when);
  if (gone > 0) for (const [text, said, [X, Z], size] of years) {
    const u = q4(lin(said, said + 0.28, t));
    if (u <= 0) continue;
    const [x, y] = Z > 0 ? standing.see([X, 0, Z]) : [966, 292]; // the last year stands over the heads at the end of the hall
    ctx.save();
    ctx.globalAlpha *= u * gone;
    const place = [x, y + 24 * (1 - u)];
    if (Z < 0) halo(ctx, x, y - 30, 190, '#5a2c56', 0.7, { op: 'source-over', flat: 0.6 });
    type(ctx, text, place[0] + size * 0.04, place[1] + size * 0.04, { size, align: 'center', color: '#6a3560' });
    type(ctx, text, ...place, { size, align: 'center', color: '#fff3da' });
    ctx.restore();
  }
  ctx.restore();

  // the line
  if (t > when.computer - 0.15 && t < when.wins + 0.15) {
    const { a, b } = shaker(t, when);
    halo(ctx, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 900, '#35c3ea', (0.32 + 0.1 * Math.sin(t * 5)) * lin(when.computer - 0.15, when.computer + 0.3, t) * (1 - s2(lin(when.wins - 0.6, when.wins + 0.1, t)))); // its light goes with it through the whole hall
    line(ctx, [a, b], { t, w: 8 });
  }
  const won = q4(lin(when.wins - 0.3, when.wins + 0.02, t));
  if (won > 0) {
    ctx.save();
    ctx.globalAlpha *= won;
    halo(ctx, 960, 190, 560, '#3a1f4a', 0.75, { op: 'source-over', flat: 0.4 });
    type(ctx, 'MORE PAIRS', 960, 236 + 18 * (1 - won), { size: 150, sp: 3, align: 'center', color: GOLD.light });
    ctx.restore();
  }
}

/** 1.31 ⇒ 1.32: the camera sinks from above until the squares run away from us, and the columns rise out of the joints */
export function gridToHall(ctx, u, { before, after, t }, when) {
  if (u <= 0) { before(ctx); return; }
  if (u >= 1) { after(ctx); return; }
  const v = s2(lin(0, 0.8, u));
  const { see } = eye({ at: [0, 0, 0], px: [960, mix(FROM_ABOVE.y, VIEW.y, v)], k: mix(FROM_ABOVE.k, VIEW.k, v), up: mix(FROM_ABOVE.up, VIEW.up, v), far: mix(FROM_ABOVE.far, VIEW.far, v) });
  const flat = (X, Z) => see([X, 0, Z]).slice(0, 2);
  const horizon = see([0, 0, -300])[1];
  const stone = s2(lin(0.1, 0.6, u));
  form(ctx, ALL, '#f4cfa0', sh(960, horizon + 40, 960, -300, '#8a5570', 0.8 * stone));
  const floor = [[-60, H + 60], [-60, Math.max(-60, horizon)], [W + 60, Math.max(-60, horizon)], [W + 60, H + 60]];
  const seeSheet = ([X, Y, Z]) => see([X - FROM_ABOVE.at[0], Y, Z]);
  if (stone < 1) { // the sheet in the sun, until it has become stone
    ctx.save();
    ctx.beginPath();
    trace(ctx, floor);
    ctx.clip();
    ground(ctx, seeSheet, t);
    ctx.restore();
  }
  ctx.save();
  ctx.globalAlpha *= stone;
  form(ctx, floor, '#bd7a7c', sh(-100, 100, 1300, 700, '#ffd9a8', 0.8), sh(W + 100, H, 900, 500, '#8a5070', 0.6));
  ctx.restore();
  const [near, away] = [4.4, mix(-7, -44, v)];
  const colour = rgba(mixHex(SQUARED, '#7a4468', stone), 0.85);
  const wide = (Z) => Math.max(0.5, 0.017 * see([0, 0, Z])[2]);
  const squares = () => {
    for (let X = -14; X < 14; X++) form(ctx, limb([flat(X + 0.5, near), flat(X + 0.5, mix(near, away, 0.3)), flat(X + 0.5, away)], [wide(near), wide(mix(near, away, 0.3)), wide(away)], 20), colour);
    for (let Z = Math.ceil(away); Z < 5; Z++) { const y = flat(0, Z - 0.5)[1]; form(ctx, box(-60, y - wide(Z), W + 120, 2 * wide(Z)), colour); }
  };
  if (stone < 1) { // on the sheet they are there already, over its edge they run only as it becomes the floor
    const edge = sheetEdge(seeSheet);
    ctx.save();
    ctx.beginPath();
    trace(ctx, edge);
    ctx.clip();
    squares();
    ctx.restore();
    if (stone > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-60, -60, W + 120, H + 120);
      trace(ctx, edge);
      ctx.clip('evenodd');
      ctx.globalAlpha *= stone;
      squares();
      ctx.restore();
    }
  } else squares();
  // the dots of the sheet sink into the floor, the thick golden strokes between them go out
  const left = 1 - s2(lin(0.05, 0.45, u));
  if (left > 0) for (let c = 0; c < 6; c++) for (let r = 0; r < 4; r++) {
    const [x, y, k] = see([c - 2.5, 0, r - 1.5]);
    ctx.save();
    ctx.globalAlpha *= left;
    if (c < 5) form(ctx, limb([[x, y], flat(c - 1.5, r - 1.5)], [0.026 * k, 0.026 * k], 6), GOLD.base);
    if (r < 3) form(ctx, limb([[x, y], flat(c - 2.5, r - 0.5)], [0.026 * k, 0.026 * k], 6), GOLD.base);
    form(ctx, (q) => q.ellipse(x, y, 0.095 * k, 0.095 * k * mix(1, 0.4, v), 0, 0, 6.29), '#2c2742');
    ctx.restore();
  }
  const rise = s2(lin(0.3, 0.9, u));
  if (rise > 0) for (const Z of PLACES.toReversed()) for (const s of [1, -1]) column(ctx, see, s * SIDE, Z, rise);
  const land = s2(lin(0.72, 0.97, u));
  if (land > 0) { ctx.save(); ctx.globalAlpha *= land; inTheHall(ctx, t, when, { people: false }); ctx.restore(); }
  // they stand up out of the paper as the floor tilts, the nearest last
  ctx.save();
  pushed(ctx, t, when);
  guests(ctx, t, when, { see, up: (man) => q4(lin(0.3 + 0.012 * (man.Z + 17), 0.68 + 0.012 * (man.Z + 17), u)) });
  ctx.restore();
}
