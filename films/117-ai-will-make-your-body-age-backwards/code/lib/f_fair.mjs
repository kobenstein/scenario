// S.14 to S.17: two hands keep a flame on its line, a barker spins a wheel of capsules, a road of studies runs through a gate of candle clocks, and a flock knows its way.
import { hand, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { art, blob, clamp, form, halo, LOOK, mix, mixHex, personF, prng, s2, scaled, spline, type, W } from '../../../../bausatz/index.mjs';
import { blot, chance, cloud, dusk, hills, lamplight, lineOf, LOOKS, page, reachArm, TAU } from './f_kit.mjs';
import { carriedCandle, wickAt } from './f_hold.mjs';
import { ageAt, body, candle, fade, flame, rim } from './signs.mjs';

// ── S.14 ──
export const KEEP = [930, 566, 700]; // the wick and the size of the hands
/** The candle clock in the wind. gust = −1 … 1 how hard it blows, line 0..1 = the line at the tip of the flame */
export function shielded(ctx, t, { gust, line, close = 1 }) {
  page(ctx, 'wind night', (c) => {
    dusk(c, 930, 460, 900, [[0, '#141a42'], [0.3, '#27305f'], [0.55, '#5f4a80'], [0.8, '#c98078'], [1, '#ffcf90']], { flat: 0.85, base: 0.04 });
    hills(c, [[830, 790, 850, '#232a5c', '#8a6a90'], [960, 930, 900, '#171c46', '#5a4c80']], [930, 400]);
  });
  const streaks = chance(141, 90);
  for (let i = 0; i < 30; i++) { // the wind, long and thin, from the right
    const [a, b, d] = streaks.slice(i * 3, i * 3 + 3);
    const x = W + 300 - (((a * 2600 + t * (900 + 700 * d)) % 2600));
    const y = 60 + b * 900 + 16 * Math.sin(x * 0.004 + i);
    const long = 170 + 260 * d;
    lineOf(ctx, [[x, y], [x + long * 0.5, y - 5], [x + long, y + 3]], [[2 + 3.4 * d, '#cfc4e6', 0.3 + 0.3 * d]], { curved: true });
  }
  const [x, y, size] = KEEP;
  const [ox, oy] = wickAt(0, 0, size);
  halo(ctx, x, y - 140, 980, '#d98232', 0.5, { grain: 0.45 });
  carriedCandle(ctx, x - ox, y - oy, size, { t, l: 0.1, r: 0.8, top: 1 });
  const tall = 0.42 * size;
  if (line > 0) { // its line does not move, and the tip stays on it
    const at = y - tall * 1.0;
    lineOf(ctx, [[x - 700 * line, at], [x + 620 * line, at]], [[17, '#7a3f34', 0.5], [8, '#ffe9a8']]);
    for (const k of [-3, -2, -1, 1, 2, 3]) lineOf(ctx, [[x - 700, at + k * 62], [x - 700 + (k % 2 ? 48 : 80), at + k * 62]], [[6, '#e0b48c', line]]);
  }
  flame(ctx, x, y + 8, tall, { t, glow: 3, lean: -26 * gust + 6 * Math.sin(t * 6) });
  // the other hand stands against the wind
  hand(ctx, x + 330 + 180 * (1 - close) - 10 * gust, y + 20, size * 0.98, { side: 'left', pose: mixPose(POSE.flat, POSE.relaxed, 0.4), yaw: -62, pitch: 4, roll: 10, look: LOOK.yellow, t, l: 1, r: 0.1, top: 0.2, shade: 0.8, elbow: [W + 340, 1300] });
}

// ── S.15 ──
export const WHEEL = [1240, 520, 392];
const CAPS = [['#4fb0b8', '#d8fff2'], ['#d68ab0', '#ffe2ea'], ['#e0a83c', '#fff2bc'], ['#7a8ae0', '#e2e8ff'], ['#7fae6a', '#eaffc8'], ['#c98a5c', '#ffe6c4']];
export const capsule = (key) => art(`f capsule ${key}`, 200, 100, (c) => {
  const [base, lit] = CAPS[key % 6];
  const shape = (q) => q.roundRect(12, 18, 176, 64, 32);
  body(c, shape, '#f6ead6', fade(100, 6, 100, 60, '#ffffff', 0.9), fade(100, 96, 100, 48, '#8a78a8', 0.7));
  c.save(); c.beginPath(); c.rect(0, 0, 100, 100); c.clip();
  body(c, shape, base, fade(100, 6, 100, 54, lit, 0.95), fade(100, 98, 100, 52, '#3a2a60', 0.7));
  c.restore();
  form(c, (q) => q.roundRect(34, 28, 128, 9, 5), 'rgba(255,255,255,.75)');
}, 1);
/** The wheel, (x, y) = middle, r = its radius, turn in radians */
export function capsuleWheel(ctx, t, x, y, r, turn, { lit = 1 } = {}) {
  halo(ctx, x, y, r * 1.7, '#e08a3a', 0.6 * lit, { grain: 0.4 });
  scaled(ctx, x, y, r / 400, (c) => {
    const face = (q) => q.arc(0, 0, 400, 0, 7);
    body(c, face, '#4a2a66', fade(320, -360, -80, 60, '#d8788a', 0.6), rim(face, '#e8b04a', 38, 1, { fall: 1 }));
    for (let i = 0; i < 12; i++) {
      const a = turn + (i / 12) * TAU;
      if (i % 2) form(c, (q) => { q.moveTo(0, 0); q.arc(0, 0, 358, a - TAU / 24, a + TAU / 24); q.closePath(); }, 'rgba(255,196,120,.16)');
    }
    for (const [ring, n, size] of [[292, 14, 132], [176, 8, 116]]) for (let i = 0; i < n; i++) {
      const a = turn + ((i + (ring < 200 ? 0.5 : 0)) / n) * TAU;
      c.save();
      c.rotate(a);
      c.translate(ring, 0);
      c.rotate(Math.PI / 2 + 0.35);
      c.drawImage(capsule(i + (ring < 200 ? 2 : 0)), -size / 2, -size / 4, size, size / 2);
      c.restore();
      const glint = Math.max(0, Math.sin(a * 3 + t * 2.4)) ** 8;
      if (glint > 0.05) halo(c, Math.cos(a) * ring, Math.sin(a) * ring, 70 * glint, '#fff6d8', glint, { grain: 0 });
    }
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; form(c, (q) => q.arc(Math.cos(a) * 381, Math.sin(a) * 381, 9, 0, 7), (i + Math.floor(t * 2)) % 2 ? '#fff6cc' : '#c86a34'); }
    body(c, (q) => q.arc(0, 0, 58, 0, 7), '#e0a040', fade(40, -50, -10, 10, '#fff4c4', 0.9), rim((q) => q.arc(0, 0, 58, 0, 7), '#7a3a34', 9, 0.8));
  });
}
/** turn = the wheel, pull 0..1 = he throws his arm down · banner 0..1 = the word is there */
export function barker(ctx, t, { turn, pull, banner, wheel = true }) {
  page(ctx, 'fair night', (c) => {
    dusk(c, 1180, 480, 1050, [[0, '#17163f'], [0.3, '#33265f'], [0.56, '#7a4478'], [0.8, '#d97f6c'], [1, '#ffc47c']], { flat: 0.8, base: 0.05 });
    for (const [x, h, w, tone] of [[90, 380, 330, '#2c2360'], [470, 300, 260, '#38296a'], [1760, 420, 380, '#2c2360']]) { // tents of the fair behind him
      for (let i = 0; i < 6; i++) form(c, [[x, 830 - h], [x - w / 2 + (w * i) / 6, 830 - h * 0.45], [x - w / 2 + (w * (i + 1)) / 6, 830 - h * 0.45]], i % 2 ? '#7a4a78' : tone, fade(1180, 400, x, 600, '#f0a07c', 0.4));
      form(c, [[x - w / 2, 830 - h * 0.45], [x + w / 2, 830 - h * 0.45], [x + w * 0.46, 860], [x - w * 0.46, 860]], tone, fade(1180, 500, x, 820, '#d98a80', 0.4));
    }
    form(c, (q) => q.rect(-140, 846, W + 280, 400), '#3a2556', fade(1180, 840, 900, 1140, '#e89a64', 0.75), fade(-140, 1000, 460, 940, '#17143c', 0.8));
    for (const x of [820, 1662]) body(c, (q) => q.rect(x, 90, 34, 900), '#6a3a50', fade(x < 1200 ? x + 34 : x, 0, x < 1200 ? x : x + 34, 0, '#ffcf8c', 0.85));
  });
  // strings of bulbs
  for (const [a, b, dip, n] of [[[-60, 150], [836, 120], 120, 13], [[1680, 120], [2000, 190], 60, 6]]) for (let i = 0; i <= n; i++) { const v = i / n; const [x, y] = [mix(a[0], b[0], v), mix(a[1], b[1], v) + 4 * dip * v * (1 - v)]; const on = (i + Math.floor(t * 1.6)) % 3 ? 1 : 0.55; halo(ctx, x, y, 46, '#ffb450', 0.8 * on, { grain: 0 }); form(ctx, (c) => c.arc(x, y, 9, 0, 7), on > 0.8 ? '#fff0b8' : '#d98a4a'); }
  if (wheel) capsuleWheel(ctx, t, ...WHEEL, turn);
  if (banner > 0) { // the banner hangs from both poles
    const drop = -260 * (1 - s2(banner));
    ctx.save();
    ctx.translate(0, drop);
    const wave = (x) => 10 * Math.sin(x * 0.006 + t * 2.4);
    const top = Array.from({ length: 25 }, (_, i) => { const x = 770 + i * 39.6; return [x, 34 + wave(x) + 26 * Math.sin((Math.PI * i) / 24)]; });
    const cloth = [...top, ...top.toReversed().map(([x, y]) => [x, y + 150])];
    body(ctx, cloth, '#e6a83c', fade(1240, 10, 1240, 190, '#fff0b0', 0.8), fade(770, 0, 900, 0, '#8a4440', 0.6), fade(1720, 0, 1600, 0, '#8a4440', 0.6));
    type(ctx, 'YOUNGER!', 1244, 172 + wave(1240), { size: 136, align: 'center', color: '#3a1c4c', sp: 6 });
    ctx.restore();
  }
  // the barker, cut by the lower edge
  const [px, py, h] = [560, 1210, 1080];
  const look = { ...LOOKS.rose, coat: ['#3f8f94', '#ffe0a0', '#1d3f64'] };
  personF(ctx, px, py, h, { t, look, hair: 'curl', arms: 'none', turn: 0.55, nod: 0.3, lean: 26 * pull, l: 0.15, r: 1, shade: 0.7 });
  scaled(ctx, px + 14 * pull, py, h / 1000, (c) => { // hat, bow tie, both arms
    body(c, (q) => q.ellipse(6, -986, 96, 17, -0.05, 0, 7), '#4a2450', fade(100, -1000, 0, -980, '#ffcf8c', 0.8));
    body(c, (q) => blob(q, [[-56, -988, 1], [-50, -1096, 1], [62, -1100, 1], [64, -990, 1]]), '#4a2450', fade(70, 0, -10, 0, '#ffcf8c', 0.75));
    form(c, [[-56, -1010], [64, -1014], [64, -990], [-56, -986]], '#e6a83c');
    reachArm(c, [96, -742], [mix(236, 330, pull), mix(-1010, -640, pull)], look, { w: 44, first: 170, second: 180, bend: 1, l: 0.1, r: 1 });
    reachArm(c, [-92, -742], [-236 + 16 * Math.sin(t * 6), -1030], look, { w: 44, first: 160, second: 166, bend: -1, l: 0.3, r: 0.6 });
  });
}

// ── S.16 ──
const GATE_Y = 468;
/** One sheet of the road, lying: u 0 far … 1 near */
const PATH = (u) => { const y = mix(GATE_Y, 1240, u ** 1.9); const k = (y - GATE_Y + 22) / 800; return [mix(1000, 900, u) + 250 * Math.sin(u * 2.7) * (1 - u) * k * 2.4, y, 560 * k]; };
/** go = sheets that have run by · studies, clocks 0..1 = the words */
export function paperRoad(ctx, t, { go, lift = 0, sheets = true }) {
  page(ctx, 'paper land', (c) => {
    dusk(c, 1000, 450, 1000, [[0, '#1b1c4e'], [0.3, '#3c3470'], [0.55, '#8a5a88'], [0.8, '#f0a478'], [1, '#ffe2a4']], { flat: 0.6, base: 0.05 });
    form(c, (q) => q.rect(-140, GATE_Y, W + 280, 800), '#4a3a78', fade(1000, GATE_Y - 30, 1000, 1000, '#e8a084', 0.8), fade(-140, 900, 420, 800, '#1c1a50', 0.85), fade(W + 140, 900, 1500, 800, '#1c1a50', 0.85));
  });
  const towers = [];
  for (let i = 7; i >= 0; i--) for (const side of [-1, 1]) towers.push([i, side]);
  const drawTower = ([i, side]) => {
    const u = (8 - i) / 8; // 1 = nearest
    const z = 0.2 + 1.5 * u ** 2.1;
    const [x, y] = [1000 - 60 * z + side * (92 + 560 * z), GATE_Y + 14 + 330 * z];
    const h = 660 * z;
    blot(ctx, x + 20 * z, y, 190 * z, 26 * z, '#1a1040', 0.7);
const box = [Math.ceil(h * 2), Math.ceil(h * 2.3)];
    const foot = [h, h * 2.05];
    const opts = { t: 0, age: [30, 44, 36, 52, 28, 47, 39, 33][(i + (side > 0 ? 3 : 0)) % 8], wide: 0.27, run: 0.7, puddle: 0.6, view: 0.1, build: ['round', 'slim', 'square', 'twist'][(i + (side > 0 ? 1 : 0)) % 4], tone: 1 };
    ctx.drawImage(art(`f tower ${i} ${side}`, ...box, (c) => candle(c, ...foot, h, { ...opts, flameSize: 1e-4, glow: 0 }), 1), x - foot[0], y - foot[1], ...box); // the wax stands still, only the flame lives
    flame(ctx, x, y - ageAt(opts.age) * h, h * 0.17, { t: t + i * 1.7 + side, glow: 2.6 });
  };
  const rowsBehind = towers.filter(([i]) => i > 2);
  rowsBehind.forEach(drawTower);
  if (sheets) for (let n = 16; n >= 0; n--) { // from far to near
    const place = (((16 - n) + (go % 1)) / 17);
    sheet(ctx, place, Math.floor(16 - n - go), lift);
  }
  towers.filter(([i]) => i <= 2).forEach(drawTower);
  lamplight(ctx, 'f paper light', 1000, 450, 1150, { flat: 0.62, floor: 0.14, amount: 0.6, dark: '#33286c', half: '#b090b8' });
}
function sheet(ctx, place, id, lift) {
  const [a, b] = [place, Math.min(1.08, place + 0.052)];
  const [x0, y0, w0] = PATH(a);
  const [x1, y1, w1] = PATH(b);
  const up = lift > 0 ? 260 * s2(clamp(lift * 1.6 - place * 0.5)) : 0;
  const turn = 0.08 * Math.sin(id * 2.3);
  const paper = [[x0 - w0, y0 - up + turn * w0], [x0 + w0, y0 - up - turn * w0], [x1 + w1, y1 - up - turn * w1], [x1 - w1, y1 - up + turn * w1]];
  form(ctx, paper.map(([x, y]) => [x + 5, y + 7 + up]), 'rgba(28,18,64,.45)');
  body(ctx, paper, '#e8d6c0', fade(x0, y0 - up - 10, x1, y1 - up + 10, '#fff8e2', 0.85), fade(x1 - w1, y1, x1 - w1 * 0.4, y1, '#8a72a4', 0.4));
  if (w0 < 24) return;
  for (let i = 0; i < 4; i++) { // lines of text, a small chart
    const v = (i + 1) / 5.4;
    const [y, x, w] = [mix(y0, y1, v) - up, mix(x0, x1, v), mix(w0, w1, v)];
    const from = -0.72 * w;
    lineOf(ctx, [[x + from, y - turn * from], [x + from + w * [0.66, 0.9, 0.8, 0.5][(i + id * 3 + 40) % 4], y - turn * from]], [[Math.max(1.2, (y1 - y0) * 0.07), '#8a7aa8', 0.85]]);
  }
  const [cx, cy, cw, ch] = [mix(x0, x1, 0.5) + w0 * 0.46, mix(y0, y1, 0.82) - up, w0 * 0.11, (y1 - y0) * 0.6];
  for (let k = 0; k < 3; k++) form(ctx, (c) => c.rect(cx + k * cw * 1.3 - cw, cy - ch * [0.4, 0.8, 0.6][(k + id + 30) % 3], cw, ch * [0.4, 0.8, 0.6][(k + id + 30) % 3]), ['#c98a5c', '#5a8a9c', '#7a6ab0'][k]);
}

// ── S.17 ──
/** A bird like a folded sheet, 2 wide, its beak to the right. flap −1 … 1 */
export function bird(ctx, x, y, size, flap, { rot = 0, tones = ['#f3e2cc', '#fffaf0', '#8a78a8'], plain = null, flip = 1 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size * flip, size);
  const [base, lit, dark] = tones;
  const far = [[0.16, -0.06], [-0.26, -0.04], [-0.42, -0.98 * flap - 0.1], [-0.04, -0.72 * flap]];
  const near = [[0.2, -0.02], [-0.34, 0.05], [-0.72, -1.1 * flap + 0.06], [-0.2, -0.86 * flap + 0.04]];
  const trunk = [[1, -0.06], [0.72, -0.16], [0.3, -0.12], [-0.5, 0], [-1.05, -0.14], [-0.86, 0.1], [-0.2, 0.18], [0.5, 0.1]];
  if (plain) { ctx.fillStyle = plain; for (const part of [far, trunk, near]) { ctx.beginPath(); part.forEach(([px, py]) => ctx.lineTo(px, py)); ctx.fill(); } ctx.restore(); return; }
  scaledForm(ctx, size, [[far, mixHex(base, dark, 0.6), null], [trunk, base, [0.4, 0.3, 0.2, -0.1, dark, 0.7]], [near, mixHex(base, lit, 0.4), [-0.6, -1.1 * flap, 0.05, 0, flap > 0 ? lit : dark, 0.8]]]);
  form(ctx, [[1, -0.06], [0.76, -0.14], [0.74, -0.04]], '#c8743c');
  ctx.restore();
}
/** Parts drawn in units but with grain at the size of the page */
function scaledForm(ctx, size, parts) {
  ctx.scale(1 / size, 1 / size);
  for (const [points, colour, light] of parts) body(ctx, points.map(([x, y]) => [x * size, y * size]), colour, light && fade(...light.slice(0, 4).map((v) => v * size), light[4], light[5]));
  ctx.scale(size, size);
}
/** The flock: [place along −1..1, across −1..1, size, beat] in the shape of a wide arrowhead */
const FLOCK = (() => { const random = prng(171); return Array.from({ length: 150 }, (_, i) => { const a = random() ** 0.8; const side = i % 2 ? 1 : -1; return [0.95 - 1.9 * a + 0.12 * (random() - 0.5), side * a * (0.35 + 0.65 * random()) + 0.1 * (random() - 0.5), 0.65 + 0.7 * random(), random()]; }); })();
export const flockPlace = (i, t, from) => { const [a, b, size, r] = FLOCK[i]; const go = (t - from) * 118; return [980 + a * 560 + go + 9 * Math.sin(t * 1.3 + r * 9), 400 + b * 210 - go * 0.2 - a * 60 + 7 * Math.sin(t * 1.7 + r * 12), 15 * size, r]; };
/** The single one: how it zigzags across the picture */
const stray = (u) => { const line = spline([[2120, 520], [1500, 240], [1120, 700], [700, 330], [980, 560], [520, 760], [240, 380], [-380, 620]], 200); const at = clamp(u) * 199.9; const i = Math.min(198, Math.floor(at)); const [a, b] = [line[i], line[i + 1]]; return [mix(a[0], b[0], at - i), mix(a[1], b[1], at - i), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
export const COUNT = FLOCK.length;
export function eveningSky(ctx) {
  page(ctx, 'flock sky', (c) => {
    dusk(c, 1500, 700, 1150, [[0, '#23205e'], [0.28, '#4d3f86'], [0.52, '#a86a90'], [0.76, '#f2a27c'], [1, '#ffe6a8']], { flat: 0.62, base: 0.05 });
    form(c, (q) => q.arc(1500, 742, 74, 0, 7), '#fff2c4', fade(1450, 690, 1560, 800, '#ffffff', 0.7));
    for (const [x, y, w, seed] of [[420, 250, 560, 2], [1680, 300, 420, 5], [1010, 170, 300, 1], [180, 610, 420, 4]]) cloud(c, x, y, w, { base: '#b8789a', lit: '#ffd6a4', dark: '#5a4490', side: x < 1500 ? 1 : -1, seed });
    hills(c, [[860, 830, 846, '#5a4488', '#f2a884'], [950, 930, 920, '#33296a', '#b8788c']], [1500, 740]);
  });
}
/** single 0..1 = its way · whole 0..1 = the flock stands out · from = when it sets off */
export function flock(ctx, t, { single, whole, from, only = null }) {
  if (whole > 0) for (let i = 0; i < COUNT; i++) { const [x, y, size, r] = flockPlace(i, t, from); bird(ctx, x, y, size * (0.8 + 0.4 * whole), Math.sin(t * 9 + r * 20), { rot: -0.16, plain: r > 0.5 ? '#3a2c6c' : '#54397a' }); }
  if (single > 0 && single < 1 && only !== 'flock') {
    const [x, y, turn] = stray(single);
    const back = Math.cos(turn) < 0;
    bird(ctx, x, y, 310, Math.sin(t * 13) * 0.8 + 0.15, { rot: back ? clamp(turn > 0 ? turn - Math.PI : turn + Math.PI, -0.7, 0.7) : clamp(turn, -0.7, 0.7), flip: back ? -1 : 1 });
  }
}
