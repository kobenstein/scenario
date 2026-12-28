// Place two, row 4.07: the schoolyard from straight above on a bright morning. A child writes a 2 as large as a house. Then seven children try to stand in two equal rows, and one is always left over.
// They take hands instead: a ring round a 7, and next to it a ring of eleven. World in metres, X to the right, Y down the picture.
import { art, blob, circlePts, flatLook, form, glide, halo, limb, lin, memo, mix, mixHex, orb, osc, personF, prng, rgba, s2, scaled, sh, W } from '../../../../bausatz/index.mjs';
import { ALL, H } from './s4a_parts.mjs';
import { chalkAt, chalkFigure, chalkLine } from './s4a_numbers.mjs';

const CLOTHES = [['#3f74c4', '#cfe6ff', '#1c2c6a'], ['#2a8a86', '#c5fff0', '#0c3a45'], ['#8a5cc0', '#f0dcff', '#33206a'], ['#cfc6da', '#ffffff', '#6a6292'], ['#4f9a5c', '#e2ffc9', '#17402f'], ['#c4708f', '#ffe6ee', '#54234c'], ['#5a68c8', '#dce3ff', '#1e2566']];
const FALL = [-0.86, 0.62]; // where the morning sun throws every shadow
const SHADOW = '#26214f';

const asphalt = () => art('4a yard from above', 2600, 1500, (c) => { // cracks, patches and leaves, transparent
  const random = prng(1207);
  for (let i = 0; i < 9; i++) {
    let [x, y, a] = [random() * 2600, random() * 1500, random() * 6.28];
    c.strokeStyle = rgba('#201c48', 0.5);
    c.lineWidth = 1.5 + 2 * random();
    c.beginPath();
    c.moveTo(x, y);
    for (let j = 0; j < 14; j++) { a += (random() - 0.5) * 0.9; x += Math.cos(a) * 42; y += Math.sin(a) * 42; c.lineTo(x, y); }
    c.stroke();
  }
  for (let i = 0; i < 90; i++) { // fallen leaves
    const [x, y, r] = [2600 * (1 - random() ** 1.7), 900 * random() ** 1.6, 5 + 6 * random()];
    const tone = ['#b98a5e', '#d8b27a', '#7a8a5a', '#a06a5a'][i % 4];
    c.save();
    c.translate(x, y);
    c.rotate(random() * 6);
    form(c, (q) => blob(q, [[-r, 0, 1], [0, -r * 0.5], [r, 0, 1], [0, r * 0.5]]), tone);
    c.restore();
  }
});

/** One child from straight above. dir = where it looks (0 = up the picture, clockwise), go 0..1 = it runs, hands = [[x, y] | null, …] left and right hand in metres from its middle, low = it squats */
function kid(ctx, i, { dir = 0, go = 0, t = 0, hands = null, low = 0 }) {
  const [base, bright, dark] = CLOTHES[i % 7];
  const step = Math.sin(t * 15 + i * 2);
  ctx.save();
  ctx.rotate(dir);
  for (const side of [-1, 1]) { // shoes
    const y = -0.06 + side * step * 0.24 * go - low * 0.12;
    form(ctx, (q) => q.ellipse(side * 0.13, y, 0.085, 0.16, 0, 0, 7), '#2a2347', sh(0.3, -0.3, 0, 0, bright, 0.5));
  }
  ctx.restore();
  const shoulder = (side) => [Math.cos(dir) * side * 0.25, Math.sin(dir) * side * 0.25];
  for (const [n, side] of [[0, -1], [1, 1]]) {
    const free = [Math.cos(dir) * side * 0.33 + Math.sin(dir) * side * step * 0.24 * go, Math.sin(dir) * side * 0.33 - Math.cos(dir) * side * step * 0.24 * go];
    const [hx, hy] = hands?.[n] ?? free;
    const [sx, sy] = shoulder(side);
    form(ctx, limb([[sx, sy], [mix(sx, hx, 0.5), mix(sy, hy, 0.5)], [hx, hy]], [0.115, 0.095, 0.075], 12), base, sh(0.5, -0.5, -0.1, 0.1, bright, 0.7));
    form(ctx, circlePts(hx, hy, 0.075, 14), ['#c98f6e', '#8a5638', '#e8b999', '#6a3f2c'][i % 4]);
  }
  ctx.save();
  ctx.rotate(dir);
  form(ctx, (q) => q.ellipse(0, 0.02 + 0.06 * low, 0.33, 0.2 + 0.06 * low, 0, 0, 7), base);
  ctx.restore();
  form(ctx, circlePts(0, 0, 0.2, 24), null, orb(0.2, -0.18, 0.34, bright, 0.5));
  const nod = [Math.sin(dir) * 0.09 * (1 + low), -Math.cos(dir) * 0.09 * (1 + low)];
  const cap = CLOTHES[(i * 3 + 2) % 7];
  form(ctx, circlePts(nod[0], nod[1], 0.215, 30), i % 3 ? cap[0] : ['#2b1c20', '#6d4a2c', '#17111c'][i % 9 / 3 | 0], orb(nod[0] + 0.1, nod[1] - 0.12, 0.2, i % 3 ? cap[1] : '#c9a07c', 0.75), sh(nod[0] - 0.24, nod[1] + 0.2, nod[0] + 0.02, nod[1] - 0.02, i % 3 ? cap[2] : '#0f0d18', 0.8));
  if (i % 3) form(ctx, circlePts(nod[0] * 1.3, nod[1] * 1.3, 0.075, 12), bright, sh(nod[0] - 0.1, nod[1] + 0.1, nod[0] + 0.05, nod[1] - 0.05, base, 0.6));
}
const FLAT = memo('4a kid shadow', () => ({ look: flatLook(SHADOW) }));
/** The long shadow at its feet shows the whole child */
function kidShadow(ctx, i, x, y, { go = 0, t = 0, low = 0, up = 0 }) {
  ctx.save();
  ctx.globalAlpha *= 0.62;
  ctx.translate(x, y);
  const long = 2.5 * (1 - 0.45 * low);
  ctx.transform(0.36 * 2.2, 0.5 * 2.2, -FALL[0] * long, -FALL[1] * long, 0, 0);
  personF(ctx, 0, 0, 1, { look: FLAT.look, hair: ['short', 'bob', 'bun', 'curl'][i % 4], ph: (t * 15) / 6.283, amp: go, t, arms: up ? 'hold' : 'down', raise: up, shade: 0 });
  ctx.restore();
}

// ── who stands where ──
const SEVEN = [11.4, 0.1];
const ELEVEN = [17.6, 0.1];
const ring = ([x, y], r, n, i, t) => { const a = (i / n) * 2 * Math.PI - 1.57 + 0.07 * Math.sin(t * 1.3); return [x + Math.cos(a) * r, y + Math.sin(a) * r, a]; };
const rows = (i) => (i < 6 ? [SEVEN[0] - 2.2 + 2.2 * (i % 3), i < 3 ? -1.75 : 1.95] : [SEVEN[0], 0.1]);

export function when(s) {
  const w = (phrase) => s.w(phrase);
  return { a: s.a, two: w('two'), prime: w('prime'), divide: w('divide'), seven: w('seven'), eleven: w('eleven'), e: s.e('4.07') };
}
export function yardFromAbove(ctx, t, s) {
  const m = when(s);
  const [cx, cy, k] = glide(t, [[m.a - 0.6, [-0.8, 0.4, 104]], [m.a + 2.4, [0.2, 0.2, 118]], [m.prime - 1.3, [1.0, 0.1, 122]], [m.prime + 0.1, [SEVEN[0] - 0.4, 0.05, 158]], [m.seven, [SEVEN[0] - 0.2, 0.05, 166]], [m.eleven - 0.1, [SEVEN[0] + 2.6, 0.05, 122]], [m.e + 0.6, [SEVEN[0] + 3, 0.05, 118]]]);
  const at = (x, y) => [W / 2 + (x - cx) * k, H / 2 + (y - cy) * k];
  form(ctx, ALL, '#5b5088', sh(W + 200, -100, 300, 900, '#c79a92', 0.85), orb(W * 0.94, 60, 900, '#ffd0a0', 0.4), sh(-200, H + 200, W * 0.5, 300, '#2c2860', 0.75));
  const ground = asphalt();
  ctx.save();
  ctx.translate(...at(-9, -6));
  ctx.drawImage(ground, 0, 0, 34 * k, 19.6 * k);
  ctx.restore();
  // the lane lines of the yard
  chalkLine(ctx, [[-14, 5.6], [2, 5.5], [24, 5.55]].map(([x, y]) => [...at(x, y), k]), 0.1, { a: 0.5, seed: 4 });

  // the giant 2
  const done = s2(lin(m.a - 0.5, m.prime - 1.0, t)) * 0.999;
  const place = ([u, v]) => [...at(-3.6 + u * 7.4, -3.6 + v * 7.4), k];
  chalkFigure(ctx, place, '2', { to: done, wide: 0.62, a: 1, rough: 0.3 });

  crown(ctx, t, (at(0, 0)[0] - W / 2) * 0.16, true);
  const people = [];
  const [u, v] = chalkAt('2', done);
  const [px, py] = [-3.6 + u * 7.4, -3.6 + v * 7.4];
  people.push({ i: 5, x: px + 0.42, y: py - 0.42, dir: 3.9 + 0.2 * Math.sin(t * 6), low: 1, go: 0, hands: [null, [-0.4, 0.36]], chalk: true });

  // seven of them
  const divided = s2(lin(m.prime + 0.1, m.prime + 0.9, t));
  const joined = lin(m.seven - 0.5, m.seven + 0.12, t);
  const turn = (t - m.prime - 0.6) * 1.05; // the one who is left over: to the upper row, back, to the lower one
  for (let i = 0; i < 7; i++) {
    const from = [SEVEN[0] - 9 - 1.1 * (i % 3) + 0.4 * i, 4.4 - 1.3 * i + 0.4 * (i % 2)];
    const start = m.prime - 1.75 + 0.07 * i;
    const run = s2(lin(start, start + 1.7, t));
    const row = rows(i);
    let [x, y] = [mix(from[0], row[0], run), mix(from[1], row[1], run)];
    let dir = Math.atan2(row[0] - from[0], from[1] - row[1]);
    let go = run > 0 && run < 0.97 ? 1 : 0;
    if (run >= 0.97) dir = mix(dir, i < 3 ? 3.14 : i < 6 ? 0 : 1.57, s2(lin(start + 1.6, start + 1.9, t)));
    if (i === 6 && divided > 0 && turn > 0) {
      const swing = Math.sin(turn * 3.0);
      y += 1.25 * swing * divided;
      x += 0.75 * Math.sin(turn * 1.5) * divided + 0.4 * divided;
      dir = Math.cos(turn * 3) > 0 ? 3.14 : 0;
      go = Math.abs(Math.cos(turn * 3)) * divided;
    }
    const [rx, ry, a] = ring(SEVEN, 2.15, 7, (i * 3) % 7, t);
    const w = s2(joined);
    people.push({ i, x: mix(x, rx, w), y: mix(y, ry, w), dir: w > 0.5 ? a - 1.5708 : dir, go: joined > 0 && joined < 1 ? 1 : go, w: lin(0.85, 1, joined), ring: [SEVEN, 2.15, 7, (i * 3) % 7], waves: i < 6 && divided > 0.9 && joined === 0 ? (0.5 + 0.5 * Math.sin(t * 9 + i * 2)) * s2(lin(m.prime + 0.76, m.prime + 1.05, t)) : 0 });
  }
  // eleven more do the same
  for (let i = 0; i < 11; i++) {
    const start = m.eleven - 0.95 + 0.03 * i;
    const run = lin(start, start + 0.95, t);
    if (run <= 0) continue;
    const [rx, ry, a] = ring(ELEVEN, 3.0, 11, i, t);
    const from = [ELEVEN[0] + 9 + (i % 4), ry * 1.6 + 0.6 * Math.sin(i * 3)];
    const w = s2(run);
    people.push({ i: i + 8, x: mix(from[0], rx, w), y: mix(from[1], ry, w), dir: run > 0.75 ? a - 1.5708 : -1.5708, go: run < 1 ? 1 : 0, w: lin(0.85, 1, run), ring: [ELEVEN, 3.0, 11, i], waves: 0 });
  }
  // the numbers in the rings
  const seven = s2(lin(m.seven + 0.02, m.seven + 0.5, t));
  if (seven > 0) chalkFigure(ctx, ([p, q]) => [...at(SEVEN[0] - 0.82 + p * 2.5, SEVEN[1] - 1.2 + q * 2.4), k], '7', { to: seven * 0.999, wide: 0.27, a: 1, rough: 0.3 });
  const eleven = s2(lin(m.eleven - 0.3, m.eleven + 0.2, t)); // both strokes stand before the camera leaves
  if (eleven > 0) chalkFigure(ctx, ([p, q]) => [...at(ELEVEN[0] - 1.35 + p * 3.4, ELEVEN[1] - 1.6 + q * 3.2), k], '11', { to: eleven * 0.999, wide: 0.32, a: 1, rough: 0.3 });
  // a line between the two rows: this is meant to be a division
  const cut = s2(lin(m.divide - 1.1, m.divide - 0.5, t)) * (1 - s2(lin(m.seven - 0.4, m.seven, t)));
  if (cut > 0) chalkLine(ctx, [[SEVEN[0] - 3.6, 0.12], [SEVEN[0], 0.06], [SEVEN[0] + 3.4, 0.14]].map(([x, y]) => [...at(x, y), k]), 0.13, { to: Math.max(0.02, cut), a: 0.85, seed: 9 });

  const seen = people.filter(({ x }) => Math.abs(x - cx) * k < W / 2 + 420);
  for (const p of seen) scaled(ctx, ...at(p.x, p.y), k, (c) => kidShadow(c, p.i, 0, 0, { go: p.go, t, low: p.low ?? 0, up: p.waves }));
  for (const p of seen) {
    let hands = p.hands ?? null;
    if (p.ring && p.w > 0) { // hand in hand with both neighbours
      const [c, r, n, i] = p.ring;
      const hold = [1, -1].map((side) => { const [nx, ny] = ring(c, r, n, (i + side + n) % n, t); return [((nx - p.x) / 2) * s2(p.w), ((ny - p.y) / 2) * s2(p.w)]; });
      if (p.w > 0.4) hands = [hold[1], hold[0]];
    } else if (p.waves > 0) { const out = Math.min(1, p.waves * 3); hands = [null, [mix(0.33 * Math.cos(p.dir), 0.32, out), (p.i < 3 ? 1 : -1) * (0.3 + 0.22 * p.waves) * out]]; } // they wave the one in the middle away
    scaled(ctx, ...at(p.x, p.y), k, (c) => {
      kid(c, p.i, { dir: p.dir, go: p.go, t, hands, low: p.low ?? 0 });
      if (p.chalk) form(c, limb([[-0.38, 0.34], [-0.5, 0.5]], [0.05, 0.05], 8), '#f7f0e0', sh(-0.6, 0.6, -0.4, 0.4, '#b9a9c9', 0.6));
    });
  }
  if (done < 0.99) for (let i = 0; i < 9; i++) { // chalk dust
    const v = (t * 1.3 + i * 0.37) % 1;
    const [x, y] = at(px + 0.5 * Math.sin(i * 2.4) * v, py + 0.35 * Math.cos(i * 1.7) * v);
    form(ctx, circlePts(x, y, 4 * (1 - v) + 1, 8), rgba('#f4ecdc', 0.6 * (1 - v)));
  }
  crown(ctx, t, (at(0, 0)[0] - W / 2) * 0.16);
}
/** The top of a tree in the upper right corner, nearer to us than everything, and its shadow */
function crown(ctx, t, shift, shadow = false) {
  const lobes = memo('4a crown', () => { const random = prng(88); return Array.from({ length: 34 }, () => [random() * 6.283, Math.sqrt(random()), random()]); });
  const sway = 6 * osc(t, 1, 3, 1.2);
  const [x0, y0] = [1985 + shift * 0.35, -60];
  if (shadow) { // one blot of shade on the ground
    form(ctx, (c) => { for (const [a, d, r] of lobes) { const [x, y, size] = [x0 - 170 + Math.cos(a) * d * 330 - sway, y0 + 150 + Math.sin(a) * d * 230, 50 + 50 * r]; c.moveTo(x + size, y); c.arc(x, y, size, 0, 6.2832); } }, rgba(SHADOW, 0.5));
    return;
  }
  halo(ctx, x0, y0, 560, '#1f1b46', 0.5, { grain: 0.4, op: 'source-over' });
  for (const [a, d, r] of lobes.toSorted((p, q) => q[1] - p[1])) {
    const [x, y, size] = [x0 + Math.cos(a) * d * 330 + sway, y0 + Math.sin(a) * d * 260, 70 + 60 * r];
    form(ctx, circlePts(x, y, size, 26), mixHex('#2c5a58', '#1b2a55', d), orb(x + size * 0.4, y - size * 0.4, size * 1.1, '#c8d08a', 0.7 - 0.3 * d), sh(x - size, y + size, x, y, '#141a40', 0.6));
  }
}
