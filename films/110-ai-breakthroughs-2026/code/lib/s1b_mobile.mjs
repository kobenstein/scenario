// Rows 1.62 and 1.63: the finished room, seen from the empty cot. A hand hangs a mobile on the hook and lets go. A whale, a stone, a car, a star, a lung turn under the ceiling, the thread in the middle is empty.
// Then the mobile stops as if it waited, and the line lies down under the empty thread, bends into a shape, throws it away, bends the next.
// We look straight up: X right, Y down the picture, Z metres above our eyes. Everything runs towards the middle of the ring, MID.
import {
  art, blob, circlePts, clamp, form, limb, lin, memo, mix, orb, prng, q4, rgba, ring as swing, s2, sh, spline, H, W,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { WHO } from './look.mjs';
import './s1a_lungs.mjs'; // before s1a_papers.mjs: the two know each other, and only this order works when part 1b is built alone
import { LOBES, PIPE } from './s1a_papers.mjs';
import { greyAgain, greyTimes, ovalNow } from './s1b_chip.mjs';
import { ALL, grow, inside, lamp, motes, still, way } from './s1b_kit.mjs';
import { ovalPts } from './scan.mjs';

const MID = [960, 400]; // part 2a begins with a die in the same place
const R = 210;
const F = 900;
const up = ([X, Y, Z], [ox, oy] = [0, 0]) => [MID[0] + ((X + ox) * F) / Z, MID[1] + ((Y + oy) * F) / Z];
const quad = (list, off) => list.map((p) => up(p, off));
const WOOD = { base: '#ecd9bd', lit: '#fffaf0', deep: '#a98268' };

// the end is the hard cut into part 2, also when part 1b is built alone
export const mobileTimes = (s) => ({ start: s.a, end: Math.min(s.b, s.w('make something new') + 1.79), hook: s.w('something') - 0.05, off: s.w('something') + 0.4, line: s.w('could a machine') - 0.06, make: s.w('make something new'), too: s.w('something new') + 0.9 });

// ── the room ──
const [L, RIGHT, TOP, LOW, HIGH] = [-1.5, 2.0, -0.78, 1.5, 2.0];
const room = () => art('1b ceiling', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  form(c, ALL, '#d98f68');
  // walls run up to the ceiling: the left one lies in shade round its window, the right one in the sun
  form(c, quad([[L, TOP, HIGH], [L, LOW, HIGH], [L, LOW, 0.5], [L, TOP, 0.5]]), '#dd9674', sh(-80, 0, 330, 0, '#b87468', 0.6));
  form(c, quad([[RIGHT, TOP, HIGH], [RIGHT, LOW, HIGH], [RIGHT, LOW, 0.5], [RIGHT, TOP, 0.5]]), '#f0a878', sh(1860, 0, 2100, 0, '#ffe2b4', 0.8));
  form(c, quad([[L, TOP, HIGH], [RIGHT, TOP, HIGH], [RIGHT, TOP, 0.5], [L, TOP, 0.5]]), '#e29a70', sh(W, -40, 500, 20, '#ffd9a8', 0.8));
  form(c, quad([[L, LOW, HIGH], [RIGHT, LOW, HIGH], [RIGHT, LOW, 0.5], [L, LOW, 0.5]]), '#cf8a68');
  // the ceiling
  const roof = quad([[L, TOP, HIGH], [RIGHT, TOP, HIGH], [RIGHT, LOW, HIGH], [L, LOW, HIGH]]);
  form(c, roof, '#f3b78c', orb(420, 330, 900, '#fff0cf', 0.95), sh(1980, 1100, 1100, 620, '#c77f68', 0.6));
  // light of the window lies on it, with the cross of its bars
  c.save(); c.globalCompositeOperation = 'screen';
  for (const [a, b] of [[-0.42, 0.1], [0.16, 0.68]]) for (const [n, m] of [[-1.3, -0.3], [-0.24, 0.9]]) form(c, quad([[n, a, HIGH], [m, a - 0.12, HIGH], [m, b - 0.12, HIGH], [n, b, HIGH]]), 'rgba(255,214,150,0.32)', sh(300, 0, 1300, 0, '#fff0c8', 0.55));
  c.restore();
  // moulding
  for (const [a, b, colour] of [[[L, TOP], [RIGHT, TOP], '#ffe9cf'], [[RIGHT, TOP], [RIGHT, LOW], '#fff3dc'], [[RIGHT, LOW], [L, LOW], '#d79a7c'], [[L, LOW], [L, TOP], '#c98a74']]) form(c, limb([up([...a, HIGH]), up([...b, HIGH])], [9, 9], 6), colour);
  // the window in the left wall, bright, with bars
  const win = (y0, y1, z0, z1, colour, ...steps) => form(c, quad([[L, y0, z0], [L, y1, z0], [L, y1, z1], [L, y0, z1]]), colour, ...steps);
  win(-0.42, 0.98, 0.6, 1.72, '#fff6e6');
  win(-0.36, 0.25, 0.6, 1.66, '#cfeaf6', sh(-60, 0, 240, 0, '#ffffff', 0.8)); win(0.31, 0.92, 0.6, 1.66, '#d8eef0', sh(-60, 700, 240, 400, '#ffffff', 0.8));
  // the hook with its rose
  form(c, circlePts(...MID, 40, 40), '#fff0dc', sh(1010, 450, 960, 400, '#c98a74', 0.7));
}, 1);
// ── things cut out of paper, 260 units wide, middle 0, 0 ──
const PAPER = {
  whale: ['#5f8fbf', '#d3ecff', '#33527f'],
  stone: ['#8d9b86', '#e9f0d2', '#4f5f58'],
  car: ['#3f8f92', '#c4f0e2', '#1f5460'],
  star: ['#a99ad6', '#f1eaff', '#5d4f94'],
  lung: ['#d58ca0', '#ffe0e2', '#8a4c70'],
};
const starPath = (r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const far = i % 2 ? r * 0.47 : r; return [far * Math.cos(a), far * Math.sin(a), 1]; });
const SHAPES = () => memo('1b cut shapes', () => ({
  whale: [(c) => blob(c, [[-124, 6], [-112, -34], [-60, -54], [10, -48], [66, -20], [92, -22], [104, -58, 1], [132, -52], [122, -14], [132, 18], [106, 26], [86, 6], [44, 34], [-20, 50], [-84, 46]])],
  stone: [(c) => blob(c, [[-112, 10], [-104, -48], [-40, -74], [46, -76], [104, -40], [116, 24], [70, 66], [-30, 72], [-90, 56]])],
  car: [(c) => blob(c, [[-124, 40, 1], [-122, 2], [-96, -14], [-66, -20], [-38, -62], [34, -64], [70, -18], [112, -8], [126, 14], [124, 40, 1]]), (c) => c.ellipse(-68, 40, 27, 27, 0, 0, 6.29), (c) => c.ellipse(70, 40, 27, 27, 0, 0, 6.29)],
  star: [(c) => blob(c, starPath(118))],
  lung: [...LOBES.map((lobe) => (c) => blob(c, lobe.map(([x, y]) => [x * 0.62, y * 0.62 + 4]))), limb(PIPE.map(([x, y]) => [x * 0.62, y * 0.62 + 4]), [11, 11, 12], 20)],
}));
const NAMES = ['star', 'car', 'lung', 'stone', 'whale'];
const cut = (name) => art(`1b cut ${name}`, 320, 320, (c) => {
  c.translate(160, 160);
  const [base, light, deep] = PAPER[name];
  for (const shape of SHAPES()[name]) { c.save(); c.translate(3.5, 4.5); form(c, shape, deep); c.restore(); }
  for (const shape of SHAPES()[name]) form(c, shape, base, sh(-150, -110, 40, 40, light, 0.8), sh(140, 130, 40, 20, deep, 0.45));
  const drawn = (points, r = 2.6) => form(c, limb(points, points.map((_, i) => (i === 0 || i === points.length - 1 ? r * 0.5 : r)), 24), light);
  if (name === 'whale') { for (let i = 0; i < 5; i++) drawn([[-108 + i * 9, 20 + i * 5], [-70 + i * 8, 26 + i * 4], [-34 + i * 5, 20 + i * 5]], 2); form(c, circlePts(-82, -4, 6, 16), deep); drawn([[-8, 24], [14, 58], [40, 66]], 5); }
  if (name === 'stone') { for (const [a, b] of [[[-78, 2], [-46, -42]], [[-46, -42], [50, -40]], [[50, -40], [84, 4]], [[84, 4], [48, 40]], [[48, 40], [-48, 40]], [[-48, 40], [-78, 2]], [[-78, 2], [-16, 0]], [[-16, 0], [20, 0]], [[20, 0], [84, 4]], [[-46, -42], [-16, 0]], [[48, 40], [20, 0]]]) drawn([a, b], 2.8); }
  if (name === 'car') { form(c, (q) => blob(q, [[-52, -20, 1], [-32, -50], [-6, -52, 1], [-6, -20, 1]]), light); form(c, (q) => blob(q, [[4, -20, 1], [4, -52, 1], [28, -52], [52, -20, 1]]), light); for (const x of [-68, 70]) form(c, circlePts(x, 40, 11, 20), light); }
  if (name === 'star') for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; drawn([[0, 0], [92 * Math.cos(a), 92 * Math.sin(a)]], 2.4); }
  if (name === 'lung') for (const s of [-1, 1]) for (const [x, y] of [[-26, -30], [-46, 6], [-40, 44]]) drawn([[s * 14, -20], [s * (14 - x) * 0.6, y * 0.6 - 6], [-s * x + s * 8, y]], 2.4);
}, 1.6);
const dark = (name) => art(`1b cut shadow ${name}`, 320, 320, (c) => { c.translate(160, 160); for (const shape of SHAPES()[name]) form(c, shape, '#7a3f4e'); }, 0.8);

// ── the mobile ──
/** Turn of the ring: it starts when the hand lets go, stops as if it waited. A fifth of a turn: afterwards the next one hangs where the last one was */
const turned = (t, when) => ((2 * Math.PI) / 5) * (1.5 * kfSmooth(lin(when.off, when.line + 0.35, t)) - 0.5) ;
const kfSmooth = (u) => u * u * u * (u * (u * 6 - 15) + 10);
function mobile(ctx, t, when, { hang = 1 } = {}) {
  const loose = Math.max(0, t - when.off);
  const rise = s2(lin(when.start - 0.2, when.hook + 0.2, t));
  const size = mix(1.2, 1, rise); // it goes up to the hook, away from us
  const wobble = 26 * swing(loose, 0.62, 1.25) + (loose > 0 ? 3 * Math.sin(t * 1.3) * lin(1.5, 2.5, loose) * (1 - lin(when.too, when.end, t)) : 0);
  const held = 1 - s2(lin(when.hook - 0.1, when.hook + 0.3, t));
  const c0 = [MID[0] + 26 * held * Math.sin(t * 2.1) + 0.5 * wobble, MID[1] - 16 * held + 0.18 * wobble];
  const turn = turned(t, when);
  const end = lin(when.end - 0.6, when.end, t);
  const mid = [mix(c0[0], MID[0], end), mix(c0[1], MID[1], end)];
  const spots = NAMES.map((name, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5 + turn;
    const r = size * R;
    const on = [mid[0] + r * Math.cos(a), mid[1] + r * Math.sin(a)];
    const far = size * (346 + 10 * Math.sin(i * 2.2));
    const lag = 0.09 * Math.cos(turn * 5) * lin(0, 0.6, loose);
    const at = [mid[0] + far * 1.12 * Math.cos(a - lag) + 1.5 * wobble, mid[1] + far * 0.93 * Math.sin(a - lag) + 0.5 * wobble + 4 * Math.sin(t * 1.1 + i)];
    return { name, a, on, at, lean: 0.1 * Math.sin(t * 0.9 + i * 1.7) + 0.012 * wobble, k: size * 0.8 };
  });
  return { mid, r: size * R, spots, thread: [mid[0] + 1.1 * wobble + 5 * Math.sin(t * 1.4), mid[1] + size * 150], size, hang };
}
function shadows(ctx, m) {
  // the sun stands low in the window on the left: their shadows lie on the ceiling, larger and further to the right
  const [ox, oy, k] = [236, 92, 0.86];
  const place = ([x, y]) => [MID[0] + (x - MID[0]) * k + ox, MID[1] + (y - MID[1]) * k + oy];
  const sheet = still(3, (c) => {
    c.lineWidth = 15; c.strokeStyle = '#7a3f4e'; const [x, y] = place(m.mid); c.beginPath(); c.arc(x, y, m.r * k, 0, 6.29); c.stroke();
    for (const one of m.spots) { const [px, py] = place(one.at); c.save(); c.translate(px, py); c.rotate(one.lean); const w = 320 * one.k * 1.02; c.drawImage(dark(one.name), -w / 2, -w / 2, w, w); c.restore(); }
  });
  ctx.save(); ctx.globalAlpha *= 0.3; ctx.drawImage(sheet, 0, 0); ctx.restore();
}
function hung(ctx, m) {
  const thread = (a, b, w = 2.6) => form(ctx, limb([a, b], [w, w], 4), '#fff6e4');
  for (const one of m.spots) thread(one.on, MID.map((v, i) => mix(m.mid[i], v, 0.6)), 1.8); // up to the hook
  // the ring: bent wood, light from the left
  const band = (r, wide) => (c) => { c.arc(...m.mid, r + wide / 2, 0, 6.2832); c.moveTo(m.mid[0] + r - wide / 2, m.mid[1]); c.arc(...m.mid, r - wide / 2, 0, 6.2832, true); };
  form(ctx, band(m.r, 27), WOOD.deep);
  form(ctx, band(m.r + 1, 20), WOOD.base, sh(m.mid[0] - m.r, m.mid[1] - 60, m.mid[0] + 60, m.mid[1] + 40, WOOD.lit, 0.9), sh(m.mid[0] + m.r + 10, m.mid[1] + 120, m.mid[0] + 40, m.mid[1], WOOD.deep, 0.6));
  for (const one of m.spots) {
    form(ctx, circlePts(...one.on, 11, 20), '#c58a68', sh(one.on[0] - 12, one.on[1] - 8, one.on[0] + 4, one.on[1] + 3, '#fff0d8', 0.9));
    thread(one.on, one.at);
    ctx.save(); ctx.translate(...one.at); ctx.rotate(one.lean); const w = 320 * one.k; ctx.drawImage(cut(one.name), -w / 2, -w / 2, w, w); ctx.restore();
  }
  // the fifth thread hangs in the middle, with an empty loop at its end
  const [x, y] = m.thread;
  form(ctx, limb([m.mid, [mix(m.mid[0], x, 0.4) + 3, mix(m.mid[1], y, 0.5)], [x, y]], [3, 3, 3], 24), '#fffaf0', sh(x + 20, 0, x - 3, 0, '#c98a74', 0.5));
  ctx.save(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#fffaf0'; ctx.beginPath(); ctx.ellipse(x, y + 13, 9, 13, 0.1, 0, 6.29); ctx.stroke(); ctx.restore();
  form(ctx, circlePts(...m.mid, 13, 24), '#c58a68', sh(m.mid[0] - 14, m.mid[1] - 10, m.mid[0] + 4, m.mid[1] + 4, '#fff0d8', 0.9));
}
/** The hand that holds it by its hook. It lies above the ring, further away from us */
function hanger(ctx, t, when, m) {
  const go = q4(lin(when.off + 0.12, when.off + 1.0, t));
  if (go >= 1) return;
  const open = s2(lin(when.off - 0.12, when.off + 0.2, t));
  const size = 330 * m.size;
  const pose = mixPose(POSE.pinch, POSE.relaxed, open);
  const options = { side: 'right', pose, yaw: 150, pitch: 0.4, roll: -128, look: WHO.painterB.look, t, l: 1, r: 0.1, top: 0.4, shade: 0.8 };
  const { grip } = handAt(0, 0, size, { ...options, pose: POSE.pinch });
  const [x, y] = [m.mid[0] - grip.x + 1050 * go, m.mid[1] - grip.y - 700 * go];
  hand(ctx, x, y, size, { ...options, elbow: [x + 2.2 * size, y - 1.9 * size] });
}

// ── the cot ──
function cot(ctx, [ox, oy]) {
  ctx.save(); ctx.translate(ox, oy);
  const box0 = [-80, -80, W + 160, H + 160];
  ctx.drawImage(cotArt(), ...box0);
  ctx.restore();
}
const cotArt = () => art('1b cot', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  const side = (X, lit) => {
    for (const y of [-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36, 0.48]) {
      const [a, b] = [up([X, y, 0.47]), up([X, y, 0.2])];
      form(c, limb([a, b], [17, 42], 10), WOOD.base, lit ? sh(a[0], a[1] - 40, a[0], a[1] + 6, WOOD.lit, 0.95) : sh(a[0], a[1] - 34, a[0], a[1] - 6, '#c9a78c', 0.6), sh(a[0], a[1] + 46, a[0], a[1] + 2, WOOD.deep, lit ? 0.6 : 0.95));
    }
    const [x] = up([X, 0, 0.47]);
    form(c, limb([[x, -90], [x, H + 90]], [34, 34], 6), lit ? WOOD.base : '#dcc09c', sh(x - 40, 0, x + 6, 0, lit ? WOOD.lit : '#f4dcb8', 0.95), sh(x + 40, 0, x + 6, 0, lit ? '#c79a78' : '#ffe9c8', 0.8));
  };
  side(-0.385, false); side(0.385, true);
  // the soft edge of the blanket under our chin
  form(c, (q) => blob(q, [[-90, 985, 1], [260, 1010], [640, 962], [1010, 990], [1420, 956], [1760, 1004], [W + 90, 976, 1], [W + 90, H + 90, 1], [-90, H + 90, 1]]), '#7fa8a0', sh(300, 930, 700, 1110, '#e4f7e6', 0.85), sh(W, H + 60, 1500, 980, '#3f6a72', 0.7));
  const random = prng(162);
  for (let i = 0; i < 26; i++) { const [x, y] = [-40 + 78 * i, 1034 + 26 * random()]; form(c, limb([[x, y], [x + 34, y - 8 + 10 * random()]], [4, 4], 6), '#f4fbe8'); }
}, 1);

// ── 1.63, what the line tries ──
const COUNT = 90;
/** An open path as COUNT points at equal distances */
const spaced = (points) => { const curve = spline(points, 240); const steps = [0]; for (let i = 1; i < curve.length; i++) steps.push(steps[i - 1] + Math.hypot(curve[i][0] - curve[i - 1][0], curve[i][1] - curve[i - 1][1])); const all = steps.at(-1); let j = 0; return Array.from({ length: COUNT }, (_, i) => { const goal = (i / (COUNT - 1)) * all; while (j < curve.length - 2 && steps[j + 1] < goal) j++; const u = clamp((goal - steps[j]) / (steps[j + 1] - steps[j] || 1)); return [mix(curve[j][0], curve[j + 1][0], u), mix(curve[j][1], curve[j + 1][1], u)]; }); };
const FLAT = spaced([[-330, 4], [-110, 0], [110, 0], [330, 4]]);
const FIRST = spaced([[-120, 52], [-112, -30], [-52, -58], [-10, 6], [40, 66], [104, 40], [92, -34], [22, -50], [-20, 40], [-84, 92]]); // a knot that does not become anything
const SECOND = spaced([[0, 6], [-74, -10], [-128, 40], [-66, 88], [0, 44], [-34, 140], [6, 176], [42, 138], [0, 44], [66, 88], [128, 40], [74, -10], [0, 6]]); // three leaves, still open
const between2 = (a, b, u) => a.map(([x, y], i) => [mix(x, b[i][0], u), mix(y, b[i][1], u)]);
function trying(ctx, t, when, m) {
  if (t <= when.line) return;
  const come = q4(lin(when.line, when.line + 0.62, t));
  const [a, b, c] = [s2(lin(when.make - 0.02, when.make + 0.42, t)), s2(lin(when.make + 0.62, when.make + 0.86, t)), s2(lin(when.too - 0.22, when.end - 0.06, t))];
  let path = between2(FLAT, FIRST, a);
  if (b > 0) path = between2(path, FLAT.map(([x, y]) => [x * 0.8, y]), b);
  if (c > 0) path = between2(path, SECOND, c);
  const [x, y] = [m.thread[0] * a + 960 * (1 - a), m.thread[1] + 44];
  const placedAt = path.map(([px, py]) => [x + px - 1500 * (1 - come), y + py + 60 * (1 - come)]);
  const dim = s2(lin(when.line, when.line + 0.5, t));
  form(ctx, limb(placedAt, placedAt.map(() => 13), 90), rgba('#0d6f9c', 0.75 * dim)); // a dark edge, so that the light can be seen on the bright paper
  form(ctx, limb(placedAt.map(([px, py]) => [px + 10, py + 14]), placedAt.map(() => 3), 90), 'rgba(110,56,70,0.28)');
  line(ctx, placedAt, { t, w: 9, shiver: 2.4 * Math.sin(Math.PI * b) });
}

export function fromTheCot(ctx, t, when) {
  const sway = [5 * Math.sin(t * 0.8), 3 * Math.sin(t * 0.62 + 1)];
  ctx.drawImage(room(), -80 + 0.6 * sway[0], -80 + 0.6 * sway[1], W + 160, H + 160);
  const m = mobile(ctx, t, when);
  shadows(ctx, m);
  hanger(ctx, t, when, m);
  hung(ctx, m);
  cot(ctx, [-1.6 * sway[0], -1.6 * sway[1]]);
  // it is still night in the room, the morning comes slowly from the window on the left and is there at the very end
  const night = 1 - s2(lin(when.start + 1.5, when.end - 0.22, t));
  if (night > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= Math.min(1, 1.25 * night);
    const reach = mix(2300, 700, night);
    const fall = ctx.createLinearGradient(-300, 200, -300 + 1.5 * reach, 200 + 0.5 * reach);
    fall.addColorStop(0, '#c898a6'); fall.addColorStop(0.45, '#8a6eb0'); fall.addColorStop(1, '#54498c');
    ctx.fillStyle = fall; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore();
  }
  trying(ctx, t, when, m); // the line is light, it shines in the dark
  motes(ctx, t, { seed: 62, count: 40, from: [200, 60, 1400, 800], fly: [60, -26], life: 7, colour: '#fffbe8', a: 0.85 });
  lamp(ctx, 860, 430, { a: mix(0.2, 0.62, s2(lin(when.line - 0.3, when.line + 0.7, t))), tone: '#7a5a8a', near: 330, far: 1300 });
}
/** 1.61 ⇒ 1.62: the oval of the scan is the ring. Around it, from the rim outwards, the morning comes into the dark room */
export const ovalToRing = way(0.45, 1.3, (ctx, u, { t, s, next }) => {
  const [was, when] = [greyTimes(s), mobileTimes(next)];
  greyAgain(ctx, t, was);
  const [x, y, w] = ovalNow(t, was);
  const m = mobile(ctx, t, when);
  const shrink = q4(lin(0, 0.72, u));
  const oval = ovalPts(x, y, w, 120);
  const rim = oval.map(([px, py]) => { const a = Math.atan2((py - y) / 0.73, px - x); return [mix(px, m.mid[0] + m.r * Math.cos(a), shrink), mix(py, m.mid[1] + m.r * Math.sin(a), shrink)]; });
  const fresh = still(1, (c) => fromTheCot(c, t, when));
  // the light grows out of the rim, everything inside stays the old picture a while
  const reach = grow(1, 4.2, q4(lin(0.1, 0.8, u)));
  const middle = [mix(x, m.mid[0], shrink), mix(y, m.mid[1], shrink)];
  const outer = oval.map(([px, py]) => [x + (px - x) * reach, y + (py - y) * reach]);
  inside(ctx, outer, (c) => c.drawImage(fresh, 0, 0));
  const inner = 1 - s2(lin(0.42, 0.86, u));
  if (inner > 0) inside(ctx, rim, (c) => { // the scan itself becomes small with its rim
    const k = mix(1, (2.1 * m.r) / w, shrink);
    c.save(); c.globalAlpha *= inner; c.translate(middle[0], middle[1]); c.scale(k, k); c.translate(-x, -y); greyAgain(c, t, was, { you: 0 }); c.restore();
  });
  // the rim: first the light edge of the oval, then wood
  ctx.save(); ctx.globalAlpha *= 1 - s2(lin(0.8, 1, u));
  form(ctx, limb([...rim, rim[0]], [...rim, 0].map(() => mix(4, 11, shrink)), 160), u < 0.5 ? '#e6e4ea' : WOOD.base, sh(middle[0] - m.r, 0, middle[0] + 60, 0, WOOD.lit, 0.8));
  ctx.restore();
}, 0.14);
