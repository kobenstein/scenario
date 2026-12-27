// 1.14 to 1.16 · Monday morning as a puzzle in the newspaper: twice the same kitchen, FRIDAY and MONDAY. A pencil looks for the difference and only finds what is the same.
import {
  art, at, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, orb, P, personS, plate, prng, rgba, s2, scaled, sh, spline, type, W, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { scrawl } from '../../../../bausatz/handwriting.mjs';
import { mug, CAST } from './people.mjs';
import { smooth, timesOf } from './passage.mjs';
import { bottlePlan, couch, couchCamera, finger, mastTip } from './s1_bottle.mjs';
import { step } from './s1_teile.mjs';

const TURN = 2 * Math.PI;
export const kitchenPlan = (s) => {
  const w = (phrase, nth = 0, from = '1.14') => s.T.G(phrase, nth, s.r(from) - 0.1);
  return { from: s.r('1.14'), what: w('what was'), different: w('different'), life: w('life', 0), alarm: w('alarm went', 0, '1.15'), off: w('off', 0, '1.15'), coffee: w('coffee tasted', 0, '1.16'), same: w('same', 0, '1.16'), over: s.r('1.17') };
};

// ── the page ──
const INK = '#1d1a4c';
const FRAME = { w: 844, h: 700, y: 166, left: 64, right: 1012 };
const CLOCK = [536, 208];
const CUP = [392, 476];
/** A point of the kitchen on the page. side 0 = FRIDAY, 1 = MONDAY */
const spot = ([x, y], side) => [(side ? FRAME.right : FRAME.left) + x, FRAME.y + y];

/** The kitchen, 844 × 700, printed in few colours, the low sun comes in hard from the left */
const kitchen = (monday) => art(`kitchen ${monday}`, 844, 700, (c) => {
  // a quiet wall: warm round the window, and darker the further away from it
  form(c, (q) => q.rect(0, 0, 844, 700), '#8c9ed4', sh(844, 60, 240, 260, '#6f83c4', 0.8), sh(0, 0, 0, 200, '#6c80c2', 0.5), orb(262, 236, 430, '#f6dcb4', 0.72, 1.3)); // bright enough that the violet pencil can be read on it
  form(c, (q) => q.rect(0, 572, 844, 28), '#5b6db4', sh(0, 604, 0, 574, '#3a4688', 0.6), sh(0, 0, 420, 0, '#c9c4dc', 0.4));
  // floor: the light of the window falls towards us, below the window, with its cross in it
  form(c, (q) => q.rect(0, 600, 844, 100), '#4a5aa0', sh(0, 720, 0, 600, '#2c3672', 0.8), sh(844, 0, 300, 0, '#2c3672', 0.6));
  form(c, [[26, 606], [176, 606], [118, 706], [-60, 706]], '#f3dcb0', sh(0, 720, 0, 630, '#c99c86', 0.5));
  form(c, [[98, 606], [106, 606], [36, 706], [24, 706]], '#5364a8');
  form(c, [[2, 640], [154, 640], [149, 648], [-3, 648]], '#5364a8');
  // the window: roofs, the sun just over them
  form(c, (q) => q.rect(52, 58, 300, 330), '#f4efe2', sh(360, 0, 330, 0, '#8d9ccc', 0.8), sh(0, 396, 0, 372, '#8d9ccc', 0.8));
  c.save();
  c.beginPath();
  c.rect(74, 80, 256, 286);
  c.clip();
  form(c, (q) => q.rect(74, 80, 256, 286), '#bcd2f2', sh(0, 80, 0, 330, '#8fb0e8', 0.7), orb(256, 236, 170, '#fff1cc', 0.95));
  form(c, circlePts(262, 240, 24, 40), '#fffbe6');
  if (monday) { // what the pencil does not find: six thin trails, high up
    for (let i = 0; i < 6; i++) {
      const [x, y] = [104 + 38 * i, 122 - 5 * i + 9 * (i % 2)];
      form(c, limb([[x - 26, y + 9], [x, y]], [0.4, 1.3]), rgba('#ffffff', 0.9));
      form(c, circlePts(x, y, 2.4, 12), P.c2);
    }
  }
  for (const [x, y, w, tone] of [[70, 292, 110, '#5d6fb6'], [160, 306, 120, '#7383c4'], [262, 284, 100, '#5d6fb6']]) {
    form(c, [[x, y + 90], [x, y + 26], [x + w / 2, y], [x + w, y + 26], [x + w, y + 90]], tone, sh(x, 0, x + w * 0.7, 0, '#4353a0', 0.6));
    form(c, (q) => q.rect(x + w * 0.42, y + 40, 12, 15), '#ffe3a4');
  }
  c.restore();
  form(c, (q) => { q.rect(194, 80, 14, 286); q.rect(74, 208, 256, 12); }, '#f4efe2', sh(210, 0, 196, 0, '#9aa8d4', 0.7));
  form(c, (q) => q.rect(38, 382, 328, 20), '#f9f3e4', sh(0, 404, 0, 386, '#8d9ccc', 0.9));
  // plant on the sill
  form(c, [[92, 340], [144, 340], [136, 384], [100, 384]], '#c98a5a', sh(146, 0, 112, 0, '#8a5a5e', 0.8));
  for (const [a, l] of [[-1.1, 58], [-0.55, 78], [-0.05, 88], [0.5, 74], [1.05, 54]]) form(c, limb([[118, 342], [118 + l * 0.5 * Math.sin(a), 342 - l * 0.62 * Math.cos(a)], [118 + l * Math.sin(a), 342 - l * Math.cos(a) + 12 * Math.abs(a)]], [3, 9, 1.4]), '#3f7f82', sh(170, 0, 110, 0, '#28566e', 0.7));
  // shelf with the alarm clock, two cups, a tin
  form(c, (q) => q.rect(420, 262, 330, 15), '#f4efe2', sh(0, 282, 0, 266, '#8d9ccc', 0.9));
  form(c, [[424, 277], [754, 277], [776, 306], [446, 306]], rgba('#5a6db4', 0.55));
  form(c, (q) => q.roundRect(662, 196, 58, 66, 6), '#3f5fae', sh(724, 0, 690, 0, '#263f86', 0.8), sh(658, 0, 678, 0, '#c8d8ff', 0.7));
  form(c, (q) => q.rect(662, 214, 58, 14), '#f4efe2');
  for (const x of [610, 634]) form(c, (q) => q.roundRect(x, 232, 20, 30, 4), '#f9f3e4', sh(x + 22, 0, x + 8, 0, '#a7b2dc', 0.8));
  // the lamp over the table, it is off
  form(c, limb([[610, -10], [610, 34]], [2, 2]), '#2c3672');
  form(c, (q) => { q.moveTo(590, 34); q.lineTo(630, 34); q.quadraticCurveTo(668, 62, 672, 96); q.lineTo(548, 96); q.quadraticCurveTo(552, 62, 590, 34); q.closePath(); }, '#3a4688', sh(680, 0, 620, 0, '#1f2a62', 0.8), sh(545, 0, 580, 0, '#cfd8ff', 0.8));
  // fridge with notes at the right edge
  form(c, (q) => q.roundRect(772, 176, 100, 430, 14), '#dfe5f6', sh(764, 0, 790, 0, '#ffffff', 0.9), sh(860, 0, 810, 0, '#8d9ccc', 0.7));
  form(c, (q) => q.rect(772, 322, 100, 5), '#8d9ccc');
  form(c, (q) => q.rect(796, 214, 34, 44), '#ffe3a4', sh(832, 0, 812, 0, '#d9b98a', 0.7));
  // you at the table, on a kitchen chair
  form(c, limb([[744, 402], [752, 520], [756, 706]], [7, 8, 7]), '#33408a', sh(768, 0, 746, 0, '#1f2a62', 0.7));
  personS(c, 652, 700, 640, { t: 0, flip: true, sit: 1, arms: 'none', bow: 0.05, look: CAST.you, nod: -0.05, l: 0.15, r: 1, shade: 0.7, front: 1 });
  // the table with its cloth. Only where the window is does the sun reach it
  form(c, [[196, 506], [742, 506], [760, 652], [214, 652]], rgba('#2c3672', 0.5));
  form(c, (q) => { q.moveTo(184, 496); q.lineTo(736, 496); q.lineTo(752, 632); for (let i = 0; i < 9; i++) { const x = 752 - (i + 1) * 65; q.quadraticCurveTo(x + 32, 650, x, 632); } q.lineTo(168, 632); q.closePath(); }, '#d3d3ec', sh(760, 0, 400, 0, '#8f9bd0', 0.9), sh(0, 646, 0, 590, '#a9b2dc', 0.6));
  for (const [x0, x1] of [[206, 282], [290, 366]]) for (const [y0, y1] of [[499, 556], [563, 626]]) { // four panes of light
    const lean = (x, y) => [x - 0.16 * (y - 499), y];
    form(c, [lean(x0, y0), lean(x1, y0), lean(x1, y1), lean(x0, y1)], '#fff3d6', sh(0, 640, 0, 560, '#f0cfa4', 0.6));
  }
  for (const x of [262, 352, 446, 540, 640]) form(c, limb([[x, 516], [x - 8, 570], [x + 2, 626]], [1, 3.4, 1.4]), rgba('#8d9ccc', 0.7));
  form(c, (q) => q.rect(180, 490, 560, 9), '#f2effa', sh(744, 0, 480, 0, '#8f9bd0', 0.8), sh(180, 0, 380, 0, '#fff6e0', 0.9));
  // plate with toast, a knife
  form(c, (q) => q.ellipse(530, 489, 62, 8, 0, 0, 7), '#ffffff', sh(0, 500, 0, 486, '#9aa8d4', 0.8));
  form(c, (q) => q.roundRect(498, 466, 62, 20, 7), '#d99a56', sh(0, 490, 0, 472, '#a3643c', 0.8), sh(494, 0, 520, 0, '#ffe0a4', 0.8));
  form(c, (q) => q.ellipse(CUP[0], 492, 44, 6, 0, 0, 7), '#ffffff', sh(0, 500, 0, 490, '#9aa8d4', 0.8));
  mug(c, ...CUP, 62);
  void monday;
}, 1.4);
/** The clock with its two bells: it rings when the voice says so, in both pictures alike */
function clock(c, [x, y], ring, t) {
  const shake = ring * 3.6 * Math.sin(t * 74);
  scaled(c, x + shake, y + 0.5 * Math.abs(shake), 0.92, (q) => {
    for (const side of [-1, 1]) {
      form(q, limb([[side * 18, 34], [side * 30, 58]], [5, 4]), '#2c3672');
      form(q, (r) => { r.moveTo(side * 6, -34); r.quadraticCurveTo(side * 16, -66, side * 40, -48); r.quadraticCurveTo(side * 48, -30, side * 34, -22); r.closePath(); }, '#e8b04a', sh(side * 48 + 6, -20, side * 14, -44, '#9a6240', 0.7), sh(side * 24 - 26, -50, side * 24, -44, '#fff3cc', 0.8));
    }
    form(q, limb([[0, -34], [0, -52]], [3, 4]), '#2c3672');
    form(q, circlePts(0, 8, 43, 50), '#3a4688', sh(44, 40, -10, -10, '#1f2a62', 0.8), sh(-46, -20, -20, -4, '#cfd8ff', 0.9));
    form(q, circlePts(0, 8, 33, 50), '#fffaf0', sh(34, 34, 0, 0, '#c3c9e6', 0.7));
    for (let i = 0; i < 12; i++) form(q, limb([[26 * Math.cos((i / 12) * TURN), 8 + 26 * Math.sin((i / 12) * TURN)], [30 * Math.cos((i / 12) * TURN), 8 + 30 * Math.sin((i / 12) * TURN)]], [1.6, 1.6]), '#2c3672');
    form(q, limb([[0, 8], [0, 26]], [3.4, 2.4]), INK); // six o'clock
    form(q, limb([[0, 8], [0, -16]], [2.6, 1.8]), INK);
  });
  if (ring > 0) for (const side of [-1, 1]) for (const i of [0, 1]) {
    const r = 62 + 16 * i + 5 * Math.sin(t * 40);
    form(c, limb(Array.from({ length: 7 }, (_, k) => { const a = -Math.PI / 2 + side * (0.42 + 0.09 * k); return [x + r * Math.cos(a), y - 4 + r * Math.sin(a)]; }), [0.6, 2.4, 3.2, 3.4, 3.2, 2.4, 0.6]), rgba('#fffaf0', 0.95 * ring));
  }
}
function steam(c, t) {
  for (const side of [-1, 0, 1]) {
    const line = Array.from({ length: 9 }, (_, i) => [CUP[0] - 6 + side * 13 + (2 + 1.5 * i) * Math.sin(i * 0.85 - t * 2.6 + side * 1.4), CUP[1] - 36 - i * 13]);
    form(c, limb(line, [0.8, 3.6, 5.4, 6.2, 6, 5, 3.6, 2, 0.4], 40), rgba('#ffffff', 0.6 - 0.12 * Math.abs(side)));
  }
}
const paper = () => memo('newspaper', () => plate(W + 160, H + 160, (x, y) => 0.55 + 0.3 * Math.exp(-(((x - 520) / 900) ** 2) - ((y - 380) / 620) ** 2) + 0.03 * Math.sin(x * 0.02 + y * 0.013), [[0, '#a29cc4'], [0.5, '#d2c6c8'], [1, '#f2e5cf']], { grain: 0.22, seed: 114 }));
/** Everything that is printed: headlines, rules, columns that go on under the pictures */
const print = () => art('printed page', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  type(c, 'SPOT THE DIFFERENCE', W / 2, 68, { size: 42, font: 'sans', weight: 700, sp: 9, align: 'center', color: INK });
  form(c, (q) => { q.rect(FRAME.left - 7, 52, 520, 3); q.rect(FRAME.right + FRAME.w + 7 - 520, 52, 520, 3); }, rgba(INK, 0.6)); // the headline stands in its rule
  type(c, 'FRIDAY', FRAME.left + FRAME.w / 2, 152, { size: 84, font: 'serif', sp: 9, align: 'center', color: INK });
  type(c, 'MONDAY', FRAME.right + FRAME.w / 2, 152, { size: 84, font: 'serif', sp: 9, align: 'center', color: INK });
  for (const x of [FRAME.left, FRAME.right]) form(c, (q) => { q.rect(x - 7, FRAME.y - 7, FRAME.w + 14, FRAME.h + 14); q.rect(x + FRAME.w, FRAME.y, -FRAME.w, FRAME.h); }, INK);
  form(c, (q) => q.rect(W / 2 - 1.5, 176, 3, 690), rgba(INK, 0.5));
  const random = prng(14);
  for (let column = 0; column < 6; column++) for (let row = 0; row < 9; row++) {
    const wide = row === 8 ? 0.4 + 0.4 * random() : 0.92 + 0.08 * random();
    form(c, (q) => q.rect(64 + column * 304, 906 + row * 24, 262 * wide, 9), rgba(INK, 0.32));
  }
}, 1);

/** A loop of the pencil round something: never quite round, its ends cross */
const loop = ([x, y], [rx, ry], seed) => {
  const points = [];
  for (let i = 0; i <= 26; i++) {
    const u = i / 26;
    const a = -2.2 + seed * 0.4 + u * (TURN + 0.55);
    const r = 1 + 0.045 * Math.sin(3 * a + seed) + 0.07 * (u - 0.5);
    points.push([x + rx * r * Math.cos(a), y + ry * r * Math.sin(a)]);
  }
  return spline(points, 130);
};
const LOOPS = (() => {
  const list = [];
  [[CLOCK, [92, 90]], [CUP, [92, 98]]].forEach(([where, size], thing) => [0, 1].forEach((side) => {
    const [x, y] = spot(where, side);
    list.push(loop([x, y - (thing ? 24 : 6)], size, thing * 2 + side));
  }));
  return list;
})();
export const LAST = { at: (() => { const [x, y] = spot(CUP, 1); return [x, y - 24]; })(), r: 95, line: LOOPS[3] };
/** When which loop is drawn. The pencil needs a quarter of a second from one picture to the other */
const drawn = (p) => [[p.off - 0.18, p.off + 0.12], [p.alarm - 0.3, p.alarm + 0.02], [p.coffee - 0.06, p.coffee + 0.22], [p.coffee + 0.42, p.coffee + 0.69]];
const ORDER = [1, 0, 2, 3]; // MONDAY clock, FRIDAY clock, FRIDAY cup, MONDAY cup
const HAND = 40; // height of its small letters in px
const WORDS = (p) => [[spot([638, 164], 0), p.off + 0.17, 0.24], [spot([300, 600], 1), p.same - 0.07, 0.26]]; // the second one a little lower, so that the growing loop covers it late: 0.8 s to read

/** Where the tip of the pencil is, and how high over the paper: [x, y, up] */
function tipAt(t, p, start) {
  const keys = [[p.from + 0.1, start, 1], [p.from + 0.72, spot([250, 250], 0), 1], [p.what + 0.1, spot([262, 262], 1), 1], [p.different + 0.16, spot([612, 330], 0), 1], [p.life + 0.1, spot([606, 336], 1), 1]];
  ORDER.forEach((i, n) => {
    const [a, b] = drawn(p)[i];
    keys.push([a, LOOPS[i][0], 0], [b, LOOPS[i][LOOPS[i].length - 1], 0, i]);
    if (n % 2) { const [[wx, wy], from, dur] = WORDS(p)[(n - 1) / 2]; keys.push([from, [wx, wy], 0], [from + dur, [wx + 3.9 * HAND, wy - 10], 0, 'word']); }
  });
  keys.push([p.over + 0.4, [1800, 940], 1]);
  if (t <= keys[0][0]) return [...start, 1];
  for (let i = 1; i < keys.length; i++) {
    const [t0, from, up0] = keys[i - 1];
    const [t1, to, up1, how] = keys[i];
    if (t > t1) continue;
    const u = lin(t0, t1, t);
    if (typeof how === 'number') { const line = LOOPS[how]; const k = s2(u) * (line.length - 1); const n = Math.min(line.length - 2, Math.floor(k)); return [mix(line[n][0], line[n + 1][0], k - n), mix(line[n][1], line[n + 1][1], k - n), 0]; }
    if (how === 'word') return [mix(from[0], to[0], u), mix(from[1], to[1], u) - 24 * Math.abs(Math.sin(u * 13)), 0];
    const e = smooth(0, 1, u);
    const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
    return [mix(from[0], to[0], e), mix(from[1], to[1], e) - 0.12 * far * Math.sin(Math.PI * e), mix(up0, up1, e) * (up0 && up1 ? 1 : 1) + 0.5 * Math.sin(Math.PI * e) * (up0 || up1 ? 0 : 1)];
  }
  return [...keys[keys.length - 1][1], 1];
}

/** From the bowsprit to the pencil. Tip at (0, 0), the body goes along +x. becomes 0 = the wooden pole of the ship, 1 = pencil */
function pencil(c, long, becomes, down = 1) { // down = how far its own y axis points to the ground, −1..1: the dark side is always the lower one
  const cone = 118;
  const pole = (x) => (x < 75 ? 1.2 + (10.9 * x) / 75 : x < 480 ? 12.1 + (7.6 * (x - 75)) / 405 : 19.7 + (3.3 * (x - 480)) / 590); // exactly the bowsprit of the picture before
  const r = (x) => mix(pole(x), x < cone ? 1 + (27 * x) / cone : 28, becomes);
  const line = [0, 26, 70, cone, cone + 1, 300, 480, long].map((x) => [x, 0]);
  const [way, much] = [down < 0 ? -1 : 1, Math.min(1, 1.6 * Math.abs(down)) * lin(0, 0.25, becomes)];
  const body = limb(line, line.map(([x]) => r(x)), 60);
  c.save(); // cut off straight at its far end: there it still stands in the neck of the bottle
  c.beginPath();
  c.rect(-40, -80, long + 40, 160);
  c.clip();
  form(c, body, step('#a86a3a', '#e9bf8c', becomes), sh(0, way * mix(20, 40, becomes), 0, way * mix(4, -6, becomes), step('#4a2338', '#a8683e', becomes), 0.8 * much), sh(0, -way * mix(20, 36, becomes), 0, -4 * way, '#ffe9c4', 0.8 * much));
  if (becomes < 1) { // its golden tip and the rope behind it
    c.save();
    c.globalAlpha *= 1 - becomes;
    form(c, limb([[0, 0], [75, 0], [107, 0]], [r(0), r(75), r(107)], 20), '#ffd070', sh(0, 47, 0, -1, '#9a5a2a', 0.8), sh(0, -32, 0, 3, '#fff6d8', 0.9));
    form(c, limb([[106.4, -20.4], [108.6, 20.4]], [5, 5]), '#66547f');
    c.globalCompositeOperation = 'screen'; // the blue air of the living room lies over it
    form(c, body, rgba('#8de6ff', 0.27));
    c.restore();
  }
  if (becomes > 0) {
    c.save();
    c.globalAlpha *= becomes;
    form(c, limb([[0, 0], [30, 0]], [r(0), r(30)]), '#22204c', sh(0, -10, 0, 2, '#8d92d8', 0.8));
    const y = [28, 11, -11, -28];
    const faces = ['#3a2a9a', '#6a4bd0', '#a792ff'];
    faces.forEach((tone, i) => form(c, (q) => { q.moveTo(cone - 6, (y[i] + y[i + 1]) / 2); q.quadraticCurveTo(cone + 14, y[i], cone + 26, y[i]); q.lineTo(long, y[i]); q.lineTo(long, y[i + 1]); q.lineTo(cone + 26, y[i + 1]); q.quadraticCurveTo(cone + 14, y[i + 1], cone - 6, (y[i] + y[i + 1]) / 2); q.closePath(); }, tone, i === 2 ? sh(0, -30, 0, -16, '#e4dcff', 0.7) : sh(0, 34, 0, 14, '#1d145c', 0.5)));
    c.restore();
  }
  c.restore();
}
const LIES = 0.72; // the direction of its body
function pencilAt(ctx, [x, y], up, turn, long, becomes) {
  const off = [16 + 46 * up, 12 + 34 * up];
  if (becomes > 0.02) {
    ctx.save();
    ctx.globalAlpha *= 0.42 * becomes;
    ctx.translate(x + off[0] * 0.4, y + off[1] * 0.4);
    ctx.rotate(turn - 0.05);
    form(ctx, limb([[0, 0], [118, 6], [long, 30]], [1, 27, 32]), '#2a2a6e');
    ctx.restore();
  }
  ctx.save();
  ctx.translate(x, y - 10 * up);
  ctx.rotate(turn);
  pencil(ctx, long, becomes, Math.cos(turn));
  ctx.restore();
}

/** The camera goes a little nearer to the page all the time */
export const pageCamera = (t, p) => nearer(t, p);
const nearer = (t, p) => 0.975 + 0.004 * (t - p.from);
/** The page with its two pictures and with what the pencil has drawn */
export function page(ctx, t, s, { pencilToo = true } = {}) {
  const p = kitchenPlan(s);
  const start = tipStart(s);
  const push = nearer(t, p);
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(push, push);
  ctx.translate(-W / 2, -H / 2);
  withUnit(push, () => {
    ctx.drawImage(paper(), -80, -80, W + 160, H + 160);
    ctx.drawImage(print(), -80, -80, W + 160, H + 160);
    const ring = Math.max(s2(lin(p.alarm - 0.1, p.alarm + 0.05, t)) * (1 - s2(lin(p.off + 0.05, p.off + 0.3, t))), 0);
    for (const side of [0, 1]) {
      const [x, y] = spot([0, 0], side);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, FRAME.w, FRAME.h);
      ctx.clip();
      ctx.drawImage(kitchen(side), x, y, FRAME.w, FRAME.h);
      ctx.translate(x, y);
      clock(ctx, CLOCK, ring, t);
      steam(ctx, t);
      ctx.restore();
    }
    // the sun lies on the page itself, the shadow of a window bar goes across
    form(ctx, [[-80, -80], [620, -80], [-80, 520]], rgba('#3a3f8a', 0.2));
    form(ctx, [[1300, H + 80], [2000, 330], [2000, H + 80]], rgba('#3a3f8a', 0.2));
    loops(ctx, t, p);
    if (pencilToo) { const [x, y, up] = tipAt(t, p, start); pencilAt(ctx, [x, y], up, LIES + 0.05 * Math.sin(t * 2.1), 1500, 1); }
  });
  ctx.restore();
}
function loops(ctx, t, p, only = null) {
  drawn(p).forEach(([a, b], i) => {
    if (only !== null && only !== i) return;
    const u = s2(lin(a, b, t));
    if (u <= 0) return;
    const line = LOOPS[i];
    const n = Math.max(2, Math.ceil(u * line.length));
    form(ctx, limb(line.slice(0, n), line.slice(0, n).map((_, k) => 4.6 + 1.3 * Math.sin(k * 0.31)), n), '#3b23a8', sh(...line[0], line[0][0] + 80, line[0][1] + 80, '#6a4bd0', 0.5));
  });
  if (only === null) for (const [[x, y], from, dur] of WORDS(p)) if (t > from) scrawl(ctx, 'same', x, y, HAND, { u: lin(from, from + dur, t), color: '#3b23a8', lw: 0.2 });
}
/** The place where the tip of the ship was: there the pencil begins */
const tipStart = (s) => { const old = bottlePlan(timesOf(s, '1.11', '1.14')); return mastTip(couchCamera(old.over, old)); };

// ── the way in: the bowsprit turns round its own tip and is a pencil, and the page comes up under it ──
export const mastToPencil = {
  k: 'fn', lead: 0.5, dur: 1.32,
  fn(ctx, u, before, after, t, s) {
    const next = timesOf(s, '1.14', '1.17');
    const p = bottlePlan(s);
    const tip = mastTip(couchCamera(t, p));
    if (u <= 0.001) { couch(ctx, t, s); finger(ctx, t, p, tip); return; }
    // the tip goes to where the pencil will be, and the pole turns round it: also the part of it that still stands in the bottle
    const q = kitchenPlan(next);
    const [x, y, up] = tipAt(t, q, tipStart(next));
    const push = nearer(t, q);
    const onPage = [W / 2 + (x - W / 2) * push, H / 2 + (y - H / 2) * push];
    const joins = smooth(0, 1, u);
    const back = 2.967; // the pole points to the left and a little down
    const turn = mix(back, LIES + 0.05 * Math.sin(t * 2.1), smooth(0.12, 0.96, u));
    const goes = [(onPage[0] - tip[0]) * joins, (onPage[1] - tip[1]) * joins];
    const over = smooth(0, 0.2, u); // the pole that will be the pencil comes in front of the glass: the same line in the same place
    couch(ctx, t, s, { poleToo: over < 1, poleTurn: turn - back, poleMove: goes });
    finger(ctx, t, p, tip, { away: smooth(0, 0.62, u) });
    const rises = smooth(0.08, 0.86, u);
    if (rises > 0) {
      ctx.save();
      ctx.translate(W / 2, H / 2 + 1300 * (1 - rises));
      ctx.rotate(-0.1 * (1 - rises));
      ctx.translate(-W / 2, -H / 2);
      form(ctx, (c) => c.rect(-80, -140, W + 160, 90), rgba('#050520', 0.45 * (1 - rises)));
      page(ctx, t, next, { pencilToo: false });
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha *= over;
    pencilAt(ctx, [tip[0] + goes[0], tip[1] + goes[1]], up * joins, turn, mix(1080, 1500 * push, smooth(0.1, 0.9, u)), smooth(0.18, 0.8, u));
    ctx.restore();
  },
};
void at; void blob; void clamp; void halo; void xo;
