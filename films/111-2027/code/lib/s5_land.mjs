// The land around the two buildings of 5.32 to 5.37, for one camera that looks level, tips over and looks straight down: sky, far fields, the mown meadow, trees, and the long shadow of the tower.
// Metres: x to the right, 0 = the corner of the old clinic · y up from the ground · z away from us, 0 = both fronts. The camera always looks towards +z and only ever tips.
import { circlePts, clamp, form, H, halo, limb, mix, P, prng, rgba, sh, spline, trace, W } from '../../../../bausatz/index.mjs';
import { eye, outline } from './eye.mjs';
import { drawClouds, someClouds, tone, warmAir } from './s5_steam.mjs';
import { beams } from './s5_steel.mjs';
import { once } from './s5_teile.mjs';

const TURN = 2 * Math.PI;
const RAD = Math.PI / 180;
/** The camera. tip = how far it looks down, in radians: 0 = level, a quarter turn = straight down */
export const lens = ({ at, tip = 0, f = 1500, cx = W / 2, cy = H / 2, near = 0.3 }) => Object.assign(eye({ at, pitch: -tip, f, cx, cy, near }), { cx, cy, tip });
/** The height on the screen of everything flat that we see `angle` degrees below the horizon */
const heightOf = (see, angle) => see.cy + see.f * Math.tan(clamp(angle * RAD - see.tip, -1.35, 1.35));
export const horizon = (see) => heightOf(see, 0);

/** One of four colours: before the day, at noon, in the late light, after the sun has gone */
export const hours = (h, night, noon, evening, last = evening) => (h.last > 0 ? tone(evening, last, h.last) : h.evening > 0 ? tone(noon, evening, h.evening) : tone(noon, night, h.night));

/** A flat piece of the world on the screen, cut off just in front of the lens and a little outside the picture. corners in metres, null = nothing of it can be seen */
export function piece(see, corners, near = 0.5) {
  const deep = corners.map((corner) => see(corner)[3] - near);
  let points = [];
  corners.forEach((corner, i) => {
    const j = (i + 1) % corners.length;
    if (deep[i] >= 0) points.push(corner);
    if (deep[i] * deep[j] < 0) points.push(corner.map((value, n) => mix(value, corners[j][n], deep[i] / (deep[i] - deep[j]))));
  });
  points = points.map((point) => see(point).slice(0, 2));
  for (const [axis, limit, side] of [[0, -90, 1], [0, W + 90, -1], [1, -90, 1], [1, H + 90, -1]]) {
    if (points.length < 3) return null;
    const cut = [];
    points.forEach((point, i) => {
      const next = points[(i + 1) % points.length];
      const [a, b] = [(point[axis] - limit) * side, (next[axis] - limit) * side];
      if (a >= 0) cut.push(point);
      if (a * b < 0) cut.push([0, 1].map((n) => mix(point[n], next[n], a / (a - b))));
    });
    points = cut;
  }
  return points.length < 3 ? null : points;
}
export const pieces = (see, list, near) => list.map((corners) => piece(see, corners, near)).filter(Boolean);
/** Four corners of an upright panel that looks at us, at the depth z */
export const panel = (x0, x1, y0, y1, z = 0) => [[x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z]];
const flat = (x0, x1, z0, z1, y = 0) => [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]];

/** Colours that depend only on how steeply we look down: stops = [[degrees below the horizon, colour], …] */
export function byAngle(ctx, see, stops) {
  const ys = stops.map(([angle]) => heightOf(see, angle));
  const g = ctx.createLinearGradient(0, ys[0], 0, ys.at(-1));
  for (const [i, [, colour]] of stops.entries()) g.addColorStop(clamp((ys[i] - ys[0]) / (ys.at(-1) - ys[0] || 1)), colour);
  return g;
}

// ── the sky ──
const SKY = [
  [0, '#f2a07e', '#ffe9c4', '#ffd08c'], [0.06, '#cf6f8e', '#f3dccd', '#ffb88c'], [0.18, '#7b4a9e', '#cbd0f2', '#e08a94'], [0.42, '#3a3690', '#93aeef', '#8c62b4'], [1, '#151b5e', '#5a80dc', '#34348c'],
];
/** Where the sun stands, seen from the ground: degrees to the right, degrees above the horizon */
export function sunOnScreen(see, [aside, high]) {
  const [a, b] = [aside * RAD, high * RAD];
  return see([see.at[0] + 9000 * Math.sin(a) * Math.cos(b), see.at[1] + 9000 * Math.sin(b), see.at[2] + 9000 * Math.cos(a) * Math.cos(b)]);
}
const hillsHere = () => once('hills behind the new building', () => [[5321, 38, 24], [5322, 16, 22]].map(([seed, low, more]) => { const random = prng(seed); return Array.from({ length: 24 }, (_, i) => [-160 + i * 98, -low - more * random() + 7 * Math.sin(i * 0.8 + seed)]); }));
/** Sky, sun, clouds and two rows of hills. sun = [degrees to the right, degrees up], drift = px the clouds have come */
export function sky(ctx, see, h, sun, drift) {
  const line = horizon(see);
  if (line < -60) return;
  const g = ctx.createLinearGradient(0, line, 0, line - 800);
  for (const [at, night, noon, evening] of SKY) g.addColorStop(at, hours(h, night, noon, evening));
  ctx.fillStyle = g;
  ctx.fillRect(-60, -80, W + 120, line + 82);
  const [sx, sy] = sunOnScreen(see, sun);
  const warm = hours(h, '#ffb070', '#ffe2a4', '#ffb46a');
  if (sy < line + 50 && h.morning + h.late > 0) warmAir(ctx, sx, Math.min(sy, line - 20), 820, warm, 0.92 * Math.max(h.morning, h.late), line);
  if (h.night > 0) warmAir(ctx, 1360, line + 30, 700, '#ff9a6a', 0.75 * h.night, line);
  drawClouds(ctx, someClouds('over the new building', 5323, 10, [150, 700]), line, drift, h.dusk);
  if (sy < line + 50 && sy > -60) {
    form(ctx, circlePts(sx, sy, 46, 60), hours(h, '#ffd49a', '#fffbe8', '#fff0c4'));
    halo(ctx, sx, sy, 230, warm, 0.9, { flat: 0.25, grain: 0 });
  }
  for (const [n, tops] of hillsHere().entries()) form(ctx, [...spline(tops, 6).map(([x, y]) => [x, line + y]), [W + 200, line + 8], [-200, line + 8]], [hours(h, '#6a468f', '#bcb6e0', '#a868a0'), hours(h, '#3d3380', '#9d9cd6', '#70509c')][n], sh(0, line + 9, 0, line - 60, hours(h, '#e8848a', '#ffe3bd', '#ffbe8c'), n ? 0.35 : 0.7)); // the ramp begins below their foot, or a dark hair shows where it starts
}

// ── the land behind the buildings ──
const EARTH = [[0, '#7d4c8c', '#f1d3b0', '#e0a08c'], [2.8, '#523c8e', '#cdaebf', '#a5689a'], [9.8, '#2f2f7e', '#9a90cc', '#65509e'], [14.5, '#24276d', '#8180c4', '#545a9c'], [19, '#1a1f5c', '#6a6cbc', '#477094'], [28, '#1a1f5c', '#6a6cbc', '#43828a'], [90, '#1a1f5c', '#6a6cbc', '#43828a']];
/** Fields far out: [x0, x1, z0, z1, which tone] */
const FIELDS = [[-900, -330, 620, 880, 0], [-300, -40, 560, 760, 1], [130, 560, 600, 800, 0], [600, 1000, 640, 900, 1], [-560, -120, 960, 1300, 1], [-60, 330, 900, 1180, 0], [420, 900, 1020, 1400, 0], [-1300, -620, 1000, 1500, 0], [-300, 260, 1420, 2100, 1], [380, 1300, 1700, 2500, 0], [-1500, -480, 1800, 2700, 1], [1000, 1700, 1050, 1500, 1]];
const RIVER = [[-1500, 1350], [-820, 1120], [-420, 890], [-120, 830], [90, 880], [380, 860], [700, 980], [1200, 1240], [2200, 1500]];
/** Rows of trees, each tree = [x, height, radius, metres behind the row]. From high up the farthest row is a small wood */
const woods = () => once('trees behind the new building', () => [[5324, 240, 7.4, 150, 3, 30], [5325, 110, 5.6, 140, 1, 0], [5326, 46, 5, 140, 1, 0]].map(([seed, z, every, count, layers, deep]) => { const random = prng(seed); return { z, trees: Array.from({ length: layers }, (_, n) => Array.from({ length: count }, (_, i) => [(i - count / 2) * every + 3 * random(), 5.4 + 3.4 * random(), 2.7 + 1.5 * random(), ((layers - 1 - n) / Math.max(1, layers - 1)) * deep + 0.3 * deep * random()])).flat() }; }));
/** Dark little rows far out, one sees them only from high up: [x, z] */
const farTrees = () => once('trees far out', () => { const random = prng(5327); return [[-320, 590, 260], [560, 700, 330], [-100, 1250, 420], [-900, 960, 300], [900, 1540, 600]].flatMap(([x, z, long]) => Array.from({ length: 16 }, (_, i) => [x + (long * i) / 16 + 9 * random(), z + 60 * Math.sin(i * 0.5) * random(), 5 + 4 * random()])); });
/** The bare ground, from the horizon down, or from a height on the screen */
export function earth(ctx, see, h, from = horizon(see)) {
  ctx.fillStyle = byAngle(ctx, see, EARTH.map(([angle, night, noon, evening]) => [angle, hours(h, night, noon, evening)]));
  ctx.fillRect(-60, Math.max(-60, from), W + 120, H + 120);
}
/** Ground, fields and three rows of trees. lower = [far, middle, near]: only the rows, each with the ground in front of it, and so many px too low. So they come up from below, one behind the other, and cover what was there before */
export function land(ctx, see, t, h, lower = null) {
  const line = horizon(see);
  const [, high] = see.at;
  if (!lower) earth(ctx, see, h);
  const above = clamp((high - 24) / 40); // from the ground one sees nothing of the fields
  if (above > 0 && line > -400) {
    ctx.save();
    ctx.globalAlpha *= above;
    for (const which of [0, 1]) beams(ctx, pieces(see, FIELDS.filter((one) => one[4] === which).map(([x0, x1, z0, z1]) => flat(x0, x1, z0, z1))), rgba([hours(h, '#4a3a8c', '#d8c8dc', '#d08f8c'), hours(h, '#2c2c76', '#a59fd4', '#7a5aa0')][which], 0.55));
    const bed = limb(spline(RIVER, 8).map(([x, z]) => see([x, 0, z]).slice(0, 2)), RIVER.map(([, z]) => 11 * (1500 / z) * (high / Math.hypot(high, z)) + 0.8), 60);
    form(ctx, bed, hours(h, '#c98a9c', '#fdf0d8', '#ffdf9e'));
    form(ctx, (c) => { for (const [x, z, r] of farTrees()) { const [px, py, k] = see([x, 0.8 * r, z]); if (px > -20 && px < W + 20) { c.moveTo(px + r * k, py); c.ellipse(px, py, r * k, 0.8 * r * k, 0, 0, TURN); } } }, hours(h, '#2b2b74', '#8184c8', '#5a438e'));
    // the runway on which he landed, with all its lamps
    for (const [side, colour] of [[-1, P.c1], [1, P.g1]]) for (let i = 0; i < 26; i++) {
      const z = 640 + 70 * i;
      const [x, y, k] = see([330 + 0.2 * (z - 640) + side * 26, 1, z]);
      if (x < -40 || x > W + 40) continue;
      halo(ctx, x, y, 7 + 5 * k, colour, 0.8 * (1 - 0.8 * (1 - h.dusk)), { grain: 0 });
      form(ctx, circlePts(x, y, 1.1 + 0.7 * k, 10), rgba('#fffdf0', mix(0.4, 1, h.dusk)));
    }
    ctx.restore();
  }
  for (const [n, { z, trees }] of woods().entries()) {
    const seen = trees.map(([x, up, r, deeper]) => { const [tx, ty, k, deep] = see([x, up, z + deeper]); return [tx, ty, r * k, deep]; }).filter(([x, y, r, deep]) => deep > 5 && x > -r - 60 && x < W + r + 60 && y > -r - 40);
    if (!seen.length) continue;
    const [, foot, k] = see([see.at[0], 0, z]);
    if (foot - 10 * k > H + 60) continue;
    const [leaf, lit] = [[hours(h, '#4b3a86', '#a3a2d8', '#8a5a98'), hours(h, '#352f7c', '#8f92d0', '#67499a'), hours(h, '#252767', '#6f76c0', '#43518f')][n], hours(h, '#a85c86', above > 0.02 ? '#b9bdec' : '#dfe4ff', '#ffb08a')];
    const stands = 1 - 0.75 * above; // from above one sees round crowns, from the ground a hedge down to the grass
    const shape = (list) => (c) => { for (const [x, y, r] of list) { c.moveTo(x + r, y); c.arc(x, y, r, 0, TURN); if (stands > 0.3) c.rect(x - 0.86 * r, y, 1.72 * r, Math.max(0, foot - y)); } };
    if (above <= 0.02) { // the light on them begins above the highest crown: inside of them one would see the line where it starts
      ctx.save();
      if (lower) { ctx.translate(0, lower[n]); earth(ctx, see, h, foot - 1); }
      form(ctx, shape(seen), leaf, sh(0, foot - 13.2 * k, 0, foot - 2.6 * k, lit, 0.78));
      ctx.restore();
      continue;
    }
    seen.sort((one, other) => other[3] - one[3]);
    const every = Math.ceil(seen.length / 6);
    for (let i = 0; i < seen.length; i += every) { // from the back to the front, each row with its own light
      const row = seen.slice(i, i + every);
      const top = Math.min(...row.map(([, y, r]) => y - r));
      form(ctx, shape(row), leaf, sh(0, top, 0, top + 7 * k, lit, 0.62), sh(0, top + 17 * k, 0, top + 6 * k, hours(h, '#1c1c5c', '#7277bf', '#3f3488'), 0.6));
    }
  }
}

// ── the meadow in front of them ──
/** The late sun stands behind the tower, a little to the left: `way` = where the shadows point on the ground, long = metres of shadow for a metre of height */
export const SHADE = { way: [0.391, -0.921], long: 2.4 };
/** The place on the ground where the shadow of something falls that is `high` metres above [x, z], and `aside` metres to the right of it */
export const lying = ([x, z], high, aside = 0) => [x + SHADE.way[0] * SHADE.long * high - SHADE.way[1] * aside, 0, z + SHADE.way[1] * SHADE.long * high + SHADE.way[0] * aside];
const GRASS = [[0, '#e6a988', '#a8668e'], [1.5, '#c8a585', '#64538f'], [6, '#93ab86', '#3f4f90'], [16, '#6ba487', '#32568a'], [35, '#569b89', '#2b5480'], [90, '#509789', '#28507c']];
const MOWN = [[0, 0], [1.2, 0.02], [5, 0.11], [16, 0.17], [90, 0.2]];
/** The stripes of the mower: a light one lies exactly under your feet, so all of them run towards you */
const STRIPE = { every: 18, wide: 9, from: 3.4 };
/** The mown meadow, last 0..1 = the sun has gone · back = how far it reaches */
export function meadow(ctx, see, { last = 0, back = 44 } = {}) {
  const middle = see.at[0];
  const [near, wide] = [see.at[2] - 420, 1600];
  const all = piece(see, flat(middle - wide, middle + wide, near, back));
  if (!all) return;
  form(ctx, all, byAngle(ctx, see, GRASS.map(([angle, late, gone]) => [angle, tone(late, gone, last)])));
  const { every, wide: broad, from } = STRIPE;
  const first = Math.floor((middle - 380 - from) / every) * every + from;
  const lines = pieces(see, Array.from({ length: 43 }, (_, i) => flat(first + i * every, first + i * every + broad, near, back)));
  const bright = tone('#f6f4be', '#a8b8ff', last);
  beams(ctx, lines, byAngle(ctx, see, MOWN.map(([angle, share]) => [angle, rgba(bright, share)])));
  if (last < 1) form(ctx, all, null, sh(-320, -420, 1050, 760, '#ffd27e', 0.5 * (1 - last)), sh(2300, 1500, 1050, 620, '#2f4f92', 0.5 * (1 - last))); // the late sun comes in from the upper left
}

/** Trees on the meadow, each = [x, z, radius of the crown, height of its middle] */
export const TREES = [[-34, -46, 4.4, 4.8], [-22, -58, 3.7, 4.1], [58, -34, 4.6, 5], [72, -47, 3.8, 4.2], [89, -52, 4.8, 5.2], [205, -226, 4.4, 4.8], [222, -243, 3.7, 4.1], [229, -262, 4.9, 5.3], [244, -283, 4, 4.4], [240, -306, 4.6, 5], [252, -328, 3.6, 4], [246, -349, 4.6, 5], [66, -331, 4.4, 4.8], [80, -350, 3.7, 4.1], [57, -356, 4.9, 5.3]];
/** Their shadows, all in one shape. a = strength */
export function treeShadows(ctx, see, list, a, colour = '#2a3280') {
  if (a <= 0) return;
  const shapes = [];
  for (const [x, z, r, high] of list) {
    const crown = Array.from({ length: 26 }, (_, i) => { const turn = (i / 26) * TURN; return see(lying([x, z], high + 0.94 * r * Math.sin(turn), r * Math.cos(turn))); });
    if (crown.some(([px, py, , deep]) => deep < 2 || Math.abs(px) > 6000 || Math.abs(py) > 6000)) continue;
    const trunk = [lying([x, z], 0, -0.32), lying([x, z], high, -0.32), lying([x, z], high, 0.32), lying([x, z], 0, 0.32)].map(see);
    shapes.push(outline(crown), outline(trunk)); // outline() lets all of them run the same way round, or the trunk would cut a gap into the crown
  }
  beams(ctx, shapes, rgba(colour, 0.62 * a));
}
/** One tree from any side: two round crowns that catch the light on the left */
export function trees(ctx, see, list, h) {
  const all = list.map(([x, z, r, high]) => ({ crown: see([x, high, z]), foot: see([x, 0, z]), r })).filter(({ crown: [x, y, k, deep], r }) => deep > 4 && x > -r * k - 40 && x < W + r * k + 40 && y > -r * k - 60 && y < H + r * k + 60).sort((one, other) => other.crown[3] - one.crown[3]);
  const [leaf, lit, dark] = [hours(h, '#26306c', '#6f86b8', '#3a8272', '#2c4478'), hours(h, '#5a5aa4', '#dff0d8', '#ffdc8e', '#d98496'), hours(h, '#151a4c', '#3f4f94', '#1f466c', '#1a2558')];
  for (const { crown: [x, y, k], foot, r } of all) {
    const size = r * k;
    if (foot[3] > 2) form(ctx, limb([[x, y], foot.slice(0, 2)], [0.3 * k, 0.42 * k], 6), dark);
    form(ctx, (c) => { for (const [dx, dy, share] of [[0, 0, 1], [-0.46, 0.34, 0.62], [0.5, 0.3, 0.6]]) { c.moveTo(x + (dx + share) * size, y + dy * size); c.arc(x + dx * size, y + dy * size, share * size, 0, TURN); } }, leaf, sh(x + 0.9 * size, y + size, x - 0.2 * size, y - 0.1 * size, dark, 0.9), sh(x - 0.75 * size, y - 0.95 * size, x + 0.1 * size, y + 0.1 * size, lit, 0.85));
  }
}

/**
 * The shadow of a tower on the ground, as if it were cut out of cardboard. foot = [x, z], half = half the width of its stem, solid = so high it has walls, floors = [first, last, height of one] of the open steel above them,
 * profile = [[height above the last floor, half width], …], glass = [low, high] of the milk glass in it · beside = [x0, x1, z0, z1, height] of a plain house next to it, both shadows melt into one · a = strength
 */
export function towerShadow(ctx, see, foot, { half, solid, floors: [first, last, storey], profile, glass, mast, beside = null }, a, colour = '#2a2f7e') {
  if (a <= 0) return;
  const at = (high, aside) => lying(foot, high, aside);
  const across = (low, high, wide) => [at(low, -wide), at(high, -wide), at(high, wide), at(low, wide)];
  const top = last * storey;
  const shapes = [across(0, solid, half)];
  if (beside) {
    const [x0, x1, z0, z1, high] = beside;
    const corners = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].flatMap((corner) => [lying(corner, 0), lying(corner, high)]);
    shapes.push(outline(corners.map(([x, , z]) => [x, z])).map(([x, z]) => [x, 0, z]));
  }
  for (let i = first; i <= last; i++) shapes.push(across(i * storey - 0.75, i * storey, half));
  for (let i = 0; i <= 5; i++) { const x = mix(-half + 0.5, half - 0.5, i / 5); shapes.push([at(solid, x - 0.42), at(top, x - 0.42), at(top, x + 0.42), at(solid, x + 0.42)]); }
  for (let i = 1; i < profile.length; i++) {
    const [[low, one], [high, two]] = [profile[i - 1], profile[i]];
    if (low >= glass[0] && high <= glass[1]) continue;
    shapes.push([at(top + low, -one), at(top + high, -two), at(top + high, two), at(top + low, one)]);
  }
  const roof = profile.at(-1)[0];
  shapes.push([at(top + roof - 1, -0.7), at(top + mast, -0.32), at(top + mast, 0.32), at(top + roof - 1, 0.7)]);
  const dark = rgba(colour, 0.8 * a);
  beams(ctx, pieces(see, [across(solid, top, half)]), rgba(colour, 0.34 * a)); // the floors let some light through
  beams(ctx, pieces(see, shapes).map((shape) => outline(shape)), dark); // all of them run the same way round, so where two overlap nothing gets lighter
  // the milk glass lets the sun through: a warm light lies on the grass, with the bars between its panes
  const wideAt = (high) => { const i = Math.max(1, profile.findIndex(([y]) => y >= high)); const [[low, one], [up, two]] = [profile[i - 1], profile[i]]; return mix(one, two, clamp((high - low) / (up - low || 1))); };
  const [low, high] = glass;
  const pane = pieces(see, [[at(top + low, -wideAt(low)), at(top + high, -wideAt(high)), at(top + high, wideAt(high)), at(top + low, wideAt(low))]]);
  if (!pane.length) return;
  const [sill, lintel] = [at(top + low, 0), at(top + high, 0)].map(see);
  ctx.save();
  ctx.globalAlpha *= a;
  beams(ctx, pane, '#e9a878', sh(sill[0], sill[1], mix(sill[0], lintel[0], 0.9), mix(sill[1], lintel[1], 0.9), '#ffe3a8', 0.95), sh(lintel[0], lintel[1], mix(lintel[0], sill[0], 0.4), mix(lintel[1], sill[1], 0.4), '#b8708e', 0.7));
  beams(ctx, pieces(see, Array.from({ length: 9 }, (_, i) => { const share = (i - 4) / 4.5; const [x0, x1] = [share * wideAt(low), share * wideAt(high)]; return [at(top + low, x0 - 0.22), at(top + high, x1 - 0.22), at(top + high, x1 + 0.22), at(top + low, x0 + 0.22)]; })), rgba('#7a4a86', 0.75));
  ctx.restore();
}
