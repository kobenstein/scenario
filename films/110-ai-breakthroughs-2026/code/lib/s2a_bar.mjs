// Place 19, rows 2.12 and 2.13: a lab in Poland like a bar after closing time. Snow, nobody there, one arm that mixes. Then its four glasses on the counter, and the textbook that does not know them.
import {
  art, clamp, form, H, kf, limb, lin, memo, mix, orb, osc, prng, q4, ring, s2, scaled, sh, type, W, words, xo,
} from '../../../../bausatz/index.mjs';
import { hand, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { WHO } from './look.mjs';
import { ALL, box, contact, litPlate, sheet } from './s2a_parts.mjs';
import { flowers, mirrored, petal, petals, pillInHand } from './s2a_mirror.mjs';

const TOP = 800; // the upper edge of the counter
const MIRROR = [640, 84, 640, 436];
const WINDOW = [1430, 70, 420, 560];
const GLASS = [['#46b795', '#d8ffe8', '#0d4a45'], ['#8fd8b0', '#f3fff0', '#2b6f62'], ['#c08a4c', '#ffe0a8', '#4a2a22'], ['#8273c4', '#e6deff', '#33296a'], ['#cfd6bc', '#ffffff', '#5d6a5e'], ['#2f8494', '#b7f0f2', '#0b3040']];

/** A vial, its foot at (x, y), h px high */
function vial(ctx, x, y, h, kind, full = 0.6) {
  const [base, light, dark] = GLASS[kind % GLASS.length];
  const w = h * 0.42;
  form(ctx, (c) => c.roundRect(x - w / 2, y - h * 0.76, w, h * 0.76, h * 0.07), dark, sh(x - w * 0.6, 0, x + w * 0.2, 0, light, 0.45));
  form(ctx, (c) => c.roundRect(x - w * 0.42, y - h * (0.05 + 0.66 * full), w * 0.84, h * 0.66 * full, h * 0.05), base, sh(x - w * 0.5, 0, x + w * 0.1, 0, light, 0.8), sh(0, y + h * 0.05, 0, y - h * 0.3, dark, 0.5));
  form(ctx, box(x - w * 0.24, y - h * 0.88, w * 0.48, h * 0.14), dark, sh(x - w * 0.3, 0, x, 0, light, 0.6));
  form(ctx, (c) => c.roundRect(x - w * 0.32, y - h, w * 0.64, h * 0.16, h * 0.04), '#d9d2bd', sh(x + w * 0.4, 0, x - w * 0.1, 0, '#5a5060', 0.7));
}
const KINDS = (() => { const random = prng(91); return Array.from({ length: 400 }, () => [Math.floor(random() * 6), 0.35 + 0.6 * random(), 0.86 + 0.2 * random()]); })();
const ROWS = [206, 338, 470, 602];
const COLUMNS = Array.from({ length: 34 }, (_, i) => 30 + i * 43);
const inShelf = (x) => x < MIRROR[0] - 20 || (x > MIRROR[0] + MIRROR[2] + 20 && x < WINDOW[0] - 30);

/** Everything behind the arm: wall, shelves, mirror, window. gaps = places whose vial is out */
const backbar = () => memo('2a backbar', () => art('2a backbar', W + 120, TOP + 60, (c) => {
  c.drawImage(litPlate('bar wall', W + 120, TOP + 60, [960, 560], 1050, [[0, '#071a26'], [0.4, '#0f3a40'], [0.8, '#23695c'], [1, '#4f9a78']], { flat: 0.7, low: 0.08, high: 0.9, seed: 92 }), 0, 0);
  c.translate(60, 60);
  for (const y of ROWS) for (const [from, to] of [[-60, MIRROR[0] - 6], [MIRROR[0] + MIRROR[2] + 6, WINDOW[0] - 20]]) {
    form(c, box(from, y - 118, to - from, 118), null, sh(0, y + 6, 0, y - 96, '#ffd796', 0.55)); // light from under the board
    COLUMNS.forEach((x, i) => { if (x > from + 14 && x < to - 14) { const [kind, full, tall] = KINDS[(i * 7 + y) % 400]; vial(c, x, y, 82 * tall, kind, full); } });
    form(c, box(from, y, to - from, 13), '#5a3a34', sh(0, y - 2, 0, y + 8, '#ffcf8c', 0.8));
  }
  const [mx, my, mw, mh] = MIRROR;
  form(c, (q) => q.roundRect(mx - 16, my - 16, mw + 32, mh + 32, 26), '#7d5a34', sh(mx, my - 20, mx + 200, my + 200, '#ffe2a6', 0.8), sh(mx + mw, my + mh + 20, mx + 400, my + 200, '#33202a', 0.7));
  form(c, (q) => q.roundRect(mx, my, mw, mh, 14), '#0d2f38', sh(mx, my + mh, mx + 300, my, '#2f7a72', 0.6), sh(mx + mw, my, mx + 260, my + 300, '#061a24', 0.7));
  form(c, [[mx + 70, my], [mx + 150, my], [mx - 0 + 20, my + mh], [mx, my + mh], [mx, my + 230]], null, sh(mx, 0, mx + 200, 0, '#bff0dc', 0.12));
  form(c, box(-60, 660, W + 120, 200), '#0a2028', sh(0, 640, 0, 760, '#1c4a4c', 0.7));
}));
const night = () => memo('2a bar night', () => art('2a bar night', 480, 620, (c) => {
  c.drawImage(litPlate('snow night', 480, 620, [240, 640], 620, [[0, '#0a1838'], [0.5, '#23427c'], [1, '#7ea4d6']], { low: 0.1, high: 0.9, seed: 93 }), 0, 0);
  const roofs = [[0, 470], [60, 392], [120, 470], [150, 470], [150, 420], [240, 330], [330, 420], [330, 500], [400, 450], [480, 505], [480, 700], [0, 700]];
  form(c, roofs, '#14244e', sh(0, 360, 0, 560, '#4a6cb0', 0.5));
  for (const [a, b] of [[[0, 470], [60, 392]], [[60, 392], [120, 470]], [[150, 420], [240, 330]], [[240, 330], [330, 420]], [[330, 500], [400, 450]], [[400, 450], [480, 505]]]) form(c, limb([a, b], [9, 9]), '#eaf2ff', sh(0, b[1] + 60, 0, b[1] - 20, '#8fb0e0', 0.5));
  for (const [x, y] of [[196, 440], [250, 440], [62, 500], [404, 520]]) form(c, box(x, y, 26, 36), '#ffc88a', sh(0, y, 0, y + 40, '#ffeccb', 0.8));
}));
/** Snow outside, softly, always moving */
function snowfall(ctx, t, x, y, w, h, count = 60) {
  const random = prng(94);
  for (let i = 0; i < count; i++) {
    const [fx, speed, r, start] = [random(), 60 + 90 * random(), 2.4 + 5.5 * random() ** 2, random()];
    const py = y + ((start * (h + 40) + t * speed) % (h + 40)) - 20;
    form(ctx, (c) => c.arc(x + ((fx * w + 26 * Math.sin(t * 0.7 + i) + t * 14) % w), py, r, 0, 7), '#f2f7ff');
  }
}
function pane(ctx, t) {
  const [x, y, w, h] = WINDOW;
  form(ctx, box(x - 20, y - 20, w + 40, h + 40), '#4a3330', sh(x, y, x + 60, y + 60, '#d9a06a', 0.6));
  form(ctx, box(x, y, w, h), '#14244e', (c) => {
    c.drawImage(night(), x - 30, y - 30);
    snowfall(c, t, x, y, w, h);
    form(c, (q) => { q.moveTo(x, y + h); q.lineTo(x, y + h - 26); q.quadraticCurveTo(x + w * 0.4, y + h - 62, x + w, y + h - 18); q.lineTo(x + w, y + h); }, '#eef4ff', sh(0, y + h + 10, 0, y + h - 40, '#8fb0e0', 0.6));
  });
  for (const [a, b, c1, d] of [[x + w / 2 - 8, y, 16, h], [x, y + 190, w, 14]]) form(ctx, box(a, b, c1, d), '#4a3330', sh(a, b, a + 10, b + 14, '#d9a06a', 0.6));
}
const counterTop = () => memo('2a bar top', () => art('2a bar top', W + 120, 340, (c) => {
  form(c, box(0, 0, W + 120, 74), '#8a5a3c', sh(0, -10, 0, 60, '#ffd79c', 0.75), sh(0, 0, 700, 0, '#3a2230', 0.5), sh(W + 120, 0, 1500, 0, '#3a2230', 0.35));
  const random = prng(95);
  for (let i = 0; i < 46; i++) { const [x, y, long] = [random() * W, 8 + 56 * random(), 120 + 300 * random()]; form(c, limb([[x, y], [x + long / 2, y + 3], [x + long, y]], [0.6, 2, 0.6]), '#5e3a34'); }
  form(c, box(0, 74, W + 120, 18), '#c79a54', sh(0, 70, 0, 86, '#fff0c0', 0.9), sh(0, 94, 0, 84, '#5a3a24', 0.7));
  form(c, box(0, 92, W + 120, 260), '#2a1826', sh(0, 80, 0, 200, '#6a4038', 0.7));
  for (let i = 0; i < 9; i++) form(c, (q) => q.roundRect(20 + i * 230, 122, 200, 240, 10), '#371f2e', sh(0, 118, 0, 190, '#7d4c40', 0.6));
}));

// ── the arm ──
const FOOT = [560, TOP + 4];
const SHOULDER = [560, 592];
const [LONG, FORE] = [380, 350];
const ENAMEL = ['#cdd6d2', '#ffffff', '#4f6a72'];
/** The arm reaches with its fingers to [x, y]. close 0..1. Its nerve is the line */
function robot(ctx, t, [x, y], { close = 0, tilt = 0, held = null } = {}) {
  const wrist = [x - 62 * Math.sin(tilt), y - 62 * Math.cos(tilt)];
  const [dx, dy] = [wrist[0] - SHOULDER[0], wrist[1] - SHOULDER[1]];
  const reach = clamp(Math.hypot(dx, dy), 60, LONG + FORE - 4);
  const bend = Math.acos(clamp((LONG ** 2 + reach ** 2 - FORE ** 2) / (2 * LONG * reach), -1, 1));
  const angle = Math.atan2(dy, dx) - bend ;
  const elbow = [SHOULDER[0] + LONG * Math.cos(angle), SHOULDER[1] + LONG * Math.sin(angle)];
  const bone = (a, b, ra, rb) => form(ctx, limb([a, b], [ra, rb], 10), ENAMEL[0], sh(0, Math.max(a[1], b[1]) + 40, 0, Math.min(a[1], b[1]), ENAMEL[2], 0.75), sh(0, Math.min(a[1], b[1]) - 40, 0, Math.max(a[1], b[1]) - 10, ENAMEL[1], 0.8));
  const joint = ([px, py], r) => {
    form(ctx, (c) => c.arc(px, py, r, 0, 7), '#2f6f6a', orb(px - r * 0.3, py - r * 0.4, r * 1.1, '#9fe6cc', 0.8), sh(px, py + r * 1.2, px, py - r * 0.2, '#0c2a34', 0.7));
    form(ctx, (c) => c.arc(px, py, r * 0.42, 0, 7), '#e6ece6', sh(px, py + r * 0.6, px, py - r * 0.4, '#6d8088', 0.8));
  };
  form(ctx, [[FOOT[0] - 120, FOOT[1] + 6], [FOOT[0] - 84, FOOT[1] - 66], [FOOT[0] + 84, FOOT[1] - 66], [FOOT[0] + 120, FOOT[1] + 6]], ENAMEL[0], sh(FOOT[0] - 130, 0, FOOT[0] + 20, 0, ENAMEL[2], 0.8), sh(0, FOOT[1] - 70, 0, FOOT[1] - 20, ENAMEL[1], 0.8));
  bone([FOOT[0], FOOT[1] - 60], SHOULDER, 54, 48);
  bone(SHOULDER, elbow, 44, 36);
  joint(SHOULDER, 58);
  bone(elbow, wrist, 34, 22);
  joint(elbow, 46);
  line(ctx, [[FOOT[0], FOOT[1] - 70], SHOULDER, elbow, wrist], { t, w: 5, alive: 1, glow: 0.8 });
  held?.(ctx);
  ctx.save();
  ctx.translate(...wrist);
  ctx.rotate(-tilt);
  form(ctx, (c) => c.roundRect(-40, -16, 80, 34, 12), '#2f6f6a', sh(0, -20, 0, 10, '#9fe6cc', 0.8), sh(0, 24, 0, 4, '#0c2a34', 0.7));
  for (const side of [-1, 1]) {
    const w = side * mix(38, 19, close);
    form(ctx, limb([[w * 0.8, 12], [w * 1.25, 40], [w, 78]], [9, 9, 7]), ENAMEL[0], sh(w - side * 14, 0, w + side * 10, 0, ENAMEL[2], 0.6));
  }
  ctx.restore();
}
function shaker(ctx, x, y, h, wobble) {
  contact(ctx, x, y + 6, h * 0.5, '#1a0d18', 0.7, 0.16);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(wobble);
  const w = h * 0.24;
  form(ctx, [[-w * 0.8, 0], [-w, -h * 0.66], [w, -h * 0.66], [w * 0.8, 0]], '#9aa7b2', sh(-w, 0, -w * 0.1, 0, '#f4fbff', 0.9), sh(w * 1.1, 0, w * 0.1, 0, '#33445a', 0.8));
  form(ctx, [[-w, -h * 0.67], [-w * 0.62, -h * 0.9], [w * 0.62, -h * 0.9], [w, -h * 0.67]], '#b4c0c8', sh(-w, 0, 0, 0, '#ffffff', 0.9), sh(w, 0, 0, 0, '#3a4c62', 0.8));
  ctx.restore();
}

// ── 2.13 · four glasses and a book ──
const GLASSES = [852, 968, 1084, 1200];
const tinyHand = () => memo('2a tiny right hand', () => art('2a tiny right hand', 200, 240, (c) => hand(c, 96, 124, 186, { look: WHO.you.look, side: 'right', pose: POSE.spread, yaw: 2, pitch: 0.6, sleeve: false, l: 0.9, r: 0.4, top: 0.6, elbow: [96, 420] }), 2));
/** A tumbler, foot at (x, y), h high, with one hand floating in it */
function tumbler(ctx, t, x, y, h, i, wave) {
  const [a, b] = [h * 0.25, h * 0.31];
  contact(ctx, x, y + 3, h * 0.44, '#1a0d18', 0.75, 0.14);
  const wall = (p, q) => [[x - mix(a, b, q), y - h * q], [x + mix(a, b, q), y - h * q], [x + mix(a, b, p), y - h * p], [x - mix(a, b, p), y - h * p]];
  form(ctx, wall(0, 1), '#8fd0bc2e'.slice(0, 7), (c) => { c.globalAlpha *= 0.16; sh(x - b, 0, x + b, 0, '#ffffff', 1)(c); });
  form(ctx, wall(0.05, 0.8), '#2f8f7c', sh(x - b, 0, x + b * 0.4, 0, '#b8f6d6', 0.75), sh(0, y, 0, y - h * 0.5, '#0e4a4c', 0.5));
  const size = h * 0.72;
  ctx.save();
  ctx.translate(x, y - h * 0.41 + 3 * osc(t, 1, i * 1.6));
  ctx.rotate(0.07 * osc(t, 1, i * 2.1) + 0.34 * wave);
  ctx.drawImage(tinyHand(), -size * 0.41, -size / 2, size * 0.83, size);
  ctx.restore();
  for (const [dx, dy, r] of [[-0.12, 0.6, 0.012], [0.14, 0.68, 0.016], [0.1, 0.24, 0.01]]) {
    const up = (dy + t * 0.12) % 0.68;
    const size2 = r * h * s2(lin(0, 0.08, up)) * s2(lin(0.68, 0.6, up)); // they are born small and burst small
    if (size2 > 0.1) form(ctx, (c) => c.arc(x + dx * h, y - h * (0.1 + up), size2, 0, 7), '#d8ffe8');
  }
  form(ctx, (c) => c.ellipse(x, y - h * 0.8, b * 0.94, h * 0.035, 0, 0, 7), '#7fdcb8', sh(x - b, 0, x + b, 0, '#eafff2', 0.8));
  for (const side of [-1, 1]) form(ctx, limb([[x + side * a, y - 2], [x + side * b, y - h]], [2.4, 1.6]), '#e4fff2');
  form(ctx, limb([[x - a * 0.78, y - h * 0.1], [x - b * 0.82, y - h * 0.9]], [1.4, 3.4]), '#f4fff8');
  form(ctx, limb([[x - a, y - 2], [x + a, y - 2]], [4, 4]), '#bdeeda');
}
/** The textbook lies open. flick 0..1 = how far the pages have run through */
function book(ctx, x, y, flick) {
  contact(ctx, x, y + 6, 250, '#1a0d18', 0.8, 0.1);
  form(ctx, [[x - 214, y], [x - 206, y - 13], [x + 206, y - 13], [x + 214, y]], '#1f5a5a', sh(0, y - 14, 0, y + 4, '#8fe0c0', 0.6));
  const thick = (side) => 26 + 74 * (side < 0 ? flick : 1 - flick);
  const leafLine = (u, side, z) => [x + side * 196 * u, y - 13 - z * (1 - 0.1 * u) - 16 * Math.sin(Math.PI * Math.min(1, u * 1.25)) * Math.min(1, z / 40)];
  for (const side of [-1, 1]) {
    const z = thick(side);
    const upper = Array.from({ length: 13 }, (_, i) => leafLine(i / 12, side, z));
    form(ctx, [[x, y - 13], ...upper, [x + side * 198, y - 13]], '#d9cba6', sh(0, y - 6, 0, y - z - 10, '#6d5a5a', 0.7), sh(x + side * 210, 0, x + side * 60, 0, '#fff3cf', 0.5));
    for (let i = 1; i < 8; i++) { // the edges of its hundreds of pages
      const at = i / 8;
      form(ctx, limb([[x + side * 14, y - 13 - z * at], [x + side * 110, y - 13 - z * at - 10 * at], [x + side * 196, y - 13 - z * at * 0.9]], [0.7, 0.9, 0.7], 14), '#8d7a6e');
    }
  }
  for (let i = 0; i < 6; i++) { // six pages are always in the air while it leafs
    const run = (flick - 0.03) * 8.5 - i / 6;
    const own = run - Math.floor(run);
    if (run <= 0 || run >= 7) continue;
    const a = Math.PI * own;
    const curl = Math.sin(a) * 0.7;
    const z = mix(thick(1), thick(-1), own);
    const root = [x, y - 13 - z];
    const lies = Math.cos(a) ** 6 * Math.min(1, z / 40); // flat on the pile it follows the bend of the pile
    const at = (r, more) => [root[0] + Math.cos(a - curl * r * 0.8) * 196 * r, root[1] + lies * (0.1 * r * z - 16 * Math.sin(Math.PI * Math.min(1, r * 1.25))) - Math.sin(a - curl * r * 0.8) * 196 * r * 0.92 - more];
    const edge = Array.from({ length: 9 }, (_, n) => at(n / 8, 0));
    form(ctx, [...edge, ...edge.map(([px, py]) => [px, py + 9]).reverse()], '#fff7dc', sh(x + 200, 0, x - 200, 0, '#a8988a', 0.5));
  }
}

// ── the picture ──
const when = (s) => ({ robot: s.w('robot'), decided: s.w('decided'), thousands: s.w('thousands'), alone: s.w('on its own'), mix: s.w('what to mix'), next: s.w('next'), found: s.w('found four') + 0.36, one: s.w('just one'), no: s.w('no textbook') });
/** Where the two flowers of 2.11 stand now: [x, y of the foot, height] */
const VASES = [[120, TOP + 26, 250], [1716, TOP + 26, 250]];
const vase = (ctx, [x, y, h], kind) => { contact(ctx, x, y + 3, 62, '#1a0d18', 0.7, 0.2); vial(ctx, x, y, h * 0.5, kind, 0.7); };

/** The arm's way: time, place of its fingers, 1 = closed */
const route = (w) => {
  const [a, b, c1, pour] = [[374, 338 - 40], [546, 206 - 40], [202, 470 - 40], [806, 584]];
  return [
    [w.robot - 1, 800, 470, 0], [w.robot + 0.5, 740, 430, 0], [w.decided - 0.16, ...a, 0], [w.decided, ...a, 1], [w.decided + 0.34, a[0] + 90, a[1] + 60, 1], [w.decided + 0.46, a[0] + 94, a[1] + 63, 1], // takes one, thinks
    [w.thousands + 0.04, ...a, 1], [w.thousands + 0.1, ...a, 0], [w.alone - 0.5, ...b, 0], [w.alone - 0.42, ...b, 1], [w.alone + 0.14, ...pour, 1], [w.alone + 0.58, ...pour, 1], [w.mix + 0.28, ...b, 1], [w.mix + 0.36, ...b, 0],
    [w.next + 0.12, ...c1, 0], [w.next + 0.2, ...c1, 1], [w.next + 0.68, ...pour, 1], [w.next + 1.1, ...pour, 1],
  ];
};
const along = (t, keys, i) => kf(t, keys.map((key, n) => (n ? [key[0], key[i], s2] : [key[0], key[i]])));

const drifted = (t, s, w) => 1 + 0.035 * lin(s.a - 0.6, w.next + 0.4, t) + 0.03 * lin(w.found, s.b + 0.6, t);
/** The hand in the last glass on the screen: [x, y, size of its box] */
export function lastHand(t, s) {
  const k = 2 * drifted(t, s, when(s));
  return [960 + (GLASSES[3] - 1236) * k, 640 + (TOP + 40 - 188 * 0.41 - 750) * k, 188 * 0.72 * k];
}
/** The camera: a place [x, y] of the bar is on the screen at left + x · k, top + y · k */
function lens(t, s) {
  const w = when(s);
  const near = s2(lin(w.next + 0.3, w.found + 0.02, t));
  const k = mix(1, 2, near) * drifted(t, s, w);
  const from = [mix(960, 1236, near), mix(600, 430 + 320, near)]; // this place of the world stays at …
  const to = [960, mix(600, 640, near)];
  return { near, k, left: to[0] - from[0] * k, top: to[1] - from[1] * k };
}
export function bar(ctx, t, s, { vases = true } = {}) {
  const w = when(s);
  const { near, k, left, top } = lens(t, s);
  form(ctx, ALL, '#071a26');
  scaled(ctx, left, top, k, (c) => {
    c.drawImage(backbar(), -60, -60);
    pane(c, t);
    // the mirror counts
    const [mx, my] = MIRROR;
    const counts = Math.round((3000 * s2(lin(w.decided, w.thousands + 0.42, t))) / 10) * 10;
    const out = s2(lin(w.found - 0.36, w.found - 0.1, t));
    if (t > w.decided - 0.1 && near < 0.98) {
      const shown = xo(lin(w.decided - 0.1, w.decided + 0.2, t));
      form(c, box(mx, my, 640, 436), null, (q) => {
        type(q, `${counts.toLocaleString('en-US')}${counts >= 3000 ? '+' : ''}`, mx + 320, my + 176 + 150 * (1 - shown) - 400 * out, { size: 150, align: 'center', color: '#fff3cf' });
        words(q, t, [{ w: 'DECISIONS', t: w.decided + 0.1 }], mx + 320, my + 270 - 400 * out, { size: 76, align: 'center', color: '#fff3cf' });
        words(q, t, [{ w: '30', t: w.alone - 0.05 }, { w: 'DAYS', t: w.alone + 0.1 }], mx + 320, my + 380 - 400 * out, { size: 76, align: 'center', color: '#bfe8d4' });
      });
    }
    words(c, t, [{ w: '4', t: w.found - 0.04 }, { w: 'NEW', t: w.found + 0.3 }, { w: 'REACTIONS', t: w.found + 0.46 }], 838, 610, { size: 62, color: '#fff3cf' }); // on the wall between the mirror and the glasses

    c.drawImage(counterTop(), -60, TOP - 4);
    if (vases) {
      VASES.forEach((one, i) => { flowers(c, t, s, i, one); vase(c, one, i ? 3 : 0); });
    }
    const keys = route(w);
    const [x, close] = [along(t, keys, 1) + 3 * osc(t), along(t, keys, 3)];
    const y = mix(along(t, keys, 2) + 3 * osc(t, 1, 2), 60, near);
    const pouring = Math.max(Math.sin(Math.PI * lin(w.alone + 0.06, w.alone + 0.66, t)), Math.sin(Math.PI * lin(w.next + 0.56, w.next + 1.1, t)));
    const holding = [[w.decided, w.thousands + 0.08, 2], [w.alone - 0.44, w.mix + 0.32, 3], [w.next + 0.18, 1e9, 1]].find(([a, b]) => t >= a && t < b);
    // the vials it takes are darker places on the shelf until they come back
    const shaken = 0.09 * Math.sin(t * 31) * Math.max(lin(w.robot - 0.4, w.robot - 0.2, t) * (1 - lin(w.robot + 0.5, w.robot + 0.7, t)), lin(w.alone + 0.7, w.alone + 0.8, t) * (1 - lin(w.mix + 0.1, w.mix + 0.3, t)));
    if (near < 0.9) shaker(c, 836, TOP + 30, 200, shaken);
    if (pouring > 0.02 && near < 0.5) form(c, limb([[x + 20, y + 40], [830, y + 80], [836, TOP - 158]], [2, 5 * pouring, 4 * pouring]), GLASS[holding?.[2] ?? 1][0], sh(x, 0, x + 60, 0, '#ffffff', 0.5));
    robot(c, t, [x, y], { close, tilt: 0.9 * pouring, held: holding && ((q) => scaled(q, x, y + 22, 1, (p) => vial(p, 0, 40, 88, holding[2], 0.7), -1.5 * pouring)) });

    // one glass comes along the counter, and out of it slide the other three like cards
    const first = xo(lin(w.found - 0.62, w.found + 0.06, t));
    if (first > 0) for (let i = 3; i >= 0; i--) {
      const fan = s2(lin(w.found - 0.02 + 0.07 * i, w.found + 0.42 + 0.09 * i, t));
      if (i && fan <= 0) continue;
      const wave = 0.8 * ring(t - w.one - 0.09 * i, 1.7, 2.4);
      tumbler(c, t, mix(GLASSES[0], GLASSES[i], fan) + 760 * (1 - first), TOP + 40, 188, i, wave);
    }
    const bookIn = xo(lin(w.one - 0.1, w.one + 0.5, t));
    if (bookIn > 0) scaled(c, 1494, TOP + 42 + 420 * (1 - bookIn), 0.95, (q) => book(q, 0, 0, lin(w.one + 0.55, w.no + 1.1, t) * 0.93 + 0.03));
  });
}

/** 2.11 → 2.12: the hands go down, the two flowers stay and come to stand on a bar. The petals go on falling as snow */
export function downToTheBar(ctx, u, { t, s }, next) {
  const share = q4(u);
  const y = -(H + 40) * share;
  const [old, fresh] = [sheet(0, (c) => mirrored(c, t, s, { plants: false, falling: false })), sheet(1, (c) => bar(c, t, next, { vases: false }))];
  ctx.drawImage(fresh, 0, y + H + 40);
  ctx.drawImage(old, 0, y);
  form(ctx, box(-60, y + H - 10, W + 120, 60), '#0a2028', sh(0, y + H - 14, 0, y + H + 16, '#4f9a78', 0.6));
  const { k, left, top } = lens(t, next);
  VASES.forEach(([vx, vy, vh], i) => {
    const one = [left + vx * k, top + vy * k, vh * k];
    flowers(ctx, t, s, i, one, share);
    if (share < 1) pillInHand(ctx, t, s, i, y);
    vase(ctx, [one[0], one[1] + (H + 40) * (1 - share), one[2]], i ? 3 : 0);
  });
  petals(t, s).forEach(([x, py, turn, age]) => { if (age > 0 && py < H + 60) petal(ctx, x, py, mix(44, 0, share ** 3), turn); });
}
