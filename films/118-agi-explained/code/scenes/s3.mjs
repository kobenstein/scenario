// Film 118 · station 3 · "What is easy to check" (3.01 – 3.47). One low morning sun from the left, everything else lies in violet shade.
// Every place is one section: its times, its cameras, its picture, its way into the next place. The own drawings are in lib/f118_s3.mjs.
import * as K from '../lib/f118_kit.mjs';
import * as L from '../lib/f118_s3.mjs';
import { R, timed } from '../lib/f118_rows.mjs';

const { P, E, seg, go, lerp, clamp, sway, breath, spring, shake, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, curve, curveOpen, limb, xf, speck, glow, halo, grad, gradR, rgba, mixc, type, textW, check, tickbox } = K;
const { rn, TAU, plate, cam, along, view, viewWay, face, box3, stand, floorPanes, floorDisc, shadeOf, dust, wash, grainLight } = L;

// ---------- times come from rows and words only ----------
let LOOK = null;
const looker = (T) => (row) => {
  const find = (kind, phrase, nth, from) => {
    try { return T[kind](phrase, nth ?? 0, R[from ?? row] - 0.06); } catch { console.warn(`[s3] phrase not found: ${row} "${phrase}"`); return R[row] + 0.5; }
  };
  return { T, r: (id) => R[id], w: (phrase, nth, from) => find('G', phrase, nth, from), we: (phrase, nth, from) => find('GE', phrase, nth, from) };
};
/** Times of a place, looked up once: const Q = times('3.05', (S) => ({ robot: S.w('robot') })), then Q().robot */
const times = (row, make) => { let kept = null; return () => (kept ??= make(LOOK(row))); };

const SHOTS = [];
const shot = (one) => SHOTS.push(one);
/** A picture that is laid over another one as a whole (never stroke by stroke, or the ground shines through) */
const over = (ctx, alpha, draw) => L.layer(ctx, draw, clamp(alpha));
/** Fills the frame and beyond: the camera breathes */
const ground = (ctx, style) => { ctx.fillStyle = style; ctx.fillRect(-400, -300, 2720, 1680); };
/** The lower edge lies in its own shade, so white subtitles stay readable */
const foot = (ctx, a = 0.5, colour = '#0d0a2c') => L.shadeLow(ctx, a, colour, 790, 1090);

// =====================================================================================================================
// 3.05  A ride just above the floor through three strange homes: the gripper's small cyan light feels its way ahead
// =====================================================================================================================
const Q05 = times('3.05', (S) => ({
  r: S.r('3.05'), robot: S.w('robot'), into: S.w('let'), homes: S.w('homes'), never: S.w('never'), seen: S.w('seen'), next: S.r('3.06'),
}));
const DOORS = [0, 3.6, 7.2]; // the front door and the two walls between the rooms
const ROOMS = [
  { z0: 0, z1: 3.6, wall: ['#2a2259', '#5b437f', '#a86f82'], side: '#241c50', floor: ['#1b153f', '#3d2b5e'], warm: '#ffcf8f' },
  { z0: 3.6, z1: 7.2, wall: ['#1d2a5e', '#39508d', '#8c7f9c'], side: '#182250', floor: ['#141a43', '#2c3468'], warm: '#ffd9a0' },
  { z0: 7.2, z1: 11.6, wall: ['#3a1f55', '#7a3f70', '#c27f72'], side: '#2d194a', floor: ['#21123c', '#4d2a55'], warm: '#ffc787' },
];
const HOME = { x0: -2.3, x1: 2.5, top: 2.65, door: [-0.72, 0.62], lintel: 2.12, half: 0.12, sun: [1, -0.2, 0.3] };
/** How far the ride has come: it waits in front of the door, crosses the sill on "let", then runs evenly and dips into the basket */
const rideZ = (t) => {
  const q = Q05();
  if (t < q.into) return lerp(-2.5, 0, E.in(seg(t, q.r - 0.5, q.into)));
  const u = seg(t, q.into, q.next - 0.02);
  return 10.35 * lerp(u, E.sm(u), 0.28) - 0.16 * Math.sin(u * TAU * 2.87);
};
const rideAt = (t) => {
  const z = rideZ(t), dip = E.sio(seg(z, 8.5, 10.3));
  return view({
    x: 0.1 * Math.sin(z * 0.8) - 0.02, y: 0.27 + 0.05 * Math.sin(z + 1) + 0.68 * dip - 0.3 * E.in(seg(z, 9.9, 10.36)), z,
    yaw: 0.05 * Math.sin(z * 0.62 + 2.4), pitch: -0.06 + 0.72 * dip + 0.62 * E.sio(seg(z, 9.5, 10.36)), roll: 0.02 * Math.sin(z * 0.9), F: 1080, cy: 600,
  });
};
const LOW = [-1, -0.22]; // where the sun stands, seen from the front
const inMetres = (k) => (pts) => pts.map(([x, y, c]) => (c === undefined ? [x * k, y * k] : [x * k, y * k, c]));
const cloth = (ctx, shape, k, fillC, lit, shade, more = {}) => solid(ctx, shape, { fill: fillC, light: LOW, lit, litW: 0.1 * k, shade, shadeW: 0.3 * k, ...more });

function shoe(ctx, k, flip = 1) {
  const M = (pts) => inMetres(k)(pts.map(([x, y, c]) => [x * flip, y, c]));
  fill(ctx, poly(M([[-0.02, 0], [0.4, 0], [0.98, 0.012], [0.9, 0.004]])), 'rgba(10,6,34,.5)');
  cloth(ctx, blob(M([[-0.15, -0.035], [-0.165, -0.13], [-0.12, -0.2], [-0.03, -0.195], [0.02, -0.13], [0.11, -0.085], [0.17, -0.06], [0.18, -0.03, 1], [-0.15, -0.03, 1]]), 0.8), k * 0.5, '#3a3a86', '#ffd79f', '#17174a');
  fill(ctx, blob(M([[-0.13, -0.19], [-0.08, -0.215], [-0.02, -0.195], [-0.05, -0.17], [-0.11, -0.17]]), 0.9), '#100d33');
  solid(ctx, rrect(...M([[flip > 0 ? -0.165 : -0.185, -0.036]])[0].map((v, i) => (i ? v : flip > 0 ? v : -0.185 * k)), 0.35 * k, 0.036 * k, 0.016 * k), { fill: '#d8c3c4', light: LOW, lit: '#fff1cf', litW: 0.05 * k, shade: '#6b588d', shadeW: 0.14 * k });
  for (let i = 0; i < 3; i++) line(ctx, M([[-0.01 + i * 0.033, -0.16 + i * 0.022], [0.035 + i * 0.033, -0.135 + i * 0.022]]), '#ffe9c4', 0.011 * k);
}
function sofa(ctx, k) {
  const M = inMetres(k);
  const [f, l, s] = ['#6a3f78', '#ffc99a', '#2b1a50'];
  cloth(ctx, blob(M([[0, -0.3, 1], [0.03, -0.88], [0.4, -0.95], [1.6, -0.95], [2.4, -0.92], [2.4, -0.3, 1]]), 0.7), k, f, l, s);
  for (const x of [0.32, 1.32]) cloth(ctx, blob(M([[x, -0.45], [x + 0.03, -0.8], [x + 0.5, -0.86], [x + 0.95, -0.8], [x + 0.97, -0.45], [x + 0.5, -0.42]]), 0.75), k * 0.8, '#7d4a82', l, '#3b2259');
  cloth(ctx, rrect(0.24 * k, -0.52 * k, 2.2 * k, 0.24 * k, 0.09 * k), k * 0.7, '#80507f', l, '#3b2259');
  cloth(ctx, blob(M([[-0.02, -0.08, 1], [-0.05, -0.55], [0.02, -0.66], [0.2, -0.66], [0.28, -0.55], [0.28, -0.08, 1]]), 0.8), k, f, l, s);
  fill(ctx, rrect(0.24 * k, -0.3 * k, 2.2 * k, 0.2 * k, 0.02 * k), '#38225a');
  for (const x of [0.06, 2.1]) fill(ctx, poly(M([[x, -0.1], [x + 0.09, -0.1], [x + 0.07, 0], [x + 0.03, 0]])), '#160f38');
}
function plant(ctx, k, t) {
  const M = inMetres(k);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.33 + 0.03 * sway(t, i, 0.9), long = 0.75 + 0.35 * rn(i * 5 + 2);
    const tip = [Math.cos(a) * long * 0.9, -0.42 + Math.sin(a) * long];
    const mid = [Math.cos(a) * long * 0.42, -0.46 + Math.sin(a) * long * 0.7];
    const n = [-(tip[1] + 0.42), tip[0]].map((v) => v / Math.hypot(tip[0], tip[1] + 0.42) * 0.13);
    cloth(ctx, blob(M([[0, -0.4, 1], [mid[0] + n[0], mid[1] + n[1]], [...tip, 1], [mid[0] - n[0], mid[1] - n[1]]]), 0.9), k * 0.35, i % 2 ? '#24556b' : '#1c4460', '#e9d58c', '#0e2246');
    line(ctx, M([[0, -0.4], mid, tip]), '#0c1c40', 0.01 * k, { a: 0.6 });
  }
  cloth(ctx, blob(M([[-0.21, -0.42, 1], [0.21, -0.42, 1], [0.16, 0, 1], [-0.16, 0, 1]]), 0.3), k * 0.6, '#9a5560', '#ffd09a', '#3c2150');
  fill(ctx, rrect(-0.23 * k, -0.46 * k, 0.46 * k, 0.07 * k, 0.02 * k), '#b56a68');
}
function cat(ctx, k, t) {
  const M = inMetres(k), w = 0.05 * sway(t, 2, 2.4);
  line(ctx, curveOpen(M([[0.1, -0.03], [0.24, -0.02], [0.32, -0.1], [0.31 + w, -0.25]]), 8), '#141034', 0.045 * k);
  cloth(ctx, blob(M([[-0.14, 0, 1], [-0.15, -0.14], [-0.09, -0.29], [0, -0.34], [0.09, -0.29], [0.15, -0.14], [0.15, 0, 1]]), 0.9), k * 0.5, '#241a4e', '#ffcf96', '#0d0a2c');
  cloth(ctx, blob(M([[-0.095, -0.36], [-0.1, -0.5, 1], [-0.045, -0.455], [0.045, -0.455], [0.1, -0.5, 1], [0.095, -0.36], [0.05, -0.3], [-0.05, -0.3]]), 0.7), k * 0.4, '#2b2058', '#ffd9a2', '#0d0a2c');
}
function umbrella(ctx, k) {
  const M = inMetres(k);
  line(ctx, M([[0.1, -0.5], [0.62, -0.02]]), '#d6a07c', 0.022 * k);
  line(ctx, curveOpen(M([[0.62, -0.02], [0.68, 0.0], [0.71, -0.06], [0.67, -0.1]]), 8), '#8d5560', 0.03 * k);
  const rim = [[-0.62, -0.02], [-0.5, -0.2], [-0.2, -0.28], [-0.02, -0.52], [0.3, -0.66], [0.38, -0.98]];
  const top = [[0.1, -1.12], [-0.4, -1.0], [-0.72, -0.62], [-0.74, -0.25]];
  cloth(ctx, blob(M([[...rim[0], 1], ...rim.slice(1, 5), [...rim[5], 1], ...top]), 0.85), k, '#b3524c', '#ffd49a', '#4a1f4e', {
    inside: () => { for (const [x, y] of rim.slice(1, 5)) line(ctx, curveOpen(M([[x, y], [(x - 0.36) / 2 - 0.12, (y - 0.95) / 2 - 0.02], [-0.36, -0.95]]), 8), '#5f2650', 0.012 * k, { a: 0.7 }); },
  });
}
const RIMK = 3000;
/** The basket of toys, seen from above on the way in */
function basket(ctx, V, X, Z) {
  const [r, h] = [0.36, 0.42];
  const ring = (y, R, n = 40) => Array.from({ length: n }, (_, i) => V.p(X + R * Math.cos((i / n) * TAU), y, Z + R * Math.sin((i / n) * TAU)));
  const low = ring(0, r * 0.86), up = ring(h, r), k = up[0][2];
  fill(ctx, poly(ring(0, r * 0.98).map(([x, y]) => [x + 0.16 * k, y])), 'rgba(12,6,34,.45)');
  const body = [...up.slice(20, 40), up[0], ...low.slice(20, 40).reverse()];
  solid(ctx, poly([up[20], ...up.slice(20), up[0], low[0], ...low.slice(20).reverse(), low[20]].filter(Boolean)), { fill: '#a8653f', light: LOW, lit: '#ffd694', litW: 0.14 * k, shade: '#3d1f48', shadeW: 0.36 * k, inside: () => {
    for (let j = 1; j < 7; j++) line(ctx, ring(h * j / 7, lerp(r * 0.86, r, j / 7)).slice(19, 41), '#5a2f48', 0.012 * k, { a: 0.75 });
    for (let i = 20; i < 40; i += 2) line(ctx, [low[i], up[i]], '#6b3a4a', 0.014 * k, { a: 0.5 });
  } });
  // inside: the same woven ring that 3.06 looks out of
  const near = E.in(seg(V.z, 9.2, 10.33)), c = V.p(X, h * 0.45, Z), z = (up[0][2] / RIMK) ** 1.15;
  clipTo(ctx, poly(up), () => {
    ctx.fillStyle = '#150b30'; ctx.fillRect(-400, -400, 2720, 1880);
    basketRing(ctx, lerp(c[0], INSIDE[0], near), lerp(c[1], INSIDE[1], near), lerp(z, 1, near), () => litBottom(ctx, 1));
  });
  return { up, k, body };
}
function homeRoom(ctx, V, t, i) {
  const m = ROOMS[i], { x0, x1, top, door, lintel, sun } = HOME, last = i === 2, zb = m.z1 - (last ? 0 : HOME.half);
  const night = ['#120d33', '#1a1440'];
  // far wall with the next door in it
  const wall = (a, b, y0, y1) => face(ctx, V, [[a, y0, zb], [b, y0, zb], [b, y1, zb], [a, y1, zb]], [[0, top, zb], [0, 0, zb], ...m.wall], [[[x0, 1.3, zb], [x0 + 2.4, 1.5, zb], '#120d38', 0.5]]);
  if (last) wall(x0, x1, 0, top);
  else { wall(x0, door[0], 0, top); wall(door[1], x1, 0, top); wall(door[0], door[1], lintel, top); }
  face(ctx, V, [[x0, top, m.z0], [x1, top, m.z0], [x1, top, m.z1], [x0, top, m.z1]], night[1]);
  // right wall, where the sun lands
  face(ctx, V, [[x1, 0, m.z0], [x1, 0, m.z1], [x1, top, m.z1], [x1, top, m.z0]], [[x1, 1, m.z0], [x1, 1, m.z1], m.wall[0], m.wall[1]], [], () => {
    const hit = (y, z) => { const s = (x1 - x0) / sun[0]; return [x1, y + sun[1] * s, z + sun[2] * s]; };
    const [a, b] = [m.z0 + 0.35, m.z0 + 2.3];
    for (const [za, zb1] of [[a, (a + b) / 2 - 0.03], [(a + b) / 2 + 0.03, b]]) for (const [ya, yb] of [[0.55, 1.4], [1.46, 2.25]]) face(ctx, V, [hit(ya, za), hit(yb, za), hit(yb, zb1), hit(ya, zb1)], m.warm, [[hit(ya, za), hit(yb, zb1), '#fff6da', 0.5]]);
  });
  // left wall with the window
  face(ctx, V, [[x0, 0, m.z0], [x0, 0, m.z1], [x0, top, m.z1], [x0, top, m.z0]], m.side);
  const w = (y0, y1, za, z1) => face(ctx, V, [[x0, y0, za], [x0, y0, z1], [x0, y1, z1], [x0, y1, za]], '#ffe7b8');
  for (const [za, z1] of [[m.z0 + 0.35, m.z0 + 1.3], [m.z0 + 1.36, m.z0 + 2.3]]) { w(0.55, 1.4, za, z1); w(1.46, 2.25, za, z1); }
  // floor: boards in the light of the window
  face(ctx, V, [[x0, 0, m.z0], [x1, 0, m.z0], [x1, 0, m.z1], [x0, 0, m.z1]], [[0, 0, m.z0], [0, 0, m.z1], ...m.floor], [], () => {
    for (let x = x0; x < x1; x += 0.24) { const [a, b] = [V.p(x, 0, Math.max(m.z0, V.z + 0.3)), V.p(x, 0, m.z1)]; line(ctx, [a, b], '#0c0829', 2, { a: 0.55 }); }
    const spot = { x: x0, z0: m.z0 + 0.35, z1: m.z0 + 2.3, y0: 0.05, y1: 0.98, sun: [1, -0.2, 0.3], bar: 0.06, m: 1 };
    floorPanes(ctx, V, spot, m.warm, 0.85);
  });
}
const THINGS = [ // what stands where: [room, X, Z, draw, shadow length]
  [0, 0.95, 2.75, (ctx, k) => sofa(ctx, k), 0.9],
  [0, -0.42, 1.25, (ctx, k) => shoe(ctx, k, 1), 0.22],
  [0, -0.64, 0.92, (ctx, k) => shoe(ctx, k), 0.22],
  [1, -1.12, 5.9, (ctx, k, t) => plant(ctx, k * 1.15, t), 0.8],
  [1, 0.42, 5.3, (ctx, k, t) => cat(ctx, k, t), 0.42],
  [2, -0.98, 9.1, (ctx, k) => umbrella(ctx, k * 1.1), 0.9],
];
function homes(ctx, t) {
  const V = rideAt(t), q = Q05();
  ground(ctx, '#120d33');
  for (let i = 2; i >= 0; i--) {
    if (V.z > ROOMS[i].z1) continue;
    homeRoom(ctx, V, t, i);
    if (i === 1) for (const [x, z] of [[0.95, 6.3], [2.05, 6.3], [0.95, 4.85], [2.05, 4.85]]) box3(ctx, V, [x, x + 0.08, 0, 0.7, z, z + 0.08], { left: '#ffcf94', front: '#4b2f58', right: '#1c133f', top: '#7a5068' });
    if (i === 1) box3(ctx, V, [0.85, 2.25, 0.7, 0.76, 4.75, 6.45], { left: '#ffd9a0', front: '#6a4163', right: '#1c133f', top: '#b98078', under: '#20164a' });
    if (i === 2) toys(ctx, V, t);
    for (const [room, X, Z, draw, high] of THINGS) {
      if (room !== i || V.depth(X, 0, Z) < 0.35) continue;
      const w = high * 0.45, far = high * 2.4; // its shadow runs to the right and away from us
      face(ctx, V, [[X - w * 0.3, 0, Z], [X + w, 0, Z], [X + w + far, 0, Z + far * 0.3], [X - w * 0.2 + far, 0, Z + far * 0.42]], 'rgba(20,10,52,.62)');
      stand(ctx, V, X, Z, (c, k) => draw(c, k, t));
    }
    // the wall we go through next: its edge is lit from the left, its front lies in the dark
    const zw = DOORS[i], { door, lintel, half, x0, x1, top } = HOME;
    if (V.z < zw + half) {
      face(ctx, V, [[door[1], 0, zw - half], [door[1], 0, zw + half], [door[1], lintel, zw + half], [door[1], lintel, zw - half]], '#f0b285', [[[door[1], 1, zw + half], [door[1], 1, zw - half], '#fff0c8', 0.6]]);
      face(ctx, V, [[door[0], 0, zw - half], [door[0], 0, zw + half], [door[0], lintel, zw + half], [door[0], lintel, zw - half]], '#0b0826');
      face(ctx, V, [[door[0], lintel, zw - half], [door[1], lintel, zw - half], [door[1], lintel, zw + half], [door[0], lintel, zw + half]], '#1c1444');
    }
    if (i === 0) homeFront(ctx, V, t);
  }
  feeler(ctx, V, t);
  foot(ctx, 0.35);
  void q;
}
/** The house from outside: a dark wall, a mat, the front door swings open on "let" */
function homeFront(ctx, V, t) {
  const { door, lintel, half } = HOME, z = -half, q = Q05();
  if (V.z > z) return;
  const dark = (a, b, y0, y1) => face(ctx, V, [[a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z]], [[0, 2.8, z], [0, 0, z], '#0e0b2e', '#2c2154'], [[[a, 1, z], [a + 1.4, 1, z], '#7b4d78', 0.35]]);
  dark(-4.5, door[0], 0, 3.4); dark(door[1], 4.5, 0, 3.4); dark(door[0], door[1], lintel, 3.4);
  face(ctx, V, [[-5, 0, -4], [5, 0, -4], [5, 0, z], [-5, 0, z]], [[0, 0, z], [0, 0, -2], '#2a1f54', '#100c30']);
  const open = E.io(seg(t, q.r - 0.35, q.robot + 0.1));
  // light falls out of the door
  face(ctx, V, [[door[0], 0, z], [door[1], 0, z], [door[1] + 0.8 * open, 0, -1.6], [lerp(door[1], door[0], open) + 0.1, 0, -1.6]], rgba('#ffc98c', 0.75 * open));
  face(ctx, V, [[-0.6, 0, -0.75], [0.5, 0, -0.75], [0.5, 0, -0.28], [-0.6, 0, -0.28]], '#3d2a5c', [[[-0.6, 0, -0.5], [0.4, 0, -0.5], '#d99a86', 0.5]]);
  const a = open * 1.75, w = door[1] - door[0]; // the leaf turns inwards on its left hinge
  const leaf = (u, y) => [door[0] + Math.cos(a) * w * u, y, z + Math.sin(a) * w * u];
  if (open < 0.995 || V.z < 0) face(ctx, V, [leaf(0, 0), leaf(1, 0), leaf(1, lintel), leaf(0, lintel)], '#4a2f66', [[leaf(1, 1), leaf(0.3, 1), '#ffb98a', 0.55 * open]], () => {
    for (const [y0, y1] of [[0.2, 0.95], [1.1, 1.95]]) face(ctx, V, [leaf(0.16, y0), leaf(0.84, y0), leaf(0.84, y1), leaf(0.16, y1)], '#3b2558');
    const n = V.p(...leaf(0.92, 1.02)); if (n[3] > 0.2) fill(ctx, circ(n[0], n[1], 0.028 * n[2]), '#ffd08a');
  });
}
const BLOCKS05 = [[-0.5, 9.5, 0.14, '#d98a3c'], [0.62, 9.2, 0.16, '#3f5fae'], [0.78, 9.8, 0.13, '#c0604f'], [-0.75, 10.3, 0.15, '#5a8f8a'], [0.45, 9.65, 0.1, '#e0b04a'], [-0.28, 9.85, 0.11, '#7a5aa8']];
function toys(ctx, V) {
  for (const [x, z, s, c] of [...BLOCKS05].sort((a, b) => b[1] - a[1])) if (V.z < z - 0.2) box3(ctx, V, [x, x + s, 0, s, z, z + s], { left: mixc(c, '#fff0c0', 0.55), front: mixc(c, '#1a1245', 0.45), right: mixc(c, '#0d0a2c', 0.7), top: mixc(c, '#ffd79c', 0.25) });
  basket(ctx, V, 0.02, 10.6);
}
/** The gripper ahead of us, a dark shape with a small cyan light that jumps from thing to thing */
function feeler(ctx, V, t) {
  const q = Q05(), z = V.z;
  const look = along(t, [0.1, 1.6, 0.6], [[q.robot - 0.1, 0.35, [0.05, 2.2, 0.5]], [q.into + 0.05, 0.3, [-0.55, 1.1, 0.1]], [q.homes - 0.08, 0.3, [1.3, 2.6, 0.45]], [q.never - 0.36, 0.26, [0.42, 5.3, 0.25]], [q.never + 0.02, 0.24, [-1.1, 5.9, 0.7]], [q.seen - 0.06, 0.24, [-0.9, 9.0, 0.5]], [q.seen + 0.3, 0.3, [0.02, 10.6, 0.3]]]);
  const far = Math.max(look[1], z + 0.8), a = V.p(look[0], look[2], far);
  const out = E.inQ(seg(t, q.next - 0.5, q.next - 0.05));
  const G = [1330 + 60 * sway(t, 1, 0.8) - 30 * (z % 2), 350 + 26 * sway(t, 2, 1.1) - 560 * out], s = 1.02;
  const aim = Math.atan2(a[0] - G[0], a[1] - G[1]);
  const r = clamp(-aim * 0.55, -0.55, 0.85);
  const eyeAt = xf([[0, -252]], { x: G[0], y: G[1], s, r })[0];
  const R = clamp(a[2] * 0.42, 90, 330), beam = 1 - out;
  L.feelLight(ctx, eyeAt, [a[0], a[1]], R, { a: beam, sy: 0.72 });
  L.gripper(ctx, G[0], G[1], s, t, { r, open: 0.45 + 0.25 * sway(t, 3, 1.4), m: DARKGRIP, light: [-1, 0.1], arm: [G[0] + 330, G[1] - 900], think: 1, w0: 60, w1: 110 });
}
const DARKGRIP = { shell: { fill: '#2b2760', lit: '#ffc894', shade: '#0d0b2f', rim: '#ffe2b0' }, dark: { fill: '#14113c', lit: '#4c4a92', shade: '#07061f' }, pad: '#07061f' };
shot({ id: '3.05', draw: homes, out: { k: 'cut' } });

// =====================================================================================================================
// 3.06  Three jobs from three places: out of the toy basket, close to the towel, under the sheet
// =====================================================================================================================
const Q06 = times('3.06', (S) => ({
  r: S.r('3.06'), toys: S.w('toys'), away: S.w('away'), fold: S.w('fold'), towels: S.w('towels'), make: S.w('make'), bed: S.w('bed'), bedE: S.we('bed'), next: S.r('3.07'),
}));
const SUN06 = [-1, 0.32, -0.2];
const TOYS = { amber: { fill: '#c8743a', lit: '#ffd38c', shade: '#4a2146' }, blue: { fill: '#3b56a4', lit: '#a9c0f0', shade: '#1a1d54' }, plum: { fill: '#75509a', lit: '#dcb4e4', shade: '#2d1c57' }, teal: { fill: '#2f7480', lit: '#a5dccb', shade: '#142a56' }, cream: { fill: '#dba987', lit: '#fff0c8', shade: '#7a4a78' } };
const inset = (q, k) => { const m = [0, 1, 2].map((a) => (q[0][a] + q[2][a]) / 2); return q.map((p) => p.map((v, a) => lerp(m[a], v, k))); };
/** A toy block with a frame and a shape on every side */
function toyBlock(ctx, V, at, half, turn, m) {
  solidBox3(ctx, V, L.boxCorners(at, [half, half, half], turn), m, (side, q, colour) => {
    face(ctx, V, inset(q, 0.8), mixc(colour, m.shade, 0.32));
    face(ctx, V, inset(q, 0.68), mixc(colour, m.lit, 0.16));
    if (side % 2) face(ctx, V, inset(q, 0.42).map((p, i, all) => p.map((v, a) => (v + all[(i + 1) % 4][a]) / 2)), mixc(colour, m.lit, 0.55));
    else face(ctx, V, inset(q, 0.34), mixc(colour, m.shade, 0.5));
  });
}
const solidBox3 = (ctx, V, corners, m, on) => L.solidBox(ctx, V, corners, m, SUN06, { grain: 0.42, on });

/** Looking up out of the basket. The wall is woven, the sun reaches only its right side */
const weave = () => plate('3.06 weave', 2300, 1400, (x) => {
  x.translate(1150, 640);
  const rows = 13, cols = 46, R = (j) => 372 * 1.155 ** j;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const [a, b] = [(i / cols) * TAU, ((i + 1) / cols) * TAU], on = (i + j) % 2, mid = (a + b) / 2;
    const sun = clamp(Math.cos(mid - 0.35) * 1.25 - 0.1) * clamp(1.15 - j * 0.13), base = mixc('#2b1540', '#6b3b46', clamp(0.85 - j * 0.08));
    const q = [[a, R(j)], [b, R(j)], [b, R(j + 1)], [a, R(j + 1)]].map(([w, r]) => [Math.cos(w) * r, Math.sin(w) * r * 0.93]);
    fill(x, poly(q), on ? mixc(base, '#1b0d36', 0.55) : base);
    if (!on || sun > 0.5) clipTo(x, poly(q), () => speck(x, ...q[3], ...q[0], on ? '#a45c48' : '#ffc583', sun * (on ? 0.5 : 0.95)));
    line(x, [q[0], q[3]], '#12082a', 2.5, { a: 0.6 });
  }
  for (const [r, w, c] of [[372, 26, '#7a4648'], [360, 12, '#ffd9a0']]) { x.save(); x.scale(1, 0.93); x.strokeStyle = c; x.lineWidth = w; x.beginPath(); if (w > 20) x.arc(0, 0, r, 0, 7); else x.arc(0, 0, r, -1.1, 1.75); x.stroke(); x.restore(); }
});
/** Looking down into the basket and looking up out of it is the same woven ring round a bright middle: that is the way from 3.05 into 3.06. light: what fills the middle */
function basketRing(ctx, x, y, z, light) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(z, z);
  clipTo(ctx, ell(0, 0, 373, 347), light);
  ctx.restore();
  ctx.drawImage(weave(), x - 1150 * z, y - 640 * z, 2300 * z, 1400 * z);
}
/** The bottom of the basket in the cyan light */
const litBottom = (ctx, a) => { ctx.fillStyle = '#150b30'; ctx.fillRect(-400, -400, 800, 800); wash(ctx, 0, 0, 430, '#2f9fcb', 0.9 * a, { core: 0.6 }); grainLight(ctx, 0, 0, 400, '#8ceaf9', 0.9 * a, { pow: 0.8, op: 'lighter' }); };
const DROPS = [ // when it leaves the gripper (seconds after the row starts), where it lands, size, material, spin
  [0.02, -0.21, -0.08, 0.062, 'blue', [2.1, 1.2, 0.6]], [0.13, 0.2, 0.12, 0.066, 'teal', [1.4, -2, 1]], [0.24, -0.1, 0.17, 0.06, 'plum', [2.4, 0.8, -1.4]], [0.35, 0.17, -0.13, 0.07, 'amber', [-1.8, 1.6, 0.7]],
  [0.47, 0.004, 0.004, 0.088, 'cream', [1.7, 0.5, 0.35]],
];
const INSIDE = [960, 470];
function fromBasket(ctx, t) {
  const q = Q06(), z = 1 + 0.13 * E.io(seg(t, q.r - 0.02, q.away + 0.4)), dawn = E.sio(seg(t, q.r - 0.04, q.r + 0.24));
  const [cx, cy] = [INSIDE[0] + 16 * Math.sin((t - q.r) * 1.6), INSIDE[1]];
  ground(ctx, '#150b30');
  // the room above: a warm ceiling with the light of the window on it
  basketRing(ctx, cx, cy, z, () => {
    ctx.fillStyle = grad(ctx, -372, -200, 372, 240, [0, '#f0ae8a'], [0.5, '#b86b80'], [1, '#5e3a7c']);
    ctx.fillRect(-400, -400, 800, 800);
    const dx = 26 * (t - q.r);
    for (const [a, b] of [[-270, -128], [-110, 32]]) for (const [c, d] of [[-330, -150], [-132, 48]]) fill(ctx, poly([[a - c * 0.25 + dx, c], [b - c * 0.25 + dx, c], [b - d * 0.25 + dx, d], [a - d * 0.25 + dx, d]]), '#ffe2a6');
    speck(ctx, 372, 200, -100, -60, '#3a2167', 0.8);
    if (dawn < 1) { ctx.save(); ctx.globalAlpha *= 1 - dawn; litBottom(ctx, 1); ctx.restore(); }
    // the gripper reaches over the rim and lets go of one block after the other
    const g = q.r - 0.05, last = DROPS.reduce((n, d) => (t > g + d[0] ? n + 1 : n), 0), beat = DROPS[Math.min(last, 4)][0] + g;
    const G = [118 + 22 * sway(t, 4, 2) + 200 * (1 - dawn), -30 - 26 * sway(t, 1, 3) - 330 * E.in(seg(t, q.away - 0.1, q.away + 0.3))];
    L.gripper(ctx, G[0], G[1], 0.94, t, { r: 0.5, open: 0.2 + 0.7 * Math.exp(-(((t - beat) / 0.07) ** 2)), m: DARKGRIP, light: [-1, 0.2], arm: [G[0] + 560, G[1] - 1000], think: 1 });
  });
  const V = view({ x: 0, y: 0, z: 0, pitch: -Math.PI / 2, F: 880 * z, cx, cy, near: 0.02 });
  for (const [t0, X, Z, half, m, w] of DROPS) {
    const flat = m === 'cream', fall = seg(t, q.r - 0.05 + t0, q.r + t0 + (flat ? 0.42 : 0.5)), y = lerp(0.92, flat ? half + 0.027 : half * 0.2 - 0.02, E.inQ(fall));
    if (fall <= 0 || (fall >= 1 && !flat)) continue;
    const s = flat ? 1 - E.sio(fall) : 1 - fall * 0.4; // the last one comes flat onto the lens
    toyBlock(ctx, V, [lerp(0.11, X, fall), y, lerp(0.02, Z, fall)], half, w.map((v) => v * s), TOYS[m]);
  }
}

/** A towel in space: near = the part that lies, u 0 → 1 lays the right half over it. Cream terry with the blue border of 3.04 */
const TERRY = { fill: '#c98f86', lit: '#ffe6b9', shade: '#5b3a78' };
function towelFold(ctx, V, t, u, o = {}) {
  const { w = 0.78, d = 1.2, thick = 0.04, n = 34 } = o;
  const flat = (x0, x1, y) => [[x0, y, 0], [x1, y, 0], [x1, y, d], [x0, y, d]];
  const band = (a, b, colour) => face(ctx, V, [[a, thick + 0.001, 0], [b, thick + 0.001, 0], [b, thick + 0.001, d], [a, thick + 0.001, d]], colour);
  const grainy = [[[-w, thick, d * 0.5], [w * 0.5, thick, d * 0.2], '#ffe9bf', 0.85], [[w, thick, 0], [w * 0.1, thick, 0.5], '#6a4283', 0.5]];
  // the way of the free half: its end is pulled first, the fold follows
  const turnAt = (s) => Math.PI * E.sio(clamp(u * 1.75 - 0.75 * (1 - s)));
  const way = [[0, thick]];
  for (let i = 0; i < n; i++) { const a = turnAt((i + 0.5) / n), [x, y] = way.at(-1); way.push([x + (w / n) * Math.cos(a), Math.max(thick * (u > 0.9 ? 1.9 : 1), y + (w / n) * Math.sin(a) * 0.96)]); }
  // the towel throws its shadow to the right
  face(ctx, V, [[-w, 0, 0], [w + 0.2, 0, 0], [w + 0.2, 0, d], [-w, 0, d]], 'rgba(18,9,48,.5)');
  face(ctx, V, flat(-w, 0, thick), '#dba48f', grainy);
  face(ctx, V, [[-w, 0, 0], [0, 0, 0], [0, thick, 0], [-w, thick, 0]], '#8a5a80');
  band(-w + 0.1, -w + 0.2, '#3d57a6'); band(-w + 0.075, -w + 0.085, '#c8743a'); band(-w + 0.215, -w + 0.225, '#c8743a');
  terry(ctx, V, -w, 0, d, thick, 3);
  // what the lifted half hides from the sun
  const top = Math.max(...way.map((p) => p[1]));
  if (u > 0.02 && u < 0.98) { const reach = Math.min(...way.map(([x]) => x)); face(ctx, V, [[Math.min(0, reach), thick + 0.002, 0], [0.02, thick + 0.002, 0], [0.02, thick + 0.002, d], [Math.min(0, reach), thick + 0.002, d]], rgba('#3a2166', 0.55 * clamp(top * 3))); }
  for (let i = 0; i < n; i++) {
    const [a, b] = [way[i], way[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
    // the side we see: outside while it lies, the lit back when it comes over
    const upside = ny < 0, tone = upside ? [-nx, -ny] : [nx, ny], sun = tone[0] * -0.94 + tone[1] * 0.34;
    const s = (i + 0.5) / n, thin = u > 0.03 && u < 0.97 ? clamp(0.55 - Math.abs(ny)) : 0;
    let colour = sun > 0 ? mixc(TERRY.fill, TERRY.lit, clamp(sun * 1.15 + 0.1)) : mixc(TERRY.fill, TERRY.shade, clamp(-sun * 1.2 + 0.1));
    colour = mixc(colour, '#ffbf82', thin * 0.7);
    if (s > 0.78 && s < 0.89) colour = mixc(colour, '#2f47a0', 0.86);
    else if ((s > 0.745 && s < 0.765) || (s > 0.905 && s < 0.925)) colour = mixc(colour, '#c86a34', 0.8);
    face(ctx, V, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], d], [a[0], a[1], d]], colour);
  }
  // one coat of stipple over the whole flap, dark towards the fold
  const near = way.map(([x, y]) => V.p(x, y, 0)), farE = way.map(([x, y]) => V.p(x, y, d)).reverse();
  clipTo(ctx, poly([...near, ...farE]), () => { const [a, b] = [near[2], near.at(-1)]; speck(ctx, a[0], a[1], b[0], b[1], '#4b2c70', 0.62); const c = farE[4]; speck(ctx, c[0], c[1], near[n >> 1][0], near[n >> 1][1], '#fff1cd', 0.45); });
  if (u > 0.985) { terry(ctx, V, -w, 0, d, thick * 1.9, 8); }
  return { end: [...way.at(-1)], way };
}
/** The loops of the cloth: short light strokes that get smaller with the distance */
function terry(ctx, V, x0, x1, d, y, seed) {
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#fff3d4';
  for (let pass = 0; pass < 3; pass++) {
    ctx.beginPath(); ctx.globalAlpha = 0.5; ctx.lineWidth = [4.2, 2.6, 1.6][pass];
    for (let i = 0; i < 260; i++) {
      const z = d * [rn(i + seed) * 0.22, 0.2 + rn(i * 3 + seed) * 0.3, 0.45 + rn(i * 5 + seed) * 0.55][pass], x = lerp(x0, x1, rn(i * 7 + seed + pass * 31)), p = V.p(x, y, z), h = 0.012 * p[2];
      if (p[3] < 0.15) continue;
      ctx.moveTo(p[0] - h * 0.5, p[1]); ctx.quadraticCurveTo(p[0] - h * 0.5, p[1] - h * 1.5, p[0] + h * 0.4, p[1] - h * 0.2);
    }
    ctx.stroke();
  }
  ctx.restore();
}
const towelView = (t) => { const q = Q06(), a = seg(t, q.away + 0.2, q.make), near = 1 - E.outQ(seg(t, q.away + 0.4, q.away + 0.72)); const far = { x: lerp(0.34, -0.3, a), y: lerp(0.82, 0.6, a), z: lerp(-0.78, -0.62, a), pitch: lerp(0.62, 0.5, a), yaw: lerp(-0.16, 0.06, a), F: 1010, cy: 500, roll: lerp(0.05, -0.03, a) }; return view(L.viewMix(far, { x: -0.36, y: 0.15, z: 0.5, pitch: 1.4, yaw: 0, F: 1010, cy: 500, roll: 0.3 }, near)); };
function closeTowel(ctx, t) {
  const q = Q06(), V = towelView(t), u = seg(t, q.fold - 0.2, q.towels + 0.2);
  ground(ctx, '#2a1a58');
  face(ctx, V, [[-5, 0.0, 6], [5, 0.0, 6], [5, 2.6, 6], [-5, 2.6, 6]], [[-4, 1, 6], [3, 1, 6], '#f2b48c', '#a4607f', '#4a2f72']);
  face(ctx, V, [[-6, 0, -1], [6, 0, -1], [6, 0, 6], [-6, 0, 6]], [[-3, 0, 3], [4, 0, 1], '#7f4d7c', '#33205f', '#1d1346'], [[[-3.4, 0, 3], [0.4, 0, 1.2], '#ffc68c', 0.8]]);
  const f = towelFold(ctx, V, t, u);
  // the gripper leads the free end over
  const up = E.sio(seg(t, q.towels + 0.2, q.towels + 0.5)), hold = V.p(f.end[0] - 0.02, f.end[1], 0.42), s = clamp(hold[2] / 900, 0.4, 1.5);
  L.gripper(ctx, hold[0] + 60 * up, hold[1] + 8 - 420 * up, s, t, { r: lerp(0.55, -0.35, E.io(u)), open: 0.05 + 0.6 * E.out(seg(t, q.towels + 0.16, q.towels + 0.26)), m: DARKGRIP, light: [-1, 0.1], arm: [hold[0] + 260 - 420 * u, hold[1] - 1200], think: 1 });
  foot(ctx, 0.45);
  // a second fold comes over the lens and becomes the sheet
  const over2 = E.inQ(seg(t, q.make - 0.36, q.make - 0.02));
  if (over2 > 0) flapOver(ctx, over2);
}
/** Cloth that falls over the lens from the far side: a bright hem in front of a violet shade */
function flapOver(ctx, u) {
  const y = lerp(-420, 1420, u), bow = 150 * (1 - u) + 30, hem = Array.from({ length: 33 }, (_, i) => [-200 + i * 72.5, y - bow * ((i - 16) / 16) ** 2 + 14 * Math.sin(i * 0.9)]);
  const shape = poly([[-200, -500], ...hem, [2120, -500]]);
  fill(ctx, (c, dx = 0, dy = 0) => { shape(c, dx + 40, dy + 46); }, 'rgba(20,8,48,.45)');
  fill(ctx, shape, grad(ctx, 0, y - 900, 0, y, [0, '#8e79bd'], [0.7, '#b592bf'], [1, '#f0bd9d']));
  clipTo(ctx, shape, () => { speck(ctx, 0, y + 10, 0, y - 320, '#fff0cf', 0.8); for (let i = 1; i < 32; i += 2) line(ctx, [[hem[i][0], y + 20], [lerp(960, hem[i][0], 0.62), y - 1400]], '#7c62ad', 5, { a: 0.4 }); });
  line(ctx, hem.map(([a, b]) => [a, b - 16]), '#c8743a', 7, { a: 0.8 });
}

/** Under the sheet. The cloth is a row of long folds that run away from us; the sun stands behind it on the left */
const FOLDS = 30;
const bedAir = (t) => { const q = Q06(); return { rise: E.sio(seg(t, q.make - 0.3, q.make + 0.24)), fall: E.sio(seg(t, q.make + 0.18, q.bed + 0.12)), flat: E.sio(seg(t, q.bed - 0.12, q.bedE + 0.06)) }; };
/** The border lines of the folds on the screen: [x at the hem, y there, x at the top edge, y there] */
function sheetFolds(t) {
  const { rise, fall, flat } = bedAir(t), hem = lerp(560, 600, rise) + 70 * fall + 640 * flat;
  return Array.from({ length: FOLDS + 1 }, (_, i) => {
    const s = i / FOLDS - 0.5, wave = Math.sin(i * 1.7 + 2 * Math.sin(i * 0.8)) * 26 * (1 - flat);
    const lift = 150 * Math.cos(s * 2.6) * (0.25 + rise) * (1 - fall) - 90 * Math.sin(Math.PI * flat) * Math.cos(s * 5);
    return [960 + s * lerp(1750, 2360, flat) + wave * 0.5, hem - lift + 26 * Math.sin(i * 0.9 + t * 3) * (1 - 0.7 * flat), 960 + s * lerp(7200, 3300, flat) + wave * 6, -160];
  });
}
const foldTone = (i, t, flat) => { const h = 0.5 + 0.5 * Math.sin(i * 2.4 + 1.2 * Math.sin(i * 1.3) + 0.6 * Math.sin(t * 2 + i * 0.4) * (1 - flat)); const side = clamp(1.05 - i / FOLDS * 0.95); return mixc(mixc('#5d4590', '#8a6bb2', h), mixc('#dd9d98', '#ffe2b0', h), clamp(side * 0.95 + 0.12 * h)); };
/** One fold: lit on the left, its right side turns away in grain */
function foldStrip(ctx, a, b, tone, i, deep = '#4a3080', k = 0.62) {
  const q = poly([[a[0], a[1]], [b[0] + 1, b[1]], [b[2] + 1, b[3]], [a[2], a[3]]]);
  fill(ctx, q, tone);
  const y = 420, at = (p) => lerp(p[2], p[0], clamp((y - p[3]) / (p[1] - p[3] || 1))), [xa, xb] = [at(a), at(b)];
  if (xb > -200 && xa < 2120) clipTo(ctx, q, () => speck(ctx, xb, y, lerp(xb, xa, 0.85), y, deep, k * (0.5 + 0.5 * rn(i + 7))));
}
function underSheet(ctx, t) {
  const { rise, fall, flat } = bedAir(t), f = sheetFolds(t);
  // where the sheet ends you look out into the bright room, and along the mattress
  ground(ctx, '#3b2560');
  const slit = grad(ctx, 0, 380, 0, 700, [0, '#ffd9a0'], [0.6, '#ffedc4'], [1, '#f3b68f']);
  ctx.fillStyle = slit; ctx.fillRect(-400, 200, 2720, 560);
  const yBed = 660 + 90 * fall;
  fill(ctx, poly([[-400, yBed + 60], ...Array.from({ length: 29 }, (_, i) => [-400 + i * 97, yBed - 44 * Math.sin((i / 28) * Math.PI) + 5 * Math.sin(i * 2.2)]), [2320, yBed + 60], [2320, 1400], [-400, 1400]]), grad(ctx, 0, yBed - 40, 0, 1080, [0, '#f6c596'], [0.12, '#a86d8d'], [0.5, '#4d3478'], [1, '#22164c']));
  for (let i = -9; i <= 9; i++) line(ctx, [[960 + i * 74, yBed - 40 + Math.abs(i) * 3], [960 + i * 330, 1200]], '#3a2566', 3, { a: 0.4 });
  // the pillow right in front of us, in the shade
  const pil = blob([[-260, 1300, 1], [-240, 940], [120, 806], [560, 850], [760, 990], [800, 1300, 1]], 0.9);
  solid(ctx, pil, { fill: '#33215f', light: [0.2, -1], lit: '#a9739a', litW: 40, shade: '#170e3c', shadeW: 160 });
  // the sheet, fold by fold
  for (let i = 0; i < FOLDS; i++) foldStrip(ctx, f[i], f[i + 1], foldTone(i, t, flat), i);
  const all = poly([...f.map((p) => [p[0], p[1]]), ...f.map((p) => [p[2], p[3]]).reverse()]);
  clipTo(ctx, all, () => {
    if (flat < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - flat;
      wash(ctx, 330, 250 - 60 * rise, 900, '#ffcf87', 0.75, { op: 'lighter' });
      speck(ctx, 1950, 500, 700, 300, '#33205f', 0.66);
      speck(ctx, 960, -60, 960, 330, '#4b3180', 0.4);
      // through the cloth: the shadow of the gripper that pulls it
      const g = [1240 + 30 * sway(t, 2, 2), 330 - 130 * rise + 330 * fall];
      ctx.globalAlpha *= 0.62;
      L.gripper(ctx, g[0], g[1], 0.92, t, { r: 0.16, open: 0.02, m: SILK, light: [-1, 0], arm: [g[0] + 260, g[1] - 1100], think: 0 });
      ctx.restore();
    }
    f.forEach((p, i) => { if (i) line(ctx, [[p[0], p[1]], [p[2], p[3]]], i % 3 ? '#5a3f8c' : '#46307a', 2 + 5 * rn(i + 40), { a: 0.38 + 0.2 * flat }); });
  });
  // the hem catches the light of the room
  line(ctx, f.map((p) => [p[0], p[1]]), '#fff3d0', 9 * (1 - flat), { a: 0.95 });
  foot(ctx, 0.3 * (1 - flat));
}
const SILK = { shell: { fill: '#3a2468', lit: '#3a2468', shade: '#2e1b58', rim: '#3a2468' }, dark: { fill: '#2a1852', lit: '#2a1852', shade: '#2a1852' }, pad: '#2a1852' };
const chores = (ctx, t) => { const q = Q06(); if (t < q.away + 0.42) fromBasket(ctx, t); else if (t < q.make - 0.02) closeTowel(ctx, t); else underSheet(ctx, t); };
shot({ id: '3.06', draw: chores, get out() { return sheetToFloor; } });

// =====================================================================================================================
// 3.07  Twenty-five tries on a long plank floor: eleven of them are a tangle (44 %, the makers' own count)
// =====================================================================================================================
const Q07 = times('3.07', (S) => ({
  r: S.r('3.07'), makers: S.w("makers'"), count: S.w('count'), some: S.w('something'), wrong: S.w('wrong'), almost: S.w('almost'), every: S.w('every'), other: S.w('other'), time: S.w('time'), timeE: S.we('time'), next: S.r('3.08'),
}));
const SUN07 = [-1, 0.36, 0.1], RAY07 = [1, -0.36, -0.1];
const TRIES = ['TfTfT', 'fTffT', 'TffTf', 'fTfTf', 'fTffT'].join(''); // from the far row to the row in front of us, T = tangle
const tryAt = (i) => { const row = (i / 5) | 0, col = row % 2 ? 4 - (i % 5) : i % 5; const last = i === 24; return { X: (col - 2) * 0.7 + 0.05 * (rn(i + 3) - 0.5) + (last ? 0.02 : 0), Z: 3.5 - row * 0.86 + 0.06 * (rn(i * 3 + 5) - 0.5) - (last ? 0.2 : 0), turn: 0.22 * (rn(i * 5 + 9) - 0.5), tangle: TRIES[row * 5 + (i % 5)] === 'T' }; };
const COUNT = Array.from({ length: 25 }, (_, i) => ({ i, ...tryAt(i) }));
/** The gripper lays them in one run, row after row, towards us; the last one drops right in front of the lens */
const laidAt = (i) => { const q = Q07(); return i === 24 ? q.wrong + 0.05 : lerp(q.r + 0.36, q.some + 0.2, i / 23); };
const floorEye = (t) => {
  const q = Q07(), u = E.io(seg(t, q.r - 0.4, q.almost)), last = COUNT[24], dive = E.io(seg(t, q.timeE - 0.42, q.next - 0.04));
  const wide = { x: lerp(-0.5, 0.06, u), y: lerp(1.35, 1.82, u), z: lerp(0.7, -1.92, u) + 0.16 * seg(t, q.almost, q.next), pitch: lerp(0.9, 0.735, u), F: 1150, cy: 560, roll: lerp(-0.05, 0.015, u) };
  return view(L.viewMix(wide, { x: last.X + 0.02, y: 0.7, z: last.Z - 0.44, pitch: 0.98, F: 1150, cy: 540, roll: 0 }, dive));
};
const BOARD = 0.19;
/** The gaps between the boards, as lines from the top to the bottom edge of the frame (the folds of the sheet turn into them) */
function boardLines(V) {
  return Array.from({ length: FOLDS + 1 }, (_, i) => {
    const X = (i - FOLDS / 2) * BOARD, a = V.p(X, 0, 1), b = V.p(X, 0, 7), at = (y) => a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
    return [at(1240), 1240, at(-160), -160];
  });
}
const boardTone = (i, x) => mixc(mixc('#5a3763', '#3a2459', clamp((x + 200) / 2300)), '#c58369', 0.32 * rn(i * 7 + 2) * clamp(1.2 - x / 1700));
function planks(ctx, V) {
  const f = boardLines(V), wide = 22;
  ground(ctx, grad(ctx, 0, 0, 1920, 0, [0, '#5e3a66'], [1, '#2a1a4e']));
  for (let i = -wide; i < FOLDS + wide; i++) { // boards beyond the ones the sheet turned into
    if (i >= 0 && i < FOLDS) continue;
    const [a, b] = [i, i + 1].map((n) => { const X = (n - FOLDS / 2) * BOARD, p = V.p(X, 0, 1), q = V.p(X, 0, 7), at = (y) => p[0] + ((q[0] - p[0]) * (y - p[1])) / (q[1] - p[1]); return [at(1240), at(-160)]; });
    if (Math.max(a[0], b[0], a[1], b[1]) < -50 || Math.min(a[0], b[0], a[1], b[1]) > 1970) continue;
    fill(ctx, poly([[a[0], 1240], [b[0] + 1, 1240], [b[1] + 1, -160], [a[1], -160]]), boardTone(i, (a[0] + a[1]) / 2));
    line(ctx, [[a[0], 1240], [a[1], -160]], '#1a0f3a', 3, { a: 0.6 });
  }
  for (let i = 0; i < FOLDS; i++) {
    const mid = (f[i][0] + f[i][2] + f[i + 1][2]) / 3;
    fill(ctx, poly([[f[i][0], f[i][1]], [f[i + 1][0] + 1, 1240], [f[i + 1][2] + 1, -160], [f[i][2], -160]]), boardTone(i, mid));
  }
  // the sun rakes over the boards from the left and dies away to the right
  ctx.save();
  for (const [a, b, al] of [[-1.7, 0.2, 0.9], [1.0, 2.3, 0.62], [3.1, 4.6, 0.5]]) face(ctx, V, [[-7, 0, a + 0.4], [-7, 0, b + 0.4], [6, 0, b - 1.5], [6, 0, a - 1.5]], null, [[[-2.4, 0, (a + b) / 2], [2.6, 0, (a + b) / 2 - 0.8], '#f0ab7c', al]]);
  ctx.restore();
  f.forEach((p, i) => line(ctx, [[p[0], p[1]], [p[2], p[3]]], '#1a0f3a', 3.5, { a: 0.7 }));
  for (let i = 0; i < FOLDS; i++) for (let j = 0; j < 3; j++) { // butt ends of the boards
    const X = (i - FOLDS / 2) * BOARD, z = -1 + ((rn(i * 11 + j * 5) * 3 + j * 2.6) % 8), [a, b] = [V.p(X, 0, z), V.p(X + BOARD, 0, z)];
    line(ctx, [a, b], '#1a0f3a', 3, { a: 0.6 });
  }
}
/** A towel that was folded: a neat, layered packet */
function packet(ctx, V, { X, Z, turn }, y, dim) {
  const half = [0.21, 0.05, 0.15], c = L.boxCorners([X, y + 0.05, Z], half, [0, turn, 0]), m = { fill: mixc('#c79088', '#4c346e', dim), lit: mixc('#ffe0ad', '#7a5a8c', dim), shade: mixc('#5c3a74', '#241850', dim) };
  L.boxShade(ctx, V, c, RAY07, rgba('#160b38', 0.62));
  L.solidBox(ctx, V, c, m, SUN07, { grain: 0.4, on: (side, q, colour) => {
    const at = (u, v) => q[0].map((_, k) => lerp(lerp(q[0][k], q[1][k], u), lerp(q[3][k], q[2][k], u), v));
    if (side === 4) { face(ctx, V, [at(0.7, 0), at(0.82, 0), at(0.82, 1), at(0.7, 1)], mixc('#3d57a6', '#2a2362', dim)); face(ctx, V, [at(0.86, 0), at(0.885, 0), at(0.885, 1), at(0.86, 1)], mixc('#c8743a', '#4a2a55', dim)); }
    else for (const v of [0.33, 0.66]) line(ctx, [V.p(...at(0, v)), V.p(...at(1, v))], m.shade, 0.008 * V.p(...at(0.5, v))[2], { a: 0.8 });
  } });
}
/** A towel that went wrong: a heap with a long shadow */
function tangleHeap(ctx, V, { i, X, Z }, y, glowA, big = 1, squash = 0) {
  const s = 0.25 * big, [x, sy, k] = V.p(X, y, Z), r = (n) => rn(i * 17 + n);
  const sh = [[-0.2, 0.05], [0.2, 0.2], [0.9, 0.1], [1.7 + 0.5 * r(2), -0.12], [3 + 0.8 * r(3), -0.36], [2.1, -0.56], [0.8, -0.5], [0, -0.3]].map(([a, b]) => { const q = V.p(X + a * s * 1.1, 0, Z - b * s * 1.5); return [q[0], q[1]]; });
  fill(ctx, blob(sh, 0.9), rgba('#160b38', 0.66));
  L.towelHeap(ctx, x, sy + 0.05 * s * k, s * k * 1.12 * (1 + 0.14 * squash), i, { glow: glowA, live: big > 1.3 && s * k > 190, high: 1 - 0.22 * squash });
}
function countFloor(ctx, t, o = {}) {
  const q = Q07(), V = floorEye(t);
  ground(ctx, '#2a1a4e');
  if (o.boards !== false) planks(ctx, V);
  // the strip of tape across the boards says whose count it is
  const pull = E.io(seg(t, q.r + 0.02, q.count + 0.25)), [x0, x1] = [-1.62, lerp(-1.62, 1.62, pull)], zt = -0.66, h = 0.24;
  if (pull > 0) {
    face(ctx, V, [[x0 + 0.03, 0, zt - 0.03], [x1 + 0.04, 0, zt - 0.03], [x1 + 0.04, 0, zt + h], [x0 + 0.03, 0, zt + h]], rgba('#160b38', 0.5));
    face(ctx, V, [[x0, 0, zt], [x1, 0, zt], [x1, 0, zt + h], [x0, 0, zt + h]], '#e7bb8f', [[[1.8, 0, zt], [-0.6, 0, zt + h], '#7c5284', 0.62], [[-1.7, 0, zt], [-0.4, 0, zt], '#ffe9bd', 0.6]]);
    L.planeText(ctx, V, "BY THE MAKERS' OWN COUNT", [0, 0.001, zt + 0.066], [1, 0, 0], [0, 0, -1], 0.15, { col: '#1f1647', weight: 700, track: 0.05, show: (i, n) => (x1 - lerp(-1.42, 1.5, i / (n - 1))) * 30 });
  }
  // one light goes over the rows: what went wrong stays lit, what worked steps back into the shade
  const scan = lerp(4.6, -1.2, seg(t, q.almost - 0.02, q.time + 0.05));
  const dim = (Z) => E.sio(clamp((Z - scan) * 1.3)) * (t > q.almost - 0.02 ? 1 : 0);
  let hold = null;
  for (const one of COUNT) {
    const t0 = laidAt(one.i), u = seg(t, t0 - 0.12, t0), y = (one.i === 24 ? 1.1 : 0.5) * (1 - E.inQ(u));
    if (t > t0 - 0.2 && (!hold || t0 < hold.t0)) hold = t < t0 + 0.03 ? { ...one, t0 } : hold;
    if (u <= 0 || (one.i === 24 && o.no24)) continue;
    const hit = t > t0 ? Math.exp(-(t - t0) * 16) * Math.cos((t - t0) * 34) : 0, d = dim(one.Z);
    if (one.tangle) tangleHeap(ctx, V, one, y, d, one.i === 24 ? 1.55 : 1.1 + 0.05 * d, hit);
    else packet(ctx, V, one, y, d * 0.72);
  }
  // the hand that lays them
  const next = COUNT.find((c) => laidAt(c.i) > t - 0.02), go24 = seg(t, laidAt(24) + 0.05, laidAt(24) + 0.4);
  const from = COUNT[Math.max(0, (next?.i ?? 24) - 1)], to = next ?? COUNT[24], k = next ? E.sio(seg(t, laidAt(from.i) - 0.02, laidAt(to.i) - 0.02)) : 1;
  const at = V.p(lerp(from.X, to.X, k), 0.52 + 0.55 * (to.i === 24 ? k : 0) + 2.2 * E.in(go24), lerp(from.Z, to.Z, k)), s = clamp(at[2] / 620, 0.35, 1.9);
  if (go24 < 1 && t > q.r - 0.1) L.gripper(ctx, at[0], at[1], s * 0.72, t, { r: 0.2 - 0.3 * k, open: 0.2 + 0.6 * Math.abs(Math.sin(k * Math.PI)), m: DARKGRIP, light: [-1, 0.1], arm: [at[0] + 420 * s, at[1] - 1500 * s], think: 1 });
  foot(ctx, 0.4);
}
/** The folds of the sheet become the gaps between the boards */
const sheetToFloor = { k: 'fn', lead: 0.12, dur: 0.62, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx);
  const e = E.sio(seg(u, 0, 0.72)), V = floorEye(t), a = sheetFolds(t), b = boardLines(V);
  ground(ctx, '#2a1a4e');
  for (let i = 0; i < FOLDS; i++) {
    const x = (n, k) => lerp(a[n][k], b[n][k === 0 ? 0 : 2], e), lowY = lerp(a[i][1], 1240, e), mid = (b[i][0] + b[i][2] + b[i + 1][2]) / 3;
    foldStrip(ctx, [x(i, 0), Math.max(lowY, 1180), x(i, 2), -160], [x(i + 1, 0), Math.max(lowY, 1180), x(i + 1, 2), -160], mixc(foldTone(i, t, 1), boardTone(i, mid), e), i, mixc('#4a3080', '#2a1650', e), 0.62 * (1 - e));
  }
  over(ctx, E.sio(seg(u, 0.55, 1)), after);
} };
shot({ id: '3.07', draw: countFloor, get out() { return heapToPage; } });

// =====================================================================================================================
// 3.08  The last tangle was your page all along; it hangs over the edge of the table, the towel is one line of many
// 3.09  Close to the paper: a giant pen squeezes a tiny third line in between two rows
// =====================================================================================================================
const Q08 = times('3.08', (S) => ({
  r: S.r('3.08'), only: S.w('only'), towels: S.w('towels'), towelsE: S.we('towels'), r9: S.r('3.09'), google: S.w('Google', 0, '3.09'), man: S.w('man', 0, '3.09'), machines: S.w('machines', 0, '3.09'), talk: S.w('talk', 0, '3.09'), talkE: S.we('talk', 0, '3.09'),
  add: S.w('add', 0, '3.09'), one: S.w('one', 0, '3.09'), small: S.w('small', 0, '3.09'), line: S.w('line', 0, '3.09'), lineE: S.we('line', 0, '3.09'), page: S.w('page', 0, '3.09'), clip: S.T.clip('A3').start,
}));
const PAGE_BALL = { x: 0, y: 0.7, z: -0.02, pitch: 0.98, F: 1150, cy: 540 }; // right above the crumpled paper, as close as 3.07 comes to its last heap
const PAGE_FAR = { x: 0.03, y: 0.33, z: -0.9, pitch: 0, F: 1300, cy: -150 };
const PAGE_MID = { x: 0.0, y: 0.2, z: -0.72, pitch: 0, F: 1300, cy: 40 };
const PAGE_NEAR = { x: -0.1, y: -0.252, z: -0.25, pitch: 0, F: 1300, cy: 490 };
const pageEye = (t) => { const q = Q08(); return view(viewWay(t, PAGE_BALL, [[q.r + 0.04, q.only - q.r + 0.3, PAGE_FAR, E.sio], [q.only + 0.4, q.r9 - q.only - 0.2, PAGE_MID, E.sio], [q.r9 - 0.1, 2.0, PAGE_NEAR, E.io], [q.add - 0.1, q.lineE - q.add + 0.7, { ...PAGE_NEAR, x: 0.02 }, E.sio], [q.lineE + 0.5, 1.1, { ...PAGE_NEAR, x: -0.045, z: -0.262 }, E.sio]])); };
const HISHAND = { m: K.SKIN.tan ?? L.SK4.tan, sl: { fill: '#2b2c5c', lit: '#8f8fce', shade: '#12123a', dark: '#0d0d2c', line: '#0d0d2c', rim: '#ffd9a0' } };
/** The table seen from the front: boards that run away from us, below it the floor of the room with the light of the window */
function pageTable(ctx, V, t) {
  const back = 1.7, wide = 1.9;
  ground(ctx, '#140e36');
  // the room under the table
  face(ctx, V, [[-6, -0.75, 0.05], [6, -0.75, 0.05], [6, -0.75, 4], [-6, -0.75, 4]], [[0, -0.75, 0.2], [0, -0.75, 3], '#120c33', '#2a1d56']);
  for (let i = -14; i < 14; i++) line(ctx, [V.p(i * 0.2, -0.75, 0.1), V.p(i * 0.2, -0.75, 3)], '#0b0726', 2.5, { a: 0.6 });
  for (const [a, b] of [[-1.5, -0.95], [-0.85, -0.3]]) face(ctx, V, [[a, -0.75, 0.9], [b, -0.75, 0.9], [b + 1.5, -0.75, 2.2], [a + 1.5, -0.75, 2.2]], '#8a5a78', [[[a, -0.75, 0.9], [b + 1.4, -0.75, 2.1], '#f0b083', 0.9]]);
  for (const x of [-0.82, 0.76]) box3(ctx, V, [x, x + 0.07, -0.75, 0, 1.42, 1.49], { left: '#d99a7c', front: '#33215c', right: '#150e38', top: '#33215c' });
  // the top
  face(ctx, V, [[-wide, 0, 0], [wide, 0, 0], [wide, 0, back], [-wide, 0, back]], [[-1.2, 0, 0.4], [1.2, 0, 0.4], '#a5685f', '#5a3763', '#2b1c55'], [], () => {
    for (const [a, b] of [[-1.35, -0.55], [-0.45, 0.35]]) face(ctx, V, [[a, 0.001, 0.02], [b, 0.001, 0.02], [b + 1.6, 0.001, 1.5], [a + 1.6, 0.001, 1.5]], '#e8a57d', [[[a, 0, 0.1], [b + 1.3, 0, 1.2], '#ffdca0', 0.9]]);
    for (let i = -11; i <= 11; i++) line(ctx, [V.p(i * 0.17, 0.001, 0), V.p(i * 0.17, 0.001, back)], '#2a1748', 3, { a: 0.5 });
  });
  // a cup, far back, its shadow runs to the right
  const cup = V.p(-0.62, 0, 0.62), c = cup[2];
  if (cup[1] > -200) {
    face(ctx, V, [[-0.62, 0.002, 0.58], [-0.6, 0.002, 0.68], [0.1, 0.002, 0.98], [0.12, 0.002, 0.86]], 'rgba(28,12,58,.6)');
    solid(ctx, blob([[cup[0] - 0.05 * c, cup[1] - 0.11 * c, 1], [cup[0] + 0.05 * c, cup[1] - 0.11 * c, 1], [cup[0] + 0.043 * c, cup[1], 0.6], [cup[0] - 0.043 * c, cup[1], 0.6]], 0.3), { fill: '#40539f', light: [-1, -0.1], lit: '#ffdca6', litW: 0.03 * c, shade: '#191a4c', shadeW: 0.07 * c });
  }
  // its front edge catches the light only along the top
  face(ctx, V, [[-wide, 0, 0], [wide, 0, 0], [wide, -0.05, 0], [-wide, -0.05, 0]], [[-0.8, 0, 0], [0.8, 0, 0], '#6f4468', '#24184c']);
  const [a, b] = [V.p(-wide, 0, 0), V.p(wide, 0, 0)];
  line(ctx, [a, b], '#ffd59a', 4, { a: 0.75 });
  void t;
}
/** The window's light on the hanging paper: everything lies in violet shade but one band, and that comes down to the row that is meant */
function hangLight(ctx, V, t, a = 1) {
  const q = Q08(), C = L.hangCam(V), y = along(t, 470, [[q.only - 0.05, q.towels - q.only + 0.15, 748], [q.r9 + 0.3, 1.6, 709]]), h = along(t, 120, [[q.only, 0.8, 34], [q.r9 + 0.3, 1.6, 30]]);
  const x0 = C.X(660), x1 = C.X(1260), [p, r, s, w] = [C.p(600, y - h - 14), C.p(1320, y - h + 14), C.p(1320, y + h + 14), C.p(600, y + h - 14)], top = C.Y(L.EDGE), low = C.Y(921);
  const stops = [[0, '#c79aac'], [0.45, '#8d6fa8'], [1, '#4d3f8a']], up = poly([[-900, -900], [2820, -900], [2820, r[1]], r, p, [-900, p[1]]]), down = poly([[-900, w[1]], w, s, [2820, s[1]], [2820, 2400], [-900, 2400]]);
  clipTo(ctx, rrect(x0, top, x1 - x0, low - top, 1), () => {
    L.paperShade(ctx, up, [x0, top, x1, low], stops, a);
    L.paperShade(ctx, down, [x0, top, x1, low], stops, a);
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a;
    speck(ctx, x1, y, lerp(x1, x0, 0.62), y, '#9a76b0', 0.8);
    for (const [m, e] of [[p, 1], [w, -1]]) speck(ctx, 960, m[1] + 14 * C.z * e * 0.6, 960, m[1] + (14 * 0.6 + 9) * C.z * e, '#c79aac', 0.55);
    ctx.restore();
  });
}
/** The shade under the crumpled paper, gone when it lies flat */
function netShade(ctx, V, open) {
  const b = L.netBox(V, open), a = 1 - E.sio(seg(open, 0.3, 0.8)), w = b.w * 0.5, y = b.y1 - 0.12 * w;
  if (a > 0) fill(ctx, blob([[b.x - w * 0.9, y - 0.1 * w], [b.x + 0.2 * w, y - 0.3 * w], [b.x + w * 1.9, y - 0.5 * w], [b.x + w * 1.6, y - 0.05 * w], [b.x + w * 0.4, y + 0.22 * w], [b.x - w * 0.7, y + 0.16 * w]], 0.9), rgba('#2a1448', 0.62 * a));
}
function pageHangs(ctx, t, s, o = {}) {
  const q = Q08(), V = pageEye(t), open = seg(t, q.r - 0.04, q.only + 0.2), im = L.pagePlate(1.7, { all: true });
  pageTable(ctx, V, t);
  if (o.noPage) return foot(ctx, 0.45);
  if (open < 1) { netShade(ctx, V, open); L.pageNet(ctx, V, im, open); foot(ctx, 0.45); return; }
  const C = L.hangCam(V), wr = seg(t, q.one + 0.02, q.lineE + 0.5), box = seg(t, q.add + 0.02, q.one - 0.02);
  // the shadow of the paper on the edge of the table
  fill(ctx, rrect(C.X(672), C.Y(L.EDGE), 600 * C.z, 452 * C.z, 2), 'rgba(12,6,36,.5)');
  if (C.Y(L.EDGE) > -40) { L.pageNet(ctx, V, im, 1, { to: 0.44 }); face(ctx, V, [L.pageAt(0, 0), L.pageAt(1, 0), L.pageAt(1, 0.44), L.pageAt(0, 0.44)], 'rgba(74,48,120,.28)', [[[0.5, 0, 0.1], [-0.2, 0, 0.1], '#5b3a78', 0.5]]); }
  clipTo(ctx, rrect(-300, C.Y(L.EDGE) - 1, 2520, 2400, 0), () => L.myPage(ctx, C, { extra: box, extraT: wr }));
  hangLight(ctx, V, t, E.sio(seg(t, q.only - 0.1, q.only + 0.3)));
  line(ctx, [[C.X(660), C.Y(L.EDGE)], [C.X(1260), C.Y(L.EDGE)]], '#fff6d8', 3, { a: 0.9 });
  talkLight(ctx, C, t);
  giantPen(ctx, C, t, box, wr);
  foot(ctx, 0.5);
  K.nameCard(ctx, t, q.google + 0.12, { name: 'Koray Kavukcuoglu', role: 'SENIOR VICE PRESIDENT, GOOGLE DEEPMIND', out: q.clip + 1 }, 110, 690);
}
/** Machines that talk: their light falls on the paper in the shape of speech, with the bars of a voice in it */
function talkLight(ctx, C, t) {
  const q = Q08(), a = E.sio(seg(t, q.machines - 0.25, q.machines + 0.1)) * (1 - E.sio(seg(t, q.talkE + 0.05, q.talkE + 0.5)));
  if (a <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  [[905, 664, 168, 62, 0], [1010, 758, 128, 50, 0.3]].forEach(([x, y, w, h, late], n) => {
    const u = E.sio(seg(t, q.machines - 0.25 + late, q.machines + 0.12 + late)), dx = 20 * (t - q.machines), [cx, cy] = C.p(x - dx, y), W1 = w * C.z * 0.5 * (0.7 + 0.3 * u), H1 = h * C.z * 0.5 * (0.7 + 0.3 * u), side = n ? 1 : -1;
    const shape = join(rrect(cx - W1, cy - H1, 2 * W1, 2 * H1, H1 * 0.8), poly([[cx + side * W1 * 0.45, cy + H1 * 0.7], [cx + side * W1 * 0.95, cy + H1 * 1.55], [cx + side * W1 * 0.86, cy + H1 * 0.3]][side > 0 ? 'reverse' : 'slice']()));
    ctx.save(); ctx.globalAlpha *= a * u;
    fill(ctx, shape, 'rgba(26,120,150,.42)');
    clipTo(ctx, shape, () => speck(ctx, cx - side * W1, cy - H1, cx + side * W1 * 0.6, cy + H1, '#6fe2f8', 0.5));
    for (let i = 0; i < 7; i++) { const b = H1 * (0.12 + 0.62 * Math.abs(Math.sin(t * 8.5 + i * 1.3 + n) * Math.sin(t * 4.1 + i * 0.7))); line(ctx, [[cx + (i - 3) * W1 * 0.24, cy - b], [cx + (i - 3) * W1 * 0.24, cy + b]], '#8deafb', W1 * 0.085, { a: 0.8 }); }
    ctx.restore();
  });
  ctx.restore();
}
/** His hand with a pen as thick as a tree. Painted once, then only moved */
function giantPen(ctx, C, t, box, wr) {
  const q = Q08(), inn = E.outC(seg(t, q.talk - 0.12, q.add - 0.02)), out = E.in(seg(t, q.lineE + 0.52, q.page + 0.3));
  if (t < q.talk - 0.12 || out >= 1) return;
  const S = L.SMALL, x0 = S.x + S.box * 0.5 + 12;
  const tip = t < q.one ? [S.x - 11 + 22 * Math.min(1, box * 2), S.y - 11 + 22 * clamp(box * 2 - 1)] : L.hwTip(S.text, x0, S.y + S.cap * 0.5, S.cap, wr, 0.05);
  const hover = 1 - E.sio(seg(t, q.add - 0.3, q.add)), [x, y] = C.p(...tip), k = 2.5;
  const im = plate('3.09 pen', 1900, 1700, (c) => K.hand(c, 'pinch', 150, 800, k, 0, { close: 1, light: [-1, -0.35], m: HISHAND.m, sl: HISHAND.sl, sleeveLen: 900, item: (g, h) => K.pen(g, h.x, h.y, h.s, -52 * L.RAD, { light: [-1, -0.35] }) }));
  const X = x + 1500 * (1 - inn) + 1500 * out + 60 * hover, Y = y - 70 * hover + 460 * (1 - inn) + 760 * out;
  // its shadow falls to the right and joins the nib at the paper
  ctx.save(); ctx.globalAlpha *= 0.5; const off = 26 + 130 * hover + 400 * (1 - inn) + 300 * out;
  fill(ctx, poly([[X, Y + 70 * hover], [X + 120 + off, Y - 40 + off * 0.3], [X + 640 + off, Y - 330 + off * 0.3], [X + 1400 + off, Y - 160], [X + 1700, Y + 760], [X + 640 + off, Y + 470], [X + 260 + off, Y + 240]]), '#2a1550'); ctx.restore();
  ctx.drawImage(im, X - 150, Y - 800);
}
/** The last heap shrinks into the crumpled paper, then the paper opens. Floor and table are both boards in the same sun */
const heapToPage = { k: 'fn', lead: 0.2, dur: 0.34, fn(ctx, u, before, after, t) {
  countFloor(ctx, t, { no24: u > 0 });
  over(ctx, E.sio(u), (c) => pageHangs(c, t, null, { noPage: u < 1 }));
  if (u <= 0 || u >= 1) return;
  const V = pageEye(t), q = Q08(), ball = L.netBox(V, seg(t, q.r - 0.04, q.only + 0.2)), A = floorEye(t), last = COUNT[24], a = A.p(last.X, 0, last.Z), s0 = 0.25 * 1.55 * 1.12 * a[2], e = E.io(seg(u, 0, 0.62));
  if (u < 0.6) L.towelHeap(ctx, lerp(a[0], ball.x, e), lerp(a[1] + 0.02 * a[2], ball.y1, e), lerp(s0, ball.w * 0.5, e), 24, { glow: 1, live: true });
  else { const open = seg(t, q.r - 0.04, q.only + 0.2); netShade(ctx, V, open); L.pageNet(ctx, V, L.pagePlate(1.7, { all: true }), open); }
} };
shot({ id: '3.08', draw: pageHangs, out: { k: 'cut' } });

// =====================================================================================================================
// 3.11  A tree grows beside you as a child, from the easy things up · 3.12  A second one grows down from the sky and stops
// =====================================================================================================================
const Q11 = times('3.11', (S) => ({
  a: S.T.clip('A3').end, r: S.r('3.11'), mind: S.w('mind'), grow: S.w('grow'), up: S.w('up'), yours: S.w('yours'), did: S.w('did'), easy: S.w('easy'), first: S.w('first'), firstE: S.we('first'),
  r12: S.r('3.12'), growing: S.w('growing', 0, '3.12'), up2: S.w('up', 0, '3.12'), back: S.w('backwards', 0, '3.12'), backE: S.we('backwards', 0, '3.12'), next: S.r('3.13'),
}));
const GROUND = 868;
const LADDER = [['HOLD A SPOON', 0.13, 716], ['GET DRESSED', 0.32, 580], ['COUNT', 0.51, 444], ['READ', 0.7, 306], ['ALGEBRA', 0.89, 170]];
const YOURTREE = { way: [[800, 880], [786, 700], [812, 520], [788, 330], [806, 96]], wide: [44, 13], limbs: LADDER.map(([, at], i) => ({ at, to: [(i % 2 ? -1 : 1) * [206, 214, 186, 176, 150][i], -44], leaves: [[(i % 2 ? -1 : 1) * 66, -34, 72 - i * 4], [(i % 2 ? -1 : 1) * -34, -48, 58 - i * 3]] })) };
const ITSTREE = { way: [[1700, -260], [1712, -90], [1688, 80], [1716, 250], [1700, 470]], wide: [52, 15], limbs: [['ALGEBRA', 0.5], ['READ', 0.69], ['COUNT', 0.87]].map(([, at], i) => ({ at, to: [(i % 2 ? 1 : -1) * [176, 186, 178][i], 34], leaves: [[(i % 2 ? 1 : -1) * 62, 30, 70], [(i % 2 ? 1 : -1) * -34, 40, 58]] })) };
const treeCam = (t) => { const q = Q11(); return cam(along(t, [716, 742, 2.0], [[q.a - 0.3, q.mind - q.a, [730, 726, 1.72], E.sio], [q.mind, q.easy - q.mind + 0.35, [760, 500, 1.02], E.sio], [q.firstE - 0.2, q.growing - q.firstE + 0.5, [1262, 476, 0.86], E.io], [q.up2 + 0.3, 1.9, [1330, 470, 0.93], E.sio]])); };
const grownAt = (t) => { const q = Q11(), keys = [[q.a + 0.3, 0], [q.a + 0.75, 0.044], [q.mind, 0.056], [q.grow - 0.08, 0.075], [q.grow + 0.24, 0.27], [q.yours - 0.12, 0.29], [q.yours + 0.24, 0.47], [q.did - 0.05, 0.49], [q.did + 0.28, 0.66], [q.easy - 0.16, 0.69], [q.easy + 0.22, 0.88], [q.first - 0.1, 0.93], [q.first + 0.3, 1]]; let v = keys[0][1]; for (let i = 1; i < keys.length; i++) v = t < keys[i - 1][0] ? v : lerp(keys[i - 1][1], keys[i][1], E.sio(seg(t, keys[i - 1][0], keys[i][0]))); return v; };
const downAt = (t) => { const q = Q11(); return along(t, 0, [[q.r12 - 0.1, q.growing - q.r12, 0.5, E.sio], [q.growing + 0.02, q.up2 - q.growing + 0.02, 0.72, E.sio], [q.up2 + 0.12, q.back - q.up2 + 0.1, 0.9, E.sio], [q.back + 0.3, 0.3, 1, E.outC]]); };
/** The first light behind the hills: one plate, a little wider than the way of the camera */
const dawnSky = () => plate('3.11 sky', 2700, 1500, (x) => {
  x.fillStyle = grad(x, 0, 0, 0, 1240, [0, '#1d1850'], [0.34, '#4a3a80'], [0.6, '#a5628a'], [0.8, '#ee9d7e'], [1, '#ffd69a']); x.fillRect(0, 0, 2700, 1500);
  speck(x, 1500, 0, 1350, 760, '#171145', 0.7); speck(x, 2700, 700, 900, 900, '#2b2162', 0.82);
  x.fillStyle = gradR(x, 420, 1150, 1100, [0, 'rgba(255,240,190,.95)'], [0.16, 'rgba(255,214,140,.6)'], [0.5, 'rgba(255,170,120,.2)'], [1, 'rgba(255,150,120,0)']); x.fillRect(0, 0, 2700, 1500);
  K.stipple(x, 420, 1150, 900, '#ffe3a4', 0.8, { pow: 1.8 });
  fill(x, circ(420, 1150, 92), '#fff6d0'); K.halo(x, circ(420, 1150, 92), '#ffe2a0', 150, 0.5);
  for (const [cx, cy, w, h] of [[300, 560, 760, 34], [980, 690, 900, 26], [1900, 470, 1000, 40], [640, 830, 620, 18], [2100, 760, 800, 24], [1350, 330, 560, 22]]) {
    const s = blob([[cx - w / 2, cy, 1], [cx - w * 0.2, cy - h * 0.8], [cx + w * 0.1, cy - h * 0.5], [cx + w * 0.26, cy - h], [cx + w / 2, cy, 1], [cx + w * 0.1, cy + h * 0.5]], 0.9);
    fill(x, s, '#6a4688'); clipTo(x, s, () => speck(x, cx - w * 0.3, cy + h * 0.6, cx, cy - h * 0.7, '#ffb98c', 0.95));
  }
});
const HILLS11 = [ // parallax, colour, lit colour, outline
  [0.35, '#6b4a86', '#f1a081', (x) => 742 - 60 * Math.sin(x * 0.0021 + 0.6) - 24 * Math.sin(x * 0.0063)],
  [0.62, '#443271', '#d98478', (x) => 806 - 46 * Math.sin(x * 0.0028 + 2.4) - 14 * Math.sin(x * 0.009)],
  [1, '#241a50', '#c97a70', (x) => GROUND + 16 * Math.sin(x * 0.0024 + 1.1) + 12 * Math.exp(-(((x - 800) / 300) ** 2)) * -1],
];
function hills(ctx, C, o = {}) {
  for (const [p, colour, lit, f] of HILLS11) {
    const z = lerp(1, C.z, p), X = (x) => (x - lerp(960, C.cx, p)) * z + 960, Y = (y) => (y - lerp(540, C.cy, p)) * z + 540;
    const pts = Array.from({ length: 41 }, (_, i) => { const x = lerp(-900, 3400, i / 40); return [X(x), Y(f(x))]; }), sh = poly([...pts, [X(3400), 1500], [X(-900), 1500]]);
    fill(ctx, sh, colour);
    clipTo(ctx, sh, () => { const y = Y(800); speck(ctx, X(-200), y - 60, X(1150), y + 160 * z, lit, p === 1 ? 0.6 : 0.85); speck(ctx, 960, 1130, 960, Y(860), '#120b34', 0.85); });
    if (p < 1 && !o.clear) { ctx.fillStyle = grad(ctx, 0, Y(760), 0, Y(900), [0, 'rgba(255,190,140,0)'], [1, rgba('#d58f8a', 0.34)]); ctx.fillRect(-400, Y(760), 2720, 700); }
  }
}
function trees(ctx, t) {
  const q = Q11(), C = treeCam(t);
  const sz = lerp(1, C.z, 0.3), sx = lerp(960, C.cx, 0.3), sy = lerp(540, C.cy, 0.35); ctx.drawImage(dawnSky(), (-90 - sx) * sz + 960, (-430 - sy) * sz + 540, 2700 * sz, 1500 * sz);
  hills(ctx, C);
  const g = grownAt(t), d = downAt(t);
  // long shadows of trunk and child on the hill, away from the sun
  const base = C.p(800, GROUND - 2), far = g * 620;
  fill(ctx, poly([[base[0] - 16 * C.z, base[1]], [base[0] + 20 * C.z, base[1] + 6 * C.z], ...C.m([[820 + far, GROUND + 60], [830 + far * 0.96, GROUND + 78]])]), rgba('#0e0730', 0.5));
  const kidX = 626, kid = C.p(kidX, GROUND + 6);
  fill(ctx, poly([[kid[0] - 14 * C.z, kid[1] - 2], [kid[0] + 16 * C.z, kid[1] + 3], ...C.m([[kidX + 250, GROUND + 38], [kidX + 236, GROUND + 26]])]), rgba('#0e0730', 0.5));
  if (d > 0) machineTree(ctx, C, t, d);
  const limbs = L.tree(ctx, C, t, { ...YOURTREE, grown: g });
  limbs.forEach((b) => { const [text, , y] = LADDER[b.i], T0 = b.u, sw = 0.09 * Math.sin(t * 2.1 + b.i) * 0.4 + (1 - T0) * 0.5, x = b.end[0] - (b.i % 2 ? -1 : 1) * 20, hot = b.i === 0 ? E.sio(seg(t, q.easy, q.easy + 0.25)) * (1 - 0.6 * E.sio(seg(t, q.firstE + 0.3, q.firstE + 1))) : 0; const [px, py] = C.p(x, lerp(b.end[1], y, E.outQ(T0))); L.sign(ctx, px, py, 62 * C.z * (1 + 0.09 * hot), text, { r: sw, bright: hot, u: E.out(clamp(T0 * 1.6)), ropes: C.p(x, b.end[1] + 4) }); });
  const look = clamp(g * 1.2);
  K.du(ctx, kid[0], kid[1], 150 * C.z, t, { pose: 'up', kid: 1, dir: 1, look: 0.25 + 0.75 * look, light: [-1, -0.25], rim: '#ffe2a4', rimA: 0.9 });
  L.grassFront(ctx, t, 1010 + 90 * (C.z - 1), 60, { high: 130 * (0.7 + 0.3 * C.z), col: '#100829' });
  foot(ctx, 0.42);
}
/** The other tree hangs from the machine in the sky: the difficult things first, and where the easy ones should come it stops */
function machineTree(ctx, C, t, d) {
  const q = Q11(), stop = shake(t, q.back + 0.52, { f: 2.2, d: 3.2, a: 9 }), CC = { ...C, p: (x, y) => C.p(x + stop * (y + 260) / 700, y), m: (pts) => pts.map((v) => { const s = C.p(v[0] + stop * (v[1] + 260) / 700, v[1]); return [...s, ...v.slice(2)]; }) };
  const disc = C.p(1700, -72), on = E.sio(seg(t, q.r12 - 0.2, q.r12 + 0.3));
  wash(ctx, disc[0], disc[1], 900 * C.z, '#2f9fd0', 0.5 * on, { core: 0.3 });
  const spot = C.p(1700, GROUND + 18); wash(ctx, spot[0], spot[1], 430 * C.z, '#2aa5cf', 0.55 * on * clamp(d * 1.3), { sy: 0.16, core: 0.5 });
  const limbs = L.tree(ctx, CC, t, { ...ITSTREE, grown: d, cold: true, light: [0, -1], seed: 90 });
  K.machine(ctx, disc[0], disc[1], 118 * C.z * on, t, { think: 1, on: 1 });
  limbs.forEach((b) => { const text = ['ALGEBRA', 'READ', 'COUNT'][b.i], y = [170, 306, 444][b.i], x = b.end[0] - (b.i % 2 ? 1 : -1) * 16, [px, py] = CC.p(x, lerp(b.end[1], y, E.outQ(b.u))); L.sign(ctx, px, py, 62 * C.z, text, { r: 0.05 * Math.sin(t * 1.9 + b.i) + (1 - b.u) * -0.5, cold: true, u: E.out(clamp(b.u * 1.6)), ropes: CC.p(x, b.end[1] + 4) }); });
}
shot({ id: '3.11', rows: ['3.11', '3.12'], pre: (R, T) => R['3.11'] - T.clip('A3').end, screen: [1112, 812, 30], draw: trees, get out() { return crownToSheet; } });

// =====================================================================================================================
// 3.13 – 3.15  One ride: you make your bed half asleep; under it lie the blankets of everybody before you, down into the mist
// =====================================================================================================================
const Q13 = times('3.13', (S) => ({
  r: S.r('3.13'), bed: S.w('bed'), half: S.w('half'), asleep: S.we('asleep'), phone: S.w('phone'), wedged: S.w('wedged'), shoulder: S.w('shoulder'), shoulderE: S.we('shoulder'),
  r14: S.r('3.14'), nothing: S.w('nothing', 0, '3.14'), practice: S.w('practice', 0, '3.14'), before: S.w('before', 0, '3.14'), born: S.we('born', 0, '3.14'),
  r15: S.r('3.15'), millions: S.w('millions', 0, '3.15'), years: S.w('years', 0, '3.15'), algebra: S.w('algebra', 0, '3.15'), few: S.w('few', 0, '3.15'), thousandE: S.we('thousand', 0, '3.15'), next: S.r('3.16'),
}));
const BED = { y: 0.6, x0: -0.98, x1: 0.98, z1: 1.56 }, SUN13 = [-0.82, 0.4, 0.4];
const bedCam = (t) => { const q = Q13(); return view(viewWay(t, { x: 0.14, y: 1.3, z: -1.0, yaw: -0.02, pitch: 0.16, F: 1640 }, [
  [q.r - 0.2, q.r14 - q.r, { x: -0.1, y: 1.4, z: -0.9, yaw: 0.03, pitch: 0.2 }, E.sio],
  [q.r14 - 0.12, q.nothing - q.r14 + 0.5, { x: -1.5, y: 0.42, z: -1.66, yaw: 0.6, pitch: 0.03, F: 1400 }, E.io], // over the foot of the bed and down
  [q.nothing + 0.36, q.practice - q.nothing - 0.2, { x: -1.56, y: -0.05, z: -1.72, yaw: 0.6, pitch: 0.0 }, E.sio],
  [q.practice - 0.24, q.born - q.practice - 0.35, { x: -1.72, y: -2.75, z: -1.9, yaw: 0.56, pitch: -0.05 }, E.sio], // past everybody before you
  [q.born - 0.85, q.r15 - q.born + 1.25, { x: -7.0, y: -3.05, z: -11.4, yaw: 0.72, pitch: 0.0 }, E.io], // the whole tower
  [q.r15 + 0.3, q.years - q.r15 + 0.2, { x: -6.6, y: -2.95, z: -10.9, yaw: 0.71 }, E.sio],
  [q.years + 0.3, q.algebra - q.years + 0.05, { x: -1.12, y: 0.74, z: -1.72, yaw: 0.33, pitch: 0.07 }, E.io], // up to the thin cloth on top
  [q.algebra + 0.3, q.next - q.algebra, { x: -0.86, y: 0.6, z: -1.5, yaw: 0.26, pitch: 0.06 }, E.sio],
])); };
/** Waves run from your hands to the foot of the bed; every stroke leaves the cloth smoother */
const bump = (d, w) => Math.exp(-((d / w) ** 2));
function sheetAt(t) {
  const q = Q13(), big = sheetAt.big(t), bigZ = lerp(0.55, 0.12, seg(t, q.r - 0.2, q.bed + 0.2)), calm = 1 - 0.72 * E.sio(seg(t, q.bed, q.shoulderE));
  const runs = [[q.bed + 0.1, 1.25, 0.24], [q.asleep + 0.1, 1.2, 0.17], [q.shoulder - 0.5, 1.15, 0.2]].map(([a, d, h]) => { const u = seg(t, a, a + d); return { z: lerp(1.1, -0.16, u), h: u > 0 && u < 1 ? h * Math.sin(Math.PI * Math.min(1, u * 1.25 + 0.05)) ** 0.8 : 0 }; });
  return (x, z) => {
    const slant = 0.2 * x + 0.03 * Math.sin(3.1 * x + 1);
    let y = big * bump(z - bigZ - slant * 0.5, 0.3 + 0.1 * big) * (0.86 + 0.1 * Math.cos(2.3 * x + t * 2) + 0.05 * Math.sin(7 * x - t * 3));
    for (const r of runs) if (r.h > 0.002) y += r.h * bump(z - r.z - slant, 0.12) * (0.86 + 0.14 * Math.cos(4 * x + r.z * 3));
    return y + calm * (0.02 * Math.sin(8.5 * x + 3.2 * z + 1.7 * Math.sin(2.1 * z + 0.8)) + 0.013 * Math.sin(13 * x - 7.5 * z + 2.4 * Math.sin(3 * x)) + 0.02 * bump(x - 0.5 * z + 0.3, 0.07) + 0.018 * bump(x + 0.42 * z - 0.62, 0.06));
  };
}
sheetAt.big = (t) => { const q = Q13(); return 1.3 * (1 - E.sio(seg(t, q.r - 0.2, q.bed + 0.24))); };
const beds = (t) => { const q = Q13(), s = (a, d) => E.sio(seg(t, a, a + d)), out = s(q.bed + 0.05, 0.55) - s(q.asleep - 0.1, 0.5) + s(q.phone, 0.6) - s(q.shoulder - 0.7, 0.45) + s(q.shoulder - 0.15, 0.6), fwd = 0.1 * Math.sin((t - q.r) * 2.4); return [[-0.26 - 0.2 * out, 1.1 - 0.13 * out + fwd], [0.29 + 0.21 * out, 1.08 - 0.15 * out - fwd]]; };
function bedroom(ctx, V, t) {
  const wall = 3.3, q = Q13();
  ctx.fillStyle = '#2c2464'; ctx.fillRect(-80, -80, 2080, 1240);
  face(ctx, V, [[-1.75, -1, wall], [3.4, -1, wall], [3.4, 4, wall], [-1.75, 4, wall]], [[-1.7, 2, wall], [2.6, 2, wall], '#5d4c98', '#443a86', '#241d58'], [[[2.6, 3, wall], [0.4, 1.6, wall], '#1a1548', 0.9], [[0, 0.3, wall], [0, 1.2, wall], '#1a1548', 0.8]]);
  // the light of the window lies slanted on the wall behind you
  const M = (u, v) => [0.1 + 1.55 * u + 0.34 * v, 2.62 - 1.25 * v - 0.16 * u, wall - 0.01], c = V.p(...M(0.4, 0.4)); wash(ctx, c[0], c[1], 760, '#ff9a5c', 0.34);
  for (const [u0, v0, u1, v1] of [[0, 0, 0.47, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.47, 1], [0.53, 0.54, 1, 1]]) face(ctx, V, [M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)], '#eda98c', [[M(u0, v0), M(u1 + 0.3, v1 + 0.2), '#ffe0a6', 0.95]]);
  // the wall with the window itself, on the left
  face(ctx, V, [[-1.75, -1, 0.2], [-1.75, 4, 0.2], [-1.75, 4, wall], [-1.75, -1, wall]], '#2f2768', [[[-1.75, 0.4, 2], [-1.75, 1.4, 2], '#17123f', 0.9]]);
  const w = [[-1.74, 0.95, 1.0], [-1.74, 2.6, 1.0], [-1.74, 2.6, 2.85], [-1.74, 0.95, 2.85]]; face(ctx, V, w, [[-1.74, 2.6, 2], [-1.74, 0.95, 2], '#c97f8e', '#f6ad86', '#ffd59a'], [[[-1.74, 2.6, 2.8], [-1.74, 1.7, 2.6], '#8d5f98', 0.7]]);
  for (const z of [1.95]) face(ctx, V, [[-1.73, 0.95, z - 0.03], [-1.73, 2.6, z - 0.03], [-1.73, 2.6, z + 0.03], [-1.73, 0.95, z + 0.03]], '#6a5a9e'); face(ctx, V, [[-1.73, 1.76, 1.0], [-1.73, 1.82, 1.0], [-1.73, 1.82, 2.85], [-1.73, 1.76, 2.85]], '#6a5a9e');
  // a thin curtain breathes in front of it
  const cu = (z, y) => V.p(-1.66 + 0.05 * Math.sin(z * 7 + t * 1.3) * (2.9 - y) * 0.5, y, z + 0.06 * Math.sin(t * 0.9 + y) * (2.8 - y)); fill(ctx, poly([...Array.from({ length: 9 }, (_, i) => cu(2.5 + i * 0.07, 2.9)), ...Array.from({ length: 9 }, (_, i) => cu(3.06 - i * 0.07, 0.75))].map((v) => v.slice(0, 2))), 'rgba(232,170,160,.7)');
  const l = V.p(-1.9, 1.8, 1.6); wash(ctx, l[0], l[1], 900, '#ff8a4c', 0.4);
  void q;
}
/** Early light over the mist: other towers stand far away, everybody has one */
function mistWorld(ctx, V, t) {
  const yh = 540 + Math.tan(V.pitch) * V.F, far = (az, Y, D) => V.p(V.x + D * Math.sin(az), Y, V.z + D * Math.cos(az)), q = Q13();
  ctx.fillStyle = grad(ctx, 0, yh - 900, 0, yh + 60, '#231c5c', [0.42, '#5a448e'], [0.74, '#b0708f'], [0.92, '#ee9f82'], [1, '#ffcf96']); ctx.fillRect(-80, -80, 2080, 1240);
  speck(ctx, 1960, 0, 700, yh - 60, '#1d174f', 0.85);
  const glowX = 960 + Math.tan(-0.62 - V.yaw + 0.35) * V.F; L.grainLight(ctx, Math.max(-160, glowX), yh + 10, 900, '#ffd79a', 0.85, { sy: 0.62 });
  for (const [az, e, w, h] of [[-0.1, 0.2, 760, 30], [0.42, 0.3, 900, 26], [0.95, 0.16, 820, 34], [0.2, 0.1, 560, 16], [1.2, 0.26, 700, 24], [0.7, 0.07, 480, 13]]) { const x = 960 + Math.tan(clamp(az - V.yaw, -1.2, 1.2)) * V.F + t * 4 - 1600, y = yh - e * V.F, b = blob([[x - w / 2, y, 1], [x - w * 0.2, y - h * 0.8], [x + w * 0.12, y - h * 0.5], [x + w * 0.28, y - h], [x + w / 2, y, 1], [x, y + h * 0.4]], 0.9); fill(ctx, b, '#6d4a8c'); clipTo(ctx, b, () => speck(ctx, x - w * 0.4, y + h, x, y - h, '#ffb58c', 0.9)); }
  // land under the mist, from far to near, and the towers of the others
  const land = [[70, -8.5, '#c98a94', '#f3b592', 0.10], [44, -9.6, '#a2708e', '#e39c8a', 0.17], [27, -10.4, '#6f5088', '#c27f88', 0.25]];
  const towers = [[1, [0.36, 1.6], [0.98, 0.7]], [2, [0.62, 2.4], [1.22, 1.2], [0.12, 0.6]]];
  land.forEach(([D, Y, col, lit, r], i) => {
    for (const [at, ...list] of towers) if (at === i) for (const [az, top] of list) { const a = far(az, top - 2.6, D + 3), k = a[2], h = (top + 7) * k, s = rrect(a[0] - 1.05 * k, a[1], 2.1 * k, h, 3); fill(ctx, s, mixc(col, '#4a3a80', 0.35)); clipTo(ctx, s, () => { for (let j = 0; j < 20; j++) line(ctx, [[a[0] - 1.1 * k, a[1] + j * 0.42 * k], [a[0] + 1.1 * k, a[1] + j * 0.42 * k]], rgba(lit, 0.55), 0.05 * k); speck(ctx, a[0] - 1.05 * k, 0, a[0] + 0.3 * k, 0, '#ffc896', 0.9); }); fill(ctx, rrect(a[0] - 1.15 * k, a[1] - 0.3 * k, 2.3 * k, 0.34 * k, 0.1 * k), '#f3c9a8'); }
    const pts = Array.from({ length: 27 }, (_, j) => { const az = lerp(-1.1, 1.75, j / 26), a = V.yaw + clamp(az - V.yaw, -1.15, 1.15); return far(a, Y + 3 * Math.sin(az * 5 + i * 2.1) * r * 6 + 1.6 * Math.sin(az * 11 + i), D).slice(0, 2); });
    const s = poly([...pts, [2200, 1500], [-300, 1500]]); fill(ctx, s, col); const ym = Math.min(...pts.map((p) => p[1])); clipTo(ctx, s, () => { speck(ctx, 0, ym - 10, 300, ym + 300, lit, 0.85); });
    ctx.fillStyle = grad(ctx, 0, ym + 10, 0, ym + 260, 'rgba(236,170,150,0)', [0.55, rgba('#dfa19c', 0.55)], [1, rgba('#c08aa0', 0.7)]); ctx.fillRect(-80, ym + 10, 2080, 1300);
  });
  // drifting veils
  for (let i = 0; i < 5; i++) { const y = far(0.5, -7.4 - i * 0.9, 20 - i * 2.4)[1], x = 960 + ((i * 760 + t * (26 + 9 * i)) % 3600) - 1800 - (V.yaw - 0.5) * 500; wash(ctx, x, y, 900, '#e9b0a0', 0.42, { op: 'source-over', sy: 0.14, core: 0.4 }); }
  void q;
}
const FLAG = () => { const c = ['#e7b796', '#7d5b9c', '#ffe6b6'], one = ['HANDS', 64, 238, 206], two = ['MILLIONS OF YEARS', 628, 232, 132], make = (k, lines) => L.bannerPlate(`hands ${k}`, 1780, 350, c, lines); return [make(0, []), make(1, [one]), make(2, [one, two])]; };
/** One of the cloths streams out into the morning wind and says how long it took */
function handsFlag(ctx, V, t) {
  const q = Q13(), out = E.outC(seg(t, q.r15 - 0.4, q.r15 + 0.34)); if (out <= 0.02) return;
  const [p0, p1, p2] = FLAG(), len = 9.5 * out, H = 1.86, wave = (u) => u * (0.16 * Math.sin(u * 9 - t * 5.2) + 0.05 * Math.sin(u * 21 - t * 7)), dir = [Math.cos(0.5), Math.sin(-0.5)];
  const at = (u, v) => [0.94 + dir[0] * len * u + 0.35 * wave(u + 0.06), -1.5 - v * H * (1 - 0.06 * u) + wave(u) - 0.2 * u, -0.1 + dir[1] * len * u];
  const second = seg(t, q.millions - 0.1, q.years + 0.12), first = seg(t, q.r15 - 0.12, q.r15 + 0.16);
  const im = second > 0 ? [p1, p2] : [p0, p1], w = second > 0 ? 0.34 + 0.66 * second : first * 0.36;
  L.flagCloth(ctx, V, im, at, { n: 84, tone: (u) => 0.8 * Math.cos(u * 9 - t * 5.2 + 0.5) * (0.25 + 0.75 * u) - 0.18, seen: (u) => (u < w ? 1 : 0) });
}
const THINTOP = ['ALGEBRA', 750 - textW('ALGEBRA', { size: 236, font: 'serif' }) / 2, 238, 236];
const THIN = () => { const c = ['#efdccb', '#a48ab8', '#fff6dc']; return [L.bannerPlate('thin 0', 1500, 400, c, []), L.bannerPlate('thin 1', 1500, 400, c, [THINTOP]), L.bannerPlate('thin 2', 1500, 400, c, [THINTOP, ['A FEW THOUSAND', 750 - textW('A FEW THOUSAND', { size: 96, font: 'serif' }) / 2, 348, 96]])]; };
/** The thinnest cloth of all floats down on top */
const thinAt = (t) => { const q = Q13(); return E.outC(seg(t, q.algebra - 0.62, q.algebra + 0.12)); };
function thinCloth(ctx, V, t) {
  const q = Q13(), e = thinAt(t); if (e <= 0) return;
  const up = (1 - e) * 1.5, a = 0.1 * (1 - e) + 0.006, w = (u, v) => a * Math.sin(u * 7 + t * 5 + v * 2), [p0, p1, p2] = THIN(), k = seg(t, q.few - 0.06, q.thousandE - 0.05), g = seg(t, q.algebra - 0.03, q.algebra + 0.3);
  const x = (u) => -0.93 + 1.86 * u; // lying part, then the part that hangs over the edge
  L.flagCloth(ctx, V, [p0], (u, v) => [x(u) + 0.02, 0.625 + up + w(u, v), 0.42 - 0.485 * v], { n: 24, tone: (u) => 0.35 - 0.5 * u });
  L.flagCloth(ctx, V, k > 0 ? [p1, p2] : [p0, p1], (u, v) => [x(u) + 0.03 * (1 - e) * v, 0.625 + up + w(u, 0.5 + v) - v * (0.47 - 0.1 * (1 - e)), -0.075 - 0.02 * v * Math.sin(u * 8 + t * 1.7) - 0.3 * (1 - e) * v], { n: 40, tone: (u) => -0.12 - 0.22 * u + 0.12 * Math.sin(u * 8 + t * 1.7 + 0.8), seen: (u) => (u < (k > 0 ? k * 1.05 : g * 1.05) ? 1 : 0) });
}
function ride(ctx, t, { cloth = true } = {}) {
  const q = Q13(), V = bedCam(t), h = sheetAt(t), hands = beds(t), sun = Math.hypot(...SUN13), S = SUN13.map((v) => v / sun), indoors = t < q.practice, near = V.p(0, BED.y, 0);
  if (indoors) { const rise = seg(t, q.r14 - 0.05, q.r14 + 0.72); if (rise > 0) { mistWorld(ctx, V, t); const y = lerp(1500, -80, E.sio(rise)); if (rise < 1) over(ctx, 0.999, (c) => { bedroom(c, V, t); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = grad(c, 0, y - 420, 0, y, 'rgba(0,0,0,0)', [1, 'rgba(0,0,0,1)']); c.fillRect(-100, y - 420, 2120, 2400); c.restore(); }); } else bedroom(ctx, V, t); } else mistWorld(ctx, V, t);
  const f0 = V.p(0, L.TOWER.foot + 3.4, 0)[1], f1 = V.p(0, L.TOWER.foot + 0.7, 0)[1];
  if (f0 < 1100) over(ctx, 0.999, (c) => { L.tower(c, V, {}); c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = grad(c, 0, f0, 0, f1, 'rgba(0,0,0,0)', [0.55, 'rgba(0,0,0,.6)'], [1, 'rgba(0,0,0,1)']); c.fillRect(-100, f0, 2120, 1500); c.restore(); }); else L.tower(ctx, V, {});
  if (near[1] > -500 && near[1] < 1500) {
    // pillows at your side
    for (const x of [-0.6, 0.64]) { const a = V.p(x, BED.y + 0.02, 1.5), k = a[2]; solid(ctx, blob([[a[0] - 0.36 * k, a[1] - 0.02 * k], [a[0] - 0.33 * k, a[1] - 0.2 * k], [a[0], a[1] - 0.25 * k], [a[0] + 0.33 * k, a[1] - 0.19 * k], [a[0] + 0.36 * k, a[1]], [a[0], a[1] + 0.05 * k]], 0.9), { fill: '#a68cc0', light: [-1, -0.6], lit: '#ffe0b0', litW: 0.1 * k, shade: '#3f3380', shadeW: 0.2 * k }); }
    const pane = (x, z) => { const u = (x + 0.62 * z + 0.34) / 1.05, v = (z - 0.5) / 0.85, e = (a, b, w) => clamp((a - b) / w + 0.5), bar = (w, c) => clamp(Math.abs(w - c) / 0.05 - 0.5); return e(u, 0, 0.05) * e(1, u, 0.05) * e(v, 0, 0.06) * e(1, v, 0.06) * bar(u, 0.5) * bar(v, 0.52); };
    const shades = hands.map(([x, z]) => [x + 0.16, z + 0.03]), free = E.sio(seg(t, q.r14 + 0.3, q.nothing + 0.4)); // outside there is no window: the sun lies on all of it
    const big = t < q.bed + 0.4 ? sheetAt.big(t) : 0, top = (x) => { let m = 0; for (let z = 0; z < 1; z += 0.1) m = Math.max(m, h(x, z)); return m; }, tops = big > 0.02 ? Array.from({ length: 41 }, (_, i) => top(lerp(-1, 1, i / 40))) : null;
    const corner = [V.p(BED.x0, 1.2, 0), V.p(BED.x1, 1.2, BED.z1), V.p(BED.x0, -0.1, -0.04), V.p(BED.x1, -0.1, -0.04), V.p(BED.x0, 0.2, BED.z1)], xs = corner.map((c) => c[0]), ys = corner.map((c) => c[1]), box = t < q.bed + 0.6 ? undefined : [Math.min(...xs) - 60, Math.min(...ys) - 60, Math.max(...xs) + 60, Math.max(...ys) + 60];
    L.lightMap(ctx, L.SHEETS, (g) => L.relief(g, V, { x0: BED.x0, x1: BED.x1, z0: -0.05, z1: BED.z1, floor: BED.y, h, nx: 52, nz: near[2] > 300 ? 74 : 26, hem: { light: (x) => 0.15 + 0.1 * Math.sin(17 * x + 2 * Math.sin(5 * x)) + 0.16 * clamp(-x), drop: (x) => h(x, -0.05) + 0.13 + 0.02 * Math.sin(9 * x) + 1.2 * clamp(big * 3) }, light: (x, z, n, y) => {
      const d = Math.max(0, n[0] * S[0] + n[1] * S[1] + n[2] * S[2]), lit = Math.max(pane(x + y * 0.5, z), 0.7 * free) * (1 - 0.86 * Math.max(...shades.map(([a, b]) => bump((x - a) / 1.7, 0.12) * bump(z - b, 0.09))));
      const rim = tops ? clamp(1 - (tops[Math.round(clamp((x + 1) / 2) * 40)] - y) / 0.3) ** 2 * clamp(big * 2.4) * (z < 1 ? 1 : 0) : 0; // the light shines through the crest of the wave
      return 0.1 + 0.34 * d + lit * (0.16 + 0.62 * d) + 0.62 * rim;
    } }), { box });
    const nod = E.sio(seg(t, q.half, q.asleep + 0.1)) - E.outC(seg(t, q.phone - 0.25, q.phone + 0.02)) + 0.5 * E.sio(seg(t, q.wedged, q.shoulder)) * (1 - E.sio(seg(t, q.shoulder, q.shoulder + 0.4))), lift = E.back(seg(t, q.wedged - 0.15, q.wedged + 0.3), 1.4) * 0.75 + 0.25;
    const edge = Array.from({ length: 21 }, (_, i) => { const x = lerp(BED.x0, BED.x1, i / 20); return V.p(x, BED.y + h(x, BED.z1), BED.z1).slice(0, 2); });
    const crest = t < q.r14 ? Array.from({ length: 41 }, (_, i) => { const x = lerp(-1.05, 1.05, i / 40); let best = null; for (let z = 0; z < 0.86; z += 0.07) { const c = V.p(x, BED.y + h(x, z), z); if (!best || c[1] < best[1]) best = c; } return best.slice(0, 2); }) : null;
    if (V.p(0, 1.2, 1.7)[1] > -300) clipTo(ctx, crest ? poly([[-300, -300], [2220, -300], [2220, crest.at(-1)[1]], ...crest.slice().reverse(), [-300, crest[0][1]]]) : rrect(-300, -300, 2520, 1700, 0), () => L.youMakingBed(ctx, V, t, { at: [0.02, 1.7], hands, bed: BED.y, nod, lift, call: E.sio(seg(t, q.phone - 0.1, q.phone + 0.15)) * (1 - free), sway: 0.03 * Math.sin(t * 2.4), edge }));
  }
  if (cloth) thinCloth(ctx, V, t);
  if (!indoors) handsFlag(ctx, V, t);
  if (t < q.r14 + 0.4) dust(ctx, t, [360, 300, 1180, 800], 26, '#ffe6b8', 0.6 * (1 - seg(t, q.r14, q.r14 + 0.4)), 13);
  foot(ctx, 0.5);
}
shot({ id: '3.13', rows: ['3.13', '3.14', '3.15'], draw: ride, get out() { return clothToFrame; } });

/** 3.12 → 3.13  We fly into the lowest crown of the hanging tree; its dark mass is the sheet that rears up in front of us and falls */
const crownToSheet = { k: 'fn', lead: 0.6, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const e = seg(u, 0, 0.58) ** 1.7, z = Math.exp(e * Math.log(26)), [cx, cy] = [1318, 512], X = lerp(cx, 960, e), Y = lerp(cy, 540, e), dark = E.sio(seg(u, 0.42, 0.57));
  if (u < 0.58) { ctx.save(); ctx.translate(X, Y); ctx.scale(z, z); ctx.translate(-cx, -cy); before(ctx); ctx.restore(); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ground(ctx, '#2b2466'); ctx.restore(); } return; }
  after(ctx); const a = 1 - E.sio(seg(u, 0.58, 0.72)); if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ground(ctx, '#2b2466'); ctx.restore(); }
  void t;
} };

// =====================================================================================================================
// 3.16  What you got good grades for went first · 3.17  what nobody praised you for stays where it is. One room, one camera
// =====================================================================================================================
const Q16 = times('3.16', (S) => ({ r: S.r('3.16'), good: S.w('good'), grades: S.w('grades'), went: S.w('went'), first: S.w('first'), firstE: S.we('first'), r17: S.r('3.17'), nobody: S.w('nobody', 0, '3.17'), praised: S.w('praised', 0, '3.17'), turned: S.w('turned', 0, '3.17'), hard: S.w('hard', 0, '3.17'), onesE: S.we('ones', 0, '3.17'), next: S.r('3.18') }));
const roomCam = (t) => { const q = Q16(); return view(viewWay(t, { x: -1.0, y: 1.75, z: 1.62, yaw: 0, pitch: 0, F: 1500 }, [
  [q.r + 0.12, q.went - q.r - 0.3, { x: 0.02, y: 1.7, z: 0.36 }, E.io], [q.went - 0.2, q.firstE - q.went, { x: 0.1, y: 1.72, z: 0.28 }, E.sio],
  [q.r17 - 0.22, q.praised - q.r17 + 0.1, { x: 0.02, y: 0.185, z: -0.98, yaw: 0.02, pitch: 0.0, F: 1340 }, E.io], [q.praised, q.next - q.praised, { x: 0.1, y: 0.17, z: -0.9, yaw: 0.0 }, E.sio]])); };
const SEEKER = [2.3, 2.5, 2.4];
/** Two long bands of sun on the floor. Each: its corners far (at the window) and near, always in the order [far, far, near, near] along its two edges */
const sunBands = (V) => [[1.36, 1.86], [1.94, 2.42]].map(([a, b]) => { const e = (z) => V.cut([[-2.5, 0.001, z], [3.4, 0.001, z - 1.5], [3.4, 0.001, z - 1.499]]).map((p) => p.slice(0, 2)), one = e(a), two = e(b); return one.length > 1 && two.length > 1 ? [one[0], two[0], two[1], one[1]] : null; }).filter(Boolean);
const sunBand = (ctx, [f0, f1, n1, n0], c = ['#ffd592', '#eda27e', '#a8688c'], a = 1) => { const s = poly([f0, n0, n1, f1]), x0 = lerp(f0[0], n0[0], 0.04), y0 = lerp(f0[1], n0[1], 0.04), x1 = lerp(f0[0], n0[0], 0.84), y1 = lerp(f0[1], n0[1], 0.84); ctx.save(); ctx.globalAlpha *= a; fill(ctx, s, grad(ctx, x0, y0, x1, y1, c[0], [0.5, c[1]], [1, c[2]])); clipTo(ctx, s, () => speck(ctx, x0, y0, x1, y1, '#fff1c0', 0.85)); ctx.restore(); };
/** Something tries, almost succeeds, slips: 0 → 1 → 0 with a little bounce */
const tug = (t, a, d = 0.42) => { const u = seg(t, a, a + d); return u < 1 ? E.out(u) * (1 + 0.05 * Math.sin(t * 40)) : Math.max(0, (1 - E.in(seg(t, a + d, a + d + 0.17)))) + (t > a + d + 0.17 ? 0.1 * Math.max(0, Math.sin((t - a - d - 0.17) * 15)) * Math.exp(-(t - a - d - 0.17) * 9) : 0); };
function childhood(ctx, t) {
  const q = Q16(), V = roomCam(t), off = [q.went - 0.32, q.went + 0.04, q.first + 0.06], lift = off.map((a) => seg(t, a, a + 0.82)), low = E.sio(seg(t, q.r17, q.praised));
  L.childRoom(ctx, V, t, { gone: (i) => (lift[i] > 0 ? 1 : 0), glint: (i) => { const a = q.good - 0.02 + i * 0.13; return Math.sin(Math.PI * seg(t, a, a + 0.62)) ** 0.8; } });
  // the long bands of sun on the floor
  for (const b of sunBands(V)) sunBand(ctx, b);
  // bed at the back, crumpled towel, and in front the shoe
  const t1 = tug(t, q.praised - 0.02, 0.44), t2 = tug(t, q.turned - 0.06, 0.4), t3 = tug(t, q.hard - 0.02, 0.44);
  const b0 = V.p(0.5, 0, 2.55), k = b0[2]; fill(ctx, poly([[b0[0] - 0.02 * k, b0[1] + 0.02 * k], [b0[0] + 3 * k, b0[1] + 0.02 * k], [b0[0] + 3.2 * k, b0[1] + 0.22 * k], [b0[0] + 0.5 * k, b0[1] + 0.2 * k]]), 'rgba(14,8,44,.62)'); L.unmadeBed(ctx, b0[0], b0[1] + 0.03 * k, k, t3);
  const h = V.p(0.33, 0, 0.72), hk = h[2]; fill(ctx, poly([[h[0] - 0.2 * hk, h[1] - 0.01 * hk], [h[0] + 0.2 * hk, h[1] - 0.03 * hk], [h[0] + 0.86 * hk, h[1] + 0.02 * hk], [h[0] + 0.5 * hk, h[1] + 0.09 * hk], [h[0] - 0.1 * hk, h[1] + 0.05 * hk]]), 'rgba(14,8,44,.62)');
  if (h[1] < 1500) { ctx.save(); ctx.translate(h[0], h[1] + 0.02 * hk); ctx.transform(1, 0, -0.1 * t2, 1 + 0.1 * t2, 0, 0); L.towelHeap(ctx, 0, 0, 0.25 * hk, 1, { live: true, high: 0.92 }); ctx.restore(); }
  const s = V.p(-0.2, 0, -0.26), sk = s[2] * 0.27 / 1140; if (s[3] > 0.2 && s[1] < 2900) { ctx.save(); ctx.translate(s[0], s[1] + 10); ctx.scale(sk, sk); ctx.translate(-650, -716); fill(ctx, poly([[90, 712], [1230, 700], [2600, 806], [2100, 868], [240, 760]]), 'rgba(14,8,44,.66)'); ctx.drawImage(L.openShoe(), 0, 0); L.shoeLaces(ctx, t1, t); ctx.restore(); }
  // what stands in front of the lens on the wall: lamp and chair, dark
  if (low < 1) { const g = V.p(-0.6 - 4 * low, 1.36, 1.22), a = g[2]; if (g[3] > 0.12) { ctx.save(); ctx.translate(g[0], g[1]); solid(ctx, blob([[-0.2 * a, 0.02 * a, 0.6], [-0.12 * a, -0.27 * a, 0.7], [0.12 * a, -0.27 * a, 0.7], [0.2 * a, 0.02 * a, 0.6]], 0.4), { fill: '#241b56', light: [-1, -0.3], lit: '#e79a72', litW: 0.02 * a, shade: '#0d0a2c', shadeW: 0.2 * a }); fill(ctx, rrect(-0.018 * a, 0.02 * a, 0.036 * a, 0.5 * a, 0), '#120d38'); ctx.restore(); } const e = V.p(0.66 + 5 * low, 1.33, 1.16), b = e[2]; if (e[3] > 0.12) { ctx.save(); ctx.translate(e[0], e[1]); solid(ctx, (c2, dx = 0, dy = 0) => { rrect(-0.24 * b, -0.06 * b, 0.48 * b, 0.13 * b, 0.05 * b)(c2, dx, dy); rrect(-0.24 * b, -0.06 * b, 0.05 * b, 0.9 * b, 0.02 * b)(c2, dx, dy); rrect(0.19 * b, -0.06 * b, 0.05 * b, 0.9 * b, 0.02 * b)(c2, dx, dy); }, { fill: '#241b56', light: [-1, -0.5], lit: '#c98478', litW: 0.016 * b, shade: '#0d0a2c', shadeW: 0.1 * b }); ctx.restore(); } }
  // the machine and its small light
  const on = E.sio(seg(t, q.grades + 0.1, q.went - 0.1)), D = V.p(...SEEKER), low3 = along(t, D.slice(0, 2), [[q.r17 - 0.1, 0.9, [1560, 210], E.io]]), r = lerp(0.2 * D[2], 74, low), eye = [low3[0], low3[1] + 8 * Math.sin(t * 1.3)];
  if (on > 0) over(ctx, on, (g) => {
    if (t < q.r17 + 0.2) lift.forEach((u, i) => { if (u > 0 && u < 1) { const p = L.liftedFrame(g, V, i, E.io(u), [SEEKER[0] + 0.3, SEEKER[1] + 0.25, SEEKER[2] - 0.2]); wash(g, p[0], p[1], 0.5 * p[2], '#3cc2ec', 0.5 * (1 - u * 0.5)); } });
    const seekW = 1 - E.sio(seg(t, q.r17 - 0.25, q.r17 + 0.1)), f = L.FRAMED[t < off[1] - 0.06 ? 0 : t < off[2] - 0.06 ? 1 : 2], c = V.p(f.x, f.y, 3); if (seekW > 0) over2(g, seekW * 0.62, eye, c, 0.52 * c[2], 0.75);
    if (t > q.r17 + 0.3) { const at = along(t, [s[0] - 0.06 * s[2], s[1] - 0.05 * s[2]], [[q.praised + 0.62, 0.4, [h[0], h[1] - 0.12 * hk], E.sio], [q.turned + 0.5, 0.46, [b0[0] + 0.85 * k, b0[1] - 0.24 * k], E.sio]]), rr = along(t, 210, [[q.praised + 0.62, 0.4, 230], [q.turned + 0.5, 0.46, 190]]), a = E.sio(seg(t, q.nobody - 0.1, q.praised - 0.05)) * (1 - 0.75 * E.sio(seg(t, q.onesE - 0.1, q.onesE + 0.35))) * (1 + 0.1 * Math.sin(t * 37) * (t1 + t2 + t3)); L.feelLight(g, eye, [at[0] + 6 * Math.sin(t * 5), at[1]], rr, { a, sy: 0.7 }); }
    K.machine(g, eye[0], eye[1], r, t, { think: 1, on: 1 });
  });
  dust(ctx, t, [120, 200, 1500, 800], 34, '#ffe6b8', 0.5, 21);
  foot(ctx, 0.5);
}
const over2 = (g, a, from, c, R, sy) => { g.save(); g.globalAlpha *= a; L.feelLight(g, from, c, R, { a: 1, sy }); g.restore(); };
shot({ id: '3.16', rows: ['3.16', '3.17'], draw: childhood, get out() { return bandsToWays; } });
/** 3.15 → 3.16  The thin cloth lifts off, comes towards us until it is all we see, and hangs on the wall again: as a framed certificate */
const clothToFrame = { k: 'fn', lead: 0.5, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const q = Q13(), V = bedCam(t), W = roomCam(t), f = L.FRAMED[0], [, , p2] = THIN(), a = E.io(seg(u, 0, 0.52)), b = E.io(seg(u, 0.52, 1)), flat = { p: (x, y) => [x, y, 1, 1] };
  const paper = (x, y) => { const s = Math.cos(f.r), n = Math.sin(f.r); return W.p(f.x + x * s - y * n, f.y + x * n + y * s, 2.97); };
  // at its nearest both sheets carry the word at the same place and in the same size
  const near = [-330, -354.7, 2250, 1434.7], clothRect = [-546, -17, 2467, 786], wide = 0.5 * (0.7797), high = 0.5 * 0.5399, on = E.sio(seg(u, 0.47, 0.6));
  if (u < 0.6) {
    ride(ctx, t, { cloth: false });
    const at = (uu, v) => { const c = 0.006 * Math.sin(uu * 7 + t * 5 + (0.5 + v) * 2), p = V.p(-0.93 + 1.86 * uu, 0.625 + c - v * 0.47, -0.075 - 0.02 * v * Math.sin(uu * 8 + t * 1.7)), s = 50 * Math.sin(Math.PI * a) * Math.sin(uu * 7 + t * 9 + v); return [lerp(p[0], lerp(clothRect[0], clothRect[2], uu), a), lerp(p[1], lerp(clothRect[1], clothRect[3], v), a) + s, 0]; };
    const tone = (uu) => lerp(-0.12 - 0.22 * uu + 0.12 * Math.sin(uu * 8 + t * 1.7 + 0.8), -0.5 + 0.12 * Math.sin(uu * 7 + t * 9 + 1) * (1 - on), a), more = 0.95 * a;
    if (more > 0.01) L.flagCloth(ctx, flat, [bareCloth()], (uu, v) => at(uu, lerp(-more, 1 + more, v)), { n: 44, tone });
    L.flagCloth(ctx, flat, [p2], at, { n: 44, tone });
  } else after(ctx);
  if (on > 0) { ctx.save(); ctx.globalAlpha *= on; L.flagCloth(ctx, flat, [certSheet()], (uu, v) => { const p = paper(lerp(-wide, wide, uu), lerp(high, -high, v)); return [lerp(lerp(near[0], near[2], uu), p[0], b), lerp(lerp(near[1], near[3], v), p[1], b), 0]; }, { n: 24, tone: () => lerp(-0.5, 0, b) }); ctx.restore(); }
  void q;
} };
const bareCloth = () => plate('3.16 bare cloth', 600, 400, (c) => { c.fillStyle = '#efdccb'; c.fillRect(0, 0, 600, 400); speck(c, 600, 0, 260, 0, '#a48ab8', 0.5); });
/** The sheet of the first certificate without its frame, cut from the framed one so that both lie exactly on each other */
const certSheet = () => plate('3.16 sheet', 816, 566, (c) => c.drawImage(L.certificate('ALGEBRA'), -42, -42));

// =====================================================================================================================
// 3.18  Everybody before you stands behind you, nobody behind the machine · 3.19 – 3.22  its empty way is a long table: here it practises
// =====================================================================================================================
const Q18 = times('3.18', (S) => ({ r: S.r('3.18'), machine: S.w('machine'), no: S.w('no'), anc: S.w('ancestors'), ancE: S.we('ancestors'),
  r19: S.r('3.19'), practice: S.w('practice', 0, '3.19'), itself: S.w('itself', 0, '3.19'), watch: S.w('watch', 0, '3.19'), again19: S.we('practice', 1, '3.19'),
  r20: S.r('3.20'), tries: S.w('tries', 0, '3.20'), proof: S.w('proof', 0, '3.20'), right: S.w('right', 0, '3.20'), away: S.we('away', 0, '3.20'), finds: S.w('finds', 0, '3.20'), proof2: S.w('proof', 1, '3.20'), holds: S.w('holds', 0, '3.20'), holdsE: S.we('holds', 0, '3.20'),
  r21: S.r('3.21'), doesnt: S.w("doesn't", 0, '3.21'), tries2: S.w('tries', 0, '3.21'), again: S.w('again', 0, '3.21'), all: S.w('all', 0, '3.21'), night: S.we('night', 0, '3.21'), sulk: S.w('sulking', 0, '3.21'), sulkE: S.we('sulking', 0, '3.21'),
  r22: S.r('3.22'), try: S.w('try', 0, '3.22'), grade: S.w('grade', 0, '3.22'), costs: S.w('costs', 0, '3.22'), nxt: S.w('next', 0, '3.22'), nothing: S.w('nothing', 0, '3.22'), nothingE: S.we('nothing', 0, '3.22'), next: S.r('3.23') }));
const ax = (z) => L.ITSWAY + L.AWAY[0] * z; // the middle of the table
const PROOF = { n: 23, far: 8.6, near: 2.05, left: 0.8, right: 1.95 };
/** The row: a long bend from the window to us */
const STONES = Array.from({ length: PROOF.n }, (_, i) => { const u = i / (PROOF.n - 1), z = lerp(PROOF.far, PROOF.near, u), s = (v) => 0.4 * Math.sin(v * 5.6 - 1.15) * (0.75 + 0.35 * v), x = ax(z) + s(u), e = 0.01, dx = (s(u + e) - s(u)) - L.AWAY[0] * (PROOF.far - PROOF.near) * e, dz = -(PROOF.far - PROOF.near) * e; return { i, x, z, turn: Math.atan2(-dx, -dz) }; });
const workCam = (t) => { const q = Q18(); return view(roundCam(t, viewWay(t, { x: -0.75, y: 1.02, z: -0.55, yaw: 0.05, pitch: 0.0, F: 1400, cx: 960 }, [
  [q.machine - 0.02, q.no - q.machine + 0.02, { x: 0.35, y: 1.0, z: -0.45, yaw: 0.09 }, E.sio], [q.no - 0.35, q.ancE - q.no + 0.25, { x: 1.5, y: 1.04, z: -0.3, yaw: 0.12 }, E.sio],
  [q.ancE - 0.02, q.practice - q.ancE + 0.1, { x: 2.72, y: 0.56, z: 0.72, yaw: 0.0, pitch: 0.0, F: 1280, cx: 1060 }, E.io], [q.practice, q.again19 - q.practice, { x: 3.1, y: 0.52, z: 0.72, pitch: -0.01, cx: 1280 }, E.sio],
  [q.again19 - 0.1, q.tries - q.again19 + 0.35, { x: 3.86, y: 1.5, z: -0.12, pitch: 0.2, F: 1150, cx: 1440 }, E.io], [q.right - 0.4, q.holdsE - q.right, { x: 3.72, y: 1.42, z: 0.3, pitch: 0.2, cx: 1420 }, E.sio],
  [q.doesnt - 0.2, q.sulkE - q.doesnt, { x: 3.9, y: 1.62, z: -0.1, pitch: 0.215, cx: 1450 }, E.sio], [q.r22 - 0.2, q.grade - q.r22 + 0.25, { x: 2.62, y: 1.2, z: -0.16, yaw: 0.0, pitch: 0.5, F: 1340, cx: 1000 }, E.io], [q.grade, q.next - q.grade, { x: 2.62, y: 1.16, z: -0.1, pitch: 0.51 }, E.sio]]))); };
// every try: [starts, seconds from stone to stone, the stone that is missing (−1: none), when the row stands up again]
const tryList = () => { const q = Q18(); return [
  { at: q.tries + 0.05, dt: 0.054, gap: 17, up: q.doesnt - 0.05 }, { at: q.doesnt + 0.36, dt: 0.026, gap: 10, up: q.tries2 - 0.08 }, { at: q.tries2 + 0.12, dt: 0.024, gap: 14, up: q.again + 0.12 },
  { at: q.again + 0.34, dt: 0.022, gap: 6, up: q.all - 0.06 }, { at: q.all + 0.12, dt: 0.02, gap: 18, up: q.night - 0.02 }, { at: q.night + 0.18, dt: 0.02, gap: 12, up: q.sulk - 0.34 }, { at: q.sulk - 0.12, dt: 0.026, gap: -1, up: 1e9 }]; };
const LEAN = 1.2, FALL = 0.24;
const chainAt = (t) => { const all = tryList(); let k = 0; while (k < all.length - 1 && t >= all[k].up + 0.2) k++; const T = all[k], back = seg(t, T.up, T.up + 0.2); return { ...T, k, back, fall: (i) => { if (T.gap >= 0 && i >= T.gap) return 0; const u = (t - T.at - i * T.dt) / FALL; if (u <= 0) return 0; const last = i === PROOF.n - 1 || i === T.gap - 1, m = last ? 1.5 : LEAN, f = u < 1 ? u ** 2.2 : 1 - (last ? 0.05 * Math.abs(Math.sin((u - 1) * 5)) * Math.exp(-(u - 1) * 2.6) : 0); return m * f * (1 - E.io(back)); } }; };
const setAt = (i) => { const q = Q18(); return q.practice - 0.62 + (q.again19 - q.practice + 0.42) * (i / (PROOF.n - 1)) ** 0.82; };
const day18 = (t) => { const q = Q18(); return along(t, 0, [[q.holdsE + 0.1, q.all - q.holdsE - 0.15, 1, E.sio], [q.night + 0.05, q.sulkE - q.night + 0.1, 2, E.sio]]); };
/** The dark room round the window: it closes like a frame round the view */
function windowWall(ctx, V, m, night) {
  if (m <= 0) return;
  const Z = 10.6, cx = ax(Z), w = lerp(9.5, 4.4, m), top = lerp(9, 3.7, m), sill = lerp(-2, 0.05, m), F = (x, y) => V.p(x, y, Z).slice(0, 2), wall = mixc('#241b56', '#0e1036', night), bar = mixc('#5a4486', '#20265e', night), rim = mixc('#ffc38a', '#8fb4f0', night);
  const [x0, y0] = F(cx - w, top), [x1, y1] = F(cx + w, sill), far = 3000;
  ctx.fillStyle = wall; ctx.fillRect(-far, -far, far + x0, 2 * far); ctx.fillRect(x1, -far, far, 2 * far); ctx.fillRect(x0 - 1, -far, x1 - x0 + 2, far + y0); 
  if (x0 > -80) clipTo(ctx, rrect(-80, -80, x0 + 80, 1240, 0), () => speck(ctx, x0 + 30, 0, x0 - 360, 0, mixc('#d07f86', '#4657ae', night), 0.55 * m)); if (x1 < 2000) clipTo(ctx, rrect(x1, -80, 2000 - x1, 1240, 0), () => speck(ctx, x1 - 30, 0, x1 + 300, 0, mixc('#b56a86', '#3d4ca0', night), 0.5 * m));
  ctx.fillStyle = wall; ctx.fillRect(x0 - 1, y1, x1 - x0 + 2, far);
  const k = V.p(cx, 1, Z)[2]; for (const [a, b, c, d] of [[-w, top, -w + 0.12, sill], [w - 0.12, top, w, sill], [-w, top, w, top - 0.12], [-w - 0.12, sill + 0.12, w + 0.12, sill - 0.04], [-w / 3 - 0.05, top, -w / 3 + 0.05, sill], [w / 3 - 0.05, top, w / 3 + 0.05, sill], [-w, lerp(top, sill, 0.42) + 0.04, w, lerp(top, sill, 0.42) - 0.04]]) { const [px, py] = F(cx + a, b), [qx, qy] = F(cx + c, d); fill(ctx, rrect(px, py, qx - px, qy - py, 0), bar); if (qx - px < 0.3 * k) fill(ctx, rrect(qx - 0.025 * k, py, 0.025 * k, qy - py, 0), rgba(rim, 0.8)); else fill(ctx, rrect(px, py, qx - px, 0.028 * k, 0), rgba(rim, 0.8)); }
}
/** The table top: the way in the meadow has turned into wood. The light of the window lies on it, drawn out long, pane by pane */
function longTable(ctx, V, m, night, t) {
  if (m <= 0) return; const Zn = -1.5, Zf = 9.4, WL = lerp(0.62, PROOF.left, m), WR = lerp(0.62, PROOF.right, E.io(m)), c = (z, s, y = 0) => [ax(z) + s, y, z];
  ctx.save(); ctx.globalAlpha *= m;
  const q = V.cut([c(Zn, -WL), c(Zn, WR), c(Zf, WR), c(Zf, -WL)]); if (q.length > 2) { const a = V.p(...c(Zf, 0)), b = V.p(...c(Math.max(0.4, V.z + 0.5), 0)), s = poly(q.map((p) => p.slice(0, 2))), wood = (z0, z1, s0, s1, col) => { const l = V.cut([c(z0, s0), c(z0, s1), c(z1, s1), c(z1, s0)]); if (l.length > 2) fill(ctx, poly(l.map((p) => p.slice(0, 2))), col); };
    for (const [o, d] of [[-WL, -1], [WR, 1]]) { const edge = V.cut([c(Zn, o), c(Zn, o, -0.1), c(Zf, o, -0.1), c(Zf, o)]); if (edge.length > 2) fill(ctx, poly(edge.map((p) => p.slice(0, 2))), mixc(d < 0 ? '#7a4664' : '#2a1746', '#12123c', night)); }
    fill(ctx, s, grad(ctx, 0, a[1], 0, Math.max(b[1], a[1] + 60), mixc('#d98f72', '#4a5bb0', night), [0.2, mixc('#9a5f74', '#2f3a86', night)], [0.55, mixc('#5f3d6c', '#20265e', night)], [1, mixc('#3d2959', '#141644', night)]));
    clipTo(ctx, s, () => {
      const day1 = 1 - night, far = V.p(...c(Zf, 0)), near = V.p(...c(Math.max(0.9, V.z + 0.9), 0)), y0 = far[1], y1 = Math.max(near[1], y0 + 80), warm = grad(ctx, 0, y0, 0, y1 + 120, rgba(mixc('#ffd08c', '#93a9f4', night), 0.95 * day1 + 0.4 * night), [0.3, rgba(mixc('#f2a276', '#6d80d8', night), 0.8 * day1 + 0.3 * night)], [0.7, rgba(mixc('#c9727a', '#4f60b8', night), 0.62 * day1 + 0.24 * night)], [1, rgba(mixc('#93527e', '#3c4a9c', night), 0.42 * day1 + 0.16 * night)]);
      for (const [o0, o1] of [[-1.8, -0.62], [-0.45, 0.78], [0.95, 2.2]]) for (const [z0, z1] of [[-0.6, 2.04], [2.2, 4.6], [4.86, 9.4]]) { const sh = V.cut([c(z0, o0 + 0.05 * (9.4 - z0)), c(z0, o1 + 0.05 * (9.4 - z0)), c(z1, o1 + 0.05 * (9.4 - z1)), c(z1, o0 + 0.05 * (9.4 - z1))]); if (sh.length > 2) { const one = poly(sh.map((p) => p.slice(0, 2))); fill(ctx, one, warm); clipTo(ctx, one, () => speck(ctx, 0, y0 - 30, 0, y1 + 60, mixc('#ffe2a6', '#b9c8ff', night), night > 0.5 ? 0.3 : 0.75)); } }
      for (let i = 0; i < 9; i++) wood(Zn, Zf, -0.74 + i * 0.32, -0.733 + i * 0.32, 'rgba(18,10,48,.5)');
      speck(ctx, 960, 1200, 960, 760, '#120a34', 0.85);
    });
    wood(Zn, Zf, WR - 0.012, WR, mixc('#ffcf98', '#8fb4f0', night)); wood(Zn, Zf, -WL, -WL + 0.012, mixc('#ffcf98', '#8fb4f0', night)); }
  ctx.restore(); void t;
}
/** You, huge and cut off, and behind you everybody before you, as far as the sun */
function rowBehindYou(c, V, t) {
  L.forebears(c, V, t, { from: 3.05 });
  const [x, y, k] = V.p(...L.wayAt(L.YOURWAY, 1.62)); if (x > -700) { fill(c, poly([[x - 0.2 * k, y], [x + 0.26 * k, y], [x - 0.3 * k, y + 0.9 * k], [x - 1.1 * k, y + 0.9 * k]]), 'rgba(18,10,48,.5)'); K.du(c, x, y, 1.76 * k, t, { pose: 'stand', dir: -1, light: [0.6, -0.75], rim: '#ffe6a8', rimA: 1, look: 0.35 }); }
  L.grassFront(c, t, 1086, 46, { high: 210, col: '#120b38', seed: 40, x0: -300 - (V.x + 0.75) * 700, x1: 3300 - (V.x + 0.75) * 700 });
}
function proofPlace(ctx, t) {
  const q = Q18(), V = workCam(t); if (V.pitch > 0.8) { ground(ctx, '#241a52'); roundPlace(ctx, V, t); return foot(ctx, 0.45); }
  const m = E.io(seg(t, q.ancE + 0.0, q.practice - 0.08)), day = day18(t), night = clamp(1 - Math.abs(day - 1) * 1.35), sun = along(t, 2.7, [[q.r19, q.holdsE - q.r19 + 0.4, 0.2, (v) => v], [q.holdsE + 0.4, 0.9, -3, E.in], [q.night + 0.1, 0.02, -2.5], [q.sulk - 0.5, 1.3, 1.7, E.sio]]);
  const S = L.farSky(ctx, V, day, sun, t);
  L.meadow(ctx, V, t, 1 - 0.999 * night * m, m > 0.9 ? 11 : 1.1);
  if (night > 0 && m > 0) { const hy = V.p(0, 0, 420)[1]; ctx.save(); ctx.globalAlpha *= night; ctx.fillStyle = '#10153f'; ctx.fillRect(-80, hy - 1, 2080, 400); ctx.restore(); }
  if (night < 1 && day < 1) over(ctx, 1 - night, (c) => rowBehindYou(c, V, t));
  windowWall(ctx, V, m, night); if (m > 0.98) tally(ctx, V, t, night);
  if (V.x > 2.9 && t > q.nothing) roundPlace(ctx, V, t); if (m > 0 && V.x < 6.4) longTable(ctx, V, m, night, t); if (V.x > 6.6) return foot(ctx, 0.5);
  // the stones, from far to near; those that lie show their backs like shingles
  const T = chainAt(t), cy = V.y, shadeTo = [0.34, -0.42, -0.62], pose = STONES.map((s) => { const a = setAt(s.i), u = seg(t, a, a + 0.2); return { ...s, on: t > a, drop: (1 - E.inQ(u)) * 0.34 + (u >= 1 ? 0.012 * Math.abs(Math.sin((t - a - 0.2) * 22)) * Math.exp(-(t - a - 0.2) * 12) : 0), fall: t > q.tries ? T.fall(s.i) : 0, gone: t > q.tries - 0.5 && s.i === T.gap }; }), here = pose.filter((p) => p.on && !p.gone), down = here.filter((p) => p.fall > 0.62).reverse(), up = here.filter((p) => p.fall <= 0.62); void cy;
  const flash = T.back > 0 && T.back < 1 ? Math.sin(Math.PI * T.back) : 0, opt = { night, shadeTo: night < 0.6 ? shadeTo : null };
  for (const p of down) L.stone34(ctx, V, p.i, p, { ...opt, glow: flash * 0.4 });
  const board = seg(t, q.again19 + 0.1, q.again19 + 0.55), tick = seg(t, T.k === 6 ? T.at + (PROOF.n - 1) * T.dt + 0.2 : 1e9, T.k === 6 ? T.at + (PROOF.n - 1) * T.dt + 0.55 : 1e9 + 1), miss = T.gap > 0 ? T.at + (T.gap - 1) * T.dt + FALL : 1e9, sad = Math.exp(-Math.max(0, t - miss) * 6) * (t > miss ? 1 : 0);
  const signAt = [ax(1.9) + 1.02, 1.9], drawSign = () => { if (board <= 0) return; ctx.save(); const f = V.p(signAt[0], 0, signAt[1]); ctx.translate(0, (1 - E.back(board)) * -520); L.verdict(ctx, V, ...signAt, t, { tick, lit: tick > 0 ? 0.8 * E.sio(tick) : 0, night, shake: sad }); ctx.restore(); void f; };
  let signDone = false; for (const p of up) { if (!signDone && p.z < signAt[1]) { drawSign(); signDone = true; } L.stone34(ctx, V, p.i, p, { ...opt, glow: t < q.again19 + 0.3 ? 0.55 * (1 - seg(t, setAt(p.i), setAt(p.i) + 0.4)) : flash * 0.4 }); } if (!signDone) drawSign();
  if (T.gap > 0 && t > q.tries) L.missing34(ctx, V, STONES[T.gap], seg(t, miss - 0.05, miss + 0.05) * (1 - T.back) * (0.55 + 0.45 * Math.sin((t - miss) * 13)));
  // the machine: behind it the way is empty; then it sets its own stones
  const place = clamp((t - setAt(0)) / (setAt(PROOF.n - 1) - setAt(0))), idx = clamp(place ** (1 / 0.82)) * (PROOF.n - 1), i0 = Math.floor(idx), a0 = STONES[i0], b0 = STONES[Math.min(PROOF.n - 1, i0 + 1)], home = [L.ITSWAY + 0.42, 1.36, 3.3], over3 = [lerp(a0.x, b0.x, idx - i0), 1.24 + 0.04 * Math.sin(t * 20), lerp(a0.z, b0.z, idx - i0)], wave = T.gap >= 0 || T.k === 6 ? STONES[Math.round(clamp((t - T.at) / T.dt, 0, (T.gap > 0 ? T.gap : PROOF.n) - 1))] : STONES[0], rest = [lerp(ax(5) - 2.0, wave.x, 0.1), 1.72 + 0.03 * Math.sin(t * 1.2), lerp(5, wave.z, 0.1)];
  const g0 = E.io(seg(t, setAt(0) - 0.5, setAt(0) + 0.05)), g1 = E.io(seg(t, setAt(PROOF.n - 1) + 0.05, setAt(PROOF.n - 1) + 0.6)), P3 = home.map((v, i) => lerp(lerp(v, over3[i], g0), rest[i], g1)), D = V.p(...P3), r = 0.4 * D[2] * lerp(lerp(1, 0.42, Math.max(g0, 0)), 0.86, g1);
  if (D[3] > 0.4 && D[1] > -400) { const gl = V.p(P3[0], 0, P3[2]); wash(ctx, gl[0], gl[1], 1.3 * gl[2] * 0.9, '#2fa8d8', (0.4 + 0.3 * night) * (1 - g1), { sy: 0.24, core: 0.4 }); if (place > 0 && place < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const w = 0.24 * D[2]; fill(ctx, poly([[D[0] - r * 0.4, D[1]], [D[0] + r * 0.4, D[1]], [gl[0] + w, gl[1]], [gl[0] - w, gl[1]]]), grad(ctx, 0, D[1], 0, gl[1], 'rgba(90,214,246,.5)', [1, 'rgba(90,214,246,.04)'])); ctx.restore(); } K.machine(ctx, D[0], D[1], r, t, { think: 1, on: 1, k: 1 + 0.05 * flash }); }
  coinAndWords(ctx, V, t);
  void S; foot(ctx, 0.5);
}
/** What every try costs: chalk strokes on the dark wall, five by five. Nobody counts along, there are simply more of them each time one looks */
function tally(ctx, V, t, night) {
  const q = Q18(); if (t < q.right - 0.6) return; const all = tryList(), missAt = (T) => T.at + (T.gap - 1) * T.dt + FALL + 0.12, first = missAt(all[0]), second = missAt(all[1]), third = missAt(all[2]), many = 108, a0 = q.all - 0.1, a1 = q.sulk + 0.1;
  const when = (i) => (i === 0 ? first : i === 1 ? second : i === 2 ? third : i === 3 ? third + 0.3 : a0 + (a1 - a0) * ((i - 4) / (many - 4)) ** 0.62), Z = 10.55, col = mixc('#e6cfe0', '#bcd2ff', night), a = 0.62 + 0.2 * night;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < many; i++) { const u = seg(t, when(i), when(i) + 0.13); if (u <= 0) break; const five = Math.floor(i / 5), k = i % 5, colm = five % 4, row = Math.floor(five / 4), x0 = -8.0 + colm * 1.6 + 0.1 * rn(five), y0 = 3.42 - row * 0.74 + 0.06 * rn(five + 40), h = 0.52, jx = 0.03 * (rn(i * 3) - 0.5), A = k < 4 ? [x0 + k * 0.27 + jx, y0 + 0.05 * (rn(i) - 0.5)] : [x0 - 0.16, y0 - h * 0.78], B = k < 4 ? [x0 + k * 0.27 - 0.03 + jx, y0 - h] : [x0 + 1.0, y0 - h * 0.2], p = V.p(A[0], A[1], Z), r = V.p(lerp(A[0], B[0], u), lerp(A[1], B[1], u), Z); ctx.lineWidth = Math.max(2, 0.062 * p[2]) * (0.85 + 0.3 * rn(i * 7)); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo((p[0] + r[0]) / 2 + 2 * (rn(i * 5) - 0.5) * 3, (p[1] + r[1]) / 2, r[0], r[1]); ctx.stroke(); }
  ctx.restore();
}
/** The tiny coin that falls out of the check: where it is, and how it stands. A breath sets it rolling to the right, off this table and on to the next */
const COIN = { r: 0.055, z: 1.86 };
const coinAt22 = (t) => {
  const q = Q18(), sx = ax(1.9) + 1.02, land = q.grade + 0.02, a = land - 0.4, X0 = ax(COIN.z) + 0.34, u = seg(t, a, land), go0 = q.nothing + 0.2, edge = ax(COIN.z) + PROOF.right, t1 = go0 + Math.sqrt((2 * (edge - X0)) / 7.4), fly = 0.27, t2 = t1 + fly;
  const hop = t > land ? 0.13 * Math.abs(Math.sin((t - land) * 8.5)) * Math.exp(-(t - land) * 4.2) : 0, turn = 0.95 + 13 * Math.exp(-Math.max(0, t - a) * 1.75) - 0.95 * E.io(seg(t, q.nothing - 0.1, go0 + 0.15));
  let X = lerp(sx - 0.02, X0, u), Y = u < 1 ? lerp(0.56, 0, u * u) : hop, lean = 0.05 * Math.sin(t * 9) * Math.exp(-Math.max(0, t - land) * 1.2);
  if (t > go0) X = X0 + 3.7 * Math.min(t - go0, t1 - go0) ** 2;
  if (t > t1) { const f = Math.min(1, (t - t1) / fly); X = edge + 4.9 * fly * f + 7.6 * (fly * f) ** 2; Y = 0.05 * Math.sin(Math.PI * f) - 0.2 * f * f; }
  if (t > t2) { const r = seg(t, t2, t2 + 1.1); X += 0.72 * (1 - (1 - r) ** 2.1); Y = -0.2 + 0.07 * Math.abs(Math.sin((t - t2) * 13)) * Math.exp(-(t - t2) * 7); const d = seg(t, t2 + 0.75, t2 + 1.5); lean = 1.5 * E.in(d) - (d > 0 && d < 1 ? 0.12 * Math.sin(t * 40) * d : 0); }
  return { on: u > 0, X, Y, Z: lerp(1.86, COIN.z, u), turn, roll: -(X - X0) / COIN.r, lean };
};
/** What it is worth stands on the wood, big; a breath, and it is gone */
function coinAndWords(ctx, V, t) {
  const q = Q18(); if (t < q.r22 - 0.1) return;
  const Z0 = 0.9, base = ax(Z0) + 0.5, U = [1, 0, 0], Dn = [0, 0, -1], show = (a) => (i) => E.sio(seg(t, a + i * 0.035, a + i * 0.035 + 0.16));
  L.planeText(ctx, V, 'NEXT TO', [base - 0.05, 0.002, 1.52], U, Dn, 0.18, { font: 'serif', weight: 400, col: '#21134f', track: 0.02, show: show(q.nxt - 0.06) });
  L.planeText(ctx, V, 'NOTHING', [base, 0.002, 1.245], U, Dn, 0.29, { font: 'serif', weight: 400, col: '#21134f', track: 0.02, show: show(q.nothing - 0.06) });
  const c = coinAt22(t); if (c.on) L.coinInSpace(ctx, V, [c.X, c.Y, c.Z], COIN.r, { turn: c.turn, roll: c.roll, lean: c.lean });
  const wind = seg(t, q.nothing - 0.02, q.nothingE + 0.2); if (wind > 0 && wind < 1) for (let i = 0; i < 7; i++) { const w = clamp(wind * 1.5 - i * 0.07), px = lerp(-300, 2500, E.sio(w)), py = 430 + 50 * i + 30 * Math.sin(i * 2.4); if (w > 0 && w < 1) line(ctx, Array.from({ length: 16 }, (_, j) => [px - j * 36, py + 16 * Math.sin(j * 0.5 + i + t * 3)]), '#fff2d8', 6 - (i % 3), { a: 0.6 * Math.sin(Math.PI * w), cap: 'round' }); }
}
shot({ id: '3.18', rows: ['3.18', '3.19', '3.20', '3.21', '3.22', '3.23', '3.24', '3.25'], draw: proofPlace, out: { k: 'cut' } });
/** 3.17 → 3.18  The child's room goes dark, only its two bands of sun stay. They swing round and are the two ways in the meadow; the edge of the floor is the horizon */
const bandsToWays = { k: 'fn', lead: 0.46, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const W = workCam(t), rooms = sunBands(roomCam(t)), way = (x0) => { const z = W.z + 2.15, p = (zz, s) => W.p(...L.wayAt(x0, zz, s)).slice(0, 2); return [p(420, -0.62), p(420, 0.62), p(z, 0.62), p(z, -0.62)]; }, ways = [way(L.ITSWAY), way(L.YOURWAY)], e = E.io(seg(u, 0.12, 0.9)), dark = 0.95 * (u < 0.45 ? E.sio(seg(u, 0, 0.42)) : 1 - E.sio(seg(u, 0.45, 0.9)));
  if (u < 0.45) before(ctx); else after(ctx);
  ctx.save(); ctx.globalAlpha *= dark; ctx.fillStyle = '#1a1346'; ctx.fillRect(-80, -80, 2080, 1240); ctx.restore();
  const floorY = lerp(roomCam(t).p(0, 0, 3)[1], W.p(0, 0, 420)[1], E.io(u)); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; ctx.fillStyle = grad(ctx, 0, floorY, 0, floorY + 420, '#3b2a6e', [1, '#1a1346']); ctx.fillRect(-80, floorY, 2080, 1240 - floorY); ctx.restore(); }
  const on = E.sio(seg(u, 0.06, 0.34)) * (1 - E.sio(seg(u, 0.88, 1))); if (on > 0) rooms.forEach((b, i) => { // the bands turn round the light: directions and lengths are mixed, not the corners
    const w = ways[i], src = (q) => [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2], end = (q) => [(q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2], A = src(b), B = end(b), A2 = src(w), B2 = end(w), a0 = Math.atan2(B[1] - A[1], B[0] - A[0]), a1 = Math.atan2(B2[1] - A2[1], B2[0] - A2[0]), ang = lerp(a0, a1, e), len = lerp(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(B2[0] - A2[0], B2[1] - A2[1]), e), M0 = src([0, 1].map((j) => src(rooms[j] ?? b))), own = 1 - E.sio(seg(u, 0.1, 0.36)), S = [lerp(M0[0], A2[0], e) + (A[0] - M0[0]) * own, lerp(M0[1], A2[1], e) + (A[1] - M0[1]) * own], N = [S[0] + len * Math.cos(ang), S[1] + len * Math.sin(ang)];
    const off = (q, k, o, an) => { const dx = q[k][0] - o[0], dy = q[k][1] - o[1], c = Math.cos(-an), s = Math.sin(-an); return [dx * c - dy * s, dx * s + dy * c]; }, put = (o, p, an) => [o[0] + p[0] * Math.cos(an) - p[1] * Math.sin(an), o[1] + p[0] * Math.sin(an) + p[1] * Math.cos(an)], mixP = (p, q) => [lerp(p[0], q[0], e), lerp(p[1], q[1], e)];
    sunBand(ctx, [0, 1, 2, 3].map((k) => { const far = k < 2; return put(far ? S : N, mixP(off(b, k, far ? A : B, a0), off(w, k, far ? A2 : B2, a1)), ang); }), ['#ffd592', '#eda27e', '#a8688c'].map((c, j) => mixc(c, ['#ffe0a0', '#c98a88', '#6a4880'][j], e)), on);
  });
  if (u > 0.45 && on > 0) over(ctx, 0.999 * E.sio(seg(u, 0.45, 0.56)), (c) => { rowBehindYou(c, W, t); c.globalCompositeOperation = 'source-atop'; c.globalAlpha *= dark; c.fillStyle = '#1a1346'; c.fillRect(-80, -80, 2080, 1240); });
} };

// =====================================================================================================================
// 3.23  The coin rolls on to the next table, there lies a towel as big as a hill · 3.24  From exactly above: an arm, a room, somebody.
// Folded, half a turn, crumpled, half a turn · 3.25  The same light, but now it rains coins until the towel has gone
// All of it stands in the workshop of the proofs, to the right of the long table
// =====================================================================================================================
const Q23 = times('3.23', (S) => ({ r: S.r('3.23'), practice: S.w('practice', 0, '3.23'), towels: S.w('towels', 0, '3.23'), too: S.w('too', 0, '3.23'), tooE: S.we('too', 0, '3.23'),
  r24: S.r('3.24'), robot: S.w('robot', 0, '3.24'), room: S.w('room', 0, '3.24'), some: S.w('somebody', 0, '3.24'), crumple: S.w('crumple', 0, '3.24'), up: S.w('up', 0, '3.24'), again: S.w('again', 0, '3.24'), every: S.w('every', 0, '3.24'), tryE: S.we('try', 0, '3.24'),
  r25: S.r('3.25'), grade: S.w('grade', 0, '3.25'), costs: S.w('costs', 0, '3.25'), more: S.w('more', 0, '3.25'), towel: S.w('towel', 0, '3.25'), towelE: S.we('towel', 0, '3.25'), next: S.r('3.26') }));
const RT = { c: [7.3, -0.2, 2.5], r: 1.25, off: 0.47, floor: -1.1, room: [4.55, 10.05, 0.9, 4.1] }, LIGHT35 = [0.8, -0.42, -0.1], TOSUN35 = [-0.72, 0.5, 0.42];
/** What happens to the towel: crumpled 1 … 0, folded 0 … 2, the table turned by half turns, which heap it is */
const towelNow = (t) => { const q = Q23(), io = E.io;
  const turn = along(t, 0, [[q.some - 0.14, 0.5, Math.PI, io], [q.up + 0.08, 0.44, 2 * Math.PI, io], [q.every - 0.24, 0.32, 3 * Math.PI, io], [q.tryE - 0.4, 0.32, 4 * Math.PI, io], [q.r25 + 0.2, q.next - q.r25 + 0.4, 4 * Math.PI + 0.6, E.sio]]);
  const c = along(t, 1, [[q.robot + 0.06, 0.3, 0, io], [q.crumple - 0.03, 0.4, 1, E.out], [q.again - 0.24, 0.2, 0, io], [q.every + 0.08, 0.24, 1, E.out], [q.tryE - 0.12, 0.2, 0, io]]);
  const one = (a, b) => clamp(E.sio(seg(t, a, a + b)) + E.sio(seg(t, a + b + 0.04, a + 2 * b + 0.04)), 0, 2), again = q.again - 0.04, last = q.tryE + 0.1, fold = t < q.up ? one(q.robot + 0.38, 0.4) : t < q.tryE - 0.3 ? one(again, 0.23) : one(last, 0.24), seed = t < q.robot + 0.6 ? 0 : t < q.again + 0.3 ? 1 : 2;
  return { turn, c, fold, seed, folding: t < q.up ? [q.robot + 0.02, q.robot + 1.24] : t < q.tryE - 0.3 ? [again - 0.22, again + 0.52] : [last - 0.22, last + 0.54] }; };
/** The point (u, v) of the towel in space */
const towelPoint = (t) => { const s = towelNow(t), q = Q23(), press = Math.sin(Math.PI * seg(t, q.towels - 0.16, q.towels + 0.5)) ** 1.2 * 0.9 + 0.32 * E.sio(seg(t, q.towels, q.towels + 0.4)), co = Math.cos(s.turn), si = Math.sin(s.turn), breathe = 0.006 * Math.sin(t * 2);
  return (u, v) => { let p; if (s.c <= 0) p = L.foldedAt(u, v, s.fold); else { const h = L.crumpledAt(u, v, s.seed); p = h; if (press > 0 && t < q.robot) { const near = Math.exp(-((h[0] + 0.42) ** 2 + h[2] ** 2) * 5); p = [h[0] + 0.12 * press * near, h[1] * (1 - 0.34 * press * near + breathe), h[2], h[3]]; } if (s.c < 1) { const f = L.foldedAt(u, v, s.fold), k = clamp(s.c * 1.35 - 0.35 * (0.5 + 0.5 * Math.sin(u * 7 + v * 5))); p = [0, 1, 2].map((i) => lerp(f[i], h[i], k)); p[1] += 0.1 * Math.sin(Math.PI * k); p[3] = h[3] * k; } }
    const x = p[0] - RT.off, z = p[2]; return [RT.c[0] + x * co - z * si, RT.c[1] + p[1], RT.c[2] + x * si + z * co, p[3] ?? 0]; }; };
/** The camera follows the coin, looks at the hill, rises in a quarter circle over the table and sinks again beside the coins */
const orbit = (x, d, f, more) => ({ x, y: RT.c[1] + 0.16 * Math.cos(f) + d * Math.sin(f), z: RT.c[2] - d * Math.cos(f), pitch: f, yaw: 0, roll: 0, F: 1340, cx: 960, cy: 540, ...more });
const roundCam = (t, base) => { const q = Q18(), p = Q23(); if (t < q.nothing) return base; const c = coinAt22(t), mix = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : L.viewMix(a, b, u));
  const follow = { x: c.X + 0.1, y: 0.34, z: 0.78, yaw: 0, pitch: 0.16, roll: 0, F: 1340, cx: 960, cy: 540 }, still = seg(t, p.practice, p.r24), up = E.io(seg(t, p.tooE - 0.1, p.robot - 0.1)), s = seg(t, p.robot, p.more), off = E.sio(seg(t, p.r25, p.more)), down = E.io(seg(t, p.towel - 0.1, p.next + 0.02));
  if (t < p.towels + 0.05) { const v = mix(base, follow, E.io(seg(t, q.nothing + 0.16, q.nothingE + 0.24))); return mix(v, orbit(6.92, 1.92, 0.12), E.io(seg(t, p.r + 0.12, p.towels + 0.05))); }
  const f = lerp(lerp(0.12 + 0.05 * still, Math.PI / 2, up), 0.05, down); return orbit(lerp(6.92 + 0.04 * still, RT.c[0] - 0.02 - 0.42 * off, up), lerp(lerp(1.92 - 0.06 * still, 3.8 - 0.32 * s, up), 1.62, down), f, { roll: (-0.035 + 0.06 * s) * up * (1 - down) }); };
/** Floor and round table of the workshop; what stands on it */
function roundPlace(ctx, V, t) {
  const q = Q23(), F = RT.floor, [cx, cy, cz] = RT.c, s = towelNow(t), at = towelPoint(t), wall = (i) => E.back(seg(t, q.room - 0.12 + 0.05 * i, q.room + 0.3 + 0.05 * i)), roomOn = E.sio(seg(t, q.room - 0.05, q.room + 0.35)), dim = E.sio(seg(t, q.towel + 0.1, q.next - 0.1));
  const X0 = -3, X1 = 17; L.face(ctx, V, [[X0, F, -4], [X1, F, -4], [X1, F, 10.6], [X0, F, 10.6]], [[4, F, 9.5], [9.5, F, -1], mixc('#a8688a', '#5a4488', roomOn), mixc('#5b437f', '#3a2c6c', roomOn), '#281c56'], [[[3.6, F, 6], [9, F, 1.5], '#e39a86', 0.5 * (1 - roomOn)], [[11.5, F, 0.4], [6.5, F, 3], '#1a1246', 0.8]]);
  for (let i = 0; i < 27; i++) { const x = X0 + i * 0.74, l = V.cut([[x, F, -4], [x + 0.016, F, -4], [x + 0.016, F, 10.6], [x, F, 10.6]]); if (l.length > 2) fill(ctx, poly(l.map((p) => p.slice(0, 2))), 'rgba(20,12,52,.5)'); }
  const panes = (c, y, a, col, g) => L.floorPanes(c, V, { x: RT.room[0], z0: cz - 0.72, z1: cz + 0.74, y0: y + 0.72, y1: y + 1.72, sun: LIGHT35, n: 2, m: 2, bar: 0.07, floor: y }, col, a, g);
  if (roomOn > 0) panes(ctx, F, 0.8 * roomOn, '#c07a8a');
  L.foldedRoom(ctx, V, RT.room, F, 2.5, wall);
  // the shade of the table on the floor, then the table
  const sh = Array.from({ length: 40 }, (_, i) => L.shadeOf([cx + RT.r * Math.cos(i * TAU / 40), cy, cz + RT.r * Math.sin(i * TAU / 40)], LIGHT35, F)); L.face(ctx, V, sh, 'rgba(14,8,46,.55)');
  L.roundTop(ctx, V, RT.c, RT.r, s.turn, { dim: 0.55 * dim, inside: (c) => panes(c, cy, (0.3 + 0.5 * roomOn) * (1 - dim), '#ffc98c', [[[cx - 1.4, cy, cz + 0.2], [cx + 0.3, cy, cz], '#fff0c0', 0.7]]) });
  const arm = armNow(t, at, s), who = whoNow(t, at, s); if (arm) L.robotArm(ctx, V, arm.base, arm.tip, t, { ...arm, only: 'shade' });
  // the towel, and the coins that bury it
  const heap = coinsAt25(); if (t < q.towelE + 0.3) { L.netShade(ctx, V, at, LIGHT35, cy + 0.001); const small = V.pitch > 1; L.towelNet(ctx, V, at, { sun: TOSUN35, nu: small ? 42 : 56, nv: small ? 28 : 38, dark: 0.4 * dim }); }
  const lone = coinAt22(t); if (t > q.r && t < q.r25 + 1) { const dx = lone.X - cx, dz = lone.Z - cz, co = Math.cos(s.turn), si = Math.sin(s.turn); L.coinInSpace(ctx, V, [cx + dx * co - dz * si, lone.Y, cz + dx * si + dz * co], COIN.r, { turn: lone.turn + s.turn, roll: lone.roll, lean: lone.lean, floor: cy, sun: LIGHT35 }); }
  const eye = discNow(t); if (eye) { const p = V.p(...eye.p), g = V.p(eye.p[0], cy, eye.p[2]); wash(ctx, g[0], g[1], 1.1 * g[2] * 0.62, '#2fa8d8', 0.42, { sy: Math.max(0.2, Math.sin(V.pitch)), core: 0.4 }); K.machine(ctx, p[0], p[1], eye.r * p[2], t, { think: 1, on: 1, k: 1 + 0.06 * eye.push }); }
  if (who) L.personAbove(ctx, V, who.at, who.dir, t, who);
  if (arm) L.robotArm(ctx, V, arm.base, arm.tip, t, { ...arm, only: 'arm' });
  if (t > q.grade - 0.4) L.coinHeap(ctx, V, [cx - RT.off * Math.cos(s.turn), cy, cz - RT.off * Math.sin(s.turn)], t, heap, { turn: s.turn, sun: TOSUN35, dim: 0.75 * dim });
}
/** The moment every single coin lands: one on "grade", a few on "costs", a shower on "more", and at "towel" there is nothing left to see */
let landed25; const coinsAt25 = () => { if (!landed25) { const q = Q23(), n = L.HEAP36.length, key = [[0, q.grade], [1, q.costs - 0.06], [6, q.costs + 0.3], [22, q.more + 0.02], [70, q.more + 0.42], [130, q.towel + 0.02], [n - 1, q.towel + 0.34]]; const all = Array.from({ length: n }, (_, i) => { let j = 0; while (j < key.length - 2 && i > key[j + 1][0]) j++; const [a, ta] = key[j], [b, tb] = key[j + 1]; return lerp(ta, tb, (i - a) / (b - a)) + (i ? 0.05 * (rn(i * 9) - 0.5) : 0); }); landed25 = (i) => all[i]; } return landed25; };
/** The arm: from the left edge to the towel; while it folds, its fingers hold the edge of the cloth */
const armNow = (t, at, s) => { const q = Q23(); if (t < q.robot - 0.5 || t > q.costs + 0.1) return null; const [cx, cy, cz] = RT.c, base = [cx - 2.62, 0.35, cz + 0.62], rest = [cx - 1.28, cy + 0.42, cz + 0.42], away = [cx - 2.5, cy + 0.5, cz + 0.5], [a, b] = s.folding, hold = E.io(seg(t, a - 0.3, a)) * (1 - E.io(seg(t, b, b + 0.2))), e = s.fold < 1 ? at(0.0, 0.52) : at(0.98, 0.0), e2 = s.fold < 1 ? e : e.map((v, i) => lerp(at(0.0, 0.52)[i], v, E.sio(seg(s.fold, 1, 1.12)))), grip = [e2[0] - 0.02, Math.max(e2[1], cy) + 0.05, e2[2]], come = E.out(seg(t, q.robot - 0.42, q.robot + 0.02)), go = E.in(seg(t, q.grade - 0.5, q.costs)), idle = rest.map((v, i) => lerp(lerp(away[i], v, come), away[i], go) + [0.03, 0.02, 0.05][i] * Math.sin(t * 2 + i)), tip = idle.map((v, i) => lerp(v, grip[i], hold));
  return { base: [base[0] - 1.6 * (1 - come) - 1.6 * go, base[1], base[2]], tip, open: 0.55 - 0.42 * hold, plane: cy, side: 1, reach: 1.12, high: 0.66 }; };
/** Somebody: comes in through the door, crumples the towel with both hands as soon as it lies before him, looks on */
const whoNow = (t, at, s) => { const q = Q23(); if (t < q.some - 0.55) return null; const [cx, cy, cz] = RT.c, come = E.io(seg(t, q.some - 0.55, q.some + 0.2)), x = lerp(cx + 3.6, cx + 1.58, come), work = (a, d) => E.io(seg(t, a - 0.3, a)) * (1 - E.io(seg(t, a + d, a + d + 0.22))), w1 = work(q.crumple - 0.02, 0.5), w2 = work(q.every + 0.06, 0.3), w = Math.max(w1, w2), back = E.io(seg(t, q.r25 + 0.1, q.grade)), jig = Math.sin(t * 24) * 0.05 * w, C0 = [cx + RT.off, cy + 0.2, cz], h = [-1, 1].map((k) => { const idle = [x - 0.42 - 0.1 * come, cy + 0.12, cz + k * 0.24 + 0.02 * Math.sin(t * 2 + k)], on = [C0[0] + 0.16 - 0.22 * Math.abs(jig) * 4 + k * jig, C0[1] + 0.12 * Math.sin(t * 19 + k), C0[2] + k * (0.24 - 0.1 * Math.sin(t * 13 + k))]; return idle.map((v, i) => lerp(v, on[i], w)); });
  void s; void at; return { at: [x + 0.34 * back, cz - 0.02], dir: Math.PI + 0.05 * Math.sin(t * 1.3), y0: RT.floor, hands: h.map((p) => [p[0] + 0.3 * back, p[1], p[2]]), lean: 0.35 + 0.65 * w - 0.2 * back, step: come < 1 ? t * 13 : null }; };
/** The machine comes after the coin, pushes at the hill, once more; the hill gives way and stays a heap. Then it makes room for its arm */
const discNow = (t) => { const q = Q23(); if (t < q.r + 0.05 || t > q.robot) return null; const push = Math.sin(Math.PI * seg(t, q.towels - 0.18, q.towels + 0.42)) + 0.5 * Math.sin(Math.PI * seg(t, q.too - 0.12, q.too + 0.26)), come = E.out(seg(t, q.r + 0.05, q.towels - 0.12)), go = E.in(seg(t, q.tooE, q.robot)); return { p: [lerp(5.1, 6.02, come) + 0.17 * push - 1.6 * go, lerp(0.95, 0.12, E.io(come)) + 0.02 * Math.sin(t * 2.2) + 0.4 * go, lerp(2.9, 2.36, come)], r: 0.13, push }; };

// =====================================================================================================================
// 3.26  The slope before sunrise: the price of a grade grows downhill · 3.27  The light comes down it, check by check (the WOW of the station)
// 3.28  One ride: the last bead on top in the sun, your laundry deep in the shade · 3.29  Behind the hill nothing ever appears on the marker
// =====================================================================================================================
const Q26 = times('3.26', (S) => ({
  r: S.r('3.26'), testers: S.w('testers'), rough: S.w('rough'), pattern: S.w('pattern'), page: S.w('page'), filled: S.w('filled'), far: S.w('far'),
  cheap: S.w('cheaper', 0, '3.27'), grade: S.w('grade', 0, '3.27'), sooner: S.w('sooner', 0, '3.27'), check: S.w('checkmark', 0, '3.27'), checkE: S.we('checkmark', 0, '3.27'),
  r28: S.r('3.28'), machines: S.w('machines', 0, '3.28'), take: S.w('take', 0, '3.28'), riemann: S.w('Riemann', 0, '3.28'), hyp: S.w('hypothesis', 0, '3.28'), cant: S.w("can't", 0, '3.28'), trusted: S.w('trusted', 0, '3.28'), laundry: S.w('laundry', 0, '3.28'), laundryE: S.we('laundry', 0, '3.28'), r29: S.r('3.29'),
}));
/** How far down the light has come: nothing before "cheaper", then steadily, and it stops half way */
const edgeAt = (t) => { const q = Q26(); return along(t, 1.16, [[q.filled, q.cheap - q.filled - 0.1, 1.04, E.sio], [q.cheap - 0.1, q.sooner - q.cheap + 0.1, 0.76, (v) => 0.35 * v + 0.65 * v * v], [q.sooner, q.checkE - q.sooner + 0.35, 0.51, (v) => 1 - (1 - v) ** 1.7], [q.checkE + 0.4, 7, 0.4, E.sio]]); };
// [X, height, ticked when the light comes, planted at] : cheap and unticked, dear and early, that is the scatter
const MARKS = [
  [-41, 0.93, 1], [-29, 0.965, 1], [-17, 0.915, 1], [-7.5, 0.96, 0], [-2.8, 0.925, 1], [23, 0.95, 1], [35, 0.92, 1], [47, 0.96, 1],
  [-35, 0.8, 1], [-20.5, 0.83, 0], [-9, 0.79, 1], [2.5, 0.82, 1], [18, 0.79, 1], [30.5, 0.83, 0], [42, 0.8, 1],
  [-27, 0.67, 1], [-13, 0.7, 1], [4.5, 0.665, 0], [21, 0.68, 1], [35, 0.7, 0],
  [-19, 0.55, 0], [-3.5, 0.575, 1], [13.5, 0.55, 0], [27, 0.57, 1],
  [-13, 0.42, 0], [6, 0.44, 0], [20, 0.41, 0], [-6.5, 0.3, 0], [14, 0.29, 2], [1.5, 0.17, 0], [-9.5, 0.16, 0],
].map(([X, u, tick], i) => ({ X, u, tick, i, planted: [4, 9, 13, 16, 21, 23, 25, 27, 29].indexOf(i) }));
const PLANT = () => { const q = Q26(); return [q.testers - 0.15, q.testers + 0.5, q.rough - 0.2, q.rough + 0.2, q.pattern - 0.1, q.pattern + 0.35, q.page - 0.1, q.filled - 0.05, q.far - 0.1]; };
let litTimes;
/** The moment the light reaches a marker */
const litAt = (m) => { litTimes ??= MARKS.map(({ X, u }) => { let [a, b] = [Q26().filled - 1, Q26().r29 + 3]; if (lightAt(X, edgeAt(b)) > u) return 1e9; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (lightAt(X, edgeAt(c)) < u) b = c; else a = c; } return b; }); return litTimes[m.i]; };
const { lightAt, onSlope, slopeY, SLOPE } = L;
/** The sky behind the crest: before sunrise it is only warm low down on the left */
const slopeSky = (ctx, V, t) => {
  const up = E.sio(seg(t, Q26().cheap - 1.6, Q26().check)), [, y] = V.p(0, SLOPE.top, SLOPE.z1), h = 900;
  ctx.fillStyle = grad(ctx, 0, y - h, 0, y + 60, [0, mixc('#17134a', '#4d4396', up)], [0.45, mixc('#3b2f78', '#a978a8', up)], [0.78, mixc('#8c5789', '#f0a78c', up)], [1, mixc('#e5937f', '#ffdf9f', up)]); ctx.fillRect(-60, -60, 2040, Math.max(80, Math.min(1200, y + 420)));
  if (y < -200) return;
  clipTo(ctx, rrect(-60, -60, 2040, Math.max(80, y + 420), 0), () => { speck(ctx, 1980, y - 700, 500, y, mixc('#1d1850', '#6d4c98', up), 0.75); grainLight(ctx, 180, y + 20, 900, '#ffd89a', 0.4 + 0.45 * up, { sy: 0.55 }); });
  // two far ranges behind the hill
  for (const [d, h0, a, col] of [[210, 24, 0, mixc('#6f4c86', '#c98d9c', up)], [150, 19.5, 2.3, mixc('#473578', '#96689a', up)]]) { const pts = Array.from({ length: 33 }, (_, i) => { const X = lerp(-190, 190, i / 32), q = V.p(X, h0 + 5 * Math.sin(X * 0.031 + a) + 2.2 * Math.sin(X * 0.083 + a * 2) + 0.7 * Math.sin(X * 0.21), d); return [q[0], q[1]]; }); const sh = poly([...pts, [2400, y + 500], [-500, y + 500]]); fill(ctx, sh, col); clipTo(ctx, sh, () => speck(ctx, -100, pts[8][1] - 60, 900, pts[8][1] + 160, mixc('#c9808a', '#ffd9a4', up), 0.6)); }
};
const people26 = [[-37, 0.875, 1, 'd3lilac'], [-14.5, 0.915, -1, 'd3clay'], [15, 0.74, 1, 'd3sage'], [25, 0.62, -1, 'd3rose'], [-16.5, 0.38, 1, 'd3lilac'], [9.5, 0.235, -1, 'd3clay']];
function onTheSlope(ctx, V, t) { // all that stands on it, far things first
  const edge = edgeAt(t), P0 = PLANT(), items = [];
  const lit = (X, u) => E.sio(seg(u - lightAt(X, edge), -0.004, 0.012));
  for (const m of MARKS) items.push([m.u, (c) => {
    const pt = m.planted < 0 ? 1 : seg(t, P0[m.planted], P0[m.planted] + 0.34); if (pt <= 0) return;
    const L1 = lit(m.X, m.u), t1 = litAt(m), tick = m.tick === 2 ? 1 : m.tick ? seg(t, t1 + 0.02, t1 + 0.36) : 0, fl = m.tick === 1 && t > t1 ? Math.exp(-(t - t1) * 1.5) * Math.min(1, (t - t1) * 14) : m.tick === 2 ? 0.34 + 0.05 * Math.sin(t * 2) : 0;
    longShade(c, V, m.X, m.u, 0.8, 7, L1); const [X, Y, Z] = onSlope(m.X, m.u, 0.5); L.stand(c, V, X, Z, (g, k) => L.marker(g, k, t, { lit: m.tick === 2 ? Math.max(L1, 0.55) : L1, tick, planted: pt, seed: m.i, size: 1.75, flash: fl }), { y: Y });
  }]);
  // the price: one coin on the crest, whole stacks in the valley
  [[0.955, 1], [0.84, 4], [0.725, 9], [0.6, 18], [0.48, 34], [0.335, 58], [0.2, 90]].map(([u, n]) => [L.pathX(u) + 1.5 + 0.022 * n, u, n]).forEach(([X, u, n]) => items.push([u - 0.001, (c) => { const [x, Y, Z] = onSlope(X, u, 0.75); L.stand(c, V, x, Z, (g, k) => L.coinPile(g, k, n, { lit: lit(X, u), r: 0.56, seed: n, per: 11 }), { y: Y }); }]));
  people26.forEach(([X, u, dir, wear], i) => items.push([u + 0.0005, (c) => {
    const walk = X + dir * 1.15 * (t - 448.5) * (0.6 + 0.25 * (i % 3)), L1 = lit(walk, u), [x, Y, Z] = onSlope(walk, u, 0.55);
    longShade(c, V, walk, u, 0.42, 6, L1);
    L.stand(c, V, x, Z, (g, k) => { line(g, [[dir * 0.1 * k, -1.45 * k], [dir * -0.75 * k, -2.3 * k]], L1 > 0.5 ? '#8a4c5e' : '#171243', 0.09 * k); fill(g, poly(xf([[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], { x: dir * -0.75 * k, y: -2.35 * k, s: 0.95 * k, r: dir * 0.4 })), mixc('#6a5aa2', '#fff1c6', L1)); K.person(g, 0, 0, 1.85 * k, t + i, { wear, hair: ['short', 'bun', 'short', 'long', 'short', 'bun'][i], pose: 'walk', dir, light: [-1, -0.3], rim: L1 > 0.4 ? '#ffe6a8' : '#8d7cc4', rimA: 0.9 }); if (L1 < 0.6) { g.globalAlpha *= 0.5 * (1 - L1); } }, { y: Y });
  }]));
  items.sort((a, b) => b[0] - a[0]).forEach(([, d]) => d(ctx));
}
/** Low sun: everything throws a long shadow to the right, only where the light has come */
function longShade(ctx, V, X, u, w, len, a) { if (a <= 0.05) return; const p = (dx, du) => onSlope(X + dx, u + du, 0.55); ctx.save(); ctx.globalAlpha *= a; L.face(ctx, V, [p(-w / 2, 0), p(w / 2, -0.004), p(len, -0.024), p(len, -0.012)], 'rgba(86,34,86,.55)'); ctx.restore(); }
const VS = { wide: { x: -1.6, y: 12.4, z: -15.5, pitch: -0.02, yaw: 0, F: 1500, cy: 540 }, slid: { x: -0.5, y: 12.75, z: -15.1, pitch: -0.018 } };
/** The ride of 3.28: always 13 m in front of the ground, from u = 0.985 down to the foot */
const rideCam = (u, X, up, pitch) => ({ x: X, y: slopeY(X, Math.max(0, u)) + up, z: lerp(SLOPE.z0, SLOPE.z1, u) - 13, pitch, yaw: 0, F: 1500, cy: 540 });
const TOP28 = rideCam(0.985, 6.4, 3.5, -0.075), LOW28 = rideCam(0.03, 5.2, 2.6, -0.075);
const slopeCam = (t) => {
  const q = Q26(), wide = viewWay(t, VS.wide, [[q.r - 0.8, q.r28 - q.r + 1.6, VS.slid, E.sio]]);
  if (t < q.r28 + 0.1) return view(wide);
  const fly = E.sio(seg(t, q.r28 + 0.1, q.take + 0.12)), down = E.io(seg(t, q.cant - 0.75, q.trusted + 0.05)), drift = seg(t, q.take, q.cant), rest = E.sio(seg(t, q.trusted, q.r29 + 0.6));
  if (fly < 1) return view(L.viewMix(wide, TOP28, fly));
  const u = lerp(0.985, 0.03, down), m = rideCam(u, lerp(6.4 + 0.5 * drift, 5.2 - 0.35 * rest, down), lerp(3.5, 2.6, down), lerp(-0.075, -0.075, down) - 0.05 * Math.sin(Math.PI * down));
  return view({ ...m, z: m.z + 0.5 * drift * (1 - down) + 0.7 * rest });
};
function slopeWide(ctx, t) {
  const q = Q26(), V = slopeCam(t), near = E.sio(seg(t, q.r28 + 0.1, q.r28 + 0.9));
  slopeSky(ctx, V, t); L.slope(ctx, V, edgeAt(t)); onTheSlope(ctx, V, t);
  if (t > q.r28 - 0.6) onTheCrest(ctx, V, t);
  if (t > q.hyp) inTheValley(ctx, V, t);
  if (near < 1) slopeFront(ctx, V, t);
  foot(ctx, 0.45);
}
/** 3.28 above: a person and the machine bring the last bead up to the star */
function onTheCrest(ctx, V, t) {
  const q = Q26(), u0 = 0.985, G = (X, h = 0) => { const [x, y, z] = onSlope(X, u0, 0.4 + h); return V.p(x, y, z); };
  const far = G(6.4); if (far[1] < -900 || far[1] > 1500) return;
  const k = far[2], man = G(9.3), hand0 = G(9.05, 2.25), star = G(10.9, 7.35), disc = G(6.0, 2.75), on = E.sio(seg(t, q.r28 - 0.5, q.r28 + 0.3));
  if (on <= 0) return;
  const lift = E.io(seg(t, q.riemann - 0.42, q.hyp + 0.02)), lit = E.out(seg(t, q.hyp, q.hyp + 0.3)), way = curveOpen([hand0, G(9.2, 3.9), G(9.9, 5.6), star], 12);
  const at = (v) => { const i = Math.min(way.length - 2, Math.floor(v * (way.length - 1))), w = v * (way.length - 1) - i; return [lerp(way[i][0], way[i + 1][0], w), lerp(way[i][1], way[i + 1][1], w)]; };
  ctx.save(); ctx.globalAlpha *= on;
  // the star over the dawn
  const R = (0.16 + 0.1 * lit) * k * (1 + 0.05 * Math.sin(t * 7)), pulse = Math.exp(-Math.max(0, t - q.hyp) * 2.4) * (t > q.hyp ? 1 : 0);
  glow(ctx, star[0], star[1], (0.9 + 1.4 * lit + 1.5 * pulse) * k, '#fff0bd', 0.5 + 0.45 * lit);
  for (const [n, len, w] of [[0, 1, 1], [1, 1, 1], [2, 0.5, 0.7], [3, 0.5, 0.7]]) { const a = (n % 2) * (Math.PI / 2) + (n > 1 ? Math.PI / 4 : 0), l = R * (3 + 3.6 * lit + 5 * pulse) * len, b = R * 0.3 * w; fill(ctx, poly([[star[0] + Math.cos(a) * l, star[1] + Math.sin(a) * l], [star[0] - Math.sin(a) * b, star[1] + Math.cos(a) * b], [star[0] - Math.cos(a) * l, star[1] - Math.sin(a) * l], [star[0] + Math.sin(a) * b, star[1] - Math.cos(a) * b]]), '#fffbe6'); }
  // the string with its beads; one place is still free, just under the star
  line(ctx, way, '#fff3c8', Math.max(1.5, 0.035 * k)); line(ctx, way, '#ffd98a', Math.max(3, 0.1 * k), { a: 0.3 });
  const bead = (x, y, r) => { glow(ctx, x, y, r * 3.4, '#ffe6a0', 0.6); fill(ctx, circ(x, y, r), '#fff8dc'); fill(ctx, circ(x - r * 0.25, y - r * 0.25, r * 0.42), '#ffffff'); };
  for (const v of [0.16, 0.3, 0.41, 0.55, 0.64, 0.78]) { const [x, y] = at(v + 0.004 * Math.sin(t * 2 + v * 20)); bead(x, y, 0.13 * k); }
  // the machine holds the last one in its light and lets it go upwards
  const from = [disc[0] + 1.75 * k, disc[1] + 0.05 * k], goal = at(0.9), b = [lerp(from[0], goal[0], lift), lerp(from[1], goal[1], lift) - Math.sin(Math.PI * lift) * 0.7 * k];
  fill(ctx, poly([[disc[0] + 0.7 * k, disc[1] - 0.4 * k], [b[0], b[1] - 0.26 * k], [b[0], b[1] + 0.26 * k], [disc[0] + 0.7 * k, disc[1] + 0.5 * k]]), rgba('#8ff0ff', 0.34 * (1 - lit)));
  K.machine(ctx, disc[0], disc[1] + 0.06 * k * Math.sin(t * 1.3), 1.2 * k, t, { think: 1 - 0.5 * lit, on: 1 });
  bead(b[0], b[1], 0.17 * k * (1 + 0.5 * pulse));
  const sh = [onSlope(9.1, u0 - 0.003, 0.45), onSlope(9.5, u0 - 0.006, 0.45), onSlope(15.5, u0 - 0.03, 0.55), onSlope(15.5, u0 - 0.02, 0.55)]; L.face(ctx, V, sh, 'rgba(86,34,86,.5)');
  const hx = ((hand0[0] - man[0]) / (1.8 * k)) * 100, hy = ((hand0[1] - man[1]) / (1.8 * k)) * 100;
  K.person(ctx, man[0], man[1], 1.8 * k, t, { wear: 'd3navy', hair: 'short', dir: -1, look: 0.9, light: [-1, -0.3], rim: '#fff0b8', rimA: 1, hand: [-hx, hy], handF: [-hx + 3, hy + 9] });
  ctx.restore();
  nameBoard(ctx, V, 1.75, u0, 'RIEMANN HYPOTHESIS', { lit: 1, w: 5.5, up: E.back(seg(t, q.take - 0.05, q.take + 0.4)), tick: seg(t, q.hyp + 0.02, q.hyp + 0.42), t, flash: Math.exp(-Math.max(0, t - q.hyp - 0.2) * 2) * (t > q.hyp + 0.2 ? 1 : 0) });
}
/** A board on two posts with a box in front of a name: the same on the crest and in the valley */
function nameBoard(ctx, V, X, u, text, { lit = 0, w = 5, h = 1.15, up = 1, tick = 0, t = 0, flash = 0, y = 1.55, inkOn = 1 }) {
  if (up <= 0) return;
  const [x, Y, Z] = onSlope(X, u, 0.4);
  if (lit > 0.5) L.face(ctx, V, [onSlope(X - w / 2, u - 0.003, 0.42), onSlope(X + w / 2, u - 0.006, 0.42), onSlope(X + w / 2 + 6, u - 0.036, 0.5), onSlope(X - w / 2 + 6, u - 0.03, 0.5)], 'rgba(86,34,86,.4)');
  L.stand(ctx, V, x, Z, (c, k) => {
    c.translate(0, (1 - up) * 2.6 * k); if (flash > 0) wash(c, 0, -(y + h / 2) * k, 3.6 * k, '#ffd27a', 0.7 * flash, { sy: 0.5 });
    const m = lit > 0.5 ? { fill: '#fdeabd', lit: '#fffbe6', shade: '#d99c80', ink: '#241a5c', post: '#8a4c5e' } : { fill: '#5d4e9a', lit: '#8f82c8', shade: '#2c2465', ink: '#f3e6ff', post: '#1b1546' };
    for (const s of [-0.36, 0.36]) fill(c, rrect((s * w - 0.07) * k, -(y + 0.2) * k, 0.14 * k, (y + 0.45) * k, 0), m.post);
    const sh = poly([[(-w / 2) * k, -(y + h) * k], [(w / 2) * k, -(y + h * 1.03) * k], [(w / 2 + 0.03) * k, -(y - 0.02) * k], [(-w / 2 - 0.02) * k, -y * k]]);
    solid(c, sh, { fill: m.fill, light: [-1, -0.3], lit: m.lit, litW: 1.2 * k, shade: m.shade, shadeW: 1.6 * k, shadeA: 0.7 });
    const bx = (-w / 2 + 0.68) * k, by = -(y + h / 2) * k, S = 0.62 * k; tickbox(c, bx, by, S, 1, { col: m.ink, w: S * 0.1, seed: 5 }); if (tick > 0) check(c, bx, by, S * 1.12, tick, { col: m.ink });
    if (inkOn > 0) L.lettering(c, text, (-w / 2 + 1.25) * k, by + 0.2 * k, (w - 1.6) * k, 0.4 * k, rgba(m.ink, inkOn));
  }, { y: Y });
}
/** 3.28 below, deep in the shade: the gripper lifts your coat out of the drum, and it comes out the size of a doll's */
function inTheValley(ctx, V, t) {
  const q = Q26(), u0 = 0.03, G = (X, h = 0) => { const [x, y, z] = onSlope(X, u0, 0.35 + h); return V.p(x, y, z); }, m = G(1.6);
  if (m[1] > 1700) return;
  const k = m[2], pull = E.back(seg(t, q.trusted - 0.55, q.trusted + 0.3)), show = E.sio(seg(t, q.trusted + 0.1, q.laundry - 0.05));
  wash(ctx, G(3.4, 1.8)[0], G(3.4, 1.8)[1], 6 * k, '#2b8fc0', 0.42, { core: 0.35 });
  washer(ctx, m[0], m[1], k, t, seg(t, q.cant, q.trusted));
  nameBoard(ctx, V, 9.25, u0 - 0.012, 'YOUR LAUNDRY', { lit: 0, w: 4.3, h: 1.1, y: 1.2, up: E.back(seg(t, q.laundry - 0.3, q.laundry + 0.1)), t });
  const tip = [lerp(G(2.4, 1.5)[0], G(5.0, 3.15)[0], pull) + 0.12 * k * show, lerp(G(2.4, 1.5)[1], G(5.0, 3.15)[1], pull)], sw = 0.3 * Math.sin((t - q.trusted) * 4.6) * Math.exp(-Math.max(0, t - q.trusted) * 0.8) * (t > q.trusted - 0.3 ? 1 : 0) + 0.03 * Math.sin(t * 2.2);
  const top = [tip[0] + 3.4 * k, tip[1] - 7 * k];
  const s = 0.0062 * k; L.gripper(ctx, tip[0], tip[1], s, t, { r: 0.26, arm: top, open: 0.1, think: 0.7, light: [-1, -0.4], m: DARKGRIP, w0: 46, w1: 80 });
  dollCoat(ctx, tip[0], tip[1] - 0.05 * k, k, sw, t);
  L.gripper(ctx, tip[0], tip[1], s, t, { r: 0.26, arm: top, open: 0.1, think: 0.7, light: [-1, -0.4], m: DARKGRIP, only: 'front' });
  // drops of water
  for (let i = 0; i < 5; i++) { const v = ((t * 1.1 + i * 0.2) % 1), a = seg(t, q.trusted, q.trusted + 0.2); if (a > 0) fill(ctx, ell(tip[0] + (0.2 * (i - 2) + 0.06 * Math.sin(i * 9)) * k * 0.7, tip[1] + (1.55 + 2.2 * v * v) * k, 0.028 * k, 0.05 * k), rgba('#a8ecff', 0.9 * a * (1 - v))); }
}
/** A hanger of the usual size, and on it, far too small, your yellow coat. (x, y) = the hook in the fingers, k = pixels in one metre */
function dollCoat(ctx, x, y, k, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r);
  const w = 1.25 * k, C1 = { fill: '#e2a52c', lit: '#ffe07a', shade: '#8a4b4a' }, lit = [-0.6, -0.5];
  line(ctx, curveOpen([[0.0, 0], [0.12 * k, -0.02 * k], [0.13 * k, 0.12 * k], [0, 0.2 * k], [0, 0.36 * k]], 8), '#9fb6e6', 0.045 * k);
  line(ctx, curveOpen([[-w, 0.95 * k], [-w * 0.55, 0.66 * k], [0, 0.36 * k], [w * 0.55, 0.66 * k], [w, 0.95 * k]], 8), '#0f0b34', 0.21 * k, { cap: 'round' });
  line(ctx, curveOpen([[-w, 0.95 * k], [-w * 0.55, 0.66 * k], [0, 0.36 * k], [w * 0.55, 0.66 * k], [w, 0.95 * k]], 8), '#b98a78', 0.14 * k, { cap: 'round' }); line(ctx, [[-w * 0.94, 0.98 * k], [w * 0.94, 0.98 * k]], '#8f6a74', 0.08 * k);
  // the coat: shoulders not half as wide as the hanger
  const c = 0.5 * k, oy = 0.42 * k, P2 = (l) => l.map(([a, b, f]) => [a * c, oy + b * c, ...(f ? [f] : [])]), S = (sh, more = {}) => solid(ctx, sh, { fill: C1.fill, light: lit, lit: C1.lit, litW: 0.2 * c, shade: C1.shade, shadeW: 0.5 * c, ...more });
  for (const d of [-1, 1]) { const f = 0.06 * Math.sin(t * 3 + d); S(blob(P2([[d * 0.42, 0.2], [d * 0.72, 0.42], [d * (1.0 + f), 1.12, 1], [d * (0.76 + f), 1.22, 1], [d * 0.46, 0.72]]), 0.8)); }
  S(blob(P2([[-0.46, 0.16], [0, 0.04], [0.46, 0.16], [0.56, 0.9], [0.74, 1.72, 1], [0, 1.84], [-0.74, 1.72, 1], [-0.56, 0.9]]), 0.85), { inside: () => { line(ctx, P2([[0, 0.1], [0.03, 1.8]]), '#8a4b4a', 0.035 * c); for (const v of [0.45, 0.8, 1.15]) fill(ctx, circ(0.1 * c, oy + v * c, 0.05 * c), '#fff0c0'); } });
  S(blob(P2([[-0.34, 0.12], [-0.4, -0.2], [0, -0.44], [0.4, -0.2], [0.34, 0.12], [0, 0.22]]), 0.95)); fill(ctx, blob(P2([[-0.2, 0.05], [-0.22, -0.14], [0, -0.27], [0.22, -0.14], [0.2, 0.05], [0, 0.12]]), 0.95), '#6b3548');
  ctx.restore();
}
/** A washing machine out in the field, its door open, the drum still turning */
function washer(ctx, x, y, k, t, open) {
  const w = 2.7 * k, h = 2.9 * k, body = rrect(x - w / 2, y - h, w, h, 0.12 * k);
  fill(ctx, ell(x + 0.7 * k, y, 2.3 * k, 0.22 * k), 'rgba(8,4,34,.6)');
  solid(ctx, body, { fill: '#5b5299', light: [1, -0.25], lit: '#bfe9ff', litW: 0.5 * k, litA: 0.7, shade: '#1f1a55', shadeW: 1.5 * k, inside: () => { fill(ctx, rrect(x - w / 2, y - h, w, 0.52 * k, 0), '#453c82'); fill(ctx, rrect(x - 1.1 * k, y - h + 0.13 * k, 0.72 * k, 0.26 * k, 0.04 * k), '#2a2362'); for (const i of [0, 1, 2]) fill(ctx, circ(x + (0.35 + i * 0.32) * k, y - h + 0.26 * k, 0.09 * k), i === 2 ? '#8ff0ff' : '#8a80c4'); } });
  const cx = x + 0.05 * k, cy = y - 1.22 * k, R = 0.92 * k;
  fill(ctx, circ(cx, cy, R * 1.12), '#8f86c9'); fill(ctx, circ(cx, cy, R * 0.94), '#120d38');
  clipTo(ctx, circ(cx, cy, R * 0.94), () => { wash(ctx, cx, cy, R * 1.2, '#2aa5cf', 0.7); for (let i = 0; i < 6; i++) { const a = t * 1.7 + (i / 6) * TAU; line(ctx, [[cx + Math.cos(a) * R * 0.3, cy + Math.sin(a) * R * 0.3], [cx + Math.cos(a) * R * 0.9, cy + Math.sin(a) * R * 0.9]], '#2f6f9f', 0.05 * k, { a: 0.8 }); } for (const [a, r, c] of [[t * 0.9, 0.42, '#7a4a78'], [t * 0.9 + 2, 0.36, '#3b5aa8'], [t * 0.9 + 4, 0.4, '#c79a86']]) solid(ctx, blob([[-1, 0], [-0.4, -0.7], [0.5, -0.6], [1, 0.1], [0.3, 0.7], [-0.6, 0.6]].map(([p, q]) => [cx + Math.cos(a) * R * 0.35 + p * r * R, cy + R * 0.42 + Math.sin(a) * R * 0.12 + q * r * R * 0.8]), 0.95), { fill: c, light: [1, -0.6], lit: '#d9f6ff', litW: 0.1 * R, shade: '#1a1446', shadeW: 0.4 * R }); });
  // the door swung open to the left
  const d = 0.42 + 0.1 * Math.sin(open * 3); ctx.save(); ctx.translate(cx - R * 1.1, cy); ctx.scale(d, 1); fill(ctx, circ(-R * 1.05, 0, R * 1.05), '#7f76bd'); fill(ctx, circ(-R * 1.05, 0, R * 0.78), 'rgba(120,214,240,.5)'); ctx.restore();
}
/** Our side of the valley, close and dark: the signpost and one of the testers with a bundle of markers */
function slopeFront(ctx, V, t) {
  const q = Q26(), y0 = 10.75;
  const ridge = V.cut([[-9, y0 + 0.75, -8.6], [-5, y0 + 0.62, -8.6], [-2.2, y0 + 0.2, -8.6], [0.5, y0 - 0.35, -8.6], [3, y0 - 0.42, -8.6], [5.5, y0 - 0.05, -8.6], [9, y0 + 0.4, -8.6], [9, 0, -8.6], [-9, 0, -8.6]]);
  if (ridge.length < 4) return;
  const g = blob(ridge.map(([x, y], i) => [x, y, i > 5 || i === 0 ? 1 : 0.9]), 0.9);
  L.stand(ctx, V, -3.05, -8.6, (c, k) => signPost(c, k, t), { y: y0 + 0.55 });
  L.stand(ctx, V, 2.35, -8.8, (c, k) => { for (const [i, r] of [0.34, 0.5, 0.66].entries()) { c.save(); c.translate(-0.12 * k, -1.32 * k); c.rotate(r + 0.02 * Math.sin(t * 1.1 + i)); fill(c, rrect(-0.025 * k, -1.35 * k, 0.05 * k, 1.9 * k, 0), '#120d38'); fill(c, rrect(-0.24 * k, -1.8 * k, 0.48 * k, 0.48 * k, 0.02 * k), '#2c2463'); clipTo(c, rrect(-0.24 * k, -1.8 * k, 0.48 * k, 0.48 * k, 0.02 * k), () => speck(c, -0.24 * k, -1.7 * k, 0.1 * k, -1.5 * k, '#a07bb0', 0.8)); c.restore(); } K.standBack(c, 0, 0, 1.75 * k, t, { wear: 'plain', hair: 'short', light: [-1, -0.4], rim: '#ffb98c', rimA: 0.5 + 0.4 * E.sio(seg(t, q.cheap, q.check)) }); }, { y: y0 - 0.1 });
  fill(ctx, g, '#0f0a30'); clipTo(ctx, g, () => speck(ctx, 0, ridge[0]?.[1] ?? 800, 260, 1100, '#4c3a7c', 0.6));
}
function signPost(ctx, k, t) {
  const q = Q26(), a = E.sio(seg(t, q.r + 0.15, q.testers)), b = E.sio(seg(t, q.rough - 0.25, q.rough + 0.15)), wood = { fill: '#3b2c6b', lit: '#d8908a', shade: '#171040' };
  solid(ctx, rrect(-0.075 * k, -3.05 * k, 0.15 * k, 3.6 * k, 4), { fill: '#241a52', light: [-1, -0.1], lit: '#c57f86', litW: 0.05 * k, shade: '#0d0830', shadeW: 0.1 * k });
  const board = (y, w, h, r, draw, cut, on) => { if (on <= 0) return; ctx.save(); ctx.translate(0, y * k); ctx.rotate(r + (1 - on) * 0.3); ctx.globalAlpha *= clamp(on * 3); const W1 = w * k, H1 = h * k, sh = poly(cut ? [[-W1 * 0.42, -H1 / 2], [W1 * 0.5, -H1 / 2], [W1 * 0.5 + H1 * 0.62, 0], [W1 * 0.5, H1 / 2], [-W1 * 0.42, H1 / 2]] : [[-W1 * 0.42, -H1 / 2], [W1 * 0.58, -H1 * 0.47], [W1 * 0.575, H1 / 2], [-W1 * 0.425, H1 * 0.48]]); solid(ctx, sh, { fill: wood.fill, light: [-1, -0.25], lit: wood.lit, litW: 0.16 * W1, litA: 0.8, shade: wood.shade, shadeW: 0.3 * W1, inside: () => { for (const v of [-0.2, 0.18]) line(ctx, [[-W1 * 0.42, v * H1], [W1 * 0.6, (v + 0.03) * H1]], '#1d1450', 0.012 * k, { a: 0.6 }); } }); draw(W1, H1); ctx.restore(); };
  // the arrow points down into the valley
  board(-2.62, 2.5, 0.42, 0.13, (w, h) => { const cap = h * 0.4, tw = K.hwW ? K.hwW('PRICE OF THE GRADE', cap) : 0; L.lettering(ctx, 'PRICE OF THE GRADE', -w * 0.36, cap / 2, w * 0.86, cap, '#ffe9bf'); void tw; }, true, Math.max(0.001, a) > 0.01 ? 1 : 1);
  board(-2.0, 2.62, 0.3, -0.03, (w, h) => type(ctx, 'ROUGH PATTERN · METR, NOVEMBER 2026', -w * 0.385, h * 0.13, { size: h * 0.345, font: 'sans', weight: 600, col: '#f4d6b4', track: 0.03 }), false, b);
}
shot({ id: '3.26', rows: ['3.26', '3.27', '3.28'], draw: slopeWide, get out() { return overTheHill; } });

// ---------- 3.29  Behind the hill, where the sun never comes: a blank marker, and somebody pays and pays ----------
const Q29 = times('3.29', (S) => ({ r: S.r('3.29'), things: S.w('things'), no: S.w('no'), grade: S.w('grade'), any: S.w('any'), price: S.w('price'), priceE: S.we('price'), next: S.r('3.30') }));
const BLANK = { x: 1240, y: 452, r: 158 };
const cam29 = (t) => { const q = Q29(); return cam(along(t, [930, 566, 1.0], [[q.r - 0.4, q.next - q.r - 0.06, [1000, 540, 1.13], E.sio]])); };
const backCrest = (x) => 300 - 118 * Math.exp(-(((x - 420) / 520) ** 2)) + 20 * Math.sin(x * 0.0071) + 9 * Math.sin(x * 0.019 + 1) + 0.05 * x;
function behind(ctx, t, s, { tilt = 0 } = {}) {
  const q = Q29(), C0 = cam29(t), C = tilt ? cam([C0.cx, C0.cy + tilt, C0.z]) : C0, { X, Y, z } = C, sun = [560, 250];
  // the sky over the crest, bright where the sun stands on the other side
  if (Y(520) > -20) {
    ctx.fillStyle = grad(ctx, 0, Y(-260), 0, Y(330), [0, '#2a2262'], [0.45, '#7a5590'], [0.8, '#eea183'], [1, '#ffe2a2']); ctx.fillRect(-60, -60, 2040, Math.max(0, Y(560)) + 60);
    grainLight(ctx, X(sun[0]), Y(sun[1]), 760 * z, '#ffe7ae', 0.8, { sy: 0.8 });
    // rays that pass over our heads and never come down
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 9; i++) { const a = -2.75 + i * 0.29 + 0.045 * Math.sin(t * 0.5 + i * 1.7), w = 0.035 + 0.03 * rn(i + 3), R = 1700; ctx.fillStyle = gradR(ctx, X(sun[0]), Y(sun[1]), R * z, [0, 'rgba(255,214,140,.34)'], [0.5, 'rgba(255,190,130,.12)'], [1, 'rgba(255,180,130,0)']); poly([[X(sun[0]), Y(sun[1])], [X(sun[0] + Math.cos(a - w) * R), Y(sun[1] + Math.sin(a - w) * R)], [X(sun[0] + Math.cos(a + w) * R), Y(sun[1] + Math.sin(a + w) * R)]])(ctx.beginPath() ?? ctx); ctx.fill(); }
    ctx.restore();
  }
  const rim = Array.from({ length: 61 }, (_, i) => { const x = lerp(-500, 2500, i / 60); return [X(x), Y(backCrest(x))]; }), hill = poly([...rim, [X(2500), Y(2600)], [X(-500), Y(2600)]]);
  fill(ctx, hill, '#191247');
  clipTo(ctx, hill, () => {
    ctx.fillStyle = grad(ctx, 0, Y(180), 0, Y(1100), [0, '#3a2a68'], [0.16, '#241b58'], [0.6, '#17113f'], [1, '#0c0828']); ctx.fillRect(-60, -60, 2040, 1200);
    for (const [a, w] of [[0.5, 5], [0.3, 12]]) line(ctx, rim, '#ffcf92', w * z, { a });
    // old furrows nobody works any more
    for (let i = 0; i < 9; i++) { const y0 = 430 + i * i * 9 + i * 34; line(ctx, curveOpen(Array.from({ length: 7 }, (_, j) => { const x = -300 + j * 440; return [X(x), Y(y0 + 24 * Math.sin(x * 0.0021 + i * 0.8) + (x - 900) * 0.03)]; }), 6), i % 2 ? '#0f0a33' : '#2e2462', (3 + i * 1.3) * z, { a: 0.75 }); }
    speck(ctx, X(-200), Y(1000), X(1500), Y(300), '#0b0728', 0.75);
  });
  // the one who pays
  const gy = 806, steps = 26, prog = clamp((t - q.r - 0.25) / (q.priceE - q.r - 0.2)), n = Math.floor(3 + (prog ** 1.7) * 92), beat = (t - q.r) * 3.4, reach = 0.5 - 0.5 * Math.cos(beat * TAU);
  fill(ctx, ell(X(930), Y(gy + 10), 420 * z, 34 * z), 'rgba(6,3,28,.55)');
  // marker: post and blank round board
  const pole = [X(BLANK.x), Y(BLANK.y)];
  solid(ctx, rrect(pole[0] - 13 * z, pole[1], 26 * z, (gy + 24 - BLANK.y) * z, 0), { fill: '#2c2260', light: [-1, -0.2], lit: '#8f6f9a', litW: 9 * z, shade: '#0d0830', shadeW: 14 * z });
  blankBoard(ctx, pole[0], pole[1], BLANK.r * z);
  // the price beside it grows and grows
  heap29(ctx, C, 1010, gy + 14, n, t);
  const px = 742, look = 0.1 + 0.2 * reach;
  K.person(ctx, X(px), Y(gy), 352 * z, t, { wear: 'd3clay', hair: 'short', dir: 1, look, light: [0.2, -1], rim: '#ffcf96', rimA: 0.85, hand: [17 + 19 * reach, -52 - 12 * Math.sin(Math.PI * reach) + 8 * (1 - reach)], handF: [15, -50] });
  if (reach > 0.12 && reach < 0.97) { const k = 3.52 * z; coin29(ctx, X(px) + (19 + 19 * reach) * k, Y(gy) + (-54 - 12 * Math.sin(Math.PI * reach) + 8 * (1 - reach)) * k, 26 * z, 0.5); }
  L.grassFront(ctx, t, Y(1010), 44, { high: 150, col: '#080420', seed: 5 });
  foot(ctx, 0.5);
}
/** The blank round board: the same thing is the face of the clock a moment later */
function blankBoard(ctx, x, y, r, day = 0) {
  fill(ctx, circ(x + r * 0.05, y + r * 0.08, r * 1.02), 'rgba(6,3,28,.5)');
  solid(ctx, circ(x, y, r), { fill: mixc('#4d4390', '#4a5cae', day), light: [-0.5, -1], lit: mixc('#d99a90', '#8f9ee0', day), litW: 0.09 * r, shade: mixc('#1c164c', '#1d2560', day), shadeW: 0.12 * r });
  solid(ctx, circ(x, y, r * 0.87), { fill: mixc('#a99cc9', '#f7efdc', day), light: [-0.6, -1], lit: mixc('#e6cbd2', '#fffaf0', day), litW: 0.5 * r, shade: mixc('#6b5f9e', '#c9b7c6', day), shadeW: 0.9 * r });
}
const coin29 = (ctx, x, y, r, sq = 0.4) => { fill(ctx, ell(x, y + r * 0.16, r, r * sq), '#7a4c4a'); fill(ctx, ell(x, y, r, r * sq), '#d9a25a'); wire(ctx, ell(x, y, r * 0.7, r * sq * 0.7), '#8f5c48', Math.max(1, r * 0.08)); };
/** Coins in rising stacks, laid from the hand outwards */
function heap29(ctx, C, x, y, n, t) {
  const cols = [[0, 0, 12], [62, 6, 17], [-58, 10, 8], [124, 2, 22], [30, 26, 14], [96, 30, 18], [-26, 34, 9], [160, 24, 25]], order = [];
  for (let l = 0; l < 26; l++) cols.forEach(([, , m], c) => { if (l < m) order.push([l + c * 0.8, c, l]); });
  order.sort((a, b) => a[0] - b[0]);
  const here = order.slice(0, n), top = cols.map(() => -1); here.forEach(([, c, l]) => { top[c] = Math.max(top[c], l); });
  cols.map((c, i) => [c, i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[dx, dy], c]) => { for (let l = 0; l <= top[c]; l++) { const jx = (rn(c * 31 + l) - 0.5) * 7, r = 33 * C.z, h = 13.5, px = C.X(x + dx + jx), py = C.Y(y + dy - 34 - l * h); ctx.beginPath(); ctx.ellipse(px, py + h * C.z, r, r * 0.36, 0, 0, Math.PI); ctx.lineTo(px - r, py); ctx.lineTo(px + r, py); ctx.closePath(); ctx.fillStyle = '#5e3c50'; ctx.fill(); ctx.beginPath(); ctx.ellipse(px, py, r, r * 0.36, 0, 0, TAU); ctx.fillStyle = l === top[c] ? '#dcab62' : '#a87a55'; ctx.fill(); if (l === top[c]) wire(ctx, ell(px, py, r * 0.7, r * 0.25), '#8f5c48', 2 * C.z); line(ctx, [[px - r, py + 1], [px - r, py + h * C.z]], '#e9bf86', 2.4 * C.z, { a: 0.8 }); } });
}
/** The camera sinks behind a dark rise, and when it looks up again we are on the other side */
const overTheHill = { k: 'fn', lead: 0.3, dur: 1.15, fn(ctx, u, before, after, t) {
  if (u < 0.5) { const v = E.inQ(u / 0.5); ctx.save(); ctx.translate(0, -170 * v); before(ctx); ctx.restore(); if (v > 0) { const y = 1190 - 1330 * v, pts = Array.from({ length: 13 }, (_, i) => [-60 + i * 170, y + 46 * Math.sin(i * 0.9 + 0.4) + 14 * Math.sin(i * 2.3)]), sh = poly([...curveOpen(pts, 6), [2000, 2600], [-80, 2600]]); fill(ctx, sh, '#0f0a30'); clipTo(ctx, sh, () => { ctx.fillStyle = grad(ctx, 0, y, 0, y + 900, [0, '#1d1550'], [1, '#0c0828']); ctx.fillRect(-60, y - 80, 2040, 2400); }); line(ctx, curveOpen(pts, 6), '#e79a8a', 5, { a: 0.6 * (1 - v) }); } } else { const v = E.outC((u - 0.5) / 0.5); if (v >= 1) after(ctx); else behind(ctx, t, 0, { tilt: 900 * (1 - v) }); }
} };
shot({ id: '3.29', draw: behind, get out() { return blankToClock; } });
/** 3.29 → 3.30  The blank round board stays where it is, and round it the hallway opens: it is the clock you looked at this morning */
const blankToClock = { k: 'fn', lead: 0.44, dur: 1.1, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam29(t), x = C.X(BLANK.x), y = C.Y(BLANK.y), r = 1480 * E.io(u) + 200 * E.outC(seg(u, 0, 0.3)), disc = circ(x, y, r);
  before(ctx); clipTo(ctx, disc, () => after(ctx));
  const a = Math.min(1, u * 6) * (1 - seg(u, 0.6, 0.95)); if (a > 0) { wire(ctx, disc, rgba('#ffd9a0', 0.75 * a), 5); wire(ctx, circ(x, y, r - 14), rgba('#ffb98a', 0.22 * a), 30); }
} };

// =====================================================================================================================
// THE THREE MORNINGS. 3.30 / 3.31 the clock · 3.32 the keys and her · 3.33 her shadow tells · 3.34 the clock · 3.35 her
// =====================================================================================================================
const Q30 = times('3.30', (S) => ({
  r: S.r('3.30'), used: S.w('used'), one: S.w('one'), morning: S.w('morning'), r31: S.r('3.31'), late: S.w('late', 0, '3.31'), lateE: S.we('late', 0, '3.31'),
  r32: S.r('3.32'), keys: S.w('keys', 0, '3.32'), hand: S.w('hand', 0, '3.32'), daughter: S.w('daughter', 0, '3.32'), telling: S.w('telling', 0, '3.32'), something: S.w('something', 0, '3.32'),
  r33: S.r('3.33'), school: S.w('school', 0, '3.33'), going: S.w('going', 0, '3.33'), long: S.w('long', 0, '3.33'), oneE: S.we('one', 0, '3.33'), r34: S.r('3.34'), clock: S.w('clock', 0, '3.34'), r35: S.r('3.35'), her: S.w('her', 0, '3.35'), herE: S.we('her', 0, '3.35'),
  r36: S.r('3.36'), stayed: S.w('stayed', 0, '3.36'), turned: S.w('turned', 0, '3.36'), nothing: S.w('nothing', 0, '3.36'), r37: S.r('3.37'), left: S.w('left', 0, '3.37'), something2: S.w('something', 0, '3.37'), never: S.w('never', 0, '3.37'), hear: S.w('hear', 0, '3.37'), it: S.w('it', 1, '3.37'), r38: S.r('3.38'),
}));
const WIDEHALL = [700, 700, 0.78];
/** One camera for everything from the clock to the stairs: it only ever turns its head */
const hallCam = (t) => {
  const q = Q30(), tale = seg(t, q.r33 + 0.55, q.r34 - 0.1);
  return along(t, [796, 348.6, 1.2335], [
    [q.r - 0.1, q.r31 - q.r + 0.1, [900, 336, 1.36], E.sio], [q.late - 0.06, 0.32, [982, 318, 1.56], E.outC], [q.late + 0.26, 0.5, [986, 318, 1.6], E.sio],
    [q.r32 - 0.22, 0.98, [150, 618, 1.06], E.io], [q.r32 + 0.8, q.r33 - q.r32 - 1.1, [206, 612, 1.13], E.sio],
    [q.r33 - 0.3, 0.95, [1330, 578, 0.9], E.io], [q.r33 + 0.65, q.r34 - q.r33 - 0.72, [2440, 572, 0.92], (v) => 0.35 * v + 0.65 * v * v * (3 - 2 * v)],
    [q.r34 - 0.12, 0.5, [1072, 312, 2.5], E.io], [q.r34 + 0.4, q.r35 - q.r34 - 0.5, [1064, 300, 2.66], E.sio],
    [q.r35 - 0.1, 0.55, [345, 652, 1.46], E.io], [q.r35 + 0.46, q.r36 - q.r35 - 0.6, [322, 640, 1.58], E.sio],
    [q.r36 - 0.12, 0.62, [1290, 772, 1.2], E.io], [q.r36 + 0.55, 0.5, [1282, 768, 1.22], E.sio], [q.stayed + 0.62, q.turned - q.stayed - 0.35, WIDEHALL, E.sio],
  ]);
  void tale;
};
/** A look upwards: the picture leans back a little */
const leaning = (ctx, a, draw) => { if (a <= 0) return draw(ctx); ctx.save(); ctx.translate(960, 540); ctx.transform(1, -0.115 * a, 0.16 * a, 1 - 0.1 * a, 0, 0); ctx.translate(-960, -540); draw(ctx); ctx.restore(); };
/** The second hand jumps, and trembles after the jump */
const secondHand = (t) => { const n = Math.floor(t), f = t - n; return (n + 1 - Math.exp(-f * 16) * Math.cos(f * 60)) / 60; };
const HER = { x: 300, y: 1062, h: 540 };
const lightField = (u) => [[lerp(1130, 950, u), lerp(452, 70, u)], [lerp(1452, 4700, u), lerp(414, 40, u)], [lerp(1518, 4700, u), lerp(788, 846, u)], [lerp(1196, 1040, u), lerp(826, 852, u)]];
function hallMorning(ctx, t) {
  const q = Q30(), [cx, cy, z] = hallCam(t), C = cam([cx, cy, z]), up = E.sio(seg(t, q.r34 - 0.05, q.r34 + 0.34)) * (1 - E.sio(seg(t, q.r35 - 0.1, q.r35 + 0.3)));
  const sun = E.sio(seg(t, q.used - 0.1, q.morning + 0.2)), wide = E.sio(seg(t, q.r33 - 0.05, q.school + 0.1)) * (1 - E.sio(seg(t, q.r34 - 0.1, q.r34 + 0.3)));
  const jump = seg(t, q.late - 0.02, q.late + 0.4), marks = seg(t, q.one - 0.1, q.one + 0.5), onStairs = t > q.r36 + 0.12;
  const dim = 0.85 * E.sio(seg(t, q.keys - 0.75, q.keys - 0.1)) * (1 - E.sio(seg(t, q.daughter - 0.22, q.daughter + 0.34))), keysOn = t > q.r32 - 0.3 && t < q.r33 + 0.8, tell = E.sio(seg(t, q.daughter + 0.3, q.telling)) * (1 - E.sio(seg(t, q.r35 + 0.3, q.r35 + 0.8)));
  const pats = lightField(wide);
  const scene = (c) => {
    leaning(c, up, (g) => {
      L.hallway(g, C, t, { sun, patchAt: pats, cross: 1 - E.sio(clamp(wide * 1.6)), clock: false, door: 0, dust: 26, wall: (w, P4) => { if (wide > 0.02) clipTo(w, poly(P4), () => over(w, t > q.r34 - 0.4 ? 1 - seg(t, q.r34 - 0.1, q.r34 + 0.06) : 1, (g2) => tales(g2, C, t, wide))); else if (sun > 0.9 && t > q.r32 && !onStairs) clipTo(w, poly(P4), () => L.silhouette(w, '#6a5494', (s) => L.daughter(s, C.X(1336), C.Y(858), 372 * z, t, { tell, sheet: 'back' }), 0.7)); else if (onStairs) clipTo(w, poly(P4), () => 0); } });
      L.hallClock(g, C.X(1016), C.Y(268), 134 * z, { h: 8, m: 47 + 24 * E.sio(seg(t, q.r36 + 0.1, q.nothing + 0.3)), hands: jump, marks, second: t > q.late ? secondHand(t) : null, a: 1, u: sun });
      if (!onStairs && t > q.r32 - 0.3) L.daughter(g, C.X(HER.x), C.Y(HER.y), HER.h * z, t, { tell, sheet: 'back', look: 0.5, glint: 0.5 + 0.5 * Math.sin(t * 2.2), hands: wide > 0 ? handsOf(t, wide) : null });
    });
    if (onStairs) stairs36(c, C, t);
  };
  L.blurred(ctx, dim, scene);
  if (keysOn) keysInHand(ctx, t);
  foot(ctx, 0.42);
}
/** While she tells she throws one arm wide behind her, that is where the story comes from */
const handsOf = (t, u) => [[lerp(4, 18 + 5 * Math.sin(t * 5.2), u), lerp(-41, -64 - 11 * Math.sin(t * 5.2), u)], [lerp(-11.5, -31 + 3 * Math.sin(t * 3.4), u), lerp(-43, -80 - 5 * Math.sin(t * 3.4), u)]];
function tales(ctx, C, t, u) {
  const q = Q30(), z = C.z, g = E.back(clamp(u)), x = lerp(1336, 1345, u), h = lerp(372, 770, g), col = '#4d3a7e', hands = handsOf(t, clamp(u * 1.4));
  L.silhouette(ctx, col, (s) => L.daughter(s, C.X(x), C.Y(858), h * z, t, { sheet: null, hands, look: 0.5 }), 0.94);
  const k = h / 100, at = [q.school - 0.1, q.school + 0.52, q.going - 0.12, q.long - 0.1, q.long + 0.42, q.oneE + 0.12];
  L.shadowTale(ctx, C.X(1660), C.Y(846), 2.72 * z, t, (i) => seg(t, at[i], at[i] + 0.5), { colour: col, light: '#ffe2a8', from: [C.X(x - hands[1][0] * k), C.Y(858 + hands[1][1] * k)] });
}
/** The car keys in your hand, huge and close; your sleeve comes from the left, out of the dark */
function keysInHand(ctx, t) {
  const q = Q30(), up = E.back(seg(t, q.keys - 0.5, q.keys + 0.02)), off = E.inQ(seg(t, q.r33 - 0.28, q.r33 + 0.42)), s = 3.05, ring = Math.exp(-Math.max(0, t - q.keys) * 1.5), a = 0.05 * Math.sin(t * 2.1) + 0.34 * ring * Math.sin((t - q.keys) * 11), blur = 0.62 * E.sio(seg(t, q.daughter - 0.2, q.daughter + 0.4));
  const x = 520 - 60 * (1 - up) - 560 * off, y = 196 + 760 * (1 - up) + 330 * off + 5 * Math.sin(t * 1.6);
  L.blurred(ctx, blur, (c) => { L.keys3(c, x, y, s, a, 1); K.hand(c, 'pinch', x + 73, y + 182, s, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [1, -0.45], rim: '#ffe6b0', rimA: 1, sleeveLen: 1300, r: 0.12, flip: -1 }); L.keys3(c, x, y, s, a, 2); });
}
/** 3.36  You stayed: side by side on the stairs, the story is a bubble, and it bursts */
const seated = (t, o) => { const j = K.POSES.sit(t, o), d = o.drop ?? 10; return { ...j, kN: [19.8, -33.6], aN: [20.6, -4 - d], kF: [21.4, -34], aF: [24.2, -4 - d] }; };
function stairs36(ctx, C0, t) {
  const q = Q30(), come = 1 - E.outC(seg(t, q.r36 - 0.02, q.r36 + 0.62)), C = cam([C0.cx - 900 * come, C0.cy - 60 * come, C0.z]), { X, Y, z } = C, look = 0.25 + 0.55 * E.sio(seg(t, q.stayed + 0.2, q.turned + 0.3)) * (1 - 0.7 * E.sio(seg(t, q.nothing + 0.25, q.nothing + 0.7))), laugh = seg(t, q.nothing + 0.06, q.nothing + 0.5), shake1 = 2.2 * Math.sin(t * 24) * Math.sin(Math.PI * laugh);
  L.hallStairs(ctx, C, { part: 'back' });
  // you, one step higher, an arm round her; the keys lie beside you
  const y2 = L.stairAt(2)[1], y1 = L.stairAt(1)[1];
  K.du(ctx, X(1560), Y(y2 + 252) + shake1 * z, 889 * z, t, { pose: (a, o) => seated(a, { ...o, drop: 9.9 }), dir: -1, look: look * 0.8, light: [-1, -0.3], rim: '#fff0c0', rimA: 1, hand: [20, -46], handF: [24, -40] });
  L.kid3(ctx, X(1408), Y(y1 + 190), 670 * z, t, { pose: (a, o) => seated(a, { ...o, drop: 15.2 + 1.6 * Math.sin(t * 4) }), look, hand: [27 + 2 * Math.sin(t * 3), -58 - 4 * Math.sin(t * 3)], handF: [22, -44], light: [-1, -0.3], rim: '#fff0c0' });
  L.hallStairs(ctx, C, { part: 'front' });
  L.keys3(ctx, X(1716), Y(L.stairAt(3)[1] - 26), 0.62 * z, 1.25, 0);
  const grow = E.sio(seg(t, q.r36 + 0.35, q.turned - 0.1)), fly = E.sio(seg(t, q.stayed + 0.2, q.nothing + 0.1)), bx = lerp(1228, 905, fly) + 16 * Math.sin(t * 1.9), by = lerp(800, 520, fly) + 12 * Math.sin(t * 2.4), r = lerp(20, 150, grow);
  if (t > q.r36 + 0.35) L.storyBubble(ctx, X(bx), Y(by), r * z, t, seg(t, q.nothing, q.nothing + 0.5));
}
shot({ id: '3.30', rows: ['3.30', '3.31', '3.32', '3.33', '3.34', '3.35', '3.36'], draw: hallMorning, get out() { return doorSweeps; } });
/** The light of the front door runs across the picture, and behind it the other morning is true: nobody sits on the stairs */
const doorSweeps = { k: 'fn', lead: 0.3, dur: 0.85, fn(ctx, u, before, after, t) {
  if (u >= 1) return after(ctx);
  const e = E.io(u), x = lerp(337, 2320, e), sl = 170 * Math.min(1, u * 5), edge = poly([[-80, -80], [x + sl, -80], [x - sl, 1160], [-80, 1160]]);
  before(ctx);
  if (u <= 0) return;
  clipTo(ctx, edge, () => after(ctx));
  const w = 260 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 20, a = 0.75 * Math.min(1, u * 8) * Math.min(1, (1 - u) * 4);
  for (const [k, q] of [[1, 0.35], [0.5, 0.4], [0.16, 0.6]]) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, poly([[x + sl, -80], [x - sl, 1160], [x - sl - w * k, 1160], [x + sl - w * k, -80]]), rgba('#ffb870', a * q * 0.72)); ctx.restore(); }
} };
// ---------- 3.37  You left. The door falls shut, and the light narrows down to her sheet, to one line on the floor ----------
const GIRL = { x: 950, y: 1100, h: 579 };
const openAt = (t) => { const q = Q30(); return Math.max(0.006, along(t, 0, [[q.r37 - 0.27, 0.55, 0.97, E.sio], [q.left + 0.55, q.never - q.left - 0.75, 0.42, E.sio], [q.never - 0.2, q.hear - q.never + 0.1, 0.2, E.sio], [q.hear - 0.1, q.it - q.hear + 0.02, 0.032, (v) => 0.75 * v + 0.25 * v * v], [q.it - 0.08, 0.13, 0.004, E.in]])); };
const cam37 = (t) => { const q = Q30(); return cam(along(t, WIDEHALL, [[q.r37 + 0.5, q.r38 - q.r37 - 0.3, [742, 772, 0.92], E.sio]])); };
function hallLeft(ctx, t) {
  const q = Q30(), C = cam37(t), { X, Y, z } = C, open = openAt(t), gone = seg(t, q.r37 + 0.05, q.left + 1.0), sun = lerp(1, 0.42, E.sio(seg(t, q.r37 + 0.3, q.something2)));
  const shut = seg(t, q.it - 0.04, q.it + 0.5), jolt = Math.exp(-shut * 9) * Math.sin(shut * 40) * 5 * (shut > 0 && shut < 1 ? 1 : 0), lower = E.sio(seg(t, q.never + 0.05, q.hear + 0.35)), glint = Math.max(0.9 * Math.exp(-(((t - q.something2 - 0.12) / 0.34) ** 2)), 0.35 * (1 - lower) * clamp(open * 3));
  ctx.save(); ctx.translate(0, jolt);
  L.hallway(ctx, C, t, { sun, clock: false, door: open, dust: 24, out: (c, pt) => { const f = pt(lerp(-250, -760, E.inQ(gone)), 872); K.du(c, f[0], f[1], 1080 * z, t, { pose: 'walk', dir: -1, light: [-1, -0.4], rim: '#fff3cf', rimA: 1, shade: 1 }); } });
  L.hallClock(ctx, X(1016), Y(268), 134 * z, { h: 8, m: 48, second: secondHand(t) });
  L.doorLight(ctx, C, t, open);
  // your long shadow leaves with you
  if (gone < 1 && open > 0.1) { const [f0, f1] = L.doorStrip(open), len = lerp(1500, 0, E.sio(gone)), a = -60, p2 = (x, v) => C.p(x, lerp(f0(x), f1(x), v)); fill(ctx, poly([p2(a - 260, 0.3), p2(a + len, 0.34), p2(a + len + 90, 0.42), p2(a + len, 0.5), p2(a - 260, 0.62)]), 'rgba(52,28,74,.62)'); }
  L.hallStairs(ctx, C);
  // she, with the slab of light across her
  const [x0, x1] = L.slabAt(open, GIRL.y), hers = (c) => L.daughter(c, X(GIRL.x), Y(GIRL.y), GIRL.h * z, t, { sheet: 'front', lower, look: lerp(0.45, -0.25, lower), glint, rim: '#fff6d0' }), k = GIRL.h / 100;
  if (x1 - x0 > 60) clipTo(ctx, poly([C.p(GIRL.x + 30, GIRL.y - 6), C.p(x1 + 300, GIRL.y - 40), C.p(x1 + 300, GIRL.y + 90), C.p(GIRL.x - 30, GIRL.y + 8)]), () => { const [f0, f1] = L.doorStrip(open); clipTo(ctx, poly([C.p(-60, f0(-60)), C.p(2600, f0(2600)), C.p(2600, f1(2600)), C.p(-60, f1(-60))]), () => fill(ctx, poly([C.p(GIRL.x - 40, GIRL.y - 8), C.p(GIRL.x + 900, GIRL.y - 90), C.p(GIRL.x + 900, GIRL.y - 40), C.p(GIRL.x + 40, GIRL.y + 14)]), 'rgba(52,28,74,.62)')); });
  hers(ctx);
  const out = (c) => { c.beginPath(); c.rect(-80, -80, X(x0) + 80, 1240); c.rect(X(x1), -80, 2100, 1240); };
  ctx.save(); out(ctx); ctx.clip(); L.silhouette(ctx, '#211a58', hers, 0.7); ctx.restore();
  if (glint > 0.02) wash(ctx, X(GIRL.x - lerp(32, 15, lower) * k), Y(GIRL.y - lerp(64, 34, lower) * k), 260 * z, '#ffd36a', 0.5 * glint);
  ctx.restore();
  foot(ctx, 0.42);
}
shot({ id: '3.37', draw: hallLeft, get out() { return lineOfLight; } });

// =====================================================================================================================
// 3.44  Hours later. The machine's light feels for her · 3.45  In the evening you stand there yourself
// =====================================================================================================================
const Q44 = times('3.44', (S) => ({ r: S.r('3.44'), further: S.w('further'), line: S.w('line'), because: S.w('because'), nobody: S.w('nobody'), tell: S.w('tell'), morning: S.w('morning'), turned: S.w('turned'), out: S.w('out'), outE: S.we('out'), r45: S.r('3.45'), tell2: S.w('tell', 0, '3.45'), you: S.w('you', 0, '3.45'), either: S.w('either', 0, '3.45'), r46: S.r('3.46') }));
const EVEPATCH = [[1120, 190], [1466, 172], [1506, 836], [1160, 836]];
const EVEYOU = 832, eveCam = (t) => { const q = Q44(); return cam(along(t, [690, 704, 0.8], [[q.r - 0.4, q.r45 - q.r, WIDEHALL, E.sio], [q.r45 - 0.4, 2.3, [716, 712, 0.83], E.sio]])); };
/** Where the machine hangs and where its light feels at this moment, on the screen */
const seek44 = (t) => {
  const q = Q44(), C = eveCam(t), w = along(t, [1010, 1040, 0], [[q.r + 0.1, 0.55, [915, 1090, 0], E.sio], [q.line + 0.35, 0.65, [1330, 640, 0], E.sio], [q.nobody - 0.05, 0.6, [1722, 520, 0], E.sio], [q.tell - 0.1, 0.75, [-10, 640, 0], E.sio], [q.morning - 0.1, 0.75, [925, 1090, 0], E.sio]]);
  const onFloor = clamp((w[1] - 760) / 260); return { w, onFloor, from: C.p(1530 + 14 * Math.sin(t * 0.9), 226 + 12 * Math.sin(t * 1.3)), pt: C.p(w[0] + 20 * Math.sin(t * 2.7), w[1] + 8 * Math.sin(t * 3.3)), R: lerp(150, 236, onFloor) * C.z, sy: lerp(1, 0.34, onFloor), r: 88 * C.z };
};
function hallLater(ctx, t, { seek = true } = {}) {
  const q = Q44(), C = eveCam(t), { X, Y, z } = C;
  const eve = E.sio(seg(t, q.outE - 0.12, q.r45 + 0.42)), sun = 0.8 * (1 - seg(eve, 0, 0.6)), min = 23 + 460 * eve + (t - q.r) * 0.2, h = 11 + Math.floor(min / 60), at = [[590, 906], [872, 906], [1004, 1016], [690, 1016]].map(([a, b]) => [a + 190 * eve, b + 20 * eve]);
  const walk = seg(t, q.outE + 0.05, q.you - 0.02), yx = lerp(40, EVEYOU, 1 - (1 - walk) ** 1.35), warm = seg(eve, 0.45, 1);
  L.hallway(ctx, C, t, { sun, eve, patchAt: at, clock: false, door: 0, dust: 22, wall: (w) => { if (warm <= 0) return; const P4 = EVEPATCH.map((p) => C.p(...p)); over(w, warm, (g) => { fill(g, poly(P4), '#f0a867'); clipTo(g, poly(P4), () => { speck(g, X(1500), 0, X(1080), 0, '#a8596a', 0.7); speck(g, 0, Y(840), 0, Y(500), '#ffd79a', 0.6); }); wash(g, X(1290), Y(620), 640 * z, '#ff9f5c', 0.3); }); clipTo(w, poly(P4), () => L.silhouette(w, '#4a2650', (s) => K.du(s, X(yx + 440), Y(880), 660 * z, t, { pose: walk < 1 ? 'walk' : 'stand', dir: 1, look: walk < 1 ? 0 : lerp(0.1, -0.3, E.sio(seg(t, q.either - 0.1, q.either + 0.5))) }), 0.86 * warm)); } });
  L.hallClock(ctx, X(1016), Y(268), 134 * z, { h, m: min % 60, second: eve > 0 && eve < 1 ? null : secondHand(t), eve });
  L.hallStairs(ctx, C, { eve });
  if (eve > 0) { wash(ctx, X(1180), Y(980), 820 * z, '#ff9f5c', 0.26 * warm, { sy: 0.42 }); }
  // the machine looks for what was here
  const on = seek ? 1 - E.sio(seg(t, q.turned + 0.12, q.outE + 0.1)) : 0;
  if (on > 0) {
    const { w, onFloor, from, pt, R, sy, r } = seek44(t);
    over(ctx, on, (g) => { L.feelLight(g, from, pt, R, { a: 1, sy, cone: 1 });
      // it tries to draw what stood there: the outline does not hold
      const guess = Math.min(1, 1.6 * Math.max(0, 1 - Math.abs(w[0] - 918) / 60)) * onFloor, late = t > q.morning ? 1 : 0, r0 = late ? q.morning + 0.35 : q.r + 0.55, v = seg(t, r0, r0 + 0.7);
      if (guess > 0 && v > 0) scanGirl(g, C, t, v, guess * (0.6 + 0.4 * Math.sin(t * 31) ** 2), late ? seg(t, q.turned - 0.1, q.turned + 0.4) : seg(t, q.line - 0.1, q.line + 0.4));
      K.machine(g, from[0], from[1], r, t, { think: 1, on: 1 }); });
  }
  // evening: you stand where she stood
  if (eve > 0.02) { const wk = walk < 1; fill(ctx, ell(X(yx - 60), Y(1106), 190 * z, 17 * z), rgba('#0c0828', 0.5)); K.du(ctx, X(yx), Y(1100), 768 * z, t, { pose: wk ? 'walk' : 'stand', dir: 1, look: wk ? 0 : lerp(0.1, -0.3, E.sio(seg(t, q.either - 0.1, q.either + 0.5))), light: [1, -0.25], rim: '#ffc27a', rimA: 1 }); }
  foot(ctx, 0.42);
}
/** A dashed outline in cyan, about her height: up to v drawn, then it falls apart */
function scanGirl(ctx, C, t, v, a, gone) {
  const k = 5.79 * C.z, x = C.X(915), y = C.Y(1100), P2 = (l) => l.map(([p, q]) => [x + p * k, y + q * k]), parts = [P2([[-4, 0], [-5, -34], [-9, -42], [-7, -70], [-3, -76], [-9, -84], [-8, -95], [0, -100], [9, -96], [11, -86], [17, -80], [14, -72], [7, -76], [10, -60], [14, -44], [8, -36], [7, 0]])];
  ctx.save(); ctx.globalAlpha *= a * (1 - gone); for (const l of parts) { const w = curveOpen(l, 7), n = Math.floor(w.length * v); for (let i = 0; i + 4 < n; i += 7) { const d = gone * (18 + 60 * rn(i)), ang = rn(i + 3) * TAU; line(ctx, w.slice(i, i + 5).map(([p, q]) => [p + Math.cos(ang) * d, q + Math.sin(ang) * d]), '#d6fbff', 8 * C.z); } } ctx.restore();
}
shot({ id: '3.44', rows: ['3.44', '3.45'], draw: hallLater, get out() { return intoShadow; } });

// =====================================================================================================================
// 3.38 / 3.39  The line of light lies on the ninth line of your page. Your pen takes up the torn stroke, it is three words long
// =====================================================================================================================
const Q38 = times('3.38', (S) => ({
  r: S.r('3.38'), line: S.w('line'), almost: S.w('almost'), forgot: S.w('forgot'), write: S.w('write'), down: S.w('down'), only: S.w('only'), three: S.w('three'), words: S.w('words'), long: S.w('long'), longE: S.we('long'),
  dec: S.w('Decide', 0, '3.39'), what: S.w('what', 0, '3.39'), mat: S.w('matters', 0, '3.39'), matE: S.we('matters', 0, '3.39'), r40: S.r('3.40'), dinner: S.w('dinner', 0, '3.40'),
}));
const { hw, hwW, hwTip, BX, TX, CAP, BS } = L;
const NINTH = L.RY(8), BASE9 = NINTH + CAP * 0.5, WORDS9 = ['DECIDE', 'WHAT', 'MATTERS'];
const AT9 = (() => { const gap = hwW('DECIDE ', CAP) - hwW('DECIDE', CAP); let x = TX; return WORDS9.map((w) => { const a = x, b = x + hwW(w, CAP); x = b + gap; return [a, b]; }); })();
const cam9 = (t) => { const q = Q38(); return cam(along(t, [916, 792, 2.9], [[q.r - 0.3, q.almost - q.r + 0.3, [868, 796, 3.35], E.sio], [q.write - 0.15, q.only - q.write + 0.2, [966, 794, 2.95], E.sio], [q.dec - 0.25, q.mat - q.dec, [950, 796, 3.04], E.sio], [q.matE + 0.05, 1.6, [930, 800, 3.18], E.sio]])); };
/** Half the height of the band of light, in units of the page: it shows the line, nearly goes out on "forgot" and opens wide on "write" */
const slit = (t) => { const q = Q38(); return along(t, 1.3, [[q.r + 0.1, q.line - q.r + 0.05, 19, E.outC], [q.almost - 0.05, q.forgot - q.almost + 0.12, 1.6, E.io], [q.write - 0.3, 0.75, 41, E.outC], [q.dec - 0.3, 1.0, 33, E.sio]]); };
const write9 = (t) => { const q = Q38(); return [seg(t, q.dec - 0.05, q.what - 0.1), seg(t, q.what - 0.04, q.mat - 0.04), seg(t, q.mat - 0.01, q.matE - 0.02)]; };
/** The stroke on its way: from the torn squiggle to one taut line */
const thread9 = (t) => { const q = Q38(), e = E.io(seg(t, q.write + 0.02, q.three - 0.16)); return { e, end: lerp(TX + 74, AT9[2][1], e), amp: (1 - E.sio(clamp(e * 1.35))) ** 1.2, y: lerp(NINTH, BASE9 + 9, E.sio(e)) }; };
const TORN = [[0, 0.1], [0.08, -0.55], [0.15, 0.45], [0.24, -0.35], [0.31, 0.4], [0.42, -0.18], [0.5, 0.3], [0.62, 0.02], [0.74, 0.2], [1, 0.12]];
function tip9(t) { // the tip of the pen on the page: [x, y, how far it is lifted]
  const q = Q38(), W = write9(t), T0 = thread9(t), away = [1392, 1040];
  if (t < q.write) { const u = E.io(seg(t, q.almost - 0.05, q.write - 0.03)); return [lerp(away[0], TX + 74, u), lerp(away[1], NINTH + 1, u), 1 - E.sio(seg(u, 0.72, 1))]; }
  if (t < q.three - 0.1) return [T0.end, T0.y, 0];
  const first = hwTip('DECIDE', AT9[0][0], BASE9, CAP, 0);
  if (t < q.dec - 0.05) { const a = E.io(seg(t, q.three - 0.1, q.three + 0.36)), b = E.io(seg(t, q.long, q.dec - 0.07)), p = [lerp(AT9[2][1], AT9[2][1] + 30, a), lerp(BASE9 + 9, BASE9 + 48, a), 0.8 * a]; return [lerp(p[0], first[0], b), lerp(p[1], first[1], b), lerp(p[2], 0, b) + 0.3 * Math.sin(Math.PI * b)]; }
  if (t < q.matE - 0.02) { const i = t < q.what - 0.04 ? 0 : t < q.mat - 0.01 ? 1 : 2, p = hwTip(WORDS9[i], AT9[i][0], BASE9, CAP, W[i]); if (W[i] >= 1 && i < 2) { const n = hwTip(WORDS9[i + 1], AT9[i + 1][0], BASE9, CAP, 0), t0 = i ? q.mat - 0.04 : q.what - 0.1, v = E.sio(seg(t, t0, t0 + (i ? 0.03 : 0.06))); return [lerp(p[0], n[0], v), lerp(p[1], n[1], v), 0.35 * Math.sin(Math.PI * v)]; } return [...p, 0]; }
  const last = hwTip('MATTERS', AT9[2][0], BASE9, CAP, 1), c = E.io(seg(t, q.matE - 0.02, q.matE + 0.5)); return [lerp(last[0], 1500, c), lerp(last[1], 1080, c), c];
}
/** Everything outside the band of light lies in shade. Two steps make the soft edge */
function dark9(ctx, y, h, stops, a) {
  for (const [grow, k] of [[0, 0.55], [7, 1]]) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, 1240); ctx.rect(-90, y - h - grow, 2100, 2 * (h + grow)); ctx.clip('evenodd'); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a * k; ctx.fillStyle = grad(ctx, 0, 0, 1920, 700, ...stops); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
}
function ninthLine(ctx, t) {
  const q = Q38(), C = cam9(t), z = C.z, Y9 = C.Y(NINTH), bx = C.X(BX), bs = BS * z, W = write9(t), T0 = thread9(t), h = slit(t) * z, dusk = E.sio(seg(t, q.matE - 0.1, q.matE + 0.75)), warm = E.sio(seg(t, q.dec - 0.25, q.matE - 0.1)), beat = 0.93 + 0.07 * Math.sin((t - q.matE) * 3.1);
  // the table, and your page on it
  ground(ctx, '#5a3a5c'); for (let i = -3; i < 9; i++) line(ctx, [[C.X(300), C.Y(560 + i * 74)], [C.X(1700), C.Y(556 + i * 74)]], '#2c1a44', 1.6 * z, { a: 0.6 });
  fill(ctx, rrect(C.X(676), C.Y(136), 600 * z, 802 * z, 2), 'rgba(16,8,44,.5)');
  L.myPage(ctx, C, { extra: 1, extraT: 1, ninth: false });
  if (warm > 0) fill(ctx, rrect(bx - bs / 2, Y9 - bs / 2, bs, bs, 2), rgba('#ffc25a', 0.96 * warm * beat));
  tickbox(ctx, bx, Y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 });
  // the ink: the torn stroke, pulled taut, then three pieces
  const cut = [E.back(seg(t, q.three - 0.04, q.three + 0.2), 1.6), E.back(seg(t, q.words - 0.04, q.words + 0.2), 1.6)], yT = C.Y(T0.y), thick = 3.6 * z;
  if (cut[0] <= 0) K.stroke(ctx, curveOpen(TORN.map(([a, b]) => [C.X(TX + a * lerp(74, T0.end - TX, T0.e > 0 ? 1 : 0)), yT + b * 14 * z * T0.amp]), 8), thick, 1, { taper: [1, lerp(0.1, 1, T0.e)], press: (k) => lerp(k < 0.55 ? 1 : lerp(1, 0.12, (k - 0.55) / 0.45), 1, clamp(T0.e * 3)), n: 70 });
  else {
    const m1 = (AT9[0][1] + AT9[1][0]) / 2, m2 = (AT9[1][1] + AT9[2][0]) / 2, S = [[AT9[0][0], lerp(m1, AT9[0][1], cut[0]), q.three], [lerp(m1, AT9[1][0], cut[0]), cut[1] > 0 ? lerp(m2, AT9[1][1], cut[1]) : AT9[2][1], q.three], [lerp(m2, AT9[2][0], cut[1]), AT9[2][1], q.words]];
    S.forEach(([a, b, t0], i) => { if (i === 2 && cut[1] <= 0) return; const hop = -9 * Math.sin(Math.PI * seg(t, t0 - 0.04, t0 + 0.26)) * (i ? 1 : 0.6), gone = 1 - E.sio(seg(W[i], 0.55, 1)); if (gone <= 0) return; ctx.save(); ctx.globalAlpha *= gone; K.stroke(ctx, [[C.X(a), yT + hop * z], [C.X((a + b) / 2), yT + hop * z], [C.X(b), yT + hop * z]], thick, 1, { taper: [1, 1] }); ctx.restore(); });
  }
  WORDS9.forEach((w, i) => { if (W[i] > 0) hw(ctx, w, C.X(AT9[i][0]), C.Y(BASE9), CAP * z, W[i], { w: 0.128 }); });
  // shade over the paper, your hand, shade over both
  const cold = [[0, '#b3a2d8'], [0.5, '#8d7dc6'], [1, '#6a5db0']], cold2 = [[0, '#a292cc'], [1, '#6c5fae']];
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, 0, 1920, 0, '#fff4d6', [0.45, '#ffe7bf'], [1, '#e9b7a6']); ctx.fillRect(-80, Y9 - h - 8, 2080, 2 * h + 16); clipTo(ctx, rrect(-80, Y9 - h, 2080, 2 * h, 0), () => speck(ctx, 1960, Y9, 900, Y9, '#d99a9c', 0.8)); ctx.restore();
  dark9(ctx, Y9, h, cold, 1);
  if (dusk > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= dusk; ctx.fillStyle = grad(ctx, bx, 0, 1920, 0, '#c79ab4', [0.5, '#8b78b8'], [1, '#6a5cae']); ctx.fillRect(-80, Y9 - h - 7, 2080, 2 * h + 14); ctx.restore(); }
  const p = tip9(t); if (t > q.almost - 0.05 && p[1] < 1076) L.longPen(ctx, C.X(p[0]), C.Y(p[1]), 0.36 * z, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.45], lift: clamp(p[2]), r: -0.2, shadow: '#3a1c4a' });
  dark9(ctx, Y9, h, cold2, 0.92 * (1 - 0.25 * dusk));
  // a dark cup, close to the lens
  const cup = [C.X(604), C.Y(966)]; fill(ctx, circ(cup[0], cup[1], 122 * z), '#1a1346'); fill(ctx, circ(cup[0], cup[1], 101 * z), '#0d0829'); line(ctx, Array.from({ length: 12 }, (_, i) => { const a = -1.7 + i * 0.1; return [cup[0] + Math.cos(a) * 100 * z, cup[1] + Math.sin(a) * 100 * z]; }), '#5a4080', 4, { a: 0.8 }); line(ctx, Array.from({ length: 16 }, (_, i) => { const a = -2.0 + i * 0.09; return [cup[0] + Math.cos(a) * 120 * z, cup[1] + Math.sin(a) * 120 * z]; }), '#e6a98c', 6, { a: 0.35 + 0.4 * clamp(h / 120) });
  // the light itself
  const lit = clamp(h / 60) * (1 - dusk); wash(ctx, C.X(900), Y9, 900, '#ffce86', 0.2 * lit, { sy: 0.24 }); if (h < 40) { const thin = 1 - seg(h, 12, 40); fill(ctx, rrect(-80, Y9 - h * 0.8, 2080, h * 1.6, 0), rgba('#fff0c4', 0.55 * thin)); wash(ctx, 960, Y9, 1000, '#ffc46a', 0.3 * thin, { sy: 0.07 }); }
  dust(ctx, t * 3, [0, Y9 - h, 1920, Y9 + h], 26, '#fff6da', 0.7 * lit, 7);
  if (warm > 0) { wash(ctx, bx, Y9, 560 + 200 * dusk, '#ff8f3a', (0.3 + 0.3 * dusk) * warm * beat); ctx.save(); ctx.globalAlpha *= warm; fill(ctx, rrect(bx - bs * 0.47, Y9 - bs * 0.47, bs * 0.94, bs * 0.94, 2), grad(ctx, bx - bs / 2, Y9 - bs / 2, bx + bs / 2, Y9 + bs / 2, '#ffdf96', [1, '#ffab42'])); ctx.restore(); tickbox(ctx, bx, Y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 }); }
  foot(ctx, 0.4);
}
/** 3.37 → 3.38  The last line of light on the floor turns level, everything else goes dark: it lies across your page */
const lineOfLight = { k: 'fn', lead: 0.5, dur: 0.98, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam37(t), a = C.p(-60, 1206), b = C.p(5200, 500), th = Math.atan2(b[1] - a[1], b[0] - a[0]), y9 = cam9(t).Y(NINTH), e = E.io(seg(u, 0, 0.86)), at = (x) => lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]));
  const m = [811, at(811)], px = lerp(m[0], 960, e), py = lerp(m[1], y9, e), ang = lerp(th, 0, e), wide = lerp(6, 2 * slit(t) * cam9(t).z, e), bar = (c) => { c.save(); c.translate(px, py); c.rotate(ang); c.beginPath(); c.rect(-3000, -wide / 2, 6000, wide); c.restore(); };
  ctx.save(); ctx.translate(px, py); ctx.rotate(ang - th); ctx.scale(lerp(1, 2.4, e), lerp(1, 2.4, e)); ctx.translate(-m[0], -m[1]); before(ctx); ctx.restore();
  const dk = E.sio(seg(u, 0.08, 0.6)); ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, 1240); ctx.fillStyle = rgba('#0f0b32', 0.9 * dk); ctx.fill(); ctx.restore();
  over(ctx, E.sio(seg(u, 0.5, 0.96)), (c) => { c.save(); c.translate(px, py); c.rotate(ang); c.translate(-960, -y9); after(c); c.restore(); });
  const v = E.sio(seg(u, 0.06, 0.3)) * (1 - seg(u, 0.72, 1)), from = lerp(222, -100, E.sio(seg(u, 0, 0.5))), to = lerp(1400, 2020, E.sio(seg(u, 0, 0.5)));
  if (v > 0) { ctx.save(); ctx.globalAlpha *= v; ctx.beginPath(); ctx.rect(from, -80, to - from, 1240); ctx.clip(); bar(ctx); ctx.fillStyle = '#ffeebc'; ctx.fill(); wash(ctx, px, py, 1000, '#ffc46a', 0.4, { sy: 0.08 }); ctx.restore(); }
} };
/** 3.39 → 3.40  Into the warm box: it is the window of the dining room */
const boxToDinner = { k: 'fn', lead: 0, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const C = cam9(t), w0 = BS * C.z * 0.93, at = [C.X(BX), C.Y(NINTH)], e = E.io(u), w = w0 * (2300 / w0) ** e, Z = w / w0, soft = (v) => v / (1 + v ** 4) ** 0.25, k = soft(w / 1080) / soft(2300 / 1080), cx = lerp(at[0], 960, E.io(seg(u, 0, 0.9))), cy = lerp(at[1], 540, E.io(seg(u, 0, 0.9)));
  if (Z < 13) { ctx.save(); ctx.translate(cx, cy); ctx.scale(Z, Z); ctx.translate(-at[0], -at[1]); before(ctx); ctx.restore(); }
  const box = rrect(cx - w / 2, cy - w / 2, w, w, 0), into = E.sio(seg(u, 0.18, 0.5));
  clipTo(ctx, box, () => { ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = '#241a48'; ctx.fillRect(-3000, -3000, 6000, 6000); ctx.scale(k, k); ctx.translate(-960, -540); after(ctx); ctx.restore(); fill(ctx, box, rgba('#ffc56a', 1 - into)); });
  if (w < 2600) wire(ctx, box, '#1b2358', 11 * Math.min(Z, 5));
} };
shot({ id: '3.38', rows: ['3.38', '3.39'], draw: ninthLine, get out() { return boxToDinner; } });

// =====================================================================================================================
// 3.40  Tonight at dinner: the thing you could say hangs over the table, comes back, and flies out of the window
// 3.41  The same window in the morning: the letter from the other city, your street beside it
// =====================================================================================================================
const Q40 = times('3.40', (S) => ({
  r: S.r('3.40'), dinner: S.w('dinner'), say: S.w('say'), thing: S.w('thing'), or: S.w('or let'), let: S.w('let'), go: S.w('go'), goE: S.we('go'),
  r41: S.r('3.41'), did: S.w('did', 0, '3.41'), job: S.w('job', 0, '3.41'), city: S.w('city', 0, '3.41'), came: S.w('came', 0, '3.41'), up: S.w('up', 0, '3.41'), upE: S.we('up', 0, '3.41'),
  r42: S.r('3.42'), one: S.w('one', 0, '3.42'), line: S.w('line', 0, '3.42'), page: S.w('page', 0, '3.42'), pageE: S.we('page', 0, '3.42'), and: S.w('and', 0, '3.42'), most: S.w('most', 0, '3.42'), life: S.w('life', 0, '3.42'), lifeE: S.we('life', 0, '3.42'), r43: S.r('3.43'),
}));
const LOOKOUT = [180, 288, 3.0];
const cam40 = (t) => { const q = Q40(); return along(t, [1010, 500, 1.02], [[q.dinner - 0.2, q.let - q.dinner, [990, 492, 1.1], E.sio], [q.go - 0.1, 1.15, LOOKOUT, E.io], [q.r41 + 0.4, 2.6, [186, 284, 3.12], E.sio]]); };
/** The way of the bubble: over the table, back, then out of the window, where it is the sun of the next morning */
const SUN40 = [-24, 288];
function wish(ctx, t, C) {
  const q = Q40(), out = E.io(seg(t, q.say - 0.16, q.thing + 0.1)), back = E.io(seg(t, q.or - 0.1, q.let + 0.16)), v = out * (1 - back), z = C.z, t0 = q.let + 0.1;
  if (t <= t0) return K.bubble(ctx, C.X(lerp(1196, 1000, v)), C.Y(lerp(330, 388, v)) + 5 * sway(t, 2), lerp(262, 440, v) * z, lerp(204, 244, v) * z, { m: K.BUB.you, lean: 0.05 * v, bend: 0.06 * Math.sin(Math.PI * out) });
}
const wishFree = (t) => { const q = Q40(), u = seg(t, q.let + 0.1, q.r41 + 0.12), e = E.sio(u), s = E.io(seg(t, q.let + 0.1, q.let + 0.5)), P0 = [1196, 330], P1 = [900, 400], P2 = [560, 90], P3 = SUN40, b = (k) => (1 - e) ** 3 * P0[k] + 3 * (1 - e) ** 2 * e * P1[k] + 3 * (1 - e) * e * e * P2[k] + e ** 3 * P3[k]; return { u, x: b(0), y: b(1), w: lerp(lerp(262, 214, s), 34, E.sio(seg(u, 0.12, 1))), tail: 1 - s }; };
function drawFree(ctx, t, C, sun = 0) {
  const q = Q40(), f = wishFree(t); if (t <= q.let + 0.1) return; const w = f.w * C.z, x = C.X(f.x), y = C.Y(f.y);
  if (sun < 1) K.bubble(ctx, x, y, w * lerp(1.22, 1, 1 - f.tail), w, { m: K.BUB.you, tail: f.tail, r0: 0.05 * Math.sin(t * 2.2) });
  if (sun > 0) { wash(ctx, x, y, 120 * C.z, '#ffd890', 0.5 * sun); ctx.save(); ctx.globalAlpha *= sun; fill(ctx, circ(x, y, w * 0.5), '#fff9e4'); ctx.restore(); }
}
function dinnerAndMorning(ctx, t) {
  const q = Q40(), [cx, cy, z] = cam40(t), B = cam([cx, cy, z]), near = E.sio(seg(z, 1.12, 2.7)), Fr = cam([lerp(cx, cx - 40, near), cy, z * (1 + 0.62 * near)]), dawn = E.sio(seg(t, q.goE + 0.2, q.r41 + 0.42)), gone = seg(wishFree(t).u, 0.8, 0.84);
  const up = E.sio(seg(t, q.say - 0.05, q.thing + 0.1)) * (1 - E.sio(seg(t, q.let, q.go))), after = E.sio(seg(t, q.let + 0.3, q.goE + 0.2));
  L.eveningWall(ctx, B, t, { dawn, between: (c) => { if (gone > 0) drawFree(c, t, B, dawn); } });
  if (near < 1) L.eveningTable(ctx, Fr, t, { lookL: lerp(0.12, -0.28, up), lookR: lerp(0.1, -0.5, after) });
  if (t <= q.let + 0.1) wish(ctx, t, B); else if (gone <= 0) drawFree(ctx, t, B);
  if (t > q.r41 - 0.1) { const p = letterAt(t); L.jobLetter(ctx, p[0], p[1], p[2], p[3], { city: E.sio(seg(t, q.city - 0.35, q.up + 0.12)), fold: 0, bars: [B.X(180), B.Y(250)] }); }
  foot(ctx, 0.42);
}
const letterAt = (t) => { const q = Q40(), u = seg(t, q.r41 - 0.05, q.job + 0.02), e = 1 - (1 - u) ** 2.6, n = E.sio(seg(t, q.city - 0.2, q.r42)); return [lerp(1330, 1236, e) + 7 * sway(t, 4, 0.5) - 26 * n, lerp(1500, 512, e) + 6 * sway(t, 7, 0.6), lerp(0.98, 1.04, n), lerp(0.2, 0.035, e) + 0.008 * sway(t, 3, 0.5) - 0.02 * n]; };
shot({ id: '3.40', rows: ['3.40', '3.41'], pre: -0.26, draw: dinnerAndMorning, get out() { return creaseToLine; } });

// =====================================================================================================================
// 3.42  One line on your page, and it is the horizon: on it stands most of your life, and you walk along it
// =====================================================================================================================
const HOR = 640; // the line on the screen
const pageCam42 = (t) => { const q = Q40(); return cam(along(t, [958, 813.5, 3.16], [[q.r42 - 0.3, q.pageE - q.r42 + 0.5, [940, 819, 2.78], E.sio]])); };
/** The shade of the paper: above the line the light of a sky, below it land in shade */
function lineWorld(ctx, t, C, sx) {
  ctx.fillStyle = grad(ctx, 0, 0, 0, HOR, '#7d74c0', [0.4, '#c39cc2'], [0.72, '#f6bf9c'], [1, '#ffe6ae']); ctx.fillRect(-80, -80, 2080, HOR + 80); speck(ctx, 1920, -40, 900, 420, '#5a54a8', 0.8); grainLight(ctx, sx, HOR - 10, 660, '#fff0c0', 0.95, { sy: 0.72 });
  ctx.fillStyle = grad(ctx, 0, HOR, 0, 1080, '#b293bf', [0.3, '#8a74b4'], [1, '#43377e']); ctx.fillRect(-80, HOR, 2080, 540); speck(ctx, sx - 200, HOR + 30, 1100, HOR + 150, '#ffd3a4', 0.75);
  void C;
}
const ONLIFE = [['house', 292, 450, 0], ['table', 690, 330, 0.16], ['bicycle', 1010, 160, 0.34], ['tree', 1390, 510, 0.5], ['cradle', 1760, 170, 0.72], ['suitcase', 1960, 120, 0.86], ['boat', 2290, 280, 1.02]];
const lifeCam = (t) => { const q = Q40(); return along(t, [960, 1], [[q.and - 0.05, q.lifeE - q.and + 0.5, [1330, 0.82], E.sio], [q.lifeE + 0.2, 1.4, [1370, 0.8], E.sio]]); };
function lifeLine(ctx, t) {
  const q = Q40(), [cx, z] = lifeCam(t), X = (x) => (x - cx) * z + 960, C9 = pageCam42(t), open = E.sio(seg(t, q.pageE + 0.02, q.most - 0.1)), sx = 118 - 40 * (cx - 960) / 460, set = E.sio(seg(t, q.r43 - 0.62, q.r43 - 0.04));
  lineWorld(ctx, t, null, sx);
  ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, HOR + 80); ctx.clip(); fill(ctx, circ(sx, HOR - 46, 62), '#fffbe8'); ctx.restore();
  // the page: its rows fade into clouds
  const pa = 1 - E.sio(seg(t, q.pageE + 0.02, q.and + 0.35)), sink = (i) => E.in(seg(t, q.and - 0.16 + i * 0.13, q.and + 0.3 + i * 0.13));
  for (const [x, y, w, p] of [[520, 150, 520, 0.2], [1180, 96, 420, 0.14], [1560, 250, 560, 0.26], [300, 330, 300, 0.3]]) { const bx = x - (cx - 960) * p + t * 3 - 1500, s = blob([[bx - w / 2, y, 1], [bx - w * 0.2, y - 22], [bx + w * 0.2, y - 15], [bx + w / 2, y, 1], [bx, y + 10]], 0.9); ctx.save(); ctx.globalAlpha *= open * 0.9 * (1 - set); fill(ctx, s, '#a283bd'); line(ctx, curveOpen([[bx - w * 0.46, y - 2], [bx - w * 0.2, y - 21], [bx + w * 0.2, y - 14]], 6), '#ffe3b8', 4, { a: 0.9 }); ctx.restore(); }
  if (pa > 0) over(ctx, pa, (g) => { ctx.save(); ctx.globalAlpha *= pa; ctx.restore(); clipTo(g, rrect(-80, -80, 2080, HOR + 80, 0), () => { L.ROWS.forEach((s, i) => { const y = C9.Y(L.RY(i)); if (y < -120) return; tickbox(g, C9.X(BX), y, BS * C9.z, 1, { seed: i + 3, w: BS * C9.z * 0.088, col: '#4a3f86' }); hw(g, s, C9.X(TX), y + CAP * C9.z * 0.5, CAP * C9.z, 1, { col: '#4a3f86' }); if (L.HAD.includes(i)) check(g, C9.X(BX), y, BS * C9.z, 1, { col: '#4a3f86' }); }); }); });
  if (open > 0) for (let i = 0; i < 6; i++) { const bx = 700 + i * 96 + 130 * rn(i) + (t - q.and) * 46 - (cx - 960) * 0.3, by = 250 + 90 * rn(i * 3) + 6 * Math.sin(t + i), f = 9 + 5 * Math.sin(t * 9 + i * 1.7); line(ctx, [[bx - 17, by - f], [bx, by], [bx + 17, by - f]], '#4a3f86', 3.4, { a: 0.8 * open * (1 - set) }); }
  // what stands on the line, and the long shadows it throws towards us
  const up = ONLIFE.map(([k, , , d]) => (k === 'house' ? E.back(seg(t, q.and - 0.05, q.and + 0.5), 1.1) : E.back(seg(t, q.and + 0.12 + d * 0.9, q.and + 0.6 + d * 0.9), 1.2)) * (1 - E.in(set)));
  const wx = along(t, 330, [[q.and + 0.2, q.r43 - q.and + 0.1, 1610, (v) => v]]), you = E.sio(seg(t, q.and + 0.16, q.and + 0.5)) * (1 - E.in(set)), him = (c) => K.du(c, 0, 0, 330, t * 1.12, { pose: 'walk', dir: 1, light: [-1, -0.28], rim: '#fff0c0', rimA: 1 });
  const all = (c, flat) => { ONLIFE.forEach(([k, x, h], i) => { if (up[i] > 0 && X(x) > -900 && X(x) < 2700) L.fromLine(c, x, up[i], h, (g) => L.ONLINE[k](g, t, flat ? { glow: 0 } : { box: [-12, -73, 126] })); }); if (you > 0) L.fromLine(c, wx, you, 330, him); };
  const inWorld = (c, fn) => { c.save(); c.translate(960, HOR); c.scale(z, z); c.translate(-cx, 0); fn(c); c.restore(); };
  if (t > q.and - 0.05) {
    ctx.save(); ctx.beginPath(); ctx.rect(-80, HOR, 2080, 500); ctx.clip(); L.silhouette(ctx, '#372a72', (c) => { c.save(); c.translate(960, HOR); c.scale(z, z); c.translate(-cx, 0); c.transform(1, 0, -1.55, -0.4, 0, 0); all(c, true); c.restore(); }, 0.62); ctx.restore();
    inWorld(ctx, (c) => all(c, false));
  }
  // the ninth line itself: its box, its three words, and the ink that is the horizon
  const y9 = HOR - 73 * z, bx = X(280), bs = 126 * z, wa = 1 - E.in(set);
  if (up[0] <= 0.02) { wash(ctx, bx, y9, 420, '#ff9a3e', 0.4 * wa); fill(ctx, rrect(bx - bs / 2, y9 - bs / 2, bs, bs, 2), grad(ctx, bx - bs / 2, y9 - bs / 2, bx + bs / 2, y9 + bs / 2, '#ffe39c', [1, '#ffb04a'])); }
  if (wa > 0.02) { ctx.save(); ctx.globalAlpha *= wa; tickbox(ctx, bx, y9, bs, 1, { seed: 23, w: bs * 0.088, lean: 0.035 }); ctx.restore(); }
  ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, HOR + 80); ctx.clip(); WORDS9.forEach((w, i) => { const s = sink(i); if (s < 1) hw(ctx, w, C9.X(AT9[i][0]), HOR - 28 + 150 * s, CAP * C9.z, 1, { w: 0.128 }); }); ctx.restore();
  const run = seg(t, q.r42 - 0.06, q.line + 0.15), sea = (x) => { const d = clamp((x - (X(2290) - 330 * z)) / (120 * z)) * up[6]; return d > 0 ? d * 7 * Math.sin((x - t * 90) * 0.03) : 0; }, end = lerp(-60, 2000, E.sio(run));
  if (up[6] > 0.01) { const a = Math.max(-60, X(2290) - 330 * z); fill(ctx, poly([...Array.from({ length: 40 }, (_, i) => { const x = lerp(a, 2000, i / 39); return [x, HOR + sea(x)]; }), [2000, HOR + 78 * up[6]], [a + 60, HOR + 78 * up[6]]]), '#6f78c8'); for (let i = 0; i < 6; i++) { const x = a + 90 + i * 118 + 10 * Math.sin(t * 2 + i); line(ctx, [[x, HOR + 26 + 9 * (i % 3)], [x + 46, HOR + 26 + 9 * (i % 3)]], '#ffdcae', 4, { a: 0.8 * up[6] }); } }
  if (end > -40) line(ctx, Array.from({ length: 90 }, (_, i) => { const x = lerp(-60, end, i / 89); return [x, HOR + sea(x) + 1.6 * Math.sin(x * 0.011) + 0.9 * Math.sin(x * 0.043)]; }), '#241d5c', 10.5 * lerp(1, 0.86, open), { cap: 'round' });
  if (open > 0) { ctx.save(); ctx.globalAlpha *= open * (1 - set); L.grassFront(ctx, t, 1090 - 30 * (1 - open), 40, { high: 150, col: '#241a56', seed: 9, x0: -160 - (cx - 960) * 1.4, x1: 2900 - (cx - 960) * 1.4 }); ctx.restore(); }
  foot(ctx, 0.45);
}
/** 3.41 → 3.42  The letter is folded, and we fly to its crease: above it lies light, below it shade, it is the line on your page */
const creaseToLine = { k: 'fn', lead: 0.5, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const q = Q40(), p = letterAt(t), e = E.io(u), Z = lerp(1, 3.6, e), cx = lerp(p[0], 960, e), cy = lerp(p[1], HOR, e), r = p[3] * (1 - e), B = cam(cam40(t)), fold = E.sio(seg(u, 0.02, 0.55)), a = E.sio(seg(u, 0.5, 0.9));
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(r - p[3]); ctx.scale(Z, Z); ctx.translate(-p[0], -p[1]); L.eveningWall(ctx, B, t, { dawn: 1, between: (c) => drawFree(c, t, B, 1) }); ctx.restore();
  L.jobLetter(ctx, cx, cy, p[2] * Z, r, { city: 1 - E.in(seg(u, 0.04, 0.6)), fold, text: 1 - E.sio(seg(u, 0.25, 0.6)), bars: null });
  void q; if (a > 0) over(ctx, a, after);
} };
shot({ id: '3.42', draw: lifeLine, get out() { return lineToCounter; } });

// =====================================================================================================================
// 3.43  You ask a machine about your morning. Its answer stands on the kitchen wall: five tidy lines of light
// =====================================================================================================================
const Q43 = times('3.43', (S) => ({ r: S.r('3.43'), ask: S.w('Ask'), machine: S.w('machine'), morning: S.w('morning'), and: S.w('and'), get: S.w('get'), kind: S.w('thoughtful'), answer: S.w('answer'), answerE: S.we('answer'), r44: S.r('3.44') }));
const kitchen = () => plate('3.43 kitchen', 2320, 1240, (x) => {
  x.translate(200, 80); fill(x, rrect(-200, -80, 2320, HOR + 80, 0), grad(x, 0, 0, 1900, 0, '#4a4190', [0.5, '#3f3784'], [1, '#4d4390'])); speck(x, 0, -80, 0, 330, '#1b1650', 0.85); speck(x, -200, 0, 240, 0, '#1b1650', 0.7);
  // tiles, only their joints
  for (let i = 0; i < 24; i++) line(x, [[-200 + i * 104, 372], [-200 + i * 104, HOR]], '#3a327c', 2.6, { a: 0.55 }); for (let j = 0; j < 3; j++) line(x, [[-200, 372 + j * 92], [2120, 372 + j * 92]], j ? '#3a327c' : '#a08fc8', j ? 2.6 : 4, { a: 0.55 });
  // the counter
  fill(x, rrect(-200, HOR, 2320, 540, 0), grad(x, 0, HOR, 0, 1080, '#7a5a86', [0.25, '#513a72'], [1, '#1d1548'])); clipTo(x, rrect(-200, HOR, 2320, 540, 0), () => speck(x, -200, 760, 900, 800, '#f0b48a', 0.85)); line(x, [[-200, HOR], [2120, HOR]], '#ffd9a8', 5, { a: 0.8 });
  // bread on a board, a jam jar, a cup, the bunch of keys: long shadows to the right
  const sh = (p) => fill(x, poly(p), 'rgba(28,16,66,.55)'); sh([[60, 760], [330, 746], [760, 800], [470, 836]]); sh([[560, 744], [620, 742], [900, 778], [840, 792]]);
  solid(x, blob([[26, 752, 1], [330, 744, 1], [352, 776, 1], [10, 786, 1]], 0.2), { fill: '#a5685f', light: [-1, -0.6], lit: '#ffd9a0', litW: 14, shade: '#5a3763', shadeW: 30 }); solid(x, blob([[54, 756, 1], [48, 690], [92, 652], [210, 646], [262, 676], [266, 756, 1]], 0.85), { fill: '#d9935c', light: [-1, -0.5], lit: '#ffe3a8', litW: 40, shade: '#7a4460', shadeW: 60 }); fill(x, blob([[262, 756, 1], [258, 690], [284, 664], [318, 678], [322, 756, 1]], 0.8), '#ffe0b0'); for (const a of [110, 156, 204]) line(x, curveOpen([[a - 12, 660], [a + 6, 690], [a - 2, 722]], 5), '#a5604c', 5, { a: 0.6 });
  solid(x, rrect(520, 628, 98, 118, 12), { fill: '#7a4a78', light: [-1, -0.2], lit: '#ffc9a0', litW: 18, shade: '#33205a', shadeW: 34 }); fill(x, rrect(514, 606, 110, 28, 5), '#d9c6df'); fill(x, rrect(540, 668, 58, 44, 2), '#f3dcc8');
});
const wallCam43 = (t) => { const q = Q43(); return along(t, [930, 520, 1.0], [[q.r - 0.3, q.r44 - q.r, [900, 500, 1.07], E.sio], [q.r44 - 0.4, 1.0, [820, 520, 1.12], E.sio]]); };
const ANSWER = [['clock', 640, 420], ['key', 560, 470], ['girl', 690, 330], ['door', 520, 410], ['scales', 610, 300]];
const youAt43 = () => plate('3.43 you', 1500, 1500, (x) => { x.translate(640, 330); x.scale(1.62, 1.62); L.youBehind(x); });
const hand43 = () => plate('3.43 hand', 1100, 1300, (x) => { x.translate(300, 400); K.hand(x, 'hold', 0, 0, 1.24, 0, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.4], rim: '#ffe6b0', rimA: 1, sleeveLen: 900, layer: 0, r: 0.1, item: (c, k) => K.phone(c, k.x, k.y, 1.24, { r: 0.1, light: [-1, -0.4], rim: '#8fdcf6', screen: '#0c1c4c' }) }); });
const LINES43 = [640, 350];
function kitchenAnswer(ctx, t, { front = true, gather = 0 } = {}) {
  const q = Q43(), [cx, cy, z] = wallCam43(t), C = cam([cx, cy, z]), { X, Y } = C;
  // the line keeps its height while the camera moves
  ctx.save(); ctx.translate(960 - cx * z, HOR - HOR * z); ctx.scale(z, z); ctx.drawImage(kitchen(), -200, -80);
  // the window's light on the wall, leaves move in it
  const P4 = [[1130, -40], [1560, -70], [1660, 340], [1230, 372]], M = (u, v) => [lerp(lerp(P4[0][0], P4[1][0], u), lerp(P4[3][0], P4[2][0], u), v), lerp(lerp(P4[0][1], P4[1][1], u), lerp(P4[3][1], P4[2][1], u), v)];
  wash(ctx, 1400, 160, 620, '#ffb070', 0.3); for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.52, 0, 1, 0.46], [0, 0.52, 0.48, 1], [0.52, 0.52, 1, 1]]) { const s = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); fill(ctx, s, '#f3b78e'); clipTo(ctx, s, () => { speck(ctx, 1200, 0, 1600, 300, '#ffe0a8', 0.8); for (let i = 0; i < 9; i++) { const a = 1190 + i * 58 + 14 * Math.sin(t * 1.2 + i), b = 20 + 280 * rn(i * 3) + 9 * Math.sin(t * 1.5 + i * 2); fill(ctx, xf2leaf(a, b, 30 + 16 * rn(i), 0.7 + 0.3 * Math.sin(t * 1.1 + i)), 'rgba(110,72,130,.5)'); } }); }
  // the answer: five tidy lines
  const at = [q.kind - 0.28, q.kind - 0.02, q.kind + 0.24, q.answer - 0.16, q.answer + 0.1], all = seg(t, q.get - 0.1, q.kind + 0.2);
  if (all > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.5 * all; fill(ctx, poly([[1190, 640], [300, 80], [300, 590]]), grad(ctx, 1190, 640, 330, 340, 'rgba(80,200,240,.42)', [1, 'rgba(60,160,220,0)'])); ctx.restore(); }
  ANSWER.forEach(([k, w1, w2], i) => { const g = E.in(gather); L.lightLine2(ctx, lerp(300, LINES43[0], g), lerp(176 + i * 86, LINES43[1], g), w1 * (1 - g) + 30, w2 * (1 - g), seg(t, at[i], at[i] + 0.42), k, 1 - seg(gather, 0.75, 1)); });
  // steam from the cup
  solid(ctx, blob([[760, 672, 1], [866, 672, 1], [852, 752, 0.6], [774, 752, 0.6]], 0.4), { fill: '#7f78c4', light: [-1, -0.2], lit: '#ffe6c0', litW: 22, shade: '#2e2864', shadeW: 40 }); wire(ctx, ell(872, 708, 18, 22), '#5f58a8', 9); fill(ctx, ell(813, 673, 52, 9), '#4a2f5c'); fill(ctx, poly([[770, 752], [862, 752], [1120, 788], [1010, 800]]), 'rgba(28,16,66,.5)');
  for (const k of [-14, 12]) line(ctx, Array.from({ length: 12 }, (_, j) => [813 + k + 11 * Math.sin(j * 0.6 + t * 1.6 + k), 656 - j * 10]), '#fff0dc', 8, { a: 0.26 });
  ctx.restore();
  if (front) youAsk(ctx, t);
  foot(ctx, 0.42);
}
const xf2leaf = (x, y, r, a) => blob(xf([[-1, 0, 1], [-0.2, -0.45], [1, 0, 1], [-0.2, 0.45]], { x, y, s: r, r: a }), 0.8);
/** You from behind, huge at the right edge, the phone in your hand */
function youAsk(ctx, t, off = 0) {
  const q = Q43(), come = E.outC(seg(t, q.r - 0.16, q.r + 0.62)), up = E.back(seg(t, q.r + 0.02, q.machine + 0.24), 0.9), talk = seg(t, q.r + 0.1, q.machine) * (1 - seg(t, q.and - 0.1, q.and + 0.1)), think = E.sio(seg(t, q.morning + 0.1, q.get)), z = 1 + 0.03 * E.sio(seg(t, q.r, q.r44));
  const px = 1196 + 260 * (1 - up) + 4 * sway(t, 3) + 1100 * off, py = 700 + 560 * (1 - up) + 5 * sway(t, 5) + 240 * off;
  if (up > 0) {
    wash(ctx, px, py - 40, 420, '#3bb8e6', 0.3 * up); ctx.drawImage(hand43(), px - 300, py - 400);
    ctx.save(); ctx.translate(px, py); ctx.rotate(0.1); clipTo(ctx, rrect(-85, -182, 170, 364, 22), () => { fill(ctx, rrect(-90, -190, 180, 380, 0), grad(ctx, 0, -190, 0, 190, '#123a72', [1, '#0a1640'])); K.machine(ctx, 0, -52, 43 + 3 * talk * Math.abs(Math.sin(t * 13)), t, { think, on: 1, glowA: 0.7 }); for (let i = 0; i < 9; i++) { const h = 7 + 34 * talk * Math.abs(Math.sin(t * 9.5 + i * 1.9)) * (1 - Math.abs(i - 4) / 6); fill(ctx, rrect(-60 + i * 14, 88 - h / 2, 7, h, 3.5), '#8fe3fa'); } }); ctx.restore();
  }
  const hx = 1650 + 900 * (1 - come) + 1250 * off, hy = 470 + 4 * Math.sin(t * 1.3); ctx.save(); ctx.translate(hx, hy); ctx.scale(z, z); ctx.rotate(-0.035 + 0.02 * Math.sin(t * 0.9) - 0.03 * E.sio(seg(t, q.kind, q.answer))); ctx.drawImage(youAt43(), -640, -330); ctx.restore();
}
/** 3.42 → 3.43  Everything sinks back behind the line; the line is the edge of the kitchen counter */
const lineToCounter = { k: 'fn', lead: 0.3, dur: 0.9, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  before(ctx); over(ctx, E.sio(seg(u, 0.15, 0.75)), (c) => kitchenAnswer(c, t, { front: false })); youAsk(ctx, t);
} };
/** 3.43 → 3.44  The disc leaves the phone, its five lines run together to one spot of light, and that spot feels its way through the empty hallway */
const linesToSearch = { k: 'fn', lead: 0.5, dur: 1.05, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const off = E.in(seg(u, 0.02, 0.62)), mix = E.sio(seg(u, 0.3, 0.72)), S = seek44(t), e = E.io(seg(u, 0.12, 1)), P0 = [1196, 640], bend = (a, b, k, v) => lerp(a[k], b[k], v);
  kitchenAnswer(ctx, t, { front: false, gather: seg(u, 0, 0.42) }); over(ctx, mix, (c) => hallLater(c, t, { seek: false })); youAsk(ctx, t, off);
  const from = [bend(P0, S.from, 0, e), bend(P0, S.from, 1, e) - 60 * Math.sin(Math.PI * e)], pt = [bend(LINES43, S.pt, 0, e), bend(LINES43, S.pt, 1, e)], a = E.sio(seg(u, 0.16, 0.4));
  over(ctx, a, (g) => { L.feelLight(g, from, pt, lerp(150, S.R, e), { a: 1, sy: lerp(1, S.sy, e), cone: 1 }); K.machine(g, from[0], from[1], lerp(43, S.r, e), t, { think: 1, on: 1 }); });
} };
shot({ id: '3.43', draw: kitchenAnswer, get out() { return linesToSearch; } });

// =====================================================================================================================
// 3.46  A wall of the hallway without end: one patch of window light beside the other, every one a morning, under each an empty grade
// =====================================================================================================================
const Q46 = times('3.46', (S) => ({ r: S.r('3.46'), never: S.w('never'), once: S.w('once'), graded: S.w('graded'), every: S.w('every'), day: S.w('day'), dayE: S.we('day'), r47: S.r('3.47'), why: S.w('why', 0, '3.47'), it: S.w('it', 0, '3.47'), itE: S.we('it', 0, '3.47'), end: S.T.MR(3) }));
// what the two do, morning after morning. (0, 0) = middle of the patch on the floor line, k = one metre
const PAIRS = [
  (c, k, t) => { K.du(c, -0.36 * k, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: -0.35 }); L.kid3(c, 0.36 * k, 0, 1.2 * k, t, { dir: -1, look: 0.8, hand: [18 + 6 * Math.sin(t * 5), -62 - 10 * Math.sin(t * 5)] }); }, // she tells, you listen
  (c, k, t) => { K.du(c, -0.42 * k, 0, 1.72 * k, t, { pose: 'crouch', dir: 1, hand: [27, -45], handF: [28, -42] }); L.kid3(c, 0.3 * k, 0, 1.16 * k, t, { dir: -1, look: 0.1 }); }, // you do up her jacket
  (c, k, t) => { K.du(c, 0.5 * k, 0, 1.72 * k, t, { pose: 'walk', dir: 1, phase: 0.18 + 0.04 * Math.sin(t) }); L.kid3(c, -0.4 * k, 0, 1.2 * k, t, { dir: 1, hand: [22, -86 - 7 * Math.sin(t * 9)], look: 0.4 }); }, // you go, she waves
  (c, k, t) => { const s = 0.02 * k * Math.sin(t * 2.2); K.du(c, -0.24 * k + s, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: -0.5, hand: [19, -56], handF: [18, -50] }); L.kid3(c, 0.06 * k + s, 0, 1.18 * k, t, { dir: -1, look: 0.2, hand: [15, -74], handF: [16, -70], pack: false }); }, // an embrace
  (c, k, t) => { K.du(c, -0.3 * k, 0, 1.72 * k, t, { pose: 'walk', dir: 1, phase: 0.1, hand: [12, -44] }); L.kid3(c, 0.34 * k, 0, 1.2 * k, t, { pose: 'walk', phase: 0.35, dir: 1, hand: [-14, -58] }); }, // hand in hand
  (c, k, t) => { K.du(c, 0.42 * k, 0, 1.72 * k, t, { pose: 'stand', dir: 1, look: 0.4, hand: [16, -80] }); L.kid3(c, -0.3 * k, 0, 1.2 * k, t, { dir: -1, look: -0.3 }); }, // back to back, you on the phone
  (c, k, t) => { K.du(c, -0.42 * k, 0, 1.72 * k, t, { pose: 'crouch', dir: 1, look: 0.3 }); L.kid3(c, 0.34 * k, -0.05 * k * Math.abs(Math.sin(t * 6)), 1.2 * k, t, { dir: -1, look: 0.6, hand: [24, -88 + 6 * Math.sin(t * 6)], handF: [22, -84] }); }, // she jumps for joy
];
const ORDER46 = [4, 0, 1, 2, 3, 6, 5, 4, 1, 0, 3, 2, 6, 4, 5, 0], WARM46 = ['#ffe2a0', '#ffd08c', '#ffc191', '#ffe9b8', '#f9b98c', '#ffd9a0', '#ffcf9c'];
const PITCH = 2.15, LOW46 = 1.02, MAN = 1.48, FAR46 = 27.5 * PITCH; // metres from patch to patch, lower edge of the light, your height as a shadow, where the end wall stands
const wall46 = (x, y) => [x, y, 0];
const pairPlate = (n) => plate(`3.46 pair ${n}`, 540, 540, (x) => { x.translate(270, 536); PAIRS[n](x, 300 * 0.86, 0.4); });
const EYE46 = { y: 1.62, side: -1.9, yaw: Math.PI / 2 };
const near46 = (t) => { const q = Q46(); return E.sio(seg(t, q.day - 0.16, q.r47 - 0.14)); };
const wallCam = (t) => {
  const q = Q46(), turn = E.sio(seg(t, q.graded + 0.16, q.every + 0.12)), near = seg(t, q.day - 0.16, q.r47 - 0.14), D1 = 41;
  const x = along(t, 0.1, [[q.r - 0.5, 1.3, 0.9, E.sio], [q.once - 0.2, q.graded - q.once + 0.5, 3.3, E.sio], [q.graded + 0.16, q.r47 - q.graded - 0.2, FAR46 - D1, (v) => v * v * (2.2 - 1.2 * v)]]);
  const wide = lerp(1500, 960, turn), F = wide * (((700 / 1.5) * D1) / 960) ** E.in(near);
  return view({ x, y: lerp(1.58, EYE46.y, turn) + 0.22 * E.sio(near), z: lerp(-4.6, EYE46.side, turn), yaw: EYE46.yaw * turn, F, cx: 960 + 330 * turn * (1 - E.sio(near)), cy: lerp(540, 470, E.sio(near)) });
};
const quad46 = (i) => { const x = i * PITCH; return i === 0 ? [[x - 0.36, LOW46 + 1.56], [x + 0.46, LOW46 + 1.6], [x + 0.55, LOW46], [x - 0.27, LOW46]] : [[x - 0.79, LOW46 + 1.6], [x + 0.49, LOW46 + 1.72], [x + 0.79, LOW46 + 0.1], [x - 0.49, LOW46]]; };
/** The patch at the end of the wall: upright like a window, and she stands in it alone */
const END46 = (V) => { const at = (z, y) => V.p(FAR46, y, EYE46.side - z), a = at(-0.62, EYE46.y + 0.97), b = at(0.62, EYE46.y - 0.53); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; };
const herAlone = (c, x, y, h, t, o = {}) => L.daughter(c, x, y, h, t, { sheet: null, look: 0.55, ...o });
function endWindow(ctx, V, t) {
  const [x, y, w, h] = END46(V); if (w < 3) return;
  wash(ctx, x + w / 2, y + h / 2, 1.25 * h, '#ffc26a', 0.5); fill(ctx, rrect(x, y, w, h, 0), h > 160 ? grad(ctx, 0, y, 0, y + h, '#ffe9b0', [1, '#ffc67c']) : '#ffdb98');
  if (h > 24) clipTo(ctx, rrect(x, y, w, h, 0), () => L.silhouette(ctx, '#5d3a63', (c) => herAlone(c, x + w * 0.52, y + h * 1.04, h * 0.88, Math.min(t, Q46().itE + 0.1)), 0.94));
}
function endlessWall(ctx, t) {
  const q = Q46(), V = wallCam(t), eye = V.x, turned = V.yaw > 0.2, a = eye - 8, b = FAR46;
  const seen = []; for (let i = Math.min(26, Math.ceil((eye + 60) / PITCH)); i >= Math.max(-2, Math.floor((eye - 5) / PITCH)); i--) { const c = V.p(i * PITCH + 0.8, 1.8, 0), d = V.p(i * PITCH - 0.8, 1.8, 0); if (c[3] > 0.5 && c[0] > -500 && Math.min(c[0], d[0]) < 2300) seen.push(i); }
  ground(ctx, '#171242');
  // wall, ceiling, floor, and the dark wall on the other side
  L.face(ctx, V, [[a, 3.1, 0], [b, 3.1, 0], [b, 0, 0], [a, 0, 0]], [[eye + (turned ? 3 : -2), 1.6, 0], [eye + (turned ? 46 : 5), 1.6, 0], '#4a4e96', '#6a64ae', '#a98cba'], [[[eye + 3, 3.1, 0], [eye + 3, 1.7, 0], '#241f5c', 0.7 * seg(t, q.r + 0.1, q.r + 0.6)]]);
  for (let x = Math.ceil(a / 0.43) * 0.43; x < Math.min(b, eye + 34); x += 0.43) { const p0 = V.p(x, 2.95, 0), p1 = V.p(x, 0.14, 0); if (p0[3] < 0.3 || p0[2] < 60 || p0[0] < -20 || p0[0] > 1940) continue; line(ctx, [p0, p1], '#2f3078', Math.max(1, p0[2] * 0.012), { a: 0.28 }); }
  const lamp = (x0, x1) => [[[x0, 0, 0], [x0, 0, -2.4], '#e8b58c', 0.4]]; void lamp;
  L.face(ctx, V, [[a, 0, 0], [b, 0, 0], [b, 0, -4], [a, 0, -4]], [[eye + 3, 0, 0], [eye + 3, 0, -3], '#6a4f6c', '#211848']);
  if (turned) {
    for (const i of seen) { const x = i * PITCH; L.face(ctx, V, [[x - 0.7, 0, -0.1], [x + 0.7, 0, -0.1], [x + 1.3, 0, -1.7], [x + 0.1, 0, -1.7]], [[x, 0, 0], [x + 0.6, 0, -1.7], rgba('#ffc98e', 0.62), rgba('#ffb27c', 0)]); }
    L.face(ctx, V, [[a, 3.1, 0], [b, 3.1, 0], [b, 3.1, -4], [a, 3.1, -4]], [[eye + 3, 3.1, 0], [b, 3.1, 0], '#2a2566', '#7a68a2']);
    L.face(ctx, V, [[a, 3.1, -4], [b, 3.1, -4], [b, 0, -4], [a, 0, -4]], [[eye + 3, 1.6, -4], [b, 1.6, -4], '#130f3a', '#4c3f7e']);
    L.face(ctx, V, [[b, 3.1, 0], [b, 3.1, -4], [b, 0, -4], [b, 0, 0]], '#7b6db0');
  }
  L.face(ctx, V, [[a, 0.14, 0], [b, 0.14, 0], [b, 0, 0], [a, 0, 0]], '#a898bd');
  if (turned) endWindow(ctx, V, t);
  // the light, pane by pane
  for (const i of seen) {
    const Q = quad46(i), col = i === 0 ? '#f0a867' : WARM46[((i % 7) + 7) % 7], M = (u, v) => wall46(lerp(lerp(Q[0][0], Q[1][0], u), lerp(Q[3][0], Q[2][0], u), v), lerp(lerp(Q[0][1], Q[1][1], u), lerp(Q[3][1], Q[2][1], u), v)), m = V.p(i * PITCH, 1.8, 0), k = m[2];
    const broad = Math.abs(V.p(i * PITCH + 0.6, 1.8, 0)[0] - V.p(i * PITCH - 0.6, 1.8, 0)[0]) / (1.2 * k); if (k > 110 && broad > 0.12 && m[0] > -300 && m[0] < 2200) wash(ctx, m[0], m[1], 1.5 * k, '#ffc98a', 0.24 * Math.min(1, broad * 1.2) * (1 - near46(t)));
    const panes = i === 0 ? [[0, 0, 1, 1]] : [[0, 0, 0.48, 0.4], [0.52, 0, 1, 0.4], [0, 0.44, 0.48, 1], [0.52, 0.44, 1, 1]];
    for (const [u0, v0, u1, v1] of panes) L.face(ctx, V, [M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)], col, k > 200 && k < 1400 ? [[M(1, 1), M(0.2, 0.2), i === 0 ? '#a8596a' : '#e8946f', 0.42]] : []);
  }
  // the two of you, in every one of them
  ctx.save(); ctx.beginPath(); for (const i of seen) { const q4 = V.cut(quad46(i).map(([x, y]) => wall46(x, y))); q4.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); } ctx.clip();
  L.silhouette(ctx, mixc('#4a2650', '#4b397c', E.sio(seg(t, q.r + 0.1, q.r + 0.7))), (c) => { for (const i of seen) {
    const x = i * PITCH, k = V.p(x, 1.8, 0)[2]; if (k < 26) continue;
    if (i === 0) L.onPlane(c, V, wall46(x, LOW46 - 0.1), [1, 0, 0], [0, -1, 0], (g) => K.du(g, 0, 0, MAN * 200, t, { pose: 'stand', dir: 1, look: -0.3 }), { unit: 200 });
    else if (turned) L.hang(c, V, pairPlate(ORDER46[i % 16]), (u, v) => wall46(x + (u - 0.5) * 1.8, LOW46 + 0.05 + (536 / 540 - v) * 1.8), k > 100 ? 14 : 4);
    else L.onPlane(c, V, wall46(x, LOW46 + 0.05), [1, 0, 0], [0, -1, 0], (g) => PAIRS[ORDER46[((i % 16) + 16) % 16]](g, 200, t + i * 0.7), { unit: 200 / 0.86 });
  } }, 0.93);
  ctx.restore();
  // under each morning the place for a grade, and nothing in it
  for (const i of seen) {
    const cx = i * PITCH + 0.36, cy = 0.68, k = V.p(cx, cy, 0)[2], pop = E.back(seg(t, q.once - 0.1 + (i - 1) * 0.09, q.once + 0.3 + (i - 1) * 0.09)); if (pop <= 0 || k < 26) continue;
    const ring = Array.from({ length: 26 }, (_, j) => { const p = V.p(cx + Math.cos((j / 26) * TAU) * 0.175 * pop, cy + Math.sin((j / 26) * TAU) * 0.175 * pop, 0); return [p[0], p[1]]; });
    fill(ctx, poly(ring), 'rgba(30,24,86,.6)'); line(ctx, ring, '#fff0cf', Math.max(1.4, 0.026 * k), { close: true });
    if (k > 90) L.planeText(ctx, V, 'GRADE', wall46(cx - 0.62, cy - 0.055), [1, 0, 0], [0, -1, 0], 0.16, { font: 'sans', weight: 700, col: '#fff0cf', track: 0.06, a: clamp(pop) });
  }
  foot(ctx, 0.42);
}
/** 3.45 → 3.46  Into your own shadow on the wall, and out again: it was one patch of light among very many */
const intoShadow = { k: 'fn', lead: 0.52, dur: 1.02, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const dive = (draw, [px, py], zoom, e) => { const Z = zoom ** e, m = e <= 0 ? 0 : (1 - 1 / Z) / (1 - 1 / zoom); ctx.save(); ctx.translate(960, 540); ctx.scale(Z, Z); ctx.translate(-lerp(960, px, m), -lerp(540, py, m)); draw(ctx); ctx.restore(); };
  const tall = 4300;
  if (u < 0.47) { const C = eveCam(t), h = 660 * C.z; dive(before, [C.X(EVEYOU + 440) + 6, C.Y(880) - 0.74 * h], tall / h, E.in(u / 0.47)); }
  else { const V = wallCam(t), p = V.p(0, LOW46 - 0.1 + 0.74 * MAN, 0), h = MAN * p[2]; dive(after, [p[0] + 3, p[1]], tall / h, 1 - E.out((u - 0.47) / 0.53)); }
} };

// =====================================================================================================================
// 3.47  The next morning, in the car in front of your house. The engine is off, the key in your hand, her shadow in the bright window
// =====================================================================================================================
const carOf = (t, pull = 1, from = null) => {
  const q = Q46();
  return { pull, from, push: E.sio(seg(t, q.r47 + 0.4, q.itE + 0.1)), key: E.sio(seg(t, q.r47 + 0.28, q.why + 0.22)), swing: Math.exp(-Math.max(0, t - q.why - 0.1) * 2.4) * (1 - seg(t, q.itE - 0.1, q.itE + 0.1)), glint: Math.exp(-(((t - q.why - 0.3) / 0.2) ** 2)), look: E.sio(seg(t, q.why - 0.1, q.it)),
    shadow: (c, x, y, h) => herAlone(c, x, y, h, Math.min(t, q.itE + 0.1)) };
};
function atTheWheel(ctx, t) { L.carBeforeHouse(ctx, t, carOf(t)); foot(ctx, 0.3); }
/** The last patch on the wall is the window of your house, and we sit in the car in front of it */
const windowOfHouse = { k: 'fn', lead: 0.44, dur: 1.0, fn(ctx, u, before, after, t) {
  if (u <= 0) return before(ctx); if (u >= 1) return after(ctx);
  const cut = 0.3;
  if (u < cut) return before(ctx);
  const V = wallCam(t), v = (u - cut) / (1 - cut);
  L.carBeforeHouse(ctx, t, carOf(t, E.io(v), END46(V))); foot(ctx, 0.3);
  if (v < 0.2) over(ctx, 1 - v / 0.2, before);
} };
shot({ id: '3.46', draw: endlessWall, get out() { return windowOfHouse; } });
shot({ id: '3.47', draw: atTheWheel, out: { k: 'cut' } });

// the first version, only for the rows that are not rebuilt yet
const OLD = (() => {
const { P, E, seg, go, lerp, clamp, sway, breath, spring, shake, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, form, curve, curveOpen, limb, xf, ik, speck, speckR, glow, halo, grad, gradR, rgba, mixc, type, textW, pat, drop, tickbox, check, persp } = K;
const { rn, TAU, RAD, cam, camPath, along, eye, eyeMix, eyePath, flatOn, ALL, shadeLow: foot3, SKIND, SLEEVED, hw, hwW, hwTip, sheet, penHand, bent, bentMesh, myPage, PG, RY, BX, TX, CAP, BS , plate } = L;

let LOOK = null;
const looker = (T, R) => (row) => { const g = (k, ph, nth, from) => { try { return T[k](ph, nth ?? 0, (from ? R[from] : R[row]) - .06); } catch { console.warn(`[s3] phrase not found: ${row} "${ph}"`); return R[row] + .5; } }; return { r: (id) => R[id], w: (ph, nth, from) => g('G', ph, nth, from), we: (ph, nth, from) => g('GE', ph, nth, from), T, R }; };
const memo = (row, f) => { let v = null; return () => v || (v = f(LOOK(row))); };
let hush = 0; const shadeLow = (...a) => { if (!hush) foot3(...a); }, quiet = (f) => { hush++; try { f(); } finally { hush--; } };
const asOne = (u, f, dB) => (c) => L.layer(c, dB, clamp(u / f));
const DAY = [-.45, -.85];   // where the light of the day comes from

const T1 = memo('3.01', (S) => ({ in: S.T.MR(2), up: S.w('up'), giving: S.w('giving'), r2: S.r('3.02'), give2: S.w('give', 0, '3.02'), up2: S.w('up', 0, '3.02'), iff: S.w('if', 0, '3.02'), every: S.w('everything', 0, '3.02'), everyE: S.we('everything', 0, '3.02'), but: S.w('But', 0, '3.03'), reason: S.w('reason', 0, '3.03'), want: S.w('want', 0, '3.03'), hear: S.w('hear', 0, '3.03'), before: S.w('before', 0, '3.03'), over: S.w('over', 0, '3.03'), overE: S.we('over', 0, '3.03'), r4: S.r('3.04') }));
const E1A = { x: 0, y: 2887, z: -1500, phi: 0 }, E1B = { x: 70, y: 932, z: -1111, phi: 40 }, E1C = { x: 1262, y: 958, z: -866, phi: 49 };
const E1D = { x: 1301, y: 452, z: -232, phi: 64, cy: 600 };
const ENVX = 1290, ENVZ = -30, ENVR = -.05;
function draw301(ctx, t) {
  const Q = T1(), tb = Q.up + .3, tc = Q.everyE - .25, C = eye(eyePath(t, { ...E1A, x: -60 * (1 - E.sio(seg(t, Q.in, tb + .6))) }, [[tb, 1.8, E1B, E.ioC], [tc, 1.55, E1C, E.io], [Q.before - .3, 1.1, { ...E1C, y: E1C.y - 40, z: E1C.z + 34 }, E.sio], [Q.over + .02, 1.08, E1D, E.io]]));
  L.room301(ctx, C, t); const up = C.q.phi < 26;
  if (up) { // Bloom at his empty desk
    const m = C.p(L.ROOM.man[0], L.ROOM.floor, L.ROOM.man[1]), k = m[2], W = 6.26, s = W * k, X = (v) => m[0] + v * k * 14.66, Y = (v) => m[1] + v * k * 14.66;   // 14.66 = 1 / .0682: numbers below are pixels of the first camera
    const off = go(t, Q.up - .02, .05, E.out), pull = Math.max(0, E.sio(seg(t, Q.up - .28, Q.up - .02)) - E.sio(seg(t, Q.up + .05, Q.up + .5))), sink = go(t, Q.up + .02, 1, E.io), reach = E.io(seg(t, Q.in + .15, Q.giving + .06)), back = E.io(seg(t, Q.up + .35, Q.up + 1.15));
    ctx.save(); ctx.globalAlpha *= .5; fill(ctx, ell(X(-6), Y(3), 92 * k * 14.66, 9 * k * 14.66), '#3a2038'); fill(ctx, poly([[X(-452), Y(-6)], [X(-96), Y(-6)], [X(-60), Y(16)], [X(-480), Y(16)]]), '#3a2038'); ctx.restore();
    // the desk: long, empty
    const wd = { fill: '#6f4238', light: [-.5, -.8], lit: '#d79a68', litW: 10 * k * 14, shade: '#3c2234', shadeW: 14 * k * 14 }; for (const x of [-448, -140]) solid(ctx, rrect(X(x), Y(-128), 22 * k * 14.66, 128 * k * 14.66, 1), wd); solid(ctx, rrect(X(-448), Y(-128), 330 * k * 14.66, 34 * k * 14.66, 1), { ...wd, fill: '#7d4c3c' }); solid(ctx, rrect(X(-468), Y(-142), 372 * k * 14.66, 16 * k * 14.66, 2), { ...wd, fill: '#94603f', lit: '#ffd9a0' });
    const lp = [X(-150), Y(-142)], ls = 1.02 * k * 14.66, ch = L.deskLamp(ctx, lp[0], lp[1], ls, 1 - off, pull);
    const rest = [X(-64), Y(-146)], hd = [lerp(lerp(rest[0], ch[0] + 7, reach), rest[0], back), lerp(lerp(rest[1], ch[1] - 7, reach), rest[1], back)];
    L.himStand(ctx, m[0], Y(-273 + 13 * sink), s, t, { hand: hd, head: .1 * (1 - reach * .4) + .02, lean: -.012 - .012 * sink, tilt: .02 + .1 * sink, turn: -.5 * reach * (1 - back), raise: -1.6 * sink, feet: [[X(-20), Y(2)], [X(20), Y(2)]], lights: [[-.8, -.5, '#ffdca6', .85], [.7, -.6, '#ffd9b0', .5]], skin: SKIND });
  }
  L.table301(ctx, C, t); if (C.p(0, 0, 500)[1] > 1150) return shadeLow(ctx, .5, '#2f1a30');
  // your page
  const z1 = C.p(0, 0, 0); if (z1[0] > -900) { const im = L.pagePlate(2.1), sh = L.planeCorner(C, 12, -16, 0); ctx.save(); ctx.globalAlpha *= .38; fill(ctx, poly([sh(-300, 400), sh(300, 400), sh(300, -400), sh(-300, -400)]), '#33182c'); ctx.restore(); L.planeImg(ctx, C, im, 0, 0, PG.w, PG.h, 0, { col: '#f3e6bf' });
    // "if it really could do everything": its light runs down the boxes; where there was nothing, for a moment a check of light
    const a0 = Q.every - .5, a1 = Q.everyE - .1, run = E.sio(seg(t, a0, a1)), gone = E.sio(seg(t, Q.everyE + .12, Q.everyE + .5)); if (t > a0 && gone < 1) { const zz = lerp(385, -372, run), l = C.p(-299, 0, zz), r = C.p(299, 0, zz), up0 = C.p(0, 0, Math.min(400, zz + 170)), fd = Math.sin(Math.PI * clamp(run)) ** .5, pg = poly([[-300, 400], [300, 400], [300, -400], [-300, -400]].map(([a, b]) => C.p(a, 0, b)));
      if (run < 1) clipTo(ctx, pg, () => { speck(ctx, 0, l[1], 0, up0[1], '#38c4f0', .55 * fd, { soft: .4, grain: .6 }); line(ctx, [l, r], '#e8fdff', 4 * l[2], { a: .95 * fd }); line(ctx, [[l[0], l[1] + 3 * l[2]], [r[0], r[1] + 3 * l[2]]], '#38c4f0', 3 * l[2], { a: .8 * fd }); });
      for (const i of [5, 7, 8]) { const y = RY(i) - PG.y, u = go(t, a0 + (a1 - a0) * lerp(.1, .94, (y + 360) / 700), .3, (v) => v); if (u <= 0) continue; ctx.save(); ctx.globalAlpha *= 1 - gone; flatOn(ctx, C, BX - PG.x, -y, (x) => { glow(x, 0, 0, 52, '#38c4f0', .5 * u); check(x, 0, 0, BS, u, { col: '#1586ad', glow: 0 }); }); ctx.restore(); } } }
  // the envelope waits at the right edge of the table
  const roll = E.io(seg(t, tc - .1, Q.reason - .16)), hit = Q.reason - .16, push = 7 * E.outC(seg(t, hit, hit + .4)) + shake(t, hit + .04, { f: 5, d: 7, a: 1.2 });
  L.envelope(ctx, C, ENVX + push, ENVZ, ENVR * (1 - E.io(seg(t, Q.over + .02, Q.over + 1.1))) + .0014 * push, { heat: E.sio(seg(t, Q.over + .3, Q.over + 1.0)), wash: E.sio(seg(t, Q.over + .4, Q.over + .64)) });
  // the pen: your hand lays it down and lets go, it rolls away (a pen runs in a flat curve)
  const down = Q.up2 - .04, lay = E.sio(seg(t, Q.give2 - .36, down)), PX0 = 420, PX1 = ENVX - 400 - 44, px = lerp(PX0, PX1, roll) - 6 * E.out(seg(t, hit, hit + .3)), pz = lerp(-222, -286, E.sio(clamp(roll * 1.1))), pa = lerp(62, 87, roll) * RAD, yy = lerp(96, 0, lay), tip = C.p(px, yy + 9, pz), far = C.p(px + 350 * Math.cos(pa), yy + 9 + 60 * (1 - lay), pz + 350 * Math.sin(pa)), len = Math.hypot(far[0] - tip[0], far[1] - tip[1]), an = Math.atan2(far[1] - tip[1], far[0] - tip[0]), ps = 1.12 * (tip[2] + far[2]) / 2;
  if (tip[0] > -500 && t > tb + .55) L.rollPen(ctx, tip[0], tip[1], ps, an, .5 + (px - PX0) / 11 + (roll > 0 ? 0 : .06 * sway(t, 2)), { shadow: '#33182c', lf: len / 350 / ps });
  const op = E.sio(seg(t, down + .04, down + .34)), lv = E.in(seg(t, down + .3, down + 1.05)); if (t > tb + .55 && lv < 1) { const hx = tip[0] + 30 * op + lv * 900, hy = tip[1] + 6 * op + lv * 700; K.hand(ctx, 'pinch', hx, hy, 1.12 * tip[2], t, { close: 1 - op, light: [-.5, -.85], r: an + 52 * RAD + .1 * op, sleeveLen: 900 }); }
  // "you'll want to hear it before this is over": a finger goes for the seal, from the side, and stops
  const f0 = Q.want - .3, near = E.io(seg(t, f0, Q.hear + .16)), hes = E.sio(seg(t, Q.before - .12, Q.before + .3)), away = E.in(seg(t, Q.over - .2, Q.over + .42)); if (t > f0 && away < 1) { const sl = C.p(ENVX, 0, ENVZ + 18), d = lerp(lerp(900, 84, near), 136, hes) + 900 * away, fx = sl[0] + d, fy = sl[1] - 6 + d * .1; ctx.save(); ctx.globalAlpha *= .28 * near * (1 - away); fill(ctx, blob([[fx + 14, fy + 26], [fx + 120, fy + 20], [fx + 280, fy - 20], [fx + 520, fy + 30], [fx + 1100, fy + 90], [fx + 1100, fy + 240], [fx + 420, fy + 190], [fx + 220, fy + 130]], .9), '#4a241c'); ctx.restore(); K.hand(ctx, 'point', fx, fy, .94, t, { light: [-.5, -.85], r: -.86, sleeveLen: 1200 }); }
  shadeLow(ctx, .5, '#2f1a30');
}

const T4 = memo('3.04', (S) => ({ r: S.r('3.04'), over: S.w('over', 0, '3.03'), some: S.w('somewhere'), mach: S.w('machine'), lose: S.w('losing'), towel: S.w('towel'), towelE: S.we('towel'), r5: S.r('3.05'), robot: S.w('robot', 0, '3.05'), lett: S.w('let', 0, '3.05'), homes: S.w('homes', 0, '3.05'), never: S.w('never', 0, '3.05'), seenE: S.we('seen', 0, '3.05'), r6: S.r('3.06'), toys: S.w('toys', 0, '3.06'), away: S.w('away', 0, '3.06'), fold: S.w('fold', 0, '3.06'), towels: S.w('towels', 0, '3.06'), make: S.w('make', 0, '3.06'), bed: S.w('bed', 0, '3.06'), bedE: S.we('bed', 0, '3.06') }));
const C4 = (t) => { const Q = T4(); return cam(camPath(t, [960, 457, 2.4], [[Q.r - .5, 2.35, [1020, 452, 1], E.io], [Q.mach - .3, 1.6, [1060, 418, 1.05], E.sio]])); };
const sun4 = (t) => { const Q = T4(); return [960, 482 - 92 * E.sio(seg(t, Q.r - .2, Q.towelE + .4)), 62]; };
const lift4 = (t) => { const Q = T4(), a = Q.lose + .03; return t < a ? 118 * E.io(seg(t, Q.mach + .3, Q.lose)) : lerp(118, -84, spring(t, a, { f: 1.5, d: 4.2 })); };
function grip4(t) { const Q = T4(), a = Q.lose + .03, dn = E.io(seg(t, Q.some + .3, Q.mach + .02)), h = t < a ? lift4(t) : 118 + 52 * go(t, a, .3) - 66 * E.sio(seg(t, a + .3, a + 1.3)); return { x: L.PEAK[0] + 6 + (t > a ? 16 * go(t, a, .3) : 0) + 2 * sway(t, 1), y: L.PEAK[1] + 14 - h - 660 * (1 - dn), s: .8, r: .16 * (1 - dn) + .05 * sway(t, 4) * (t > a ? 1 : 0) + .1 * E.sio(seg(t, a + .35, a + 1.2)), open: t < a ? lerp(1, .13, E.io(seg(t, Q.mach + .04, Q.mach + .22))) : Math.max(0, .13 * (1 - go(t, a, .1)) + .32 * E.sio(seg(t, a + .4, a + 1.1))), arm: [L.PEAK[0] + 130, -1000], think: t < a ? .6 : .2 }; }
function draw304(ctx, t, s, o = {}) {
  const Q = T4(), C = C4(t), a = Q.lose + .03, h = lift4(t); if (o.sky !== false) { L.morningSky(ctx, -100, 640); const sn = sun4(t), p = C.p(sn[0], sn[1]); L.sun3(ctx, p[0], p[1], sn[2] * C.z); }
  const G = grip4(t), g = (only) => { const [x, y] = C.p(G.x, G.y), ar = C.p(...G.arm); L.gripper(ctx, x, y, G.s * C.z, t, { ...G, arm: ar, only }); }, held = t > Q.mach + .1 && t < a;
  L.towelRange(ctx, C, t, { h, sun: false, between: () => { if (o.grip !== false && t > Q.some) g(); }, over: () => { if (o.grip !== false && t > Q.some) { if (held) g('front'); } } });
  // fluff where it slipped
  if (t > a && t < a + 1.5) { const u = t - a; for (let i = 0; i < 14; i++) { const ang = -Math.PI * (.12 + .76 * rn(i + 5)), v = 90 + 190 * rn(i + 40), [x, y] = C.p(L.PEAK[0] + Math.cos(ang) * v * (1 - Math.exp(-2.6 * u)), L.PEAK[1] - 100 + Math.sin(ang) * v * (1 - Math.exp(-2.6 * u)) + 70 * u * u); ctx.save(); ctx.globalAlpha *= Math.min(1, u * 10) * (1 - seg(u, .6, 1.5)); fill(ctx, circ(x + 6 * sway(t, i), y, 3 + 3 * rn(i + 9)), '#fff6df'); ctx.restore(); } }
  shadeLow(ctx, .42, '#2f1a3a', 820);
}
function roundMatch(ctx, u, a, b, dA0, dB0, o = {}) {   // o.foot = [alpha, colour, y] of A and of B; o.fade: the face of B comes over the face of A in this share of u
  const F = o.foot, dA = F ? (c) => quiet(() => dA0(c)) : dA0, dB1 = F ? (c) => quiet(() => dB0(c)) : dB0, dB = o.fade ? asOne(u, o.fade, dB1) : dB1;
  const e = (o.ease || E.io)(u), k = Math.exp(lerp(Math.log(a.w), Math.log(b.w), e)), x = lerp(a.x, b.x, e), y = lerp(a.y, b.y, e), g = E.ioC(seg(u, ...(o.open || [.28, .95]))), R = lerp(k / 2, 2300, g ** 1.6); if (g < 1) { ctx.save(); ctx.translate(x, y); ctx.scale(k / a.w, k / a.w); ctx.translate(-a.x, -a.y); dA(ctx); ctx.restore(); } ctx.save(); if (g < 1) { ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.clip(); } ctx.translate(x, y); ctx.scale(k / b.w, k / b.w); ctx.translate(-b.x, -b.y); dB(ctx); ctx.restore(); if (g > 0 && g < 1) wire(ctx, circ(x, y, R), o.edge || '#e8fdff', 5, .8 * (1 - g));
  if (F) shadeLow(ctx, lerp(F[0][0], F[1][0], e), mixc(F[0][1], F[1][1], e), lerp(F[0][2], F[1][2], e));
}
const over34 = { k: 'fn', lead: .36, dur: .5, fn: (ctx, u, dA, dB) => { if (u < 1) dA(ctx); const R = lerp(66, 1290, E.sio(u) ** 1.25), c = circ(960, 592, R); if (u >= 1) { dB(ctx); return; } clipTo(ctx, c, () => dB(ctx)); for (const [w, a] of [[150, .16], [90, .2], [44, .3], [14, .55]]) wire(ctx, c, '#fff8dc', w * (.35 + .65 * u), a * (1 - u * u)); } };

const BELL = [1438, 612], C5 = (t) => { const Q = T4(); return cam(camPath(t, [960, 540, 1], [[Q.robot, 2.6, [968, 548, 1.05], E.sio], [Q.seenE - .16, 1.2, [1290, 612, 1.5], E.io], [Q.away + .1, 2.1, [700, 612, 1.5], E.sio]])); };
const G5 = memo('3.04', () => { const Q = T4(); return { p: [[Q.r5 - .3, .9, [1372, 548]], [Q.robot - .34, .3, [1396, 607]], [Q.robot - .04, .09, [BELL[0] - 24, BELL[1]]], [Q.robot + .1, .3, [1378, 590]], [Q.lett - .1, .8, [980, 250]], [Q.seenE - .1, .62, [1610, 700]], [Q.toys - .1, .1, [1610, 742]], [Q.toys + .08, .28, [1398, 612]], [Q.away + .16, .6, [998, 640]], [Q.fold - .1, .1, [998, 664]], [Q.towels + .12, .5, [560, 628]], [Q.make - .1, .1, [552, 654]], [Q.make + .02, Q.bed - Q.make, [196, 648]], [Q.bed + .1, .3, [240, 560]]] }; });
const FOLD5 = (t) => { const Q = T4(); return E.sio(seg(t, Q.fold, Q.towels + .06)); };
function grip5(t) {
  const Q = T4(), p = along(t, [1440, 330], G5().p.map(([a, b, c]) => [a, b, c, E.io])), f = FOLD5(t), W = HX3(1); let [x, y] = p, open = .55, r = 0; if (t < Q.lett) r = lerp(.1, -1.02, E.io(seg(t, Q.r5 - .2, Q.robot - .1))); else r = lerp(-1.02, 0, E.io(seg(t, Q.lett, Q.lett + .6)));
  if (t > Q.toys - .06 && t < Q.away) open = .3; if (t > Q.fold - .04 && t < Q.towels + .1) { const a = Math.PI * f; x = W + 245 + 95 * Math.cos(a) * 1; y = 668 - 96 * Math.sin(a) - 8; open = .1; r = -.5 * Math.sin(a); } if (t > Q.make - .04 && t < Q.bed + .06) open = .1; return { x, y, s: .44, r, open };
}
const HX3 = (i) => L.HX[i];
function draw305(ctx, t, s, o = {}) {
  const Q = T4(), C = C5(t); if (o.sky !== false) { L.morningSky(ctx, -100, 640); const S4 = C4(Q.r5), sn = sun4(t), p = S4.p(sn[0], sn[1]), c = C.p(p[0], p[1]); L.sun3(ctx, c[0], c[1], 62 * C.z); }
  const op = [Q.homes + .06, Q.lett + .26, Q.lett].map((a) => 99 * E.io(seg(t, a, a + .62))), G = grip5(t), sx = lerp(1900, 20, E.sio(seg(t, Q.never - .12, Q.seenE - .02))), dark = 1 - seg(t, Q.seenE, Q.seenE + .1);
  L.homes(ctx, C, t, { open: op, over: (i) => {
    const X = L.HX[i]; if (i === 2) { // toys: into the basket
      const inB = t >= Q.away, fl = seg(t, Q.away, Q.away + .16), by = inB ? lerp(640, 706, fl * fl) : t > Q.toys ? G.y : 742, bx = inB ? 1398 : t > Q.toys ? G.x : 1610, z = C.z, B = C.p(X + 128, L.HFL + 6); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(B[0], B[1], 74 * z, 6 * z), '#4a2438'); ctx.restore(); L.block3(ctx, ...C.p(X + 108, 700), 34 * z, '#e7b45e', -.3); L.block3(ctx, ...C.p(X + 152, 702), 30 * z, '#7f6fb4', .25); if (inB) L.ball3(ctx, ...C.p(bx, by), 22 * z, .4 + t); L.basket3(ctx, B[0], B[1], 124 * z, 74 * z); for (const [a, b, c] of [[430, 34, '#c9774e'], [468, 30, '#6a78c4'], [449, 28, '#e7b45e']]) { const q = C.p(X + a, a === 449 ? L.HFL + 2 - 32 : L.HFL + 2); L.block3(ctx, q[0], q[1], b * z, c, 0); }
      const cr = C.p(X + 532, L.HFL + 2); solid(ctx, blob([[cr[0] - 34 * z, cr[1] - 8 * z, 1, 1], [cr[0] - 30 * z, cr[1] - 20 * z], [cr[0] - 12 * z, cr[1] - 22 * z], [cr[0] - 6 * z, cr[1] - 36 * z], [cr[0] + 14 * z, cr[1] - 36 * z], [cr[0] + 20 * z, cr[1] - 22 * z], [cr[0] + 34 * z, cr[1] - 18 * z], [cr[0] + 34 * z, cr[1] - 8 * z, 1, 1]], .7), { fill: '#c9774e', light: [-.5, -.8], lit: '#ffdcb0', litW: 6 * z, shade: '#6b3340', shadeW: 9 * z }); for (const k of [-18, 18]) solid(ctx, circ(cr[0] + k * z, cr[1] - 7 * z, 8 * z), { fill: '#3a2a58', light: [-.5, -.8], lit: '#9a8ac0', litW: 4 * z }); if (!inB) L.ball3(ctx, ...C.p(bx, by), 22 * z, .4); }
    if (i === 1) { // the towel on the table: its far half is lifted over
      const z = C.z, y0 = 673, stack = [[400, '#f3dfba'], [401, '#e2a888'], [399, '#aab4e6']]; stack.forEach(([a, c], k) => { const q = C.p(X + a, y0 - k * 17); solid(ctx, rrect(q[0] - 56 * z, q[1] - 16 * z, 112 * z, 16 * z, 8 * z), { fill: c, light: [-.3, -1], lit: '#fffaf0', litW: 5 * z, shade: '#7a5670', shadeW: 7 * z }); line(ctx, [[q[0] - 50 * z, q[1] - 8 * z], [q[0] + 50 * z, q[1] - 8 * z]], '#7a5670', 1.4 * z, { a: .5 }); });
      const f = FOLD5(t), a = Math.PI * f, hx = X + 245, T5 = (u) => { const r = 95 * u, g = a * lerp(lerp(.55, 1, f ** 3), 1, u); return [hx + Math.cos(g) * r, y0 - 5 - Math.sin(g) * r - 4 * f]; }, low = [C.p(X + 150, y0 - 5), C.p(hx, y0 - 5)], top = Array.from({ length: 12 }, (_, k) => C.p(...T5(k / 11))); for (const [w, c] of [[13, '#a67f92'], [10, '#fbe9c8']]) { line(ctx, low, c, w * z); line(ctx, top, c, w * z); } line(ctx, low.map((p) => [p[0], p[1] - 3 * z]), '#fffaf0', 2.4 * z, { a: .9 }); line(ctx, top.map((p) => [p[0], p[1] - 3 * z]), '#fffaf0', 2.4 * z, { a: .9 }); for (const u of [.72, .84]) { const k = Math.round(u * 11); line(ctx, [top[k], top[k + 1] || top[k]], u < .8 ? '#4f5aa6' : '#c9774e', 10 * z, { cap: 'butt' }); } }
    if (i === 0) { // the bed: the sheet follows the hand up to the pillow
      const z = C.z, y0 = L.HFL - 104, pl = C.p(X + 118, y0 + 4); solid(ctx, blob([[pl[0] - 40 * z, pl[1], 1], [pl[0] - 42 * z, pl[1] - 24 * z], [pl[0], pl[1] - 34 * z], [pl[0] + 40 * z, pl[1] - 24 * z], [pl[0] + 40 * z, pl[1]]], .8), { fill: '#fff3d8', light: [-.4, -.9], lit: '#ffffff', litW: 8 * z, shade: '#b093ac', shadeW: 12 * z });
      const u = E.sio(seg(t, Q.make + .02, Q.bed)), xe = lerp(X + 500, X + 146, u), xr = X + 500, hump = 16 * (1 - u) + 2; if (t < Q.bed + .3) { const top = [], bot = []; for (let k = 0; k <= 20; k++) { const v = k / 20, x = lerp(xe, xr, v), wv = hump * Math.max(0, Math.sin(v * Math.PI * 3 + t * 9 * (u < 1 ? 1 : 0))) * (1 - v * .4); top.push(C.p(x, y0 - 3 - wv - (v < .06 ? 6 * (1 - u) : 0))); bot.push(C.p(x, y0 + 36 + 3 * Math.sin(v * 26))); } const sh = poly([...top, ...bot.slice().reverse()]); fill(ctx, sh, grad(ctx, 0, C.Y(y0 - 10), 0, C.Y(y0 + 40), '#fffaf0', [.4, '#f3e4cf'], [1, '#bfa0b4'])); clipTo(ctx, sh, () => { for (let k = 1; k < 7; k++) crease(ctx, xe + (xr - xe) * k / 7, y0, z); line(ctx, [C.p(xe + 26, y0 - 20), C.p(xe + 24, y0 + 44)], '#4f5aa6', 12 * z, { cap: 'butt', a: .85 }); line(ctx, [C.p(xe + 40, y0 - 20), C.p(xe + 38, y0 + 44)], '#c9774e', 5 * z, { cap: 'butt', a: .85 }); }); line(ctx, top, '#ffffff', 2.4 * z, { a: .9 }); } }
  }, shade: (i, c, x, y, w, h) => { if (dark <= 0) return; const lx = clamp(C.X(sx), x, x + w); ctx.save(); ctx.globalAlpha *= .86 * dark; if (lx > x) { fill(ctx, rrect(x, y, lx - x, h), '#2f2558'); } ctx.restore(); } });
  function crease(c, x, y0, z) { L.crease(c, C, [[x + 6, y0 + 4], [x, y0 + 20], [x + 5, y0 + 44]], 14, .5, 1); }
  // its light: a line that finds what stands there
  const [gx, gy] = C.p(G.x, G.y), la = Math.sin(Math.PI * seg(t, Q.never - .16, Q.seenE + .06)) ** .4; if (la > 0) { const x = C.X(sx), y0 = C.Y(L.HT + 4), y1 = C.Y(L.HB), pm = [gx, gy - 252 * .44 * C.z]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= .3 * la; fill(ctx, poly([pm, [x, y0], [x, y1]]), '#2aa4c8'); ctx.restore(); line(ctx, [[x, y0], [x, y1]], '#38c4f0', 9, { a: .5 * la }); line(ctx, [[x, y0], [x, y1]], '#e8fdff', 4, { a: la }); glow(ctx, x, (y0 + y1) / 2, 210, '#1b86b4', .5 * la, { sy: 1.2 }); }
  // the bell
  const b = C.p(...BELL), pr = seg(t, Q.robot - .02, Q.robot + .03) - seg(t, Q.robot + .16, Q.robot + .3), z = C.z; if (op[2] < 40) { solid(ctx, rrect(b[0] - 17 * z, b[1] - 25 * z, 34 * z, 50 * z, 5 * z), { fill: '#fbeed8', light: [-.5, -.8], lit: '#ffffff', litW: 4 * z, shade: '#a98a92', shadeW: 6 * z }); const on = E.out(seg(t, Q.robot, Q.robot + .1)); fill(ctx, circ(b[0], b[1], (9 - 1.6 * pr) * z), mixc('#8a5a4a', '#ffb93e', on)); if (on > 0) { glow(ctx, b[0], b[1], 90 * z, '#ffb23e', .75 * on * (1 - .5 * seg(t, Q.robot + .3, Q.lett)), { hard: .3 }); for (const k of [0, 1]) { const u = seg(t, Q.robot + k * .14, Q.robot + .6 + k * .14); if (u > 0 && u < 1) wire(ctx, circ(b[0], b[1], (18 + 74 * E.outC(u)) * z), '#fff0c4', 4 * (1 - u) + .5, 1 - u); } } }
  if (o.grip !== false) L.gripper(ctx, gx, gy, G.s * z, t, { ...G, arm: [gx + 60 * z - 150 * z * clamp(-G.r), -420] });
  if (o.sheet !== false) sheetUp(ctx, t, C); shadeLow(ctx, .5, '#2f1a3a', 830);
}
function sheetUp(ctx, t, C) { const Q = T4(), t0 = Q.bed + .24, u = seg(t, t0, t0 + .62); if (u <= 0) return; const X = L.HX[0], y0 = L.HFL - 108, e = E.ioC(u), a = [C.p(X + 146, y0), C.p(X + 500, y0), C.p(X + 500, y0 + 40), C.p(X + 146, y0 + 40)], b = [[-260, -200], [2180, -240], [2240, 1330], [-300, 1290]], arc = -300 * Math.sin(Math.PI * Math.min(1, e * 1.2)) * (1 - e); L.cloth4(ctx, a.map((p, i) => [lerp(p[0], b[i][0], e), lerp(p[1], b[i][1], e) + arc]), t, { amp: .05 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + .012, sp: 6 }); }
const over45 = { k: 'fn', lead: .5, dur: 1.05, fn: (ctx, u, dA, dB, t) => {
  const Q = T4(); L.morningSky(ctx, -100, 640); const C = C4(t), sn = sun4(t), p = C.p(sn[0], sn[1]); L.sun3(ctx, p[0], p[1], sn[2] * C.z); const up = 900 * (1 - E.outQ(seg(u, .14, .96))), dn = 1000 * E.in(seg(u, 0, .72));
  quiet(() => { ctx.save(); ctx.translate(0, up); draw305(ctx, t, null, { sky: false, grip: false }); ctx.restore(); if (dn < 1000) { ctx.save(); ctx.translate(-60 * E.sio(u), dn); draw304(ctx, t, null, { sky: false, grip: false }); ctx.restore(); } });
  const A = grip4(t), B = grip5(t), e = E.io(seg(u, .06, .98)), a = C.p(A.x, A.y), b = C5(t).p(B.x, B.y), s = lerp(A.s * C.z, B.s, e), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e); L.gripper(ctx, x, y, s, t, { open: lerp(A.open, B.open, e), r: lerp(A.r, B.r, e), arm: [lerp(C.X(A.arm[0]), b[0] - 90, e), -420], think: .5 }); shadeLow(ctx, lerp(.42, .5, e), '#2f1a3a', lerp(820, 830, e)); } };

const T7 = memo('3.07', (S) => ({ r: S.r('3.07'), bedE: S.we('bed', 0, '3.06'), makers: S.w("makers'"), count: S.w('count'), countE: S.we('count'), went: S.w('went'), wrong: S.w('wrong'), almost: S.w('almost'), every: S.w('every'), other: S.w('other'), time: S.w('time'), timeE: S.we('time'), r8: S.r('3.08'), only: S.w('only', 0, '3.08'), towels: S.w('towels', 0, '3.08'), r9: S.r('3.09'), man: S.w('man', 0, '3.09'), mach: S.w('machines', 0, '3.09'), talk: S.w('talk', 0, '3.09'), talkE: S.we('talk', 0, '3.09'), add: S.w('add', 0, '3.09'), one: S.w('one', 0, '3.09'), small: S.w('small', 0, '3.09'), line: S.w('line', 0, '3.09'), page: S.w('page', 0, '3.09'), end: S.T.clip('A3').start }));
const LX7 = (i) => 152 + i * 202, LY7 = (x) => 432 + 26 * Math.sin(Math.PI * clamp((x + 160) / 2240)), BAD7 = [1, 3, 5, 7];
const CAM7 = (t) => { const Q = T7(); return cam(camPath(t, [960, 520, 1], [[Q.bedE + .2, 5, [972, 530, 1.03], E.sio]])); };
const drop7 = (t, i) => { const Q = T7(), k = BAD7.indexOf(i); return k < 0 ? 1e9 : [Q.went, Q.wrong + .1, Q.almost + .26, Q.every + .12][k]; };
const TW7 = 156, TH7 = 236;
const towelQ7 = (t, i) => { const x = LX7(i), y = LY7(x) + 6, sw = 9 * sway(t, i * 1.7, .9) + 26 * Math.exp(-3 * Math.max(0, t - hitT7(i))) * Math.sin(9 * Math.max(0, t - hitT7(i))) * (t > hitT7(i) ? 1 : 0); return [[x - TW7 / 2, y], [x + TW7 / 2, y + (LY7(x + TW7 / 2) - LY7(x))], [x + TW7 / 2 + sw, y + TH7], [x - TW7 / 2 + sw * .9, y + TH7 - 4]]; };
const hitT7 = (i) => { const Q = T7(); return lerp(Q.makers + .1, Q.countE, i / 8); };
function draw307(ctx, t, s, o = {}) {
  const Q = T7(), C = CAM7(t), z = C.z; L.morningSky(ctx, -120, 900, ['#9fb6ee', '#dcd3ea', '#ffe3b6']);
  // flat clouds, hills, the meadow
  for (const [x, y, w, k] of [[300, 150, 420, .5], [1240, 96, 520, .7], [1760, 300, 380, .45], [-160, 330, 420, .4]]) { const [a, b] = C.p(x + (t - Q.r) * 14, y); ctx.save(); ctx.globalAlpha *= .75; solid(ctx, blob([[a - w * .5, b, 1, .3], [a - w * .34, b - 26 * k * 2], [a - w * .1, b - 44 * k * 2], [a + w * .16, b - 36 * k * 2], [a + w * .36, b - 20 * k * 2], [a + w * .5, b, 1, .3], [a, b + 8]], .9), { fill: '#f6e6ea', light: [-.4, -1], lit: '#ffffff', litW: 22, shade: '#cdbfe0', shadeW: 24 }); ctx.restore(); }
  for (const [y, c, l, sd, am] of [[770, '#b9a3cc', '#ecd8e6', 2, 34], [806, '#a58ba9', '#f0cfc4', 5, 26]]) { const p = Array.from({ length: 49 }, (_, i) => { const x = -500 + i * 62; return C.p(x, y - am * (.6 * Math.sin(x * .0031 + sd) + .4 * Math.sin(x * .0077 + sd * 2))); }); solid(ctx, poly([...p, [2400, 1400], [-500, 1400]]), { fill: c, light: [-.3, -1], lit: l, litW: 30 }); }
  const g = Array.from({ length: 49 }, (_, i) => { const x = -500 + i * 62; return C.p(x, 842 - 8 * Math.sin(x * .004)); }); solid(ctx, poly([...g, [2400, 1500], [-500, 1500]]), { fill: '#8d8a78', light: [-.2, -1], lit: '#e8dcae', litW: 24, shade: '#5a4c66', shadeW: 60 });
  for (let i = 0; i < 90; i++) { const x = -60 + i * 23 + 9 * rn(i), y = 846 + 60 * rn(i + 200), [a, b] = C.p(x, y), h = (12 + 12 * rn(i + 60)) * z, w = 5 * sway(t, x * .01, 1.2); line(ctx, [[a, b], [a + 2 + w, b - h]], rn(i + 9) < .5 ? '#c9c28e' : '#6f7060', 3 * z, { a: .8 }); }
  // posts and line
  for (const x of [-96, 2016]) { const [a, b] = C.p(x, 380); solid(ctx, rrect(a - 13 * z, b, 26 * z, 520 * z, 3), { fill: '#8a5745', light: [-.8, -.4], lit: '#f0b98a', litW: 7 * z, shade: '#4c2c3c', shadeW: 10 * z }); }
  line(ctx, Array.from({ length: 61 }, (_, i) => { const x = -400 + i * 46; return C.p(x, LY7(x)); }), '#6d5578', 5 * z); line(ctx, Array.from({ length: 61 }, (_, i) => { const x = -400 + i * 46; return C.p(x, LY7(x) - 1.6); }), '#fff3da', 1.8 * z);
  for (let i = 0; i < 9; i++) { const x = LX7(i), dt = drop7(t, i), u = t - dt, q = towelQ7(t, i); if (o.hide === i) continue;
    if (u <= 0) L.cloth4(ctx, C.m(q), t, { amp: .02, ph: i * 1.9, sp: 1.6 });
    else { // it slips out and falls into the grass
      const f = Math.min(1, u / .62), fy = f * f, land = u > .62, sq = land ? E.out(seg(u, .62, .84)) : 0, r = .5 * f * (i % 4 === 1 ? 1 : -1), cx = x + 34 * f * (i % 4 === 1 ? 1 : -1), top = q[0][1] + fy * (846 - q[0][1] - (land ? 0 : 0) - 78) + 0, wd = lerp(TW7, 196, sq), hh = lerp(TH7 * (1 - .32 * f), 74, sq), rr = r * (1 - sq);
      if (!land || sq < 1) { const w2 = wd / 2, y0 = land ? 846 - hh : top, Rr = (a, b) => { const c0 = Math.cos(rr), s0 = Math.sin(rr); return [cx + a * c0 - b * s0, y0 + hh / 2 + a * s0 + b * c0]; }; L.cloth4(ctx, C.m([Rr(-w2 * (1 - .3 * f), -hh / 2), Rr(w2 * (1 - .3 * f), -hh / 2), Rr(w2, hh / 2), Rr(-w2, hh / 2)]), t, { amp: .05, ph: i, sp: 7 }); }
      else heap7(ctx, C, cx, 850, i); }
    // the peg: holds, or snaps open and holds nothing
    const [px, py] = C.p(x, LY7(x) + 6), hit = hitT7(i), bn = shake(t, hit, { f: 7, d: 9, a: 5 }) , op = u > -.06 ? .34 * E.out(seg(u, -.06, .06)) : 0; for (const k of [-1, 1]) solid(ctx, poly(xf([[-7, -26], [7, -26], [6, 34], [-5, 34]], { x: px + k * (5 + 9 * op) * z, y: py + bn * z, s: z * 1.12, r: -k * op })), { fill: '#c98f5c', light: [-.6, -.7], lit: '#ffe6bd', litW: 5 * z, shade: '#7d4b40', shadeW: 6 * z, rim: '#fff3da', rimW: 1.4 * z }); line(ctx, [[px - 9 * z, py + (bn - 4) * z], [px + 9 * z, py + (bn - 4) * z]], '#8d93b8', 3.4 * z); }
  // what the sentence counts
  const cx = 960, col = '#1b2358'; K.rise(ctx, t, [['ALMOST', Q.almost - .04], ['EVERY', Q.every - .04], ['OTHER', Q.other - .04], ['TIME', Q.time - .04]], cx, 246, { size: 122, col, align: 'center', gap: .24, dur: .5 });
  K.rise(ctx, t, [['BY', Q.makers - .16], ['THE', Q.makers - .06], ["MAKERS'", Q.makers], ['OWN', Q.count - .3], ['COUNT', Q.count - .04]], cx, 318, { size: 37, font: 'sans', weight: 600, col: '#33407e', align: 'center', gap: .34, track: .06, dur: .5 });
  shadeLow(ctx, .5, '#2f2038', 836);
}
function heap7(ctx, C, x, y, i) { const z = C.z, M = (p) => C.m(xf(p, { x, y, s: 1, flip: i % 4 === 1 ? 1 : -1 })), q = M([[-104, 2, 1, 1], [-92, -28], [-48, -66], [-8, -52], [30, -78], [74, -44], [104, -18], [108, 2, 1, 1]]).map((p, k) => [p[0], p[1], ...[[1, 1], [], [], [], [], [], [], [1, 1]][k]]), sh = blob(q, .85); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(...C.p(x + 8, y + 2), 118 * z, 10 * z), '#3a2a4a'); ctx.restore(); solid(ctx, sh, { fill: '#f0d9b8', light: [-.4, -.95], lit: '#fffaf0', litW: 18 * z, shade: '#8f6a86', shadeW: 26 * z, rim: '#fffdf2', rimW: 2 * z, inside: () => { line(ctx, curveOpen(M([[-92, -8], [-30, -26], [36, -34], [100, -4]]), 8), '#4f5aa6', 10 * z, { cap: 'butt' }); line(ctx, curveOpen(M([[-92, 2], [-30, -14], [36, -21], [100, 6]]), 8), '#c9774e', 5 * z, { cap: 'butt' }); L.crease(ctx, C, xf([[-8, -52], [-14, -30], [-6, 2]], { x, y, s: 1, flip: i % 4 === 1 ? 1 : -1 }), 26, .6, 1); L.crease(ctx, C, xf([[74, -44], [58, -26], [66, 2]], { x, y, s: 1, flip: i % 4 === 1 ? 1 : -1 }), 24, .5, 1); } }); }
const over67 = { k: 'fn', lead: .02, dur: .74, fn: (ctx, u, dA, dB, t) => { const C = CAM7(t), q = C.m(towelQ7(t, 4)), e = E.ioC(u), b = [[-260, -200], [2180, -240], [2240, 1330], [-300, 1290]], n = b.map((p, i) => [lerp(p[0], q[i][0], e), lerp(p[1], q[i][1], e)]); quiet(() => draw307(ctx, t, null, { hide: e < 1 ? 4 : -1 })); if (e < 1) L.cloth4(ctx, n, t, { amp: lerp(.012, .02, e), ph: lerp(0, 1.9 * 4, e), sp: lerp(6, 1.6, e) }); shadeLow(ctx, .5, mixc('#2f1a3a', '#2f2038', e), lerp(830, 836, e)); } };

const C8 = (t) => { const Q = T7(); return cam(camPath(t, [950, 742, 3.3], [[Q.only + .26, 1.45, [900, 520, 1.03], E.io], [Q.talkE - .5, 1.9, [716, 688, 2.05], E.io], [Q.line, 2.4, [722, 694, 2.12], E.sio]])); };
function dayTable(ctx, C, o = {}) { L.wood(ctx, C, { col: ['#d8a472', '#c08457', '#93614a'], light: false }); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [x, w] of [[-620, 560], [40, 560], [700, 560], [1360, 560]]) { const q = [[x + 620, -500], [x + 620 + w, -500], [x - 420 + w, 1700], [x - 420, 1700]].map(([a, b]) => C.p(a + (o.dx ?? 0), b)), sh = poly(q); ctx.save(); ctx.globalAlpha *= .34 * (o.sun ?? 1); fill(ctx, sh, '#b3743c'); ctx.restore(); } ctx.restore(); if (o.shade !== false) speckR(ctx, 960, 480, 1500, 620, '#4a2a34', .5, { soft: .6, grain: .4 }); }
function draw308(ctx, t, s, o = {}) {   // o.sheet: only the sheet of paper, whole, for the way in
  const Q = T7(), C = C8(t), z = C.z; if (!o.sheet) dayTable(ctx, C, { dx: 10 * sway(t, 1, .2) });
  // your phone: the machines that talk
  const ph = C.p(392, 486), on = E.sio(seg(t, Q.mach - .1, Q.mach + .25)), say = E.sio(seg(t, Q.talk - .06, Q.talk + .16)); if (ph[0] > -300) { K.phone(ctx, ph[0], ph[1], .98 * z, { r: -.1, shadow: '#3a1c26', light: DAY, screen: mixc('#101a4c', '#12356a', on) }, (c, w, h) => { if (on > 0) { K.machine(c, 0, -h * .16, w * .2, t, { think: .3 + .7 * say, a: on, on: .6 + .4 * say }); for (let i = 0; i < 9; i++) { const a = (.1 + .9 * Math.abs(Math.sin(t * 9 + i * 1.7)) * (.5 + .5 * Math.sin(t * 5.3 + i))) * say * (1 - seg(t, Q.talkE + .3, Q.talkE + .9)) + .06, bh = h * .13 * Math.max(.06, a); line(c, [[(i - 4) * w * .085, h * .23 - bh / 2], [(i - 4) * w * .085, h * .23 + bh / 2]], P.cyan, w * .034, { a: on }); } } }); }
  // the page; the towel's line is one of many
  const wr = seg(t, Q.one - .02, Q.line + .52), ub = seg(t, Q.one - .3, Q.one - .06); myPage(ctx, C, { lift: .1, extra: ub, extraT: wr, all: o.sheet });
  const hl = E.sio(seg(t, Q.r8 - .1, Q.r8 + .2)) * (1 - E.sio(seg(t, Q.only + .1, Q.only + .7))); if (hl > 0) { const a = C.p(BX - 34, RY(7) + 34); line(ctx, [a, [C.X(BX - 34 + 300 * E.outC(seg(t, Q.r8 - .05, Q.r8 + .4))), a[1] - 3]], '#e0913a', 5 * z, { a: .9 * hl }); }
  // his hand: navy sleeve, from the lower right
  const h0 = Q.add - .1, inn = E.io(seg(t, h0, Q.one - .3)), out = E.in(seg(t, Q.line + .62, Q.line + 1.25)); if (t > h0 && out < 1) { const S = L.SMALL, tx0 = S.x + S.box * .5 + 12, bxp = t < Q.one - .04, tip = bxp ? [S.x - 11 + 22 * Math.min(1, ub * 2), S.y - 11 + 22 * clamp(ub * 2 - 1)] : hwTip(S.text, tx0, S.y + S.cap * .5, S.cap, wr, .05), p = C.p(tip[0], tip[1]), lift = (1 - inn) * .6 + .25 * (1 - Math.min(1, Math.abs(wr > 0 ? 1 : ub * 3))) * 0; L.longPen(ctx, p[0] + 1000 * (1 - inn) + 900 * out, p[1] + 700 * (1 - inn) + 700 * out, .82 * z * .62, t, { m: SKIND, sl: SLEEVED('#35437f', '#8093d8', '#1a2250', '#12183e'), light: DAY, lift: lift + out * .5, shadow: '#4a2a24' }); }
  K.nameCard(ctx, t, Q.man - .06, { name: 'Koray Kavukcuoglu', role: 'CHIEF AI ARCHITECT, GOOGLE', out: Q.page + .1 }, 110, 690); shadeLow(ctx, .42, '#3a2030', 826);
}
const over78 = { k: 'fn', lead: .4, dur: .72, fn: (ctx, u, dA, dB, t) => { const q = CAM7(t).m(towelQ7(t, 4)), C = C8(t), a = C.p(PG.x - 300, PG.y - 400), b = C.p(PG.x + 300, PG.y - 400), c = C.p(PG.x - 300, PG.y + 400); K.match(ctx, u, [[q[0][0], q[0][1]], [q[1][0], q[1][1]], [q[3][0], q[3][1]]], [a, b, c], (x) => quiet(() => dA(x)), (x) => quiet(() => draw308(x, t, null, { sheet: u < .9 })), { ease: E.ioC, open: [.97, 1], fade: .3 }); const e = E.ioC(u); shadeLow(ctx, lerp(.5, .42, e), mixc('#2f2038', '#3a2030', e), lerp(836, 826, e)); } };

const T11 = memo('3.11', (S) => ({ in: S.T.clip('A3').end, r: S.r('3.11'), mind: S.w('mind'), grow: S.w('grow'), way: S.w('way'), yours: S.w('yours'), did: S.w('did'), easy: S.w('easy'), first: S.w('first'), firstE: S.we('first'), r12: S.r('3.12'), this: S.w('This', 0, '3.12'), growing: S.w('growing', 0, '3.12'), back: S.w('backwards', 0, '3.12'), backE: S.we('backwards', 0, '3.12'), r13: S.r('3.13'), made: S.w('made', 0, '3.13'), bed: S.w('bed', 0, '3.13'), half: S.w('half', 0, '3.13'), asleep: S.w('asleep', 0, '3.13'), phone: S.w('phone', 0, '3.13'), wedged: S.w('wedged', 0, '3.13'), shoulder: S.w('shoulder', 0, '3.13'), shoulderE: S.we('shoulder', 0, '3.13'), r14: S.r('3.14') }));
const YOU11 = 846, hop11 = () => { const Q = T11(); return [Q.r + .06, Q.grow, Q.way - .02, Q.did - .06, Q.did + .52]; };   // when the head reaches the mark
const high11 = (t) => { const h = hop11(), m = L.MARKS.map((q) => YOU11 - q[1]); let v = m[0]; for (let i = 1; i < 5; i++) v = t < h[i] - .22 ? v : lerp(m[i - 1], m[i], spring(t, h[i] - .22, { f: 1.9, d: 7.5 })); return v; };
const LBX = 700;   // the boxes on the wall
function door311(ctx, t, u = 0) {   // u: how far the camera has gone through the door
  const Q = T11(), D = L.DOOR3, e = E.io(u), push = E.sio(seg(t, Q.in, Q.backE)), z = Math.exp(lerp(Math.log(1.1 + .035 * push), Math.log(4.9), e)), cx = lerp(1120 + 14 * push, D.x + D.w / 2, 1 - (1 - e) ** 1.6), cy = lerp(567 + 5 * push, 473, 1 - (1 - e) ** 1.6), C = cam([cx, cy, z]), h11 = hop11();
  const zi = lerp(.66 * (1 + .025 * push), 1, e), mid = C.p(D.x + D.w / 2, 473), ix = lerp(mid[0], 960, e), iy = lerp(mid[1], 540, e);
  L.doorWall(ctx, C, t, { inside: () => { ctx.save(); ctx.translate(ix, iy); ctx.scale(zi, zi); ctx.translate(-960, -540); bed313(ctx, t); ctx.restore();
    // you: in from the right, up the marks, out to the left behind the post
    const xin = 1310, x0 = 1760, inn = seg(t, Q.in - .25, Q.r - .12), away = seg(t, Q.r12 - .02, Q.r12 + .92); if (away < 1) { const H = high11(t), wIn = 1 - E.sio(seg(inn, .78, 1)), dIn = (x0 - xin) * (1 - E.sio(inn) * .35 - inn * .65), xo = xin - 420 * (away * .8 + .2 * away * away), wOut = E.sio(seg(away, 0, .16)), w = Math.max(wIn, wOut), x = away > 0 ? xo : xin + dIn, S = 14, ph = (away > 0 ? xin - x : dIn * -1) / (3.333 * S / 100 * H), p = C.p(x, YOU11), up = h11.slice(1).reduce((a, h) => a + Math.max(0, seg(t, h - .26, h - .1) - seg(t, h - .02, h + .3)), 0);
      ctx.save(); ctx.globalAlpha *= .45; fill(ctx, ell(p[0] - 10 * z, p[1] + 3 * z, H * .2 * z, H * .026 * z), '#2c1f48'); ctx.restore(); K.du(ctx, p[0], p[1], H * z / (t < h11[2] - .1 ? .993 : 1), t, { pose: L.mixPose(K.POSES.stand, K.POSES.walk, w), stride: S, phase: ph, dir: -1, kid: t < h11[2] - .1, light: [.55, -.75], rim: '#fff0c8', rimA: .8, look: .1 * up }); } } });
  if (u > .7) return;
  // marks on the post, their words on the wall. The first one is amber: easy things first
  const run = E.sio(seg(t, Q.easy - .04, Q.firstE + .05)), end = E.sio(seg(t, Q.firstE + .1, Q.r12 + .3)); L.MARKS.forEach(([w, y], i) => { const a = h11[i], s0 = seg(t, a - .04, a + .2); if (s0 <= 0) return; const xl = D.x - D.post - 26, xr = D.x - 4, Y = C.Y(y); line(ctx, [[C.X(xr), Y], [C.X(lerp(xr, xl, E.outC(s0))), Y - .5]], '#5a3a56', 4.4 * z); for (const k of [-1, 0, 1]) if (s0 > .5) line(ctx, [[C.X(D.x - D.post + 36 + k * 9), Y + (k ? 5 : 8) * z], [C.X(D.x - D.post + 36 + k * 9), Y]], '#5a3a56', 2 * z, { a: .6 });
    const on = clamp(run * 5.4 - i) * (1 - end); if (on > 0) { line(ctx, [[C.X(xr), Y], [C.X(xl), Y]], '#ffb23e', 7 * z, { a: on }); glow(ctx, C.X(D.x - D.post / 2), Y, 84 * z, '#ffae3a', .55 * on); const x1 = C.X(LBX + 42) + hwW(w, 30 * z) + 16 * z; line(ctx, [[x1, Y], [lerp(x1, C.X(xl) - 12 * z, on), Y]], '#e39434', 3.4 * z, { a: on, dash: [2 * z, 11 * z] }); }
    const bx = seg(t, a + .02, a + .3), wr = seg(t, a + .1, a + .5); tickbox(ctx, C.X(LBX), Y, 40 * z, bx, { seed: i + 41, w: 3.6 * z }); hw(ctx, w, C.X(LBX + 42), Y + 15 * z, 30 * z, wr);
    const ck = 4 - i, hit = [Q.this + .16, lerp(Q.this, Q.growing, .55) + .1, Q.growing + .02][ck]; if (hit != null && t > hit) check(ctx, C.X(LBX), Y, 40 * z, seg(t, hit, hit + .42), { col: '#1b2358' }); });
  // the ring of light comes from the top
  const rg = ring12(t); if (rg.a > 0) { const x = C.X(D.x - D.post / 2), y = C.Y(rg.y); L.postRing(ctx, x, y, D.post * z, t, { back: true, a: rg.a }); solid(ctx, rrect(C.X(D.x - D.post), y - 26 * z, D.post * z, 21 * z), { fill: '#fdf1dc', light: [.6, -.7], lit: '#ffffff', litW: 7 * z, shade: '#b99a9c', shadeW: 13 * z }); for (const k of [16, 56]) line(ctx, [[C.X(D.x - D.post + k), y - 26 * z], [C.X(D.x - D.post + k), y - 5 * z]], '#c7a7a4', 2 * z, { a: .8 }); L.postRing(ctx, x, y, D.post * z, t, { a: rg.a }); if (rg.jam > 0) for (const k of [-1, 1]) line(ctx, [[x + k * 62 * z, y + 26 * z], [x + k * 84 * z, y + 38 * z]], P.cyanM, 5 * z, { a: rg.jam }); }
  shadeLow(ctx, .44 * (1 - e), '#2f1a3a', 836);
}
function ring12(t) { const Q = T11(), M = L.MARKS.map((q) => q[1]), y = along(t, 40, [[Q.r12 - .12, Q.this + .16 - Q.r12 + .16, M[4], E.outQ], [Q.this + .2, .42, M[3], E.sio], [Q.growing - .32, .4, M[2], E.sio], [Q.growing + .16, Q.back - Q.growing - .16, M[1] - 44, E.in]]), jam = t > Q.back ? Math.exp(-5 * (t - Q.back)) : 0; return { y: y - 34 * Math.abs(Math.sin((t - Q.back) * 9)) * jam * (t > Q.back ? 1 : 0) - (t > Q.back + .5 ? 5 * Math.max(0, sway(t, 3, 2)) : 0) + (t > Q.back ? 2.2 * Math.sin(t * 46) * jam : 0), a: E.sio(seg(t, Q.r12 - .12, Q.r12 + .06)), jam }; }

const C13 = (t) => { const Q = T11(); return cam(camPath(t, [960, 540, 1], [[Q.phone - .36, 1.25, [1090, 430, 1.72], E.io]])); };
const YOU13 = { g: 884, h: 700, x: 1010 };
function st13(t) {
  const Q = T11(), C = C13(t), { g, h, x: X0 } = YOU13, w0 = Q.r13 - .95, w1 = Q.made + .3, u = seg(t, w0, w1), x = X0 - 760 * (1 - lerp(u, E.outQ(u), .5)), wk = 1 - E.sio(seg(u, .8, 1)), bend = E.io(seg(t, Q.made + .06, Q.bed + .22));
  // strokes over the sheet; on "asleep" the head nods and starts up again; on "phone" it slips, on "wedged" the shoulder has it
  const str = [[Q.bed + .2, .62], [Q.half + .62, .7], [Q.phone + 1.0, .8], [Q.shoulder - .1, .9], [Q.r14 - .2, 1]], rch = str.reduce((a, [q, d]) => { const v = seg(t, q, q + d); return a + (v > 0 && v < 1 ? Math.sin(Math.PI * E.sio(v)) : 0); }, 0), done = E.sio(seg(t, Q.bed + .2, Q.shoulder + .3)), nod = E.sio(seg(t, Q.half + .2, Q.asleep + .12)) * (1 - E.out(seg(t, Q.asleep + .3, Q.asleep + .52)));
  const c0 = Q.wedged - .06, clampd = spring(t, c0, { f: 2.2, d: 7 }), slip = E.in(seg(t, Q.phone - .12, Q.phone + .3)), ear = t < c0 ? .35 + .3 * nod : lerp(.35, 1, clampd), down = t < c0 ? slip : 1 - clampd;
  const base = L.mixPose(L.mixPose(K.POSES.stand, K.POSES.walk, wk), L.bendBed(rch * bend, ear), bend), pose = (tt, o) => { const q = base(tt, o); q.head = [q.head[0] + 2.2 * nod, q.head[1] + 4.4 * nod]; return q; }, S = 15, phase = (x - X0) / (3.333 * S / 100 * h);
  return { C, g, h, x, bend, ear, down, nod, done, pose, S, phase };
}
function bed313(ctx, t) {
  const q = st13(t), { C, g, h, x, bend, ear, down, nod, done } = q, z = C.z; ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-C.cx, -C.cy); ctx.drawImage(L.bedroomPlate(), -360, -210); ctx.restore();
  let cx = 1226; for (let i = 0; i < 6; i++) { const wd = 48 + 44 * rn(i * 3 + 1), hg = 10 + 17 * rn(i * 5 + 2), gone = E.sio(seg(done, i * .14, i * .14 + .22)), x0 = cx + 26 * gone; cx += wd + 14; if (gone >= 1) continue; ctx.save(); ctx.globalAlpha *= 1 - gone; L.crease(ctx, C, [[x0 + wd * .5, 610], [x0 + wd * .2, 640], [x0 + wd * .45, 700]], 40, .8, 1, ['#8d7bb0', '#ffffff']); solid(ctx, blob(C.m([[x0, 616, 1, .4], [x0 + wd * .3, 612 - hg * (1 - gone)], [x0 + wd * .68, 610 - hg * .8 * (1 - gone)], [x0 + wd, 616, 1, .4], [x0 + wd * .5, 622]]), .9), { fill: '#f8efe6', light: [-.4, -.9], lit: '#ffffff', litW: 9 * z, shade: '#a596bc', shadeW: 14 * z }); ctx.restore(); }
  const p = C.p(x, g); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(p[0] - 6 * z, p[1] + 3 * z, 190 * z, 15 * z), '#2c1f48'); ctx.restore();
  const f = K.du(ctx, p[0], p[1], h * z, t, { pose: q.pose, stride: q.S, phase: q.phase, dir: 1, light: [-.55, -.75], rim: '#ffe9b0', rimA: .9, look: lerp(-.04, -.16 - .2 * ear - .3 * nod, bend) }), k = f.k, hd = f.head;
  L.slab(ctx, hd[0] + lerp(-1.6, -3.0, bend) * k - 1.6 * down * k, hd[1] + lerp(3.4, 6.8, bend) * k + 4.6 * down * k, k * 1.3, lerp(.12, .62, bend) + .34 * down, { light: [-.55, -.75] });
}
const T14 = memo('3.14', (S) => ({ r: S.r('3.14'), noth: S.w('nothing'), most: S.w('most'), prac: S.w('practice'), before: S.w('before'), born: S.w('born'), bornE: S.we('born'), r15: S.r('3.15'), hands: S.w('Hands', 0, '3.15'), mill: S.w('millions', 0, '3.15'), years: S.w('years', 0, '3.15'), yearsE: S.we('years', 0, '3.15'), alg: S.w('algebra', 0, '3.15'), few: S.w('few', 0, '3.15'), thou: S.w('thousand', 0, '3.15'), thouE: S.we('thousand', 0, '3.15'), r16: S.r('3.16') }));
const C14 = (t) => { const Q = T14(), u0 = E.sio(seg(t, Q.r - .3, Q.noth + .55)), u1 = E.sio(seg(t, Q.most - .45, Q.bornE + .5)), v = E.io(seg(t, Q.born + .06, Q.hands + .72)), up = lerp(1190, 760, u0) - 430 * 4.6 * u1, z1 = lerp(1.22, .74, E.sio(seg(t, Q.most - .5, Q.before))) * (1 + .03 * E.sio(seg(t, Q.r - .3, Q.most - .5))), L0 = Math.log; return { cx: 960, cy: lerp(up, 960, v), z: Math.exp(lerp(L0(z1), L0(.148), v)), r: .26 * (1 - E.sio(seg(t, Q.r - .3, Q.most + .2))) - Math.PI / 2 * E.io(seg(t, Q.born + .1, Q.hands + .62)), sx: lerp(960, 1690, v), sy: lerp(540, 512, v) }; };
const rib = (t) => { const C = C14(t); return (x, y) => { const c = Math.cos(C.r), s = Math.sin(C.r), a = (x - C.cx) * C.z, b = (y - C.cy) * C.z; return [C.sx + a * c - b * s, C.sy + a * s + b * c]; }; };
const tag15 = (t) => { const Q = T14(), u = E.out(seg(t, Q.alg - .06, Q.alg + .3)); return { u, x: 1670, y: 782 - 60 * (1 - u), w: L.TAGP.w, h: L.TAGP.h, r: .05 * Math.exp(-2.4 * Math.max(0, t - Q.alg)) * Math.sin(7 * (t - Q.alg)) }; };
const over1314 = { k: 'fn', lead: .62, dur: .86, fn: (ctx, u, dA, dB, t) => { const C = C13(t), e = E.io(clamp(u * 1.04)), k = Math.exp(Math.log(2.05) * e), f = [C.X(1470), C.Y(652)], T = (p) => [lerp(960, 960, e) + (p[0] - lerp(960, f[0], e)) * k, 540 + (p[1] - lerp(540, f[1], e)) * k]; if (u < .97) { ctx.save(); ctx.translate(960, 540); ctx.scale(k, k); ctx.translate(-lerp(960, f[0], e), -lerp(540, f[1], e)); dA(ctx); ctx.restore(); }
  const o = E.ioC(seg(u, .3, 1)); if (o <= 0) return; const a = T(C.p(914, 622)), b = T(C.p(2500, 608)), c = T(C.p(2500, 704)), d = T(C.p(914, 704)), F = [[-260, -140], [2200, -200], [2200, 1260], [-260, 1260]], w = [a, b, c, d].map((v, i) => [lerp(v[0], F[i][0], o), lerp(v[1], F[i][1], o)]), sh = poly(w); if (o < 1) drop(ctx, sh, 0, -16 * k, '#5d4a80', .5 * (1 - o), 4); clipTo(ctx, sh, () => dB(ctx)); if (o < 1) line(ctx, [w[3], w[0], w[1]], '#ffffff', 4, { a: .9 }); } };
function draw314(ctx, t) {
  const Q = T14(), C = C14(t), v = seg(t, Q.born + .06, Q.hands + .72), wave = (j) => { const st = j === 0 ? Q.r - .2 : lerp(Q.most - .1, Q.bornE - .5, (j - 1) / 5.2); return j === 0 ? E.sio(seg(t, Q.r + .42, Q.noth + .8)) : E.sio(seg(t, st, st + .8)); };
  ALL(ctx, grad(ctx, 0, 0, 1920, 1080, '#f6cfaa', [.45, '#e3ab90'], [1, '#b97f86'])); { ctx.save(); ctx.globalAlpha *= .3; const dx = 26 * sway(t, 2, .15); for (const [x, w] of [[-420, 430], [180, 430], [780, 430], [1380, 430]]) fill(ctx, poly([[x + 560 + dx, -60], [x + 560 + w + dx, -60], [x - 180 + w + dx, 1160], [x - 180 + dx, 1160]]), '#ffe6bd'); ctx.restore(); } const n = v > 0 ? 29 : 7;
  ctx.save(); ctx.translate(C.sx, C.sy); ctx.rotate(C.r); ctx.scale(C.z, C.z); ctx.translate(-C.cx, -C.cy); const far = Math.ceil((960 - (C.cy - 760 / C.z)) / 430); L.longCloth(ctx, t, v > .5 ? 0 : -3, v > 0 ? n : Math.min(n, far), wave, { creases: v <= 0, shadows: C.z > .3, wide: v <= 0, dx: (j) => (j ? 0 : 1000 * (1 - E.io(seg(t, Q.r - .12, Q.r + .5)))) }); ctx.restore();
  // the last end of it: one stitch, algebra. Its paper tag hangs from the stitch
  if (t > Q.alg - .14) { const M = rib(t), a = M(560, 960), b = M(1360, 960), sew = E.sio(seg(t, Q.alg - .12, Q.alg + .2)), x = a[0] + 12; glow(ctx, x, (a[1] + b[1]) / 2, 100, '#ffb23e', .55 * sew); line(ctx, [[x, a[1]], [x, lerp(a[1], b[1], sew)]], '#8a4a12', 9); line(ctx, [[x, a[1]], [x, lerp(a[1], b[1], sew)]], '#ffb93e', 6);
    const sw = tag15(t); if (sw.u > 0 && !tagOff) { ctx.save(); ctx.globalAlpha *= Math.min(1, sw.u * 4); line(ctx, [[x, b[1]], [sw.x + sw.w * .5 - 24, sw.y - sw.h / 2 + 10]], '#8a5a3a', 3); L.tagPaper(ctx, sw.x, sw.y, 1, sw.r); ctx.restore(); } }
  const cr = '#1b2358', hx = 128; K.rise(ctx, t, [['HANDS', Math.max(Q.hands - .02, Q.hands + .46)]], hx + 4, 214, { size: 40, font: 'sans', weight: 600, col: '#33407e', track: .06, dur: .45 }); K.rise(ctx, t, [['MILLIONS', Q.mill - .06], ['OF', Q.mill + .36], ['YEARS', Q.years - .06]], hx, 332, { size: 132, col: cr, dur: .5, gap: .22 });
  K.rise(ctx, t, [['A', Q.few - .22], ['FEW', Q.few - .06], ['THOUSAND', Q.thou - .06]], 1520, 812, { size: 84, col: cr, dur: .45, gap: .22, align: 'right' });
  shadeLow(ctx, .42, '#2f1a3a', 836);
}

const T16 = memo('3.16', (S) => ({ thou: S.we('thousand', 0, '3.15'), r: S.r('3.16'), so: S.w('So'), good: S.w('good'), grades: S.w('grades'), went: S.w('went'), first: S.w('first'), firstE: S.we('first'), r17: S.r('3.17'), nobody: S.w('nobody', 0, '3.17'), praised: S.w('praised', 0, '3.17'), turned: S.w('turned', 0, '3.17'), hard: S.w('hard', 0, '3.17'), ones: S.w('ones', 0, '3.17'), onesE: S.we('ones', 0, '3.17'), r18: S.r('3.18'), machine: S.w('machine', 0, '3.18'), no: S.w('no', 0, '3.18'), anc: S.w('ancestors', 0, '3.18'), ancE: S.we('ancestors', 0, '3.18'), r19: S.r('3.19') }));
const C16 = (t) => { const Q = T16(); return [960, 540, 1 + .03 * E.sio(seg(t, Q.r, Q.r18))]; };
const tick16 = (t, i) => { const Q = T16(); return seg(t, lerp(Q.went - .02, Q.first + .06, i / 2), lerp(Q.went - .02, Q.first + .06, i / 2) + .42); };
const ray16 = (ctx, x, y, a) => { if (a <= 0) return; const [dx, dy, r] = L.CARD.disc, g = Math.atan2(y - dy, x - dx), p = [dx + Math.cos(g) * r * 1.1, dy + Math.sin(g) * r * 1.1]; line(ctx, [p, [x, y]], P.cyanM, 7, { a: .4 * a }); line(ctx, [p, [x, y]], '#e8fdff', 2.6, { a: .95 * a }); glow(ctx, x, y, 46, P.cyan, .7 * a, { hard: .3 }); };
function card316(ctx, t) {
  const Q = T16(), fl = 180 * E.io(seg(t, Q.r17 - .14, Q.nobody + .12)), front = (c) => L.cardFace(c, 0, { grade: [0, 1, 2].map((i) => seg(t, Q.good - .06 + i * .16, Q.good + .42 + i * .16)), tick: [0, 1, 2].map((i) => tick16(t, i)) }), back = (c) => L.cardFace(c, 1, { ring: [0, 1, 2].map((i) => E.sio(seg(t, Q.praised - .3 + i * .16, Q.praised + .12 + i * .16))) });
  { const up = Math.sin(fl * RAD), w = L.CARD.w / 2 * Math.max(.12, Math.abs(Math.cos(fl * RAD))); drop(ctx, rrect(960 - w, L.CARD.y - L.CARD.h / 2, 2 * w, L.CARD.h, 6), 10 + 40 * up, 18 + 30 * up, '#6b3038', .5 * (1 - .4 * up), 5); }
  L.cardTurn(ctx, fl, front, back);
  // on the other side the check does not hold: it starts, slips and runs off the box
  if (fl >= 180) [[Q.turned - .02, 0], [lerp(Q.turned, Q.hard, .62), 1], [Q.hard + .06, 2]].forEach(([t0, i]) => { const u = t - t0; if (u < 0 || u > 1.05) return; const y = L.CARD.rows[i], x = L.CARD.bx, g = E.in(seg(u, .2, .8)), fd = 1 - seg(u, .5, 1.0); ray16(ctx, x - 8, y + 4 + 150 * g, (1 - seg(u, .22, .42)) * E.out(seg(u, 0, .08))); const p = xf([[-14, 0], [-3, 13], [5, 2]], { x: x + 6 * g, y: y + 190 * g, s: 1, r: 1.3 * g }), n = seg(u, 0, .2); line(ctx, n < .6 ? [p[0], [lerp(p[0][0], p[1][0], n / .6), lerp(p[0][1], p[1][1], n / .6)]] : [p[0], p[1], [lerp(p[1][0], p[2][0], (n - .6) / .4), lerp(p[1][1], p[2][1], (n - .6) / .4)]], '#1398c2', 6, { a: fd }); for (let k = 0; k < 5; k++) if (u > .24) { const v = u - .24; fill(ctx, circ(x + (rn(k + i * 9) - .5) * 90 * v + 4, y + 10 + 260 * v * v + 20 * rn(k + 3), 3.4 * (1 - v)), '#38c4f0'); } });
}
function disc316(ctx, t) { const Q = T16(), on = lerp(.25, 1, E.sio(seg(t, Q.went - .3, Q.went))) * lerp(1, .5, E.sio(seg(t, Q.first + .7, Q.nobody))) + .5 * E.sio(seg(t, Q.praised + .2, Q.turned)) * 1, [x, y, r] = L.CARD.disc, bad = [Q.turned + .2, lerp(Q.turned, Q.hard, .62) + .2, Q.hard + .26].reduce((a, h) => a + shake(t, h, { f: 9, d: 9, a: 5 }), 0); drop(ctx, circ(x, y, r), 6, 10, '#6b3038', .5, 4); K.machine(ctx, x + bad, y, r, t, { think: .7 * E.sio(seg(t, Q.went - .2, Q.went)), on: Math.min(1, on) }); }
function draw316(ctx, t) { const Q = T16(), [cx, cy, z] = C16(t); ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-cx, -cy); ctx.drawImage(L.fridgePlate(), -290, -210); card316(ctx, t); for (let i = 0; i < 3; i++) { const u = tick16(t, i); if (u > 0 && u < 1) ray16(ctx, L.CARD.bx + 4, L.CARD.rows[i], Math.sin(Math.PI * u) ** .5); } disc316(ctx, t); ctx.restore(); void Q; shadeLow(ctx, .46, '#3a1c2a', 846); }
let tagOff = false;   // while the tag travels, it does not hang from its thread any more
const over1516 = { k: 'fn', lead: .3, dur: .95, fn: (ctx, u, dA, dB, t) => {
  tagOff = true; quiet(() => dA(ctx)); tagOff = false; { const tg = tag15(t), M = rib(t), x = M(560, 960)[0] + 12, y = M(1360, 960)[1], hx = tg.x + tg.w * .5 - 24, hy = tg.y - tg.h / 2 + 10, tau = u * .95, an = Math.atan2(hx - x, hy - y) * Math.exp(-3 * tau) * Math.cos(9 * tau), n = Math.hypot(hx - x, hy - y); line(ctx, [[x, y], [x + n * Math.sin(an), y + n * Math.cos(an)]], '#8a5a3a', 3); }
  const e = E.io(seg(u, 0, .98)), g = E.io(seg(u, .06, 1)), X = -2180 * (1 - g), Q = L.CARD, tg = tag15(t); if (g > 0) { ctx.save(); ctx.translate(X, 0); ctx.save(); ctx.globalAlpha *= .5; fill(ctx, rrect(2040, -200, 70, 1500), '#5a2a34'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(-300, -260, 2290, 1700); ctx.clip(); ctx.drawImage(L.fridgePlate(), -290, -210); ctx.restore(); solid(ctx, rrect(1960, -240, 130, 1560, 30), { fill: '#c97b5a', light: [-.6, -.5], lit: '#f2b98a', litW: 30, shade: '#7c4043', shadeW: 40 }); ctx.restore(); }
  // card: from the tag's outline to its own, ALGEBRA stays ALGEBRA
  const x = lerp(tg.x, 870, e), y = lerp(tg.y, Q.rows[0], e) - 60 * Math.sin(Math.PI * e), k = lerp(1, 1.1, e), oW = E.sio(seg(u, .08, .46)), oH = E.sio(seg(u, .26, .9)), cut = 22 * (1 - E.sio(seg(u, .02, .3))), T0 = [870 - 147, Q.rows[0] - 43, 870 + 147, Q.rows[0] + 43], F = [Q.x - Q.w / 2, Q.y - Q.h / 2, Q.x + Q.w / 2, Q.y + Q.h / 2], b = T0.map((v, i) => lerp(v, F[i], i % 2 ? oH : oW)), sh = cut > .5 ? poly([[b[0], b[1]], [b[2] - cut, b[1]], [b[2], b[1] + cut], [b[2], b[3] - cut], [b[2] - cut, b[3]], [b[0], b[3]]]) : rrect(b[0], b[1], b[2] - b[0], b[3] - b[1], 6); ctx.save(); ctx.translate(x, y); ctx.scale(k / 1.1, k / 1.1); ctx.translate(-870, -Q.rows[0]); drop(ctx, sh, 10, 18, '#5a2f34', .5, 5); clipTo(ctx, sh, () => L.cardFace(ctx, 0, { box: E.sio(seg(u, .34, .66)) })); if (cut > .5) fill(ctx, circ(991, Q.rows[0] - 16.5, 7.7 * cut / 22), '#8a5a3a'); ctx.restore();
  if (g > .5) { ctx.save(); ctx.translate(X, 0); disc316(ctx, t); ctx.restore(); } shadeLow(ctx, lerp(.42, .46, e), mixc('#2f1a3a', '#3a1c2a', e), lerp(836, 846, e)); } };

const D18 = { x: L.MD[0], r: 118, g: L.MD[1] - 4 }, C18 = (t) => { const Q = T16(); return cam(camPath(t, [D18.x, D18.g - D18.r, 1.9], [[Q.r18 + .06, 1.36, [960, 540, 1], E.ioC]])); };
function meadow(ctx, t, o = {}) {
  const Q = T16(), C = C18(t), z = C.z; L.meadow318(ctx, C, t); const li = seg(t, Q.anc - .5, Q.ancE + .1); L.ancestors318(ctx, C, t, { light: li }); const y = C.p(...L.MP); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, poly([[y[0] - 40 * z, y[1] - 4], [y[0] + 40 * z, y[1] - 4], [y[0] - 150 * z, y[1] + 70 * z], [y[0] - 280 * z, y[1] + 70 * z]]), '#5d4a4a'); ctx.restore(); K.du(ctx, y[0], y[1], 548 * z, t, { pose: 'stand', dir: -1, light: [.75, -.55], rim: '#ffe2a4', rimA: 1, look: .05 }); const me = E.out(seg(t, Q.ancE - .16, Q.ancE + .2)) * (1 - .4 * seg(t, Q.ancE + .3, Q.ancE + 1)); if (me > 0) glow(ctx, y[0], y[1] - 400 * z, 200 * z, '#ffb23e', .6 * me, { hard: .2 });
  if (o.disc !== false) disc318(ctx, t, C); shadeLow(ctx, .3, '#3a3040', 850);
}
function disc318(ctx, t, C) { const Q = T16(), z = C.z, [x, y] = C.p(D18.x, D18.g), r = D18.r * z, look = E.sio(seg(t, Q.machine, Q.no)); ctx.save(); ctx.globalAlpha *= .42; fill(ctx, ell(x + 34 * z, y + 14 * z, 120 * z, 17 * z), '#5d4a4a'); ctx.restore(); K.machine(ctx, x, y - r, r, t, { think: .25 + .25 * look, on: .95 }); }

const T19 = memo('3.19', (S) => ({ r: S.r('3.19'), all: S.w('all'), prac: S.w('practice'), itself: S.w('itself'), watch: S.w('watch'), prac2: S.w('practice', 1), r20: S.r('3.20'), tries: S.w('tries', 0, '3.20'), proof: S.w('proof', 0, '3.20'), right: S.w('right', 0, '3.20'), away: S.w('away', 0, '3.20'), holds: S.w('holds', 0, '3.20'), holdsE: S.we('holds', 0, '3.20'), r21: S.r('3.21'), doesnt: S.w("doesn't", 0, '3.21'), tries2: S.w('tries', 0, '3.21'), again: S.w('again', 0, '3.21'), all2: S.w('all', 0, '3.21'), night: S.w('night', 0, '3.21'), sulk: S.w('sulking', 0, '3.21'), sulkE: S.we('sulking', 0, '3.21'), r22: S.r('3.22'), every: S.w('Every', 0, '3.22'), try3: S.w('try', 0, '3.22'), grade: S.w('grade', 0, '3.22'), grade2: S.w('grade', 1, '3.22'), costs: S.w('costs', 0, '3.22'), next: S.w('next', 0, '3.22'), noth: S.w('nothing', 0, '3.22'), nothE: S.we('nothing', 0, '3.22'), r23: S.r('3.23') }));
const TRY = memo('3.19', () => { const Q = T19(), a = [{ t: Q.tries + .02, dt: .102, gap: 11 }, { t: Q.tries2 - .04, dt: .05, gap: 6 }, { t: Q.again + .26, dt: .036, gap: 12 }, { t: Q.night - .06, dt: .032, gap: 4 }, { t: Q.night + .5, dt: .028, gap: 9 }, { t: Q.sulk - .1, dt: .026, gap: 7 }, { t: Q.sulkE + .16, dt: .05, gap: -1 }]; a.forEach((q, i) => { q.end = q.t + L.chainEnd(q.dt, q.gap); q.up = i ? a[i].t - Math.min(.34, (a[i].t - a[i - 1].end) * .82) : 0; }); return a; });
const day19 = (t) => { const Q = T19(); return along(t, .15, [[Q.r21 - .1, Q.tries2 - Q.r21 + .3, 1.15, E.sio], [Q.tries2 + .2, Q.all2 - Q.tries2, 2, E.sio], [Q.night + .25, Q.sulkE - Q.night - .1, 3.25, E.sio], [Q.sulkE + .15, 1.4, 4, E.sio]]); };
const C19 = (t) => { const Q = T19(); return cam(camPath(t, [960, 540, 1], [[Q.watch - .3, 2.0, [942, 532, 1.035], E.sio], [Q.right - .55, 1.35, [1330, 548, 1.42], E.io], [Q.right + .82, Q.r21 - Q.right - .85, [1392, 556, 1.56], E.sio], [Q.r21 - .02, 1.1, [960, 520, 1.0], E.io], [Q.r22 - .06, 1.25, [1400, 566, 1.5], E.io]])); };
const WK20 = memo('3.19', () => { const Q = T19(), a = Math.max(TRY()[0].end + .36, Q.right + .16); return { up: 80, a, d: .29, X: [336, 500, 655, 810, 965, 1112], end: a + .29 * 5, back: Q.r21 + .12, bd: .62 }; });
const walk20 = (t) => { const w = WK20(), Q = T19(); if (t <= w.a || t >= w.back + w.bd) return { x: 0, y: 0, on: 0 }; if (t < w.end) { const q = (t - w.a) / w.d, i = Math.min(4, Math.floor(q)), u = q - i; return { x: lerp(w.X[i], w.X[i + 1], u) - 336, y: lerp(i ? w.up : 0, w.up, u) + 200 * u * (1 - u), on: clamp(q) }; } const l = 18 * E.sio(seg(t, Q.holds - .26, Q.holds + .06)), x1 = w.X[5] - 336 + l; if (t < w.back) return { x: x1, y: w.up - 5 * Math.exp(-9 * (t - w.end)) * Math.cos(20 * (t - w.end)) + 5 * Math.exp(-9 * (t - w.end)), on: 1 }; const u = seg(t, w.back, w.back + w.bd); return { x: x1 * (1 - u), y: w.up * (1 - u) + 620 * u * (1 - u), on: 1 - u }; };
const DX19 = (t) => { const Q = T19(), a0 = Q.r + .52, a1 = Q.itself + .5, x0 = 1500, x1 = 336; let x = lerp(x0, x1, E.sio(seg(t, a0, a1))); const T9 = TRY(); for (const q of T9) x += 27 * (E.in(seg(t, q.t - .16, q.t)) - E.sio(seg(t, q.t + .02, q.t + .3))) - 16 * (E.sio(seg(t, q.t - .36, q.t - .16)) - E.sio(seg(t, q.t - .16, q.t))); return x + walk20(t).x; };
const hop19 = (t) => { const Q = T19(), j = (a, h, d = .34) => { const u = seg(t, a, a + d); return u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0; }; return j(Q.watch - .06, 34) + j(Q.watch + .3, 14, .24) + j(Q.sulk, 26, .3) + j(TRY()[6].end + .08, 46) + j(TRY()[6].end + .44, 20, .26) + walk20(t).y; };
function shop19(ctx, t, o = {}) {
  const Q = T19(), C = C19(t), z = C.z, W = L.WB, day = day19(t), nt = clamp(1.15 - Math.abs(day - 2.05) * 1.2), T9 = TRY(), k = T9.reduce((a, q, i) => (t >= q.up && i ? i : a), 0), q = T9[k], v = t - q.t;
  ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-C.cx, -C.cy); ctx.drawImage(L.shopPlate(), -420, -210); ctx.restore(); L.shopWin(ctx, C, t, day);
  // the strip: every try leaves a box
  const nb = T9.reduce((a, p) => a + E.sio(seg(t, p.end + .06, p.end + .3)), 0), won = seg(t, T9[6].end + .1, T9[6].end + .55); L.strip3(ctx, C, nb, won);
  // the stones: laid by the disc from right to left, falling, standing up again when its light runs along the bench
  const xd = DX19(t), prev = T9[k - 1], upT = q.up, sweep = (i) => (k ? E.outC(seg(t, upT + .16 * i / W.n, upT + .16 * i / W.n + .16)) : 1); for (let i = W.n - 1; i >= 0; i--) { let a = L.fallOf(i, v, q.dt, q.gap), al = 1; if (k === 0) { if (i === q.gap) continue; const x = W.x0 + i * W.dx + W.w; if (t < Q.itself + .7) { const tl = laid19(i), u = t - tl; if (u < 0) continue; a = 1.45 * (1 - spring(t, tl, { f: 2.6, d: 8 })); } void x; } else { const g0 = prev.gap; if (t < q.t) { const was = i === g0 ? 1.5 : L.fallOf(i, 99, prev.dt, g0); if (i === g0) al = sweep(i) > 0 ? 1 : 0; a = was * (1 - sweep(i)); } if (i === q.gap) { al = 1 - E.sio(seg(t, upT + .02, upT + .14)); if (al <= 0) continue; } if (al <= 0) continue; } L.stone(ctx, C, i, a, { a: al }); }
  if (k && t < upT + .34) { const u = seg(t, upT, upT + .32), x = lerp(W.x0 - 40, W.x0 + W.n * W.dx, u), [X, Y] = C.p(x, W.y); line(ctx, [[X, Y], [X, Y - 170 * z]], '#e8fdff', 4 * z, { a: Math.sin(Math.PI * u) }); glow(ctx, X, Y - 70 * z, 120 * z, P.cyanM, .8 * Math.sin(Math.PI * u), { sy: 1.2 }); }
  // what is missing: its light draws the stone that would have to stand there
  { const w = WK20(), u = E.sio(seg(t, Q.holds - .12, Q.holds + .22)) * (1 - E.sio(seg(t, w.back + .02, w.back + .26))); if (u > 0) { const x0 = W.x0 + T9[0].gap * W.dx, n = 1 - (1 - seg(t, Q.holds - .12, Q.holds + .3)) ** 2, pt = [[x0, W.y], [x0, W.y - W.h], [x0 + W.w, W.y - W.h], [x0 + W.w, W.y]], sg = [116, 25, 116], R = [pt[0]]; let l = 257 * n; for (let i = 0; i < 3 && l > 0; i++) { const k = Math.min(1, l / sg[i]); R.push([lerp(pt[i][0], pt[i + 1][0], k), lerp(pt[i][1], pt[i + 1][1], k)]); l -= sg[i]; } const q = C.m(R), [gx, gy] = C.p(x0 + 12, W.y - 58); glow(ctx, gx, gy, 130 * z, P.cyanM, (.5 + .14 * Math.sin((t - Q.holds) * 7)) * u); line(ctx, q, '#f2feff', 7 * z, { a: .75 * u }); line(ctx, q, '#0f86ad', 3.6 * z, { a: u, dash: [12 * z, 7 * z], cap: 'butt' }); } }
  // the sign knows at once
  const fl = T9.reduce((a, p) => a + (t > p.end ? Math.exp(-3.4 * (t - p.end)) * Math.min(1, (t - p.end) * 14) : 0), 0) + .55 * E.sio(seg(t, Q.away - .05, Q.away + .2)) * (1 - E.sio(seg(t, Q.r21, Q.r21 + .4))) + .4 * won; const [sx, sy] = L.sign3(ctx, C, { flash: Math.min(1, fl), check: won });
  for (const p of T9) { const u = seg(t, p.end - .02, p.end + .16); if (u > 0 && u < 1) { const xa = W.x0 + (p.gap >= 0 ? p.gap : W.n) * W.dx, x = lerp(xa, W.sign[0], u), [X, Y] = C.p(x, W.y - 3); line(ctx, [[X - 90 * z, Y], [X, Y]], '#ffd27a', 6 * z, { a: .9 }); glow(ctx, X, Y, 60 * z, '#ffb23e', .9); } }
  // night falls over everything, a warm lamp stays on over the bench
  if (nt > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= nt; ALL(ctx, '#626bb0'); ctx.restore(); L.shopWin(ctx, C, t, day); }
  { const [lx, ly] = C.p(1130, 76); K.lamp(ctx, lx, ly, .82 * z, t, { on: nt, coneW: 900, coneH: 760, coneA: .8, m: { fill: '#c9774e', lit: '#ffd0a0', shade: '#6b3a40', rim: '#fff0d0' }, cord: '#5a3a44' }); }
  const y = W.y - W.r - hop19(t); if (o.disc !== false) { const [X, Y] = C.p(xd, y), sh = C.p(xd + 20, W.y + 12), hh = Math.min(1, hop19(t) / 46); ctx.save(); ctx.globalAlpha *= .4 * (1 - .5 * hh) * (1 - walk20(t).on); fill(ctx, ell(sh[0], sh[1], 74 * z * (1 - .2 * hh), 9 * z), '#2c1530'); ctx.restore(); K.machine(ctx, X, Y, W.r * z, t, { think: .35 + .5 * Math.max(0, 1 - Math.abs(v - .2) * 2), on: 1, burst: won > 0 ? seg(t, T9[6].end + .1, T9[6].end + 1) : 0 }); }
  // the price of a grade
  const tg = E.out(seg(t, Q.grade2 - .1, Q.grade2 + .3)); if (tg > 0) price22(ctx, t, C, tg); void sx; void sy; shadeLow(ctx, .3, '#241430', 846);
}
const laid19 = (i) => { const Q = T19(), W = L.WB, a0 = Q.r + .52, a1 = Q.itself + .5, x = W.x0 + i * W.dx + 40, u = clamp((1500 - x) / (1500 - 336)); let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (E.sio(m) < u) lo = m; else hi = m; } return lerp(a0, a1, (lo + hi) / 2); };   // the moment the disc has passed place i
function price22(ctx, t, C, u) { const Q = T19(), z = C.z, [sx, sy, s] = L.WB.sign, ax = sx - 34, ay = sy + s / 2 - 10, sw = .16 * Math.exp(-2.2 * Math.max(0, t - Q.grade2)) * Math.sin(8 * (t - Q.grade2)), [X, Y] = C.p(ax - 128, ay + 78 - 40 * (1 - u)); ctx.save(); ctx.globalAlpha *= Math.min(1, u * 3); void X; void Y; L.priceTag(ctx, t, ...C.p(ax, ay), z * .64, sw, [['NEXT', Q.next - .04], ['TO', Q.next + .16], ['NOTHING', Q.noth - .04]], { len: 44, w: 600, h: 132, size: 78 }); ctx.restore(); }
const over1819 = { k: 'fn', lead: .34, dur: .98, fn: (ctx, u, dA, dB, t) => { const e = E.io(u), W0 = 2120, C = cam([960, 540, 1]); ctx.save(); ctx.translate(-W0 * e, 0); quiet(() => meadow(ctx, t, { disc: false })); ctx.restore(); ctx.save(); ctx.translate(W0 * (1 - e), 0); ctx.save(); ctx.beginPath(); ctx.rect(-130, -400, 4200, 1900); ctx.clip(); quiet(() => shop19(ctx, t, { disc: false })); solid(ctx, rrect(-130, -400, 96, 1900), { fill: '#8a5745', light: [-.7, -.4], lit: '#e8b27e', litW: 26, shade: '#4c2c3c', shadeW: 40 }); ctx.restore(); ctx.restore();
  const x = lerp(D18.x, DX19(t), e), r = lerp(D18.r, L.WB.r, e), g = lerp(D18.g, L.WB.y, E.sio(seg(u, .3, .8))); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(x + 26, g + 13, r, 12), '#3a2438'); ctx.restore(); K.machine(ctx, x, g - r, r, t, { think: .5, on: .97 }); void C; shadeLow(ctx, .3, mixc('#3a3040', '#241430', e), lerp(850, 846, e)); } };

const T23 = memo('3.23', (S) => ({ nothE: S.we('nothing', 0, '3.22'), r: S.r('3.23'), prac: S.w('practice'), towels: S.w('towels'), too: S.w('too'), tooE: S.we('too'), r24: S.r('3.24'), robot: S.w('robot', 0, '3.24'), room: S.w('room', 0, '3.24'), some: S.w('somebody', 0, '3.24'), crum: S.w('crumple', 0, '3.24'), again: S.w('again', 0, '3.24'), every: S.w('every', 0, '3.24'), tryy: S.w('try', 0, '3.24'), tryE: S.we('try', 0, '3.24'), r25: S.r('3.25'), grade: S.w('grade', 0, '3.25'), costs: S.w('costs', 0, '3.25'), more: S.w('more', 0, '3.25'), towel: S.w('towel', 0, '3.25'), towelE: S.we('towel', 0, '3.25'), r26: S.r('3.26') }));
const C23 = (t) => { const Q = T23(); return cam(camPath(t, [868, 572, 1.7], [[Q.towels, 1.5, [880, 570, 1.76], E.sio], [Q.r24 - .06, 1.6, [960, 540, 1], E.io], [Q.r25 - .1, 1.3, [930, 470, 1.14], E.io], [Q.towelE - .2, 1.2, [930, 474, 1.17], E.sio]])); };
const B23 = memo('3.23', () => { const Q = T23(); return { land: Q.towels, pull: Q.robot + .22, flat: Q.robot + .74, fold: Q.room + .12, done: Q.room + .72, c1: Q.crum - .02, c1e: Q.crum + .56, p2: Q.crum + .66, f2: Q.crum + .86, d2: Q.again + .16, c2: Q.again + .3, c2e: Q.again + .62, p3: Q.again + .68, f3: Q.again + .78, d3: Q.tryy - .06, c3: Q.tryy + .04, c3e: Q.tryy + .42, p4: Q.r25 + .1, f4: Q.r25 + .42, d4: Q.grade + .28 }; });
function tow23(t) {
  const B = B23(), up = (a, b) => E.sio(seg(t, a, b)); let st = [1, 0, 0], f = -1, wob = 0; const cyc = (p, fl, d) => { if (t < fl) { const u = up(p, fl); st = [1 - u, u, 0]; } else if (t < d) { const v = seg(t, fl, d); f = E.sio(clamp(v / .8)); st = [0, 1, 0]; if (v > .86) { const u = seg(v, .86, 1); f = -1; st = [0, 1 - E.out(u), E.out(u)]; } } else st = [0, 0, 1]; }, crum = (a, b) => { const u = E.sio(seg(t, a + .1, b)); st = [u, 0, 1 - u]; wob = Math.sin(Math.PI * seg(t, a, b)) ** .6; };
  if (t < B.pull) st = [1, 0, 0]; else if (t < B.c1) { if (t < B.flat) cyc(B.pull, B.flat, 1e9); else if (t < B.fold) st = [0, 1, 0]; else cyc(-1, B.fold, B.done); } else if (t < B.c1e) crum(B.c1, B.c1e); else if (t < B.p2) st = [1, 0, 0]; else if (t < B.c2) cyc(B.p2, B.f2, B.d2); else if (t < B.c2e) crum(B.c2, B.c2e); else if (t < B.p3) st = [1, 0, 0]; else if (t < B.c3) cyc(B.p3, B.f3, B.d3); else if (t < B.c3e) crum(B.c3, B.c3e); else if (t < B.p4) st = [1, 0, 0]; else cyc(B.p4, B.f4, B.d4); return { st, f, wob };
}
function grip23(t) { const Q = T23(), B = B23(), [x, y] = L.ST.tow, hi = [x - 40, y - 300], e = E.io, F = (f0, d1, back) => [[f0 - .34, .26, [x - 104, y - 40], e], [f0 - .06, .1, [x - 168, y - 8], e], ...[.2, .4, .6, .8, 1].map((v, i) => { const a = Math.PI * v; return [f0 + (d1 - f0) * .8 * i / 5, (d1 - f0) * .16, [x - 168 * Math.cos(a), y - 14 - 178 * Math.sin(a) - 14 * v], (q) => q]; }), [d1, .22, back, e]];
  const p = along(t, [x - 210, -260], [[Q.robot - .62, .66, [x - 96, y - 74], e], [B.pull - .12, .14, [x - 100, y - 24], e], [B.pull + .04, B.flat - B.pull - .06, [x - 170, y - 8], e], [B.flat, .24, [x - 170, y - 40], e], ...F(B.fold, B.done, hi), ...F(B.f2, B.d2, [x - 10, y - 270]), ...F(B.f3, B.d3, [x - 10, y - 270]), ...F(B.f4, B.d4, [x - 30, y - 210]), [B.d4 + .22, .62, [x - 60, y - 1080], E.in]]);
  const hold = [[B.pull - .02, B.flat], [B.fold - .02, B.done], [B.f2 - .02, B.d2], [B.f3 - .02, B.d3], [B.f4 - .02, B.d4]].some(([a, b]) => t > a && t < b); return { x: p[0], y: p[1], open: hold ? .08 : .5, r: .05 * sway(t, 3) }; }
const HIT23 = memo('3.23', () => { const Q = T23(); return [Q.too + .04, Q.too + .64]; });
const DX23 = (t) => { const Q = T23(), [a, b] = HIT23(); return along(t, L.ST.disc[0], [[Q.towels + .2, a - Q.towels - .2, 936, (u) => u * u * (1.5 - .5 * u)], [a, .28, 850, E.outC], [a + .28, b - a - .28, 938, (u) => u * u], [b, .2, 960, E.outC], [b + .22, .6, L.ST.disc[0], E.io]]); };
const nudge23 = (t) => { const [a, b] = HIT23(), v = t - a; return (v > 0 ? 1.5 * Math.exp(-5.5 * v) * Math.sin(17 * v) : 0) + 1.1 * E.outC(seg(t, b, b + .2)) * (1 - E.sio(seg(t, b + .22, b + .42))) + (t > b + .42 ? -.4 * Math.exp(-6 * (t - b - .42)) * Math.sin(16 * (t - b - .42)) : 0); };
const X24 = (t) => { const Q = T23(), B = B23(); return along(t, 2020, [[Q.some - .98, 1.46, 1384, (q) => 1 - (1 - q) ** 1.7], [B.c1e + .04, .36, 1452, E.sio], [B.c2 - .17, .26, 1384, E.sio], [B.c3e + .1, .46, 1462, E.sio]]); };
function stage23(ctx, t, o = {}) {
  const Q = T23(), C = C23(t), z = C.z, B = B23(), [tx, ty] = L.ST.tow; ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-C.cx, -C.cy); ctx.drawImage(L.limboPlate(), -420, -210); ctx.restore(); L.roomFold(ctx, C, seg(t, Q.room - .5, Q.room + .5)); L.table3(ctx, C);
  const T0 = tow23(t), g = grip23(t); ctx.save(); { const nd = t < Q.robot + .2 ? nudge23(t) : 0; if (nd) { const [a, b] = C.p(tx, ty); ctx.translate(a, b); ctx.transform(1 - .07 * nd, 0, -.2 * nd, 1 + .06 * nd, 0, 0); ctx.translate(-a, -b); } const X = C.p(tx, ty)[0]; ctx.translate(2 * X, 0); ctx.scale(-1, 1); } if (t > B.land - .02) { if (T0.f >= 0) L.towelFold(ctx, C, tx, ty, T0.f); else { const sq = t < Q.robot ? .14 * Math.exp(-6 * (t - B.land)) * Math.cos(16 * (t - B.land)) : 0; ctx.save(); if (sq) { const [a, b] = C.p(tx, ty); ctx.translate(a, b); ctx.scale(1 + sq * .6, 1 - sq); ctx.translate(-a, -b); } L.towel3(ctx, C, tx, ty, T0.st, t, T0.wob); ctx.restore(); } }
  else if (t > B.land - .62) { const u = seg(t, B.land - .62, B.land), y = lerp(-330, ty - 84, u * u * .8 + u * .2), w = lerp(250, 200, u), h = lerp(270, 96, u ** 3), k = .16 * Math.sin(u * 7); L.cloth4(ctx, C.m([[tx - w / 2 + 40 * k, y - 20 * k], [tx + w / 2 + 40 * k, y + 20 * k], [tx + w / 2 - 60 * k, y + h + 30 * k], [tx - w / 2 - 60 * k, y + h - 30 * k]]), t, { amp: .07, sp: 7 }); } ctx.restore();
  // the hand of the robot
  if (t > Q.robot - .7) { const [X, Y] = C.p(g.x, g.y); L.gripper(ctx, X, Y, .6 * z, t, { ...g, arm: [X - 70 * z, -420], think: .5 }); }
  // somebody
  if (t > Q.some - .98) { const H = 560, x = X24(t), sp = (X24(t + .04) - X24(t - .04)) / .08, wk = E.sio(clamp(Math.abs(sp) / 250)), wob = T0.wob, on = Math.max(E.sio(seg(t, B.c1 - .34, B.c1)) * (1 - E.sio(seg(t, B.c1e, B.c1e + .26))), E.sio(seg(t, B.c2 - .15, B.c2 + .06)) * (1 - .6 * E.sio(seg(t, B.c2e, B.c2e + .14)) * (1 - E.sio(seg(t, B.c3 - .16, B.c3)))) * (1 - E.sio(seg(t, B.c3e, B.c3e + .34)))), S = 14.5, [px, py] = C.p(x, 850); ctx.save(); ctx.globalAlpha *= .36; fill(ctx, ell(px + 8, py + 2, 96 * z, 11 * z), '#3a2030'); ctx.restore();
    const work = (tt, q) => { const r = JSON.parse(JSON.stringify(K.POSES.stand(tt, q))); r.sh = [13.4, -68.6]; r.neck = [16.2, -71.4]; r.head = [21.4, -82]; r.back = [-4.4, -58.6]; r.belly = [12.4, -45.6]; const j = wob, ph = tt * 21; r.wN = [35 + 3.2 * j * Math.sin(ph), -43.6 + 3.2 * j * Math.cos(ph * 1.1)]; r.wF = [39 - 3.2 * j * Math.sin(ph + .6), -44 + 3.2 * j * Math.sin(ph * 1.1)]; const el = (w, b) => ik(r.sh[0], r.sh[1] + 2, w[0], w[1], 17, 16.5, b), e1 = el(r.wN, 1), e2 = el(r.wF, 1); r.eN = e1.j; r.wN = e1.e; r.eF = e2.j; r.wF = e2.e; return r; };
    K.person(ctx, px, py, H * z, t, { wear: 'd3rose', hair: 'bun', dir: -1, pose: L.mixPose(L.mixPose(K.POSES.stand, K.POSES.walk, wk), work, on), stride: S * lerp(.45, 1, clamp(Math.abs(sp) / 420)), phase: (2020 - x) / (3.333 * S / 100 * H), light: [-.4, -.85], rim: '#fff3da', rimA: .8, look: -.1 * on, skin: L.SK4.tan }); }
  // the disc on the table: it watches, on "robot" it lends its light to the hand
  if (o.disc !== false) { const dr = L.ST.disc[1], dx = DX23(t), [X, Y] = C.p(dx, L.ST.table[2] - dr); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(X + 12 * z, Y + dr * z + 5 * z, 56 * z, 7 * z), '#4a2430'); ctx.restore(); K.machine(ctx, X, Y, dr * z, t, { think: .3 + .35 * E.sio(seg(t, Q.towels + .2, Q.too)) * (1 - E.sio(seg(t, Q.r24 + .1, Q.r24 + .5))) + .5 * E.sio(seg(t, Q.robot - .1, Q.robot + .2)), on: 1 }); }
  // what a grade costs here
  if (t > Q.r25) grade25(ctx, t, C); shadeLow(ctx, .42, '#33203c', 846);
}
const G25 = { x: 930, y: 150, s: 150 }, BIG = { w: 468, h: 256, x: 930, y: 262 };
const big25 = (t) => { const Q = T23(), a = Q.more - .02, d = E.in(seg(t, a - .34, a)), sp = t > a ? shake(t, a, { f: 3.2, d: 5, a: 13 }) : 0; return { x: BIG.x, y: BIG.y - 620 * (1 - d) + sp, on: t > a - .34, r: t > a ? .03 * Math.exp(-3 * (t - a)) * Math.sin(9 * (t - a)) : 0 }; };
const COIN25 = (() => { const o = []; for (let i = 0; i < 15; i++) o.push([-168 + (i % 5) * 84, -62 + Math.floor(i / 5) * 72 + 14]); return o; })();
function grade25(ctx, t, C) {
  const Q = T23(), z = C.z, dn = E.io(seg(t, Q.r25 + .02, Q.grade + .02)), y = lerp(-220, G25.y, dn), [X, Y] = C.p(G25.x, y), s = G25.s * z, b = big25(t); line(ctx, [[X, -200], [X, Y - s / 2]], '#7a5a4a', 4 * z); K.paper(ctx, X, Y, s, s, { lift: .12, shadow: '#6a5a4a', col: ['#fffbe2', '#fbeecb', '#dcc08c'] }); const fl = Math.exp(-3 * Math.max(0, t - Q.grade)) * E.out(seg(t, Q.grade - .02, Q.grade + .1)); if (fl > 0) { glow(ctx, X, Y, 150 * z, '#ffb23e', .6 * fl); fill(ctx, rrect(X - 41 * z, Y - 41 * z, 82 * z, 82 * z, 3), rgba('#ffc65c', .4 * fl)); } tickbox(ctx, X, Y, 82 * z, 1, { seed: 77, w: 6.6 * z });
  if (b.on) { const [bx, by] = C.p(b.x, b.y), top = [X, Y + s / 2 - 6 * z]; for (const k of [-1, 1]) line(ctx, [top, [bx + k * 40 * z, by + 16 * z]], '#7a5a4a', 3.4 * z); ctx.save(); ctx.translate(bx, by); ctx.rotate(b.r); ctx.scale(z, z); L.bigTag(ctx, BIG.w, BIG.h, () => COIN25.forEach(([cx, cy]) => L.coin3(ctx, cx, BIG.h / 2 + cy, 29))); ctx.restore(); }
  const u = E.out(seg(t, Q.towel - .06, Q.towel + .24)); if (u > 0) { const [tx, ty] = C.p(L.ST.tow[0] + 62, L.ST.tow[1] - 40), sw = .12 * Math.exp(-2.6 * (t - Q.towel)) * Math.sin(9 * (t - Q.towel)); ctx.save(); ctx.globalAlpha *= Math.min(1, u * 3); L.priceTag(ctx, t, tx, ty, z * .82 * lerp(.6, 1, u), sw + .04, [], { w: 118, h: 76, len: 38, draw: (c, w, h) => { for (const k of [0, 1]) L.coin3(c, w / 2 - 20 + k * 40, h / 2 + 10, 16); } }); ctx.restore(); }
}
const over2223 = { k: 'fn', lead: .48, dur: 1.06, fn: (ctx, u, dA, dB, t) => { const e = E.ioC(u), D = 1190; ctx.save(); ctx.translate(0, -D * e); quiet(() => dA(ctx)); solid(ctx, rrect(-400, 1096, 2800, 96), { fill: '#7d4c3c', light: [0, -1], lit: '#e0a271', litW: 16, shade: '#3c2234', shadeW: 34 }); ctx.restore(); ctx.save(); ctx.translate(0, D * (1 - e)); ctx.beginPath(); ctx.rect(-600, 0, 3200, 2400); ctx.clip(); quiet(() => stage23(ctx, t, { disc: false })); ctx.restore(); if (e > .02) { ctx.save(); ctx.globalAlpha *= .5; fill(ctx, rrect(-400, D * (1 - e), 2800, 26), '#3c2234'); ctx.restore(); }
  const C = C23(t), z = C.z, [dx, dr] = L.ST.disc, [X, Y1] = C.p(dx, L.ST.table[2] - dr), f = seg(u, .2, .66), y = lerp(-170, Y1, f * f), bo = u > .66 ? 36 * z * Math.abs(Math.sin((u - .66) / .2 * Math.PI)) * (u < .86 ? 1 : .3 * Math.max(0, 1 - (u - .86) / .14)) : 0; K.machine(ctx, X, y - bo, dr * z, t, { think: .3, on: 1 }); shadeLow(ctx, lerp(.3, .42, e), mixc('#241430', '#33203c', e), 846); } };

const T26 = memo('3.26', (S) => ({ r: S.r('3.26'), ind: S.w('independent'), test: S.w('testers'), found: S.w('found'), rough: S.w('rough'), pat: S.w('pattern'), patE: S.we('pattern'), page: S.w('page'), fill: S.w('filled'), far: S.w('far'), farE: S.we('far'), r27: S.r('3.27'), cheap: S.w('cheaper', 0, '3.27'), grade: S.w('grade', 0, '3.27'), soon: S.w('sooner', 0, '3.27'), chk: S.w('checkmark', 0, '3.27'), chkE: S.we('checkmark', 0, '3.27'), r28: S.r('3.28'), mach: S.w('machines', 0, '3.28'), take: S.w('take', 0, '3.28'), rie: S.w('riemann', 0, '3.28'), hyp: S.w('hypothesis', 0, '3.28'), hypE: S.we('hypothesis', 0, '3.28'), cant: S.w("can't", 0, '3.28'), trust: S.w('trusted', 0, '3.28'), lau: S.w('laundry', 0, '3.28'), lauE: S.we('laundry', 0, '3.28'), r29: S.r('3.29') }));
const V26 = (t) => { const Q = T26(); return L.eye3(L.viewPath(t, { x: 0, y: 0, h: 0, D: 2200, pitch: 90, yaw: 0, z: 1.6, cx: 960, cy: 540 }, [[Q.r + .24, 1.3, { z: .955, pitch: 63, y: -105 }, E.io], [Q.patE, 2.3, { z: .985, x: 24 }, E.sio], [Q.r27 - .46, 1.46, { pitch: 14, yaw: -28, D: 1480, z: 1, x: -20, y: 30, h: 190, cy: 640 }, E.io], [Q.grade, 2.5, { x: 90, y: 80, h: 270 }, E.sio], [Q.r28 - .42, 1.2, { pitch: 4, yaw: -23, cy: 700 }, E.io]])); };
const SUNAZ = 42 * RAD, SH26 = [-1.25 * Math.sin(SUNAZ), -1.25 * Math.cos(SUNAZ)];
const HOP = memo('3.26', () => { const Q = T26(), d = [.17, .19, .22, .25, .28, .32], o = [Q.chk + .03]; for (let i = 5; i >= 0; i--) o.unshift(o[0] - d[i]); return { at: o }; });
const FALL = memo('3.26', () => { const Q = T26(), s = L.DOTS.slice().sort((a, b) => a.y - b.y), at = {}; s.forEach((d, i) => { at[d.i] = i < 15 ? lerp(Q.test + .34, Q.pat - .02, i / 14) : lerp(Q.page + .04, Q.far + .16, (i - 15) / (s.length - 16)); }); return at; });
const COINAT = (() => { const o = []; const g = [10, 5, 0, 11, 6, 1, 12, 7, 2, 13, 8, 3, 14, 9, 4]; let k = 0; L.CHART.stacks.forEach(([X, n]) => { for (let l = 0; l < n; l++) { const [cx, cy] = COIN25[g[k]]; o.push({ x0: cx, y0: -cy, x: X + l * 4 + 2 * Math.sin(k * 2.4), y: L.CHART.axis.coinY + l * 9, z: l * 17, l, k }); k++; } }); return o; })();
const grown = (t, d) => { const Q = T26(); return d.h * E.outC(seg(t, Q.r27 - .16, Q.r27 + .14 + d.h / 560)); };
const wave = (t, y) => { const h = HOP().at, p = L.CHART.path; let i = 0; while (i < 5 && y > p[i + 1][1]) i++; return lerp(h[i], h[i + 1], clamp((y - p[i][1]) / (p[i + 1][1] - p[i][1]), -.6, 1.2)); };
const topZ = (h) => h + 14 + L.TOKR * 1.92;
function ball27(t) { const Q = T26(), H = HOP().at, P3 = L.CHART.path.map(([x, y]) => [x, y, topZ(L.CHART.h(y)) + 34]); if (t < H[0]) { const u = seg(t, H[0] - .52, H[0]); return [lerp(-1080, P3[0][0], u), lerp(-300, P3[0][1], u), lerp(420, P3[0][2], u) + 260 * u * (1 - u) * 2.2]; } for (let i = 0; i < 6; i++) if (t < H[i + 1]) { const u = seg(t, H[i], H[i + 1]), d = H[i + 1] - H[i]; return [lerp(P3[i][0], P3[i + 1][0], u), lerp(P3[i][1], P3[i + 1][1], u), lerp(P3[i][2], P3[i + 1][2], u) + 4 * (60 + 330 * d) * u * (1 - u)]; } const v = t - H[6]; return [P3[6][0], P3[6][1], P3[6][2] + 26 * Math.abs(Math.sin(v * 9)) * Math.exp(-4.5 * v)]; }
function sky26(ctx, C, t) { if (C.hor < -190) return; const hy = C.hor; fill(ctx, rrect(-1920, -1080, 5760, hy + 1090), grad(ctx, 0, -120, 0, hy, '#b9b4dc', [.5, '#ecc9bd'], [1, '#ffe2ac'])); const x = C.X0 + C.F * Math.tan(SUNAZ + C.v.yaw * RAD), e = clamp((14 - C.v.pitch) / 10), y = hy - lerp(96, 236, e), r = lerp(172, 186, e); glow(ctx, x, y, 560, '#ff9d5c', .26); speckR(ctx, x, y, r, r + 420, '#ffe0a8', .6, { soft: .4, grain: .6 }); fill(ctx, circ(x, y, r), '#fff6da'); clipTo(ctx, circ(x, y, r), () => speck(ctx, x, y + r, x, y - r * .4, '#ffd896', .8)); }
function chart26(ctx, t, o = {}) {
  const Q = T26(), C = V26(t), A = L.CHART.axis, ink = '#33407e'; sky26(ctx, C, t); if (o.lawn > 0) L.hills3(ctx, C.hor, E.sio(seg(o.lawn, .1, 1))); L.graph3(ctx, C);
  const low = clamp((52 - C.v.pitch) / 34); if (low > 0) { const hy = C.hor; ctx.save(); ctx.globalAlpha *= low; ctx.beginPath(); ctx.rect(-400, hy, 2800, 1600); ctx.clip(); speck(ctx, 0, hy, 0, hy + 200, '#ffe3b4', .7); const x = C.X0 + C.F * Math.tan(SUNAZ + C.v.yaw * RAD); glow(ctx, x, hy, 700, '#ff9d5c', .3, { sy: .3 }); ctx.restore(); }
  if (o.lawn > 0) L.lawn3(ctx, C.hor, o.lawn); ctx.save(); ctx.globalAlpha *= 1 - clamp((o.lawn || 0) * 1.6);
  // the band a pencil would draw round it
  const bu = E.sio(seg(t, Q.rough - .1, Q.pat + .12)); if (bu > 0) { const n = 26, up = [], dn = []; for (let i = 0; i <= n; i++) { const u = i / n * bu, x = lerp(-706, 712, u), y = lerp(-236, 336, u ** 1.12), w = 112 + 14 * Math.sin(u * 9 + 1) + 7 * Math.sin(u * 23), e = Math.min(1, (bu - u) * 9 + .55) * Math.min(1, u * 9 + .5); up.push([x - 42 * e, y + w * e]); dn.push([x + 42 * e, y - w * e]); } fill(ctx, poly(L.poly3(C, [...up, ...dn.reverse()])), rgba('#ffc45e', .42)); }
  // axes
  const ax = E.io(seg(t, Q.r + .62, Q.r + 1.3)); if (ax > 0) { const st = (a, b) => { const e = [lerp(a[0], b[0], ax), lerp(a[1], b[1], ax)], p = C.p(...a), q = C.p(...e), k = (p[2] + q[2]) / 2; line(ctx, [p, q], ink, 5.5 * k); const L0 = Math.hypot(e[0] - a[0], e[1] - a[1]), d = [(e[0] - a[0]) / L0, (e[1] - a[1]) / L0]; for (const s1 of [-1, 1]) line(ctx, [q, C.p(e[0] - d[0] * 26 + s1 * d[1] * 15, e[1] - d[1] * 26 - s1 * d[0] * 15)], ink, 5.5 * q[2]); }; if (C.dep(A.x0, A.y0) > C.D * .24) { st([A.x0, A.y0], [A.x1, A.y0]); st([A.x0, A.y0], [A.x0, A.y1]); } }
  const la = E.sio(seg(t, Q.found - .1, Q.found + .3)); if (la > 0 && low < .75) { ctx.save(); ctx.globalAlpha *= la * (1 - low / .75); L.type3(ctx, C, 'PRICE OF THE GRADE', 0, -424, { size: 36, font: 'sans', weight: 600, track: .08, col: ink, align: 'center' }); L.type3(ctx, C, 'TIME TO THE CHECKMARK', A.x0 - 8, A.y1 + 30, { size: 36, font: 'sans', weight: 600, track: .08, col: ink }); ctx.restore(); }
  if (low < .75) { ctx.save(); ctx.globalAlpha *= 1 - low / .75; L.on3(ctx, C, -650, 238, (c) => { K.rise(c, t, [['ROUGH', Q.rough - .04], ['PATTERN', Q.pat - .04]], 0, 0, { size: 98, col: '#1b2358' }); K.source(c, t, Q.patE - .1, 'METR, NOVEMBER 2026', 4, 46, { size: 28, col: ink }); }); ctx.restore(); }
  ctx.restore();
  // shadows, then everything from the back to the front
  const up = E.io(seg(t, Q.r27 - .3, Q.r27 + .72)), F = FALL(), H = HOP().at, sink = o.sink || 0, items = [], sh = [], a3 = HAND26(t); for (const d of L.DOTS) { const tl = F[d.i], byHand = a3.own[d.i]; let x = d.x, y = d.y, z = 0; if (byHand) { if (t < byHand.t0) continue; [x, y] = byHand.at; } else { if (t < tl - .36) continue; const u = seg(t, tl - .36, tl); z = 250 * (1 - u * u) + (t > tl ? 26 * Math.abs(Math.sin((t - tl) * 15)) * Math.exp(-9 * (t - tl)) : 0); } const h = grown(t, d) * (1 - sink), tf = d.path >= 0 ? H[d.path] : wave(t, d.y), fl = t > tf ? Math.exp(-2.6 * (t - tf)) * (d.path >= 0 ? 1 : .55) : 0, dep = C.dep(x, y, 0); if (sink > .96) continue; items.push({ dep, draw: () => L.token3(ctx, C, { ...d, x, y }, { h, lift: z, up, flash: fl, light: [1, 0] }) }); sh.push([x, y, h + 10 + 70 * up, L.TOKR * lerp(1, .84, up), z]); }
  const cs = COINAT.map((c) => { const t0 = Q.r + .34 + c.l * .09 + (c.k % 5) * .03, u = E.io(seg(t, t0, t0 + .56)), a = 4 * 150 * u * (1 - u); return { x: lerp(c.x0, c.x, u), y: lerp(c.y0, c.y, u), z: lerp(0, c.z, u) + a, l: c.l }; }); if (sink < .5) for (const c of cs) { items.push({ dep: C.dep(c.x, c.y, 0) - c.l * .5 - .1, draw: () => L.coinAt(ctx, C, c.x, c.y, c.z) }); if (o.first !== true || c.z > 1) sh.push([c.x, c.y, 17, 29, c.z]); }
  L.shade3(ctx, C, sh, SH26, low > 0 ? mixc('#6a4a5c', '#7d4a62', low) : '#6a4a5c', lerp(.3, .42, low)); const b = ball27(t), bOn = t > H[0] - .54 && o.ball !== false; if (bOn) { const zz = 0; L.shade3(ctx, C, [[b[0], b[1], 1, 30, b[2] - zz]], SH26, '#5c3c66', .3); }
  if (bOn) items.push({ dep: C.dep(b[0], b[1], 0) - 30, draw: () => { const p = C.p(...b); K.machine(ctx, p[0], p[1], 36 * p[2], t, { think: .5, on: 1 }); } });
  items.sort((p, q) => q.dep - p.dep).forEach((q) => q.draw()); if (o.hands !== false) a3.draw(ctx, C, t); if (sink < .6) shadeLow(ctx, lerp(.3, .42, low) * (1 - sink / .6), '#4a2a4a', 850);
}
const TESTERS = [[L.SK4.deep, L.SLEEVED('#8a86bf', '#d6d0ee', '#4f4a86', '#3c3868')], [L.SK4.tan, L.SLEEVED('#7f9f86', '#cfe0c0', '#48665e', '#38504c')], [L.SK4.light, L.SLEEVED('#c17a62', '#f3c2a0', '#7a4450', '#5c3442')]];
const HAND26 = (t) => { const Q = T26(), J = [{ i: 1, from: [-1240, -330], t0: Q.ind + .5, sl: 'd3sage', m: 1, r: 1.25, back: [-1300, -420] }, { i: 15, from: [330, 1150], t0: Q.ind + .66, sl: 'd3lilac', m: 0, r: 3.3, back: [380, 1280] }, { i: 20, from: [1290, -60], t0: Q.ind + .82, sl: 'd3clay', m: 2, r: -1.2, back: [1360, -160] }, { i: 21, from: [1280, 40], t0: Q.fill - .5, sl: 'd3clay', m: 2, r: -1.2, back: [1330, -120] }], own = {}, hs = []; for (const j of J) { const d = L.DOTS[j.i], u = E.io(seg(t, j.t0, j.t0 + .72)), v = E.io(seg(t, j.t0 + .86, j.t0 + 1.5)), p = [lerp(j.from[0], d.x, u), lerp(j.from[1], d.y, u)]; own[j.i] = { t0: j.t0, at: p }; if (t > j.t0 && t < j.t0 + 1.52) hs.push({ ...j, p: [lerp(p[0], j.back[0], v), lerp(p[1], j.back[1], v)], lift: 60 * Math.sin(Math.PI * Math.min(1, v * 1.4)) * (v > 0 ? 1 : 0), press: 1 - seg(v, 0, .2) }); }
  return { own, draw: (ctx, C, tt) => { for (const h of hs) { const q = C.p(h.p[0], h.p[1], 16 + h.lift); K.hand(ctx, 'point', q[0], q[1], 1.0, tt, { r: h.r, m: TESTERS[h.m][0], sl: TESTERS[h.m][1], light: [.55, -.8], press: h.press, sleeveLen: 1300 }); } } }; };
const over2526 = { k: 'fn', lead: .42, dur: .86, fn: (ctx, u, dA, dB, t) => { const CA = C23(t), b = big25(t), p = CA.p(b.x, b.y + BIG.h / 2), QA = { x: p[0], y: p[1], w: BIG.w * CA.z, h: BIG.h * CA.z }, z = V26(t).v.z, QB = { x: 960, y: 540, w: BIG.w * z, h: BIG.h * z }; K.match(ctx, u, QA, QB, (x) => quiet(() => dA(x)), asOne(u, .22, (x) => quiet(() => dB(x))), { open: [.3, 1] }); const e = E.io(u); shadeLow(ctx, lerp(.42, .3, e), mixc('#33203c', '#4a2a4a', e), lerp(846, 850, e)); } };

const SX28 = (t) => { const Q = T26(); return along(t, -190, [[Q.r28 - .3, .98, 968, E.io], [Q.mach, 1.3, 1016, E.sio], [Q.cant - .24, 1.15, 812, E.io]]); }, SL28 = 52, LX28 = 420;
const ball28 = (t) => { const Q = T26(), A = V26(t).p(...ball27(t)), e = E.io(seg(t, Q.r28 - .4, Q.r28 + .56)), sx = SX28(t), r1 = lerp(120, 100, E.io(seg(t, Q.cant - .1, Q.cant + .9))); return [lerp(A[0], Math.max(sx, 520), e), lerp(A[1], 486, e) - 120 * Math.sin(Math.PI * e) * .6, Math.exp(lerp(Math.log(36 * A[2]), Math.log(r1), e))]; };
function wash28(ctx, t, dy) {
  const Q = T26(), X = 1470, gy = 764; ctx.save(); ctx.translate(0, dy); const cl = [[-40, 2], [-150, 90]], sh = (pts) => fill(ctx, poly(pts), rgba('#3b4a4a', .34)); ctx.save(); ctx.beginPath(); ctx.rect(-400, 610, 2800, 700); ctx.clip(); sh([[1074, 830], [1096, 830], [860, 1090], [820, 1090]]); sh([[812, 690], [1040, 690], [760, 1000], [440, 1000]]); sh([[1128, 690], [1316, 690], [1080, 1000], [820, 1000]]); sh([[1660, 684], [1830, 684], [1660, 940], [1420, 940]]); ctx.restore();
  // the washing, lit from behind
  const cloths = ['#fff8e6', '#f6e2c8', '#b79cb8']; L.pole3(ctx, 1085, 214, 836); L.pole3(ctx, 1905, 214, 836); line(ctx, Array.from({ length: 90 }, (_, i) => { const x = 560 + i * 16; return [x, L.lineY(x)]; }), '#8a6a66', 4.5);
  const sheet3 = (x0, x1, y1, ph) => { L.cloth4(ctx, [[x0, L.lineY(x0) - 6], [x1, L.lineY(x1) - 6], [x1 + 8 * sway(t, ph), y1], [x0 + 8 * sway(t, ph), y1 + 8]], t, { c: cloths, band: false, amp: .035, sp: 1.3, ph }); L.peg(ctx, x0 + 18, L.lineY(x0 + 18)); L.peg(ctx, (x0 + x1) / 2, L.lineY((x0 + x1) / 2)); L.peg(ctx, x1 - 18, L.lineY(x1 - 18)); }; sheet3(816, 1040, 660, 0); sheet3(1130, 1312, 624, 2.2); L.shirt3(ctx, 1746, L.lineY(1746) + 4, 1.12, t, { ph: 1 });
  // the hand: into the basket, up, onto the line
  const g = along(t, 0, [[Q.trust - .12, Q.lau - Q.trust + .06, 1, E.io]]), top = L.lineY(X) + 2, on = t >= Q.lau - .06, ox = X + 34 * Math.sin(Math.PI * g), oy = lerp(622, top + 10, g), sw = on ? .16 * Math.exp(-1.5 * (t - Q.lau)) * Math.sin(6.4 * (t - Q.lau) + .5) : .13 * Math.sin(Math.PI * g) , hk = [ox, on ? top + 12 : oy]; if (g > .02) L.mini(ctx, hk[0], hk[1], .92, sw, { lag: -.5 * sw });
  // basket on the grass
  ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(X - 26, gy + 2, 170, 16), '#2f4038'); ctx.restore(); const lump = (x, y, w, h, c) => solid(ctx, blob([[x - w, y], [x - w * .7, y - h * .8], [x, y - h], [x + w * .7, y - h * .7], [x + w, y]], .9), { fill: c[1], light: [.6, -.8], lit: c[0], litW: 16, shade: c[2], shadeW: 22 }); lump(X - 56, 652, 62, 50, cloths); lump(X + 52, 652, 66, 42, ['#e6eeff', '#b9c8ec', '#6f7db4']); if (g < .02) lump(X + 2, 650, 34, 36, [K.COAT.lit, K.COAT.fill, K.COAT.shade]); L.basket3(ctx, X, gy, 250, 122);
  if (t > Q.cant - .4) { const dn = E.io(seg(t, Q.cant - .34, Q.cant + .4)), aw = E.in(seg(t, Q.lau + .2, Q.lau + .95)), gx = lerp(lerp(X + 190, X, dn), hk[0], g > 0 ? 1 : 0) + 150 * aw, gyy = lerp(lerp(-160, 622, dn), hk[1], g > 0 ? 1 : 0) - 3 - 520 * aw; const open = t < Q.cant + .34 ? .55 : on ? lerp(.06, .6, E.out(seg(t, Q.lau, Q.lau + .2))) : .06; L.gripper(ctx, gx, gyy, .56, t, { open, r: .07 * sway(t, 2) - .1 * (1 - dn), arm: [gx + 150, -700], think: .5, light: [.6, -.7] }); }
  ctx.restore();
}
const bead28 = (i) => { const Q = T26(); return lerp(Q.r28 + .2, Q.take - .34, (8 - i) / 8); }, tap28 = (t) => { let a = 0; for (let i = 0; i < 9; i++) { const v = seg(t, bead28(i) - .06, bead28(i) + .11); a += Math.sin(Math.PI * v); } return -a; };
function night28(ctx, t, sx) {
  const Q = T26(), e = (y) => sx + SL28 * (540 - y) / 540, q = poly([[-2000, -400], [e(-400), -400], [e(1500), 1500], [-2000, 1500]]), dx = .28 * (sx - 1016), X = LX28 + dx, gy = 752; clipTo(ctx, q, () => {
    ctx.fillStyle = grad(ctx, 0, -60, 0, 1140, '#0a1140', [.6, '#14236a'], [1, '#1b2f80']); ctx.fillRect(-1920, -1080, 5760, 3240); K.stars(ctx, t, { a: .8, dx: dx * .5 }); fill(ctx, rrect(-1920, gy, 5760, 900), grad(ctx, 0, gy, 0, gy + 300, '#1a2a74', '#0b1140')); line(ctx, [[-1920, gy], [3840, gy]], '#7f9be6', 2.2, { a: .5 });
    const bm = E.sio(seg(t, Q.take - .1, Q.take + .34)), up = seg(t, Q.rie - .12, Q.hyp + .3), st = E.back(seg(t, Q.hyp + .22, Q.hyp + .5), 1.5), y0 = 640, y1 = 176, ly = lerp(y0, y1, E.sio(up)); glow(ctx, X, gy, 420, '#c9782a', .3 * up, { sy: .3 }); line(ctx, [[X, y0], [X, y1 + 26]], '#4b5aa6', 9); if (up > 0) { for (const [w, a] of [[22, .13], [34, .09], [54, .06]]) line(ctx, [[X, y0], [X, ly]], '#ffa83a', w, { a }); line(ctx, [[X, y0], [X, ly]], '#ffc85c', 10); }
    solid(ctx, circ(X, 700, 25), { fill: mixc('#5a69b4', '#ffc85c', Math.max(up > 0 ? 1 : 0, bm)), light: [.5, -.8], lit: '#fff6d8', litW: 14, shade: '#a8662c', shadeW: 16 }); for (let i = 0; i < 9; i++) { const y1b = 598 - i * 45 - 9 * Math.sin(i * 2.1), s0 = bead28(i), y = lerp(646, y1b, E.outC(seg(t, s0, s0 + .52))), u = up > 0 ? E.out(seg(ly, y + 26, y - 6)) : 0; if (t < s0) continue; ctx.save(); ctx.globalAlpha *= clamp((t - s0) / .08); fill(ctx, circ(X, y, 14), mixc('#6b7ac2', '#fff8e0', u)); fill(ctx, circ(X, y, 7), mixc('#1b2a70', '#e09a34', u)); ctx.restore(); if (u > 0) glow(ctx, X, y, 56, '#fff0c0', .45 * u); }
    if (st > 0) { glow(ctx, X, y1, 330, '#ffd98a', .7 * Math.min(1, st)); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4, r1 = (i % 2 ? 58 : 128 + 10 * sway(t, 1, 2)) * st, w = i % 2 ? 6 : 9; for (const k of [-1, 1]) fill(ctx, poly([[X + Math.cos(a) * r1 * k, y1 + Math.sin(a) * r1 * k], [X - Math.sin(a) * w, y1 + Math.cos(a) * w], [X + Math.sin(a) * w, y1 - Math.cos(a) * w]]), '#fff4cf'); } fill(ctx, circ(X, y1, 24 * st), '#fffdf0'); }
    // a man and a machine, as in November
    ctx.save(); ctx.globalAlpha *= .5; fill(ctx, ell(X - 92, gy + 5, 84, 10), '#060a26'); ctx.restore(); K.person(ctx, X - 92, gy, 316, t, { pose: 'stand', wear: 'd3steel', skin: K.SKIN.dusk, hair: 'short', dir: 1, light: [.8, -.5], rim: '#ffc870', rimA: .5 + .5 * up, look: lerp(lerp(-.05, .3, E.sio(seg(t, bead28(8), bead28(8) + .5))), .75, E.sio(up)), hand: [26.5, -45 + 2.2 * tap28(t)] });
    if (bm > 0) { const [bx, by, br] = ball28(t), p = curveOpen([[bx - br * .9, by + 20], [(bx + X) / 2 + 40, (by + 640) / 2 + 60], [X + 12, 650]], 12), n = Math.max(2, Math.round(p.length * bm)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; line(ctx, p.slice(0, n), '#8fe6ff', 7, { a: .85 }); line(ctx, p.slice(0, n), '#8fe6ff', 20, { a: .16 }); ctx.restore(); if (bm > .9) glow(ctx, X + 8, 650, 80, '#8fe6ff', .6); }
    K.rise(ctx, t, [['RIEMANN', Q.rie - .04], ['HYPOTHESIS', Q.hyp - .02]], X, 826, { size: 33, font: 'sans', weight: 600, track: .1, align: 'center', col: '#ffe2a0' });
  }); line(ctx, [[e(-60), -60], [e(1140), 1140]], '#fff3d2', 5, { a: .95 });
}
function poster28(ctx, t, o = {}) {
  const Q = T26(), C = V26(t), u = o.u ?? 1; if (u < 1) chart26(ctx, t, { sink: E.io(seg(u, 0, .62)), lawn: E.sio(seg(u, .12, .72)), ball: false, hands: false }); else { sky26(ctx, C, t); L.hills3(ctx, C.hor, 1); L.lawn3(ctx, C.hor, 1); }
  wash28(ctx, t, 1000 * (1 - E.outQ(seg(u, .3, 1)))); K.rise(ctx, t, [['YOUR', Q.lau - .3], ['LAUNDRY', Q.lau - .04]], 1470, 826, { size: 33, font: 'sans', weight: 600, track: .1, align: 'center', col: '#fff6dc' }); shadeLow(ctx, .3 * E.sio(clamp(u * 1.8)), '#22352c', 880); const sx = SX28(t); if (sx > -180) night28(ctx, t, sx);
  const [bx, by, br] = ball28(t); K.machine(ctx, bx, by, br, t, { think: .35 + .5 * E.sio(seg(t, Q.take - .2, Q.rie)), on: 1 });
}
const over2728 = { k: 'fn', lead: .4, dur: 1.05, fn: (ctx, u, dA, dB, t) => poster28(ctx, t, { u }) };

const T29 = memo('3.29', (S) => ({ r: S.r('3.29'), some: S.w('some', 0, '3.29'), things: S.w('things', 0, '3.29'), no: S.w('no', 0, '3.29'), grade: S.w('grade', 0, '3.29'), any: S.w('any', 0, '3.29'), price: S.w('price', 0, '3.29'), priceE: S.we('price', 0, '3.29'), r30: S.r('3.30') }));
const CARD29 = { x: 470, y: 96, w: 560, h: 315, r: -5 }, BL29 = { x: 1484, y: 60, r: 150, T: 30 };
const V29 = (t) => { const Q = T29(); return L.eye3(L.viewPath(t, { x: CARD29.x, y: CARD29.y, h: 0, D: 2300, pitch: 90, yaw: CARD29.r, z: 1920 / CARD29.w, cx: 960, cy: 540 }, [[Q.r + .02, 1.46, { x: 1340, y: 30, yaw: 0, z: 1.2, pitch: 50 }, E.io], [Q.things + .7, 2.0, { x: 1430, z: 1.32 }, E.sio], [Q.price + .16, .92, { pitch: 90, x: BL29.x, y: BL29.y, z: 1.75 }, E.io]])); };
const PILE = [[1262, -70, 5], [1300, 214, 7], [1700, 236, 9], [1742, -78, 6]], COIN29 = memo('3.29', () => { const Q = T29(), o = []; let n = 0; const mx = Math.max(...PILE.map((p) => p[2])); for (let l = 0; l < mx; l++) for (let i = 0; i < 4; i++) if (l < PILE[i][2]) o.push({ i, l, n: n++ }); o.forEach((c) => { c.at = c.l === 0 ? -1 : lerp(Q.no - .1, Q.price + .06, (c.n - 4) / (n - 5)); c.j = [6 * Math.sin(c.n * 2.1), 6 * Math.cos(c.n * 3.3)]; }); return o; });
const card29 = () => plate('s3card28', 1920, 1080, (x) => { poster28(x, T29().r + .02); });
function table29(ctx, t, o = {}) {
  const Q = T29(), C = V29(t), A = L.CHART.axis, S = [-.5, -.62]; L.planks3(ctx, C);
  if (C.p(1010, 0)[0] > -80) { const q = (d, e) => poly(L.quad3(C, -1300 + d, -640 + e, 1010 + d, 660 + e)); fill(ctx, q(10, -14), rgba('#4a2430', .4)); L.graph3(ctx, C, { x0: -1300, x1: 1010, y0: -640, y1: 660 }); const pt = (a, b, w) => { const p = C.p(...a), r = C.p(...b); line(ctx, [p, r], '#33407e', w * p[2]); }; pt([-200, A.y0], [900, A.y0], 5.5); pt([900, A.y0], [874, A.y0 + 15], 5.5); pt([900, A.y0], [874, A.y0 - 15], 5.5);
    const it = []; for (const d of L.DOTS) if (d.x > 0 && !(Math.abs(d.x - CARD29.x) < 370 && Math.abs(d.y - CARD29.y) < 240)) it.push(d); L.shade3(ctx, C, it.map((d) => [d.x, d.y, 16, L.TOKR]), S, '#6a4a5c', .3); it.forEach((d) => L.token3(ctx, C, d)); for (const c of COINAT) if (c.x > 200) L.coinAt(ctx, C, c.x, c.y, c.z);
    // the poster is one of their cards
    const c = CARD29, rr = c.r * RAD; L.on3(ctx, C, c.x, c.y, (x) => { x.rotate(-rr); fill(x, rrect(-c.w / 2 - 16 - 9, -c.h / 2 - 16 + 12, c.w + 32, c.h + 32, 5), rgba('#4a2430', .4)); fill(x, rrect(-c.w / 2 - 16, -c.h / 2 - 16, c.w + 32, c.h + 32, 5), '#fff6e0'); x.scale(c.w / 1920, c.h / 1080); x.drawImage(card29(), -960, -540); }); }
  const tl = COIN29(), CR = 52, CT = 25, B = BL29, sh = [[B.x, B.y, B.T, B.r]], it = [{ d: C.dep(B.x, B.y), f: () => L.blank3(ctx, C, B.x, B.y, B.r, B.T, { sweep: seg(t, Q.grade - .1, Q.grade + .8) }) }];
  for (const c of tl) { const [x, y] = PILE[c.i], u = c.at < 0 ? 1 : seg(t, c.at - .3, c.at); if (u <= 0) continue; const z = c.l * CT + (u < 1 ? 470 * (1 - u * u) : c.at > 0 ? 16 * Math.abs(Math.sin((t - c.at) * 17)) * Math.exp(-11 * (t - c.at)) : 0), X = x + c.j[0], Y = y + c.j[1]; sh.push([X, Y, CT, CR, z]); it.push({ d: C.dep(x, y) - c.l * .5, f: () => L.coinAt(ctx, C, X, Y, z, CR, CT) }); }
  L.shade3(ctx, C, sh, S, '#4a2430', .4); it.sort((a, b) => b.d - a.d).forEach((q) => q.f()); shadeLow(ctx, .42, '#33182a', 850);
}
const over2829 = { k: 'fn', lead: .28, dur: .2, fn: (ctx, u, dA, dB, t) => { if (u < 1) dA(ctx); L.layer(ctx, dB, E.sio(u)); } };

const T30 = memo('3.30', (S) => ({ r: S.r('3.30'), could: S.w('could'), one: S.w('one'), morn: S.w('morning'), mornE: S.we('morning'), r31: S.r('3.31'), late: S.w('late', 0, '3.31'), lateE: S.we('late', 0, '3.31'), car: S.w('car', 0, '3.32'), keys: S.w('keys', 0, '3.32'), hand: S.w('hand', 0, '3.32'), dau: S.w('daughter', 0, '3.32'), tell: S.w('telling', 0, '3.32'), some: S.w('something', 0, '3.32'), r33: S.r('3.33'), school: S.w('school', 0, '3.33'), going: S.w('going', 0, '3.33'), long: S.w('long', 0, '3.33'), oneE: S.we('one', 0, '3.33'), r34: S.r('3.34'), look: S.w('looked', 0, '3.34'), clock: S.w('clock', 0, '3.34'), clockE: S.we('clock', 0, '3.34'), r35: S.r('3.35'), look2: S.w('looked', 0, '3.35'), her: S.w('her', 0, '3.35'), herE: S.we('her', 0, '3.35'), r36: S.r('3.36') }));
const C30 = (t) => { const Q = T30(); return cam(camPath(t, [1016, 330, 1.9], [[Q.r + .04, 1.55, [930, 520, 1.02], E.io], [Q.late - .55, 1.0, [1000, 452, 1.2], E.io], [Q.lateE - .1, 1.15, [1012, 556, 1.3], E.io], [Q.dau - .3, 1.5, [980, 552, 1.2], E.io], [Q.r33, 3.2, [990, 556, 1.24], E.sio], [Q.look - .34, .98, [1040, 300, 1.86], E.io], [Q.look2 - .3, 1.0, [1292, 566, 2.0], E.io], [Q.herE - .1, 1.6, [1290, 562, 2.1], E.sio]])); };
const KID30 = { x: 1336, y: 908, h: 440 };
function kid30(ctx, C, t) {
  const Q = T30(), t0 = Q.r31 + .1, u = seg(t, t0, Q.keys + .3), S = 15, x = lerp(KID30.x + 620, KID30.x, u), wk = 1 - E.sio(seg(u, .86, 1)), [px, py] = C.p(x, KID30.y), z = C.z, talk = E.sio(seg(t, Q.tell - .2, Q.tell + .3)) * (1 - E.sio(seg(t, Q.clock + .1, Q.clock + .4))), quiet = E.sio(seg(t, Q.look2 - .2, Q.her));
  if (t < t0) return; ctx.save(); ctx.globalAlpha *= .34; fill(ctx, poly([C.p(x + 30, KID30.y + 6), C.p(x - 40, KID30.y + 6), C.p(x + 250, KID30.y + 120), C.p(x + 380, KID30.y + 104)]), '#3a2550'); ctx.restore();
  const g = (p) => .5 + .5 * Math.sin(t * 3.1 + p + 1.4 * Math.sin(t * .9 + p)); L.kid3(ctx, px, py, KID30.h * z, t, { pose: L.mixPose(K.POSES.stand, K.POSES.walk, wk), stride: S, phase: (KID30.x + 620 - x) / (3.333 * S / 100 * KID30.h), look: lerp(.5, .8, Math.max(talk, quiet)), hand: talk > 0 ? [lerp(9, 24 + 8 * g(0), talk), lerp(-38, -60 - 22 * g(1.6), talk)] : null, handF: talk > 0 ? [lerp(9, 22 + 9 * g(3), talk), lerp(-38, -56 - 24 * g(4.4), talk)] : null });
}
const tale30 = (t) => { const Q = T30(), at = [Q.school - .06, Q.school + .52, Q.going - .1, Q.going + .34, Q.long - .5, Q.long - .1, Q.long + .3, Q.oneE + .1, Q.oneE + .5, Q.oneE + .9], step = 176, len = 170 + (t > Q.some ? 60 * E.sio(seg(t, Q.some, Q.some + .8)) : 0); let d = 0; for (const a of at) d += step * E.sio(seg(t, a - .5, a + .02)); const n = at.map((a, i) => { let q = 0; for (let j = i + 1; j < at.length; j++) q += step * E.sio(seg(t, at[j] - .5, at[j] + .02)); return { u: seg(t, a - .1, a + .24), d: q }; }); return { len: len + Math.max(0, d - 60), n, dots: 1 - E.sio(seg(t, Q.school - .4, Q.school - .2)) }; };
function hall30(ctx, t, o = {}) {
  const Q = T30(), C = C30(t), z = C.z, b = E.sio(seg(t, Q.lateE - .02, Q.car + .3)) * (1 - E.sio(seg(t, Q.dau - .22, Q.dau + .2))), snap = Q.late - .02, show = E.sio(seg(t, Q.r31 - .06, Q.r31 + .2)), sw = E.back(seg(t, snap - .34, snap + .1), 1.3), tick = E.back(seg(t, Q.clock - .02, Q.clock + .16), 2.2), mt = t < snap + .1 ? lerp(1, 47, sw) : 47 + tick, ht = t < snap + .1 ? lerp(0, 8, sw) : 8;
  const set = (c) => { L.hall3(c, C, t, { sun: lerp(.72, 1, E.sio(seg(t, Q.r, Q.morn))), show, h: ht, m: mt, sec: seg(t, Q.r31, Q.r31 + 60), between: () => kid30(c, C, t) }); };
  L.soft(ctx, set, b);
  // the story comes out of her mouth and does not stop
  const op = E.back(seg(t, Q.tell - .04, Q.tell + .3), 1.3) * (1 - E.in(seg(t, Q.clock + .02, Q.clock + .3))); if (op > 0) { const S = tale30(t), [x, y] = C.p(1250, 490); ctx.save(); ctx.translate(x, y); ctx.scale(op, op); ctx.translate(-x, -y); L.tale3(ctx, x, y, 150 * z, S.len * z / 1.2, S.n.map((q) => ({ u: q.u, d: q.d * z / 1.2 })), t); if (S.dots > 0) K.dots(ctx, x - 72 * z, y, 10 * z, t, rgba('#b98a6a', S.dots)); ctx.restore(); }
  // keys
  const kin = E.outQ(seg(t, Q.lateE - .12, Q.keys + .02)), kout = E.io(seg(t, Q.dau - .16, Q.tell + .34)); if (kin > 0 && kout < 1) { const s = 1.9, x = 716 - 900 * (1 - kin) - 420 * kout, y = 352 + 110 * (1 - kin) + 900 * kout, a = .5 * Math.exp(-1.5 * Math.max(0, t - Q.keys)) * Math.sin(8.2 * (t - Q.keys)) * (t > Q.keys - .3 ? 1 : 0) + .03 * sway(t, 1) - .3 * (1 - kin), kb = E.sio(seg(t, Q.dau - .22, Q.dau + .2));
    L.soft(ctx, (c) => { L.keys3(c, x, y, s, a, 1); K.hand(c, 'pinch', x + 73, y + 182, s, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-.6, -.7], sleeveLen: 1300, r: .2, flip: -1 }); L.keys3(c, x, y, s, a, 2); }, kb); }
  shadeLow(ctx, .34, '#2f2250', 850);
}
const over2930 = { k: 'fn', lead: .46, dur: .92, fn: (ctx, u, dA, dB, t) => { const V = V29(t), a0 = V.p(BL29.x, BL29.y, BL29.T), C = C30(t), b0 = C.p(L.FL.clock.x, L.FL.clock.y); roundMatch(ctx, u, { x: a0[0], y: a0[1], w: 2 * BL29.r * .955 * a0[2] }, { x: b0[0], y: b0[1], w: 2 * L.FL.clock.r * .945 * C.z }, dA, dB, { edge: '#fff3cf', open: [.16, .92], fade: .2, foot: [[.42, '#33182a', 850], [.34, '#2f2250', 850]] }); } };

const T36 = memo('3.36', (S) => ({ herE: S.we('her', 0, '3.35'), r: S.r('3.36'), may: S.w('maybe', 0, '3.36'), stay: S.w('stayed', 0, '3.36'), turn: S.w('turned', 0, '3.36'), noth: S.w('nothing', 0, '3.36'), nothE: S.we('nothing', 0, '3.36'), r37: S.r('3.37'), left: S.w('left', 0, '3.37'), some: S.w('something', 0, '3.37'), never: S.w('never', 0, '3.37'), hear: S.w('hear', 0, '3.37'), itE: S.we('it', 0, '3.37'), r38: S.r('3.38'), that: S.w("that's", 0, '3.38'), line: S.w('line', 0, '3.38'), almost: S.w('almost', 0, '3.38'), forgot: S.w('forgot', 0, '3.38'), write: S.w('write', 0, '3.38'), down: S.w('down', 0, '3.38'), only: S.w('only', 0, '3.38'), three: S.w('three', 0, '3.38'), words: S.w('words', 0, '3.38'), long: S.w('long', 0, '3.38'), longE: S.we('long', 0, '3.38'), dec: S.w('decide', 0, '3.39'), what: S.w('what', 0, '3.39'), mat: S.w('matters', 0, '3.39'), matE: S.we('matters', 0, '3.39'), r40: S.r('3.40'), din: S.w('dinner', 0, '3.40') }));
const XB = L.RM.w, C36 = (t) => { const Q = T36(); return cam(camPath(t, [980, 560, 1.03], [[Q.stay - .1, 1.7, [1080, 540, 1.2], E.sio], [Q.r37 - .46, 1.2, [XB + 780, 556, 1.08], E.ioC], [Q.some - .4, 1.7, [XB + 760, 566, 1.2], E.sio]])); };
const DOOR37 = (t) => { const Q = T36(); return t < Q.left + .55 ? 1 : lerp(1, 0, E.in(seg(t, Q.left + .55, Q.some - .12))); };
function rooms36(ctx, t) {
  const Q = T36(), C = C36(t), z = C.z, lit = { light: [-.85, -.35], rim: '#fff3cf', rimA: 1 }; fill(ctx, rrect(-400, -400, 2800, 2000), '#4c3658');
  if (t < Q.left + .3) {   // you stayed
    L.room3(ctx, 0, C, t, .96); const p = (x, y) => C.p(x, y), kk = p(792, 543); fill(ctx, ell(kk[0] + 26 * z, p(0, 556)[1], 62 * z, 5 * z), rgba('#5e3a44', .4)); K.key(ctx, kk[0], kk[1], .62 * z, .04, { kind: 'car', light: [-.8, -.5] }); const gl = Math.sin(Math.PI * seg(t, Q.stay + .05, Q.stay + .6)); if (gl > 0) glow(ctx, kk[0] - 20 * z, kk[1] - 8 * z, 60 * z, '#fff0c0', .9 * gl);
    const up = E.sio(seg(t, Q.turn - .5, Q.turn + .1)), s1 = L.RM.step(1), s2 = L.RM.step(2); K.du(ctx, ...p(s2[0] + 26, 748), 572 * z, t, { pose: 'sit', dir: -1, look: lerp(-.25, .7, up), ...lit }); L.kid3(ctx, ...p(s1[0] + 6, 800), 440 * z, t, { pose: 'sit', pack: false, look: lerp(.15, .8, up), ...lit });
    const v = seg(t, Q.turn - .62, Q.noth + .14), bu = seg(t, Q.noth + .14, Q.noth + .46), r = 58 * E.outQ(seg(t, Q.turn - .62, Q.turn - .1)), bx = lerp(1166, 1066, E.sio(v)) + 10 * Math.sin(t * 2.6), by = lerp(478, 316, E.sio(v)); if (r > 1) L.soap(ctx, ...p(bx, by), r * z, t, bu); }
  if (t > Q.r37 - .6) {   // you left
    const op = DOOR37(t), p = (x, y) => C.p(XB + x, y), go1 = seg(t, Q.left - .35, Q.left + .95), X = lerp(404, 380, go1), k = lerp(1, .84, E.sio(go1)), step = Math.sin(go1 * 15) * (1 - go1); L.room3(ctx, XB, C, t, op, { out: (c) => { if (op > .02) { const q = p(X, 806 - 26 * go1); fill(c, poly([p(X - 30, 806), p(X + 34, 806), p(X + 90, 830), p(X - 10, 830)]), rgba('#4a3458', .4)); K.du(c, q[0], q[1] + 2 * step * z, 520 * k * z, t, { pose: 'back', light: [.3, -.9], rim: '#fff3cf', rimA: 1, look: 0, shift: 1.6 * step }); } } });
    const dim = 1 - op, sd = p(236, 812); if (dim > 0) { const a = p(0, 34), b = p(1920, 826); ctx.fillStyle = rgba('#231f55', .4 * dim); ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
    // her, the bubble that nobody waited for, then the sheet
    const sh = E.io(seg(t, Q.some - .16, Q.some + .22)), lo = E.sio(seg(t, Q.never + .1, Q.hear + .5)), hx = 1070, H = 440, q = p(hx, 812), h1 = [lerp(9, lerp(25, 15, lo), sh), lerp(-38, lerp(-70, -44, lo), sh)]; ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(q[0] + 6, q[1] + 2, 58 * z, 6 * z), '#2a2050'); ctx.restore(); const R = L.kid3(ctx, q[0], q[1], H * z, t, { hand: sh > 0 ? h1 : null, handF: sh > 0 ? [h1[0] - 1, h1[1] + 2] : null, look: lerp(.35, -.5, lo), light: [-.85, -.35], rim: mixc('#a9b4ee', '#fff3cf', op), rimA: .9 });
    if (sh > .1) { const hd = R && R.hand ? R.hand : [q[0] - 24 * z * 4.4, q[1] - 300 * z]; L.note3(ctx, hd[0] - 12 * z, hd[1] - 26 * z, .98 * z, lerp(-.06, .16, lo)); }
    const b1 = E.back(seg(t, Q.r37 - .1, Q.r37 + .2), 1.3) * (1 - E.in(seg(t, Q.some - .5, Q.some - .2))); if (b1 > 0) { const [x, y] = p(988, 430); ctx.save(); ctx.translate(x, y); ctx.scale(b1, b1); ctx.translate(-x, -y); L.tale3(ctx, x, y, 126 * z, 0, [], t); K.dots(ctx, x - 58 * z, y, 9 * z, t, '#b98a6a'); ctx.restore(); }
    // what is left of the light: a slit under the door
    if (dim > .75) { const a = E.sio(seg(dim, .75, 1)), w = 306 * z; ctx.save(); ctx.globalAlpha *= a; fill(ctx, rrect(sd[0], sd[1] - 7 * z, w, 7 * z), '#fff3c8'); glow(ctx, sd[0] + w / 2, sd[1] - 3 * z, 230 * z, '#ffc46a', .75, { sy: .22 }); ctx.restore(); } }
}
const over3536 = { k: 'fn', lead: .42, dur: .96, fn: (ctx, u, dA, dB) => { const e = E.sio(u), W = 2060; ctx.save(); ctx.translate(-W * e, 0); ctx.beginPath(); ctx.rect(-600, -400, 2540, 2000); ctx.clip(); dA(ctx); ctx.restore(); ctx.save(); ctx.translate(W * (1 - e), 0); ctx.beginPath(); ctx.rect(-140, -400, 3000, 2000); ctx.clip(); dB(ctx); fill(ctx, rrect(-140, -400, 90, 2000), '#5d4366'); fill(ctx, rrect(-140, -400, 7, 2000), '#fff0d6'); ctx.restore(); } };

const NINE = ['DECIDE', 'WHAT', 'MATTERS'], NX = (() => { const sp = hwW('DECIDE ', CAP) - hwW('DECIDE', CAP); let x = TX; return NINE.map((w) => { const a = x, b = x + hwW(w, CAP); x = b + sp; return [a, b]; }); })(), NY = RY(8), NB = NY + CAP * .5;
const C38 = (t) => { const Q = T36(); return cam(camPath(t, [956, 858, 2.75], [[Q.that - .1, 3.2, [952, 860, 2.86], E.sio], [Q.longE - .1, 1.2, [958, 866, 3.0], E.io], [Q.mat + .2, 1.5, [948, 862, 2.74], E.sio]])); };
const wr39 = (t) => { const Q = T36(); return [seg(t, Q.dec - .05, Q.dec + .66), seg(t, Q.what - .04, Q.mat - .02), seg(t, Q.mat - .01, Q.matE - .02)]; };
function pen38(t) {   // tip of the pen on the page [x, y, lift]
  const Q = T36(), W = wr39(t), end = NX[2][1], rest = [1292, 992, 1]; if (t > Q.dec - .05 && t < Q.matE + .02) { const i = t < Q.what - .04 ? 0 : t < Q.mat - .01 ? 1 : 2, p = hwTip(NINE[i], NX[i][0], NB, CAP, W[i]); if (W[i] >= 1 && i < 2) { const n = hwTip(NINE[i + 1], NX[i + 1][0], NB, CAP, 0), t1 = i ? Q.mat - .01 : Q.what - .04, t0 = i ? Q.mat - .02 : Q.dec + .66, v = E.sio(seg(t, t0, t1)); return [lerp(p[0], n[0], v), lerp(p[1], n[1], v), .35 * Math.sin(Math.PI * v)]; } return [...p, 0]; }
  const s0 = hwTip('DECIDE', NX[0][0], NB, CAP, 0), e0 = hwTip('MATTERS', NX[2][0], NB, CAP, 1), pull = thread38(t).end, st = [[Q.almost - .1, Q.write - Q.almost + .06, [TX + 74, NY + 1, .0], E.io]]; let p = [1330, 1040, 1]; if (t < Q.write) { const u = E.io(seg(t, Q.almost - .1, Q.write - .04)); return [lerp(p[0], TX + 74, u), lerp(p[1], NY + 1, u), 1 - E.sio(seg(u, .7, 1))]; } if (t < Q.three - .1) return [pull, thread38(t).y, 0];
  if (t < Q.dec) { const a = E.io(seg(t, Q.three - .1, Q.three + .36)), b = E.io(seg(t, Q.long + .06, Q.dec - .06)), q = [lerp(end, end + 26, a), lerp(NB + 9, NB + 34, a), .8 * a]; return [lerp(q[0], s0[0], b), lerp(q[1], s0[1], b), lerp(q[2], 0, b) + .3 * Math.sin(Math.PI * b)]; }
  const c = E.io(seg(t, Q.matE + .02, Q.matE + .72)); return [lerp(e0[0], rest[0] + 140, c), lerp(e0[1], rest[1] + 60, c), c]; }
function thread38(t) { const Q = T36(), e = E.io(seg(t, Q.write + .02, Q.three - .16)), end = lerp(TX + 74, NX[2][1], e), amp = (1 - E.sio(clamp(e * 1.35))) ** 1.2, y = lerp(NY, NB + 9, E.sio(e)); return { e, end, amp, y }; }
const SQ38 = [[0, .1], [.08, -.55], [.15, .45], [.24, -.35], [.31, .4], [.42, -.18], [.5, .3], [.62, .02], [.74, .2], [1, .12]];
function page38(ctx, t, o = {}) {
  const Q = T36(), C = C38(t), z = C.z, T0 = thread38(t), W = wr39(t), don = E.sio(seg(t, Q.mat, Q.matE + .3)); dayTable(ctx, C, { dx: 8 * sway(t, 3, .2) });
  myPage(ctx, C, { lift: .1, extra: 1, extraT: 1, ninth: false }); const Y9 = C.Y(NY), bx = C.X(BX), bs = BS * z;
  // evening falls on everything that is not this line
  const dk = lerp(.5, .16, E.io(seg(t, Q.line - .1, Q.line + .7))) + .4 * E.sio(seg(t, Q.longE, Q.dec + .2)); { const band = (y0, y1, a0, a1) => { ctx.fillStyle = grad(ctx, 0, y0, 0, y1, rgba('#4a2148', a0), [1, rgba('#4a2148', a1)]); ctx.fillRect(-400, Math.min(y0, y1), 2800, Math.abs(y1 - y0) + 1); }; const h = 62 * z; ctx.fillStyle = rgba('#4a2148', dk); ctx.fillRect(-400, -400, 2800, Y9 - h * 1.7 + 400); band(Y9 - h * 1.7, Y9 - h * .8, dk, 0); band(Y9 + h * .8, Y9 + h * 1.7, 0, dk); ctx.fillStyle = rgba('#4a2148', dk); ctx.fillRect(-400, Y9 + h * 1.7, 2800, 1600); }
  glow(ctx, C.X(950), Y9, 620, '#ffb85c', .2 + .16 * don, { sy: .3 });
  // the box: empty, and it stays empty
  const gb = E.sio(seg(t, Q.dec - .3, Q.matE)) * (.86 + .14 * Math.sin((t - Q.matE) * 3)); if (o.box !== false) { if (gb > 0) { fill(ctx, rrect(bx - bs / 2, Y9 - bs / 2, bs, bs, 2), rgba('#ffc04a', .9 * gb)); glow(ctx, bx, Y9, bs * 2.1, '#ff9a2a', .5 * gb); K.stipple(ctx, bx, Y9, bs * 2.2, '#ffd98a', .5 * gb, { pow: 1.8, top: .7 }); } tickbox(ctx, bx, Y9, bs, 1, { seed: 23, w: bs * .088, lean: .035 }); }
  // the ink: broken stroke → pulled taut → three pieces
  const cut = [E.back(seg(t, Q.three - .04, Q.three + .2), 1.6), E.back(seg(t, Q.words - .04, Q.words + .2), 1.6)], jig = Math.max(0, 1 - seg(t, Q.three, Q.longE)) * (t > Q.three ? 1 : 0), yT = C.Y(T0.y);
  if (cut[0] <= 0) { const pts = SQ38.map(([a, b]) => [C.X(lerp(TX + a * 74, TX + a * (T0.end - TX), T0.e > 0 ? 1 : 0)), yT + b * 14 * z * T0.amp]); K.stroke(ctx, curveOpen(pts, 8), 3.5 * z, 1, { taper: [1, lerp(.1, 1, T0.e)], press: (k) => lerp(k < .55 ? 1 : lerp(1, .12, (k - .55) / .45), 1, clamp(T0.e * 3)), n: 70 }); }
  else { const m1 = (NX[0][1] + NX[1][0]) / 2, m2 = (NX[1][1] + NX[2][0]) / 2, S = [[NX[0][0], lerp(m1, NX[0][1], cut[0])], [lerp(m1, NX[1][0], cut[0]), lerp(m2, NX[1][1], cut[1])], [lerp(m2, NX[2][0], cut[1]), NX[2][1]]]; S.forEach(([a, b], i) => { const dy = 5 * jig * Math.sin((t - Q.three) * 26 + i) * Math.exp(-5 * (t - (i < 2 ? Q.three : Q.words))), fd = 1 - .72 * E.sio(seg(W[i], .6, 1)); if (cut[1] <= 0 && i > 0) { if (i === 1) { ctx.save(); K.stroke(ctx, [[C.X(a), yT + dy * z], [C.X(NX[2][1]), yT + dy * z]], 3.5 * z, 1, { taper: [1, 1] }); ctx.restore(); } return; } ctx.save(); ctx.globalAlpha *= fd; K.stroke(ctx, [[C.X(a), yT + dy * z], [C.X((a + b) / 2), yT + dy * z], [C.X(b), yT + dy * z]], 3.5 * z, 1, { taper: [1, 1] }); ctx.restore(); }); }
  NINE.forEach((w, i) => { if (W[i] > 0) hw(ctx, w, C.X(NX[i][0]), C.Y(NB), CAP * z, W[i], { w: .125 }); });
  if (o.pen !== false && t > Q.almost - .1) { const p = pen38(t); if (p[1] < 1100) L.longPen(ctx, C.X(p[0]), C.Y(p[1]), .37 * z, t, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: DAY, lift: clamp(p[2]), r: -.2, shadow: '#4a2a24' }); }
}
const over3738 = { k: 'fn', lead: .5, dur: 1.0, fn: (ctx, u, dA, dB, t) => { const CA = C36(t), a = CA.p(XB + 236 + 153, 808.5), CB = C38(t); K.match(ctx, u, { x: a[0], y: a[1], w: 306 * CA.z, h: 7 * CA.z }, { x: 960, y: CB.Y(NY), w: 1980, h: 1980 * 7 / 306 }, dA, asOne(u, .4, dB), { open: [.5, 1] }); } };

const T40 = memo('3.40', (S) => ({ r: S.r('3.40'), din: S.w('dinner'), do: S.w('do it'), when: S.w('when'), say: S.w('say'), thing: S.w('thing'), or: S.w('or let'), let: S.w('let'), go: S.w('go'), goE: S.we('go'), r41: S.r('3.41'), job: S.w('job', 0, '3.41'), city: S.w('city', 0, '3.41'), came: S.w('came', 0, '3.41'), up: S.w('up', 0, '3.41'), upE: S.we('up', 0, '3.41'), r42: S.r('3.42'), line: S.w('line', 0, '3.42'), page: S.w('page', 0, '3.42'), pageE: S.we('page', 0, '3.42'), and: S.w('and', 0, '3.42'), most: S.w('most', 0, '3.42'), life: S.w('life', 0, '3.42'), lifeE: S.we('life', 0, '3.42'), r43: S.r('3.43') }));
const C40 = (t) => { const Q = T40(); return cam(camPath(t, [1010, 500, 1.02], [[Q.din, 3.2, [990, 492, 1.1], E.sio]])); }, BUB0 = [1196, 330, 262, 204];
function bub40(ctx, t) {   // the thing you could say. It leans over the table, comes back, and goes
  const Q = T40(), C = C40(Math.min(t, Q.let + .3)), out = E.io(seg(t, Q.say - .16, Q.thing + .1)), back = E.io(seg(t, Q.or - .1, Q.let + .16)), v = out * (1 - back), free = seg(t, Q.let + .1, Q.let + .5), up = t - (Q.let + .16), p = C.p(lerp(BUB0[0], 1000, v), lerp(BUB0[1], 388, v)), z = C.z, w = lerp(BUB0[2], 440, v), h = lerp(BUB0[3], 244, v), wb = .05 * Math.sin(t * 2.2);
  if (up <= 0) return K.bubble(ctx, p[0], p[1] + 5 * sway(t, 2), w * z, h * z, { m: K.BUB.you, lean: .05 * v, bend: .06 * Math.sin(Math.PI * out) });
  const e = E.sio(seg(up, 0, 1.0)), f = E.io(seg(t, Q.r41 + .2, Q.upE + .4)), k = lerp(1, .3, f), x = p[0] + 34 * Math.sin(up * 1.7) + lerp(0, 470, f), y = p[1] - 96 * e - 180 * f - 420 * E.in(seg(t, Q.upE - .1, Q.r42 + .1)); K.bubble(ctx, x, y, lerp(w, 226, free) * z * k, lerp(h, 216, free) * z * k, { m: K.BUB.you, tail: Math.max(0, 1 - free), r0: wb, a: 1 });
}
function dine40(ctx, t, o = {}) { const Q = T40(), up = E.sio(seg(t, Q.say - .05, Q.thing + .1)) * (1 - E.sio(seg(t, Q.let, Q.go))), aft = E.sio(seg(t, Q.let + .3, Q.goE + .2)); L.dine3(ctx, C40(t), t, { lookL: lerp(.12, -.28, up), lookR: lerp(.1, -.5, aft) }); if (o.bub !== false) bub40(ctx, t); }
const boxEdge = (ctx, Q, g, w) => { if (g >= 1) return; const [a, b, c] = Q, q = [a, b, [b[0] + c[0] - a[0], b[1] + c[1] - a[1]], c], F = [[-90, -90], [2010, -90], [2010, 1170], [-90, 1170]]; line(ctx, q.map((v, i) => [lerp(v[0], F[i][0], g), lerp(v[1], F[i][1], g)]), '#1b2358', w * (1 + 1.6 * g), { close: true }); };
const over3940 = { k: 'fn', lead: .4, dur: .82, fn: (ctx, u, dA, dB, t) => { const CA = C38(t), C = C40(t), b = C.p(BUB0[0], BUB0[1]), w = 186 * C.z, m = K.match(ctx, u, { x: CA.X(BX), y: CA.Y(NY), w: BS * CA.z * .96, h: BS * CA.z * .96 }, { x: b[0], y: b[1] + 5 * sway(t, 2), w, h: w }, dA, asOne(u, .15, dB), { open: [.12, 1] }); boxEdge(ctx, m.Q, E.sio(seg(u, .12, 1)), 11 * CA.z / 2.8); } };

const V41 = (t) => { const Q = T40(); return L.eye3(L.viewPath(t, { x: 0, y: 0, h: 78, D: 900, pitch: 9, yaw: -7, z: 1.86, cx: 960, cy: 560 }, [[Q.r41 - .5, 3.0, { yaw: 5, z: 2.02 }, E.sio], [Q.r42 - .24, .94, { x: -16, y: -9, h: 0, D: 2100, pitch: 90, yaw: 0, z: 1.2, cy: 716 }, E.io], [Q.and - .12, 1.06, { x: 6, y: 0, h: 104, D: 1050, pitch: 10, z: 1.72, cy: 560 }, E.io], [Q.life + .1, 1.4, { z: 1.8 }, E.sio]])); };
const LIFE = [['back', -205, 210, 1.05, 0, -2], ['mid', -205, 176, 1.05, 0, -9], ['front', -205, 146, 1.05, 0, -16], ['sea', 392, 190, 1.12, 60, -6], ['tree', 306, 60, 1.05, 120, -8], ['desk', -412, 36, 1.1, -140, -12], ['table', -236, -52, 1.02, -60, -10], ['cradle', 178, -58, .98, 90, -12], ['bike', -114, -92, .92, -30, -7], ['case', 102, -92, .9, 40, -9]];
function pop41(ctx, t, o = {}) {
  const Q = T40(), C = V41(t); L.popStage(ctx, C, t); const up = (t0, d = .46) => { const u = seg(t, t0, t0 + d); return u <= 0 ? 0 : E.back(u, 1.35); }, fan = (i) => E.io(seg(t, Q.and + .06 + i * .035, Q.and + .86 + i * .035)), late = t > Q.pageE - .2, list = [];
  LIFE.forEach(([k, X, Y, s, x0, y0], i) => { const f = fan(i), city = i < 3, job = k === 'desk'; if (city) { const a = up([Q.city + .12, Q.city + .3, Q.came - .16][i] + (i === 2 ? .28 : 0), .5); list.push({ k, X: lerp(0, X, f), Y: lerp(y0, Y, f), a, s: lerp(1, s, f) }); } else if (job) { const a = up(Q.job - .06, .42), m = E.io(seg(t, Q.r42 - .24, Q.r42 + .5)); list.push({ k, X: lerp(lerp(-262, -146, m), X, f), Y: lerp(lerp(-26, -12, m), Y, f), a, s: lerp(lerp(1.28, 1, m), s, f) }); } else if (late) list.push({ k, X: lerp(x0, X, f), Y: lerp(y0, Y, f), a: 1, s: lerp(.5, s, f) }); });
  if (late) { const f = fan(4), op = E.io(seg(t, Q.most + .16, Q.life + .3)), S = lerp(.2, .47, f); list.push({ k: 'door', X: lerp(20, -4, f), Y: lerp(-9, -66, f), a: 1, s: S, draw: (c, P, z) => { const p = (x, y) => P(x - 153, 550 - y); if (C.sp > .96) return; const g = [p(306, 550), p(0, 550)]; fill(c, poly([g[1], g[0], [g[0][0] + 120 * z, g[0][1] + 60 * z], [g[1][0] + 60 * z, g[1][1] + 60 * z]]), rgba('#5a3550', .3)); wire(c, poly([p(-24, -24), p(330, -24), p(330, 550), p(-24, 550)]), '#fff9ea', 12 * z); L.frontDoor(c, p, z, op, { out: (x, pp) => { const f = pp(166, 542); if (op > .03) K.du(x, f[0], f[1], 450 * z, t, { pose: 'back', light: [.3, -.9], rim: '#fff3cf', rimA: 1 }); } }); } }); }
  L.pops3(ctx, C, list);
  // from above only a line is left of it
  const ln = clamp((C.sp - .93) / .06); if (ln > 0) { const a = C.p(-212, -10), b = C.p(212, -10); K.stroke(ctx, [a, [(a[0] + b[0]) / 2, a[1]], b], 7 * C.v.z, 1, { taper: [1, 1], a: ln, col: rgba('#1b2358', ln) }); }
  if (o.bub !== false && t < Q.r42 + .1) bub40(ctx, t);
}
const over4041 = { k: 'fn', lead: .58, dur: 1.12, fn: (ctx, u, dA, dB, t) => { const e = E.ioC(u), H = 1080 + 130; ctx.save(); ctx.translate(0, H * e); ctx.beginPath(); ctx.rect(-600, -8, 3200, 2000); ctx.clip(); dine40(ctx, t, { bub: false }); ctx.restore(); ctx.save(); ctx.translate(0, -H * (1 - e)); ctx.beginPath(); ctx.rect(-600, -600, 3200, 1690); ctx.clip(); pop41(ctx, t, { bub: false }); ctx.restore(); const y = H * e - 130; fill(ctx, rrect(-600, y, 3200, 130), '#5d4366'); fill(ctx, rrect(-600, y - 2, 3200, 9), '#fbe3bd'); fill(ctx, rrect(-600, y + 122, 3200, 8), '#c79a92'); bub40(ctx, t); } };

const T43 = memo('3.43', (S) => ({ r: S.r('3.43'), mach: S.w('machine'), morn: S.w('morning'), mornE: S.we('morning'), thou: S.w('thoughtful'), ans: S.w('answer'), ansE: S.we('answer'), but: S.r('3.44'), fur: S.w('further', 0, '3.44'), beh: S.w('behind', 0, '3.44'), line: S.w('line', 0, '3.44'), lineE: S.we('line', 0, '3.44'), nob: S.w('nobody', 0, '3.44'), tell: S.w('tell', 0, '3.44'), how: S.w('how', 0, '3.44'), like: S.w('like', 0, '3.44'), turn: S.w('turned', 0, '3.44'), out: S.w('out', 0, '3.44'), outE: S.we('out', 0, '3.44'), r45: S.r('3.45'), you: S.w('you', 0, '3.45'), eith: S.w('either', 0, '3.45'), r46: S.r('3.46'), once: S.w('once', 0, '3.46'), grad: S.w('graded', 0, '3.46'), and: S.w('and', 0, '3.46'), every: S.w('every', 0, '3.46'), dayE: S.we('day', 0, '3.46'), r47: S.r('3.47'), why: S.w('why', 0, '3.47'), end: S.T.MR(3) }));
const BQ = { x: 1130, y: 380, w: 660, h: 440, d: .54 }, C43 = (t) => { const Q = T43(); return cam(camPath(t, [964, 500, 1.02], [[Q.mornE, 2.6, [1010, 486, 1.09], E.sio]])); };
function ask43(ctx, t) {
  const Q = T43(), C = C43(t), z = C.z, fly = E.io(seg(t, Q.morn - .16, Q.morn + .46)), on = E.sio(seg(t, Q.morn + .3, Q.morn + .6)), th = on * (1 - .7 * E.sio(seg(t, Q.thou - .3, Q.thou + .2))); L.kitchen43(ctx, C, t);
  const ph = C.p(470, 516), bump = Math.sin(Math.PI * seg(t, Q.morn + .4, Q.morn + .62)); K.phone(ctx, ph[0], ph[1], 1.86 * z * (1 + .02 * bump), { r: -.035, shadow: '#8a4a4c', light: DAY, screen: mixc('#101a4c', '#12356a', on) }, (c, w, h) => { K.machine(c, 0, -h * .05, w * .25, t, { think: th, on: .4 + .6 * on }); for (let i = 0; i < 9; i++) { const a = (.12 + .88 * Math.abs(Math.sin(t * 8 + i * 1.7))) * on * (1 - th * .8); fill(c, rrect((i - 4) * w * .075 - 5, h * .3 - 20 * a - 3, 10, 40 * a + 6, 5), '#8fe6fb'); } });
  L.answer43(ctx, C, t, t - (Q.thou - .6));
  if (fly < 1) { const k = lerp(1, .09, fly), a = C.p(lerp(BQ.x, 470, fly), lerp(BQ.y, 490, fly) - 90 * Math.sin(Math.PI * fly)), q = BQ.d * z; ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(k, k); L.softBub(ctx, 0, 0, BQ.w * z, BQ.h * z, 110 * z, 1, K.BUB.you, { tip: [84 * z, 26 * z], shadow: fly < .02 ? '#8a4a4c' : undefined }); L.frontDoor(ctx, (x, y) => [(x - 153) * q, (y - 275) * q], q, 1, { out: (c, pp) => { const f = pp(166, 542); K.du(c, f[0], f[1], 450 * q, t, { pose: 'back', light: [.3, -.9], rim: '#fff3cf', rimA: 1 }); } }); K.clock(ctx, -212 * z, 6 * z, 70 * z, 8, 47, { rim: '#5667be', shadow: '#c67a2b' }); K.key(ctx, 204 * z, 14 * z, .84 * z, -.7, { kind: 'car', light: DAY }); ctx.restore(); }
}
const door41 = (t) => { const C = V41(t), p = (x, y) => C.p(-4 + (x - 153) * .47, -66, (550 - y) * .47).slice(0, 2); return [p(0, 0), p(306, 0), p(0, 550)]; };
const over4243 = { k: 'fn', lead: .4, dur: .92, fn: (ctx, u, dA, dB, t) => { const C = C43(t), q = BQ.d, p = (x, y) => C.p(BQ.x + (x - 153) * q, BQ.y + (y - 275) * q); K.match(ctx, u, door41(t), [p(0, 0), p(306, 0), p(0, 550)], dA, asOne(u, .12, dB), { open: [.2, .96] }); } };

const DY9 = RY(8) + 35, C44 = (t) => { const Q = T43(); return cam(camPath(t, [972, 640, 1.45], [[Q.beh + .1, 1.35, [936, 780, 2.3], E.io], [Q.lineE, 1.2, [936, 786, 2.4], E.sio]])); }, head44 = (t) => { const Q = T43(), f = E.io(seg(t, Q.fur - .06, Q.beh + .26)), tr = .06 * Math.sin(Math.PI * seg(t, Q.line - .06, Q.line + .5)); return TX - 6 + lerp(ANSL[4], 24, f) + 420 * tr * f; }, ANSL = L.ANS.len.map((v) => v * 78 / L.ANS.dy);
function page44(ctx, t, o = {}) {
  const Q = T43(), C = C44(t), z = C.z; dayTable(ctx, C, { dx: 8 * sway(t, 3, .2) }); myPage(ctx, C, { lift: .1, extra: 1, extraT: 1, ninth: false }); const set = E.io(seg(t, Q.but + .06, Q.fur + .3)), x0 = TX - 8, y9 = C.Y(RY(8));
  fill(ctx, rrect(C.X(BX) - BS * z / 2, y9 - BS * z / 2, BS * z, BS * z, 2), rgba('#ffc04a', .86)); glow(ctx, C.X(BX), y9, BS * z * 1.7, '#ff9a2a', .35); tickbox(ctx, C.X(BX), y9, BS * z, 1, { seed: 23, w: BS * z * .088, lean: .035 }); hw(ctx, 'DECIDE WHAT MATTERS', C.X(TX), C.Y(NB), CAP * z, 1, { w: .125 });
  // the light runs under the words, like a finger under a line: to the end where the box has its check, part of the way on two others, and here it falls back
  const wOf = (i) => { const full = ANSL[i - 4] ?? 470; return i === 8 ? head44(t) - x0 : lerp(full, i === 5 ? 196 : i === 7 ? 262 : 472, set); }; for (let i = 0; i < 9; i++) { const y = C.Y(RY(i) + (i === 6 ? 25 : 31)), w = wOf(i); if (y < -60 || y > 1140) continue; fill(ctx, rrect(C.X(x0), y - 3.4 * z, 478 * z, 6.8 * z, 3.4 * z), rgba('#7f9fc4', .2)); fill(ctx, rrect(C.X(x0), y - 3.4 * z, w * z, 6.8 * z, 3.4 * z), '#3fb2d8'); if (i < 8) { fill(ctx, circ(C.X(x0 + w), y, 7.4 * z), '#2b9cc6'); fill(ctx, circ(C.X(x0 + w) - 2 * z, y - 2 * z, 3 * z), '#c9f4ff'); } }
  if (o.disc !== false) K.machine(ctx, C.X(head44(t)), C.Y(DY9), 13.5 * z, t, { on: 1, think: .3, glowA: .7 });
}
const over4344 = { k: 'fn', lead: .4, dur: .94, fn: (ctx, u, dA, dB, t) => { const CA = C43(t), CB = C44(t), k = 78 / L.ANS.dy, A = L.ANS, B = { x: CB.X(BX + (A.x - A.ix) * k), y: CB.Y(RY(6)), w: 900 * k * CB.z, h: 560 * k * CB.z }, w = E.sio(seg(u, .02, .5)), y = B.y + B.h * (w * 1.02 - .51), x0 = B.x - B.w / 2, x1 = B.x + B.w / 2;
  K.match(ctx, u, { x: CA.X(A.x), y: CA.Y(A.y), w: 900 * CA.z, h: 560 * CA.z }, B, dA, (c) => { if (w >= 1) return dB(c); if (w <= 0) return; c.save(); c.beginPath(); c.rect(-4000, -4000, 9000, 4000 + y); c.clip(); dB(c); c.restore(); const g = Math.sin(Math.PI * w) ** .5; c.save(); c.globalAlpha *= g; c.fillStyle = grad(c, 0, y - 70 * CB.z, 0, y, rgba('#38c4f0', 0), [1, rgba('#38c4f0', .42)]); c.fillRect(x0, y - 70 * CB.z, x1 - x0, 70 * CB.z); c.restore(); line(c, [[x0, y], [x1, y]], '#e8fdff', 5 * CB.z, { a: g, cap: 'butt' }); }, { open: [.36, .96] }); } };

const C45 = (t) => { const Q = T43(); return cam(camPath(t, [636, 528, 1.42], [[Q.nob + .2, 2.9, [650, 530, 1.47], E.sio], [Q.r45 - .26, 1.3, [960, 532, 1.02], E.io], [Q.eith, 1.2, [960, 530, 1.04], E.sio]])); };
const disc45 = (t) => { const Q = T43(), a = E.io(seg(t, Q.tell - .1, Q.how + .35)), b = E.io(seg(t, Q.outE - .1, Q.r45 + .42)), v = a * (1 - b); return { x: lerp(470, 706, v), y: lerp(500, 722, v) + 7 * sway(t, 1.3, 1.1), r: lerp(92, 78, v), v }; };
function wall45(ctx, t, o = {}) {
  const Q = T43(), C = C45(t), z = C.z, d = disc45(t), sl = 1 - E.sio(seg(t, Q.turn - .1, Q.outE)); if (o.part !== 'people') L.wall44(ctx, C, t, { wide: true, slit: sl });
  if (t > Q.turn - .2 && o.part !== 'people') { const a = .2 * (1 - sl), p = C.p(L.WD.x - 26, L.WD.y - 26); ctx.fillStyle = rgba('#2c2660', a); ctx.fillRect(p[0], p[1], (306 * L.WD.s + 52) * z, (550 * L.WD.s + 26) * z); }
  if (o.part === 'wall') return; const q = C.p(d.x, 838); ctx.save(); ctx.globalAlpha *= .3; fill(ctx, ell(q[0], q[1], d.r * .9 * z, 9 * z), '#3a2050'); ctx.restore(); if (o.disc !== false) { const p = C.p(d.x, d.y); K.machine(ctx, p[0], p[1], d.r * z, t, { on: 1 - .35 * E.sio(seg(t, Q.outE - .2, Q.outE + .3)), think: d.v * .9, glowA: .55 }); }
  const y = C.p(1450, 838); if (y[0] < 2200 && t > Q.r45 - .5) {   // not before the camera shows you
    ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(y[0] + 10 * z, y[1], 92 * z, 10 * z), '#3a2050'); ctx.restore(); K.du(ctx, y[0], y[1], 610 * z, t, { pose: 'back', light: [-.7, -.6], rim: '#fff3da', rimA: .9, look: -.35 + .2 * E.sio(seg(t, Q.eith, Q.eith + .5)) }); }
}
const over4445 = { k: 'fn', lead: .52, dur: 1.04, fn: (ctx, u, dA, dB, t) => { const CA = C44(t), CB = C45(t), d = disc45(t), a = CA.p(head44(t), DY9), b = CB.p(d.x, d.y); roundMatch(ctx, u, { x: a[0], y: a[1], w: 27 * CA.z }, { x: b[0], y: b[1], w: 2 * d.r * CB.z }, dA, dB, { open: [.12, .98], ease: E.ioC }); } };

const C46 = (t) => { const Q = T43(); return cam(camPath(t, [960, 490, 1.1], [[Q.r46, 2.9, [960, 486, 1.02], E.sio]])); }, far46 = (i, j) => Math.hypot(i, j * 1.3);
const BAND46 = (t) => { const Q = T43(); return lerp(-500, 2500, E.sio(seg(t, Q.grad - .15, Q.and + .24))); };
const days46 = (ctx, t, o = {}) => { const Q = T43(), C9 = C46(t), xb = BAND46(t); L.mornings(ctx, C9, t, { ...o, slit: (i, j) => (i || j ? 1 : E.sio(seg(t, Q.r46 + .1, Q.r46 + .7))), ring: (i, j) => seg(t, Q.once - .12 + far46(i, j) * .1, Q.once + .16 + far46(i, j) * .1), glow: (i, j) => { const D = L.DAYS, [a, b] = C9.p(D.x + i * D.dx + 267 * D.s, D.y + j * D.dy - 171 * D.s); return E.sio(clamp(1 - Math.abs(a - (xb + 120 - .3 * b)) / 330)); }, open: (i, j) => E.io(seg(t, Q.and + far46(i, j) * .17, Q.and + .62 + far46(i, j) * .17)) }); if (xb > -499 && xb < 2499) { const w = 330; ctx.save(); ctx.transform(1, 0, -.3, 1, xb + 120, 0); for (const [op, c, a] of [['soft-light', '#fff2c8', .95], ['source-over', '#ffe0a0', .1]]) { ctx.globalCompositeOperation = op; ctx.fillStyle = grad(ctx, -w, 0, w, 0, rgba(c, 0), [.5, rgba(c, a)], [1, rgba(c, 0)]); ctx.fillRect(-w, -40, 2 * w, 1180); } ctx.restore(); } };
const tf = (ctx, x, y, k, q, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(k / q.w, k / q.w); ctx.translate(-q.x, -q.y); fn(ctx); ctx.restore(); }, mix45 = (u, a, b) => { const e = E.io(u); return [lerp(a.x, b.x, e), lerp(a.y, b.y, e), Math.exp(lerp(Math.log(a.w), Math.log(b.w), e))]; };
const over4546 = { k: 'fn', lead: .44, dur: 1.02, fn: (ctx, u, dA, dB, t) => { const CA = C45(t), CB = C46(t), a = CA.p(960, L.WD.floor - 275 * L.WD.s), b = CB.p(L.DAYS.x, L.DAYS.y), A = { x: a[0], y: a[1], w: 354 * L.WD.s * CA.z }, B = { x: b[0], y: b[1], w: 354 * L.DAYS.s * CB.z }, [x, y, k] = mix45(u, A, B), g = E.io(seg(u, .06, .74)), h = E.io(seg(u, .4, .98)), X = lerp(k / 2, 1060, g), s = k / 354, y0 = lerp(y - 299 * s, -90, h), y1 = lerp(y + 275 * s + 7 * s, 1170, h); if (g < 1 || h < 1) { tf(ctx, x, y, k, A, (c) => wall45(c, t, { part: 'wall' })); if (g < 1) { ctx.save(); ctx.beginPath(); ctx.rect(-3000, -2000, x - X + 3000, 6000); ctx.rect(x + X, -2000, 6000, 6000); ctx.clip(); tf(ctx, x, y, k, A, (c) => wall45(c, t, { part: 'people' })); ctx.restore(); } } ctx.save(); ctx.beginPath(); ctx.rect(x - X, y0, 2 * X, y1 - y0); ctx.clip(); tf(ctx, x, y, k, B, dB); ctx.restore(); if (g < 1) for (const q of [-1, 1]) { fill(ctx, rrect(x + q * X - (q < 0 ? 10 : 0), y0, 10, y1 - y0), '#fff3dc'); fill(ctx, rrect(x + q * X + (q < 0 ? -26 : 10), y0, 16, y1 - y0), rgba('#4a3a78', .28)); } } };
const C47 = (t) => { const Q = T43(); return cam(camPath(t, [960, 540, 1], [[Q.r47 + .2, 2.4, [960, 520, 1.075], E.sio]])); };
const last47 = (ctx, t) => { const Q = T43(); L.thresh47(ctx, C47(t), t, { dark: E.sio(seg(t, Q.r47 - .08, Q.r47 + .95)), light: .86 + .14 * E.sio(seg(t, Q.r47, Q.end)), wind: .35 + .25 * sway(t, 2, 1.2), look: -.3 * E.sio(seg(t, Q.why, Q.why + .6)) }); };
const over4647 = { k: 'fn', lead: .42, dur: 1.02, fn: (ctx, u, dA, dB, t) => { const CA = C46(t), CB = C47(t), a = CA.p(L.DAYS.x, L.DAYS.y), b = CB.p(960, L.THR.floor - 275 * L.THR.s), A = { x: a[0], y: a[1], w: 306 * L.DAYS.s * CA.z }, B = { x: b[0], y: b[1], w: 306 * L.THR.s * CB.z }, [x, y, k] = mix45(u, A, B), s1 = E.sio(seg(u, .2, .62)), s2 = E.sio(seg(u, .4, .86)); if (s2 < 1) { tf(ctx, x, y, k, A, dA); L.layer(ctx, (c) => tf(c, x, y, k, A, (q) => days46(q, t, { only: (i, j) => !i && !j })), s1); } L.layer(ctx, (c) => tf(c, x, y, k, B, dB), s2); } };

return (T, mine) => {
  LOOK = looker(T, R);
  const old = timed(T, [
    { id: '3.01', pre: (R, T) => R['3.01'] - T.MR(2), draw: draw301, out: over34 },
    { id: '3.04', draw: draw304, out: over45 },
    { id: '3.05', draw: draw305, out: over67 },
    { id: '3.07', draw: draw307, out: over78 },
    { id: '3.08', pre: -.6, draw: draw308, out: { k: 'cut' } },
    { id: '3.11', pre: (R, T) => R['3.11'] - T.clip('A3').end, draw: (ctx, t) => door311(ctx, t, 0), out: { k: 'fn', lead: .62, dur: 1.05, fn: (ctx, u, dA, dB, t) => door311(ctx, t, u) } },
    { id: '3.13', draw: bed313, out: over1314 },
    { id: '3.14', draw: draw314, out: over1516 },
    { id: '3.16', pre: -.52, draw: draw316, out: { k: 'fn', lead: .56, dur: 1.08, fn: (ctx, u, dA, dB, t) => { const [dx, dy, r] = L.CARD.disc, [, , z0] = C16(t), a = { x: 960 + (dx - 960) * z0, y: 540 + (dy - 540) * z0, w: 2 * r * z0, h: 2 * r * z0 }, C = C18(t), p = C.p(D18.x, D18.g - D18.r), b = { x: p[0], y: p[1], w: 2 * D18.r * C.z, h: 2 * D18.r * C.z }; roundMatch(ctx, u, a, b, dA, dB, { foot: [[.46, '#3a1c2a', 846], [.3, '#3a3040', 850]] }); } } },
    { id: '3.18', draw: (ctx, t) => meadow(ctx, t), out: over1819 },
    { id: '3.19', draw: (ctx, t) => shop19(ctx, t), out: over2223 },
    { id: '3.23', pre: -.5, draw: (ctx, t) => stage23(ctx, t), out: over2526 },
    { id: '3.26', draw: (ctx, t) => chart26(ctx, t), out: over2728 },
    { id: '3.28', draw: (ctx, t) => poster28(ctx, t), out: over2829 },
    { id: '3.29', pre: -.3, draw: (ctx, t) => table29(ctx, t), out: over2930 },
    { id: '3.30', draw: (ctx, t) => hall30(ctx, t), out: over3536 },
    { id: '3.36', draw: (ctx, t) => rooms36(ctx, t), out: over3738 },
    { id: '3.38', draw: (ctx, t) => page38(ctx, t), out: over3940 },
    { id: '3.40', pre: -.8, draw: (ctx, t) => dine40(ctx, t), out: over4041 },
    { id: '3.41', draw: (ctx, t) => pop41(ctx, t), out: over4243 },
    { id: '3.43', draw: (ctx, t) => ask43(ctx, t), out: over4344 },
    { id: '3.44', draw: (ctx, t) => page44(ctx, t), out: over4445 },
    { id: '3.45', pre: (R) => R['3.45'] - T43().nob, draw: (ctx, t) => wall45(ctx, t), out: over4546 },
    { id: '3.46', draw: (ctx, t) => days46(ctx, t), out: over4647 },
    { id: '3.47', draw: (ctx, t) => last47(ctx, t), out: { k: 'cut' } },
  ]);
  const rows = Object.keys(R).filter((r) => r.startsWith('3.') && r !== '3.10');
  const have = new Set(mine.flatMap((s) => s.rows ?? [s.id])), out = [...mine];
  for (const s of old) if (!have.has(s.id)) out.push({ ...s });
  return out.sort((a, b) => rows.indexOf(a.id) - rows.indexOf(b.id));
};
})();

export default (T) => {
  LOOK = looker(T);
  const mine = timed(T, SHOTS);
  return typeof OLD === 'undefined' ? mine : OLD(T, mine);
};
