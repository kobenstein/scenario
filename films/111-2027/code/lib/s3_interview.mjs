// 3.24 to 3.27 · An interview at a kitchen table. The other window of the call is black, a thin moon rises in it and has no face. She has no hands either: her gloves hang empty on the door of the store.
import {
  art, blob, canvas, circlePts, clamp, form, H, halo, limb, lin, memo, mix, orb, P, plate, prng, rgba, s2, scaled, sh, spline, W, widthOf, withUnit, xo,
} from '../../../../bausatz/index.mjs';
import { headF } from '../../../../bausatz/person-parts.mjs';
import { spin, turbine } from './machine.mjs';
import { smooth, through, timesOf } from './passage.mjs';
import { bust, mug } from './people.mjs';
import { goods, HOOK, nameTag, storePlan, swingAfter } from './s3_store.mjs';
import { clipped, type } from './s3_teile.mjs';

/** The glass of the laptop, and in it the window of the other side: both in px of the picture */
const GLASS = { x: 742, y: 196, wide: 900, high: 566 };
export const OTHER = { x: 766, y: 246, wide: 852, high: 492 };
const K = OTHER.wide / 1920; // the black window is drawn as if it were a picture of its own, 1920 px wide
const HIGH = OTHER.high / K;
/** Head of the applicant, and how many px a unit of the body is */
const HEAD = { x: 392, y: 398, k: 2 };
const SHIRT = { coat: ['#fbeee2', '#ffffff', '#9c86c6'], skin: ['#8a5a48', '#f0b08a', '#4a2a52'], hair: '#1c1240' };

/** When what happens from 3.24 to 3.27 */
export function callPlan(s) {
  const a = s.r('3.24');
  const w = (word, nth = 0) => s.T.G(word, nth, a);
  const face = s.r('3.26');
  return {
    a, moon: s.r('3.25') + 0.05, name: w('explanation'), face, i: face - 0.06, have: s.T.G('have', 0, face), no: s.T.G('no', 0, face), word: s.T.G('face', 0, face),
    hands: s.r('3.27'), gloves: s.T.G('hands', 0, s.r('3.27')), end: s.r('3.28'),
  };
}

// ── the kitchen ──
const wall = () => memo('interview wall', () => plate(W + 200, H + 200, (x, y) => clamp(0.62 * Math.hypot((x - 250) / 1500, (y - 420) / 1000) + 0.18 * clamp((y - 760) / 400)),
  [[0, '#ffd9bf'], [0.3, '#eab6c0'], [0.6, '#b490cc'], [1, '#6a55a6']], { grain: 0.15, step: 5, seed: 41 }));
const kitchen = () => art('call kitchen', W + 200, H + 200, (c) => {
  c.drawImage(wall(), 0, 0);
  c.translate(100, 100);
  // tiles behind the stove
  for (let y = 420; y < 800; y += 76) for (let x = 1010; x < W + 100; x += 76) form(c, (q) => q.rect(x, y, 71, 71), rgba('#c7a3d2', 0.34), sh(x + 74, y + 74, x + 30, y + 30, '#6a55a6', 0.4), sh(x - 4, y - 4, x + 24, y + 24, '#ffe3d4', 0.35));
  // the window: fog, the house across the street, the cross of its frame
  form(c, (q) => q.rect(40, -60, 470, 640), '#f3dfe4', sh(540, 0, 380, 0, '#8d78bc', 0.7), sh(0, 600, 0, 540, '#8d78bc', 0.7));
  clipped(c, (q) => q.rect(66, -60, 418, 612), (q) => {
    form(q, (p) => p.rect(66, -60, 418, 612), '#ffe9cd', sh(0, -80, 0, 420, '#e3a8c0', 0.9));
    halo(q, 200, 250, 260, '#fffbea', 0.95);
    form(q, [[300, 560], [300, 260], [340, 226], [410, 226], [450, 260], [500, 260], [500, 560]], '#d3a2c0', sh(520, 0, 330, 0, '#a07ebc', 0.7));
    for (const [x, y] of [[352, 300], [430, 300], [352, 420], [430, 420]]) form(q, (p) => p.rect(x, y, 34, 66), '#f7cfae', sh(x, y + 80, x, y + 10, '#b48cc0', 0.6));
    form(q, [[66, 560], [66, 372], [130, 330], [214, 372], [214, 560]], '#e2b3c2', sh(230, 0, 90, 0, '#b78fc2', 0.6));
  });
  for (const [x, y, w, h] of [[266, -60, 16, 640], [66, 246, 418, 14]]) form(c, (q) => q.rect(x, y, w, h), '#f3dfe4', sh(x + w + 2, y + h, x, y, '#8d78bc', 0.6));
  form(c, (q) => q.rect(14, 574, 526, 30), '#f7e6e6', sh(0, 610, 0, 580, '#8d78bc', 0.8));
  // its light on the wall, cut by the cross
  for (const [x0, x1, y0, y1] of [[640, 820, -40, 170], [838, 1010, -40, 170]]) form(c, [[x0, y0], [x1, y0], [x1 + 70, y1], [x0 + 70, y1]], rgba('#ffe0bd', 0.5));
  // a shelf with cups
  form(c, (q) => q.rect(1180, 112, 640, 18), '#8a6aa8', sh(0, 134, 0, 116, '#3b2a70', 0.8));
  form(c, [[1194, 130], [1834, 130], [1862, 176], [1222, 176]], rgba('#4a3786', 0.3));
  goods(c, 1200, 1800, 112, 8, { light: [300, 0], lit: '#ffe2c6', high: 96, tones: ['#c98fa8', '#8f7cc8', '#f0c9b4', '#6f5cae'], shade: '#4a3786' });
}, 1);
/** The board and the iron, still hot: it shows what the shirt has just gone through */
function ironing(ctx, t) {
  const picture = art('call iron', 560, 520, (c) => {
    for (const [a, b] of [[[150, 190], [330, 520]], [[350, 190], [170, 520]]]) form(c, limb([a, b], [9, 9]), '#6f5cae', sh(a[0] + 20, 0, a[0] - 10, 0, '#33246e', 0.7));
    form(c, (q) => blob(q, [[6, 168, 1], [60, 150], [540, 150, 1], [540, 196, 1], [60, 196]]), '#f4dcd8', sh(0, 206, 0, 162, '#7d66b0', 0.85), sh(0, 0, 200, 0, '#fff3e4', 0.6));
    form(c, (q) => blob(q, [[196, 152, 1], [206, 118], [262, 78], [360, 70], [398, 84, 1], [402, 152, 1]]), '#4f6fd0', sh(420, 0, 290, 0, '#1d2470', 0.85), sh(190, 90, 260, 130, '#ffd9c0', 0.7));
    form(c, (q) => q.rect(188, 146, 220, 10), '#f7e9ee', sh(410, 0, 260, 0, '#7d66b0', 0.7));
    form(c, limb(spline([[268, 86], [290, 38], [350, 30], [392, 48], [392, 86]], 20), Array(6).fill(12)), '#26307e', sh(420, 0, 330, 0, '#0f1348', 0.8), sh(0, 20, 0, 44, '#ffd9c0', 0.6));
  }, 1.4);
  ctx.drawImage(picture, 1482, 428, 560, 520);
  for (let i = 0; i < 12; i++) { // steam
    const u = (t * 0.36 + i / 12) % 1;
    halo(ctx, 1700 + 24 * Math.sin(u * 6 + 0.4 * t), 508 - 300 * u, 34 + 70 * u, '#fff3ea', 0.2 * Math.sin(Math.PI * u) ** 0.7, { op: 'source-over', grain: 0.4 });
  }
}
/** The table and the lower half of the laptop. z = how much the camera enlarges, for the grain only */
function tableTop(ctx) {
  form(ctx, [[-120, 838], [W + 120, 838], [W + 120, H + 160], [-120, H + 160]], '#d9a3a4', sh(0, H + 160, 0, 850, '#59408c', 0.95), sh(-120, 0, 700, 0, '#ffdcb8', 0.8));
  form(ctx, (q) => q.rect(-120, 832, W + 240, 9), '#ffe6cc', sh(W, 0, 700, 0, '#9f7ab8', 0.8));
  for (const y of [900, 968, 1050]) form(ctx, limb([[-120, y + 3], [600, y], [1300, y + 5], [W + 120, y + 1]], [1.5, 2, 1.8, 1.2]), rgba('#7a5a9e', 0.35));
}
function laptop(ctx) {
  const { x, y, wide, high } = GLASS;
  form(ctx, [[x - 60, 862], [x + wide + 60, 862], [x + wide + 300, 940], [x + 130, 940]], rgba('#3f2c74', 0.42)); // its shadow
  // the keyboard part
  form(ctx, [[x - 8, y + high + 26], [x + wide + 8, y + high + 26], [x + wide + 92, y + high + 116], [x - 92, y + high + 116]], '#b9a9d8', sh(0, y + high + 130, 0, y + high + 40, '#5d4b9c', 0.6), sh(x - 90, 0, x + 340, 0, '#ffe0cc', 0.6));
  form(ctx, [[x + 40, y + high + 36], [x + wide - 40, y + high + 36], [x + wide + 6, y + high + 82], [x - 6, y + high + 82]], '#4a3b8c', sh(0, y + high + 90, 0, y + high + 30, '#8f7cd0', 0.6));
  for (let row = 0; row < 3; row++) for (let i = 0; i < 15; i++) {
    const [u, v] = [(i + 0.5) / 15, (row + 0.5) / 3];
    const half = wide / 2 - 40 + 46 * v;
    form(ctx, (q) => q.roundRect(x + wide / 2 - half + u * 2 * half - 21, y + high + 39 + v * 42 - 5, 42, 10, 3), '#241a5c', sh(0, y + high + 30 + v * 42, 0, y + high + 46 + v * 42, '#6d5cc0', 0.7));
  }
  form(ctx, (q) => blob(q, [[x - 92, y + high + 116, 1], [x + wide + 92, y + high + 116, 1], [x + wide + 86, y + high + 132], [x - 86, y + high + 132]]), '#7b69b4', sh(0, y + high + 136, 0, y + high + 116, '#33246e', 0.8));
  // the lid
  form(ctx, (q) => q.roundRect(x - 26, y - 26, wide + 52, high + 58, 22), '#cbbbe4', sh(x + wide + 40, 0, x + wide - 60, 0, '#5d4b9c', 0.8), sh(x - 30, 0, x + 30, 0, '#ffe9d8', 0.8));
  form(ctx, (q) => q.roundRect(x - 18, y - 18, wide + 36, high + 38, 16), '#1a1244');
  form(ctx, (q) => q.roundRect(x, y, wide, high, 6), '#7f8fe0', sh(x + wide, y + high, x + 200, y + 100, '#4a4ab0', 0.8), sh(x, y, x + 260, y + 200, '#b7e6f7', 0.7));
  for (let i = 0; i < 3; i++) form(ctx, circlePts(x + 34 + i * 24, y + 25, 7, 18), ['#f3efe2', '#b7a8e6', '#6a5cc0'][i]);
  form(ctx, (q) => q.roundRect(x + wide - 172, y + 13, 148, 24, 12), rgba('#241a5c', 0.6));
}

// ── the other side ──
/**
 * Luna as a moon: a dark disc whose edge is lit. share 0 = a thin crescent at the lower left … 1 = the light goes all round and is a capital O.
 * (x, y) = middle, r = radius in units of the canvas. open 0..1 = the O gets thin until it is only her rim, and she lights up in it
 */
function moon(c, x, y, r, share, { turn = 0, lit = 1, open = 0 } = {}) {
  halo(c, x - r * 0.3 * (1 - share), y + r * 0.3 * (1 - share), r * mix(1.9, 2.3, open), P.c2, 0.5 * lit);
  c.save();
  c.globalAlpha *= mix(0.34, 1, open);
  turbine(c, x, y, r * mix(0.97, 1, open), { turn, blur: mix(0.3, 0.35, open), lit: mix(0.16, 0.95, open), glow: 0.8 * open });
  c.restore();
  if (open >= 1) return;
  // inside the circle lies a smaller, shifted one: what is left between them is light
  const inner = { x: x + r * mix(0.13, 0, share), y: y - r * mix(0.12, 0, share), rx: r * mix(mix(0.99, 0.66, share), 0.985, open), ry: r * mix(mix(0.99, 0.9, share), 0.985, open) };
  const light = (q) => {
    q.arc(x, y, r, 0, 2 * Math.PI);
    q.moveTo(inner.x + inner.rx, inner.y);
    q.ellipse(inner.x, inner.y, inner.rx, inner.ry, 0, 2 * Math.PI, 0, true);
  };
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.clip();
  form(c, light, '#c9f7ff', sh(x + r, y - r, x - r * 0.2, y + r * 0.2, P.c2, 0.75 * (1 - share)), sh(x - r, y + r, x - r * 0.1, y, '#ffffff', 0.8));
  c.restore();
}
const LINES = { size: 372, first: 470, second: 880 };
/** Her name in the call, upper left: whoever speaks is named. It takes over from the big name and stays as long as the sentence */
function caller(c, t, plan) {
  const on = smooth(plan.i - 0.46, plan.i - 0.1, t);
  if (on <= 0) return;
  c.save();
  c.globalAlpha *= on;
  c.translate(-90 * (1 - on), 0);
  form(c, (q) => q.roundRect(70, 60, 330, 100, 16), '#232c7c', sh(420, 170, 180, 80, '#0d1147', 0.7));
  // the thin moon again, as small as a button
  const [x, y, r] = [128, 110, 27];
  halo(c, x - 6, y + 6, r * 2, P.c2, 0.4);
  c.save();
  c.beginPath();
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.clip();
  form(c, (q) => {
    q.arc(x, y, r, 0, 2 * Math.PI);
    q.moveTo(x + 10 + r * 0.92, y - 9);
    q.arc(x + 10, y - 9, r * 0.92, 0, 2 * Math.PI, true);
  }, '#c9f7ff');
  c.restore();
  type(c, 'LUNA', 178, 130, { size: 56, font: 'sans', weight: 700, sp: 9, color: P.cream });
  c.restore();
}
/** Everything in the black window, in its own px (1920 wide). u = the plan, t = film time */
function black(c, t, plan, { quote = 1, her = true } = {}) {
  form(c, (q) => q.rect(0, 0, 1920, HIGH), '#04061c', orb(960, 620, 900, '#141a5c', 0.6));
  const up = xo(lin(plan.moon - 0.1, plan.moon + 1.15, t));
  const talk = smooth(plan.i - 0.34, plan.i + 0.3, t); // the moon goes to its place in the sentence
  const o = letterO();
  const place = { x: mix(960, o.x, talk), y: mix(mix(HIGH + 380, 470, up), o.y, talk), r: mix(250, o.r, talk) };
  if (up > 0 && her) moon(c, place.x, place.y, place.r, talk, { turn: spin(t, -20, 1.4), lit: mix(1, 0.75, talk) });
  const named = s2(lin(plan.name - 0.12, plan.name + 0.22, t)) * (1 - smooth(plan.i - 0.4, plan.i - 0.12, t));
  if (named > 0) type(c, 'LUNA', 960, 930 + 60 * (1 - named), { size: 190, sp: 22, align: 'center', color: P.cream, a: named });
  if (quote <= 0) return;
  c.save();
  c.globalAlpha *= quote;
  caller(c, t, plan);
  const word = (text, x, y, time) => {
    const come = xo(lin(time - 0.1, time + 0.26, t));
    if (come <= 0) return;
    type(c, text, x, y + 90 * (1 - come), { size: LINES.size, color: P.cream, a: clamp(come * 1.6) });
  };
  const widths = quoteWidths();
  word('“I', widths.line1, LINES.first, plan.i);
  word('HAVE', widths.line1 + widths.i, LINES.first, plan.have);
  word('N', widths.line2, LINES.second, plan.no);
  word('FACE!”', widths.line2 + widths.no, LINES.second, plan.word);
  c.restore();
}
let widthsOnce;
function quoteWidths() {
  if (widthsOnce) return widthsOnce;
  const ruler = canvas(8, 8)[1];
  const wide = (text) => widthOf(ruler, text, { size: LINES.size });
  const [i, have, n, o, face, gap] = [wide('“I'), wide('HAVE'), wide('N'), wide('O'), wide('FACE!”'), wide(' ')];
  const total1 = i + gap + have;
  const total2 = n + o + gap + face;
  return widthsOnce = { line1: 960 - total1 / 2, i: i + gap, line2: 960 - total2 / 2 - 10, n, o, no: n + o + gap };
}
/** Where the O of NO stands. It is the moon. */
function letterO() {
  const widths = quoteWidths();
  const r = LINES.size * 0.342;
  return { x: widths.line2 + widths.n + widths.o / 2 + 4, y: LINES.second - LINES.size * 0.332, r };
}

/** The applicant from behind, freshly ironed. (x, y) = middle of the head. nod −1 … 1 */
function applicant(ctx, x, y, k, t, { nod = 0, jump = 0 } = {}) {
  const breath = Math.sin(t * 1.5) * 1.2;
  scaled(ctx, x, y - 10 * jump, k, (c) => {
    c.save();
    c.translate(0, breath);
    const [base, lit, shade] = SHIRT.coat;
    form(c, (q) => q.roundRect(-33, 24, 66, 84, 12), SHIRT.skin[0], sh(0, 40, 0, 86, SHIRT.skin[2], 0.7), sh(40, 0, 12, 0, SHIRT.skin[1], 0.7)); // the neck
    for (const side of [-1, 1]) { // the arms, on the table in front of him
      form(c, limb(spline([[side * 142, 178], [side * 186, 300], [side * 214, 420], [side * 196, 480]], 18), [56, 54, 48, 44]), base, sh(-280, 0, -170, 0, '#ffd8b4', 0.9), sh(290, 0, 214, 0, '#bff0ff', 0.95), sh(side * 110, 0, side * 172, 0, shade, 0.7));
      form(c, limb(spline([[side * 196, 196], [side * 236, 320], [side * 254, 420]], 14), [0.6, 2, 0.8]), '#ffffff'); // the fold of the iron
    }
    const back = [[-44, 96, 1], [-96, 114], [-150, 132], [-176, 176], [-166, 300], [-168, 470, 1], [168, 470, 1], [166, 300], [176, 176], [150, 132], [96, 114], [44, 96, 1]];
    form(c, (q) => blob(q, back, { k: 0.3 }), base, sh(-70, 480, 60, 180, shade, 0.7), sh(-230, 0, -120, 0, '#ffd8b4', 0.85), sh(226, 0, 150, 0, '#bff0ff', 0.95));
    for (const side of [-1, 1]) form(c, limb(spline([[side * 158, 160], [side * 150, 230], [side * 158, 330], [side * 160, 470]], 16), [1, 3.5, 5, 6]), rgba('#6f58a6', 0.85)); // the seam of the sleeve
    // seam of the shoulders, the pleat under it
    form(c, limb(spline([[-150, 160], [-70, 176], [0, 181], [70, 176], [150, 160]], 20), Array(5).fill(1.5)), rgba('#8069b4', 0.8));
    form(c, [[-13, 181], [13, 181], [17, 470], [-17, 470]], rgba('#a48fcc', 0.5), sh(-18, 0, 6, 0, '#7d66b0', 0.7));
    // the folds of the iron: sharp lines, light on one side, shade on the other
    for (const [fx, w] of [[-72, 26], [72, 26]]) {
      form(c, [[fx, 128], [fx + w, 132], [fx + w, 470], [fx, 470]], null, sh(fx + w, 0, fx, 0, shade, 0), sh(fx - 1, 0, fx + w, 0, '#8d77bd', 0.55, 1.4));
      form(c, (q) => q.rect(fx - 3, 126, 3, 344), '#ffffff');
    }
    form(c, [[-124, 292], [124, 292], [124, 318], [-124, 318]], null, sh(0, 291, 0, 318, '#8d77bd', 0.5, 1.4));
    form(c, (q) => q.rect(-124, 289, 248, 3), '#ffffff');
    // the collar
    form(c, (q) => blob(q, [[-64, 104, 1], [-45, 78], [0, 70], [45, 78], [64, 104, 1], [40, 112], [0, 117], [-40, 112]]), base, sh(0, 124, 0, 84, shade, 0.75), sh(70, 0, 34, 0, '#bff0ff', 0.9), sh(-70, 0, -34, 0, '#ffd8b4', 0.8));
    form(c, (q) => blob(q, [[-45, 77], [0, 68], [45, 77], [42, 82], [0, 74], [-42, 82]]), '#ffffff');
    c.restore();
    c.save();
    c.rotate(0.05 * nod);
    headF(c, SHIRT, 'short', 0.1, nod * 0.4, { l: 0.9, r: 1, back: 1 });
    c.restore();
  });
}
/** The small window of the call with the applicant in it */
function ownWindow(ctx, t, x, y, wide, { jump = 0 } = {}) {
  const high = wide * 0.62;
  form(ctx, (q) => q.roundRect(x - 4, y - 4, wide + 8, high + 8, 10), '#e9ddf4', sh(x + wide, y + high, x, y, '#8d78c8', 0.7));
  clipped(ctx, (q) => q.roundRect(x, y, wide, high, 7), (q) => {
    form(q, (p) => p.rect(x, y, wide, high), '#e7b2bc', sh(x + wide, y, x, y, '#a58acb', 0.8));
    halo(q, x + wide * 0.86, y + high * 0.2, wide * 0.5, '#ffe6c6', 0.7);
    const look = { ...SHIRT, coat: ['#fbeee2', '#ffffff', '#9c86c6'] };
    bust(q, x + wide * 0.5, y + high * (0.47 - 0.05 * jump), wide * 3.9, look, { turn: 0.02, l: 0.7, r: 0.6, nod: 0.25 * jump, big: 1.08 });
    form(q, [[x + wide * 0.5 - wide * 0.026, y + high * 0.84], [x + wide * 0.5 + wide * 0.026, y + high * 0.84], [x + wide * 0.5 + wide * 0.045, y + high * 1.1], [x + wide * 0.5 - wide * 0.045, y + high * 1.1]], '#5f7fe0');
  });
}

/** How far the camera is: 0 the kitchen, 1 the black window nearly fills the picture */
function callCamera(t, plan) {
  const first = smooth(plan.moon - 0.2, plan.moon + 0.95, t);
  const second = smooth(plan.i - 0.38, plan.i + 0.36, t);
  const z = Math.exp(Math.log(1.55) * first + Math.log(2.13 / 1.55) * second) * (1 + 0.02 * lin(plan.a, plan.moon - 0.1, t) + 0.016 * lin(plan.i + 0.36, plan.hands, t));
  const share = clamp((z - 1) / 1.13);
  const [mx, my] = [OTHER.x + OTHER.wide / 2, OTHER.y + OTHER.high / 2];
  return { z, x: mx, y: my, sx: mix(mx, 960, share), sy: mix(my, 540, share) };
}
/** The light of the screen, over everything in the kitchen */
const screenLight = (ctx, much = 1) => halo(ctx, 1190, 560, 700, '#bfeaff', 0.16 * much, { flat: 0.6 });
/** 3.24 to 3.26. show = { quote: 0..1 } how much of the sentence is still there, { her: false } without the moon, { light: false } without the light of the screen, { call: 0..1 } how big the small window still is */
export function interview(ctx, t, s, show = {}) {
  const plan = callPlan(s);
  const cam = callCamera(t, plan);
  const jump = Math.exp(-Math.max(0, t - plan.i - 0.05) * 3) * smooth(plan.i - 0.05, plan.i + 0.12, t);
  const layer = (depth, draw) => { // things nearer to us grow faster
    const z = cam.z ** depth;
    ctx.save();
    ctx.translate(mix(cam.x, cam.sx, 1), mix(cam.y, cam.sy, 1));
    ctx.scale(z, z);
    ctx.translate(-cam.x, -cam.y);
    withUnit(z, draw);
    ctx.restore();
  };
  layer(0.86, () => {
    ctx.drawImage(kitchen(), -100, -100);
    ironing(ctx, t);
  });
  layer(1, () => {
    tableTop(ctx);
    if (cam.z < 1.9) mug(ctx, 1810, 900, 1.05, { steam: 0.6, t });
    laptop(ctx);
    clipped(ctx, (c) => c.roundRect(OTHER.x, OTHER.y, OTHER.wide, OTHER.high, 5), (c) => {
      c.translate(OTHER.x, OTHER.y);
      c.scale(K, K);
      withUnit(K, () => black(c, t, plan, show));
    });
    const call = show.call ?? 1;
    if (call > 0.02) ownWindow(ctx, t, OTHER.x + OTHER.wide - 14 - 150 * call, OTHER.y + OTHER.high - 15 - 93 * call, 150 * call, { jump });
    if (show.light !== false) screenLight(ctx);
  });
  layer(1.75, () => {
    applicant(ctx, HEAD.x, HEAD.y, HEAD.k, t, { nod: 0.5 * Math.sin(t * 1.1) * 0.3 - 0.4 * jump, jump });
  });
}

// ── 3.23 → 3.24 ──
/** The tag of the staff comes off the apron and flies up to us. A light runs over it, and what is written on it goes out: its cream is the back of a shirt. */
export const tagIsAShirt = {
  k: 'fn', lead: 0.15, dur: 1.32,
  fn(ctx, u, before, after, t, s) {
    before(ctx);
    if (u <= 0) return;
    const next = timesOf(s, '3.24', '3.27');
    const here = { x: 960 + (HOOK.x + 12 - 960) * 1.035, y: 480 + (HOOK.y + 282 - 480) * 1.035, k: 400 / 460 * 1.035 };
    const grow = u < 0.12 ? 0.5 * (u / 0.12) ** 2 * 0.12 : u - 0.06; // starts softly, then at an even speed
    const k = here.k * Math.exp(Math.log(17.5 / here.k) * clamp(grow / 0.94));
    const way = clamp((k - here.k) / (6 - here.k));
    const [x, y] = [mix(here.x, 960, s2(way)), mix(here.y, 520, s2(way))];
    const glare = smooth(0.06, 0.52, u);
    nameTag(ctx, x, y, 460 * k, ['KAIA', 'STAFF'], { cast: smooth(0, 0.2, u), swing: 0.2 * swingAfter(t, storePlan(s).staff) * (1 - smooth(0, 0.3, u)) });
    // it takes the morning light of the store with it for a moment
    if (u < 0.3) clipped(ctx, (c) => {
      c.roundRect(x - 230 * k, y - 58 * k, 460 * k, 116 * k, 18 * k);
      c.moveTo(x + 13 * k, y - 58 * k);
      c.arc(x, y - 58 * k, 13 * k, 0, 7);
    }, (c) => halo(c, 960 + (1560 - 960) * 1.035, 480 + (620 - 480) * 1.035, 760 * 1.035, '#ffb79a', 0.32 * (1 - smooth(0.02, 0.3, u)), { flat: 0.8, grain: 0.4 }));
    clipped(ctx, (c) => c.roundRect(x - 219 * k, y - 47 * k, 438 * k, 94 * k, 11 * k), (c) => {
      // what is written goes out behind the edge of the light
      const edge = mix(x - 320 * k, x + 330 * k, glare);
      c.save();
      c.beginPath();
      c.rect(-50, -50, Math.max(0, edge + 50), H + 100);
      c.clip();
      const move = 1 - s2(way);
      c.translate((x - HEAD.x) * move, (y - (HEAD.y + 420)) * move);
      interview(c, t, next);
      c.restore();
      form(c, [[edge - 90 * k, y - 60 * k], [edge + 30 * k, y - 60 * k], [edge - 10 * k, y + 60 * k], [edge - 130 * k, y + 60 * k]], rgba('#ffffff', 0.9 * (1 - smooth(0.4, 0.56, u))));
    });
  },
};

// ── 3.27 ──
const DISC = { x: 640, y: 420, r: 232 };
/** One empty glove, hanging from its cuff at (0, 0), 1 unit = 1 px. side −1 left hand, 1 right hand */
function glove(c, side, seed) {
  const [base, lit, shade] = ['#f1dccb', '#c9f4ff', '#6f58a6'];
  const random = prng(seed);
  const steps = [sh(side * 0 + 70, 0, -10, 0, shade, 0.85), sh(-86, 0, -34, 0, lit, 0.95)];
  // fingers without anybody in them: flat, a little folded
  const fingers = [[-46, 210, -66, 330, 24], [-16, 222, -22, 372, 25], [16, 220, 22, 360, 25], [46, 206, 60, 318, 22]];
  for (const [x0, y0, x1, y1, r] of fingers) {
    const bend = 14 * (random() - 0.5);
    form(c, limb(spline([[x0, y0 - 30], [mix(x0, x1, 0.5) + bend, mix(y0, y1, 0.5)], [x1 - bend * 0.6, y1]], 14), [r, r * 1.02, r * 0.86]), base, ...steps.map((step) => step), sh(0, y1 + 40, 0, y1 - 60, shade, 0.5));
    form(c, limb([[mix(x0, x1, 0.42) - r * 0.8, mix(y0, y1, 0.5)], [mix(x0, x1, 0.5) + r * 0.7, mix(y0, y1, 0.56)]], [1, 3]), rgba('#6f58a6', 0.55));
  }
  form(c, limb(spline([[side * 44, 112], [side * 98, 166], [side * 108, 248]], 14), [28, 25, 20]), base, sh(side > 0 ? 150 : -60, 0, side > 0 ? 40 : -100, 0, shade, 0.7), sh(-140, 0, -84, 0, lit, 0.95), sh(0, 290, 0, 200, shade, 0.5));
  form(c, (q) => blob(q, [[-58, 24, 1], [58, 24, 1], [72, 110], [70, 224], [0, 238], [-70, 224], [-72, 110]]), base, ...steps, sh(0, 250, 0, 160, shade, 0.35));
  for (const [x, a] of [[-24, 0.5], [18, 0.4]]) form(c, limb(spline([[x, 60], [x + 10 * side, 130], [x - 4, 200]], 10), [2, 5, 1]), rgba('#6f58a6', a));
  form(c, (q) => blob(q, [[-66, -20, 1], [66, -20, 1], [60, 34, 1], [-60, 34, 1]]), '#d79f38', sh(80, 0, 0, 0, '#5a3264', 0.85), sh(-80, 0, -30, 0, lit, 0.9));
  form(c, (q) => q.ellipse(0, -20, 66, 13, 0, 0, 7), '#2a1a55', sh(-70, 0, 0, 0, '#7fa8e0', 0.5)); // nobody inside
}
/**
 * The door of the store before sunrise. come 0..1: 0 = only her in the dark, 1 = her shelves are there · slide 0..1: how far the door has come in from the right,
 * away = px it stands to the right before that · glow = her light
 */
function doorPicture(ctx, t, plan, { come = 1, slide = come, away = 1500, glow = 1, disc = true } = {}) {
  // the room behind the pane
  form(ctx, (q) => q.rect(-2400, -1800, 6600, 4600), '#070a2a', orb(DISC.x, DISC.y, 980, '#1f4f8c', 0.75 * glow));
  const room = art('gloves room', 3500, 1200, (c) => { // long enough for the moment when she is still small
    c.translate(500, 0);
    for (const [y, seed] of [[250, 4], [520, 13], [800, 19]]) {
      goods(c, -500, 3000, y, seed, { light: [DISC.x + 40, 0], lit: '#6fd8f2', high: 128, tones: ['#1a2160', '#241f66', '#152a6a', '#2a1f5c'], shade: '#070a2a' });
      form(c, (q) => q.rect(-500, y, 3500, 18), '#2a2470', sh(0, y + 20, 0, y + 2, '#0a0b30', 0.8), sh(DISC.x + 40, 0, DISC.x + 500, 0, '#5fc9ea', 0.6), sh(DISC.x + 40, 0, DISC.x - 480, 0, '#5fc9ea', 0.6));
    }
  }, 1);
  ctx.save();
  ctx.globalAlpha *= 0.85 * come;
  ctx.drawImage(room, -540 - 26 * (1 - come), 60);
  ctx.restore();
  halo(ctx, DISC.x, DISC.y, 560, P.c2, 0.5 * glow);
  if (disc) turbine(ctx, DISC.x, DISC.y, DISC.r, { turn: spin(t, -20, 1.4), blur: 0.35, lit: 0.95 * glow, glow: 0.8 * glow });
  if (slide <= 0) return;
  // the door comes from the right
  const dx = away * (1 - slide);
  ctx.save();
  ctx.translate(dx, 0);
  const door = art('gloves door', 1100, H + 160, (c) => {
    c.translate(0, 80);
    form(c, (q) => q.rect(190, -80, 330, H + 160), '#4a4aa4', sh(540, 0, 280, 0, '#1a1a5c', 0.85), sh(180, 0, 240, 0, '#8fe6ff', 0.85), sh(0, H, 0, 300, '#1a1a5c', 0.5));
    form(c, (q) => q.rect(232, -80, 6, H + 160), rgba('#1a1a5c', 0.7));
    form(c, (q) => q.rect(470, -80, 8, H + 160), rgba('#1a1a5c', 0.7));
    form(c, (q) => q.rect(520, -80, 600, H + 160), '#2f2a7c', sh(1100, 0, 560, 0, '#14123f', 0.9));
    form(c, (q) => q.rect(520, -80, 46, H + 160), '#5c58b4', sh(570, 0, 530, 0, '#1a1a5c', 0.9)); // the frame of the door
    for (let y = -60; y < H + 80; y += 58) form(c, (q) => q.rect(570, y, 530, 4), rgba('#0e0c34', 0.7), sh(0, y + 10, 0, y, '#6a62c4', 0.3));
  }, 1);
  ctx.drawImage(door, 980, -80);
  // the frame of the pane, the light on it
  form(ctx, [[1150, -60], [1176, -60], [1176, H + 60], [1150, H + 60]], '#8fb8ec', sh(1180, 0, 1150, 0, '#2a2a80', 0.8));
  halo(ctx, 1180, 440, 330, P.c1, 0.3 * glow);
  // the handle: a bar of brass, bent back into the door at both ends
  const bar = spline([[1336, 176], [1246, 186], [1226, 250], [1226, 420], [1226, 600], [1246, 664], [1336, 674]], 40);
  const wind = 0.045 * Math.sin(t * 1.9) + 0.02 * Math.sin(t * 3.1);
  const cord = [[1106, 366], [1150, 318], [1226, 296], [1302, 318], [1346, 372]];
  const pair = [[1352, 392, 1, -0.07, 6], [1100, 384, -1, 0.08, 3]];
  // first all the shadows on the wood, then the things: the light comes from the left, out of the store
  ctx.save();
  ctx.globalAlpha *= 0.5;
  form(ctx, limb(bar.map(([x, y]) => [x + 62, y + 34]), Array(7).fill(20)), '#120f3c');
  for (const [x, y, side, lean, seed] of pair) {
    if (side < 0) continue; // the other one hangs before the glass
    ctx.save();
    ctx.translate(x + 74, y + 40);
    ctx.rotate(lean * 0.6 + wind);
    ctx.drawImage(gloveShadow(side, seed), -190, -70, 380, 520);
    ctx.restore();
  }
  ctx.restore();
  form(ctx, limb(bar, Array(7).fill(23)), '#d79f38', sh(1270, 0, 1226, 0, '#5a2f4c', 0.9), sh(1196, 0, 1222, 0, '#eafcff', 0.95));
  for (const y of [175, 675]) form(ctx, circlePts(1346, y, 38, 40), '#c08a38', sh(1390, y + 30, 1330, y - 10, '#4a2646', 0.9), sh(1306, y - 20, 1336, y, '#eafcff', 0.7));
  // the pair of gloves, tied together at their cuffs, over the bar
  for (const [x, y, side, lean, seed] of pair) scaled(ctx, x, y, 1.12, (c) => glove(c, side, seed), lean + wind * (side > 0 ? 1.2 : 1));
  form(ctx, limb(spline(cord, 24), Array(5).fill(5.5)), '#e9cfa6', sh(0, 400, 0, 300, '#7a4a6a', 0.7));
  form(ctx, (q) => q.ellipse(1226, 298, 32, 18, 0, 0, 7), '#e9cfa6', sh(1262, 320, 1220, 296, '#7a4a6a', 0.8));
  ctx.restore();
}
const gloveShadow = (side, seed) => art(`glove shadow ${side}`, 380, 520, (c) => {
  c.translate(190, 70);
  c.beginPath();
  for (const [x0, y0, x1, y1, r] of [[-46, 210, -66, 330, 24], [-16, 222, -22, 372, 25], [16, 220, 22, 360, 25], [46, 206, 60, 318, 22]]) form(c, limb([[x0, y0 - 30], [x1, y1]], [r, r * 0.9]), '#120f3c');
  form(c, limb([[side * 44, 112], [side * 98, 166], [side * 108, 248]], [28, 25, 20]), '#120f3c');
  form(c, (q) => q.roundRect(-70, -20, 140, 256, 30), '#120f3c');
}, 1);
/** 3.27: she has no hands. A pair of gloves hangs on the door, and nobody is in it. */
export function noHands(ctx, t, s, show = {}) {
  const plan = callPlan(s);
  const push = 1 + 0.045 * lin(plan.hands, plan.end + 0.2, t);
  ctx.save();
  ctx.translate(1060, 470);
  ctx.scale(push, push);
  ctx.translate(-1060, -470);
  withUnit(push, () => doorPicture(ctx, t, plan, show));
  ctx.restore();
}
/** Where the disc hangs behind the door: { x, y, r }, px */
export const DOOR_DISC = DISC;

// ── 3.26 → 3.27 ──
/** The O of NO comes closer. It is her, and the black round her is the dark store: a door slides before it. */
export const letterIsTheStore = {
  k: 'fn', lead: 0.5, dur: 0.86, // so the empty gloves hang there for a second and a half
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.27', '3.28');
    const plan = callPlan(s);
    const cam = callCamera(t, plan);
    const o = letterO();
    const [ox, oy] = [OTHER.x + o.x * K, OTHER.y + o.y * K]; // in the picture of the kitchen
    const now = { x: cam.sx + (ox - cam.x) * cam.z, y: cam.sy + (oy - cam.y) * cam.z, r: o.r * K * cam.z };
    const push = 1 + 0.045 * lin(plan.hands, plan.end + 0.2, t);
    const goal = { x: 1060 + (DISC.x - 1060) * push, y: 470 + (DISC.y - 470) * push, r: DISC.r * push };
    const go = smooth(0, 0.86, u);
    const place = { r: Math.exp(mix(Math.log(now.r), Math.log(goal.r), go)), x: mix(now.x, goal.x, go), y: mix(now.y, goal.y, go) };
    const change = smooth(0.1, 0.56, u);
    if (u < 0.62) through(ctx, now, place, () => interview(ctx, t, s, { quote: 1 - smooth(0.04, 0.34, u), call: 1 - smooth(0.02, 0.26, u), her: false, light: false }));
    ctx.save(); // the store behind her comes out of the black while the last words go
    ctx.globalAlpha *= smooth(0.14, 0.4, u);
    through(ctx, goal, place, () => noHands(ctx, t, next, { come: smooth(0.16, 0.62, u), slide: smooth(0.34, 1, u), away: (1500 * goal.r) / place.r, disc: u >= 0.56 }));
    ctx.restore();
    // she stands behind the door that slides in
    if (u < 0.56) moon(ctx, place.x, place.y, place.r, 1, { turn: spin(t, -20, 1.4), lit: mix(0.75, 1, change), open: change });
    if (u < 0.5) through(ctx, now, place, (c) => { // the light of the screen lies over all of it
      c.translate(cam.sx, cam.sy);
      c.scale(cam.z, cam.z);
      c.translate(-cam.x, -cam.y);
      withUnit(cam.z, () => screenLight(c, 1 - smooth(0.02, 0.5, u)));
    });
  },
};
