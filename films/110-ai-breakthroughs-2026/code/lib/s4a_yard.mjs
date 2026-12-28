// The schoolyard and the room under it, built once and shown from every side (4.07 to 4.24). Metres: X right, Y up, asphalt at Y = 0, Z towards somebody who stands at the foot of the stairs.
//   above(ctx, cam, t, { mood })        sky, school, trees and the asphalt with its chalk, seen by a camera over the ground
//   pit(ctx, cam, t, { light })         the hole in it, black inside · nearRim(ctx, cam, t, { mood }) the asphalt on our side of the hole, painted after the stairs
//   below(ctx, cam, t, { mood, up })    the dark under the yard with the bright opening, seen by a camera under the ground. up(c) paints what stands at the rim against the sky
//   stairs(ctx, cam, t, { … })          the slabs, each with the people that `on` puts on it
//   waves(ctx, place, t, { … })         the hidden order: golden waves that all dip at the prime numbers
import {
  art, blob, circlePts, clamp, form, halo, lin, memo, mix, mixHex, orb, osc, plate, prng, rgba, s2, sh, spline, trace, W,
} from '../../../../bausatz/index.mjs';
import { chalkFigure, chalkLine } from './s4a_numbers.mjs';
import { block, H, laid } from './s4a_parts.mjs';
import { GOLD } from './look.mjs';

export const HOLE = { x: 3, z0: 0, z1: 12 };
export const STEP = { wide: 2.6, deep: 1.3, high: 0.55, thick: 0.3, count: 8 };
/** The middle of the tread of step i, y = its surface. Step 8 is the golden one */
export const tread = (i, share = 0.5) => [0, -STEP.high * (i + 1), STEP.deep * (i + share)];

// ── light of the day ──
export const MOODS = {
  morning: { sky: ['#27357f', '#7d6aa8', '#ffb27a', '#ffe2ae'], far: '#4b3f7c', wall: '#7a4a55', wallLit: '#f0a56a', wallDark: '#2e2350', ground: ['#1f1f4c', '#3f3768', '#8a6a86', '#e6a57c'], trees: '#2b2a55', treesLit: '#f2a766', side: 1 },
  fog: { sky: ['#6f7a94', '#98a1b4', '#bcc2cc', '#d3d5d8'], far: '#97a0b2', wall: '#8a93a6', wallLit: '#aab0be', wallDark: '#7b8499', ground: ['#3f4866', '#5a637e', '#8a92a6', '#b9bec8'], trees: '#7d879c', treesLit: '#a9b0be', side: 1 },
  noon: { sky: ['#1f62bd', '#3f8ddb', '#8cc6ec', '#d9f0f2'], far: '#4f74ac', wall: '#a0523f', wallLit: '#e98f62', wallDark: '#4a2742', ground: ['#2b2f63', '#55568a', '#8886a8', '#c9bfc4'], trees: '#1f5a50', treesLit: '#a6cf78', side: 1 },
  dusk: { sky: ['#1d1650', '#5a2a78', '#c4486f', '#ff9d6a'], far: '#3a2160', wall: '#4b2558', wallLit: '#c65a6a', wallDark: '#24133f', ground: ['#160f33', '#35204f', '#6b3560', '#b9566a'], trees: '#25164a', treesLit: '#8f3f66', side: -1 },
};
const skyPlate = (mood) => memo(`4a sky ${mood}`, () => {
  const [top, high, low, sun] = MOODS[mood].sky;
  const side = MOODS[mood].side;
  return plate(W + 400, 1500, (x, y) => {
    const near = Math.hypot((x - (side > 0 ? 1700 : 500)) / 1150, (y - 1290) / 620);
    return clamp(0.1 + 0.62 * (y / 1500) ** 1.35 + 0.36 * Math.exp(-(near ** 2)));
  }, [[0, top], [0.42, high], [0.76, low], [1, sun]], { grain: 0.24, seed: 11 });
});

/** Leaves of a tree in one shape: lobes with a common light. Metres, foot of the trunk at 0, 0 */
const treeArt = (mood, kind) => art(`4a tree ${mood} ${kind}`, 760, 900, (c) => {
  const { trees, treesLit, side } = MOODS[mood];
  const random = prng(61 + kind * 17);
  form(c, [[352, 900], [362, 560], [402, 560], [416, 900]], mixHex(trees, '#0a0a20', 0.45), sh(side > 0 ? 420 : 350, 0, side > 0 ? 376 : 392, 0, treesLit, 0.6));
  const lobes = Array.from({ length: 34 }, () => { const [a, d, r] = [random() * 6.283, Math.sqrt(random()), random()]; return [384 + Math.cos(a) * d * 262, 330 + Math.sin(a) * d * 236, 70 + 62 * r]; }).sort((p, q) => p[1] - q[1]);
  lobes.toReversed().forEach(([x, y, r]) => form(c, circlePts(x, y, r, 26), mixHex(trees, '#0a0a20', clamp((y - 200) / 700)), orb(x + side * r * 0.45, y - r * 0.5, r * 1.15, treesLit, clamp(0.75 - (y - 120) / 620))));
}, 0.8);
const tree = (ctx, cam, mood, [x, z, h, kind]) => {
  const [px, py, k, depth] = cam.put([x, 0, z]);
  if (depth < 1) return;
  const high = h * k;
  ctx.drawImage(treeArt(mood, kind), px - (high * 760) / 1800, py - high, (high * 760) / 900, high);
};

/** The school: a brick front with two rows of tall windows, stone sills and a gable. 24 m wide, 9 m to the eaves */
const schoolArt = (mood) => art(`4a school ${mood}`, 1680, 940, (c) => {
  const { wall, wallLit, wallDark, side } = MOODS[mood];
  const pane = { morning: '#ffd9a0', fog: '#b9c0cc', noon: '#bfe4ee', dusk: '#ffb06a' }[mood];
  const outline = [[0, 940], [0, 250], [560, 250], [840, 30], [1120, 250], [1680, 250], [1680, 940]];
  form(c, outline, wall, sh(side > 0 ? 1680 : 0, 300, side > 0 ? 300 : 1400, 620, wallLit, 0.62), sh(0, 1000, 0, 560, wallDark, 0.8));
  const random = prng(12);
  for (let i = 0; i < 420; i++) { // single bricks
    const [x, y, dark] = [random() * 1650, 262 + random() * 660, random()];
    form(c, [[x, y], [x + 30, y], [x + 30, y + 9], [x, y + 9]], rgba(dark > 0.5 ? wallDark : wallLit, 0.22));
  }
  form(c, [[-14, 236], [560, 236], [840, 12], [1120, 236], [1694, 236], [1694, 262], [1116, 262], [840, 44], [564, 262], [-14, 262]], mixHex(wall, wallDark, 0.7), sh(0, 230, 0, 256, wallLit, 0.7));
  const window3 = (x, y, w, h, bright) => {
    form(c, [[x - 10, y - 12], [x + w + 10, y - 12], [x + w + 10, y + h + 14], [x - 10, y + h + 14]], mixHex(wall, wallLit, 0.4));
    form(c, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], mixHex(wallDark, '#0b0d2a', 0.4), sh(x + w, y, x, y + h * 0.9, pane, bright));
    form(c, [[x + w / 2 - 4, y], [x + w / 2 + 4, y], [x + w / 2 + 4, y + h], [x + w / 2 - 4, y + h]], mixHex(wall, wallLit, 0.3));
    form(c, [[x, y + h * 0.4 - 4], [x + w, y + h * 0.4 - 4], [x + w, y + h * 0.4 + 4], [x, y + h * 0.4 + 4]], mixHex(wall, wallLit, 0.3));
    form(c, [[x - 16, y + h + 14], [x + w + 16, y + h + 14], [x + w + 16, y + h + 26], [x - 16, y + h + 26]], mixHex(wall, wallLit, 0.7), sh(0, y + h + 30, 0, y + h + 16, wallDark, 0.6));
  };
  for (const y of [318, 610]) for (let i = 0; i < 12; i++) if (y < 500 || (i !== 5 && i !== 6)) window3(48 + i * 136, y, 74, 170, (y < 500 ? 0.95 : 0.5) * (0.55 + 0.45 * random()));
  form(c, [[748, 940], [748, 640], [932, 640], [932, 940]], mixHex(wall, wallLit, 0.45));
  form(c, [[766, 940], [766, 660], [914, 660], [914, 940]], mixHex(wallDark, '#141034', 0.5), sh(920, 700, 790, 800, wallLit, 0.5));
  form(c, circlePts(840, 156, 44, 40), mixHex(wallDark, '#141034', 0.3), orb(858, 140, 50, pane, 0.9)); // the round window under the roof
}, 1);
const FRONT = -17;
function school(ctx, cam, mood) {
  laid(ctx, cam, schoolArt(mood), [-13, 12.6, FRONT], [26, 0, 0], [0, -12.6, 0], { nu: 6, nv: 3 });
}
const fence = (ctx, cam, mood, x, z0, z1) => {
  const { trees, treesLit } = MOODS[mood];
  const count = Math.round((z1 - z0) / 0.55);
  for (let i = 0; i <= count; i++) {
    const z = mix(z0, z1, i / count);
    const [a, b] = [cam.put([x, 0, z]), cam.put([x, 1.7, z])];
    if (a[3] < 1) continue;
    const w = 0.035 * a[2];
    form(ctx, [[a[0] - w, a[1]], [a[0] + w, a[1]], [b[0] + w, b[1]], [b[0], b[1] - 2.4 * w], [b[0] - w, b[1]]], trees, sh(a[0] + w, 0, a[0] - w, 0, treesLit, 0.5));
  }
  for (const y of [0.35, 1.45]) cam.face(ctx, [[x, y, z0], [x, y, z1], [x, y + 0.07, z1], [x, y + 0.07, z0]], mixHex(trees, treesLit, 0.2));
};

// ── the asphalt from above, 40 × 40 m, X −20 … 20 from the left, Z −17 … 23 from the top ──
export const YARD = { x: -20, z: -17, wide: 40, high: 40 };
const PX = 44; // px per metre
/** What is drawn and worn into the asphalt, without the ground itself. Its light is painted on the screen, so that the grain stays fine in front of the lens */
export const marks = (mood) => art(`4a marks ${mood}`, YARD.wide * PX, YARD.high * PX, (c) => {
  const { ground: [deep, , base, lit] } = MOODS[mood];
  const [w, h] = [YARD.wide * PX, YARD.high * PX];
  const at = (x, z) => [(x - YARD.x) * PX, (z - YARD.z) * PX];
  const random = prng(5);
  for (let i = 0; i < 9; i++) { // patches of newer asphalt, and cracks
    const [x, y, pw, ph] = [random() * w, random() * h, 60 + 150 * random(), 50 + 120 * random()];
    form(c, [[x, y], [x + pw, y + 8], [x + pw - 10, y + ph], [x + 6, y + ph - 6]], rgba(deep, 0.2));
  }
  c.strokeStyle = rgba(deep, 0.65);
  for (let i = 0; i < 16; i++) {
    let [x, y, a] = [random() * w, random() * h, random() * 6.283];
    c.lineWidth = 1.4 + 1.6 * random();
    c.beginPath();
    c.moveTo(x, y);
    for (let k = 0; k < 12; k++) { a += (random() - 0.5) * 1.1; x += 26 * Math.cos(a); y += 26 * Math.sin(a); c.lineTo(x, y); }
    c.stroke();
  }
  const chalk = mixHex('#fdf3df', base, mood === 'fog' ? 0.35 : 0.08);
  const mark = (points, wide, a = 0.5) => chalkLine(c, points.map(([x, z]) => [...at(x, z), PX]), wide, { colour: lit, a, seed: Math.round(points[0][0] * 7), rough: 0.5 });
  const circle = (x, z, r, a, wide = 0.12) => mark(circlePts(x, z, r, 90).concat([[x, z - r]]), wide, a);
  mark([[-18, 21], [-18, -14], [18, -14], [18, 21]].flatMap((p, i, all) => (i ? spline([all[i - 1], p], 30) : [])), 0.12, 0.4); // the painted court
  circle(12, 12, 3, 0.35);
  chalkFigure(c, ([u, v]) => [...at(-16.5 + u * 8.6, -11 + v * 9.6), PX * 9], '2', { wide: 0.085, colour: chalk, rough: 0.34 });
  circle(8.6, -8.6, 3.1, 0.5, 0.1);
  chalkFigure(c, ([u, v]) => [...at(7.7 + u * 3, -10 + v * 3), PX * 3], '7', { wide: 0.11, colour: chalk });
  circle(14.4, -3.4, 3.6, 0.5, 0.1);
  chalkFigure(c, ([u, v]) => [...at(13.1 + u * 3, -4.9 + v * 3), PX * 3], '11', { wide: 0.11, colour: chalk });
});
/** A picture of the ground laid under a camera without roll, row by row of the screen, so the perspective is exact. picture covers x, z, wide × high metres */
export function carpet(ctx, cam, picture, { x, z, wide, high }) {
  const flat = Math.hypot(cam.ahead[0], cam.ahead[2]);
  const [fx, fz] = [cam.ahead[0] / flat, cam.ahead[2] / flat];
  const [rx, rz] = [cam.right[0], cam.right[2]];
  const height = cam.eye[1];
  if (height <= 0.02) return;
  const [px, pz] = [picture.width / wide, picture.height / high];
  const screenAt = (reach) => cam.put([cam.eye[0] + fx * reach, 0, cam.eye[2] + fz * reach]);
  const horizon = cam.put([cam.eye[0] + fx * 5000, height, cam.eye[2] + fz * 5000])[1];
  const pitch = Math.atan2(-cam.ahead[1], flat);
  const middle = screenAt(10)[0]; // the point straight ahead stands at the same x in every row
  const cy = horizon + cam.f * Math.tan(pitch);
  const reachAt = (y) => height / Math.tan(Math.atan2(y - cy, cam.f) + pitch); // metres along the ground
  for (let y = Math.max(-80, Math.ceil(horizon + 3)); y < H + 80;) {
    const step = Math.min(6, Math.max(2, Math.round((y - horizon) / 40)));
    const row = y + step / 2;
    const reach = reachAt(row);
    const depth = reach * Math.cos(pitch) + height * Math.sin(pitch);
    const slope = (reachAt(row + 1) - reachAt(row - 1)) / 2;
    const side = depth / cam.f;
    // picture = P + U · (screen x − middle) + V · (screen y − row)
    const [ux, uy, vx, vy] = [rx * side * px, rz * side * pz, fx * slope * px, fz * slope * pz];
    const [ox, oy] = [(cam.eye[0] + fx * reach - x) * px, (cam.eye[2] + fz * reach - z) * pz];
    const det = ux * vy - uy * vx;
    if (reach > 0 && Math.abs(det) > 1e-9) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-90, y, W + 180, step + 0.6);
      ctx.clip();
      const [a, b, c, d] = [vy / det, -uy / det, -vx / det, ux / det];
      ctx.transform(a, b, c, d, middle - a * ox - c * oy, row - b * ox - d * oy);
      ctx.drawImage(picture, 0, 0);
      ctx.restore();
    }
    y += step;
  }
}
/** The asphalt under a camera that stands over it: its light, then what is drawn on it */
export function ground(ctx, cam, mood, { chalk = true } = {}) {
  const { ground: [deep, dark, base, lit], side } = MOODS[mood];
  const [, horizon] = cam.put([cam.eye[0] + cam.ahead[0] * 4000, 0, cam.eye[2] + cam.ahead[2] * 4000]);
  const warm = cam.put([side * 9, 0, cam.eye[2] + cam.ahead[2] * 16]);
  const wide = [[-90, horizon - 1], [W + 90, horizon - 1], [W + 90, H + 90], [-90, H + 90]];
  form(ctx, wide, dark, sh(side > 0 ? W + 200 : -200, horizon, side > 0 ? 200 : W - 200, horizon + 700, base, 0.9), orb(clamp(warm[0], -100, W + 100), Math.min(warm[1], H), 900, lit, 0.62), sh(0, H + 160, 0, horizon + 330, deep, 0.75));
  if (chalk) carpet(ctx, cam, marks(mood), YARD);
}

/** Sky, houses, school, trees, fence and ground. behind: 1 = the camera looks the other way, away from the school */
export function above(ctx, cam, t, { mood = 'morning', behind = 0, bare = false, under = false } = {}) {
  const colours = MOODS[mood];
  const [, horizon] = cam.put([cam.eye[0] + cam.ahead[0] * 4000, cam.eye[1], cam.eye[2] + cam.ahead[2] * 4000]);
  const shift = Math.atan2(cam.ahead[0], -cam.ahead[2]) * 300;
  ctx.drawImage(skyPlate(mood), -200 - (behind ? 0 : clamp(shift, -190, 190)), Math.min(-60, horizon - 1300), W + 400, Math.max(1500, horizon + 260));
  if (!under) ground(ctx, cam, mood, { chalk: !bare }); // from under the yard there is no ground to be seen
  if (under && Math.abs(cam.ahead[0]) > 0.7) return; // looking across, there is only sky
  const roofs = memo('4a roofs', () => { const random = prng(77); let x = -70; const list = []; while (x < 70) { const w = 5 + 6 * random(); list.push([x, w, 4 + 5 * random(), random()]); x += w + 1.4 * random(); } return list; });
  const far = behind ? 44 : -46;
  for (const [x, w, h, peak] of roofs) cam.face(ctx, [[x, 0, far], [x, h, far], [x + w / 2, h + 1.6 + 2 * peak, far], [x + w, h, far], [x + w, 0, far]], mixHex(colours.far, colours.sky[2], 0.22), cam.sh([x + (colours.side > 0 ? w : 0), h, far], [x + w * 0.4, h * 0.3, far], colours.sky[2], 0.5));
  if (!behind) {
    tree(ctx, cam, mood, [-17, -20, 12, 0]);
    tree(ctx, cam, mood, [19, -21, 13, 1]);
    school(ctx, cam, mood);
  } else {
    for (const spot of [[-15, 32, 11, 1], [4, 36, 9, 0], [17, 30, 12, 2]]) tree(ctx, cam, mood, spot);
  }
  if (!behind) {
    fence(ctx, cam, mood, -19.4, -16, 14);
    fence(ctx, cam, mood, 19.4, -16, 14);
    tree(ctx, cam, mood, [-18.2, -9, 9, 2]);
    tree(ctx, cam, mood, [18.6, -11, 10, 0]);
  }
}

// ── the edge of the hole: the yard is as soft as a blanket ──
/** Points along the rim, clockwise from the back left corner. sag = metres the hem hangs */
export const rim = (t, { grow = 0, sag = 0.06, open = 1 } = {}) => {
  const [x, z0, z1] = [HOLE.x + grow, HOLE.z0 - grow, HOLE.z1 + grow];
  const near = mix(z0, z1, open);
  const soft = (m) => sag * (0.62 * Math.sin(m * 1.7) + 0.38 * Math.sin(m * 2.9 + 1)) + 0.012 * Math.sin(t * 0.9 + m);
  let walked = 0;
  const edge = (a, b) => {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(2, Math.ceil(long / 0.22));
    const points = Array.from({ length: n }, (_, i) => { const m = walked + (long * i) / n; return [mix(a[0], b[0], i / n) + 0.6 * soft(m + 7), soft(m), mix(a[1], b[1], i / n) + 0.6 * soft(m + 3)]; });
    walked += long;
    return points;
  };
  return [...edge([-x, z0], [x, z0]), ...edge([x, z0], [x, near]), ...edge([x, near], [-x, near]), ...edge([-x, near], [-x, z0])];
};
const CURTAIN = 4.6;
/** The side of the yard that hangs down behind the stairs, for a camera under the ground at the left of them. writing = a picture on it, it lies from z0 to z1 metres and from the height y down */
export function curtain(ctx, cam, t, { mood = 'noon', light = 1, writing = null, at = { z0: 1.5, z1: 10.5, y: -0.5 }, write = 1 } = {}) {
  const { ground: [, dark, base], sky } = MOODS[mood];
  const x = HOLE.x + 0.25;
  const n = 92;
  const spot = (i, y) => [x + 0.12 * Math.sin(i * 0.9 + 0.3 * y + t * 0.5) * Math.min(1, -y), y, mix(-1.6, 21.6, i / n)];
  const top = Array.from({ length: n + 1 }, (_, i) => spot(i, 0));
  const foot = top.map((_, i) => spot(i, -CURTAIN - 0.5 * Math.sin(i * 0.41) - 0.2 * Math.sin(i * 1.13)));
  cam.face(ctx, [...top, ...foot.toReversed()], mixHex(mixHex(dark, '#10133a', 0.35), base, 0.12), cam.sh([x, 0.4, 3], [x, -3.4, 9], mixHex(base, sky[2], 0.42), 0.8 * light), cam.sh([x, -CURTAIN - 0.5, 6], [x, -1.7, 5], '#0a0c28', 0.95));
  for (let i = 2; i < n; i += 4) { // deep folds, one side dark, the other catches the sky
    const w = 0.5 + 0.3 * Math.sin(i * 2.7);
    cam.face(ctx, [top[i], spot(i + w, -2), foot[Math.min(n, i + 1)], spot(i + 2.4 * w, -2.4), top[Math.min(n, i + 1)]], null, cam.sh([x, 0, top[i][2]], [x, -3.9, top[i][2] + 0.2], '#12143c', 0.5));
    cam.face(ctx, [top[i - 1], spot(i - 0.4, -1.7), foot[i], spot(i, -1.7), top[i]], null, cam.sh([x, 0.2, top[i][2]], [x, -3, top[i][2]], mixHex(base, sky[2], 0.6), 0.45 * light));
  }
  if (writing && write > 0) {
    ctx.save();
    const rightEdge = cam.put([x, at.y, mix(at.z0, at.z1, write)])[0];
    ctx.beginPath();
    ctx.rect(-90, -90, rightEdge + 90, H + 180);
    ctx.clip();
    const long = at.z1 - at.z0;
    laid(ctx, cam, writing, [x - 0.16, at.y, at.z0], [0, 0, long], [0, (-long * writing.height) / writing.width, 0], { nu: 12, nv: 4 });
    ctx.restore();
  }
}
/** The hole seen from above: black, with a little light on what hangs under its edge */
export function pit(ctx, cam, t, { mood = 'morning', deep = '#07071a', glow = 0 } = {}) {
  const { ground: [, dark, base, lit] } = MOODS[mood];
  const edge = rim(t);
  const outline = cam.outline(edge);
  const hem = (from, to, normal, hang = 0.5) => { // the soft thickness of the yard on the far sides
    if (!cam.faces([(from[0] + to[0]) / 2, 0, (from[2] + to[2]) / 2], normal)) return;
    const long = Math.hypot(to[0] - from[0], to[2] - from[2]);
    const n = Math.ceil(long / 0.16);
    const line = Array.from({ length: n + 1 }, (_, i) => [mix(from[0], to[0], i / n), 0.05, mix(from[2], to[2], i / n)]);
    const deepAt = (i) => hang + 0.13 * Math.sin((i * long * 2.1) / n + 1) + 0.07 * Math.sin((i * long * 4.7) / n);
    const low = line.map(([x, , z], i) => [x, -deepAt(i), z]);
    cam.face(ctx, [...line, ...low.toReversed()], mixHex(dark, base, hang > 1 ? 0 : 0.25), cam.sh([from[0], 0.05, from[2]], [from[0], -0.55 * (hang > 1 ? 3 : 1), from[2]], hang > 1 ? base : lit, 0.6), hang > 1 ? cam.sh([from[0], -hang - 0.1, from[2]], [from[0], -0.6, from[2]], deep, 0.95) : null);
    for (let i = 3; i < n - 2; i += 5) cam.face(ctx, [line[i], low[i + 2], low[i - 1]], rgba('#0a0a22', 0.34)); // folds
  };
  form(ctx, outline, deep, glow > 0 ? (c) => halo(c, W / 2, 900, 900, GOLD.base, 0.4 * glow) : null);
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  hem([-HOLE.x, 0, HOLE.z0], [HOLE.x, 0, HOLE.z0], [0, 0, 1]);
  hem([-HOLE.x, 0, HOLE.z0], [-HOLE.x, 0, HOLE.z1], [1, 0, 0]);
  hem([HOLE.x, 0, HOLE.z0], [HOLE.x, 0, HOLE.z1], [-1, 0, 0], CURTAIN); // on this side the blanket hangs down deep
  hem([-HOLE.x, 0, HOLE.z1], [HOLE.x, 0, HOLE.z1], [0, 0, -1]);
  ctx.restore();
  ctx.save(); // the bright turned edge
  ctx.strokeStyle = mixHex(base, lit, 0.75);
  ctx.lineWidth = Math.max(2, 0.06 * cam.put([0, 0, 0])[2]);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  trace(ctx, outline);
  ctx.stroke();
  ctx.restore();
}
/** The piece of yard that closes the hole. u 0 = it lies flat … 1 = turned over to the left like a blanket. Its left edge stays where it is, the free edge swings over in a bow.
 *  writing = a picture that lies on it, HOLE wide and long */
export function flap(ctx, cam, t, u, { mood = 'morning', writing = null } = {}) {
  const { ground: [deep, dark, base, lit], side } = MOODS[mood];
  const [n, wide] = [22, 2 * HOLE.x];
  const theta = 2.96 * u;
  const profile = [[-HOLE.x, 0.02]];
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) / n;
    const loose = 0.16 * Math.sin(u * Math.PI) * Math.sin(s * 5 - t * 2.4);
    const bend = theta * clamp(s / 0.3) ** 0.9 + loose;
    const [x, y] = profile.at(-1);
    profile.push([x + (Math.cos(bend) * wide) / n, Math.max(0.04 * u, y + (Math.sin(bend) * wide) / n)]);
  }
  const at = (i, share) => { const [x, y] = profile[i]; const ripple = (0.05 + 0.09 * u) * Math.sin(share * 9 + i * 0.35 + t * 0.7) * clamp(i / 5); return [x, y + ripple * (u > 0.01 ? 1 : 0) * Math.min(1, u * 6), mix(HOLE.z0, HOLE.z1, share)]; };
  const strips = Array.from({ length: n }, (_, i) => i).sort((p, q) => {
    const far = (i) => Math.hypot(profile[i][0] - cam.eye[0], profile[i][1] - cam.eye[1]);
    return far(q) - far(p);
  });
  const ROWS = 8;
  if (u < 0.12) { // lying flat it is nothing but yard
    const row = (k) => Array.from({ length: ROWS + 1 }, (_, r) => at(k, r / ROWS));
    ctx.save();
    ctx.beginPath();
    trace(ctx, cam.outline([...row(0), ...row(n).toReversed()]));
    ctx.clip();
    ground(ctx, cam, mood);
    ctx.restore();
  }
  for (const i of strips) {
    const [a, b] = [profile[i], profile[i + 1]];
    const normal = [-(b[1] - a[1]), b[0] - a[0], 0];
    const topSide = cam.faces([a[0], a[1], 6], normal);
    const long = Math.hypot(normal[0], normal[1]) || 1;
    const facing = (side * normal[0] * 0.75 + normal[1] * 0.6) / long * (topSide ? 1 : -1);
    const bright = Math.round(12 * clamp(0.5 + 0.5 * facing)) / 12;
    const edge = (k) => Array.from({ length: ROWS + 1 }, (_, r) => at(k, r / ROWS));
    const tone = topSide ? mixHex(dark, base, 0.2 + 0.75 * bright) : mixHex(mixHex(deep, '#3b3a78', 0.5), mixHex(lit, '#c9b3d8', 0.4), 0.12 + 0.6 * bright);
    const shape = [...edge(i), ...edge(i + 1).toReversed()];
    const flatOut = cam.outline(shape);
    if (flatOut.length < 3) continue;
    ctx.save();
    if (u < 0.12) ctx.globalAlpha *= s2(u / 0.12);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = tone;
    ctx.beginPath();
    trace(ctx, flatOut);
    ctx.stroke(); // closes the hairline to the next strip
    form(ctx, flatOut, tone, cam.sh([a[0], a[1], HOLE.z1 + 1], [a[0], a[1], HOLE.z0 + 3], topSide ? deep : mixHex(deep, '#3b3a78', 0.4), 0.5));
    ctx.restore();
    if (writing && topSide) laid(ctx, cam, writing, [a[0], a[1] + 0.004, HOLE.z0], [(b[0] - a[0]) * n, (b[1] - a[1]) * n, 0], [0, 0, HOLE.z1 - HOLE.z0], { nu: 1, nv: 18, from: [i / n, 0], to: [(i + 1) / n, 1], shift: i / n });
  }
  const free = Array.from({ length: 25 }, (_, r) => at(n, r / 24)).map(cam.put); // the hem at the free edge
  if (u > 0.004 && free.every((p) => p[3] > 0.2)) {
    ctx.save();
    ctx.strokeStyle = mixHex(base, lit, 0.8);
    ctx.lineWidth = Math.max(2, 0.07 * free[12][2]);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    trace(ctx, free, false);
    ctx.stroke();
    ctx.restore();
  }
}
/** The asphalt between us and the hole */
export const nearRim = (ctx, cam, t, { mood = 'morning' } = {}) => {
  if (cam.eye[2] <= HOLE.z1) return;
  ctx.save();
  ctx.beginPath();
  trace(ctx, cam.outline([[-40, 0, HOLE.z1], [40, 0, HOLE.z1], [40, 0, cam.eye[2] + 1], [-40, 0, cam.eye[2] + 1]]));
  ctx.clip();
  ground(ctx, cam, mood);
  ctx.restore();
};

/**
 * Seen from under the yard. open 0..1 = how far the blanket is lifted, from the back edge towards us · up(c) paints what is up there, before the sky in the opening
 * dim 0..1 darkens the sky, for the slit that closes · beam 0..1 daylight that falls in
 */
export function below(ctx, cam, t, { mood = 'noon', open = 1, up = null, beam = 1, tone = '#080a20', cloth = '#1b2150', shade = 0 } = {}) {
  form(ctx, [[-90, -90], [W + 90, -90], [W + 90, 1200], [-90, 1200]], tone);
  const edge = rim(t, { sag: 0.12, open });
  const outline = cam.outline(edge);
  const spread = outline.reduce(([l, h, r, b], [x, y]) => [Math.min(l, clamp(x, -400, W + 400)), Math.min(h, clamp(y, -400, H + 400)), Math.max(r, clamp(x, -400, W + 400)), Math.max(b, clamp(y, -400, H + 400))], [1e9, 1e9, -1e9, -1e9]);
  const [mx, my] = outline.length ? [(spread[0] + spread[2]) / 2, mix(spread[1], spread[3], 0.6)] : [W / 2, -300];
  const wide = outline.length ? clamp(0.62 * (spread[2] - spread[0]), 40, 1100) : 0;
  // the underside of the yard: folds of heavy cloth that run away from the opening
  const folds = memo('4a folds', () => { const random = prng(41); return Array.from({ length: 38 }, (_, i) => ({ a: (i / 38) * 6.283 + 0.1 * random(), near: 0.1 + 0.3 * random(), far: 3 + 8 * random(), wide: 0.25 + 0.5 * random() })); });
  const [cx, cz] = [0, mix(HOLE.z0, HOLE.z1, open / 2)];
  halo(ctx, mx, my, wide * 2.6, cloth, 0.95 * Math.min(1, open * 1.5), { grain: 0.45 });
  for (const { a, near, far, wide: w } of folds) {
    const [dx, dz] = [Math.cos(a), Math.sin(a)];
    const reach = 1 / Math.max(Math.abs(dx) / HOLE.x, Math.abs(dz) / (6 * open + 0.01));
    const p = (r, side) => [cx + dx * r - dz * side, 0, cz + dz * r + dx * side];
    const bow = Array.from({ length: 9 }, (_, i) => { const v = i / 8; return p(reach + near + far * v, 0.5 * Math.sin(v * 2.4 + a * 3)); });
    const fat = (i) => w * Math.sin(Math.PI * clamp(0.12 + 0.88 * (i / 8))) * 0.55;
    const strip = (from, to) => [...bow.map(([x, y, z], i) => [x - dz * fat(i) * from, y, z + dx * fat(i) * from]), ...bow.map(([x, y, z], i) => [x - dz * fat(i) * to, y, z + dx * fat(i) * to]).toReversed()];
    cam.face(ctx, strip(1, -0.1), null, cam.sh(p(reach, 0), p(reach + far * 0.9, 0), mixHex(cloth, MOODS[mood].sky[2], 0.42), 0.55 * open)); // the side of the fold that sees the sky
    cam.face(ctx, strip(-0.1, -1.1), null, cam.sh(p(reach + 0.2, 0), p(reach + far * 1.1, 0), mixHex(cloth, tone, 0.8), 0.6 * open)); // and the one in its own shade
  }
  if (outline.length < 3) return;
  const sky = MOODS[mood].sky;
  ctx.save();
  ctx.beginPath();
  trace(ctx, outline);
  ctx.clip();
  form(ctx, outline, sky[1], sh(mx - wide, my + wide * 0.6, mx + wide * 0.3, my - wide * 0.5, sky[2], 0.9), orb(mx + wide * 0.3, my - wide * 0.1, wide * 0.9, sky[3], 0.75));
  up?.(ctx);
  ctx.restore();
  if (shade > 0) form(ctx, outline, rgba('#080a20', shade));
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.strokeStyle = sky[3];
  ctx.globalAlpha *= 0.85 * (1 - shade);
  ctx.lineWidth = Math.max(1.6, 0.05 * cam.put([0, 0, 1])[2]);
  ctx.beginPath();
  trace(ctx, outline);
  ctx.stroke();
  ctx.restore();
  if (beam > 0) halo(ctx, mx, my, wide * 1.7, sky[2], 0.42 * beam * open, { grain: 0.5 });
}

// ── the stairs ──
export const STONE = {
  day: { top: '#8e86ad', topLit: '#ffe0b4', topDark: '#3a3567', front: '#3c3868', frontLit: '#8a7fae', side: '#2b2853', under: '#12122e' },
  dark: { top: '#3a4486', topLit: '#a9c9f4', topDark: '#141a45', front: '#161b47', frontLit: '#3f5496', side: '#0f1236', under: '#0a0c28' },
  lamp: { top: '#255067', topLit: '#ffcf8a', topDark: '#0d2338', front: '#102c44', frontLit: '#2c5d74', side: '#0b2034', under: '#07131f' },
  dusk: { top: '#6b3a72', topLit: '#ffa27a', topDark: '#27143f', front: '#2b1745', frontLit: '#8d3f6c', side: '#1f1038', under: '#0f0820' },
};
/** One slab. gold 0..1 = it has been found · out 0..1 = how far it has been pushed out from inside the one above it */
export function slab(ctx, cam, i, { stone = 'dark', gold = 0, out = 1, light = 1, from = -1, only = null, wide = STEP.wide } = {}) {
  const c = STONE[stone];
  const at = i - 1 + out;
  const [x, top, z0, z1] = [wide - 0.01 * (1 - out), -STEP.high * (at + 1), STEP.deep * at, STEP.deep * (at + 1)];
  const low = top - STEP.thick;
  const fade = clamp(1 - i / 11) * light;
  const tone = (plain, golden) => (gold > 0 ? mixHex(plain, golden, Math.round(gold * 20) / 20) : plain);
  block(cam, [-x, x, low, top, z0, z1], (side, points) => {
    if (only && !only.includes(side)) return;
    if (side === 'top') {
      cam.face(ctx, points, tone(mixHex(c.topDark, c.top, 0.35 + 0.65 * fade), GOLD.base),
        cam.sh([from * x, top, z0], [-from * x * 0.5, top, z1], tone(c.topLit, GOLD.core), (0.75 * fade + 0.15) * (1 - gold) + gold * 0.9),
        cam.sh([-from * x, top, z0], [from * x * 0.2, top, z1], tone(c.topDark, GOLD.deep), 0.7 * (1 - 0.6 * gold)),
        cam.sh([0, top, z0 - 0.05], [0, top, z0 + 0.62], tone(c.under, GOLD.deep), 0.8));
      const lip = [[-x, top, z1 - 0.07], [x, top, z1 - 0.07], [x, top, z1], [-x, top, z1]];
      cam.face(ctx, lip, tone(mixHex(c.top, c.topLit, 0.25 + 0.65 * fade), GOLD.core));
    } else if (side === 'front') {
      cam.face(ctx, points, tone(c.front, GOLD.base), cam.sh([from * x, top + 0.02, z1], [from * x * 0.2, low, z1], tone(c.frontLit, GOLD.core), 0.8 * fade + 0.15 + 0.4 * gold), cam.sh([0, low - 0.05, z1], [0, top - 0.05, z1], tone(c.under, GOLD.deep), 0.75));
      const [a, b] = [cam.put([-x, top, z1]), cam.put([x, top, z1])];
      if (Math.min(a[3], b[3]) > 0.3) { // the worn edge catches the light
        const w = Math.max(1.2, 0.022 * (a[2] + b[2]) * 0.5);
        form(ctx, [[a[0], a[1] - w * 0.4], [b[0], b[1] - w * 0.4], [b[0], b[1] + w], [a[0], a[1] + w]], tone(mixHex(c.frontLit, c.topLit, 0.3 + 0.7 * fade), GOLD.core));
      }
    } else if (side === 'bottom') {
      cam.face(ctx, points, tone(c.under, GOLD.dark), cam.sh([0, low, z1], [0, low, z0], tone(c.front, GOLD.base), 0.5 + 0.4 * gold));
    } else {
      cam.face(ctx, points, tone(c.side, GOLD.base), cam.sh([side === 'left' ? -x : x, top + 0.03, z0], [side === 'left' ? -x : x, low, z1], tone(c.frontLit, GOLD.core), 0.6 * fade + 0.1 + 0.4 * gold));
      const [a, b] = [cam.put([side === 'left' ? -x : x, top, z0]), cam.put([side === 'left' ? -x : x, top, z1])];
      if (Math.min(a[3], b[3]) > 0.3) {
        const w = Math.max(1.2, 0.022 * (a[2] + b[2]) * 0.5);
        form(ctx, [[a[0], a[1] - w * 0.4], [b[0], b[1] - w * 0.4], [b[0], b[1] + w], [a[0], a[1] + w]], tone(mixHex(c.frontLit, c.topLit, 0.3 + 0.7 * fade), GOLD.core));
      }
    }
  });
}
/**
 * count   how many old steps lie there · gold 0..1 the ninth · on(c, i) paints who and what is on step i, straight after the slab
 * out(i) → 0..1 how far a slab has come out, 0 = it is not there yet
 */
export function stairs(ctx, cam, t, { count = STEP.count, gold = 0, on = null, out = () => 1, ...look } = {}) {
  const order = Array.from({ length: gold > 0 ? STEP.count + 1 : count }, (_, i) => i).filter((i) => i < count || i === STEP.count);
  if (cam.ahead[2] > 0) order.reverse(); // from above we look down along them, so the lowest is the farthest
  for (const i of order) {
    const share = i === STEP.count ? 1 : out(i);
    if (share <= 0) continue;
    slab(ctx, cam, i, { ...look, out: share, gold: i === STEP.count ? gold : 0 });
    on?.(ctx, i);
  }
}
/** The shadow that a slab throws on the next one: a dark strip along its back edge */
export const underStep = (ctx, cam, i, colour, alpha = 0.5, deep = 0.5) => {
  const [, y, z] = tread(i, 0);
  cam.face(ctx, [[-STEP.wide, y, z], [STEP.wide, y, z], [STEP.wide, y, z + deep], [-STEP.wide, y, z + deep]], null, cam.sh([0, y, z], [0, y, z + deep], colour, alpha));
};

// ── the hidden order ──
export const PRIMES = [2, 3, 5, 7, 11, 13, 17];
/** Height of wave n at place x of the number line, 0 … 1. Between the primes every wave goes its own way, at every prime all of them dip */
export function wave(n, x, t) {
  const dip = PRIMES.reduce((sum, p) => sum + Math.exp(-(((x - p) / (0.34 + 0.05 * n)) ** 2)), 0);
  const free = 0.62 + 0.3 * Math.sin(x * (1.5 + 0.63 * n) + n * 1.9 + 0.5 * osc(t, 1, n, 1.4)) + 0.08 * Math.sin(x * 4.7 + n);
  return mix(free, 0.02 + 0.02 * n, clamp(dip) ** 0.7);
}
/** place(x, height, n) → [px, py, k]: x on the number line, height 0..1 of wave n · from, to = the stretch that is seen · a = how bright, or a function of n */
export function waves(ctx, place, t, { from = 1, to = 18.5, count = 5, a = 1, wide = 0.05, body = 1, steps = 170 } = {}) {
  for (let n = count - 1; n >= 0; n--) {
    const strength = typeof a === 'function' ? a(n) : a;
    if (strength <= 0.004) continue;
    const near = 1 - n / count;
    const points = Array.from({ length: steps + 1 }, (_, i) => { const x = mix(from, to, i / steps); return place(x, wave(n, x, t), n); });
    ctx.save();
    ctx.globalAlpha *= strength;
    if (body) {
      const foot = Math.max(...points.map((p) => p[1])) + 60;
      const top = Math.min(...points.map((p) => p[1]));
      form(ctx, [...points.map((p) => p.slice(0, 2)), [points.at(-1)[0], foot + 260], [points[0][0], foot + 260]], mixHex('#1c1020', GOLD.deep, 0.15 + 0.55 * near), sh(0, top - 10, 0, foot + 30, mixHex(GOLD.deep, GOLD.base, 0.35 + 0.65 * near), 0.8 * body), sh(0, foot + 200, 0, foot - 40, '#0b0a1c', 0.9));
    }
    ctx.lineJoin = 'round';
    for (const [k, tone, alpha] of [[3.4, GOLD.base, 0.25], [1, mixHex(GOLD.base, GOLD.core, near), 1]]) {
      ctx.save();
      ctx.globalAlpha *= alpha;
      ctx.strokeStyle = tone;
      ctx.lineWidth = Math.max(1.4, wide * k * points[steps >> 1][2]) * (0.55 + 0.45 * near);
      ctx.beginPath();
      trace(ctx, points, false);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
}
/** A glass marble, resting on the ground at (x, y), r px. kind = its colour, roll = radians */
const GLASS = [['#2f6fc4', '#bfe6ff', '#12245e'], ['#2a8a86', '#c5fff0', '#0c3a45'], ['#7a4fb4', '#ecd6ff', '#2c1a5c'], ['#c9c3d8', '#ffffff', '#5e5a86'], ['#3f8f52', '#dcffc4', '#123a30'], ['#4a55b8', '#d3dcff', '#171c58'], ['#b0688c', '#ffe0ea', '#4a1f46']];
export function marble(ctx, x, y, r, { kind = 0, roll = 0, light = 1, gold = 0 } = {}) {
  const [base, lit, dark] = GLASS[kind % GLASS.length];
  const cy = y - r;
  form(ctx, circlePts(x, cy, r, 40), base,
    (c) => { // the twisted band inside the glass
      const w = Math.cos(roll) * r;
      form(c, (q) => blob(q, [[x - w * 0.35, cy - r], [x + w * 0.75, cy - r * 0.2], [x + w * 0.2, cy + r], [x - w * 0.55, cy + r * 0.2]]), mixHex(base, lit, 0.55));
    },
    orb(x + light * r * 0.55, cy + r * 0.6, r * 0.9, gold > 0 ? GOLD.light : lit, 0.55 + 0.4 * gold), sh(x - light * r * 1.1, cy, x + light * r * 0.1, cy, dark, 0.85));
  form(ctx, circlePts(x + light * r * 0.36, cy - r * 0.42, r * 0.2, 16), '#ffffff');
}
export const fadeIn = (t, start, long = 0.3) => s2(lin(start, start + long, t));

/**
 * The hem of the yard, right in front of the lens, while the camera comes up through the opening or goes down through it. It covers the whole picture in the middle of its way (u from .43 to .57),
 * there one room is exchanged for the other, so two rooms never show through each other. u 0..1 · up: 1 = we rise, the cloth passes downwards · −1 = we sink
 */
export function passHem(ctx, t, u, { mood = 'noon', up = 1 } = {}) {
  if (u <= 0 || u >= 1) return;
  const { ground: [deep, dark, base, lit] } = MOODS[mood];
  const tall = 1640;
  const top = up > 0 ? mix(-tall - 150, H + 150, u) : mix(H + 150, -tall - 150, u);
  const wavy = (y, phase, deepness) => Array.from({ length: 33 }, (_, i) => { const x = -120 + (i * (W + 240)) / 32; return [x, y + deepness * Math.sin(x * 0.0052 + phase) + deepness * 0.45 * Math.sin(x * 0.0131 + phase * 2 + t)]; });
  const [upper, lower] = [wavy(top, 0.6, 34), wavy(top + tall, 2.1, 52)];
  const shape = [...upper, ...lower.toReversed()];
  form(ctx, shape, dark, sh(0, top - 60, 0, top + 760, mixHex(base, lit, 0.35), 0.85), sh(0, top + tall + 60, 0, top + 700, deep, 0.95));
  ctx.save();
  ctx.beginPath();
  trace(ctx, shape);
  ctx.clip();
  for (let i = 0; i < 9; i++) { // heavy folds, one side of each catches the light
    const x = -60 + i * 252 + 46 * Math.sin(i * 2.3);
    const w = 74 + 34 * Math.sin(i * 1.7 + 1);
    const fold = (from, to) => [[x + from, top - 80], [x + from * 0.7 + 30, top + tall * 0.5], [x + from * 1.3, top + tall + 120], [x + to * 1.3, top + tall + 120], [x + to * 0.8 + 30, top + tall * 0.5], [x + to, top - 80]];
    form(ctx, fold(-w, 0), null, sh(x + 20, 0, x - w, 0, deep, 0.6));
    form(ctx, fold(0, w), null, sh(x - 6, 0, x + w, 0, mixHex(base, lit, 0.3), 0.36));
  }
  ctx.restore();
  ctx.save();
  ctx.lineJoin = 'round';
  for (const [points, wide, tone] of [[upper, 26, mixHex(base, lit, 0.8)], [lower, 15, mixHex(dark, lit, 0.5)]]) { // the turned edge
    ctx.strokeStyle = tone;
    ctx.lineWidth = wide;
    ctx.beginPath();
    trace(ctx, points, false);
    ctx.stroke();
  }
  ctx.restore();
}
