// Rows 1.54 to 1.56 and 1.61. A glass chip so close that its channels are streets at night: NEW YORK. The sample runs through the avenues, the line stands at a crossing and looks at every drop. Eight gold points. One comes to us.
// Later the same field in grey: the eight turn as grey as everything around them, and the field widens into the oval that you did not read.
import {
  art, blob, circlePts, form, freeze, canvas, halo, kf, limb, lin, memo, mix, mixHex, orb, personF, prng, q4, rgba, s2, sh, type, H, W, xo, c3o,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { GOLD, LINE, WHO } from './look.mjs';
import { ovalPts, RATIO, scan } from './scan.mjs';
import { driveTimes, drivingHome, inTheRain, rainTimes, SUN } from './s1b_car.mjs';
import { ALL, block, box, camera, flatOn, grow, inside, lamp, placed, still, way } from './s1b_kit.mjs';

// ── the city: avenues run along Z, streets along X, one unit = one block is 3 × 2 ──
const AVE = 3.1; // distance of the avenues
const STR = 2.2;
const GAP = 0.62; // width of a channel
const VIEW = { eye: [0.9, 9.6, 10.6], at: [0.15, 0, -1.6], f: 1330, cy: 500 };
const AVES = [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => (i - 0.5) * AVE);
const ROWS = Array.from({ length: 13 }, (_, i) => -20 + i * STR);
const city = () => art('1b chip city', W + 240, H + 200, (c) => {
  c.translate(120, 100);
  const cam = camera(VIEW);
  form(c, box(-120, -100, W + 240, H + 200), '#06323f', orb(980, 560, 1200, '#0f7583', 0.75), sh(960, -100, 960, 240, '#04161f', 0.9));
  // the liquid in the channels: brighter towards the middle of the picture
  for (const X of AVES) cam.face(c, [[X - GAP / 2, 0, -22], [X + GAP / 2, 0, -22], [X + GAP / 2, 0, 9], [X - GAP / 2, 0, 9]], '#1d8f96', cam.sh([X - GAP / 2, 0, 0], [X + GAP * 0.3, 0, 0], '#a5f0e4', 0.55), cam.sh([X, 0, -22], [X, 0, -8], '#07404b', 0.8));
  for (const Z of ROWS) cam.face(c, [[-16, 0, Z - GAP / 2], [16, 0, Z - GAP / 2], [16, 0, Z + GAP / 2], [-16, 0, Z + GAP / 2]], 'rgba(34,150,156,0.75)');
  const random = prng(154);
  for (const [r, Z] of ROWS.entries()) for (let i = 0; i < AVES.length - 1; i++) {
    const h = 0.24 + 1.25 * random() ** 2.4;
    const size = [AVES[i] + GAP / 2, AVES[i + 1] - GAP / 2, 0, h, Z + GAP / 2, Z + STR - GAP / 2];
    // soft shadow of the block in the channel to its right and in front
    cam.face(c, [[size[1], 0.004, size[4]], [size[1] + 0.3, 0.004, size[4] + 0.1], [size[1] + 0.3, 0.004, size[5] + 0.2], [size[0] + 0.2, 0.004, size[5] + 0.24], [size[0], 0.004, size[5]], [size[1], 0.004, size[5]]], 'rgba(3,26,36,0.6)');
    const deep = mixHex('#0a4654', '#083541', random());
    block(cam, size, (n, p) => cam.face(c, p, n === 'top' ? deep : n === 'front' ? '#0d6370' : '#0a4c5a', n === 'top' ? cam.sh([size[0], h, size[4]], [size[1], h, size[5]], '#4fc0be', 0.45) : cam.sh([size[0], 0, size[5]], [size[0] + 0.4, h, size[5]], '#8ff0e2', 0.6)));
    // cut edges of glass
    const edge = (A, B, a) => { const [p, q] = [cam.put(A), cam.put(B)]; form(c, limb([[p[0], p[1]], [q[0], q[1]]], [1.7, 1.7], 4), `rgba(196,255,244,${a})`); };
    edge([size[0], h, size[5]], [size[1], h, size[5]], 0.85); edge([size[0], h, size[4]], [size[0], h, size[5]], 0.7); edge([size[1], h, size[4]], [size[1], h, size[5]], 0.32);
    // lit rows in the walls, as in houses at night
    for (let a = size[0] + 0.24; a < size[1] - 0.16; a += 0.27) for (let b = 0.16; b < h - 0.08; b += 0.2) if (random() > 0.42) cam.face(c, [[a, b, size[5] + 0.002], [a + 0.1, b, size[5] + 0.002], [a + 0.1, b + 0.09, size[5] + 0.002], [a, b + 0.09, size[5] + 0.002]], random() > 0.3 ? '#c9fff2' : '#5fd6d2');
    // small lamps of the city: wells in the glass
    for (let n = 0; n < 9; n++) if (random() > 0.3 && !(r === 8 || r === 9)) { const [px, py, k] = cam.put([mix(size[0] + 0.3, size[1] - 0.3, random()), h + 0.002, mix(size[4] + 0.2, size[5] - 0.2, random())]); form(c, (q) => q.ellipse(px, py, 0.055 * k, 0.034 * k, 0, 0, 6.29), random() > 0.5 ? '#bdfcef' : '#57cbcb'); }
  }
}, 1);
/** Where the eight are: [avenue, Z], one per block */
const EIGHT = [[2, -9.0], [6, -10.6], [3, -4.6], [5, -6.4], [7, -2.2], [2, -0.2], [6, 1.4], [3, 2.0]];
/** T of the whole film is needed, because three rows share the picture */
export const chipClock = (T) => {
  const eighth = 309.2;
  return { start: T.G('then a machine in') - 0.1, york: T.G('new york', 0, 304), through: T.G('went through', 0, 304), lights: Array.from({ length: 8 }, (_, i) => eighth - (7 - i) * 0.125), takes: T.G('it only takes one', 0, 304), one: T.G('takes one', 0, 304) + 0.3, end: T.G('penelope was driving') };
};
const DROPS = memo('1b chip drops', () => { const random = prng(1540); return Array.from({ length: 74 }, (_, i) => ({ X: AVES[Math.floor(AVES.length * random())] + 0.3 * (random() - 0.5), from: random(), speed: 1.5 + 0.9 * random(), r: 0.1 + 0.1 * random(), wave: 6 * random(), i })); });
const CROSS = [AVES[4], ROWS[8]]; // here the line stands
const drop = (ctx, cam, X, Z, r, a, seen) => {
  const [x, y, k] = cam.put([X, 0.03, Z]);
  if (y < -60 || y > H + 60 || a <= 0) return;
  const q = r * k;
  ctx.save(); ctx.globalAlpha *= a;
  form(ctx, (c) => c.ellipse(x + q * 0.3, y + q * 0.35, q, q * 0.72, 0, 0, 6.29), 'rgba(2,30,40,0.55)');
  form(ctx, (c) => c.ellipse(x, y, q, q * 0.76, 0, 0, 6.29), seen ? '#d9fff6' : '#8fd8d4', sh(x - q, y - q, x + q * 0.2, y + q * 0.2, '#ffffff', 0.9), sh(x + q, y + q, x, y, '#1f7f88', 0.7));
  ctx.restore();
};
/** A living cell, gold: r px */
function goldCell(ctx, x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 3.4, GOLD.base, 0.8); halo(ctx, x, y, r * 1.9, GOLD.light, 0.6);
  const count = r > 60 ? 60 : 24;
  const edge = Array.from({ length: count }, (_, i) => { const q = (i / count) * 6.283; const w = r * (1 + 0.018 * Math.sin(q * 3 + t * 1.7) + 0.012 * Math.sin(q * 5 - t * 2.1)); return [x + w * Math.cos(q), y + w * Math.sin(q)]; });
  form(ctx, edge, GOLD.base, sh(x - r, y - r, x + r * 0.2, y + r * 0.1, GOLD.core, 0.95), sh(x + r, y + r, x + r * 0.1, y + r * 0.1, GOLD.deep, 0.5), orb(x, y, r * 0.8, GOLD.light, 0.7));
  if (r > 26) {
    form(ctx, circlePts(x + r * 0.12, y + r * 0.06, r * 0.42, 40), '#ffeeb0', sh(x - r * 0.4, y - r * 0.4, x + r * 0.2, y + r * 0.2, GOLD.core, 0.9), sh(x + r * 0.6, y + r * 0.6, x + r * 0.1, y + r * 0.1, GOLD.base, 0.8));
    for (let i = 0; i < 16; i++) { const q = i * 2.4 + 0.12 * t; const d = r * mix(0.56, 0.84, (i * 0.618) % 1); form(ctx, circlePts(x + d * Math.cos(q), y + d * Math.sin(q), r * mix(0.025, 0.06, (i * 0.377) % 1), 14), i % 2 ? '#fff6cf' : '#ffe9a4'); }
    form(ctx, limb(Array.from({ length: 10 }, (_, i) => [x + r * 0.86 * Math.cos(3.6 + i * 0.11), y + r * 0.86 * Math.sin(3.6 + i * 0.11)]), [r * 0.008, r * 0.035, r * 0.008], 30), 'rgba(255,255,240,0.85)');
  }
  ctx.restore();
}
/** Where the swimming one is and how large, for the way to the sun */
export const theOne = (t, when) => {
  const cam = camera(VIEW);
  const u = q4(lin(when.takes + 0.12, when.one + 0.75, t));
  const [x, y, k] = cam.put([AVES[EIGHT[3][0]], 0.05, EIGHT[3][1]]);
  return { x: mix(x, 960, u) + 60 * Math.sin(u * 5) * (1 - u), y: mix(y, 446, u) - 40 * Math.sin(u * 3.14), r: grow(0.23 * k, 392, u), u };
};
export function nightCity(ctx, t, when) {
  const u = lin(when.start, when.end, t);
  const cam = camera(VIEW);
  const one = theOne(t, when);
  const z = mix(0.93, 1.1, u); // we sink towards the streets
  ctx.save(); ctx.translate(960, 470); ctx.scale(z, z); ctx.rotate(mix(-0.012, 0.016, u)); ctx.translate(-960 - 16 * u, -470);
  ctx.drawImage(city(), -120, -100, W + 240, H + 200);
  // light shines through the liquid in long waves
  for (const X of AVES.slice(1, 9)) for (let i = 0; i < 3; i++) { const Z = -20 + (((t * 2.6 + i * 10 + X * 3.1) % 30) + 30) % 30; const [x, y, k] = cam.put([X, 0.01, Z]); halo(ctx, x, y, 0.9 * k, '#7ff0e2', 0.4, { flat: 0.8 }); }
  // the name of the city lies on the glass, in the dark between the avenues
  const named = s2(lin(when.york - 0.2, when.york + 0.2, t)) * (1 - s2(lin(when.lights[0] - 0.4, when.lights[0] - 0.1, t)));
  if (named > 0) flatOn(ctx, cam, [0.1, 1.6, -0.9], [2.3, 0, 0], [0, 0, 2.3], (c) => { c.save(); c.globalAlpha *= named; type(c, 'NEW YORK', 12, 14, { size: 1010, align: 'center', color: 'rgba(3,28,38,0.7)' }); type(c, 'NEW YORK', 0, 0, { size: 1010, align: 'center', color: '#eafff8' }); c.restore(); });
  const lit = s2(lin(when.lights[0] - 0.2, when.lights[7], t));
  // the drops of the sample: each stops for a moment at the line
  const flow = s2(lin(when.start - 0.4, when.through + 0.2, t));
  for (const it of DROPS) {
    const run = (it.from * 30 + (t - when.start) * it.speed * mix(0.7, 1.2, flow) * mix(1, 0.35, lit)) % 30;
    const Z = -21 + run;
    const X = it.X + 0.05 * Math.sin(t * 2 + it.wave);
    drop(ctx, cam, X, Z, it.r, Math.min(1, run, 30 - run) * mix(1, 0.45, lit), Math.abs(X - CROSS[0]) < 0.4 && Z > CROSS[1]);
  }
  // one after another down the avenue of the line
  for (let i = 0; i < 7; i++) {
    const run = ((t - when.start) * 2.1 + i * 2.6) % 18.2;
    drop(ctx, cam, CROSS[0], CROSS[1] - 9 + run, 0.2, mix(1, 0.4, lit), run > 9);
  }
  // the line stands across the crossing, then it goes over the whole chip
  const sweep = s2(lin(when.lights[0] - 0.75, when.lights[0] + 0.1, t));
  const gone = s2(lin(when.lights[5], when.lights[7] + 0.2, t));
  if (gone < 1) {
    const Z = CROSS[1] - 0.02 + (sweep > 0 ? mix(0, 9.6, sweep) : 0);
    const half = mix(0.62, 13, s2(lin(0, 0.4, sweep)));
    const [a, b] = [cam.put([CROSS[0] - half, 0.5, Z]), cam.put([CROSS[0] + half, 0.5, Z])];
    const [cx, cy, ck] = cam.put([CROSS[0], 0.05, Z]);
    const beat = Math.max(0, Math.sin((t - when.start) * 2.1 / 2.6 * 6.283));
    halo(ctx, cx, cy, 1.5 * ck, LINE.base, (0.5 + 0.3 * beat) * (1 - gone), { flat: 0.6 });
    const come = s2(lin(when.start + 0.15, when.start + 0.6, t));
    line(ctx, [a.slice(0, 2), b.slice(0, 2)], { t, w: 6, a: come * (1 - gone) });
  }
  ctx.restore();
  lamp(ctx, 960, 470, { a: mix(0.3, 0.6, one.u), tone: '#123a52', near: 420, far: 1250 }); // before the gold: that shines by itself
  ctx.save(); ctx.translate(960, 470); ctx.scale(z, z); ctx.rotate(mix(-0.012, 0.016, u)); ctx.translate(-960 - 16 * u, -470);
  // eight, one per block, in time
  EIGHT.forEach(([i, Z], n) => {
    const since = t - when.lights[n];
    if (since < 0) return;
    const [x, y, k] = cam.put([AVES[i], 0.05, Z]);
    const pop = 1 + 0.8 * Math.exp(-7 * since) * Math.sin(Math.min(1, since * 7) * 3.14);
    const r = 0.23 * k * pop * Math.min(1, since * 12) * (1 + 0.05 * Math.sin(t * 2.2 + n));
    const away = n === 3 && one.u > 0; // this one comes to us, only its light is left for a moment
    const left = away ? 1 - s2(lin(0, 0.3, one.u)) : 1;
    if (!away) goldCell(ctx, x + 3 * Math.sin(t * 1.4 + n), y + 2 * Math.cos(t * 1.2 + n), r, t + n, 1);
    // its light lies in the channel
    if (left > 0) halo(ctx, x, y, 1.6 * k, GOLD.base, 0.45 * left, { flat: 0.6 });
  });
  ctx.restore();
  // the count
  const n = when.lights.filter((at) => t >= at).length;
  if (n) {
    const out = 1 - s2(lin(when.takes + 0.05, when.takes + 0.45, t));
    const since = t - when.lights[n - 1];
    const turn = s2(lin(0, 0.1, since)); // the old figure goes up, the new one follows it, like a counter
    halo(ctx, 250, 260, 380, '#03202b', 0.85 * out * Math.min(1, (t - when.lights[0]) * 6), { op: 'source-over' });
    ctx.save(); ctx.globalAlpha *= out; ctx.translate(250, 260);
    for (const [figure, y, a] of [[n - 1, 130 - 150 * turn, 1 - turn], [n, 130 + 150 * (1 - turn), turn]]) {
      if (figure < 1 || a <= 0) continue;
      ctx.save(); ctx.globalAlpha *= a; type(ctx, String(figure), 0, y, { size: 400, align: 'center', color: GOLD.light }); ctx.restore();
    }
    ctx.restore();
  }
  // it leaves exactly where it lay, with the turn and the drift of the city
  if (one.u > 0) { const still = 1 - one.u; ctx.save(); ctx.translate(960, 470); ctx.scale(mix(z, 1, one.u), mix(z, 1, one.u)); ctx.rotate(mix(-0.012, 0.016, u) * still); ctx.translate(-960 - 16 * u * still, -470); goldCell(ctx, one.x + 3 * Math.sin(t * 1.4 + 3) * still, one.y + 2 * Math.cos(t * 1.2 + 3) * still,one.r * (1 + 0.012 * Math.sin(t * 2.4)), t); ctx.restore(); }
}
/** 1.53 ⇒ 1.54: the tracks of the rain on the glass get wider and are the channels of the chip */
export const tracksToStreets = (clock) => way(0.55, 1.35, (ctx, u, { t, s }) => {
  const v = q4(lin(0, 0.7, u));
  const old = rainTimes(s);
  placed(ctx, (c) => inTheRain(c, t, old), grow(1, 2.5, v), [960, 330], [960, mix(330, 470, v)]);
  const z = grow(1.9, 1, s2(lin(0.25, 1, u)));
  const chip = still(1, (c) => nightCity(c, t, clock));
  const n = 9;
  for (let i = 0; i < n; i++) {
    const late = [0.1, 0.0, 0.16, 0.05, 0.2, 0.02, 0.13, 0.07, 0.18][i];
    const run = s2(lin(late, late + 0.36, u)); // the water runs down
    const open = s2(lin(0.22 + late * 0.7, 0.62 + late * 0.7, u)); // and spreads
    if (run <= 0) continue;
    const mid = (i + 0.5) * (W / n) + 40 * Math.sin(i * 2.7) * (1 - open);
    const half = mix(9, W / n / 2 + 34, open);
    const foot = -80 + (H + 260) * run;
    const left = []; const right = [];
    for (let j = 0; j <= 16; j++) { const y = mix(-80, foot, j / 16); const bend = 26 * Math.sin(y * 0.006 + i * 1.7) * (1 - open); const w = half * (1 + 0.24 * Math.sin(y * 0.013 + i * 3) * (1 - open)); left.push([mid + bend - w, y]); right.push([mid + bend + w, y]); }
    const shape = [...left, [mid + 26 * Math.sin(foot * 0.006 + i * 1.7) * (1 - open), foot + half * 1.2], ...right.reverse()];
    form(ctx, shape.map(([x, y]) => [x + 7, y + 5]), `rgba(4,14,34,${(0.4 * (1 - open)).toFixed(2)})`);
    inside(ctx, shape, (c) => c.drawImage(chip, 960 - 960 * z, 470 - 470 * z, W * z, H * z));
    if (open < 1) { ctx.save(); ctx.globalAlpha *= 0.8 * (1 - open); form(ctx, limb(left.map(([x, y]) => [x + 3, y]), [2.4, 2.4], 30), '#e2f4ff'); ctx.restore(); }
  }
});
/** 1.56 ⇒ 1.57: the gold point is the low sun over the road */
export const pointToSun = (clock) => way(0.45, 1.25, (ctx, u, { t, next }) => {
  const one = theOne(Math.min(t, clock.end + 9), clock);
  const v = q4(u);
  nightCity(ctx, t, clock);
  const [R0, R] = [392, grow(392, SUN.r, v)];
  const at = [mix(960, SUN.x, v), mix(446, SUN.y, v)];
  const z = R / SUN.r;
  const wide = grow(R0 * 0.96, 1500, xo(lin(0.04, 0.5, u)));
  ctx.save(); ctx.globalAlpha *= s2(lin(0, 0.12, u)); inside(ctx, circlePts(960, 446, wide, 100), (c) => placed(c, (q) => drivingHome(q, t, driveTimes(next)), z, [SUN.x, SUN.y], at)); ctx.restore();
  const mine = 1 - s2(lin(0.3, 0.75, u));
  if (mine > 0) goldCell(ctx, ...at, R, t, mine);
  void one;
});

// ── 1.61, the field under the microscope, then the oval ──
const FIELD = { x: 960, y: 500, r: 640 };
const EIGHT_THERE = [[-0.52, -0.3], [-0.16, -0.52], [0.3, -0.42], [0.62, -0.12], [-0.68, 0.16], [-0.2, 0.06], [0.2, 0.24], [0.5, 0.36]];
const greyField = () => art('1b grey field', 1500, 1400, (c) => {
  form(c, box(0, 0, 1500, 1400), '#6f788c', orb(700, 600, 900, '#a9b0bd', 0.75), sh(1500, 1400, 700, 700, '#3a4154', 0.8));
  const random = prng(1610);
  for (let i = 0; i < 620; i++) {
    const [x, y, r, tone] = [1500 * random(), 1400 * random(), 6 + 26 * random() ** 2, random()];
    form(c, circlePts(x, y, r, 18), ['rgba(60,68,88,0.35)', 'rgba(192,199,209,0.3)', 'rgba(110,120,140,0.4)'][Math.floor(tone * 3)], sh(x - r, y - r, x + r * 0.3, y + r * 0.3, '#d5dae2', 0.4));
  }
  for (let i = 0; i < 46; i++) { const [x, y, a] = [1500 * random(), 1400 * random(), 6.283 * random()]; form(c, limb([[x, y], [x + 50 * Math.cos(a), y + 50 * Math.sin(a)], [x + 96 * Math.cos(a + 0.5), y + 96 * Math.sin(a + 0.5)]], [1.2, 2.6, 1], 16), 'rgba(44,50,70,0.4)'); }
}, 1);
export const greyTimes = (s) => ({ start: s.a, end: s.b, eight: s.w('those eight'), whole: s.w('whole time'), missed: s.w('you missed'), scan: s.w('that scan') });
const OVAL = { x: 1130, y: 420, w: 1150 };
/** Where the oval stands at t: [x, y, w] */
export const ovalNow = (t, when) => { const u = q4(lin(when.missed - 0.55, when.scan + 0.3, t)); return [mix(FIELD.x, OVAL.x, u), mix(FIELD.y, OVAL.y, u), grow(3300, OVAL.w, u) * (1 + 0.012 * lin(when.scan, when.end, t)), u]; };
export function greyAgain(ctx, t, when, { you = 1 } = {}) {
  const [x, y, w, u] = ovalNow(t, when);
  const drift = lin(when.start, when.end, t);
  form(ctx, ALL, '#11162b', orb(OVAL.x, OVAL.y, 1200, '#34405f', 0.85));
  // the wall of a dark room and the desk under the lit picture
  form(ctx, box(-80, 818, W + 160, 340), '#1a2038', sh(OVAL.x, 810, OVAL.x, 960, '#7f8cab', 0.6));
  form(ctx, box(x - w * 0.62, y - w * 0.5, w * 1.24, w * 0.98), '#080b16', sh(x - w * 0.62, y - w * 0.5, x - w * 0.3, y - w * 0.2, '#2f3a57', 0.6));
  form(ctx, box(x - w * 0.6, y - w * 0.48, w * 1.2, w * 0.94), '#0c1122');
  halo(ctx, x, y, w * 0.75, '#aebadb', 0.28);
  const shape = ovalPts(x, y, w, 120);
  const real = s2(lin(0.45, 0.95, u));
  if (real > 0) scan(ctx, x, y, w, { lit: 1, glow: 0 });
  if (real < 1) inside(ctx, shape, (c) => {
    c.save(); c.globalAlpha *= 1 - real;
    const k = mix(1.14, 1.2, drift) * mix(1, 0.62, u);
    // somebody turns the stage and looks: to the right, back, down. They pass all eight
    const [a0, a1] = [when.start + 0.8, when.missed - 0.5];
    const step = (u0, u1) => s2(lin(mix(a0, a1, u0), mix(a0, a1, u1), t));
    const [seekX, seekY] = [-140 * step(0, 0.3) + 270 * step(0.36, 0.72) - 130 * step(0.78, 1.1), 60 * step(0.04, 0.32) - 40 * step(0.4, 0.7) - 90 * step(0.76, 1.05)];
    c.translate(x + seekX * (1 - u), y + seekY * (1 - u)); c.scale(k, k);
    c.drawImage(greyField(), -1010, -720, 2020, 1440);
    EIGHT_THERE.forEach(([a, b], i) => {
      const from = mix(when.eight + 0.6, when.whole + 0.75, i / 7);
      const grey = s2(lin(from, from + 0.7, t));
      const [px, py] = [a * 1000 + 5 * Math.sin(t * 1.1 + i), b * 760 + 5 * Math.cos(t * 0.9 + i)];
      form(c, circlePts(px, py, 24, 24), ['#8b94a6', '#7d869a', '#969eae'][i % 3], sh(px - 24, py - 24, px + 6, py + 6, '#d5dae2', 0.6), sh(px + 26, py + 26, px, py, '#4a5268', 0.5));
      if (grey < 1) goldCell(c, px, py, 24, t + i, 1 - grey);
    });
    c.restore();
  });
  if (you > 0 && u > 0.02) { // you, your nose nearly at the glass
    const h = 1500;
    const [px, py] = [mix(-420, 430, u), mix(1900, 1840, u) + 4 * Math.sin(t * 1.5) - 14 * s2(lin(when.scan, when.end, t))];
    ctx.save(); ctx.globalAlpha *= you;
    personF(ctx, px + 30 * s2(lin(when.scan, when.end, t)), py, h, { ...WHO.you, back: 1, arms: 'none', t, l: 0, r: 1, turn: 0.55, nod: 0.25, lean: 24, shade: 0.9 });
    form(ctx, (c) => blob(c, [[px - 160, 1180, 1], [px - 190, 900], [px - 130, 790], [px - 90, 840], [px - 70, 1180, 1]]), '#7a5a1c', sh(px - 220, 900, px - 120, 960, '#2c2140', 0.9));
    ctx.restore();
  }
  lamp(ctx, mix(960, OVAL.x, u), 430, { a: mix(0.76, 0.5, u), tone: '#20264a', near: 380, far: 1180 });
}
