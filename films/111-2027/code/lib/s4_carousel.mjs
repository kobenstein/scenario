// 4.42 to 4.44 · The holding pattern. In the same high hall of the insurance stands a carousel, and on every horse somebody can wait with a receiver at the ear. PLEASE HOLD, the notes circle over the roof like planes.
// The sun crosses the big window once: that is A WHOLE WORKDAY, round after round. Then the day runs back, and the same wait again: a quarter of a turn, it stops, you get off. 29 SECONDS, ONE TEST, OPTUM.
// In metres: the middle of the carousel stands at [0, 0, 0], the wall with the window behind it. The camera never turns.
import {
  art, bk, clamp, dress, form, glide, H, halo, limb, lin, mix, mixHex, pixels, plate, prng, rgb, rgba, s2, scaled, sh, soft, type, W, widthOf, words,
} from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { smooth, timesOf } from './passage.mjs';
import { CAST } from './people.mjs';
import { blocks, columnPicture, GOLD, slab, SLOT, STONE } from './s4_facade.mjs';
import { horse, onRing, POLE, SADDLE } from './s4_horse.mjs';
import { insurerCamera, insurerPlan, inTheSlot, title } from './s4_insurer.mjs';
import { BOX, cord, CREAM, receiver, rider } from './s4_rider.mjs';
import { inTiles, snapshot } from './s4_tiles.mjs';

const { PI } = Math;
const DEGREE = PI / 180;

export function carouselPlan(s) {
  const again = s.w('to twenty-nine');
  return {
    start: s.r('4.42'), holding: s.w('holding pattern'), music: s.w('music'), but: s.r('4.44'), wait: s.w('wait to get'),
    whole: s.w('a whole workday'), day: s.w('workday to'), again, twenty: s.w('twenty-nine seconds'), seconds: s.w('seconds'), stop: again + 0.8, end: s.r('4.45'),
  };
}
/** First close to your horse, then back until the whole carousel fits. While the day passes we drift to the right, so that the wall beside it gets free. lower = px that everything lies lower */
export function carouselCamera(t, p, lower = 0) {
  const back = s2(lin(p.start + 0.95, p.music + 0.62, t));
  const aside = s2(lin(p.music + 0.35, p.whole + 0.15, t));
  const near = Math.exp(mix(Math.log(3.45), Math.log(9.5), back)) + 1.75 * aside - 0.3 * s2(lin(p.whole + 0.2, p.end + 0.8, t));
  return eye({ at: [mix(-0.35, 0.7, back) + 1.94 * aside, mix(2.1, 2.2, back), -near - 2.75], f: 1700, cx: 960, cy: mix(478, 640, back) - 9 * aside + lower, near: 0.05 });
}
/** How far the carousel has turned, in radians. 0 = your horse is next to us */
export const turnedAt = (t, p) => DEGREE * glide(t, [
  [p.start - 0.62, -64], [p.start + 0.3, -15], [p.start + 1.1, 2], [p.music + 0.3, 40], [p.but + 0.45, 150], [p.day - 0.75, 545], [p.day - 0.05, 634], [p.day + 0.28, 650], [p.again - 0.02, 650], [p.stop, 740],
]);
/** 0 = morning … 1 = night. Once through the day, then back to the morning */
export const dayAt = (t, p) => glide(t, [[p.start - 1, 0.13], [p.but + 0.2, 0.15], [p.day - 0.1, 0.95], [p.day + 0.24, 1], [p.day + 0.36, 1], [p.again + 0.06, 0.13], [p.end + 1, 0.14]]);

// ── the hall ──
const WALL = { z: 7, x: -11, wide: 27, high: 11.6 };
const WINDOW = { x: -1.3, sill: 1.3, spring: 5.4, r: 4.4 };
const PX = 90;
const arch = (r = WINDOW.r, sill = WINDOW.sill) => [[WINDOW.x - r, sill], ...Array.from({ length: 41 }, (_, i) => [WINDOW.x - r * Math.cos((PI * i) / 40), WINDOW.spring + r * Math.sin((PI * i) / 40)]), [WINDOW.x + r, sill]];
const wallPicture = () => art('hall with the window', WALL.wide * PX, WALL.high * PX, (c) => {
  const [w, h] = [WALL.wide * PX, WALL.high * PX];
  const at = ([x, y]) => [(x - WALL.x) * PX, (WALL.high - y) * PX];
  c.drawImage(plate(w, h, (x, y) => clamp(0.12 + 0.75 * (y / h) + 0.05 * Math.sin(x / 500)), [[0, '#2f716f'], [0.35, '#225654'], [0.7, '#143a3b'], [1, '#0b262b']], { grain: 0.14, seed: 442 }), 0, 0, w, h);
  const random = prng(4420);
  for (let row = 0; row < 9; row++) {
    let x = WALL.x + (row % 2 ? -1.5 : 0);
    while (x < WALL.x + WALL.wide) {
      const [px, py] = at([x, (row + 1) * 1.42]);
      const tone = random();
      form(c, (q) => q.rect(px, py, 3 * PX, 1.42 * PX), tone > 0.5 ? rgba('#6fbfae', 0.08 * tone) : rgba('#04141a', 0.18 * (1 - tone)));
      form(c, (q) => q.rect(px, py, 2.2, 1.42 * PX), rgba(STONE.line, 0.55));
      x += 3;
    }
    form(c, (q) => q.rect(0, at([0, (row + 1) * 1.42])[1], w, 2.2), rgba(STONE.line, 0.6));
  }
  // a frame of light stone round the window, and the window itself is a hole
  form(c, arch(WINDOW.r + 0.55, WINDOW.sill - 0.4).map(at), '#3f8583', sh(...at([WINDOW.x, 11]), ...at([WINDOW.x, 4]), '#9fdccb', 0.55), sh(...at([WINDOW.x + 5.4, 3]), ...at([WINDOW.x + 1, 6]), STONE.dark, 0.7));
  for (let i = 1; i < 12; i++) { const angle = (PI * i) / 12; form(c, limb([at([WINDOW.x - (WINDOW.r + 0.02) * Math.cos(angle), WINDOW.spring + (WINDOW.r + 0.02) * Math.sin(angle)]), at([WINDOW.x - (WINDOW.r + 0.55) * Math.cos(angle), WINDOW.spring + (WINDOW.r + 0.55) * Math.sin(angle)])], [1.2, 1.2], 3), rgba(STONE.line, 0.7)); }
  c.save();
  c.globalCompositeOperation = 'destination-out';
  form(c, arch().map(at), '#000000');
  c.restore();
  const bar = (from, to, wide) => form(c, limb([at(from), at(to)], [wide * PX, wide * PX], 3), '#123136');
  for (const x of [-2.93, -1.466, 0, 1.466, 2.93]) bar([WINDOW.x + x, WINDOW.sill], [WINDOW.x + x, WINDOW.spring], 0.045);
  for (const y of [2.7, 4.05]) bar([WINDOW.x - WINDOW.r, y], [WINDOW.x + WINDOW.r, y], 0.045);
  bar([WINDOW.x - WINDOW.r, WINDOW.spring], [WINDOW.x + WINDOW.r, WINDOW.spring], 0.07);
  for (const degrees of [36, 72, 108, 144]) bar([WINDOW.x, WINDOW.spring], [WINDOW.x - WINDOW.r * Math.cos(degrees * DEGREE), WINDOW.spring + WINDOW.r * Math.sin(degrees * DEGREE)], 0.045);
  c.strokeStyle = '#123136';
  c.lineWidth = 0.09 * PX;
  c.beginPath();
  c.arc(...at([WINDOW.x, WINDOW.spring]), 2 * PX, PI, 0);
  c.stroke();
}, 1);
/** The day outside: [when, sky from above to below, light on the floor, darkness in the hall] */
const DAY = [
  [0.16, ['#7d9fe8', '#f4b592', '#ffd27e'], '#ffdc8a', 0.2],
  [0.3, ['#58aee6', '#a9dcec', '#fff0bc'], '#fff0a8', 0.04],
  [0.5, ['#3f93dc', '#7cc4f0', '#cdeefa'], '#f0fff0', 0],
  [0.72, ['#4f7fce', '#eab58c', '#ffe09a'], '#ffd47c', 0.1],
  [0.9, ['#7a4f9c', '#e2715c', '#ffba62'], '#ff9d57', 0.3],
  [1, ['#0f1450', '#1f2670', '#4a3f94'], '#7f7fd0', 0.66],
];
const skyPlate = (n) => plate(400, 500, (x, y) => y / 500, [[0, DAY[n][1][0]], [0.55, DAY[n][1][1]], [1, DAY[n][1][2]]], { grain: 0.1, seed: 60 + n });
/** Between which two of these moments we are, and how far */
function momentOf(day) {
  const n = clamp(DAY.findLastIndex(([when]) => day >= when), 0, DAY.length - 2);
  return { n, share: s2(lin(DAY[n][0], DAY[n + 1][0], day)) };
}
const floorPlate = () => plate(W + 60, 340, (x, y) => y / 340, [[0, '#2f7470'], [0.1, '#25605f'], [0.34, '#143f45'], [0.7, '#0c2a33'], [1, '#07202a']], { grain: 0.5, seed: 4423 });
const sunAngle = (day) => (PI * day) / 0.96;
const heightOf = (day) => Math.sin(Math.min(PI, sunAngle(day)));

function hall(ctx, see, day) {
  const on = ([x, y]) => see([x, y, WALL.z]);
  const [left, upper, k] = on([WALL.x, WALL.high]);
  const { n, share } = momentOf(day);
  const opening = arch().map((point) => on(point).slice(0, 2));
  const [wx, wy] = on([WINDOW.x, WINDOW.spring]);
  // the sky in the window, and the sun that crosses it
  ctx.save();
  ctx.beginPath();
  for (const [i, [x, y]] of opening.entries()) (i ? ctx.lineTo : ctx.moveTo).call(ctx, x, y);
  ctx.closePath();
  ctx.clip();
  const [r, top, bottom] = [WINDOW.r * k, wy - WINDOW.r * k, on([0, WINDOW.sill])[1]];
  ctx.drawImage(skyPlate(n), wx - r, top, 2 * r, bottom - top);
  ctx.save();
  ctx.globalAlpha *= share;
  ctx.drawImage(skyPlate(n + 1), wx - r, top, 2 * r, bottom - top);
  ctx.restore();
  const a = sunAngle(day);
  const [sx, sy] = [wx - 0.8 * r * Math.cos(a), wy + 0.04 * r - 0.8 * r * Math.sin(a)];
  const low = 1 - s2(lin(0.1, 0.8, heightOf(day)));
  halo(ctx, sx, sy, 3.2 * k, mixHex('#fffbe0', '#ffb060', low), 0.8, { grain: 0.15 });
  form(ctx, (c) => c.arc(sx, sy, 0.62 * k, 0, 7), mixHex('#ffffff', '#ffe6a8', low));
  ctx.restore();
  ctx.drawImage(wallPicture(), left, upper, WALL.wide * k, WALL.high * k);
  const dark = mix(DAY[n][3], DAY[n + 1][3], share);
  const [, floor] = on([0, 0]);
  ctx.drawImage(floorPlate(), -30, floor - 1, W + 60, Math.max(20, H - floor + 60));
  for (const z of [5.2, 3.2, 0.9, -1.8, -5, -8.4]) { const [, y, size] = see([0, 0, z]); if (y < H + 20) form(ctx, (c) => c.rect(-20, y - 0.01 * size, W + 40, Math.max(0.8, 0.02 * size)), rgba('#7fc4b4', 0.2)); }
  for (const x of [-8.95, 13.9]) {
    const [cx, foot, size] = see([x, 0, 6.3]);
    ctx.drawImage(columnPicture(), cx - 0.85 * size, foot - 11.3 * size, 1.7 * size, 11.3 * size);
  }
  if (dark > 0) form(ctx, (c) => { c.rect(-20, -20, W + 40, H + 40); c.moveTo(...opening.at(-1)); for (const point of opening.toReversed()) c.lineTo(...point); c.closePath(); }, rgba('#0a0b34', dark));
  return { opening, colour: mixHex(DAY[n][2], DAY[n + 1][2], share), a };
}
/** Light that gets less from above to below, in two colours: low sun and noon */
const RAY = 800;
const ray = (warm, long) => pixels(`ray ${warm} ${long}`, RAY, long, (x, y, noise) => {
  const rest = 1 - y / long;
  return [...rgb(warm ? '#ffcf78' : '#f1fff2'), clamp(rest ** 1.3 + noise * 1.1 * Math.min(1, 5 * rest * (1 - rest)))];
});
/** Fills the shape with this light. from and to = where it is strong and where it is gone */
function rayInto(ctx, points, [fx, fy], [tx, ty], warm, alpha) {
  const far = Math.hypot(tx - fx, ty - fy);
  const long = [500, 750, 1100, 1600].find((length) => far < 1.22 * length) ?? 1600; // stretched as little as possible, so that the grain stays round
  const turn = Math.atan2(ty - fy, tx - fx) - PI / 2;
  const across = points.map(([x, y]) => clamp((x - fx) * Math.cos(turn) + (y - fy) * Math.sin(turn), -2600, 2600));
  ctx.save();
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.clip();
  ctx.translate(fx, fy);
  ctx.rotate(turn);
  ctx.scale(1, far / long);
  const before = ctx.globalAlpha;
  for (const [kind, share] of [[true, warm], [false, 1 - warm]]) {
    if (share <= 0) continue;
    ctx.globalAlpha = before * alpha * share;
    for (let x = RAY * Math.floor(Math.min(...across) / RAY); x < Math.max(...across); x += RAY) ctx.drawImage(ray(kind, long), x, 0);
  }
  ctx.restore();
}
/** The light that falls through the window: it lies on the floor and wanders from one side to the other in the course of the day */
function sunbeam(ctx, see, day, { colour, a }) {
  const height = heightOf(day);
  const power = s2(lin(0.02, 0.4, height)) * (day < 0.97 ? 1 : 0);
  if (power <= 0) return;
  const [side, down] = [1.1 * Math.cos(a), 0.36 + 0.8 * height];
  const lands = ([x, y]) => { const s = Math.min(12.5, y / down); return [x + side * s, Math.max(0, y - down * s), WALL.z - s]; };
  const shape = arch();
  const [from, to] = [shape.map(([x, y]) => see([x, y, WALL.z])), shape.map((point) => see(lands(point)))];
  const middle = (list) => [0, 1].map((axis) => list.reduce((sum, point) => sum + point[axis], 0) / list.length);
  const [upper, lower] = [middle(from), middle(to)];
  const warm = 1 - s2(lin(0.45, 0.95, height));
  const patch = outline(to.filter(([, y]) => y > see([0, 0, WALL.z])[1] - 2));
  if (patch.length > 2) {
    form(ctx, patch, rgba(colour, 0.24 * power));
    const [top, bottom] = [Math.min(...patch.map(([, y]) => y)), Math.max(...patch.map(([, y]) => y))];
    rayInto(ctx, patch, [lower[0], top - 0.5 * (bottom - top)], [lower[0], bottom + 0.4 * (bottom - top)], warm, 0.62 * power);
  }
  const [ahead, below] = [lower[0] - upper[0], lower[1] - upper[1]]; // begins so far above the window that its first line stays hidden
  rayInto(ctx, outline([...from, ...to]), [upper[0] - 0.85 * ahead, upper[1] - 0.85 * below], [upper[0] + 0.95 * ahead, upper[1] + 0.95 * below], warm, 0.34 * power);
}

// ── the carousel ──
const RING = 2.75;
const DECK = { r: 3.45, y: 0.45 };
const ROOF = { r: 3.62, low: 3.72, high: 4.55, tip: 6.45 };
const DRUM = 1.05;
const VIOLET = '#5b3a86';
const BRASS = '#f0c057';
const circle = (see, r, y, from = -PI, to = PI, count = 72) => Array.from({ length: count + 1 }, (_, i) => { const angle = mix(from, to, i / count); return see([r * Math.sin(angle), y, -r * Math.cos(angle)]); });
const flat = (points) => points.map(([x, y]) => [x, y]);

/** Who waits here: six horses, and four of them have somebody on their back */
const WAITING = [
  { look: CAST.you, rich: true, twist: 0.8, saddle: [VIOLET, '#f6cf62'], mane: '#5b3a7c' },
  { look: null, saddle: ['#1f7f86', '#f6cf62'], mane: '#1c5f6d' },
  { look: dress('slate', 'light', { hair: '#1b1230' }), hair: 'short', twist: 0.5, saddle: ['#8a3f6e', '#f6cf62'], mane: '#6d3158' },
  { look: dress('plum', 'brown', { hair: '#24142c' }), hair: 'bun', twist: 0.7, saddle: [VIOLET, '#f6cf62'], mane: '#43347c' },
  { look: null, saddle: ['#1f7f86', '#f6cf62'], mane: '#1c5f6d' },
  { look: dress('indigo', 'deep'), hair: 'curl', twist: 0.6, saddle: ['#8a3f6e', '#f6cf62'], mane: '#6d3158' },
];
const brassPole = () => art('brass pole with a spiral', 40, 1000, (c) => {
  form(c, (q) => q.rect(0, 0, 40, 1000), '#c98f3c', sh(0, 0, 18, 0, '#ffe9ae', 0.95), sh(40, 0, 20, 0, '#6b3f1c', 0.9));
  for (let y = -40; y < 1040; y += 62) form(c, [[0, y + 30], [40, y], [40, y + 15], [0, y + 45]], rgba('#6b3f1c', 0.65));
}, 2);
function pole(ctx, see, at, from, to) {
  const [[x0, y0, k0], [x1, y1, k1]] = [see(at([POLE, from, 0])), see(at([POLE, to, 0]))];
  const [k, part] = [(k0 + k1) / 2, Math.min(1000, (to - from) * 290)];
  ctx.save();
  ctx.transform(1, 0, (x0 - x1) / (y0 - y1 || 1), 1, x1 - ((x0 - x1) / (y0 - y1 || 1)) * y1, 0);
  ctx.drawImage(brassPole(), 0, 0, 80, 2 * part, -0.024 * k, y1, 0.048 * k, y0 - y1);
  ctx.restore();
}
/** The telephone on the pole. used = somebody has its receiver, falls = seconds since he let go of it: then it swings on its cord */
function telephone(ctx, see, at, { used = false, falls = -1 } = {}) {
  const [x, y, k] = see(at(BOX));
  scaled(ctx, x, y, k, (c) => {
    form(c, (q) => q.roundRect(-0.075, -0.1, 0.15, 0.2, 0.03), CREAM, sh(0.12, 0, -0.03, 0, '#8a6a86', 0.6));
    form(c, (q) => q.arc(0, 0.015, 0.045, 0, 7), '#43347c');
    if (falls >= 0) {
      const swing = 0.62 * Math.exp(-0.9 * falls) * Math.cos(5.6 * falls);
      const long = 0.56 * bk(clamp(falls / 0.32), 1.2);
      const [ex, ey] = [long * Math.sin(swing), 0.1 + long * Math.cos(swing)];
      cord(c, [0, 0.1], [ex, ey], 0, 0.009, 11);
      c.save();
      c.translate(ex, ey);
      c.rotate(-swing);
      receiver(c, [[0, 0], [-0.012, 0.09], [0, 0.18]], 1, 0.0011);
      c.restore();
    } else if (!used) receiver(c, [[-0.1, -0.12], [0, -0.145], [0.1, -0.12]], 0, 0.001);
  });
}
function deck(ctx, see, warm) {
  const [rim, below] = [circle(see, DECK.r, DECK.y), circle(see, DECK.r, 0.05)];
  const [cx, cy, k] = see([0, 0, 0]);
  form(ctx, flat(circle(see, DECK.r + 0.5, 0)), null, sh(cx, cy + 0.65 * k, cx, cy - 0.7 * k, '#03101a', 0.85));
  halo(ctx, cx, see([0, 0, -DECK.r])[1] + 0.1 * k, 4.6 * k, '#ff9f4a', 0.34 * warm, { flat: 0.24, grain: 0.3 });
  form(ctx, outline([...rim, ...below]), '#4b2c6e', sh(cx + 4.4 * k, 0, cx - 4 * k, 0, '#a274c4', 0.45), sh(0, see([0, 0, -DECK.r])[1] + 4, 0, see([0, DECK.y, -DECK.r])[1] - 6, '#1c1240', 0.85));
  const top = flat(rim);
  const [, far] = see([0, DECK.y, DECK.r]);
  const [, near] = see([0, DECK.y, -DECK.r]);
  form(ctx, top, '#a86338', sh(0, near + 4, 0, far, '#e09a54', 0.65), sh(cx - 3.6 * k, 0, cx - 1.6 * k, 0, '#4a2440', 0.8), sh(cx + 3.6 * k, 0, cx + 1.6 * k, 0, '#4a2440', 0.8), (c) => halo(c, cx, (far + near) / 2, 2.6 * k, '#ffcf86', 0.6 * warm, { flat: 0.32, op: 'source-atop', grain: 0.3 }));
  ctx.save();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = Math.max(1.5, 0.045 * k);
  ctx.beginPath();
  for (const [x, y] of circle(see, DECK.r, DECK.y - 0.03, -1.72, 1.72, 60)) ctx.lineTo(x, y);
  ctx.stroke();
  ctx.restore();
}
const RIBS = 24;
function ceiling(ctx, see, warm) {
  const edge = flat(circle(see, ROOF.r, ROOF.low));
  const [cx, cy, k] = see([0, ROOF.low, 0]);
  form(ctx, edge, '#8a4630', (c) => halo(c, cx, cy, 3.5 * k, '#ffcf7a', 0.95 * warm, { flat: 0.45, op: 'source-atop', grain: 0.25 }));
  for (let i = 0; i < RIBS; i++) {
    const angle = (2 * PI * i) / RIBS;
    const [from, to] = [see([DRUM * Math.sin(angle), ROOF.low, -DRUM * Math.cos(angle)]), see([ROOF.r * Math.sin(angle), ROOF.low, -ROOF.r * Math.cos(angle)])];
    form(ctx, limb(flat([from, to]), [0.012 * from[2], 0.028 * to[2]], 3), rgba('#5a2b26', 0.75));
  }
}
/** The middle of the carousel: panels with a mirror in each, they turn with it */
function drum(ctx, see, turn, warm) {
  const count = 10;
  const corner = (i, y, r = DRUM) => { const angle = turn + (2 * PI * i) / count; return see([r * Math.sin(angle), y, -r * Math.cos(angle)]); };
  for (let i = 0; i < count; i++) {
    const [a, b] = [corner(i, DECK.y), corner(i + 1, DECK.y)];
    if (b[0] <= a[0]) continue; // looks away from us
    const [c, d] = [corner(i + 1, ROOF.low), corner(i, ROOF.low)];
    const width = b[0] - a[0];
    form(ctx, flat([a, b, c, d]), '#d39a55', sh(0, a[1], 0, mix(a[1], d[1], 0.7), '#5e2f3a', 0.8), sh(0, d[1] - 4, 0, mix(d[1], a[1], 0.4), '#ffe3a8', 0.75 * warm));
    const inside = (u, v) => [mix(a[0], b[0], u), mix(mix(a[1], b[1], u), mix(d[1], c[1], u), v)];
    form(ctx, [inside(0.14, 0.2), inside(0.86, 0.2), inside(0.86, 0.84), inside(0.5, 0.92), inside(0.14, 0.84)], '#7fa7b8', sh(...inside(0, 0.15), ...inside(0.9, 0.75), '#3a3f78', 0.85), sh(...inside(1, 1), ...inside(0.4, 0.5), '#fff0cc', 0.8 * warm));
    form(ctx, (q) => q.rect(a[0] - Math.min(2, 0.05 * width), d[1] - 2, Math.max(1.4, 0.05 * width), a[1] - d[1] + 2), rgba('#6d3b2a', 0.8));
  }
}

// ── its roof ──
const SIGN = { half: 84 * DEGREE, w: 1760, h: 176 };
const signPicture = (lit) => art(`PLEASE HOLD ${lit}`, SIGN.w, SIGN.h, (c) => {
  const { w, h } = SIGN;
  form(c, (q) => q.rect(0, 0, w, h), VIOLET, sh(0, h, 0, 0.2 * h, '#2a1a58', 0.9), sh(0, 0, 0.3 * w, 0, '#2a1a58', 0.8), sh(w, 0, 0.7 * w, 0, '#2a1a58', 0.8));
  for (const y of [0, h - 15]) form(c, (q) => q.rect(0, y, w, 15), BRASS, sh(0, y + 15, 0, y, '#8f5a26', 0.7));
  type(c, 'PLEASE HOLD', w / 2, 132, { size: 134, align: 'center', color: lit ? '#fff0c4' : '#c39a55' });
  for (const side of [-1, 1]) for (const [far, r] of [[470, 15], [530, 9], [576, 6]]) form(c, (q) => q.arc(w / 2 + side * far, h / 2, r, 0, 7), lit ? '#fff0c4' : '#c39a55');
}, 1.5);
const bulbGlow = () => soft('glow of a bulb', 160, 160, (c) => { c.fillStyle = '#ffc861'; c.beginPath(); c.arc(80, 80, 26, 0, 7); c.fill(); }, 20, 2);
function roof(ctx, see, { lit, sun }) {
  const front = (angle, y, r = ROOF.r) => see([r * Math.sin(angle), y, -r * Math.cos(angle)]);
  const [, , k] = see([0, ROOF.high, 0]);
  if (![-1.45, -1.2, -0.9, -0.5, 0, 0.5, 0.9, 1.2, 1.45].some((angle) => { const [x, y] = front(angle, ROOF.low - 0.3); return x > -60 && x < W + 60 && y > -10; })) return; // too close, it is above the picture
  // the tent in two slopes
  const stripes = 18;
  const step = (2 * PI) / stripes;
  const tip = see([0, ROOF.tip, 0]);
  const [middle, out] = [(angle) => front(angle, 5.16, 1.75), (angle) => front(angle, ROOF.high, ROOF.r + 0.16)];
  for (let i = -5; i < 5; i++) {
    const [a, b] = [i * step, (i + 1) * step];
    form(ctx, flat([out(a), out((a + b) / 2), out(b), middle(b), tip, middle(a)]), i % 2 ? '#efe0c2' : VIOLET);
  }
  const shape = flat([...Array.from({ length: 21 }, (_, i) => out(mix(-5 * step, 5 * step, i / 20))), middle(5 * step), tip, middle(-5 * step)]);
  form(ctx, shape, null, sh(tip[0], out(0)[1] + 10, tip[0], tip[1] + 20, '#1d1244', 0.62), sh(out(-1.5)[0], tip[1], tip[0] - 0.6 * k, out(0)[1], '#ffe3ae', 0.8 * sun[0]), sh(out(1.5)[0], tip[1], tip[0] + 0.6 * k, out(0)[1], '#ffc98e', 0.8 * sun[1]));
  form(ctx, (c) => c.arc(tip[0], tip[1] - 0.06 * k, 0.13 * k, 0, 7), BRASS, sh(tip[0] + 0.12 * k, tip[1] + 0.1 * k, tip[0] - 0.04 * k, tip[1] - 0.1 * k, '#8f5a26', 0.8));
  // the board all round with the sign, below it scallops with bulbs
  const count = 15;
  const wide = (2 * SIGN.half) / count;
  for (let i = 0; i < count; i++) {
    const [a, b] = [-SIGN.half + i * wide, -SIGN.half + (i + 1) * wide];
    const [p, q, m] = [front(a, ROOF.low + 0.02), front(b, ROOF.low + 0.02), front((a + b) / 2, ROOF.low - 0.2)];
    form(ctx, (c) => { c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0], m[1], m[0], m[1]); c.quadraticCurveTo(q[0], m[1], q[0], q[1]); c.closePath(); }, i % 2 ? '#efe0c2' : '#7a4fa6', sh(m[0], m[1] + 4, m[0], p[1], '#3a1f55', 0.6));
  }
  const at = (u, v) => front(mix(-SIGN.half, SIGN.half, u), mix(ROOF.high, ROOF.low, v)).slice(0, 2);
  inTiles(ctx, signPicture(false), at, 44, 1, 3);
  if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit; inTiles(ctx, signPicture(true), at, 44, 1, 3); ctx.restore(); }
  for (let i = 0; i <= count; i++) {
    const [x, y, size] = front(-SIGN.half + i * wide, ROOF.low - 0.02);
    const r = 0.055 * size;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha *= 0.3 + 0.7 * lit;
    ctx.drawImage(bulbGlow(), x - 5 * r, y - 5 * r, 10 * r, 10 * r);
    ctx.restore();
    form(ctx, (c) => c.arc(x, y, r, 0, 7), mixHex('#e8b765', '#fffbe6', lit));
  }
}

// ── the music ──
const NOTES = 7;
/** A note, (x, y) = its head, size = its height. double = two of them under one beam */
export function note(ctx, x, y, size, { double = false, tilt = 0, colour = '#ffd878' } = {}) {
  scaled(ctx, x, y, size, (c) => {
    c.rotate(tilt);
    const shape = (q, more) => {
      const head = (hx) => { q.moveTo(hx + 0.19 + more, 0); q.ellipse(hx, 0, 0.17 + more, 0.12 + more, -0.38, 0, 2 * PI); };
      const stem = (hx) => q.rect(hx + 0.115 - more, -0.86 - more, 0.05 + 2 * more, 0.84 + 2 * more);
      head(-0.05);
      stem(-0.05);
      if (double) {
        head(0.5);
        stem(0.5);
        q.moveTo(0.065 - more, -0.88 - more); q.lineTo(0.665 + more, -0.98 - more); q.lineTo(0.665 + more, -0.8 + more); q.lineTo(0.065 - more, -0.7 + more); q.closePath();
      } else {
        q.moveTo(0.1 - more, -0.88 - more); q.quadraticCurveTo(0.16, -0.66, 0.36 + more, -0.6); q.quadraticCurveTo(0.44 + more, -0.44, 0.33, -0.28 + more); q.quadraticCurveTo(0.34, -0.5, 0.1 - more, -0.56 + more); q.closePath();
      }
    };
    c.fillStyle = '#1a1446';
    c.beginPath();
    shape(c, 0.035);
    c.fill();
    form(c, (q) => shape(q, 0), colour, sh(0.2, 0.2, 0.1, -0.7, '#c98a35', 0.6));
  });
}
const roofHeight = (r) => (r > 1.75 ? ROOF.high + ((ROOF.r + 0.16 - r) / (ROOF.r + 0.16 - 1.75)) * (5.16 - ROOF.high) : 5.16 + ((1.75 - r) / 1.75) * (ROOF.tip - 5.16));
/** Where note number i is: it rises out of the roof, circles over it like a plane in the holding pattern, and when the carousel stops it drops onto the roof and stays there. Returns its place, near (> 0 = in front of the tip), size and tilt */
function noteAt(i, t, p) {
  const starts = p.music - 0.3 + 0.11 * i;
  if (t < starts) return null;
  const up = s2(lin(starts, starts + 0.75, t));
  const drops = p.stop - 0.08 + 0.05 * ((3 * i) % NOTES);
  const clock = Math.min(t, drops);
  const angle = (2 * PI * i) / NOTES + 0.5 + 1.05 * (clock - p.music);
  const r = mix(1.2, 3.02 + 0.16 * Math.sin(2.4 * i), up);
  const high = mix(5.2, 5.5 - 0.46 * Math.cos(angle) + 0.1 * Math.sin(1.9 * i + 0.6) + 0.08 * Math.sin(2.6 * clock + i), up); // the circle is tilted towards us, so none of them leaves the picture
  const ground = roofHeight(r) + 0.1;
  const fall = Math.max(0, t - drops);
  const lands = Math.sqrt((2 * Math.max(0, high - ground)) / 13);
  const after = Math.max(0, fall - lands);
  const y = fall < lands ? high - 6.5 * fall * fall : ground + (after < 0.24 ? 0.2 * Math.sin((PI * after) / 0.24) : 0);
  const slid = 0.3 * s2(lin(0.2, 0.9, after));
  const side = Math.sin(angle) > 0 ? 1 : -1;
  return {
    at: [(r + slid) * Math.sin(angle), y - 0.3 * slid, -(r + slid) * Math.cos(angle)], near: Math.cos(angle), size: 0.74 * s2(lin(starts, starts + 0.35, t)),
    tilt: mix(0.16 * Math.sin(3 * clock + 2 * i), side * 1.35, s2(lin(0, 0.26, after))), double: i % 3 === 1,
  };
}
function notes(ctx, see, t, p, near) {
  for (let i = 0; i < NOTES; i++) {
    const one = noteAt(i, t, p);
    if (!one || one.size <= 0 || one.near > 0 !== near) continue;
    const [x, y, k] = see(one.at);
    note(ctx, x, y, one.size * k, one);
  }
}

// ── the whole ──
/** What you do at the end: the carousel stands still, you turn to us and get off */
function offAt(t, p) {
  const go = p.stop - 0.02;
  const lands = go + 0.52;
  return { go, off: lin(go, lands, t), squat: s2(lin(lands - 0.12, lands + 0.05, t)) * (1 - s2(lin(lands + 0.07, lands + 0.4, t))), turns: s2(lin(p.stop - 0.42, p.stop + 0.1, t)) };
}
/** How bright the bulbs are, and the sun on the left and the right side of everything */
function lightAt(t, p) {
  const day = dayAt(t, p);
  const lit = mix(0.35, 1, s2(lin(p.music - 0.12, p.music + 0.3, t)));
  const cos = Math.cos(sunAngle(day));
  return { day, lit, sun: [cos, -cos].map((side) => (0.35 + 0.65 * Math.max(0, side)) * s2(lin(0, 0.3, heightOf(day)))) };
}
/** Only the roof with the notes on it */
export function canopy(ctx, t, p, see) {
  notes(ctx, see, t, p, false);
  roof(ctx, see, lightAt(t, p));
  notes(ctx, see, t, p, true);
}
export function carouselPicture(ctx, t, p, see, { text = true } = {}) {
  const { day, lit, sun } = lightAt(t, p);
  const turn = turnedAt(t, p);
  sunbeam(ctx, see, day, hall(ctx, see, day));
  const warm = mix(0.62, 1, Math.max(s2(lin(0.75, 1, day)), 0.35 * lit));
  deck(ctx, see, warm);
  ceiling(ctx, see, warm);
  const runs = 2.6 * s2(lin(p.start - 0.62, p.start + 2.6, t)); // at first the horses go up and down although it hardly turns
  const tired = s2(lin(p.wait, p.day, t)) * (1 - s2(lin(p.day + 0.3, p.again, t)));
  const getsOff = offAt(t, p);
  const items = WAITING.map((who, i) => ({ who, i, angle: turn + (i * PI) / 3 })).map((item) => ({ ...item, z: -RING * Math.cos(item.angle) }));
  const ride = ({ who, i, angle }) => {
    const at = onRing(angle, RING, DECK.y + 0.1 * Math.sin(3 * turn + 2.6 * runs + 2.1 * i));
    const stands = onRing(angle, RING, DECK.y);
    const side = { l: mix(0.3, 0.85, sun[0]), r: mix(0.3, 0.85, sun[1]) };
    const [gx, gy, gk] = see(stands([0, 0, 0]));
    form(ctx, (c) => c.ellipse(gx, gy, mix(0.35, 0.95, Math.abs(Math.cos(angle))) * gk, 0.12 * gk, 0, 0, 7), rgba('#3a1a30', 0.5));
    const you = i === 0;
    const pose = who.look && { look: who.look, hair: who.hair, rich: who.rich, twist: you ? mix(who.twist, 1.85, getsOff.turns) : who.twist, sag: you ? 0.85 * tired : 0.7 * tired, glance: you ? mix(0.12 * Math.sin(1.7 * t), 0.75, s2(lin(getsOff.go + 0.6, getsOff.go + 1, t))) : 0.2 * Math.sin(1.1 * t + 2 * i), light: { ...side, shade: 0.75 } };
    const down = you && t > getsOff.go ? getsOff : null;
    pole(ctx, see, stands, 0, 0.95);
    if (pose && !down) rider(ctx, see, at, t, { ...pose, part: 'far' });
    horse(ctx, see, at, { saddle: who.saddle, mane: who.mane, light: { ...side, top: 0.75, deep: 0.85 } });
    pole(ctx, see, stands, SADDLE - 0.02, ROOF.low - DECK.y);
    telephone(ctx, see, stands, { used: Boolean(pose), falls: down ? t - getsOff.go : -1 });
    if (pose) rider(ctx, see, down ? stands : at, t, { ...pose, off: down?.off ?? 0, squat: down?.squat ?? 0, landing: -0.56, part: 'near' });
  };
  const ordered = items.toSorted((a, b) => b.z - a.z);
  for (const item of ordered) if (item.z > 0) ride(item);
  drum(ctx, see, turn, warm);
  for (const item of ordered) if (item.z <= 0) ride(item);
  canopy(ctx, t, p, see);
  if (text) says(ctx, t, p);
}
/** On the stone on the right: how long it took, and how long it takes */
function says(ctx, t, p) {
  if (t < p.whole - 0.2) return;
  const x = 1172;
  const faded = 1 - 0.55 * s2(lin(p.twenty - 0.3, p.twenty + 0.1, t));
  ctx.save();
  ctx.globalAlpha *= faded;
  words(ctx, t, [{ w: 'A', t: p.whole }, { w: 'WHOLE', t: p.whole + 0.04 }], x, 236, { size: 148, color: GOLD });
  words(ctx, t, [{ w: 'WORKDAY', t: p.day }], x, 384, { size: 148, color: GOLD });
  ctx.restore();
  if (t < p.twenty - 0.2) return;
  const big = 312;
  words(ctx, t, [{ w: '29', t: p.twenty }], x - 6, 690, { size: big, color: '#fff4d4' });
  words(ctx, t, [{ w: 'SECONDS', t: p.seconds }], x + widthOf(ctx, '29', { size: big }) + 22, 690, { size: 104, color: '#fff4d4' });
  words(ctx, t, [{ w: 'ONE TEST, OPTUM', t: p.twenty + 0.16 }], x + 2, 752, { size: 34, font: 'sans', weight: 700, sp: 3.4, color: '#a9e6d6' });
}
export function carousel(ctx, t, s) {
  const p = carouselPlan(s);
  carouselPicture(ctx, t, p, carouselCamera(t, p));
}

// ── the counter turns away ──
/** The woman in the slot begins to move to the right: her counter stands on the same turntable as the horses. A painted partition with a brass pole goes by, and then you come, on a horse. The blocks of stone round the slot slide apart */
export const turntable = {
  k: 'fn', lead: 0.55, dur: 1.2,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const old = insurerPlan(s);
    const p = carouselPlan(timesOf(s, '4.42', '4.45'));
    const see = insurerCamera(t, old);
    carouselPicture(ctx, t, p, carouselCamera(t, p, 170 * (1 - smooth(0.34, 0.9, u))));
    const angle = 1.34 * smooth(0, 0.66, u);
    if (angle < 1.33) counterOnRing(ctx, t, old, see, angle);
    const opens = smooth(0.42, 1, u);
    blocks(ctx, see, { away: [320 * opens, 270 * opens, 350 * opens], title: (c, k) => title(c, see, t, old, k) });
  },
};
/** The counter as a part of the carousel, seen from in front and turned by `angle` to the right */
function counterOnRing(ctx, t, old, see, angle) {
  const { x, half, low, high } = SLOT;
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  /** across = metres to the right of its middle, deep = metres towards the axis of the carousel */
  const on = (across, y, deep = 0) => see([x + (RING - deep) * sin + across * cos, y, RING - (RING - deep) * cos + across * sin]);
  const left = -half - 0.09; // so far left that the pole is still hidden when everything begins to move
  const wall = (share, y) => on(left * (1 - 0.7 * share), y, 1.9 * share).slice(0, 2);
  // the partition on its left side, painted like the rest of the carousel
  const [outer, inner] = [wall(0, 1.2), wall(1, 1.2)];
  if (inner[0] < outer[0]) {
    form(ctx, [wall(0, -0.4), wall(1, -0.4), wall(1, 2.5), wall(0, 2.5)], VIOLET, sh(outer[0], 0, inner[0], 0, '#a06cc0', 0.5), sh(0, wall(0, 1.75)[1], 0, wall(0, 1.35)[1], '#1d1244', 0.7));
    form(ctx, [wall(0.16, 0.7), wall(0.84, 0.7), wall(0.84, 1.42), wall(0.5, 1.6), wall(0.16, 1.42)], BRASS);
    form(ctx, [wall(0.23, 0.76), wall(0.77, 0.76), wall(0.77, 1.39), wall(0.5, 1.53), wall(0.23, 1.39)], '#7fa7b8', sh(...wall(0.1, 0.8), ...wall(0.9, 1.4), '#3a3f78', 0.85), sh(...wall(1, 1.6), ...wall(0.4, 1.1), '#fff0cc', 0.6));
  }
  // the booth round the pane, it comes into view when the counter turns
  const board = (x0, x1, y0, y1) => form(ctx, [on(x0, y0), on(x1, y0), on(x1, y1), on(x0, y1)].map(([px, py]) => [px, py]), '#3a2160');
  board(left, half + 0.4, low - 0.7, low + 0.03);
  board(left, half + 0.4, high - 0.03, high + 0.7);
  board(left, 0.01 - half, low - 0.7, high + 0.7);
  const [bx, by, bw, bh] = slab(see, x - half, low, x + half, high);
  const [w, h] = [Math.ceil(bw), Math.ceil(bh)];
  const picture = snapshot('the counter', (c) => { c.translate(-bx, -by); inTheSlot(c, t, old, see); }, 1540, 560);
  const at = (u, v) => on(-half + ((u * 1540) / w) * 2 * half, high - ((v * 560) / h) * (high - low)).slice(0, 2);
  inTiles(ctx, picture, at, 22, 3, 2);
  form(ctx, [on(-half, low), on(half, low), on(half, high), on(-half, high)].map(([px, py]) => [px, py]), rgba('#0a0722', 0.55 * s2(angle / 1.2)));
  // its brass pole
  const [foot, top] = [on(left, -0.4), on(left, 2.5)];
  const wide = 0.034 * foot[2];
  form(ctx, (c) => c.rect(top[0] - wide, top[1], 2 * wide, foot[1] - top[1]), '#c98f3c', sh(top[0] - wide, 0, top[0] - 0.1 * wide, 0, '#ffe9ae', 0.95), sh(top[0] + wide, 0, top[0], 0, '#6b3f1c', 0.9));
}
