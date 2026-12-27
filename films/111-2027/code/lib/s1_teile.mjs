// What several pictures of station 1 share: Jack Clark with his cap and scarf, arms that end where a thing is, shadows on any ground, playing cards, wheels that brake.
import {
  art, blob, canvas, clamp, dress, flatLook, form, halo, limb, lin, memo, mix, mixHex, orb, P, personS, prng, rgba, s2, scaled, sh, trace, type, widthOf,
} from '../../../../bausatz/index.mjs';
import { breath, handShape, joint } from '../../../../bausatz/person-parts.mjs';
import { CAST } from './people.mjs';
import { onSheet } from './sheet.mjs';

const TURN = 2 * Math.PI;

// ── time ──
/** How far something has turned that changes its speed. keys = [[time, speed], …], between them the speed goes evenly from one to the next */
export function turned(t, keys) {
  let sum = 0;
  for (let i = 0; i < keys.length; i++) {
    const [from, v0] = keys[i];
    const [to, v1] = keys[i + 1] ?? [Infinity, keys[i][1]];
    if (t <= from) return i ? sum : v0 * (t - from);
    const until = Math.min(t, to);
    const share = to === Infinity ? 0 : (until - from) / (to - from);
    sum += (until - from) * (v0 + (v1 - v0) * share * 0.5);
  }
  return sum;
}
/** 0 → 1 → 0: comes at `from` within `up` seconds and is gone `down` seconds after `to` */
export const between = (t, from, to, up = 0.25, down = 0.25) => s2(lin(from, from + up, t)) * (1 - s2(lin(to, to + down, t)));

// ── light and shadow ──
/** A colour that changes in steps, so that the pictures of the grain are used again */
export const step = (from, to, share, steps = 16) => mixHex(from, to, Math.round(clamp(share) * steps) / steps);

/** The shadow of somebody on the ground: feet at [x, y], the shadow of the head ends at [tx, ty], h = height in px. draw(c, look) draws the figure 1000 units high with its feet at 0 */
export function groundShadow(ctx, [x, y], [tx, ty], h, draw, { colour = '#0e0c34', a = 0.75, wide = 1 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.transform((h / 1000) * wide, 0, -(tx - x) / 1000, -(ty - y) / 1000, x, y);
  draw(ctx, flatLook(colour));
  ctx.restore();
}

// ── arms that end where a thing is ──
/**
 * One arm in the units of the body (1000 = height, feet at 0): from the shoulder to the place where the hand has to be. bend 1 | −1 = to which side the elbow goes
 * l, r = light on its left and right side · palm = rotation of the hand (default: along the forearm) · thumb as in handShape · hand = false: draw your own
 * bare = a short sleeve: the forearm is skin
 */
export function arm(c, look, shoulder, target, { bend = 1, palm = null, l = 0.3, r = 0.9, shade = 0.6, thumb = -1, upper = 154, fore = 150, wide = [48, 45, 30], hand = true, size = 1.05, back = false, bare = false } = {}) {
  const elbow = joint(shoulder, target, upper, fore, bend);
  const way = Math.atan2(target[1] - elbow[1], target[0] - elbow[0]);
  const wrist = [target[0] - 24 * Math.cos(way), target[1] - 24 * Math.sin(way)];
  const [coat, lit, dark] = look.coat;
  if (hand) handShape(c, look, ...target, palm ?? way, r >= l ? 1 : -1, size, thumb);
  const xs = [shoulder[0], elbow[0], wrist[0]];
  const across = [-Math.sin(way), Math.cos(way)];
  const under = across[1] > 0 ? 1 : -1;
  const [mx, my] = [mix(elbow[0], wrist[0], 0.5), mix(elbow[1], wrist[1], 0.5)];
  if (bare) {
    const [skin, bright, deep] = look.skin;
    form(c, limb([[mix(shoulder[0], elbow[0], 0.5), mix(shoulder[1], elbow[1], 0.5)], elbow, wrist], [30, 29, 21]), back ? mixHex(skin, deep, 0.6) : skin, ...(look.flat || back ? [] : [sh(mx + across[0] * under * 36, my + across[1] * under * 36, mx - across[0] * under * 8, my - across[1] * under * 8, deep, shade), sh(mx - across[0] * under * 34, my - across[1] * under * 34, mx - across[0] * under * 4, my - across[1] * under * 4, bright, 0.7 * Math.max(l, r))]));
    const cuff = [mix(shoulder[0], elbow[0], 0.68), mix(shoulder[1], elbow[1], 0.68)];
    form(c, limb([shoulder, cuff], [wide[0], wide[0] * 0.92]), back ? dark : coat, ...(look.flat || back ? [] : [sh(cuff[0] + 54, 0, cuff[0], 0, lit, 0.8 * r), sh(shoulder[0] - 52, 0, shoulder[0] + 6, 0, lit, l), sh(0, cuff[1] + 40, 0, cuff[1] - 20, dark, 0.6 * shade)]));
    return { elbow, wrist, way };
  }
  form(c, limb([shoulder, elbow, wrist], wide), back ? dark : coat, ...(look.flat || back ? [] : [
    sh(mx + across[0] * under * 52, my + across[1] * under * 52, mx - across[0] * under * 14, my - across[1] * under * 14, dark, shade),
    sh(Math.max(...xs) + 52, 0, Math.max(...xs) - 6, 0, lit, r), sh(Math.min(...xs) - 52, 0, Math.min(...xs) + 6, 0, lit, l)]));
  return { elbow, wrist, way };
}

// ── what somebody of personS wears ──
const HIP = -474;
/** Where a point of the body is when the figure walks, leans, sits or bows. Units of the body, like worn() */
export function onBody([x, y], { t = 0, ph = 0, amp = 0, sit = 0, lean = 0, bow = 0, dip = 0 }) {
  const cycle = TURN * ph;
  const bowed = [x * Math.cos(bow) - (y - HIP) * Math.sin(bow), HIP + x * Math.sin(bow) + (y - HIP) * Math.cos(bow)];
  const a = 0.1 * lean + 0.01 * amp * Math.sin(2 * cycle);
  return [bowed[0] * Math.cos(a) - bowed[1] * Math.sin(a) + mix(0, -30, sit) - 40 * lean, bowed[0] * Math.sin(a) + bowed[1] * Math.cos(a) + amp * (6 - 13 * Math.abs(Math.sin(cycle))) + sit * 214 + dip - breath(t)];
}
/**
 * A figure of personS (or Jack Clark) whose hands go to places on the screen.
 * near, far = { to: [sx, sy] | null, there 0..1 (0 = the arm hangs down and swings with the steps), bend, palm, thumb, size, hand } or nothing: this arm is not drawn
 * bare = short sleeves · held(ctx) is drawn between the body and the arm that is nearer to us · body = false: only held and the nearer arm, once more over a thing on which the hand lies
 */
export function reachS(ctx, x, y, h, options, { near = {}, far = {}, held = null, clark = false, body = true, bare = false } = {}) {
  const { flip = false, look, ph = 0, amp = 0, l = 0.3, r = 1, shade = 0.6 } = options;
  const unit = h / 1000;
  const one = (which, start, side, back) => {
    if (!which) return;
    const shoulder = onBody(start, options);
    const swing = side * amp * Math.sin(TURN * ph);
    const hangs = [shoulder[0] + 301 * Math.sin(0.05 + 0.42 * swing), shoulder[1] + 301 * Math.cos(0.05 + 0.42 * swing)];
    const there = which.to ? which.there ?? 1 : 0;
    const goal = which.to ? [((which.to[0] - x) / unit) * (flip ? -1 : 1), (which.to[1] - y) / unit] : hangs;
    let [gx, gy] = [mix(hangs[0], goal[0], there), mix(hangs[1], goal[1], there)];
    const far1 = Math.hypot(gx - shoulder[0], gy - shoulder[1]);
    if (far1 > 303) { gx = shoulder[0] + ((gx - shoulder[0]) * 303) / far1; gy = shoulder[1] + ((gy - shoulder[1]) * 303) / far1; } // never longer than an arm
    scaled(ctx, x, y, unit, (c) => arm(c, look, shoulder, [gx, gy], { l, r, shade, bend: which.bend ?? -1, thumb: which.thumb ?? 1, size: which.size ?? 1.05, palm: which.palm ?? null, hand: which.hand ?? true, back, bare }), 0, flip);
  };
  if (body) one(far, [16, -756], -1, true);
  if (!body);
  else if (clark) clarkS(ctx, x, y, h, { ...options, arms: 'none' });
  else personS(ctx, x, y, h, { ...options, arms: 'none' });
  held?.(ctx);
  one(near, [-10, -758], 1, false);
}

/** Draws on the chest and on the head of a figure of personS that has the same posture. c = units of the body, already mirrored if the figure is */
export function worn(c, { t = 0, ph = 0, amp = 0, sit = 0, lean = 0, bow = 0, dip = 0, turn = 1 }, { chest = null, head = null }) {
  const cycle = TURN * ph;
  const bob = amp * (6 - 13 * Math.abs(Math.sin(cycle)));
  c.save();
  c.translate(mix(0, -30, sit) - 40 * lean, bob + sit * 214 + dip - breath(t));
  c.rotate(0.1 * lean + 0.01 * amp * Math.sin(2 * cycle));
  if (bow) {
    c.translate(0, HIP);
    c.rotate(bow);
    c.translate(0, -HIP);
  }
  chest?.(c);
  if (head) {
    c.save();
    c.translate(mix(-4, 12, (turn + 1) / 2), -922 + 3 * amp * Math.sin(2 * cycle - 0.5));
    c.rotate(-0.06 * lean + 0.012 * Math.sin(t * 0.8) - bow * 0.35);
    head(c);
    c.restore();
  }
  c.restore();
}

// ── Jack Clark: petrol coat, dark blue knitted cap, striped scarf, as in the hook ──
export const CLARK = dress(CAST.clark.coat, ['#c98f69', '#ffd9ae', '#6a4650'], { hair: CAST.clark.hair });
const KNIT = ['#1b2560', '#8fb8ff', '#0c1138'];
const SCARF = ['#c9d4f6', '#ffffff', '#6c78b8'];

/** His cap in units of the head, for a head that looks to the right. back 1 = from behind */
export function cap(c, { l = 0.4, r = 1, back = 0, lit = KNIT[1] } = {}) {
  c.save();
  c.scale(-1, 1);
  const [near, far] = [r, l]; // mirrored: the light from the right is now on the left
  if (back) {
    form(c, (q) => blob(q, [[-64, -14], [-62, -64], [-38, -102], [0, -116], [38, -102], [62, -64], [64, -14]]), KNIT[0], sh(70, -40, 20, -60, lit, 0.8 * far), sh(-70, -40, -20, -60, lit, 0.85 * near));
    for (const x of [-44, -22, 0, 22, 44]) form(c, limb([[x * 0.35, -114], [x * 0.95, -84], [x * 1.12, -30]], [1, 1.7, 1.7]), rgba(KNIT[2], 0.6));
    form(c, (q) => blob(q, [[-70, -30], [-60, -40], [0, -34], [60, -40], [70, -30], [68, 6], [56, 12], [0, 16], [-56, 12], [-68, 6]]), '#2a3888', sh(0, 20, 0, -20, KNIT[2], 0.7), sh(-74, 0, -30, -4, lit, 0.9 * near), sh(74, 0, 30, -4, lit, 0.8 * far));
    c.restore();
    return;
  }
  form(c, (q) => blob(q, [[-59, -30], [-60, -66], [-38, -102], [2, -116], [42, -102], [63, -62], [64, -16]]), KNIT[0], sh(70, -40, 0, -70, KNIT[2], 0.8), sh(-66, -80, -26, -70, lit, 0.85 * near), sh(70, -60, 30, -70, lit, 0.6 * far));
  for (const x of [-34, -12, 11, 34, 52]) form(c, limb([[x * 0.35, -114], [x * 0.95, -84], [x * 1.12, -38]], [1, 1.7, 1.7]), rgba(KNIT[2], 0.6));
  form(c, (q) => blob(q, [[-66, -46], [-60, -54], [2, -44], [62, -32], [72, -22], [69, 6], [62, 11], [4, -8], [-58, -20], [-67, -28]]), '#2a3888', sh(74, 0, 10, -20, KNIT[2], 0.8), sh(-70, -44, -34, -34, lit, 0.95 * near), sh(76, -10, 40, -20, lit, 0.6 * far));
  c.restore();
}
/** His scarf in units of the body, origin at his feet. way 1 = he looks to the right, 0 = from behind or from the front · wind 0..1 = its end flies to the back */
export function scarf(c, t, { way = 1, wind = 0, l = 0.3, r = 0.9, end = true } = {}) {
  const [base, lit, dark] = SCARF;
  const wave = (late) => Math.sin(t * mix(2.1, 6, wind) - late);
  if (end) {
    const from = [-26 * way, -790];
    const middle = [0, 1, 2, 3].map((i) => [from[0] - way * (6 + 58 * i * wind) + (2 + 3 * i) * wave(i * 0.7), from[1] + mix(68 * i, 26 * i, wind) + 9 * i * wind * wave(i * 0.8 + 1)]);
    const edge = (side) => middle.map(([x, y], i) => [x + side * mix(26, 6, wind) * (1 + 0.05 * i), y + side * 22 * wind]);
    const [left, right] = [edge(-1), edge(1)];
    for (let i = 0; i < 7; i++) {
      const [x, y] = [mix(left[3][0], right[3][0], i / 6), mix(left[3][1], right[3][1], i / 6)];
      form(c, limb([[x, y], [x - way * 26 * wind + 2 * wave(2.4), y + mix(28, 8, wind)]], [2.6, 1.4]), mixHex(base, dark, i / 8));
    }
    form(c, (q) => blob(q, [[...left[0], 1], left[1], left[2], [...left[3], 1], [...right[3], 1], right[2], right[1], [...right[0], 1]]), base, sh(right[2][0] + 14, right[2][1], left[2][0], left[2][1], r >= l ? lit : dark, 0.7), sh(left[2][0] - 14, left[2][1], right[2][0], right[2][1], r >= l ? dark : lit, 0.6));
    for (const share of [0.16, 0.42, 0.74]) {
      const at = (line, u) => { const i = Math.min(2, Math.floor(u * 3)); const v = u * 3 - i; return [mix(line[i][0], line[i + 1][0], v), mix(line[i][1], line[i + 1][1], v)]; };
      form(c, [at(left, share), at(right, share), at(right, share + 0.1), at(left, share + 0.1)], rgba('#3b57b8', 0.85));
    }
  }
  form(c, (q) => blob(q, [[-88, -806], [-70, -842], [-28, -856], [34, -852], [76, -832], [92, -802], [82, -770], [30, -752], [-40, -754], [-82, -776]]), base,
    sh(0, -742, 0, -796, dark, 0.7), sh(100, -800, 34, -804, r >= l ? lit : dark, 0.9 * Math.max(r, 0.6)), sh(-98, -810, -34, -804, r >= l ? dark : lit, 0.8));
  form(c, limb([[-70, -806], [4, -784], [72, -800]], [2, 4.5, 2]), rgba(dark, 0.7));
}
/** Jack Clark from the side, like personS */
export function clarkS(ctx, x, y, h, options = {}) {
  const { flip = false, l = 0.3, r = 1, wind = 0, look = CLARK } = options;
  personS(ctx, x, y, h, { look, ...options, l, r });
  if (look.flat) return;
  scaled(ctx, x, y, h / 1000, (c) => worn(c, options, { chest: (q) => scarf(q, options.t ?? 0, { wind, l, r }), head: (q) => cap(q, { l, r }) }), 0, flip);
}

/** Like onSheet, but only the part [left, top, right, bottom] (in the units in which ctx draws just now) is wiped, drawn and laid down. For small things that is several times faster */
export function onPart(ctx, key, [left, top, right, bottom], draw) {
  const { width, height } = ctx.canvas;
  const m = ctx.getTransform();
  const corners = [[left, top], [right, top], [right, bottom], [left, bottom]].map(([px, py]) => [m.a * px + m.c * py + m.e, m.b * px + m.d * py + m.f]);
  const [xs, ys] = [corners.map((q) => q[0]), corners.map((q) => q[1])];
  const [x, y] = [Math.max(0, Math.floor(Math.min(...xs))), Math.max(0, Math.floor(Math.min(...ys)))];
  const [w, h] = [Math.min(width, Math.ceil(Math.max(...xs))) - x, Math.min(height, Math.ceil(Math.max(...ys))) - y];
  if (w <= 0 || h <= 0) return;
  const [sheet, c] = memo(`part ${key} ${width}x${height}`, () => canvas(width, height));
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.clearRect(x, y, w, h);
  c.setTransform(m);
  draw(c);
  c.restore();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(sheet, x, y, w, h, x, y, w, h);
  ctx.restore();
}

/** Draws a picture without an edge: outside the ellipse (x, y, rx, ry) it fades into what is already there. soft = share of the radius over which it fades. key = one sheet per use */
export function island(ctx, key, { x, y, rx, ry, soft = 0.4 }, draw) {
  onSheet(ctx, key, (c) => {
    draw(c);
    c.save();
    c.globalCompositeOperation = 'destination-in';
    c.translate(x, y);
    c.scale(rx, ry);
    const edge = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (let i = 0; i <= 8; i++) edge.addColorStop(1 - soft + (soft * i) / 8, `rgba(0,0,0,${1 - s2(i / 8)})`);
    c.fillStyle = edge;
    c.fillRect(-60, -60, 120, 120);
    c.restore();
  });
}

// ── a year of the machines as a band, the sister of the golden ring in ring.mjs: outer radius 500, inner radius 424 ──
const band = (c, outer, inner) => { c.moveTo(outer, 0); c.arc(0, 0, outer, 0, TURN); c.closePath(); c.moveTo(inner, 0); c.arc(0, 0, inner, 0, TURN, true); c.closePath(); };
const cyanBand = () => art('cyan year band', 1200, 1200, (c) => {
  c.translate(600, 600);
  form(c, (q) => band(q, 524, 400), rgba('#0c1450', 0.34));
  form(c, (q) => band(q, 500, 424), P.c2, sh(400, 380, 30, 10, P.c3, 0.95), sh(-380, -420, 60, 80, '#8fe6ff', 0.95));
  form(c, (q) => band(q, 500, 486), P.c1, sh(330, 340, -60, -60, P.c4, 0.9), sh(-330, -400, 260, 240, P.c0, 1));
  form(c, (q) => band(q, 436, 424), P.c1, sh(0, -430, 0, 200, P.c4, 0.6), sh(0, 440, 0, 60, P.c0, 0.9));
}, 1.4);
/** One year of the machines as a ring: middle (x, y), outer radius r. glow = cyan light round it · squash, lean as in yearRing */
export function machineRing(ctx, x, y, r, { glow = 0.5, squash = 1, lean = 0 } = {}) {
  if (r <= 0) return;
  if (glow > 0) halo(ctx, x, y, 1.75 * r, '#37bde0', 0.55 * glow, { flat: squash, rot: lean, grain: 0.2 });
  scaled(ctx, x, y, r / 500, (c) => {
    if (squash !== 1) c.scale(1, squash);
    if (lean) c.rotate(-lean); // it tumbles, its light stays where it is
    c.drawImage(cyanBand(), -600, -600, 1200, 1200);
  }, lean);
}

// ── playing cards: 100 × 140 units, origin in the middle ──
export const CARD = { w: 100, h: 140 };
const HEART = [[0, 46, 1], [-34, 12], [-48, -14], [-38, -38], [-18, -42], [0, -22, 1], [18, -42], [38, -38], [48, -14], [34, 12]];
const SPADE = [[0, -48, 1], [32, -14], [47, 10], [36, 30], [16, 32], [6, 24, 1], [16, 50, 1], [-16, 50, 1], [-6, 24, 1], [-16, 32], [-36, 30], [-47, 10], [-32, -14]];
/** The outline of a suit, about 96 units high, as a path */
export const suit = (kind) => (c) => {
  if (kind === 'heart') blob(c, HEART, { k: 0.42 });
  else if (kind === 'spade') blob(c, SPADE, { k: 0.42 });
  else if (kind === 'diamond') blob(c, [[0, -50, 1], [34, 0, 1], [0, 50, 1], [-34, 0, 1]]);
  else {
    for (const [x, y] of [[0, -24], [-24, 12], [24, 12]]) { c.moveTo(x + 23, y); c.arc(x, y, 23, 0, TURN); }
    trace(c, [[-5, 0], [5, 0], [15, 50], [-15, 50]]);
  }
};
const SUITS = ['spade', 'heart', 'club', 'diamond'];
const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7'];
/** One side of a card as a picture. kind 0 = its back, 1 … 32 = faces */
export const cardPicture = (kind) => art(`card ${kind}`, 116, 156, (c) => {
  c.translate(58, 78);
  form(c, (q) => q.roundRect(-50, -70, 100, 140, 9), '#f6eee2', sh(50, 80, -10, -30, '#b7a6cf', 0.7), sh(-50, -76, -10, -30, '#ffffff', 0.9));
  if (kind === 0) {
    form(c, (q) => q.roundRect(-43, -63, 86, 126, 6), '#5b2450', sh(43, 70, -20, -30, '#2f1238', 0.9), orb(-20, -30, 70, '#a04c86', 0.7));
    c.save();
    c.beginPath();
    c.roundRect(-43, -63, 86, 126, 6);
    c.clip();
    c.strokeStyle = rgba('#ffcf9a', 0.55);
    c.lineWidth = 2;
    c.beginPath();
    for (let i = -9; i <= 9; i++) { c.moveTo(i * 14 - 63, -63); c.lineTo(i * 14 + 63, 63); c.moveTo(i * 14 + 63, -63); c.lineTo(i * 14 - 63, 63); }
    c.stroke();
    c.restore();
    c.strokeStyle = rgba('#ffcf9a', 0.8);
    c.lineWidth = 2.4;
    c.beginPath();
    c.roundRect(-37, -57, 74, 114, 4);
    c.stroke();
    return;
  }
  const name = SUITS[(kind - 1) % 4];
  const ink = name === 'heart' || name === 'diamond' ? '#c0662e' : '#231a55'; // no red in this film: hearts are copper
  scaled(c, 0, 6, 0.92, (q) => form(q, suit(name), ink));
  type(c, RANKS[Math.floor((kind - 1) / 4) % 8], -30, -36, { size: 33, font: 'serif', align: 'center', color: ink });
}, 2);
/** A card on the table: (x, y) = its middle, size = its width in px */
export function card(ctx, x, y, size, angle = 0, kind = 0, { squash = 1, shadow = 0.5 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, squash);
  ctx.rotate(angle);
  ctx.scale(size / 100, size / 100);
  if (shadow > 0) {
    ctx.save();
    ctx.globalAlpha *= shadow;
    ctx.fillStyle = '#160b34';
    ctx.beginPath();
    ctx.roundRect(-50 + 5 * Math.cos(angle) + 5 * Math.sin(angle), -70 + 6 * Math.cos(angle) - 5 * Math.sin(angle), 100, 140, 9);
    ctx.fill();
    ctx.restore();
  }
  ctx.drawImage(cardPicture(kind), -58, -78, 116, 156);
  ctx.restore();
}

/** Type that stands on a circle, like the print on a card table: middle (x, y), radius to its baseline, angle of its middle (−π/2 = top). inside = read from inside, at the lower edge */
export function onCircle(ctx, text, x, y, radius, angle, { size = 80, font = 'serif', weight = 600, sp = 0, color = P.cream, inside = false, a = 1 } = {}) {
  const wide = [...text].map((letter) => (letter === ' ' ? size * 0.24 : widthOf(ctx, letter, { size, font, weight })) + sp);
  const all = wide.reduce((sum, w) => sum + w, 0);
  const way = inside ? -1 : 1;
  let gone = -all / 2;
  [...text].forEach((letter, i) => {
    const spot = angle + (way * (gone + wide[i] / 2)) / radius;
    gone += wide[i];
    ctx.save();
    ctx.translate(x + radius * Math.cos(spot), y + radius * Math.sin(spot));
    ctx.rotate(spot + (inside ? -Math.PI / 2 : Math.PI / 2));
    type(ctx, letter, 0, 0, { size, font, weight, align: 'center', color, a });
    ctx.restore();
  });
}

/** A leaf of paper that whirls: (x, y) = its middle, size = width in px, spin = rotation, tilt = how it is turned to us (radians), tone 0 = paper … 1 = water, paper = its colour where it is just now */
export function leaf(ctx, x, y, size, spin, tilt, tone = 0, { lines = true, lit = '#fff8e6', shade = '#9a8cc6', paper = '#ece2d2' } = {}) {
  const flat = Math.cos(tilt);
  const high = 0.72 * mix(1, 0.16, tone) * Math.max(0.09, Math.abs(flat));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.scale(size, size);
  const base = step(step(paper, shade, clamp(-flat) * 0.6 + 0.25 * (1 - Math.abs(flat))), '#cfe9ff', tone, 10);
  ctx.fillStyle = base;
  ctx.beginPath();
  if (tone > 0.35) ctx.ellipse(0, 0, 0.5 * mix(1, 1.5, tone), high / 2, 0, 0, TURN);
  else {
    ctx.moveTo(-0.5, -high / 2);
    ctx.quadraticCurveTo(0, -high / 2 - 0.07 * Math.sin(tilt), 0.5, -high / 2);
    ctx.lineTo(0.5, high / 2);
    ctx.quadraticCurveTo(0, high / 2 - 0.07 * Math.sin(tilt), -0.5, high / 2);
    ctx.closePath();
  }
  ctx.fill();
  if (lines && tone < 0.35 && Math.abs(flat) > 0.3) {
    ctx.fillStyle = rgba('#4a56a8', 0.8 * (1 - tone * 2.8));
    for (let i = 0; i < 3; i++) ctx.fillRect(-0.36, high * (-0.24 + i * 0.2), i === 2 ? 0.42 : 0.72, high * 0.075);
  }
  ctx.fillStyle = rgba(lit, 0.5 * (1 - tone));
  ctx.fillRect(-0.5, -high / 2, 1, high * 0.07);
  ctx.restore();
}

// ── the band of one year, for the measuring hall and for the window of Clark's house ──
export const YEAR_TONES = {
  cyan: { base: '#1fa3c4', lit: '#8fe6ff', dark: '#0b5874', edge: '#e6fdff', ink: '#052a40', glow: '#2fb7d6', wall: ['#0f7391', '#073b57', '#a9f3ff'] },
  gold: { base: P.g3, lit: P.g2, dark: P.g4, edge: P.g0, ink: '#43220c', glow: '#ffb35c', wall: ['#c26a28', '#6b2f3a', '#ffe6a8'] },
};
/** Path of a ring round [0, 0] */
export const hoopPath = (outer, inner) => (c) => { c.moveTo(outer, 0); c.arc(0, 0, outer, 0, TURN); c.closePath(); c.moveTo(inner, 0); c.arc(0, 0, inner, 0, TURN, true); c.closePath(); };
/** A ring as a picture, its middle in the middle, (outer + 10) px of margin included: its months lie round each other like the years in a tree. tone = 'cyan' | 'gold' */
export const yearBand = (tone, inner, outer) => art(`year band ${tone} ${inner} ${outer}`, 2 * outer + 20, 2 * outer + 20, (c) => {
  c.translate(outer + 10, outer + 10);
  const { base, lit, dark, edge } = YEAR_TONES[tone];
  form(c, hoopPath(outer, inner), base, sh(outer * 0.86, outer * 0.8, outer * 0.02, -outer * 0.06, dark, 0.95), sh(-outer * 0.78, -outer * 0.84, outer * 0.06, outer * 0.1, lit, 0.95));
  const random = prng(outer);
  for (let r = inner + 10; r < outer - 4; r += 10) { // twelve fine lines a year
    c.strokeStyle = rgba(dark, 0.2 + 0.16 * random());
    c.lineWidth = 1.6;
    c.beginPath();
    c.arc(0, 0, r, 0, TURN);
    c.stroke();
  }
  form(c, hoopPath(outer, outer - 10), base, sh(outer * 0.6, outer * 0.6, -80, -80, dark, 0.9), sh(-outer * 0.6, -outer * 0.7, 260, 240, edge, 1));
  form(c, hoopPath(inner + 9, inner), base, sh(0, -inner, 0, inner * 0.4, dark, 0.7), sh(0, inner, 0, inner * 0.1, edge, 0.95));
}, 1.4);
