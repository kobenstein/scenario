// Rows 4.49 and 4.55: the consulting room in the morning, cream above and petrol below. First the line puts itself up on the desk like a finger at school, and the doctor who knows you turns to you.
// Later it is your turn: you raise your hand, between your fingers the one grey cube of sugar, and she rolls closer.
import {
  art, blob, circlePts, flatLook, form, H, halo, lin, limb, memo, mix, osc, personF, plate, prng, q4, rgba, s2, scaled, sh, type, W,
} from '../../../../bausatz/index.mjs';
import { hand, handAt, POSE } from '../../../../bausatz/hands.mjs';
import { line } from './line.mjs';
import { WHO } from './look.mjs';
import { ALL, arm, block, calm, camera, gloom, laid, onWallQuad, shadowOn, sheet, swelling, through, way } from './s4b_parts.mjs';
import { lastTent, whenTents } from './s4b_tents.mjs';

const when = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.49') - 0.05);
  return { a: s.r('4.49'), raise: w('raise'), doctor: w('a doctor'), knows: w('knows'), decide: w('decide'), means: w('means'), e: s.r('4.50') };
};
const whenAsk = (s) => {
  const w = (phrase) => s.T.G(phrase, 0, s.r('4.55') - 0.05);
  return { a: s.r('4.55'), fair: w('fair'), doctor: w('doctor'), e: s.r('S.01') };
};

const CREAM = { base: '#e3d3b2', lit: '#fff7e2', deep: '#a48f77' };
const PETROL = { base: '#2c7a7d', lit: '#7fc4b8', deep: '#12434a' };
/** The room both pictures share, metres: back wall at z = BACK with the window, floor of boards that run towards the window */
const BACK = -3.2;
const WINDOW = { x0: -1.95, x1: -0.35, y0: 0.98, y1: 2.42 };
const morning = () => memo('4b desk morning', () => plate(640, 580, (x, y) => 0.4 + 0.5 * (y / 580) + 0.2 * Math.exp(-((Math.hypot(x - 420, y - 400) / 240) ** 2)), [[0, '#8fc3dc'], [0.5, '#cfe6dc'], [0.8, '#ffe9b4'], [1, '#fff8dd']], { grain: 0.2, seed: 491 }));
function shell(c, cam, sun) {
  const { face, sh: light } = cam;
  const [L, R] = [-3.4, 3.4];
  form(c, ALL, CREAM.deep);
  face(c, [[L, 3, BACK], [R, 3, BACK], [R, 0, BACK], [L, 0, BACK]], CREAM.base, light(sun, [sun[0] + (sun[0] < 0 ? 5.4 : 3.2), 1.2, BACK], CREAM.lit, 0.9), light([R, 0.6, BACK], [0.6, 1.8, BACK], CREAM.deep, 0.6));
  face(c, [[L, 1.0, BACK + 0.01], [R, 1.0, BACK + 0.01], [R, 0, BACK + 0.01], [L, 0, BACK + 0.01]], PETROL.base, light(sun, [sun[0] + (sun[0] < 0 ? 5 : 3), 0.4, BACK], PETROL.lit, 0.6), light([R, 0, BACK], [0.4, 0.6, BACK], PETROL.deep, 0.7));
  face(c, [[L, 1.04, BACK + 0.03], [R, 1.04, BACK + 0.03], [R, 0.98, BACK + 0.03], [L, 0.98, BACK + 0.03]], CREAM.lit);
  for (const [X, side] of [[L, 1], [R, -1]]) {
    face(c, [[X, 3, BACK], [X, 3, 3], [X, 0, 3], [X, 0, BACK]], '#cdb997', light([X, 1.6, BACK], [X, 1.6, 0.6], side > 0 ? CREAM.deep : CREAM.lit, 0.6));
    face(c, [[X, 1.0, BACK], [X, 1.0, 3], [X, 0, 3], [X, 0, BACK]], '#236a6e', light([X, 1, BACK], [X, 0.2, 0], side > 0 ? PETROL.deep : PETROL.lit, 0.5));
  }
  face(c, [[L, 0, BACK], [R, 0, BACK], [R, 0, 3], [L, 0, 3]], '#9c6f4c', light([-1.2, 0, BACK + 0.2], [0.4, 0, 1.2], '#ffdfa6', 0.75), light([R, 0, 1], [0.8, 0, -1], '#4a3036', 0.7));
  for (let i = 0; i < 29; i++) { const x = L + i * 0.24; face(c, [[x, 0.002, BACK], [x + 0.012, 0.002, BACK], [x + 0.012, 0.002, 3], [x, 0.002, 3]], '#5f3f34'); }
}
function windowOf(c, cam) {
  const { x0, x1, y0, y1 } = WINDOW;
  const at = (x, y, z = BACK + 0.04) => [x, y, z];
  cam.face(c, [at(x0 - 0.09, y1 + 0.09), at(x1 + 0.09, y1 + 0.09), at(x1 + 0.09, y0 - 0.09), at(x0 - 0.09, y0 - 0.09)], '#fffaf0', cam.sh(at(x1, y0), at(x0, y1), '#c9b594', 0.5));
  onWallQuad(c, morning(), [at(x0, y1, BACK + 0.05), at(x1, y1, BACK + 0.05), at(x1, y0, BACK + 0.05), at(x0, y0, BACK + 0.05)].map((p) => cam.put(p).slice(0, 2)), { step: 40 });
  const view = cam.outline([at(x0, y1), at(x1, y1), at(x1, y0), at(x0, y0)]);
  c.save();
  c.beginPath();
  view.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.clip();
  cam.on(c, [-1.3, 0.95, BACK + 0.05], (q) => { // trees outside
    for (const [x, y, r, tone] of [[-0.6, -0.12, 0.34, '#7fae7a'], [-0.05, -0.02, 0.26, '#9cc487'], [0.62, -0.18, 0.4, '#6d9f78'], [0.95, 0, 0.3, '#8fbb82']]) form(q, circlePts(x, y, r, 26), tone, sh(x - 0.1, y - r * 1.1, x + 0.1, y + r * 0.4, '#f3f4bd', 0.7));
  });
  c.restore();
  const bar = 0.035;
  for (const x of [mix(x0, x1, 0.5)]) cam.face(c, [at(x - bar, y1), at(x + bar, y1), at(x + bar, y0), at(x - bar, y0)], '#fffaf0', cam.sh(at(x + bar, y0), at(x - bar, y0), '#c9b594', 0.6));
  cam.face(c, [at(x0, 1.86), at(x1, 1.86), at(x1, 1.8), at(x0, 1.8)], '#fffaf0');
  block(cam, [x0 - 0.14, x1 + 0.14, y0 - 0.14, y0 - 0.08, BACK, BACK + 0.22], (name, points) => cam.face(c, points, name === 'top' ? '#fffaf0' : '#d9c7a4'));
  cam.on(c, [x1 - 0.2, y0 - 0.07, BACK + 0.14], (q) => { // a plant that somebody waters
    for (const [dx, high] of [[-0.12, 0.3], [-0.04, 0.4], [0.05, 0.36], [0.13, 0.26]]) form(q, limb([[0, -0.1], [dx * 0.6, -high * 0.7], [dx * 1.5, -high]], [0.014, 0.03, 0.006], 12), '#3f8a5e', sh(-0.2, -0.3, 0.05, -0.2, '#d4eca4', 0.7));
    form(q, [[-0.09, -0.14], [0.09, -0.14], [0.07, 0], [-0.07, 0]], '#b9694e', sh(-0.12, 0, 0.02, 0, '#ffc79c', 0.7));
  });
}

// ── 4.49: over your shoulder down onto the desk. The lamp and the window stand on the right, everything throws its shadow to the left ──
const TOP = 0.76;
const DESK = { x0: -1.35, x1: 1.75, z0: -0.92, z1: 0.62 };
const LAMP = [1.12, TOP, -0.56];
const deskCam = (t, m) => { const u = lin(m.a - 0.6, m.e + 0.6, t); return camera({ eye: [mix(-1, -0.12, u), mix(2, 1.72, u), mix(2, 1.33, u)], at: [mix(0.22, 0.2, u), 0.86, -0.5], f: 1240, cx: 960, cy: 560 }); };
const roomBehind = (cam) => art('4b desk room', W + 160, H + 160, (c) => {
  c.translate(80, 80);
  shell(c, cam, [2.6, 2.2, BACK]);
  // eye chart and a coat on a hook
  cam.face(c, [[-0.62, 2.0, BACK + 0.02], [0.02, 2.0, BACK + 0.02], [0.02, 1.12, BACK + 0.02], [-0.62, 1.12, BACK + 0.02]], '#fffdf4', cam.sh([0, 1.2, BACK], [-0.5, 1.8, BACK], '#cbb895', 0.5));
  for (let i = 0; i < 4; i++) for (let k = 0; k <= i; k++) { const size = 0.13 - 0.026 * i; const x = -0.3 + (k - i / 2) * size * 1.5; cam.face(c, [[x - size / 2, 1.9 - i * 0.2, BACK + 0.03], [x + size / 2, 1.9 - i * 0.2, BACK + 0.03], [x + size / 2, 1.9 - i * 0.2 - size * 0.24, BACK + 0.03], [x - size / 2, 1.9 - i * 0.2 - size * 0.24, BACK + 0.03]], '#2a3a48'); cam.face(c, [[x - size / 2, 1.9 - i * 0.2, BACK + 0.03], [x - size / 4, 1.9 - i * 0.2, BACK + 0.03], [x - size / 4, 1.9 - i * 0.2 - size, BACK + 0.03], [x - size / 2, 1.9 - i * 0.2 - size, BACK + 0.03]], '#2a3a48'); }
  const [lx, ly] = cam.put([LAMP[0] + 0.4, 1.3, BACK]); // early in the morning, only the lamp is on
  gloom(c, lx, ly, { a: 0.9, near: 60, far: 1500, tone: '#2c4470' });
}, 1);
function desk(c, cam) {
  const { face, sh: light } = cam;
  const { x0, x1, z0, z1 } = DESK;
  face(c, [[x0, TOP, z0], [x1, TOP, z0], [x1, TOP, z1], [x0, TOP, z1]], '#8d5d45', light([LAMP[0], TOP, LAMP[2]], [LAMP[0] - 1.5, TOP, 0.3], '#f0c48a', 0.8), light([x0, TOP, z1], [-0.2, TOP, -0.3], '#432b3a', 0.85));
  for (let i = 1; i < 6; i++) face(c, [[x0, TOP + 0.001, mix(z0, z1, i / 6)], [x1, TOP + 0.001, mix(z0, z1, i / 6)], [x1, TOP + 0.001, mix(z0, z1, i / 6) + 0.006], [x0, TOP + 0.001, mix(z0, z1, i / 6) + 0.006]], '#6d4436');
  face(c, [[x0, TOP, z1], [x1, TOP, z1], [x1, TOP - 0.05, z1], [x0, TOP - 0.05, z1]], '#b98760');
}
function deskLamp(c, cam, on = 1) {
  const [x, y, z] = LAMP;
  cam.on(c, [x, y, z], (q) => {
    form(q, (p) => p.ellipse(0, 0, 0.13, 0.035, 0, 0, 7), '#1d5a60', sh(-0.15, -0.05, 0.05, 0, '#a7e0d4', 0.7));
    form(q, limb([[0, 0], [0.12, -0.26], [0.02, -0.5]], [0.014, 0.014, 0.014], 14), '#1d5a60', sh(-0.03, -0.3, 0.06, -0.3, '#a7e0d4', 0.7));
  });
  const [lx, ly, k] = cam.put([x - 0.1, y + 0.44, z]);
  if (on > 0) {
    const [px, py] = cam.put([x - 0.42, y, z + 0.18]);
    halo(c, px, py, k * 0.95, '#ffe2a0', 0.5 * on, { flat: 0.4, grain: 0.25 });
    halo(c, lx, ly + 0.04 * k, k * 0.62, '#ffe7b0', 0.62 * on, { grain: 0.15 });
  }
  scaled(c, lx, ly, k, (q) => {
    q.rotate(0.24);
    form(q, (p) => { p.moveTo(-0.2, 0.05); p.quadraticCurveTo(-0.17, -0.17, 0, -0.19); p.quadraticCurveTo(0.17, -0.17, 0.2, 0.05); p.closePath(); }, '#2c7a7d', sh(-0.24, -0.2, 0.06, 0, '#c9f0e4', 0.8), sh(0.24, 0, 0.06, -0.06, '#0e3a42', 0.7));
    form(q, (p) => p.ellipse(0, 0.05, 0.2, 0.05, 0, 0, 7), '#fff6d4');
  });
}
/** Your file: a page about you, nothing on it that a scan would show */
const NOTES = ['HATES NEEDLES', 'WALKS THE DOG AT SIX', 'WORRIES A LOT'];
const page = () => art('4b desk file', 900, 760, (c) => {
  form(c, (q) => q.roundRect(0, 0, 900, 760, 18), '#d8a95c', sh(900, 760, 300, 300, '#9b6a38', 0.6));
  form(c, [[34, 26], [866, 26], [866, 734], [34, 734]], '#fdf8ea', sh(866, 734, 300, 300, '#d3c2a6', 0.5));
  form(c, circlePts(126, 122, 44, 30), '#2b2350');
  form(c, (q) => blob(q, [[56, 206, 1], [74, 172], [126, 158], [178, 172], [196, 206, 1]]), '#f2b531');
  form(c, (q) => q.roundRect(232, 92, 330, 20, 10), '#b7a78e');
  form(c, (q) => q.roundRect(232, 134, 220, 20, 10), '#b7a78e');
  NOTES.forEach((_, i) => { const y = 300 + i * 150; form(c, (q) => q.roundRect(76, y + 34, 748, 5, 2), '#cbbca2'); form(c, circlePts(98, y - 12, 13, 18), '#2c7a7d'); });
}, 1.3);
const IN_FRONT = [-0.36, -0.35]; // where the file ends up on the desk, high enough that its last line is free
function file(ctx, cam, t, m) {
  const come = q4(lin(m.doctor - 0.45, m.knows + 0.1, t));
  const [X, Z] = [mix(0.36, IN_FRONT[0], come), mix(-0.72, IN_FRONT[1], come)];
  const [w, d, turn] = [0.72, 0.61, mix(-0.5, 0.07, come)];
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const p = (a, b, up = 0.012) => [X + a * cos - b * sin, TOP + up, Z + a * sin + b * cos];
  cam.face(ctx, [p(-0.05, 0.03, 0.002), p(w - 0.02, 0.03, 0.002), p(w - 0.04, d + 0.04, 0.002), p(-0.07, d + 0.04, 0.002)], 'rgba(58,30,42,0.5)');
  laid(ctx, cam, page(), p(0, 0), [w * cos, 0, w * sin], [-d * sin, 0, d * cos], { nu: 7, nv: 7 });
  NOTES.forEach((note, i) => { // the words are written while she says that she knows you
    const at = m.knows - 0.1 + i * 0.42;
    const u = lin(at, at + 0.38, t);
    if (u <= 0) return;
    const strip = art(`4b desk note ${i}`, 760, 96, (c) => type(c, note, 6, 70, { size: 57, font: 'sans', weight: 700, color: '#2b2f4e' }), 1.3);
    const [v0, high] = [(300 + i * 150 - 62) / 760, 96 / 760];
    laid(ctx, cam, strip, p((130 / 900) * w, v0 * d, 0.014), [(760 / 900) * w * cos, 0, (760 / 900) * w * sin], [-high * d * sin, 0, high * d * cos], { nu: 7, nv: 1, to: [s2(u), 1] });
  });
  return p;
}
/** She sits behind the desk: first she nods to the line, then she turns to you */
function doctorAtDesk(ctx, cam, t, m) {
  const [x, y, k] = cam.put([0.52, 0, -1.42]);
  const toYou = s2(lin(m.doctor - 0.5, m.doctor + 0.05, t));
  const nod = -0.55 * Math.sin(Math.PI * lin(m.raise + 0.35, m.raise + 0.75, t)) - 0.35 * Math.sin(Math.PI * lin(m.raise + 0.72, m.raise + 1.05, t)) - 0.4 * Math.sin(Math.PI * lin(m.means - 0.05, m.means + 0.45, t));
  personF(ctx, x + 0.06 * k * toYou, y, 1.68 * k, { ...WHO.doctor, t, sit: 0.75, arms: 'none', turn: mix(0.72, -0.6, toYou), nod: nod - 0.1, lean: mix(6, -12, toYou), l: 0.15, r: 1, shade: 0.7 });
}
function doctorsArms(ctx, cam, t, m) {
  const [x, y, k] = cam.put([0.52, 0, -1.42]);
  const give = q4(lin(m.doctor - 0.45, m.knows + 0.1, t));
  const scale = (1.68 * k) / 1000;
  const [left, right] = [cam.put([mix(0.36, 0.3, give), TOP + 0.03, -0.78]), cam.put([0.66, TOP + 0.03, -0.74])]; // both hands lie on the desk
  for (const [px, py] of [left, right]) form(ctx, (c) => c.ellipse(px - 0.03 * k, py + 0.03 * k, 0.11 * k, 0.03 * k, 0, 0, 7), 'rgba(50,26,44,0.45)');
  scaled(ctx, x + 0.06 * k * give, y, scale, (c) => {
    const [dx, dy] = [mix(6, -12, give), 160];
    c.translate(dx, dy);
    const local = ([px, py], i) => [(px - x - 0.06 * k * give) / scale - dx, (py - y) / scale - dy + 2 * Math.sin(t * 1.9 + i)];
    arm(c, calm(WHO.doctor.look, 0.5), [-98, -768], local(left, 0), { bend: 1, rim: 1, turn: 1.9 });
    arm(c, calm(WHO.doctor.look, 0.5), [98, -768], local(right, 1), { bend: -1, rim: 1, turn: 1.7 });
  });
}
/** The line lies along the desk and puts one end up */
function finger(ctx, cam, t, m) {
  const up = s2(lin(m.raise - 0.42, m.raise + 0.12, t));
  const [X, Z] = [0.6, -0.34];
  const wait = 0.012 * osc(t, 1, 2, 4) + 0.03 * Math.sin(t * 9) * Math.exp(-3 * Math.max(0, t - m.raise - 0.1)) * up;
  const run = Array.from({ length: 26 }, (_, i) => { const u = i / 25; return [mix(1.9, X + 0.1, u), TOP + 0.012, mix(0.44, Z + 0.02, u) + 0.05 * Math.sin(u * 7)]; });
  const high = 0.46 * up;
  const rise = Array.from({ length: 24 }, (_, i) => { const u = i / 23; const bend = Math.max(0, 1 - u * 3.4) ** 2; return [X + 0.1 * bend - (1 - up) * 0.34 * u + wait * u * u * 2.2, TOP + 0.012 + high * u, Z + 0.02 * bend]; });
  const [gx, gy, k] = cam.put([X, TOP, Z]);
  const base = cam.put([X - 0.5 * up, TOP + 0.002, Z + 0.14 * up]);
  form(ctx, limb([[gx, gy], [base[0], base[1]]], [3.4, 1.4], 6), rgba('#3a1e2a', 0.42 * up)); // even its shadow falls to the left
  halo(ctx, gx, gy, k * 0.34, '#35c3ea', 0.4, { flat: 0.4, grain: 0.2 });
  line(ctx, [...run, ...rise].map((p) => cam.put(p).slice(0, 2)), { t, w: 11, glow: 1.2, alive: 0.8, a: 1 });
}
const shoulder = (ctx, t) => personF(ctx, 150, 2290 + 5 * Math.sin(t * 1.85), 2150, { ...WHO.you, t, back: 1, away: 1, arms: 'down', turn: 0.4, nod: -0.1, l: 0.1, r: 1, shade: 0.9 });

export function deskScene(ctx, t, s, { page: withPage = 1 } = {}) {
  const m = when(s);
  const cam = deskCam(t, m);
  const mid = deskCam((m.a + m.e) / 2, m);
  const [bx, by] = cam.put([0, 1.4, BACK]);
  const [cx, cy] = mid.put([0, 1.4, BACK]);
  ctx.drawImage(roomBehind(mid), -80 + bx - cx, -80 + by - cy, W + 160, H + 160);
  doctorAtDesk(ctx, cam, t, m);
  desk(ctx, cam);
  deskLamp(ctx, cam);
  if (withPage) file(ctx, cam, t, m);
  doctorsArms(ctx, cam, t, m);
  finger(ctx, cam, t, m);
  shoulder(ctx, t);
  gloom(ctx, 1200, 600, { a: 0.92, near: 230, far: 1250, tone: '#3d3a68' });
}
/** The file with everything written on it, as one picture */
export const fullPage = () => art('4b desk file full', 900, 760, (c) => {
  c.drawImage(page(), 0, 0, 900, 760);
  NOTES.forEach((note, i) => type(c, note, 136, 300 + i * 150 + 8, { size: 57, font: 'sans', weight: 700, color: '#2b2f4e' }));
}, 1.3);
/** Corners of the file at the end, for the way to the clipboard */
export function fileQuad(t, s) {
  const m = when(s);
  const cam = deskCam(t, m);
  const [w, d, turn] = [0.72, 0.61, 0.07];
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  return [[0, 0], [w, 0], [w, d], [0, d]].map(([a, b]) => cam.put([IN_FRONT[0] + a * cos - b * sin, TOP + 0.012, IN_FRONT[1] + a * sin + b * cos]).slice(0, 2));
}

// ── 4.48 ⇒ 4.49: one of the lit tents grows and is the light of the desk lamp. The morning spreads out of it ──
export const tentToLamp = way(0.32, 1.25, (ctx, u, { before, after, t, s, next }) => {
  if (u <= 0) return before(ctx);
  if (u >= 1) return after(ctx);
  const m = when(next);
  const [x, y, k] = lastTent(t, whenTents(s));
  const cam = deskCam(t, m);
  const [lx, ly, lk] = cam.put([LAMP[0] - 0.1, TOP + 0.44, LAMP[2]]);
  const [gx, gy] = cam.put([LAMP[0] - 0.42, TOP, LAMP[2] + 0.18]);
  const dome = (px, py, w, h) => [[-1, 0], [-0.92, -0.5], [-0.62, -0.86], [0, -1], [0.62, -0.86], [0.92, -0.5], [1, 0], [0.5, 0.05], [0, 0.07], [-0.5, 0.05]].map(([a, b]) => [px + a * w, py + b * h]);
  const cone = [[gx - 0.7 * lk, gy], [mix(gx - 0.7 * lk, lx - 0.2 * lk, 0.5), mix(gy, ly, 0.5)], [lx - 0.2 * lk, ly + 8], [lx, ly - 4], [lx + 0.2 * lk, ly + 20], [mix(gx + 0.5 * lk, lx + 0.2 * lk, 0.5), mix(gy, ly, 0.4)], [gx + 0.56 * lk, gy], [gx + 0.3 * lk, gy + 0.12 * lk], [gx, gy + 0.16 * lk], [gx - 0.4 * lk, gy + 0.12 * lk]];
  const go = q4(lin(0.02, 0.72, u));
  const now = dome(x, y, 1.15 * k, 1.62 * k).map((p, i) => [mix(p[0], cone[i][0], go), mix(p[1], cone[i][1], go)]);
  before(ctx);
  const wide = s2(lin(0.24, 0.86, u));
  const [cx, cy] = [0, 1].map((i) => now.reduce((sum, p) => sum + p[i], 0) / now.length);
  if (wide > 0) through(ctx, (c) => blob(c, swelling(now, wide, [cx, cy])), sheet(3, after));
  const a = 1 - s2(lin(0.5, 0.92, u));
  halo(ctx, cx, cy, mix(1.6 * k, 640, go), '#ffcf86', 0.75 * a, { grain: 0.2 });
  form(ctx, (c) => blob(c, now), rgba('#ffe3a4', 0.95 * a));
  return null;
});

// ── 4.55: past your raised hand to the doctor and the window ──
const ROLL = { x0: 1.72, x1: 0.64, z0: -0.72, z1: -1.0 }; // in an arc along the desk, which always hides her stool
const askCam = (t, m) => { const u = s2(lin(m.a - 0.5, m.e + 0.2, t)); return camera({ eye: [mix(0.56, 0.24, u), 1.04, mix(1.84, 1.46, u)], at: [mix(0.04, -0.02, u), 1.22, -1.6], f: 1270, cx: 960, cy: 560 }); };
export const HAND = { x: 590, y: 610, size: 720 };
export const holding = (t) => ({ look: WHO.you.look, pose: POSE.pinch3, grip: { middle: 1 }, yaw: -18, roll: 10, pitch: 4, elbow: [330, 1420], l: 0.15, r: 1, shade: 0.75, sleeve: 34, t });
/** The one grey cube, s = its edge in px */
export function cube(ctx, x, y, s, turn = 0) {
  scaled(ctx, x, y, s, (c) => {
    c.rotate(turn);
    form(c, [[-0.62, -0.32], [0, -0.62], [0.62, -0.32], [0, -0.02]], '#c3cbdb', sh(0.6, -0.6, -0.2, -0.2, '#eef2f8', 0.8));
    form(c, [[-0.62, -0.32], [0, -0.02], [0, 0.68], [-0.62, 0.36]], '#6f7a94', sh(-0.6, 0.6, 0, 0, '#4c566e', 0.6));
    form(c, [[0.62, -0.32], [0, -0.02], [0, 0.68], [0.62, 0.36]], '#98a2b8', sh(0.7, 0, 0.1, 0.2, '#dfe5f0', 0.75));
    for (const [px, py] of [[-0.2, -0.34], [0.2, -0.26], [-0.4, 0.1], [0.32, 0.12], [0.14, 0.36], [-0.22, 0.34], [0.46, -0.1]]) form(c, [[px - 0.03, py], [px, py - 0.03], [px + 0.03, py], [px, py + 0.03]], '#ffffff');
  });
}
export const cubeAt = (t) => { const at = handAt(HAND.x, HAND.y, HAND.size, holding(t)); return [mix(at.thumb[0], at.index[0], 0.5), mix(at.thumb[1], at.index[1], 0.5) - 26]; };
function doctorRolls(ctx, cam, t, m) {
  const roll = s2(lin(m.fair - 0.25, m.doctor + 0.1, t));
  const [X, Z] = [mix(ROLL.x0, ROLL.x1, roll), mix(ROLL.z0, ROLL.z1, roll)];
  const [x, y, k] = cam.put([X, 0, Z]);
  shadowOn(ctx, cam, [X, 0.01, Z], 1.3, [0.55, 0.85], (c) => personF(c, 0, 0, 1000, { look: flatLook('#4a2c34'), sit: 1 }), 0.55);
  cam.on(ctx, [X, 0, Z - 0.05], (c) => { // the stool: a post, five feet with wheels
    form(c, limb([[0, -0.5], [0, -0.12]], [0.03, 0.03], 6), '#39424e', sh(-0.05, 0, 0.02, 0, '#dfe8ee', 0.7));
    for (const dx of [-0.27, -0.14, 0.05, 0.19, 0.28]) { form(c, limb([[0, -0.13], [dx, -0.055]], [0.022, 0.014], 6), '#39424e'); form(c, circlePts(dx, -0.035, 0.035, 16), '#1b2130', sh(dx - 0.05, -0.05, dx + 0.01, -0.03, '#9fb0bd', 0.6)); }
    form(c, (q) => q.ellipse(0, -0.5, 0.24, 0.06, 0, 0, 7), '#1d5a60');
  });
  const nod = -0.45 * Math.sin(Math.PI * lin(m.doctor + 0.1, m.doctor + 0.55, t));
  personF(ctx, x, y - 0.02 * k, 1.68 * k, { ...WHO.doctor, t, sit: 1, arms: 'none', turn: mix(-0.55, -0.34, roll), nod: nod - 0.05, lean: -16 * Math.sin(Math.PI * roll) - 6, l: 1, r: 0.2, shade: 0.7 });
  scaled(ctx, x, y - 0.02 * k, (1.68 * k) / 1000, (c) => { // her hands rest on her knees
    c.translate(-6, 214);
    arm(c, WHO.doctor.look, [-92, -768], [-78, -424], { bend: 1, rim: -1, turn: 1.4 });
    arm(c, WHO.doctor.look, [92, -768], [78, -424], { bend: -1, rim: -1, lit: 0.3, turn: 1.7 });
  });
}
/** A shelf with folders of all the people she knows, and the coat hook next to it. Both throw their shadow to the right, away from the window */
function shelf(c, cam) {
  const at = (x, y, z = BACK + 0.02) => [x, y, z];
  const [x0, x1] = [0.55, 2.35];
  for (const y of [1.62, 2.14]) {
    cam.face(c, [at(x0 + 0.12, y), at(x1 + 0.16, y), at(x1 + 0.16, y - 0.1), at(x0 + 0.12, y - 0.1)], 'rgba(120,92,92,0.45)');
    const random = prng(Math.round(y * 100));
    for (let x = x0 + 0.06; x < x1 - 0.12;) {
      const [w, h] = [mix(0.055, 0.1, random()), mix(0.24, 0.35, random())];
      const tone = ['#d8a95c', '#2c7a7d', '#c98b78', '#f0e2c0', '#5b6f9a'][Math.floor(random() * 5)];
      if (random() > 0.16) {
        cam.face(c, [at(x + 0.05, y + h - 0.03), at(x + w + 0.05, y + h - 0.03), at(x + w + 0.05, y), at(x + 0.05, y)], 'rgba(120,92,92,0.4)');
        cam.face(c, [at(x, y + h, BACK + 0.12), at(x + w, y + h, BACK + 0.12), at(x + w, y, BACK + 0.12), at(x, y, BACK + 0.12)], tone, cam.sh(at(x - 0.02, y + h), at(x + w, y + h * 0.6), '#fff6dc', 0.55), cam.sh(at(x + w, y), at(x, y + h * 0.4), '#4a3a4c', 0.4));
        cam.face(c, [at(x + w * 0.25, y + h * 0.8, BACK + 0.13), at(x + w * 0.75, y + h * 0.8, BACK + 0.13), at(x + w * 0.75, y + h * 0.6, BACK + 0.13), at(x + w * 0.25, y + h * 0.6, BACK + 0.13)], '#fffaf0');
      }
      x += w + 0.008;
    }
    block(cam, [x0, x1, y - 0.045, y, BACK, BACK + 0.2], (name, points) => cam.face(c, points, name === 'top' ? '#e8bd84' : '#b98354'));
  }
}
export function askScene(ctx, t, s, { raised = 1, grey = 1 } = {}) {
  const m = whenAsk(s);
  const cam = askCam(t, m);
  const mid = askCam((m.a + m.e) / 2, m);
  const back = art('4b ask room', W + 160, H + 160, (c) => {
    c.translate(80, 80);
    shell(c, mid, [-3.6, 2.0, BACK]);
    windowOf(c, mid);
    shelf(c, mid);
    mid.face(c, [[-1.95, 0.004, BACK + 0.6], [-0.35, 0.004, BACK + 0.6], [1.0, 0.004, 0.7], [-0.9, 0.004, 0.7]], null, mid.sh([-1, 0, BACK + 0.4], [0, 0, 1], '#fff3c8', 0.6)); // the morning lies on the boards
  }, 1);
  const [bx, by] = cam.put([0, 1.2, BACK]);
  const [cx, cy, k0] = mid.put([0, 1.2, BACK]);
  const grow = cam.put([0, 1.2, BACK])[2] / k0;
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(grow, grow);
  ctx.drawImage(back, -80 - cx, -80 - cy, W + 160, H + 160);
  ctx.restore();
  const [wx, wy, wk] = cam.put([-1.15, 1.7, BACK]);
  halo(ctx, wx, wy, wk * 1.9, '#fff2c4', 0.42 + 0.03 * osc(t, 1, 2), { grain: 0.2 });
  doctorRolls(ctx, cam, t, m);
  // the edge of the desk, close to us
  form(ctx, [[-80, 968], [W + 80, 912], [W + 80, H + 80], [-80, H + 80]], '#b98354', sh(0, 900, 300, 1100, '#ffe2ac', 0.8), sh(W + 80, H, 1100, 980, '#5b3634', 0.7));
  form(ctx, [[-80, 968], [W + 80, 912], [W + 80, 924], [-80, 982]], '#ffeac0');
  if (raised) yourHand(ctx, t, s, grey);
  gloom(ctx, 860, 480, { a: 0.42, near: 560, far: 1450, tone: '#7a5560' });
  gloom(ctx, 640, 400, { a: 0.8 * (1 - s2(lin(m.a + 0.1, m.doctor + 0.8, t))), near: 120, far: 1150, tone: '#34456f' }); // the morning comes up while she comes over
}
function yourHand(ctx, t, s, grey) {
  const m = whenAsk(s);
  const lift = 0;
  const [x, y] = [HAND.x, HAND.y + lift + 5 * osc(t, 1, 3, 1.4)];
  const options = holding(t);
  const at = handAt(x, y, HAND.size, options);
  const [cx, cy] = [mix(at.thumb[0], at.index[0], 0.5), mix(at.thumb[1], at.index[1], 0.5) - 26];
  const [sx, sy] = [x + 190, 1010]; // its shadow lies on the desk
  halo(ctx, sx, sy, 330, '#4a2430', 0.5 * s2(lin(m.a - 0.5, m.a + 0.2, t)), { flat: 0.16, grain: 0.2, op: 'source-over' });
  hand(ctx, x, y, HAND.size, { ...options, only: 'behind' });
  if (grey) cube(ctx, cx, cy, 124, 0.06 * osc(t, 1, 5));
  hand(ctx, x, y, HAND.size, { ...options, only: 'before' });
}
