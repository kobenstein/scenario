// The twenty-sided die that is a virus (2.01 to 2.06): twenty real faces in space, twelve corners with a spike on each, numbers on the faces.
//   die(ctx, x, y, r, { turn: roll([1, 0], 0.4), up: 55, spikes: 1, kind: 'gold' })
// World axes as in eye(): X right, Y up, Z towards us. With turn: ONE it lies on a face and shows the 20 on top.
import { art, clamp, form, halo, limb, mixHex, sh, type } from '../../../../bausatz/index.mjs';
import { GOLD } from './look.mjs';

// ── turning in space, 3 × 3 in rows ──
export const ONE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export const times = (a, b) => a.map((row) => [0, 1, 2].map((k) => row[0] * b[0][k] + row[1] * b[1][k] + row[2] * b[2][k]));
const put = (m, [x, y, z]) => m.map((row) => row[0] * x + row[1] * y + row[2] * z);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unitOf = (a) => a.map((v) => v / Math.hypot(...a));
/** Turn by `angle` (radians) round any axis */
export function turn(axis, angle) {
  const [x, y, z] = unitOf(axis);
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const v = 1 - c;
  return [[c + x * x * v, x * y * v - z * s, x * z * v + y * s], [y * x * v + z * s, c + y * y * v, y * z * v - x * s], [z * x * v - y * s, z * y * v + x * s, c + z * z * v]];
}
/** The turn of something that has rolled over the floor in the direction [X, Z] by `angle` */
export const roll = ([dx, dz], angle) => turn([dz, 0, -dx], angle);

// ── the body: lying on a face, the opposite one on top with a corner pointing away from us ──
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW = [[0, 1, PHI], [0, 1, -PHI], [0, -1, PHI], [0, -1, -PHI]].flatMap(([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]]).map(unitOf);
const EDGE = Math.min(...RAW.slice(1).map((v) => Math.hypot(v[0] - RAW[0][0], v[1] - RAW[0][1], v[2] - RAW[0][2])));
const near = (a, b) => Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - EDGE) < 0.01;
const middleOf = (points) => [0, 1, 2].map((k) => points.reduce((sum, p) => sum + p[k], 0) / points.length);
const TRIPLES = [];
for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) if (near(RAW[a], RAW[b]) && near(RAW[b], RAW[c]) && near(RAW[a], RAW[c])) TRIPLES.push([a, b, c]);
const [UP, AWAY] = (() => {
  const top = TRIPLES[0].map((i) => RAW[i]);
  const up = unitOf(middleOf(top));
  const flat = top[0].map((v, k) => v - dot(top[0], up) * up[k]);
  return [up, unitOf(flat)];
})();
const RIGHT = cross(AWAY, UP);
export const CORNERS = RAW.map((v) => [dot(v, RIGHT), dot(v, UP), -dot(v, AWAY)]);
export const EDGES = CORNERS.flatMap((a, i) => CORNERS.flatMap((b, j) => (j > i && near(a, b) ? [[i, j]] : [])));
/** Height of the middle above the floor when it lies still, in radii */
export const LIES = -Math.min(...CORNERS.map(([, y]) => y));

/** Faces: corners, normal, middle, and the way its number stands. Opposite faces add up to 21 as on a real die */
const FACES = (() => {
  const all = TRIPLES.map((corners) => {
    const middle = middleOf(corners.map((i) => CORNERS[i]));
    return { corners, middle, normal: unitOf(middle) };
  });
  const [first, ...rest] = [...all].sort((a, b) => b.normal[1] - a.normal[1]);
  first.number = 20;
  let next = 2;
  for (const face of rest) {
    const across = all.find((other) => other.number && dot(other.normal, face.normal) < -0.99);
    if (across) face.number = 21 - across.number;
    else {
      face.number = [20, 14, 2, 8, 12, 17, 5, 15, 11, 18, 4][next - 1] ?? next;
      next += 1;
    }
  }
  for (const face of all) {
    const up = unitOf(CORNERS[face.corners[0]].map((v, k) => v - face.middle[k]));
    const flip = face === first ? 1 : [1, 0.5, -0.5][face.number % 3];
    const side = cross(up, face.normal);
    face.up = flip === 1 ? up : unitOf(up.map((v, k) => v * -0.5 + side[k] * Math.sqrt(0.75) * Math.sign(flip)));
    face.side = cross(face.up, face.normal);
  }
  return all;
})();

/** Colours: [shadow, body, lit, brightest], number, spike [shadow, body, lit] */
export const KINDS = {
  ivory: { body: ['#4a4a5c', '#b9ab93', '#f0e2c2', '#fff8e4'], number: '#123b38', spike: ['#4d4a55', '#cdbb97', '#fff2d2'] },
  gold: { body: ['#5a3513', '#c78a26', '#f7c948', GOLD.light], number: '#5a3513', spike: ['#6b4015', '#e0a02f', GOLD.core] },
  grey: { body: ['#1b2a30', '#475a60', '#7d8f92', '#a5b3b2'], number: '#22333a', spike: ['#223238', '#55686d', '#94a5a6'] },
};
const LAMP = unitOf([-0.55, 0.75, 0.38]);

/**
 * x, y = its middle on the screen, r = px from the middle to a corner
 * turn = how it has turned (matrix), up = degrees the lens stands above the floor, spikes 0..1 = how far they are out, numbers 0..1, lamp = direction to the light in the world, dark 0..1 = how deep it lies in the shade
 */
export function die(ctx, x, y, r, { turn: way = ONE, up = 50, spikes = 0, kind = 'ivory', numbers = 1, lamp = LAMP, dark = 0, simple = false } = {}) {
  const { body, number, spike } = KINDS[kind];
  const [cos, sin] = [Math.cos((up * Math.PI) / 180), Math.sin((up * Math.PI) / 180)];
  const lens = [[1, 0, 0], [0, cos, -sin], [0, sin, cos]];
  const view = times(lens, way);
  const light = put(lens, lamp);
  const lies = (p, size = r) => { const [a, b] = p; return [x + a * size, y - b * size]; };
  const corners = CORNERS.map((v) => put(view, v));
  const shadeOf = (level) => {
    const v = clamp(level * (1 - 0.75 * dark));
    return v < 0.4 ? mixHex(body[0], body[1], v / 0.4) : mixHex(body[1], body[2], (v - 0.4) / 0.6);
  };
  const thorn = (corner) => {
    if (spikes <= 0.02) return;
    const [a, b, z] = corner;
    const long = 0.94 + 0.36 * spikes;
    const tip = lies([a * long, b * long]);
    const foot = lies([a * 0.92, b * 0.92]);
    const [base, mid, lit] = [mixHex(spike[0], body[0], dark), mixHex(spike[1], body[0], 0.6 * dark), mixHex(spike[2], body[1], 0.7 * dark)];
    form(ctx, limb([foot, [(foot[0] + tip[0]) / 2, (foot[1] + tip[1]) / 2], tip], [0.075 * r, 0.045 * r, 0.05 * r], 12), mixHex(mid, base, z < 0 ? 0.5 : 0.15));
    const knob = 0.115 * r * (0.4 + 0.6 * spikes);
    form(ctx, (c) => c.arc(...tip, knob, 0, 7), mixHex(mid, base, z < 0 ? 0.45 : 0),
      sh(tip[0] + light[0] * knob * 1.1, tip[1] - light[1] * knob * 1.1, tip[0] - light[0] * knob * 0.3, tip[1] + light[1] * knob * 0.3, lit, z < 0 ? 0.4 : 0.95));
  };
  corners.filter((c) => c[2] < 0.12).forEach(thorn);
  for (const face of FACES) {
    const normal = put(view, face.normal);
    if (normal[2] < 0.01) continue;
    const three = face.corners.map((i) => lies(corners[i]));
    const level = 0.16 + 0.8 * Math.max(0, dot(normal, light));
    const base = shadeOf(level);
    // the light falls off across every face: from the corner nearest the lamp to the edge opposite
    const [first, , last] = [...three].sort((a, b) => (b[0] * light[0] - b[1] * light[1]) - (a[0] * light[0] - a[1] * light[1]));
    form(ctx, three, base, ...(simple ? [] : [
      sh(...first, first[0] + (last[0] - first[0]) * 0.8, first[1] + (last[1] - first[1]) * 0.8, mixHex(base, level > 0.55 ? body[3] : body[2], 0.75), 0.75 * (1 - 0.7 * dark)),
      sh(...last, last[0] + (first[0] - last[0]) * 0.55, last[1] + (first[1] - last[1]) * 0.55, body[0], 0.5 * (1 - level * 0.7)),
    ]));
    ctx.save(); // worn edges catch the light
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1, 0.014 * r);
    ctx.strokeStyle = mixHex(base, body[3], 0.35 * (1 - dark));
    ctx.beginPath();
    three.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    if (numbers > 0 && !simple && normal[2] > 0.12) {
      const [across, height] = [put(view, face.side), put(view, face.up)];
      const [mx, my] = lies(put(view, face.middle));
      const text = String(face.number) + (face.number === 6 || face.number === 9 ? '.' : '');
      ctx.save();
      ctx.transform(across[0], -across[1], -height[0], height[1], mx, my);
      type(ctx, text, 0, 0.15 * r, { size: (face.number === 20 ? 0.5 : 0.4) * r, align: 'center', color: mixHex(number, base, face.number === 20 ? 0 : 0.35), a: numbers * clamp((normal[2] - 0.12) * 6), sp: -0.01 * r });
      ctx.restore();
    }
  }
  corners.filter((c) => c[2] >= 0.12).sort((a, b) => a[2] - b[2]).forEach(thorn);
}

/** How high the middle of a turned die lies above the floor, in radii */
export const height = (way) => -Math.min(...CORNERS.map((v) => put(way, v)[1]));

/** Its shadow on the floor as an outline in world units: middle [X, Y, Z], radius, lamp = direction to the light. Give the points to see() of the camera */
export function shadowOf([X, Y, Z], r, { turn: way = ONE, spikes = 0, lamp = LAMP } = {}) {
  return CORNERS.map((v) => {
    const [a, b, c] = put(way, v).map((value) => value * r * (1 + 0.32 * spikes));
    const drop = (Y + b) / lamp[1];
    return [X + a - lamp[0] * drop, 0, Z + c - lamp[2] * drop];
  });
}

/** One of eight dull dice with its shadow, for the hundreds on the felt: 150 × 150 units, r = 50, middle in the middle */
export const dullDie = (i) => art(`2a dull die ${i % 8}`, 170, 150, (c) => {
  halo(c, 92, 100, 62, '#03110f', 0.75, { op: 'source-over', flat: 0.55, grain: 0.2 });
  const way = times(turn([0, 1, 0], i * 0.9), i % 3 ? turn([1, 0.3, 0.2], (i % 5) * 0.7) : ONE);
  die(c, 75, 75, 50, { turn: way, up: 52, kind: 'grey', numbers: 0, spikes: 1, dark: 0.25 });
}, 1.6);
