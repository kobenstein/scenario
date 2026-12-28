// Place two, row 4.14. A campus in the rain at night. A student in violet runs and jumps, over a small puddle, a bigger one, one so wide that he rows with his arms.
// With every jump his coat gets longer and the notebook under his arm thicker. The lens stands just over the water of the widest one, so he jumps twice: above, and upside down in it.
import { art, blob, circlePts, clamp, form, glide, halo, limb, lin, memo, mix, mixHex, orb, personS, plate, prng, rgba, s2, scaled, sh, type, W } from '../../../../bausatz/index.mjs';
import { GOLD, WHO } from './look.mjs';
import { ALL, arm, box, camera, H, shadowOn, way } from './s4a_parts.mjs';
import { rideAt, when as whenRide } from './s4a_stairs.mjs';
import { carpet, STEP } from './s4a_yard.mjs';

const AMBER = ['#c77a35', '#ffc777', '#fff1cf'];
const WET = { deep: '#0b1f2b', dark: '#12303d', base: '#28586a', lit: '#5c97a3' };
export const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.14') - 0.05);
  const a = s.r('4.14');
  return { a, name: a + 0.42, job: w('been'), student: w('student'), jumps: [[a + 0.82, a + 1.2], [a + 1.85, a + 2.4], [a + 3.0, a + 3.8]], e: s.r('4.15') };
};
const camAt = (t, m) => camera({ eye: [glide(t, [[m.a - 1, -0.35], [m.e + 1, 0.3]]), 0.8, glide(t, [[m.a - 1, 4.5], [m.e + 1, 4.05]])], at: [glide(t, [[m.a - 1, -0.35], [m.e + 1, 0.3]]), 0.8, -10], f: 1150 });

// ── what stands there ──
const FACADE = { x: -12.2, z: -16, w: 26, h: 11.4 };
const facade = () => art('4a campus', 1560, 684, (c) => {
  const [stone, stoneLit, stoneDark] = ['#3b6875', '#a9cfca', '#12303e'];
  form(c, [[0, 684], [0, 190], [430, 190], [780, 34], [1130, 190], [1560, 190], [1560, 684]], stone, sh(1560, 200, 500, 500, stoneLit, 0.4), sh(0, 100, 0, 500, stoneDark, 0.45), sh(0, 0, 560, 0, stoneDark, 0.6));
  form(c, [[452, 184], [780, 62], [1108, 184]], mixHex(stone, stoneDark, 0.5), sh(1108, 184, 700, 100, stoneLit, 0.4));
  form(c, circlePts(780, 134, 26, 30), AMBER[1], orb(780, 134, 26, AMBER[2], 0.9)); // the clock
  form(c, box(430, 184, 700, 26), mixHex(stone, stoneLit, 0.35), sh(0, 214, 0, 190, stoneDark, 0.6));
  const window3 = (x, y, w, h, bright) => {
    form(c, (q) => { q.moveTo(x, y + h); q.lineTo(x, y + w / 2); q.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); q.lineTo(x + w, y + h); q.closePath(); }, mixHex('#1a4252', AMBER[0], bright), orb(x + w / 2, y + h * 0.6, h * 0.7, AMBER[1], bright));
    form(c, box(x + w / 2 - 2, y, 4, h), stoneDark);
    form(c, box(x, y + h * 0.5, w, 4), stoneDark);
    form(c, box(x - 7, y + h, w + 14, 8), stoneLit, sh(x - 7, 0, x + w, 0, stoneDark, 0.6));
  };
  const random = prng(19);
  for (const y of [244, 452]) for (let i = 0; i < 10; i++) window3((i < 5 ? 26 : 1154 - 5 * 78) + i * 78, y, 46, y < 300 ? 130 : 150, random() < 0.62 ? 0.75 + 0.25 * random() : 0.05);
  form(c, box(452, 210, 656, 474), mixHex(stone, stoneDark, 0.62)); // the hall behind the columns, its doors stand open and are lit
  form(c, box(700, 330, 160, 354), AMBER[1], orb(780, 600, 220, AMBER[2], 0.9), sh(0, 320, 0, 480, AMBER[0], 0.7));
  form(c, box(776, 330, 8, 354), '#5a3a2a');
  halo(c, 780, 560, 360, AMBER[1], 0.5, { grain: 0.4 });
  for (let i = 0; i < 6; i++) { // six columns
    const x = 470 + i * 114;
    form(c, box(x, 212, 50, 440), stone, sh(x + 50, 0, x + 6, 0, stoneLit, 0.75), sh(x, 0, x + 34, 0, stoneDark, 0.7));
    form(c, box(x - 9, 206, 68, 18), mixHex(stone, stoneLit, 0.4));
    form(c, box(x - 9, 640, 68, 20), mixHex(stone, stoneLit, 0.3));
  }
  for (let i = 0; i < 3; i++) form(c, box(420 - i * 16, 654 + i * 10, 720 + i * 32, 11), mixHex(stone, stoneLit, 0.45 - 0.1 * i), sh(0, 668 + i * 10, 0, 652 + i * 10, stoneDark, 0.5));
}, 1.2);
const treeArt = (kind) => art(`4a rain tree ${kind}`, 700, 900, (c) => {
  const random = prng(31 + kind);
  const branch = (x, y, a, long, w) => {
    const [ex, ey] = [x + Math.cos(a) * long, y + Math.sin(a) * long];
    form(c, limb([[x, y], [mix(x, ex, 0.5) + 8 * (random() - 0.5), mix(y, ey, 0.5)], [ex, ey]], [w, w * 0.8, w * 0.62], 6), '#0f2a35', sh(ex + 20, ey, x - 10, y, '#7fb0a8', 0.35));
    if (long > 40) for (const turn of [-0.52, 0.12, 0.6]) if (random() < 0.86) branch(ex, ey, a + turn * (0.7 + 0.5 * random()), long * (0.64 + 0.14 * random()), w * 0.6);
  };
  branch(350, 900, -Math.PI / 2, 250, 26);
});
const LAMPS = [[3.5, -7], [-8.2, -9.5], [9.6, -12]];
const LAMP = 3.5; // metres high
const cobbles = () => art('4a cobbles', 2000, 2000, (c) => {
  form(c, box(-9, -9, 2018, 2018), WET.deep);
  const random = prng(7);
  for (let j = 0; j < 72; j++) {
    for (let i = -1; i < 56; i++) {
      const [x, y] = [i * 36 + (j % 2) * 18 + 4 * (random() - 0.5), j * 28 + 3 * (random() - 0.5)];
      const tone = mixHex(WET.dark, WET.base, 0.25 + 0.75 * random());
      form(c, (q) => q.roundRect(x + 2, y + 2, 32, 24, 9), tone, sh(x + 40, y + 2, x + 8, y + 20, WET.lit, 0.35 + 0.3 * random()), sh(x, y + 30, x + 16, y + 10, WET.deep, 0.6));
    }
  }
}, 1);
const GROUND = { x: -10, z: -14.5, wide: 20, high: 20 };

/** Sky, building, trees and lamps. mirror = upside down, as it stands in the water */
function campus(c, cam, t, mirror = false) {
  const stand = (X, Z, draw) => { const [x, y, k] = cam.put([X, 0, Z]); c.save(); c.translate(x, y); c.scale(1, mirror ? -1 : 1); draw(c, k); c.restore(); };
  const horizon = H / 2;
  c.save();
  c.translate(0, horizon);
  c.scale(1, mirror ? -1 : 1);
  c.drawImage(memo('4a rain sky', () => plate(W + 200, 760, (x, y) => clamp(0.12 + 0.75 * (y / 760) ** 1.3 + 0.22 * Math.exp(-(((x - 1250) / 620) ** 2))), [[0, '#0d2734'], [0.5, '#1f4f60'], [1, '#5a8f96']], { grain: 0.26, seed: 5 })), -100, -700);
  c.restore();
  stand(FACADE.x, FACADE.z, (q, k) => q.drawImage(facade(), 0, -FACADE.h * k, FACADE.w * k, FACADE.h * k));
  for (const [x, z, h, kind] of [[-7.2, -11, 7.6, 0], [6.6, -10, 8.2, 1], [-11.5, -8, 8.6, 2]]) stand(x, z, (q, k) => q.drawImage(treeArt(kind), (-h * k * 7) / 18, -h * k, (h * k * 7) / 9, h * k));
  LAMPS.forEach(([x, z], i) => stand(x, z, (q, k) => {
    const flick = 1 + 0.03 * Math.sin(t * 13 + i * 5);
    form(q, limb([[0, 0], [0, -LAMP * k]], [0.07 * k, 0.045 * k], 6), '#0c2430', sh(0.08 * k, 0, 0, 0, AMBER[1], 0.6));
    halo(q, 0, -LAMP * k, 2.6 * k, AMBER[0], 0.55 * flick, { grain: 0.4 });
    halo(q, 0, -LAMP * k, 1.0 * k, AMBER[1], 0.95 * flick, { grain: 0.15 });
    form(q, [[-0.17, -0.22], [0.17, -0.22], [0.12, 0.24], [-0.12, 0.24]].map(([a, b]) => [a * k, b * k - LAMP * k]), AMBER[2]);
    form(q, [[-0.24, -0.2], [0, -0.42], [0.24, -0.2]].map(([a, b]) => [a * k, b * k - LAMP * k]), '#0c2430', sh(0.2 * k, 0, 0, 0, AMBER[1], 0.5));
  }));
}

// ── the puddles, outlines on the ground in metres ──
const ragged = (x, z, rx, rz, seed) => Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * 2 * Math.PI; const r = 1 + 0.1 * Math.sin(a * 3 + seed) + 0.06 * Math.sin(a * 7 + seed * 2); return [x + Math.cos(a) * rx * r, 0, z + Math.sin(a) * rz * r]; });
const PUDDLES = [ragged(-3.72, -2.75, 0.42, 0.3, 1), ragged(-1.96, -1.1, 0.6, 0.38, 4), [[-0.86, 0.35], [-0.62, -0.02], [-0.1, -0.2], [0.34, -0.12], [0.66, 0.22], [1.15, 0.72], [1.62, 1.5], [1.9, 2.8], [1.4, 4], [-1.9, 4], [-2.0, 2.6], [-1.72, 1.5], [-1.25, 0.8]].map(([x, z]) => [x, 0, z])];

// ── him ──
const TRACK = (m) => [[m.a - 0.6, [-7.6, -3.7, 0]], [m.jumps[0][0], [-4.3, -2.95, 2]], [m.jumps[0][1], [-3.14, -2.5, 2.12]], [m.jumps[1][0], [-2.72, -1.2, 3.5]], [m.jumps[1][1], [-1.2, -0.95, 3.62]], [m.jumps[2][0], [-1.05, 0.36, 5]], [m.jumps[2][1], [0.84, 0.5, 5.1]], [m.jumps[2][1] + 0.5, [1.12, 0.55, 5.6]], [m.e + 1, [1.2, 0.56, 5.75]]];
/** Where he is and what he has become after so many jumps */
function him(t, m) {
  const [x, z, ph] = glide(t, TRACK(m));
  let [y, air, old] = [0, 0, 0];
  m.jumps.forEach(([from, to], i) => {
    const v = lin(from, to, t);
    if (v > 0 && v < 1) { y = [0.22, 0.32, 0.44][i] * 4 * v * (1 - v); air = Math.sin(Math.PI * v) ** 0.5; }
    old += s2(lin(mix(from, to, 0.25), to + 0.05, t));
  });
  const [from, to] = m.jumps[2];
  const spin = 2 * Math.PI * 3 * lin(from - 0.05, to + 0.42, t) ** 0.85; // three times round
  const row = s2(lin(from - 0.05, from + 0.15, t)) * (1 - s2(lin(to, to + 0.42, t)));
  return { x, y, z, ph, air, old, spin, row, last: lin(from, to, t), stop: s2(lin(m.jumps[2][1] + 0.05, m.jumps[2][1] + 0.55, t)) };
}
/** old 0..3 = how many jumps lie behind him: the coat longer, the book thicker */
function student(c, t, p) {
  const { look, hair } = WHO.alpoge;
  const { air, old, stop, ph } = p;
  const land = Math.exp(-9 * Math.max(0, t - p.landed)) * (t > p.landed ? 1 : 0);
  const { row, spin } = p; // in the last jump his arms go round
  const lean = 0.2 * (1 - stop) - 0.16 * air * (p.last > 0 ? 1 : 0.4);
  const swing = 0.9 * Math.sin(ph * 2 * Math.PI) * (1 - stop);
  const round = (shoulder, a, long = 262) => [shoulder[0] + long * Math.cos(a), shoulder[1] + long * Math.sin(a)];
  const far = [16, -764];
  const near = [-10, -762];
  c.translate(0, 26 * land);
  c.rotate(0.07 * Math.sin(spin * 0.5) * row);
  arm(c, look, far, round(far, 1.45 - swing + spin + 1.9 * row), { far: true, bend: -1, rim: 1, lit: 0.9 });
  const long = 92 * old; // hem of the coat below the one he had as a boy
  const trail = 60 * air + 34 * (1 - stop);
  const flap = 14 * Math.sin(t * 12) * (1 - stop) + 5 * Math.sin(t * 2.3);
  if (long > 1) form(c, (q) => blob(q, [[-80, -520], [70, -520], [104, -330, 1], [112 - trail * 0.4, -292 + long * 0.5], [92 - trail * 0.6, -262 + long, 1], [-20 - trail, -250 + long + flap * 0.4], [-128 - trail * 1.7, -262 + long * (1 - 0.3 * air) - 24 * air + flap, 1], [-120 - trail * 0.7, -330]]), mixHex(look.coat[0], look.coat[2], 0.32), sh(130, 0, 20, -60, look.coat[1], 0.75), sh(-160 - trail, 0, -30, -80, look.coat[2], 0.8));
  personS(c, 0, 0, 1000, { look, hair, t, ph, amp: mix(1, 0, stop), bow: Math.max(0, lean), lean: lean < 0 ? -lean * 2 : 0, nod: 0.1 + 0.15 * air, turn: mix(1, 0.35, stop), arms: 'none', wind: 0.5 * air + 0.3 * (1 - stop), l: 0.18, r: 1, shade: 0.8 });
  if (long > 1) form(c, (q) => blob(q, [[-96, -470], [20, -470], [96, -400], [88 - trail * 0.3, -300 + long * 0.4], [30 - trail * 0.5, -262 + long * 0.92, 1], [-60 - trail, -256 + long * 0.94 + flap * 0.4], [-122 - trail * 1.5, -276 + long * (0.94 - 0.3 * air) - 20 * air + flap, 1], [-116 - trail * 0.6, -350]]), look.coat[0], sh(104, 0, 40, -30, look.coat[1], 0.7), sh(-150 - trail, 0, -50, -60, look.coat[2], 0.75));
  // the notebook, held under the near arm. In the last jump it swings along below the shoulder, only the far arm goes all the way round: his face stays free
  const sways = 0.85 * Math.sin(spin) * row;
  const palm = round(near, 1.095 + sways, mix(227, 266, row));
  const thick = 20 + 27 * old;
  arm(c, look, near, palm, {
    bend: 1, rim: 1, lit: 1,
    held: (q, [px, py]) => {
      q.save();
      q.translate(px, py);
      q.rotate(sways - 0.24);
      form(q, box(-104, -thick / 2, 190, thick), '#efe3c6', sh(86, 0, -20, 0, '#fff8e6', 0.8), sh(0, thick, 0, -thick / 3, '#8f7a8c', 0.7));
      for (let y = -thick / 2 + 8; y < thick / 2 - 4; y += 9) form(q, box(-100, y, 184, 2.5), '#b5a294');
      for (const side of [-1, 1]) form(q, box(-110, side * (thick / 2) - 5, 202, 10), '#8d2f58', sh(92, 0, 0, 0, '#ffb6c0', 0.6));
      form(q, box(-112, -thick / 2 - 5, 12, thick + 10), '#7a244b');
      q.restore();
    },
  });
}
/** Drops that jump away where he comes down */
function splash(ctx, cam, t, from, [x, z], size) {
  const v = t - from;
  if (v < 0 || v > 0.55) return;
  const random = prng(Math.round(from * 10));
  for (let i = 0; i < 26; i++) {
    const [a, up, far] = [random() * Math.PI, 1.2 + 2.2 * random(), 0.4 + 1.3 * random()];
    const y = up * v * size - 6 * v * v;
    if (y < 0) continue;
    const [px, py, k] = cam.put([x + Math.cos(a) * far * v * size * 1.6, y, z + 0.2 * Math.sin(a)]);
    form(ctx, circlePts(px, py, k * 0.018 * (1 - v), 8), i % 3 ? '#cfeae4' : AMBER[1]);
  }
}
const RAIN = memo('4a rain', () => { const r = prng(90); return Array.from({ length: 150 }, () => [r(), r(), r()]); });
/** Rings where drops hit the water */
function rings(ctx, cam, t) {
  for (let i = 0; i < 34; i++) {
    const beat = t * 1.7 + i * 0.618;
    const v = beat % 1;
    const random = prng(Math.floor(beat) * 40 + i);
    const [x, z] = [-1.8 + 3.5 * random(), 0.1 + 2.7 * random()];
    const [px, py, k] = cam.put([x, 0, z]);
    ctx.strokeStyle = rgba('#d6efe9', 0.5 * (1 - v));
    ctx.lineWidth = 1.6;
    const r = 0.13 * k * Math.sqrt(v);
    ctx.beginPath();
    ctx.ellipse(px, py, r, Math.max(0.6, (r * 0.8 * k) / 1150), 0, 0, 7);
    ctx.stroke();
  }
}
/** LEVENT ALPÖGE on a cloth that hangs from the lamp post next to us, rolled up at first */
function banner(ctx, t, m) {
  const down = s2(lin(m.name - 0.28, m.name + 0.22, t));
  const sway = 5 * Math.sin(t * 1.9) * down;
  const post = 1808;
  halo(ctx, post - 40, -40, 620, AMBER[1], 0.5, { grain: 0.3 });
  form(ctx, limb([[post, -90], [post + 4, H + 90]], [23, 34], 8), '#0d2632', sh(post - 30, 0, post + 14, 0, AMBER[1], 0.45), sh(post + 34, 0, post, 0, '#04121a', 0.8));
  form(ctx, limb([[post, 56], [1306, 50]], [9, 7], 6), '#0d2632', sh(0, 40, 0, 62, AMBER[1], 0.6));
  const low = mix(74, 352, down);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(1330, 56);
  ctx.lineTo(1776, 56);
  ctx.quadraticCurveTo(1780, 200, 1774 + sway, low);
  ctx.quadraticCurveTo(1552 + sway, low + 12, 1332 + sway, low);
  ctx.quadraticCurveTo(1326, 200, 1330, 56);
  ctx.closePath();
  ctx.clip();
  form(ctx, box(1300, 40, 500, 340), '#e9dcc0', sh(1700, 30, 1400, 340, '#fff6df', 0.7), sh(1310, 380, 1500, 200, '#97868f', 0.6));
  type(ctx, 'LEVENT', 1553 + sway * 0.4, 146, { size: 104, align: 'center', color: '#43297f' });
  type(ctx, 'ALPÖGE', 1553 + sway * 0.6, 262, { size: 104, align: 'center', color: '#43297f' });
  type(ctx, 'MATHEMATICIAN', 1553 + sway * 0.8, 322, { size: 40, font: 'sans', weight: 600, sp: 3, align: 'center', color: '#43297f', a: s2(lin(m.job - 0.02, m.job + 0.3, t)) });
  ctx.restore();
  form(ctx, limb([[1322 + sway, low + 4], [1552 + sway, low + 14], [1784 + sway, low + 4]], [9, 9, 9], 6), '#5b3a94', sh(1784, 0, 1500, 0, '#e9d2ff', 0.5));
}
/** Row 4.14 */
export function puddles(ctx, t, s) {
  const m = when(s);
  const cam = camAt(t, m);
  const p = { ...him(t, m), landed: m.jumps.reduce((last, [, to]) => (t > to ? to : last), -99) };
  const tall = 1.56 + 0.1 * p.old;
  const body = (c) => scaled(c, 0, 0, 1, (q) => student(q, t, p));
  campus(ctx, cam, t);
  form(ctx, box(-90, H / 2 + 24, W + 180, H), WET.dark);
  carpet(ctx, cam, cobbles(), GROUND);
  form(ctx, box(-90, H / 2 + 20, W + 180, 90), null, sh(0, H / 2 + 20, 0, H / 2 + 110, '#4d8089', 0.55));
  for (const [x, z] of LAMPS) { // the light lies on the wet stones as a long shine towards us
    const [px, py, k] = cam.put([x, 0, z]);
    halo(ctx, px, py + 14, 3.2 * k, AMBER[0], 0.75, { flat: 0.2, grain: 0.5 });
    for (let i = 0; i < 9; i++) { const [a, b] = [cam.put([x * (1 - i * 0.04), 0, z + 0.8 + i * 0.85]), 0.1 + 0.05 * Math.sin(i * 3 + t * 2)]; if (a[3] > 1.2) halo(ctx, a[0], a[1], a[2] * (0.55 + b), AMBER[1], 0.3 - 0.022 * i, { flat: 0.16, grain: 0.6 }); }
  }
  shadowOn(ctx, cam, [p.x, 0, p.z], tall, [-0.75, 0.55], (c) => form(c, (q) => blob(q, [[-70, 0], [-130, -300], [-110, -760], [0, -1000], [100, -760], [110, -300], [60, 0]]), '#061822'), 0.6 * (1 - 0.5 * p.air));
  // water: the same picture once more, upside down
  ctx.save();
  ctx.beginPath();
  for (const outline of PUDDLES.slice(0, 2)) { const pts = cam.outline(outline); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  const big = cam.outline(PUDDLES[2]);
  big.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.clip();
  campus(ctx, cam, t, true);
  const [fx, fy, fk] = cam.put([p.x, 0, p.z]);
  ctx.save();
  ctx.translate(fx, fy + p.y * fk);
  ctx.scale((tall * fk) / 1000, (-tall * fk) / 1000);
  body(ctx);
  ctx.restore();
  form(ctx, ALL, rgba('#0c2a38', 0.24), sh(0, H + 60, 0, 760, '#08202c', 0.6));
  for (let i = 0; i < 26; i++) { // slow ripples break the mirror
    const z = 0.1 + 2.9 * ((i / 26 + t * 0.018) % 1);
    const [, y, k] = cam.put([0, 0, z]);
    const x = 960 + 700 * Math.sin(i * 2.7) + 30 * Math.sin(t + i);
    form(ctx, (q) => q.ellipse(x, y, 0.42 * k, 0.006 * k, 0, 0, 7), rgba(i % 3 ? '#a9d3d0' : '#0c2a38', 0.3));
  }
  glints(ctx, cam, t);
  rings(ctx, cam, t);
  ctx.restore();
  for (const outline of PUDDLES) { const pts = cam.outline(outline); ctx.strokeStyle = rgba('#bfe2dc', 0.65); ctx.lineWidth = 2.5; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); }
  m.jumps.forEach(([from, to], i) => { const at = glide(to, TRACK(m)); const off = glide(from, TRACK(m)); splash(ctx, cam, t, to, at, 0.8 + 0.3 * i); splash(ctx, cam, t, from, off, 0.5); });
  scaled(ctx, fx, fy - p.y * fk, (tall * fk) / 1000, (c) => student(c, t, p));
  banner(ctx, t, m);
  ctx.save(); // rain, near and far
  ctx.lineCap = 'round';
  for (const [a, b, c] of RAIN) {
    const deep = 0.35 + 0.65 * c;
    const y = ((b + t * (1.5 + 1.1 * deep)) % 1) * (H + 260) - 130;
    const x = a * (W + 300) - 60 - y * 0.1;
    ctx.strokeStyle = rgba('#d5ece8', 0.12 + 0.24 * c);
    ctx.lineWidth = 1 + 1.8 * c;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 11 * deep, y + 105 * deep);
    ctx.stroke();
  }
  ctx.restore();
}
/** The lamp in the water: golden bars, one under the other, that tremble. The step from 4.13 turns into them */
export const glintAt = (cam) => { const [x, , k] = cam.put([LAMPS[0][0], 0, LAMPS[0][1]]); return [x, H / 2 + (0.8 + LAMP) * k]; };
function glints(ctx, cam, t) {
  const [x, y] = glintAt(cam);
  halo(ctx, x, y, 250, AMBER[1], 0.6, { flat: 0.8, grain: 0.3 });
  for (let i = -4; i <= 4; i++) {
    const w = (92 - 15 * Math.abs(i)) * (1 + 0.16 * Math.sin(t * 3.1 + i * 2));
    form(ctx, (q) => q.ellipse(x + 9 * Math.sin(t * 2.2 + i * 1.7), y + i * 19, w, 7.5, 0, 0, 7), i % 2 ? GOLD.base : GOLD.light);
  }
}
/** From 4.13: the golden step under his shoe trembles and is a lamp in the water, and round it the puddle opens with everything that stands in it */
export const intoWater = way(0.45, 1.1, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const cam = rideAt(t, whenRide(s));
  const [a, b, d] = [[-STEP.wide, -STEP.high * 9, STEP.deep * 8], [-STEP.wide, -STEP.high * 9, STEP.deep * 9], [-STEP.wide, -STEP.high * 9 - STEP.thick, STEP.deep * 9]].map((p) => cam.put(p));
  const start = [(clamp(a[0], 0, W) + clamp(b[0], 0, W)) / 2, (a[1] + d[1]) / 2];
  const half = [Math.abs(clamp(b[0], -60, W + 60) - clamp(a[0], -60, W + 60)) / 2, Math.abs(d[1] - b[1]) / 2 + 6];
  const goal = glintAt(camAt(t, when(next)));
  const v = s2(u);
  const [x, y] = [mix(start[0], goal[0], v), mix(start[1], goal[1], v)];
  const zoom = Math.exp((1 - v) * Math.log(8.5));
  ctx.save();
  ctx.translate(start[0], start[1]);
  ctx.scale(1 + 0.5 * v, 1 + 0.5 * v);
  ctx.translate(-start[0], -start[1]);
  before(ctx);
  ctx.restore();
  const grow = s2(lin(0.12, 1, u));
  const [w, h] = [mix(half[0], 2500, grow ** 1.6), mix(half[1], 1650, grow ** 1.5)];
  const edge = Array.from({ length: 80 }, (_, i) => { // the outline of water that runs over the picture
    const q = (i / 80) * 2 * Math.PI;
    const [cos, sin] = [Math.cos(q), Math.sin(q)];
    const flat = 1 / Math.max(Math.abs(cos), Math.abs(sin)); // the step has corners, the puddle does not
    const r = mix(flat, 1 + 0.13 * Math.sin(3 * q + 1) + 0.07 * Math.sin(7 * q + t * 5), s2(lin(0, 0.35, u)));
    return [x + cos * w * r, y + sin * h * r];
  });
  ctx.save();
  ctx.beginPath();
  edge.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.clip();
  const melts = lin(0, 0.14, u); // first the step itself turns liquid, then one sees into it
  if (melts >= 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(zoom, zoom);
    ctx.translate(-goal[0], -goal[1]);
    after(ctx);
    ctx.restore();
  }
  const gold = melts * (1 - s2(lin(0.14, 0.42, u)));
  if (gold > 0) form(ctx, ALL, rgba(GOLD.base, gold), sh(0, y - h, 0, y + h, GOLD.light, 0.6 * gold));
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= melts * (1 - s2(lin(0.75, 1, u)));
  ctx.strokeStyle = mixHex(GOLD.light, '#d7f0ea', Math.round(v * 12) / 12);
  ctx.lineWidth = 5;
  ctx.beginPath();
  edge.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  return null;
});
/** Stones along the front edge of the widest puddle, for the way into the keys: [x, y, half width, half height] */
export function kerb(t, s, count) {
  const cam = camAt(t, when(s));
  return Array.from({ length: count }, (_, i) => { const [x, y, k] = cam.put([mix(-2.2, 2.2, (i + 0.5) / count), 0, -0.28 + 0.05 * Math.sin(i * 1.9)]); return [x, y, (2.2 / count) * k, 0.03 * k + 5]; });
}
