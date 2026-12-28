// Places eight and seven, rows 3.15 to 3.17: the strip of day between the rain and a house, the car packed in daylight, the empty road from above, the turtle.
// One world in metres: x to the right along the road, y up, z away from us. z = 0 is the middle of the road, the sea lies on our side of it.
import {
  bk, blob, c3i, c3o, clamp, dress, even, form, H, halo, kf, limb, lin, memo, mix, mixHex, morph, orb, personS, plate, prng, q4, rgba, ring, rrPts, s2, scaled, sh, soft, spline, STRIDE, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { WHO } from './look.mjs';
import * as my from './s3_parts.mjs';
import { intoTheRim } from './s3_storm.mjs';

// ── the camera: it can look level and straight down ──
/**
 * at = [x, y, z] in metres sits at px on screen, k px per metre, seen from d metres away. pitch = radians it looks down (π/2 = straight down),
 * or horizon = the height on screen where the sky begins
 */
const eye = ({ at: [ax, ay, az], px: [sx, sy], k, d, pitch: down0, horizon }) => {
  const f = k * d;
  const pitch = down0 ?? Math.atan((H / 2 - horizon) / f);
  const [level, down] = [Math.cos(pitch), Math.sin(pitch)];
  const [right, up] = [(sx - W / 2) / k, (H / 2 - sy) / k]; // the point `at`, metres beside and above the axis of the lens
  /** A point of the world on screen, and how many px a metre has there */
  const put = (x, y, z) => {
    const [dy, dz] = [y - ay, z - az];
    const q = f / Math.max(0.03 * d, d + dz * level - dy * down);
    return [W / 2 + (x - ax + right) * q, H / 2 - (dy * level + dz * down + up) * q, q];
  };
  const above = (d * down - up * level) / Math.hypot(d, up, right);
  /** Is a line on the ground in front of the lens? */
  const inFront = (z) => d + (z - az) * level + ay * down > 0.05 * d;
  /** above = sine of the angle under which we look down on `at`, towards = the way from there to the lens */
  return { ax, k, d, pitch, level, down, put, inFront, above, towards: [-right / d, above, -level], horizon: pitch > 1.2 ? -4000 : H / 2 - f * Math.tan(pitch) };
};
/** The same camera, told by another point of the world */
const seenFrom = (cam, point) => {
  const v = eye(cam);
  const [x, y, q] = v.put(...point);
  return { at: point, px: [x, y], k: q, d: (cam.k * cam.d) / q, pitch: v.pitch };
};
const between = (a, b, u) => ({
  at: a.at.map((value, i) => mix(value, b.at[i], u)),
  px: a.px.map((value, i) => mix(value, b.px[i], u)),
  k: Math.exp(mix(Math.log(a.k), Math.log(b.k), u)),
  d: Math.exp(mix(Math.log(a.d), Math.log(b.d), u)),
  pitch: mix(eye(a).pitch, eye(b).pitch, u),
});

const DOOR = [-8.9, 0, 13];
const FAR = { at: DOOR, px: [1470, 806], k: 46, d: 150, horizon: 650 }; // the first look at the house, between the rain and the night
const LANE = -1.5;
const KERB = 3; // half the width of the road
/** Moments of the coast */
const moments = memo('moments of the coast', () => new Map());
const when = (s) => {
  if (!moments.has(s.a)) {
    moments.set(s.a, {
      sink: s.w('one day means') - 0.42, inside: s.w('pack') - 0.3, shut: s.w('while the road') + 0.1, rise: s.w('while the road') + 0.12, above: s.w('empty') + 0.42,
      back: s.w('trip') - 0.12, swap: s.r('3.17') - 0.34, low: s.w('hurry') + 0.05, stop: s.w('seven') + 0.1,
    });
  }
  return moments.get(s.a);
};
/** Metres the car has driven */
const driven = (t, s) => {
  const u = Math.max(0, t - when(s).shut - 0.55);
  return 7.4 * (u < 1.1 ? (u * u) / 2.2 : u - 0.55);
};
function lens(t, s) {
  const m = when(s);
  const carX = driven(t, s);
  const far = FAR;
  const near = { at: [0, 0, LANE], px: [1290, 838], k: 192, d: 14, horizon: 566 };
  if (t < m.inside) return between(far, seenFrom(near, DOOR), q4(lin(m.sink, m.inside, t)));
  const car = [carX, 0, LANE];
  const above = { at: car, px: [900, 560], k: 92, d: 46, pitch: 1.5 };
  const high = { ...above, px: [900, 540], k: 47 };
  if (t < m.back) return between({ ...near, at: [0.55 * carX, 0, LANE] }, above, s2(lin(m.rise, m.above, t)));
  if (t < m.swap) return between(above, high, s2(lin(m.back, m.swap, t)));
  const road = [driven(m.swap, s) + 0.55 * (1 - Math.exp(-2 * (t - m.swap))), 0, 0];
  const low = { at: road, px: [800, 822], k: 900, d: 1.9, horizon: 716 };
  const u = lin(m.swap, m.low, t);
  const way = between({ ...high, at: road, px: [900, 540 + LANE * high.k * Math.sin(high.pitch)] }, low, s2(u)); // the middle of the road, seen from where the car was
  return { ...way, pitch: mix(1.5, eye(low).pitch, s2(lin(0.3, 1, u))) };
}

// ── sky, land, road, sand, sea: all of them run along the road, so every edge is level on screen ──
const morning = () => memo('morning at the coast', () => plate(W + 80, 1000, (x, y) => clamp(1.02 - Math.hypot((x - 1560) / 2300, (y - 700) / 900) + 0.02 * Math.sin(x * 0.004 + 2)), [[0, '#173664'], [0.3, '#2a5a88'], [0.55, '#5f8597'], [0.76, '#cd8e69'], [0.92, '#fdb767'], [1, '#ffe2a2']], { grain: 0.3 }));
const streaks = () => soft('morning streaks', 2200, 500, (c) => {
  for (const [x, y, w, h] of [[300, 120, 420, 26], [420, 150, 300, 20], [980, 60, 520, 30], [1240, 92, 320, 20], [1750, 200, 460, 28], [1600, 236, 340, 20], [620, 330, 380, 20], [2000, 380, 300, 18]]) {
    for (const [dx, dy, k] of [[-0.24, 0.3, 0.7], [0.2, 0.1, 0.9], [0, -0.7, 0.5], [0.44, 0.8, 0.5]]) form(c, (q) => q.ellipse(x + dx * w, y + dy * h, (k * w) / 2, 0.52 * h, 0, 0, 7), '#7f8fae', sh(x + w / 2, y + h, x - w / 3, y - h, '#ffc998', 0.9));
  }
}, 12, 3);
/** A band of ground between z0 (near) and z1 (far) */
function band(ctx, v, z0, z1, colour, ...light) {
  if (z1 !== Infinity && !v.inFront(z1)) return;
  const near = v.inFront(z0) ? v.put(0, 0, z0)[1] : H + 20;
  const far = z1 === Infinity ? v.horizon : v.put(0, 0, z1)[1];
  if (far > H + 4 || near < -4 || near - far < 0.3) return;
  form(ctx, [[-20, Math.max(-20, far)], [W + 20, Math.max(-20, far)], [W + 20, Math.min(H + 20, near)], [-20, Math.min(H + 20, near)]], colour, ...light);
}
/** The water's edge at x, in metres in front of the road: it breathes */
const tide = (x, t, late = 0) => -5.5 + 0.34 * Math.sin(x * 0.5 + 0.6) + 0.2 * Math.sin(x * 1.13 + 2) + 0.42 * Math.sin(t * 1.25 - late);
function ground(ctx, t, v) {
  const { horizon } = v;
  if (horizon > -400) {
    ctx.drawImage(morning(), -40, horizon - 940);
    ctx.save();
    ctx.globalAlpha *= 0.8;
    ctx.drawImage(streaks(), -140 + 6 * t % 40, horizon - 620, 2200, 500);
    ctx.restore();
    form(ctx, [[-20, horizon - 1], [W + 20, horizon - 1], [W + 20, H], [-20, H]], '#3a6a5e');
  }
  const right = W + 260; // the sun stands there, low: what it does not graze is deep green, violet and brown
  band(ctx, v, 26, Infinity, '#3f6f63', sh(right + 300, 0, right - 1500, 0, '#d8b26e', 0.7));
  if (horizon > -100) { // a line of far trees
    const random = prng(17);
    for (let i = 0; i < 90; i++) {
      const [x, z] = [v.ax + 26 * (i - 45) - (v.ax % 26), 240 + 60 * random()];
      const [px, py, q] = v.put(x, 0, z);
      const r = q * mix(3, 8, random());
      form(ctx, (c) => c.ellipse(px, py - 0.5 * r, 1.5 * r, r, 0, 0, 7), i % 2 ? '#274f59' : '#325d5c', sh(px + 1.5 * r, py - r, px - 0.6 * r, py, '#e2a46c', 0.6));
    }
  }
  band(ctx, v, KERB - 0.1, 26, '#2a5a49', sh(right + 200, 0, right - 1100, 0, '#d0a955', 0.6), sh(-60, 0, 900, 0, '#10303e', 0.8));
  tufts(ctx, v);
  band(ctx, v, -KERB, KERB, '#353a68', sh(right + 100, 0, right - 1400, 0, '#c98a76', 0.55), sh(-100, 0, 800, 0, '#1c2049', 0.8));
  for (const z of [-KERB + 0.25, KERB - 0.25]) band(ctx, v, z - 0.07, z + 0.07, 'rgba(255,246,226,.75)');
  for (let i = Math.floor((v.ax - 60) / 9); i < (v.ax + 60) / 9; i++) { // the line in the middle
    const corners = [[9 * i, -0.08], [9 * i + 3.4, -0.08], [9 * i + 3.4, 0.08], [9 * i, 0.08]].map(([x, z]) => v.put(x, 0, z));
    if (corners[1][0] > -40 && corners[0][0] < W + 40) form(ctx, corners, '#f2dfaa');
  }
  band(ctx, v, -40, -KERB, '#9c705c', sh(right + 100, 0, right - 1300, 0, '#f0c284', 0.8), sh(-60, 0, 800, 0, '#4d3d5e', 0.8));
  surf(ctx, t, v);
}
function tufts(ctx, v) {
  if (v.down < 0.5) return;
  const first = Math.floor((v.ax - 24) / 1.3);
  for (let i = first; i < first + 38; i++) {
    const random = prng(900 + (i % 97));
    const [x, z] = [1.3 * i + random(), mix(4.2, 13, random())];
    const [px, py, q] = v.put(x, 0, z);
    const r = q * mix(0.3, 0.8, random());
    form(ctx, (c) => c.ellipse(px - 0.7 * r, py, 1.5 * r, 0.8 * r, 0, 0, 7), 'rgba(40,84,96,.4)');
    form(ctx, (c) => blob(c, [[px - r, py], [px - 0.5 * r, py - 0.8 * r], [px + 0.4 * r, py - 0.7 * r], [px + r, py - 0.1 * r], [px + 0.5 * r, py + 0.7 * r], [px - 0.5 * r, py + 0.8 * r]]), i % 3 ? '#2f6a58' : '#477c52', sh(px + r, py - r, px - 0.4 * r, py + 0.3 * r, '#edcf78', 0.8));
  }
}
function surf(ctx, t, v) {
  if (!v.inFront(-5.5)) return;
  const span = (W / 2 + 60) / v.put(0, 0, -5.5)[2] + Math.abs(v.put(v.ax, 0, -5.5)[0] - W / 2) / v.put(0, 0, -5.5)[2];
  const shore = (shift, late = 0) => Array.from({ length: 61 }, (_, i) => {
    const x = v.ax + span * (i / 30 - 1);
    return v.put(x, 0, tide(x, t, late) + shift).slice(0, 2);
  });
  if (shore(0)[30][1] > H + 60) return;
  const sea = (points, colour, ...light) => form(ctx, [...points, [W + 80, H + 80], [-80, H + 80]], colour, ...light);
  sea(shore(0.9, 0.5), '#8f6b5c');
  sea(shore(0.16), '#f6dcbc');
  sea(shore(-0.12), '#226c88', sh(W, H, 700, 300, '#e0ab8c', 0.55));
  sea(shore(-1.3, 0.8), 'rgba(250,226,196,.7)');
  sea(shore(-1.46, 0.8), '#1c5a80', sh(W + 100, 0, 500, 0, '#c79a92', 0.5));
  sea(shore(-3.2, 1.7), '#174a78', sh(W + 100, 0, 600, 0, '#8f86a0', 0.45), sh(0, H + 40, 0, H - 260, '#0c2c5c', 0.7));
}

// ── palms ──
/** The sun stands low on the right: so far does a shadow lie on the ground per metre of height, along x and z */
const SUN = [-1.35, 0.3];
const PALMS = [
  [-25, 9, 6.4], [-17.4, 23, 7.2], [-0.6, 14, 6.4], [4.2, 9, 5.8], [9.6, 4.9, 5.6], [15, 6.4, 6.6], [26.4, 4.7, 6], [-31, 5.6, 5.8], [29.5, 7, 6.4], [38, 4.8, 5.8], [12.6, -5.2, 4.4], [24.4, -4.4, 5.4], [44, 7, 6], [-19.6, 8, 5.6], [7, 52, 6.5], [31, 74, 7], [35, 66, 6.4], [13, 96, 7], [-9, 60, 6.6], [55, 80, 7],
];
/** Trunk and fronds of palm i as curves in the world */
function palmBones(i, t, wind) {
  const [x, z, h] = PALMS[i];
  const random = prng(70 + i);
  const bend = 0.5 * (random() - 0.35) + 1.7 * wind + 0.05 * Math.sin(t * 1.1 + i);
  const top = [x + bend, h - 0.3 * wind, z];
  const trunk = [[x, 0, z], [x + 0.36 * bend, 0.5 * h, z], top];
  const fronds = Array.from({ length: 10 }, (_, k) => {
    const angle = (k / 10) * 2 * Math.PI + 0.5 * random();
    const long = mix(2.1, 2.8, random());
    const lift = mix(0.2, 0.7, random()) + 0.05 * Math.sin(t * 1.7 + k + i);
    return [0, 0.34, 0.7, 1].map((r) => [top[0] + r * long * (Math.cos(angle) * (1 - 0.6 * wind) + 1.1 * wind * r), top[1] + long * (lift * r - 0.86 * r * r) + 0.1, top[2] + r * long * Math.sin(angle)]);
  });
  return { trunk, fronds };
}
const seen = (v, i) => {
  const [x, z] = PALMS[i];
  const [px, , q] = v.put(x, 0, z);
  return q < 340 && v.put(x, 0, z)[2] > 0 && px > -8 * q - 60 && px < W + 5 * q + 60;
};
function palmShadows(ctx, t, v, wind) {
  form(ctx, (c) => {
    PALMS.forEach((_, i) => {
      if (!seen(v, i)) return;
      const { trunk, fronds } = palmBones(i, t, wind);
      const flat = ([x, y, z]) => v.put(x + SUN[0] * y, 0, z + SUN[1] * y);
      const q = v.put(...trunk[0])[2];
      if (q < 3) return;
      const thin = mix(0.12, 1, v.down); // from the side a shadow on the ground is a mere stroke
      trace(c, limb(trunk.map(flat), [0.13 * q * thin, 0.11 * q * thin, 0.09 * q * thin], 10));
      for (const frond of fronds) trace(c, limb(frond.map(flat), [0.05 * q * thin, 0.24 * q * thin, 0.2 * q * thin, 0.02 * q * thin], 12));
    });
  }, 'rgba(14,20,66,.6)');
}
function palm(ctx, t, v, i, wind) {
  if (!seen(v, i)) return;
  const { trunk, fronds } = palmBones(i, t, wind);
  const put = (point) => v.put(...point);
  const [foot, middle, top] = trunk.map(put);
  if (foot[2] < 2.2) return;
  form(ctx, limb([foot, middle, top], [0.17 * foot[2], 0.13 * middle[2], 0.11 * top[2]], 18), '#8a6a63', sh(foot[0] + 0.2 * foot[2], 0, foot[0] - 0.12 * foot[2], 0, '#ffe2ae', 0.85), sh(foot[0] - 0.3 * foot[2], 0, foot[0], 0, '#4b3a62', 0.8));
  const [tx, ty, q] = top;
  const order = fronds.map((frond) => ({ frond, low: v.level * frond[3][2] + v.down * -frond[3][1] })).sort((a, b) => b.low - a.low);
  order.forEach(({ frond }, k) => form(ctx, limb(frond.map(put), [0.05 * q, 0.25 * q, 0.2 * q, 0.02 * q], 14), k % 2 ? '#3f8468' : '#357460', sh(tx + 2.4 * q, ty - 1.2 * q, tx - 1.6 * q, ty + 0.6 * q, '#f3e597', 0.85), sh(tx - 2.6 * q, ty + 2 * q, tx + 0.4 * q, ty, '#1d4a5e', 0.6)));
  for (let k = 0; k < 4; k++) form(ctx, (c) => c.arc(tx + (k - 1.5) * 0.13 * q, ty + 0.1 * q, 0.1 * q, 0, 7), '#6b4d46');
}

// ── the house: a box of 10 × 7 m with a gable roof, planks on its windows ──
const HOUSE = { x0: -13.9, x1: -3.9, z0: 13, z1: 20, wall: 3.05, ridge: 5.5 };
function planks(c, x, y, w, h, nailed) {
  form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#24366e', sh(x + w, y, x, y + h, '#7fa6d6', 0.5));
  [[-0.14, 0.05, 0.02], [0.32, -0.04, -0.03], [0.76, 0.03, 0.015]].forEach(([dy, turn, dx], i) => {
    const u = clamp(nailed * 3 - i);
    if (u <= 0) return;
    c.save();
    c.translate(x + w / 2 + dx, y + (dy + 0.13) * h);
    c.rotate(turn);
    form(c, [[-0.68 * w, -0.13 * h], [0.68 * w, -0.13 * h], [0.67 * w, 0.13 * h], [-0.68 * w, 0.13 * h]], '#c69a6b', sh(0.7 * w, -0.1 * h, -0.4 * w, 0.1 * h, '#ffe6b8', 0.9), sh(-0.7 * w, 0.2 * h, 0, 0, '#7a5661', 0.7));
    for (const nx of [-0.58, 0.58]) form(c, (q) => q.arc(nx * w, 0, 0.03, 0, 7), '#4a3a56');
    c.restore();
  });
}
/** glow 0..1 = the lamps are on (it is dark outside), open 0..1 = the door */
function house(ctx, t, v, { glow = 0, open = 0 }) {
  const { x0, x1, z0, z1, wall, ridge } = HOUSE;
  const middle = (z0 + z1) / 2;
  const roof = (points, colour, ...light) => form(ctx, points.map((point) => v.put(...point)), colour, ...light);
  const [left, foot, q] = v.put(x0, 0, z0);
  if (left > W + 200 || left + 10.5 * q < -200) return;
  if (v.above > 0.2) roof([[x0 - 0.5, ridge, middle], [x1 + 0.5, ridge, middle], [x1 + 0.5, wall - 0.25, z1 + 0.6], [x0 - 0.5, wall - 0.25, z1 + 0.6]], '#5a6aa2');
  // the front, in metres, foot at 0
  ctx.save();
  ctx.translate(left, foot);
  ctx.scale(1, Math.max(0.001, v.level));
  scaled(ctx, 0, 0, q, (c) => {
    form(c, [[0, 0], [10, 0], [10, -wall], [0, -wall]], '#8d7a99', sh(10.4, 0, 4.4, 0, '#f8cc94', 0.9), sh(-0.6, 0, 6, 0, '#3b3a70', 0.88), sh(0, -wall - 0.1, 0, -wall + 1.1, '#433f72', 0.85), (k) => {
      k.fillStyle = 'rgba(96,98,156,.25)';
      for (let y = 0.24; y < wall; y += 0.24) k.fillRect(0, -y, 10, 0.028);
    });
    form(c, [[0, 0], [10, 0], [10, -0.28], [0, -0.28]], '#8f90b4');
    planks(c, 0.95, -2.3, 1.75, 1.35, 1);
    planks(c, 7.1, -2.3, 1.75, 1.35, 1);
    form(c, [[4.35, -0.28], [5.65, -0.28], [5.65, -2.5], [4.35, -2.5]], '#1c2a5c', orb(5, -1.3, 1.2, '#ffbf6e', 0.55 + 0.4 * glow));
    const door = 1.3 * mix(1, 0.24, open);
    form(c, [[4.35, -0.28], [4.35 + door, -0.28 + 0.1 * open], [4.35 + door, -2.5 - 0.12 * open], [4.35, -2.5]], '#4f8f98', sh(4.4 + door, 0, 4.3, 0, '#cdeedd', 0.7));
    form(c, [[4, 0], [6, 0], [6, -0.14], [4, -0.14]], '#a9a8c8');
    form(c, [[4.15, -0.14], [5.85, -0.14], [5.85, -0.28], [4.15, -0.28]], '#bdbcd6');
  });
  ctx.restore();
  roof([[x0 - 0.55, wall - 0.25, z0 - 0.6], [x1 + 0.55, wall - 0.25, z0 - 0.6], [x1 + 0.5, ridge, middle], [x0 - 0.5, ridge, middle]], '#4b5a96', (c) => {
    const [ax, ay] = v.put(x1, ridge, middle);
    const [bx, by] = v.put(x0, wall, z0);
    sh(ax, ay, mix(ax, bx, 0.6), by, '#f3c894', 0.75)(c);
    sh(bx, by, mix(bx, ax, 0.5), ay, '#263468', 0.85)(c);
    c.strokeStyle = 'rgba(38,46,98,.3)';
    c.lineWidth = Math.max(1, 0.035 * q);
    c.beginPath();
    for (let i = 1; i < 8; i++) {
      const [y, z] = [mix(wall - 0.25, ridge, i / 8), mix(z0 - 0.6, middle, i / 8)];
      c.moveTo(...v.put(x0 - 0.6, y, z).slice(0, 2));
      c.lineTo(...v.put(x1 + 0.6, y, z).slice(0, 2));
    }
    c.stroke();
  });
  roof([[x0 - 0.55, wall - 0.38, z0 - 0.6], [x1 + 0.55, wall - 0.38, z0 - 0.6], [x1 + 0.55, wall - 0.2, z0 - 0.6], [x0 - 0.55, wall - 0.2, z0 - 0.6]], '#f2ebe4', sh(...v.put(x0, 3, z0).slice(0, 2), ...v.put(x1 - 3, 3, z0).slice(0, 2), '#8f90b8', 0.8));
}
/** The house in the dark: light from the door and between the planks, only to the right of `from` */
function lampLight(ctx, v, from, a) {
  const [left, foot, q] = v.put(HOUSE.x0, 0, HOUSE.z0);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.beginPath();
  ctx.rect(from, -40, W + 80, H + 80);
  ctx.clip();
  halo(ctx, left + 5 * q, foot - 1.4 * q, 7.6 * q, '#e58a4a', 0.5, { flat: 0.6, grain: 0.7 });
  scaled(ctx, left, foot, q, (c) => {
    form(c, [[4.45, -0.28], [5.65, -0.28], [5.65, -2.5], [4.45, -2.5]], '#ffc77c', orb(5.1, -1.2, 1.2, '#fff0cc', 0.9));
    for (const x of [0.95, 7.1]) for (const y of [-2.3, -1.88, -1.32]) form(c, [[x, y], [x + 1.75, y], [x + 1.75, y + 0.2], [x, y + 0.2]], '#ffb765');
  });
  for (const x of [1.8, 5.05, 7.95]) halo(ctx, left + x * q, foot - 1.45 * q, 1.9 * q, '#ffb765', 0.7, { grain: 0.2 });
  ctx.restore();
}

// ── the car: a profile in metres, pulled to its width, so the camera can go round it ──
const PROFILE = memo('profile of the car', () => even([
  [-2.04, 0.34], [-2.13, 0.52], [-2.12, 0.84], [-2.02, 0.98], [-1.55, 1.23], [-1, 1.47], [-0.4, 1.55], [0.32, 1.52], [0.62, 1.4], [1.06, 1.06], [1.26, 0.99], [1.74, 0.92], [2.02, 0.8], [2.13, 0.58], [2.08, 0.36], [1.8, 0.28], [-1.8, 0.28],
].map(([x, y]) => [x, -y]), 120, 0.5).map(([x, y]) => [x, -y]));
const PAINT = { base: '#4f9a8b', lit: '#e9f3cd', dark: '#1d4a5c' };
const GLASS = '#26406f';
const halfWidth = (y) => 0.84 - 0.22 * clamp((y - 0.95) / 0.6);
const HINGE = [-1, 1.47];
const SILL = [-2.02, 0.97];
/** Convex outline round a cloud of points */
function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => list.reduce((line, p) => {
    while (line.length > 1) {
      const [a, b] = [line.at(-2), line.at(-1)];
      if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
      line.pop();
    }
    line.push(p);
    return line;
  }, []);
  return [...half(sorted).slice(0, -1), ...half(sorted.toReversed()).slice(0, -1)];
}
/** Puts points of the car on screen. size < 1 = the car shrinks where it stands, lane = its z */
const carPut = (v, x, bounce = 0, size = 1, lane = LANE) => (px, py, pz) => v.put(x + size * px, size * (py + bounce), lane + size * pz);
const carOutline = (v, x, size, lane) => {
  const put = carPut(v, x, 0, size, lane);
  return hull(PROFILE.flatMap(([px, py]) => [-1, 1].map((side) => put(px, py, side * halfWidth(py)).slice(0, 2))));
};
/**
 * hatch 0..1 = its tail stands open, bounce = metres it sinks on its springs, roll = metres driven (turns the wheels), blankets 0..1 = how full the boot is,
 * kids(put, q) paints what is behind the rear window, aboard 0..1 = the children pop up behind the side window
 */
function car(ctx, t, v, x, { hatch = 0, bounce = 0, roll = 0, blankets = 0, aboard = 0, kids = null }) {
  const put = carPut(v, x, bounce);
  const flat = (points) => points.map((point) => put(...point).slice(0, 2));
  const [mx, my0, q] = put(0, 0.8, -0.84);
  form(ctx, hull(PROFILE.flatMap(([px, py]) => [-1, 1].map((side) => v.put(x + px + SUN[0] * py, 0, LANE + side * halfWidth(py) + SUN[1] * py).slice(0, 2)))), 'rgba(18,26,80,.5)');
  if (hatch > 0.02) {
    form(ctx, flat(PROFILE.map(([px, py]) => [px, py, 0.7])), '#122a4c');
    BLANKETS.forEach(([bx, by, wide, high, colour, light], i) => {
      const u = clamp(blankets * BLANKETS.length - i);
      if (u <= 0) return;
      const [cx, cy, size] = put(bx - 0.5 * (1 - c3o(u)), by, -0.2);
      form(ctx, rrPts(cx - (wide / 2) * size, cy - high * size, wide * size, high * size, 0.42 * high * size, 40), colour, sh(cx - wide * size * 0.5, cy - high * size, cx, cy, light, 0.9), sh(cx, cy + 4, cx, cy - 0.6 * high * size, '#2a2f6c', 0.6));
    });
  }
  // the side towards us
  form(ctx, flat(PROFILE.map(([px, py]) => [px, py, -halfWidth(py)])), PAINT.base,
    sh(put(2.2, 0, -0.84)[0], 0, put(0.2, 0, -0.84)[0], 0, PAINT.lit, 0.8), sh(0, put(0, 0.2, -0.84)[1], 0, put(0, 0.75, -0.84)[1], PAINT.dark, 0.95), sh(put(-2.4, 0, -0.84)[0], 0, put(-0.9, 0, -0.84)[0], 0, PAINT.dark, 0.6));
  const side = (points, colour, ...light) => form(ctx, (c) => blob(c, points.map(([px, py, hard]) => [...put(px, py, -halfWidth(py) - 0.005).slice(0, 2), hard]), { k: 0.4 }), colour, ...light);
  const shine = () => sh(...put(0.8, 1.5, -0.7).slice(0, 2), ...put(-0.6, 1, -0.7).slice(0, 2), '#cfe7ee', 0.75);
  side([[-1.42, 1.09, 1], [-0.92, 1.36], [-0.42, 1.44, 1], [-0.42, 1.05, 1]], GLASS, aboard > 0 && v.pitch < 0.9 ? (c) => passengers(c, t, put, aboard) : null, shine());
  side([[-0.32, 1.05, 1], [-0.32, 1.44, 1], [0.28, 1.42], [0.55, 1.31], [0.92, 1.05, 1]], GLASS, shine());
  ctx.save();
  ctx.lineWidth = Math.max(1, 0.018 * q);
  ctx.strokeStyle = 'rgba(16,48,70,.6)';
  ctx.beginPath();
  for (const line of [[[-0.37, 1.46], [-0.37, 0.4]], [[0.98, 1.02], [0.98, 0.42], [-0.37, 0.4]], [[-1.96, 0.9], [2.02, 0.8]]]) line.forEach(([px, py], i) => ctx[i ? 'lineTo' : 'moveTo'](...put(px, py, -halfWidth(py) - 0.005).slice(0, 2)));
  ctx.stroke();
  ctx.restore();
  side([[-0.26, 0.86], [-0.05, 0.86], [-0.05, 0.82], [-0.26, 0.82]], '#f4efe0');
  side([[1.95, 0.74], [2.09, 0.7], [2.09, 0.56], [1.95, 0.56]], '#fff3cf');
  side([[-2.12, 0.8], [-2.02, 0.84], [-2.02, 0.62], [-2.12, 0.6]], '#c98a96');
  for (const wx of [-1.3, 1.3]) {
    const disc = (r, z = -0.87) => Array.from({ length: 26 }, (_, i) => put(wx + r * Math.cos((i / 26) * 6.283), 0.34 - bounce + r * Math.sin((i / 26) * 6.283), z).slice(0, 2));
    form(ctx, disc(0.42), '#17304f');
    form(ctx, disc(0.34), '#1b1f45', sh(put(wx + 0.4, 0, -0.87)[0], 0, put(wx - 0.1, 0, -0.87)[0], 0, '#7d86b4', 0.6));
    form(ctx, disc(0.18), '#e6ebf2', sh(put(wx - 0.2, 0, -0.87)[0], 0, put(wx + 0.12, 0, -0.87)[0], 0, '#7f8ab6', 0.8));
    for (let i = 0; i < 5; i++) {
      const angle = -roll / 0.34 + (i / 5) * 6.283;
      form(ctx, (c) => c.arc(...put(wx + 0.105 * Math.cos(angle), 0.34 - bounce + 0.105 * Math.sin(angle), -0.88).slice(0, 2), 0.026 * q, 0, 7), '#4b5690');
    }
  }
  if (v.above > 0.03) overTheTop(ctx, v, put, hatch, q, kids);
  // the tail
  if (hatch > 0.02) {
    const angle = Math.atan2(SILL[1] - HINGE[1], SILL[0] - HINGE[0]) - 1.62 * hatch;
    const end = [HINGE[0] + 1.14 * Math.cos(angle), HINGE[1] + 1.14 * Math.sin(angle)];
    const [nx, ny] = [-Math.sin(angle) * 0.07, Math.cos(angle) * 0.07];
    form(ctx, flat([[...HINGE, 0.6], [...end, 0.66], [...end, -0.7], [...HINGE, -0.62]]), GLASS, shine());
    form(ctx, flat([[...HINGE, -0.64], [...end, -0.72], [end[0] - nx, end[1] - ny, -0.72], [HINGE[0] - nx, HINGE[1] - ny, -0.64]]), PAINT.base, sh(put(...end, -0.7)[0], put(...end, -0.7)[1], mx - q, my0 - q, PAINT.lit, 0.9));
  }
  mattress(ctx, put, v, q);
}
const BLANKETS = [
  [-1.5, 0.92, 0.95, 0.2, '#7f74c4', '#d9cdf6'], [-1.52, 1.1, 0.9, 0.18, '#e8dcc4', '#fffaf0'], [-1.46, 1.27, 0.78, 0.17, '#5f8fc8', '#cfe6f6'], [-1.38, 1.42, 0.62, 0.15, '#c9a2b8', '#f8e0e6'],
];
/** Everything that faces upwards: bonnet, roof, windows */
function overTheTop(ctx, v, put, hatch, q, kids) {
  PROFILE.forEach(([px, py], i) => {
    const [nx, ny] = PROFILE[(i + 1) % PROFILE.length];
    if (nx <= px) return; // only what faces up; the outline runs clockwise
    if (hatch > 0.02 && nx < HINGE[0] + 0.02 && py > 0.9) return;
    const length = Math.hypot(nx - px, ny - py);
    const light = clamp(((ny - py) * -0.8 + (nx - px) * 0.62) / length);
    const colour = mixHex(mixHex(PAINT.dark, PAINT.base, 0.55), PAINT.lit, 0.12 + 0.74 * light);
    const strip = [[px, py, -halfWidth(py)], [nx + 0.012, ny, -halfWidth(ny)], [nx + 0.012, ny, halfWidth(ny)], [px, py, halfWidth(py)]].map((point) => put(...point).slice(0, 2));
    form(ctx, strip, colour);
  });
  const pane = (from, to, near, far) => [[...from, -near], [...to, -far], [...to, far], [...from, near]].map((point) => put(...point).slice(0, 2));
  form(ctx, pane([1.08, 1.06], [0.56, 1.44], 0.66, 0.54), GLASS, sh(...put(1.1, 1, 0.6).slice(0, 2), ...put(0.4, 1.4, -0.5).slice(0, 2), '#cfe7ee', 0.8));
  if (hatch > 0.02) return;
  const back = pane([-1.9, 1.045], [-1.1, 1.435], 0.62, 0.55);
  form(ctx, back, GLASS, (c) => kids?.(c, put, q), sh(...put(-1.1, 1.4, 0.6).slice(0, 2), ...put(-1.7, 1.1, 0.1).slice(0, 2), '#cfe7ee', 0.5));
}
/** An air bed on the roof, because it is a trip */
function mattress(ctx, put, v, q) {
  const stripes = 6;
  const [from, to, high] = [-0.86, 0.34, 1.62];
  for (let i = 0; i < stripes; i++) {
    const [a, b] = [mix(from, to, i / stripes), mix(from, to, (i + 1) / stripes)];
    const colour = i % 2 ? '#5b86c9' : '#fbf1dc';
    form(ctx, [[a, high, -0.46], [b, high, -0.46], [b, high, 0.46], [a, high, 0.46]].map((point) => put(...point).slice(0, 2)), colour, sh(put(b, 0, 0)[0], 0, put(a, 0, 0)[0] - 0.05 * q, 0, i % 2 ? '#c3dcf2' : '#ffffff', 0.7));
    form(ctx, limb([put(a + 0.1, high - 0.06, -0.47), put(b - 0.1, high - 0.06, -0.47)], [0.085 * q * Math.max(0.35, v.level), 0.085 * q * Math.max(0.35, v.level)], 8), colour, sh(0, put(0, high + 0.04, -0.5)[1], 0, put(0, high - 0.1, -0.5)[1], '#ffffff', 0.6), sh(0, put(0, high - 0.16, -0.5)[1], 0, put(0, high - 0.04, -0.5)[1], '#54609c', 0.5));
  }
}

// ── the two children ──
const KIDS = [{ look: dress(['#7db4e2', '#f1f8ff', '#3f62a6'], 'tan', { hair: '#2a1c22' }), hair: 'bob' }, { look: dress(['#b49add', '#f6ecff', '#65509e'], 'brown', { hair: '#17101a' }), hair: 'curl' }];
/** Swim ring, x and y = its middle, r = its radius, flat = how flat we see it */
function swimRing(c, x, y, r, flat, half = 0) {
  for (let i = 0; i < 12; i++) {
    const [a, b] = [(i / 12) * 2 * Math.PI, ((i + 1.04) / 12) * 2 * Math.PI];
    if (half && Math.sin((a + b) / 2) * half < -0.05) continue;
    const points = [a, (a + b) / 2, b].map((angle) => [x + r * Math.cos(angle), y + r * flat * Math.sin(angle)]);
    form(c, limb(points, [0.27 * r, 0.27 * r, 0.27 * r], 8), i % 2 ? '#fff6e4' : '#e27f93', sh(x + r, y - r, x - 0.4 * r, y + 0.4 * r, '#ffffff', 0.55), sh(0, y + r * flat + 0.3 * r, 0, y + r * flat - 0.1 * r, '#5a4486', 0.5));
  }
}
/** A child on its way to the car. i 0 wears the swim ring, 1 the diving mask. walked = metres since the door */
function child(ctx, t, px, py, h, i, walked) {
  const hopping = 0.09 * h * Math.abs(Math.sin(walked * 3.4 + i));
  const y = py - hopping;
  const ring0 = i === 0;
  if (ring0) swimRing(ctx, px, y - 0.47 * h, 0.2 * h, 0.34, -1);
  personS(ctx, px, y, h, { ...KIDS[i], t: t + i, ph: walked / (STRIDE * 1.15), amp: 0.9, arms: i ? 'open' : 'down', act: 0.9, nod: 0.25, l: 0.25, r: 1 });
  if (ring0) swimRing(ctx, px, y - 0.47 * h, 0.2 * h, 0.34, 1);
  else {
    const [hx, hy] = [px + 0.03 * h, y - 0.915 * h];
    form(ctx, rrPts(hx - 0.012 * h, hy - 0.038 * h, 0.082 * h, 0.07 * h, 0.03 * h, 30), '#8fd0e0', sh(hx + 0.08 * h, hy, hx, hy, '#ffffff', 0.8));
    form(ctx, limb([[hx - 0.09 * h, hy - 0.01 * h], [hx - 0.01 * h, hy]], [0.011 * h, 0.011 * h], 8), '#e27f93');
    form(ctx, limb([[hx - 0.03 * h, hy + 0.05 * h], [hx - 0.055 * h, hy - 0.03 * h], [hx - 0.05 * h, hy - 0.13 * h]], [0.012 * h, 0.012 * h, 0.013 * h], 12), '#e27f93', sh(hx, 0, hx - 0.07 * h, 0, '#ffd9e0', 0.7));
  }
}
/** Behind the rear window, seen from above: two heads, two arms that wave, the swim ring between them */
const wavingKids = (t) => (c, put, q) => {
  c.fillStyle = 'rgba(14,26,70,.55)';
  c.fillRect(0, 0, W, H);
  const on = (px, z) => put(px, 1.2, z).slice(0, 2);
  swimRing(c, ...on(-1.72, 0), 0.17 * q, 0.95);
  for (const [i, side] of [-1, 1].entries()) {
    const swing = 0.17 * Math.sin(t * 10 + i * 1.4);
    const [hx, hy] = on(-1.36, side * 0.27);
    const [skin, skinLit] = KIDS[i].look.skin;
    form(c, limb([on(-1.3, side * 0.36), on(-1.52, side * 0.45), [on(-1.74, side * 0.36 + swing)[0], on(-1.74, side * 0.36 + swing)[1]]], [0.055 * q, 0.05 * q, 0.06 * q], 14), skin, sh(hx + 0.3 * q, hy - 0.3 * q, hx - 0.3 * q, hy + 0.1 * q, skinLit, 0.8));
    form(c, (z) => z.arc(hx, hy, 0.15 * q, 0, 7), KIDS[i].look.hair, sh(hx + 0.16 * q, hy - 0.1 * q, hx - 0.06 * q, hy + 0.05 * q, '#c89c7a', 0.7));
    form(c, (z) => z.ellipse(hx - 0.09 * q, hy, 0.07 * q, 0.1 * q, 0, 0, 7), skin, sh(hx + 0.1 * q, hy - 0.1 * q, hx - 0.2 * q, hy, skinLit, 0.8));
  }
};

/** The same two seen from the side */
function passengers(c, t, put, aboard) {
  c.fillStyle = 'rgba(14,26,70,.4)';
  c.fillRect(0, 0, W, H);
  for (const [i, px] of [-1.02, -0.64].entries()) {
    const up = bk(lin(0.3 * i, 0.7 + 0.3 * i, aboard), 1.6);
    const [hx, hy, q] = put(px, 0.98 + 0.2 * up + 0.012 * Math.sin(t * 9 + i * 2), -0.4);
    const [skin, skinLit] = KIDS[i].look.skin;
    form(c, (z) => z.ellipse(hx, hy, 0.13 * q, 0.15 * q, 0, 0, 7), skin, sh(hx + 0.14 * q, 0, hx - 0.05 * q, 0, skinLit, 0.9));
    form(c, (z) => blob(z, [[hx + 0.08 * q, hy - 0.1 * q], [hx - 0.02 * q, hy - 0.18 * q], [hx - 0.14 * q, hy - 0.1 * q], [hx - 0.15 * q, hy + 0.08 * q], [hx - 0.08 * q, hy + 0.1 * q], [hx - 0.05 * q, hy - 0.03 * q]]), KIDS[i].look.hair);
    if (i) form(c, rrPts(hx - 0.01 * q, hy - 0.06 * q, 0.14 * q, 0.11 * q, 0.04 * q, 24), '#8fd0e0', sh(hx + 0.12 * q, hy, hx, hy, '#ffffff', 0.8));
    else swimRing(c, hx + 0.02 * q, hy + 0.16 * q, 0.14 * q, 0.5);
  }
}

// ── you, stuffing blankets into the boot ──
/** A pile of folded blankets between his arms */
const pile = (c, x, y, w) => {
  [['#c9a2b8', '#f8e0e6'], ['#5f8fc8', '#cfe6f6'], ['#e8dcc4', '#fffaf0'], ['#7f74c4', '#d9cdf6']].forEach(([colour, light], i) => {
    form(c, rrPts(x - w * 0.66, y + 6 + i * 44, w * 1.32, 48, 22, 40), colour, sh(x + w, y + i * 44, x - 0.2 * w, y + 40 + i * 44, light, 0.9), sh(0, y + 60 + i * 44, 0, y + 28 + i * 44, '#2a2f6c', 0.45));
  });
};
function packing(ctx, t, s, v) {
  const m = when(s);
  const [first, second] = [s.w('pack') + 0.12, s.w('daylight') - 0.02];
  const shove = (moment) => s2(lin(moment - 0.34, moment, t)) * (1 - s2(lin(moment + 0.1, moment + 0.36, t)));
  const push = Math.max(shove(first), shove(second), 0.75 * shove(m.shut));
  // round the back of the car to the driver's door on the far side
  const round = lin(m.shut + 0.06, m.shut + 0.62, t);
  if (round >= 1) return;
  const [x, z] = [kf(round, [[0, -3.02], [0.35, -2.4], [1, 0.45]]), kf(round, [[0, LANE], [0.4, LANE + 1.5], [1, LANE + 1.5]])];
  const [px, py, q] = v.put(x, 0, z);
  const h = 1.74 * q;
  const loaded = t < second + 0.06;
  personS(ctx, px + 0.05 * h * push, py, h * (1 - 0.3 * lin(0.75, 1, round)), {
    ...WHO.you, t, hood: 0, bow: 0.4 * push + 0.06, ph: 2.1 * round + 0.2, amp: round > 0 ? 0.9 : 0, arms: round > 0 ? 'down' : loaded ? 'carry' : 'pull', act: 1, load: loaded ? pile : null, loadH: 190, nod: -0.25, l: 0.25, r: 1, shade: 0.55,
  });
}
/** How full the boot is, how the car sinks under it, how open its tail stands */
function boot(t, s) {
  const m = when(s);
  const [first, second] = [s.w('pack') + 0.12, s.w('daylight') - 0.02];
  const blankets = 0.5 * s2(lin(first - 0.1, first + 0.1, t)) + 0.5 * s2(lin(second - 0.1, second + 0.12, t));
  const bounce = -0.05 * (ring(t - first, 3, 5) + ring(t - second, 3, 5)) - 0.07 * ring(t - m.shut, 3.4, 5) - 0.03 * blankets;
  // the blankets push the tail up once more before it closes
  const hatch = t < m.shut ? 1 - c3i(lin(m.shut - 0.3, m.shut - 0.1, t)) * 0.86 : Math.max(0, 0.14 + 0.2 * Math.sin(Math.PI * lin(m.shut, m.shut + 0.16, t)) - 0.4 * lin(m.shut + 0.1, m.shut + 0.24, t));
  return { blankets, bounce, hatch };
}

// ── the turtle ──
const SHELL = { long: 0.46, high: 0.36, wide: 0.37, foot: 0.11 };
const CREAM = ['#e9d7a8', '#fff7dc'];
/** A spot on the shell: u −1 tail … 1 head, w −1 the rim on our side … 0 the spine … 1 the far rim. out > 1 lies above the shell */
const onShell = (u, w, out = 1) => {
  const r = Math.sqrt(Math.max(0, 1 - u * u)) * out;
  return [SHELL.long * u, SHELL.foot + SHELL.high * r * Math.cos((w * Math.PI) / 2), SHELL.wide * r * Math.sin((w * Math.PI) / 2)];
};
/** The plates: outlines in u, w, each a little smaller than its field so that a furrow stays between them */
const PLATES = memo('plates of the shell', () => {
  const plate6 = (points) => {
    const [mu, mw] = [0, 1].map((axis) => points.reduce((sum, p) => sum + p[axis], 0) / points.length);
    return points.map(([u, w]) => [mu + 0.9 * (u - mu), mw + 0.88 * (w - mw)]);
  };
  const spine = [-0.95, -0.6, -0.2, 0.2, 0.6, 0.95];
  const list = spine.slice(1).map((b, i) => {
    const a = spine[i];
    return plate6([[a, -0.2], [(a + b) / 2, -0.36], [b, -0.2], [b, 0.2], [(a + b) / 2, 0.36], [a, 0.2]]);
  });
  for (const side of [-1, 1]) {
    const flank = [-0.86, -0.4, 0, 0.4, 0.86];
    flank.slice(1).forEach((b, i) => {
      const a = flank[i];
      list.push(plate6([[a, 0.2 * side], [(a + b) / 2, 0.36 * side], [b, 0.2 * side], [b, 0.76 * side], [a, 0.76 * side]].map(([u, w], k) => (k === 0 || k === 2 ? [u, 0.34 * side] : k === 1 ? [u, 0.24 * side] : [u, w]))));
    });
    for (let i = 0; i < 9; i++) list.push(plate6([[-0.93 + 0.207 * i, 0.8 * side], [-0.93 + 0.207 * (i + 1), 0.8 * side], [-0.93 + 0.207 * (i + 1), 1.04 * side], [-0.93 + 0.207 * i, 1.04 * side]]));
  }
  return list;
});
const SEVEN = [[-0.38, -0.4], [0.38, -0.4], [0.38, -0.5], [0.02, -0.97], [-0.19, -0.97], [0.15, -0.53], [-0.25, -0.53], [-0.29, -0.62], [-0.38, -0.62]];
/** A closed outline on the shell with points in between, so that it follows the curve */
const wrapped = (points, steps = 5) => points.flatMap(([u, w], i) => {
  const [nu, nw] = points[(i + 1) % points.length];
  return Array.from({ length: steps }, (_, k) => [mix(u, nu, k / steps), mix(w, nw, k / steps)]);
});
const turtlePut = (v, x, size, lane, sink = 0) => (px, py, pz) => v.put(x + size * px, size * Math.max(0, py - sink), lane + size * pz);
function shellOutline(v, x, size, lane = 0, sink = 0) {
  const put = turtlePut(v, x, size, lane, sink);
  const rings = [];
  for (let i = 0; i < 64; i++) {
    const angle = (i / 64) * 2 * Math.PI;
    for (const [lat, out] of [[-0.12, 1.09], [0.05, 1.08], ...Array.from({ length: 16 }, (__, k) => [0.12 + 0.095 * k, 1.02])]) rings.push(put(SHELL.long * out * Math.cos(lat) * Math.cos(angle), SHELL.foot + SHELL.high * Math.sin(lat), SHELL.wide * out * Math.cos(lat) * Math.sin(angle)).slice(0, 2));
  }
  return hull(rings);
}
/** walk = metres she has gone, sit 0..1 = she lets herself down, look 0..1 = she raises her head, size 1 = 0.9 m long, seven 0..1 = the number on her shell, lane = her z */
function turtle(ctx, t, v, x, { walk = 0, sit = 0, look = 0, size = 1, seven = 1, lane = 0 }) {
  const sink = 0.075 * sit;
  const put = turtlePut(v, x, size, lane, sink);
  const foot = turtlePut(v, x, size, lane);
  const q = put(0, 0.2, 0)[2] * size;
  const shadow = [...Array(40)].map((_, i) => {
    const angle = (i / 40) * 2 * Math.PI;
    return [SHELL.long * 1.05 * Math.cos(angle), SHELL.wide * 1.05 * Math.sin(angle)];
  }).flatMap(([px, pz]) => [0, 0.3].map((y) => v.put(x + size * (px * (y ? 0.6 : 1) + 1.6 * SUN[0] * y), 0, lane + size * (pz * (y ? 0.6 : 1) + SUN[1] * y)).slice(0, 2)));
  form(ctx, hull(shadow), 'rgba(20,28,84,.55)');
  const skin = ['#8aa27a', '#fbeebb', '#3f6a68'];
  const [x0] = put(-0.6, 0, 0);
  const [x1] = put(0.8, 0, 0);
  const light = [sh(x1, 0, mix(x1, x0, 0.75), 0, skin[1], 0.75), sh(x0, 0, mix(x0, x1, 0.5), 0, skin[2], 0.7)];
  const leg = (front, far) => {
    const phase = walk * 5.2 + (front === far ? 0 : Math.PI);
    const swing = 0.075 * Math.sin(phase) * (1 - sit);
    const lift = 0.05 * Math.max(0, Math.cos(phase)) * (1 - sit);
    const z = far ? 1 : -1;
    const hipX = front ? 0.29 : -0.29;
    const footX = hipX + (front ? 0.12 : -0.1) + swing;
    const limbPoints = [put(hipX, 0.17, 0.25 * z), put(mix(hipX, footX, 0.7), 0.11, 0.35 * z), foot(footX, 0.035 + lift, 0.38 * z)];
    form(ctx, limb(limbPoints, [0.085 * q, 0.075 * q, 0.066 * q], 22), far ? mixHex(skin[0], skin[2], 0.55) : skin[0], ...light, sh(0, limbPoints[2][1] + 0.05 * q, 0, limbPoints[2][1] - 0.08 * q, skin[2], far ? 0.9 : 0.6));
    if (!far) for (let k = 0; k < 3; k++) form(ctx, (c) => c.ellipse(foot(footX + 0.03 + 0.024 * k, 0.012 + lift, 0.4 * z)[0], foot(0, 0.018 + lift, 0.4 * z)[1], 0.013 * q, 0.011 * q, 0, 0, 7), CREAM[1]);
  };
  leg(1, 1);
  leg(0, 1);
  form(ctx, limb([put(-0.4, 0.15, 0), put(-0.52, 0.1, 0), put(-0.57, 0.05, 0)], [0.045 * q, 0.028 * q, 0.008 * q], 12), skin[0], ...light);
  const nod = 0.02 * Math.sin(walk * 10.4) * (1 - sit) + 0.012 * Math.sin(t * 1.6) * sit;
  const up = 0.09 * look + nod;
  const reach = 0.05 * look;
  const neck = [put(0.36, 0.2, 0), put(0.54 + 0.5 * reach, 0.24 + 0.5 * up, 0), put(0.68 + reach, 0.3 + up, 0)];
  form(ctx, limb(neck, [0.09 * q, 0.068 * q, 0.06 * q], 26), skin[0], ...light, sh(0, neck[1][1] + 0.08 * q, 0, neck[1][1] - 0.05 * q, skin[2], 0.7));
  const [nx, ny] = put(0.71 + reach, 0.315 + up, 0);
  form(ctx, (c) => blob(c, [[nx - 0.085 * q, ny - 0.01 * q], [nx - 0.05 * q, ny - 0.07 * q * mix(1, 0.8, v.down)], [nx + 0.03 * q, ny - 0.068 * q], [nx + 0.098 * q, ny - 0.018 * q], [nx + 0.09 * q, ny + 0.03 * q], [nx + 0.02 * q, ny + 0.058 * q], [nx - 0.06 * q, ny + 0.05 * q]]), skin[0], sh(nx + 0.12 * q, ny - 0.05 * q, nx - 0.05 * q, ny + 0.03 * q, skin[1], 0.9), sh(nx, ny + 0.07 * q, nx, ny - 0.02 * q, skin[2], 0.7));
  if (v.down < 0.6) {
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.3, 0.6, v.down);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#24454c';
    ctx.lineWidth = 0.009 * q;
    ctx.beginPath();
    ctx.arc(nx + 0.03 * q, ny - 0.026 * q, 0.017 * q, 0.25, Math.PI - 0.25); // her eye is shut, she has time
    ctx.moveTo(nx + 0.092 * q, ny + 0.012 * q);
    ctx.quadraticCurveTo(nx + 0.05 * q, ny + 0.03 * q, nx + 0.012 * q, ny + 0.016 * q);
    ctx.stroke();
    ctx.restore();
  }
  // the shell
  const rim = shellOutline(v, x, size, lane, sink);
  form(ctx, rim, '#2f5a58', sh(x1, 0, mix(x1, x0, 0.6), 0, '#a9b57e', 0.6));
  ctx.save();
  ctx.beginPath();
  trace(ctx, rim);
  ctx.clip();
  for (const plate6 of PLATES) {
    const [u, w] = [0, 1].map((axis) => plate6.reduce((sum, p) => sum + p[axis], 0) / plate6.length);
    const [px, py, pz] = onShell(u, w);
    const normal = [px / SHELL.long ** 2, (py - SHELL.foot) / SHELL.high ** 2, pz / SHELL.wide ** 2];
    if (normal.reduce((sum, value, i) => sum + value * v.towards[i], 0) < 0.12) continue;
    const length = Math.hypot(...normal);
    const lightness = clamp((0.72 * normal[0] + 0.62 * normal[1] - 0.2 * normal[2]) / length);
    const outline = wrapped(plate6).map(([a, b]) => put(...onShell(a, b, 1.015)).slice(0, 2));
    const [cx, cy] = put(px, py, pz);
    form(ctx, outline, mixHex('#3f7a68', '#7ea87a', lightness), sh(cx + 0.14 * q, cy - 0.14 * q, cx - 0.06 * q, cy + 0.05 * q, '#f7e8a8', 0.35 + 0.6 * lightness), sh(cx - 0.14 * q, cy + 0.14 * q, cx, cy, '#24504f', 0.7));
  }
  ctx.restore();
  if (seven <= 0) return;
  const digit = (shift) => wrapped(SEVEN, 7).map(([u, w]) => put(...onShell(u, w, 1.03)).slice(0, 2)).map(([a, b]) => [a + shift * 0.012 * q, b + shift * 0.012 * q]);
  ctx.save();
  ctx.globalAlpha *= seven;
  form(ctx, digit(1), 'rgba(18,44,58,.7)');
  form(ctx, digit(0), CREAM[0], sh(x1 - 0.2 * q, 0, mix(x1, x0, 0.62), 0, '#fffdf0', 1));
  ctx.restore();
}

// ── the wall of rain ──
/** Edge of the rain at height y, its foot at x */
const rainEdge = (x, y, t) => x + 34 * Math.sin(y * 0.0088 + t * 0.9) + 20 * Math.sin(y * 0.021 - t * 1.4) + 190 * clamp((330 - y) / 330) ** 1.7;
const drops = () => soft('rain in the wall', 900, 1300, (c) => {
  const random = prng(18);
  c.lineCap = 'round';
  for (let i = 0; i < 420; i++) {
    const [x, y, long] = [random() * 1000 - 50, random() * 1300, mix(60, 220, random())];
    c.strokeStyle = rgba(random() < 0.7 ? '#7f93d6' : '#c8d6f6', mix(0.1, 0.42, random()));
    c.lineWidth = mix(1.4, 3.4, random());
    for (const dy of [-1300, 0]) {
      c.beginPath();
      c.moveTo(x, y + dy);
      c.lineTo(x - 0.2 * long, y + dy + long);
      c.stroke();
    }
  }
}, 2, 1);
/** The billows of the shelf cloud: height on screen, radius, how far inside the edge they sit. The higher, the larger */
const BILLOWS = memo('billows of the shelf', () => {
  const random = prng(29);
  return Array.from({ length: 40 }, (_, i) => {
    const depth = i / 39;
    const y = mix(-150, 400, random() ** 1.4);
    const high = clamp((470 - y) / 600);
    const r = mix(34, 190, high) * mix(0.6, 1, random()) * mix(0.8, 1.3, depth);
    return { y, r, inside: r * mix(0.3, 0.9, random()) + 300 * high * depth ** 1.4, shade: random(), late: 6 * random() };
  });
});
function rainWall(ctx, t, x, foot, flash = 0) {
  if (x < -260) return;
  const edge = Array.from({ length: 34 }, (_, i) => [rainEdge(x, i * 34 - 20, t), i * 34 - 20]);
  const body = [[-60, -40], ...edge, [-60, H + 40]];
  form(ctx, body, '#1a2560', sh(x + 200, 0, x - 380, 0, '#6f87d2', 0.8), sh(x - 1000, 0, x - 200, 0, '#141d56', 0.8), sh(0, -80, 0, 420, '#121b52', 0.8), flash > 0 ? orb(x - 330, 420, 620, '#aebcf4', 0.7 * flash) : null, (c) => {
    c.globalAlpha *= 0.8;
    for (let left = x - 860; left > -960; left -= 880) for (const k of [0, 1]) for (const dy of [-1300, 0]) c.drawImage(drops(), left - 40 * k - (((t * 1500 + 500 * k) % 1300) * 0.2), ((t * 1500 + 500 * k) % 1300) + dy, 900, 1300);
  });
  // the shelf of cloud above it: the outer billows are small and lie behind, the inner ones are large and lie in front
  for (const { y, r, inside, shade, late } of BILLOWS) {
    const cx = rainEdge(x, y, t) - inside + 6 * Math.sin(t * 0.7 + late);
    form(ctx, (c) => c.ellipse(cx, y, 1.16 * r, 0.86 * r, 0, 0, 7), mixHex('#222d72', '#36459a', shade), sh(cx + 1.1 * r, y - 0.7 * r, cx - 0.3 * r, y + 0.2 * r, '#c3cff4', 0.7), sh(cx - 0.6 * r, y + 1.1 * r, cx + 0.1 * r, y, '#141c58', 0.9));
  }
  for (let i = 0; i < 9; i++) { // spray where it hits the ground
    const u = (t * 1.3 + i * 0.37) % 1;
    halo(ctx, x - 60 - 90 * i + 40 * u, foot + 6, 60 + 60 * u, '#93a5dc', 0.32 * (1 - u), { grain: 0.8 });
  }
}

// ── the picture ──
const lin1 = (u) => u;
/** v = the camera, seven 0..1 = the number on the shell, rain = x of the foot of the rain while it still comes in */
function sceneCoast(ctx, t, s, v = eye(lens(t, s)), seven = 1, rain = null) {
  const m = when(s);
  const sunk = q4(lin(m.sink, m.inside, t));
  const night = 1 - sunk; // outside of the strip it is still dark
  const wind = night;
  ground(ctx, t, v);
  palmShadows(ctx, t, v, wind);
  const { blankets, bounce, hatch } = boot(t, s);
  const order = PALMS.map(([, z], i) => ({ z, draw: () => palm(ctx, t, v, i, wind) }));
  const swapped = lin(m.swap, m.swap + 0.42, t);
  const carX = driven(Math.min(t, m.swap), s);
  order.push({ z: 13, draw: () => house(ctx, t, v, { glow: night, open: 1 }) });
  if (t > m.sink && swapped < 1) {
    order.push({ z: LANE - 0.8, draw: () => {
      const picture = (c) => car(c, t, v, carX, { aboard: lin(m.shut - 0.42, m.shut + 0.12, t), blankets, bounce: bounce + 0.012 * Math.sin(t * 17) * lin(0.4, 2, carX), hatch, roll: carX, kids: wavingKids(t) });
      if (swapped <= 0) picture(ctx);
      else turning(ctx, t, s, v, swapped, picture);
    } });
    if (t < m.shut + 0.7) order.push({ z: t > m.shut + 0.2 ? LANE + 1 : LANE - 0.81, draw: () => packing(ctx, t, s, v) });
    // the children run from the door round the back of the car
    [0, 1].forEach((i) => {
      const u = lin(m.inside - 0.55 + 0.42 * i, m.shut - 0.5 + 0.12 * i, t);
      if (u >= 1) return;
      const way = 12.6 * u;
      const [x, z] = [kf(u, [[0, -8.9], [0.5, -5.6, lin1], [1, -0.7, lin1]]), kf(u, [[0, 12.2], [0.45, 3.6, lin1], [0.75, 0.75, lin1], [1, 0.6, lin1]])];
      order.push({ z, draw: () => {
        const [px, py, q] = v.put(x, 0, z);
        child(ctx, t, px, py, (1.18 + 0.16 * i) * q, i, way);
      } });
    });
  }
  order.sort((a, b) => b.z - a.z).forEach(({ draw }) => draw());
  if (swapped >= 1) turtle(ctx, t, v, standing(t, s), gait(t, s, v, seven));
  if (night > 0) stripOfDay(ctx, t, s, v, sunk);
  const wall = rain ?? wallFoot(t, s, sunk);
  if (t < m.above && wall > -300) rainWall(ctx, t, wall - 700 * s2(lin(m.rise, m.above, t)), v.put(0, 0, 8)[1], s2(lin(-0.1, 0.12, t - s.w('gain'))) * Math.max(0, ring(t - s.w('gain') + 0.1, 1.2, 5)));
}
/** x of the foot of the rain on screen: it creeps up to the house, the day pushes it back */
function wallFoot(t, s, sunk) {
  const creeping = mix(640, 900, s2(lin(s.a - 0.4, s.w('one') - 0.1, t)));
  const pushed = mix(creeping, 560, bk(lin(s.w('one') - 0.02, s.w('one') + 0.5, t), 1.2));
  return mix(t < s.w('one') - 0.02 ? creeping : pushed, 96, sunk);
}
/** Night everywhere but in the strip. It comes down from above like a sheet of glass */
function stripOfDay(ctx, t, s, v, sunk) {
  const down = lin(s.w('one') - 0.3, s.w('one') + 0.16, t);
  const foot = v.put(0, 0, 8)[1];
  const reach = down < 1 ? mix(-40, foot + 30, c3i(down)) : H + 40;
  const [left, right] = [mix(612, -300, sunk), mix(1118, W + 400, sunk)];
  const dark = my.sheet(2, (c) => {
    c.fillStyle = '#4d60ae';
    c.fillRect(0, 0, W, H);
    const sky = c.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, 'rgba(8,13,54,.55)');
    sky.addColorStop(0.6, 'rgba(70,88,168,.1)');
    sky.addColorStop(1, 'rgba(8,13,54,.5)');
    c.fillStyle = sky;
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = '#000';
    if (down > 0) c.fillRect(left, -40, right - left, reach + 40);
  });
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(dark, 0, 0);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha *= 0.16 * (1 - sunk);
  ctx.drawImage(dark, 0, 0);
  ctx.restore();
  const lamp = 1 - lin(0, 0.5, sunk);
  if (lamp > 0) lampLight(ctx, v, down > 0 ? right : 0, lamp);
  if (down <= 0) return;
  // the words stand in the sky of that day, dark on the bright morning
  const zoom = v.k / FAR.k;
  const [mx, my0] = [(612 + 1118) / 2, 400];
  const [dx, dy] = v.put(...DOOR);
  scaled(ctx, dx + (mx - FAR.px[0]) * zoom, dy + (my0 - FAR.px[1]) * zoom, zoom, (c) => {
    c.beginPath();
    c.rect(612 - mx, -900, 1118 - 612, 900 + (reach - my0));
    if (sunk <= 0) c.clip();
    if (sunk < 1) halo(c, 0, -40, 520, '#ffe7b0', 0.9 * (1 - sunk), { grain: 0.3, op: 'source-over' });
    const drop = -(1 - c3i(down)) * 500;
    type(c, '+1', -6, 40 + drop, { size: 350, align: 'center', color: '#1b2c74' });
    const day = lin(s.w('day') - 0.1, s.w('day') + 0.24, t);
    if (day > 0) type(c, 'DAY', 8, 178 + 30 * (1 - bk(day, 1.5)), { size: 122, font: 'sans', weight: 700, sp: 16, align: 'center', color: '#1b2c74', a: clamp(2 * day) });
  });
  for (const x of [left, right]) { // its edges shine into the dark
    halo(ctx, x, reach / 2, 250, '#ffe9b4', 0.42 * s2(lin(0.05, 0.75, down)) * (1 - sunk), { flat: 3.2, grain: 0.35 });
    form(ctx, [[x - 4, -40], [x + 4, -40], [x + 4, reach], [x - 4, reach]], rgba('#fff8e0', 0.95));
  }
  if (down < 1) form(ctx, [[left, reach - 8], [right, reach - 8], [right, reach + 3], [left, reach + 3]], '#fff8e0');
}
/** Metres the turtle has walked, and where she stands once the car is gone */
const strolled = (t, s) => 0.16 * Math.min(t - when(s).swap, when(s).stop - when(s).swap);
const standing = (t, s) => driven(when(s).swap, s) + 0.55 + strolled(t, s);
/** How she moves: she walks, sits down and looks up */
const gait = (t, s, v, seven = 1) => ({
  walk: strolled(t, s), sit: s2(lin(when(s).stop, when(s).stop + 0.45, t)), look: s2(lin(when(s).stop + 0.35, when(s).stop + 0.9, t)), seven: seven * s2(lin(0.75, 0.35, v.above)),
});
/** The small car on the empty road becomes a turtle: she has the same place, the same green and all the time in the world. carPicture(c) paints the car while it is still there */
function turning(ctx, t, s, v, u, carPicture) {
  const place = standing(t, s) - 0.55 * (1 - s2(u));
  const size = mix(4.3, 1, s2(u));
  const lane = mix(LANE, 0, s2(u)); // from her side of the road to the middle of it
  const state = { ...gait(t, s, v), size, lane };
  const from = even(carOutline(v, place, mix(1, 0.25, s2(u)), lane).filter((_, i) => i % 2 === 0), 120, 0.4);
  const to = even(shellOutline(v, place, size, lane).filter((_, i) => i % 2 === 0), 120, 0.4);
  const shape = morph(from, to, s2(u));
  const picture = my.sheet(1, (c) => turtle(c, t, v, place, state));
  const [cx, cy, q] = v.put(place, 0.3, lane);
  ctx.save();
  ctx.globalAlpha *= lin(0.3, 0.8, u);
  ctx.drawImage(picture, 0, 0);
  ctx.restore();
  if (u < 0.8) {
    ctx.save();
    ctx.globalAlpha *= s2(lin(0, 0.3, u)) * (1 - lin(0.45, 0.8, u)); // it grows out of the car, not over it
    form(ctx, shape, mixHex(PAINT.base, '#4f8a72', u), sh(cx + 2.2 * q, cy - q, cx - 0.6 * q, cy + 0.3 * q, PAINT.lit, 0.8), sh(cx - 2.4 * q, cy + q, cx, cy, PAINT.dark, 0.6));
    ctx.restore();
  }
  if (u < 0.45) {
    const last = my.sheet(3, carPicture);
    ctx.save();
    ctx.globalAlpha *= 1 - lin(0.05, 0.45, u);
    ctx.drawImage(last, 0, 0);
    ctx.restore();
  }
}

/** 3.14 → 3.15: we dive at the rim of the storm, its rain rolls over the whole picture and draws back to the left. Where the map was stands a small house now */
export const rimToWall = (next) => ({
  k: 'fn',
  lead: 0.5,
  dur: 1.3,
  fn(ctx, u, before, after, t, s) {
    const all = W + 520; // so far to the right the rain covers everything, with every wave of its edge
    if (u < 0.46) {
      intoTheRim(ctx, lin(0, 0.62, u) ** 1.3, t, s, [820, 620]);
      rainWall(ctx, t, mix(-300, all, lin(0.04, 0.46, u) ** 1.25), 820);
      return;
    }
    const v = eye(lens(t, next));
    sceneCoast(ctx, t, next, v, 1, mix(all, wallFoot(t, next, 0), s2(lin(0.46, 1, u))));
  },
});

/**
 * Dives into the pattern of her shell, u 0..1. Returns where a spot of it lies on screen: (along −1 tail … 1 head, across −1 our rim … 0 the spine … 1) => [x, y].
 * Around the middle of the picture the furrows between the plates are 60 px wide at the end.
 * ctx = null only tells where the spots lie. Never pass a spare canvas instead: nobody shows it, so it keeps every stroke of every frame, gigabytes of them
 */
export function intoTheShell(ctx, u, t, s) {
  const x = standing(t, s);
  const [px, py, pz] = onShell(-0.2, -0.3);
  const spot = [x + px, py - 0.075, pz];
  const v = eye(between(seenFrom(lens(t, s), spot), { at: spot, px: [900, 520], k: 3400, d: 1, pitch: 0.95 }, u));
  if (ctx) sceneCoast(ctx, t, s, v, 1 - lin(0.1, 0.6, u));
  const put = turtlePut(v, x, 1, 0, 0.075);
  return (along, across) => put(...onShell(along, across)).slice(0, 2);
}

export const coastShots = (out) => [{ id: '3.15', draw: sceneCoast, out }];
