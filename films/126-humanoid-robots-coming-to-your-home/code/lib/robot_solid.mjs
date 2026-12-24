// Bodies in space, drawn flat. The giant turns, bends and reaches, and still every part of him is one calm shape without an outline.
// The idea is the one of the kit's slices.mjs, one step further: a part is convex and made of rings and balls, and the outline we see from anywhere is the hull round their pictures.
// Space: x to the right of the picture, y down, z towards us. Units: 1000 = his height, feet at y = 0.
import { clamp, mix, unit } from '../../../../bausatz/index.mjs';

export const RAD = Math.PI / 180;

// ── vectors ──
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a) => {
  const length = Math.hypot(...a) || 1;
  return a.map((value) => value / length);
};
export const mix3 = (a, b, share) => a.map((value, i) => mix(value, b[i], share));
/** The part of a that stands square to the unit vector b */
export const across = (a, b) => add(a, b, -dot(a, b));
/** From a to b on an arc round the origin, as a hand swings round its shoulder. share may leave 0..1. */
export function swing3(a, b, share) {
  const [one, two] = [norm(a), norm(b)];
  const angle = Math.acos(clamp(dot(one, two), -0.9999, 0.9999));
  if (angle < 0.02) return mix3(a, b, share);
  const length = mix(Math.hypot(...a), Math.hypot(...b), share);
  return add(one.map((value) => value * Math.sin((1 - share) * angle)), two, Math.sin(share * angle)).map((value) => (value * length) / Math.sin(angle));
}

// ── places ──
/**
 * A place in space with its own axes: at(x, y, z) → point, way(x, y, z) → direction.
 * in(origin, { yaw, bow, roll }) is a place inside this one: yaw turns its front to the right, bow tips its top to the front, roll tips it to the right. Radians.
 */
export function place(origin = [0, 0, 0], axes = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) {
  const way = (x, y, z) => add(add(axes[0].map((value) => value * x), axes[1], y), axes[2], z);
  const at = (x, y, z) => add(origin, way(x, y, z));
  return {
    origin, axes, way, at,
    in(inner, { yaw = 0, bow = 0, roll = 0 } = {}) {
      const [cy, sy, cb, sb, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(bow), Math.sin(bow), Math.cos(roll), Math.sin(roll)];
      const turned = place(at(...inner), [way(cy, 0, -sy), way(0, 1, 0), way(sy, 0, cy)]);
      const bowed = [turned.way(1, 0, 0), turned.way(0, cb, -sb), turned.way(0, sb, cb)];
      const mixed = (k, l) => add(bowed[0].map((value) => value * k), bowed[1], l);
      return place(turned.origin, [mixed(cr, sr), mixed(-sr, cr), bowed[2]]);
    },
  };
}

/**
 * How we see space: see([x, y, z]) → [x, y, size, nearness] in units of the picture.
 * eye = height of our eyes over the floor, far = our distance. What lies above our eyes is seen from below, what comes towards us grows.
 * pitch = how far we look up, in radians. Then upright lines run together towards the top.
 * see.back(x, y, z) → the point in space that lies at (x, y) in the picture, for pitch 0 · see.faces(point, direction) → 1 = the direction points straight at our eyes, −1 = away from them
 */
export function lens({ eye = 430, far = 3400, pitch = 0 } = {}) {
  const [cos, sin] = [Math.cos(pitch), Math.sin(pitch)];
  const see = ([x, y, z]) => {
    const [up, near] = [-(y + eye), z - far];
    const depth = Math.max(40, up * sin - near * cos);
    const size = far / depth;
    return [x * size, -eye - (up * cos + near * sin) * size, size, z];
  };
  see.back = (x, y, z) => {
    const size = far / (far - z);
    return [x / size, (y + eye) / size - eye, z];
  };
  see.faces = (point, direction) => dot(direction, norm(add([0, -eye, far], point, -1)));
  return see;
}

// ── outlines ──
/** The convex outline round a cloud of points */
export function hull(cloud) {
  const points = [...cloud].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => {
    const chain = [];
    for (const p of list) {
      while (chain.length > 1) {
        const [a, b] = [chain.at(-2), chain.at(-1)];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        chain.pop();
      }
      chain.push(p);
    }
    chain.pop();
    return chain;
  };
  return [...half(points), ...half(points.reverse())];
}

const TURN = 2 * Math.PI;
/** Large in the picture a body needs more rings, or its outline gets corners */
const large = () => unit() > 1.3;
const fineness = (radius) => clamp(Math.ceil(3.4 * Math.sqrt(radius * unit())), 10, 72);
const bend = (value, power) => Math.sign(value) * Math.abs(value) ** power;
/** The picture of one ring [centre, u, v, power], u and v = its two radii, power above 2 = more like a rounded box. Or of one ball [centre, radius]. */
function pictureOf(see, [centre, u, v, power = 2]) {
  if (typeof u === 'number') {
    const [x, y, size] = see(centre);
    const count = fineness(u * size);
    return Array.from({ length: count }, (_, i) => [x + u * size * Math.cos((i / count) * TURN), y + u * size * Math.sin((i / count) * TURN)]);
  }
  const count = fineness(Math.max(Math.hypot(...u), Math.hypot(...v)));
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * TURN;
    return see(add(add(centre, u, bend(Math.cos(angle), 2 / power)), v, bend(Math.sin(angle), 2 / power)));
  });
}
/** Cuts the corners of an outline. Points closer than a few pixels go first: a clip on thousands of points gets lost. */
export function soften(line, rounds = unit() > 1.2 ? 2 : 1) {
  const step = 5 / unit();
  let last = line.at(-1);
  let ring = large() ? line.filter((point) => {
    if (Math.hypot(point[0] - last[0], point[1] - last[1]) < step) return false;
    last = point;
    return true;
  }) : line;
  for (let round = 0; round < rounds; round++) {
    ring = ring.flatMap(([x, y], i) => {
      const [u, v] = ring[(i + 1) % ring.length];
      return [[0.75 * x + 0.25 * u, 0.75 * y + 0.25 * v], [0.25 * x + 0.75 * u, 0.25 * y + 0.75 * v]];
    });
  }
  return ring;
}
/** The outline of a convex part made of rings and balls */
export const outlineOf = (see, solids) => soften(hull(solids.flatMap((solid) => pictureOf(see, solid))));

/** Smooth rows between a few given ones: rows of numbers, the first number runs upwards or downwards */
export function smooth(rows, steps = 4) {
  const row = (i) => rows[clamp(i, 0, rows.length - 1)];
  const middle = rows.slice(1).flatMap((_, i) => Array.from({ length: steps }, (__, k) => {
    const u = k / steps;
    const [a, b, c, d] = [row(i - 1), row(i), row(i + 1), row(i + 2)];
    return b.map((value, j) => 0.5 * (2 * value + (c[j] - a[j]) * u + (2 * a[j] - 5 * value + 4 * c[j] - d[j]) * u ** 2 + (3 * value - a[j] - 3 * c[j] + d[j]) * u ** 3));
  }));
  return [...middle, rows.at(-1)];
}
/** The row of a list at any first number */
export function rowAt(rows, position) {
  if (position >= rows.at(-1)[0]) return rows.at(-1);
  const next = Math.max(1, rows.findIndex(([value]) => value > position));
  const [before, after] = [rows[next - 1], rows[next]];
  const share = clamp((position - before[0]) / (after[0] - before[0] || 1));
  return before.map((value, i) => mix(value, after[i], share));
}

/** The rings of a tube from a towards b. radii = [[units from a, radius], …], soft = [start, end] how round its two ends are, in units */
export function tube(a, b, radii, [start = 0, end = 0] = []) {
  const axis = norm(add(b, a, -1));
  const u = norm(cross(axis, Math.abs(axis[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]));
  const v = cross(axis, u);
  const quarter = large() ? [2, 8, 16, 24, 33, 42, 52, 63, 76, 90] : [4, 20, 38, 60, 90];
  const cap = ([along, radius], round, way) => (round ? quarter : [90]).map((degrees) => [along + way * round * (1 - Math.cos(degrees * RAD)), radius - round * (1 - Math.sin(degrees * RAD))]);
  const middle = radii.length > 2 ? smooth(radii, large() ? 8 : 3).slice(1, -1).filter(([along]) => along > radii[0][0] + start && along < radii.at(-1)[0] - end) : [];
  return [...cap(radii[0], start, 1), ...middle, ...cap(radii.at(-1), end, -1)].map(([along, radius]) => [add(a, axis, along), u.map((value) => value * radius), v.map((value) => value * radius)]);
}

/** The rings of an upright body inside a place. rows = [[y, half width, middle z, half depth, power], …] like the kit's slices */
export const stack = (where, rows) => (large() ? smooth(rows, 4) : rows).map(([y, wide, middle, deep, power]) => [where.at(0, y, middle), where.way(wide, 0, 0), where.way(0, 0, deep), power]);

/**
 * What lies on the skin of an upright body: on(centre, degrees, y, lifted) → its place in the picture. centre = the middle of the drawing in degrees round the body from its front,
 * degrees = beside that middle. What has gone out of sight stays on the edge. sees(centre, half) says whether anything of a drawing `half` degrees wide to each side is still to be seen.
 */
export function skinOf(see, where, rows) {
  const front = Math.atan2(where.axes[0][2], where.axes[2][2]) / RAD; // where on the body we look
  const beside = (centre) => ((((centre - front + 180) % 360) + 360) % 360) - 180;
  const point = (centre, degrees, y, lifted = 0) => {
    const [, wide, middle, deep] = rowAt(rows, y);
    const round = (front + clamp(beside(centre) + degrees, -90, 90)) * RAD;
    return where.at((wide + lifted) * Math.sin(round), y, middle + (deep + lifted) * Math.cos(round));
  };
  return { point, on: (...spot) => see(point(...spot)), sees: (centre, half) => Math.abs(beside(centre)) < 90 + half, beside };
}

// ── joints ──
/**
 * An arm or a leg in space: from a towards b with two bones. The bones keep their length: what is out of reach stays out of reach, and just before the limb is straight it slows down.
 * hint = direction in which the elbow or the knee points, soft = 1 for a foot that has to stay where it stands. Returns [joint, end].
 */
export function reach(a, b, first, second, hint, soft = 0.94) {
  const way = add(b, a, -1);
  const [whole, wanted] = [first + second, Math.hypot(...way)];
  const from = soft * whole;
  const rest = 0.99 * whole - from;
  const eased = wanted < from || rest <= 0 ? wanted : from + rest * (1 - Math.exp((from - wanted) / rest));
  const distance = clamp(eased, Math.abs(first - second) + 1, whole - 0.01);
  const direction = norm(way);
  const along = (first ** 2 + distance ** 2 - second ** 2) / (2 * distance);
  return [add(add(a, direction, along), norm(across(hint, direction)), Math.sqrt(Math.max(0, first ** 2 - along ** 2))), add(a, direction, distance)];
}
