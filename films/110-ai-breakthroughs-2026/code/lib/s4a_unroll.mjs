// Place three, rows 4.03 and 4.04. The roll from its end, a black spiral as large as a millstone. Three tools come, and three times a turn breaks off and lies in a dish as flakes: 1, 2, 3.
// What is left stays closed, on cotton. The line goes in, and we go with it: a black lane between two walls that turns further and further inwards, and where the line has been the letters stand in gold, high as houses.
import { art, blob, circlePts, clamp, dress, form, glide, halo, limb, lin, memo, mix, mixHex, orb, prng, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { ALPHABET, greek, windings } from './coal.mjs';
import { line, lit } from './line.mjs';
import { GOLD, LINE } from './look.mjs';
import { ALL, arm, box, contact, H, sheet, way } from './s4a_parts.mjs';

const R = [430, 338, 252, 172]; // how large it is before the first, the second, the third try, and after them
const FLOOR = 905;
export const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  const a = s.r('4.03');
  return { a, hits: [a + 0.78, a + 2.05, w('destroyed', '4.03')], part: w('part', '4.03'), next: s.r('4.04'), closed: w('closed', '4.04'), software: w('software', '4.04'), end: w('from end', '4.04'), out: s.r('4.05') };
};

const room = () => art('4a slate room', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  form(c, box(-100, -100, W + 200, 800), '#27423f', orb(260, 60, 1000, '#9cc4ac', 0.75), sh(W + 100, 0, 700, 300, '#0f1d22', 0.8));
  for (let i = 0; i < 7; i++) form(c, box(-100, 60 + i * 92, W + 200, 5), rgba('#14282a', 0.5)); // panelling
  // a tall cupboard full of drawers at the back
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const [x, y] = [1180 + i * 128, 34 + j * 112]; form(c, box(x, y, 120, 104), '#1d3435', sh(x, y, x + 100, y + 60, '#6c9a88', 0.45), sh(0, y + 110, 0, y + 50, '#0d1a1e', 0.7)); form(c, circlePts(x + 60, y + 54, 8, 14), '#b59a6a', orb(x + 57, y + 50, 7, '#fff0c4', 0.8)); }
  // the skylight and the beam that comes out of it
  form(c, [[60, -100], [470, -100], [520, 96], [16, 96]], '#dff0dc', sh(0, 100, 0, -60, '#a9d0c0', 0.6));
  form(c, [[258, -100], [276, -100], [280, 96], [256, 96]], '#33524c');
  // the table runs away from us
  form(c, [[-100, 610], [W + 100, 610], [W + 100, H + 100], [-100, H + 100]], '#3d5b52', orb(420, 700, 900, '#b6d2b4', 0.6), sh(0, H + 100, 0, 820, '#122224', 0.8));
  form(c, box(-100, 604, W + 200, 9), '#a8c6ae');
  const random = prng(8);
  for (let i = 0; i < 60; i++) { const v = random() ** 1.6; const y = 618 + 480 * v; const x = random() * W; form(c, box(x, y, 90 + 400 * v * random(), 1.4 + 2.6 * v), rgba(i % 3 ? '#213c39' : '#9fbea6', 0.4)); }
}, 1);
/** The end of the whole roll once, large, the light from the upper left */
const spiral = (k) => art(`4a spiral ${k}`, 2 * (R[0] + 20) * k, 2 * (R[0] + 20) * k, (c) => {
  c.scale(k, k);
  c.translate(R[0] + 20, R[0] + 20);
  form(c, circlePts(0, 0, R[0] - 2, 90), '#0b080c');
  windings(c, (round, share) => { const wob = 1 + 0.02 * Math.sin(round * 6.283 * 3 + share * 9) + 0.012 * Math.sin(round * 6.283 * 7); return [Math.cos(round * 6.2832) * share * R[0] * wob, Math.sin(round * 6.2832) * share * R[0] * wob]; }, { turns: 14, core: 0.04, width: 17, light: [-0.72, -0.7], colour: '#dcefdc', power: 0.72, perTurn: 110, letters: 0 });
}, 1);
const ragged = (r, seed, n = 90) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; const q = r * (1 + 0.012 * Math.sin(i * 1.7 + seed) + 0.01 * Math.sin(i * 4.1 + seed * 2)); return [Math.cos(a) * q, Math.sin(a) * q]; });
/** The end of the roll with radius r, middle at 0, 0 */
function face(c, r, seed, { fine = 1, rim = '#cfe6d2' } = {}) {
  const edge = ragged(r, seed);
  c.save();
  c.beginPath();
  edge.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  c.drawImage(spiral(fine), -R[0] - 20, -R[0] - 20, 2 * R[0] + 40, 2 * R[0] + 40);
  c.restore();
  form(c, (q) => { edge.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.closePath(); edge.toReversed().forEach(([x, y], i) => { const [u, v] = [x * 0.965, y * 0.965]; if (i) q.lineTo(u, v); else q.moveTo(u, v); }); q.closePath(); }, '#17121a', sh(-r, -r, r * 0.1, r * 0.1, rim, 0.8));
}
const sizeAt = (t, m) => m.hits.reduce((r, hit, i) => mix(r, R[i + 1], s2(lin(hit + 0.02, hit + 0.16, t))), R[0]);
export const coreAt = (t, m) => { const r = sizeAt(t, m); return { x: 900, y: FLOOR - r + (t > m.hits[0] ? 0 : 0), r }; };

const CARE = memo('4a care', () => dress(['#24443f', '#cfe9cf', '#0d2022'], 'light', { hair: '#222222' }));
const GLOVE = memo('4a glove', () => ({ ...CARE, skin: ['#dfe6e0', '#ffffff', '#8aa39c'] }));
const TOOLS = {
  knife: (c) => { form(c, [[-120, -11], [30, -11], [36, 0], [30, 11], [-120, 11]], '#5a3a2c', sh(0, -14, 0, 10, '#e0b48a', 0.6)); form(c, (q) => blob(q, [[34, -9, 1], [150, -7], [186, 8, 1], [120, 12], [34, 9, 1]]), '#b9c9c8', sh(0, -12, 0, 10, '#ffffff', 0.9), sh(0, 16, 0, 2, '#4d6468', 0.6)); },
  tweezers: (c) => { for (const side of [-1, 1]) form(c, limb([[-110, 0], [30, side * 15], [150, side * 10], [188, side * 2]], [8, 7, 5, 2.5]), side < 0 ? '#c2d0ce' : '#8fa5a6', sh(0, -20, 0, 10, '#ffffff', 0.7)); },
  hook: (c) => { form(c, limb([[-110, 0], [20, 0]], [10, 10]), '#6d4a33', sh(0, -12, 0, 8, '#e8c094', 0.7)); form(c, limb([[20, 0], [150, 0], [186, -6], [196, -26], [180, -38]], [5, 4.4, 4, 3.4, 2]), '#c9d6d4', sh(0, -12, 0, 6, '#ffffff', 0.8)); },
};
/** A gloved hand with a tool. tip = where it touches, angle = which way the tool points, u = 0 out of the picture … 1 there */
function handWith(ctx, tool, tip, angle, u, { size = 2.5, bend = 1 } = {}) {
  if (u <= 0) return;
  const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
  const away = (1 - u) * 900;
  const [x, y] = [tip[0] - dx * (188 * size + away), tip[1] - dy * (188 * size + away)];
  const wrist = angle + bend * 0.35;
  scaled(ctx, x, y, size, (c) => {
    arm(c, CARE, [-Math.cos(wrist) * 292, -Math.sin(wrist) * 292], [0, 0], { bend, rim: -1, turn: angle, lit: 0.8, cuff: 34, handLook: GLOVE, held: (q, [px, py]) => { q.save(); q.translate(px, py); q.rotate(angle); TOOLS[tool](q); q.restore(); } });
  });
}
const DISH = [[262, 846], [1452, 846], [1716, 846]]; // where the first, the second and the third lot of flakes ends up
function dish(ctx, i, full, shown) {
  const [x, y] = DISH[i];
  contact(ctx, x + 40, y + 34, 170, '#0c1a1c', 0.6);
  form(ctx, (c) => blob(c, [[x - 116, y - 30, 1], [x - 100, y + 22], [x - 50, y + 40, 1], [x + 50, y + 40, 1], [x + 100, y + 22], [x + 116, y - 30, 1]]), '#54786f', sh(x - 116, 0, x + 20, 0, '#dff5e4', 0.6), sh(x + 120, 0, x + 30, 0, '#183034', 0.6));
  if (full > 0) {
    const random = prng(40 + i);
    for (let n = 0; n < 40 * full; n++) { const a = random() * 2 - 1; const high = (1 - a * a) * 46 * full * random(); const r = 6 + 11 * random(); form(ctx, circlePts(x + a * 92, y - 30 - high, r, 6, random() * 3).map(([px, py]) => [px, y - 30 - high + (py - y + 30 + high) * 0.6]), '#141017', orb(x + a * 92 - 5, y - 38 - high, r, '#dcefdc', 0.55)); }
  }
  form(ctx, (c) => c.ellipse(x, y - 30, 116, 15, 0, 0, 7), rgba('#dff5e4', 0.16));
  form(ctx, (c) => { c.ellipse(x, y - 30, 116, 15, 0, 0, 7); c.ellipse(x, y - 30, 110, 11, 0, 7, 0, true); }, '#cfe8d8');
  if (shown > 0) { // its number on a card behind it
    ctx.save();
    ctx.globalAlpha *= shown;
    ctx.translate(x, y - 66 + 40 * (1 - shown));
    ctx.rotate(0.03 * (i - 1));
    ctx.globalCompositeOperation = 'source-over';
    form(ctx, box(-54, -128, 108, 132), '#f2ecd8', sh(60, 10, -30, -60, '#9fb7a6', 0.6));
    type(ctx, String(i + 1), 0, -24, { size: 124, align: 'center', color: '#1c3331' });
    ctx.restore();
  }
}
/** What broke off at try i: pieces of the outer turns that fall and burst into flakes */
function broken(ctx, i, t, m) {
  const q = t - m.hits[i];
  if (q < 0 || q > 1.1) return;
  const [x, y] = [900, FLOOR - R[i]];
  const goal = DISH[i];
  const side = i === 0 ? Math.PI : 0;
  for (let n = 0; n < 5; n++) {
    const a0 = side - 1.15 + n * 0.46;
    const [r0, r1] = [R[i + 1] * 1.01, R[i]];
    const mid = (r0 + r1) / 2;
    const start = [x + Math.cos(a0 + 0.23) * mid, y + Math.sin(a0 + 0.23) * mid];
    const late = 0.05 * n;
    const v = clamp((q - late) / 0.62);
    if (v >= 1) continue;
    const [px, py] = [mix(start[0], goal[0] + (n - 2) * 34, v ** 0.8), mix(start[1], goal[1] - 36, v ** 2.1) - 90 * v * (1 - v)];
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(v * (n - 2) * 1.2);
    ctx.scale(1 - 0.45 * v, 1 - 0.45 * v);
    ctx.translate(-start[0] + x, -start[1] + y);
    ctx.beginPath();
    for (let j = 0; j <= 8; j++) { const a = a0 + (j / 8) * 0.44; ctx.lineTo(Math.cos(a) * r1 * (1 + 0.008 * Math.sin(j * 3)), Math.sin(a) * r1); }
    for (let j = 8; j >= 0; j--) { const a = a0 + (j / 8) * 0.44; ctx.lineTo(Math.cos(a) * r0 * (1 + 0.02 * Math.sin(j * 5 + n)), Math.sin(a) * r0); }
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(spiral(1), -R[0] - 20, -R[0] - 20, 2 * R[0] + 40, 2 * R[0] + 40);
    ctx.restore();
  }
  const random = prng(90 + i);
  for (let n = 0; n < 60; n++) { // flakes trickle behind them
    const [a, late, r, w] = [side + (random() - 0.5) * 2.6, random() * 0.45, 3 + 8 * random(), random() - 0.5];
    const v = (q - late) / 0.6;
    if (v < 0 || v > 1) continue;
    const from = [x + Math.cos(a) * R[i], y + Math.sin(a) * R[i]];
    const [px, py] = [mix(from[0], goal[0] + w * 170, v ** 0.9), mix(from[1], goal[1] - 30, v * v)];
    form(ctx, circlePts(px, py, r, 5, v * 8 + n), '#151118', orb(px - r * 0.4, py - r * 0.4, r, '#dcefdc', 0.6));
  }
}
/** Rows 4.03 and the first half of 4.04. bare = without the roll */
function table(ctx, t, m, { bare = false } = {}) {
  ctx.drawImage(room(), -100, -100, W + 200, H + 200);
  form(ctx, [[60, 90], [500, 90], [1420, 910], [500, 910]], rgba('#d9f0d6', 0.09));
  const { x, y, r } = coreAt(t, m);
  // its round shadow lies across the table to the right
  form(ctx, (c) => c.ellipse(x + r * 0.95, FLOOR - 6, r * 1.35, r * 0.17, -0.05, 0, 7), rgba('#0c1a1c', 0.55));
  contact(ctx, x + 20, FLOOR + 2, r * 0.8, '#070f11', 0.8);
  const cotton = s2(lin(m.next + 0.05, m.next + 0.6, t));
  DISH.forEach((_, i) => dish(ctx, i, s2(lin(m.hits[i] + 0.35, m.hits[i] + 0.95, t)), s2(lin(m.hits[i] + 0.12, m.hits[i] + 0.4, t))));
  if (cotton > 0) wool(ctx, x - 1500 * (1 - cotton), FLOOR, 0);
  if (!bare) {
    const hit = m.hits.findIndex((h) => t > h - 0.3 && t < h + 0.3);
    const shake = hit >= 0 ? 7 * Math.sin(t * 60) * (1 - lin(0, 0.3, Math.abs(t - m.hits[hit]))) : 0;
    scaled(ctx, x + shake, y - 16 * cotton, 1, (c) => face(c, r, Math.round(r) === R[0] ? 0 : m.hits.filter((h) => t > h).length), 0.02 * Math.sin(t) + shake * 0.002);
  }
  if (cotton > 0) wool(ctx, x - 1500 * (1 - cotton), FLOOR, 1);
  m.hits.forEach((_, i) => broken(ctx, i, t, m));
  // the tools, one after the other
  const at = (i, angle, deep) => [x + Math.cos(angle) * (R[i] - deep), FLOOR - R[i] + Math.sin(angle) * (R[i] - deep)];
  const ways = [['knife', -2.5, 0.62, 1], ['tweezers', -0.62, 2.55, -1], ['hook', -0.95, 2.2, -1]];
  ways.forEach(([tool, spot, angle, bend], i) => {
    const h = m.hits[i];
    const u = s2(lin(h - 0.62, h - 0.2, t)) * (1 - s2(lin(h + 0.22, h + 0.72, t)));
    const pry = s2(lin(h - 0.18, h + 0.02, t));
    const tip = at(i, spot, 6 + 50 * lin(h - 0.24, h - 0.1, t));
    handWith(ctx, tool, tip, angle + bend * -0.32 * pry, u, { bend });
  });
}
/** A bed of cotton, back half first */
function wool(ctx, x, y, front) {
  const random = prng(front ? 71 : 70);
  const puffs = Array.from({ length: 46 }, () => [random(), random(), random()]);
  const mound = Array.from({ length: 31 }, (_, i) => { const a = -1 + i / 15; return [x + a * 410, y + (front ? 26 : -16) - 34 * (1 - a * a) ** 0.6 - 9 * Math.sin(i * 1.9) - (front ? 0 : 22 * a * a)]; });
  form(ctx, (q) => blob(q, [...mound.filter((_, i) => i % 3 === 0), [x + 440, y + 44], [x + 300, y + 66], [x, y + 74], [x - 300, y + 66], [x - 440, y + 44]]), '#e6efe7', sh(x + 420, 0, x - 60, 0, '#8aa6a0', 0.7), sh(0, y + 80, 0, y + 10, '#7d9a96', 0.7));
  for (const [a, b, c] of puffs.sort((p, q) => p[1] - q[1])) { // soft tufts, only their upper edge catches the light
    const px = x + (a - 0.5) * 790;
    const [py, r] = [y + (front ? 34 : -14) + 24 * b - 16 * (1 - (2 * a - 1) ** 2), 20 + 34 * c];
    form(ctx, (q) => blob(q, [[px - r * 1.4, py + 8], [px - r * 0.8, py - r * 0.6], [px, py - r * 0.8], [px + r * 0.9, py - r * 0.5], [px + r * 1.5, py + 8], [px, py + r * 0.5]]), null, sh(px - r * 0.4, py - r, px + r * 0.2, py + r * 0.5, '#ffffff', 0.95), sh(px + r, py + r * 0.8, px, py - r * 0.2, '#9db6b0', 0.35));
  }
}
export function unroll(ctx, t, s, { bare = false } = {}) {
  const m = when(s);
  const [z, low] = glide(t, [[m.a - 0.4, [1, 0]], [m.hits[0] + 0.1, [1, 0]], [m.hits[1] + 0.3, [1.06, 0.6]], [m.part, [1.12, 1]], [m.next + 0.2, [1.16, 1]], [m.closed + 0.7, [1.75, 1]], [m.software - 0.15, [1.95, 1]]]);
  const { x, y } = coreAt(t, m);
  const toward = s2(lin(m.next, m.closed + 0.7, t));
  // the line runs into the rim on the left and round one turn, then we go in after it
  const dive = lin(m.software + 0.12, m.software + 0.62, t);
  const gap = [x - R[3] * 0.8, y + 12];
  const deep = dive ** 2.2;
  const zoom = z * Math.exp(deep * Math.log(46));
  const focus = [mix(mix(mix(900, 985, low), x, toward), gap[0], s2(dive * 2)), mix(mix(mix(560, 690, low), y, toward), gap[1], s2(dive * 2))];
  const stand = [mix(mix(mix(900, 960, low), 960, toward), 960, dive), mix(mix(560, 540, Math.max(low, toward)), 540, dive)];
  if (dive < 1) {
    ctx.save();
    ctx.translate(...stand);
    ctx.scale(zoom, zoom);
    ctx.translate(-focus[0], -focus[1]);
    table(ctx, t, m, { bare });
    const run = lin(m.software - 0.05, m.software + 0.3, t);
    if (run > 0) {
      const from = [x - 900, y - 14];
      const path = [from, [x - R[3], y - 14], ...Array.from({ length: 30 }, (_, i) => { const a = Math.PI - (i / 29) * 4.4; const r = R[3] * (0.88 - 0.1 * (i / 29)); return [x + Math.cos(a) * r, y - 14 + Math.sin(a) * r]; })];
      line(ctx, path, { t, w: 4 / Math.max(1, zoom / 3), to: run });
    }
    ctx.restore();
  }
  const open = lin(0.62, 1, dive); // the gap between two sheets grows as wide as the picture, and the lane is in it
  if (open > 0) {
    ctx.save();
    ctx.beginPath();
    const half = (W / 2 + 160) * open ** 1.7;
    ctx.moveTo(W / 2 - half * 0.72, -90);
    ctx.quadraticCurveTo(W / 2 - half * 1.25, H / 2, W / 2 - half * 0.8, H + 90);
    ctx.lineTo(W / 2 + half * 1.3, H + 90);
    ctx.quadraticCurveTo(W / 2 + half * 0.75, H / 2, W / 2 + half * 1.3, -90);
    if (open < 1) ctx.clip();
    lane(ctx, t, m);
    ctx.restore();
  }
}
export const rollTarget = (t, s) => { const m = when(s); const { x, y, r } = coreAt(t, m); return { x, y: y - 6, r, draw: (c) => scaled(c, x, y, 1, (q) => face(q, r, 0)) }; };

// ── the lane inside the roll ──
const WALL = { half: 2.1, high: 15, eye: 1.7, f: 880 };
/** Where the lane is at arc length d ahead of the camera, relative to it: [x, z, direction] */
function bend(start, ahead, step = 0.5) {
  const list = [];
  let [x, z, a] = [0, 0, 0.0];
  const curve = (q) => 0.024 + 0.0011 * q; // tighter and tighter
  for (let d = 0; d <= ahead; d += step) { list.push([x, z, a, d]); a += curve(start + d) * step * Math.min(1, d / 5 + 0.25); x += Math.sin(a) * step; z += Math.cos(a) * step; }
  return list;
}
export function lane(ctx, t, m) {
  const from = m.software + 0.62;
  const gone = glide(t, [[from - 0.2, 0], [from + 0.8, 2.2], [m.end + 0.5, 4.6], [m.out + 0.6, 8]]); // metres walked. No faster: gold and black in turn at the edge of the picture would flash
  const head = glide(t, [[from - 0.15, 3], [from + 0.5, 12], [m.end, 34], [m.end + 0.55, 62], [m.out, 90]]); // how far the line has read
  const path = bend(gone, 58);
  const put = (x, y, z) => [W / 2 + (x * WALL.f) / z, H * 0.62 + ((WALL.eye - y) * WALL.f) / z, WALL.f / z];
  const spot = (d) => { const i = clamp(d / 0.5, 0, path.length - 1.001); const [p, q] = [path[Math.floor(i)], path[Math.floor(i) + 1]]; return p.map((v, j) => mix(v, q[j], i % 1)); };
  const edge = (d, side, y) => { const [x, z, a] = spot(d); const zz = z - Math.sin(a) * side * WALL.half; return zz > 0.25 ? put(x + Math.cos(a) * side * WALL.half, y, zz) : null; };
  form(ctx, ALL, '#0a080d');
  const near = (d) => clamp(1 - d / 52);
  const isLit = (d) => s2(lin(0, 3.5, head - gone - d + 1.5));
  const LONG = 3.1; // metres from one letter to the next
  const letter = (n, side, row) => {
    const d = n * LONG - gone + (side > 0 ? 1.2 : 0);
    if (d < 1.1 || d > 52) return;
    const [y0, y1] = [0.9 + row * 6.1, 6 + row * 6.1];
    const [p, q, o, r] = [edge(d, side, y1), edge(d + 2.3, side, y1), edge(d, side, y0), edge(d + 2.3, side, y0)];
    if (!p || !q || !o || !r || Math.max(p[0], q[0]) < -200 || Math.min(p[0], q[0]) > W + 200) return;
    const across = [((q[0] - p[0]) + (r[0] - o[0])) / 2, ((q[1] - p[1]) + (r[1] - o[1])) / 2];
    if (side * across[0] > 0) return; // the wall has turned away from us
    const [midTop, midLow] = [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [(o[0] + r[0]) / 2, (o[1] + r[1]) / 2]];
    const u = Math.round(isLit(d) * 40) / 40;
    ctx.save(); // it lies on the wall: across along the wall, down along the height
    ctx.transform((-side * across[0]) / 78, (-side * across[1]) / 78, (midLow[0] - midTop[0]) / 100, (midLow[1] - midTop[1]) / 100, (midTop[0] + midLow[0]) / 2, (midTop[1] + midLow[1]) / 2);
    greek(ctx, ALPHABET[Math.abs(n * 7 + side * 5 + row * 11) % ALPHABET.length], 0, 0, 100, { colour: mixHex('#3a2a30', GOLD.base, u), core: mixHex('#46343a', GOLD.core, u), weight: 0.13, glow: Math.round(60 * lin(0.3, 1, u) * lin(24, 17, d) * lin(2.4, 6, d)) / 100 }); // close to us it shines on half the picture, so the light goes before the letter does
    ctx.restore();
  };
  // from the far end towards us: a piece of floor, a piece of each wall, and the letters that begin there
  for (let k = Math.floor((gone + 56) / 0.5); k * 0.5 >= gone + 0.3; k--) {
    const [d, e] = [k * 0.5 - gone, (k + 1) * 0.5 - gone];
    const shine = isLit(d);
    const quad = (points) => { if (points.every(Boolean)) return points.map(([x, y]) => [x, y]); return null; };
    const floor = quad([edge(d, -1, 0), edge(d, 1, 0), edge(e, 1, 0), edge(e, -1, 0)]);
    if (floor) form(ctx, floor, mixHex(mixHex('#0d0a10', '#2a1c1c', near(d)), GOLD.deep, Math.round(shine * 0.5 * 60) / 60));
    for (const side of [1, -1]) {
      const wall = quad([edge(d, side, 0), edge(d, side, WALL.high), edge(e, side, WALL.high), edge(e, side, 0)]);
      if (!wall) continue;
      const wave = 0.5 + 0.5 * Math.sin(k * 0.95 + side + 0.7 * Math.sin(k * 0.31));
      form(ctx, wall, mixHex(mixHex('#0e0b11', '#33262c', near(d) * (0.7 + 0.3 * wave)), '#a5722a', Math.round(shine * (0.17 + 0.12 * wave) * 90) / 90));
      const n = Math.ceil((k * 0.5 - (side > 0 ? 1.2 : 0)) / LONG);
      const starts = n * LONG + (side > 0 ? 1.2 : 0);
      if (starts >= k * 0.5 && starts < (k + 1) * 0.5) for (const row of [1, 0]) letter(n, side, row);
    }
  }
  // the line in the middle of the lane, always ahead
  const ahead = Math.min(54, head - gone);
  let corner = W + 400; // behind the bend of the right wall it cannot be seen
  const points = [];
  for (let i = 0; i < 90; i++) {
    const d = mix(0.75, ahead, (i / 89) ** 2);
    const [x, z] = spot(d);
    corner = Math.min(corner, edge(d, 1, 1)?.[0] ?? corner);
    const p = put(x, 1.0, z).slice(0, 2);
    if (p[0] > corner - 2) break;
    points.push(p);
  }
  const [hx, hy] = points.at(-1);
  line(ctx, points, { t, w: 5 });
  const seen = lin(0, 170, corner - hx); // its light goes out bit by bit on the way behind the bend
  if (seen > 0) { halo(ctx, hx, hy, 300, LINE.base, 0.8 * seen); halo(ctx, hx, hy, 90, LINE.light, 0.8 * seen); }
  const done = s2(lin(m.end + 0.3, m.end + 0.85, t));
  if (done > 0) { const [x, z] = path.at(-8); const [px, py] = put(x, 5, z); halo(ctx, px, py, 900, GOLD.light, 0.6 * done); }
  halo(ctx, W / 2, H + 60, 900, '#060509', 0.5, { flat: 0.3, op: 'source-over' });
}
/** Into 4.05: the walls of the lane come apart into upright strips, and every strip turns round and is the back of a book */
export const intoBooks = way(0.35, 0.95, (ctx, u, { before, after }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const n = 14;
  const wide = (W + 120) / n;
  const strip = (i, share, draw) => {
    const mid = -60 + (i + 0.5) * wide;
    ctx.save();
    ctx.beginPath();
    ctx.rect(mid - (wide / 2) * share, -90, wide * share + 0.6, H + 180);
    ctx.clip();
    ctx.translate(mid, 0);
    ctx.scale(Math.max(0.02, share), 1);
    ctx.translate(-mid, 0);
    draw(ctx);
    ctx.restore();
  };
  form(ctx, ALL, '#120d12');
  const olds = [];
  const news = [];
  for (let i = 0; i < n; i++) {
    const v = lin(0.42 * Math.abs((i + 0.5) / n - 0.5) * 2, 0.42 * Math.abs((i + 0.5) / n - 0.5) * 2 + 0.56, 1 - u);
    if (v > 0.5) olds.push([i, Math.sin((v - 0.5) * Math.PI)]);
    else news.push([i, Math.sin((0.5 - v) * Math.PI)]);
  }
  const a = olds.length ? sheet(0, before) : null;
  const b = news.length ? sheet(1, after) : null;
  for (const [i, share] of olds) strip(i, share, (c) => c.drawImage(a, 0, 0));
  for (const [i, share] of news) strip(i, share, (c) => c.drawImage(b, 0, 0));
  return null;
});
