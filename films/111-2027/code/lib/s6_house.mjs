// Your house as a solid thing: a camera can go from the grass in front of it up over its roof. Its garden with the path and the lamps beside it, and the sleeping land all round. (S.10 to S.13, S.32)
// Everything in metres before a camera of eye.mjs. A house stands somewhere with standsAt([x, z], turn): put([out, up, right]) → the world, out = towards us, right = to the right along its front.
import { art, circlePts, form, halo, limb, mix, prng, rgba, sh } from '../../../../bausatz/index.mjs';
import { inSteps, underneath } from './s6_teile.mjs';
import { onFace } from './solid.mjs';

const TURN = 2 * Math.PI;
/** half its width, height of the walls and of the ridge, how deep it is, how far the roof stands out */
const HOUSE = { half: 3.2, wall: 3, ridge: 6.2, deep: 7.2, over: 0.55 };
export const DOOR = -1.95; // where its door is, right of the middle of the front (so: left of it)
const EAVE = HOUSE.half + HOUSE.over;

export function standsAt([x, z], turn = 0, size = 1) {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  return {
    size,
    put: ([out, up, right]) => [x + size * (right * c + out * s), size * up, z + size * (right * s - out * c)],
    local: ([px, py, pz]) => { const [dx, dz] = [(px - x) / size, (pz - z) / size]; return [dx * s - dz * c, py / size, dx * c + dz * s]; },
  };
}

/** What one sees behind the bedroom window: the lamp by your bed, the curtain. In centimetres, origin = middle of the pane */
function bedroom(q, glow) {
  form(q, (b) => b.rect(-110, -62, 220, 124), inSteps('#2a2458', '#ffc26a', glow), sh(0, -80, 0, 40, inSteps('#1a1746', '#d9743c', glow), 0.85));
  halo(q, 34, 12, 92, '#fff0c0', 0.9 * glow, { grain: 0 });
  for (const side of [-1, 1]) form(q, [[side * 112, -64], [side * 58, -64], [side * 74, 0], [side * 66, 64], [side * 112, 64]], inSteps('#3a3070', '#c8622f', glow), sh(side * 112, 0, side * 62, 0, inSteps('#201b50', '#7a2f36', glow), 0.8));
  form(q, (b) => { b.rect(-3, -62, 6, 124); b.rect(-110, -3, 220, 5); }, '#8a80c8');
}
/** Its front, in centimetres, origin on the ground under the middle, y up is negative */
function front(q, glow, on = 1) {
  for (let i = 1; i < 25; i++) { const half = 320 - Math.max(0, i * 24 - 300); form(q, (b) => b.rect(-half, -24 * i, 2 * half, 2.6), rgba('#12123f', 0.55)); }
  halo(q, 0, -362, 300, '#ffb257', 0.75 * glow, { grain: 0.35 });
  halo(q, 175, -125, 150, '#ffa04c', 0.5 * glow, { grain: 0.35 });
  // the door under its small lamp
  form(q, (b) => { b.moveTo(-252, 0); b.lineTo(-252, -170); b.arc(-195, -170, 57, Math.PI, TURN); b.lineTo(-138, 0); }, '#8a86cc', sh(-135, 0, -214, 0, '#4a4596', 0.8));
  form(q, (b) => { b.moveTo(-238, 0); b.lineTo(-238, -168); b.arc(-195, -168, 43, Math.PI, TURN); b.lineTo(-152, 0); }, '#8a3552', sh(-148, 0, -214, 0, '#3a1436', 0.8), sh(0, -230, 0, -140, '#ffc27a', 0.5 * on));
  form(q, circlePts(-166, -86, 5, 12), '#f6cf62');
  halo(q, -195, -252, 90, '#ffc873', 0.9 * on, { grain: 0.2 });
  form(q, circlePts(-195, -250, 9, 18), inSteps('#6a5a9a', '#fff0c0', on));
  // the small round window
  form(q, circlePts(175, -125, 57, 48), '#8a86cc');
  form(q, circlePts(175, -125, 46, 48), inSteps('#2a2458', '#f2ac52', glow), sh(175, -76, 175, -172, inSteps('#1a1746', '#a0562c', glow), 0.8));
  form(q, (b) => { b.rect(172, -172, 6, 94); b.rect(128, -128, 94, 6); }, '#8a86cc');
  // the wide window of the bedroom
  form(q, (b) => b.rect(-124, -438, 248, 152), '#a9a4e0', sh(130, 0, 40, 0, '#5b56a8', 0.8));
  q.save();
  q.beginPath();
  q.rect(-110, -424, 220, 124);
  q.clip();
  q.translate(0, -362);
  bedroom(q, glow);
  q.restore();
  form(q, (b) => b.rect(-134, -290, 268, 13), '#c9c2f0', sh(0, -274, 0, -290, '#5b56a8', 0.8));
}
/** Smoke out of the chimney, (x, y) on the screen, k = px per metre there */
function smoke(c, x, y, k, t, a) {
  for (let i = 0; i < 7; i++) {
    const rise = (t * 0.13 + i / 7) % 1;
    form(c, circlePts(x + k * (1.3 * rise ** 1.5 + 0.14 * Math.sin(t + i * 2)), y - 4.2 * k * rise, k * (0.2 + 0.85 * rise), 26), rgba('#8f97d8', 0.3 * a * (1 - rise) * Math.min(1, rise * 6)));
  }
}

/** Your house. glow 0..1 = light behind its windows, on = the small lamp over the door, sky = colour of the light that falls on its roof from above and how much [colour, 0..1] */
export function yourHouse(c, see, where, t, { glow = 1, on = 1, sky = ['#8fe0ff', 0.5] } = {}) {
  const { half, wall, ridge, deep, over } = HOUSE;
  const to = (point) => see(where.put(point));
  const from = where.local(see.at);
  const foot = to([0, 0, 0]);
  if (foot[3] < 1) return;
  const [, , k] = foot;
  // the walls at its sides
  for (const side of [-1, 1]) {
    if (side * from[2] <= half) continue;
    const face = [[0, wall], [-deep, wall], [-deep, 0], [0, 0]].map(([out, up]) => to([out, up, side * half]));
    form(c, face, '#262664', sh(0, face[3][1], 0, mix(face[3][1], face[0][1], 0.9), '#121242', 0.9));
    const pane = [[-2.6, 2.05], [-4.4, 2.05], [-4.4, 0.95], [-2.6, 0.95]].map(([out, up]) => to([out, up, side * half]));
    form(c, pane, inSteps('#2a2458', '#f2ac52', glow), sh(0, pane[0][1], 0, pane[2][1], inSteps('#1a1746', '#a0562c', glow), 0.7));
  }
  // both sides of the roof, where we look down on them. The one that is turned away from us first
  const [tone, much] = sky;
  for (const side of from[2] > 0 ? [-1, 1] : [1, -1]) {
    if (from[1] - ridge + side * from[2] <= 0) continue;
    const slope = (share, out) => to([out, ridge - share * EAVE, side * share * EAVE]);
    const face = [slope(1, over), slope(0, over), slope(0, -deep - 0.3), slope(1, -deep - 0.3)];
    form(c, face, '#4a4796', sh(face[0][0], face[0][1], mix(face[0][0], face[1][0], 0.85), mix(face[0][1], face[1][1], 0.85), '#23225e', 0.85), much > 0 && sh(face[2][0], face[2][1], mix(face[2][0], face[0][0], 0.75), mix(face[2][1], face[0][1], 0.75), tone, 0.75 * much));
    for (let i = 1; i < 12; i++) { const [a, b, a2, b2] = [slope(i / 12, over), slope(i / 12, -deep - 0.3), slope(i / 12 + 0.012, -deep - 0.3), slope(i / 12 + 0.012, over)]; form(c, [a, b, a2, b2], rgba('#15143f', 0.5)); }
  }
  // the chimney stands on the right side of the roof
  const [o0, o1, r0, r1, top] = [-2.7, -3.5, 1.35, 2.15, 6.95];
  const brick = (points, ...steps) => { const face = points.map(to); form(c, face, ...steps.map((step) => (typeof step === 'function' ? step(face) : step))); };
  const dark = (face) => sh(0, Math.max(...face.map((p) => p[1])), 0, Math.min(...face.map((p) => p[1])), '#1c1a50', 0.7);
  if (from[2] < r0) brick([[o0, top, r0], [o1, top, r0], [o1, ridge - r0, r0], [o0, ridge - r0, r0]], '#5a4f9c', dark);
  if (from[2] > r1) brick([[o0, top, r1], [o1, top, r1], [o1, ridge - r1, r1], [o0, ridge - r1, r1]], '#3a3278', dark);
  brick([[o0, top, r0], [o0, top, r1], [o0, ridge - r1, r1], [o0, ridge - r0, r0]], '#4a4088', dark);
  if (from[1] > top) brick([[o0, top, r0], [o0, top, r1], [o1, top, r1], [o1, top, r0]], '#8f86cc');
  // the front
  const gable = [[0, 0, -half], [0, wall, -half], [0, ridge, 0], [0, wall, half], [0, 0, half]].map(to);
  form(c, gable, '#3b3a82', sh(0, gable[0][1] + 4, 0, mix(gable[0][1], gable[1][1], 0.85), '#1a1a52', 0.85), sh(gable[4][0] + 0.2 * k, 0, mix(gable[4][0], gable[0][0], 0.4), 0, '#1a1a52', 0.65));
  c.save();
  c.beginPath();
  gable.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.clip();
  onFace(c, to, [0, 0, 0], (q) => front(q, glow, on));
  c.restore();
  // the edge of the roof towards us, and its shadow on the front
  const line = (out, low) => [[-EAVE, ridge - EAVE - low], [0, ridge - low], [EAVE, ridge - EAVE - low]].map(([right, up]) => to([out, up, right]));
  form(c, [...line(0, 0.1), ...line(0, 0.62).reverse()], rgba('#12123f', 0.55));
  form(c, [...line(over, -0.06), ...line(over, 0.26).reverse()], '#7f79cc', sh(gable[4][0] + k, 0, mix(gable[4][0], gable[0][0], 0.6), 0, '#38347e', 0.85), much > 0 && sh(0, line(over, -0.06)[1][1] - 2, 0, line(over, 0.26)[0][1], tone, 0.55 * much));
  const pot = to([mix(o0, o1, 0.5), top, mix(r0, r1, 0.5)]);
  smoke(c, pot[0], pot[1], pot[2], t, 1);
}

/** Somebody else's house, simple: walls, roof, two lit windows */
export function neighbour(c, see, where, glow) {
  const { half, wall, ridge, deep } = HOUSE;
  const to = (point) => see(where.put(point));
  const from = where.local(see.at);
  if (to([0, 0, 0])[3] < 4) return;
  for (const side of [-1, 1]) if (side * from[2] > half) form(c, [[0, wall], [-deep, wall], [-deep, 0], [0, 0]].map(([out, up]) => to([out, up, side * half])), '#1c1c55');
  for (const side of from[2] > 0 ? [-1, 1] : [1, -1]) {
    if (from[1] - ridge + side * from[2] <= 0) continue;
    const face = [[0.4, 1], [0.4, 0], [-deep - 0.3, 0], [-deep - 0.3, 1]].map(([out, share]) => to([out, ridge - share * EAVE, side * share * EAVE]));
    form(c, face, '#34327c', sh(face[0][0], face[0][1], face[1][0], face[1][1], '#1a1950', 0.8));
  }
  const gable = [[0, 0, -half], [0, wall, -half], [0, ridge, 0], [0, wall, half], [0, 0, half]].map(to);
  form(c, gable, '#282768', sh(0, gable[0][1], 0, gable[2][1], '#13133f', 0.8));
  for (const [right, up] of [[-1.5, 1.6], [1.4, 1.6]]) {
    const pane = [[up + 0.6, right - 0.55], [up + 0.6, right + 0.55], [up - 0.5, right + 0.55], [up - 0.5, right - 0.55]].map(([u, r]) => to([0, u, r]));
    form(c, pane, '#ffc66e');
    halo(c, (pane[0][0] + pane[1][0]) / 2, (pane[0][1] + pane[2][1]) / 2, 2.2 * pane[0][2] + 6, '#ff9d45', 0.7 * glow, { grain: 0.25 });
  }
}

// ── trees, round and dark ──
const treePicture = (seed) => art(`round tree ${seed}`, 420, 480, (c) => {
  const random = prng(700 + seed);
  form(c, limb([[210, 478], [214, 380], [206, 290]], [15, 11, 8], 10), '#0e0d34');
  const balls = Array.from({ length: 15 }, () => { const [a, r] = [TURN * random(), 120 * Math.sqrt(random())]; return [210 + 1.05 * r * Math.cos(a), 196 + 1.1 * r * Math.sin(a), 46 + 40 * random()]; }).sort((one, other) => one[1] - other[1]);
  for (const [x, y, r] of balls) form(c, circlePts(x, y, r, 40), '#191a58', sh(x, y + r, x + 0.1 * r, y - 0.7 * r, '#0c0c34', 0.95), sh(x - 0.5 * r, y - 1.05 * r, x + 0.1 * r, y - 0.1 * r, '#5a68c4', 0.75));
}, 1);
export function roundTree(c, see, [x, z], high, seed) {
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 2) return;
  const tall = high * k;
  underneath(c, sx, sy, 0.55 * tall, '#05051e', 0.55, 0.2);
  c.drawImage(treePicture(seed), sx - (tall * 210) / 480, sy - (tall * 476) / 480, (tall * 420) / 480, tall);
}

// ── the land ──
const NEIGHBOURS = [[-19, 24, 0.5, 1], [24, 17, -0.4, 1], [-34, 58, 0.2, 1.1], [15, 62, -0.2, 1], [44, 50, -0.6, 1], [-10, 96, 0.3, 1.2], [66, 104, -0.3, 1.3], [-66, 88, 0.6, 1.2], [34, 140, 0, 1.3], [-46, 170, 0.2, 1.4]];
const TREES = [[-9.6, 12.5, 5.4], [11.5, 15.5, 6.2], [-13.5, 19, 4.4], [16.5, 12, 4], [-29, 37, 6.5], [31, 36, 7], [5, 42, 6], [-16, 52, 7], [25, 80, 8], [-40, 82, 8], [-2, 74, 7], [52, 78, 8]];
/** Fields, hedges, trees and the houses of the others on the dark ground. The sky and the hills belong to the picture that uses it. */
export function sleepingLand(c, see) {
  const random = prng(3107);
  const horizon = see([0, see.at[1], 5000])[1];
  for (let row = 0; row < 6; row++) for (let i = -5; i <= 5; i++) {
    const [z0, z1, wide] = [30 * 1.6 ** row, 30 * 1.6 ** (row + 1), 46 * 1.38 ** row];
    const [tone, shift, drop] = [Math.floor(4 * random()), random(), random()];
    if (drop < 0.18) continue;
    const corners = [[i + 0.12 * shift, z0], [i + 0.95, z0], [i + 0.95, z1 * 0.985], [i + 0.12 * shift, z1 * 0.985]].map(([u, z]) => see([u * wide, 0, z]));
    if (corners.some((point) => point[3] < 2) || corners[0][1] - corners[2][1] < 1.5) continue;
    form(c, corners, ['#1a1b60', '#201f68', '#17195a', '#262470'][tone], sh(0, corners[0][1], 0, mix(corners[0][1], corners[2][1], 0.9), '#0d0e3c', 0.8));
  }
  const sorted = [...NEIGHBOURS.map((one) => ({ z: one[1], draw: () => neighbour(c, see, standsAt([one[0], one[1]], one[2], one[3]), 1) })), ...TREES.map(([x, z, high], i) => ({ z, draw: () => roundTree(c, see, [x, z], high, i % 4) }))].sort((one, other) => other.z - one.z);
  for (const { draw } of sorted) draw();
  for (let i = 0; i < 46; i++) { // the lights of a town far behind
    const [x, z, size] = [mix(-420, 420, random()), mix(230, 700, random()), 1.1 + 1.5 * random()];
    const [sx, sy] = see([x, 0, z]);
    if (sy > horizon) form(c, circlePts(sx, sy, size, 8), i % 6 ? '#ffd28a' : '#bfefff');
  }
}

// ── the garden ──
export const PATH = { half: 0.62, long: 25, lamps: 8, step: 2.88, first: 2.2 }; // lamp to lamp is exactly four lamps of a runway that is 25 times as small, see S.12 → S.13
/** Place of lamp i (0 = the pair next to the door), side −1 | 1 */
export const lampAt = (where, i, side) => where.put([PATH.first + PATH.step * i, 0, DOOR + side * (PATH.half + 0.38)]);
/** The path from the door towards us, with its low lamps. on(i) 0..1 = the light of pair i, glow = light that falls out of the house on the grass, stones 0..1 = how much of the path one can see, lamps = whether they are drawn */
export function garden(c, see, where, { on = () => 0, glow = 1, stones = 1, lamps = true } = {}) {
  const to = (point) => see(where.put(point));
  const pool = to([3.4, 0, 0]);
  if (pool[3] > 2) halo(c, pool[0], pool[1], 5.4 * pool[2], '#d9823f', 0.55 * glow, { flat: Math.max(0.06, Math.min(0.6, Math.abs(to([5.4, 0, 0])[1] - to([1.4, 0, 0])[1]) / (4 * pool[2]))), grain: 0.6 });
  const near = Math.min(PATH.long, where.local(see.at)[0] - 0.9);
  if (near > 1 && stones > 0) {
    c.save();
    c.globalAlpha *= stones;
    const rows = Math.ceil(near / 0.72);
    for (let i = rows; i >= 0; i--) { // stepping stones
      const out = 0.5 + 0.72 * i;
      if (out + 0.3 > near) continue;
      const wide = PATH.half * (0.86 + 0.14 * Math.sin(5 * i));
      const stone = [[out, -1], [out, 1], [out + 0.56, 1], [out + 0.56, -1]].map(([o, side]) => to([o, 0, DOOR + 0.07 * Math.sin(3 * i) + side * wide]));
      if (stone.some((point) => point[3] < 0.4)) continue;
      const light = 0.5 * glow * Math.exp(-0.25 * out) + 0.75 * on(Math.max(0, Math.min(PATH.lamps - 1, Math.round((out - PATH.first) / PATH.step))));
      form(c, stone, inSteps('#2c2b74', '#e0955a', light, 8), sh(0, stone[2][1], 0, stone[0][1], inSteps('#1a1a55', '#a8563f', light, 8), 0.7));
    }
    c.restore();
  }
  if (lamps) for (let i = 0; i < PATH.lamps; i++) for (const side of [-1, 1]) lamp(c, see, lampAt(where, i, side), on(i));
}
/** One low lamp beside the path: a short post with a cap, its light falls down */
export function lamp(c, see, [x, , z], on) {
  const [sx, sy, k, deep] = see([x, 0, z]);
  if (deep < 0.7) return;
  if (on > 0) {
    halo(c, sx, sy, 1.5 * k, '#ff9a3c', 0.75 * on, { flat: 0.26, grain: 0.6 });
    halo(c, sx, sy - 0.46 * k, 0.62 * k + 8, '#ffb45c', 0.85 * on, { grain: 0.35 });
  }
  form(c, limb([[sx, sy - 0.42 * k], [sx, sy]], [0.03 * k, 0.035 * k], 4), '#17164c', sh(sx - 0.05 * k, 0, sx + 0.01 * k, 0, '#7f8fd6', 0.6));
  form(c, circlePts(sx, sy - 0.45 * k, Math.max(1.6, 0.075 * k), 20), inSteps('#4d4c9a', '#fff0bc', on));
  form(c, [[sx - 0.15 * k, sy - 0.47 * k], [sx + 0.15 * k, sy - 0.47 * k], [sx + 0.05 * k, sy - 0.58 * k], [sx - 0.05 * k, sy - 0.58 * k]], '#2b2a72', sh(0, sy - 0.6 * k, 0, sy - 0.49 * k, '#8f9be0', 0.7));
}
