// 3.14 · The whole town stands on the airfield at night and guides the biggest plane of all down. Twelve of them write FOR EVERYBODY into the air with their wands.
import {
  art, at, circlePts, clamp, dress, form, H, halo, limb, lin, memo, mix, mixHex, P, personF, prng, rgba, s2,
  scaled, sh, spring, W,
} from '../../../../bausatz/index.mjs';
import { eye, place } from './eye.mjs';
import { timesOf } from './passage.mjs';
import { childF } from './people.mjs';
import { giant } from './s3_giant.mjs';
import { flight, flightPlan } from './s3_sky.mjs';
import { armTo, clipped } from './s3_teile.mjs';

const F = 1700;
const TURN = 2 * Math.PI;
/** The camera of 3.14: height over the ground and metres it has gone forward, horizon on the screen */
export const FIELD = { high: 2.2, gone: 0, horizon: 556 };
const spot = (cam, x, z) => {
  const k = F / Math.max(0.05, z - cam.gone);
  return [W / 2 + (x - (cam.aside ?? 0)) * k, cam.horizon + cam.high * k, k];
};

/** When what happens in 3.14 */
export function fieldPlan(s) {
  const own = s.id === '3.14';
  const a = own ? s.a : s.r('3.14');
  return { a, write: a + 0.66, written: a + 1.92, up: s.T.G('lot', 0, a) - 0.14, end: own ? s.b : s.r('3.15') };
}

// ── who stands there: dark coats, and the light of the plane on their shoulders. Nobody wears yellow: your wands are still lying on the ground ──
const LOOKS = [
  dress(['#262c74', '#ffe0ae', '#10143f'], 'light', { hair: '#2a1a2c' }),
  dress(['#4b2a63', '#ffd0ae', '#1f1138'], 'brown', { hair: '#120c22' }),
  dress(['#3c4c86', '#ffe6bf', '#18204e'], 'tan', { hair: '#3c2620' }),
  dress(['#2d4b50', '#f9e7b0', '#112629'], 'deep', { hair: '#0f0b1c' }),
  dress(['#584b86', '#ffdcc0', '#272050'], 'light', { hair: '#6a4a3a' }),
  dress(['#1d2763', '#ffe0ae', '#0c1138'], 'tan', { hair: '#1d1430' }),
  dress(['#3d2f6b', '#ffd6b4', '#191338'], 'light', { hair: '#8c8aa8' }),
  dress(['#34557a', '#ffeccb', '#152640'], 'brown', { hair: '#241626' }),
];
const HAIR = ['short', 'bob', 'short', 'curl', 'bun', 'short', 'bob', 'short'];
const HOOD = [0, 0, 0.3, 0, 0, 1, 0, 0];
const ROWS = [8.6, 12, 17, 24, 34, 48, 68, 98];
/** Everybody behind the front row, from the horizon to us */
const crowd = () => memo('field crowd', () => {
  const random = prng(314);
  return ROWS.map((z, row) => {
    const half = (W / 2 + 120) / (F / z);
    const step = [0.72, 0.68, 0.72, 0.8, 0.95, 1.2, 1.6, 2.2][row];
    const list = [];
    for (let x = -half + step * random(); x < half; x += step * (0.8 + 0.4 * random())) list.push({ x, z: z + (random() - 0.5) * 0.09 * z, high: 1.6 + 0.28 * random(), who: Math.floor(random() * 8), phase: random(), late: 0.13 * random(), child: false });
    return list;
  }).toReversed();
});
const BIG = 360;
const body = (who, high) => art(`field body ${who} ${high}`, 0.62 * high, 1.12 * high, (c) => personF(c, 0.31 * high, 1.06 * high, high, { back: 1, arms: 'none', look: LOOKS[who], hair: HAIR[who], hood: HOOD[who], l: 0.95, r: 0.95, shade: 0.8 }), 1);
/** A six-year-old on somebody's shoulders, from behind. (x, y) = where it sits, h = height of the grown-up below */
function onTheShoulders(ctx, x, y, h, t, who, wave) {
  const small = 0.7 * h;
  const look = [LOOKS[4], LOOKS[2], LOOKS[7]][who % 3];
  const feet = y + 0.31 * small;
  clipped(ctx, (c) => {
    c.moveTo(x - small, y - 2 * small);
    c.lineTo(x + small, y - 2 * small);
    c.lineTo(x + small, y);
    c.quadraticCurveTo(x, y + 0.09 * small, x - small, y);
    c.closePath();
  }, (c) => childF(c, x, feet, small, { t, bag: 0, back: 1, arms: 'none', look, l: 0.95, r: 0.95, turn: 0.2 * Math.sin(t * 1.7 + who) }));
  scaled(ctx, x, feet, small / 1000, (c) => {
    for (const side of [-1, 1]) {
      const angle = side * (0.62 + 0.2 * Math.sin(t * 5.4 + side + who)) * mix(0.4, 1, wave) + side * 0.12;
      const shoulder = [side * 86, -640];
      const palm = [shoulder[0] + 235 * Math.sin(angle), shoulder[1] - 235 * Math.cos(angle)];
      wand(c, palm, [palm[0] + 250 * Math.sin(angle * 1.3), palm[1] - 250 * Math.cos(angle * 1.3)], 30, 1);
      armTo(c, look, shoulder, palm, { bend: -side, upper: 124, fore: 116, wide: [36, 33, 27], l: side < 0 ? 0.9 : 0, r: side > 0 ? 0.9 : 0, shade: 0.4 });
    }
  });
}

/** A wand for guiding planes: grip at one end, light in the rest of it. from, to = its ends, wide in the same units, lit 0..1 */
export function wand(ctx, from, to, wide, lit = 1, { glow = 1 } = {}) {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const long = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [-dy / long, dx / long];
  const on = (share) => [from[0] + dx * share, from[1] + dy * share];
  if (lit > 0 && glow > 0) {
    const [mx, my] = on(0.62);
    halo(ctx, mx, my, long * 0.95, '#ffbf5e', 0.5 * lit * glow, { grain: 0.25 });
  }
  const level = Math.round(lit * 12) / 12;
  const edge = (point, by) => [point[0] + nx * wide * by, point[1] + ny * wide * by];
  const middle = on(0.6);
  form(ctx, limb([on(0.16), on(0.985)], [wide * 0.42, wide * 0.5]), mixHex('#8d86b8', P.g1, level), sh(...edge(middle, 0.7), ...edge(middle, -0.1), mixHex('#3b3768', '#f0a53c', level), 0.85), sh(...edge(middle, -0.6), ...edge(middle, 0), mixHex('#d8d3f2', '#fffef4', level), 0.95));
  form(ctx, limb([on(-0.12), on(0.17)], [wide * 0.36, wide * 0.4]), '#171c50', sh(...edge(on(0), -0.6), ...edge(on(0), 0.1), mixHex('#5560ae', '#ffdf9c', level), 0.8));
}

// ── the letters: one line each, as the hand draws it ──
const bowl = (x, y0, y1, reach) => {
  const middle = (y0 + y1) / 2;
  const r = (y1 - y0) / 2;
  return [[x, y0], ...Array.from({ length: 13 }, (_, i) => {
    const angle = -Math.PI / 2 + (i / 12) * Math.PI;
    return [reach - r * 0.9 + r * 0.9 * Math.cos(angle), middle + r * Math.sin(angle)];
  }), [x, y1]];
};
const STROKES = {
  F: [[[0.88, 0], [0.12, 0], [0.12, 1]], [[0.12, 0.47], [0.72, 0.47]]],
  O: [Array.from({ length: 33 }, (_, i) => [0.5 + 0.47 * Math.sin((i / 32) * TURN), 0.5 - 0.51 * Math.cos((i / 32) * TURN)])],
  R: [[[0.12, 1], ...bowl(0.12, 0, 0.52, 0.9)], [[0.46, 0.52], [0.92, 1]]],
  E: [[[0.88, 0], [0.12, 0], [0.12, 1], [0.9, 1]], [[0.12, 0.48], [0.74, 0.48]]],
  V: [[[0.03, 0], [0.5, 1], [0.97, 0]]],
  Y: [[[0.04, 0], [0.5, 0.52], [0.96, 0]], [[0.5, 0.52], [0.5, 1]]],
  B: [[[0.12, 1], ...bowl(0.12, 0, 0.48, 0.84)], bowl(0.12, 0.48, 1, 0.93)],
  D: [[[0.12, 1], ...bowl(0.12, 0, 1, 0.94)]],
};
const lengthOf = (line) => line.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - line[i][0], y - line[i][1]), 0);
/** The part of a letter that is written when the hand has gone `share` of its way: { lines, tip } in the box 0..1 */
function written(letter, share) {
  const strokes = STROKES[letter];
  const jumps = strokes.map((line, i) => (i ? Math.hypot(line[0][0] - strokes[i - 1].at(-1)[0], line[0][1] - strokes[i - 1].at(-1)[1]) * 0.6 : 0));
  let left = share * strokes.reduce((sum, line, i) => sum + jumps[i] + lengthOf(line), 0);
  const lines = [];
  let tip = strokes[0][0];
  for (const [i, line] of strokes.entries()) {
    if (jumps[i] > 0) { // on the way to the next line the light is off
      const q = clamp(left / jumps[i]);
      tip = [mix(tip[0], line[0][0], q), mix(tip[1], line[0][1], q)];
      left -= jumps[i];
      if (left <= 0) break;
    }
    const drawn = [line[0]];
    for (let j = 1; j < line.length && left > 0; j++) {
      const long = Math.hypot(line[j][0] - line[j - 1][0], line[j][1] - line[j - 1][1]);
      const q = clamp(left / long);
      drawn.push([mix(line[j - 1][0], line[j][0], q), mix(line[j - 1][1], line[j][1], q)]);
      left -= long;
    }
    lines.push(drawn);
    tip = drawn.at(-1);
    if (left <= 0) break;
  }
  return { lines, tip };
}
const WORDS = [...'FOR', null, ...'EVERYBODY'];
const SLOT = 1812 / 13;
const LETTER = { wide: 98, high: 128, top: 528 };
const slotX = (i) => 54 + SLOT * (i + 0.5);

/** Their light stays in the air. lift = px it has risen */
function lightWriting(ctx, t, plan, lift) {
  const path = (c) => {
    WORDS.forEach((letter, i) => {
      if (!letter) return;
      const share = s2(lin(startOf(i, plan), startOf(i, plan) + 1.02, t));
      if (share <= 0) return;
      const [x, y] = [slotX(i) - LETTER.wide / 2, LETTER.top - lift + 3 * Math.sin(t * 1.4 + i)];
      for (const line of written(letter, share).lines) {
        c.moveTo(x + line[0][0] * LETTER.wide, y + line[0][1] * LETTER.high);
        for (const [px, py] of line.slice(1)) c.lineTo(x + px * LETTER.wide, y + py * LETTER.high);
      }
    });
  };
  const there = s2(lin(plan.write, plan.written, t));
  if (there <= 0) return;
  halo(ctx, 960, LETTER.top - lift + 64, 1150, '#ffb04e', 0.42 * there, { flat: 0.2, grain: 0.4 });
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const [wide, colour, op] of [[52, rgba('#ff9d3c', 0.13), 'screen'], [34, rgba('#ffb04e', 0.24), 'screen'], [24, '#f0a53c', 'source-over'], [17, P.g2, 'source-over'], [9, '#fffbe6', 'source-over']]) {
    ctx.globalCompositeOperation = op;
    ctx.strokeStyle = colour;
    ctx.lineWidth = wide;
    ctx.beginPath();
    path(ctx);
    ctx.stroke();
  }
  ctx.restore();
}
const startOf = (i, plan) => plan.write + 0.24 * ((i * 0.618) % 1);

// ── the front row ──
const FRONT = 6;
const front = () => memo('field front', () => {
  const random = prng(77);
  return WORDS.map((letter, i) => ({ letter, i, x: (slotX(i) - W / 2) / (F / FRONT), z: FRONT, high: letter ? 1.66 + 0.16 * random() : 1.8, who: [0, 3, 6, 5, 1, 2, 7, 4, 0, 6, 3, 1, 2][i], phase: random() }));
});
/** One of the twelve: he writes with his right hand, and both hands go up at the end */
function writer(ctx, t, plan, one, cam, lift) {
  const [x, foot, k] = spot(cam, one.x, one.z);
  const h = one.high * k;
  if (x < -0.3 * h || x > W + 0.3 * h) return;
  const sway = 3 * Math.sin(t * 1.1 + one.phase * 6);
  if (cam === FIELD) {
    const high = 500;
    const size = h / high;
    ctx.drawImage(body(one.who, high), x + sway - 0.31 * h, foot - 1.06 * h + 1.5 * Math.sin(t * 1.85 + one.phase * 5), 0.62 * high * size, 1.12 * high * size);
  } else {
    personF(ctx, x + sway, foot, h, { back: 1, arms: 'none', look: LOOKS[one.who], hair: HAIR[one.who], hood: HOOD[one.who], l: 0.95, r: 0.95, shade: 0.8, t });
  }
  if (!one.letter) {
    onTheShoulders(ctx, x + sway, foot - 0.8 * h, h, t, 1, 1);
    for (const side of [-1, 1]) scaled(ctx, x + sway, foot, h / 1000, (c) => armTo(c, LOOKS[one.who], [side * 98, -768], [side * 92, -800], { bend: side, upper: 150, fore: 140, l: side < 0 ? 0.9 : 0, r: side > 0 ? 0.9 : 0 })); // he holds the child
    return;
  }
  const start = startOf(one.i, plan);
  const share = s2(lin(start, start + 1.02, t));
  const { tip } = written(one.letter, share);
  const up = spring(Math.max(0, t - plan.up - 0.05 * Math.abs(one.i - 6) * 0.5 - 0.08 * one.phase), 2.1, 5.5);
  scaled(ctx, x + sway, foot, h / 1000, (c) => {
    const units = 1000 / h;
    const pen = [(slotX(one.i) - W / 2) * (k / (F / FRONT)) + W / 2 - x + (tip[0] - 0.5) * LETTER.wide, LETTER.top - 0 + tip[1] * LETTER.high - foot].map((v) => v * units);
    const beat = Math.sin(t * 3.1 + one.phase * 1.2);
    for (const side of [-1, 1]) {
      const shoulder = [side * 98, -768];
      const writes = side > 0;
      const hands = { // hand and tip of the wand before he starts, while he writes, at the end
        rest: [[side * 146, -474], [side * 168, -236]],
        write: [[pen[0] * 0.62 + 46, pen[1] + 238], pen],
        up: [[side * (214 + 20 * beat * side), -1012], [side * (252 + 58 * beat * side), -1262]],
      };
      const ready = s2(lin(start - 0.42, start - 0.04, t));
      const blend = (a, b, u) => a.map((point, j) => point.map((value, axis) => mix(value, b[j][axis], u)));
      let pose = writes ? blend(hands.rest, hands.write, ready) : hands.rest;
      pose = blend(pose, hands.up, up);
      if (writes) wand(c, pose[0], pose[1], 27, mix(0.62, 1, s2(lin(start - 0.06, start + 0.06, t))), { glow: 0.8 });
      armTo(c, LOOKS[one.who], shoulder, pose[0], { bend: -side, upper: 158, fore: 150, wide: [45, 41, 30], l: side < 0 ? 0.95 : 0, r: side > 0 ? 0.95 : 0, shade: 0.6, palm: Math.atan2(pose[1][1] - pose[0][1], pose[1][0] - pose[0][0]) });
    }
  });
}

/** One row of the town behind them: bodies, then all arms and all wands of the row as one path each */
function row(ctx, t, plan, list, cam, order) {
  const arms = [];
  const lights = [];
  let k0 = 0;
  const waiting = plan.up + 0.07 * order;
  for (const one of list) {
    const [x, foot, k] = spot(cam, one.x, one.z);
    if (one.z - cam.gone < 0.6) continue;
    k0 = k;
    const h = one.high * k;
    if (x < -0.4 * h || x > W + 0.4 * h) continue;
    const high = h > 130 ? BIG : 110;
    const picture = body(one.who, high);
    const sway = 0.008 * h * Math.sin(t * 1.2 + one.phase * 6);
    ctx.drawImage(picture, x + sway - 0.31 * h, foot - 1.06 * h, 0.62 * h, 1.12 * h);
    const up = spring(Math.max(0, t - waiting - one.late - 0.00012 * Math.abs(x - 960)), 2, 5);
    for (const side of [-1, 1]) {
      const beat = 0.2 * Math.sin(t * 3.1 + x * 0.004 + one.phase) * up;
      const angle = side * mix(2.86, 0.24, up) + beat;
      const shoulder = [x + sway + side * 0.098 * h, foot - 0.768 * h];
      const palm = [shoulder[0] + 0.29 * h * Math.sin(angle), shoulder[1] - 0.29 * h * Math.cos(angle)];
      arms.push([shoulder, palm, h]);
      lights.push([palm, [palm[0] + 0.25 * h * Math.sin(angle * 1.05), palm[1] - 0.25 * h * Math.cos(angle * 1.05)], h]);
    }
  }
  if (!k0) return;
  const lines = (pairs, wide, colour, op = 'source-over') => {
    if (!pairs.length) return;
    ctx.globalCompositeOperation = op;
    ctx.strokeStyle = colour;
    ctx.lineWidth = Math.max(1, wide * 1.7 * k0);
    ctx.beginPath();
    for (const [[ax, ay], [bx, by]] of pairs) {
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
    }
    ctx.stroke();
  };
  ctx.save();
  ctx.lineCap = 'round';
  lines(arms, 0.086, '#3a3a7c');
  lines(arms.map(([a, b, h]) => [[a[0] - 0.012 * h, a[1] - 0.012 * h], [b[0] - 0.006 * h, b[1]]]), 0.05, '#23265f');
  const shine = mix(0.5, 1, s2(lin(waiting, waiting + 0.3, t)));
  if (shine > 0) {
    lines(lights, 0.13, rgba('#ff9d3c', 0.22 * shine), 'screen');
    lines(lights, 0.052, rgba('#f6b04a', shine));
    lines(lights, 0.026, rgba('#fffbe6', shine));
  }
  ctx.restore();
}

// ── the plane that lands ──
/** Where it is: it comes straight towards us and sinks */
export function landing(t, plan, cam = FIELD) {
  const u = lin(plan.a - 0.6, plan.end + 0.6, t);
  const z = mix(98, 57, u);
  const see = eye({ at: [0, 0.5, 0], f: F, cy: cam.horizon });
  const where = place({ at: [0, 0.5 + (mix(322, 352, u) * z) / F, z], heading: 1.5 * Math.PI, bank: 0.019 + 0.012 * Math.sin(t * 0.9), climb: 0.03 }); // always a little to the same side: when it goes through level, lamps and tail change places in one picture
  return { see, where };
}
const night = () => art('field night', W + 200, 900, (c) => {
  form(c, (q) => q.rect(0, 0, W + 200, 900), '#0b1040', sh(0, 900, 0, 330, '#4a3a8c', 0.95), sh(0, 900, 0, 640, '#a0608f', 0.8));
  const random = prng(91);
  for (let i = 0; i < 170; i++) {
    const y = 560 * random() ** 1.3;
    form(c, circlePts(random() * (W + 200), y, 0.8 + 2.4 * random() ** 3, 10), rgba(P.c0, 0.25 + 0.55 * random()));
  }
}, 1);
/** The two lamps in the wings, on the screen */
export function lampsOf({ see, where }) {
  return [-1, 1].map((side) => see(where.put([7, 2.4, side * 7])));
}
function gear(ctx, { see, where }) { // the wheels are out
  for (const [ahead, right, high] of [[14, 0, 3.4], [-4, -3.4, 3.6], [-4, 3.4, 3.6]]) {
    const [top, foot] = [see(where.put([ahead, -3.4, right])), see(where.put([ahead, -4.2 - high, right]))];
    const k = foot[2];
    form(ctx, limb([top.slice(0, 2), foot.slice(0, 2)], [0.3 * k, 0.22 * k]), '#39418e');
    for (const side of [-1, 1]) form(ctx, (c) => c.roundRect(foot[0] + side * 0.72 * k - 0.42 * k, foot[1] - 0.95 * k, 0.84 * k, 1.9 * k, 0.36 * k), '#0b0f38', sh(foot[0], foot[1] - k, foot[0], foot[1] + 0.3 * k, '#7f86cf', 0.7));
  }
}

/** From close to the ground: the lamps of the plane shine through between the legs, and every leg throws a long shadow towards us */
function betweenTheLegs(ctx, cam, a) {
  const feet = front().map((one) => ({ ...one, place: spot(cam, one.x, one.z) }));
  const foot = feet[0].place[1];
  const from = [W / 2 - (cam.aside ?? 0) * 6, cam.horizon - 60];
  ctx.save();
  ctx.globalAlpha *= a;
  form(ctx, (c) => c.rect(-60, foot - 200, W + 120, 188), null, sh(0, foot - 12, 0, foot - 196, '#f0a56c', 0.95, 1.5));
  form(ctx, (c) => c.rect(-60, foot - 12.5, W + 120, H + 80 - foot), null, sh(0, foot - 12, 0, H + 60, '#f0a56c', 0.95, 1.7));
  form(ctx, (c) => {
    for (const { place: [x, y, k], high } of feet) for (const side of [-1, 1]) {
      const [fx, wide] = [x + side * 0.046 * high * k, 0.036 * high * k];
      const far = [fx + (fx - from[0]) * 2.4, y + (y - from[1]) * 2.4];
      c.moveTo(fx - wide, y - 6);
      c.lineTo(fx + wide, y - 6);
      c.lineTo(far[0] + wide * 3.1, far[1]);
      c.lineTo(far[0] - wide * 3.1, far[1]);
      c.closePath();
    }
  }, '#14164e', sh(0, foot, 0, H, '#0d0f3e', 0.9));
  ctx.restore();
}

/** Everything of 3.14 for any place of the camera. people = the front row, letters = px that the words have gone up besides, light 0..1 = the light that comes through between the legs of the front row */
export function field(ctx, t, plan, cam = FIELD, { people = true, letters = 0, light = 0 } = {}) {
  const line = cam.horizon;
  ctx.fillStyle = '#0b1040';
  ctx.fillRect(-60, -60, W + 120, H + 120);
  ctx.drawImage(night(), -100, line - 900);
  const plane = landing(t, plan, cam);
  const lamps = lampsOf(plane);
  const middle = [(lamps[0][0] + lamps[1][0]) / 2, (lamps[0][1] + lamps[1][1]) / 2];
  halo(ctx, middle[0], middle[1] + 20, 980, '#ffd18a', 0.55, { flat: 0.62, grain: 0.35 });
  giant(ctx, plane.see, plane.where, { t });
  gear(ctx, plane);
  // the ground, and the light of its lamps on it
  form(ctx, (c) => c.rect(-60, line, W + 120, H + 60 - line), '#1b1c5e', sh(0, line - 4, 0, line + 330, '#d98c5e', 0.95), sh(0, H, 0, line + 150, '#0c0f3a', 0.9));
  halo(ctx, W / 2, line + 24, 1250, '#ffd18a', 0.75, { flat: 0.13, grain: 0.45 });
  // far hangars
  form(ctx, (c) => {
    for (const [x, wide, high] of [[-20, 260, 34], [250, 130, 24], [1480, 170, 28], [1660, 330, 40]]) c.rect(x, line - high, wide, high + 3);
  }, '#241f62', sh(0, line - 44, 0, line, '#6b4c8c', 0.4));
  for (const [x, y, r] of lamps) {
    halo(ctx, x, y, 21 * r, '#fff1c9', 0.85, { grain: 0.3 });
    form(ctx, circlePts(x, y, 0.95 * r, 40), '#fffdf2');
    halo(ctx, x, y, 34 * r, '#ffe6ae', 0.5, { flat: 0.05, grain: 0.1 });
  }
  const behind = crowd();
  // their shadows fall towards us
  form(ctx, (c) => {
    for (const list of behind.slice(4)) for (const one of list) {
      const [x, foot, k] = spot(cam, one.x, one.z);
      if (one.z - cam.gone < 0.6) continue;
      const far = [x + (x - W / 2) * 0.55, foot + (foot - line) * 0.55];
      c.moveTo(x - 0.17 * k, foot);
      c.lineTo(x + 0.17 * k, foot);
      c.lineTo(far[0] + 0.3 * k, far[1]);
      c.lineTo(far[0] - 0.3 * k, far[1]);
      c.closePath();
    }
  }, rgba('#0d0f3c', 0.75));
  behind.forEach((list, i) => row(ctx, t, plan, list, cam, ROWS.length - 1 - i));
  const lift = 146 * s2(lin(plan.up - 0.02, plan.up + 0.62, t)) + letters;
  if (light > 0) betweenTheLegs(ctx, cam, light);
  if (people) {
    lightWriting(ctx, t, plan, lift);
    for (const one of front()) writer(ctx, t, plan, one, cam, lift);
  }
}

/** 3.14 */
export function everybody(ctx, t, s) {
  field(ctx, t, fieldPlan(s));
}

// ── 3.13 → 3.14 · a lamp under the wing goes on, and where its light falls, people are standing. Then the plane passes over us and takes the lamp along ──
/** How far the light is open to each side in the end: 84°. It never opens further than flat, so no wedge of the old picture stays between its edges: they leave through the upper corners */
const WIDEST = 1.466;
export const lightFalls = {
  k: 'fn', lead: 0.42, dur: 1.02,
  fn(ctx, u, before, after, t, s) {
    if (u === 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const sky = flight(t, flightPlan(s));
    const [x, from] = sky.see(sky.where.put([4, -4.1, -1]));
    const open = 0.05 * s2(lin(0, 0.12, u)) + (WIDEST - 0.05) * s2(lin(0.1, 0.62, u)) ** 1.2;
    const gone = from + 90 + Math.max(x, W - x) / Math.tan(WIDEST); // so far up both edges are out of the picture
    const y = from - gone * s2(lin(0.38, 1, u));
    ctx.save();
    ctx.translate(0, y - from);
    before(ctx);
    ctx.restore();
    const fan = (more) => [[x, y], ...[1, 0.5, 0, -0.5, -1].map((side) => {
      const angle = Math.PI / 2 + side * Math.min(1.55, open + more);
      return [x + 4200 * Math.cos(angle), y + 4200 * Math.sin(angle)];
    })];
    const on = at(u, 0, 0.08, s2);
    for (const more of [0.034, 0.022, 0.011]) form(ctx, fan(more * Math.min(1, 8 * u)), rgba('#ffe9b8', 0.15 * on)); // its edge is soft
    clipped(ctx, fan(0), after);
    // the light itself: first a thin ray, nothing but light, then it draws back towards the lamp, and the people stand there in their own colours. It leaves with the lamp
    const glow = on * (1 - s2(lin(0.56, 0.97, u)));
    const reach = mix(2300, 760, s2(lin(0.06, 0.34, u)));
    const shine = ctx.createRadialGradient(x, y, 0, x, y, reach);
    [[0, 0.97], [0.22, 0.86], [0.5, 0.5], [0.78, 0.15], [1, 0]].forEach(([stop, alpha]) => shine.addColorStop(stop, rgba('#fff3cf', alpha * glow)));
    clipped(ctx, fan(0), (c) => form(c, (q) => q.rect(-60, -60, W + 120, H + 120), shine));
    halo(ctx, x, y, 620, '#fff0c4', 0.9 * glow, { grain: 0.3 });
    halo(ctx, x, y, 170, '#ffffff', glow);
    return undefined;
  },
};
