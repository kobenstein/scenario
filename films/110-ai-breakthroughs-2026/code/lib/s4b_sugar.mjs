// Rows 4.53 and 4.54: sugar gives it away. A trail of sugar runs over a dark floor, round a corner and under a curtain; the curtain lifts, and there it sits, small and grey, and is found.
// Then the trail pushes itself together into a hundred cubes, ten by ten. Ninety-nine are white, one is grey.
import {
  art, blob, circlePts, clamp, form, H, halo, lin, limb, memo, mix, osc, prng, q4, rgba, s2, scaled, sh, soft, type, W, words,
} from '../../../../bausatz/index.mjs';
import { hand } from '../../../../bausatz/hands.mjs';
import { ALL, block, camera, gloom, inside, onWallQuad, sheet, way } from './s4b_parts.mjs';
import { askScene, cube, cubeAt, HAND, holding } from './s4b_desk.mjs';

const when = (s) => {
  const w = (phrase, row) => s.T.G(phrase, 0, s.r(row) - 0.05);
  return {
    a: s.r('4.53'), first: w('first', '4.53'), gives: w('gives', '4.53'), away: w('away', '4.53'),
    b: s.r('4.54'), nine: w('ninety', '4.54'), hundred: w('hundred', '4.54'), only: w('only', '4.54'), e: s.r('4.55'),
  };
};

// ── 4.53 ── metres. We are close to the floor. A wall stands on the left, the trail turns round its corner to a curtain in the back wall
const DARK = { floor: '#4b2948', lit: '#c98fb0', deep: '#1d1026', wall: '#5d3558', wallDeep: '#27142f' };
const BACK = -2.7;
const CORNER = { x: -0.5, z: -0.75 };
const CURTAIN = { x0: -1.62, x1: -0.62, y1: 1.5 };
const LAIR = [-1.06, 0, BACK - 0.42]; // where it sits
/** The way of the trail over the floor */
const TRAIL = memo('4b sugar trail', () => {
  const stops = [[0.36, 1.35], [0.3, 0.9], [0.02, 0.45], [0.1, 0.0], [0.12, -0.55], [-0.12, -1.1], [-0.55, -1.5], [-0.86, -1.95], [-0.98, -2.5], [-1.04, -2.92]];
  const out = [];
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, p1, p2, p3] = [stops[Math.max(0, i - 1)], stops[i], stops[i + 1], stops[Math.min(stops.length - 1, i + 2)]];
    for (let k = 0; k < 14; k++) { const u = k / 14; out.push([0, 1].map((n) => 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * u + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * u * u + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * u ** 3))); }
  }
  return out;
});
const GRAINS = memo('4b sugar grains', () => {
  const random = prng(4530);
  return Array.from({ length: 1500 }, () => {
    const u = random();
    const [x, z] = TRAIL[Math.min(TRAIL.length - 1, Math.floor(u * TRAIL.length))];
    const spread = 0.052 * (random() + random() + random() - 1.5) * (random() > 0.9 ? 2.6 : 1);
    return { u, x: x + spread, z: z + 0.05 * (random() - 0.5), size: mix(0.0028, 0.0062, random() ** 2), tone: random(), p: random() * 6.28 };
  }).sort((a, b) => a.z - b.z);
});
const headAt = (t, m) => 0.1 + 0.9 * s2(lin(m.a - 0.2, m.first + 0.75, t)); // how far the trail has trickled
const floorCam = (t, m) => {
  const u = s2(lin(m.a - 0.1, m.gives + 0.15, t));
  const slow = lin(m.a, m.b, t);
  return camera({ eye: [mix(0.42, 0.12, u), mix(0.62, 0.52, u), mix(2.1, -0.32, u) - 0.16 * slow], at: [mix(0.0, -0.92, u), mix(0.12, 0.34, u), mix(-1.4, BACK, u)], f: 1120, cx: mix(960, 1090, u), cy: 540 });
};
const liftAt = (t, m) => q4(lin(m.gives - 0.18, m.gives + 0.5, t));
function place(ctx, cam, t, m) {
  const { face, sh: light } = cam;
  const up = liftAt(t, m);
  form(ctx, ALL, DARK.deep);
  face(ctx, [[-3.5, 3, BACK], [3, 3, BACK], [3, 0, BACK], [-3.5, 0, BACK]], DARK.wall, light([-0.6, 0.6, BACK], [1.6, 1.6, BACK], DARK.wallDeep, 0.9), light([0.9, 2, BACK], [-0.4, 0.8, BACK], '#8f5a86', 0.4));
  face(ctx, [[-3.5, 0, BACK - 1], [3, 0, BACK - 1], [3, 0, 3], [-3.5, 0, 3]], DARK.floor, light([0.5, 0, 1.2], [-0.4, 0, -1.2], '#8a5a80', 0.55), light([2.4, 0, -1], [0.9, 0, -0.6], DARK.deep, 0.8));
  for (let i = -15; i < 13; i++) face(ctx, [[i * 0.22, 0.001, BACK], [i * 0.22 + 0.008, 0.001, BACK], [i * 0.22 + 0.008, 0.001, 3], [i * 0.22, 0.001, 3]], '#2c1730');
  // behind the curtain: a small warm room, and it
  const { x0, x1, y1 } = CURTAIN;
  const lair = cam.outline([[x0, y1, BACK], [x1, y1, BACK], [x1, 0, BACK], [x0, 0, BACK]]);
  inside(ctx, lair, (c) => {
    face(c, [[-3, 3, BACK - 1.1], [2, 3, BACK - 1.1], [2, 0, BACK - 1.1], [-3, 0, BACK - 1.1]], '#d99a5c', light([-1.0, 0.5, BACK - 1.1], [-1.9, 1.5, BACK - 1.1], '#ffe9b0', 0.9), light([0, 1.6, BACK - 1.1], [-0.7, 0.9, BACK - 1.1], '#8d4a52', 0.6));
    face(c, [[-3, 0, BACK - 1.1], [2, 0, BACK - 1.1], [2, 0, BACK], [-3, 0, BACK]], '#c98452', light([-1.1, 0, BACK - 0.7], [-0.3, 0, BACK], '#ffeab8', 0.85));
    trail(c, cam, t, m, true);
    cam.on(c, LAIR, (q) => spot(q, t, m));
  });
  // light falls out from under the curtain, first a strip, then a carpet
  const reach = mix(0.22, 1.5, up);
  face(ctx, [[x0 + 0.02, 0.003, BACK], [x1 - 0.02, 0.003, BACK], [x1 + 0.3 * reach, 0.003, BACK + reach], [x0 - 0.1 * reach, 0.003, BACK + reach]], null, light([-1.1, 0, BACK], [-1.0, 0, BACK + reach], '#ffd99a', mix(0.75, 0.9, up)));
  curtain(ctx, cam, t, up);
  // the wall on the left with its corner
  face(ctx, [[CORNER.x, 3, CORNER.z], [CORNER.x, 3, 3], [CORNER.x, 0, 3], [CORNER.x, 0, CORNER.z]], '#6e4168', light([CORNER.x, 0.5, CORNER.z], [CORNER.x, 0.9, 1.2], '#b97fa4', 0.55), light([CORNER.x, 1.2, 2.2], [CORNER.x, 0.8, 0.6], DARK.wallDeep, 0.8));
  face(ctx, [[CORNER.x + 0.012, 0.13, CORNER.z], [CORNER.x + 0.012, 0.13, 3], [CORNER.x + 0.012, 0, 3], [CORNER.x + 0.012, 0, CORNER.z]], '#8d5a80');
  face(ctx, [[-3, 3, CORNER.z], [CORNER.x, 3, CORNER.z], [CORNER.x, 0, CORNER.z], [-3, 0, CORNER.z]], '#8d5a80');
  face(ctx, [[CORNER.x, 0.002, CORNER.z], [CORNER.x, 0.002, 3], [CORNER.x + 0.26, 0.002, 3], [CORNER.x + 0.12, 0.002, CORNER.z]], 'rgba(24,10,30,0.42)');
}
function curtain(ctx, cam, t, up) {
  const { x0, x1, y1 } = CURTAIN;
  const folds = 9;
  const bottom = mix(0.045, 1.12, up);
  const sway = (i) => 0.012 * Math.sin(t * 1.7 + i * 0.9) * (1 - up);
  cam.face(ctx, [[x0 - 0.1, y1 + 0.03, BACK + 0.07], [x1 + 0.1, y1 + 0.03, BACK + 0.07], [x1 + 0.1, y1 - 0.01, BACK + 0.07], [x0 - 0.1, y1 - 0.01, BACK + 0.07]], '#e0b27a');
  for (let i = 0; i < folds; i++) {
    const [a, b] = [mix(x0, x1, i / folds), mix(x0, x1, (i + 1) / folds)];
    const low = bottom + 0.03 * Math.sin(i * 2.2) * (0.4 + up) + (up > 0 ? 0.1 * up * Math.sin((i / (folds - 1)) * Math.PI) : 0);
    const [l, r] = [a + sway(i), b + sway(i + 1)];
    const pts = [[a, y1, BACK + 0.05], [b, y1, BACK + 0.05], [r, low, BACK + 0.05], [mix(l, r, 0.5), low - 0.018, BACK + 0.08], [l, low, BACK + 0.05]];
    cam.face(ctx, pts, '#8c3f78', cam.sh([a, 1, BACK], [mix(a, b, 0.7), 1, BACK], '#e59ac0', 0.65), cam.sh([b, 0.8, BACK], [mix(a, b, 0.4), 0.8, BACK], '#431a45', 0.75), cam.sh([a, low, BACK], [a, low + 0.22, BACK], '#ffc98c', 0.5));
  }
}
/** Small, round and grey, it blinks into the light. It has nothing to frighten anybody with */
function spot(c, t, m) {
  const wake = lin(m.gives + 0.2, m.gives + 0.6, t);
  const duck = 0.05 * Math.sin(Math.PI * wake) + 0.006 * osc(t, 1, 2);
  form(c, (q) => q.ellipse(0.02, 0.012, 0.2, 0.03, 0, 0, 7), 'rgba(84,34,48,0.5)');
  scaled(c, 0, 0, 1.12, (q) => {
    q.scale(1 + duck, 1 - duck);
    form(q, (p) => blob(p, [[-0.17, -0.02], [-0.18, -0.13], [-0.1, -0.25], [0.03, -0.28], [0.15, -0.2], [0.18, -0.08], [0.12, -0.005], [-0.08, 0]]), '#8a8c98', sh(-0.16, -0.3, 0.02, -0.1, '#e6e4e2', 0.85), sh(0.2, 0, 0, -0.1, '#55576a', 0.7));
    for (const [x, y, r] of [[-0.07, -0.18, 0.03], [0.07, -0.11, 0.024], [-0.02, -0.07, 0.016], [0.06, -0.21, 0.014]]) form(q, circlePts(x, y, r, 16), '#6f7180', sh(x + r, y + r, x - r * 0.2, y - r * 0.2, '#c3c3c8', 0.7));
  });
}
/** The sugar: a low bank of light, on it the single grains. far = the part behind the curtain, drawn with it */
function trail(ctx, cam, t, m, far = false) {
  const head = headAt(t, m);
  const share = TRAIL.findIndex(([, z]) => z < BACK) / TRAIL.length;
  const [u0, u1] = far ? [share - 0.02, head] : [0, Math.min(head, share)];
  if (u1 <= u0) return;
  const points = TRAIL.slice(Math.floor(u0 * TRAIL.length), Math.max(Math.floor(u0 * TRAIL.length) + 2, Math.ceil(u1 * TRAIL.length)));
  const seen = points.map(([x, z]) => cam.put([x, 0.004, z]));
  form(ctx, limb(seen.map(([x, y, k]) => [x - 0.02 * k, y + 0.012 * k]), seen.map(([, , k], i) => 0.05 * k * (0.75 + 0.2 * Math.sin(i * 1.7)) * lin(0, 5, seen.length - 1 - i + 1.5)), 120), 'rgba(24,10,30,0.5)');
  form(ctx, limb(seen.map(([x, y, k], i) => [x + 0.008 * k * Math.sin(i * 2.3), y - 0.006 * k]), seen.map(([, , k], i) => 0.036 * k * (0.8 + 0.25 * Math.sin(i * 1.3) + 0.12 * Math.sin(i * 3.1)) * lin(0, 5, seen.length - 1 - i + 1.2)), 120), '#e9dcf0', sh(seen[0][0] - 200, 900, seen[0][0] + 200, 700, '#fffdf8', 0.7));
  for (const g of GRAINS) {
    if (g.u > u1 || g.u < u0) continue;
    const [x, y, k, depth] = cam.put([g.x, 0.006, g.z]);
    if (depth < 0.2 || y > H + 20) continue;
    const w = Math.max(0.9, g.size * k);
    const spark = Math.max(0, Math.sin(t * 2.2 + g.p)) ** 12;
    if (w > 2.2) form(ctx, [[x - w * 1.8, y + w * 0.9], [x, y + w * 0.3], [x + w * 0.4, y + w * 1.1], [x - w * 0.8, y + w * 1.6]], 'rgba(24,10,30,0.45)');
    form(ctx, [[x - w, y - w * 0.2], [x - w * 0.1, y - w], [x + w, y - w * 0.3], [x + w * 0.2, y + w * 0.7]], g.tone > 0.45 ? '#ffffff' : '#d9c4e2');
    if (spark > 0.3 && w > 2) halo(ctx, x, y, w * 7, '#fff0d0', 0.6 * spark, { grain: 0 });
  }
}
/** The grains that fall into the head of the trail */
function trickle(ctx, cam, t, m) {
  const head = headAt(t, m);
  const a = 1 - s2(lin(m.first + 0.4, m.first + 0.75, t));
  if (a <= 0) return;
  const [x, z] = TRAIL[Math.min(TRAIL.length - 1, Math.floor(head * (TRAIL.length - 1)))];
  const random = prng(91);
  for (let i = 0; i < 46; i++) {
    const [phase, off, w0] = [random(), random() - 0.5, random()];
    const v = (t * 1.5 + phase) % 1;
    const [px, py, k] = cam.put([x + off * 0.05 * (0.4 + v), 0.95 * (1 - v * v), z]);
    const w = mix(0.003, 0.006, w0) * k;
    form(ctx, [[px - w, py], [px, py - w * 1.6], [px + w, py], [px, py + w * 1.6]], rgba('#ffffff', a * Math.min(1, v * 6)));
  }
}
/** The bag with the hole lies in front, right at the lens */
const bag = () => soft('4b sugar bag', 760, 620, (c) => {
  form(c, (q) => blob(q, [[60, 420, 1], [40, 250], [120, 90], [330, 30], [620, 50], [760, 120, 1], [760, 620, 1], [140, 620, 1]]), '#d8c7b8', sh(80, 60, 360, 380, '#fff7e8', 0.8), sh(760, 620, 400, 300, '#7c5468', 0.75));
  for (const [x0, y0, x1, y1] of [[150, 160, 300, 330], [330, 90, 420, 300], [220, 420, 420, 480], [520, 130, 600, 380]]) form(c, limb([[x0, y0], [mix(x0, x1, 0.4) + 20, mix(y0, y1, 0.5)], [x1, y1]], [2, 9, 1], 14), '#a98d92');
  form(c, [[238, 52], [760, 78], [760, 330], [214, 372]], '#2f7f96', sh(230, 60, 460, 260, '#a9e0de', 0.6), sh(760, 330, 460, 200, '#1a3f5c', 0.6)); // its blue label
  c.save();
  c.translate(262, 262);
  c.rotate(-0.03);
  type(c, 'SUGAR', 0, 0, { size: 150, font: 'sans', weight: 800, color: '#fff7ea' });
  c.restore();
  form(c, (q) => q.ellipse(92, 470, 46, 34, 0.4, 0, 7), '#4a2842');
  form(c, limb([[84, 480], [40, 540], [-10, 600]], [22, 30, 44], 14), '#fffdf8');
}, 3, 2);
export function trailScene(ctx, t, s) {
  const m = when(s);
  const cam = floorCam(t, m);
  place(ctx, cam, t, m);
  trail(ctx, cam, t, m);
  trickle(ctx, cam, t, m);
  const lit = cam.put([-1.05, 0.2, BACK + 0.3]);
  halo(ctx, lit[0], lit[1], lit[2] * mix(0.55, 1.5, liftAt(t, m)), '#ffcf8c', mix(0.32, 0.5, liftAt(t, m)), { grain: 0.25 });
  const off = 560 * s2(lin(m.first - 0.15, m.gives + 0.25, t));
  if (off < 559) ctx.drawImage(bag(), 1200 + off * 1.4, 610 + off, 760, 620);
  gloom(ctx, mix(900, lit[0], 0.6), 560, { a: 0.3, near: 560, far: 1500, tone: '#5a2f58' });
}

// ── 4.52 ⇒ 4.53: grains of sugar from the donut trickle down the wall, the camera follows them to the floor ──
export const grainsToTrail = way(0.02, 1.0, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const e = q4(lin(0.06, 0.96, u));
  const [a, b] = [sheet(2, before), sheet(3, after)];
  ctx.drawImage(a, 0, -e * H);
  ctx.drawImage(b, 0, (1 - e) * H);
  const edge = (1 - e) * H; // the skirting board goes by where the wall ends and the floor begins
  form(ctx, [[-90, edge - 46], [W + 90, edge - 46], [W + 90, edge + 10], [-90, edge + 10]], '#8d5a80', sh(960, edge - 60, 960, edge, '#e9b9c4', 0.7));
  const m = when(next);
  const [x, z] = TRAIL[Math.floor(headAt(t, m) * (TRAIL.length - 1))];
  const [tx, ty] = floorCam(t, m).put([x, 0, z]);
  const random = prng(520);
  const on = s2(lin(0, 0.16, u));
  for (let i = 0; i < 90; i++) {
    const [phase, off, w0, pace] = [random(), random() - 0.5, random(), mix(1.1, 1.5, random())];
    const v = (t * pace + phase) % 1;
    const top = mix(300, -60, e);
    const [px, py] = [mix(1050, tx, e) + off * mix(26, 46, v), mix(top, Math.min(H + 40, ty + edge), v * v)];
    const w = mix(2.4, 5, w0);
    form(ctx, [[px - w, py], [px, py - w * 1.7], [px + w, py], [px, py + w * 1.7]], rgba('#ffffff', on * (1 - lin(0.8, 0.95, u))));
  }
  return null;
});

// ── 4.54 ── metres: a table, on it a wall of a hundred cubes of sugar, 10 cm each. The light grazes it from the right
const SIDE = 0.1;
const GREY = { col: 6, row: 4 };
const CUBES = memo('4b sugar cubes', () => {
  const random = prng(5400);
  return Array.from({ length: 100 }, (_, i) => ({ col: i % 10, row: Math.floor(i / 10), dz: (random() - 0.5) * 0.034, dx: (random() - 0.5) * 0.007, tilt: (random() - 0.5) * 0.05, late: random() * 0.12, seed: Math.floor(random() * 5) }));
});
const wallCam = (t, m) => { const u = lin(m.b - 0.6, m.e + 0.5, t); return camera({ eye: [mix(1.26, 0.82, u), mix(0.26, 0.4, u), mix(1.46, 1.3, u)], at: [mix(0.2, 0.15, u), mix(0.44, 0.46, u), 0], f: 1270, cx: 990, cy: 505 }); };
const landed = (one, t, m) => m.b - 0.34 + one.row * 0.105 + one.col * 0.022 + one.late;
const speck = (seed) => art(`4b sugar speck ${seed}`, 160, 160, (c) => { const random = prng(700 + seed); for (let i = 0; i < 46; i++) { const [x, y, w] = [random() * 156 + 2, random() * 156 + 2, mix(1.2, 3.6, random())]; form(c, [[x - w, y], [x, y - w], [x + w, y], [x, y + w]], random() > 0.4 ? '#ffffff' : '#b9a9c8'); } }, 1);
const TONE = { white: { front: '#cfc4dd', lit: '#fff8ea', side: '#fffaf0', top: '#f4ecf2', deep: '#7f73a8' }, grey: { front: '#6c7288', lit: '#aab0c0', side: '#b9bfcc', top: '#9aa1b4', deep: '#3f4560' } };
function oneCube(ctx, cam, one, t, m, tone, out) {
  const start = landed(one, t, m) - 0.26;
  const v = lin(start, start + 0.26, t);
  if (v <= 0) return;
  const come = 1 - (1 - v) ** 3;
  const x0 = -0.5 + one.col * SIDE + one.dx - (1 - come) * 0.9;
  const y0 = one.row * SIDE + (1 - come) * 0.12;
  const z1 = one.dz + out;
  const size = [x0 + 0.002, x0 + SIDE - 0.003, y0 + 0.001, y0 + SIDE - 0.003, z1 - SIDE, z1];
  block(cam, size, (name, p) => {
    if (name === 'left' || name === 'bottom' || name === 'back') return;
    const [a, b, c, d] = p;
    if (name === 'front') cam.face(ctx, p, tone.front, cam.sh(b, [mix(b[0], a[0], 0.8), mix(b[1], d[1], 0.3), b[2]], tone.lit, 0.7), cam.sh(d, [mix(d[0], c[0], 0.6), mix(d[1], a[1], 0.5), d[2]], tone.deep, 0.6));
    else cam.face(ctx, p, tone[name === 'right' ? 'side' : 'top']);
  });
  const quad = [[size[0], size[3], z1], [size[1], size[3], z1], [size[1], size[2], z1], [size[0], size[2], z1]].map((p) => cam.put(p).slice(0, 2));
  onWallQuad(ctx, speck(one.seed), quad, { step: 200, nv: 1, over: 0 });
  // whatever stands out throws its shadow onto the neighbour on the left
  const deep = clamp((out + one.dz + 0.018) * 1.7, 0.004, 0.075);
  if (one.col > 0) cam.face(ctx, [[size[0], size[3], z1 - 0.012 - out], [size[0], size[2], z1 - 0.012 - out], [size[0] - deep, size[2] - deep * 0.25, z1 - 0.012 - out], [size[0] - deep, size[3] - deep * 0.25, z1 - 0.012 - out]], 'rgba(58,44,104,0.42)');
}
const outOf = (t, m) => 0.062 * q4(lin(m.hundred - 0.1, m.hundred + 0.35, t));
export function cubesScene(ctx, t, s, { grey = true } = {}) {
  const m = when(s);
  const cam = wallCam(t, m);
  const { face, sh: light } = cam;
  form(ctx, ALL, '#262a63', light([1.6, 1.0, -1], [-0.4, 0.8, -1], '#6f79c4', 0.75), light([-1.8, 0.3, -1], [-0.4, 0.8, -1], '#14163f', 0.8));
  face(ctx, [[-4, 0, -1.3], [3, 0, -1.3], [3, 0, 1.3], [-4, 0, 1.3]], '#3b3f86', light([1.4, 0, 0.3], [-0.2, 0, 0.6], '#ffdcb0', 0.8), light([-2.6, 0, 0], [-0.9, 0, 0.3], '#1a1c4c', 0.8));
  const built = lin(m.b - 0.3, m.b + 1.1, t);
  face(ctx, [[-0.5, 0.002, 0.03], [-0.5, 0.002, -0.1], [-0.5 - 1.7 * built, 0.002, -0.42 * built - 0.1], [-0.5 - 1.7 * built, 0.002, 0.03 - 0.2 * built]], 'rgba(16,14,52,0.6)'); // the long shadow of the wall
  const all = CUBES;
  for (let row = 0; row < 10; row++) for (let col = 0; col < 10; col++) {
    const one = all[row * 10 + col];
    const mine = col === GREY.col && row === GREY.row;
    if (mine) continue;
    oneCube(ctx, cam, one, t, m, TONE.white, 0);
  }
  const mine = all[GREY.row * 10 + GREY.col];
  if (grey) oneCube(ctx, cam, { ...mine, dz: 0 }, t, m, TONE.grey, outOf(t, m));
  else { const [x0, y0] = [-0.5 + GREY.col * SIDE, GREY.row * SIDE]; face(ctx, [[x0, y0 + SIDE, 0], [x0 + SIDE, y0 + SIDE, 0], [x0 + SIDE, y0, 0], [x0, y0, 0]], '#4b437c', light([x0, y0, 0], [x0 + SIDE, y0 + SIDE, 0], '#241d52', 0.7)); }
  crumbs(ctx, cam, t);
  halo(ctx, 1840, 330, 900, '#ffdca6', 0.34 + 0.03 * osc(t, 1, 2), { grain: 0.25 });
  words(ctx, t, [{ w: '99 OF 100', t: m.hundred - 0.05, e: m.hundred + 0.5 }], 110, 330, { size: 136, dur: 0.32 });
  words(ctx, t, [{ w: 'ONLY', t: m.only, e: m.only + 0.2 }, { w: 'DIABETES', t: m.only + 0.22, e: m.only + 0.7 }], 116, 420, { size: 56, font: 'sans', weight: 700, color: '#ffe3b8', dur: 0.26 });
}
const NEAR = memo('4b sugar crumbs', () => { const random = prng(5401); return Array.from({ length: 170 }, () => ({ x: mix(-1.1, 1.1, random()), z: 0.12 + 0.75 * random() ** 1.6, w: mix(0.003, 0.009, random() ** 2), tone: random(), p: random() * 6.28 })).sort((a, b) => a.z - b.z); });
function crumbs(ctx, cam, t) {
  for (const { x, z, w, tone, p } of NEAR) {
    const [px, py, k, depth] = cam.put([x, 0.004, z]);
    if (depth < 0.25) continue;
    const r = w * k;
    form(ctx, [[px - r, py + r * 0.6], [px + r * 0.4, py + r * 0.8], [px - r * 3.2, py + r * 1.3]], 'rgba(16,14,52,0.5)');
    form(ctx, [[px - r, py], [px - r * 0.2, py - r], [px + r, py - r * 0.3], [px + r * 0.5, py + r * 0.8], [px - r * 0.6, py + r * 0.8]], tone > 0.3 ? '#fff6ea' : '#c3b6dc');
    const spark = Math.max(0, Math.sin(t * 1.9 + p)) ** 14;
    if (spark > 0.4) halo(ctx, px, py, r * 6, '#fff0d0', 0.5 * spark, { grain: 0 });
  }
}

// ── 4.53 ⇒ 4.54: the trail widens, and in it stands the table on which the grains push themselves together ──
export const trailToCubes = way(0.42, 1.1, (ctx, u, { before, after, t, s }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  before(ctx);
  const cam = floorCam(t, when(s));
  const path = TRAIL.map(([x, z]) => cam.put([x, 0.004, z])).filter(([, , , depth]) => depth > 0.3).filter((_, i) => i % 3 === 0);
  const wide = 1560 * s2(lin(0, 0.92, u)) ** 1.9;
  const band = 150 * s2(lin(0, 0.3, u));
  const random = prng(5310);
  const grains = Array.from({ length: 2600 }, () => { // they jump off the edge of the trail, the large ones close to it, the small ones far out
    const [j, turn, off, size, white] = [Math.floor(random() * path.length), random() * 6.283, random() ** 1.7, random(), random() > 0.72];
    const r = wide + off * band;
    return { x: path[j][0] + r * Math.cos(turn), y: path[j][1] + r * Math.sin(turn), w: mix(15, 3, off) * mix(0.6, 1.1, size), white };
  }).filter(({ x, y }) => x > -20 && x < W + 20 && y > -20 && y < H + 20 && path.every(([px, py]) => Math.hypot(x - px, y - py) > wide - 14));
  const fillGrains = (c, some, share, colour) => { // all in one go, two thousand single shapes would take far too long
    c.fillStyle = colour;
    c.beginPath();
    for (const { x, y, w } of some) { const r = w * share; c.moveTo(x - r, y); c.lineTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.closePath(); }
    c.fill();
  };
  // the new place shows through the trail and through every single grain
  ctx.drawImage(sheet(1, (c) => {
    c.lineWidth = 2 * wide;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.beginPath();
    path.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
    fillGrains(c, grains.filter(({ white }) => !white), 1, '#000000');
    c.globalCompositeOperation = 'source-in';
    c.drawImage(sheet(3, after), 0, 0);
  }), 0, 0);
  fillGrains(ctx, grains.filter(({ white }) => white), 0.62, '#fffaf4');
  return null;
});
// ── 4.54 ⇒ 4.55: the camera tilts up from the table to the doctor, the grey cube flies into your hand ──
export const cubeToHand = way(0.4, 1.25, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(s);
  const e = q4(lin(0.02, 0.84, u));
  const [a, b] = [sheet(2, (c) => cubesScene(c, t, s, { grey: false })), sheet(3, (c) => askScene(c, t, next, { raised: 0 }))];
  ctx.drawImage(a, 0, e * H);
  ctx.drawImage(b, 0, (e - 1) * H);
  const rise = q4(lin(0.22, 0.94, u));
  const [hx, hy] = [HAND.x, HAND.y + 5 * osc(t, 1, 3, 1.4) + 900 * (1 - rise)];
  const cam = wallCam(t, m);
  const [gx, gy, k] = cam.put([-0.5 + (GREY.col + 0.5) * SIDE, (GREY.row + 0.5) * SIDE, 0.05]);
  const go = s2(lin(0.04, 0.94, u));
  const [tx, ty] = cubeAt(t);
  const [cx, cy] = [mix(gx, tx, go), mix(gy + e * H * (1 - go), ty, go) - 210 * Math.sin(Math.PI * go)];
  const size = mix(SIDE * k * 0.86, 124, go);
  const options = holding(t);
  hand(ctx, hx, hy, HAND.size, { ...options, only: 'behind' });
  halo(ctx, cx, cy, size * 1.6, '#fff0d0', 0.4 * Math.sin(Math.PI * go), { grain: 0.1 });
  cube(ctx, cx, cy, size, 0.06 * osc(t, 1, 5) * go + 2 * Math.PI * go);
  hand(ctx, hx, hy, HAND.size, { ...options, only: 'before' });
  return null;
});
