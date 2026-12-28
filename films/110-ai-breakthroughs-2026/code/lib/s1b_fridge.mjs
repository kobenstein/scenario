// Row 1.46: the sheet with the formula hangs on your fridge, as large as its door, seen from the kitchen floor. A piece is missing in the middle, and water runs out of the hole.
import {
  art, blob, circlePts, form, halo, limb, lin, mix, orb, prng, q4, s2, sh, type, H, W,
} from '../../../../bausatz/index.mjs';
import { formula, RIM, sinkTimes, theSink } from './s1b_kitchen.mjs';
import { ALL, block, camera, contact, grow, inside, laid, lamp, motes, placed, way } from './s1b_kit.mjs';

const VIEW = { eye: [-0.92, 0.3, 3.5], at: [0.06, 0.98, 0.5], f: 1420, cy: 520 };
const Z = 0.72; // the front of the door
const PAPER = { x: -0.47, y: 1.9, w: 0.94, h: 1.68 };
const HOLE = { x: 0.03, y: 1.08, r: 0.155 };
/** Points of the torn edge round the hole, in metres on the door. more = a little larger, for the white tear */
const torn = (more = 0) => { const random = prng(46); return Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * 6.283; const r = HOLE.r * (1 + 0.16 * (random() - 0.5) + (i % 5 === 0 ? 0.1 : 0)) + more * (0.6 + 0.8 * random()); return [HOLE.x + r * Math.cos(a), HOLE.y + r * Math.sin(a), Z + 0.012]; }); };
const paper = () => art('1b fridge paper', 940, 1680, (c) => {
  form(c, [[0, 0], [940, 0], [940, 1680], [0, 1680]], '#dccfb8', sh(-40, 300, 460, 640, '#fff4da', 0.9), sh(980, 1700, 380, 900, '#7f7480', 0.8));
  for (const y of [420, 840, 1260]) { form(c, limb([[0, y], [940, y]], [2, 2], 6), 'rgba(120,118,100,0.55)'); form(c, [[0, y], [940, y], [940, y + 40], [0, y + 40]], null, sh(0, y, 0, y + 40, '#ffffff', 0.6)); }
  formula(c, 40, 190, 78, '#17383a');
  form(c, limb([[42, 232], [480, 222], [890, 236]], [2, 5, 2], 20), '#17383a');
  formula(c, 40, 400, 78, '#17383a');
  formula(c, 40, 590, 78, '#17383a');
  formula(c, 40, 1140, 78, '#17383a');
  formula(c, 40, 1330, 78, '#17383a');
  formula(c, 40, 1520, 78, '#17383a');
}, 1);
const TILE = 0.36;
export const fridgeTimes = (s) => ({ start: s.a, end: s.b, ours: s.w('our description'), hole: s.w('hole') });
const view = (t, when) => { const u = lin(when.start, when.end + 0.6, t); return camera({ ...VIEW, eye: [VIEW.eye[0] + 0.2 * u, VIEW.eye[1] + 0.14 * u, VIEW.eye[2] - 0.36 * u] }); }; // up from the floor towards the hole
/** The middle of the hole and of the jet on the screen */
export const holeAt = (t, when) => { const cam = view(t, when); const [x, y, k] = cam.put([HOLE.x, HOLE.y, Z]); return [x, y, HOLE.r * k]; };

const room = () => art('1b fridge room', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  const cam = camera(VIEW);
  form(c, ALL, '#c9a689');
  cam.face(c, [[-6, 0, 0], [5, 0, 0], [5, 4, 0], [-6, 4, 0]], '#a06a5a', cam.sh([-3.4, 1, 0], [-0.5, 1.2, 0], '#ffcf94', 0.8), cam.sh([3.2, 1, 0], [0.5, 1.2, 0], '#432038', 0.9));
  // the low sun has drawn the bars of a window on the wall
  c.save(); c.globalCompositeOperation = 'screen';
  for (const [a, b] of [[-2.7, -2.12], [-2.04, -1.46]]) for (const [y0, y1] of [[1.36, 1.86], [1.94, 2.5]]) cam.face(c, [[a, y0, 0.02], [b, y0 - 0.12, 0.02], [b, y1 - 0.12, 0.02], [a, y1, 0.02]], 'rgba(255,166,92,0.42)');
  c.restore();
  cam.face(c, [[-6, 0, 0.01], [5, 0, 0.01], [5, 0.14, 0.01], [-6, 0.14, 0.01]], '#8c5a4c', cam.sh([-3, 0.1, 0], [0, 0.1, 0], '#f0c090', 0.6));
  // chequered tiles run to the fridge
  for (let i = -14; i < 14; i++) for (let j = 0; j < 10; j++) {
    const [x, z] = [i * TILE, j * TILE];
    cam.face(c, [[x, 0, z], [x + TILE, 0, z], [x + TILE, 0, z + TILE], [x, 0, z + TILE]], (i + j) % 2 ? '#8e4638' : '#c4a08a', cam.sh([x + TILE, 0, z + TILE], [x + 0.1, 0, z], (i + j) % 2 ? '#5a2632' : '#8d6468', 0.6));
  }
  // the morning comes through the door on the left and lies across the floor
  c.save(); c.globalCompositeOperation = 'screen';
  cam.face(c, [[-4.6, 0.002, 0.7], [-4.6, 0.002, 2.1], [1.9, 0.002, 1.75], [2.9, 0.002, 0.95]], 'rgba(255,190,110,0.36)', cam.sh([-3, 0, 1.4], [1.6, 0, 1.4], '#ffd898', 0.55));
  c.restore();
  // shadow of the fridge on wall and floor, to the right
  cam.face(c, [[0.55, 0, 0.02], [0.55, 2.02, 0.02], [1.25, 1.94, 0.02], [1.6, 0, 0.02]], 'rgba(94,48,56,0.6)');
  cam.face(c, [[0.55, 0.003, 0], [0.55, 0.003, 0.7], [2.3, 0.003, 0.5], [2.0, 0.003, 0]], 'rgba(94,48,56,0.55)');
  // cupboard to the left, with a pot
  block(cam, [-3.2, -1.0, 0.1, 0.94, 0, 0.6], (n, p) => cam.face(c, p, n === 'front' ? '#a3836f' : '#c4a688', cam.sh([-2.9, 0.6, 0.6], [-1.4, 0.4, 0.6], '#ffdca8', 0.75)));
  for (const x of [-2.5, -1.75]) cam.face(c, [[x, 0.1, 0.605], [x + 0.02, 0.1, 0.605], [x + 0.02, 0.9, 0.605], [x, 0.9, 0.605]], '#a08a6c');
  block(cam, [-3.2, -0.96, 0.94, 0.99, 0, 0.64], (n, p) => cam.face(c, p, '#8f6a4c'));
  // a towel on the cupboard, a pan and a jug on it, each with its dark side
  cam.face(c, [[-1.62, 0.36, 0.63], [-1.34, 0.34, 0.63], [-1.34, 0.94, 0.63], [-1.62, 0.94, 0.63]], '#6fa58f', cam.sh([-1.66, 0.7, 0.63], [-1.45, 0.6, 0.63], '#e8ffe6', 0.8));
  for (const y of [0.44, 0.5]) cam.face(c, [[-1.62, y, 0.632], [-1.34, y - 0.01, 0.632], [-1.34, y + 0.02, 0.632], [-1.62, y + 0.03, 0.632]], '#f0e6c8');
  const jug = (x, w, h, colour, lit) => { cam.face(c, [[x + w * 0.4, 0.99, 0.2], [x + w * 1.8, 0.99, 0.02], [x + w * 1.7, 0.99 + h * 0.9, 0.02], [x + w * 0.5, 0.99 + h, 0.2]], 'rgba(94,48,56,0.45)'); cam.face(c, [[x - w * 0.5, 0.99, 0.3], [x + w * 0.5, 0.99, 0.3], [x + w * 0.42, 0.99 + h, 0.3], [x - w * 0.42, 0.99 + h, 0.3]], colour, cam.sh([x - w * 0.55, 1.1, 0.3], [x, 1.1, 0.3], lit, 0.85), cam.sh([x + w * 0.6, 1.1, 0.3], [x + 0.05 * w, 1.1, 0.3], '#4c2c38', 0.7)); };
  jug(-1.95, 0.34, 0.22, '#8f6a58', '#ffd8a8'); jug(-1.36, 0.2, 0.36, '#e0d4b4', '#fffdf0'); jug(-2.4, 0.24, 0.3, '#567a8c', '#cdeaf4');
  // the fridge itself
  const mint = { front: '#6aab99', left: '#c9eedb', right: '#4d8a7c', top: '#c9eedb', bottom: '#3c6e64', back: '#4d8a7c' };
  block(cam, [-0.55, 0.55, 0.07, 2.06, 0, 0.7], (n, p) => cam.face(c, p, mint[n], cam.sh([-0.6, 1.4, 0.7], [0.1, 1.1, 0.7], '#e6fbeb', n === 'front' ? 0.7 : 0.3), cam.sh([0.62, 0.4, 0.7], [0.1, 0.9, 0.7], '#3f7c70', n === 'front' ? 0.8 : 0)));
  cam.face(c, [[-0.5, 0, 0.62], [0.5, 0, 0.62], [0.5, 0.07, 0.62], [-0.5, 0.07, 0.62]], '#3a2a30');
  cam.face(c, [[-0.55, 1.955, 0.705], [0.55, 1.955, 0.705], [0.55, 1.97, 0.705], [-0.55, 1.97, 0.705]], '#3f7c70');
  for (const y of [1.5]) block(cam, [-0.53, -0.49, y - 0.22, y + 0.22, 0.7, 0.76], (n, p) => cam.face(c, p, n === 'left' ? '#ffffff' : '#dfe9e2'));
  // the sheet throws a thin shadow
  cam.face(c, [[PAPER.x + 0.02, PAPER.y - PAPER.h - 0.03, Z - 0.012], [PAPER.x + PAPER.w + 0.025, PAPER.y - PAPER.h - 0.03, Z - 0.012], [PAPER.x + PAPER.w + 0.025, PAPER.y - 0.02, Z - 0.012], [PAPER.x + 0.02, PAPER.y - 0.02, Z - 0.012]], 'rgba(28,74,68,0.6)');
  laid(c, cam, paper(), [PAPER.x, PAPER.y, Z], [PAPER.w, 0, 0], [0, -PAPER.h, 0], { nu: 6, nv: 10 });
  // the hole: white torn edge, then nothing but wet dark
  cam.face(c, torn(0.03), '#fffdf4', cam.sh([HOLE.x + 0.2, HOLE.y - 0.2, Z], [HOLE.x, HOLE.y, Z], '#b9b39c', 0.6));
  cam.face(c, torn(0), '#143f48', cam.sh([HOLE.x - 0.17, HOLE.y + 0.18, Z], [HOLE.x + 0.02, HOLE.y, Z], '#061f28', 0.9), cam.sh([HOLE.x + 0.16, HOLE.y - 0.17, Z], [HOLE.x, HOLE.y - 0.02, Z], '#4fa8a4', 0.8));
  const magnet = (x, y, colour, lit) => { const [px, py, k] = cam.put([x, y, Z + 0.02]); form(c, circlePts(px + 5, py + 7, 0.034 * k, 24), 'rgba(28,74,68,0.5)'); form(c, circlePts(px, py, 0.034 * k, 24), colour, sh(px - 14, py - 14, px + 4, py + 4, lit, 0.9)); };
  magnet(-0.4, 1.85, '#7a4a8e', '#eac8ff'); magnet(0.41, 1.85, '#2f6fa8', '#c4e4ff'); magnet(-0.39, 0.29, '#4d7d3c', '#dcf0a8'); magnet(0.4, 0.3, '#a8556a', '#ffd0d4');
}, 1);
/** Where the water is after it has fallen for `u` 0..1, in metres */
const FALLS = (u) => [HOLE.x + 0.02 + 0.03 * u, mix(HOLE.y - 0.1, 0, u ** 1.8), Z + 0.02 + 0.62 * u];
/** pose in px: the picture is one painted sheet, only the jet, the puddle and the things in front move */
export function onTheFridge(ctx, t, when, { jet = null } = {}) {
  const cam = view(t, when);
  const rest = camera(VIEW);
  const [a, b] = [cam.put([0, 1, Z]), rest.put([0, 1, Z])];
  const k = a[2] / b[2];
  ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(k, k); ctx.translate(-b[0], -b[1]); ctx.drawImage(room(), -80, -80, W + 160, H + 160); ctx.restore();
  const run = jet ?? s2(lin(when.hole - 0.75, when.hole - 0.3, t));
  if (run > 0) {
    // puddle: it grows towards us over the tiles and mirrors the bright sheet
    const pool = s2(lin(when.hole - 0.35, when.end + 1.2, t));
    const [, , dz] = FALLS(1);
    const wet = Array.from({ length: 34 }, (_, i) => { const q = (i / 34) * 6.283; const r = pool * (0.52 + 0.1 * Math.sin(q * 3 + 1) + 0.05 * Math.sin(q * 5 + t)); return [HOLE.x + 0.05 + r * 1.35 * Math.cos(q), 0.004, dz + r * 0.8 * Math.sin(q)]; });
    if (pool > 0.02) {
      cam.face(ctx, wet.map(([x, y, z]) => [x + 0.02, 0.002, z + 0.02]), 'rgba(70,32,40,0.5)');
      cam.face(ctx, wet, 'rgba(120,196,190,0.72)', cam.sh([HOLE.x - 0.6, 0, dz], [HOLE.x + 0.3, 0, dz], '#fff4d2', 0.75), cam.sh([HOLE.x + 0.7, 0, dz + 0.2], [HOLE.x, 0, dz], '#2d7378', 0.6));
      for (let i = 0; i < 3; i++) { const u = (t * 1.1 + i / 3) % 1; const ring = Array.from({ length: 30 }, (_, n) => { const q = (n / 30) * 6.283; return cam.put([HOLE.x + 0.05 + 0.42 * u * pool * Math.cos(q) * 1.2, 0.006, dz + 0.36 * u * pool * Math.sin(q)]).slice(0, 2); }); ctx.save(); ctx.globalAlpha *= 0.7 * (1 - u); ctx.lineWidth = 4; ctx.strokeStyle = '#f4fffa'; ctx.beginPath(); ring.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); ctx.restore(); }
    }
    const count = 14;
    const path = Array.from({ length: count }, (_, i) => FALLS((run * i) / (count - 1)));
    // its shadow lies on the floor to the right
    const shade = path.map(([x, y, z]) => cam.put([x + 0.85 * y + 0.02, 0.008, z - 0.1 * y]));
    form(ctx, limb(shade.map(([x, y]) => [x, y]), shade.map(([, , q]) => 0.013 * q), 30), 'rgba(80,36,46,0.5)');
    const seen = path.map(([x, y, z], i) => { const [px, py, q] = cam.put([x + 0.004 * Math.sin(t * 17 - i * 1.3), y, z]); return [px, py, (0.024 + 0.005 * Math.sin(t * 13 - i * 1.7)) * q * mix(1.25, 0.9, i / count)]; });
    form(ctx, limb(seen.map(([x, y]) => [x, y]), seen.map(([, , q]) => q), 50), '#a6ddd6', sh(seen[4][0] - 34, 0, seen[4][0] + 6, 0, '#ffffff', 0.95), sh(seen[4][0] + 34, 0, seen[4][0] + 4, 0, '#2d7f86', 0.8));
    if (run >= 1) {
      const [px, py, q] = cam.put(FALLS(1));
      for (let i = 0; i < 12; i++) { const u = (t * 2.1 + i * 0.29) % 1; const w = i * 2.4; form(ctx, circlePts(px + 0.24 * q * u * Math.cos(w), py - 0.26 * q * u * (1 - u) * (1.6 + Math.sin(i * 5)) * 1.4 + 0.05 * q * u * Math.sin(w), (0.014 * (1 - u) + 0.004) * q, 12), '#ecfffa'); }
      form(ctx, (c) => c.ellipse(px, py, 0.075 * q, 0.022 * q, 0, 0, 6.29), 'rgba(255,255,255,0.85)');
    }
  }
  motes(ctx, t, { seed: 46, count: 26, from: [40, 420, 1100, 460], fly: [46, -30], life: 6, colour: '#fff0c4', a: 0.8 });
  // in front: a table leg close to the lens, and the bowl of the cat
  const [bx, by, bk2] = cam.put([-1.12, 0, 1.62]);
  contact(ctx, bx + 0.1 * bk2, by + 6, 0.3 * bk2, '#4a2028', 0.7);
  form(ctx, (c) => { c.moveTo(bx - 0.17 * bk2, by - 0.1 * bk2); c.lineTo(bx + 0.17 * bk2, by - 0.1 * bk2); c.lineTo(bx + 0.21 * bk2, by); c.quadraticCurveTo(bx, by + 0.07 * bk2, bx - 0.21 * bk2, by); c.closePath(); }, '#4c7fa8', sh(bx - 0.22 * bk2, 0, bx, 0, '#d4ecff', 0.8), sh(bx + 0.22 * bk2, 0, bx + 0.02 * bk2, 0, '#1f3a5c', 0.8));
  form(ctx, (c) => c.ellipse(bx, by - 0.1 * bk2, 0.17 * bk2, 0.035 * bk2, 0, 0, 6.29), '#24466a');
  const [lx] = cam.put([-0.36, 0.4, 2.5]);
  form(ctx, [[lx + 60, -60], [lx + 250, -60], [lx + 204, H + 60], [lx + 84, H + 60]], '#5b3530', sh(lx + 40, 0, lx + 120, 0, '#f2b277', 0.85), sh(lx + 260, 0, lx + 150, 0, '#2c1822', 0.85));
  lamp(ctx, 860, 480, { a: 0.94, tone: '#3a1f42', near: 290, far: 1020 });
}
/** 1.45 ⇒ 1.46: the round rim of your glass is the hole in the sheet */
export const rimToHole = way(0.38, 1.1, (ctx, u, { t, s, next }) => {
  const when = fridgeTimes(next);
  const old = sinkTimes(s);
  const rim = RIM(t, old);
  const [hx, hy, hr] = holeAt(t, when);
  const back = q4(lin(0.22, 1, u));
  const k = grow((rim[2] * 0.94) / hr, 1, back);
  const at = [mix(rim[0], hx, back), mix(rim[1], hy, back)];
  theSink(ctx, t, old);
  const wide = grow(rim[2] * 1.02, 1900, s2(lin(0.0, 0.52, u)));
  const sheet = (c) => placed(c, (q) => onTheFridge(q, t, when), k, [hx, hy], at);
  if (u < 0.56) inside(ctx, (c) => { c.arc(rim[0], rim[1], wide, 0, 6.29); }, sheet); else sheet(ctx);
  // the calm water of the glass goes down in the dark of the hole
  const water = 1 - s2(lin(0.1, 0.5, u));
  if (water > 0) { ctx.save(); ctx.globalAlpha *= water; inside(ctx, (c) => c.arc(...at, hr * k * 0.98, 0, 6.29), (c) => placed(c, (q) => theSink(q, t, old), (hr * k) / (rim[2] * 0.94), rim, at)); ctx.restore(); }
});
