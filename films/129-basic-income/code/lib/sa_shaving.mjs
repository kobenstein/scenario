// S.20: a carpenter pushes her plane over a board, and the shaving that comes out of it rises and breaks over her like a wave.
import { art, canvas, form, kf, lin, mix, mixHex, personS, plate, rgba, s2, sh, STRIDE } from '../../../../bausatz/index.mjs';
import { glow, ground } from './s7_parts.mjs';
import { beam, motes, rect, RUST, RUST_STOPS } from './sa_parts.mjs';
import { WHO } from './signs.mjs';
import { filmed, sleeveArm, track } from './s4_parts.mjs';

const WIDE = 2700;
const HIGH = 1500;
const BOARD = 1090; // upper edge of the board, on its near side
const DEEP = [150, -92]; // from the near edge of the board to its far edge
const roomArt = () => art('129j workshop', WIDE, HIGH, (c) => {
  c.drawImage(ground('j workshop', WIDE, HIGH, [[1900, 520, 640, 1.3, 0.72], [700, 700, 480, 1.4, 0.16]], { stops: RUST_STOPS, low: 0.12, seed: 951 }), 0, 0);
  form(c, rect(1500, 150, 840, 720), '#f0b868', sh(2340, 100, 1600, 860, '#fff3d0', 0.95)); // the window, the sun stands low in it
  for (const [x, w, h] of [[1500, 150, 90], [1640, 120, 130], [1750, 190, 80], [1930, 110, 150], [2030, 170, 96], [2190, 150, 120]]) form(c, [[x, 870], [x, 870 - h], [x + w / 2, 870 - h - 44], [x + w, 870 - h], [x + w, 870]], '#b8783f', sh(x + w, 0, x, 0, '#f0c078', 0.6)); // the roofs across the street
  for (const x of [1488, 1772, 2056, 2330]) form(c, rect(x, 140, 22, 740), '#2b1a26', sh(x + 26, 0, x + 6, 0, '#f0bf78', 0.7));
  for (const y of [138, 380, 620, 866]) form(c, rect(1480, y, 880, 18), '#2b1a26', sh(0, y - 4, 0, y + 12, '#f0bf78', 0.6));
  for (const [x, h, w] of [[120, 900, 74], [210, 960, 60], [286, 840, 90], [400, 930, 54]]) form(c, [[x, 1100 - h], [x + w, 1100 - h + 12], [x + w + 30, 1200], [x + 24, 1200]], '#6d4030', sh(x + w + 30, 0, x + 10, 0, '#d9924c', 0.6)); // boards lean on the wall
  form(c, rect(640, 300, 640, 16), '#6d4030', sh(0, 296, 0, 312, '#d9924c', 0.7));
  form(c, (q) => { q.moveTo(700, 330); q.lineTo(1010, 352); q.lineTo(1010, 384); q.lineTo(700, 424); q.closePath(); }, '#4a3a40', sh(1010, 330, 760, 420, '#c9a080', 0.6)); // saw, square, mallet
  form(c, [[640, 326], [704, 326], [704, 430], [640, 412]], '#5f3828', sh(710, 0, 650, 0, '#d9924c', 0.6));
  form(c, [[1080, 316], [1098, 316], [1098, 470], [1210, 470], [1210, 488], [1080, 488]], '#4a3a40', sh(1210, 316, 1080, 480, '#c9a080', 0.6));
}, 1);
const benchArt = () => art('129j bench', WIDE, 460, (c) => {
  const top = 110;
  form(c, [[-20, top], [WIDE, top], [WIDE, top + DEEP[1]], [-20, top + DEEP[1]]], '#c98a4c', sh(2100, 0, 900, 110, '#ffe6b0', 0.9), sh(0, 0, 700, 60, '#7a4a30', 0.6));
  for (let i = 0; i < 9; i++) { c.strokeStyle = rgba('#7a4a30', 0.45); c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= WIDE; x += 60) c.lineTo(x, top - 8 - i * 9.6 + 3 * Math.sin(x * 0.004 + i * 1.3)); c.stroke(); }
  form(c, rect(-20, top, WIDE + 40, 54), '#a8683a', sh(0, top - 4, 0, top + 34, '#ffd9a0', 0.75));
  form(c, rect(-20, top + 54, WIDE + 40, 300), '#3a2228', sh(1900, top + 40, 1700, top + 260, '#8a5230', 0.45));
}, 1);
const planeArt = () => art('129j plane', 380, 230, (c) => {
  form(c, (q) => { q.moveTo(20, 210); q.lineTo(20, 140); q.quadraticCurveTo(180, 118, 350, 140); q.lineTo(364, 210); q.closePath(); }, '#7d4a30', sh(370, 110, 200, 210, '#ffd9a0', 0.85), sh(0, 220, 120, 160, '#3a2028', 0.7));
  form(c, [[196, 146], [226, 40], [250, 46], [226, 150]], '#8f8a90', sh(260, 0, 210, 0, '#fff0d8', 0.9)); // the iron
  form(c, (q) => { q.moveTo(70, 146); q.quadraticCurveTo(38, 80, 62, 48); q.quadraticCurveTo(100, 40, 104, 74); q.quadraticCurveTo(92, 110, 122, 146); q.closePath(); }, '#5f3426', sh(120, 40, 60, 120, '#f0bf78', 0.7));
  form(c, (q) => { q.moveTo(300, 146); q.quadraticCurveTo(292, 112, 304, 104); q.arc(318, 92, 22, 2.4, 0.8); q.quadraticCurveTo(330, 116, 336, 146); q.closePath(); }, '#5f3426', sh(344, 70, 300, 120, '#f0bf78', 0.8));
}, 1);

// ── the shaving ──
/** Its side view, from the plane to its curled end: points [x, y], measured from the mouth of the plane. long = its length, turns = how often it is rolled up at the end */
function curl(long, turns, sway) {
  const count = 170;
  const points = [[0, 0]];
  for (let i = 1; i <= count; i++) {
    const v = i / count;
    const heading = -1.95 + sway * v + turns * 2 * Math.PI * v ** 1.75;
    const [x, y] = points.at(-1);
    points.push([x + (Math.cos(heading) * long) / count, y + (Math.sin(heading) * long) / count]);
  }
  return points;
}
const sizeAt = (t, s) => kf(t, [[s.a - 0.7, 300], [s.w('found') + 0.1, 700], [s.w('liked') + 0.2, 1150], [s.w('wood') + 0.15, 2300], [s.w('carpenter') + 0.25, 3900], [s.b + 0.5, 4300]]);
const turnsAt = (long) => 0.75 + 1.05 * lin(200, 3000, long);
const grainArt = () => art('129j wood grain', 960, 540, (c) => c.drawImage(plate(960, 540, (x, y) => 0.5 + 0.2 * Math.sin(y * 0.03) + 0.1 * Math.sin(x * 0.011 + y * 0.02), [[0, '#7a4428'], [0.5, '#e0a35a'], [1, '#fff0c4']], { grain: 0.5, seed: 953 }), 0, 0), 1);
let sheetOf = null;
/** The ribbon: its side view pulled out along the depth of the board. What lies further along `deep` lies nearer to us and is painted later */
function ribbon(ctx, [ox, oy], long, t) {
  const points = curl(long, turnsAt(long), 0.05 * Math.sin(t * 1.3));
  const wide = mix(1, 2.9, lin(300, 3900, long)); // the wave grows broader the higher it stands
  const at = (v) => { const k = mix(1, wide, s2(lin(0, 0.32, v))); return [DEEP[0] * k, DEEP[1] * k]; };
  const deep = DEEP;
  const quads = points.slice(1).map(([x, y], i) => { const [px, py] = points[i]; const v = (i + 1) / points.length; const run = Math.hypot(x - px, y - py); return { a: [px, py], b: [x, y], v, side: ((x - px) * deep[1] - (y - py) * deep[0]) / (run * Math.hypot(...deep)), key: (px + x) * deep[0] + (py + y) * deep[1], up: (y - py) / run }; });
  quads.sort((a, b) => a.key - b.key);
  const { width, height } = ctx.canvas;
  sheetOf ??= canvas(width, height);
  const [picture, c] = sheetOf;
  if (picture.width !== width || picture.height !== height) Object.assign(picture, { width, height });
  c.reset();
  c.setTransform(ctx.getTransform());
  c.translate(ox, oy);
  for (const { a, b, side, up, v } of quads) {
    const [far, next] = [at(v - 1 / points.length), at(v)];
    const inner = side < 0; // the hollow of the wave, the sun shines through it
    const bright = inner ? 0.5 + 0.5 * Math.abs(side) : 0.28 + 0.5 * Math.max(0, up) * Math.abs(side);
    const tone = inner ? mixHex('#c9803c', '#ffe3a4', bright) : mixHex('#8a4c2c', '#efb468', bright);
    const more = 0.9 / Math.hypot(b[0] - a[0], b[1] - a[1]);
    const end = [b[0] + (b[0] - a[0]) * more, b[1] + (b[1] - a[1]) * more];
    c.globalAlpha = 0.95;
    c.fillStyle = tone;
    c.beginPath(); c.moveTo(...a); c.lineTo(...end); c.lineTo(end[0] + next[0], end[1] + next[1]); c.lineTo(a[0] + far[0], a[1] + far[1]); c.fill();
    c.globalAlpha = 0.34;
    c.strokeStyle = inner ? '#a85f30' : '#5f3020';
    c.lineWidth = 2.4;
    c.beginPath();
    for (const f of [0.13, 0.3, 0.42, 0.66, 0.84]) { const w = f + 0.03 * Math.sin(v * 9 + f * 20); c.moveTo(a[0] + far[0] * w, a[1] + far[1] * w); c.lineTo(end[0] + next[0] * w, end[1] + next[1] * w); }
    c.stroke();
    c.globalAlpha = 0.9;
    c.strokeStyle = '#fff0c4';
    c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(...a); c.lineTo(...end); c.stroke(); // the thin near edge catches the light
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-atop';
  c.globalAlpha = 0.3;
  c.drawImage(grainArt(), 0, 0, width, height);
  c.globalAlpha = 1;
  const sun = c.createRadialGradient(width * 0.62, height * 0.4, 0, width * 0.62, height * 0.4, width * 0.5);
  for (const [stop, colour] of [[0, rgba('#fff0c0', 0.5)], [0.35, rgba('#ffd080', 0.16)], [0.7, rgba('#7a3f28', 0.2)], [1, rgba('#3a2028', 0.62)]]) sun.addColorStop(stop, colour);
  c.fillStyle = sun;
  c.fillRect(0, 0, width, height);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
  return points;
}
const planeAt = (t, s) => kf(t, [[s.a - 0.7, 760], [s.w('found'), 860], [s.w('wood'), 1010], [s.w('carpenter') + 0.3, 1130], [s.b + 0.6, 1150]]) + 9 * Math.sin((t - s.a) * 6);
const mouth = (x) => [x + 34, BOARD - 72];

export const shavingShot = filmed(track((s) => [
  [s.a - 0.7, 960, 815, 1.32], [s.w('found') + 0.1, 1070, 805, 1.24, (u) => u], [s.w('wood') + 0.2, 1330, 740, 0.98], [s.w('carpenter') + 0.3, 1520, 650, 0.83], [s.b + 0.6, 1640, 650, 0.9],
]), (ctx, t, s) => {
  ctx.drawImage(roomArt(), 0, 0, WIDE, HIGH);
  glow(ctx, 1960, 520, 900, '#ffd98c', 0.55 + 0.04 * Math.sin(t * 1.7));
  beam(ctx, [[1500, 160], [2340, 160]], [[300, 1500], [1500, 1500]], { a: 0.16, colour: '#ffd98c' });
  const x = planeAt(t, s);
  const push = 0.5 + 0.5 * Math.sin((t - s.a) * 6);
  // she stands behind the bench and leans into it
  const [bx, by, h] = [x - 285 - 46 * s2(lin(1300, 2600, sizeAt(t, s))), BOARD + 330, 960];
  const long = sizeAt(t, s);
  personS(ctx, bx, by, h, { t, ...WHO.carpenter, arms: 'none', bow: 0.3 + 0.05 * push, ph: (x - 760) / (STRIDE * h) , amp: 0.35, nod: mix(-0.35, 0.55, s2(lin(1100, 2600, long))), l: 0.25, r: 1, front: 0.6, shade: 0.6 });
  const shoulder = [bx + 118, by - 762 + 8 * push];
  sleeveArm(ctx, [[shoulder[0] + 20, shoulder[1] + 10], [x - 20, BOARD - 250], [x + 132, BOARD - 126]], h * 0.92, { ...WHO.carpenter.look, coat: ['#7a452c', '#d9924c', '#3a2028'] });
  ctx.drawImage(benchArt(), 0, BOARD - 110, WIDE, 460);
  form(ctx, [[x + 130, BOARD - 2], [WIDE, BOARD - 2], [WIDE, BOARD - 14], [x + 130, BOARD - 14]], '#e0a35a', sh(0, BOARD - 16, 0, BOARD, '#ffe6b0', 0.7)); // what is not yet planed lies a little higher
  form(ctx, (c) => c.ellipse(x, BOARD - 4, 210, 14, 0, 0, 7), rgba(RUST.ink, 0.4));
  ctx.drawImage(planeArt(), x - 190, BOARD - 214, 380, 230);
  ribbon(ctx, mouth(x), long, t);
  sleeveArm(ctx, [shoulder, [bx + 66, BOARD - 236], [x - 112, BOARD - 146]], h, WHO.carpenter.look);
  motes(ctx, t, { x: 700, y: 200, w: 1900, h: 900, count: 34, seed: 21, a: 0.6 });
  for (const [cx, cy, r, k] of [[500, 1090, 30, 1], [1900, 1086, 38, -1], [2230, 1092, 26, 1]]) curlOnBench(ctx, cx, cy - 74, r, k);
}, (t, s) => [1050, 520, 1500, 0.5, RUST.ink]);
/** Small shavings of before that lie about */
const curlOnBench = (ctx, x, y, r, dir) => { ctx.save(); Object.assign(ctx, { strokeStyle: '#e8b46c', lineWidth: 11, lineCap: 'round' }); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = dir * i * 0.24; ctx.lineTo(x + Math.cos(a) * r * (1 - i / 60) + i * 0.8, y + 40 - r + Math.sin(a) * r * (1 - i / 60)); } ctx.stroke(); Object.assign(ctx, { strokeStyle: '#fff0c4', lineWidth: 2.5 }); ctx.stroke(); ctx.restore(); };
/** The rolled-up end of the wave, a circle of 24 corners */
export const coil = (t, s) => {
  const long = sizeAt(t, s);
  const points = curl(long, turnsAt(long), 0.05 * Math.sin(t * 1.3)).slice(-46);
  const [ox, oy] = mouth(planeAt(t, s));
  const [cx, cy] = [0, 1].map((k) => points.reduce((sum, p) => sum + p[k], 0) / points.length);
  const r = Math.max(...points.map(([px, py]) => Math.hypot(px - cx, py - cy)));
  return shavingShot.on(Array.from({ length: 24 }, (_, i) => [ox + cx + r * Math.cos((i / 24) * 2 * Math.PI), oy + cy + r * Math.sin((i / 24) * 2 * Math.PI)]))(t, s);
};
