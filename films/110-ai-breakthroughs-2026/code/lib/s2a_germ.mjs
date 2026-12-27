// Place 17, rows 2.24 to 2.27: the germ, hard as marbles. A truckload of sand, one golden grain, a sleeping mouse, and a dish that says who has had it so far.
import {
  art, blob, form, H, halo, limb, lin, memo, mix, orb, osc, personF, prng, q4, ring, s2, scaled, sh, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { line, lit } from './line.mjs';
import { AMBER, GOLD, LINE, WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { pill } from './s2a_mirror.mjs';
import { coil } from './s2a_tape.mjs';
import { footUp, palmAt, reelAt, twoHands } from './s2a_ward.mjs';

// ── things ──
const VIOLET = ['#6a4cae', '#e6d3ff', '#22124e'];
const marbleArt = (dead) => memo(`2a marble ${dead}`, () => art(`2a marble ${dead}`, 200, 200, (c) => {
  if (dead) {
    form(c, (q) => { q.arc(100, 100, 84, 0, 7); }, '#2a3a5c', sh(100, 200, 100, 90, '#54688e', 0.5));
    form(c, (q) => { q.arc(100, 100, 66, 0, 7); }, '#1a2747');
    return;
  }
  form(c, (q) => q.arc(100, 100, 94, 0, 7), VIOLET[0], sh(150, 196, 96, 80, VIOLET[2], 0.95), sh(30, 10, 90, 92, VIOLET[1], 0.75));
  form(c, (q) => q.ellipse(68, 58, 23, 14, -0.7, 0, 7), '#ffffff');
}));
/** One ball of the germ */
export const marble = (ctx, x, y, r, dead = false) => ctx.drawImage(marbleArt(dead), x - r * 1.064, y - r * 1.064, r * 2.128, r * 2.128);

/** The cluster: places of its balls [x, y, z] in radii of a ball, from the back to the front */
const GRAPE = (() => {
  const random = prng(151);
  const list = [];
  for (let tries = 0; tries < 6000 && list.length < 46; tries++) {
    const [a, b, far] = [random() * 6.283, Math.acos(2 * random() - 1), 3.5 * random() ** 0.4];
    const p = [far * Math.sin(b) * Math.cos(a) * 1.22, far * Math.cos(b) * 0.94, far * Math.sin(b) * Math.sin(a) * 0.8];
    if (list.every((q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 1.44)) list.push(p);
  }
  return list.sort((a, b) => a[2] - b[2]);
})();

// ── 2.24 · nothing gets through ──
const FLOOR = 884;
const CLUSTER = { x: 1010, y: 372, r: 84 };
const under = () => memo('2a under the lens', () => art('2a under the lens', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('under the lens', W + 120, H + 120, [1070, 420], 680, [[0, '#0d2446'], [0.4, '#1f5a72'], [0.75, '#5fae9f'], [1, '#b9ecd0']], { low: 0.05, high: 0.93, seed: 152 }), 0, 0);
  c.translate(60, 60);
  form(c, box(-60, FLOOR, W + 120, 260), '#14365a', sh(0, FLOOR - 6, 0, FLOOR + 60, '#9fdcc4', 0.6), sh(0, H + 60, 0, FLOOR + 40, '#0a1a38', 0.8));
}));
const COLOURS = [['#efe6cf', '#e0a45c'], ['#efe6cf', '#5fc39a'], ['#d9e4ee', '#5f86b8'], ['#efe6cf', '#c98a9c']];
const SHOTS = 62;
/** Where capsule n comes to lie: a low heap round x = 960 */
const LIES = (() => {
  const random = prng(153);
  const list = [];
  for (let row = 0; list.length < SHOTS; row++) for (let i = 0; i < 17 - row * 2.6 && list.length < SHOTS; i++) list.push([960 + (i - (16 - row * 2.6) / 2) * 62 + 24 * (random() - 0.5), FLOOR + 22 - row * 31 + 8 * random(), (random() - 0.5) * 1.1]);
  return list;
})();
const capsules = (ctx, t, w) => {
  const random = prng(154);
  for (let n = 0; n < SHOTS; n++) {
    const hit = mix(w.first, w.last, (n / SHOTS) ** 0.85);
    const [side, a, colours, speed] = [n % 2 ? 1 : -1, (random() - 0.5) * 1.9, COLOURS[Math.floor(random() * 4)], 0.3 + 0.1 * random()];
    const point = [CLUSTER.x + side * Math.cos(a) * CLUSTER.r * 4.7, CLUSTER.y + Math.sin(a) * CLUSTER.r * 3.4];
    if (t < hit - speed) continue;
    if (t < hit) {
      const u = lin(hit - speed, hit, t);
      pill(ctx, mix(side > 0 ? W + 120 : -120, point[0], u), mix(point[1] - side * 40 - 60, point[1], u), 104, (side > 0 ? 0.1 : -0.1) + a * 0.3, colours);
      continue;
    }
    const [lx, ly, angle] = LIES[n];
    const u = lin(hit, hit + 0.62, t);
    const x = mix(point[0], lx, 1 - (1 - u) ** 1.5) + side * 150 * Math.sin(Math.PI * u);
    const y = mix(point[1], ly, u * u) - 110 * Math.sin(Math.PI * u) * (1 - u) - 18 * Math.abs(Math.sin(Math.PI * lin(hit + 0.62, hit + 0.8, t)));
    pill(ctx, x, y, 104, angle + (1 - u) * side * 7, colours);
  }
};
const hits = (s) => ({ first: s.w('germ') + 0.42, last: s.w('work') + 0.1 });
export function hardGerm(ctx, t, s, { grown = 1, heap: withHeap = true } = {}) {
  const w = hits(s);
  const name = s.w('MRSA');
  form(ctx, ALL, '#0d2446');
  ctx.drawImage(under(), -60 + 10 * osc(t), -60);
  halo(ctx, CLUSTER.x, CLUSTER.y, 560, '#a98af0', 0.4 * grown, { grain: 0.2 });
  halo(ctx, CLUSTER.x, FLOOR + 30, 460, '#0a1a38', 0.7 * grown, { op: 'source-over', flat: 0.12, grain: 0.2 });
  // every hit makes it tremble, more it does not do
  const shake = Math.sin(t * 60) * 3.4 * (t > w.first && t < w.last ? 1 : 0);
  const near = 1 + 0.07 * lin(s.a, s.b, t);
  GRAPE.forEach(([x, y, z], i) => {
    const own = s2(lin(0.5 * (i / GRAPE.length), 0.5 + 0.5 * (i / GRAPE.length), grown));
    const angle = 0.05 * Math.sin(t * 0.8);
    const [px, py] = [x * Math.cos(angle) - y * Math.sin(angle), y * Math.cos(angle) + x * Math.sin(angle)];
    marble(ctx, CLUSTER.x + shake + px * CLUSTER.r * near, CLUSTER.y + py * CLUSTER.r * near + 6 * osc(t), CLUSTER.r * near * (0.94 + 0.05 * z) * own);
  });
  if (withHeap) capsules(ctx, t, w);
  words(ctx, t, [{ w: 'MRSA', t: name - 0.05 }], 84, 262, { size: 190, color: '#f0e6ff' });
}
/** 2.23 → 2.24: into the glove, until its rubber is the whole picture and its nubs are balls */
export function intoTheGlove(ctx, u, { t, s }, next) {
  const [px, py] = palmAt(t, s);
  const share = u ** 2.2 * 0.5 + 0.5 * s2(u);
  const k = 1 + 15 * share ** 1.6;
  const [x, y] = [mix(px, CLUSTER.x, share), mix(py, CLUSTER.y, share)];
  const old = sheet(0, (c) => twoHands(c, t, s));
  scaled(ctx, x - px * k, y - py * k, k, (c) => c.drawImage(old, 0, 0));
  // from the middle of the palm the close view opens
  const r = 1500 * s2(lin(0.3, 1, u)) ** 1.4;
  if (r < 2) return;
  const fresh = sheet(1, (c) => hardGerm(c, t, next, { grown: s2(lin(0.38, 1, u)) }));
  form(ctx, (c) => c.arc(x, y, r + 16, 0, 7), '#e6fff2', sh(0, y - r, 0, y + r, '#1d6664', 0.5));
  form(ctx, (c) => c.arc(x, y, r, 0, 7), '#5fae9f', (c) => c.drawImage(fresh, 0, 0));
}

// ── 2.25 · forty-six billion grains ──
const SAND = ['#b58d5e', '#f7dfae', '#7a5340'];
const yard = () => memo('2a yard', () => art('2a yard', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('yard sky', W + 120, H + 120, [1150, 640], 740, [[0, '#123a4c'], [0.4, '#27686b'], [0.75, '#78b796'], [1, '#f3e8b4']], { low: 0.08, high: 0.94, seed: 155 }), 0, 0);
  c.translate(60, 60);
  form(c, box(-60, FLOOR - 24, W + 120, 300), '#5a5648', sh(0, FLOOR - 30, 0, FLOOR + 50, '#d9c48c', 0.7), sh(0, H + 60, 0, FLOOR + 60, '#2a2a3c', 0.8));
}));
/** The hill at growth g: the outline from left to right */
const hill = (g) => {
  const [high, half] = [90 + 520 * g, 300 + 520 * g];
  return Array.from({ length: 49 }, (_, i) => {
    const u = i / 24 - 1;
    const slope = Math.max(0, 1 - Math.abs(u) ** 1.25) ** 1.08;
    return [960 + u * half, FLOOR + 34 - high * slope * (1 + 0.03 * Math.sin(i * 2.1))];
  });
};
const grains = () => memo('2a grains', () => art('2a grains', 1800, 760, (c) => {
  const random = prng(156);
  form(c, box(0, 0, 1800, 760), SAND[0]);
  for (let i = 0; i < 9000; i++) {
    c.fillStyle = ['#ffeec4', '#b98a5c', '#8f6248', '#f3d29a'][i % 4];
    const r = 1 + 1.8 * random();
    c.fillRect(random() * 1800, random() * 760, r, r);
  }
}));
function truck(ctx, t, x, y, tip, shake) {
  const wheel = (wx) => {
    form(ctx, (c) => c.arc(wx, y - 48, 50, 0, 7), '#141a30', sh(wx, y - 100, wx, y - 50, '#5a688c', 0.5));
    form(ctx, (c) => c.arc(wx, y - 48, 23, 0, 7), '#9fb0bc', orb(wx - 8, y - 58, 18, '#ffffff', 0.7));
  };
  contact(ctx, x + 180, y + 4, 330, '#1a1a2c', 0.8, 0.1);
  form(ctx, box(x - 20, y - 104, 440, 30), '#24304c', sh(0, y - 108, 0, y - 80, '#8fa0b8', 0.5));
  ctx.save(); // the body tips backwards over its rear axle
  ctx.translate(x + 410, y - 104);
  ctx.rotate(0.72 * tip + shake);
  form(ctx, [[-290, 0], [-330, -176], [30, -176], [46, -30], [16, 0]], '#2f8f78', sh(0, -190, 0, -90, '#c9ffe4', 0.75), sh(0, 10, 0, -90, '#0d4a4a', 0.75));
  for (let i = 0; i < 5; i++) form(ctx, box(-268 + i * 64, -166, 12, 160), '#1f6a5c', sh(-272 + i * 64, 0, -262 + i * 64, 0, '#a7ecca', 0.6));
  form(ctx, (c) => blob(c, [[-320, -174], [-230, -216 + 30 * tip], [-120, -230 + 46 * tip], [0, -206 + 26 * tip], [30, -174]]), SAND[0], sh(0, -240, 0, -180, SAND[1], 0.8));
  ctx.restore();
  form(ctx, limb([[x + 170, y - 100], [x + 190 + 40 * tip, y - 100 - 160 * tip]], [13, 9]), '#9fb0bc', sh(x + 190, 0, x + 170, 0, '#f4fbff', 0.7));
  form(ctx, (c) => c.roundRect(x - 170, y - 268, 172, 200, [44, 14, 8, 8]), '#2f8f78', sh(0, y - 280, 0, y - 180, '#c9ffe4', 0.8), sh(0, y - 50, 0, y - 150, '#0d4a4a', 0.7));
  form(ctx, (c) => c.roundRect(x - 150, y - 244, 96, 82, [30, 8, 8, 8]), '#14365a', sh(x - 160, y - 250, x - 90, y - 180, '#d8f6ee', 0.6));
  halo(ctx, x - 172, y - 104, 70, AMBER.light, 0.8, { grain: 0.1 });
  for (const wx of [x - 96, x + 230, x + 346]) wheel(wx);
}
const TIP = [806, 690]; // where the sand leaves the truck
const sandWhen = (s) => ({ forty: s.w('forty-six'), billion: s.w('billion'), program: s.w('a program'), picked: s.w('picked'), one: s.w('one') });
/** The grain at the tip of the line at the end of 2.25 */
const HELD = [1010, 214];
/** How much of the sand has been poured, and how far the hill has grown */
const poured = (t, w) => {
  const pours = lin(w.forty - 0.7, w.program - 0.3, t);
  return [pours, s2(pours) * 0.5 + pours * 0.5];
};
const hillShape = (g) => [...hill(g), [960 + 900, FLOOR + 60], [960 - 900, FLOOR + 60]];
export function sandHill(ctx, t, s, { grain = true, heap = true } = {}) {
  const w = sandWhen(s);
  form(ctx, ALL, '#123a4c');
  ctx.drawImage(yard(), -60, -60);
  const [pours, g] = poured(t, w);
  const running = t > w.forty - 0.75 && t < w.program - 0.2;
  const tip = s2(lin(w.forty - 1.1, w.forty - 0.4, t)) * (1 - 0.3 * s2(lin(w.program - 0.3, w.program + 0.5, t)));
  truck(ctx, t, 260, FLOOR + 30, tip, running ? 0.006 * Math.sin(t * 50) : 0);
  if (heap && t < w.billion + 0.6) capsules(ctx, 1e6, { first: 0, last: 1 }); // they lie where they fell, until the sand covers them
  const shape = hillShape(g);
  const [dip, out] = [s2(lin(w.program - 0.1, w.picked - 0.28, t)), s2(lin(w.picked - 0.12, w.one - 0.02, t))];
  if (g > 0.001) form(ctx, shape, SAND[0], (c) => { c.drawImage(grains(), 60, FLOOR + 40 - 700); }, sh(1700, 260, 1000, 640, SAND[1], 0.75), sh(200, 900, 900, 620, SAND[2], 0.8));
  if (g > 0.001) form(ctx, box(-60, FLOOR + 32, W + 120, 30), null, (c) => sh(0, FLOOR + 30, 0, FLOOR + 62, '#5a5648', 1)(c));
  // the stream and what jumps off it
  if (running) {
    const top = hill(g)[22];
    const flow = (points, wide, a) => {
      if (a <= 0.02) return;
      form(ctx, limb(points, points.map((_, n) => wide * a * (0.7 + 0.22 * n))), SAND[0], (c) => { for (let n = -1; n < 3; n++) c.drawImage(grains(), 0, ((t * 1100) % 700) - 760 + n * 700); }, sh(points.at(-1)[0] - wide * 1.4, 0, points.at(-1)[0] + wide * 0.2, 0, SAND[1], 0.6), sh(points.at(-1)[0] + wide * 1.5, 0, points.at(-1)[0] + wide * 0.3, 0, SAND[2], 0.5));
    };
    // first out of the truck, and then from above, load after load
    flow([TIP, [860, 700], [904, 752], [926, Math.max(800, top[1] + 30)]], 40, Math.min(1, 9 * (pours + 0.03)) * s2(lin(TIP[1] - 60, TIP[1] + 20, top[1])));
    const more = lin(0.1, 0.2, pours) * (1 - lin(0.93, 1, pours));
    if (more > 0) flow([[966, -160], [962, mix(-150, 0.4 * top[1], lin(0.1, 0.17, pours))], [958, mix(-140, top[1] + 40, lin(0.1, 0.2, pours))]], 44, more);
    const random = prng(157);
    for (let i = 0; i < 70; i++) {
      const age = (t * 1.5 + random()) % 1;
      const way = (random() - 0.5) * 2;
      form(ctx, (c) => c.arc(top[0] + way * 360 * age, top[1] - 90 * Math.sin(Math.PI * age * 0.9) * random() + 260 * age * age, 2 + 3 * random(), 0, 7), i % 2 ? SAND[1] : SAND[0]);
    }
  }
  // you in front of it
  contact(ctx, 1716, FLOOR + 62, 120, '#1a1a2c', 0.8, 0.14);
  personF(ctx, 1712, FLOOR + 62, 430, { t, look: WHO.you.look, hair: WHO.you.hair, back: 1, away: 0.5, arms: 'pocket', nod: 0.5 * s2(lin(w.forty, w.billion + 0.5, t)), l: 0.9, r: 0.2 });
  words(ctx, t, [{ w: '46', t: w.forty - 0.04 }, { w: 'BILLION', t: w.billion - 0.04 }], 1408, 214 - 330 * s2(lin(w.program - 0.35, w.program + 0.05, t)), { size: 186, align: 'center', color: '#fff6dc' });

  // the line goes in like a needle and comes out with one grain
  if (t > w.program - 0.42) {
    const from = [1330, -120];
    const goal = [930, 640];
    const deep = dip * (1 - out);
    const tipAt = [mix(mix(from[0], goal[0], dip), HELD[0], out), mix(mix(from[1], goal[1], dip), HELD[1], out)];
    const start = [mix(from[0], 1180, out), -120];
    const spine = Array.from({ length: 30 }, (_, i) => { const u = i / 29; return [mix(start[0], tipAt[0], u) + 26 * Math.sin(Math.PI * u) * (1 - deep), mix(start[1], tipAt[1], u)]; });
    ctx.save(); // everywhere but on the hill: what is in the sand cannot be seen
    ctx.beginPath();
    ctx.rect(-60, -200, W + 120, H + 460);
    shape.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
    ctx.closePath();
    ctx.clip('evenodd');
    lit(ctx, spine[10], spine.at(-1), { reach: 220, strength: 0.4 });
    line(ctx, spine, { t, w: 9, alive: 0.6, shiver: 0.8 * deep });
    ctx.restore();
    if (deep > 0.4) halo(ctx, tipAt[0], tipAt[1], 200, LINE.base, 0.5 * deep, { grain: 0.4 });
    if (out > 0.02) {
      const random = prng(158); // sand trickles off
      for (let i = 0; i < 26; i++) { const age = lin(w.picked - 0.05 + 0.02 * i, w.picked + 0.7 + 0.02 * i, t); if (age > 0 && age < 1) form(ctx, (c) => c.arc(goal[0] + 50 + (random() - 0.5) * 170, mix(420, 700, age * age) - 180 * out * (1 - age), 2.4 + 2 * random(), 0, 7), SAND[1]); }
      if (grain) goldGrain(ctx, tipAt[0], tipAt[1] + 18, 30 * s2(lin(0.12, 0.5, out)), t);
    }
  }
}
/** The one grain: a small crystal */
export function goldGrain(ctx, x, y, r, t) {
  if (r < 1) return;
  halo(ctx, x, y, r * 5.4, GOLD.base, 0.62, { grain: 0.2 });
  const a = 0.5 * Math.sin(t * 1.6);
  const p = Array.from({ length: 7 }, (_, i) => { const b = a + (i / 7) * 6.283; const far = r * [1, 0.86, 1.04, 0.92, 1.02, 0.84, 0.96][i]; return [x + Math.cos(b) * far, y + Math.sin(b) * far]; });
  form(ctx, p, GOLD.base, sh(x + r, y + r, x - r * 0.2, y - r * 0.2, GOLD.deep, 0.8), sh(x - r, y - r, x, y, GOLD.core, 0.9));
  form(ctx, [p[4], p[5], [x + r * 0.1, y - r * 0.05]], GOLD.light);
  form(ctx, [p[3], p[4], [x + r * 0.1, y - r * 0.05]], GOLD.core);
}
/** 2.24 → 2.25: the heap of capsules stays where it lies, the yard comes in behind it */
export function heapStays(ctx, u, { t, s }, next) {
  const share = q4(u);
  const x = -(W + 40) * share;
  const [old, fresh] = [sheet(0, (c) => hardGerm(c, t, s, { heap: false })), sheet(1, (c) => sandHill(c, t, next, { heap: false }))];
  ctx.drawImage(old, x, 0);
  ctx.drawImage(fresh, x + W + 40, 0);
  form(ctx, box(x + W - 10, -60, 60, H + 120), '#0d2446', sh(x + W - 12, 0, x + W + 30, 0, '#9fdcc4', 0.5));
  const [pours, g] = poured(t, sandWhen(next));
  ctx.save();
  if (pours > 0) { // where the hill has come in already, it lies in front of the heap
    ctx.beginPath();
    ctx.rect(-60, -60, W + 120, H + 120);
    hillShape(g).forEach(([px, py], i) => (i ? ctx.lineTo(px + x + W + 40, py) : ctx.moveTo(px + x + W + 40, py)));
    ctx.closePath();
    ctx.clip('evenodd');
  }
  capsules(ctx, t, hits(s));
  ctx.restore();
}
// ── 2.26 and 2.27 · the mouse ──
const FIELD = { x: 1010, y: 214, step: 84, r: 35 };
const HIT = [4, 5];
const LEFT = [6, 7];
const place = (i, j) => [FIELD.x + i * FIELD.step, FIELD.y + j * FIELD.step * 0.84];
const night = () => memo('2a mouse night', () => art('2a mouse night', W + 120, H + 120, (c) => {
  c.drawImage(litPlate('mouse night', W + 120, H + 120, [560, 560], 700, [[0, '#0f1f44'], [0.4, '#28487a'], [0.75, '#7a8fb4'], [1, '#f3d8b4']], { low: 0.1, high: 0.9, seed: 159 }), 0, 0);
}));
/** A mouse asleep on cotton wool, a tiny bandage round its back. (x, y) = the middle of the cotton's foot, k = size */
function mouse(ctx, t, x, y, k) {
  scaled(ctx, x, y, k, (c) => {
    const breath = 1 + 0.022 * Math.sin(t * 2.1);
    contact(c, 0, 6, 420, '#0a1430', 0.7, 0.12);
    form(c, (q) => blob(q, [[-390, -10], [-400, -90], [-330, -150], [-240, -140], [-150, -186], [-30, -168], [80, -190], [200, -160], [300, -170], [386, -110], [396, -30], [330, 10], [100, 18], [-160, 16]]), '#d9dbe6', sh(-300, -240, 0, -60, '#fffaf0', 0.9), sh(0, 60, 0, -70, '#6c7ba4', 0.75));
    form(c, limb([[214, -196], [330, -150], [360, -84], [280, -50], [170, -66]], [14, 11, 9, 7, 4]), '#c79aa4', sh(0, -210, 0, -110, '#ffe2dc', 0.6));
    // body, curled up
    const top = (py) => -140 + (py + 140) * breath;
    form(c, (q) => blob(q, [[-190, -146], [-196, -240], [-120, -330], [10, -372], [140, -340], [226, -256], [236, -170], [160, -132], [-40, -124]].map(([px, py]) => [px, top(py)])), '#b9b2bd', sh(-160, -400, 0, -240, '#fff6ea', 0.85), sh(200, -90, 60, -230, '#584f74', 0.8));
    form(c, (q) => blob(q, [[-20, -376], [70, -366], [112, -262], [116, -140], [30, -126], [14, -250]].map(([px, py]) => [px, top(py)])), '#efe6d6', sh(0, -390, 40, -260, '#ffffff', 0.7), sh(120, -120, 60, -240, '#8c80a0', 0.6));
    for (const at of [0.33, 0.66]) form(c, limb([[mix(-20, 70, at), top(-374)], [mix(16, 114, at), top(-250)], [mix(30, 116, at), top(-134)]], [1.4, 2.6, 1.4]), '#a99cb0');
    // head, laid on its paws
    form(c, (q) => blob(q, [[-350, -162], [-316, -214], [-240, -262], [-160, -256], [-124, -190], [-150, -134], [-250, -124], [-326, -136]]), '#c4bdc6', sh(-300, -290, -230, -180, '#fff6ea', 0.85), sh(-160, -100, -220, -170, '#6a5f84', 0.6));
    for (const [ex, ey, er] of [[-150, -278, 46], [-214, -286, 42]]) { form(c, (q) => q.ellipse(ex, ey, er, er * 1.08, 0.2, 0, 7), '#b9b2bd', sh(ex - er, ey - er, ex, ey, '#fff6ea', 0.7)); form(c, (q) => q.ellipse(ex + 3, ey + 4, er * 0.62, er * 0.7, 0.2, 0, 7), '#d9a0a8', sh(ex, ey + er, ex, ey - er * 0.3, '#8a5a74', 0.6)); }
    form(c, limb([[-268, -194], [-250, -184], [-230, -190]], [2, 3.4, 2]), '#453a58');
    form(c, (q) => q.ellipse(-350, -166, 12, 9, 0, 0, 7), '#c9808c');
    for (const [a, b] of [[-10, -30], [4, -6], [16, 16]]) form(c, limb([[-330, -160 + a * 0.4], [-400, -164 + b]], [1.4, 0.8]), '#efe6ee');
    form(c, (q) => blob(q, [[-300, -126], [-250, -144], [-206, -132], [-216, -112], [-290, -108]]), '#d9a8ac', sh(0, -150, 0, -120, '#ffe2dc', 0.6));
  });
}
const mouseWhen = (s) => ({ infected: s.w('infected'), left: s.w('it left'), hundred: s.w('a hundred'), fewer: s.w('fewer'), person: s.w('no person'), yet: s.w('it yet') });
/** The grain from the moment it falls into the field: [x, y, r] */
export function asleep(ctx, t, s, { grain = true } = {}) {
  const w = mouseWhen(s);
  const lands = w.left - 0.42;
  const bowl = s2(lin(w.person - 0.62, w.person + 0.1, t));
  form(ctx, ALL, '#0f1f44');
  const near = 1 + 0.04 * lin(s.a, w.person, t);
  scaled(ctx, 960 * (1 - near), 540 * (1 - near), near, (c) => {
    c.drawImage(night(), -60, -60);
    lampGlow(c);
    form(c, box(-60, 866, W + 120, 280), '#33497a', sh(0, 860, 0, 940, '#f0d2b4', 0.55), sh(0, H + 40, 0, 900, '#0f1f44', 0.7));
    mouse(c, t, 470, 900, 1.06);
    // ten times ten
    const [hx, hy] = place(...HIT);
    for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) {
      const [x, y] = place(i, j);
      const comes = xo(lin(w.infected - 0.62 + 0.026 * (i + j), w.infected - 0.3 + 0.026 * (i + j), t));
      if (comes <= 0) continue;
      const one = i === LEFT[0] && j === LEFT[1];
      const far = Math.hypot(x - hx, (y - hy) * 1.2);
      const dies = one ? 0 : s2(lin(lands + 0.1 + far / 820, lands + 0.34 + far / 820, t));
      const wave = 10 * Math.sin(Math.PI * lin(lands + far / 820, lands + 0.36 + far / 820, t));
      const gone = 1 - bowl;
      const r = FIELD.r * comes;
      if (dies > 0 && gone > 0.02) marble(c, x, y + 4, r * 0.86 * s2(dies) * gone, true);
      if (dies < 1 && !(one && bowl > 0)) marble(c, x, y - wave, r * (1 - 0.94 * dies) * (one ? 1 : gone));
    }
    // the grain has fallen in between them
    if (grain && t > lands - 0.02 && bowl <= 0) goldGrain(c, hx + 40, hy + 34 - 24 * Math.abs(ring(t - lands, 2.4, 6)), 24, t);
    words(c, t, [{ w: '100×', t: w.hundred - 0.04 }], 84, 262 - 420 * bowl, { size: 210, color: '#fff3cf' });
    words(c, t, [{ w: 'FEWER', t: w.fewer - 0.04 }], 92, 400 - 420 * bowl, { size: 120, color: '#fff3cf' });
  });
  if (bowl > 0) dish(ctx, t, bowl, w);
}
const lampGlow = (c) => halo(c, 420, 300, 540, AMBER.light, 0.34, { grain: 0.2 });
/** The dish comes from below and catches the last ball and the grain */
export const RIM = { x: 1160, y: 500, rx: 620, ry: 120 };
function dish(ctx, t, bowl, w) {
  const { x, rx, ry } = RIM;
  const y = RIM.y + 760 * (1 - bowl);
  contact(ctx, x, 968 + 500 * (1 - bowl), 640, '#0a1430', 0.7 * bowl, 0.1);
  const wall = (c) => { c.moveTo(x - rx, y); c.bezierCurveTo(x - rx + 24, y + 260, x - rx * 0.66, y + 440, x - rx * 0.44, y + 452); c.lineTo(x + rx * 0.44, y + 452); c.bezierCurveTo(x + rx * 0.66, y + 440, x + rx - 24, y + 260, x + rx, y); };
  form(ctx, wall, '#c3cad8', sh(x - rx, y, x - rx * 0.1, y + 160, '#fffdf4', 0.75), sh(x + rx, y + 380, x - rx * 0.2, y + 120, '#46568a', 0.8));
  form(ctx, (c) => c.ellipse(x, y, rx, ry, 0, 0, 7), '#eef0ee', sh(x - rx, 0, x + rx, 0, '#ffffff', 0.8));
  form(ctx, (c) => c.ellipse(x, y + 8, rx - 26, ry - 16, 0, 0, 7), '#8fa0c0', sh(x + rx, y, x - rx * 0.2, y, '#f4f6f4', 0.8), sh(x, y - ry, x, y, '#4a5a88', 0.75));
  // both in the dish, from where they were
  const [bx, by] = place(...LEFT);
  const [gx, gy] = place(...HIT);
  const bob = 5 * osc(t, 1, 1);
  marble(ctx, mix(bx, x + 150, bowl), mix(by, y - 2, bowl) - 120 * Math.sin(Math.PI * bowl) + bob * 0.4, mix(FIELD.r, 62, bowl));
  goldGrain(ctx, mix(gx + 40, x - 130, bowl), mix(gy + 34, y + 26, bowl) - 160 * Math.sin(Math.PI * bowl), mix(24, 36, bowl), t);
  form(ctx, wall, null, (c) => {
    words(c, t, [{ w: 'TESTED', t: w.person - 0.02 }, { w: 'IN', t: w.person + 0.1 }, { w: 'MICE.', t: w.person + 0.2 }], x, y + 250, { size: 118, align: 'center', color: '#1f2c58' });
    words(c, t, [{ w: 'NOT', t: w.yet - 0.5 }, { w: 'IN', t: w.yet - 0.4 }, { w: 'PEOPLE.', t: w.yet - 0.3 }], x, y + 372, { size: 118, align: 'center', color: '#1f2c58' });
  });
}
/** 2.25 → 2.26: the grain slips off the line and falls, and we fall with it */
export function grainFalls(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => sandHill(c, t, s, { grain: false })), sheet(1, (c) => asleep(c, t, next, { grain: false }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 6, W + 120, 54), '#1a1a2c', sh(0, y + H - 8, 0, y + H + 18, '#d9c48c', 0.6));
  fallingGrain(ctx, t, next, share);
}
/** Until it lands it hangs in the air in front of the picture, slower and slower */
function fallingGrain(ctx, t, next, share) {
  const lands = mouseWhen(next).left - 0.42;
  const [hx, hy] = place(...HIT);
  const v = lin(next.a - 0.1, lands, t);
  goldGrain(ctx, mix(HELD[0], hx + 40, s2(v)), mix(mix(HELD[1] + 18, 150, share), hy + 34, v ** 3), mix(30, 24, s2(v)), t);
}
export function mouseNight(ctx, t, s) {
  asleep(ctx, t, s);
  if (t < mouseWhen(s).left - 0.42) fallingGrain(ctx, t, s, 1);
}

/** 2.27 → 2.28: we look into the dish from above, its rim is the roll of the tape, and it rolls away over the floor */
export function rimToRoll(ctx, u, { t, s }, next) {
  const half = 0.5;
  const [tx, ty, tr] = reelAt(t, next);
  if (u < half) {
    const v = s2(u / half);
    ctx.drawImage(sheet(0, (c) => mouseNight(c, t, s)), 0, 0);
    const [rx, ry] = [mix(RIM.rx, 1160, v), mix(RIM.ry, 1160, v)];
    const [x, y] = [mix(RIM.x, 960, v), mix(RIM.y, 540, v)];
    // the coil grows inwards from the rim
    const ringWide = s2(lin(0, 0.7, u / half));
    ctx.save();
    ctx.translate(x, y);
    ctx.transform(1, 0, 0, ry / rx, 0, 0);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, 7);
    if (ringWide < 1) { ctx.moveTo(rx * (1 - ringWide), 0); ctx.arc(0, 0, rx * (1 - ringWide), 0, 7); }
    ctx.clip('evenodd');
    coil(ctx, 0, 0, rx, u * 3, { light: [-1, -1] });
    ctx.restore();
    return;
  }
  const v = s2((u - half) / (1 - half)); // the reel lets the new room in little by little
  footUp(ctx, t, next);
  if (v < 1) coil(ctx, mix(960, tx, v), mix(540, ty, v), mix(1160, tr, v), 1.5 + 3 * v, { light: [mix(-1, 1, v), -1] });
}
