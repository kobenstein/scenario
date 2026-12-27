// Place six, rows 3.26 and 3.27: the padlock next to your bank's address.
// A street at night after the rain. The address bar is a wall of light as long as the street, the padlock stands in front of it as high as a house. You nod to it as to a doorman, and it lifts its shackle like a cap.
// Then it turns its back to us. The back is open: wheels whose teeth are the signs of formulas. The line reads them and stops, the wheels jam, and behind the line cracks begin to glow. One of them is a 6.
// Two scales in one world: the street in px at zoom 1, the inside of the lock in px at zoom CLOSE, which is the picture of row 3.27.
import {
  art, blob, c3o, form, H, halo, kf, lin, limb, memo, mix, mixHex, orb, personS, prng, q4, ring, s2, scaled, sh, soft, spline, STRIDE, type, W, widthOf, zoomTo,
} from '../../../../bausatz/index.mjs';
import { AMBER, GOLD, WHO } from './look.mjs';
import { line as cyan, lit } from './line.mjs';
import { evenly } from './s3_knot.mjs';
import * as my from './s3_parts.mjs';
import { seen, SLAB, throneLens, throneRoom } from './s3_throne.mjs';

const BAR = { x: 120, y: 330, w: 1760, h: 325, r: 130 };
const LOCK = { x: 372, y: 702, w: 380, h: 340, deep: 120 }; // x, y = middle of its body, the shackle comes on top
const GROUND = 700; // where the wet pavement begins
const YOU = 250;
const CLOSE = 4.8;
const TEXT = { x: 640, y: 548, size: 162 };
const ADDRESS = 'YOURBANK.COM';
const STEEL = { base: '#4f60b4', lit: '#b9c6f7', dark: '#1c2562', deep: '#10163f' };

const when = (s) => memo('moments of the lock', () => ({
  street: s.r('3.26'), nod: s.w('padlock') - 0.04, types: s.w("your bank's address") - 0.06, turn: s.we('address') + 0.02,
  read: s.w('machines') - 0.35, stop: s.w('cracks') - 0.04, end: s.r('3.28'),
}));

// ── the street ──
/** Houses behind the bar, far away and nearer. 2100 × 700 */
const houses = () => art('houses behind the bar', 2100, 700, (c) => {
  const random = prng(61);
  const row = (count, low, high, colour, light, windows) => {
    for (let i = 0, x = -30; i < count; i++) {
      const w = 90 + 110 * random();
      const top = 700 - low - high * random();
      const roof = random() < 0.45 ? 46 : 0;
      form(c, [[x, 700], [x, top], [x + w / 2, top - roof], [x + w, top], [x + w, 700]], colour, sh(0, 720, 0, 330, light, 0.75));
      for (let wx = x + 18; wx < x + w - 26; wx += 30) {
        for (let wy = top + 26; wy < 480; wy += 44) if (random() < windows) form(c, [[wx, wy], [wx + 13, wy], [wx + 13, wy + 21], [wx, wy + 21]], random() < 0.6 ? '#f2b56a' : '#5b6cc0');
      }
      x += w + 4 * random();
    }
  };
  row(20, 400, 210, '#1d2562', '#4a5cb4', 0.1);
  row(17, 330, 150, '#121847', '#3a4a9e', 0.14);
}, 1);
function sky(ctx) {
  form(ctx, [[-300, -400], [W + 300, -400], [W + 300, H + 400], [-300, H + 400]], '#0c1240', sh(0, GROUND + 40, 0, 60, '#38459c', 0.85));
}
/** The address bar. At u = 0 it is the pale round end of the arm of the chair, at u = 1 a wall of light */
function bar(ctx, { x, y, w, h, r }, u) {
  if (u > 0) for (const share of [0.12, 0.37, 0.63, 0.88]) halo(ctx, x + w * share, y + h / 2, h * 2.2, '#8ea6f6', 0.44 * u, { flat: 0.6, grain: 0.5 });
  const step = Math.round(12 * u) / 12;
  form(ctx, (c) => c.roundRect(x, y, w, h, r), mixHex('#efe6d8', '#f1efe9', step), sh(0, y - h * 0.2, 0, y + h * 0.7, '#fffdf4', 1), sh(0, y + h * 1.12, 0, y + h * 0.55, mixHex('#dccbd9', '#93a4e2', step), 0.85));
  if (u <= 0) return;
  ctx.save();
  ctx.globalAlpha *= u;
  ctx.lineWidth = h * 0.024;
  ctx.strokeStyle = '#8fa3ea';
  ctx.beginPath();
  ctx.roundRect(x + h * 0.045, y + h * 0.045, w - h * 0.09, h - h * 0.09, r * 0.92);
  ctx.stroke();
  ctx.restore();
}
/** The letters somebody types into it. No blinking cursor: that one belongs to the last picture of the film */
function address(ctx, t, m) {
  const style = { size: TEXT.size, font: 'serif' };
  const count = Math.floor(lin(m.types, m.types + 0.95, t) * ADDRESS.length + 1e-6);
  const text = ADDRESS.slice(0, count);
  if (count) {
    const young = 1 - lin(0, 0.09, (t - m.types) - (count / ADDRESS.length) * 0.95 + 0.02);
    const old = ADDRESS.slice(0, count - 1);
    type(ctx, old, TEXT.x, TEXT.y, { ...style, color: '#131b52' });
    type(ctx, text.at(-1), TEXT.x + widthOf(ctx, old, style), TEXT.y + 10 * young, { ...style, color: '#131b52', a: 1 - 0.5 * young });
  }
  if (!count) type(ctx, 'Search or type an address', TEXT.x + 34, TEXT.y - 30, { size: 62, font: 'sans', weight: 400, color: '#a9b2d8', a: lin(m.street + 0.5, m.street + 0.9, t) * (1 - lin(m.types - 0.2, m.types + 0.02, t)) });
}
/** Wet paving stones, in front of them the kerb and the road */
const paving = () => art('wet paving', 2300, 420, (c) => {
  form(c, [[0, 0], [2300, 0], [2300, 420], [0, 420]], 'rgba(17,23,70,.34)', sh(0, 430, 0, 120, '#0b0f38', 0.95));
  c.strokeStyle = 'rgba(9,12,44,.8)';
  c.lineWidth = 2.4;
  c.beginPath();
  for (const y of [26, 62, 110, 172]) {
    c.moveTo(0, y);
    c.lineTo(2300, y);
  }
  for (let i = -16; i <= 16; i++) {
    c.moveTo(1150 + i * 92, 0);
    c.lineTo(1150 + i * 141, 206);
  }
  c.stroke();
  form(c, [[0, 206], [2300, 206], [2300, 230], [0, 230]], '#39479a', sh(0, 200, 0, 226, '#8ea2e8', 0.7));
  const random = prng(8);
  for (let i = 0; i < 90; i++) { // little waves in the water: they cut the mirror image into strips
    const [x, y] = [2300 * random(), 24 + 380 * random() ** 0.8];
    form(c, (q) => q.ellipse(x, y, 40 + 150 * random(), 1.4 + 2.2 * random(), 0, 0, 7), random() < 0.5 ? 'rgba(12,16,54,.75)' : 'rgba(176,196,255,.16)');
  }
}, 1);
/** u 0..1 = the bar has lit up over it, mirror(ctx) paints what stands behind the water */
function pavement(ctx, u, mirror) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-300, GROUND, W + 600, 700);
  ctx.clip();
  form(ctx, [[-300, GROUND - 2], [W + 300, GROUND - 2], [W + 300, H + 300], [-300, H + 300]], '#1a2260');
  ctx.save(); // everything that stands behind the water, upside down
  ctx.translate(0, GROUND * 1.86);
  ctx.scale(1, -0.86);
  mirror(ctx);
  ctx.restore();
  form(ctx, [[-300, GROUND - 2], [W + 300, GROUND - 2], [W + 300, H + 300], [-300, H + 300]], null, sh(0, H + 10, 0, GROUND + 90, '#0e1343', 0.94), sh(0, GROUND - 20, 0, GROUND + 260, '#7f97f2', 0.2 * u));
  ctx.drawImage(paving(), -190, GROUND, 2300, 420);
  ctx.restore();
}

// ── the padlock ──
const PLATE = { w: LOCK.w / 2, h: LOCK.h / 2, r: 46 };
/** Its front: riveted steel with a keyhole. 400 × 360 */
const frontOf = () => art('front of the padlock', 400, 360, (c) => {
  c.translate(200, 180);
  const { w, h, r } = PLATE;
  form(c, (q) => q.roundRect(-w, -h, 2 * w, 2 * h, r), STEEL.base, sh(-w - 20, -h, -w + 210, -h + 120, '#7f91dd', 0.8), sh(60, h + 40, -20, h - 200, STEEL.dark, 0.9), sh(w + 6, 0, w - 26, 0, '#e8edff', 0.95), sh(-w - 6, 0, -w + 20, 0, '#dfe6ff', 0.8));
  c.lineWidth = 4;
  c.strokeStyle = 'rgba(16,22,63,.5)';
  c.beginPath();
  c.roundRect(-w + 22, -h + 22, 2 * w - 44, 2 * h - 44, r - 16);
  c.stroke();
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) form(c, (q) => q.arc(x * (w - 46), y * (h - 46), 11, 0, 7), STEEL.dark, orb(x * (w - 46) - 3, y * (h - 46) - 4, 13, STEEL.lit, 1));
  form(c, (q) => q.arc(0, 4, 78, 0, 7), '#6376cc', sh(-80, -70, 10, 20, '#cdd7ff', 0.9), sh(80, 90, 0, 0, STEEL.dark, 0.9));
  form(c, (q) => q.arc(0, 4, 62, 0, 7), STEEL.dark, sh(60, 70, -20, -10, '#4a5ab0', 0.8));
}, 3.2);
const KEYHOLE = [[-17, 6, 1], [-25, -14], [0, -40], [25, -14], [17, 6, 1], [29, 52, 1], [-29, 52, 1]];
const SHACKLE = Array.from({ length: 33 }, (_, i) => {
  const a = Math.PI * (1 + i / 32);
  return [118 * Math.cos(a), -196 + 118 * Math.sin(a)];
});
/** turn = radians around its own axis, 0 = its face, Math.PI = its open back. lift = px the shackle comes up, awake 0..1 = the lamp in the keyhole, inner(ctx) paints what is in the open back, in px of its body */
function padlock(ctx, { turn = 0, lift = 0, awake = 1, inner = null } = {}) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const wide = Math.abs(cos);
  const half = (LOCK.deep / 2) * sin; // how far front and back slide apart
  // the shackle
  const bow = [[-118, -120], ...SHACKLE, [118, -120]].map(([x, y]) => [x * cos, y - lift]);
  form(ctx, limb(bow, bow.map(() => 25), 90), '#6b7dd2', sh(-150 * wide - 30, 0, -60 * wide, 0, '#eef2ff', 0.9), sh(150 * wide + 30, 0, 40 * wide, 0, STEEL.dark, 0.7), sh(0, -100, 0, -190, STEEL.deep, 0.8));
  const { w, h, r } = PLATE;
  if (Math.abs(sin) > 0.01) { // the side between front and back
    const edge = (w - r * 0.4) * wide;
    form(ctx, (c) => c.roundRect(-edge - Math.abs(half), -h, 2 * (edge + Math.abs(half)), 2 * h, Math.min(r, edge + Math.abs(half))), '#39489a', sh(-w, 0, w * 0.3, 0, '#8fa1ea', 0.8), sh(0, h + 30, 0, -h * 0.2, STEEL.deep, 0.85));
  }
  if (wide < 0.012) return;
  ctx.save();
  ctx.translate(cos > 0 ? -half : half, 0);
  ctx.scale(wide, 1);
  if (cos > 0) {
    ctx.drawImage(frontOf(), -200, -180, 400, 360);
    form(ctx, (c) => blob(c, KEYHOLE), '#1a0f2c', orb(0, 0, 90, AMBER.light, awake), orb(0, 4, 46, AMBER.core, awake));
    halo(ctx, 0, 6, 130, AMBER.light, 0.75 * awake, { grain: 0.3 });
  } else {
    form(ctx, (c) => c.roundRect(-w, -h, 2 * w, 2 * h, r), STEEL.base, sh(-w - 8, 0, -w + 30, 0, STEEL.lit, 0.9), sh(w + 6, 0, w - 34, 0, STEEL.dark, 0.9), sh(0, -h - 6, 0, -h + 20, STEEL.lit, 0.7));
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-w + 26, -h + 26, 2 * w - 52, 2 * h - 52, r - 14);
    ctx.clip();
    inner?.(ctx);
    ctx.restore();
  }
  ctx.restore();
}

// ── the wheels in its back, in px of the picture of 3.27 ──
const PITCH = 64; // from tooth to tooth
const SIGNS = { a: 'n=p·q  e·d=1  a·b mod n  ', b: 'x+y=z  ', c: 'p·q=n  mod n  ', d: 'g·h  k+1  ', e: 'a·b=c  ' };
const radius = (teeth) => (teeth * PITCH) / (2 * Math.PI);
/** by = the wheel it is driven by, at = direction from there. The first one stands by itself */
const WHEELS = memo('wheels of the lock', () => {
  const list = [
    { x: 668, y: 560, teeth: 36, signs: SIGNS.a, colour: '#5e70c8', solid: true },
    { by: 0, at: -0.42, teeth: 20, signs: SIGNS.b, colour: '#7a63b4' },
    { by: 1, at: 0.5, teeth: 26, signs: SIGNS.c, colour: '#4f7fbe', solid: true },
    { by: 0, at: 0.62, teeth: 16, signs: SIGNS.d, colour: '#5a6cc4' },
    { by: 0, at: 2.5, teeth: 14, signs: SIGNS.b, colour: '#7a63b4' },
    { by: 0, at: -2.4, teeth: 18, signs: SIGNS.e, colour: '#4f7fbe' },
  ];
  for (const wheel of list) {
    wheel.r = radius(wheel.teeth);
    if (wheel.by === undefined) continue;
    const { x, y, r } = list[wheel.by];
    Object.assign(wheel, { x: x + (r + wheel.r) * Math.cos(wheel.at), y: y + (r + wheel.r) * Math.sin(wheel.at) });
  }
  return list;
});
/** How far every wheel has turned when the first one stands at `angle`: tooth always meets gap */
const turned = (angle) => {
  const all = [];
  WHEELS.forEach(({ by, at, teeth }, i) => {
    all[i] = by === undefined ? angle : at + Math.PI + Math.PI / teeth - ((all[by] - at) * WHEELS[by].teeth) / teeth;
  });
  return all;
};
const wheelArt = (i) => {
  const { teeth, r, signs, colour, solid } = WHEELS[i];
  const size = 2 * (r + 34);
  return art(`wheel ${i}`, size, size, (c) => {
    c.translate(size / 2, size / 2);
    for (let k = 0; k < teeth; k++) { // every tooth is a type slug with one sign
      c.save();
      c.rotate((k / teeth) * 2 * Math.PI + Math.PI / 2);
      form(c, [[-18, -r + 30], [-13.5, -r - 21], [13.5, -r - 21], [18, -r + 30]], k % 2 ? '#d9d5e6' : '#ece5d8');
      type(c, signs[k % signs.length], 0, -r + 11, { size: 31, align: 'center', color: '#27316f' });
      c.restore();
    }
    form(c, (q) => q.arc(0, 0, r - 18, 0, 7), colour);
    c.lineWidth = 5;
    c.strokeStyle = 'rgba(16,22,63,.45)';
    c.beginPath();
    c.arc(0, 0, r - 32, 0, 7);
    c.stroke();
    const spell = solid ? 'a prime p,  a prime q,  n = p · q  and nobody finds them again.  ' : null;
    if (spell) { // the rule, written round the disc
      const ringAt = r - 82;
      const style = { size: 42, font: 'italic' };
      const long = widthOf(c, spell, style);
      const rounds = Math.max(1, Math.floor((2 * Math.PI * ringAt) / long));
      for (let k = 0, along = 0; k < rounds * spell.length; k++) { // stretched so that it closes
        const sign = spell[k % spell.length];
        const wide = widthOf(c, sign, style);
        c.save();
        c.rotate(((along + wide / 2) / (rounds * long)) * 2 * Math.PI);
        type(c, sign, 0, -ringAt, { ...style, align: 'center', color: 'rgba(236,240,255,.86)' });
        c.restore();
        along += wide;
      }
    } else { // spokes: holes through which we see the dark behind
      c.save();
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = '#000';
      for (let k = 0; k < 5; k++) {
        c.save();
        c.rotate((k / 5) * 2 * Math.PI);
        c.beginPath();
        c.arc(0, -r * 0.5, r * 0.2, 0, 7);
        c.fill();
        c.restore();
      }
      c.restore();
    }
  }, 1);
};
/** Light on a wheel. It stays where it is while the wheel turns: the lamp hangs at the upper left */
const wheelLight = (r) => art(`light on a wheel ${Math.round(r)}`, 2 * r + 60, 2 * r + 60, (c) => {
  c.translate(r + 30, r + 30);
  form(c, (q) => q.arc(0, 0, r + 20, 0, 7), null, sh(-r * 0.95, -r * 0.9, r * 0.05, r * 0.05, '#ffe0b0', 0.6), sh(r * 0.95, r * 0.95, 0, 0, '#141a52', 0.85));
  form(c, (q) => q.arc(0, 0, 42, 0, 7), '#2a3578', sh(-40, -40, 6, 6, '#c8d2fb', 0.95));
  form(c, (q) => q.arc(0, 0, 15, 0, 7), '#141a4a', sh(16, 16, 0, 0, '#7f91dd', 0.8));
}, 1);
/** One wheel, size 1 = as big as in the lock */
export function wheel(ctx, i, x, y, size, angle) {
  const { r } = WHEELS[i];
  scaled(ctx, x, y, size, (c) => {
    c.save();
    c.rotate(angle);
    c.drawImage(wheelArt(i), -r - 34, -r - 34, 2 * r + 68, 2 * r + 68);
    c.restore();
    c.drawImage(wheelLight(r), -r - 30, -r - 30, 2 * r + 60, 2 * r + 60);
  });
}
export { WHEELS };

// ── cracks ──
/** A crack along points. upTo 0..1 = how far it has come, wide = px in its middle, heat 0..1 = how much it glows */
export function crack(ctx, points, { upTo = 1, wide = 12, heat = 1, seed = 1 } = {}) {
  const count = Math.max(2, Math.round((points.length - 1) * upTo) + 1);
  if (upTo <= 0) return;
  const random = prng(seed);
  const rough = points.map(() => [random(), random()]);
  const path = points.slice(0, count);
  const outline = (k) => {
    const sides = [[], []];
    path.forEach(([x, y], i) => {
      const [ax, ay] = points[Math.max(0, i - 1)];
      const [bx, by] = points[Math.min(points.length - 1, i + 1)];
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const [nx, ny] = [-(by - ay) / long, (bx - ax) / long];
      const w = 0.5 * k * wide * Math.min(1, 0.12 + 1.6 * lin(0, 0.22, i / (points.length - 1))) * lin(count - 0.5, count - 7, i);
      sides[0].push([x + nx * w * (0.55 + 0.9 * rough[i][0]), y + ny * w * (0.55 + 0.9 * rough[i][0])]);
      sides[1].unshift([x - nx * w * (0.55 + 0.9 * rough[i][1]), y - ny * w * (0.55 + 0.9 * rough[i][1])]);
    });
    return [...sides[0], ...sides[1]];
  };
  ctx.save(); // the edge of the crack throws a thin shadow
  ctx.translate(-0.16 * wide - 1, -0.2 * wide - 1);
  form(ctx, outline(1.25), '#0c1038');
  ctx.restore();
  form(ctx, outline(1), mixHex('#1a1450', GOLD.base, Math.round(8 * heat) / 8));
  form(ctx, outline(0.42), mixHex('#1a1450', GOLD.core, Math.round(8 * heat) / 8));
}
/** A jagged way through some corners */
export const jagged = (corners, seed, step = 15, wild = 8) => {
  const random = prng(seed);
  const smooth = evenly(spline(corners, 20), Math.max(8, Math.round(spline(corners, 20).reduce((sum, [x, y], i, all) => (i ? sum + Math.hypot(x - all[i - 1][0], y - all[i - 1][1]) : 0), 0) / step)));
  return smooth.map(([x, y], i) => (i === 0 || i === smooth.length - 1 ? [x, y] : [x + wild * (random() - 0.5) * (i % 2 ? 1.6 : 1), y + wild * (random() - 0.5) * (i % 2 ? 1.6 : 1)]));
};
/** The 6 as a crack, 420 high, the middle of its belly at the origin */
export const SIX = memo('six as a crack', () => jagged([[112, -322], [38, -262], [-52, -160], [-104, -46], [-104, 36], [-58, 100], [10, 116], [76, 86], [110, 20], [92, -48], [36, -88], [-30, -78], [-90, -26]], 6, 21, 9));
const SPLITS = memo('splits of the six', () => [
  [[[112, -322], [170, -372], [286, -372], [420, -430], [560, -410]], 0.02],
  [[[-104, 10], [-210, 60], [-300, 40], [-420, 130], [-500, 120]], 0.5],
  [[[60, 98], [120, 210], [232, 300], [300, 280], [440, 380], [470, 470]], 0.68],
  [[[-52, -160], [-150, -210], [-190, -300], [-300, -330]], 0.24],
  [[[110, 20], [210, 34], [290, -20], [380, 10]], 0.74],
].map(([corners, from], i) => ({ points: jagged(corners, 40 + i, 16, 12), from })));

/** How far the first wheel has turned */
const spin = (t, m) => -1.1 + 0.62 * (Math.min(t, m.stop + 0.05) - m.turn) + 0.022 * ring(t - m.stop - 0.05, 9, 7) - 0.04 * c3o(lin(m.stop + 0.05, m.stop + 0.4, t));
/** The picture inside the open back, 1920 × 1080. without = numbers of wheels that are not there any more */
function works(ctx, t, m, without = []) {
  const angle = spin(t, m);
  form(ctx, [[0, -300], [W, -300], [W, H + 300], [0, H + 300]], '#171c56', orb(300, 40, 900, '#5a4a92', 0.9), sh(W, H, 700, 300, '#0b0e36', 0.9));
  for (const [i, x, y, size, back] of [[2, 1380, 1010, 1.15, 0.5], [2, 960, 60, 1, -0.4], [1, 1700, 130, 1.3, 0.7]]) { // deeper ones, in the dark
    wheel(ctx, i, x, y, size, back * angle);
    form(ctx, (c) => c.arc(x, y, (WHEELS[i].r + 34) * size, 0, 7), 'rgba(18,22,72,.78)');
  }
  const angles = turned(angle);
  const shake = 5 * ring(t - m.stop - 0.05, 11, 8);
  WHEELS.forEach(({ x, y, r }, i) => {
    if (without.includes(i)) return;
    form(ctx, (c) => c.arc(x + 22, y + 30, r + 14, 0, 7), 'rgba(9,11,42,.5)');
    wheel(ctx, i, x + shake * (i % 2 ? 1 : -1), y, 1, angles[i]);
  });
  halo(ctx, 150, -60, 900, AMBER.light, 0.72, { grain: 0.5 });
}
const HALT = 1330;
/** The 6 on the first wheel, u 0..1 = how far it has come. The middle of the wheel is the origin */
export function sixOnWheel(c, t, u, heat) {
  crack(c, SIX, { upTo: s2(u), wide: 30, heat, seed: 9 });
  halo(c, 0, -80, 330, GOLD.light, 0.34 * heat * lin(0.3, 1, u) * (1 + 0.12 * Math.sin(t * 5)), { grain: 0.25 });
}
/** Line and cracks over it. six = false: the wheel with the 6 is gone */
function findings(ctx, t, m, six = true) {
  const { x, y } = WHEELS[0];
  const heat = c3o(lin(m.stop, m.stop + 0.3, t));
  const come = lin(m.stop + 0.06, m.stop + 0.78, t);
  if (heat > 0) {
    if (six) halo(ctx, x, y - 60, 620, GOLD.base, 0.5 * lin(m.stop + 0.2, m.stop + 1, t), { grain: 0.5 });
    scaled(ctx, x, y, 1, (c) => {
      for (const { points, from } of SPLITS) crack(c, points, { upTo: lin(from, from + 0.55, come * 1.25), wide: 8, heat, seed: 3 + from * 50 });
      if (six) sixOnWheel(c, t, come, heat);
    });
  }
  const at = mix(120, HALT, s2(lin(m.read, m.stop, t)));
  const a = lin(m.read - 0.1, m.read + 0.15, t) * (1 - lin(m.stop + 0.9, m.stop + 1.4, t));
  if (a <= 0) return;
  lit(ctx, [at, -80], [at, H + 80], { reach: 300, strength: 0.75 * a, behind: 1 });
  cyan(ctx, [[at, -60], [at, H + 60]], { t, w: 6, a, alive: 1 - lin(m.stop - 0.1, m.stop + 0.1, t) });
}

// ── the picture ──
const walked = (t, m) => 40 + 180 * (t - m.street - 0.45);
function you(ctx, t, m) {
  const x = walked(t, m);
  if (x < -200) return;
  const y = 884;
  const ph = x / (STRIDE * YOU);
  const cycle = 2 * Math.PI * ph;
  const look = WHO.you;
  const nod = kf(t, [[m.nod - 0.12, 0.05], [m.nod + 0.1, -0.95, s2], [m.nod + 0.28, -0.95], [m.nod + 0.56, 0.1, s2]]);
  const away = s2(lin(m.nod - 0.45, m.nod - 0.15, t)) * (1 - s2(lin(m.nod + 0.6, m.nod + 0.95, t)));
  form(ctx, (c) => blob(c, [[x - 30, y - 4], [x + 34, y - 4], [x + 74, y + 230, 1], [x - 40, y + 230, 1]]), 'rgba(8,10,40,.5)'); // the light comes from behind, so the shadow falls towards us
  const body = (draw) => scaled(ctx, x, y, YOU / 1000, (c) => {
    c.translate(0, 6 - 13 * Math.abs(Math.sin(cycle)));
    draw(c);
  });
  const swing = 0.1 + 0.4 * Math.cos(cycle - 0.3);
  body((c) => my.armTo(c, look.look, [14, -764], [14 + 290 * Math.sin(swing), -764 + 290 * Math.cos(swing)], { far: true }));
  personS(ctx, x, y, YOU, { ...look, t, ph, amp: 1, arms: 'none', nod, turn: 1 - 0.5 * away, away: 0.5 * away, l: 0.9, r: 1, shade: 0.85, front: 0.2 });
  body((c) => {
    const cup = ([px, py]) => {
      form(c, [[px - 28, py - 74], [px + 32, py - 74], [px + 24, py + 48], [px - 20, py + 48]], '#f1ece2', sh(px + 44, 0, px - 10, 0, '#ffffff', 0.9), sh(px - 40, 0, px + 4, 0, '#8d86b4', 0.8));
      form(c, (q) => q.roundRect(px - 33, py - 92, 70, 22, 8), '#3a2f6e', sh(px + 44, 0, px, 0, '#a9a2e0', 0.8));
      form(c, [[px - 25, py - 40], [px + 29, py - 40], [px + 26, py + 6], [px - 22, py + 6]], '#7468b4');
    };
    const hand = [150, -640 + 8 * Math.sin(cycle * 2)];
    cup([hand[0] + 26, hand[1] - 14]);
    my.armTo(c, look.look, [-10, -762], hand, { bend: 1, turn: 0.1 });
  });
}
const chain = () => soft('chain at the kerb', 2300, 300, (c) => {
  c.lineWidth = 16;
  c.strokeStyle = '#080b2c';
  for (const x of [120, 900, 1680]) {
    c.beginPath();
    c.moveTo(x, 84);
    c.quadraticCurveTo(x + 390, 226, x + 780, 84);
    c.stroke();
  }
  for (const x of [120, 900, 1680]) form(c, (q) => q.roundRect(x - 34, 34, 68, 300, 26), '#080b2c', sh(x + 40, 0, x + 4, 0, '#5b6cc0', 0.7));
}, 13, 3);
/**
 * The street, layer by layer. For the way in from 3.25: rise 0..1 = houses, pavement and lock have come up, glow = the bar is on, dark = the night sky is there.
 * turn = how far the lock has turned, in radians, at = where the bar is
 */
function street(ctx, t, m, { rise = 1, glow = 1, dark = 1, turn = 0, at = BAR } = {}) {
  if (dark > 0) {
    ctx.save();
    ctx.globalAlpha *= dark;
    sky(ctx);
    ctx.restore();
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(-300, -400, W + 600, at.y + at.h * 0.6 + 400);
  ctx.clip();
  ctx.drawImage(houses(), -90, 20 + 640 * (1 - rise), 2100, 700);
  ctx.restore();
  bar(ctx, at, glow);
  if (glow >= 1) address(ctx, t, m);
  const low = 620 * (1 - rise) ** 1.2;
  const lift = 20 * ring(t - m.nod - 0.42, 1.25, 3.4) * (t < m.nod + 1.2 ? 1 : 0);
  const wink = 1 - 0.85 * Math.exp(-(((t - m.nod - 0.5) / 0.06) ** 2));
  ctx.save();
  ctx.translate(0, low);
  pavement(ctx, rise, (c) => {
    c.save();
    c.translate(0, low / 0.86);
    form(c, [[-300, 0], [W + 300, 0], [W + 300, GROUND], [-300, GROUND]], '#232c78');
    bar(c, at, glow); // without its letters: they would lie right under the subtitles
    c.restore();
  });
  form(ctx, [[BAR.x + 60, BAR.y + BAR.h - 4], [BAR.x + BAR.w - 60, BAR.y + BAR.h - 4], [BAR.x + BAR.w - 40, GROUND + 6], [BAR.x + 40, GROUND + 6]], '#0f1545', sh(0, GROUND + 20, 0, BAR.y + BAR.h, '#4454a8', 0.6));
  ctx.restore();
  ctx.save();
  ctx.translate(0, 1.5 * low);
  const [x, foot] = [LOCK.x, LOCK.y + LOCK.h / 2];
  const half = LOCK.w / 2;
  form(ctx, (c) => blob(c, [[x - half + 8, foot - 6], [x + half - 8, foot - 6], [x + half + 40, foot + 230, 1], [x - half - 60, foot + 230, 1]]), 'rgba(8,10,40,.6)');
  halo(ctx, x, foot + 40, 190, AMBER.light, 0.5 * wink * Math.max(0, Math.cos(turn)), { flat: 0.24, grain: 0.5 });
  scaled(ctx, x, foot, 1, (c) => {
    c.translate(0, -LOCK.h / 2);
    padlock(c, { turn, lift: Math.max(0, lift), awake: wink, inner: (q) => {
      q.scale(1 / CLOSE, 1 / CLOSE);
      q.translate(-W / 2, -H / 2);
      works(q, t, m);
      findings(q, t, m);
    } });
  }, 0.035 * ring(t - m.nod - 0.36, 0.9, 3));
  ctx.restore();
}
/** Where the middle of the lock lies in the picture and how big it is. push = the slow way in while the wheels are seen */
function lens(t, m) {
  const from = { s: 1 + 0.02 * lin(m.street, m.turn, t), x: 0, y: 0 };
  from.x = LOCK.x + (LOCK.x - W / 2) * (from.s - 1);
  from.y = LOCK.y + (LOCK.y - H / 2) * (from.s - 1);
  const push = 1 + 0.035 * lin(m.turn + 1.1, m.end, t);
  return { push, ...zoomTo(from, { s: CLOSE * push, x: W / 2 + (W / 2 - WHEELS[0].x - 150) * (push - 1), y: H / 2 }, q4(lin(m.turn, m.turn + 1.12, t))) };
}
/** The two wheels that stay behind when the lock falls away, in px of the picture */
export function wheelsThatStay(t, s) {
  const m = when(s);
  const { push, x, y } = lens(t, m);
  const angles = turned(spin(t, m));
  return [0, 2].map((i) => ({ i, x: x + (WHEELS[i].x - W / 2) * push, y: y + (WHEELS[i].y - H / 2) * push, size: push, angle: angles[i] }));
}
/** The lock from behind without these two, `drop` px further down */
export function lockWithout(ctx, t, s, drop) {
  const m = when(s);
  const { s: zoom, x, y } = lens(t, m);
  scaled(ctx, x, y + drop, zoom, (c) => padlock(c, { turn: Math.PI, inner: (q) => {
    q.scale(1 / CLOSE, 1 / CLOSE);
    q.translate(-W / 2, -H / 2);
    works(q, t, m, [0, 2]);
    findings(q, t, m, false);
  } }));
}
export function sceneLock(ctx, t, s) {
  const m = when(s);
  const { s: zoom, x, y } = lens(t, m);
  const turn = Math.PI * s2(lin(m.turn - 0.05, m.turn + 1.0, t));
  scaled(ctx, x - LOCK.x * zoom, y - LOCK.y * zoom, zoom, (c) => {
    street(c, t, m, { turn });
    you(c, t, m);
  });
  chainInFront(ctx, t, m);
}
function chainInFront(ctx, t, m) {
  const gone = 1 - lin(m.turn, m.turn + 0.45, t);
  if (gone > 0) ctx.drawImage(chain(), -190, 868 + 330 * (1 - gone) + 260 * (1 - s2(lin(m.street + 0.1, m.street + 0.8, t))), 2300, 300);
}

/** 3.25 → 3.26: the camera flies at the round end of the arm of the chair until it is as long as a street. Night falls meanwhile, houses, pavement and lock come up */
export const armToBar = (next) => ({
  k: 'fn',
  lead: 0.66,
  dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    const m = when(next);
    const go = s2(u);
    const [x0, x1] = SLAB.x;
    const middle = seen(0)([(x0 + x1) / 2, (SLAB.y[0] + SLAB.y[1]) / 2, SLAB.z[1]]);
    const view = throneLens(t, s);
    const start = { s: view[2], x: W / 2 + (middle[0] - view[0]) * view[2], y: H / 2 + (middle[1] - view[1]) * view[2] };
    const goal = { s: BAR.w / (x1 - x0), x: BAR.x + BAR.w / 2, y: BAR.y + BAR.h / 2 };
    const { s: zoom, x, y } = zoomTo(start, goal, go);
    throneRoom(ctx, t, s, [middle[0] - (x - W / 2) / zoom, middle[1] - (y - H / 2) / zoom, zoom]);
    const night = s2(lin(0.12, 0.62, u));
    if (night > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = mixHex('#ffffff', '#5664ba', night); // dusk, never black: the bar would flash in it
      ctx.fillRect(-50, -50, W + 100, H + 100);
      ctx.restore();
    }
    const size = { w: (x1 - x0) * zoom, h: mix((SLAB.y[1] - SLAB.y[0]) * zoom, BAR.h, go) };
    street(ctx, t, m, {
      rise: 1 - (1 - lin(0.4, 1, u)) ** 2.6, glow: s2(lin(0.3, 0.95, u)), dark: s2(lin(0.4, 0.72, u)),
      at: { x: x - size.w / 2, y: y - size.h / 2, ...size, r: mix(12 * zoom, BAR.r, go) },
    });
    you(ctx, t, m);
    chainInFront(ctx, t, m);
  },
});
export const lockShots = (out) => [{ id: '3.26', draw: sceneLock, out }];
