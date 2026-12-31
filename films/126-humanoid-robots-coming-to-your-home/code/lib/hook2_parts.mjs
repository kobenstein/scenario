// What the second half of the hook needs and nobody else has: the room round the giant with a camera that walks round him, and the light of a phone in the dark.
import { art, canvas, clamp, form, H, halo, lin, memo, mix, mixHex, orb, orbIn, P, plate, prng, rgba, s2, scaled, sh, soft, spline, trace, type, W, withUnit } from '../../../../bausatz/index.mjs';
import { hull } from '../../../../bausatz/hands-shape.mjs';
import { hand, handAt, handPath, POSE } from './hands.mjs';
import { page } from './home_stage.mjs';
import { PERSON } from './look.mjs';
import { thread } from './robot_thread.mjs';
import { goggles } from './things.mjs';

// ── one lens for him and for the room he stands in ──
/** The lens of giant() for everything else in his room. X to the right as he faces us, Y up is negative, Z in front of him, in his units. at(X, Y, Z) → [x, y, pixels per unit] */
export function lensOf({ x, y, h, yaw, eye, far }) {
  const [cos, sin] = [Math.cos((yaw * Math.PI) / 180), Math.sin((yaw * Math.PI) / 180)];
  const k = h / 1000;
  return {
    k,
    depth: (X, Z) => Z * cos - X * sin,
    at(X, Y, Z) {
      const size = far / Math.max(40, far - (Z * cos - X * sin));
      return [x + k * (X * cos + Z * sin) * size, y + k * ((Y + eye) * size - eye), k * size];
    },
  };
}

const ROOM = { side: 640, high: 1500, tile: 64 };
const WALLS = [ // two corners each, counted so that the room lies to their left
  { from: [-ROOM.side, -ROOM.side], to: [ROOM.side, -ROOM.side], window: [-300, 300] },
  { from: [ROOM.side, -ROOM.side], to: [ROOM.side, ROOM.side], socket: 0.5 },
  { from: [ROOM.side, ROOM.side], to: [-ROOM.side, ROOM.side] },
  { from: [-ROOM.side, ROOM.side], to: [-ROOM.side, -ROOM.side] },
];
/** The bath round him as the camera sees it that walks round him: tiled walls, the window behind him, one empty socket. pane = colours of the window, [top, bottom] */
export function towerRoom(ctx, lens, { pane = ['#1b3a9a', '#6f74c8'], glow = 1 } = {}) {
  const { side, high, tile } = ROOM;
  const quad = (a, b, y0, y1) => [lens.at(a[0], y0, a[1]), lens.at(b[0], y0, b[1]), lens.at(b[0], y1, b[1]), lens.at(a[0], y1, a[1])];
  form(ctx, [[0, 0], [W, 0], [W, H], [0, H]], '#27407f');
  for (const wall of WALLS) {
    const middle = [(wall.from[0] + wall.to[0]) / 2, (wall.from[1] + wall.to[1]) / 2];
    if (lens.depth(...middle) > -60) continue;
    const along = (u) => [mix(wall.from[0], wall.to[0], u), mix(wall.from[1], wall.to[1], u)];
    const face = quad(wall.from, wall.to, 0, -high);
    const [foot, top] = [lens.at(...[middle[0], 0, middle[1]]), lens.at(middle[0], -high, middle[1])];
    form(ctx, face, '#4a69b8', sh(...top.slice(0, 2), foot[0], mix(foot[1], top[1], 0.3), '#1e3478', 0.8), sh(...foot.slice(0, 2), foot[0], mix(foot[1], top[1], 0.12), '#20387e', 0.6));
    ctx.save();
    ctx.lineWidth = 2.4 * lens.at(middle[0], 0, middle[1])[2] / lens.k;
    ctx.strokeStyle = '#2b4793';
    ctx.beginPath();
    for (let y = -tile; y > -high; y -= tile) trace(ctx, [lens.at(wall.from[0], y, wall.from[1]), lens.at(wall.to[0], y, wall.to[1])], false);
    for (let u = 0; u <= 1; u += tile / (2 * side)) trace(ctx, [lens.at(along(u)[0], 0, along(u)[1]), lens.at(along(u)[0], -high, along(u)[1])], false);
    ctx.stroke();
    ctx.restore();
    if (wall.window) {
      const [a, b] = wall.window.map((X) => [X, wall.from[1]]);
      const frame = quad([a[0] - 26, a[1]], [b[0] + 26, b[1]], -386, -1240);
      form(ctx, frame, '#16276a');
      const glass = quad(a, b, -412, -1214);
      form(ctx, glass, pane[0], sh(glass[0][0], glass[0][1], glass[0][0], mix(glass[0][1], glass[2][1], 0.75), pane[1], 1));
      const cross = lens.at(0, -812, wall.from[1]);
      form(ctx, quad([-9, a[1]], [9, a[1]], -400, -1230), '#16276a');
      form(ctx, quad(a, b, -806, -824), '#16276a');
      halo(ctx, cross[0], cross[1], 700 * cross[2], pane[1], 0.35 * glow, { grain: 0.6 });
    }
    form(ctx, quad(wall.from, wall.to, 0, -34), '#cfd3ea', sh(...foot.slice(0, 2), ...lens.at(middle[0], -40, middle[1]).slice(0, 2), '#6c78b8', 0.8)); // the skirting board
    if (wall.socket) socket(ctx, lens, along(wall.socket), along(wall.socket + 0.02));
  }
  const [near, away] = [H, lens.at(0, 0, -side)[1]];
  const corners = [[-side, -side], [side, -side], [side, side], [-side, side]].map(([X, Z]) => lens.at(X, 0, Z));
  form(ctx, (c) => trace(c, corners), '#3c57a4', sh(0, away, 0, mix(away, near, 0.5), '#1d3276', 0.8));
}

/** The glass of the window, for darkness(): it keeps its own light */
export const windowAt = (lens) => { const [a, b] = WALLS[0].window; const at = (X, Y) => lens.at(X, Y, WALLS[0].from[1]).slice(0, 2); return lens.depth(0, WALLS[0].from[1]) > -60 ? null : [at(a, -412), at(b, -412), at(b, -1214), at(a, -1214)]; };
/** Where the empty socket is, for the light of the phone */
export const socketAt = (lens) => lens.at(ROOM.side, -86, mix(-ROOM.side, ROOM.side, WALLS[1].socket));
/** A socket as in the USA, both places empty */
function socket(ctx, lens, [X, Z], [X1, Z1]) {
  const long = Math.hypot(X1 - X, Z1 - Z);
  const [dx, dz] = [(X1 - X) / long, (Z1 - Z) / long];
  const at = (u, v) => lens.at(X + dx * u, -86 + v, Z + dz * u).slice(0, 2);
  const plate = (w, h, y = 0) => [[-w, y - h], [w, y - h], [w, y + h], [-w, y + h]].map(([u, v]) => at(u, v));
  form(ctx, plate(20, 32), '#e9e6ea', sh(...at(20, 32), ...at(-10, -10), '#a9acd2', 0.9));
  for (const y of [-14, 14]) {
    form(ctx, plate(11, 11, y), '#c9cbe4');
    for (const u of [-5, 5]) form(ctx, [[u - 1.4, y - 6], [u + 1.4, y - 6], [u + 1.4, y + 2], [u - 1.4, y + 2]].map(([a, b]) => at(a, b)), '#131b4e');
    form(ctx, [[-2, y + 5], [2, y + 5], [2, y + 8.5], [-2, y + 8.5]].map(([a, b]) => at(a, b)), '#131b4e');
  }
}

// ── the light of a phone ──
const [veilPicture, veil] = canvas();
/**
 * Everything outside the light sinks into the dark: spots = [[x, y, r, how much 0..1], …], dark 0..1. The edge of the light is grain.
 * by = 'source-over' lays the colour over the picture like a veil, 'multiply' takes light away: black stays black, and edges stay clear · except = [outline, share]: a window that keeps this much of its own light
 */
export function darkness(ctx, spots, { dark = 0.86, colour = '#0a1038', by = 'source-over', except = null } = {}) {
  if (dark <= 0) return;
  veil.reset();
  veil.fillStyle = colour;
  veil.fillRect(0, 0, W, H);
  veil.globalCompositeOperation = 'destination-out';
  if (except) form(veil, except[0], rgba('#000000', except[1]));
  for (const [x, y, r, much = 1] of spots) orb(x, y, r, '#000000', much, 0.42)(veil); // no translate here: the canvas library then cuts away what lies left of and above the origin
  ctx.save();
  ctx.globalAlpha *= dark;
  ctx.globalCompositeOperation = by;
  ctx.drawImage(veilPicture, 0, 0);
  ctx.restore();
}

/** The light on its way through the dust: a cone from `from` to a spot with the radius r */
export function lightCone(ctx, from, [x, y], r, { colour = '#ffeec0', alpha = 0.3 } = {}) {
  if (alpha <= 0) return;
  const [dx, dy] = [x - from[0], y - from[1]];
  const long = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [-dy / long, dx / long];
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const [wide, share] of [[1.02, 0.22], [0.94, 0.26], [0.84, 0.28], [0.7, 0.3]]) { // towards its edge the beam thins out
    const w = r * wide;
    form(ctx, [[from[0] - nx * 5, from[1] - ny * 5], [x - nx * w, y - ny * w], [x + nx * w, y + ny * w], [from[0] + nx * 5, from[1] + ny * 5]], null, sh(...from, x + (dx / long) * r * 0.3, y + (dy / long) * r * 0.3, colour, alpha * share, 1.1));
  }
  ctx.restore();
}

// ── the flight over the roofs ──
/** A camera that flies, in metres: X right, Y up, Z ahead. at(X, Y, Z) → [x, y, pixels per metre], see(X, Y, Z) → [x, y, z] in front of the lens, for cutting at the lens */
export function flyer({ x = 0, y = 0, z = 0, yaw = 0, pitch = 0, roll = 0, f = 1150 }) {
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
  const see = (X, Y, Z) => {
    const [dx, dy, dz] = [X - x, Y - y, Z - z];
    const [ax, az] = [dx * cy - dz * sy, dx * sy + dz * cy];
    const [by, bz] = [dy * cp - az * sp, dy * sp + az * cp];
    return [ax * cr - by * sr, ax * sr + by * cr, bz];
  };
  const put = ([a, b, c]) => [W / 2 + (f * a) / c, H / 2 - (f * b) / c, f / c];
  return { x, y, z, f, see, put, at: (X, Y, Z) => put(see(X, Y, Z)) };
}
const NEAR = 0.25;
/** A flat piece in the world, cut off at the lens */
function facePts(cam, points) {
  const seen = points.map((point) => cam.see(...point));
  const out = [];
  seen.forEach((point, i) => {
    const next = seen[(i + 1) % seen.length];
    if (point[2] >= NEAR) out.push(cam.put(point));
    if (point[2] >= NEAR !== next[2] >= NEAR) {
      const u = (NEAR - point[2]) / (next[2] - point[2]);
      out.push(cam.put(point.map((value, k) => mix(value, next[k], u))));
    }
  });
  return out.length > 2 ? out : null;
}

const GOAL = { z: 150, x: 0, y: 20, w: 44, h: 46 }; // the dark house, all its windows bricked up, x and y = the hole for the cable
const AIR = '#8d84c9'; // what the distance turns into
const far = (colour, z, share = 1) => mixHex(colour, AIR, Math.round(clamp((z - 12) / 190) ** 0.8 * share * 16) / 16);
/** The thread hangs from roof to roof on short masts. Far away it is pulled tighter and goes one way only: seen from the front, every bow there would become a kink */
const HOLDERS = [[-5.6, 20.4, -5.4], [-1.6, 18.5, 16], [-1.25, 18.75, 46], [-1, 18.95, 78], [-0.75, 19.1, 110], [GOAL.x, GOAL.y - 0.16, GOAL.z + 1.4]];
const TOWN = memo('hook2 town', () => {
  const random = prng(126);
  const things = [];
  for (let row = 0; row < 8; row++) {
    for (const column of [-4, -3, -2, -1, 1, 2, 3, 4]) {
      const z = 8 + row * 19 + 3 * random();
      if (z > GOAL.z - 14) continue;
      const wide = 9 + 4 * random();
      const x = Math.sign(column) * (3.2 + wide / 2 + (Math.abs(column) - 1) * 14.5 + 1.5 * random());
      const deep = 13.5 + 3 * random();
      const high = Math.abs(column) === 1 ? 11 + 6.5 * random() : 10 + 12 * random();
      things.push({ kind: 'house', x, z, wide, deep, high, seed: random() });
      const roof = [x + (random() - 0.5) * wide * 0.5, high, z + (random() - 0.2) * deep * 0.5];
      const luck = random();
      things.push({ kind: luck < 0.4 ? 'tank' : luck < 0.75 ? 'chimney' : 'mast', x: roof[0], y: high, z: roof[2], size: 0.8 + 0.5 * random(), seed: random() });
    }
  }
  // what comes close to the lens on purpose, left and right of the way
  for (const [kind, side, z] of [['tank', 1, 14], ['chimney', -1, 28], ['tank', -1, 50], ['chimney', 1, 66], ['tank', 1, 92], ['tank', -1, 114]]) {
    const { x, wide, high, deep, z: middle } = things.filter((thing) => thing.kind === 'house' && thing.x * side > 0 && Math.abs(thing.x) < 11).sort((p, q) => Math.abs(p.z - z) - Math.abs(q.z - z))[0];
    things.push({ kind, x: x - side * (wide / 2 - 1.6), y: high, z: middle - 0.3 * deep, size: kind === 'tank' ? clamp((21.6 - high) / 5.1, 0.9, 1.5) : clamp((21.8 - high) / 2.45, 1, 1.6), seed: 0.3 });
  }
  for (const [x, y, z] of HOLDERS.slice(1, -1)) things.push({ kind: 'holder', x, y, z });
  return things;
});
export function lineAt(u) { // 0..1 → a place on it
  const long = clamp(u) * (HOLDERS.length - 1);
  const i = Math.min(HOLDERS.length - 2, Math.floor(long));
  const v = long - i;
  const [a, b] = [HOLDERS[i], HOLDERS[i + 1]];
  return [mix(a[0], b[0], v), mix(a[1], b[1], v) - [1.5, 1.4, 0.5, 0.25, 0.1][i] * 4 * v * (1 - v), mix(a[2], b[2], v)];
}

const SKY = [[0, '#141f63'], [0.3, '#2b3c96'], [0.52, '#6d62b8'], [0.7, '#d98a9a'], [0.84, '#ffbd84'], [1, '#ffe3a6']];
/** Roofs and water tanks at dawn, over them the thread. spark 0..1 = where on the thread the last light runs */
export function town(ctx, cam, { t, spark = null, glow = 1 }) {
  const horizon = cam.at(cam.x + 0, cam.y, cam.z + 4000)[1];
  const sky = memo('hook2 sky', () => plate(W, 1500, (x, y) => (y / 1500) * (1 - 0.1 * (Math.abs(x - 1100) / 1100) ** 1.6), SKY, { grain: 0.24, seed: 4 }));
  ctx.drawImage(sky, 0, horizon - 1480);
  ctx.drawImage(memo('hook2 haze', () => plate(W, H, (x, y) => y / 300, [[0, '#f0ab92'], [1, '#5a58a8']], { grain: 0.3, seed: 9 })), 0, horizon - 4);
  const sun = cam.at(cam.x + 700, cam.y + 40, cam.z + 4000);
  halo(ctx, sun[0], sun[1], 900, '#ffcf8f', 0.75, { flat: 0.6 });
  const near = (thing) => cam.see(thing.x, thing.y ?? thing.high / 2, thing.z - (thing.deep ?? 0) * 0.1)[2];
  const list = [...TOWN, { kind: 'goal', x: GOAL.x, y: 20, z: GOAL.z + 8 }].map((thing) => ({ thing, z: near(thing) })).filter(({ thing, z }) => z > (thing.deep ? -thing.deep : 0.6)).sort((a, b) => b.z - a.z);
  for (const { thing, z } of list) PAINT[thing.kind](ctx, cam, thing, Math.max(1, z), t);
  strung(ctx, cam, spark, glow, t);
}

const PAINT = {
  house(ctx, cam, { x, z, wide, deep, high, seed }, away) {
    const [x0, x1, z0, z1] = [x - wide / 2, x + wide / 2, z - deep / 2, z + deep / 2];
    const side = facePts(cam, x > cam.x ? [[x0, 0, z0], [x0, high, z0], [x0, high, z1], [x0, 0, z1]] : [[x1, 0, z0], [x1, high, z0], [x1, high, z1], [x1, 0, z1]]);
    const front = z0 > cam.z && facePts(cam, [[x0, 0, z0], [x1, 0, z0], [x1, high, z0], [x0, high, z0]]);
    const roof = cam.y > high && facePts(cam, [[x0, high, z0], [x1, high, z0], [x1, high, z1], [x0, high, z1]]);
    const tone = ['#2c3a8c', '#34357f', '#243a86', '#3d3a88'][Math.floor(seed * 4)];
    const out = (face) => !face || face.every((p) => p[0] < 0) || face.every((p) => p[0] > W) || face.every((p) => p[1] > H);
    const plain = away > 75;
    const top = (face) => Math.min(...face.map((point) => point[1]));
    const low = (face) => Math.max(...face.map((point) => point[1]));
    if (!out(side)) form(ctx, side, far(mixHex(tone, '#8f6fae', x > cam.x ? 0.15 : 0.4), away), !plain && sh(0, low(side), 0, mix(low(side), top(side), 0.7), far('#141c5c', away), 0.8));
    if (!out(front)) {
      form(ctx, front, far(tone, away), !plain && sh(0, low(front), 0, mix(low(front), top(front), 0.75), far('#111a56', away), 0.85));
      if (away > 7) { // windows, a few of them awake
        const columns = Math.round(wide / 2.2);
        for (let i = 0; i < columns; i++) for (let floor = 0; floor < 3; floor++) {
          const [wx, wy] = [x0 + ((i + 0.5) * wide) / columns, high - 2.6 - floor * 3.1];
          const pane = facePts(cam, [[wx - 0.5, wy - 0.8, z0], [wx + 0.5, wy - 0.8, z0], [wx + 0.5, wy + 0.8, z0], [wx - 0.5, wy + 0.8, z0]]);
          const awake = (seed * 97 + i * 5.3 + floor * 2.7) % 1 > 0.86;
          if (!out(pane)) form(ctx, pane, awake ? far(P.amber, away, 0.5) : far('#18236a', away));
        }
      }
    }
    if (!out(roof)) {
      const dim = Math.round(8 * (1 - clamp((away - 6) / 26))) / 8; // right under us the roofs lie in the shade: calm for the eye, and it pushes the city back
      form(ctx, roof, mixHex(far('#6a64b4', away), '#38439a', dim), sh(0, top(roof), 0, mix(top(roof), low(roof), 0.8), far('#f3a98f', away, 0.4), 0.9 - 0.72 * dim));
      const rim = facePts(cam, [[x0, high, z0], [x1, high, z0], [x1, high + 0.35, z0], [x0, high + 0.35, z0]]);
      if (rim && z0 > cam.z) form(ctx, rim, mixHex(far('#8a7cc6', away), '#5a5cb4', dim));
    }
  },
  tank(ctx, cam, { x, y, z, size }, away) {
    const [sx, sy, k] = cam.at(x, y, z);
    if (sx < -900 || sx > W + 900) return;
    scaled(ctx, sx, sy, k * size, (c) => {
      const dark = far('#343b8a', away);
      for (const leg of [-1, -0.35, 0.35, 1]) form(c, [[leg * 1.05 - 0.06, 0], [leg * 1.05 + 0.06, 0], [leg * 0.95 + 0.06, -1.7], [leg * 0.95 - 0.06, -1.7]], dark);
      form(c, [[-1.1, -0.75], [1.1, -0.95], [1.1, -0.86], [-1.1, -0.66]], dark);
      form(c, [[-1.25, -1.6], [1.25, -1.6], [1.18, -4], [-1.18, -4]], far('#5a4a8e', away), sh(-1.3, 0, 0.2, 0, far('#262563', away), 0.9), sh(1.25, 0, 0.35, 0, far('#ffb489', away, 0.4), 0.95));
      for (const up of [-2.1, -2.8, -3.5]) form(c, [[-1.24, up], [1.24, up], [1.24, up - 0.07], [-1.24, up - 0.07]], far('#33306f', away));
      form(c, [[-1.4, -3.95], [1.4, -3.95], [0, -5.1]], far('#3b3a80', away), sh(1.4, 0, 0.1, 0, far('#ffc296', away, 0.4), 0.9));
    });
  },
  chimney(ctx, cam, { x, y, z, size, seed }, away, t) {
    const [sx, sy, k] = cam.at(x, y, z);
    if (sx < -700 || sx > W + 700) return;
    scaled(ctx, sx, sy, k * size, (c) => {
      form(c, (q) => { // smoke in one cloud that the wind leans
        for (let i = 0; i < 9; i++) {
          const u = (i / 9 + t * 0.16 + seed) % 1;
          const r = (0.16 + 0.62 * u) * Math.sin(Math.PI * Math.min(1, 0.12 + u)) ** 0.5;
          const [px, py] = [0.2 + 2.9 * u ** 1.25, -2.45 - 2.3 * u];
          q.moveTo(px + r, py);
          q.arc(px, py, r, 0, 7);
        }
      }, rgba(far('#d9bfe0', away), 0.62), sh(3, -4.6, 0.4, -3, far('#ffd7b4', away, 0.4), 0.8));
      form(c, [[-0.55, 0], [0.55, 0], [0.55, -2.2], [-0.55, -2.2]], far('#5b4488', away), sh(-0.6, 0, 0.15, 0, far('#2a2768', away), 0.9), sh(0.55, 0, 0.1, 0, far('#ffae86', away, 0.4), 0.9));
      form(c, [[-0.7, -2.15], [0.7, -2.15], [0.7, -2.45], [-0.7, -2.45]], far('#41397f', away), sh(0.7, 0, 0.1, 0, far('#ffc296', away, 0.4), 0.8));
    });
  },
  mast(ctx, cam, { x, y, z, size }, away) {
    const [sx, sy, k] = cam.at(x, y, z);
    if (sx < -500 || sx > W + 500) return;
    scaled(ctx, sx, sy, k * size, (c) => {
      const dark = far('#1a2468', away);
      form(c, [[-0.05, 0], [0.05, 0], [0.03, -3.4], [-0.03, -3.4]], dark);
      for (const [up, half] of [[-3.2, 0.7], [-2.8, 0.55], [-2.4, 0.85]]) form(c, [[-half, up - 0.04], [half, up - 0.04], [half, up + 0.04], [-half, up + 0.04]], dark);
    });
  },
  holder(ctx, cam, { x, y, z }, away) {
    const [sx, sy, k] = cam.at(x, y, z);
    if (sx < -200 || sx > W + 200) return;
    scaled(ctx, sx, sy, k, (c) => {
      form(c, [[-0.05, -0.25], [0.05, -0.25], [0.07, 8], [-0.07, 8]], far('#1a2468', away));
      form(c, [[-0.4, 0.06], [0.4, 0.06], [0.4, 0.14], [-0.4, 0.14]], far('#1a2468', away));
      form(c, (q) => q.arc(0, 0, 0.09, 0, 7), far('#e6d6ee', away));
    });
  },
  goal(ctx, cam, thing, away) {
    const { x, y, z, w, h } = GOAL;
    const face = facePts(cam, [[x - w / 2, 0, z], [x + w / 2, 0, z], [x + w / 2, h, z], [x - w / 2, h, z]]);
    if (!face) return;
    const k = cam.at(x, y, z)[2];
    const [top, low] = [cam.at(x, h, z)[1], cam.at(x, y - 16, z)[1]];
    form(ctx, face, far('#2a2360', away, 0.45), sh(0, low, 0, mix(low, top, 0.6), far('#11153f', away, 0.35), 0.9), sh(cam.at(x + w / 2, y, z)[0], 0, cam.at(x + w / 2 - 2.4, y, z)[0], 0, '#ffab84', 0.8));
    walledUp(ctx, cam, k, away);
    if (k > 26) { // bricks, as soon as one can see them, the upright joints a little later
      const [wide, high] = [0.62, 0.24];
      const [mx, my] = [Math.round((cam.x - x) / wide), Math.round((cam.y - y) / high)];
      const [c0, r0] = [Math.ceil((W / 2 / k + 1) / wide), Math.ceil((H / 2 / k + 1) / high)];
      const [left, right] = [Math.max(mx - c0, Math.ceil(-w / 2 / wide)), Math.min(mx + c0, Math.floor(w / 2 / wide))];
      const [down, up] = [Math.max(my - r0, Math.ceil(-y / high)), Math.min(my + r0, Math.floor((h - 2.7 - y) / high))];
      ctx.save();
      ctx.lineWidth = Math.max(1, 0.028 * k);
      for (const [upright, from, to] of [[false, 26, 70], [true, 46, 84]]) {
        const show = Math.round(s2(lin(from, to, k)) * 16) / 16;
        if (show <= 0) continue;
        ctx.strokeStyle = rgba('#120f3a', 0.8 * show);
        ctx.beginPath();
        for (let row = down; row <= up; row++) {
          if (!upright) {
            trace(ctx, [cam.at(x + left * wide, y + (row + 0.5) * high, z), cam.at(x + right * wide, y + (row + 0.5) * high, z)], false);
            continue;
          }
          for (let column = left; column <= right; column++) {
            const at = x + (column + (row & 1 ? 0.5 : 0)) * wide;
            trace(ctx, [cam.at(at, y + (row - 0.5) * high, z), cam.at(at, y + (row + 0.5) * high, z)], false);
          }
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  },
};
/** The windows of the dark house were bricked up long ago: only their arches and sills are left, round the hole in the middle. Over them the cornice, in the last light */
function walledUp(ctx, cam, k, away) {
  const { x, y, z, w, h } = GOAL;
  const flat = (points) => facePts(cam, points.map(([a, b]) => [x + a, b, z]));
  const shut = (colour, share = 0.45) => far(colour, away, share);
  const fine = Math.round(16 * lin(8, 20, k)) / 16; // shadow and light in them, as soon as they are more than a line
  for (let floor = -3; floor <= 3; floor++) for (const column of [-15.5, -9.3, -3.1, 3.1, 9.3, 15.5]) {
    const b = y + 1.5 + 5.8 * floor;
    const [sx, sy] = cam.at(x + column, b + 1.5, z);
    if (sx < -2 * k || sx > W + 2 * k || sy < -3 * k || sy > H + 3 * k) continue;
    const arch = (r, up = 0) => Array.from({ length: 11 }, (_, i) => 1 - i / 5).map((a) => [column + a * r, b + 3.12 - 0.4 * a * a - up]);
    const pane = flat([[column - 1.25, b], [column + 1.25, b], ...arch(1.25)]);
    if (!pane) continue;
    form(ctx, pane, shut('#3a3178'));
    if (fine <= 0) continue;
    ctx.save();
    ctx.globalAlpha *= fine;
    form(ctx, flat([...arch(1.25), ...arch(1.25, 0.42).reverse()]), shut('#17123f')); // the arch throws its shadow
    form(ctx, flat([[column - 1.25, b], [column - 1.02, b], [column - 1.02, b + 2.5], [column - 1.25, b + 2.72]]), shut('#8c6a9c')); // the side that looks towards the morning
    form(ctx, flat([[column - 1.5, b - 0.3], [column + 1.5, b - 0.3], [column + 1.5, b], [column - 1.5, b]]), shut('#5d4f9a'));
    ctx.restore();
  }
  const band = (from, to, out, colour, ...light) => { const face = flat([[-w / 2 - out, from], [w / 2 + out, from], [w / 2 + out, to], [-w / 2 - out, to]]); if (face && face.some((point) => point[1] > -20)) form(ctx, face, colour, ...light); };
  band(h - 2.6, h - 1.9, 0, shut('#17123f'));
  band(h - 1.9, h, 0.7, shut('#4c4090'), sh(cam.at(x + w / 2 + 0.7, y, z)[0], 0, cam.at(x - w / 4, y, z)[0], 0, '#ffab84', 0.75));
}
/** Outline of the hole in the wall, z = depth in the wall: a few bricks are gone, the cable goes in there */
const GAP = [[-0.31, -0.36], [0.62, -0.36], [0.62, -0.12], [0.93, -0.12], [0.93, 0.12], [0.62, 0.12], [0.62, 0.36], [0, 0.36], [0, 0.12], [-0.62, 0.12], [-0.62, -0.12], [-0.31, -0.12]].map(([u, v]) => [u - 0.15, v]);
const gapPts = (cam, deep = 0) => facePts(cam, GAP.map(([u, v]) => [GOAL.x + u, GOAL.y + v, GOAL.z + deep]));
/** The hole with the hot room behind it: the thickness of the wall shows, light falls out. inside(ctx) paints the room */
export function gap(ctx, cam, inside) {
  const [front, rear] = [gapPts(cam), gapPts(cam, 0.35)];
  if (!rear) return inside(ctx);
  const [x, y, k] = cam.at(GOAL.x, GOAL.y, GOAL.z + (front ? 0 : 0.35));
  if (front) halo(ctx, x, y, 2.4 * k, '#ff9a4a', mix(0.75, 0.3, lin(150, 900, k)));
  const close = front ? lin(500, 1500, k) : 1; // what passes the lens is dark: its light comes from the room
  form(ctx, front ?? [[0, 0], [W, 0], [W, H], [0, H]], mixHex('#c4622f', '#5a2440', close), orbIn(960, 540, 1150, '#1d0f36', 0.9 * close));
  if (k <= 60) return;
  if (front?.length === rear.length) front.forEach((p, i) => { // each side of the hole has its own light
    const j = (i + 1) % front.length;
    const [ux, uy] = [front[j][0] - p[0], front[j][1] - p[1]];
    const tone = Math.abs(ux) > Math.abs(uy) ? (ux > 0 ? '#ffd58c' : '#a3482f') : uy > 0 ? '#e58440' : '#ffb35c';
    const [near, back] = [[p, front[j]], [rear[i], rear[j]]].map((ends) => [(ends[0][0] + ends[1][0]) / 2, (ends[0][1] + ends[1][1]) / 2]);
    const [dx, dy] = [near[0] - back[0], near[1] - back[1]];
    const wide = Math.hypot(rear[j][0] - rear[i][0], rear[j][1] - rear[i][1]) || 1;
    const [nx, ny] = [(rear[j][1] - rear[i][1]) / wide, (rear[i][0] - rear[j][0]) / wide];
    const deep = dx * nx + dy * ny; // straight away from the edge
    const reach = Math.sign(deep) * Math.min(Math.abs(deep), 260); // as we pass, the dark comes into the picture
    const from = close > 0 ? [back[0] + mix(dx, reach * nx, close), back[1] + mix(dy, reach * ny, close)] : near;
    form(ctx, [p, front[j], rear[j], rear[i]], tone, sh(...from, ...back, mixHex('#6b2c3c', '#2a1238', close), mix(0.55, 0.96, close)));
  });
  ctx.save();
  ctx.beginPath();
  trace(ctx, rear);
  ctx.clip();
  inside(ctx);
  ctx.restore();
}

/** The outline of a line that gets wider and narrower: points = [[x, y, half its width], …] */
const ribbon = (points) => {
  const side = (sign) => points.map(([x, y, r], i) => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [x - (sign * r * (b[1] - a[1])) / long, y + (sign * r * (b[0] - a[0])) / long];
  });
  return [...side(1), ...side(-1).reverse()];
};
function strung(ctx, cam, spark, glow) {
  const count = 160;
  const seen = Array.from({ length: count + 1 }, (_, i) => cam.see(...lineAt(i / count)));
  ctx.save();
  ctx.lineCap = 'round';
  for (const [wide, colour, share] of [[7, PERSON.base, 0.17], [3.4, PERSON.base, 0.36], [1, mixHex(PERSON.base, PERSON.lit, 0.4), 1]]) {
    ctx.strokeStyle = rgba(colour, share * glow);
    const shine = [];
    for (let i = count; i > 0; i--) {
      const [a, b] = [seen[i], seen[i - 1]];
      if (a[2] < 0.4) break;
      const from = cam.put(a);
      const to = b[2] >= 0.4 ? cam.put(b) : cam.put(a.map((value, k) => mix(value, b[k], (0.4 - a[2]) / (b[2] - a[2]))));
      const across = wide * clamp(0.03 * from[2], 1.6, 7);
      if (share < 1) { // its shine is one shape: stroke by stroke it would lie twice over every joint
        if (!shine.length) shine.push([from[0], from[1], across / 2]);
        shine.push([to[0], to[1], (wide * clamp(0.03 * to[2], 1.6, 7)) / 2]);
        continue;
      }
      ctx.lineWidth = across;
      ctx.beginPath();
      trace(ctx, [from, to], false);
      ctx.stroke();
    }
    if (shine.length > 1) form(ctx, ribbon(shine), rgba(colour, share * glow));
  }
  ctx.restore();
  if (spark !== null) {
    const point = cam.see(...lineAt(spark));
    if (point[2] > 0.4) {
      const [x, y, k] = cam.put(point);
      const r = clamp(0.09 * k, 4, 26);
      halo(ctx, x, y, 11 * r, PERSON.base, 0.9);
      form(ctx, (c) => c.arc(x, y, r, 0, 7), PERSON.lit);
    }
  }
}

// ── the hot room ──
const HOT = [[0, '#1c0f3c'], [0.3, '#4a1c46'], [0.55, '#8f3b3a'], [0.8, '#df7f3a'], [1, '#ffc56e']];
const BLEED = [2900, 1640]; // the room reaches beyond the picture, the way in shows more of it
/** The room as a finished picture, sign off or on */
const hotPicture = (on) => art(`hot room ${on}`, ...BLEED, (c) => {
  c.translate((BLEED[0] - W) / 2, (BLEED[1] - H) / 2);
  const wall = plate(BLEED[0], BLEED[1], (x, y) => clamp(1.06 - Math.hypot((x - 1950) / 1500, (y - 960) / 1050) ** 0.9), HOT, { grain: 0.3, seed: 6 });
  c.drawImage(wall, -(BLEED[0] - W) / 2, -(BLEED[1] - H) / 2);
  for (const [y, h, colour] of [[-150, 62, '#5a2650'], [-66, 34, '#6d2f4e']]) form(c, [[-700, y], [2700, y], [2700, y + h], [-700, y + h]], colour, sh(0, y + h, 0, y, '#e98a48', 0.6)); // pipes
  rack(c, 1600, 470);
  fan(c, 236, 262);
  lightBox(c, 930, 150, on);
  form(c, [[210, 520], [1710, 520], [2500, 1500], [-580, 1500]], '#7e3f3c', sh(1900, 560, 700, 900, '#f3a052', 0.95), sh(-200, 1200, 700, 760, '#331640', 0.9)); // the table
  form(c, [[210, 520], [1710, 520], [1716, 530], [204, 530]], '#ffcf86');
});
/**
 * The room without a window: a dead fan, a rack that glows, the air over it shimmers. zoom 1 = we have arrived · sign 0..1 = OVERHEATED lights up · things(ctx) = what lies on the table
 */
export function hotRoom(ctx, { t, zoom = 1, sign = 0, things = null }) {
  scaled(ctx, W / 2, H / 2, zoom, (c) => {
    c.translate(-W / 2, -H / 2);
    const [left, top] = [(BLEED[0] - W) / 2, (BLEED[1] - H) / 2];
    for (const [picture, alpha] of [[hotPicture(0), 1], [hotPicture(1), sign]]) {
      if (alpha <= 0) continue;
      c.save();
      c.globalAlpha *= alpha;
      const step = 8;
      for (let y = 0; y < BLEED[1]; y += step) { // in stripes that slide against each other
        const v = y - top;
        const much = clamp((900 - v) / 700);
        const shift = much * (2.6 * Math.sin(v * 0.031 - t * 7.3) + 1.6 * Math.sin(v * 0.083 - t * 11.7));
        c.drawImage(picture, 0, y, BLEED[0], step + 1, shift - left, v, BLEED[0], step + 1);
      }
      c.restore();
    }
    halo(c, 1600, 230, 620, '#ff9a4a', 0.16 + 0.12 * Math.sin(t * 2.1), { grain: 0 });
    things?.(c);
  });
}
function rack(c, x, y) {
  form(c, [[x - 190, y - 560], [x + 210, y - 560], [x + 210, y + 60], [x - 190, y + 60]], '#2a1440', sh(x - 200, 0, x + 60, 0, '#ffb25e', 0.35));
  for (let i = 0; i < 7; i++) {
    const at = y - 540 + i * 84;
    form(c, (q) => q.roundRect(x - 168, at, 356, 70, 8), '#45204c', sh(0, at + 70, 0, at, '#c2562f', 0.7));
    const hot = 0.72 + 0.28 * Math.sin(i * 1.7);
    for (let k = 0; k < 9; k++) form(c, (q) => q.roundRect(x - 150 + k * 25, at + 14, 13, 42, 6), mixHex('#ff8f3c', '#ffe08a', Math.round(hot * 8) / 8 * (1 - k / 14)));
    form(c, (q) => q.arc(x + 150, at + 35, 7, 0, 7), i % 3 ? '#ffe9b0' : '#7a3440');
  }
  halo(c, x, y - 250, 620, '#ff9a4a', 0.62);
}
/** The fan stands still, its ribbon hangs down */
function fan(c, x, y) {
  form(c, [[x - 12, y], [x + 12, y], [x + 16, y + 300], [x - 16, y + 300]], '#2a1440', sh(x + 16, 0, x - 8, 0, '#ff9f52', 0.8));
  form(c, (q) => q.ellipse(x, y + 292, 120, 22, 0, 0, 7), '#2a1440', sh(x + 120, 0, x - 20, 0, '#ff9f52', 0.8));
  form(c, (q) => q.arc(x, y, 190, 0, 7), rgba('#1c0f3c', 0.55));
  for (let i = 0; i < 4; i++) {
    c.save();
    c.translate(x, y);
    c.rotate(0.35 + (i * Math.PI) / 2 + 0.42);
    form(c, (q) => { q.moveTo(10, -16); q.bezierCurveTo(60, -96, 150, -92, 162, -40); q.bezierCurveTo(166, 4, 90, 26, 10, 16); q.closePath(); }, '#6b3350', sh(170, 0, 30, 0, '#ff9f52', i < 1 || i > 2 ? 0.9 : 0.35));
    c.restore();
  }
  c.save();
  c.strokeStyle = '#2a1440';
  c.lineWidth = 4;
  for (const r of [190, 150, 108, 66]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
  c.beginPath();
  for (let i = 0; i < 16; i++) trace(c, [[x + 30 * Math.cos((i * Math.PI) / 8), y + 30 * Math.sin((i * Math.PI) / 8)], [x + 190 * Math.cos((i * Math.PI) / 8), y + 190 * Math.sin((i * Math.PI) / 8)]], false);
  c.stroke();
  c.strokeStyle = '#ffb25e';
  c.lineWidth = 5;
  c.beginPath();
  c.arc(x, y, 192, -0.9, 1.1);
  c.stroke();
  c.restore();
  form(c, (q) => q.arc(x, y, 32, 0, 7), '#45204c', sh(x + 32, 0, x - 10, 0, '#ff9f52', 0.9));
  for (const [dx, long, colour] of [[-34, 176, '#c2563a'], [-8, 218, '#ffd48a']]) { // two ribbons, tied to the grille, limp
    const line = spline([[x + dx, y + 150], [x + dx - 9, y + 150 + 0.4 * long], [x + dx + 6, y + 150 + 0.75 * long], [x + dx - 2, y + 150 + long]], 24, false);
    form(c, [...line.map(([a, b]) => [a - 7, b]), ...line.map(([a, b]) => [a + 7, b + 5]).reverse()], colour);
  }
}
/** A sign with a lamp in it */
function lightBox(c, x, y, on) {
  const [w, h] = [880, 172];
  const lit = Math.round(on * 16) / 16;
  for (const side of [-300, 300]) form(c, [[x + side - 5, y - 400], [x + side + 5, y - 400], [x + side + 5, y - h / 2], [x + side - 5, y - h / 2]], '#1c0f3c');
  if (on > 0) halo(c, x, y, 860, '#ffb25e', 0.7 * on, { flat: 0.55 });
  form(c, (q) => q.roundRect(x - w / 2, y - h / 2, w, h, 20), '#1c0f3c');
  form(c, (q) => q.roundRect(x - w / 2 + 15, y - h / 2 + 15, w - 30, h - 30, 10), mixHex('#743a48', '#ffbd62', lit), orb(x, y, 520, '#ffe9b0', 0.9 * on), sh(0, y + h / 2, 0, y - 10, '#d8702f', 0.6 * on));
  type(c, 'OVERHEATED', x + 6, y + 37, { size: 102, font: 'sans', weight: 800, sp: 11, align: 'center', color: mixHex('#2f1138', '#3a0f2e', lit) });
}

// ── what lies on the table of the hot room ──
/** Goggles and gloves as somebody dropped them. The gloves lie flat, their cuffs stand open towards us: nobody is in them. The rising hands of light start from the same places. */
export const LAID = {
  goggles: { x: 520, y: 738, size: 460, roll: -9 },
  size: 384,
  cuff: 0.76, // from the middle of the palm to the open end
  gloves: [
    { side: 'left', x: 1035, y: 772, yaw: 172, pitch: -20, roll: -52, pose: { ...POSE.relaxed, thumb: [30, 16, 10, 20, 16], index: [9, 3, 14, 10], middle: [2, 0, 9, 8], ring: [-4, 8, 30, 18], little: [-15, 3, 16, 12] } },
    { side: 'right', x: 1478, y: 748, yaw: 188, pitch: -20, roll: 22, pose: { ...POSE.relaxed, thumb: [18, 26, 10, 26, 20], index: [5, 10, 34, 20], middle: [1, 2, 12, 10], ring: [-6, 1, 8, 8], little: [-17, 8, 24, 16] } },
  ],
};
const CLOTH = ['#343f96', '#ffb377', '#1a1650']; // night blue in the light of the hot room
const SHADE = '#1c0f3c';
/** Where the open end of a glove lies */
export const cuffOf = ({ x, y, roll }) => { const down = (roll * Math.PI) / 180; return [x - LAID.cuff * LAID.size * Math.sin(down), y + LAID.cuff * LAID.size * Math.cos(down), down]; };
/** Smoke in one slow ribbon */
function smoke(c, x, y, t, { high = 500, much = 1 } = {}) {
  if (much <= 0) return;
  for (let i = 0; i < 16; i++) {
    const v = (i / 16 + t * 0.21) % 1;
    halo(c, x + (8 + 62 * v) * Math.sin(5.2 * v - t * 1.6) + 40 * v, y - high * v ** 0.9, 20 + 80 * v, '#f0c9b0', 0.36 * much * Math.sin(Math.PI * v) ** 0.8, { grain: 0.5 });
  }
}
/** gone 0..1 = everything slides out of the picture below us · fill 0..1 = light runs into the gloves from the fingertips, the hands of light rise out of them · heat 0..1 = smoke over the goggles */
export function onTheTable(c, t, { gone = 0, fill = 0, heat = 1 } = {}) {
  const g = LAID.goggles;
  const away = 700 * gone;
  const [x, y, turned] = [g.x, g.y + away, (g.roll * Math.PI) / 180];
  if (y < H + 0.5 * g.size) {
    const [sheet, q] = page('hook2 goggles on the table');
    const loop = spline([[-440, -20], [-640, -110], [-600, -290], [-260, -370], [200, -372], [560, -300], [640, -130], [440, -30]], 80, false);
    const band = (colour, width, dx, dy) => { q.save(); q.translate(dx, dy); q.strokeStyle = colour; q.lineWidth = width; q.beginPath(); trace(q, loop, false); q.stroke(); q.restore(); };
    form(q, (e) => e.ellipse(x - 0.055 * g.size, y + 0.235 * g.size, 0.55 * g.size, 0.085 * g.size, turned, 0, 7), rgba(SHADE, 0.55));
    q.save(); // the strap lies in a loop behind the frame
    q.translate(x, y);
    q.rotate(turned);
    q.scale(g.size / 960, g.size / 960);
    q.lineCap = 'round';
    band(rgba(SHADE, 0.5), 66, -22, 30);
    band('#171747', 70, 0, 0);
    band(CLOTH[0], 52, 3, -8);
    q.restore();
    c.drawImage(sheet, 0, 0);
    const [frame, e] = page('hook2 goggles in warm light');
    goggles(e, x, y, g.size, { strap: 'none', l: 0.1, r: 1, top: 0.4, shade: 0.9, roll: g.roll });
    e.globalCompositeOperation = 'source-atop';
    form(e, [[0, 0], [W, 0], [W, H], [0, H]], null, sh(x + 0.56 * g.size, y - 60, x + 0.24 * g.size, y + 10, '#ffae6a', 0.8), sh(x - 0.5 * g.size, y + 40, x - 0.1 * g.size, y, '#1a1246', 0.55));
    c.drawImage(frame, 0, 0);
    smoke(c, x + 60, y - 0.2 * g.size, t, { much: heat * (1 - lin(0, 0.4, gone)) });
  }
  if (away > 420) return;
  const laid = LAID.gloves.map((lying) => {
    const glove = { ...lying, y: lying.y + away };
    const [cx, cy, down] = cuffOf(glove);
    return { ...glove, cx, cy, down, options: { kind: 'human', plain: true, girth: 1.14, look: { skin: CLOTH, coat: CLOTH }, sleeve: 30, side: glove.side, yaw: glove.yaw, pitch: glove.pitch, roll: glove.roll, pose: glove.pose, elbow: [cx, cy], l: 0.1, r: 1, top: 0.35, shade: 0.9 } };
  });
  const tip = handAt(laid[0].x, laid[0].y, LAID.size, laid[0].options).index;
  if (gone < 0.3) thread(c, [760, 1200], tip, { t, slack: 0.2, sway: 2, width: 4.6, glow: mix(0.45, 1, fill) * (1 - gone / 0.3) }); // the end of the thread we came along
  for (const { x: px, y: py, cx, cy, down, options } of laid) {
    c.save();
    c.globalAlpha *= 0.55;
    form(c, handPath(px - 0.05 * LAID.size, py + 0.045 * LAID.size, LAID.size, options), SHADE);
    c.restore();
    hand(c, px, py, LAID.size, options);
    const mouth = (grow) => (e) => e.ellipse(cx, cy, (0.196 + grow) * LAID.size, (0.07 + grow) * LAID.size, down, 0, 7);
    form(c, mouth(0), '#6a5fb4');
    form(c, mouth(-0.017), '#0b0e30');
  }
  if (fill > 0 && !gone) lightHands(c, laid.map(({ x: px, y: py, options }) => ({ x: px, y: py, size: LAID.size, options })), { run: fill, glow: fill });
}

// ── hands of light ──
const SHINE = ['#ffab45', '#ffe9ae', '#e0692a'];
/** A soft light inside a shape, smooth, with a little grain in it */
const warm = (x, y, r, colour, alpha) => (q) => {
  const g = q.createRadialGradient(x, y, 0, x, y, r);
  for (const [at, share] of [[0, 1], [0.35, 0.82], [0.7, 0.3], [1, 0]]) g.addColorStop(at, rgba(colour, alpha * share));
  q.fillStyle = g;
  q.fillRect(x - r, y - r, 2 * r, 2 * r);
  orb(x, y, 0.9 * r, colour, 0.35 * alpha)(q);
};
/**
 * Hands made of light: white-hot in the palm and in the fingertips, towards the arm they come apart in grain, their shine lies on what is round them.
 * list = [{ x, y, size, options, fade }], options of hand(), fade = [from, to] in hand lengths below the wrist where they end · run 0..1 = how far the light has come from the fingertips to the arm · glow = how far it shines
 * only: 'behind' | 'before' = what lies behind or in front of a thing that both hold, as in hand()
 */
export function lightHands(ctx, list, { run = 1, glow = 1, only = null } = {}) {
  if (run <= 0) return;
  list.forEach(({ x, y, size, options, fade = [-0.06, 0.62] }, i) => {
    const [sheet, q] = page(`hook2 hand of light ${i}`);
    const look = { ...options, kind: 'human', plain: true, girth: 1.06, sleeve: false, look: { skin: SHINE, coat: SHINE }, only };
    const place = handAt(x, y, size, look);
    const tips = ['thumb', 'index', 'middle', 'ring', 'little'].map((name) => place[name]);
    const [px, py] = place.palm;
    if (only === 'behind') form(q, [place.knuckles.thumb, place.thumb, place.little, place.knuckles.little].map((p) => p.slice(0, 2)), SHINE[0]); // no gap between the thumb and the fingers
    hand(q, x, y, size, look);
    q.globalCompositeOperation = 'source-atop';
    const all = [[0, 0], [W, 0], [W, H], [0, H]];
    form(q, all, null, warm(px, py, 0.6 * size, '#fff0c2', 0.85), ...tips.map(([a, b]) => warm(a, b, 0.21 * size, '#fffaea', 1)));
    const [wx, wy] = place.wrist;
    const [ex, ey] = options.elbow;
    const long = Math.hypot(ex - wx, ey - wy) || 1;
    const along = (far) => [wx + ((ex - wx) / long) * far * size, wy + ((ey - wy) / long) * far * size];
    const front = run < 1 ? mix(-1.3, fade[1], run) : fade[1]; // so far the light has come
    const [gone, m] = page('hook2 hand of light, gone'); // painted apart: the canvas cuts off a turned shading that erases
    form(m, all, null, sh(...along(front), ...along(Math.min(fade[0], front - 0.16)), '#000000', 1));
    q.globalCompositeOperation = 'destination-out';
    q.drawImage(gone, 0, 0);
    if (only !== 'before') halo(ctx, px, py - 0.1 * size, 1.05 * size, P.amber, 0.34 * glow);
    for (const [a, b] of only === 'before' ? tips.slice(0, 1) : tips) halo(ctx, a, b, 0.26 * size, '#ffcf7a', 0.32 * glow * lin(0, 0.3, run)); // in front lies only the thumb
    ctx.drawImage(sheet, 0, 0);
  });
}

// ── your bath as a doll's house, far below ──
const DOLL = { side: 640, high: 760, sill: 70, thick: 46 };
const ROOFS = memo('hook2 roofs', () => {
  const random = prng(77);
  const list = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 2; j++) {
    if (!i && !j) continue;
    list.push({ X: i * 1900 + 240 * random(), Z: -j * 1800 + 240 * random(), w: 520 + 220 * random(), d: 520 + 200 * random(), top: 200 + 700 * random(), tone: random() });
  }
  return list;
});
const rounded = (X, Z, w, d) => Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * 2 * Math.PI;
  const soft = (value) => Math.sign(value) * Math.abs(value) ** 0.6;
  return [X + w * soft(Math.cos(angle)), Z + d * soft(Math.sin(angle))];
});
/**
 * Your bath without its roof, among the roofs of the neighbours, through the lens of the giant (high eye).
 * walls 0..1 = they rise out of the floor · wood 1 = the floor is still the table of the hot room · him(ctx), you(ctx) paint the two at their places
 */
export function dollHouse(ctx, lens, { walls = 1, wood = 0, him, you }) {
  const at = (X, Y, Z) => lens.at(X, Y, Z).slice(0, 2);
  const flatOn = (points, Y = 0) => points.map(([X, Z]) => at(X, Y, Z));
  const box = (X, Z, w, d, top, bottom, [side, front, lid], ...lidLight) => {
    const corners = [[X - w, Z - d], [X + w, Z - d], [X + w, Z + d], [X - w, Z + d]];
    corners.forEach(([a, b], i) => {
      const [c, e] = corners[(i + 1) % 4];
      const middle = [(a + c) / 2, (b + e) / 2];
      if (lens.depth(middle[0] - X, middle[1] - Z) <= 0) return; // turned away from us
      const face = [at(a, bottom, b), at(c, bottom, e), at(c, top, e), at(a, top, b)];
      form(ctx, face, i % 2 ? side : front, sh(...face[0], ...at(a, mix(bottom, top, 0.8), b), '#0c1349', 0.75));
    });
    form(ctx, flatOn(corners, top), lid, ...lidLight);
  };
  ctx.drawImage(memo('hook2 deep', () => plate(W, H, (x, y) => clamp(1 - Math.hypot((x - 980) / 1300, (y - 560) / 800)), [[0, '#0b1140'], [0.45, '#18256e'], [1, '#2f479f']], { grain: 0.3, seed: 12 })), 0, 0);
  const sorted = ROOFS.map((roof) => ({ ...roof, depth: lens.depth(roof.X, roof.Z) })).sort((a, b) => a.depth - b.depth);
  for (const { X, Z, w, d, top, tone } of sorted) {
    const [x, y] = at(X, -top, Z);
    if (x < -500 || x > W + 500 || y < -500 || y > H + 500 || lens.depth(X, Z) > 1500) continue;
    const lid = ['#34489f', '#40479c', '#2d4092'][Math.floor(tone * 3)];
    box(X, Z, w, d, -top, 0, ['#1b2a78', '#152267', lid], sh(...at(X - w, -top, Z + d), ...at(X + w * 0.4, -top, Z - d * 0.4), '#8a78c8', 0.7));
    box(X + w * 0.3, Z - d * 0.2, 90, 90, -top - 160, -top, ['#1b2a78', '#152267', '#5a62b8']);
    if (tone > 0.62 && lens.depth(X, Z) < 500) { // somebody is still up there: a window in the roof, none of them close to us
      const [a, b] = [X - w * 0.4, Z + d * 0.2];
      form(ctx, flatOn([[a - 96, b - 70], [a + 96, b - 70], [a + 96, b + 70], [a - 96, b + 70]], -top), '#ffd88a');
      form(ctx, flatOn([[a - 5, b - 70], [a + 5, b - 70], [a + 5, b + 70], [a - 5, b + 70]], -top), '#a8643c');
      halo(ctx, ...at(a, -top, b), 250 * lens.k, P.amber, 0.5);
    }
  }
  // the floor
  const { side, high, sill, thick } = DOLL;
  const floor = [[-side, -side], [side, -side], [side, side], [-side, side]];
  const lit = Math.round((1 - wood) * 16) / 16;
  const [cx, cy] = at(0, 0, 0);
  halo(ctx, cx, cy, 1300 * lens.k, '#ffcf8a', 0.42 * walls, { flat: 0.8 });
  form(ctx, flatOn(floor), mixHex('#8a473b', '#7d9be6', lit), sh(...at(-side, 0, side), ...at(side * 0.4, 0, -side * 0.2), '#3c5cbc', 0.85 * (1 - wood)), sh(1700, 0, 700, 300, '#e08f4a', 0.9 * wood), sh(100, 1000, 800, 640, '#4a1c46', 0.7 * wood));
  ctx.save(); // the joints between the boards are there first, across them the ones of the tiles
  ctx.strokeStyle = mixHex('#642f3a', '#5675cc', lit);
  ctx.lineWidth = Math.max(1.2, mix(5, 3, wood) * lens.k);
  for (const [across, share] of [[0, 1], [1, 1 - wood]]) {
    if (share <= 0) continue;
    ctx.globalAlpha *= share;
    ctx.beginPath();
    for (let i = -9; i <= 9; i++) trace(ctx, across ? [at(-side, 0, i * 64), at(side, 0, i * 64)] : [at(i * 64, 0, -side), at(i * 64, 0, side)], false);
    ctx.stroke();
  }
  ctx.restore();
  if (wood < 0.6) {
    ctx.save();
    ctx.globalAlpha *= 1 - wood / 0.6;
    // the light of the window lies on the floor
    for (const X of [-150, 150]) form(ctx, flatOn([[X - 130, -520], [X + 130, -520], [X + 230, 120], [X - 30, 120]]), '#ffe3a0', sh(...at(X + 50, 0, 160), ...at(X, 0, -200), '#a9b4ea', 0.9));
    ctx.restore();
  }
  // walls: the two behind stand high, the two in front are cut off low
  if (walls > 0) {
    const run = [[floor[0], floor[1]], [floor[1], floor[2]], [floor[2], floor[3]], [floor[3], floor[0]]].map(([a, b]) => ({ a, b, away: lens.depth((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) })).sort((p, q) => p.away - q.away);
    const outer = (point) => point.map((value) => value * (1 + thick / side));
    const wallOf = ({ a, b, away }, behind) => {
      if (behind !== away < 0) return;
      const top = -(behind ? high : sill) * walls;
      const free = (point) => behind && run.some((other) => other.away >= 0 && (other.a === point || other.b === point)); // here only a low wall goes on
      const out = (point) => (free(point) ? point.map((value, i) => value + (a[i] === b[i] ? Math.sign(value) * thick : 0)) : outer(point)); // cut off square
      const [face, lid] = [[at(a[0], 0, a[1]), at(b[0], 0, b[1]), at(b[0], top, b[1]), at(a[0], top, a[1])], [at(a[0], top, a[1]), at(b[0], top, b[1]), at(out(b)[0], top, out(b)[1]), at(out(a)[0], top, out(a)[1])]];
      for (const point of [a, b]) if (free(point)) { // … and there we see how thick it is
        const [px, pz, qx, qz] = [...point, ...out(point)];
        form(ctx, [at(px, 0, pz), at(px, top, pz), at(qx, top, qz), at(qx, 0, qz)], '#a9a5d6', sh(...at(px, 0, pz), ...at(px, top * 0.9, pz), '#4c5cb4', 0.85));
      }
      if (behind) {
        const warm = a[0] === b[0];
        form(ctx, face, warm ? '#6e88dc' : '#8ba4ec', sh(...face[0], ...at(a[0], top * 0.8, a[1]), '#3f5cbb', 0.7), sh(...face[2], ...at((a[0] + b[0]) / 2, top * 0.5, (a[1] + b[1]) / 2), '#ffe2a8', warm ? 0.25 : 0.7));
        ctx.save();
        ctx.strokeStyle = rgba('#5675cc', 0.8);
        ctx.lineWidth = Math.max(1.2, 5 * lens.k);
        ctx.beginPath();
        for (let y = -96; y > top * 0.62; y -= 96) trace(ctx, [at(a[0], y, a[1]), at(b[0], y, b[1])], false);
        for (let i = 1; i < 14; i++) trace(ctx, [at(mix(a[0], b[0], i / 14), 0, mix(a[1], b[1], i / 14)), at(mix(a[0], b[0], i / 14), top * 0.62, mix(a[1], b[1], i / 14))], false);
        ctx.stroke();
        ctx.restore();
        if (!warm) { // the door to the corridor
          const [p, q] = [0.62, 0.86].map((u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)]);
          form(ctx, [at(p[0], 0, p[1]), at(q[0], 0, q[1]), at(q[0], top * 0.74, q[1]), at(p[0], top * 0.74, p[1])], '#1b2f86', sh(...at(p[0], 0, p[1]), ...at(p[0], top * 0.6, p[1]), '#0f1a58', 0.8));
        }
      } else {
        const o = [out(a), out(b)];
        form(ctx, [at(o[0][0], 0, o[0][1]), at(o[1][0], 0, o[1][1]), at(o[1][0], top, o[1][1]), at(o[0][0], top, o[0][1])], '#2a3f97');
      }
      form(ctx, lid, '#e9ddd2', sh(...lid[0], ...lid[1], '#ffe9b8', 0.8));
    };
    run.forEach((wall) => wallOf(wall, true));
    furniture(ctx, lens, walls);
    you?.(ctx);
    him?.(ctx);
    run.forEach((wall) => wallOf(wall, false));
  }
}
function furniture(ctx, lens, rise) {
  const grown = clamp(rise * 1.8); // each piece swells out of the floor
  const foot = (X, Z, w, d) => rounded(X, Z, w * grown, d * grown);
  const solid = (outline, top, [side, lid], ...light) => {
    const [low, high] = [0, top * rise].map((Y) => outline.map(([X, Z]) => lens.at(X, Y, Z).slice(0, 2)));
    const all = hull([...low, ...high]);
    const [left, right] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
    form(ctx, all, side, sh(left, 0, mix(left, right, 0.6), 0, '#5a6fc0', 0.8));
    form(ctx, high, lid, ...light);
  };
  const [tx, tz] = [-440, 60];
  solid(foot(tx, tz, 170, 380), -150, ['#e8e2ea', '#fffaf0']);
  const water = foot(tx, tz, 128, 336).map(([X, Z]) => lens.at(X, -130 * rise, Z).slice(0, 2));
  form(ctx, water, '#4f8fe0', sh(...lens.at(tx - 128, -130, tz + 300).slice(0, 2), ...lens.at(tx + 100, -130, tz - 100).slice(0, 2), '#2a56b4', 0.9), sh(...lens.at(tx, -130, tz - 336).slice(0, 2), ...lens.at(tx, -130, tz - 120).slice(0, 2), '#ffe9b0', 0.8));
  solid(foot(330, 560, 110, 46), -270, ['#d9d6ea', '#fffaf0']);
  solid(foot(330, 420, 92, 120), -130, ['#d9d6ea', '#fffaf0']);
  form(ctx, foot(330, 412, 56, 78).map(([X, Z]) => lens.at(X, -131 * rise, Z).slice(0, 2)), '#5b78c8');
}

/** The wall of your house, cut open where the camera goes through it: tiles, plaster, brick. x = its middle, hole = height at which the thread runs through */
export function wallCut(ctx, x, hole, w = 460) {
  const layers = [[-0.5, -0.36, '#7f9be8', '#3f5cbb'], [-0.36, -0.2, '#d9cfd6', '#8d86b4'], [-0.2, 0.4, '#8a5470', '#3d2558'], [0.4, 0.5, '#5b4488', '#241b58']];
  for (const [a, b, colour, dark] of layers) form(ctx, [[x + a * w, 0], [x + b * w + 1, 0], [x + b * w + 1, H], [x + a * w, H]], colour, sh(x + b * w, 0, x + mix(b, a, 0.7) * w, 0, dark, 0.8));
  ctx.save();
  ctx.strokeStyle = '#2d1c4c';
  ctx.lineWidth = 9;
  ctx.beginPath();
  for (let row = 0; row < 8; row++) {
    const y = row * 96 + 10;
    trace(ctx, [[x - 0.2 * w, y], [x + 0.4 * w, y]], false);
    trace(ctx, [[x + (row % 2 ? 0 : 0.2) * w, y], [x + (row % 2 ? 0 : 0.2) * w, y + 96]], false);
  }
  ctx.strokeStyle = '#2d1c4c';
  ctx.stroke();
  ctx.restore();
  form(ctx, [[x - w / 2 - 1, hole - 26], [x + w / 2 + 1, hole - 26], [x + w / 2 + 1, hole + 26], [x - w / 2 - 1, hole + 26]], '#140f3a', sh(0, hole + 30, 0, hole - 16, PERSON.base, 0.45));
}

// ── the goggles, from inside ──
const LENS = { off: 0.2432, down: -0.0148, rx: 0.1977, ry: 0.1658 }; // where goggles() has its two glasses, as a share of its size
/** The larger of two heights, and where they meet the corner is filled like the neck between two drops */
const fillet = (a, b, k) => Math.max(a, b) + (k > 0 ? (Math.max(k - Math.abs(a - b), 0) / k) ** 2 * (k / 4) : 0);
/** Outline of the opening of goggles() at (x, y, size): two glasses, joined 0..1 = they run into each other like two drops, only a notch for the nose stays */
export function openingPath(c, x, y, size, joined) {
  const [cy, w, rx, ry] = [y + LENS.down * size, LENS.off * size, LENS.rx * size, LENS.ry * size];
  for (const side of [-1, 1]) {
    trace(c, Array.from({ length: 240 }, (_, i) => {
      const angle = (i / 240) * 2 * Math.PI;
      const soft = (value) => Math.sign(value) * Math.abs(value) ** 0.8;
      return [x + side * w + rx * soft(Math.cos(angle)), cy + ry * soft(Math.sin(angle))];
    }));
  }
  if (joined <= 0) return;
  const k = 0.4 * Math.min(1, 5 * joined);
  const column = (i) => {
    const across = i / 120 - 1; // −1..1 from the middle of one glass to the middle of the other, in steps so small that the bridge is round when it fills the picture
    const glass = Math.max(0, 1 - Math.abs(((1 - Math.abs(across)) * w) / rx) ** 2.5) ** 0.4;
    return [x + across * w, fillet(glass, 0.998 * joined, k * (1 - joined)), fillet(glass, mix(0.58, 0.9, s2(lin(0, 0.8, Math.abs(across)))) * joined, k * (1 - 0.3 * joined))];
  };
  const columns = Array.from({ length: 241 }, (_, i) => column(i));
  trace(c, [...columns.map(([a, up]) => [a, cy - Math.min(0.998, up) * ry]), ...columns.map(([a, , low]) => [a, cy + Math.min(0.998, low) * ry]).reverse()]);
}
/** The dark rim round that opening, everywhere equally wide */
export function openingRim(ctx, x, y, size, joined) {
  const [ring, c] = page('hook2 rim of the opening');
  c.strokeStyle = '#0c1238';
  c.lineWidth = 0.0354 * size;
  c.lineJoin = 'round';
  c.beginPath();
  openingPath(c, x, y, size, joined);
  c.stroke();
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  openingPath(c, x, y, size * 0.9995, joined);
  c.fill();
  ctx.drawImage(ring, 0, 0);
}

// ── a house in San Francisco, straight from the front ──
export const BAY = { x: 560, y: 332, w: 214, h: 262 }; // the one bright window
const SF = { size: [2200, 1300], shift: [140, 110] };
const sfPicture = () => art('sf house', ...SF.size, (c) => withUnit(1.4, () => {
  c.translate(...SF.shift);
  c.drawImage(plate(SF.size[0], 760, (x, y) => y / 760, [[0, '#101a58'], [0.45, '#2c3d96'], [0.8, '#7f7cc4'], [1, '#c4a6c8']], { grain: 0.26, seed: 21 }), -SF.shift[0], -SF.shift[1]);
  // the bridge, only a guess in the fog
  form(c, [[1520, 330], [1520, -20], [1546, -20], [1546, 330]], '#5b66b8', sh(0, 300, 0, 60, '#7f7cc4', 0.9));
  form(c, [[1604, 330], [1604, -20], [1630, -20], [1630, 330]], '#5b66b8', sh(0, 300, 0, 60, '#7f7cc4', 0.9));
  for (const y of [8, 92, 176]) form(c, [[1520, y], [1630, y], [1630, y + 17], [1520, y + 17]], '#5b66b8', sh(0, 300, 0, 60, '#7f7cc4', 0.9));
  c.save();
  c.strokeStyle = rgba('#6d74c0', 0.8);
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(1575, -20);
  c.quadraticCurveTo(1290, 250, 900, 262);
  c.moveTo(1575, -20);
  c.quadraticCurveTo(1860, 250, 2200, 262);
  c.stroke();
  c.restore();
  // the neighbour on the left, lower down the hill
  house(c, -140, 262, 430, 1200, '#24358c', 4);
  // the blind wall on the right, for the type
  form(c, [[838, 262], [2100, 262], [2100, 1200], [838, 1200]], '#3a51ae', sh(840, 0, 1150, 0, '#1d2d80', 0.85), sh(0, 1000, 0, 560, '#22328a', 0.7), orb(840, 380, 620, '#8a78b8', 0.5));
  for (let y = 292; y < 1200; y += 30) form(c, [[838, y], [2100, y], [2100, y + 2.5], [838, y + 2.5]], '#2c4099');
  form(c, [[826, 240], [2100, 240], [2100, 268], [826, 268]], '#5d73cc', sh(0, 268, 0, 246, '#22328a', 0.8));
  // your customer's house
  const [x0, x1] = [262, 858];
  form(c, [[x0, 90], [x1, 90], [x1, 1200], [x0, 1200]], '#5c74d0', sh(x0, 0, x0 + 260, 0, '#2b3f9c', 0.85), sh(0, 1100, 0, 640, '#26388f', 0.85));
  for (let y = 128; y < 1200; y += 24) form(c, [[x0, y], [x1, y], [x1, y + 2], [x0, y + 2]], '#4560bd');
  form(c, [[x0 - 26, 40], [x1 + 26, 40], [x1 + 12, 78], [x0 - 12, 78]], '#8ea2ee', sh(0, 80, 0, 46, '#3c53b2', 0.9));
  form(c, [[x0 - 8, 78], [x1 + 8, 78], [x1 + 8, 104], [x0 - 8, 104]], '#3c53b2');
  for (let x = x0 + 14; x < x1 - 20; x += 52) form(c, [[x, 78], [x + 24, 78], [x + 20, 124], [x + 6, 124]], '#8ea2ee', sh(0, 126, 0, 84, '#3c53b2', 0.8));
  // the bay: a middle and two sides that turn away
  const { x, w } = BAY;
  const [a, b, d, e] = [x - w / 2 - 118, x - w / 2 - 30, x + w / 2 + 30, x + w / 2 + 118];
  const wing = (p, q, y0, y1, drop) => [[p, y0 + (p === a || p === e ? drop : 0)], [q, y0 + (q === a || q === e ? drop : 0)], [q, y1 - (q === a || q === e ? drop : 0)], [p, y1 - (p === a || p === e ? drop : 0)]];
  for (const [p, q, colour] of [[a, b, '#4a63c2'], [b, d, '#7f96ea'], [d, e, '#6a82da']]) form(c, wing(p, q, 146, 1200, 14), colour, sh(0, 1100, 0, 560, '#26388f', 0.8), p === a && sh(a, 0, b, 0, '#2b3f9c', 0.9));
  for (const [y0, y1] of [[140, 172], [494, 522], [560, 580], [842, 872]]) for (const [p, q, colour] of [[a, b, '#6d84da'], [b, d, '#b3c1f8'], [d, e, '#98aaf0']]) form(c, wing(p, q, y0, y1, 6), colour, sh(0, y1, 0, y0, '#4a63c2', 0.8));
  for (const [y0, y1] of [[200, 462], [596, 832]]) {
    for (const [p, q] of [[a + 20, b - 16], [d + 16, e - 20]]) {
      form(c, wing(p - 7, q + 7, y0 - 8, y1 + 8, 0), '#a9b8f4');
      form(c, wing(p, q, y0, y1, 0), '#16246e', sh(p, y0, q, y1, '#4a5fbe', 0.7));
      form(c, wing(p, q, (y0 + y1) / 2 - 4, (y0 + y1) / 2 + 4, 0), '#a9b8f4');
    }
    form(c, [[x - w / 2 - 12, y0 - 12], [x + w / 2 + 12, y0 - 12], [x + w / 2 + 12, y1 + 12], [x - w / 2 - 12, y1 + 12]], '#d5dcfb');
    form(c, [[x - w / 2, y0], [x + w / 2, y0], [x + w / 2, y1], [x - w / 2, y1]], '#16246e', sh(x - w / 2, y0, x + w / 2, y1, '#4a5fbe', 0.8));
    form(c, [[x - 5, y0], [x + 5, y0], [x + 5, y1], [x - 5, y1]], '#d5dcfb');
  }
  // the hill
  form(c, [[-140, 1010], [2100, 860], [2100, 1300], [-140, 1300]], '#1a2873', sh(0, 900, 0, 1100, '#5a62b4', 0.6));
}), 1.4);
function house(c, x0, y0, w, bottom, colour, count) {
  form(c, [[x0, y0], [x0 + w, y0], [x0 + w, bottom], [x0, bottom]], colour, sh(0, bottom, 0, y0 + 200, '#17246c', 0.8));
  form(c, [[x0 - 10, y0 - 22], [x0 + w + 6, y0 - 22], [x0 + w + 6, y0 + 8], [x0 - 10, y0 + 8]], '#5369c0');
  for (let i = 0; i < count; i++) form(c, (q) => q.rect(x0 + 186 + (i % 2) * 118, y0 + 90 + Math.floor(i / 2) * 260, 72, 150), '#101a58', sh(x0 + 186, y0 + 90, x0 + 400, y0 + 400, '#3c52b0', 0.6));
}
/** A bank of fog: round billows with a lit edge, below them it is solid */
const fogBank = (i) => art(`sf fog ${i}`, 1900, 620, (c) => {
  const random = prng(31 + i);
  for (const [row, colour, lit] of [[0, '#8f8bcb', '#c9bce2'], [1, '#aaa2d6', '#e6d3e4'], [2, '#c3b7df', '#f6e4e2']]) {
    const billows = Array.from({ length: 17 }, (_, k) => {
      const u = (k + 0.5 * random()) / 16.5;
      return [130 + 1640 * u, 300 + 90 * row - 120 * Math.sin(Math.PI * u) * (0.6 + 0.4 * random()), (74 + 58 * random()) * (0.72 + 0.28 * Math.sin(Math.PI * clamp(u, 0.04, 0.96)))]; // never so small that one floats alone
    });
    form(c, (q) => {
      for (const [x, y, r] of billows) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }
      q.moveTo(130, 310 + 90 * row);
      q.lineTo(1770, 310 + 90 * row);
      q.lineTo(1640, 600);
      q.lineTo(260, 600);
      q.closePath();
    }, colour, sh(0, 44 + 90 * row, 0, 420 + 90 * row, lit)); // it begins above the highest billow: where a shading begins inside a shape, a hairline runs through it
  }
});
/** window(ctx, { w, h }) paints into the bright window, origin in its middle · fog 0..1 · words(ctx) paints on the blind wall */
export function sanFrancisco(ctx, { t, fog = 1, inside, words }) {
  ctx.drawImage(sfPicture(), -SF.shift[0], -SF.shift[1], ...SF.size);
  const { x, y, w, h } = BAY;
  const banks = [[1, 2350, 1020, -30, 1, 1], [0, 1330, 1075, 24, 1, 1.15], [2, 1900, 1140, 46, 1, 1.35], [0, 1540, 210, 26, 0.92, 0.62]];
  const drift = ([i, x0, y0, speed, alpha, size]) => {
    ctx.save();
    ctx.globalAlpha *= alpha * fog;
    const place = ((((x0 + speed * t) % 3600) + 3600) % 3600) - 1000;
    ctx.drawImage(fogBank(i), place - 950 * size, y0 - 310 * size, 1900 * size, 620 * size);
    ctx.restore();
  };
  ctx.save(); // high up it lies behind the wall, in front of the bridge
  ctx.beginPath();
  ctx.rect(858, -200, 1400, 440);
  ctx.clip();
  drift(banks[3]);
  ctx.restore();
  words?.(ctx);
  halo(ctx, x, y, 560, P.amber, 0.5);
  form(ctx, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], '#ffc869', orb(x, y + 20, 190, '#fff3c8', 1), (c) => {
    c.translate(x, y);
    inside?.(c, { w, h });
  });
  form(ctx, [[x - 5, y - h / 2], [x + 5, y - h / 2], [x + 5, y + h / 2], [x - 5, y + h / 2]], '#6a4a5c');
  halo(ctx, x, y, 300, P.amber, 0.2 + 0.04 * Math.sin(t * 1.9), { grain: 0 });
  drift(banks[0]);
  drift(banks[1]);
  drift(banks[2]);
}

// ── the fog that passes ──
/** Its front lies at x = front and still has the light of the evening. Towards night it gets dark, behind that it thins out in grain. */
export const PASSING = { w: 2500, h: 1300, front: 330, night: 1120 };
const passing = () => art('hook2 fog that passes', PASSING.w, PASSING.h, (c) => {
  const { w, h, front, night } = PASSING;
  const random = prng(126);
  const DARK = '#423c8e';
  for (const [offset, big, colour, lit] of [[0, 150, '#807cc2', '#cdc1e6'], [170, 180, '#8a83c8', '#dccde6'], [370, 215, '#8079c0', '#cfc0e2']]) {
    const billows = Array.from({ length: 11 }, (_, k) => [front + offset + 70 * Math.sin(k * 2.4 + offset) + 40 * (random() - 0.5), (k * (h + 160)) / 10 - 80 + 50 * (random() - 0.5), big * (0.72 + 0.5 * random())]);
    form(c, (q) => {
      for (const [x, y, r] of billows) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }
      q.rect(front + offset, -10, night - front - offset, h + 20);
    }, colour, sh(front + offset - 1.5 * big, 0, front + offset + 1.1 * big, 0, lit, 0.9));
    for (const [x, y, r] of billows) if (random() < 0.6) form(c, (q) => q.arc(x, y, r, 0, 7), null, sh(x - 0.8 * r, y - r, x + 0.1 * r, y + 0.1 * r, lit, 0.7)); // each billow bulges
  }
  form(c, [[front + 430, 0], [night, 0], [night, h], [front + 430, h]], null, sh(night - 40, 0, front + 440, 0, DARK));
  form(c, [[night - 1, 0], [w, 0], [w, h], [night - 1, h]], null, sh(night - 1, 0, night + 260, 0, DARK));
  for (let k = 0; k < 34; k++) { // it does not end in a line, it tears into wisps
    const u = k / 33;
    const [x, y] = [mix(night - 120, w - 560, u ** 1.15), ((k * 0.618) % 1) * h];
    const [r, long] = [mix(250, 120, u) * (0.75 + 0.5 * random()), mix(420, 560, random())];
    const colour = mixHex(DARK, '#5f58ae', Math.round(6 * random()) / 6);
    for (let j = 0; j < 7; j++) orb(x + (j / 6) * long, y + 30 * Math.sin(j * 0.9 + k), r * (0.45 + 0.55 * Math.sin((Math.PI * (j + 0.6)) / 7)), colour, mix(1, 0.6, u))(c);
  }
});
/** The fog bank whose front stands at x = edge */
export function fogThatPasses(ctx, edge) {
  ctx.drawImage(passing(), edge - PASSING.front, (H - PASSING.h) / 2);
}
