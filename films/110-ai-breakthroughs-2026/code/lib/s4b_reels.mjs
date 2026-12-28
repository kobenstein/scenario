// Row 4.46: the trembling line is a tape and runs over two spools as large as wagon wheels, backwards: OLD SCANS. The machine only listened to what was already over.
import {
  art, form, H, halo, lin, memo, mix, osc, plate, prng, q4, rgba, s2, sh, trace, W, words,
} from '../../../../bausatz/index.mjs';
import { line } from './line.mjs';
import { stringAt, whenEar } from './s4b_ear.mjs';
import { camera, gloom, inside, onQuad, sheet, through, way } from './s4b_parts.mjs';
import { scan } from './scan.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.46') - 0.05);
  return { a: s.r('4.46'), listening: w('listening'), past: w('past'), e: s.r('4.47') };
};

// ── the place, metres: a bench with a lamp low on the left. Both spools stand upright, their axles point at us ──
const LAMP = [-2.6, 0.25, 1.5];
const WALL = -3.1;
const SPOOLS = [{ x: -1.18, y: 1.12, z: 0.35, r: 1.02 }, { x: 2.05, y: 1.12, z: -0.95, r: 1.02 }];
const view = (t, m) => { const u = lin(m.a - 0.6, m.e + 0.7, t); return camera({ eye: [mix(-0.64, -0.14, u), mix(0.7, 0.76, u), mix(3.45, 3.12, u)], at: [0.42, 1.12, -0.5], f: 1230, cx: 960, cy: 548 }); };
const ringOf = ({ x, y, z }, r, count = 60) => Array.from({ length: count }, (_, i) => { const a = -Math.PI / 2 + (i / count) * 2 * Math.PI; return [x + r * Math.cos(a), y - r * Math.sin(a), z]; });
/** Radians the spools have turned: backwards, so against the clock */
const turned = (t, m) => 2.5 * (t - m.a) + 0.05 * osc(t, 1, 2);

const back = () => memo('4b reels wall', () => plate(W + 160, H + 160, (x, y) => 0.08 + 0.72 * Math.exp(-((Math.hypot(x - 640, (y - 900) * 1.05) / 980) ** 2)), [[0, '#1d0f12'], [0.35, '#54281d'], [0.7, '#a1582f'], [1, '#e7a660']], { grain: 0.3, seed: 461 }));
function place(c, cam) {
  c.drawImage(back(), -80, -80);
  for (let i = 0; i < 12; i++) cam.face(c, [[-7 + i * 1.3, 4.5, WALL], [-7 + i * 1.3 + 0.03, 4.5, WALL], [-7 + i * 1.3 + 0.03, 0, WALL], [-7 + i * 1.3, 0, WALL]], rgba('#1d0f12', 0.5));
}
/** The spokes of the front spool lie on the wall as a shadow that turns with it */
function shadows(c, cam, t, m) {
  for (const one of SPOOLS) {
    const k = (LAMP[2] - WALL) / (LAMP[2] - one.z);
    const at = { x: LAMP[0] + (one.x - LAMP[0]) * k, y: LAMP[1] + (one.y - LAMP[1]) * k, z: WALL + 0.02 };
    const r = one.r * k;
    const a0 = turned(t, m) + one.x;
    c.save();
    c.globalAlpha *= 0.5;
    c.beginPath();
    trace(c, cam.outline(ringOf(at, r)));
    trace(c, cam.outline(ringOf(at, r * 0.9)));
    trace(c, cam.outline(ringOf(at, r * 0.62)));
    trace(c, cam.outline(ringOf(at, r * 0.2)));
    c.fillStyle = '#1a0c12';
    c.fill('evenodd');
    c.restore();
    for (let i = 0; i < 6; i++) {
      const a = a0 + (i / 6) * 2 * Math.PI;
      const [dx, dy] = [Math.cos(a), Math.sin(a)];
      const w = 0.05 * r;
      cam.face(c, [[at.x + dx * r * 0.2 - dy * w, at.y + dy * r * 0.2 + dx * w, at.z], [at.x + dx * r * 0.92 - dy * w, at.y + dy * r * 0.92 + dx * w, at.z], [at.x + dx * r * 0.92 + dy * w, at.y + dy * r * 0.92 - dx * w, at.z], [at.x + dx * r * 0.2 + dy * w, at.y + dy * r * 0.2 - dx * w, at.z]], rgba('#1a0c12', 0.5));
    }
  }
}
function bench(c, cam) {
  const { face, sh: light } = cam;
  face(c, [[-7, 0, WALL], [8, 0, WALL], [8, 0, 3], [-7, 0, 3]], '#5b2f20', light([-2, 0, 1.2], [2.4, 0, -1.2], '#f0b06a', 0.8), light([5, 0, -2], [1.5, 0, 0], '#200f12', 0.8));
  for (let i = 0; i < 10; i++) face(c, [[-7, 0.003, WALL + i * 0.55], [8, 0.003, WALL + i * 0.55], [8, 0.003, WALL + i * 0.55 + 0.018], [-7, 0.003, WALL + i * 0.55 + 0.018]], '#33170f');
}
/** One spool: two rims of wood, the wound tape in between, six spokes with holes */
function spool(c, cam, one, full, t, m) {
  const { face, sh: light } = cam;
  const { x, y, z, r } = one;
  const glow = (A, B, colour, a) => light([x + A[0] * r, y + A[1] * r, z], [x + B[0] * r, y + B[1] * r, z], colour, a);
  // its stand, and the shadow on the bench
  const [sx, sy, sk] = cam.put([x + 0.5, 0.01, z - 0.25]);
  halo(c, sx, sy, sk * 1.1, '#1a0c12', 0.72, { flat: 0.13, grain: 0.2, op: 'source-over' });
  face(c, [[x - 0.34, 0, z - 0.2], [x + 0.34, 0, z - 0.2], [x + 0.07, y, z - 0.2], [x - 0.07, y, z - 0.2]], '#2a1518', light([x - 0.4, 0.2, z], [x + 0.1, 0.4, z], '#e59a58', 0.6));
  face(c, ringOf({ x, y, z: z - 0.17 }, r), '#3a1c17', glow([-1, -0.8], [0.3, 0.2], '#d98a4c', 0.7));
  face(c, ringOf({ x, y, z: z - 0.09 }, r * full), '#24161d', glow([-1, -0.7], [0.2, 0.1], '#8a5a4c', 0.8));
  for (let i = 1; i < 6; i++) { // the edges of the windings
    const ring = cam.outline(ringOf({ x, y, z: z - 0.08 }, r * mix(0.3, full, i / 6)));
    c.lineWidth = 1.6;
    c.strokeStyle = rgba('#a7705a', 0.5);
    c.beginPath();
    trace(c, ring);
    c.stroke();
  }
  // the front rim with its spokes
  c.save();
  c.beginPath();
  trace(c, cam.outline(ringOf(one, r)));
  trace(c, cam.outline(ringOf(one, r * 0.86)));
  c.clip('evenodd');
  face(c, ringOf(one, r * 1.02), '#8f4a28', glow([-0.9, -0.9], [0.3, 0.3], '#ffcf8c', 0.95), glow([1, 0.6], [0.2, 0], '#35161a', 0.8));
  c.restore();
  const a0 = turned(t, m) + x;
  for (let i = 0; i < 6; i++) {
    const a = a0 + (i / 6) * 2 * Math.PI;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const p = (along, across) => [x + dx * along * r - dy * across * r, y + dy * along * r + dx * across * r, z];
    face(c, [p(0.14, -0.075), p(0.88, -0.05), p(0.88, 0.05), p(0.14, 0.075)], '#8f4a28', light([x - r, y - r, z], [x + 0.4 * r, y + 0.4 * r, z], '#ffcf8c', 0.85));
    face(c, [p(0.16, 0.05), p(0.88, 0.028), p(0.88, 0.05), p(0.16, 0.075)], '#4d2319');
  }
  face(c, ringOf({ ...one, z: z + 0.03 }, r * 0.2), '#d18a4a', glow([-0.3, -0.2], [0.1, 0.1], '#fff0c4', 0.9));
  face(c, ringOf({ ...one, z: z + 0.04 }, r * 0.07), '#2a1518');
}
/** The path of the tape: from the top of one spool to the top of the other, round both. Points in the room */
const FULL = [0.62, 0.8];
export function tapeAt(cam) {
  const [a, b] = SPOOLS;
  const arc = (one, full, from, to) => Array.from({ length: 28 }, (_, i) => { const w = mix(from, to, i / 27); return [one.x + one.r * full * Math.cos(w), one.y + one.r * full * Math.sin(w), one.z + 0.02]; });
  const left = arc(a, FULL[0], Math.PI * 1.72, Math.PI * 0.5);
  const right = arc(b, FULL[1], Math.PI * 0.5, -Math.PI * 0.72);
  const mid = Array.from({ length: 64 }, (_, i) => { const u = (i + 0.5) / 64; return left.at(-1).map((v, k) => mix(v, right[0][k], u)); });
  return [...left, ...mid, ...right].map((p) => cam.put(p).slice(0, 2));
}
const frame = () => art('4b tape frame', 520, 380, (c) => {
  c.fillStyle = '#17111f';
  c.fillRect(0, 0, 520, 380);
  scan(c, 260, 190, 440, { lit: 1 });
}, 1);
/** Between the spools the tape hangs like a film: old scans on it, one behind the other, running back to the left */
function film(c, cam, t, m) {
  const [a, b] = SPOOLS;
  const [from, to] = [[a.x, a.y + a.r * FULL[0], a.z + 0.02], [b.x, b.y + b.r * FULL[1], b.z + 0.02]];
  const at = (u, y) => [mix(from[0], to[0], u), mix(from[1], to[1], u) + y, mix(from[2], to[2], u)];
  const [HALF, N] = [0.19, 6];
  const shift = (((t - m.a) * 0.42 * N) / 1.2) % 1;
  c.save();
  c.beginPath();
  trace(c, cam.outline([at(0, HALF), at(1, HALF), at(1, -HALF), at(0, -HALF)]));
  c.clip();
  cam.face(c, [at(0, HALF), at(1, HALF), at(1, -HALF), at(0, -HALF)], '#17111f');
  for (let i = 0; i <= N; i++) {
    const [u0, u1] = [(i - shift) / N + 0.008, (i + 1 - shift) / N - 0.008];
    onQuad(c, frame(), [at(u0, HALF * 0.86), at(u1, HALF * 0.86), at(u1, -HALF * 0.86), at(u0, -HALF * 0.86)].map((p) => cam.put(p).slice(0, 2)), { nu: 3, nv: 1, over: 0.7 });
  }
  c.restore();
}
function lampOn(c, cam) {
  const [x, y, k] = cam.put(LAMP);
  halo(c, x, y, k * 2.4, '#ffbe78', 0.62, { grain: 0.25 });
}
const DUST = memo('4b reels dust', () => { const random = prng(4601); return Array.from({ length: 26 }, () => ({ x: random() * W, y: random() * 900, r: 1.2 + 2.6 * random(), p: random() * 7 })); });

/** One wheel alone, without its stand, in the middle of the picture, for the way to the tents. Returns where the middle of its rim really is, and its half width and height on the screen */
export function wheelAlone(ctx, i, t, s) {
  const m = when(s);
  const cam = view(t, m);
  const rim = cam.outline(ringOf(SPOOLS[i], SPOOLS[i].r * 1.01));
  const [xs, ys] = [0, 1].map((k) => rim.map((p) => p[k]));
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const at = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: (x1 - x0) / 2, h: (y1 - y0) / 2 };
  ctx.save();
  ctx.translate(W / 2 - at.x, H / 2 - at.y);
  inside(ctx, rim, (c) => spool(c, cam, SPOOLS[i], FULL[i] + [-0.01, 0.01][i] * (t - m.a), t, m));
  ctx.restore();
  return at;
}
/** The glowing tape as it runs in this moment, from = how much of it has already run off */
export const tapeLine = (ctx, t, s, from = 0) => line(ctx, tapeAt(view(t, when(s))), { t: -t, w: 7, glow: 0.9, alive: 1, shiver: 1.2, from });
export function reelScene(ctx, t, s, { bare = 0, wheels = 1 } = {}) {
  const m = when(s);
  const cam = view(t, m);
  place(ctx, cam);
  shadows(ctx, cam, t, m);
  bench(ctx, cam);
  if (wheels) spool(ctx, cam, SPOOLS[1], FULL[1] + 0.01 * (t - m.a), t, m);
  film(ctx, cam, t, m);
  if (wheels) spool(ctx, cam, SPOOLS[0], FULL[0] - 0.01 * (t - m.a), t, m);
  if (!bare) tapeLine(ctx, t, s);
  lampOn(ctx, cam);
  for (const { x, y, r, p } of DUST) form(ctx, (c) => c.arc(x + 20 * Math.sin(t * 0.7 + p), y - 14 * Math.sin(t * 0.4 + p), r, 0, 7), rgba('#ffd9a0', 0.28));
  gloom(ctx, 760, 620, { a: 0.4, near: 620, far: 1500, tone: '#5a2f3a' });
  words(ctx, t, [{ w: 'OLD', t: m.listening + 0.05, e: m.listening + 0.3 }, { w: 'SCANS', t: m.past - 0.25, e: m.past + 0.1 }], 1000, 176, { size: 130, dur: 0.35, color: '#ffe9c8' });
}

// ── 4.45 ⇒ 4.46: the line stretches to both sides and lays itself round the spools. The new place opens along the line ──
export const stringToTape = way(0.5, 1.15, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const ear = whenEar(s);
  const m = when(next);
  const from = stringAt(t, ear).toReversed();
  const goal = tapeAt(view(t, m));
  const go = q4(lin(0, 0.84, u));
  const pick = (points, u0) => { const x = u0 * (points.length - 1); const i = Math.min(points.length - 2, Math.floor(x)); return [0, 1].map((k) => mix(points[i][k], points[i + 1][k], x - i)); };
  const tremble = 5 * (1 - go);
  const now = Array.from({ length: 121 }, (_, i) => { const v = i / 120; const [a, b] = [pick(from, v), pick(goal, v)]; return [mix(a[0], b[0], go), mix(a[1], b[1], go) + tremble * Math.sin(i * 1.3 + t * 40)]; });
  before(ctx);
  const open = s2(lin(0.06, 0.74, u)) ** 1.6;
  if (open > 0) {
    // the edge of the opening: above and below the middle stretch of the line, like a curtain that the line pulls apart
    const [y0, y1] = [now[40][1], now[80][1]];
    const slope = (x) => mix(y0, y1, x / W);
    const far = 1250 * open;
    const wave = (x, side) => slope(x) + side * (far + 40 * Math.sin(x / 210 + side) * Math.sin(Math.PI * open));
    const xs = Array.from({ length: 25 }, (_, i) => -60 + (i / 24) * (W + 120));
    const edge = [...xs.map((x) => [x, wave(x, -1)]), ...xs.toReversed().map((x) => [x, wave(x, 1)])];
    through(ctx, edge, sheet(3, (c) => reelScene(c, t, next, { bare: 1 })));
  }
  line(ctx, now, { t, w: 7.5, glow: 1, alive: 1 });
  return null;
});
