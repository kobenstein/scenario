// 3.52 and 3.53 · What ran along the top of the wall is a road made of gold, without an exit. It passes over your roof, and only its shadow comes down to you.
import {
  art, clamp, form, H, halo, kf, limb, lin, memo, mix, P, plate, prng, rgba, sh, W, widthOf,
} from '../../../../bausatz/index.mjs';
import { eye } from './eye.mjs';
import { layOn } from './mill.mjs';
import { chance, withSign } from './needed.mjs';
import { smooth, timesOf } from './passage.mjs';
import { summerHouse } from './s3_fence.mjs';
import { searchCamera, searching, searchPlan, TOP } from './s3_search.mjs';
import { clipped, firm, type } from './s3_teile.mjs';
import { crown } from './trees.mjs';

// ── the world of the wall, a little further to the left. Metres: x along the road, y up, z away from us ──
/** The road: its two edges, its underside, its lanes, the upper edge of its parapets. The near parapet is the slab on the wall of 3.51 */
const ROAD = { near: -0.3, far: 13.7, low: TOP - 0.02, deck: TOP + 0.3, high: TOP + 0.75 };
/** For every metre of its height a thing throws its shadow so far [x, z]: the sun stands low behind the road, on the left */
const SHADE = [0.8, -1.42];
const HOUSE = { x: -40, z: -3.2, long: 7.4 };
/** Where you stand in the shadow */
const HERE = [-31.6, 0, -11.2];
const TALL = 1.75;

/** When what happens in 3.52 and 3.53 */
export function roadPlan(s) {
  const [a, b] = [s.r('3.52'), s.r('3.53')];
  const w = (phrase, from) => s.T.G(phrase, 0, from);
  return {
    a, comes: w('in', a), goes: w('out', a), none: w('none', a), stops: w('stops', a), house: w('house', a),
    b, fast: w('fast part', b), us: w('us', b), what: w('what', b), any: w('anybody', b), need: w('need', b), you: w('you', b + 3), end: b + 6.5,
  };
}

// ── two places to look from, and the ways between them ──
const HIGH = { at: [-12, 20, -13], yaw: -0.95, pitch: -0.3, cy: 494 };
const FAR = 6; // metres from you, where the camera arrives
const CLOSE = 0.83; // and where it ends: the sign fills the picture
const DOWN = { at: [HERE[0], 1.45, HERE[2] - FAR], yaw: 0, pitch: 0, cy: 742 };
const LIFTED = 0.56; // so high you hold the sign out to us, see withSign()
const SIGN_Y = TALL * mix(0.43, 0.72, LIFTED); // metres above the ground: its middle
const cameraAt = ({ at, yaw, pitch, cy }) => eye({ at, yaw, pitch, f: 1250, cy, near: 0.3 });
const between = (a, b, u, rise = u) => ({ at: [mix(a.at[0], b.at[0], u), mix(a.at[1], b.at[1], rise), mix(a.at[2], b.at[2], u)], yaw: mix(a.yaw, b.yaw, u), pitch: mix(a.pitch, b.pitch, u), cy: mix(a.cy, b.cy, u) });
/** 3.52: it goes slowly on along the road */
const highNow = (t, p) => {
  const u = t - p.a;
  const closer = smooth(p.none - 0.3, p.house + 0.7, t);
  return { at: [HIGH.at[0] - 0.4 * u - 2.6 * closer, HIGH.at[1] - 0.1 * u - 2.6 * closer, HIGH.at[2] - 0.1 * u - 1.4 * closer], yaw: HIGH.yaw - 0.03 * closer, pitch: HIGH.pitch - 0.02 * closer, cy: HIGH.cy };
};
/** 3.53: it stands with you in the shadow, then, with the question, it goes to the empty line of your sign. Every frame the picture grows by the same share */
const downNow = (t, p) => {
  const u = smooth(p.what - 0.2, p.you + 0.78, t);
  const far = FAR - 0.045 * Math.min(6.5, t - p.b);
  const deep = far * (CLOSE / far) ** u;
  return { ...DOWN, at: [HERE[0], SIGN_Y + (DOWN.at[1] - SIGN_Y) * (1 - u) * (deep / far), HERE[2] - deep], cy: mix(DOWN.cy, 500, u) };
};

// ── drawing on planes that go past the lens ──
/** A flat piece of the world, cut off in front of the lens: its corners on the screen */
const cut = (see, points, near = 0.6) => {
  const rest = [];
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const [da, db] = [see(a)[3], see(b)[3]];
    if (da >= near) rest.push(a);
    if (da >= near !== db >= near) rest.push(a.map((value, axis) => mix(value, b[axis], (near - da) / (db - da))));
  });
  return firm(rest.map((point) => see(point)));
};
const flat = (ctx, see, points, colour, ...steps) => {
  const area = cut(see, points);
  if (area.length > 2) form(ctx, area, colour, ...steps);
  return area;
};
/** A strip of the road, as long as it goes: from z0, y0 to z1, y1 */
const strip = (ctx, see, [z0, y0], [z1, y1], colour, ...steps) => flat(ctx, see, [[-6000, y0, z0], [60, y0, z0], [60, y1, z1], [-6000, y1, z1]], colour, ...steps);

// ── land and sky ──
const PATH = [HERE[0] - 1, HERE[0] + 1];
const LAND = ['#c17e4e', '#b06c48', '#cf9159', '#a05d40', '#c88850']; // clearly darker than the road, so that the gold is the brightest thing there is
const sky = () => memo('road sky', () => plate(W + 120, 900, (x, y) => clamp((y / 880) ** 1.7 + 0.1 * Math.exp(-(((x - 700) / 700) ** 2)) - 0.05), [[0, '#443a9a'], [0.32, '#8b5a9e'], [0.58, '#da8180'], [0.82, '#ffb978'], [1, '#ffe6ae']], { grain: 0.18, step: 6, seed: 521 }));
const TREES = [['#2a2468', '#3a3288', '#4d3f9c', '#7a5aa8', '#e0a070'], ['#33286e', '#44368c', '#5c469c', '#9a6aa0', '#f0b878']];
const treePicture = (kind) => art(`road tree ${kind}`, 420, 460, (c) => {
  form(c, (q) => q.rect(199, 300, 22, 150), '#4a3d94', sh(224, 0, 206, 0, '#241d62', 0.85), sh(196, 0, 206, 0, '#c79aa0', 0.7));
  crown(c, 210, 200, [150, 120, 165][kind], [150, 170, 120][kind], TREES[kind % 2], { seed: 31 + kind, count: 700, size: 13, light: -0.7 });
}, 1);
/** The wind of the evening at the place x: about −1 … 1, two slow waves that never meet in the same way */
const wind = (t, x) => 0.62 * Math.sin(0.9 * t + 0.21 * x) + 0.38 * Math.sin(1.7 * t + 0.53 * x + 1);
/** One tree, z = how far away, high = metres. It leans in the wind */
function tree(ctx, see, t, x, z, high, kind) {
  const [px, py, k, deep] = see([x, 0, z]);
  if (deep < 2 || px < -400 || px > W + 400) return;
  const h = high * k;
  const wide = (h * 420) / 440;
  ctx.save();
  ctx.translate(px, py);
  ctx.transform(1, 0, -0.016 * wind(t, x), 1, 0, 0);
  ctx.drawImage(treePicture(kind), -wide / 2, -h * 1.02, wide, (h * 460) / 440);
  ctx.restore();
}
const treeShade = (see, x, z, high) => { // as a flat shape on the ground
  const [w, mid] = [high * 0.34, high * 0.6];
  const ring = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 2 * Math.PI; return [x + SHADE[0] * mid + w * Math.cos(a) + 0.45 * SHADE[0] * w * Math.sin(a), 0, z + SHADE[1] * mid + 1.35 * w * Math.sin(a)]; });
  return cut(see, ring);
};
const WOOD = Array.from({ length: 46 }, (_, i) => ({ x: -150 + 3.6 * i + 3 * chance(i, 1), z: 27 + 16 * chance(i, 2), high: 6.5 + 4.5 * chance(i, 3), kind: Math.floor(3 * chance(i, 4)) })).filter(({ x }) => Math.abs(x - HERE[0]) > 8.5).sort((a, b) => b.z - a.z); // behind you there is a clearing
const FRONT_TREES = [{ x: -56, z: -21, high: 6.4, kind: 0 }, { x: -68, z: -18.5, high: 7.4, kind: 2 }, { x: -86, z: -20, high: 7, kind: 1 }, { x: -49.5, z: -7, high: 4.4, kind: 1 }];

function land(ctx, see) {
  const horizon = see([see.at[0] + 1e5 * Math.sin(see.yaw), see.at[1], see.at[2] + 1e5 * Math.cos(see.yaw)])[1];
  ctx.drawImage(sky(), -60, horizon - 890);
  form(ctx, (c) => c.rect(-60, horizon - 2, W + 120, 12), '#ffe2a4');
  form(ctx, (c) => c.rect(-60, horizon + 8, W + 120, Math.max(10, H - horizon + 80)), LAND[0]);
  for (let row = 0; row < 9; row++) for (let i = 0; i < 12; i++) { // fields like a quilt
    const [x0, z0] = [-190 + i * 24 + (row % 2) * 9, -34 + row * 17];
    const inset = 0.35;
    flat(ctx, see, [[x0 + inset, 0, z0 + inset], [x0 + 24 - inset, 0, z0 + inset], [x0 + 24 - inset, 0, z0 + 17 - inset], [x0 + inset, 0, z0 + 17 - inset]], LAND[Math.floor(5 * chance(i, row, 5))]);
  }
  form(ctx, (c) => c.rect(-60, horizon - 2, W + 120, H), null, sh(0, horizon + 4, 0, horizon + 170, '#ffdc98', 1));
  const origin = see([-6000, 0, 0]);
  if (origin[3] > 1) halo(ctx, origin[0], horizon, 520, '#fff3cf', 0.8, { flat: 0.5, grain: 0.4 }); // there the road comes from
  // the path from your garden under the road into the light
  flat(ctx, see, [[PATH[0], 0, -60], [PATH[1], 0, -60], [PATH[1], 0, 240], [PATH[0], 0, 240]], '#fff0c6', sh(0, horizon + 260, 0, horizon + 60, '#f6cf8c', 0.6));
  return horizon;
}

/** What lies in the shadow: the path with its slabs, and grass */
function garden(ctx, see, t) {
  const [z0, z1] = [ROAD.near + SHADE[1] * ROAD.high, ROAD.far + SHADE[1] * ROAD.low];
  flat(ctx, see, [[PATH[0], 0, z0], [PATH[1], 0, z0], [PATH[1], 0, z1], [PATH[0], 0, z1]], '#54479f');
  for (let i = 0; i < 12; i++) {
    const z = z0 + 0.1 + i * 1.28;
    if (z + 1.16 > z1) break;
    for (const [a, b] of [[0.06, 0.96 + 0.3 * chance(i, 7)], [1.06 + 0.3 * chance(i, 7), 1.94]]) flat(ctx, see, [[PATH[0] + a, 0, z], [PATH[0] + b, 0, z], [PATH[0] + b, 0, z + 1.16], [PATH[0] + a, 0, z + 1.16]], ['#6a5cbc', '#6154b2', '#7466c6'][Math.floor(3 * chance(i, 8 + a))]);
  }
  for (let i = 0; i < 150; i++) { // grass
    const [x, z] = [HERE[0] - 13 + 26 * chance(i, 11), z0 + (z1 - z0) * chance(i, 12)];
    if (x > PATH[0] - 0.3 && x < PATH[1] + 0.3) continue;
    const [px, py, k, deep] = see([x, 0, z]);
    if (deep < 1 || px < -20 || px > W + 20 || py > H + 20) continue;
    const h = (0.1 + 0.12 * chance(i, 13)) * k;
    const bent = 0.2 * wind(1.4 * t, 0.8 * x);
    for (const way of [-0.5, 0.1, 0.6]) form(ctx, limb([[px + way * h * 0.5, py], [px + (way + bent) * h * 1.1, py - h * (1 - 0.3 * Math.abs(way))]], [Math.max(0.6, 0.012 * k), 0.4], 4), chance(i, 14) > 0.5 ? '#5a4db0' : '#2c2470');
  }
}
/** The fence round your house: along the front, and back at its left side */
function pickets(ctx, see) {
  const rows = [Array.from({ length: 26 }, (_, i) => [-48.6 + i * 0.6, -11.4]), Array.from({ length: 14 }, (_, i) => [-48.6, -11.4 + i * 0.6])];
  for (const row of rows) {
    const [a, b] = [see([row[0][0], 0.62, row[0][1]]), see([row.at(-1)[0], 0.62, row.at(-1)[1]])];
    if (a[3] < 1 || b[3] < 1) continue;
    form(ctx, limb([a, b].map(([x, y]) => [x, y]), [0.05 * a[2], 0.05 * b[2]], 6), '#6f62c0');
    for (const [x, z] of row) {
      const [px, py, k, deep] = see([x, 0, z]);
      if (deep < 1 || px < -60 || px > W + 60) continue;
      form(ctx, [[px - 0.13 * k, py], [px - 0.13 * k, py - 0.86 * k], [px, py - 1.02 * k], [px + 0.13 * k, py - 0.86 * k], [px + 0.13 * k, py]], '#8a7dd6', sh(px + 0.2 * k, 0, px - 0.02 * k, 0, '#4a3d94', 0.8));
    }
  }
}

// ── the pillars ──
const COLUMNS = Array.from({ length: 16 }, (_, i) => -13.6 - 12 * i);
function pillar(ctx, see, x, z, shadeTone) {
  const [foot, top] = [see([x, 0, z]), see([x, ROAD.low, z])];
  if (foot[3] < 0.8 || top[3] < 0.8) return;
  const r = 0.8;
  const [a, b] = [r * foot[2], r * top[2]];
  if (Math.max(foot[0], top[0]) < -300 || Math.min(foot[0], top[0]) > W + 300) return;
  const at = (share) => [mix(foot[0], top[0], share), mix(foot[1], top[1], share), mix(a, b, share)];
  const [n0, n1] = [at(0.8), at(0.9)];
  const wide = 2.1 * top[2];
  form(ctx, [[foot[0] - a, foot[1]], [n0[0] - n0[2], n0[1]], [n1[0] - n1[2] * 1.35, n1[1]], [top[0] - wide, top[1]], [top[0] + wide, top[1]], [n1[0] + n1[2] * 1.35, n1[1]], [n0[0] + n0[2], n0[1]], [foot[0] + a, foot[1]]], '#4b3f97',
    sh(foot[0] + a * 1.4, 0, foot[0] - a * 0.6, 0, '#221c5e', 0.9), sh(foot[0] - a * 1.25, 0, foot[0] - a * 0.35, 0, P.g2, 0.9), sh(0, top[1], 0, mix(top[1], foot[1], 0.3), shadeTone, 0.7));
}

// ── what runs on the road ──
const LETTER = 262; // px, so high the words are painted
const word = (text, wide) => art(`road word ${text}`, wide, 250, (c) => type(c, text, 20, 214, { size: LETTER, font: 'sans', weight: 800, sp: 14, color: '#37286f' }));
/** A word painted on a lane: x = where it begins, z = the near and the far edge of its letters, u 0..1 = how much of it is there. A page of 1000 px is 17.6 metres long */
function painted(ctx, see, text, x, [z0, z1], u) {
  if (u <= 0) return;
  const wide = Math.ceil(widthOf(ctx, text, { size: LETTER, font: 'sans', weight: 800, sp: 14 }) + 44);
  const picture = word(text, wide);
  const long = wide * 0.0176;
  const columns = 36;
  const shown = Math.ceil(columns * u);
  const part = (column) => { ctx.save(); ctx.beginPath(); layOnTile(ctx, see, picture, x, long, z0, z1, column, columns); ctx.restore(); };
  for (let column = 0; column < shown; column++) part(column);
}
function layOnTile(ctx, see, picture, x, long, z0, z1, column, columns) {
  const at = (u, v) => see([x + long * u, ROAD.deck + 0.02, mix(z1, z0, v)]);
  const cell = picture.width / columns;
  const rows = 5;
  for (let row = 0; row < rows; row++) {
    const [a, b, c, d] = [[column, row], [column + 1, row], [column, row + 1], [column + 1, row + 1]].map(([i, j]) => at(i / columns, j / rows));
    if ([a, b, c, d].some((point) => point[3] < 0.8)) continue;
    if (Math.max(a[0], b[0], c[0], d[0]) < -80 || Math.min(a[0], b[0], c[0], d[0]) > W + 80 || Math.min(a[1], b[1], c[1], d[1]) > H + 80) continue;
    const h = picture.height / rows;
    const [ux, uy, vx, vy] = [(b[0] - a[0] + d[0] - c[0]) / 2 / cell, (b[1] - a[1] + d[1] - c[1]) / 2 / cell, (c[0] - a[0] + d[0] - b[0]) / 2 / h, (c[1] - a[1] + d[1] - b[1]) / 2 / h];
    ctx.save();
    ctx.transform(ux, uy, vx, vy, (a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4);
    const over = 1.2 / Math.max(0.1, Math.hypot(ux, uy));
    const [sx, sy, ex, ey] = [Math.max(0, column * cell - over), Math.max(0, row * h - over), Math.min(picture.width, (column + 1) * cell + over), Math.min(picture.height, (row + 1) * h + over)];
    ctx.drawImage(picture, sx, sy, ex - sx, ey - sy, sx - (column + 0.5) * cell, sy - (row + 0.5) * h, ex - sx, ey - sy);
    ctx.restore();
  }
}
/** The gold that runs: long lights, way 1 = towards us, −1 = away. z = the lane, a = how much of it */
function stream(ctx, see, t, [z0, z1], way, a) {
  if (a <= 0) return;
  const random = prng(way > 0 ? 531 : 532);
  const range = 150;
  for (let i = 0; i < 54; i++) {
    const [z, phase, long, speed, size, up] = [mix(z0, z1, random()), random(), 5 + 9 * random(), 20 + 10 * random(), 0.05 + 0.1 * random(), 0.25 + 0.5 * random()];
    const run = (((phase * range + way * t * speed) % range) + range) % range;
    const x = -150 + run;
    const [p, q] = [see([x, ROAD.deck + up, z]), see([x + long, ROAD.deck + up, z])];
    if (p[3] < 1.2 || q[3] < 1.2 || Math.max(p[0], q[0]) < -100 || Math.min(p[0], q[0]) > W + 200) continue;
    const [head, tail] = way > 0 ? [q, p] : [p, q];
    const mid = [mix(tail[0], head[0], 0.6), mix(tail[1], head[1], 0.6)];
    form(ctx, limb([[tail[0], tail[1]], mid, [head[0], head[1]]], [0.4, size * 0.8 * head[2], size * head[2]], 12), rgba(i % 3 ? '#ffffff' : '#fff0b0', a * (i % 3 ? 0.95 : 0.8)));
  }
}

/** The road from above and from below, with everything that stands under it. show.words = [IN, OUT] 0..1, show.flow 0..1 = how much runs on it, show.house, show.you false = without */
function world(ctx, see, t, { words = [1, 1], flow = 1, you = true, standing = {} } = {}) {
  const horizon = land(ctx, see);
  const above = see.at[1] > ROAD.deck;
  // the wood behind the road, far away
  for (const { x, z, high, kind } of WOOD) tree(ctx, see, t, x, z, high, kind);
  // shadows on the ground, all in one direction
  const dark = '#3b3088';
  const band = [[-6000, 0, ROAD.near + SHADE[1] * ROAD.high], [60, 0, ROAD.near + SHADE[1] * ROAD.high], [60, 0, ROAD.far + SHADE[1] * ROAD.low], [-6000, 0, ROAD.far + SHADE[1] * ROAD.low]];
  const shades = FRONT_TREES.map(({ x, z, high }) => treeShade(see, x, z, high));
  for (const x of COLUMNS) shades.push(cut(see, [[x - 0.8, 0, 11.8], [x + 0.8, 0, 11.8], [x + 0.8 + SHADE[0] * 9, 0, 11.8 + SHADE[1] * 9], [x - 0.8 + SHADE[0] * 9, 0, 11.8 + SHADE[1] * 9]]));
  for (const area of shades) if (area.length > 2) form(ctx, area, dark);
  const area = cut(see, band);
  if (area.length > 2) {
    const low = Math.max(...area.map(([, y]) => y));
    form(ctx, area, dark, sh(0, Math.min(low, H + 200), 0, horizon + 60, '#211b5e', 0.85));
  }
  garden(ctx, see, t);
  if (!above) underside(ctx, see);
  for (const x of COLUMNS.toReversed()) pillar(ctx, see, x, 11.8, '#1c1750');
  for (const x of COLUMNS.toReversed()) pillar(ctx, see, x, 1.6, '#1c1750');
  house(ctx, see, t);
  pickets(ctx, see);
  if (above) deck(ctx, see, t, words, flow);
  parapet(ctx, see);
  if (!above) { // from below only its light can be seen above the edge
    const shows = smooth(0.2, 3.5, ROAD.deck - see.at[1]);
    const [ex, ey, k] = see([see.at[0], ROAD.high, ROAD.near]);
    const [a, b] = [-5, 5].map((x) => see([see.at[0] + x, ROAD.high, ROAD.near]));
    if (ey > -200 && shows > 0) {
      ctx.save();
      ctx.globalAlpha *= shows;
      ctx.translate(ex, ey);
      ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
      form(ctx, (c) => c.rect(-3000, -5 * k, 6000, 5 * k), null, sh(0, -0.4 * k, 0, -4.6 * k, '#ffe6a8', 1), sh(0, 0.1 * k, 0, -1.6 * k, '#fff6d6', 1));
      ctx.restore();
      const over = Object.assign((q) => { const [x, y, scale, deep] = see([q[0], ROAD.high + 0.02 + 0.48 * (q[1] - ROAD.deck), ROAD.near + 0.1]); return [x, y, scale * 0.45, deep]; }, { at: see.at });
      stream(ctx, over, t, [0, 1], 1, flow * shows);
      stream(ctx, over, t, [0, 1], -1, flow * shows);
    }
  }
  for (const { x, z, high, kind } of FRONT_TREES) tree(ctx, see, t, x, z, high, kind);
  if (you) yourself(ctx, see, t, standing);
}

function deck(ctx, see, t, words, flow) {
  const { near, far, deck: y, high } = ROAD;
  const [n, f] = [see([-40, y, near]), see([-40, y, far])];
  strip(ctx, see, [near, y], [far, y], '#ffe7a6', sh(n[0], n[1] + 40, f[0], f[1], '#f3b85e', 0.75), sh(f[0], f[1], n[0], n[1], '#fffbe6', 0.5));
  strip(ctx, see, [6.7, y + 0.01], [7.1, y + 0.01], '#e0963f'); // what parts the two lanes
  for (let x = -200; x < -10; x += 7) for (const z of [3.5, 10.3]) flat(ctx, see, [[x, y + 0.01, z - 0.09], [x + 2.6, y + 0.01, z - 0.09], [x + 2.6, y + 0.01, z + 0.09], [x, y + 0.01, z + 0.09]], rgba('#d98f3f', 0.55));
  stream(ctx, see, t, [7.4, 13.3], -1, flow);
  stream(ctx, see, t, [0.4, 6.4], 1, flow);
  painted(ctx, see, 'MONEY IN', -49.5, [0.9, 5.9], words[0]);
  painted(ctx, see, 'MONEY OUT', -58.5, [7.9, 12.9], words[1]);
  const inner = see([-40, y, far]);
  strip(ctx, see, [far, y], [far, high], '#c9784a', sh(0, inner[1] + 10, 0, inner[1] - 40, '#7a4a86', 0.6)); // the far parapet
  strip(ctx, see, [far, high], [far + 0.35, high], '#fff6cf');
}
function parapet(ctx, see) {
  const { near, low, high } = ROAD;
  const m = see([see.at[0] - 24, low, near]);
  const n = see([see.at[0] - 24, high, near]);
  strip(ctx, see, [near, high], [near, low], '#4a3d92', sh(m[0], m[1] + 6, n[0], n[1], '#1f1a5c', 0.85), sh(n[0], n[1] - 4, m[0], m[1], P.g2, 0.55));
  strip(ctx, see, [near, high], [near, high - 0.1], P.g1);
  if (see.at[1] > high) strip(ctx, see, [near, high], [near + 0.35, high], '#fff6cf');
}
function underside(ctx, see) {
  const { near, far, low } = ROAD;
  const [n, f] = [see([see.at[0], low, near]), see([see.at[0], low, far])];
  strip(ctx, see, [near, low], [far, low], '#2f2776', sh(0, n[1], 0, mix(n[1], f[1], 0.75), '#130f3e', 0.95), sh(0, f[1], 0, mix(f[1], n[1], 0.45), '#c98a6a', 0.75));
  for (let x = -150; x < 60; x += 3) { // girders from one edge to the other
    flat(ctx, see, [[x - 0.22, low - 0.45, near + 0.4], [x + 0.22, low - 0.45, near + 0.4], [x + 0.22, low - 0.45, far - 0.3], [x - 0.22, low - 0.45, far - 0.3]], '#41368c', sh(0, n[1], 0, mix(n[1], f[1], 0.8), '#1a154c', 0.95), sh(0, f[1], 0, mix(f[1], n[1], 0.5), '#eab07a', 0.85));
    const side = x < see.at[0] ? 0.22 : -0.22; // the side of it that looks at us
    flat(ctx, see, [[x + side, low, near + 0.4], [x + side, low - 0.45, near + 0.4], [x + side, low - 0.45, far - 0.3], [x + side, low, far - 0.3]], '#231c60', sh(0, f[1], 0, mix(f[1], n[1], 0.4), '#a56a72', 0.7));
  }
  const beam = 0.56 * smooth(0.5, 4, low - see.at[1]); // the beam at its edge, behind which the girders begin. It is not on the wall of 3.51, so it grows while the camera sinks
  if (beam <= 0) return;
  const e = see([see.at[0], low - beam, near]);
  strip(ctx, see, [near, low - beam], [near + 0.45, low - beam], '#120d3c');
  strip(ctx, see, [near, low], [near, low - beam], '#2c2474', sh(0, e[1] + 4, 0, mix(e[1], n[1], 0.1), '#15104a', 0.95));
}
/** The front of your house as a picture that can lie in any perspective: metres it shows, px per metre */
const FRONT = { wide: 9.2, high: 7.6, top: 7.2, px: 112 };
const houseFront = (tiles) => art('road house front', FRONT.wide * FRONT.px, FRONT.high * FRONT.px, (c) => { // without the smoke
  clipped(c, (q) => q.rect(0, 0, FRONT.wide * FRONT.px, FRONT.high * FRONT.px), () => clipped(c, (q) => { q.rect(0, 0.24 * FRONT.px, FRONT.wide * FRONT.px, 9 * FRONT.px); }, () => summerHouse(c, (FRONT.wide / 2) * FRONT.px, FRONT.top * FRONT.px, FRONT.px, 0, { glow: 0.45, tiles })));
}, 1);
/** Your house under the road: its front is the one of 3.47, behind it a roof and a side */
function house(ctx, see, t) {
  const { x, z, long } = HOUSE;
  const at = see([x, 0, z]);
  if (at[3] < 1) return;
  const tiles = ['#4a3d94', '#8f80d6', '#231c62'];
  const right = see.at[0] > x + 3.2;
  const side = right ? 3.2 : -3.2;
  flat(ctx, see, [[x + side, 0, z], [x + side, 3, z], [x + side, 3, z + long], [x + side, 0, z + long]], '#2b2468', sh(at[0], at[1] + 20, at[0], at[1] - 3 * at[2], '#17123f', 0.8));
  for (const way of see.at[1] > 5 ? [-1, 1] : [right ? 1 : -1]) { // the two slopes of the roof
    const s = way * 4.1;
    const area = flat(ctx, see, [[x, 6.7, z - 0.35], [x, 6.7, z + long + 0.3], [x + s, 2.6, z + long + 0.3], [x + s, 2.6, z - 0.35]], way < 0 ? '#5a4aa6' : tiles[0], sh(at[0], at[1] - 2.4 * at[2], at[0], at[1] - 6 * at[2], tiles[2], 0.55));
    if (area.length > 2) for (let i = 1; i < 6; i++) { const [u, y] = [x + (s * i) / 6, 6.7 - (4.1 * i) / 6]; flat(ctx, see, [[u, y + 0.02, z - 0.35], [u, y + 0.02, z + long + 0.3], [u + way * 0.09, y - 0.06, z + long + 0.3], [u + way * 0.09, y - 0.06, z - 0.35]], rgba(tiles[2], 0.8)); }
  }
  layOn(ctx, houseFront(tiles), (u, v) => see([x - FRONT.wide / 2 + FRONT.wide * u, FRONT.top - FRONT.high * v, z]), 14, 11);
  halo(ctx, at[0], at[1] - 3.6 * at[2], 3.6 * at[2], '#ffb257', 0.28, { grain: 0.4 });
}
/** You in the shadow, from the front, with the golden sign in both hands */
function yourself(ctx, see, t, { nod = 0, turn = 0, lift = LIFTED, glint = 0 } = {}) {
  const [x, y, k, deep] = see(HERE);
  if (deep < 0.4) return;
  const h = TALL * k;
  if (h < 130) { // small, from above: a little shorter
    withSign(ctx, x, y, h, { t, lift: Math.min(0.4, lift), size: 0.62, sign: { glow: 1, lit: 0.9, words: false }, l: 0.9, r: 0.2 });
    halo(ctx, x, y - 0.5 * h, 1.1 * h, P.g2, 0.5, { grain: 0.4 });
    return;
  }
  withSign(ctx, x, y, h, { t, lift, size: 0.62, nod, turn, sign: { glow: 0.55, lit: 0.8, from: -1 }, l: 0.75, r: 0.55, hair: 'short' });
  if (glint > 0 && glint < 1) { // a light looks for something on the empty line, from its beginning to its end
    const wide = 0.62 * h;
    const middle = y + mix(-430, -720, lift) * (h / 1000);
    const u = wide / 460;
    const at = [x + mix(-184, 184, glint) * u, middle + 74 * u];
    const a = Math.min(1, 6 * glint, 6 * (1 - glint));
    halo(ctx, ...at, 58 * u, '#fff3c0', 0.6 * a, { flat: 0.5, grain: 0.1 });
    halo(ctx, ...at, 26 * u, '#ffffff', a, { flat: 0.6, grain: 0 });
  }
}

/** 3.52. show = options for the world, for the passages; show.see = another camera */
export function golden(ctx, t, s, show = {}) {
  const p = roadPlan(s);
  world(ctx, show.see ?? cameraAt(highNow(t, p)), t, { words: [smooth(p.comes - 0.42, p.comes + 0.12, t), smooth(p.goes - 0.42, p.goes + 0.12, t)], ...show });
}
/** 3.53 */
export function neededFor(ctx, t, s, show = {}) {
  const p = roadPlan(s);
  world(ctx, show.see ?? cameraAt(downNow(t, p)), t, { standing: standingNow(t, p), ...show });
}
/** First you look up at the edge where the gold rushes by, and your head goes with it. Then you look down at your sign, lift it and hold it out to us */
const standingNow = (t, p) => ({
  nod: kf(t, [[p.fast - 0.1, 0], [p.fast + 0.4, 0.85], [p.what - 0.25, 0.85], [p.what + 0.12, -0.6], [p.any + 0.1, -0.6], [p.need, 0.05]]),
  turn: kf(t, [[p.fast + 0.1, 0], [p.fast + 0.55, -0.6], [p.us - 0.3, -0.5], [p.us + 0.3, 0.55], [p.what - 0.2, 0.5], [p.what + 0.12, 0.05], [p.any, 0]]),
  lift: kf(t, [[p.what - 0.02, 0.14], [p.what + 0.42, LIFTED + 0.05], [p.what + 0.68, LIFTED]]),
  glint: lin(p.need - 0.1, p.you + 0.7, t),
});

// ── 3.51 → 3.52 ──
/** The camera rises over the upper edge of the wall: what shone behind it is a road of gold. */
export const edgeIsARoad = {
  k: 'fn', lead: 0.42, dur: 1.4,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const next = timesOf(s, '3.52', '3.53');
    const p = searchPlan(s);
    const from = searchCamera(t, p);
    const start = { at: from.at, yaw: from.yaw, pitch: 0, cy: 586 };
    const way = smooth(0, 1, u);
    const goal = highNow(t, roadPlan(next));
    const see = cameraAt({ ...between(start, goal, way, smooth(0, 0.86, u)), cy: mix(start.cy, goal.cy, way) });
    golden(ctx, t, next, { see, you: u > 0.9 });
    searching(ctx, t, s, { see, night: 1 - smooth(0.1, 0.55, u), light: 1 - smooth(0.02, 0.32, u), ends: -11.5 });
  },
};
// ── 3.52 → 3.53 ──
/** The camera sinks into the shadow of the road, down to you. */
export const sinksToYou = {
  k: 'fn', lead: 0.4, dur: 1.45,
  fn(ctx, u, before, after, t, s) {
    if (u <= 0) return before(ctx);
    if (u >= 1) return after(ctx);
    const p = roadPlan(s);
    const way = smooth(0, 1, u);
    const see = cameraAt(between(highNow(t, p), downNow(t, p), way, smooth(0.02, 0.98, u)));
    world(ctx, see, t, { standing: standingNow(t, p) });
  },
};
