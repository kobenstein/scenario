// 2.41 and 2.42 · The hold of the last plane stands open. In it a round cradle, as big as a room, holds its arms open and waits, and a sign hangs in it: STAR. Then the sign turns round: SMALL, BUT REAL.
// Everything is measured from the middle of the cradle: [x to the right on the screen, y up, z into the plane], in metres. The skin of the plane is a tube with a radius of 3 around the line z = 0.5.
import { clamp, form, halo, limb, memo, mix, mixHex, P, prng, rgba, s2, lin, scaled, sh, trace, type } from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { hoop } from './ring.mjs';
import { cutOut } from './s2_cutout.mjs';

const TURN = 2 * Math.PI;
/** Where the cradle sits in the plane (metres in front of its middle), its two radii, how far away we stop in front of it, and the lens we see it with */
export const SOCKET = { ahead: 9.34, inner: 2, outer: 2.55, near: 9.1, lens: 1500 };
const FRONT = -0.5; // its front stands this far to the left of the middle of the tube
const DOOR = 2.3;
const PADS = 8;
const STEEL = { base: '#5661b8', lit: '#c9d3ff', dark: '#1a2064', deep: '#0f1346', edge: '#98a4ee' };
/** The directions of the cradle in the plane that stands or flies at `where`, for the camera `see` */
export const inHold = (see, where) => ([x, y, z]) => see(where.put([SOCKET.ahead - x, y, FRONT + z]));
/** The same view once we have stopped, without any plane round it */
export const standing = eye({ at: [0, 0, -SOCKET.near], f: SOCKET.lens, cx: 950, near: 0.2 });
const skinAt = (y) => 0.5 - Math.sqrt(Math.max(0.01, 9 - y * y));
const wallAt = (y) => 0.5 + Math.sqrt(Math.max(0.01, 8.4 - y * y));
/** Points of a circle round the middle. z = a depth or a function of the height */
const circle = (to, r, z = 0, count = 72) => Array.from({ length: count }, (_, i) => {
  const [x, y] = [r * Math.cos((i / count) * TURN), r * Math.sin((i / count) * TURN)];
  return to([x, y, typeof z === 'function' ? z(y) : z]);
});
const band = (outer, inner) => (c) => { trace(c, outer); trace(c, inner.toReversed()); };

/** When what happens */
export function socketPlan(s) {
  const [row, small] = [timesOf(s, '2.41', '2.42'), timesOf(s, '2.42', '2.43')];
  return { a: row.a, star: row.w('star'), real: small.w('real'), just: small.w('just'), small: small.w('small'), b: small.b };
}

// ── the sign ──
export const BOARD = { wide: 1.2, high: 0.6, y: 0.2 }; // half of its width and height
const SIDES = [[['STAR', 82, 29]], [['SMALL,', 47, -9], ['BUT REAL', 47, 41]], [['STARS', 74, 26]]];
/** How far it has turned. 0 = STAR looks at us, half a turn = the other side */
export function signAngle(t, q) {
  const settle = (from, power) => (t > from ? power * Math.exp(-3.4 * (t - from)) * Math.sin(8 * (t - from)) : 0);
  const gust = 0.17 * Math.sin(5.4 * (t - q.real)) * smooth(q.real - 0.05, q.real + 0.3, t) * (1 - smooth(q.just - 0.25, q.just, t));
  return -1.95 * (1 - s2(lin(q.star - 0.5, q.star + 0.08, t))) + settle(q.star + 0.08, 0.12) + gust + Math.PI * s2(lin(q.just - 0.03, q.small + 0.08, t)) + settle(q.small + 0.08, 0.14) + 0.04 * Math.sin(1.5 * t);
}
/** A chain between two points of the screen, k = px per metre */
export function chain(ctx, [x0, y0], [x1, y1], k) {
  const [dx, dy] = [x1 - x0, y1 - y0];
  const [long, angle] = [Math.hypot(dx, dy), Math.atan2(dy, dx)];
  const count = Math.max(2, Math.round(long / (0.105 * k)));
  for (let i = 0; i < count; i++) {
    const [x, y] = [x0 + (dx * (i + 0.5)) / count, y0 + (dy * (i + 0.5)) / count];
    const [half, thick] = [(0.62 * long) / count, (i % 2 ? 0.016 : 0.036) * k];
    form(ctx, (c) => {
      c.ellipse(x, y, half, thick, angle, 0, TURN);
      if (i % 2 === 0 && k > 60) { c.moveTo(x + 0.6 * half * Math.cos(angle), y + 0.6 * half * Math.sin(angle)); c.ellipse(x, y, 0.6 * half, 0.45 * thick, angle, TURN, 0, true); }
    }, i % 2 ? '#8088d8' : '#c3caf6');
  }
}
/**
 * The sign on its two chains. angle: see signAngle, a whole turn = STARS · x, y = its middle · from = height where the chains begin · size 1 = as large as in the hold
 * light 0..1 = how much of the lamp falls on it · word 0..1 = how well we can read it
 */
export function sign(ctx, to, angle, { x = 0, y = BOARD.y, from = 1.74, size = 1, light = 1, word = 1 } = {}) {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const face = c >= 0 ? 1 : -1;
  const point = (u, v, out = 0) => to([x + size * (u * BOARD.wide * c + out * s), y + size * v * BOARD.high, size * (u * BOARD.wide * s - out * c)]);
  const k = to([x, y, 0])[2];
  for (const side of [-1, 1]) chain(ctx, to([x + side * 0.92 * size, from, 0]), point(side * 0.9, 1), k);
  const corners = (more, out) => [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([u, v]) => point(u * more, v * (1 - (1 - more) * (BOARD.wide / BOARD.high)), out));
  form(ctx, outline([...corners(1, 0.035), ...corners(1, -0.035)]), mixHex('#4a3f86', '#a08fc0', light));
  const quad = corners(1, 0.036 * face);
  const bright = light * clamp(0.3 + 0.7 * Math.abs(c) - 0.12 * s * face);
  form(ctx, quad, mixHex('#5a4f96', '#fbf2de', Math.round(bright * 24) / 24), sh(quad[2][0], quad[2][1], mix(quad[2][0], quad[0][0], 0.7), mix(quad[2][1], quad[0][1], 0.7), '#9a7fb4', 0.55));
  const ink = mixHex('#2a2264', '#33287c', light);
  form(ctx, band(corners(0.95, 0.036 * face), corners(0.925, 0.036 * face)), ink);
  const side = Math.round(angle / Math.PI);
  if (Math.abs(c) < 0.06 || side < 0 || word <= 0) return; // before anybody says "star" we look at its empty back
  const [o, right, left, low, up] = [point(0, 0, 0.036 * face), point(0.5 * face, 0, 0.036 * face), point(-0.5 * face, 0, 0.036 * face), point(0, -0.5, 0.036 * face), point(0, 0.5, 0.036 * face)];
  const [wide, high] = [100 * BOARD.wide, 100 * BOARD.high];
  ctx.save();
  ctx.globalAlpha *= word;
  ctx.transform((right[0] - left[0]) / wide, (right[1] - left[1]) / wide, (low[0] - up[0]) / high, (low[1] - up[1]) / high, o[0], o[1]);
  for (const [text, tall, down] of SIDES[Math.min(side, 2)]) type(ctx, text, 0, down, { size: tall, weight: 700, sp: 0.02 * tall, color: ink, align: 'center' });
  ctx.restore();
}

// ── the cradle ──
/** How far arm i holds its pad towards the middle, in metres. They breathe one after the other. When the voice says "real" they all open wide, and with "small" they close in as if what they wait for were no larger than the sign */
function reachOf(i, t, q) {
  const wide = smooth(q.real - 0.05, q.real + 0.22, t);
  const near = smooth(q.small - 0.16, q.small + 0.26, t);
  const swing = t > q.small + 0.26 ? 0.022 * Math.exp(-5 * (t - q.small - 0.26)) * Math.sin(17 * (t - q.small - 0.26)) : 0; // they are heavy
  return mix(mix(0.27 + 0.085 * Math.sin(1.9 * t - (i * TURN) / PADS), 0.1, wide), 0.52, near) - swing;
}
/** One arm with its padded end, seen from the front, drawn outwards from the middle along x. turned = where it sits on the ring, so that its light comes from above on the left */
function arm(c, reach, turned, glow) {
  const [lx, ly] = [Math.cos(-2.3 - turned), Math.sin(-2.3 - turned)];
  const lit = (x, y, r, colour, a) => sh(x + r * lx, y + r * ly, x - 0.2 * r * lx, y - 0.2 * r * ly, colour, a);
  const dark = (x, y, r, a) => sh(x - r * lx, y - r * ly, x + 0.3 * r * lx, y + 0.3 * r * ly, STEEL.dark, a);
  const pad = SOCKET.inner - reach;
  form(c, (q) => { q.rect(pad, -0.15, 2.02 - pad, 0.085); q.rect(pad, 0.065, 2.02 - pad, 0.085); }, '#e8ecff', dark(pad, 0, 0.2, 0.8));
  form(c, (q) => q.roundRect(pad - 0.02, -0.33, 0.1, 0.66, 0.04), STEEL.edge, dark(pad, 0, 0.34, 0.8));
  form(c, (q) => q.roundRect(pad - 0.16, -0.36, 0.16, 0.72, 0.07), '#8a5fc0', lit(pad - 0.08, 0, 0.36, '#e0b8ea', 0.9), dark(pad - 0.08, 0, 0.36, 0.7));
  form(c, (q) => q.roundRect(1.96, -0.3, 0.72, 0.6, 0.09), '#6a76cc', lit(2.3, 0, 0.42, STEEL.lit, 0.9), dark(2.3, 0, 0.42, 0.85));
  form(c, (q) => q.roundRect(2.06, -0.2, 0.36, 0.4, 0.05), '#39449c', dark(2.24, 0, 0.26, 0.6));
  form(c, (q) => { for (const [x, y] of [[2.6, -0.21], [2.6, 0.21], [2.02, -0.24], [2.02, 0.24]]) { q.moveTo(x + 0.03, y); q.arc(x, y, 0.03, 0, TURN); } }, STEEL.dark);
  halo(c, 2.24, 0, 0.42, P.c1, glow, { grain: 0.05 });
  form(c, (q) => q.arc(2.24, 0, 0.075, 0, TURN), mixHex('#1d6f92', P.c0, glow));
}
/** The ring with its eight arms. warm 0..1 = light of the lamp that hangs in front of it, away 0..1 = its arms are pulled back into the ring */
export function cradle(ctx, to, t, q, { warm = 1, away = 0 } = {}) {
  const [cx, cy, k] = to([0, 0, 0]);
  // the inner wall of the ring runs away from us
  const [front, back] = [circle(to, SOCKET.inner), circle(to, SOCKET.inner, 1)];
  form(ctx, band(front, back), '#2c3590', sh(cx + 2 * k, cy + 2 * k, cx + 0.8 * k, cy + 0.9 * k, '#d9a0b4', 0.75 * warm), sh(cx - 2 * k, cy - 2 * k, cx, cy, STEEL.deep, 0.9));
  scaled(ctx, cx, cy, k, (c) => {
    form(c, hoop(0, 0, SOCKET.outer, SOCKET.inner), STEEL.base, sh(1.7, 1.9, -0.5, -0.4, STEEL.dark, 0.95), sh(-1.9, -2, 0.5, 0.3, STEEL.lit, 0.95), sh(-0.9, -2.7, 0.2, -0.9, '#ffcf9a', 0.6 * warm));
    form(c, hoop(0, 0, 2.46, 2.43), STEEL.dark);
    form(c, hoop(0, 0, 2.36, 2.19), '#3a459e', sh(1.6, 1.7, -0.6, -0.5, STEEL.deep, 0.8), sh(-1.7, -1.8, 0, 0, STEEL.edge, 0.6));
    form(c, hoop(0, 0, 2.07, 2), '#a3aef2', sh(1.6, 1.6, -0.2, -0.2, STEEL.base, 0.9), sh(-1.4, -1.6, 0, 0, '#fff0dc', 0.8 * warm));
    form(c, (q2) => { for (let i = 0; i < 64; i++) { const [x, y] = [2.275 * Math.cos((i * TURN) / 64), 2.275 * Math.sin((i * TURN) / 64)]; q2.moveTo(x + 0.026, y); q2.arc(x, y, 0.026, 0, TURN); } }, '#8c98ea');
    form(c, (q2) => { for (let i = 0; i < PADS; i++) { const a = (i * TURN) / PADS; const [x, y] = [Math.cos(a), Math.sin(a)]; trace(q2, [[2 * x - 0.014 * y, 2 * y + 0.014 * x], [2.55 * x - 0.014 * y, 2.55 * y + 0.014 * x], [2.55 * x + 0.014 * y, 2.55 * y - 0.014 * x], [2 * x + 0.014 * y, 2 * y - 0.014 * x]]); } }, STEEL.deep);
  });
  if (away >= 1) return;
  ctx.save();
  ctx.globalAlpha *= 1 - smooth(0.55, 1, away);
  for (let i = 0; i < PADS; i++) {
    const turned = ((i + 0.5) * TURN) / PADS;
    const glow = 0.3 + 0.7 * clamp(Math.cos(2.4 * t - turned)) ** 5;
    scaled(ctx, cx, cy, k, (c) => arm(c, mix(reachOf(i, t, q), 0.02, smooth(0, 0.7, away)), turned, glow * (1 - away)), turned);
  }
  ctx.restore();
}

// ── the room behind it ──
const LAMP = [-1.12, 1.5, -1.5];
function ladder(c) { // a step ladder, 2 metres high, seen from the front
  const rail = (side, wide, colour) => form(c, [[side * 0.4, 0], [side * 0.4 + wide, 0], [side * 0.24 + wide, -2], [side * 0.24, -2]], colour);
  form(c, [[0.5, -0.02], [0.55, -0.02], [0.26, -1.94], [0.2, -1.94]], '#454a9e');
  form(c, [[-0.36, -0.02], [-0.31, -0.02], [-0.16, -1.94], [-0.22, -1.94]], '#454a9e');
  for (let i = 1; i < 6; i++) {
    const [y, half] = [-0.34 * i, 0.4 - 0.026 * 0.34 * i * 3];
    form(c, [[-half, y], [half + 0.05, y], [half + 0.05, y + 0.07], [-half, y + 0.07]], '#8f98e4', sh(0, y + 0.08, 0, y + 0.02, '#2f3790', 0.9));
    form(c, [[-half, y - 0.022], [half + 0.05, y - 0.022], [half + 0.05, y], [-half, y]], '#ffe0b8');
  }
  rail(-1, 0.06, '#c9cffa');
  rail(1, 0.06, '#9aa3ea');
  form(c, (q) => q.roundRect(-0.3, -2.06, 0.66, 0.08, 0.02), '#dfe3ff');
}
const DUST = () => memo('dust in the hold', () => {
  const random = prng(2411);
  return Array.from({ length: 34 }, () => ({ x: -1.8 + 3.6 * random(), y: -1.6 + 3.4 * random(), z: -1.6 + 3 * random(), size: 0.006 + 0.012 * random(), phase: random() * 7, tempo: 0.5 + random() }));
});
function room(ctx, to, k, t) {
  const [mx, my] = to([0, 0, 3]);
  form(ctx, (c) => c.rect(mx - 4 * k, my - 4 * k, 8 * k, 8 * k), '#221d64');
  const big = { op: 'source-over', grain: 0.15 };
  const [gx, gy] = to([0.35, 0.5, 3.2]);
  halo(ctx, gx, gy, 3.5 * k, '#7a3a6c', 0.95, big);
  halo(ctx, gx, gy, 2.3 * k, '#c9683c', 0.8, big);
  halo(ctx, gx - 0.1 * k, gy - 0.1 * k, 1.3 * k, '#ffb45c', 0.7, big);
  for (let i = -6; i <= 6; i++) { // the ribs of the far side
    const rib = [-2.8, -2, -1, 0, 1, 2, 2.8].map((y) => to([0.66 * i + 0.2, y, wallAt(y)]));
    form(ctx, limb(rib, [0.055 * k, 0.055 * k], 18), rgba('#191552', 0.72));
    form(ctx, limb(rib.map(([x, y]) => [x + 0.06 * k * Math.sign(0.35 - (0.66 * i + 0.2)), y]), [0.018 * k, 0.018 * k], 18), rgba('#ffd2a0', 0.32));
  }
  for (const y of [-1.35, -0.45, 0.5, 1.4]) form(ctx, limb([to([-3, y, wallAt(y)]), to([3, y, wallAt(y)])], [0.03 * k, 0.03 * k], 4), rgba('#191552', 0.6));
  for (const [y, sag] of [[1.9, 0.5], [2, 0.8]]) form(ctx, limb([-2.4, -1.2, 0, 1.2, 2.4].map((x) => to([x, y - sag * (1 - (x / 2.4) ** 2) * 0.5, 2.4])), [0.05 * k, 0.05 * k], 24), '#3f3a96');
  const deck = [[-4, 2.4], [4, 2.4], [4, -1.6], [-4, -1.6]].map(([x, z]) => to([x, -2.2, z]));
  form(ctx, deck, '#4a3a86', sh(deck[0][0], deck[0][1], deck[0][0], mix(deck[0][1], deck[3][1], 0.8), '#c9704a', 0.6), sh(0, deck[3][1], 0, mix(deck[3][1], deck[0][1], 0.7), '#1d1958', 0.9));
  for (let x = -3.6; x <= 3.6; x += 0.6) form(ctx, [to([x, -2.2, 2.4]), to([x + 0.04, -2.2, 2.4]), to([x + 0.04, -2.2, -1.6]), to([x, -2.2, -1.6])], rgba('#191552', 0.6));
  const [ax, ay, own] = to([0.98, -2.2, 1.3]);
  form(ctx, [to([0.55, -2.2, 1.3]), to([1.5, -2.2, 1.3]), to([2.6, -2.2, 2.4]), to([1.9, -2.2, 2.4])], rgba('#17134a', 0.6));
  scaled(ctx, ax, ay, own, ladder);
}
/** The lamp somebody has hung up in the door, on its cable */
export function workLamp(ctx, to, t) {
  const swing = 0.05 * Math.sin(1.3 * t);
  const [x, y, k] = to([LAMP[0] + 0.8 * swing, LAMP[1], LAMP[2]]);
  form(ctx, limb([to([LAMP[0], 2.6, LAMP[2]]), to([LAMP[0] + 0.3 * swing, 2, LAMP[2]]), [x, y - 0.14 * k]], [0.02 * k, 0.02 * k], 10), '#17134a');
  halo(ctx, x, y, 1.5 * k, '#d9683a', 0.55, { grain: 0.1 });
  halo(ctx, x, y, 0.72 * k, '#ffb350', 0.9, { grain: 0.06 });
  form(ctx, (c) => c.roundRect(x - 0.055 * k, y - 0.2 * k, 0.11 * k, 0.13 * k, 0.02 * k), '#2f2a86');
  form(ctx, (c) => c.ellipse(x, y + 0.03 * k, 0.1 * k, 0.125 * k, 0, 0, TURN), '#fff4d4');
  for (const angle of [-0.8, 0, 0.8]) form(ctx, limb([[x + 0.05 * k * angle, y - 0.09 * k], [x + 0.17 * k * angle, y + 0.03 * k], [x + 0.1 * k * angle, y + 0.18 * k]], [0.009 * k, 0.009 * k], 10), '#4a3f96');
  halo(ctx, x, y + 0.02 * k, 0.24 * k, '#fff2cc', 1, { grain: 0 });
}

/** The open door in the left side of the plane and everything behind it */
export function hold(ctx, see, where, t, q) {
  if (where.local(see.at)[2] > -4) return; // we look at its other side
  const to = inHold(see, where);
  const [cx, cy, k, deep] = to([0, 0, 0]);
  if (deep < 1) return;
  if (k < 14) { // from afar only a dark hole with a light in it
    form(ctx, circle(to, 2.7, skinAt, 24), '#1c1a5c');
    halo(ctx, cx, cy, Math.max(4, 1.7 * k), '#ff9c48', 0.8, { grain: 0 });
    return;
  }
  const [skin, edge, deeper] = [circle(to, 2.95, skinAt), circle(to, DOOR, skinAt), circle(to, DOOR - 0.02, (y) => skinAt(y) + 0.34)];
  const [tl, br, mid] = [to([-1.9, 2.1, skinAt(2)]), to([1.9, -2.1, skinAt(2)]), to([0, 0, -2.5])];
  form(ctx, band(skin, edge), '#a4aef0', sh(br[0], br[1], mid[0], mid[1], '#3b43a8', 0.95), sh(tl[0], tl[1], mix(tl[0], mid[0], 0.9), mix(tl[1], mid[1], 0.9), '#f8f6ff', 0.95));
  form(ctx, band(circle(to, 2.95, skinAt), circle(to, 2.91, skinAt)), rgba('#2c338e', 0.75));
  form(ctx, (c) => { for (let i = 0; i < 44; i++) { const a = ((i + 0.5) / 44) * TURN; const [x, y] = to([2.78 * Math.cos(a), 2.78 * Math.sin(a), skinAt(2.78 * Math.sin(a))]); c.moveTo(x + 0.03 * k, y); c.arc(x, y, 0.03 * k, 0, TURN); } }, rgba('#2c338e', 0.7));
  form(ctx, band(circle(to, 2.62, skinAt), edge), '#2b2f86');
  form(ctx, (c) => { // the yellow stripes that say: mind your head
    const at = (r, a) => to([r * Math.cos(a), r * Math.sin(a), skinAt(r * Math.sin(a))]);
    for (let i = 0; i < 36; i++) { const a = (i / 36) * TURN; trace(c, [at(2.6, a + 0.05), at(2.6, a + 0.05 + TURN / 72), at(DOOR + 0.02, a + TURN / 72), at(DOOR + 0.02, a)]); }
  }, P.g2, sh(br[0], br[1], mid[0], mid[1], '#8a4a3a', 0.7));
  form(ctx, band(edge, deeper), '#272a80', sh(br[0], br[1], mix(br[0], mid[0], 0.8), mix(br[1], mid[1], 0.8), '#e39a72', 0.85), sh(tl[0], tl[1], mid[0], mid[1], '#10123f', 0.8));
  cutOut(ctx, (c) => trace(c, deeper), (c) => {
    room(c, to, k, t);
    cradle(c, to, t, q);
    sign(c, to, signAngle(t, q));
    if (k > 60) for (const { x, y, z, size, phase, tempo } of DUST()) {
      const [px, py, own] = to([x + 0.14 * Math.sin(0.5 * tempo * t + phase), y + 0.1 * Math.sin(0.7 * tempo * t + 2 * phase), z]);
      c.fillStyle = rgba('#ffe6bc', 0.35 + 0.35 * Math.sin(1.7 * tempo * t + phase));
      c.beginPath();
      c.arc(px, py, Math.max(0.8, size * own), 0, TURN);
      c.fill();
    }
  });
  workLamp(ctx, to, t);
}
