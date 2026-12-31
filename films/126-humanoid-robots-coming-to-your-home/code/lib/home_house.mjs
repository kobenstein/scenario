// Your house from outside: narrow, two floors, the deep blue door on its porch, one warm window. It is a solid thing, seen from any side by a camera.
// The door, the lamp, the bell and the boards are those of frontDoor(), the window upstairs is the one of bath().
import { blob, canvas, clamp, form, freeze, halo, limb, memo, mix, mixHex, orb, orbIn, P, plate, rgba, sh, type, withUnit } from '../../../../bausatz/index.mjs';
import { box, smooth } from './home_stage.mjs';
import { FRONT, LEAF, leafMap, paintLeaf } from './home_door.mjs';
import { GLOW, lightOf } from './home_light.mjs';
import { bell } from './home_rings.mjs';

const MIDDLE = 0.7;
/** Metres. y = 0 is the floor of the porch, Z = 1.25 the front wall, the door stands in x = 0 as in frontDoor() */
export const HOUSE = {
  x: [-3.9, 5.3], front: FRONT.wall, back: 12.4, ground: -0.6, eaves: 10.4, ridge: 17.8, middle: MIDDLE, over: 0.55, fore: 0.5,
  window: { x: [-0.85, 2.25], y: [8.75, 13.56] }, porch: { Z: -2.3, low: 7.05, high: 8.05, x: [-4.35, 5.75], posts: [-3.68, 5.08] },
  steps: { x: [-1.8, 1.8], Z: -3.35 }, chimney: { x: [2.3, 3.3], Z: [8.6, 9.7], top: 18.6 },
};
const SLOPE = (HOUSE.ridge - HOUSE.eaves) / (HOUSE.x[1] - MIDDLE);
const roofAt = (x) => HOUSE.ridge - SLOPE * Math.abs(x - MIDDLE);

// ── cameras ──
/**
 * A camera that looks at the spot at = [x, y, Z] from the side and from above. at lands on the screen at px, with k px per metre there.
 * yaw = degrees we have walked around it (positive = we see its right side, negative = its left one), pitch = degrees we look down, f = focal length in px.
 */
export function lens({ yaw = 0, pitch = 0, at = [MIDDLE, 0, 1.25], px = [960, 800], k = 40, f = 3200 }) {
  const [a, b] = [(yaw * Math.PI) / 180, (pitch * Math.PI) / 180];
  const [ca, sa, cb, sb] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b)];
  const away = f / k;
  const depth = (x, y, Z) => {
    const [u, v, w] = [x - at[0], y - at[1], Z - at[2]];
    const [across, along] = [u * ca + w * sa, w * ca - u * sa];
    return [across, v * cb + along * sb, Math.max(0.3, away + along * cb - v * sb)];
  };
  const world = (across, up, deep) => {
    const [v, along] = [up * cb - deep * sb, up * sb + deep * cb];
    return [across * ca - along * sa, v, across * sa + along * ca];
  };
  return {
    pt(x, y, Z) { const [u, v, w] = depth(x, y, Z); return [px[0] + (u * f) / w, px[1] - (v * f) / w]; },
    scale: (x, y, Z) => f / depth(x, y, Z)[2],
    eye: world(0, 0, -away).map((value, i) => value + at[i]),
    way: (X, Y) => world((X - px[0]) / f, -(Y - px[1]) / f, 1),
  };
}
/** The camera of a room (stage of the kit) with the same abilities */
export const asLens = (S) => ({ pt: S.pt, scale: (x, y, Z) => S.k(Z), eye: [S.x, S.h, -S.d], way: (X, Y) => [(X - S.cx) / S.f, -(Y - S.yh) / S.f, 1] });

// ── faces ──
const minus = (a, b) => a.map((value, i) => value - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Is a face, given clockwise as seen from outside, turned towards us? */
const facing = (V, face) => {
  const points = face.map((q) => V.pt(...q));
  return points.reduce((sum, [x, y], i) => { const [u, v] = points[(i + 1) % points.length]; return sum + x * v - u * y; }, 0) > 0;
};
/** Fills a flat face, its light worked out for every point: value([x, y, Z]) → 0..1 */
export function surface(ctx, V, face, value, stops, options = {}) {
  const outline = face.map((q) => V.pt(...q));
  const [xs, ys] = [0, 1].map((axis) => outline.map((q) => q[axis]));
  const [left, top] = [Math.max(-300, Math.floor(Math.min(...xs)) - 2), Math.max(-300, Math.floor(Math.min(...ys)) - 2)];
  const [right, bottom] = [Math.min(2500, Math.max(...xs) + 2), Math.min(1600, Math.max(...ys) + 2)];
  if (right - left < 1 || bottom - top < 1) return;
  const normal = cross(minus(face[1], face[0]), minus(face[2], face[0]));
  const plane = dot(normal, minus(face[0], V.eye));
  const picture = plate(right - left, bottom - top, (x, y) => {
    const way = V.way(left + x, top + y);
    const reach = plane / (dot(normal, way) || 1e-6);
    return reach > 0 ? value(way.map((part, i) => V.eye[i] + part * reach)) : 0;
  }, stops, { grain: 0.42, step: 4, ...options });
  form(ctx, outline, null, (c) => c.drawImage(picture, left, top));
}

const wallFace = (x0, y0, x1, y1, Z = HOUSE.front) => [[x0, y1, Z], [x1, y1, Z], [x1, y0, Z], [x0, y0, Z]];
const lying = (x0, Z0, x1, Z1, y) => [[x0, y, Z1], [x1, y, Z1], [x1, y, Z0], [x0, y, Z0]];
const { lamp: LAMP, bell: BELL } = FRONT;

/** Light of the lamp beside the door at a point, as on the boards of frontDoor() */
const lampAt = ([x, y, Z]) => {
  const r = Math.hypot(x - LAMP.x, (y - LAMP.y) * 0.86, (Z - HOUSE.front) * 0.8);
  return 0.6 * Math.exp(-((r / 2.9) ** 1.25)) + 0.32 * Math.exp(-r / 0.55);
};
/** Metres from a point to the glass upstairs */
const fromWindow = ([x, y]) => Math.hypot(Math.max(HOUSE.window.x[0] - x, 0, x - HOUSE.window.x[1]), Math.max(HOUSE.window.y[0] - y, 0, y - HOUSE.window.y[1]));

/** Colours of the slates, dark to lit */
const slates = (L) => [[0, mixHex(L.wall[0][1], P.ink, 0.35)], [0.3, mixHex(L.wall[1][1], P.ink, 0.12)], [0.62, mixHex(L.wall[2][1], L.shadow, 0.35)], [1, mixHex(L.wall[3][1], L.key, 0.25)]];

function paintHouse(ctx, V, L, lamp) {
  const { x: [x0, x1], front, back, ground, eaves, ridge, porch, steps, chimney, over, fore } = HOUSE;
  const px = V.scale(0, 3, front);
  const quad = (face, colour, ...steps_) => form(ctx, face.map((q) => V.pt(...q)), colour, ...steps_);
  const at = (x, y, Z = front) => V.pt(x, y, Z);
  const night = L.facade[0][1];
  const lip = lamp || L.sun ? L.key : L.cool;
  const [dark, base, bright] = L.casing;
  const lit = Math.max(lamp, L.sun);
  const edge = mixHex(base, bright, 0.25 + 0.75 * lit);

  // ── body: side walls, slates, chimney ──
  for (const [x, face, level] of [[x0, [[x0, eaves, back], [x0, eaves, front], [x0, ground, front], [x0, ground, back]], L.outside * 1.35 + 0.62 * L.sun], [x1, [[x1, eaves, front], [x1, eaves, back], [x1, ground, back], [x1, ground, front]], L.outside * 0.55]]) {
    if (!facing(V, face)) continue;
    surface(ctx, V, face, ([, y, Z]) => level * (1.08 - 0.03 * (Z - front)) - 0.1 * smooth(3.5, 0, eaves - y) * (L.sun ? 2 : 0.6), L.facade, { seed: 25 });
    if (px * 0.3 > 4) for (let y = 0; y < eaves; y += 0.3) quad([[x, y + 0.03, front], [x, y + 0.03, back], [x, y, back], [x, y, front]], rgba(night, 0.42));
    const pane = (a, b, colour) => quad([[x, 12.2 - 3, a], [x, 12.2 - 3, b], [x, 6.2, b], [x, 6.2, a]], colour); // one dark window on the side
    pane(6.1, 8.1, mixHex(base, night, 0.45)); pane(6.25, 7.95, mixHex(L.wall[2][1], night, 0.4));
    quad([[x, 7.72, 6.2], [x, 7.72, 8], [x, 7.64, 8], [x, 7.64, 6.2]], mixHex(base, night, 0.45));
  }
  const low = roofAt(x0 - over);
  const slope = (s) => { const x = s < 0 ? x0 - over : x1 + over; const [a, b] = s < 0 ? [back + fore, front - fore] : [front - fore, back + fore]; return [[MIDDLE, ridge, a], [MIDDLE, ridge, b], [x, low, b], [x, low, a]]; };
  for (const s of [-1, 1]) {
    const face = slope(s);
    if (!facing(V, face)) continue;
    const level = s < 0 ? 0.52 + 0.3 * L.sun : 0.2 + 0.1 * L.sun;
    surface(ctx, V, face, ([x, , Z]) => level + 0.13 * (1 - Math.abs(x - MIDDLE) / 5) - 0.012 * Z, slates(L), { seed: 26, grain: 0.5 });
    const rows = 17;
    if (px > 14) for (let i = 1; i < rows; i++) { const u = i / rows; const [x, y] = [mix(MIDDLE, face[2][0], u), mix(ridge, low, u)]; quad([[x, y, face[2][2]], [x, y, face[3][2]], [x, y - 0.05, face[3][2]], [x, y - 0.05, face[2][2]]], rgba(night, 0.5)); }
    quad([[face[2][0], low, face[2][2]], [face[2][0], low, face[3][2]], [face[2][0], low - 0.16, face[3][2]], [face[2][0], low - 0.16, face[2][2]]], mixHex(base, night, s < 0 ? 0.25 : 0.6));
  }
  {
    const { x: [a, b], Z: [z0, z1], top } = chimney;
    const block = (grow, y0, y1) => {
      const [xa, xb, za, zb] = [a - grow, b + grow, z0 - grow, z1 + grow];
      const [shade, body, gleam] = [mixHex(L.facade[1][1], night, 0.4), mixHex(L.facade[2][1], L.shadow, 0.3), mixHex(L.cool, L.key, L.sun)];
      const faces = [[[xa, y1, zb], [xa, y1, za], [xa, y0, za], [xa, y0, zb]], [[xb, y1, za], [xb, y1, zb], [xb, y0, zb], [xb, y0, za]], [[xa, y1, zb], [xb, y1, zb], [xb, y1, za], [xa, y1, za]], wallFace(xa, y0, xb, y1, za)];
      faces.forEach((face, i) => { if (facing(V, face)) quad(face, [mixHex(body, gleam, 0.3), shade, mixHex(body, gleam, 0.45), body][i], i === 3 && sh(...at(xa, y1, za), ...at(mix(xa, xb, 0.6), y1, za), gleam, 0.55)); });
    };
    block(0, roofAt(b) - 0.4, top); block(0.12, top, top + 0.3);
  }

  // ── the front ──
  const gable = [[MIDDLE, ridge, front], [x1, eaves, front], [x1, ground, front], [x0, ground, front], [x0, eaves, front]];
  const daylight = ([x, y]) => L.sun * (y < porch.low ? 1 - smooth(-0.1, 0.1, y - 4.4 + 0.42 * (x - 1.2)) : 1 - 0.75 * (1 - smooth(0.2, 0.55, (roofAt(x) - y) / 1.9)));
  surface(ctx, V, gable, (p) => {
    const under = p[1] < porch.high - 0.3;
    const cool = L.outside * (under ? 0.92 : 1.05 + 0.16 * (1 - (p[0] - x0) / (x1 - x0))) * (0.72 + 0.28 * smooth(0, 1.1, roofAt(p[0]) - p[1]));
    return cool + 0.5 * daylight(p) + (under ? lamp * lampAt(p) : 0);
  }, L.facade, { seed: 21 });
  if (px * 0.3 > 4) {
    for (let y = ground; y < ridge; y += 0.3) {
      const half = y > eaves ? (ridge - y) / SLOPE : (x1 - x0) / 2;
      const warm = lamp * (y < porch.low ? clamp(lampAt([LAMP.x - 1, y, front]) * 2) : 0);
      quad(wallFace(MIDDLE - half, y, MIDDLE + half, y + 0.034), rgba(night, 0.5));
      quad(wallFace(MIDDLE - half, y - 0.02, MIDDLE + half, y), rgba(mixHex(L.cool, lip, warm), 0.1 + 0.22 * Math.max(warm, 0.6 * L.sun)));
    }
  }
  // corner boards, then the edge of the roof that stands out over the wall
  for (const x of [x0, x1 - 0.22]) quad(wallFace(x, 0, x + 0.22, Math.min(roofAt(x), roofAt(x + 0.22))), mixHex(base, night, 0.3), sh(...at(x0, 3), ...at(MIDDLE, 3), mixHex(base, L.cool, 0.4), 0.7));
  const zf = front - fore;
  for (const s of [-1, 1]) {
    const x = s < 0 ? x0 - over : x1 + over;
    const strip = (from, to, Z = zf) => [[MIDDLE, ridge - from, Z], [x, low - from, Z], [x, low - to, Z], [MIDDLE, ridge - to, Z]];
    const wallEdge = s < 0 ? x0 : x1;
    quad([[MIDDLE, ridge - 0.5, front], [wallEdge, eaves - 0.5, front], [wallEdge, eaves - 1.35, front], [MIDDLE, ridge - 1.35, front]], rgba(night, 0.45)); // its shade on the boards
    quad(strip(0.62, 0.9), mixHex(dark, night, 0.45));
    quad(strip(0, 0.66), mixHex(base, dark, s < 0 ? 0.1 : 0.55), sh(...at(MIDDLE, ridge, zf), ...at(mix(MIDDLE, x, 0.9), low, zf), s < 0 ? mixHex(L.cool, L.key, 0.3 + 0.7 * L.sun) : base, 0.55));
    quad(strip(-0.1, 0.05), mixHex(slates(L)[2][1], L.cool, s < 0 ? 0.5 : 0.15));
  }
  paintGlass(ctx, V, L, 0);

  // ── porch: floor, door, lamp ──
  const [p0, p1] = [x0, x1];
  if (facing(V, lying(p0, porch.Z, p1, front, 0))) {
    surface(ctx, V, lying(p0, porch.Z, p1, front, 0), ([x, , Z]) => {
      const r2 = (x - LAMP.x) ** 2 + LAMP.y ** 2 + (Z - LAMP.Z) ** 2;
      return L.outside + 0.42 * L.sun + lamp * 0.8 * (LAMP.y ** 2 / r2) ** 1.5;
    }, L.porch, { seed: 22 });
    if (px > 18) for (let x = p0 + 0.34; x < p1; x += 0.34) quad(lying(x, porch.Z, x + 0.03, front, 0), rgba(night, 0.45));
    quad(lying(FRONT.mat.x[0], FRONT.mat.Z[0], FRONT.mat.x[1], FRONT.mat.Z[1], 0), mixHex('#d8c096', L.air, 0.42));
    for (let i = 0; i < 13; i += 2) quad(lying(mix(...FRONT.mat.x, i / 13), FRONT.mat.Z[0], mix(...FRONT.mat.x, (i + 1) / 13), FRONT.mat.Z[1], 0), mixHex('#24358f', L.shadow, 0.45));
  }
  const half = LEAF.width / 2;
  const c = LEAF.casing;
  const panel = (a, b, d, e, colour, ...more) => quad(wallFace(a, b, d, e), colour, ...more);
  panel(-half - c - 0.18, 0, -half - c, LEAF.fan[1] + c, rgba(night, 0.5));
  panel(-half - c, 0, half + c, LEAF.fan[1] + c, base, sh(...at(half + c, 4), ...at(-half, 4), edge, 0.9), sh(...at(-half - c, 0), ...at(-half + 0.1, 0), dark, 0.9));
  panel(-half, 0, half, LEAF.fan[1], dark);
  const dim = 0.3 * (1 - lit);
  const tones = { dark: mixHex(L.door.dark, L.shadow, dim), base: mixHex(L.door.base, L.shadow, dim), lit: mixHex(L.door.lit, L.door.base, dim), brass: L.brass };
  paintLeaf(ctx, leafMap(V, { Z: front }), tones);
  for (const i of [0, 1, 2]) panel(-half + 0.1 + (i * 2.86) / 3, LEAF.fan[0], -half + 0.04 + ((i + 1) * 2.86) / 3, LEAF.fan[1] - 0.06, mixHex(L.wall[2][1], night, 0.55));
  bell(ctx, ...at(BELL.x, BELL.y), Math.max(1.4, BELL.r * px), { brass: L.brass, light: -1.2 });
  const [lx, ly] = V.pt(LAMP.x, LAMP.y, LAMP.Z);
  const r = Math.max(1.6, LAMP.r * px);
  form(ctx, (q) => blob(q, limb([at(LAMP.x, LAMP.y + 0.42), [mix(at(LAMP.x, 5)[0], lx, 0.7), ly - 2.1 * r], [lx, ly - 1.2 * r]], [0.12 * r, 0.12 * r, 0.12 * r], 14)), L.brass[0]);
  if (lamp) halo(ctx, lx, ly, r * 7, P.g3, 0.55);
  form(ctx, (q) => q.arc(lx, ly, r, 0, 7), lamp ? '#fff6d8' : L.white[1], orbIn(lx, ly, r * 1.02, lamp ? P.g2 : L.white[0], 0.95, 1.1));
  form(ctx, box(lx - 0.5 * r, ly - 1.25 * r, lx + 0.5 * r, ly - 0.82 * r), L.brass[0]);
  { // the bush in its pot
    const [bx, by] = V.pt(-2.95, 1.36, 0.3);
    const [, foot] = V.pt(-2.95, 0, 0.3);
    const R = 0.56 * px;
    form(ctx, [[bx - 0.3 * px, foot - 0.5 * px], [bx + 0.3 * px, foot - 0.5 * px], [bx + 0.22 * px, foot], [bx - 0.22 * px, foot]], mixHex(L.facade[1][1], L.wood[1], 0.5), sh(bx + 0.32 * px, 0, bx - 0.05 * px, 0, lip, 0.4 * lit));
    form(ctx, (q) => q.arc(bx, by, R, 0, 7), mixHex(L.facade[1][1], '#1c5a68', 0.45), sh(bx - R, by + R * 0.8, bx + R * 0.35, by - R * 0.2, mixHex(night, '#0c2a3a', 0.45)), sh(bx + R, by - R * 0.75, bx + R * 0.2, by, mixHex(L.key, L.wood[2], 0.25), 0.8 * lit));
  }

  // ── porch: edge, steps, roof, posts, railing ──
  const deck = mixHex(L.porch[1][1], L.casing[0], 0.5);
  quad(wallFace(p0, ground, p1, -0.16, porch.Z), mixHex(night, P.ink, 0.35));
  quad(wallFace(p0 - 0.1, -0.18, p1 + 0.1, 0, porch.Z), deck, sh(...at(LAMP.x, 0, porch.Z), ...at(-4, 0, porch.Z), lip, 0.55 * lit), sh(...at(p0, 0, porch.Z), ...at(p0 + 3, 0, porch.Z), L.cool, 0.25));
  const depth = (porch.Z - steps.Z) / 3;
  for (let i = 0; i < 3; i++) {
    const [y, z0] = [-0.15 * (i + 1), porch.Z - depth * (i + 1)];
    const warm = lit * (0.75 - 0.12 * i);
    const face = lying(steps.x[0], z0, steps.x[1], z0 + depth, y);
    if (facing(V, face)) quad(face, mixHex(deck, lip, 0.55 * warm), sh(...at(steps.x[0], y, z0), ...at(1, y, z0), deck, 0.9));
    quad(wallFace(steps.x[0], y - 0.15, steps.x[1], y, z0), mixHex(deck, night, 0.45), sh(...at(steps.x[1], y, z0), ...at(steps.x[0], y, z0), mixHex(deck, lip, 0.3 * warm), 0.8));
  }
  const [r0, r1] = porch.x;
  const topFace = [[r0, porch.high, front], [r1, porch.high, front], [r1, porch.low + 0.28, porch.Z - 0.2], [r0, porch.low + 0.28, porch.Z - 0.2]];
  const under = [[r0, porch.low, porch.Z - 0.2], [r1, porch.low, porch.Z - 0.2], [r1, porch.low + 0.1, front], [r0, porch.low + 0.1, front]];
  if (facing(V, under)) {
    surface(ctx, V, under, ([x, , Z]) => L.outside * 0.5 + 0.35 * L.sun + lamp * 0.85 * (3 / ((x - LAMP.x) ** 2 + 3 + (Z - LAMP.Z) ** 2)) ** 1.2, L.porch, { seed: 27 });
    if (px > 18) for (let x = r0 + 0.5; x < r1; x += 0.5) quad([[x, porch.low, porch.Z - 0.2], [x + 0.03, porch.low, porch.Z - 0.2], [x + 0.03, porch.low + 0.1, front], [x, porch.low + 0.1, front]], rgba(night, 0.5));
  }
  if (facing(V, topFace)) {
    surface(ctx, V, topFace, ([x, , Z]) => 0.4 + 0.3 * L.sun - 0.02 * x + 0.28 * Math.exp(-Math.abs(x - MIDDLE) / 2.6) * (L.lamp ? 1 : 0) * smooth(-2.6, 1.2, Z), slates(L), { seed: 28, grain: 0.5 });
    if (px > 14) for (let i = 1; i < 6; i++) { const u = i / 6; const [y, Z] = [mix(topFace[0][1], topFace[2][1], u), mix(front, porch.Z - 0.2, u)]; quad([[r0, y, Z], [r1, y, Z], [r1, y - 0.05, Z], [r0, y - 0.05, Z]], rgba(night, 0.5)); }
  }
  quad(wallFace(r0, porch.low, r1, porch.low + 0.3, porch.Z - 0.2), mixHex(base, dark, 0.35), sh(...at(r0, 7, porch.Z), ...at(mix(r0, r1, 0.7), 7, porch.Z), mixHex(L.cool, L.key, 0.8 * L.sun), 0.5));
  const post = (x, wide, y0, y1, Z = porch.Z + 0.2, glow = 1) => {
    const inner = x < LAMP.x ? 1 : -1; // the side that looks at the lamp
    quad(wallFace(x - wide / 2, y0, x + wide / 2, y1, Z), mixHex(base, dark, 0.45), sh(...at(x + (inner * wide) / 2, 3, Z), ...at(x - (inner * wide) / 4, 3, Z), mixHex(base, bright, lit), 0.9 * glow), sh(...at(x - (inner * wide) / 2, 3, Z), ...at(x, 3, Z), dark, 0.7));
  };
  const Zr = porch.Z + 0.2;
  for (const [a, b] of [[porch.posts[0], steps.x[0] - 0.15], [steps.x[1] + 0.15, porch.posts[1]]]) {
    if (px > 12) for (let x = a + 0.3; x < b - 0.1; x += 0.28) post(x, 0.07, 0.1, 0.95, Zr, 0.6);
    quad(wallFace(a, 0.92, b, 1.03, Zr), mixHex(base, dark, 0.2), sh(...at(LAMP.x, 1, Zr), ...at(LAMP.x - 5, 1, Zr), edge, 0.8 * lit));
    quad(wallFace(a, 0.08, b, 0.16, Zr), mixHex(base, dark, 0.5));
    for (const x of [a, b]) if (!porch.posts.includes(x)) post(x, 0.16, 0, 1.12, Zr);
  }
  for (const x of porch.posts) { post(x, 0.3, 0, porch.low); post(x, 0.44, porch.low - 0.24, porch.low); post(x, 0.42, 0, 0.24); }
}

/** The window upstairs, parted like the one in your bathroom. on = 1: lit, with its shine on the boards around it */
function paintGlass(ctx, V, L, on) {
  const { x: [x0, x1], y: [y0, y1] } = HOUSE.window;
  const Z = HOUSE.front;
  const at = (x, y) => V.pt(x, y, Z);
  const piece = (a, b, c, d, colour, ...steps) => form(ctx, [at(a, d), at(c, d), at(c, b), at(a, b)], colour, ...steps);
  const k = V.scale(MIDDLE, y0, Z);
  const night = L.facade[0][1];
  const [low, , bright, top] = on ? GLOW.gold.slice(1).map(([, colour]) => colour) : [];
  if (on) {
    const { x, eaves, ridge } = HOUSE;
    const wall = [[MIDDLE, ridge - 0.7, Z], [x[1], eaves - 0.7, Z], [x[1], HOUSE.porch.high + 0.02, Z], [x[0], HOUSE.porch.high + 0.02, Z], [x[0], eaves - 0.7, Z]];
    surface(ctx, V, wall, (p) => Math.exp(-fromWindow(p) / 0.62), [[0, P.g4, 0], [0.12, P.g4, 0], [0.5, P.g3, 0.5], [1, P.g2, 0.95]], { grain: 0.9, step: 2, seed: 29 });
  }
  if (on && V.pt(0, HOUSE.porch.low, HOUSE.porch.Z - 0.2)[1] < V.pt(0, LEAF.fan[1], Z)[1]) { // the panes over the door, unless the porch roof hides them
    for (const i of [0, 1, 2]) piece(-1.4 + (i * 2.86) / 3, LEAF.fan[0], -1.46 + ((i + 1) * 2.86) / 3, LEAF.fan[1] - 0.06, bright, sh(...at(0, LEAF.fan[0]), ...at(0, LEAF.fan[1] + 0.3), top));
  }
  const c = 0.2;
  piece(x0 - c, y0 - c, x1 + c, y1 + c, mixHex(L.casing[1], night, on ? 0 : 0.2), sh(...at(x0 - c, y0), ...at(mix(x0, x1, 0.4), y0), mixHex(L.casing[1], L.cool, 0.4), 0.6), on && sh(...at(x1, y0 - c), ...at(x0, y1), mixHex(L.casing[1], P.g1, 0.7), 0.7));
  piece(x0 - c - 0.14, y0 - c - 0.13, x1 + c + 0.14, y0 - c, mixHex(L.casing[2], night, on ? 0.1 : 0.45)); // sill
  if (on) {
    piece(x0, y0, x1, y1, mixHex(bright, top, 0.35), orb(...at(mix(x0, x1, 0.45), mix(y0, y1, 0.62)), 3.1 * k, top, 0.95), sh(...at(MIDDLE, y0 - 0.4), ...at(MIDDLE, y0 + 1.7), mixHex(low, bright, 0.65), 0.8));
  } else piece(x0, y0, x1, y1, mixHex(L.wall[2][1], night, 0.45), sh(...at(x0, y1), ...at(x1, y0 + 1), mixHex(L.wall[3][1], L.cool, 0.4), 0.6));
  const bar = on ? mixHex(L.bar, night, 0.3) : mixHex(L.casing[1], night, 0.35);
  const thin = Math.max(0.05, 0.9 / k);
  for (const u of [1 / 3, 2 / 3]) piece(mix(x0, x1, u) - thin / 2, y0, mix(x0, x1, u) + thin / 2, y1, bar);
  for (const v of [0.254, 0.742]) piece(x0, mix(y0, y1, v) - thin / 2, x1, mix(y0, y1, v) + thin / 2, bar);
}

/** The door swings in: warm hall behind it, light over the porch and down the steps */
function paintOpen(ctx, V, L, open, glow, lamp) {
  const colour = GLOW[glow].map(([, c]) => c);
  const half = LEAF.width / 2;
  const at = (x, y, Z = HOUSE.front) => V.pt(x, y, Z);
  form(ctx, [at(-half, LEAF.height), at(half, LEAF.height), at(half, 0), at(-half, 0)], colour[3], (c) => {
    sh(...at(0.3, 0), ...at(0, 5), mixHex(colour[3], colour[4], 0.7))(c);
    const steps = Array.from({ length: 9 }, (_, i) => [at(1 - i * 0.29, i * 0.36), at(1 - i * 0.29, (i + 1) * 0.36)]).flat(); // the stairs in the hall
    form(c, [...steps, at(-1.7, 3.2), at(-1.7, 0)], mixHex(colour[2], colour[1], 0.3));
    const [x, y] = at(0.45, 3.9);
    form(c, (q) => q.arc(x, y, 0.2 * V.scale(0, 4, HOUSE.front), 0, 7), '#fffdf0');
    const dim = 0.3 * (1 - lamp);
    paintLeaf(c, leafMap(V, { open, Z: HOUSE.front }), { dark: mixHex(L.door.dark, L.shadow, dim), base: mixHex(L.door.base, L.shadow, dim), lit: mixHex(L.door.lit, L.door.base, dim), brass: L.brass }, { edge: colour[3] });
  });
  const gap = Math.min(half - 0.01, -half + LEAF.width * Math.cos(open * 1.42));
  const [near, far] = [at(0.2, 0, HOUSE.front), at(0, 0, HOUSE.porch.Z)];
  form(ctx, [at(gap, 0), at(half, 0), at(half + 0.45, 0, HOUSE.porch.Z), at(gap - 0.4, 0, HOUSE.porch.Z)], null, sh(...near, near[0] + (far[0] - near[0]) * 1.6, near[1] + (far[1] - near[1]) * 1.6, colour[4], 0.9 * clamp(open * 5)));
}

/** The house number in brass, on the boards between lamp and bell */
function paintNumber(ctx, V, L, text) {
  const [x, y] = V.pt(3.0, 2.85, HOUSE.front);
  const k = V.scale(3, 3, HOUSE.front);
  const size = 1.25 * k;
  const [, base, bright] = L.brass;
  type(ctx, text, x + 0.05 * k, y + 0.055 * k, { size, color: L.facade[0][1], a: 0.7 });
  type(ctx, text, x, y, { size, color: mixHex(base, bright, 0.85) });
}

// ── ready pictures ──
const SIDES = { front: { yaw: 0, pitch: 0, f: 5200 }, corner: { yaw: -27, pitch: 6, f: 5200 }, above: { yaw: -32, pitch: 27, f: 9000 } };
const SIZES = [1000, 460, 200, 90];
const TALL = HOUSE.ridge - HOUSE.ground;
const AREA = { left: 0.75, right: 0.75, up: 1.34, down: 0.34 }; // room around the foot of the front wall, in house heights
/** The camera that draws the house h px high with the foot of its front wall (under the ridge) at (x, y) */
export const houseLens = (from, x, y, h) => lens({ ...SIDES[from], at: [MIDDLE, HOUSE.ground, HOUSE.front], px: [x, y], k: h / TALL });

/** Paints the parts of the house that burn (lamp, window) over the dark one, so each of them can go on and off without a jump. put(name, alpha, paint) */
function inLayers(light, { lamp, window: lit }, put) {
  for (const [name, L, alpha] of lightOf(light).layers) {
    const on = lamp ?? L.lamp ?? 0;
    if (on < 1) put(`${name} dark`, alpha, (c, V) => paintHouse(c, V, L, 0));
    if (on > 0) put(`${name} lamp`, alpha * on, (c, V) => paintHouse(c, V, L, 1));
    if (lit > 0) put(`${name} window`, alpha * lit, (c, V) => paintGlass(c, V, L, 1));
  }
}

/**
 * Your house as a thing: small in a frame, on a hill, on a map. house(ctx, x, y, h, { from, light, lamp, window, open, glow, number })
 * (x, y) = foot of the front wall under the ridge, h = its height in px, 20 … 1000 · from: 'front' | 'corner' (a little from the left) | 'above' (from the left and from above)
 * light: 'dawn' | 'day' | 'evening' | 'night' | 'cold' or ['dawn', 'night', share] · lamp 0..1 beside the door (burns in the evening and at night) · window 0..1 the light upstairs · open 0..1 the door, glow = colour of the hall · number '2027' in brass (only from the front)
 */
export function house(ctx, x, y, h, { from = 'front', light = 'night', lamp = null, window: lit = 1, open = 0, glow = 'gold', number = '' } = {}) {
  const size = SIZES.findLast((s) => s >= h * 0.98) ?? SIZES[0];
  const [w, tall] = [Math.ceil((AREA.left + AREA.right) * size), Math.ceil((AREA.up + AREA.down) * size)];
  const foot = [AREA.left * size, AREA.up * size];
  const zoom = h / size;
  inLayers(light, { lamp, window: lit }, (name, alpha, paint) => {
    const picture = memo(`home house ${from} ${size} ${name}`, () => withUnit(1, () => {
      const [made, c] = canvas(w, tall);
      paint(c, houseLens(from, ...foot, size));
      return freeze(made);
    }));
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.drawImage(picture, x - foot[0] * zoom, y - foot[1] * zoom, w * zoom, tall * zoom);
    ctx.restore();
  });
  if (number && from === 'front') paintNumber(ctx, houseLens(from, x, y, h), lightOf(light).L, number);
  if (open > 0) { const { L } = lightOf(light); paintOpen(ctx, houseLens(from, x, y, h), L, open, glow, lamp ?? L.lamp ?? 0); }
}
/** Spots of house() in px: { door, window, bell, lamp, ridge, porch, chimney } each { x, y, k }, and point(x, y, Z) for any spot in metres of the house. The same arguments as house(). */
export function houseAt(x, y, h, { from = 'front' } = {}) { return spotsOf(houseLens(from, x, y, h)); }
function spotsOf(V) {
  const point = (X, Y, Z = HOUSE.front) => { const [px, py] = V.pt(X, Y, Z); return { x: px, y: py, k: V.scale(X, Y, Z) }; };
  const { window: w, chimney: c } = HOUSE;
  return {
    door: point(0, LEAF.height / 2), window: point(mix(...w.x, 0.5), mix(...w.y, 0.5)), bell: point(BELL.x, BELL.y), lamp: point(LAMP.x, LAMP.y, LAMP.Z), ridge: point(MIDDLE, HOUSE.ridge, HOUSE.front - HOUSE.fore),
    porch: point(0, 0, -1), step: point(0, HOUSE.ground, HOUSE.steps.Z - 0.6), chimney: point(mix(...c.x, 0.5), c.top + 0.3, mix(...c.Z, 0.5)), point,
  };
}
export const houseParts = { paintHouse, paintGlass, paintNumber, paintOpen, spotsOf };
