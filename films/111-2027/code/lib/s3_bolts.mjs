// 3.08–3.09 · The hand sets a gauge on a bolt that is larger than the person it belongs to. Six years of poker take a machine as long as measuring the bolts takes a crew. Half of them.
import {
  art, at, blob, c3o, circlePts, clamp, flatLook, form, H, halo, lin, limb, memo, mix, mixHex, orb, orbIn, P, personS,
  plate, rgba, s2, scaled, sh, unit, W, widthOf, xo,
} from '../../../../bausatz/index.mjs';
import { hand, handPath, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { smooth, through, timesOf, zoomBetween } from './passage.mjs';
import { dome, domePlan, REACH, reaching } from './s3_dome.mjs';
import { armTo, clipped, CREW, GLOVED, helmet, type } from './s3_teile.mjs';

const TURN = 2 * Math.PI;
/** Pale steel and the gold of everything that is measured: [base, lit, shadow, deepest] */
export const METAL = { steel: ['#c4b9df', '#fff6e6', '#5a4f98', '#2c2562'], gold: ['#e2a33a', '#fff3c6', '#8c4a2c', '#4c2540'] };

// ── a bolt as high as a house ──
const hexFaces = [
  { face: [[130, 354, 1], [206, 334], [286, 374, 1], [286, 562, 1], [130, 532, 1]], tone: 0.95 },
  { face: [[286, 374, 1], [410, 330], [534, 374, 1], [534, 562, 1], [286, 562, 1]], tone: 0.45 },
  { face: [[534, 374, 1], [614, 334], [690, 354, 1], [690, 532, 1], [534, 562, 1]], tone: 0 },
];
const THREAD = { from: 716, to: 1016, pitch: 27, left: 272, right: 548 };
/** The bolt of 3.08 in the px of that picture: head up, x 110 … 710, y 118 … 1016. The lamp stands on its right */
function giantBolt(c, metal) {
  const [base, lit, dark, deep] = METAL[metal];
  // shank and thread
  form(c, (q) => q.rect(THREAD.left, 580, THREAD.right - THREAD.left, 440), base, sh(THREAD.left - 10, 0, 440, 0, dark, 0.95), sh(0, 580, 0, 690, deep, 0.75), sh(THREAD.right + 12, 0, 486, 0, lit, 0.95), sh(THREAD.right + 4, 0, 530, 0, dark, 0.25));
  for (let y = THREAD.from; y < THREAD.to; y += THREAD.pitch) {
    const sag = 10 + (y - 560) * 0.045;
    const ridge = (lift) => Array.from({ length: 17 }, (_, i) => {
      const u = i / 16;
      return [mix(THREAD.left - 11, THREAD.right + 11, u), y + lift + 9 * (u - 0.5) + sag * Math.sin(Math.PI * u) - 4 * Math.abs(2 * u - 1) ** 8];
    });
    form(c, [...ridge(9), ...ridge(18).reverse()], deep, sh(560, 0, 380, 0, dark, 0.9));
    form(c, [...ridge(-9), ...ridge(9).reverse()], base, sh(THREAD.left - 14, 0, 430, 0, dark, 0.9), sh(THREAD.right + 16, 0, 470, 0, lit, 1), sh(0, y + 22, 0, y + 4, dark, 0.35));
  }
  // the collar under the head
  form(c, [[130, 500], [690, 500], [690, 556], [534, 588], [286, 588], [130, 556]], deep, sh(690, 0, 470, 0, dark, 0.8));
  form(c, (q) => blob(q, [[112, 552, 1], [410, 590], [690, 552, 1], [694, 578], [670, 594, 1], [410, 632], [134, 594, 1], [108, 578]]), base, sh(90, 0, 470, 0, dark, 0.95), sh(720, 0, 560, 0, lit, 0.55), sh(0, 650, 0, 596, deep, 0.7));
  // the domed cap: the plaster dome of 3.06, seen from outside
  form(c, (q) => blob(q, [[172, 380, 1], [186, 262], [282, 150], [410, 116], [538, 150], [634, 262], [648, 380, 1]]), base, sh(150, 330, 390, 240, dark, 0.85), (q) => {
    const light = q.createRadialGradient(520, 250, 20, 520, 250, 250);
    [[0, 1], [0.45, 0.86], [0.75, 0.4], [1, 0]].forEach(([stop, alpha]) => light.addColorStop(stop, rgba(lit, alpha)));
    q.fillStyle = light;
    q.fillRect(150, 100, 520, 320);
  }, orb(500, 236, 230, lit, clamp(1.5 - unit() / 3), 0.9), sh(668, 260, 580, 260, lit, 0.9), sh(0, 400, 0, 330, dark, 0.5));
  for (const { face, tone } of hexFaces) {
    const xs = face.map(([x]) => x);
    form(c, (q) => blob(q, face, { k: 0.2 }), base, sh(Math.min(...xs) - 30, 0, Math.max(...xs) + 90, 0, dark, tone), sh(0, 600, 0, 470, dark, 0.6), !tone && sh(712, 0, 560, 0, lit, 1), sh(0, 330, 0, 366, lit, 0.4 + 0.5 * (1 - tone)), !tone && sh(0, 590, 0, 470, dark, 0.85));
  }
  for (const x of [286, 534]) form(c, [[x - 2.5, 376], [x + 2.5, 376], [x + 2.5, 560], [x - 2.5, 560]], x < 400 ? rgba(lit, 0.45) : lit);
}

// ── the gauge ──
export const TICKS = 24;
/** Direction of tick i: 0 at the bottom, clockwise, so that number 12 is at the top */
export const tickAngle = (i) => Math.PI / 2 + (i * TURN) / TICKS;
/** A dial gauge, (x, y) = middle of its face, r = radius of the face. needle = its direction in ticks. 24 ticks run round it. stem = false leaves out the pin below */
export function gauge(ctx, x, y, r, { needle = 0, stem = true } = {}) {
  scaled(ctx, x, y, r / 100, (c) => {
    if (stem) {
      form(c, (q) => q.roundRect(-13, 96, 26, 58, 5), '#3a4699', sh(18, 0, -4, 0, '#e8e4ff', 0.9), sh(-16, 0, 0, 0, '#141a55', 0.8));
      form(c, (q) => q.roundRect(-6, 150, 12, 26, 4), '#9aa6ee', sh(8, 0, -2, 0, '#ffffff', 0.9));
      form(c, (q) => q.arc(0, 178, 9, 0, 7), '#e8a63c', sh(-8, 184, 2, 174, '#7d4327', 0.9), sh(9, 170, 0, 178, '#fff2c4', 0.9));
    }
    form(c, (q) => q.arc(-5, 4, 117, 0, 7), '#131850');
    form(c, (q) => q.arc(0, 0, 117, 0, 7), '#33409a', sh(-100, 90, 10, -10, '#141a58', 0.95), sh(110, -80, 40, -30, '#c9d2ff', 0.95));
    form(c, (q) => q.arc(0, 0, 103, 0, 7), '#7a4a2c', sh(80, -80, -10, 20, '#ffd98c', 1));
    form(c, (q) => q.arc(0, 0, 98, 0, 7), '#f7eedb', sh(-90, 80, 10, -20, '#b9a9cf', 0.75), sh(90, -80, 20, -10, '#fffdf4', 0.9));
    for (let i = 0; i < TICKS; i++) {
      const a = tickAngle(i);
      const [low, thick] = i % 6 ? [70, 2.6] : [62, 4.4];
      const [dx, dy] = [Math.cos(a), Math.sin(a)];
      form(c, [[low, -thick], [90, -thick], [90, thick], [low, thick]].map(([out, side]) => [dx * out - dy * side, dy * out + dx * side]), '#252a6c');
    }
    const a = tickAngle(needle);
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const hand1 = (shift) => [[-22, -5], [8, -5.5], [84, -0.8], [84, 0.8], [8, 5.5], [-22, 5]].map(([out, side]) => [dx * out - dy * side + shift[0], dy * out + dx * side + shift[1]]);
    form(c, hand1([-4, 4]), rgba('#8d7fb4', 0.6));
    form(c, hand1([0, 0]), '#d98a24', sh(0, -60, 0, 60, '#7d3f22', 0.4));
    form(c, (q) => q.arc(0, 0, 11, 0, 7), '#252a6c', sh(8, -8, -4, 4, '#aab4ff', 0.9));
  });
}

// ── who measures ──
const DIAL = { x: 440, y: 232, r: 84 };
const HAND = { x: 545, y: 292, size: 51 };
const HIM = { x: 664, foot: 654, h: 470 };
const SHOULDER = [659, 298];
/** When what happens in 3.08 */
export function boltPlan(s) {
  return {
    start: s.a, set: s.a + 0.84,
    labels: [s.a + 0.62, s.a + 0.84], run: [s.a + 0.9, s.w('measured') + 0.02], gold: s.w('measured') - 0.05,
    zoom: s.b - 0.56, there: s.b + 0.16,
  };
}
const needleAt = (t, plan) => {
  const u = t - plan.set;
  return u < 0 ? 0 : 3.2 * Math.exp(-3.4 * u) * Math.abs(Math.sin(u * 11)) + 0.12 * Math.sin(t * 9) * Math.exp(-0.6 * u);
};
/** His shadow on the bolt in one piece, so that nothing shines through where coat and legs overlap. 400 × 560 px of the picture, his feet at (200, 540) */
const hisShadow = (metal) => art(`bolts his shadow ${metal}`, 400, 560, (c) => {
  const flat = flatLook(metal === 'gold' ? '#7a3f34' : '#54499a');
  personS(c, 200, 540, HIM.h * 1.02, { t: 0, flip: true, arms: 'none', look: flat });
  form(c, (q) => q.arc(196, 530 - 0.95 * HIM.h, 0.068 * HIM.h, 0, 7), flat.hair);
}, 2);
/** The scaffold he stands on */
function scaffold(c) {
  const [left, right, top, floor] = [596, 802, HIM.foot, 1016];
  const pole = (x, wide, tone) => form(c, (q) => q.rect(x, top + 8, wide, floor - top - 8), tone, sh(x + wide + 2, 0, x + wide * 0.3, 0, '#ffd9ae', 0.9), sh(x - 2, 0, x + wide * 0.5, 0, '#121552', 0.7));
  pole(left + 20, 11, '#3d3f8e');
  pole(right - 34, 11, '#3d3f8e');
  c.strokeStyle = '#34377f';
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(left + 26, top + 30);
  c.lineTo(right - 26, top + 190);
  c.moveTo(right - 26, top + 200);
  c.lineTo(left + 26, floor - 10);
  c.stroke();
  for (const y of [top + 196, floor - 14]) form(c, (q) => q.rect(left + 18, y, right - left - 40, 9), '#4a4b9e', sh(0, y - 2, 0, y + 7, '#ffd9ae', 0.6));
  pole(left + 4, 14, '#4c4ea6');
  pole(right - 18, 14, '#4c4ea6');
  // rail behind him, boards under his feet
  form(c, (q) => q.rect(right - 12, top - 214, 9, 216), '#4c4ea6', sh(right, 0, right - 8, 0, '#ffd9ae', 0.9));
  form(c, (q) => q.rect(690, top - 214, right - 688, 9), '#5a5cb4', sh(0, top - 216, 0, top - 208, '#ffd9ae', 0.8));
  form(c, (q) => q.roundRect(left - 12, top, right - left + 26, 18, 4), '#8a5a4c', sh(0, top - 3, 0, top + 8, '#ffd9ae', 1), sh(left - 20, 0, left + 120, 0, '#3a2350', 0.8));
}
/** Head, helmet and body of the one who measures, without the arm that reaches out */
function measurer(c, t, { nod = 0.05, lamp = 1 } = {}) {
  const { x, foot, h } = HIM;
  personS(c, x, foot, h, { t, flip: true, arms: 'none', look: CREW, nod, l: 0.9, r: 0.45, shade: 0.7 });
  helmet(c, x - 4, foot - 0.934 * h, 0.067 * h, { turn: -0.8, lamp, l: 0.4, r: 1, tilt: -0.05 });
  scaled(c, x, foot, h / 1000, (q) => {
    armTo(q, GLOVED, [-8, -760], [-92, -474], { bend: 1, wide: [50, 46, 33], l: 0.9, r: 0.2, shade: 0.75, palm: 1.7 });
  }, 0, true);
}
/** A point given from the middle of the hand of 3.07, seen from so far away that the hand is as small as here */
const fromFar = (x, y) => [HAND.x + (x * HAND.size) / REACH.size, HAND.y + (y * HAND.size) / REACH.size];
/** From one point part of the way to another */
const towards = (a, b, share) => [mix(a[0], b[0], share), mix(a[1], b[1], share)];
/**
 * Bolt, gauge, the one who measures and his hand, in the px of 3.08. near 1 = the hand is still the one of 3.07 … 0 = it holds the gauge
 * golden 0..1 = how far the gold has run over the bolt · hang = px, so far above its place the gauge still hangs on its cable
 */
function measuring(c, t, plan, { near = 0, golden = 0, hang = 0, loose = 0, from = null, needle = needleAt(t, plan) }) {
  giantBolt(c, 'steel');
  if (golden > 0) {
    clipped(c, (q) => q.arc(DIAL.x, 390, 1000 * golden, 0, 7), (q) => giantBolt(q, 'gold'));
  }
  const closed = 1 - near;
  const options = {
    look: GLOVED, side: 'right', plain: true, girth: 1.07, l: 0.3, r: 1, under: 0.45, shade: 0.8,
    yaw: mix(12, from?.yaw ?? 0, near), roll: mix(-64, from?.roll ?? 0, near), pitch: mix(4, from?.pitch ?? 0, near),
    pose: mixPose(from?.pose ?? POSE.fold, POSE.fold, closed), elbow: towards([608, 352], fromFar(1050, 960), near), t,
  };
  // the shadow of the hand on the steel, away from the lamp
  form(c, handPath(HAND.x - 9.6, HAND.y - 7.5, HAND.size * 1.04, { ...options, elbow: towards([598, 344], fromFar(900, 842), near) }), mixHex('#9c8fc6', '#a698cc', Math.round(16 * near) / 16), sh(HAND.x - 45, HAND.y - 19, HAND.x + 19, HAND.y + 19, '#c4b8dc', 0.9 * near));
  if (near < 0.9) clipped(c, (q) => {
    blob(q, [[172, 380, 1], [186, 262], [282, 150], [410, 116], [538, 150], [634, 262], [648, 340, 1], [690, 354, 1], [690, 590, 1], [534, 620, 1], [172, 600, 1]]);
  }, (q) => {
    // as dark as before while it turns from the shadow on steel into the one on gold: both together always cover the same share
    const dark = 0.55 * (1 - near);
    const warm = s2(lin(0.12, 0.55, golden));
    const part = (metal, share) => {
      if (share <= 0) return;
      q.save();
      q.globalAlpha *= share;
      q.drawImage(hisShadow(metal), HIM.x - 262, HIM.foot - 530, 400, 560);
      q.restore();
    };
    part('steel', dark * (1 - warm) / (1 - dark * warm));
    part('gold', dark * warm);
  });
  scaffold(c);
  // upper arm, body, then the hand that holds the gauge from both sides
  form(c, limb([SHOULDER, [611, 350]], [20, 13.5]), CREW.coat[0], sh(0, 372, 0, 330, CREW.coat[2], 0.8), sh(690, 0, 640, 0, CREW.coat[1], 0.7));
  measurer(c, t);
  const y = DIAL.y - hang;
  if (hang > 0) form(c, (q) => q.rect(DIAL.x - 1.4, y - 900 - loose, 2.8, 800), '#7f86cc');
  hand(c, HAND.x, HAND.y, HAND.size, { ...options, only: near > 0.02 ? null : 'behind' });
  if (hang < 900) gauge(c, DIAL.x, y, DIAL.r, { needle });
  if (near <= 0.02) hand(c, HAND.x, HAND.y, HAND.size, { ...options, only: 'before' });
}

const hall = () => memo('bolts hall', () => plate(W + 200, H + 100, (x, y) => {
  const lamp = Math.exp(-((Math.hypot(x - 2120, (y - 900) * 1.1) / 820) ** 1.5));
  const floor = 0.3 * lin(860, 1130, y);
  return 0.1 + 0.62 * lamp + floor * (0.4 + 0.6 * lamp) + 0.06 * Math.exp(-(((y - 420) / 300) ** 2));
}, [[0, '#0a0e3a'], [0.22, '#1a1d62'], [0.45, '#35307e'], [0.68, '#6b4b92'], [0.85, '#b87590'], [1, '#f3b888']], { grain: 0.26, seed: 541 }));
/** The other bolts stand in a row that bends away into the hall */
const row = () => art('bolts row', W + 200, 420, (c) => {
  for (let i = 0; i < 9; i++) {
    const u = i / 8;
    const [x, foot, size] = [mix(960, 1960, u ** 0.86), 330 - 96 * u, mix(0.215, 0.112, u ** 0.8)];
    scaled(c, x, foot, size, (q) => {
      q.translate(-410, -1016);
      form(q, [[300, 1010], [540, 1010], [-560, 1240], [-900, 1240]], null, sh(420, 1000, -500, 1210, '#0a0d3c', 0.8));
      giantBolt(q, 'steel');
      form(q, (p) => p.rect(90, 100, 640, 930), null);
    });
  }
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = rgba('#1b1c62', 0.62);
  c.fillRect(0, 0, W + 200, 420);
}, 1);

// ── two bars, exactly as long as each other ──
const BAR = { x: 896, wide: 924, high: 96, y: [292, 582] };
const ITEMS = 21;
const card = (c, x, y, i) => scaled(c, x, y, 1, (q) => {
  form(q, (p) => p.roundRect(-17, -27, 38, 56, 5), rgba('#0a3a55', 0.75));
  form(q, (p) => p.roundRect(-20, -29, 38, 56, 5), '#f4fbff', sh(-22, 34, 14, -6, '#8ec4de', 0.85));
  const suit = [(p) => blob(p, [[-1, -13, 1], [9, 0, 1], [-1, 13, 1], [-11, 0, 1]]), (p) => blob(p, [[-1, -6, 1], [4, -11], [10, -9], [10.5, -2], [-1, 12, 1], [-12.5, -2], [-12, -9], [-6, -11]]), (p) => {
    for (const [cx, cy] of [[-1, -7], [-7.4, 2], [5.4, 2]]) {
      p.moveTo(cx + 5.6, cy);
      p.arc(cx, cy, 5.6, 0, 7);
    }
    p.rect(-2.6, 0, 3.2, 12);
  }][i % 3];
  form(q, suit, '#123f74');
}, 0.09 * Math.sin(i * 2.4));
/** A bolt from exactly above, r = half its width across the corners */
export function boltFromAbove(c, x, y, r, metal, { shade = 1, turn = 0.26 } = {}) {
  const [base, lit, dark, deep] = METAL[metal];
  scaled(c, x, y, r / 100, (q) => {
    const hex = (size) => Array.from({ length: 6 }, (_, i) => [size * Math.cos(turn + (i * TURN) / 6), size * Math.sin(turn + (i * TURN) / 6)]);
    form(q, circlePts(0, 0, 112, 48), dark, sh(110, 60, 20, 10, base, 0.7));
    form(q, hex(100), base, sh(-100, -60, 30, 20, dark, 0.9), sh(110, 60, 30, 16, lit, 0.95));
    form(q, circlePts(0, 0, 78, 48), base, sh(-80, -50, 10, 0, dark, 0.65), sh(84, 50, 10, 0, lit, 0.9));
    form(q, circlePts(0, 0, 62, 48), base, orbIn(0, 0, 63, dark, 0.8), orb(16, 10, 54, lit, 1, 0.8));
    if (shade < 1) form(q, circlePts(0, 0, 113, 48), rgba(deep, 0.6 * (1 - shade)));
  });
}
const strip = (which) => art(`bolts strip ${which}`, BAR.wide, BAR.high, (c) => {
  const [base, lit, dark] = which ? ['#e2a33a', '#fff0be', '#9a5a26'] : ['#37bde0', '#d6f8ff', '#0f7f9f'];
  form(c, (q) => q.rect(0, 0, BAR.wide, BAR.high), base, sh(0, BAR.high + 14, 0, BAR.high * 0.35, dark, 0.85), sh(0, -4, 0, 13, lit, 1));
  for (let i = 0; i < ITEMS; i++) {
    const x = ((i + 0.5) * BAR.wide) / ITEMS;
    if (which) {
      form(c, circlePts(x - 4, BAR.high / 2 + 4, 20, 30), rgba('#6b3a22', 0.6));
      boltFromAbove(c, x, BAR.high / 2, 17.5, 'steel', { turn: 0.26 + 0.5 * Math.sin(i * 1.7) });
    } else card(c, x, BAR.high / 2, i);
  }
}, 1);
function bars(ctx, t, plan) {
  const u = lin(plan.run[0], plan.run[1], t);
  ['SIX YEARS OF POKER, REDONE', 'BOLTS, MEASURED'].forEach((label, k) => {
    const born = at(t, plan.labels[k], 0.5, xo);
    if (born <= 0) return;
    const y = BAR.y[k];
    const open = at(t, plan.labels[k] + 0.06, 0.55, c3o);
    type(ctx, label, BAR.x, y - 26 + 22 * (1 - born), { size: 66, a: born, color: P.cream, sp: 1 });
    form(ctx, (c) => c.roundRect(BAR.x - 9, y - 9, (BAR.wide + 18) * open, BAR.high + 18, 14), '#0b0f40', sh(0, y - 14, 0, y + 30, '#05072a', 0.9), sh(0, y + BAR.high + 12, 0, y + BAR.high - 4, '#5a57b4', 0.7));
    if (u <= 0) return;
    clipped(ctx, (c) => c.roundRect(BAR.x, y, BAR.wide * u, BAR.high, u >= 1 ? 7 : [7, 0, 0, 7]), (c) => c.drawImage(strip(k), BAR.x, y));
    const front = BAR.x + BAR.wide * u;
    const live = lin(plan.run[0], plan.run[0] + 0.3, t) * (1 - lin(plan.run[1], plan.run[1] + 0.45, t));
    if (live > 0) {
      halo(ctx, front, y + BAR.high / 2, 120, k ? P.g1 : P.c1, 0.75 * live, { flat: 0.8 });
      form(ctx, (c) => c.rect(front - 4, y, 5, BAR.high), rgba('#ffffff', live));
    }
  });
  // one and the same moment: a line that joins both. It leaves out the words between them
  const line = at(t, plan.run[0], 0.3, s2);
  if (line > 0 && t > plan.labels[1]) {
    const x = BAR.x + BAR.wide * u;
    const words = BAR.x + widthOf(ctx, 'BOLTS, MEASURED', { size: 66, sp: 1 });
    const gap = 36 * (1 - smooth(words + 6, words + 70, x)); // px to both sides of the middle of the words
    const [top, middle] = [BAR.y[0] - 18, BAR.y[1] - 48];
    const low = mix(top, BAR.y[1] + BAR.high + 18, line);
    form(ctx, (c) => { c.rect(x - 1.5, top, 3, Math.min(low, middle - gap) - top); if (low > middle + gap) c.rect(x - 1.5, middle + gap, 3, low - middle - gap); }, rgba('#fff6dc', 0.85));
  }
}

/** Everything of 3.08 behind the group: hall, floor, the other bolts */
function room(ctx) {
  ctx.drawImage(hall(), -100, -50);
  ctx.drawImage(row(), 0, 640);
}
/** The shadow of bolt and scaffold on the floor: the lamp stands on the right */
const floorShadow = (c) => form(c, [[250, 1010], [800, 1010], [420, 1150], [-500, 1150]], null, sh(560, 1000, -200, 1130, '#070a30', 0.9));

/** 3.08 */
export function bolts(ctx, t, s) {
  const plan = boltPlan(s);
  room(ctx);
  floorShadow(ctx);
  measuring(ctx, t, plan, { golden: s2(lin(plan.gold - 0.1, plan.gold + 0.85, t)) });
  bars(ctx, t, plan);
}

// ── 3.07 → 3.08 · the camera goes back: the plaster was the head of a bolt ──
export const handSetsTheGauge = {
  k: 'fn', lead: 0.48, dur: 1.36,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.08', '3.09');
    const plan = boltPlan(next);
    const old = domePlan(s);
    const grip = reaching(t, old);
    const share = s2(u);
    const now = zoomBetween({ x: grip.x, y: grip.y, r: grip.size }, { x: HAND.x, y: HAND.y, r: HAND.size }, share);
    room(ctx);
    const seen = { x: HAND.x, y: HAND.y, r: HAND.size };
    const close = lin(0.45, 0.92, u);
    through(ctx, seen, now, (c) => {
      floorShadow(c);
      measuring(c, t, plan, { near: 1 - s2(close), hang: 520 * (1 - c3o(lin(0.42, 1, u))) ** 1.4, loose: 150 * lin(0.8, 0.99, u) ** 2, from: grip.options }); // he has it: the cable is let go and flies up
    });
    const plaster = 1 - s2(lin(0, 0.13, u));
    if (plaster > 0) { // the seams of the dome fade, the light stays
      ctx.save();
      ctx.globalAlpha *= plaster;
      dome(ctx, t, s, { withHand: false });
      ctx.restore();
      through(ctx, seen, now, (c) => {
        form(c, handPath(...fromFar(-150, -118), HAND.size * 1.04, { ...grip.options, elbow: fromFar(900, 842) }), '#a698cc', sh(...fromFar(-700, -300), ...fromFar(300, 300), '#c4b8dc', 0.9));
        hand(c, HAND.x, HAND.y, HAND.size, { ...grip.options, elbow: fromFar(1050, 960) });
      });
    }
    bars(ctx, t, plan);
    return undefined;
  },
};

// ── 3.09 · half of them ──
export const RING = { x: 960, y: 540, r: 476 }; // r = the radius of the face of the gauge, now
/** The steel round the ring: ribs run outwards, three grooves run round. half = how far it reaches from the middle, in px */
function steelRound(c, wide, high) {
  const { x, y } = RING;
  form(c, (q) => q.rect(x - wide, y - high, 2 * wide, 2 * high), '#1f2470', sh(-200, -100, 1100, 700, '#0d1144', 0.9), sh(2200, 1100, 1300, 700, '#6b559e', 0.8));
  for (const [radius, half, tone] of [[1010, 5, '#161a58'], [870, 26, '#262c80'], [724, 5, '#161a58']]) form(c, (q) => {
    q.arc(x, y, radius + half, 0, 7);
    q.arc(x, y, radius - half, TURN, 0, true);
  }, tone, sh(x + 900, y + 500, x + 200, y + 100, '#8f7cc0', 0.6));
  for (let i = 0; i < 16; i++) { // ribs that run outwards
    const a = ((i + 0.5) * TURN) / 16;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    form(c, [[520, -9], [1180, -14], [1180, 14], [520, 9]].map(([out, side]) => [x + dx * out - dy * side, y + dy * out + dx * side]), '#2a3088', sh(x + 900, y + 500, x - 300, y - 200, '#7f70bc', 0.7));
  }
}
/** As it stands in 3.09 */
const plateBelow = () => art('bolts plate below', W + 200, H + 200, (c) => {
  c.translate(100, 100);
  steelRound(c, W / 2 + 100, H / 2 + 100);
}, 1);
/** The same steel as a square large enough to be seen from afar */
const FAR = 1260;
const plateFromAfar = () => art('bolts plate from afar', 2 * FAR, 2 * FAR, (c) => {
  c.translate(FAR - RING.x, FAR - RING.y);
  steelRound(c, FAR, FAR);
}, 0.6);
/** The steel slides out from under the gauge in three rings, one after the other, each with a lit edge and a shadow on the one below. [how far it reaches, from, to], both as a share of the passage */
const SLIDES = [[1240, 0.24, 0.9], [896, 0.3, 0.92], [729, 0.36, 0.94]];
function steelSlidesOut(ctx, now, u) {
  const { x, y, r } = RING;
  through(ctx, RING, now, (c) => {
    for (const [reach, from, to] of SLIDES) {
      const out = mix(1.08 * r, reach, s2(lin(from, to, u)));
      const above = 1 - s2(lin(to - 0.16, to + 0.04, u)); // once it is there it lies flush with the rest
      if (above > 0) for (const [far, dark] of [[52, 0.2], [30, 0.24], [12, 0.3]]) form(c, (q) => q.arc(x - 0.6 * far, y - 0.4 * far, out + 0.5 * far, 0, 7), rgba('#0a0d3c', dark * above));
      clipped(c, (q) => q.arc(x, y, out, 0, 7), (q) => q.drawImage(plateFromAfar(), x - FAR, y - FAR, 2 * FAR, 2 * FAR));
      if (above > 0) form(c, (q) => {
        q.arc(x, y, out, 0, 7);
        q.arc(x, y, out - 13, TURN, 0, true);
      }, rgba('#6f7ad0', above), sh(x + out, y + 0.6 * out, x + 0.2 * out, y, '#d9d4fb', 0.9));
    }
    const near = lin(0.86, 1, u); // the camera has arrived: the plate as it stays
    if (near > 0) {
      c.save();
      c.globalAlpha *= near;
      c.drawImage(plateBelow(), -100, -100);
      c.restore();
    }
  });
}
const flange = () => art('bolts flange', 1200, 1200, (c) => {
  c.translate(600 - RING.x, 600 - RING.y);
  const { x, y, r } = RING;
  form(c, (q) => q.arc(x - 16, y - 12, 1.18 * r, 0, 7), '#0a0d3c');
  form(c, (q) => q.arc(x, y, 1.17 * r, 0, 7), '#3c4699', sh(x - 480, y - 300, x + 80, y + 60, '#1b2068', 0.95), sh(x + 520, y + 320, x + 120, y + 60, '#aab0ee', 0.95));
  form(c, (q) => q.arc(x, y, 1.03 * r, 0, 7), '#4a55ac', sh(x - 460, y - 280, x + 60, y + 40, '#222878', 0.95), sh(x + 500, y + 300, x + 100, y + 40, '#c3c5f4', 0.9));
  form(c, (q) => q.arc(x, y, 0.645 * r, 0, 7), '#8a93dc', sh(x - 300, y - 200, x + 120, y + 80, '#2a3088', 0.95), sh(x + 320, y + 200, x + 200, y + 120, '#e6e2ff', 0.8));
  form(c, (q) => q.arc(x, y, 0.62 * r, 0, 7), '#0b0e3e', orb(x + 60, y + 60, 280, '#1c1f66', 0.9));
}, 1);
/** The shadow that every bolt throws, away from the lamp */
const boltShadow = (c, x, y, r) => form(c, limb([[x, y], [x - 0.75 * r, y - 0.5 * r]], [1.06 * r, 0.92 * r]), rgba('#0b0e3e', 0.62));
const PICTURE = 150;
const oneBolt = (metal) => art(`bolts from above ${metal}`, PICTURE, PICTURE, (c) => boltFromAbove(c, PICTURE / 2, PICTURE / 2, 48, metal), 1.4);

/** When what happens in 3.09 */
export function halfPlan(s) {
  return { start: s.a, sweep: [s.a - 0.46, s.a + 0.16], word: s.a + 0.02 };
}
/** The bolt where the gauge's hand stops: twelve of twenty-four are half. It becomes the lamp of 3.10 */
export const LAST_BOLT = 12;
const swept = (t, plan) => LAST_BOLT * s2(lin(plan.sweep[0], plan.sweep[1], t));
/** The ring of bolts. there 0..1 = how far it is no longer a gauge */
function ringOfBolts(ctx, t, plan, there = 1) {
  const { x, y, r } = RING;
  const sweep = swept(t, plan) + 0.5;
  const place = (i) => [x + 0.832 * r * Math.cos(tickAngle(i)), y + 0.832 * r * Math.sin(tickAngle(i))];
  for (let i = 0; i < TICKS; i++) boltShadow(ctx, ...place(i), 44);
  for (let i = 0; i < TICKS; i++) {
    const [px, py] = place(i);
    const flip = clamp((sweep - i) * 1.4) * Number(i >= 1 && i <= LAST_BOLT);
    const size = PICTURE * (1 + 0.16 * Math.sin(Math.PI * flip));
    ctx.drawImage(oneBolt(flip > 0.5 ? 'gold' : 'steel'), px - size / 2, py - size / 2, size, size);
    if (flip > 0) halo(ctx, px, py, 120, P.g1, 0.5 * Math.sin(Math.PI * Math.min(1, flip)) + 0.22, { grain: 0.4 });
  }
  // what is left of the needle points at the last one it has counted
  const a = tickAngle(swept(t, plan));
  const [dx, dy] = [Math.cos(a), Math.sin(a)];
  const inner = mix(-0.2, 0.6, there) * r;
  form(ctx, [[inner, -mix(26, 5, there)], [0.72 * r, -4], [0.72 * r, 4], [inner, mix(26, 5, there)]].map(([out, side]) => [x + dx * out - dy * side, y + dy * out + dx * side]), '#f0a93a');
}
/** 3.09. alone: only the ring itself, without the steel around it */
export function half(ctx, t, s, { there = 1, alone = false } = {}) {
  const plan = halfPlan(s);
  if (!alone) ctx.drawImage(plateBelow(), -100, -100);
  ctx.drawImage(flange(), RING.x - 600, RING.y - 600);
  ringOfBolts(ctx, t, plan, there);
  const u = at(t, plan.word, 0.32, c3o);
  if (u > 0) scaled(ctx, RING.x, RING.y + 74, mix(0.8, 1, u), (c) => type(c, 'HALF', 0, 0, { size: 226, align: 'center', color: P.g1, a: u, sp: 4 }));
}

// ── 3.08 → 3.09 · into the gauge: its ticks are bolts, seen from above ──
export const dialIsARing = {
  k: 'fn', lead: 0.56, dur: 0.72,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.09', '3.10');
    const plan = boltPlan(s);
    const now = zoomBetween(DIAL, RING, s2(u));
    const inside = s2(lin(0.32, 0.8, u));
    const needle = needleAt(t, plan) * (1 - lin(0, 0.2, u)) + swept(t, halfPlan(next));
    through(ctx, DIAL, now, (c) => {
      c.drawImage(hall(), -100, -50);
      c.drawImage(row(), 0, 640);
      floorShadow(c);
      measuring(c, t, plan, { golden: 1, needle });
    });
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0, 0.3, u);
    bars(ctx, t, plan);
    ctx.restore();
    // from under the gauge comes the steel it sits on, and covers bolt and crew
    if (u > SLIDES[0][1]) {
      steelSlidesOut(ctx, now, u);
      const left = 1 - s2(lin(0.8, 0.97, u)); // its case is a little wider than the ring that takes its place
      if (left > 0) {
        ctx.save();
        ctx.globalAlpha *= left;
        through(ctx, DIAL, now, (c) => gauge(c, DIAL.x, DIAL.y, DIAL.r, { needle, stem: false }));
        ctx.restore();
      }
    }
    if (inside > 0) {
      ctx.save();
      ctx.globalAlpha *= inside;
      through(ctx, RING, now, (c) => half(c, t, next, { there: inside, alone: true }));
      ctx.restore();
    }
    return undefined;
  },
};
