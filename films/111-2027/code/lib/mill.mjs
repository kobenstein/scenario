// The mill: a water wheel as high as a barn, and the wheel is the machine. Water runs over it, and what comes out of the wall is golden flour that runs into sacks.
// Drawn by station 1 for row 1.01 (with the man who lives off it), also used in row 3.49 (nobody there, the sacks fill themselves and stand to the horizon).
//
// The quick way, without a camera of your own:
//   const see = millView({ x: 640, y: 430, r: 410 });                   // hub on the screen, radius of the wheel in px, more in the comment above it
//   mill(ctx, { see, t, turn: spin(t), water: 1, flour: 1 });           // wheel, flume with water, wall with the chute, ground. Only the sky is yours
//   sackField(ctx, see, { full: (i, row) => 1 });                       // sacks in rows up to the horizon
//   sack(ctx, x, y, 240, { full: 0.6, open: 1 });                       // one sack anywhere on the screen
// Any camera from eye.mjs works as well: then leave millView out. Metres: x along the wall to the right, y up, z away from us. The hub is at HUB, the ground at y = 0.
//
// Tried out for row 3.49, nobody there, water out of a watering can, sacks to the horizon (at noon change only the sky; the clock t must be in seconds):
//   const see = eye({ at: [8.6, 5.2, -17], yaw: -0.16, pitch: -0.12, f: 1150, cy: 430 });
//   const field = (behind) => sackField(ctx, see, { from: [-26, -10.5], rows: 70, across: 60, gap: 1.3, step: 1.55,
//     full: (i, row) => clamp((t - start) * 1.2 - row * 0.05 - (i % 5) * 0.12),                                  // they fill from the front to the horizon
//     skip: (i, row, [x, z]) => (behind ? z < 2.6 : z > -2.6) || (x < 6.5 && z > -4 && z < 2.6) });
//   mill(ctx, { see, t, turn, source: [1.4, 10.4, -0.2], house: false, between: () => field(true) });          // source = where the spout of the can is
//   field(false);
import {
  art, blob, circlePts, clamp, form, H, halo, limb, lin, memo, mix, mixHex, orb, P, prng, rgba, scaled, sh, trace, type, W,
} from '../../../../bausatz/index.mjs';
import { lookAt, outline, outOfPicture } from './eye.mjs';
import { turbineInto } from './machine.mjs';
import { onFace } from './solid.mjs';

const TURN = 2 * Math.PI;
export const HUB = [0, 3.8, 0];
/** Radius of the wheel to the tips of its paddles, radius of the machine inside it, half its width */
export const WHEEL = { r: 4.35, machine: 3.36, ring: 3.92, half: 1.05, paddles: 18 };
/** Bed of the flume that brings the water, and where it ends */
const FLUME = { bed: 8.5, from: -15, to: -0.95, half: 0.95 };
const WALL_AT = 2.1; // the wall stands behind the wheel
/** Where the flour comes out of the wall, and where it leaves the chute. A sack belongs under its end. */
export const CHUTE = { from: [8.7, 4.3, WALL_AT], to: [8.7, 2.35, -2.7], half: 0.36 };
const RACE = -0.35; // height of the water that runs away under the wheel

const WOOD = { base: '#774553', lit: '#ffbd86', dark: '#2a1540', cool: '#8b8bea' };
const WATER = { base: '#5f8fe6', lit: '#d9f6ff', dark: '#2c3f9e', foam: '#eefbff' };
const FLOUR = { base: P.g2, lit: P.g0, dark: '#c77b2e' };

/**
 * A camera for the mill: hub at (x, y) on the screen, r = radius of the wheel in px, yaw < 0 = we stand to the right of it, so the wall with the chute comes nearer
 * low = height of our eyes in metres, far = distance in radii of the wheel: the smaller, the stronger the perspective
 */
export function millView({ x = 640, y = 430, r = 410, yaw = -0.74, low = 0.95, far = 3.4 } = {}) {
  const away = far * WHEEL.r;
  const at = [HUB[0] - away * Math.sin(yaw), low, HUB[2] - away * Math.cos(yaw)];
  const middle = Math.hypot(away, HUB[1] - low);
  return lookAt(at, HUB, { f: (r / WHEEL.r) * middle, cx: x, cy: y, near: 0.1 });
}

const mid = ([ax, ay], [bx, by], share = 0.5) => [mix(ax, bx, share), mix(ay, by, share)];
const seen = (points) => points.every((point) => point[3] > 0.15);
/** A flat piece in the world. Steps may be functions that get its corners on the screen */
function quad(ctx, see, points, colour, ...steps) {
  const screen = points.map(see);
  if (seen(screen)) form(ctx, screen, colour, ...steps.map((step) => (typeof step === 'function' && step.length === 1 && step.corners ? step(screen) : step)));
  return screen;
}
/** A flat piece of the world that may reach past us: it is cut off in front of the lens */
function cut(see, points, near = 0.7) {
  const rest = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const [da, db] = [see(a)[3], see(b)[3]];
    if (da >= near) rest.push(a);
    if (da >= near !== db >= near) rest.push(a.map((value, axis) => mix(value, b[axis], (near - da) / (db - da))));
  });
  return rest.map((point) => see(point));
}
/** Shading that runs from one edge of a piece to the other: a, b = numbers of the corners */
const across = ([a0, a1], [b0, b1], colour, alpha = 0.85, reach = 1) => Object.assign((q) => {
  const [from, to] = [mid(q[a0], q[a1]), mid(q[b0], q[b1])];
  return sh(...from, mix(from[0], to[0], reach), mix(from[1], to[1], reach), colour, alpha);
}, { corners: true });
/** A beam between two points of the world, `thick` metres wide */
function beam(ctx, see, from, to, thick, colour = WOOD.base, lit = WOOD.lit, dark = WOOD.dark, power = 0.75) {
  const [a, b] = [see(from), see(to)];
  if (!seen([a, b])) return;
  const [ra, rb] = [(thick * a[2]) / 2, (thick * b[2]) / 2];
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const side = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long];
  const way = side[0] > 0 || (Math.abs(side[0]) < 0.2 && side[1] > 0) ? 1 : -1; // the warm light always comes from the lower right
  const [mx, my] = mid(a, b);
  const r = Math.max(ra, rb);
  form(ctx, [[a[0] + side[0] * ra, a[1] + side[1] * ra], [b[0] + side[0] * rb, b[1] + side[1] * rb], [b[0] - side[0] * rb, b[1] - side[1] * rb], [a[0] - side[0] * ra, a[1] - side[1] * ra]], colour,
    sh(mx - side[0] * way * r, my - side[1] * way * r, mx + side[0] * way * r * 0.3, my + side[1] * way * r * 0.3, dark, 0.9),
    sh(mx + side[0] * way * r, my + side[1] * way * r, mx + side[0] * way * r * 0.1, my + side[1] * way * r * 0.1, lit, power));
}

/** Point on the wheel: radius, angle clockwise from the top, z */
const onWheel = (radius, angle, z) => [HUB[0] + radius * Math.sin(angle), HUB[1] + radius * Math.cos(angle), HUB[2] + z];

/* ---------- the way of the water ---------- */

const DROP = 0.2; // the water meets the wheel here, a little behind its highest point (radians)
const LEAVES = 1.42; // and here it leaves the paddles and falls
/** The way from a source to the race as a list [x, y, length so far]. source = null: out of the flume */
const wayFrom = (source) => memo(`way of the water ${source}`, () => {
  const line = [];
  const reach = WHEEL.r + 0.16;
  const lands = onWheel(reach, DROP, 0);
  const start = source ?? [FLUME.to, FLUME.bed + 0.34, 0];
  if (!source) for (let i = 0; i < 24; i++) line.push([mix(FLUME.from, FLUME.to, i / 24), FLUME.bed + 0.34]);
  const flat = source ? 0.35 : 1; // out of the flume it shoots ahead, from a can it falls
  for (let i = 0; i <= 14; i++) {
    const u = i / 14;
    const bend = [mix(start[0], lands[0], source ? 0.6 : 0.62), mix(start[1], Math.max(start[1], lands[1] + 0.05), flat)];
    line.push([0, 1].map((axis) => (1 - u) ** 2 * start[axis] + 2 * u * (1 - u) * bend[axis] + u * u * lands[axis]));
  }
  for (let i = 1; i <= 26; i++) line.push(onWheel(reach + 0.05 * Math.sin((i / 26) * Math.PI), mix(DROP, LEAVES, i / 26), 0).slice(0, 2));
  const edge = line.at(-1);
  for (let i = 1; i <= 22; i++) {
    const u = i / 22;
    line.push([edge[0] + 0.55 * u - 0.12 * u * u, mix(edge[1], RACE, 0.35 * u + 0.65 * u * u)]);
  }
  let long = 0;
  return line.map(([x, y], i) => {
    if (i) long += Math.hypot(x - line[i - 1][0], y - line[i - 1][1]);
    return [x, y, long];
  });
});
/** Length of that way in metres, and how far along it the wheel begins, 0..1 */
export const wayLength = (source = null) => wayFrom(source).at(-1)[2];
/**
 * A place on the way of the water, for anything that swims on it: share 0..1 from its beginning to the race, side −1 (towards us) … 1 (towards the wall), up = metres above the water
 */
export function onTheWater(share, side = 0, { source = null, up = 0 } = {}) {
  const line = wayFrom(source);
  const wanted = clamp(share) * line.at(-1)[2];
  const i = Math.max(1, line.findIndex(([, , long]) => long >= wanted));
  const [[x0, y0, l0], [x1, y1, l1]] = [line[i - 1], line[i]];
  const u = (wanted - l0) / (l1 - l0 || 1);
  const [dx, dy] = [(x1 - x0) / (l1 - l0 || 1), (y1 - y0) / (l1 - l0 || 1)];
  return [mix(x0, x1, u) - dy * up, mix(y0, y1, u) + dx * up, HUB[2] + side * WHEEL.half];
}

/** The ribbon of water from share `from` to `to`, with streaks that run along it. a = how much water there is */
function ribbon(ctx, see, t, from, to, { source, amount = 1, seed = 1, speed = 5.6, count = 34 }) {
  const opts = { source };
  const steps = 34;
  const edge = (side) => Array.from({ length: steps + 1 }, (_, i) => {
    const share = mix(from, to, i / steps);
    const lap = 0.07 * Math.sin(share * 60 - t * 11 + side) * lin(from, from + 0.1, share);
    return see(onTheWater(share, side * mix(0.55, 1, amount), { ...opts, up: lap }));
  }).filter((point) => point[3] > 0.2);
  const [near, far] = [edge(-1), edge(1)];
  if (near.length < 3) return;
  const [head, foot] = [near[0], near.at(-1)];
  form(ctx, [...near, ...far.toReversed()], WATER.base,
    sh(...mid(far.at(-1), far[Math.floor(far.length / 2)]), ...mid(near.at(-1), near[Math.floor(near.length / 2)]), WATER.dark, 0.7),
    sh(head[0], head[1] - 20, mix(head[0], foot[0], 0.35), mix(head[1], foot[1], 0.35), WATER.lit, 0.6));
  const random = prng(90 + seed);
  const long = wayLength(source) * (to - from);
  for (let i = 0; i < count; i++) {
    const [side, phase, size, tone] = [2 * random() - 1, random(), 0.5 + random(), random()];
    const length = (0.8 + 1.7 * random()) / long;
    const head = ((phase + (t * speed * (0.85 + 0.3 * size)) / long) % (1 + length)) - length;
    const points = [];
    for (let j = 0; j <= 7; j++) {
      const share = head + (length * j) / 7;
      if (share < 0 || share > 1) continue;
      const point = see(onTheWater(mix(from, to, share), side * mix(0.5, 0.96, amount), { ...opts, up: 0.03 }));
      if (point[3] > 0.2) points.push(point);
    }
    if (points.length < 3) continue;
    const thick = 0.032 * size * points[0][2];
    form(ctx, limb(points.map(([x, y]) => [x, y]), points.map((_, j) => Math.max(0.6, thick * Math.sin((Math.PI * (j + 0.6)) / (points.length + 0.2)))), 14), tone < 0.62 ? rgba(WATER.lit, 0.85) : rgba(WATER.dark, 0.5));
  }
}

/** The water that lies between the paddles: they fill at the top and pour out on their way down */
function buckets(ctx, see, turn, amount) {
  const { r, half, ring, paddles } = WHEEL;
  const step = TURN / paddles;
  for (let i = 0; i < paddles; i++) {
    const a = (((turn + i * step) % TURN) + TURN) % TURN; // the paddle on which the water lies
    const full = amount * lin(-0.1, 0.35, a > 5.5 ? a - TURN : a) * lin(2.15, 1.25, a);
    if (full <= 0.02 || a > 2.2) continue;
    const back = a - step;
    const [low, high] = [ring * 0.93, r * 0.995];
    const level = mix(a, back, 0.92 * full); // how far it reaches back to the next paddle
    const face = [onWheel(high, a, -half), onWheel(high, level, -half), onWheel(mix(high, low, full), level, -half), onWheel(low, a, -half)].map(see);
    form(ctx, face, WATER.base, sh(...mid(face[2], face[3]), ...mid(face[0], face[1]), WATER.dark, 0.7), sh(...mid(face[1], face[2]), ...mid(face[0], face[3], 0.6), WATER.lit, 0.9));
  }
}

/** Foam and drops where the water hits the race */
function splash(ctx, see, t, source, amount) {
  if (amount <= 0) return;
  const foot = onTheWater(1, 0, { source });
  const [x, y, k, deep] = see(foot);
  if (deep < 0.5) return;
  halo(ctx, x, y - 0.3 * k, 2.6 * k, '#bfe9ff', 0.5 * amount, { flat: 0.6 });
  const random = prng(77);
  for (let i = 0; i < 46; i++) {
    const [way, high, size, phase, z] = [(random() - 0.42) * 2.4, 1.3 + 2.1 * random(), 0.05 + 0.1 * random() ** 2, random(), (2 * random() - 1) * 1.1];
    const u = (t * (0.95 + 0.35 * random()) + phase) % 1;
    const [px, py, pk] = see([foot[0] + way * u, RACE + (high * u - 3.1 * u * u) * amount, z]);
    if (py > see([foot[0] + way * u, RACE, z])[1]) continue;
    ctx.fillStyle = rgba(WATER.foam, 0.9 * (1 - u) * amount);
    ctx.beginPath();
    ctx.arc(px, py, size * pk * (1 - 0.5 * u), 0, 7);
    ctx.fill();
  }
  for (const [row, tone, dark] of [[0.95, '#9cc2f6', '#4c63c4'], [0.1, '#d3e9ff', '#6d8ce0'], [-0.8, WATER.foam, '#8db2f0']]) { // the foam boils in three rows, one behind the other
    const base = see([foot[0], RACE - 0.03, row]);
    const bumps = Array.from({ length: 11 }, (_, i) => {
      const u = i / 10;
      const swell = 0.5 + 0.5 * Math.sin(t * (4.2 + 1.3 * Math.sin(i * 7.1)) + i * 2.4 + row * 5);
      const [bx, by, bk] = see([foot[0] - 1.45 + 2.9 * u, RACE - 0.02, row]);
      return [bx, by, bk * mix(0.2, 0.46, Math.sin(Math.PI * mix(0.12, 0.9, u))) * (0.72 + 0.45 * swell) * amount];
    });
    const [first, last] = [bumps[0], bumps.at(-1)];
    form(ctx, (c) => {
      for (const [bx, by, br] of bumps) { c.moveTo(bx + br, by); c.ellipse(bx, by, br, br * 0.86, 0, 0, 7); }
      trace(c, [[first[0], first[1] + 0.2 * base[2]], [first[0], first[1] - 2], [last[0], last[1] - 2], [last[0], last[1] + 0.2 * base[2]]]);
    }, tone, sh(base[0], base[1] + 0.22 * base[2], base[0], base[1] - 0.32 * base[2], dark, 0.85));
  }
}

/* ---------- the wheel ---------- */

/** Where the front of the wooden ring lies on the screen: its middle and its two half axes [x, y], for a turbineInto or a yearRing (500 units = its outer edge) laid into it */
export function ringOnScreen(see, radius = WHEEL.ring) {
  const [e, s, w, n] = [0.25, 0.5, 0.75, 0].map((share) => see(onWheel(radius, share * TURN, -WHEEL.half)));
  return { x: (e[0] + s[0] + w[0] + n[0]) / 4, y: (e[1] + s[1] + w[1] + n[1]) / 4, a: [(e[0] - w[0]) / 2, (e[1] - w[1]) / 2], b: [(s[0] - n[0]) / 2, (s[1] - n[1]) / 2] };
}
/** The wooden ring with its paddles, and in it the machine. wood 0 = the paddles have gone into the ring · machine 0 = its blades have opened like the shutter of a camera, we look through the ring */
function wheel(ctx, see, turn, { lit, blur, wood = 1, machine = 1 }) {
  const { half, ring, paddles } = WHEEL;
  const r = mix(ring * 0.97, WHEEL.r, wood);
  const loop = (radius, z, count = 60) => Array.from({ length: count }, (_, i) => see(onWheel(radius, (i / count) * TURN, z)));
  const hubAt = see(HUB);
  if (outOfPicture(ctx, hubAt[0], hubAt[1], 2 * r * hubAt[2])) return;
  const hoopOf = (outer, inner) => (c) => {
    trace(c, outer);
    trace(c, inner.toReversed());
  };
  {
    form(ctx, hoopOf(loop(ring, half), loop(ring * 0.8, half)), WOOD.dark, sh(...hubAt.slice(0, 2), hubAt[0] + ring * hubAt[2], hubAt[1], '#4a2a55', 0.7));
    // every paddle is a board between the two rings, the farthest first
    const boards = Array.from({ length: wood > 0.02 ? paddles : 0 }, (_, i) => {
      const angle = (((turn + (i / paddles) * TURN) % TURN) + TURN) % TURN;
      const corners = [onWheel(ring * 0.86, angle, -half), onWheel(ring * 0.86, angle, half), onWheel(r, angle + 0.02, half), onWheel(r, angle + 0.02, -half)];
      return { angle, corners, deep: see(onWheel(r, angle, 0))[3] };
    }).sort((one, other) => other.deep - one.deep);
    for (const { angle, corners } of boards) {
      const thick = 0.085;
      const back = corners.map(([x, y, z]) => [x + thick * Math.cos(angle), y - thick * Math.sin(angle), z]); // its other side, clockwise ahead
      const [a, b] = [corners.map(see), back.map(see)];
      const area = (q) => q.reduce((sum, [x, y], i) => sum + x * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * y, 0);
      const facing = area(a);
      form(ctx, outline([...a, ...b]), WOOD.dark);
      const face = facing > 0 ? a : b; // the side of the board that looks at us
      const warm = 0.5 + 0.5 * Math.sin(angle); // boards on the right catch the light of the chute
      form(ctx, face, mixHex('#4c2b4e', WOOD.base, warm), sh(...mid(face[0], face[1]), ...mid(face[2], face[3]), WOOD.dark, 0.7), warm > 0.45 && sh(...mid(face[2], face[3]), ...mid(face[0], face[1], 0.4), WOOD.lit, 0.55 * (warm - 0.45) * 1.8));
      const rim = [a[3], a[2], b[2], b[3]]; // its outer edge
      form(ctx, rim, mixHex('#6d5fb8', WOOD.lit, warm));
      form(ctx, [a[0], a[3], b[3], b[0]], mixHex('#5a4a9a', '#d58a68', warm)); // and the narrow side towards us
    }
  }
  if (machine > 0) {
    const { x, y, a, b } = ringOnScreen(see, WHEEL.machine * 1.02);
    ctx.save();
    if (machine < 1) { // the hole in the middle grows
      const hole = 1.04 * (1 - machine);
      const rim = Array.from({ length: 48 }, (_, i) => [x + hole * (a[0] * Math.cos((i / 48) * TURN) + b[0] * Math.sin((i / 48) * TURN)), y + hole * (a[1] * Math.cos((i / 48) * TURN) + b[1] * Math.sin((i / 48) * TURN))]);
      ctx.beginPath();
      ctx.rect(-4000, -4000, 10000, 10000);
      trace(ctx, rim);
      ctx.clip('evenodd');
    }
    turbineInto(ctx, [x, y], a, b, { turn, blur, lit: lit * 0.9 });
    ctx.restore();
  }
  const [outer, inside] = [loop(ring, -half), loop(ring * 0.845, -half)];
  const [right, left] = [see(onWheel(ring, TURN / 4, -half)), see(onWheel(ring, -TURN / 4, -half))];
  const low = see(onWheel(ring, TURN / 2, -half));
  const top = see(onWheel(ring, 0, -half));
  form(ctx, hoopOf(outer, inside), WOOD.base, sh(left[0], left[1], mix(left[0], right[0], 0.6), right[1], WOOD.dark, 0.85), sh(...low.slice(0, 2), ...mid(low, top, 0.4), WOOD.dark, 0.45), sh(right[0] + 6, right[1] + 60, mix(right[0], left[0], 0.3), left[1] - 20, WOOD.lit, 0.8), sh(...top.slice(0, 2), ...mid(top, low, 0.14), '#9a8ff0', 0.5));
  form(ctx, hoopOf(loop(ring * 0.865, -half), inside), '#3a1f45');
  for (let i = 0; i < paddles; i++) { // bolts, and the joints of the ring
    const angle = turn + ((i + 0.5) / paddles) * TURN;
    const [bx, by, bk] = see(onWheel(ring * 0.93, angle, -half - 0.02));
    form(ctx, circlePts(bx, by, 0.075 * bk, 16), P.g2, sh(bx + 0.07 * bk, by + 0.07 * bk, bx - 0.04 * bk, by - 0.04 * bk, P.g4, 0.9));
    if (i % 3 === 0) {
      const [ja, jb] = [see(onWheel(ring * 0.995, angle - 0.14, -half)), see(onWheel(ring * 0.87, angle - 0.14, -half))];
      form(ctx, limb([ja, jb].map(([x, y]) => [x, y]), [0.022 * bk, 0.022 * bk], 4), rgba('#1e0f30', 0.8));
    }
  }
}

/* ---------- wood and stone round it ---------- */

function flume(ctx, see, t, water, source) {
  const { bed, from, to, half } = FLUME;
  const wall = 0.55;
  for (let x = to - 0.7; x > from; x -= 3.3) { // the trestles that carry it
    for (const z of [half - 0.05, -half + 0.05]) beam(ctx, see, [x, -0.2, z * 1.9], [x, bed, z], 0.3, z > 0 ? '#3b2148' : WOOD.base, WOOD.lit, WOOD.dark, z > 0 ? 0.15 : 0.45);
    beam(ctx, see, [x, 2.5, -half * 1.7], [x, 5.4, half * 1.35], 0.18, '#50304e', WOOD.lit, WOOD.dark, 0.3);
    beam(ctx, see, [x - 0.1, bed - 0.12, -half - 0.24], [x - 0.1, bed - 0.12, half + 0.2], 0.26);
  }
  quad(ctx, see, [[from, bed + wall, half], [to, bed + wall, half], [to, bed, half], [from, bed, half]], '#4b2b50');
  if (water > 0) ribbon(ctx, see, t, 0, (to - from) / wayLength(source), { source, amount: water, seed: 5, count: 14 });
  quad(ctx, see, [[from, bed, -half], [to, bed, -half], [to, bed, half], [from, bed, half]], '#2f1a42'); // its bottom, seen from below
  quad(ctx, see, [[from, bed + wall, -half], [to, bed + wall, -half], [to, bed - 0.1, -half], [from, bed - 0.1, -half]], WOOD.base, across([2, 3], [0, 1], WOOD.dark, 0.85, 0.9), across([0, 1], [2, 3], '#a99bff', 0.55, 0.45), across([1, 2], [0, 3], WOOD.lit, 0.6, 0.18));
  for (let x = to - 1.1; x > from; x -= 2.2) quad(ctx, see, [[x, bed + wall + 0.05, -half - 0.04], [x + 0.14, bed + wall + 0.05, -half - 0.04], [x + 0.14, bed - 0.16, -half - 0.04], [x, bed - 0.16, -half - 0.04]], '#8d5560', across([0, 3], [1, 2], WOOD.dark, 0.7));
}

/** Lays a picture on a flat piece of the world, in small tiles, because each of them can only be moved, turned and stretched. at(u, v) → the place of a point of the picture (0..1) on the screen */
export function layOn(ctx, picture, at, columns, rows) {
  const [w, h] = [picture.width / columns, picture.height / rows];
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const [a, b, c, d] = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => at((column + x) / columns, (row + y) / rows));
      const [xs, ys] = [[a, b, c, d].map(([x]) => x), [a, b, c, d].map(([, y]) => y)];
      if (Math.max(...xs) < -60 || Math.min(...xs) > W + 60 || Math.max(...ys) < -60 || Math.min(...ys) > H + 60) continue;
      const [ux, uy, vx, vy] = [(b[0] - a[0] + d[0] - c[0]) / 2 / w, (b[1] - a[1] + d[1] - c[1]) / 2 / w, (c[0] - a[0] + d[0] - b[0]) / 2 / h, (c[1] - a[1] + d[1] - b[1]) / 2 / h];
      const [mx, my] = [xs.reduce((sum, x) => sum + x, 0) / 4, ys.reduce((sum, y) => sum + y, 0) / 4];
      const over = 3 / Math.max(0.2, Math.hypot(ux, uy)); // the tiles overlap a little, or the camera's breath opens gaps
      ctx.save();
      ctx.transform(ux, uy, vx, vy, mx, my);
      const [sx, sy] = [Math.max(0, column * w - over), Math.max(0, row * h - over)];
      const [ex, ey] = [Math.min(picture.width, (column + 1) * w + over), Math.min(picture.height, (row + 1) * h + over)];
      ctx.drawImage(picture, sx, sy, ex - sx, ey - sy, sx - (column + 0.5) * w, sy - (row + 0.5) * h, ex - sx, ey - sy);
      ctx.restore();
    }
  }
}
/** The stones of the wall, painted once: 40 px per metre, 26 × 13 metres, its left edge at x = −12 */
const STONES = { px: 44, left: -11, wide: 27, high: 13.5 };
const stones = () => art('stones of the mill', STONES.wide * STONES.px, STONES.high * STONES.px, (c) => {
  c.scale(STONES.px, STONES.px);
  form(c, (q) => q.rect(0, 0, STONES.wide, STONES.high), '#2f2f7c', sh(0, STONES.high, 0, 3, '#1b1b58', 0.9));
  const random = prng(63);
  const row = 0.62;
  for (let y = 0, i = 0; y < STONES.high; y += row, i++) {
    for (let x = -random(); x < STONES.wide;) {
      const wide = 0.75 + 0.85 * random();
      const tone = random();
      const [x0, y0, x1, y1] = [x + 0.035, y + 0.035, x + wide - 0.035, y + row - 0.035];
      form(c, (q) => q.roundRect(x0, y0, x1 - x0, y1 - y0, 0.09), mixHex('#34358a', '#4b4aa8', tone), sh(x0, y1, x0 + 0.1, y0 + 0.1, '#24245f', 0.7), tone > 0.45 && sh(x0, y0 - 0.05, x0 + 0.05, y0 + 0.24, '#7d7be0', 0.5 * tone));
      x += wide;
    }
  }
}, 1);

/** The wall behind the wheel with the hatch from which the flour comes, and what is painted on it */
function wall(ctx, see, { text, there, glow }) {
  const { px, left, wide, high } = STONES;
  const corner = see([left, high, WALL_AT]);
  if (!seen([corner, see([left + wide, 0, WALL_AT])])) return;
  layOn(ctx, stones(), (u, v) => see([left + wide * u, high * (1 - v), WALL_AT]), 30, 8);
  const to = ([out, up, right]) => see([right, up, WALL_AT - out]);
  const [hx, hy, hz] = CHUTE.from;
  const [gx, gy, gk] = see([hx, hy, hz]);
  halo(ctx, gx, gy, 5.2 * gk, P.amber, 0.75 * glow, { grain: 0.5 });
  halo(ctx, gx, gy + 1.4 * gk, 3 * gk, P.g2, 0.6 * glow, { grain: 0.4 });
  if (text && there > 0) {
    const lines = text.split('|');
    onFace(ctx, to, [0, 5.52 + 0.95 * (lines.length - 1), hx - 0.85], (c) => { // painted on the stones, in centimetres
      lines.forEach((line, i) => type(c, line, 0, i * 95, { size: 104, font: 'serif', align: 'center', sp: 3, color: '#ffe7b4', a: there }));
    });
  }
  // the hatch: stones round a golden hole
  onFace(ctx, to, [0, hy, hx], (c) => {
    form(c, (q) => { q.moveTo(-74, 34); q.lineTo(-74, -34); q.arc(0, -34, 74, Math.PI, 0); q.lineTo(74, 34); q.closePath(); }, '#8782d8', sh(-80, 0, 30, 0, '#3a3a92', 0.8), sh(0, 40, 0, -80, '#ffc98a', 0.7 * glow));
    form(c, (q) => { q.moveTo(-52, 34); q.lineTo(-52, -34); q.arc(0, -34, 52, Math.PI, 0); q.lineTo(52, 34); q.closePath(); }, mixHex('#1c1246', '#ffcf72', Math.round(glow * 16) / 16), sh(0, -90, 0, 0, mixHex('#120a34', '#e0803a', Math.round(glow * 16) / 16), 0.8));
  });
}

/** The wooden chute: from the hatch down to its end, with the flour that slides in it */
function chute(ctx, see, t, flour, glow) {
  const { from, to, half } = CHUTE;
  const side = 0.26;
  const at = (share, x, up = 0) => [mix(from[0], to[0], share) + x, mix(from[1], to[1], share) + up, mix(from[2], to[2], share)];
  for (const x of [half, -half]) beam(ctx, see, [to[0] + x * 1.25, 0, at(0.76, 0)[2]], at(0.76, x, -0.05), 0.13);
  quad(ctx, see, [at(0, half, side), at(1, half, side), at(1, half), at(0, half)], '#8a4f55', across([2, 3], [0, 1], WOOD.dark, 0.6));
  quad(ctx, see, [at(0, -half), at(1, -half), at(1, half), at(0, half)], '#8a4f55');
  if (flour > 0) {
    const bed = 0.13 * flour;
    const runs = clamp(flour * 1.25); // the first of it slides down the chute, then the bed grows
    quad(ctx, see, [at(0, -half * 0.86, bed), at(runs, -half * 0.86, bed), at(runs, half * 0.86, bed), at(0, half * 0.86, bed)], FLOUR.base, across([0, 3], [1, 2], FLOUR.lit, 0.7, 0.9));
    const random = prng(18);
    for (let i = 0; i < 16; i++) { // it slides
      const [x, phase] = [(2 * random() - 1) * half * 0.74, random()];
      const u = (phase + t * 1.25) % 1;
      if (u * 0.94 + 0.1 > runs + 0.05) continue;
      const [a, b] = [see(at(u * 0.94, x, bed + 0.01)), see(at(Math.min(1, u * 0.94 + 0.1), x, bed + 0.01))];
      form(ctx, limb([a, b].map(([px, py]) => [px, py]), [0.4, 0.028 * b[2]], 5), i % 3 ? rgba(FLOUR.dark, 0.55) : rgba(P.g0, 0.9));
    }
  }
  quad(ctx, see, [at(0, -half, side), at(1, -half, side), at(1, -half, -0.07), at(0, -half, -0.07)], WOOD.base, across([2, 3], [0, 1], WOOD.dark, 0.85), across([0, 1], [2, 3], FLOUR.base, 0.7 * glow, 0.5));
  quad(ctx, see, [at(1, -half, 0), at(1, half, 0), at(1, half, -0.09), at(1, -half, -0.09)], '#c98058');
}

/** A golden stream that falls from (x0, y0) to (x1, y1) on the screen. wide = px at its upper end, u 0..1 = how much of it runs, falls = 0..1 of the way it has come (its first moment) */
export function flourStream(ctx, t, [x0, y0], [x1, y1], wide, { u = 1, falls = 1, light = 1 } = {}) {
  if (u <= 0 || falls <= 0) return;
  const at = (share, side = 0) => {
    const w = 0.5 * wide * u * mix(1, 0.62, share) * (1 + 0.05 * Math.sin(share * 9 - t * 13));
    return [mix(x0, x1, share ** 0.8) + side * w, mix(y0, y1, share)];
  };
  const end = falls;
  const start = 0;
  if (light > 0) halo(ctx, mix(x0, x1, 0.6), mix(y0, y1, 0.65), 1.1 * Math.hypot(x1 - x0, y1 - y0) + 2.4 * wide, P.amber, 0.55 * light * u, { grain: 0.4 });
  const line = (side) => Array.from({ length: 15 }, (_, i) => at(mix(start, end, i / 14), side));
  form(ctx, [...line(-1), ...line(1).reverse()], FLOUR.base, sh(...at(0.5, 1), ...at(0.5, -0.1), FLOUR.dark, 0.75), sh(...at(0.5, -1), ...at(0.5, 0.2), FLOUR.lit, 0.9));
  const random = prng(29);
  for (let i = 0; i < 22; i++) {
    const [side, phase, long] = [1.7 * random() - 0.85, random(), 0.1 + 0.16 * random()];
    const head = ((phase + t * 1.9) % (1 + long)) - long;
    const [a, b] = [clamp(head, start, end), clamp(head + long, start, end)];
    if (b - a < 0.02) continue;
    form(ctx, limb([at(a, side), at((a + b) / 2, side), at(b, side)], [0.6, 0.05 * wide, 0.6], 8), i % 3 ? rgba(P.g0, 0.9) : rgba(FLOUR.dark, 0.6));
  }
  for (let i = 0; i < 26; i++) { // the finest of it stays in the air
    const [way, phase, size] = [(random() - 0.5) * 5, random(), 0.03 + 0.05 * random()];
    const life = (phase + t * 0.42) % 1;
    const [px, py] = at(end, 0);
    ctx.fillStyle = rgba(P.g1, 0.75 * u * (1 - life) * lin(0, 0.15, life));
    ctx.beginPath();
    ctx.arc(px + way * wide * (0.3 + life), py - wide * (0.1 + 1.5 * life) + 0.4 * wide * Math.sin(t + i), size * wide, 0, 7);
    ctx.fill();
  }
}

/**
 * The whole mill. see = a camera (millView or any other from eye.mjs), t = seconds
 * turn = how far the wheel has turned, radians, clockwise. Take spin(t, start, speed, ramp) from machine.mjs, about 1.1 radians per second look heavy enough
 * water 0..1 = how much runs over it · source = null: it comes out of the wooden flume | [x, y, z] in metres: it falls from there on the wheel (a watering can …), then there is no flume
 * between = a function that draws what stands on the ground behind the wheel (sacks up to the horizon …)
 * lit 0..1 = light of the machine · blur 0..1 = its blades fly
 * house = the wall with the hatch and the chute · ground = the plain up to the horizon, the race and our bank with its cobbles (without it only sky-coloured nothing is under the wheel) · flour 0..1 = how much slides in the chute · glow 0..1 = golden light out of the hatch · text = what is painted on the wall, | = new line, there 0..1
 * wood 0..1, machine 0..1: only for the moment when the wheel becomes the ring of a year (row 1.02), otherwise leave them at 1
 * The flour that falls from the end of the chute is yours: flourStream(ctx, t, see(CHUTE.to), top of your sack, 0.5 * see(CHUTE.to)[2])
 */
export function mill(ctx, { see = millView(), t = 0, turn = 0, water = 1, source = null, lit = 1, blur = 0.25, house = true, ground = true, between = null, flour = 1, glow = 1, text = '', there = 1, wood = 1, machine = 1 } = {}) {
  const horizon = see([see.at[0] + 1e5 * Math.sin(see.yaw), see.at[1], see.at[2] + 1e5 * Math.cos(see.yaw)])[1];
  if (ground) form(ctx, (q) => q.rect(-60, horizon, W + 120, H - horizon + 60), '#2c2a72', sh(0, horizon, 0, horizon + 90, '#5a4a9a', 0.55));
  if (house) wall(ctx, see, { text, there, glow });
  between?.();
  // the race: it runs between the wall and our bank
  const strip = (points, colour, ...steps) => { const area = cut(see, points); if (area.length > 2) form(ctx, area, colour, ...steps); };
  const [deepest, nearest] = [see([4, RACE, 1.35]), see([4, RACE, -1.3])];
  strip([[-3.6, 0, 1.35], [40, 0, 1.35], [40, RACE, 1.35], [-3.6, RACE, 1.35]], '#1f1f5c');
  strip([[-3.6, RACE, 1.35], [40, RACE, 1.35], [40, RACE, -1.3], [-3.6, RACE, -1.3]], '#3b57bd', sh(nearest[0], nearest[1], deepest[0], deepest[1], '#1f2b7c', 0.9));
  if (water > 0) {
    const random = prng(31);
    for (let i = 0; i < 40; i++) { // it runs away to the right
      const [z, phase, long] = [-1.2 + 2.4 * random(), random(), 0.8 + 1.8 * random()];
      const x = 4.4 + ((phase * 18 + t * 2.4) % 18);
      const line = cut(see, [[x, RACE, z], [x + long, RACE, z]]).slice(0, 2);
      if (line.length > 1) form(ctx, limb(line.map(([px, py]) => [px, py]), [0.6, 0.032 * Math.min(line[0][2], line[1][2])], 6), rgba(i % 3 ? WATER.lit : '#8fb4ff', 0.8 * water * lin(22, 15, x) * lin(4.4, 6, x)));
    }
  }
  if (!source) flume(ctx, see, t, water, source);
  if (machine > 0.995) beam(ctx, see, [HUB[0], HUB[1], WALL_AT], [HUB[0], HUB[1], -WHEEL.half - 0.3], 0.5, '#4a4a9a', '#9aa0f0', '#1c1c55'); // gone before the blades open, or its end floats in the hole
  wheel(ctx, see, turn, { lit, blur, wood, machine });
  if (water > 0) {
    const begins = source ? 0 : (FLUME.to - FLUME.from) / wayLength(source);
    ctx.save();
    ctx.globalAlpha *= clamp(water * 2) * clamp(wood);
    buckets(ctx, see, turn, water);
    ribbon(ctx, see, t, begins, 1, { source, amount: water, seed: 2, count: 60 });
    ctx.restore();
    splash(ctx, see, t, source, water);
  }
  if (ground) bank(ctx, see, house ? glow : 0);
  if (house) chute(ctx, see, t, flour, glow);
  return see;
}

/** Our bank of the race: a row of stones at its edge, cobbles, and the golden light of the flour on them */
function bank(ctx, see, glow) {
  const edge = -1.3;
  const area = cut(see, [[-60, 0, edge], [60, 0, edge], [60, 0, -60], [-60, 0, -60]]);
  const side = cut(see, [[-60, 0, edge], [60, 0, edge], [60, RACE - 0.6, edge], [-60, RACE - 0.6, edge]]);
  if (area.length < 3) return;
  const [px, py, pk] = see([CHUTE.to[0], 0, CHUTE.to[2]]);
  if (side.length > 2) form(ctx, side, '#24245f');
  const top = Math.min(...area.map(([, y]) => y));
  form(ctx, area, '#37367f', sh(0, H + 40, 0, top + 60, '#17164a', 0.95));
  const random = prng(47);
  ctx.save();
  ctx.beginPath();
  trace(ctx, area);
  ctx.clip();
  for (let row = 0; row < 11; row++) { // cobbles, the rows run along the race
    const z0 = edge - 0.06 - row * 0.62;
    for (let x = -14 + random() * 0.8; x < 18;) {
      const wide = 0.6 + 0.7 * random();
      const tone = random();
      const corners = [[x + 0.05, 0, z0 - 0.05], [x + wide - 0.05, 0, z0 - 0.05], [x + wide - 0.05, 0, z0 - 0.57], [x + 0.05, 0, z0 - 0.57]].map(see);
      x += wide;
      if (corners.some((point) => point[3] < 0.7)) continue;
      const [cx, cy] = [(corners[0][0] + corners[2][0]) / 2, (corners[0][1] + corners[2][1]) / 2];
      if (cx < -200 || cx > W + 200 || cy > H + 120) continue;
      const near = clamp(1 - Math.hypot((cx - px) / 760, (cy - py) / 260)); // the ones round the sack shine
      const deep = corners[2][1] - corners[0][1];
      form(ctx, (q) => blob(q, corners.map(([sx, sy]) => [sx, sy]), { k: 0.2 }), mixHex(mixHex('#2c2b70', '#46459a', tone), '#c98a5e', Math.round(near * glow * 10) / 16), row < 6 && sh(cx, corners[0][1] - 0.1 * deep, cx, corners[0][1] + 0.55 * deep, near * glow > 0.1 ? '#ffd592' : '#8a86e0', 0.3 + 0.5 * near * glow));
    }
  }
  ctx.restore();
  if (glow > 0) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(1, 0.3);
    halo(ctx, 0, 0, 5.2 * pk, P.amber, 0.6 * glow, { grain: 0.5 });
    ctx.restore();
  }
}

/* ---------- the sacks ---------- */

const LINEN = { base: '#d9c7b4', lit: '#fff6df', dark: '#7a5f8c', deep: '#4a3a72' };
/**
 * One sack. (x, y) = the middle of its foot, h = height in px of a full sack to its rim (about 0.62 h wide)
 * full 0..1 = how much is in it: empty it is slack and sinks in, full it is round · open 1 = its mouth is open and we see the flour, 0 = tied up with a cord
 * gold 0..1 = how strongly the flour in it shines · text = printed on it, | = new line · l, r 0..1 = light on its left and right side · tone = other colours of the linen { base, lit, dark, deep }
 * hang 0..1 = somebody holds it by its rim, so it is stretched upwards even when it is empty
 */
export function sack(ctx, x, y, h, { full = 1, open = 0, gold = 1, text = '', ink = '#4a2c66', l = 0.5, r = 1, tone = LINEN, hang = 0, lean = 0, seed = 1 } = {}) {
  scaled(ctx, x, y, h / 100, (c) => {
    const f = clamp(full);
    const belly = mix(23, 33, f ** 0.7);
    const top = mix(mix(70, 100, hang), 100, f); // an empty sack nobody holds sinks in
    const mouth = open ? mix(24, 21, f) : 7.5;
    const wobble = prng(200 + seed)();
    const bend = 3 * (wobble - 0.5);
    const neck = open ? 0 : 15; // room for the cord and the ruffle
    const left = [[-belly * 0.9, 0, 1], [-belly * 1.04, -9], [-belly * 1.05, -top * 0.42], [-mix(belly * 0.86, mouth + 3, 0.35), -top * 0.76], [-mouth, -top + neck, 1]];
    const right = [[mouth, -top + neck, 1], [mix(belly * 0.88, mouth + 3, 0.35), -top * 0.74], [belly * 1.06, -top * 0.4 + bend], [belly * 1.03, -8], [belly * 0.9, 0, 1]];
    const body = (q) => blob(q, [...left, ...right], { k: 0.45 });
    if (open) { // the back of its rim and the inside
      form(c, (q) => q.ellipse(0, -top, mouth, mouth * 0.3, 0, 0, 7), tone.dark, sh(0, -top - mouth * 0.3, 0, -top + 2, tone.deep, 0.8));
      const level = -top + mix(11, 1.2, f);
      if (f > 0.02) form(c, (q) => q.ellipse(0, level, mouth * 0.93, mouth * 0.26, 0, 0, 7), FLOUR.base, orb(0, level, mouth, P.g0, 0.95 * gold));
    }
    form(c, body, tone.base,
      sh(-belly * 1.1, 0, -belly * 0.25, 0, l > r ? tone.lit : tone.dark, l > r ? 0.9 * l : 0.8),
      sh(belly * 1.1, 0, belly * 0.2, 0, r >= l ? tone.lit : tone.dark, r >= l ? 0.95 * r : 0.8),
      sh(0, 2, 0, -top * 0.3, tone.dark, 0.7));
    if (open && gold > 0 && f > 0.02) form(c, body, null, sh(0, -top - 2, 0, -top * 0.55, P.g2, 0.75 * gold)); // the flour shines through the linen
    // folds: from the neck down, and at the foot
    const folds = open ? [[-0.55, 0.5, 7], [0.5, 0.42, 6], [0.05, 0.3, 4]] : [[-0.62, 0.55, 5], [-0.2, 0.42, 4], [0.24, 0.5, 5], [0.62, 0.38, 4]];
    for (const [side, long, thick] of folds) {
      const from = [side * mouth, -top + neck + 2];
      const to = [side * belly * mix(0.8, 1.05, 1 - f), -top + neck + long * top];
      form(c, limb([from, [mix(from[0], to[0], 0.45), mix(from[1], to[1], 0.5)], to], [0.4, thick * mix(0.42, 0.26, f), 0.4], 10), rgba(tone.dark, 0.6));
    }
    for (const [side, up] of [[-1, 9], [1, 11]]) form(c, limb([[side * belly * 0.98, -up], [side * belly * 0.6, -up * 0.55], [side * belly * 0.3, -up * 0.75]], [0.4, 1.5, 0.3], 10), rgba(tone.dark, 0.55));
    if (open) { // the rolled rim towards us
      form(c, (q) => { q.ellipse(0, -top, mouth + 1.4, mouth * 0.3 + 1.2, 0, 0, Math.PI); q.ellipse(0, -top + 4.6, mouth + 1, mouth * 0.3 + 1, 0, Math.PI, 0, true); q.closePath(); }, tone.lit, sh(-mouth, 0, 0, 0, tone.dark, 0.55), sh(0, -top + 13, 0, -top + 3, tone.dark, 0.5));
    } else { // the cord and the ruffle above it
      form(c, (q) => blob(q, [[-6, -top + neck, 1], [-12, -top + 4], [-9, -top - 3, 1], [-3, -top + 2, 1], [1, -top - 5, 1], [5, -top + 2, 1], [11, -top - 2, 1], [11, -top + 5], [6, -top + neck, 1]], { k: 0.35 }), tone.base, sh(-13, 0, -2, 0, tone.dark, 0.7), sh(13, 0, 3, 0, tone.lit, 0.8 * r));
      form(c, (q) => q.roundRect(-8, -top + neck - 2.4, 16, 4.6, 2.2), '#a8623f', sh(0, -top + neck + 3, 0, -top + neck - 2, '#5a2c36', 0.7));
    }
    if (text) {
      const lines = text.split('|');
      const size = Math.min(23, 46 / Math.max(...lines.map((line) => line.length)) / 0.42);
      lines.forEach((line, i) => type(c, line, 0, -top * 0.42 + (i - (lines.length - 1) / 2) * size * 0.98 + size * 0.34, { size, align: 'center', color: ink }));
    }
  }, lean);
}
const NIGHT = { base: '#4b4596', lit: '#8f86d8', dark: '#2e2a70', deep: '#1d1a55' };
/** The same sack as a small picture, for many of them at once. kind 0..5 = slightly different ones, level 0..8 = how full, far 0..6 = how much of the night lies in front of it */
const sackPicture = (kind, level, far) => art(`sack ${kind} ${level} ${far}`, 200, 260, (c) => {
  const tone = Object.fromEntries(Object.entries(LINEN).map(([name, colour]) => [name, mixHex(colour, NIGHT[name], far / 8)]));
  sack(c, 100, 246, 200, { full: level / 8, open: level < 8 ? 1 : 0, gold: 1, seed: kind, l: 0.25, r: 0.95, tone });
}, 1);

/**
 * Sacks in rows from right in front of us to the horizon: each stands on the ground at y = 0 of the camera `see`, the far ones sink into the night.
 * from = [x, z] of the first sack of the first row · across = how many stand in one row (to the right), rows = how many rows, away from us · gap = metres between them, step = metres from row to row · high = metres
 * full(i, row) 0..1 = how much is in sack i of a row: 1 = tied up, below that its mouth is open and golden. Let it depend on t and on `row`, then the filling runs to the horizon
 * skip(i, row, [x, z]) = no sack here: a path, the race (z from −2.4 to 2.4), the wheel · haze = metres until the night has swallowed half of them
 */
export function sackField(ctx, see, { from = [2, -4], rows = 40, across: many = 9, gap = 1.05, step = 1.5, high = 1.05, haze = 45, full = () => 1, skip = () => false } = {}) {
  for (let row = rows - 1; row >= 0; row--) {
    for (let n = 0; n < many; n++) {
      const i = Math.sin(see.yaw) >= 0 ? many - 1 - n : n; // the farther side first
      const at = [from[0] + (i + (row % 2) * 0.5) * gap + 0.18 * Math.sin(row * 12.9 + i * 78.2), 0, from[1] + row * step];
      if (skip(i, row, [at[0], at[2]])) continue;
      const [x, y, k, deep] = see(at);
      if (deep < 0.8 || x < -200 || x > W + 200 || y > H + 260) continue;
      const size = high * k;
      const much = clamp(full(i, row));
      if (size > 170) sack(ctx, x, y, size, { full: much, open: much < 1 ? 1 : 0, seed: (i + row) % 6, l: 0.25, r: 0.95 });
      else ctx.drawImage(sackPicture((i * 3 + row) % 6, much < 1 ? Math.min(7, Math.round(8 * much)) : 8, Math.round(6 * (1 - Math.exp(-deep / haze)))), x - size / 2, y - 1.23 * size, size, 1.3 * size);
    }
  }
}
