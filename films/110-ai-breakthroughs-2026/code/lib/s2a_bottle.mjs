// Place 18: the plastic bottle. Smooth from afar, knitted from close by, and a golden tangle that pulls its thread. Rows 2.15 and 2.16.
//   smooth(ctx, x, y, h, { label: 1, turned })     the bottle, foot at (x, y)
//   knit(ctx, x, y, h, { rows, t })                the same one, knitted; rows = how many of its 34 rows are still there
//   tangle(ctx, x, y, r, { spin })                 the golden protein, strand(u) = its path
import {
  art, blob, clamp, form, H, halo, kf, limb, lin, memo, mix, orb, osc, prng, q4, ring, s2, scaled, sh, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { basinMirror, glassAt, waterGlass } from './s2a_basin.mjs';

// ── the shape ──
export const ROWS = 34;
/** Half its width at v = 0 (foot) .. 1 (cap), as a share of its height */
const WIDE = 0.158;
export function girth(v) {
  if (v < 0.03) return WIDE * mix(0.84, 1, v / 0.03);
  if (v < 0.68) return WIDE * (1 - 0.035 * (v < 0.3 || v > 0.6 ? Math.sin(v * 80) ** 2 : 0));
  if (v < 0.87) return WIDE * mix(1, 0.4, s2((v - 0.68) / 0.19));
  return WIDE * 0.4;
}
const outline = (x, y, h, from = 0, to = 0.93) => {
  const list = Array.from({ length: 61 }, (_, i) => mix(from, to, i / 60));
  return [...list.map((v) => [x - girth(v) * h, y - v * h]), ...list.reverse().map((v) => [x + girth(v) * h, y - v * h])];
};
const PLASTIC = { base: '#5fae9f', lit: '#effff4', dark: '#12444c' };
function cap(ctx, x, y, h) {
  const [w, top] = [0.074 * h, y - h];
  form(ctx, (c) => c.roundRect(x - w, top, 2 * w, 0.075 * h, 0.012 * h), '#2e8f78', sh(x - w * 1.1, 0, x + w * 0.3, 0, '#c9ffe4', 0.85), sh(x + w * 1.2, 0, x + w * 0.1, 0, '#0c3f42', 0.8));
  for (let i = 0; i < 7; i++) form(ctx, box(x - w * 0.86 + i * w * 0.27, top + 0.014 * h, w * 0.05, 0.05 * h), '#17605a');
}
/** turned −1..1 shifts what is printed on the label round the bottle, 0 = it faces us · see 0..1 how much one can look through it · water 0..1 */
export function smooth(ctx, x, y, h, { turned = 0, label = '18', water = 0.52, bend = 0, t = 0, closed = true } = {}) {
  const w = WIDE * h;
  const shape = outline(x, y, h);
  form(ctx, shape, null, (c) => { c.globalAlpha *= 0.5; form(c, shape, PLASTIC.base, sh(x - w, 0, x + w * 0.3, 0, PLASTIC.lit, 0.5), sh(x + w * 1.1, 0, x, 0, PLASTIC.dark, 0.9)); });
  form(ctx, outline(x, y, h, 0.012, water), null, (c) => {
    c.globalAlpha *= 0.7;
    form(c, outline(x, y, h * 0.995, 0.012, water), '#3f9a93', sh(x - w, 0, x, 0, '#d9fff0', 0.8), sh(x + w * 1.1, 0, x + w * 0.1, 0, '#0d3c48', 0.85), sh(0, y, 0, y - h * 0.24, '#0f4a50', 0.6));
  });
  form(ctx, (c) => c.ellipse(x, y - water * h, w * 0.97, h * 0.016 + h * 0.003 * osc(t), 0.02 * bend, 0, 7), '#a7e6d2', sh(x + w, 0, x - w, 0, '#2f8f8c', 0.7));
  // ribs, then the long light along its left side
  for (const v of [0.1, 0.15, 0.2, 0.25, 0.63, 0.67]) form(ctx, limb([[x - girth(v) * h * 0.99, y - v * h], [x, y - v * h + 0.012 * h], [x + girth(v) * h * 0.99, y - v * h]], [0.0012 * h, 0.0032 * h, 0.0012 * h], 24), '#d9fff0', sh(x + w, 0, x - w * 0.4, 0, '#1a5a5e', 0.85));
  if (label) {
    const [top, tall] = [y - 0.57 * h, 0.24 * h];
    form(ctx, box(x - w, top, 2 * w, tall), '#e9e0c2', (c) => {
      const px = x + turned * 2.4 * w;
      for (const v of [0.075, 0.9]) c.drawImage(stripe(), x - w, top + tall * v, 2 * w, tall * 0.045);
      for (let i = 0; i < 9; i++) form(c, box(x + ((((i / 9 + turned * 0.55) % 1) + 1) % 1) * 4 * w - 2 * w + 1.35 * w, top + tall * (0.24 + 0.055 * i), w * (0.5 + 0.2 * (i % 3)), tall * 0.022), '#6fa394');
      form(c, box(px - w * 0.66, top + tall * 0.14, w * 1.32, tall * 0.72), '#e9e0c2'); // the number has a field of its own, no small print runs through it
      type(c, label, px, top + tall * 0.76, { size: tall * 0.82, align: 'center', color: '#173f42' });
    }, sh(x - w * 1.02, 0, x - w * 0.55, 0, '#8b7a70', 0.75), sh(x + w * 1.02, 0, x + w * 0.2, 0, '#5c4f5c', 0.85), sh(x - w * 0.55, 0, x - w * 0.1, 0, '#ffffff', 0.4));
  }
  form(ctx, limb([[x - w * 0.74, y - 0.05 * h], [x - w * 0.78, y - 0.4 * h], [x - w * 0.74, y - 0.66 * h], [x - w * 0.5, y - 0.78 * h], [x - w * 0.27, y - 0.86 * h]], [0.004, 0.011, 0.012, 0.008, 0.004].map((v) => v * h)), '#ffffff');
  form(ctx, limb([[x + w * 0.86, y - 0.06 * h], [x + w * 0.88, y - 0.3 * h]], [0.002 * h, 0.005 * h]), '#c9fff0');
  if (closed) cap(ctx, x, y, h);
  else form(ctx, (c) => c.ellipse(x, y - 0.93 * h, girth(0.93) * h, 0.01 * h, 0, 0, 7), PLASTIC.dark, sh(x - 0.06 * h, 0, x, 0, PLASTIC.lit, 0.8));
}
const stripe = () => memo('2a label stripe', () => art('2a label stripe', 200, 10, (c) => form(c, box(0, 0, 200, 10), '#2e8f78')));

// ── knitted ──
/** A path that is written once and stroked several times */
const trace = () => {
  const steps = [];
  return { steps, moveTo: (...at) => steps.push(['moveTo', at]), lineTo: (...at) => steps.push(['lineTo', at]), quadraticCurveTo: (...at) => steps.push(['quadraticCurveTo', at]) };
};
const draw = (ctx, { steps }) => {
  ctx.beginPath();
  steps.forEach(([step, at]) => ctx[step](...at));
  ctx.stroke();
};
const THREAD = ['#0f4a50', '#7fd0bc', '#f1fff8'];
/** One V-stitch after the other round the front of the bottle, row by row. The last row can be half undone: rows = 12.4 */
export function knit(ctx, x, y, h, { rows = ROWS, a = 1, missing = null, t = 0, colours = THREAD } = {}) {
  if (rows <= 0 || a <= 0) return null;
  const tall = (0.93 * h) / ROWS;
  const paths = { left: trace(), right: trace() };
  let end = null;
  const last = Math.ceil(rows);
  for (let row = 0; row < last; row++) {
    if (missing?.(row)) continue;
    const v = (row + 0.5) / ROWS;
    const half = girth(v * 0.93) * h * (1 + 0.012 * osc(t, 1, row * 0.6));
    const base = y - row * tall;
    const count = Math.max(6, Math.round((half * Math.PI) / (tall * 1.12)));
    const until = row === last - 1 ? rows - row : 1;
    for (let i = 0; i < count; i++) {
      if ((i + 1) / count > until + 1e-6) break;
      const at = (u) => x + half * Math.sin(((u / count) * 2 - 1) * (Math.PI / 2) * 0.985);
      const [l, m, r] = [at(i + 0.06), at(i + 0.5), at(i + 0.94)];
      const sag = tall * 0.18 * Math.cos((((i + 0.5) / count) * 2 - 1) * (Math.PI / 2));
      paths.left.moveTo(l, base - tall * 1.02 + sag);
      paths.left.quadraticCurveTo(l + (m - l) * 0.15, base - tall * 0.35 + sag, m, base + sag);
      paths.right.moveTo(r, base - tall * 1.02 + sag);
      paths.right.quadraticCurveTo(r + (m - r) * 0.15, base - tall * 0.35 + sag, m, base + sag);
      end = [r, base - tall * 0.5 + sag];
    }
  }
  const W1 = tall * 0.5;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.lineCap = 'round';
  const both = (width, colour, dx, dy) => {
    ctx.save();
    ctx.translate(dx, dy);
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    draw(ctx, paths.left);
    draw(ctx, paths.right);
    ctx.restore();
  };
  form(ctx, outline(x, y, h, 0, 0.93 * Math.min(1, last / ROWS)), null, (c) => { c.globalAlpha *= 0.62; c.fillStyle = '#0d3c44'; c.fillRect(x - h, y - h, 2 * h, h); });
  both(W1 * 1.24, colours[0], 0, W1 * 0.16);
  both(W1, colours[1], 0, 0);
  both(W1 * 0.3, colours[2], -W1 * 0.2, -W1 * 0.12);
  // round like a bottle: dark towards the right edge
  ctx.restore();
  form(ctx, outline(x, y, h, 0, 0.93 * Math.min(1, last / ROWS)), null, (c) => { c.globalAlpha *= a; sh(x + WIDE * h * 1.1, 0, x + WIDE * h * 0.1, 0, '#072a34', 0.72)(c); sh(x - WIDE * h * 1.1, 0, x - WIDE * h * 0.7, 0, '#072a34', 0.4)(c); });
  return end;
}

// ── the golden tangle ──
/** The path of the protein, u = 0..1, in lengths of its radius: [x, y, z] */
export const strand = (u, spin = 0) => {
  const a = 2 * Math.PI * 9 * u;
  const b = 2 * Math.PI * 1.37 * u + 0.4;
  const far = 0.8 + 0.2 * Math.sin(2 * Math.PI * 4 * u + 1);
  const p = [far * Math.cos(a) * Math.cos(b), far * Math.sin(a), far * Math.cos(a) * Math.sin(b)];
  const q = [p[0], p[1] * 0.8 - p[2] * 0.6, p[1] * 0.6 + p[2] * 0.8];
  const [c, s] = [Math.cos(spin), Math.sin(spin)];
  return [q[0] * c + q[2] * s, q[1], q[2] * c - q[0] * s];
};
/** How it is painted, six slices from the back to the front: rim, body and shine. DULL = the one that nature made */
const GOLDEN = { rim: '#80551f', body: ['#7d5420', '#a06c1c', '#c48d2c', '#e0ab3a', '#f7c948', '#f7c948'], shine: [GOLD.deep, '#c99a3c', '#e8bd55', GOLD.light, GOLD.light, GOLD.core] };
export const DULL = { rim: '#33505a', body: ['#3f5c66', '#4d6c74', '#5d7d82', '#6f8f92', '#81a0a0', '#8fadab'], shine: ['#4d6c74', '#5d7d82', '#76969a', '#8fadab', '#a9c4c0', '#bcd3ce'] };
/** to = so far the strand is there · w = its thickness in radii */
export function tangle(ctx, x, y, r, { spin = 0, to = 1, w = 0.115, roll = 0, flat = false, tones = GOLDEN } = {}) {
  const N = 230;
  const count = Math.round(N * clamp(to));
  if (count < 2) return;
  const [cr, sr] = [Math.cos(roll), Math.sin(roll)];
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const [px, py, pz] = strand(i / N, spin);
    return [x + r * (px * cr - py * sr), y + r * (px * sr + py * cr), pz];
  });
  const order = points.slice(1).map((p, i) => [points[i], p, points[Math.min(count, i + 2)], (p[2] + points[i][2]) / 2]).sort((a, b) => a[3] - b[3]);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let layer = 0; layer < 6; layer++) { // from the back to the front, in six slices
    const slice = order.slice(Math.floor((layer / 6) * order.length), Math.floor(((layer + 1) / 6) * order.length));
    const path = trace();
    slice.forEach(([a, b, c]) => { path.moveTo(a[0], a[1]); path.lineTo(b[0], b[1]); path.lineTo((b[0] + c[0]) / 2, (b[1] + c[1]) / 2); });
    const depth = layer / 5;
    const wide = w * r * mix(0.78, 1.12, depth);
    const pass = (width, colour, d = 0) => { ctx.save(); ctx.translate(-d, -d); ctx.lineWidth = width; ctx.strokeStyle = colour; draw(ctx, path); ctx.restore(); };
    if (!flat) pass(wide * 1.42, tones.rim);
    pass(wide, tones.body[layer]);
    pass(wide * 0.36, tones.shine[layer], wide * 0.18);
  }
  ctx.restore();
}

// ── pearls, all alike ──
export const PEARL = ['#8fdcc6', '#ffffff', '#1a5f64'];
export function pearl(ctx, x, y, r) {
  form(ctx, (c) => c.arc(x, y, r, 0, 7), PEARL[0], sh(x + r * 0.5, y + r * 1.1, x - r * 0.1, y - r * 0.1, PEARL[2], 0.9), orb(x - r * 0.35, y - r * 0.4, r * 0.75, PEARL[1], 0.95));
}
const pearlArt = () => memo('2a pearl', () => art('2a pearl', 80, 80, (c) => pearl(c, 40, 40, 37)));
/** Many of them */
export const bead = (ctx, x, y, r) => ctx.drawImage(pearlArt(), x - r * 1.08, y - r * 1.08, r * 2.16, r * 2.16);
/** Places in a heap of `count` pearls: [x, y] in radii, the foot of the heap at y = 0, lowest first */
export const heap = (count, wide = 13) => {
  const places = [];
  for (let row = 0; places.length < count; row++) {
    const n = Math.max(1, wide - row);
    for (let i = 0; i < n && places.length < count; i++) places.push([(i - (n - 1) / 2) * 2.02, -1 - row * 1.74]);
  }
  return places;
};

// ── rows 2.15 and 2.16: your desk at dusk ──
const DESK = 800;
const BOTTLE = { x: 1430, y: 992, h: 930 };
const room = () => memo('2a dusk', () => art('2a dusk', W + 120, DESK + 80, (c) => {
  c.drawImage(litPlate('dusk wall', W + 120, DESK + 80, [430, 430], 720, [[0, '#1b0f26'], [0.35, '#43203c'], [0.7, '#a0554c'], [1, '#f5c08a']], { low: 0.08, high: 0.95, power: 1.25, seed: 111 }), 0, 0);
  // the screen, close by and out of focus at the left edge
  c.translate(60, 60);
  form(c, (q) => q.roundRect(-160, 90, 860, 540, 26), '#1a0f26', sh(700, 0, 560, 0, '#b8694c', 0.4));
  form(c, (q) => q.roundRect(-130, 118, 800, 480, 12), '#e6b48a', sh(-130, 600, 300, 200, '#b8705a', 0.7), sh(670, 100, 300, 360, '#fff0cf', 0.85));
  for (let i = 0; i < 9; i++) form(c, (q) => q.roundRect(40, 176 + i * 42, [420, 540, 360, 500, 280, 520, 440, 330, 480][i], 16, 8), '#bd7a62');
  form(c, [[210, 630], [330, 630], [356, 800], [184, 800]], '#1a0f26', sh(360, 0, 270, 0, '#8a4a44', 0.6));
}));
const deskTop = () => memo('2a dusk desk', () => art('2a dusk desk', W + 120, 360, (c) => {
  c.drawImage(litPlate('dusk desk', W + 120, 360, [480, 20], 700, [[0, '#1f1129'], [0.4, '#55293a'], [0.75, '#b06a4a'], [1, '#ffd79c']], { flat: 0.34, low: 0.12, high: 0.96, power: 1.2, seed: 112 }), 0, 0);
  form(c, box(0, 0, W + 120, 9), '#f0a878', sh(W, 0, 700, 0, '#4a2438', 0.9));
  const cable = [[-20, 210], [240, 150], [420, 236], [640, 176], [820, 250], [1010, 190], [1160, 110], [1300, 40]];
  form(c, limb(cable.map(([x, y]) => [x + 4, y + 13]), cable.map(() => 9)), '#1c0f26');
  form(c, limb(cable, cable.map(() => 9)), '#3b2238', sh(0, 60, 0, 220, '#f0b088', 0.7));
  const random = prng(113);
  for (let i = 0; i < 44; i++) {
    const [x, y, r] = [520 + 820 * random(), 60 + 230 * random(), 4 + 9 * random()];
    form(c, (q) => blob(q, [[x - r, y], [x, y - r * 0.8], [x + r, y - r * 0.2], [x + r * 0.5, y + r * 0.6], [x - r * 0.6, y + r * 0.5]]), '#a8743c', sh(x - r, y - r, x + r * 0.4, y + r * 0.4, '#ffe0a4', 0.9));
  }
}));

const when = (s) => ({ plastic: s.w('plastic bottle'), bottle: s.w('bottle'), reach: s.w('reach'), eighteen: s.w('eighteen'), take: s.w('take it apart'), building: s.w('building'), blocks: s.w('blocks') });
/** Place of the bottle on the screen: [x of its middle, y of its foot, h] */
function bottleAt(t, s, w) {
  const into = s2(lin(w.eighteen + 0.42, w.eighteen + 1.1, t));
  const out = s2(lin(w.take + 0.05, w.take + 0.75, t));
  const k = mix(mix(1, 3.4, into), 0.96, out);
  const drift = 14 * lin(s.a, w.eighteen, t);
  // the middle of the label, at 0.45 of its height
  const label = [mix(mix(BOTTLE.x - drift, 960, into), 640, out), mix(mix(BOTTLE.y - 0.45 * BOTTLE.h, 540, into), 560, out)];
  return { x: label[0], h: BOTTLE.h * k, y: label[1] + 0.45 * BOTTLE.h * k, k, into, out };
}
export function unravels(ctx, t, s, { bottle = true, ball = true } = {}) {
  const w = when(s);
  const at = bottleAt(t, s, w);
  form(ctx, ALL, '#1b0f26');
  // the room follows the camera, less than the bottle does
  const deep = 1 + (at.k - 1) * 0.55;
  const [rx, ry] = [at.x - BOTTLE.x * deep, at.y - 0.45 * at.h - (BOTTLE.y - 0.45 * BOTTLE.h) * deep];
  scaled(ctx, rx, ry, deep, (c) => {
    c.drawImage(room(), -60, -60);
    if (at.out > 0) { // the desk goes on to the right
      c.save(); // as its own mirror image, so there is no seam
      c.transform(-1, 0, 0, 1, 2 * (W + 60), 0);
      c.drawImage(room(), -60, -60);
      c.drawImage(deskTop(), -60, DESK);
      c.restore();
    }
    c.drawImage(deskTop(), -60, DESK);
  });
  halo(ctx, 1000, 560, 1500, '#7a3f3c', 0.85 * at.out, { flat: 0.7, grain: 0 });
  halo(ctx, at.x - 120, at.y - at.h * 0.4, 560, '#e8935c', 0.34 + 0.2 * at.out, { grain: 0.2 });

  const undo = t < w.take + 0.2 ? 0 : lin(w.take + 0.2, w.building + 0.42, t) ** 1.35;
  const rows = ROWS * (1 - undo);
  const stitched = s2(lin(w.eighteen + 0.5, w.eighteen + 1.05, t));
  const turned = kf(t, [[w.reach - 0.2, 1.15], [w.reach + 0.5, 0.9, s2], [w.eighteen - 0.34, 0.9], [w.eighteen + 0.1, 0, s2]]);
  const knock = 0.05 * ring(t - w.bottle - 0.02, 2.6, 3.4);
  const gone = s2(lin(w.eighteen + 0.25, w.eighteen + 0.8, t));
  const grips = s2(lin(w.reach - 0.08, w.reach + 0.24, t));
  const held = bottle && grips > 0.5 && gone < 1; // then it stands between your thumb and your fingers and is drawn there, once
  const standing = () => {
    ctx.save();
    ctx.translate(at.x, at.y);
    ctx.rotate(knock);
    if (stitched < 1) smooth(ctx, 0, 0, at.h, { turned, t, bend: knock * 60, water: 0.52 });
    if (stitched > 0) knit(ctx, 0, 0, at.h, { rows, a: stitched, t });
    if (stitched > 0 && undo < 0.1) { // the number is knitted in as well, until its rows are gone
      ctx.save();
      ctx.globalAlpha *= stitched * (1 - lin(0.02, 0.1, undo));
      type(ctx, '18', 0, -0.388 * at.h, { size: 0.197 * at.h, align: 'center', color: '#fff3cf' });
      ctx.restore();
    }
    ctx.restore();
  };
  if (bottle) contact(ctx, at.x + 30, at.y + 4, at.h * 0.3, '#1a0d24', 0.8 * (1 - undo * 0.6), 0.12);
  if (bottle && !held) standing();

  // the golden tangle pulls the thread to itself and lets it go in equal pearls
  const comes = xo(lin(w.take - 0.05, w.take + 0.5, t));
  const G = BALL;
  const roll = 7 * undo;
  const [gx, gy] = [mix(W + 260, G.x, comes), G.y + 8 * Math.sin(t * 9) * (undo > 0 && undo < 1 ? 1 : 0)];
  if (comes > 0 && undo > 0 && undo < 1) {
    const topRow = Math.min(ROWS - 1, Math.ceil(rows) - 1);
    const across = (rows % 1 || 1) * 2 - 1;
    const v = (topRow + 0.5) / ROWS * 0.93;
    const end = [at.x + girth(v) * at.h * Math.sin(across * 1.5), at.y - v * at.h];
    const hang = [mix(end[0], gx, 0.5), Math.min(end[1], gy) - 60 + 90 * Math.sin(t * 13) * 0.4];
    const thread = [end, [mix(end[0], hang[0], 0.6), mix(end[1], hang[1], 0.8)], hang, [mix(hang[0], gx, 0.6), mix(hang[1], gy, 0.4)], [gx - G.r * 0.7, gy - G.r * 0.3]];
    form(ctx, limb(thread, thread.map(() => 7)), THREAD[1], sh(0, gy, 0, hang[1], THREAD[0], 0.4), sh(end[0], end[1] - 60, end[0], end[1] + 20, THREAD[2], 0.5));
  }
  const places = heap(HEAP);
  for (let i = 0; i < HEAP; i++) {
    const starts = w.take + 0.42 + (i / HEAP) ** 0.75 * (w.building - w.take - 0.1);
    const u = lin(starts, starts + 0.5, t);
    if (u <= 0) continue;
    const [px, py] = places[i];
    const r = 15.5;
    const end = [960 + px * r, G.y + G.r + 30 + py * r];
    const x = mix(gx - 60, end[0], xo(u));
    const y = mix(gy - 40, end[1], u * u) - 150 * Math.sin(Math.PI * u) - 22 * Math.sin(Math.PI * lin(starts + 0.5, starts + 0.68, t));
    bead(ctx, x, y, r);
  }
  if (ball && comes > 0) {
    contact(ctx, gx, G.y + G.r * 0.96, G.r * 1.4, '#1a0d24', 0.8 * comes, 0.2);
    halo(ctx, gx, gy, G.r * 2.6, GOLD.base, 0.4 * comes, { grain: 0.2 });
    tangle(ctx, gx, gy, G.r, { spin: t * 0.9, roll });
  }
  words(ctx, t, [{ w: 'BUILDING', t: w.building - 0.05 }, { w: 'BLOCKS', t: w.blocks - 0.05 }], 960, 300, { size: 150, align: 'center', color: '#e9fff2' });

  // your hand, feeling its way
  if (gone < 1) {
    const path = [[s.a - 0.6, 260, 800], [s.a + 0.35, 520, 846], [s.a + 0.62, 600, 800], [w.plastic - 0.05, 760, 852], [w.bottle - 0.24, 900, 790], [w.bottle, 1062, 716], [w.bottle + 0.24, 1010, 726], [w.reach - 0.1, 1010, 720], [w.reach + 0.22, 1180, 640]];
    const x = kf(t, path.map(([a, b], i) => (i ? [a, b, s2] : [a, b]))) - 1700 * gone;
    const y = kf(t, path.map(([a, , b], i) => (i ? [a, b, s2] : [a, b]))) + 200 * gone;
    const tap = 0.5 + 0.5 * Math.sin(t * 9);
    const pose = mixPose(mixPose(POSE.hover, POSE.reach, 0.5 * tap * (1 - grips)), POSE.bottle, grips);
    const turnHand = kf(t, [[w.eighteen - 0.34, 0], [w.eighteen + 0.1, 1, s2]]);
    contact(ctx, x + 60, 930, 330, '#1a0d24', 0.6 * (1 - grips), 0.16);
    const options = { look: WHO.you.look, pose, yaw: mix(150, 168, grips) - 14 * turnHand, pitch: 0.6, roll: mix(104, 86, grips), t, l: 0.9, r: 0.1, top: 0.7, shade: 0.8, elbow: [x - 1300, y + mix(220, 560, grips)] };
    if (held) {
      hand(ctx, x, y, 640, { ...options, only: 'behind' });
      standing();
      hand(ctx, x, y, 640, { ...options, only: 'before' });
    } else hand(ctx, x, y, 640, options);
  }
}
export const BALL = { x: 1500, y: 800, r: 150 };
const HEAP = 88;

/** 2.14 → 2.15: along the basin to the right, and what stood there as a glass stands on your desk as a plastic bottle */
export function glassToBottle(ctx, u, { t, s }, next) {
  const share = mix(s2(u), q4(u), 0.25); // slow enough that the eye keeps hold of the glass
  const x = -(W + 40) * share;
  const [old, fresh] = [sheet(0, (c) => basinMirror(c, t, s, { glass: false })), sheet(1, (c) => unravels(c, t, next, { bottle: false }))];
  ctx.drawImage(old, x, 0);
  ctx.drawImage(fresh, x + W + 40, 0);
  form(ctx, box(x + W - 16, -60, 72, H + 120), '#1b0f26', sh(x + W - 16, 0, x + W + 30, 0, '#c97a5c', 0.6));
  // both at the same place and of the same height, and the plastic climbs up the glass
  const from = glassAt(t, s);
  const to = bottleAt(t, next, when(next));
  const [px, foot, h] = [mix(from.x, to.x, share), mix(from.y, to.y, share), mix(from.h, to.h, share)];
  const line = mix(foot + 60, foot - 1.1 * h, s2(lin(0.25, 0.72, u)));
  contact(ctx, px + 30, foot + 4, h * 0.3, '#1a0d24', 0.8 * s2(lin(0.6, 1, u)), 0.12);
  form(ctx, box(-60, -60, W + 120, line + 60), null, (c) => waterGlass(c, t, { x: px, y: foot, h, slim: mix(1, 0.52, s2(lin(0.1, 0.6, u))) }));
  form(ctx, box(-60, line, W + 120, H + 200 - line), null, (c) => smooth(c, px, foot, h, { turned: 1.15, t }));
}
