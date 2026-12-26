// 3.08–3.09 · The hand sets a gauge on a bolt that is larger than the person it belongs to. Six years of poker take a machine as long as measuring the bolts takes a crew. Half of them.
import {
  art, at, blob, c3o, circlePts, clamp, flatLook, form, H, halo, lin, limb, memo, mix, mixHex, orb, orbIn, P, personS,
  plate, rgba, s2, scaled, sh, unit, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { hand, handPath, mixPose, POSE } from '../../../../bausatz/hands.mjs';
import { turbine } from './machine.mjs';
import { through, timesOf, zoomBetween } from './passage.mjs';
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
/** When what happens in 3.08. poker = the words on the upper beam, each with the moment it is said */
export function boltPlan(s) {
  const poker = s.w('poker');
  return {
    set: s.a + 0.84, run: [s.a + 0.9, s.w('measured') + 0.02], gold: s.w('measured') - 0.05,
    poker: [['SIX', s.w('six years')], ['YEARS', s.w('years of poker')], ['OF', poker - 0.12], ['POKER,', poker], ['REDONE', poker + 0.28]], measured: s.w('measured') - 0.1,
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

// ── two rows, exactly as long as each other: on the upper beam the years of poker, on the lower one the bolts ──
const ROWS = { x: 908, pitch: 92, count: 9, cards: 366, bolts: 756, beam: 80 }; // cards, bolts = the beam they stand on, px
const WAY = [900, 1748]; // from where to where the moment runs in which a card turns and a bolt is measured
const VAN = 62; // so far in front of it are the middle of the disc and the one on the cart
const DISC = 66; // radius of the machine's disc
const placeOf = (i) => ROWS.x + (i + 0.5) * ROWS.pitch;
/** The one moment that runs along both rows, as a place in px. An even pace, with a soft start and a soft stop */
const momentAt = (t, plan) => {
  const [u, soft] = [lin(...plan.run, t), 0.06];
  const gone = u < soft ? u ** 2 / (2 * soft) : u > 1 - soft ? 1 - soft - (1 - u) ** 2 / (2 * soft) : u - soft / 2;
  return mix(...WAY, gone / (1 - soft));
};
const SUITS = [
  (p) => blob(p, [[0, -21, 1], [15, 0, 1], [0, 21, 1], [-15, 0, 1]]),
  (p) => blob(p, [[0, -9, 1], [8, -18], [17, -14], [18, -3], [0, 21, 1], [-18, -3], [-17, -14], [-8, -18]]),
  (p) => blob(p, [[0, -21, 1], [18, 4], [15, 13], [6, 12], [3, 8], [6, 22, 1], [-6, 22, 1], [-3, 8], [-6, 12], [-15, 13], [-18, 4]]),
  (p) => {
    for (const [cx, cy] of [[0, -11], [-11, 4], [11, 4]]) {
      p.moveTo(cx + 9, cy);
      p.arc(cx, cy, 9, 0, 7);
    }
    p.rect(-3, 2, 6, 20);
  },
];
/** A playing card that stands on its lower edge, the middle of that edge at (55, 140). suit: 0 … 3, or −1 = its back */
const card = (suit) => art(`bolts card ${suit}`, 110, 150, (c) => {
  c.translate(55, 140);
  const edge = (grow) => (q) => q.roundRect(-41 - grow, -122 - grow, 82 + 2 * grow, 122 + 2 * grow, 9 + grow);
  if (suit < 0) {
    form(c, edge(0), '#aab6f0', sh(-50, 0, 20, -90, '#5561b6', 0.9), sh(52, 0, 24, 0, '#fff0d2', 0.8));
    form(c, edge(-7), '#2f3f9f', sh(-40, 10, 30, -110, '#171d62', 0.9));
    clipped(c, edge(-7), (q) => {
      for (let i = -9; i < 10; i++) for (const way of [-1, 1]) form(q, limb([[i * 15 - 75 * way, 0], [i * 15 + 75 * way, -130]], [1.5, 1.5]), rgba('#8d9cf0', 0.75));
    });
    return;
  }
  const ink = suit < 2 ? '#c03f63' : '#1c2a72';
  form(c, edge(0), '#f7fbff', sh(-50, 20, 26, -70, '#9fc3e6', 0.9), sh(52, 0, 28, 0, '#fff0d2', 0.7));
  scaled(c, 0, -61, 1.15, (q) => form(q, SUITS[suit], ink));
  for (const side of [-1, 1]) scaled(c, side * 28, -61 + side * 44, 0.36, (q) => form(q, SUITS[suit], ink), side > 0 ? Math.PI : 0);
}, 1.5);
const smallBolt = (metal) => art(`bolts small ${metal}`, 110, 150, (c) => scaled(c, 55, 142, 0.142, (q) => {
  q.translate(-410, -1016);
  giantBolt(q, metal);
}), 1.5);
/** What both rows stand on: two steel beams on posts. The words are written on the beams */
const rack = () => art('bolts rack', W + 200, H, (c) => {
  const left = ROWS.x - 62;
  for (const x of [left + 16, 1372]) {
    form(c, [[x, 1010], [x + 18, 1010], [x - 130, 1068], [x - 170, 1068]], null, sh(x, 1000, x - 110, 1062, '#070a30', 0.85));
    form(c, (q) => q.rect(x, ROWS.cards + 20, 18, 990 - ROWS.cards), '#3d3f8e', sh(x + 21, 0, x + 5, 0, '#ffd9ae', 0.9), sh(x - 3, 0, x + 9, 0, '#121552', 0.8));
    form(c, (q) => q.rect(x - 9, 1002, 36, 10), '#4a4b9e', sh(0, 1000, 0, 1008, '#ffd9ae', 0.6));
  }
  for (const y of [ROWS.cards, ROWS.bolts]) {
    form(c, (q) => q.rect(left, y, W + 200 - left, ROWS.beam), '#262c82', sh(0, y + ROWS.beam + 16, 0, y + 24, '#10144c', 0.95), sh(W + 160, 0, 1300, 0, '#7a5f9e', 0.6));
    form(c, (q) => q.rect(left - 8, y, W + 208 - left, 9), '#5a5cb4', sh(0, y - 2, 0, y + 6, '#ffd9ae', 0.85));
    form(c, (q) => q.rect(left - 8, y + ROWS.beam - 7, W + 208 - left, 7), '#393f9c', sh(0, y + ROWS.beam - 9, 0, y + ROWS.beam - 3, '#ffd9ae', 0.4));
    for (let i = 0; i < ROWS.count; i++) form(c, (q) => q.ellipse(placeOf(i) - 16, y + 3, 52, 4.5, 0, 0, 7), rgba('#0b0e3e', 0.55));
  }
}, 1);
/** Somebody of the crew on a small cart: he rolls backwards past the bolts and holds his gauge to each of them. x = where the gauge is, gone = px he has rolled */
function roller(c, x, t, gone, busy) {
  const [seat, h, wheel] = [x + VAN + 8, 242, 11];
  const board = ROWS.bolts - 2 * wheel - 5;
  for (const side of [-46, 40]) scaled(c, seat + side, ROWS.bolts - wheel, wheel / 100, (q) => {
    form(q, circlePts(0, 0, 100, 30), '#10144c', sh(110, -40, 30, 0, '#ffd9ae', 0.8));
    form(q, circlePts(0, 0, 58, 24), '#8088d8');
    for (let i = 0; i < 3; i++) form(q, limb([[-56, 0], [56, 0]].map(([px]) => [px * Math.cos(gone / wheel + (i * Math.PI) / 3), px * Math.sin(gone / wheel + (i * Math.PI) / 3)]), [9, 9]), '#10144c');
  });
  form(c, (q) => q.rect(seat + 2, board - 0.262 * h, 9, 0.262 * h), '#3d3f8e', sh(seat + 13, 0, seat + 4, 0, '#ffd9ae', 0.8));
  form(c, (q) => q.roundRect(seat - 66, board - 3, 124, 9, 4), '#8a5a4c', sh(0, board - 5, 0, board + 3, '#ffd9ae', 1), sh(seat - 70, 0, seat, 0, '#3a2350', 0.7));
  const nod = -0.12 + 0.1 * busy * Math.sin((gone / ROWS.pitch) * 2 * Math.PI);
  personS(c, seat, board - 2, h, { t, sit: 1, flip: true, arms: 'none', look: CREW, nod, l: 0.95, r: 0.35, shade: 0.7 });
  helmet(c, seat + 0.028 * h, board - 2 - 0.72 * h, 0.067 * h, { turn: -0.8, lamp: 1, l: 0.4, r: 1, tilt: -0.05 });
  const reach = [(1000 * (seat - x)) / h, -470 + 14 * busy * Math.sin((gone / ROWS.pitch) * 2 * Math.PI)];
  scaled(c, seat, board - 2, h / 1000, (q) => armTo(q, GLOVED, [-36, -548], [reach[0] - 30, reach[1]], { bend: -1, wide: [50, 46, 33], l: 0.95, r: 0.2, shade: 0.7 }), 0, true);
  gauge(c, x, board - 2 + (reach[1] / 1000) * h, 17, { needle: 3 * busy * Math.abs(Math.sin((gone / ROWS.pitch) * Math.PI)), stem: false });
}
/** Both rows at t. The disc rolls along the cards and turns them over, the cart rolls along the bolts, and both are always at the same place */
function rows(ctx, t, plan) {
  ctx.drawImage(rack(), 0, 0);
  const now = momentAt(t, plan);
  const gone = now - WAY[0];
  const busy = lin(plan.run[0], plan.run[0] + 0.2, t) * (1 - lin(plan.run[1] - 0.1, plan.run[1] + 0.2, t));
  for (let i = 0; i < ROWS.count; i++) {
    const x = placeOf(i);
    const u = lin(x - 6, x + 57, now); // the last one is ready when both stop
    const up = Math.sin(Math.PI * u);
    const wide = Math.cos(Math.PI * s2(u));
    ctx.save();
    ctx.translate(x, ROWS.cards - 9 * up);
    ctx.scale(Math.max(0.05, Math.abs(wide)), 1);
    ctx.drawImage(card(wide > 0 ? -1 : i % 4), -55, -140, 110, 150);
    ctx.restore();
    const [left, top] = [x - 55, ROWS.bolts - 142];
    ctx.drawImage(smallBolt('steel'), left, top, 110, 150);
    if (u > 0) clipped(ctx, (c) => c.arc(x - 4, ROWS.bolts - 104, 128 * s2(u), 0, 7), (c) => c.drawImage(smallBolt('gold'), left, top, 110, 150));
    if (up > 0.02) {
      halo(ctx, x, ROWS.cards - 60, 120, P.c1, 0.6 * up, { grain: 0.3 });
      halo(ctx, x, ROWS.bolts - 84, 130, P.g1, 0.75 * up, { grain: 0.3 });
    }
  }
  turbine(ctx, now + VAN, ROWS.cards - DISC, DISC, { turn: gone / DISC, blur: 0.3, lit: 0.85, glow: 0.7 });
  roller(ctx, now, t, gone, busy);
  // the words come when they are said
  let x = ROWS.x - 40;
  for (const [word, from] of plan.poker) {
    const born = at(t, from, 0.24, c3o);
    if (born > 0) type(ctx, word, x, ROWS.cards + 62 + 10 * (1 - born), { size: 64, a: born, color: P.cream, sp: 1 });
    x += widthOf(ctx, `${word} `, { size: 64, sp: 1 });
  }
  const born = at(t, plan.measured, 0.24, c3o);
  if (born > 0) type(ctx, 'BOLTS, MEASURED', ROWS.x - 40, ROWS.bolts + 62 + 10 * (1 - born), { size: 64, a: born, color: P.cream, sp: 1 });
}

/** Everything of 3.08 behind the group: the hall and the two rows */
function room(ctx, t, plan) {
  ctx.drawImage(hall(), -100, -50);
  rows(ctx, t, plan);
}
/** The shadow of bolt and scaffold on the floor: the lamp stands on the right */
const floorShadow = (c) => form(c, [[250, 1010], [800, 1010], [420, 1150], [-500, 1150]], null, sh(560, 1000, -200, 1130, '#070a30', 0.9));

/** 3.08 */
export function bolts(ctx, t, s) {
  const plan = boltPlan(s);
  room(ctx, t, plan);
  floorShadow(ctx);
  measuring(ctx, t, plan, { golden: s2(lin(plan.gold - 0.1, plan.gold + 0.85, t)) });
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
    const seen = { x: HAND.x, y: HAND.y, r: HAND.size };
    ctx.drawImage(hall(), -100, -50);
    through(ctx, seen, { x: mix(seen.x, now.x, 0.4), y: mix(seen.y, now.y, 0.4), r: seen.r * (now.r / seen.r) ** 0.4 }, (c) => rows(c, t, plan)); // they stand further back, so they come nearer to their place more slowly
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
  return { sweep: [s.a - 0.52, s.a + 0.1], word: s.a };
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
  k: 'fn', lead: 0.66, dur: 0.66,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.09', '3.10');
    const plan = boltPlan(s);
    const now = zoomBetween(DIAL, RING, s2(u));
    const inside = s2(lin(0.32, 0.8, u));
    const needle = needleAt(t, plan) * (1 - lin(0, 0.2, u)) + swept(t, halfPlan(next));
    through(ctx, DIAL, now, (c) => {
      room(c, t, plan);
      floorShadow(c);
      measuring(c, t, plan, { golden: 1, needle });
    });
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
