// Film 118 · station 4 · YOUR JOB (4.01 to 4.38): the places, the light and the things of this station, used only by scenes/s4.mjs.
// corridor() and CORRIDOR_END at the end of this file are the hand-over to station 5 (line 5.01).
// Everything is a pure function of t. Rooms are real rooms in metres, seen by a pinhole camera (view), so a camera move is a change of numbers.
import * as K from './f118_kit.mjs';
import { canvas } from '../../../../bausatz/base.mjs';

const { P, E, seg, go, lerp, clamp, sway, breath, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, curve, curveOpen, limb, speckR, glow, grad, gradR, rgba, mixc, type, textW } = K;
/**
 * The straight fade of the kit without its hairline: the grain picture there is read across its own first edge, which mixes in black and leaves a thin dark line where the solid part ends.
 * On a large quiet surface that reads as a scratch. Here the grain starts a little further in, and the solid part reaches just so far over it that the two soft edges close.
 */
const strengthOf = ({ soft = 0.6, grain = 0.6, top = 0.8 }) => Math.min(1, (soft + grain) / 0.95) * Math.min(1.1, top / 0.75);
export const speck = (ctx, x0, y0, x1, y1, colour, alpha = 1, o = {}) => {
  const A = Math.min(1, alpha * strengthOf(o)), l = Math.hypot(x1 - x0, y1 - y0);
  if (!(A > 0)) return;
  if (l < 1e-3) { K.speck(ctx, x0, y0, x1, y1, colour, alpha, o); return; }
  const T = ctx.getTransform(), px = 1 / (Math.sqrt(Math.abs(T.a * T.d - T.b * T.c)) || 1), c = (x1 - x0) / l, s = (y1 - y0) / l, R = 7000 * px, all = A * ctx.globalAlpha;
  const side = (u, d) => { const x = x0 + c * u, y = y0 + s * u; ctx.beginPath(); ctx.moveTo(x + s * R, y - c * R); ctx.lineTo(x - s * R, y + c * R); ctx.lineTo(x - s * R + d * c * R, y + c * R + d * s * R); ctx.lineTo(x + s * R + d * c * R, y - c * R + d * s * R); ctx.closePath(); };
  ctx.save(); side(0.8 * px, 1); ctx.clip(); K.speck(ctx, x0, y0, x1, y1, colour, alpha, o); ctx.restore();
  ctx.save(); ctx.globalAlpha *= A; ctx.fillStyle = colour; side((0.8 + 0.34 * all * all) * px, -1); ctx.fill(); ctx.restore();
};
export const TAU = Math.PI * 2;

// =====================================================================================================================
// GROUND: plates, chance, numbers on their way
// =====================================================================================================================
/** A canvas that was only painted is copied in full by every drawImage. One read and one empty stroke later it is drawn directly. */
export const settle = (x) => { x.getImageData(0, 0, 1, 1); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 0; x.fillRect(0, 0, 1, 1); x.restore(); };
const SIZES = new Map();
/** Something rich that is painted once. One key, one picture: the key starts with the line number. */
export const plate = (key, w, h, paint) => {
  const size = Math.ceil(w) * 1e5 + Math.ceil(h);
  if ((SIZES.get(key) ?? size) !== size) throw new Error(`[s4] plate "${key}" is used for two pictures`);
  SIZES.set(key, size);
  return K.plate(key, w, h, (x, a, b) => { paint(x, a, b); settle(x); });
};
/** The pen of the kit with a clean round end: there its outline overshoots in two thin spikes, which show as soon as the pen is large */
export function pen4(ctx, x, y, s, a = -52 * Math.PI / 180, o = {}) {
  const at = (p, q) => [x + (p * Math.cos(a) - q * Math.sin(a)) * s, y + (p * Math.sin(a) + q * Math.cos(a)) * s], end = Array.from({ length: 13 }, (_, i) => { const w = Math.PI * (i / 12 - 0.5); return at(331 + 21.5 * Math.cos(w), 10.7 * Math.sin(w)); });
  clipTo(ctx, poly([at(-4, -6), at(18, -17), at(327, -17), ...end, at(327, 17), at(18, 17), at(-4, 6)]), () => K.pen(ctx, x, y, s, a, o));
}
const HANDBOX = new Map();
/**
 * A hand that keeps its pose is painted once and then only moved, turned and scaled. key = row, pose and light; S = the size it is painted in, s = its size now, o as in K.hand.
 * o.r turns the finished picture (the light stays where it is on the screen), a = how much of it is seen.
 * lit = the turn its light is painted for. A hand that keeps turning needs a fixed one, otherwise its picture depends on which frame asks for it first.
 */
export function stillHand(ctx, key, pose, x, y, s, S, o = {}) {
  const { r = 0, a = 1, lit = r, ...rest } = o;
  if (a <= 0.004) return;
  if (lit && rest.light) rest.light = [rest.light[0] * Math.cos(lit) + rest.light[1] * Math.sin(lit), rest.light[1] * Math.cos(lit) - rest.light[0] * Math.sin(lit)];
  if (!HANDBOX.has(key)) { // how far hand and sleeve reach: measured on a small picture
    const n = 1500, q = 0.25, [, x0] = canvas(n, n); x0.translate(n / 2, n / 2); K.hand(x0, pose, 0, 0, S * q, 0, rest);
    const px = x0.getImageData(0, 0, n, n).data, b = [n, n, 0, 0];
    for (let j = 0; j < n; j += 2) for (let i = 0; i < n; i += 2) if (px[(j * n + i) * 4 + 3] > 8) { if (i < b[0]) b[0] = i; if (j < b[1]) b[1] = j; if (i > b[2]) b[2] = i; if (j > b[3]) b[3] = j; }
    const [x1, y1, x2, y2] = [b[0] - 4, b[1] - 4, b[2] + 6, b[3] + 6].map((v) => (v - n / 2) / q); HANDBOX.set(key, [Math.max(x1, -2000), Math.max(y1, -1200), Math.min(x2, 2000), Math.min(y2, 1500)]);
  }
  const [x1, y1, x2, y2] = HANDBOX.get(key), im = plate(`${key} hand`, x2 - x1, y2 - y1, (g) => { g.translate(-x1, -y1); K.hand(g, pose, 0, 0, S, 0, rest); });
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (r) ctx.rotate(r); ctx.scale(s / S, s / S); ctx.drawImage(im, x1, y1); ctx.restore();
}
/** The same still hand in two lights: u = 0 the first, 1 the second */
export const handInLights = (ctx, key, pose, x, y, s, S, u, first, second) => { if (u < 0.997) stillHand(ctx, `${key} 1`, pose, x, y, s, S, first); if (u > 0.003) stillHand(ctx, `${key} 2`, pose, x, y, s, S, { ...second, a: u }); };
const CHANCE = (() => { const r = prng(4404); return Array.from({ length: 1013 }, () => r()); })();
/** Chance as a table: rn(i) is 0 to 1 and always the same */
export const rn = (i) => CHANCE[((Math.floor(i) % 1013) + 1013) % 1013];
/** Eased step between two times */
export const ease = (t, a, d, e = E.sio) => e(seg(t, a, a + d));
/** A number or a point on its way: moves = [[start, duration, target, ease], …] */
export const along = (t, first, moves) => {
  let now = first;
  for (const [t0, d, to, e = E.sio] of moves) {
    if (t <= t0) break;
    const u = e(seg(t, t0, t0 + d));
    now = Array.isArray(now) ? now.map((v, i) => lerp(v, to[i] ?? v, u)) : lerp(now, to, u);
  }
  return now;
};
/** Rises to 1 at t0 and rings out: for things that flash on a word */
export const flash = (t, t0, { up = 0.09, down = 0.7 } = {}) => (t < t0 - up ? 0 : t < t0 ? (t - t0 + up) / up : Math.exp(-(t - t0) / down));
/** Colours that change over time go in steps, so that no new grain is made on every frame */
export const step = (u, n = 16) => Math.round(clamp(u) * n) / n;
export const tone = (a, b, u) => mixc(a, b, step(u));

// =====================================================================================================================
// SPACE: a pinhole camera in metres. X to the right, Y up, Z away from us.
// yaw > 0 looks to the right, pitch > 0 looks down, roll > 0 turns the picture clockwise.
// =====================================================================================================================
const VIEW = { x: 0, y: 1.6, z: 0, yaw: 0, pitch: 0, roll: 0, F: 1400, cx: 960, cy: 540, near: 0.06 };
export function view(q) {
  const v = { ...VIEW, ...q };
  const [sy, cy, sp, cp, sr, cr] = [v.yaw, v.pitch, v.roll].flatMap((a) => [Math.sin(a), Math.cos(a)]);
  const local = ([X, Y, Z]) => {
    const [dx, dy, dz] = [X - v.x, Y - v.y, Z - v.z];
    const ahead = dx * sy + dz * cy;
    return [dx * cy - dz * sy, dy * cp + ahead * sp, ahead * cp - dy * sp];
  };
  const put = ([a, b, d]) => {
    const k = v.F / Math.max(v.near, d);
    return [v.cx + (a * cr + b * sr) * k, v.cy + (a * sr - b * cr) * k, k, d];
  };
  /** A flat outline on the screen, cut off where it runs behind the eye */
  const cut = (corners) => {
    const all = corners.map(local);
    const seen = [];
    all.forEach((a, i) => {
      const b = all[(i + 1) % all.length];
      if (a[2] >= v.near) seen.push(a);
      if ((a[2] >= v.near) !== (b[2] >= v.near)) {
        const u = (v.near - a[2]) / (b[2] - a[2]);
        seen.push([0, 1, 2].map((k) => lerp(a[k], b[k], u)));
      }
    });
    return seen.map(put);
  };
  return { ...v, p: (X, Y, Z) => put(local([X, Y, Z])), cut, depth: (X, Y, Z) => local([X, Y, Z])[2] };
}
export const viewMix = (a, b, u) => Object.fromEntries(Object.keys(VIEW).map((k) => [k, lerp(a[k] ?? VIEW[k], b[k] ?? VIEW[k], u)]));
/** The camera on its way: moves = [[start, duration, what changes, ease], …] */
export const viewWay = (t, first, moves) => {
  let now = first;
  for (const [t0, d, to, e = E.sio] of moves) {
    if (t <= t0) break;
    now = viewMix(now, { ...now, ...to }, e(seg(t, t0, t0 + d)));
  }
  return now;
};
export const trace = (ctx, q) => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
/**
 * A flat face in space. colour = '#…' or [A, B, colour at A, …, colour at B] with two points in space.
 * grains = [[A, B, colour, alpha], …]: stipple, dense at A, gone at B. more(outline) draws inside the face.
 */
export function face(ctx, V, corners, colour, grains = [], more) {
  const q = V.cut(corners);
  if (q.length < 3) return null;
  trace(ctx, q);
  if (colour) {
    if (typeof colour === 'string') ctx.fillStyle = colour;
    else {
      const [a, b] = [V.p(...colour[0]), V.p(...colour[1])], c = colour.slice(2);
      ctx.fillStyle = grad(ctx, a[0], a[1], b[0], b[1], ...c.map((one, i) => [i / (c.length - 1), one]));
    }
    ctx.fill();
  }
  if (grains.length || more) {
    ctx.save();
    ctx.clip();
    for (const [A, B, col, a = 1] of grains) { const p = V.p(...A), q2 = V.p(...B); speck(ctx, p[0], p[1], q2[0], q2[1], col, a); }
    if (more) more(q);
    ctx.restore();
  }
  return q;
}
/** A box in the room. m = { left, front, right, top, under } colours; o.grains for the front, o.side for the other sides, o.more(outline) on the front */
export function box3(ctx, V, [x0, x1, y0, y1, z0, z1], m, o = {}) {
  const sides = [
    [V.y > y1, m.top, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], 'top'],
    [V.y < y0, m.under, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], 'under'],
    [V.x < x0, m.left, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], 'left'],
    [V.x > x1, m.right, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], 'right'],
    [V.z > z1, m.back ?? m.front, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 'back'],
    [V.z < z0, m.front, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], 'front'],
  ];
  for (const [seen, colour, corners, name] of sides) if (seen && colour) face(ctx, V, corners, colour, name === 'front' ? (o.grains ?? []) : (o.side ?? []), name === 'front' ? o.more : null);
}
/** Something flat that stands upright and faces us, drawn in metres round its foot point (x to the right, y down) */
export function stand(ctx, V, X, Z, draw, { y = 0, turn = 0, min = 0.12 } = {}) {
  const [x, sy, k, d] = V.p(X, y, Z);
  if (d < min || x < -3000 || x > 4900) return;
  ctx.save();
  ctx.translate(x, sy);
  if (V.roll || turn) ctx.rotate(V.roll + turn);
  draw(ctx, k);
  ctx.restore();
}

// =====================================================================================================================
// LIGHT
// =====================================================================================================================
/** Wide soft light without grain: cheap at any size */
export function wash(ctx, x, y, r, colour, a, { op = 'lighter', sy = 1, core = 0.25 } = {}) {
  if (a <= 0.003 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.translate(x, y);
  ctx.scale(1, sy);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [0, rgba(colour, a)], [core, rgba(colour, a * 0.62)], [0.6, rgba(colour, a * 0.16)], [1, rgba(colour, 0)]);
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}
/** Darkens the zone of the subtitles */
export function shadeLow(ctx, a = 0.5, colour = '#0a0f2c', y0 = 800, y1 = 1090) {
  if (a <= 0) return;
  ctx.fillStyle = grad(ctx, 0, y0, 0, y1, rgba(colour, 0), [0.55, rgba(colour, a * 0.75)], rgba(colour, a));
  ctx.fillRect(-1920, y0, 5760, 2400);
}
/** Dust in a beam of light, area = [x0, y0, x1, y1] on the screen */
export function dust(ctx, t, [x0, y0, x1, y1], n, colour = '#fff0cf', a = 0.6, seed = 0) {
  if (a <= 0) return;
  ctx.save();
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < n; i++) {
    const u = (rn(i * 7 + seed) + t * (0.006 + 0.014 * rn(i * 3 + 1 + seed))) % 1;
    const v = (rn(i * 5 + 2 + seed) + t * (0.004 + 0.012 * rn(i + 9 + seed)) + 0.02 * Math.sin(t * 0.7 + i) + 1) % 1;
    const r = 1.2 + 2.6 * rn(i * 11 + 4 + seed) ** 2;
    ctx.globalAlpha = base * a * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + i * 1.7))) * Math.min(1, 6 * u, 6 * (1 - u), 6 * v, 6 * (1 - v));
    ctx.beginPath();
    ctx.arc(lerp(x0, x1, u), lerp(y1, y0, v), r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** draw(ctx) as one picture laid over the frame with alpha a: nothing shines through itself */
let SPARE = null;
export function layer(ctx, draw, a = 1) {
  if (a <= 0.004) return;
  if (a >= 0.996) { draw(ctx); return; }
  const m = ctx.getTransform(), w = ctx.canvas.width, h = ctx.canvas.height;
  if (!SPARE || SPARE[0].width !== w || SPARE[0].height !== h) SPARE = canvas(w, h);
  const [im, x] = SPARE;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, w, h);
  x.setTransform(m);
  x.save();
  draw(x);
  x.restore();
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha *= a;
  ctx.drawImage(im, 0, 0);
  ctx.restore();
}
/** Whatever draw(ctx) draws, as one flat shadow of the given colour. a below 0.99 */
export const shadowOf = (ctx, col, draw, a = 0.8) => layer(ctx, (g) => { draw(g); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-in'; g.globalAlpha = 1; g.fillStyle = col; g.fillRect(0, 0, g.canvas.width, g.canvas.height); g.restore(); }, Math.min(0.99, a));
let SHEETS4 = null;
/** Draws something on a sheet of its own and lays the light of the room over it alone: multiply = [colour, amount], low = amount of shadeLow. For what a transition carries from one picture to the next */
export function inRoomLight(ctx, draw, { multiply = null, low = 0 } = {}) {
  const m = ctx.getTransform(), w = ctx.canvas.width, h = ctx.canvas.height;
  if (!SHEETS4 || SHEETS4[0][0].width !== w || SHEETS4[0][0].height !== h) SHEETS4 = [canvas(w, h), canvas(w, h)];
  const [[a, x], [b, y]] = SHEETS4;
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, w, h); x.setTransform(m); x.save(); draw(x); x.restore();
  y.setTransform(1, 0, 0, 1, 0, 0); y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, w, h); y.drawImage(a, 0, 0);
  if (multiply && multiply[1] > 0.003) { y.globalCompositeOperation = 'multiply'; y.fillStyle = rgba(multiply[0], multiply[1]); y.fillRect(0, 0, w, h); y.globalCompositeOperation = 'destination-in'; y.drawImage(a, 0, 0); }
  if (low > 0) { y.setTransform(m); y.globalCompositeOperation = 'source-atop'; shadeLow(y, low); }
  y.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(b, 0, 0); ctx.restore();
}
/** draw(ctx) out of focus: painted small and laid large. b = blur in px of the full picture */
const SMALL = new Map();
export function blurred(ctx, b, draw) {
  if (b < 1.2) { draw(ctx); return; }
  const m = ctx.getTransform(), W = ctx.canvas.width, H = ctx.canvas.height, q = Math.min(1, 3.2 / b), key = `${W} ${Math.round(q * 24)}`;
  const k = Math.max(1, Math.round(q * 24)) / 24, w = Math.ceil(W * k), h = Math.ceil(H * k);
  if (!SMALL.has(key)) SMALL.set(key, [canvas(w, h), canvas(w, h)]);
  const [[a, x], [c, y]] = SMALL.get(key);
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, w, h);
  x.setTransform(m.a * k, m.b * k, m.c * k, m.d * k, m.e * k, m.f * k);
  x.save();
  draw(x);
  x.restore();
  y.setTransform(1, 0, 0, 1, 0, 0);
  y.clearRect(0, 0, w, h);
  y.filter = `blur(${(b * k * (W / 1920)).toFixed(2)}px)`;
  y.drawImage(a, 0, 0);
  y.filter = 'none';
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c, 0, 0, w, h, 0, 0, W, H);
  ctx.restore();
}

// =====================================================================================================================
// YOUR HANDWRITING: capitals of single strokes, the same letters as in stations 1 to 3 (cap height 1, y down, base line y = 1)
// =====================================================================================================================
const L_ = (...p) => ({ p }), C_ = (...p) => ({ p, c: 1 });
const GLY = {
  A: [.66, L_([.02, 1.01], [.34, -.02], [.65, 1.02]), L_([.14, .67], [.55, .63])], B: [.58, L_([.08, 0], [.06, 1]), C_([.05, .03], [.36, .02], [.5, .2], [.38, .42], [.08, .47]), C_([.08, .47], [.42, .5], [.57, .73], [.42, .97], [.04, 1])],
  C: [.62, C_([.6, .17], [.42, .01], [.16, .1], [.03, .48], [.14, .87], [.4, 1.01], [.62, .86])], D: [.64, L_([.08, 0], [.07, 1]), C_([.03, .03], [.38, .05], [.62, .3], [.6, .68], [.36, .95], [.04, 1])],
  E: [.52, L_([.06, 0], [.05, 1]), L_([.05, .02], [.5, -.01]), L_([.06, .48], [.42, .46]), L_([.04, 1], [.53, .98])], F: [.5, L_([.07, 0], [.05, 1.03]), L_([.05, .02], [.5, -.01]), L_([.06, .49], [.4, .47])],
  G: [.68, C_([.62, .18], [.44, .01], [.16, .1], [.03, .48], [.14, .88], [.42, 1.01], [.63, .85], [.64, .58]), L_([.38, .57], [.69, .56])], H: [.62, L_([.07, 0], [.05, 1.02]), L_([.56, -.02], [.55, 1]), L_([.06, .5], [.56, .47])],
  I: [.18, L_([.1, 0], [.08, 1])], J: [.42, C_([.36, 0], [.36, .55], [.3, .92], [.12, 1], [0, .8])], K: [.58, L_([.07, 0], [.05, 1.02]), L_([.54, 0], [.07, .55]), L_([.2, .44], [.58, 1.02])], L: [.48, L_([.07, 0], [.05, .99], [.48, .97])],
  M: [.8, L_([.03, 1.02], [.12, 0], [.4, .72], [.68, -.01], [.77, 1.01])], N: [.64, L_([.05, 1.02], [.07, 0], [.56, 1], [.58, -.02])], O: [.68, C_([.34, 0], [.08, .2], [.04, .6], [.2, .96], [.46, .96], [.65, .6], [.58, .18], [.3, .01])],
  P: [.54, L_([.07, 0], [.05, 1.03]), C_([.05, .03], [.37, .02], [.53, .2], [.42, .46], [.07, .54])], Q: [.7, C_([.34, 0], [.08, .2], [.04, .6], [.2, .96], [.46, .96], [.65, .6], [.58, .18], [.3, .01]), L_([.4, .72], [.7, 1.08])],
  R: [.58, L_([.07, 0], [.05, 1.02]), C_([.05, .03], [.36, .02], [.52, .19], [.4, .44], [.07, .51]), L_([.26, .5], [.58, 1.02])], S: [.52, C_([.49, .14], [.34, 0], [.12, .08], [.07, .28], [.28, .47], [.47, .66], [.44, .9], [.22, 1.02], [.01, .88])],
  T: [.58, L_([0, .02], [.58, -.01]), L_([.3, .01], [.28, 1.02])], U: [.62, C_([.06, -.01], [.05, .6], [.16, .95], [.42, .97], [.56, .62], [.57, -.02])], V: [.62, L_([0, 0], [.31, 1.01], [.62, -.02])], W: [.86, L_([0, 0], [.2, 1], [.43, .28], [.64, 1], [.86, -.02])],
  X: [.6, L_([.02, 0], [.58, 1.01]), L_([.56, -.02], [.02, 1.02])], Y: [.58, L_([0, 0], [.29, .5]), L_([.58, -.02], [.24, 1.03])], Z: [.58, L_([.03, .02], [.55, 0], [.02, 1], [.58, .98])],
  0: [.6, C_([.32, 0], [.09, .22], [.05, .62], [.2, .97], [.42, .95], [.57, .58], [.5, .14], [.28, .01])], 1: [.34, L_([.02, .24], [.24, 0], [.22, 1.02])], 2: [.56, C_([.05, .2], [.2, .01], [.46, .06], [.5, .3], [.3, .64], [.03, .98]), L_([.03, .98], [.56, .97])], 3: [.52, C_([.05, .1], [.3, 0], [.47, .18], [.34, .42], [.16, .47], [.42, .52], [.51, .76], [.3, 1], [.02, .9])], 4: [.6, L_([.4, 0], [.02, .67], [.62, .65]), L_([.45, .32], [.43, 1.03])],
  '.': [.14, L_([.05, .97], [.08, 1])], "'": [.14, L_([.1, -.02], [.05, .2])], '?': [.5, C_([.04, .2], [.16, .02], [.4, .04], [.47, .26], [.3, .48], [.23, .7]), L_([.22, .97], [.25, 1])],
};
const GAP = .19, SPACE = .5, LIFT = .34, WORDS = new Map();
function hwLayout(str) {
  if (WORDS.has(str)) return WORDS.get(str);
  const r = prng(str.length * 131 + str.charCodeAt(0) * 7 + 5), S = [];
  let x = 0;
  for (const ch of str) {
    if (ch === ' ') { x += SPACE; continue; }
    const g = GLY[ch];
    if (!g) { x += .4; continue; }
    const dy = (r() - .5) * .07, k = 1 + (r() - .5) * .07, a = (r() - .5) * .05;
    for (const st of g.slice(1)) {
      const pt = st.p.map(([a0, b0]) => { const px = a0 * k, py = (b0 - 1) * k; return [x + px - py * .09 - py * a + (r() - .5) * .018, 1 + py + px * a + dy + (r() - .5) * .018]; });
      const d = st.c ? curveOpen(pt, 6) : pt;
      let l = 0;
      for (let i = 1; i < d.length; i++) l += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]);
      S.push({ d, l });
    }
    x += g[0] * k + GAP;
  }
  let c = 0;
  for (const s of S) { s.c0 = c; c += s.l; s.c1 = c; c += LIFT; }
  const q = { w: x - GAP, S, tot: c - LIFT };
  WORDS.set(str, q);
  return q;
}
export const hwW = (str, cap) => hwLayout(str).w * cap;
/** How many strokes of hand are written when the word is u done: the centre lines, cap height 1, base line y = 0 (y down). fn(points) per stroke */
export function hwStrokes(str, u, fn) {
  const q = hwLayout(str), at = clamp(u) * q.tot;
  for (const s of q.S) {
    if (at <= s.c0) break;
    const share = clamp((at - s.c0) / s.l);
    fn(s.d.map(([a, b]) => [a, b - 1]), share);
  }
}
/** Where the pen stands when the word is u done (cap height 1, base line y = 0) */
export function hwTip(str, u) {
  const q = hwLayout(str), at = clamp(u) * q.tot; let tip = q.S[0].d[0];
  for (const s of q.S) { if (at < s.c0) break; let left = clamp((at - s.c0) / s.l) * s.l; tip = s.d[0]; for (let i = 1; i < s.d.length && left > 0; i++) { const [a, b] = [s.d[i - 1], s.d[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); const k = l ? Math.min(1, left / l) : 1; tip = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; left -= l; } }
  return [tip[0], tip[1] - 1];
}
const RINGS = [8, 14, 28].map((n) => Array.from({ length: n }, (_, i) => [Math.cos(i * TAU / n), Math.sin(i * TAU / n)])); // round ends: the bigger on the screen, the finer
/** One stroke of the pen on a surface: M(x, y) maps the surface to the screen. Adds it to the path; returns where the tip is (on the surface). */
export function inkPath(ctx, M, pts, w, u = 1, press) {
  const n = pts.length;
  if (n < 2 || u <= 0) return pts[0];
  const l = [0];
  for (let i = 1; i < n; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = l[n - 1] || 1, end = L * clamp(u), W = (d) => w / 2 * (press ? press(d / L) : 1);
  const m0 = M(pts[0][0], pts[0][1]), m1 = M(pts[0][0] + w / 2, pts[0][1]), tf = ctx.getTransform(), px = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]) * Math.hypot(tf.a, tf.b), RING = RINGS[px > 9 ? 2 : px > 4 ? 1 : 0];
  const dot = (p, r) => { RING.forEach(([a, b], i) => { const q = M(p[0] + a * r, p[1] + b * r); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); };
  let tip = pts[0];
  dot(pts[0], W(0));
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], len = l[i] - l[i - 1];
    let b = pts[i], e = l[i];
    if (len < 1e-7) continue;
    if (e > end) { const k = (end - l[i - 1]) / len; if (k <= 0) break; b = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; e = end; }
    const h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9, nx = -(b[1] - a[1]) / h, ny = (b[0] - a[0]) / h, r0 = W(l[i - 1]), r1 = W(e);
    [[a[0] - nx * r0, a[1] - ny * r0], [b[0] - nx * r1, b[1] - ny * r1], [b[0] + nx * r1, b[1] + ny * r1], [a[0] + nx * r0, a[1] + ny * r0]].forEach((v, j) => { const q = M(v[0], v[1]); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
    ctx.closePath();
    dot(b, r1);
    tip = b;
    if (e >= end) break;
  }
  return tip;
}
export function ink(ctx, M, pts, col, w, u = 1, o = {}) {
  if (u <= 0) return null;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = col; ctx.beginPath();
  const tip = inkPath(ctx, M, pts, w, u, o.press);
  ctx.fill(); ctx.restore();
  return tip;
}
/** Your capitals on a surface: (x, y) = left end of the base line, cap = height, u = written so far. Returns the tip of the pen on the surface. */
export function hwOn(ctx, M, str, x, y, cap, u = 1, o = {}) {
  let tip = [x, y];
  if (u <= 0) return tip;
  const w = (o.w ?? .125) * cap;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = o.col || P.ink; ctx.beginPath();
  hwStrokes(str, u, (d, share) => { tip = inkPath(ctx, M, d.map(([a, b]) => [x + a * cap, y + b * cap]), w, share); });
  ctx.fill(); ctx.restore();
  return tip;
}
const FLAT = (x, y) => [x, y];
const jog = (i, s) => (Math.sin(i * 12.9898 + s * 78.233) * 43758.5453) % 1;
export const boxPts = (x, y, size, seed = 1) => { const s = size / 2, j = (i) => jog(i, seed) * size * .02, c = [[-s + j(1), -s + j(2)], [s + j(3), -s + j(4)], [s + j(5), s + j(6)], [-s + j(7), s + j(8)]].map((p) => [x + p[0], y + p[1]]); return [...c, c[0]]; };
export function boxOn(ctx, M, x, y, size, u = 1, o = {}) {
  if (u <= 0) return null;
  const p = boxPts(x, y, size, o.seed);
  if (o.fill) fill(ctx, poly(p.slice(0, 4).map((v) => M(v[0], v[1]))), o.fill);
  return ink(ctx, M, p, o.col || P.ink, o.w ?? size * .1, u, { a: o.a });
}
/** THE CHECK of the film, flat on a surface: down, press, out. u runs linearly in about .45 s */
export function checkOn(ctx, M, x, y, size, u = 1, o = {}) {
  if (u <= 0) return null;
  const d = K.CHECK, S = (p) => [x + p[0] * size, y + p[1] * size], q1 = E.sio(clamp(u / .34)), q2 = E.outC(clamp((u - .42) / .58)), w = d.w * size * (o.w ?? 1);
  const arc = (a, b, v, h) => [lerp(a[0], b[0], v) + Math.sin(Math.PI * v) * h, lerp(a[1], b[1], v) + Math.sin(Math.PI * v) * h];
  const A = [], B = [];
  for (let i = 0; i <= 10; i++) A.push(S(arc(d.a, d.k, i / 10 * q1, -.012)));
  if (q2 > 0) for (let i = 0; i <= 14; i++) B.push(S(arc(d.k, d.e, i / 14 * q2, .02)));
  const paint = (g, col, a) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); inkPath(ctx, M, A, w * g, 1, (v) => lerp(.72, 1.1, v)); if (B.length) inkPath(ctx, M, B, w * g, 1, (v) => lerp(1.1, .56, v ** .9)); ctx.fill(); ctx.restore(); };
  if (o.soft) { const p0 = M(x, y), p1 = M(x + size, y), c = M(...S([lerp(d.a[0], d.k[0], .7), lerp(d.a[1], d.k[1], .7)])); wash(ctx, c[0], c[1], 1.25 * Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), o.glow, .62 * (o.glowA ?? 1) * clamp(u * 3)); }
  else if (o.glow) for (const [g, a] of [[4.2, .1], [2.9, .16], [1.9, .26]]) paint(g, o.glow, a * (o.glowA ?? 1));
  paint(1, o.col || P.gold1, o.a ?? 1);
  return B.length ? B[B.length - 1] : A[A.length - 1];
}

/** An image laid into a face: M(u, v) = screen point of the image (0…1 each way). Drawn in strips along v, so it is true in perspective when the strips stay level. */
export function strips(ctx, im, M, { n, u0 = 0, u1 = 1, v0 = 0, v1 = 1 } = {}) {
  const [W, H] = [im.width, im.height], a0 = M(0.5, v0), a1 = M(0.5, v1);
  const count = n ?? clamp(Math.ceil(Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / 3), 2, 360);
  for (let i = 0; i < count; i++) {
    const [va, vb] = [lerp(v0, v1, i / count), lerp(v0, v1, (i + 1) / count)], [p, q, r] = [M(u0, va), M(u1, va), M(u0, vb)];
    const sw = (u1 - u0) * W, sh = (vb - va) * H, over = Math.min(1.2, sh * 0.25);
    ctx.save();
    ctx.transform((q[0] - p[0]) / sw, (q[1] - p[1]) / sw, (r[0] - p[0]) / sh, (r[1] - p[1]) / sh, p[0], p[1]);
    ctx.drawImage(im, u0 * W, va * H, sw, Math.min(H - va * H, sh + over), 0, 0, sw, Math.min(H - va * H, sh + over));
    ctx.restore();
  }
}

// =====================================================================================================================
// A · THE OFFICE TOWER (4.01, 4.02) and, seen from your desk, the house across the street (4.03, 4.04)
// =====================================================================================================================
export const TOWER = { z: 22, x0: -13, x1: 13, lobby: 5.2, floor: 3.5, floors: 30, cols: 10, sign: 34.6 };
const topOf = (f) => TOWER.lobby + f * TOWER.floor;
/** The gold coin of this station: first your pay (4.02), later on your key ring (4.19). turn −1…1 = how far it has swung round (0 = facing us) */
export function coin(ctx, x, y, r, { turn = 0, light = [-0.5, -0.85], a = 1, ring = 0, glint = 0, sy = 1 } = {}) {
  const c = Math.max(0.1, Math.cos(turn * Math.PI / 2)), thick = r * 0.13 * Math.sin(turn * Math.PI / 2);
  ctx.save();
  ctx.globalAlpha *= a;
  ctx.translate(x, y);
  ctx.scale(1, sy);
  if (Math.abs(thick) > 0.6) solid(ctx, ell(thick, 0, r * c, r), { fill: '#a5681f', light, lit: '#ffd58a', litW: r * 0.2, shade: '#5c3417', shadeW: r * 0.5 });
  solid(ctx, ell(0, 0, r * c, r), { fill: '#f2b84a', light, lit: '#fff1b8', litW: r * 0.55, litA: 0.95, shade: '#b9701f', shadeW: r * 0.75, shadeA: 0.9, rim: '#fffbe0', rimW: Math.max(1, r * 0.025), rimA: 0.9 });
  wire(ctx, ell(0, 0, r * c * 0.8, r * 0.8), '#a9661f', Math.max(1, r * 0.035), 0.75);
  wire(ctx, ell(light[0] * -r * 0.016, r * 0.018, r * c * 0.8, r * 0.8), '#fff3c2', Math.max(0.8, r * 0.018), 0.75);
  ctx.save();
  ctx.scale(c, 1);
  const size = r * 1.42;
  type(ctx, '$', 0, size * 0.335, { size, col: '#fff0bd', align: 'center', a: 0.9 });
  type(ctx, '$', -r * 0.022, size * 0.335 - r * 0.026, { size, col: '#96561a', align: 'center' });
  ctx.restore();
  if (glint > 0) { ctx.globalAlpha *= glint; clipTo(ctx, ell(0, 0, r * c, r), () => { ctx.globalCompositeOperation = 'lighter'; ctx.rotate(0.5); ctx.fillStyle = grad(ctx, -r * 0.36, 0, r * 0.36, 0, rgba('#fff6cf', 0), rgba('#fffbe6', 0.85), rgba('#fff6cf', 0)); ctx.fillRect(-r * 0.36, -2 * r, r * 0.72, 4 * r); }); }
  ctx.restore();
}
/** Morning clouds as they stand in glass: a wide strip of grain, painted once */
const cloudsIn = (key, col, seed, n = 9) => plate(key, 2400, 900, (x) => {
  for (let i = 0; i < n; i++) {
    const cx = 2400 * ((i + 0.3 + 0.5 * rn(seed + i)) / n), cy = 160 + 560 * rn(seed + 31 + i), w = 200 + 260 * rn(seed + 61 + i);
    for (let j = 0; j < 7; j++) { const u = (j - 3) / 3; K.stipple(x, cx + u * w, cy + 34 * Math.abs(u) + 14 * rn(seed + i * 9 + j), (1 - 0.55 * Math.abs(u)) * w * 0.42, col, 0.62, { pow: 1.5, top: 0.8, sy: 0.4 }); }
  }
});
export const cloudPlate = () => cloudsIn('4.05 clouds', '#ffe6d0', 77, 7);
/**
 * The street with the tower. V = view. o.sun = [X, Y] of the mirrored sun on the glass in metres (null: gone), o.sunR = radius in px,
 * o.passed(floor) = 0…1 how much a floor still glows, o.sign = [MONDAY lit, 9:00 lit], o.signA = how much of the letters is there at all, o.gold = how much light lies on the square, o.far = seen from your desk
 */
export function towerStreet(ctx, V, t, o = {}) {
  const T = TOWER, W = (T.x1 - T.x0) / T.cols, dimNear = o.far ?? 0;
  // sky, from the haze over the street to the last of the night
  const hy = V.p(0, V.y, 1e5)[1];
  ctx.fillStyle = grad(ctx, 0, hy - 1250, 0, hy + 10, '#101b58', [0.35, '#1d3a90'], [0.62, '#5a78c4'], [0.82, '#c7a3b4'], [1, '#ffcf98']);
  ctx.fillRect(-400, -400, 2720, 1900);
  // houses far behind, right and left of the tower
  for (const [x0, x1, y1, z, col] of [[14, 24, 30, 60, '#3b4c97'], [25, 40, 21, 70, '#4a5ba6'], [41, 60, 34, 90, '#5668b0'], [-34, -20, 38, 60, '#33438c'], [62, 90, 17, 100, '#6474b8'], [20, 32, 12, 45, '#2e3d85']]) {
    if (V.p(x1, y1, z)[3] < 1) continue;
    face(ctx, V, [[x0, -2, z], [x1, -2, z], [x1, y1, z], [x0, y1, z]], col, [[[x0, 0, z], [x0, y1 * 0.9, z], '#e9b48f', 0.5], [[x1, y1, z], [x0, y1, z], '#ffe0ac', 0.35]]);
  }
  // the square
  face(ctx, V, [[-60, 0, 0.3], [60, 0, 0.3], [60, 0, 60], [-60, 0, 60]], [[0, 0, 2], [0, 0, 24], '#0c1238', '#232c6c'], [[[0, 0, 1.2], [0, 0, 9], '#080c2a', 0.8]]);
  if (V.y < 12) {
    ctx.save();
    ctx.globalAlpha *= 0.5 * clamp((12 - V.y) / 8);
    for (let i = -11; i <= 11; i++) { const X = i * 1.6, q = V.cut([[X - 0.02, 0, 1], [X + 0.02, 0, 1], [X + 0.02, 0, 22], [X - 0.02, 0, 22]]); if (q.length > 2) { trace(ctx, q); ctx.fillStyle = '#0a0f33'; ctx.fill(); } }
    for (let i = 0; i < 13; i++) { const Z = 2 + i * 1.6, q = V.cut([[-30, 0, Z], [30, 0, Z], [30, 0, Z + 0.04 + Z * 0.004], [-30, 0, Z + 0.04 + Z * 0.004]]); if (q.length > 2) { trace(ctx, q); ctx.fillStyle = '#0a0f33'; ctx.fill(); } }
    ctx.restore();
  }
  // polished slabs: each lies a little differently, those below the sun give its gold back
  if (V.y < 12 && o.gold > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let j = 0; j < 12; j++) for (let i = -8; i < 8; i++) {
      const X = i * 1.6 + 0.04, Z = 2 + j * 1.6 + 0.06, m = (X + 0.76 - (o.sunX ?? 0) * 0.5) / (1.2 + 0.09 * Z), a = o.gold * Math.exp(-m * m) * (0.22 + 0.78 * rn(i * 31 + j * 17 + 5) ** 1.4) * clamp((12 - V.y) / 8); if (a < 0.02) continue;
      const q = V.cut([[X, 0, Z], [X + 1.52, 0, Z], [X + 1.52, 0, Z + 1.5], [X, 0, Z + 1.5]]); if (q.length < 3) continue; trace(ctx, q); ctx.fillStyle = grad(ctx, 0, V.p(0, 0, Z + 1.5)[1], 0, V.p(0, 0, Z)[1], rgba('#ffa860', 0.95 * a), rgba('#d07a44', 0.55 * a)); ctx.fill();
    }
    ctx.restore();
  }
  // the tower: glass that mirrors the morning behind us
  const Y1 = topOf(T.floors), front = [[T.x0, 0, T.z], [T.x1, 0, T.z], [T.x1, Y1, T.z], [T.x0, Y1, T.z]];
  const at = (X, Y) => V.p(X, Y, T.z);
  face(ctx, V, front, [[0, 0, T.z], [0, 62, T.z], '#5a5f9c', '#6f7ec0', '#4f6fc0', '#2f55ae', '#1f3f95', '#18317f', '#122668', '#0f1f58'], [], () => {
    // the sky in the glass, drifting
    const a = at(T.x0, 58), b = at(T.x1, 58), c = at(T.x0, 6), d = at(T.x1, 6), w = Math.max(d[0] - c[0], b[0] - a[0]), h = c[1] - a[1];
    const im = cloudsIn('4.01 clouds', '#c9cdf0', 7);
    ctx.save(); ctx.globalAlpha *= 0.55; ctx.drawImage(im, 200 + ((t * 9) % 700), 0, 1500, 900, c[0] + (d[0] - c[0]) / 2 - w / 2, a[1], w, h); ctx.restore();
    // the houses across the street, mirrored in the lower floors, with a gap where the street runs east
    for (const [x0, x1, y] of [[-13, -9.4, 23], [-9.4, -5.2, 16.2], [-5.2, -2.7, 11.6], [3.4, 6.1, 12.4], [6.1, 9.6, 19.4], [9.6, 13, 14.4]]) face(ctx, V, [[x0, 0, T.z], [x1, 0, T.z], [x1, y, T.z], [x0, y, T.z]], [[0, 0, T.z], [0, 22, T.z], '#161d55', '#223075']);
    // … and at the end of that street the morning itself
    face(ctx, V, [[-2.7, 0, T.z], [3.4, 0, T.z], [3.4, 15, T.z], [-2.7, 15, T.z]], [[0, 3, T.z], [0, 15, T.z], '#eaa67e', '#b58fae', rgba('#6f7ec0', 0)]);
  });
  // seen from your desk the street lies in the shade; what glows and what frames the glass comes after
  if (dimNear > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = mixc('#ffffff', '#5c66ac', dimNear); ctx.fillRect(-400, -400, 2720, 1900); ctx.restore(); }
  const D = (c) => (dimNear > 0 ? mixc(c, '#0b1040', 0.5 * dimNear) : c);
  // floors the sun has passed wake up: pane after pane stays gold
  for (let f = -1; f < T.floors; f++) {
    const g = o.passed ? o.passed(f) : 0;
    if (g <= 0.01) continue;
    const y0 = f < 0 ? 0.2 : topOf(f) + 0.36, y1 = f < 0 ? T.lobby : topOf(f + 1), a = at(T.x0, y0), b = at(T.x0, y1);
    if (b[1] > 1200 || a[1] < -60) continue;
    for (let c = 0; c < T.cols; c++) {
      const X0 = T.x0 + c * W, off = Math.abs(X0 + W / 2 - (o.sunX ?? 0)) / 13, l = clamp((g * 1.5 - off * (1.15 + 1.1 * rn(f * 23 + c * 7)) - 0.1) * 1.6);
      if (l <= 0.01) continue;
      const q = [at(X0, y0), at(X0 + W, y0), at(X0 + W, y1), at(X0, y1)];
      trace(ctx, q);
      ctx.fillStyle = grad(ctx, 0, q[2][1], 0, q[0][1], rgba(D(tone('#d98a55', '#ffc366', l)), Math.min(1, l * 1.25)), rgba(D(tone('#e9a062', '#ffdc92', l)), Math.min(1, l * 1.25)));
      ctx.fill();
    }
  }
  // every pane hangs a little differently
  for (let f = 0; f < T.floors; f++) for (let c = 0; c < T.cols; c++) {
    const k = rn(f * 17 + c * 5 + 3) - 0.5;
    if (Math.abs(k) < 0.16) continue;
    const [X0, X1, y0, y1] = [T.x0 + c * W, T.x0 + (c + 1) * W, topOf(f), topOf(f + 1)], a = at(X0, y0), b = at(X1, y1);
    if (a[1] < -40 || b[1] > 1120) continue;
    trace(ctx, [a, at(X1, y0), b, at(X0, y1)]);
    ctx.fillStyle = k > 0 ? rgba('#dfe6ff', 0.2 * k) : rgba('#070c33', -0.44 * k);
    ctx.fill();
  }
  // the sun itself, cut to pieces by the panes
  if (o.sun) {
    const s = at(...o.sun), R = o.sunR ?? 66;
    wash(ctx, s[0], s[1], R * 7.5, '#ffb469', 0.5 * (o.sunA ?? 1), { core: 0.2 });
    for (let f = -1; f < T.floors; f++) for (let c = 0; c < T.cols; c++) {
      const [X0, X1, y0, y1] = [T.x0 + c * W, T.x0 + (c + 1) * W, f < 0 ? 0 : topOf(f), topOf(f + 1)], q = [at(X0, y0), at(X1, y0), at(X1, y1), at(X0, y1)];
      const mx = (q[0][0] + q[2][0]) / 2, my = (q[0][1] + q[2][1]) / 2;
      if (Math.hypot(mx - s[0], my - s[1]) > R * 2.1 + 40) continue;
      const jx = (rn(f * 7 + c * 13 + 40) - 0.5) * R * 0.16, jy = (rn(f * 11 + c * 3 + 80) - 0.5) * R * 0.2;
      ctx.save(); trace(ctx, q); ctx.clip();
      ctx.fillStyle = gradR(ctx, s[0] + jx, s[1] + jy, R * 2, [0, 'rgba(255,253,232,1)'], [0.46, 'rgba(255,246,200,1)'], [0.5, 'rgba(255,214,132,.85)'], [0.72, 'rgba(255,184,104,.3)'], [1, 'rgba(255,170,90,0)']);
      ctx.globalAlpha *= o.sunA ?? 1;
      ctx.fillRect(s[0] - R * 2.4, s[1] - R * 2.4, R * 4.8, R * 4.8);
      ctx.restore();
    }
  }
  // the frame of the glass: sills with their undersides, posts that stand forward
  const near = o.sun ? at(...o.sun) : null, warm = (x, y) => (near ? Math.exp(-(((x - near[0]) / 330) ** 2) - ((y - near[1]) / 210) ** 2) : 0);
  for (let f = 0; f <= T.floors; f++) {
    const y = topOf(f), a = at(T.x0, y), b = at(T.x1, y);
    if (a[1] < -60 || a[1] > 1180) continue;
    const band = [a, b, at(T.x1, y + 0.36), at(T.x0, y + 0.36)], w = (x) => warm(x, a[1]) + 0.5 * (o.passed ? Math.max(o.passed(f - 1), o.passed(f)) : 0) * Math.exp(-(((x - at(o.sunX ?? 0, y)[0]) / 420) ** 2));
    trace(ctx, band);
    ctx.fillStyle = grad(ctx, a[0], 0, b[0], 0, ...[0, 0.2, 0.35, 0.5, 0.65, 0.8, 1].map((u) => [u, D(mixc('#16225f', '#e8a35c', 0.75 * w(lerp(a[0], b[0], u))))]));
    ctx.fill();
    const low = V.cut([[T.x0, y, T.z - 0.3], [T.x1, y, T.z - 0.3], [T.x1, y, T.z], [T.x0, y, T.z]]);
    if (V.y < y) { trace(ctx, low); ctx.fillStyle = grad(ctx, a[0], 0, b[0], 0, ...[0, 0.25, 0.5, 0.75, 1].map((u) => [u, mixc('#0c1440', '#ffce86', 0.95 * Math.min(1, w(lerp(a[0], b[0], u))))])); ctx.fill(); }
  }
  for (let c = 0; c <= T.cols; c++) {
    const X = T.x0 + c * W, z = T.z - 0.42, side = V.x > X ? 0.07 : -0.07;
    face(ctx, V, [[X + side, 0, z], [X + side, Y1, z], [X + side, Y1, T.z], [X + side, 0, T.z]], '#0d1646');
    const [a, b] = [V.p(X, 0, z), V.p(X, Y1, z)];
    const q = [[X - 0.07, 0, z], [X + 0.07, 0, z], [X + 0.07, Y1, z], [X - 0.07, Y1, z]].map((p) => V.p(...p));
    trace(ctx, q);
    if (near) {
      const along2 = (y) => lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1]));
      ctx.fillStyle = grad(ctx, 0, near[1] - 420, 0, near[1] + 420, ...[0, 0.25, 0.5, 0.75, 1].map((u) => [u, mixc('#3a55a8', '#fff0c0', warm(along2(near[1] - 420 + 840 * u), near[1] - 420 + 840 * u))]));
    } else ctx.fillStyle = D('#3a55a8');
    ctx.fill();
  }
  // letters on the facade: dark in the street, lit when you sit at your desk
  if (o.sign) {
    const [on1, on2] = o.sign, p = at(0, T.sign), q = at(0, T.sign + 2), size = (p[1] - q[1]) / 2 / 0.7 * 1.9;
    if (p[1] > -60 && size > 6 && (o.signA ?? 1) > 0) {
      const squash = 1, w1 = textW('MONDAY', { size }), w2 = textW('9:00', { size }), gap = size * 0.34, x0 = at(o.signX ?? 0, T.sign)[0] - (w1 + gap + w2) / 2;
      ctx.save(); ctx.globalAlpha *= o.signA ?? 1; ctx.translate(0, p[1]); ctx.scale(1, squash);
      for (const [s, x, on] of [['MONDAY', x0, on1], ['9:00', x0 + w1 + gap, on2]]) {
        type(ctx, s, x + size * 0.02, size * 0.03, { size, col: '#0a1140', a: 0.85 });
        type(ctx, s, x, 0, { size, col: tone('#1a286c', '#fff3c9', on), glow: on > 0.05 ? rgba('#ffb04e', on) : null, glowR: size * 0.34 });
      }
      if (on1 + on2 > 0.1) wash(ctx, x0 + (w1 + gap + w2) / 2, -size * 0.35, w1, '#ffb56a', 0.2 * (on1 + on2), { sy: 0.3 });
      ctx.restore();
    }
  }
  if (V.y < 20) entrance(ctx, V, o);
  neighbours(ctx, V, o, D);
}
function entrance(ctx, V, o) {
  const T = TOWER;
  // the entrance: a dark canopy, doors with light behind them
  const zz = T.z - 0.5, inLight = 0.35 + 0.65 * (o.gold ?? 0);
  face(ctx, V, [[-3.4, 0, T.z - 0.05], [3.4, 0, T.z - 0.05], [3.4, 3.5, T.z - 0.05], [-3.4, 3.5, T.z - 0.05]], [[0, 0, T.z], [0, 3.5, T.z], mixc('#a8683f', '#ffd28c', inLight), mixc('#5a4668', '#e9a25d', inLight)]);
  for (const X of [-3.4, -1.75, 0, 1.75, 3.4]) face(ctx, V, [[X - 0.07, 0, zz], [X + 0.07, 0, zz], [X + 0.07, 3.5, zz], [X - 0.07, 3.5, zz]], '#0d1440');
  box3(ctx, V, [-4.2, 4.2, 3.5, 3.85, T.z - 2.4, T.z], { front: '#2a3a86', under: '#0b1138', top: '#0b1138', left: '#111a4c', right: '#111a4c' }, { grains: [[[0, 3.5, T.z - 2.4], [3.6, 3.7, T.z - 2.4], '#f1b170', 0.7 * (o.gold ?? 0)]] });
  // the gold on the square: a mirror image on polished stone
  if (o.sun && o.gold > 0) {
    const m = V.p(o.sun[0], -o.sun[1] * 0.9, T.z);
    wash(ctx, m[0], Math.min(1060, m[1]), 330, '#ffc478', 0.55 * o.gold, { sy: 0.62 });
    wash(ctx, 960, V.p(0, 0, 18)[1], 700, '#ffb066', 0.3 * o.gold, { sy: 0.13 });
  }
}
/** The houses left and right of us: dark, only their edges catch the light */
function neighbours(ctx, V, o, D) {
  const wall = (X, z0, z1, h, dir, seed) => {
    face(ctx, V, [[X, 0, z0], [X, 0, z1], [X, h, z1], [X, h, z0]], [[X, 0, z0], [X, 0, z1], '#070b28', '#121b50'], [[[X, 6, z1], [X, 6, z1 - 7], '#3c56ac', 0.55]], () => {
      for (let y = 3.2; y < h - 1; y += 3.3) for (let z = z0 + 0.7; z < z1 - 0.8; z += 1.9) {
        const lit = rn(seed + Math.round(y * 3) + Math.round(z * 7)) > 0.93, q = V.cut([[X, y, z], [X, y, z + 1.05], [X, y + 1.9, z + 1.05], [X, y + 1.9, z]]);
        if (q.length > 2) { trace(ctx, q); ctx.fillStyle = lit ? '#c8884f' : '#0a103a'; ctx.fill(); }
      }
    });
    face(ctx, V, [[X, h - 0.5, z0], [X, h - 0.5, z1], [X - dir * 0.25, h, z1], [X - dir * 0.25, h, z0]], D('#2b3d8a'));
    face(ctx, V, [[X - dir * 0.02, 0, z1], [X + dir * 0.45, 0, z1], [X + dir * 0.45, h, z1], [X - dir * 0.02, h, z1]], D(tone('#24357c', '#e39c5c', 0.75 * (o.gold ?? 0))));
  };
  wall(-15.4, 2.5, 20, 44, -1, 11);
  wall(16.4, 2.5, 20.5, 27, 1, 57);
}

// ---------- your hand with the coin: open, and then it shuts over the gold. u = 0 open … 1 fist. (x, y) = root of the fingers ----------
export function coinHand(ctx, x, y, s, t, u, o = {}) {
  const m = K.SKIN.you, L = o.light || [-0.25, -1], c = o.coin || null, fold = E.sio(seg(u, 0.32, 1));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, o.flat ?? 0.88);
  const at = (a, b) => [a * s, b * s], up = -26 * E.sio(seg(u, 0, 0.7));
  K.hand(ctx, 'open', 0, 0, s, t, { palmUp: true, curl: u * 0.86, spread: lerp(0.45, 0.1, u), thumbIn: u * 1.3, light: L, sl: o.sl || K.SLEEVE.coat, rim: o.rim, rimA: o.rimA, sleeveLen: 640, item: (g) => {
    if (c) { const p = at(-2, 58 + up); if (u > 0.85) return; speckR(g, p[0], p[1] + 10 * s, c.r * 0.7, c.r * 1.5, m.shade, 0.8 * (c.on ?? 1), { sy: 0.8 }); coin(g, p[0] + (c.dx ?? 0), p[1] + (c.dy ?? 0), c.r, c); }
  } });
  if (fold > 0) {
    const roots = [[-42, 6, 17.4, 82], [-14, -8, 18.4, 104], [15, -5, 18, 102], [43, 10, 16, 80]];
    for (const i of [3, 0, 2, 1]) {
      const [fx, fy, r, len] = roots[i], tip = lerp(fy - 26, fy + len, fold);
      solid(ctx, limb([at(fx, fy - 30), at(fx * 0.98, lerp(fy - 30, tip, 0.5)), at(fx * 0.93, tip)], [r * s, r * 1.02 * s, r * 0.88 * s], { capA: 0.9 }), { fill: m.fill, light: L, lit: m.lit, litW: 9 * s, shade: m.shade, shadeW: 13 * s, shadeA: 0.95, rim: o.rim, rimW: 1.4 * s, rimA: o.rimA ?? 0.5 });
      if (fold > 0.4) line(ctx, curveOpen([at(fx - r * 0.7, fy + 8), at(fx, fy + 12), at(fx + r * 0.7, fy + 8)]), m.line, 2 * s, { a: 0.45 * seg(fold, 0.4, 0.8) });
    }
    const v = E.sio(seg(u, 0.5, 1));
    solid(ctx, limb([at(-60, 92), at(lerp(-76, -50, v), lerp(58, 84, v)), at(lerp(-84, 14, v), lerp(24, 82, v))], [23 * s, 19.5 * s, 15.6 * s]), { fill: m.fill, light: L, lit: m.lit, litW: 9 * s, shade: m.shade, shadeW: 13 * s });
  }
  ctx.restore();
}

// ---------- your desk: a laptop that opens like a gate. X right, Y up, Z away; the hinge lies at [x, 0, z] ----------
export const LIST = ['REVIEW A CONTRACT', 'ADD UP THE BUDGET', 'BOOK THE TRAIN', 'FIX THE SLIDES', 'HIRE SOMEONE', 'LAUNCH OR WAIT', 'RAISE THE PRICE', 'TURN DOWN THE OFFER'];
const SCREEN = [1240, 800], ROW = (i) => 236 + i * 70;
const screenPlate = () => plate('4.03 screen', SCREEN[0], SCREEN[1], (x, w, h) => {
  x.fillStyle = grad(x, 0, 0, w, h, '#fff8e2', '#fff1cf', '#fbe3b2'); x.fillRect(0, 0, w, h);
  type(x, 'TODAY', 74, 146, { size: 132, col: '#1b2260' });
  type(x, '4 OF 8', w - 78, 140, { size: 44, font: 'sans', weight: 600, col: '#b06a1f', align: 'right', track: 0.05 });
  x.fillStyle = '#1b2260'; x.fillRect(76, 178, w - 152, 4);
  LIST.forEach((s, i) => {
    const y = ROW(i), done = i < 4;
    if (done) { const row = rrect(66, y - 31, w - 132, 62, 18); fill(x, row, '#ffd06c'); clipTo(x, row, () => speck(x, w - 66, y + 30, w * 0.55, y - 10, '#f2ab4a', 0.75)); }
    wire(x, rrect(88, y - 20, 40, 40, 9), done ? '#8a4f14' : '#3b4488', 4.4, done ? 0.55 : 0.9);
    if (done) K.check(x, 108, y, 46, 1, { col: '#8a4512' });
    type(x, s, 158, y + 16, { size: 45, font: 'sans', weight: 600, col: done ? '#6b3a12' : '#262f78', track: 0.02 });
  });
});
const lidShell = { fill: '#2c3778', lit: '#6f86d4', shade: '#121845' };
/** o: { x, z hinge, w, d, angle (degrees), on 0…1 light of the screen, blaze(i) 0…1 per finished row } → M(u, v) of the screen (0, 0 = top left) */
export function laptop(ctx, V, t, o) {
  const { x, z, w, d } = o, a = o.angle * Math.PI / 180, [x0, x1] = [x - w / 2, x + w / 2], h = 0.016, on = o.on ?? 0, near = Math.max(on, 0.92 * (o.slit ?? 0)); // near = the light on the keys: strongest while the lid is still low over them
  const lid = (u, v, lift = 0) => { const r = d * (1 - v); return [lerp(x0, x1, u), h + r * Math.sin(a) + lift * Math.cos(a), z - r * Math.cos(a) + lift * Math.sin(a)]; };
  const M = (u, v) => V.p(...lid(u, v));
  // the shadow under it, the shell, the deck with its keys
  face(ctx, V, [[x0 - 0.02, 0.001, z - d - 0.05], [x1 + 0.03, 0.001, z - d - 0.05], [x1 + 0.03, 0.001, z + 0.03], [x0 - 0.02, 0.001, z + 0.03]], rgba('#05071f', 0.55));
  box3(ctx, V, [x0, x1, 0, h, z - d, z], { front: mixc('#2c3778', '#ffdc9c', 0.5 * near), top: mixc('#333f86', '#8f86a8', 0.75 * near), left: '#1b2258', right: '#1b2258' });
  if (o.angle > 0.6) {
    const key = tone('#161c50', '#3a3560', near), edge = tone('#4a58a4', '#ffe0a6', near);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 13; c++) {
      const X = lerp(x0 + 0.035, x1 - 0.035, c / 13), Z = z - 0.035 - r * 0.042, kw = (w - 0.07) / 13 - 0.007;
      face(ctx, V, [[X, h + 0.001, Z - 0.034], [X + kw, h + 0.001, Z - 0.034], [X + kw, h + 0.001, Z], [X, h + 0.001, Z]], key);
      face(ctx, V, [[X, h + 0.001, Z - 0.004], [X + kw, h + 0.001, Z - 0.004], [X + kw, h + 0.001, Z], [X, h + 0.001, Z]], edge);
    }
    face(ctx, V, [[x - 0.085, h + 0.001, z - d + 0.02], [x + 0.085, h + 0.001, z - d + 0.02], [x + 0.085, h + 0.001, z - 0.255], [x - 0.085, h + 0.001, z - 0.255]], tone('#3b4891', '#c9ad9f', near));
    if (near > 0) { const low = near * (1 - seg(o.angle, 8, 60)); face(ctx, V, [[x0, h + 0.002, z - d], [x1, h + 0.002, z - d], [x1, h + 0.002, z], [x0, h + 0.002, z]], [[V.x, h, z], [V.x, h, z - d], rgba('#ffdfa0', 0.5 * near), rgba('#f2b27a', 0.05 * near + 0.5 * low)], [[[V.x, h, z], [V.x, h, z - d * 0.6], '#fff0c6', 0.5 * near]]); }
  }
  // the lid
  const q = [M(0, 0), M(1, 0), M(1, 1), M(0, 1)], inside = (q[1][0] - q[0][0]) * (q[3][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[3][0] - q[0][0]) > 0;
  if (!inside && o.slit > 0) { // the first gap: nothing but light between the lid and the keys
    const g = [V.p(x0, h, z - d), V.p(x1, h, z - d), M(1, 0), M(0, 0)], k = o.slit * (1 - E.sio(seg(o.angle, 4, 12.5))), my = (g[0][1] + g[3][1]) / 2, tall = Math.abs(g[0][1] - g[3][1]);
    if (k > 0) {
      ctx.save(); ctx.globalAlpha *= k; trace(ctx, g); ctx.fillStyle = grad(ctx, 0, g[3][1], 0, g[0][1], '#fff9e4', [0.5, '#ffe4b4'], '#ffb27a'); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= 0.75 * k; ctx.translate((g[0][0] + g[1][0]) / 2, my); ctx.scale(1, 0.17); const R0 = (g[1][0] - g[0][0]) * 0.72 + tall; ctx.fillStyle = gradR(ctx, 0, 0, R0, rgba('#ffc46c', 0.95), [0.55, rgba('#ff9f52', 0.45)], [1, rgba('#ff8a48', 0)]); ctx.fillRect(-R0, -R0, 2 * R0, 2 * R0); ctx.restore();
    }
  }
  if (!inside) {
    face(ctx, V, [lid(0, 0, 0.008), lid(1, 0, 0.008), lid(1, 1, 0.008), lid(0, 1, 0.008)], [lid(0, 0), lid(0.4, 1), lidShell.lit, lidShell.fill], [[lid(1, 1), lid(0.4, 0.3), lidShell.shade, 0.8]]);
    face(ctx, V, [lid(0, 0, 0.008), lid(1, 0, 0.008), lid(1, 0, 0), lid(0, 0, 0)], mixc('#8ea4ea', '#fff3cf', Math.max(on, 0.9 * (o.slit ?? 0))));
  } else {
    const rim = 0.018;
    face(ctx, V, [lid(-rim, -rim * 1.6), lid(1 + rim, -rim * 1.6), lid(1 + rim, 1), lid(-rim, 1)], '#141a4a');
    face(ctx, V, [lid(-rim, -rim * 1.6), lid(1 + rim, -rim * 1.6), lid(1 + rim, -rim * 1.6 + 0.012), lid(-rim, -rim * 1.6 + 0.012)], '#7c92dd');
    strips(ctx, screenPlate(), M);
    for (let i = 0; i < 4; i++) {
      const b = o.blaze ? o.blaze(i) : 0;
      if (b <= 0.01) continue;
      const y0 = (ROW(i) - 31) / SCREEN[1], y1 = (ROW(i) + 31) / SCREEN[1], e = [M(66 / 1240, y0), M(1174 / 1240, y0), M(1174 / 1240, y1), M(66 / 1240, y1)];
      ctx.save(); trace(ctx, e); ctx.strokeStyle = rgba('#fff4c8', b); ctx.lineWidth = 3 + 7 * b; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
      // the box lights up behind its check. The check itself keeps its dark ink: a pale one would look like an empty box while the flash fades
      ctx.save(); trace(ctx, e); ctx.clip(); wash(ctx, lerp(e[0][0], e[1][0], 0.038), (e[0][1] + e[3][1]) / 2, 1.3 * (e[3][1] - e[0][1]), '#fff3c4', 0.95 * b, { op: 'source-over' }); ctx.restore(); // only its own row: the neighbours' checks and the words stay dark
      checkOn(ctx, FLAT, M(108 / 1240, 0)[0], (e[0][1] + e[3][1]) / 2, (e[3][1] - e[0][1]) * (0.74 + 0.5 * b), 1, { col: '#8a4512' });
    }
  }
  return M;
}
/** The desk by the window: top, sill, posts. on = light of the screen, reach = how far it falls towards us */
export function deskTop(ctx, V, t, o = {}) {
  const on = o.on ?? 0, { x, z, w, d } = o.lap;
  face(ctx, V, [[-4, 0, -1.6], [4, 0, -1.6], [4, 0, 0.62], [-4, 0, 0.62]], [[0, 0, -0.75], [0, 0, 0.62], '#12163f', '#232d6e', '#4a5fae'], [[[0, 0, 0.62], [0, 0, 0.1], '#8fa6e6', 0.5]]);
  face(ctx, V, [[-4, 0, 0.62], [4, 0, 0.62], [4, 0.035, 0.62], [-4, 0.035, 0.62]], '#0f1440');
  for (const X of o.posts ?? [-0.72, 1.06]) { face(ctx, V, [[X - 0.03, 0, 0.7], [X + 0.03, 0, 0.7], [X + 0.03, 3, 0.7], [X - 0.03, 3, 0.7]], '#0d1240'); face(ctx, V, [[X + 0.022, 0, 0.7], [X + 0.03, 0, 0.7], [X + 0.03, 3, 0.7], [X + 0.022, 3, 0.7]], '#7f98e2'); }
  if (on > 0.01 || o.slit > 0.01) {
    const k = Math.max(E.sio(clamp(on * 4.5)), o.slit ?? 0), r = 0.03 + 0.2 * k + 1.02 * on, zf = z - d; // the first light under the lid grows in, it is not switched on
    face(ctx, V, [[x - w / 2, 0.001, zf], [x + w / 2, 0.001, zf], [x + w / 2 + r * 0.5, 0.001, zf - r], [x - w / 2 - r * 0.5, 0.001, zf - r]], [[x, 0, zf], [x, 0, zf - 0.6], rgba('#ffdf9f', 0.85 * k), rgba('#e9a268', 0.42 * k), rgba('#c77d6a', 0.16 * k)], [[[x, 0, zf], [x, 0, zf - 0.5], '#fff0c4', 0.6 * k]]);
    for (const s of [-1, 1]) face(ctx, V, [[x + s * w / 2, 0.001, z - d * 0.2], [x + s * w / 2, 0.001, zf], [x + s * (w / 2 + r * 0.55), 0.001, zf - r], [x + s * (w / 2 + r * 0.7), 0.001, z - d * 0.4]], [[x + s * w / 2, 0, z - d / 2], [x + s * (w / 2 + 0.5), 0, z - d / 2], rgba('#f7c184', 0.5 * on), rgba('#c77d6a', 0)]);
  }
}
/** Your mug from the side, x, y = middle of its foot, h = height. o: { fill, light, steam 0…1 } */
export function mug(ctx, x, y, h, t, o = {}) {
  const w = h * 0.86, m = { fill: '#3f58b4', lit: '#a9bdf4', shade: '#182055', ...o.m };
  if (o.steam) steam(ctx, x, y - h * 1.04, h * 1.5, t, o.steam);
  wire(ctx, ell(x + w * 0.56 * (o.flip ?? 1), y - h * 0.5, w * 0.2, h * 0.25), m.shade, h * 0.13);
  wire(ctx, ell(x + w * 0.56 * (o.flip ?? 1), y - h * 0.51, w * 0.2, h * 0.25), m.fill, h * 0.08);
  solid(ctx, blob([[x - w / 2, y - h, 1], [x + w / 2, y - h, 1], [x + w * 0.46, y - h * 0.12], [x + w * 0.34, y, 1], [x - w * 0.34, y, 1], [x - w * 0.46, y - h * 0.12]], 0.8), { fill: m.fill, light: o.light || [-0.8, -0.5], lit: m.lit, litW: w * 0.32, shade: m.shade, shadeW: w * 0.5, rim: o.rim, rimW: h * 0.02 });
  solid(ctx, ell(x, y - h, w / 2, h * 0.09), { fill: '#1a1f52', light: [0, 1], lit: '#6d4a3a', litW: h * 0.06 });
  wire(ctx, ell(x, y - h, w / 2, h * 0.09), m.lit, Math.max(1, h * 0.025), 0.8);
}
/** Steam: three slow ribbons of grain */
export function steam(ctx, x, y, h, t, a = 1, col = '#ffe9c8') {
  for (let i = 0; i < 3; i++) {
    const pts = [];
    for (let j = 0; j <= 10; j++) { const v = j / 10; pts.push([x + (i - 1) * h * 0.09 + Math.sin(v * 5 + i * 2 - t * 1.4) * h * 0.09 * v, y - v * h * (0.8 + 0.2 * i % 2)]); }
    for (let j = 0; j < 10; j++) { const v = j / 10; ctx.save(); ctx.globalAlpha *= a * 0.34 * Math.sin(Math.PI * Math.min(1, v * 1.1 + 0.08)); ctx.strokeStyle = K.grainIn(ctx, col, 8); ctx.lineWidth = h * (0.05 + 0.1 * v); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...pts[j]); ctx.lineTo(...pts[j + 1]); ctx.stroke(); ctx.restore(); }
  }
}
/**
 * You from behind, large and near, in the shadow: (x, y) = middle of the head, s = 1 → head 270 high.
 * o: { side: 1 | −1 where the light stands, on 0…1 how strong it is, rim, cool: colour of the light on the other side, tilt }
 */
export function youBehind(ctx, x, y, s, t, o = {}) {
  const side = o.side ?? 1, on = step(o.on ?? 1, 12), b = (breath(t, 1) - 0.5) * 5, rim = o.rim ?? '#ffe9b8', cool = o.cool ?? '#7f98e8', tilt = (o.tilt ?? 0) + 0.008 * sway(t, 3);
  const coat = { fill: mixc('#6b4535', '#bd812c', on), lit: mixc('#a06f45', '#ffd880', on), shade: '#38243f' }, hair = { fill: '#17164c', lit: mixc('#39418e', '#8f86c4', on), shade: '#090726' };
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * side, s);
  const L = [1, -0.35];
  const body = blob([[-430, 900, 1], [-380, 470], [-286, 286 + b], [-124, 210 + b], [124, 210 + b], [286, 286 + b], [380, 470], [430, 900, 1]], 0.85);
  solid(ctx, body, { fill: coat.fill, light: L, lit: coat.lit, litW: 60, shade: coat.shade, shadeW: 330, rim, rimW: 5, rimA: 0.35 + 0.65 * on });
  clipTo(ctx, body, () => { K.crescent(ctx, body, -1, -0.5, 9, cool, 0.35, { n: 3 }); line(ctx, curveOpen([[232, 262 + b], [286, 420], [306, 900]], 10), coat.shade, 7, { a: 0.55 }); });
  ctx.save();
  ctx.translate(0, 60 + b);
  ctx.rotate(tilt * side);
  ctx.translate(0, -60);
  const neck = blob([[-58, 60, 1], [-52, 190, 1], [60, 190, 1], [64, 60, 1]], 0.6);
  fill(ctx, neck, mixc('#5a3548', '#a2614a', on));
  clipTo(ctx, neck, () => speck(ctx, 70, 120, -10, 130, '#ffca98', 0.8 * on));
  solid(ctx, blob([[104, -14], [128, -24], [138, 0], [126, 34], [102, 40]], 0.9), { fill: mixc('#6a4050', '#d48b5c', on), light: L, lit: '#ffd9a8', litW: 10, shade: '#5a3048', shadeW: 14 });
  const head = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95);
  solid(ctx, head, { fill: hair.fill, light: L, lit: hair.lit, litW: 66, shade: hair.shade, shadeW: 140, rim, rimW: 5, rimA: 0.3 + 0.7 * on });
  clipTo(ctx, head, () => { for (let i = 0; i < 9; i++) line(ctx, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), '#3a3a8c', 2.4, { a: 0.34 }); K.crescent(ctx, head, -1, -0.5, 7, cool, 0.4, { n: 3 }); });
  ctx.restore();
  const hood = blob([[-196, 196 + b], [-150, 128 + b], [-70, 106 + b], [0, 118 + b], [74, 106 + b], [156, 130 + b], [200, 198 + b], [150, 262 + b], [0, 306 + b], [-150, 262 + b]], 0.95);
  solid(ctx, hood, { fill: mixc('#7a5038', '#d6952e', on), light: L, lit: mixc('#b98350', '#ffe08c', on), litW: 60, shade: '#4a2c40', shadeW: 150, rim, rimW: 5, rimA: 0.35 + 0.65 * on });
  line(ctx, curveOpen([[-168, 190 + b], [-90, 150 + b], [0, 160 + b], [96, 150 + b], [172, 192 + b]], 10), '#4a2c40', 5, { a: 0.6 });
  line(ctx, curveOpen([[-120, 236 + b], [0, 262 + b], [120, 238 + b]], 10), '#4a2c40', 4, { a: 0.4 });
  ctx.restore();
}

// ---------- the finished work (4.04): a sheet that unfolds in three flaps, clean to the corners ----------
const SHEET = [560, 732];
const contractPage = () => plate('4.04 contract', SHEET[0] * 2, SHEET[1] * 2, (x) => {
  x.scale(2, 2);
  const [w, h] = SHEET;
  x.fillStyle = grad(x, 0, 0, w, h, '#fffaea', '#fdf1d2'); x.fillRect(0, 0, w, h);
  type(x, 'CONTRACT', w / 2, 92, { size: 74, align: 'center', col: '#1b2260' });
  x.fillStyle = '#1b2260'; x.fillRect(60, 118, w - 120, 2.5);
  const bar = (y, a, b, c = '#8b8fb8') => fill(x, rrect(a, y, b - a, 9, 4.5), c);
  for (let i = 0; i < 4; i++) { const y = 156 + i * 108 + (i > 0 ? 6 : 0); type(x, `${i + 1}.`, 60, y + 13, { size: 28, col: '#1b2260' }); bar(y, 100, 100 + [210, 150, 240, 180][i], '#3b4290'); for (let j = 0; j < 3; j++) bar(y + 24 + j * 20, 100, j === 2 ? 330 + 40 * rn(i + 60) : w - 60); }
  x.fillStyle = '#1b2260'; x.fillRect(60, h - 88, 240, 2.5);
  type(x, '×', 60, h - 96, { size: 40, col: '#1b2260' });
  type(x, 'SIGNATURE', 60, h - 58, { size: 20, font: 'sans', weight: 600, col: '#5a608f', track: 0.12 });
  settle(x);
});
/** o: { x, y, w } = place of the sheet, open = [flap 2, flap 3] 0…1, check 0…1 */
export function contractSheet(ctx, o) {
  const im = contractPage(), h = o.w * SHEET[1] / SHEET[0], fh = h / 3, [x0, x1] = [o.x, o.x + o.w], [a, b] = o.open;
  // the folds seen from the side: every fold is [y, how far it stands off the page]; the second flap turns round the first fold, the third one round the lower edge of the second
  const t2 = Math.PI * (1 - a), t3 = t2 + Math.PI * (1 - b), f1 = [o.y + fh, 0], f2 = [f1[0] + fh * Math.cos(t2), Math.sin(t2)], f3 = [f2[0] + fh * Math.cos(t3), Math.sin(t2) + Math.sin(t3)];
  const flap = ([ya, za], [yb, zb], turn, third) => {
    const front = Math.cos(turn) > 0, s = Math.abs(Math.sin(turn)), M = (p, q) => { const w = o.w * 0.09 * lerp(za, zb, q); return [lerp(x0 - w, x1 + w, p), lerp(ya, yb, q)]; };
    if (Math.abs(yb - ya) < 0.6) return;
    if (front) strips(ctx, im, (p, v) => M(p, v * 3 - third), { v0: third / 3, v1: (third + 1) / 3, n: Math.max(2, Math.ceil(Math.abs(yb - ya) / 3)) });
    else { trace(ctx, [M(0, 0), M(1, 0), M(1, 1), M(0, 1)]); ctx.fillStyle = '#f4e3bb'; ctx.fill(); }
    trace(ctx, [M(0, 0), M(1, 0), M(1, 1), M(0, 1)]); ctx.fillStyle = rgba('#6b3a2c', front ? 0.34 * s : 0.05 + 0.29 * s); ctx.fill();
  };
  const total = Math.max(fh, f2[0] - o.y, f3[0] - o.y);
  K.drop(ctx, rrect(x0, o.y, o.w, total, 2), 14, 18, '#3a2150', 0.42);
  strips(ctx, im, (p, v) => [lerp(x0, x1, p), lerp(o.y, o.y + fh, v * 3)], { v0: 0, v1: 1 / 3 });
  flap(f1, f2, t2, 1);
  if (a > 0.5) flap(f2, f3, t3, 2);
  for (const y of [f1[0], f2[0]]) if (y < o.y + total - 4) { ctx.fillStyle = rgba('#c79a62', 0.4); ctx.fillRect(x0, y - 1.2, o.w, 2.4); }
  if (o.check > 0) checkOn(ctx, FLAT, o.x + o.w * 0.79, o.y + h * 0.885, o.w * 0.24, o.check, { col: '#e8951f', glow: '#ffc25a', glowA: 0.9 });
}

// =====================================================================================================================
// C · THE GLASS FRONT FROM OUTSIDE (4.05 to 4.08). Units: px at zoom 1. Forty panes, 8 × 5, right of a wall of stone; your own window below the writing
// =====================================================================================================================
export const WALL = { x: 484, y: 60, w: 174, h: 140, cols: 8, rows: 5, mine: [54, 338, 376, 500], lintel: [36, 296, 412, 36] };
const ln = (...p) => p, cu = (...p) => curveOpen(p, 5), oo = (x, y, r, q = r) => Array.from({ length: 15 }, (_, i) => [x + r * Math.cos(i / 14 * TAU - 1.7), y + q * Math.sin(i / 14 * TAU - 1.7)]), bx = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
/** Forty jobs, each drawn with a finger in a few strokes, middle at (0, 0), about 90 × 70 */
export const JOBS = [
  /* chair */ [ln([-18, -34], [-14, 34]), ln([-18, 4], [18, 4], [20, 34]), ln([-16, -34], [-2, -34], [2, 4])],
  /* floor plan */ [bx(-38, -28, 76, 56), ln([-4, -28], [-4, 2]), ln([-4, 16], [-4, 28]), ln([-38, 6], [-18, 6]), ln([14, 0], [38, 0])],
  /* lettering */ [cu([-34, 26], [-24, -4], [-14, -30]), cu([-14, -30], [-6, 0], [0, 26]), ln([-28, 8], [-4, 6]), cu([14, -30], [14, 0], [14, 26]), cu([14, 4], [32, -2], [36, 14], [28, 27], [14, 22])],
  /* figure of a game */ [bx(-14, -34, 28, 22), ln([-6, -25], [-5, -23]), ln([6, -25], [7, -23]), ln([-20, -4], [20, -4]), ln([0, -12], [0, 14]), ln([0, 14], [-14, 32]), ln([0, 14], [14, 32])],
  /* bars */ [ln([-36, -30], [-36, 30], [38, 30]), bx(-24, 6, 14, 24), bx(-3, -10, 14, 40), bx(18, -26, 14, 56)],
  /* notes */ [oo(-20, 22, 9, 7), oo(18, 16, 9, 7), ln([-11, 22], [-11, -26], [27, -32], [27, 16]), ln([-11, -14], [27, -20])],
  /* house */ [ln([-36, 0], [0, -32], [36, 0]), ln([-26, -6], [-26, 30], [26, 30], [26, -6]), bx(-6, 8, 13, 22)],
  /* lamp */ [ln([-24, 32], [12, 32]), ln([-6, 32], [-22, -2], [6, -22]), ln([-4, -34], [26, -18], [14, 0], [-4, -34])],
  /* shirt */ [ln([-14, -28], [-38, -14], [-28, 2], [-20, -4], [-20, 32], [20, 32], [20, -4], [28, 2], [38, -14], [14, -28]), cu([-14, -28], [0, -18], [14, -28])],
  /* bottle */ [cu([-6, -36], [-6, -18], [-16, -4], [-16, 30]), ln([-16, 31], [16, 31]), cu([6, -36], [6, -18], [16, -4], [16, 30]), ln([-7, -36], [7, -36]), bx(-16, 4, 32, 16)],
  /* pin on a map */ [cu([0, 20], [-18, -8], [-14, -28], [0, -34], [14, -28], [18, -8], [0, 20]), oo(0, -14, 6), cu([-14, 16], [-36, 26], [0, 34], [36, 26], [14, 16])],
  /* camera */ [bx(-36, -18, 72, 46), oo(0, 5, 14), ln([-14, -18], [-9, -29], [9, -29], [14, -18]), ln([24, -9], [27, -9])],
  /* video */ [bx(-38, -27, 76, 54), ln([-10, -13], [16, 0], [-10, 13], [-10, -13])],
  /* cube */ [ln([0, -34], [32, -18], [32, 16], [0, 34], [-32, 16], [-32, -18], [0, -34]), ln([-32, -18], [0, -2], [32, -18]), ln([0, -2], [0, 34])],
  /* book */ [cu([0, -20], [-18, -29], [-38, -24]), ln([-38, -24], [-38, 24]), cu([-38, 24], [-18, 19], [0, 28]), ln([0, 28], [0, -20]), cu([0, -20], [18, -29], [38, -24]), ln([38, -24], [38, 24]), cu([38, 24], [18, 19], [0, 28])],
  /* guitar */ [cu([8, 2], [-4, -6], [-12, 4], [-30, 6], [-32, 26], [-14, 34], [-2, 22], [8, 14], [8, 2]), ln([4, 2], [32, -30]), ln([26, -36], [38, -24]), oo(-13, 18, 4)],
  /* shoe */ [cu([-34, -20], [-32, 4], [-36, 18]), ln([-36, 18], [38, 18]), cu([38, 18], [34, 2], [10, -4], [-6, -22]), cu([-34, -20], [-20, -12], [-6, -22]), ln([-37, 28], [39, 28]), ln([2, -12], [-5, -3]), ln([12, -5], [6, 4])],
  /* car */ [ln([-38, 14], [-38, -2], [-22, -4], [-12, -22], [14, -22], [24, -4], [38, 0], [38, 14]), oo(-20, 16, 9), oo(20, 16, 9), ln([-10, 16], [10, 16])],
  /* teapot */ [oo(0, 8, 22, 19), cu([20, 2], [32, -4], [38, -14]), cu([-20, 0], [-36, -4], [-36, 16], [-19, 16]), ln([-10, -12], [10, -12]), ln([0, -13], [0, -21])],
  /* dress */ [ln([-10, -34], [-10, -8], [-28, 32], [28, 32], [10, -8], [10, -34]), cu([-10, -30], [0, -20], [10, -30]), ln([-10, -8], [10, -8])],
  /* star */ [ln(...Array.from({ length: 11 }, (_, i) => [(i % 2 ? 14 : 35) * Math.sin(i * Math.PI / 5), -(i % 2 ? 14 : 35) * Math.cos(i * Math.PI / 5)]))],
  /* phone */ [bx(-17, -34, 34, 68), ln([-5, 27], [5, 27]), ln([-10, -20], [10, -20]), ln([-10, -8], [4, -8])],
  /* globe */ [oo(0, -4, 27), cu([0, -31], [-13, -4], [0, 23]), cu([0, -31], [13, -4], [0, 23]), ln([-27, -4], [27, -4]), ln([-14, 34], [14, 34])],
  /* speaker */ [ln([-30, -10], [-16, -10], [2, -26], [2, 26], [-16, 10], [-30, 10], [-30, -10]), cu([12, -12], [19, 0], [12, 12]), cu([22, -22], [35, 0], [22, 22])],
  /* cake */ [ln([-30, 30], [-30, 4], [30, 4], [30, 30], [-30, 30]), cu([-30, 14], [-20, 21], [-10, 14], [0, 21], [10, 14], [20, 21], [30, 14]), ln([0, 4], [0, -14]), cu([0, -20], [-4, -26], [0, -34], [4, -26], [0, -20])],
  /* stairs */ [ln([-36, 30], [-36, 16], [-16, 16], [-16, 0], [4, 0], [4, -16], [24, -16], [24, -30], [38, -30])],
  /* bridge */ [ln([-40, 14], [40, 14]), cu([-40, 12], [-22, -26], [-22, -26]), cu([-22, -26], [0, 8], [22, -26]), ln([22, -26], [40, 12]), ln([-22, -28], [-22, 30]), ln([22, -28], [22, 30])],
  /* bag */ [ln([-28, -10], [28, -10], [32, 32], [-32, 32], [-28, -10]), cu([-14, -10], [-12, -32], [12, -32], [14, -10])],
  /* picture */ [bx(-36, -28, 72, 56), ln([-36, 22], [-14, -6], [2, 12], [14, 0], [36, 22]), oo(17, -14, 6)],
  /* sofa */ [ln([-28, 2], [-28, -20], [28, -20], [28, 2]), ln([-40, 28], [-40, -4], [-28, 0], [-28, 12], [28, 12], [28, 0], [40, -4], [40, 28], [-40, 28])],
  /* table */ [oo(0, -12, 38, 9), ln([-22, -4], [-28, 32]), ln([22, -4], [28, 32]), ln([0, -2], [0, 26])],
  /* ring */ [oo(0, 12, 21), ln([-12, -10], [-16, -24], [-6, -34], [6, -34], [16, -24], [0, -8], [-16, -24]), ln([-16, -24], [16, -24])],
  /* plane */ [ln([-38, 6], [38, -26], [10, 30], [-4, 8], [-38, 6]), ln([-4, 8], [38, -26])],
  /* tree */ [cu([-8, 12], [-32, 6], [-26, -18], [0, -34], [26, -18], [32, 6], [8, 12], [-8, 12]), ln([0, 34], [0, -8]), ln([0, 6], [12, -8])],
  /* fish */ [cu([-36, 0], [-10, -22], [18, -10], [26, 0], [18, 10], [-10, 22], [-36, 0]), ln([26, 0], [40, -14], [40, 14], [26, 0]), ln([-20, -3], [-19, -1])],
  /* hat */ [cu([-40, 20], [0, 32], [40, 20]), ln([-22, 20], [-18, -24]), cu([-18, -24], [0, -30], [18, -24]), ln([18, -24], [22, 20]), cu([-21, 8], [0, 14], [21, 8])],
  /* microphone */ [cu([-10, -8], [-12, -26], [0, -34], [12, -26], [10, -8], [0, 0], [-10, -8]), cu([-20, -8], [-14, 12], [0, 15], [14, 12], [20, -8]), ln([0, 15], [0, 31]), ln([-14, 32], [14, 32])],
  /* headphones */ [cu([-28, 8], [-28, -22], [0, -34], [28, -22], [28, 8]), bx(-34, 4, 12, 24), bx(22, 4, 12, 24)],
  /* pencil */ [ln([-32, 32], [-26, 14], [22, -34], [36, -20], [-12, 28], [-32, 32]), ln([-26, 14], [-12, 28]), ln([14, -26], [28, -12])],
  /* rocket */ [cu([0, -36], [-16, -14], [-14, 18]), cu([0, -36], [16, -14], [14, 18]), ln([-14, 18], [14, 18]), ln([-14, 4], [-28, 24], [-14, 18]), ln([14, 4], [28, 24], [14, 18]), oo(0, -8, 6), ln([-5, 24], [0, 36], [5, 24])],
];
/** The pane number the machine managed first (one in forty), and the order in which the others follow: 21 in all, the left half and one more */
export const FIRST = 18;
export const FOLLOW = (() => { const all = []; for (let c = 0; c < 4; c++) for (let r = 0; r < 5; r++) { const i = r * 8 + c; if (i !== FIRST) all.push(i); } return [...all, 2 * 8 + 4]; })();
export const paneAt = (i) => [WALL.x + (i % 8) * WALL.w, WALL.y + Math.floor(i / 8) * WALL.h];
const PQ = 2.2, IN = 9; // plates are painted PQ times larger; IN = frame of a pane
const strokesOf = (ctx, i, col, w, dy = 0) => { for (const s of JOBS[i]) line(ctx, s.map(([a, b]) => [a, b + dy]), col, w); };
/** What the warm office looks like through a pane without fog: gold, a back wall with a shelf, and the finished thing as a dark drawing */
const goldPane = (i) => plate(`4.06 gold ${i}`, (WALL.w - 2 * IN) * PQ, (WALL.h - 2 * IN) * PQ, (x, w, h) => {
  x.fillStyle = grad(x, 0, 0, w * 0.35, h, '#fff7d2', '#ffe29a', '#f6b45c'); x.fillRect(0, 0, w, h);
  speck(x, w, h, w * 0.36, h * 0.28, '#e8953f', 0.6);
  speck(x, 0, 0, w * 0.6, h * 0.5, '#fffdf0', 0.8);
  x.save(); x.translate(w / 2, h / 2); x.scale(PQ * 1.12, PQ * 1.12); strokesOf(x, i, '#7a3f1c', 6.6); x.restore();
});
/** A pane with fog on it; a finger has drawn through the fog, and the light from inside glows in the strokes. Two or three drops run down. */
function fogPane(x, i, w, h) {
  x.fillStyle = grad(x, 0, 0, w * 0.4, h, '#a9bbee', '#8397da', '#6478c4'); x.fillRect(0, 0, w, h);
  speck(x, w * 0.1, 0, w * 0.75, h * 0.8, '#dfe6ff', 0.5);
  speck(x, w, h, w * 0.45, h * 0.35, '#3c4fa4', 0.75);
  x.save();
  x.translate(w / 2, h / 2 - 3 * PQ);
  x.scale(PQ, PQ);
  strokesOf(x, i, '#4d3f7c', 9.4, 1.2);
  strokesOf(x, i, '#ffb45e', 7);
  strokesOf(x, i, '#ffe2a2', 3.6, -0.6);
  // drops: from the lowest points of the drawing
  const ends = JOBS[i].flat().sort((a, b) => b[1] - a[1]).slice(0, 6);
  for (let k = 0; k < 2; k++) { const p = ends[(k * 3) % ends.length], d = 9 + 15 * rn(i * 5 + k); line(x, [[p[0], p[1]], [p[0] + 0.5, p[1] + d]], '#f0a45c', 2.2, { a: 0.8 }); fill(x, ell(p[0] + 0.5, p[1] + d, 2.3, 3), '#ffe6b0'); }
  x.restore();
}
/** Stone and frames, with all forty panes fogged. Your own window stays open. */
const wallPlate = () => plate('4.05 wall', 2040 * PQ, 1200 * PQ, (x) => {
  x.scale(PQ, PQ);
  x.translate(60, 60);
  const [mx, my, mw, mh] = WALL.mine;
  x.fillStyle = grad(x, 0, -60, 700, 1140, '#3d4f9e', '#2b3a86', '#1a2360'); x.fillRect(-60, -60, 2040, 1200);
  speck(x, -60, -60, 500, 300, '#7d92dc', 0.6);
  speck(x, 900, 1140, 900, 700, '#0d1240', 0.9);
  // courses of stone on the left
  for (let r = 0; r < 14; r++) { const y = -52 + r * 85; x.fillStyle = 'rgba(14,20,72,.55)'; x.fillRect(-60, y, 530, 2.6); x.fillStyle = 'rgba(166,184,242,.3)'; x.fillRect(-60, y + 2.6, 530, 1.4); for (let c = 0; c < 4; c++) { const X = -20 + c * 150 + (r % 2 ? 74 : 0); if (X > 462 || (y > my - 60 && y < my + mh && X > mx - 20 && X < mx + mw + 20)) continue; x.fillStyle = 'rgba(14,20,72,.45)'; x.fillRect(X, y, 2.4, 85); } }
  // the frame of the forty
  const gx = WALL.x - 14, gy = WALL.y - 14, gw = WALL.cols * WALL.w + 28, gh = WALL.rows * WALL.h + 28;
  K.drop(x, rrect(gx, gy, gw, gh, 3), 8, 12, '#080c30', 0.5);
  x.fillStyle = grad(x, gx, gy, gx + gw * 0.5, gy + gh, '#24307c', '#1a2464', '#121a4e'); x.fillRect(gx, gy, gw, gh);
  x.fillStyle = '#8ea4ea'; x.fillRect(gx, gy, gw, 2.4); x.fillRect(gx, gy, 2, gh);
  for (let i = 0; i < 40; i++) {
    const [a, b] = paneAt(i);
    x.fillStyle = '#0c1140'; x.fillRect(a + IN - 4, b + IN - 4, WALL.w - 2 * IN + 6, WALL.h - 2 * IN + 6);
    x.save(); x.translate(a + IN, b + IN); x.scale(1 / PQ, 1 / PQ); x.beginPath(); x.rect(0, 0, (WALL.w - 2 * IN) * PQ, (WALL.h - 2 * IN) * PQ); x.clip(); fogPane(x, i, (WALL.w - 2 * IN) * PQ, (WALL.h - 2 * IN) * PQ); x.restore();
    x.fillStyle = 'rgba(8,12,48,.55)'; x.fillRect(a + IN, b + IN, WALL.w - 2 * IN, 5);
    x.fillStyle = 'rgba(190,206,255,.55)'; x.fillRect(a + IN, b + WALL.h - IN, WALL.w - 2 * IN, 1.8);
  }
  // your window: lintel, reveal, sill
  const [lx, ly, lw, lh] = WALL.lintel;
  x.fillStyle = grad(x, lx, ly, lx, ly + lh, '#5367bb', '#3a4a98'); x.fillRect(lx, ly, lw, lh); x.fillStyle = '#a9bcf6'; x.fillRect(lx, ly, lw, 2); x.fillStyle = '#10164c'; x.fillRect(lx, ly + lh - 2, lw, 2.4);
  x.fillStyle = '#0d1244'; x.fillRect(mx - 14, my - 8, mw + 28, mh + 20);
  x.fillStyle = grad(x, 0, my + mh, 0, my + mh + 26, '#6a80d2', '#33438f'); x.fillRect(mx - 28, my + mh + 6, mw + 56, 22);
  x.clearRect(mx, my, mw, mh);
  // the street side falls into the dark
  x.fillStyle = grad(x, 0, 770, 0, 960, 'rgba(10,14,50,0)', 'rgba(10,14,50,.9)'); x.fillRect(470, 770, 1510, 400);
});
/** The trees of the street in front of the house, seen from their crowns: 0 = in the shade, 1 = only the gold that falls on them from the windows */
const treePlate = (gold) => plate(`4.05 trees ${gold}`, 2700 * 1.15, 470 * 1.15, (x) => {
  x.scale(1.15, 1.15); const all = [];
  [[150, 250, 1.05], [610, 175, 0.86], [1030, 262, 1.12], [1500, 190, 0.92], [1905, 270, 1.14], [2390, 205, 0.98]].forEach(([X, H, z], k) => { for (let i = 0; i < 24; i++) { const a = rn(k * 71 + i * 3) * TAU, d = Math.sqrt(rn(k * 37 + i * 7)), q = (34 + 40 * rn(k * 13 + i * 11)) * z; all.push([X + Math.cos(a) * d * 200 * z, 470 - H * 0.52 - Math.sin(a) * d * H * 0.46 + 30, q, rn(k + i * 5)]); } });
  all.sort((a, b) => a[1] - b[1]);
  for (const [a, b, q, z] of all) {
    const c = circ(a, b, q);
    if (gold) { x.save(); x.globalCompositeOperation = 'destination-out'; fill(x, c, '#000'); x.restore(); clipTo(x, c, () => speck(x, a - q * 0.1, b - q * 1.05, a + q * 0.05, b + q * 0.05, '#ffb868', 0.95)); }
    else { fill(x, c, mixc('#121a52', '#1c2869', z)); clipTo(x, c, () => { speck(x, a - q * 0.7, b - q * 0.9, a + q * 0.1, b + q * 0.1, '#5a73c8', 0.6); speck(x, a + q * 0.5, b + q, a - q * 0.1, b - q * 0.1, '#080c33', 0.9); }); }
  }
});
/**
 * The whole front. cam = [cx, cy, zoom], clear(i) 0…1 how far pane i has lost its fog, lit 0…1 = gold on the trees in front, ring = [x, y, r, a] the machine's ring, mine(ctx) draws what is in your window
 */
export function glassFront(ctx, t, cam, o = {}) {
  K.cam(ctx, cam, () => {
    ctx.fillStyle = '#141b52'; ctx.fillRect(-2000, -2000, 6000, 5000);
    const [mx, my, mw, mh] = WALL.mine;
    if (o.mine) { ctx.save(); ctx.beginPath(); ctx.rect(mx, my, mw, mh); ctx.clip(); o.mine(ctx); ctx.restore(); }
    ctx.drawImage(wallPlate(), -60, -60, 2040, 1200);
    const [px, py, pw, ph] = [IN, IN, WALL.w - 2 * IN, WALL.h - 2 * IN], open = [];
    for (let i = 0; i < 40; i++) { const u = o.clear ? o.clear(i) : 0; if (u > 0) open.push([i, u, ...paneAt(i)]); }
    for (const [, u, a, b] of open) wash(ctx, a + WALL.w / 2, b + WALL.h / 2, 215, '#ffa94e', (o.halo ?? 0.34) * u); // first the light on the frames and on the breath next door, then the panes themselves: so the gold stays gold
    for (const [i, u, a, b] of open) {
      const im = goldPane(i), cx = a + WALL.w / 2, cy = b + WALL.h / 2;
      ctx.save();
      ctx.beginPath(); ctx.rect(a + px, b + py, pw, ph); ctx.clip();
      if (u < 1) { const r = 132 * E.sio(u); ctx.beginPath(); blob(Array.from({ length: 11 }, (_, k) => { const w = k / 11 * TAU, q = r * (0.8 + 0.34 * rn(i * 13 + k)); return [cx + q * Math.cos(w) * 1.1, cy + q * Math.sin(w) * 0.94 + 26 * (1 - u) * Math.max(0, Math.sin(w))]; }), 1)(ctx); ctx.clip(); }
      ctx.drawImage(im, a + px, b + py, pw, ph);
      ctx.restore();
    }
    // the ledge below the glass, and in front of everything the crowns of the trees
    ctx.fillStyle = '#2c3b8c'; ctx.fillRect(470, 792, 1600, 9); ctx.fillStyle = '#7f95e0'; ctx.fillRect(470, 791, 1600, 2);
    if (cam[2] < 2.6) { const dx = (cam[0] - 962) * -0.35 + 5 * sway(t, 3, 0.5), dy = (1 - cam[2] / 0.955) * -120, lit = o.lit ?? 0; ctx.drawImage(treePlate(0), -420 + dx, 664 + dy, 2700, 470); ctx.fillStyle = '#10174b'; ctx.fillRect(-420, 1130 + dy, 2700, 400); if (lit > 0.01) { ctx.save(); ctx.globalAlpha *= lit; ctx.drawImage(treePlate(1), -420 + dx, 664 + dy, 2700, 470); ctx.restore(); } }
    if (o.over) o.over(ctx);
  });
}
/** Inside your window, warm: the back wall, a lamp, a shelf, painted once. Same units as the wall */
const roomPlate = () => plate('4.05 room', 376 * 5, 500 * 5, (x) => {
  x.scale(5, 5);
  x.fillStyle = grad(x, 0, 0, 60, 500, '#a8604a', '#c98352', '#7c4448'); x.fillRect(0, 0, 376, 500);
  K.stipple(x, 262, 120, 240, '#ffd28c', 0.95, { pow: 1.3, top: 0.9 });
  speck(x, 0, 500, 0, 250, '#4a2440', 0.95);
  speck(x, 0, 200, 120, 220, '#6b3a48', 0.7);
  // shelf with folders
  x.fillStyle = '#5a2f3c'; x.fillRect(196, 236, 190, 7);
  for (let i = 0; i < 11; i++) { const h = 30 + 16 * rn(i + 5); fill(x, rrect(204 + i * 15, 236 - h, 12.4, h, 1), ['#7c3f3a', '#96503d', '#5e2f3f', '#b3683f'][i % 4]); }
  x.fillStyle = '#5a2f3c'; x.fillRect(196, 316, 190, 7);
  for (let i = 0; i < 6; i++) { const h = 24 + 18 * rn(i + 25); fill(x, rrect(214 + i * 21, 316 - h, 17, h, 1), ['#8a4a3a', '#6b3540', '#a45c3e'][i % 3]); }
  // the lamp
  line(x, [[262, -10], [262, 74]], '#4a2438', 2.6);
  fill(x, blob([[232, 100, 1], [246, 74], [278, 74], [292, 100, 1]], 0.7), '#3e2036');
  fill(x, ell(262, 101, 30, 6), '#fff6d0');
});
/** Where you sit behind the glass, window units: ground under you, standing height, the desk that stands against the window, the mug on it, the place of the finger while the hand lies behind the mug, size of the hand */
export const SEAT = { x: 80, y: 584, h: 430, desk: 340, mug: [228, 38], rest: [246, 319], hand: 0.2 };
/** You at your window, seen from outside: from the side, behind the desk, the steam of the mug goes up along the glass. o: { tip: [x, y] what the finger draws at, reach 0…1 (0 = the hand is still at the mug), fog(ctx) = breath on the glass, front(ctx) = what is wiped into it } */
export function yourWindow(ctx, t, o = {}) {
  const [mx, my] = WALL.mine, { x, y, h, desk, rest, hand } = SEAT, k = h / 100, light = [0.75, -0.6], reach = o.reach ?? 0, lean = 3.4 + 2.2 * reach;
  ctx.save(); ctx.translate(mx, my);
  ctx.drawImage(roomPlate(), 0, 0, 376, 500);
  let S = null;
  const pose = (tt, q) => { // leaning towards the glass; the near arm is drawn apart, over the desk
    const J = K.POSES.stand(tt, q), go2 = (p, w) => [p[0] + lean * w, p[1] + 0.12 * lean * w];
    const J2 = { ...J, sh: go2(J.sh, 1), neck: go2(J.neck, 1.12), head: go2(J.head, 1.4), back: go2(J.back, 0.5), belly: go2(J.belly, 0.45) };
    S = [x + J2.sh[0] * k, y + (J2.sh[1] + 1.6) * k]; return { ...J2, eN: J2.sh, wN: [J2.sh[0] + 0.02, J2.sh[1] + 0.02] };
  };
  K.du(ctx, x, y, h, t, { pose, dir: 1, light, rim: '#ffe7b0', rimA: 1, look: 0.06 + 0.1 * reach });
  // the desk, dark towards us, its edge in the light of the lamp
  ctx.fillStyle = grad(ctx, 0, desk, 0, 500, '#5b3344', [0.25, '#3a2140'], '#1d1536'); ctx.fillRect(0, desk, 376, 500 - desk);
  speck(ctx, 330, desk, 60, desk + 30, '#d98a56', 0.55); ctx.fillStyle = grad(ctx, 0, 0, 376, 0, '#8a4f4a', [0.5, '#f0b070'], '#ffdf9c'); ctx.fillRect(0, desk, 376, 2.4);
  // the arm: shoulder, elbow, wrist; the finger is where it draws
  const to = o.tip ?? rest, T = [lerp(rest[0], to[0], reach), lerp(rest[1], to[1], reach)], turn = 0.888 - Math.atan2(322 - T[1], T[0] - 150); // hand and forearm keep one line
  const c = Math.cos(turn), n = Math.sin(turn), wx = -262 * hand, wy = 322 * hand, W = [T[0] + wx * c - wy * n, T[1] + wx * n + wy * c];
  const far = Math.max(1, Math.hypot(W[0] - S[0], W[1] - S[1]) / 141), el = K.ik(S[0], S[1], W[0], W[1], 73 * far, 71 * far, 1).j, E1 = [el[0], Math.min(el[1], desk - 17)], COAT = K.WEAR.coat.m;
  const arm = (g) => {
    g.save(); g.translate(...T); g.rotate(turn); stillHand(g, '4.05 finger', 'point', 0, 0, hand, 1.15, { flip: -1, light: [0.45, -0.9], sleeve: false }); g.restore();
    solid(g, limb([S, E1, W], [23.5, 21, 18.5], { capB: 0.3 }), { fill: COAT.fill, light, lit: COAT.lit, litW: 16, litA: 0.75, shade: COAT.shade, shadeW: 23, shadeA: 0.85, rim: '#ffe7b0', rimW: 2, rimA: 0.8 });
    const u = [W[0] - E1[0], W[1] - E1[1]], m = Math.hypot(...u) || 1, q = [W[0] - u[0] / m * 7, W[1] - u[1] / m * 7]; line(g, [[q[0] - u[1] / m * 17, q[1] + u[0] / m * 17], [q[0] + u[1] / m * 17, q[1] - u[0] / m * 17]], COAT.seam, 1.6, { a: 0.6 });
  };
  const cup = (g) => mug(g, SEAT.mug[0], desk + 1, SEAT.mug[1], t, { steam: 1, flip: -1, m: { fill: '#3f58b4', lit: '#b9c9f8', shade: '#1d2766' }, light: [0.8, -0.5] });
  arm(ctx); cup(ctx);
  if (o.fog) { o.fog(ctx); layer(ctx, (g) => { arm(g); cup(g); }, 0.36 * Math.min(1, reach * 1.6)); } // what is close to the glass shows through the breath on it
  if (o.front) o.front(ctx);
  ctx.restore();
}
/** Fog on the inside of your window: a soft field of radius r round (x, y). Window units (376 × 500). It grows as one picture; when it covers the window it is painted again for the near view */
export function fogOn(ctx, x, y, r) {
  if (r <= 2) return;
  const [, , w, h] = WALL.mine, R0 = 128, B = 200, [q, q2] = [4.4, 3.8], k = r / R0;
  ctx.save(); ctx.globalAlpha *= 0.88;
  if (r < 469.9) ctx.drawImage(plate('4.05 fog', 2 * B * q, 2 * B * q, (g) => { g.scale(q, q); fogField(g, B, B, R0); }), x - B * k, y - B * k, 2 * B * k, 2 * B * k);
  else ctx.drawImage(plate('4.08 fog', w * q2, h * q2, (g) => { g.scale(q2, q2); fogField(g, 190, 250, 470); }), x - 190, y - 250, w, h);
  ctx.restore();
}
/** The fogged pane falls into shadow away from (x, y), so that what is drawn there can be the light. a = how strong. Window units */
export function fogShade(ctx, x, y, a) {
  if (a <= 0) return;
  const [, , w, h] = WALL.mine, q = 3.8;
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(plate('4.08 shade', w * q, h * q, (g) => { g.scale(q, q); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = gradR(g, x, y, 400, [0, rgba('#262c7e', 0)], [0.24, rgba('#262c7e', 0.05)], [0.55, rgba('#262c7e', 0.5)], [1, rgba('#171a58', 0.8)]); g.fillRect(0, 0, w, h); speckR(g, x, y, 250, 84, '#2b3388', 0.8); }), 0, 0, w, h); ctx.restore();
}
/** Only for a plate: breath on cold glass, thick in the middle, breaking up into fine drops at its uneven edge */
function fogField(g, x, y, r) {
  g.save(); g.globalAlpha = 0.9;
  for (let i = 0; i < 46; i++) { const w = i * 2.4, d = Math.sqrt((i + 0.5) / 46), way = r * d * (0.72 + 0.16 * rn(i + 300)); K.stipple(g, x + way * Math.cos(w), y + way * Math.sin(w) * 0.96, r * lerp(0.62, 0.36, d), '#8c9ce2', 1, { pow: 1.1, top: 0.95 }); }
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1;
  g.fillStyle = gradR(g, x - r * 0.2, y - r * 0.3, r * 1.5, '#a2b1ec', '#7a8bd8', '#5767ba'); g.fillRect(x - 2 * r, y - 2 * r, 4 * r, 4 * r);
  speck(g, x + r, y + r, x - r * 0.2, y - r * 0.3, '#4c5db2', 0.5); speck(g, x - r, y - r, x + r * 0.2, y + r * 0.3, '#dbe2ff', 0.3);
  g.restore();
}
/** A stroke wiped into the fog with a finger: the warm light behind it glows through. pts in window units, w = width of the finger, u = done so far. Returns the tip */
export function wiped(ctx, pts, w, u, o = {}) {
  if (u <= 0) return null;
  const at = (dx, dy) => (x, y) => [x + dx, y + dy], close = Math.min(1, u);
  ink(ctx, at(0, w * 0.13), pts, '#54407a', w * 1.16, close, { a: 0.75 });
  ink(ctx, at(0, 0), pts, o.col ?? '#ffb75f', w, close);
  const tip = ink(ctx, at(-w * 0.04, -w * 0.1), pts, o.lit ?? '#ffe6ac', w * 0.52, close);
  return tip;
}
/** Water that runs down from a wiped stroke: [x, y, length, start] in window units */
export function drops(ctx, t, list) {
  for (const [x, y, len, t0] of list) {
    const u = 1 - Math.exp(-Math.max(0, t - t0) * 0.9), d = len * u;
    if (u <= 0.01) continue;
    line(ctx, [[x, y], [x + 0.7 * Math.sin(d * 0.2), y + d * 0.6], [x + 0.4, y + d]], '#f3ab62', 2.1, { a: 0.85 });
    fill(ctx, ell(x + 0.4, y + d + 0.6, 2.2, 3.1), '#ffe9ba');
    fill(ctx, ell(x + 0.1, y + d - 0.2, 0.8, 1.1), '#ffffff');
  }
}
/** The machine: a thin ring of cyan light (never a face, never a body). a = brightness */
export function cyanRing(ctx, x, y, r, a = 1, o = {}) {
  if (a <= 0.01) return;
  const w = o.w ?? Math.max(2.5, r * 0.075), sy = o.sy ?? 1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, sy);
  if (o.glow !== 0) wash(ctx, 0, 0, r * 2.3, '#37bde0', 0.5 * a * (o.glow ?? 1), { core: 0.42 });
  ctx.globalAlpha *= a;
  wire(ctx, circ(0, 0, r), '#37bde0', w * 2.3, 0.3);
  wire(ctx, circ(0, 0, r), '#8fe6ff', w * 1.2, 0.85);
  wire(ctx, circ(0, 0, r), '#ecfcff', w * 0.5);
  ctx.restore();
}
/** A light that closes in on its source: covers everything at u = 0 and is gone at 1 */
export function lightCloses(ctx, x, y, u, R = 2500, colour = '#fff4d6', edge = '#ffcf85') {
  if (u >= 1) return;
  const r = R * (1 - u) ** 1.35;
  if (r < 3) return;
  ctx.fillStyle = gradR(ctx, x, y, r, [0, colour], [Math.max(0, 0.86 - 0.3 * u), colour], [0.95, rgba(edge, 0.85)], [1, rgba(edge, 0)]);
  ctx.fillRect(-500, -500, 2920, 2080);
  clipTo(ctx, circ(x, y, r), () => speckR(ctx, x, y, r, r * 0.74, edge, 0.75));
}

// =====================================================================================================================
// D · YOUR LIST ON THE TABLE (4.09 to 4.12). A real table in space: X along the lines of the list, Z away from you, the window stands at X = SHEET4.glass
// =====================================================================================================================
export const PAGE = { w: 2.86, h: 2.97, title: 2.56, row: (i) => 2.2 - 0.268 * i, box: 0.2, text: 0.4, cap: 0.128, glass: 3.7 };
const onTable = (V, Z) => (x, y) => V.p(x, 0.004, Z - y);
/**
 * o: { edge: the light lies on everything beyond this Z, sun 0…1 strength of the light, check: [u, u, u, u], blaze(i), grades 0…1, lines(i) 0…1 how far an open line has run out,
 *      ran(i) = the second in which it got there, lineA how much of the lines is seen, out: true draws the town, the window, things(ctx, V, t) = what lies on the table, and the open lines }
 */
export function listTable(ctx, V, t, o = {}) {
  const sun = o.sun ?? 1, edge = o.edge ?? 1.27, far = 5.2, near = -2.4, [xa, xb] = [-2.6, PAGE.glass - 0.16], G = lerp(1.2, 3.1, clamp((V.yaw - 0.15) / 0.9)); // G: where the gradients are measured, always in front of the camera
  if (o.out) townAt(ctx, V, t);
  // the table: shade first, then the light with its hard edge, golden where it ends
  face(ctx, V, [[xa, 0, near], [xb, 0, near], [xb, 0, far], [xa, 0, far]], [[G - 0.2, 0, -0.4], [G - 0.2, 0, 3.4], '#171a48', '#35397e'], [[[G, 0, -0.8], [G, 0, 0.5], '#0d1036', 0.8]]);
  for (let i = 0; i < 7; i++) { const Z = -0.9 + i * 0.86; face(ctx, V, [[xa, 0.001, Z], [xb, 0.001, Z], [xb, 0.001, Z + 0.014], [xa, 0.001, Z + 0.014]], '#121540'); }
  const bars = [[xa, -0.62], [-0.5, 3.12], [3.24, xb]];
  const lit = (Z0, Z1, draw) => { if (Z1 <= Z0 || sun <= 0.01) return; ctx.save(); ctx.globalAlpha *= sun; ctx.beginPath(); for (const [a, b] of bars) { const q = V.cut([[a, 0.002, Z0], [b, 0.002, Z0], [b, 0.002, Z1], [a, 0.002, Z1]]); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); } ctx.clip(); draw(); ctx.restore(); };
  const glowAt = [[G, 0, edge], [G, 0, edge + 1.5]];
  lit(edge, far, () => {
    face(ctx, V, [[xa, 0, edge], [xb, 0, edge], [xb, 0, far], [xa, 0, far]], [...glowAt, '#f0a45c', '#dc9a68', '#c78d72'], [[[G, 0, edge], [G, 0, edge + 0.55], '#ffce7e', 0.85], [[G, 0, far], [G, 0, 3.2], '#a5748a', 0.7]]);
    for (let i = 0; i < 7; i++) { const Z = -0.9 + i * 0.86; face(ctx, V, [[xa, 0.001, Z], [xb, 0.001, Z], [xb, 0.001, Z + 0.014], [xa, 0.001, Z + 0.014]], '#a0604c'); }
  });
  // the page
  const page = [[0, 0.003, 0], [PAGE.w, 0.003, 0], [PAGE.w, 0.003, PAGE.h], [0, 0.003, PAGE.h]], shade = page.map(([x, y, z]) => [x - 0.05, 0.001, z - 0.045]);
  face(ctx, V, shade, 'rgba(12,12,46,.62)');
  face(ctx, V, page, [[G - 1.2, 0, 0], [G - 0.9, 0, PAGE.h], '#434c96', '#616bb4'], [[[G + 0.1, 0, 0], [G + 0.1, 0, 1.2], '#282f72', 0.9]]);
  lit(edge, far, () => face(ctx, V, page, [...glowAt, '#ffd88c', '#fdeabd', '#f6dfb2'], [[[G, 0, edge], [G, 0, edge + 0.34], '#ffbf5c', 0.75], [[G, 0, PAGE.h + 0.1], [G, 0, PAGE.h - 0.95], '#d9a477', 0.5]]));
  // the writing. In the light the ink is warm, in the shade it is night blue
  const M0 = onTable(V, 0);
  const write = (col, box) => {
    hwOn(ctx, (x, y) => M0(x, y - PAGE.title), 'TODAY', 0.2, 0, 0.2, 1, { col, w: 0.115 });
    ink(ctx, (x, y) => M0(x, y - PAGE.title + 0.075), [[0.2, 0], [1.2, 0.01], [PAGE.w - 0.24, 0]], col, 0.009);
    LIST.forEach((word, i) => { const Z = PAGE.row(i); hwOn(ctx, (x, y) => M0(x, y - Z), word, PAGE.text, 0, PAGE.cap, 1, { col, w: 0.12 }); boxOn(ctx, (x, y) => M0(x, y - Z), PAGE.box, -0.052, 0.128, 1, { col: box, seed: i + 2, w: 0.0135 }); });
  };
  write('#151a4c', '#1b2158');
  lit(edge, far, () => { if (sun > 0.5) write('#33245a', '#7a4a34'); });
  for (let i = 0; i < 4; i++) {
    const u = o.check?.[i] ?? 1, b = o.blaze ? o.blaze(i) : 0, Z = PAGE.row(i), p = M0(PAGE.box, -Z - 0.05);
    if (u <= 0) continue;
    if (b > 0.01) wash(ctx, p[0], p[1], 0.36 * p[2], '#ffb23e', 0.5 * b, { sy: 0.7, op: 'source-over' });
    checkOn(ctx, (x, y) => M0(x, y - Z), PAGE.box + 0.005, -0.07, 0.2 * (1 + 0.3 * b), u, { col: '#cf6d0c' }); // never pale: what is checked off stays checked off
  }
  if (o.grades > 0) {
    const g = o.grades, Z1 = PAGE.row(0) + 0.15, Z2 = PAGE.row(3) - 0.02, x = 2.055, nose = 2.06; // the nose sits high, so that the lunch has room under the words
    ink(ctx, (a, b) => M0(a, b), curveOpen([[x, -Z1], [x + 0.055, -Z1 + 0.05], [x + 0.055, -nose - 0.05], [x + 0.11, -nose], [x + 0.055, -nose + 0.05], [x + 0.055, -Z2 - 0.05], [x, -Z2]], 8), '#b8651c', 0.017, clamp(g * 2.2));
    hwOn(ctx, (a, b) => M0(a, b - nose - 0.169), 'CHEAP', x + 0.145, 0, 0.13, clamp(g * 2 - 0.5), { col: '#b8651c', w: 0.13 });
    hwOn(ctx, (a, b) => M0(a, b - nose + 0.039), 'GRADES', x + 0.145, 0, 0.13, clamp(g * 2 - 1), { col: '#b8651c', w: 0.13 });
  }
  if (o.out) { windowFrame4(ctx, V); o.things?.(ctx, V, t); openLines(ctx, V, t, o); }
}
/** The lines that are still open leave the page, cross the table and the glass and run on over the town. One ends far out in a tiny box, one never does */
export function openLines(ctx, V, t, o) {
  if (!o.lines || (o.lineA ?? 1) <= 0) return;
  const vp = V.p(1e5, 0, V.z);
  ctx.save(); ctx.globalAlpha *= o.lineA ?? 1;
  for (let i = 4; i < 8; i++) {
    const u = o.lines(i);
    if (u <= 0) continue;
    const Z = PAGE.row(i), from = PAGE.text + hwW(LIST[i], PAGE.cap) + 0.07, X = from + (2 ** (u * 11) - 1) * 0.05, n = 26, pts = [];
    for (let k = 0; k <= n; k++) { const x = from + (X - from) * (k / n) ** 3; const p = V.p(x, 0.006, Z); if (p[3] > 0.1) pts.push([p[0], p[1], Math.max(1.7, 0.016 * p[2])]); }
    if (pts.length < 2) continue;
    const end = pts[pts.length - 1];
    for (const [g, col, a] of [[5.5, '#ffb050', 0.16], [2.6, '#ffc46c', 0.34], [1, '#fff3cb', 1]]) {
      ctx.save(); ctx.globalAlpha *= a * (i === 4 || i === 7 ? 1 : 0.8); ctx.fillStyle = col; ctx.beginPath();
      for (let k = 0; k < pts.length - 1; k++) { const [a0, b0] = [pts[k], pts[k + 1]], h = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) || 1, nx = -(b0[1] - a0[1]) / h, ny = (b0[0] - a0[0]) / h, r0 = a0[2] * g / 2, r1 = b0[2] * g / 2; ctx.moveTo(a0[0] + nx * r0, a0[1] + ny * r0); ctx.lineTo(b0[0] + nx * r1, b0[1] + ny * r1); ctx.lineTo(b0[0] - nx * r1, b0[1] - ny * r1); ctx.lineTo(a0[0] - nx * r0, a0[1] - ny * r0); ctx.closePath(); }
      ctx.fill(); ctx.restore();
    }
    wash(ctx, end[0], end[1], 60, '#ffc878', 0.6 * Math.min(1, u * 5) * (1 - seg(u, 0.86, 1)));
    // what leaves the table keeps leaving: a light runs out along every line
    if (u >= 1) { const v = ((t - (o.ran?.(i) ?? 0)) * 0.42 + 0.31 * (i - 4)) % 1, x = from * (150 / from) ** (v ** 0.8), p = V.p(x, 0.006, Z), a = Math.min(1, v * 6) * (1 - seg(v, 0.7, 1)) * clamp((t - (o.ran?.(i) ?? 0)) * 2); if (p[3] > 0.3 && a > 0) { const r = Math.max(4, Math.min(15, 0.03 * p[2])); wash(ctx, p[0], p[1], r * 6, '#ffcf80', 0.7 * a); fill(ctx, circ(p[0], p[1], r * 0.62), rgba('#fffbe6', a)); } }
  }
  // far out: the box of the one, and the other that passes it
  if (o.box > 0) {
    const b = V.p(170, 0, PAGE.row(4)), s = o.boxS ?? 34, lit = o.boxLit ?? 0;
    o.passes?.(ctx, vp); // the other line goes by behind it
    if (lit > 0) wash(ctx, b[0], b[1] - s / 2, 4.2 * s, '#ffb75c', 0.75 * lit);
    fill(ctx, rrect(b[0] - s / 2, b[1] - s, s, s, 3), rgba('#1a1f5c', o.box));
    if (lit > 0) { ctx.save(); ctx.globalAlpha *= lit; fill(ctx, rrect(b[0] - s / 2, b[1] - s, s, s, 3), gradR(ctx, b[0], b[1] - s * 0.42, s * 0.8, '#fff6d4', [0.6, '#ffd98c'], [1, '#ffae54'])); ctx.restore(); }
    ink(ctx, (x, y) => [b[0] + x, b[1] - s / 2 + y], boxPts(0, 0, s, 4), '#fff8df', Math.max(4.4, s * 0.1), o.box);
    o.label?.(ctx, b, vp);
  }
  ctx.restore();
}
/** The window behind the table: posts, sill and a transom, thin and dark with light on their edges */
export function windowFrame4(ctx, V) {
  const X = PAGE.glass;
  box3(ctx, V, [X - 0.12, X + 0.04, 0.001, 0.05, -6, 9], { left: '#1a2058', top: '#8a6a92', front: '#141a4a' });
  for (const Z of [-2.35, 2.75]) { box3(ctx, V, [X - 0.05, X + 0.05, 0.05, 4.2, Z - 0.045, Z + 0.045], { left: '#141a4c', front: '#e29b62', back: '#3a3f84' }); }
}
/** Your lunch: a sandwich cut across, on its greaseproof paper. (X, Z) = middle, turn in radians, y = how high it still is, sun = light on it */
export function packedLunch(ctx, V, X, Z, turn, y = 0, sun = 1) {
  const c = Math.cos(turn), n = Math.sin(turn), at = (a, b, h) => V.p(X + a * c - b * n, y + h, Z + a * n + b * c), flat = (a, b, h) => [X + a * c - b * n, h, Z + a * n + b * c];
  const dark = (col) => mixc(col, '#2b2560', 0.3 * (1 - sun)), q = (pts, col) => { trace(ctx, pts); ctx.fillStyle = col; ctx.fill(); };
  const sheet = [[-0.47, -0.2], [-0.2, -0.27], [0.14, -0.235], [0.45, -0.29], [0.49, -0.02], [0.44, 0.25], [0.1, 0.21], [-0.26, 0.27], [-0.5, 0.19], [-0.455, 0]];
  face(ctx, V, sheet.map(([a, b]) => { const p = flat(a, b, 0.005); return [p[0] - 0.05 - y * 0.6, 0.005, p[2] - 0.04 - y * 0.3]; }), 'rgba(24,16,56,.5)');
  const paper = sheet.map(([a, b], i) => at(a, b, i % 2 ? 0.02 : 0.008));
  q(paper, dark('#f5f2ff'));
  clipTo(ctx, poly(paper), () => { const [a, b] = [at(-0.5, -0.27, 0), at(0.5, 0.25, 0)]; speck(ctx, a[0], a[1], lerp(a[0], b[0], 0.6), lerp(a[1], b[1], 0.6), '#a7b0dc', 0.8); for (const [p1, p2] of [[[-0.2, -0.27], [-0.26, 0.27]], [[0.14, -0.235], [0.1, 0.21]], [[-0.47, 0], [0.49, -0.02]]]) line(ctx, [at(...p1, 0.012), at(...p2, 0.012)], '#bcc4e8', 2.6, { a: 0.7 }); });
  const half = (ox, oz, r, size) => { // a right-angled half: the cut side faces us
    const cr = Math.cos(r), sr = Math.sin(r), P3 = (a, b, h) => at(ox + (a * cr - b * sr) * size, oz + (a * sr + b * cr) * size, h * size + 0.014), L0 = [-0.5, -0.16], R0 = [0.5, -0.16], T0 = [0, 0.34];
    const bands = [[0, 0.13, '#f3cf94', '#cf9353'], [0.13, 0.175, '#7fae62', '#5f8c4e'], [0.175, 0.23, '#eeb0a0', '#c98478'], [0.23, 0.27, '#fff0cf', '#d9bf94'], [0.27, 0.4, '#f7d8a0', '#d39a5a']];
    q([P3(L0[0] - 0.05, L0[1] - 0.05, 0), P3(R0[0], R0[1] - 0.06, 0), P3(T0[0] + 0.04, T0[1], 0), P3(T0[0] - 0.08, T0[1], 0)], 'rgba(70,60,120,.4)');
    for (const [h0, h1, light, shade] of bands) { q([P3(...R0, h0), P3(...T0, h0), P3(...T0, h1), P3(...R0, h1)], dark(shade)); }
    for (const [h0, h1, light] of bands) { const wave = h0 === 0.13; const pts = [P3(...L0, h0), P3(...R0, h0)]; const top = []; for (let k = 0; k <= 10; k++) top.push(P3(lerp(R0[0], L0[0], k / 10), R0[1] - (wave && k % 2 ? 0.03 : 0), h1 + (wave && k % 2 ? 0.02 : 0))); q([...pts, ...top], dark(light)); }
    const face3 = [P3(...L0, 0.4), P3(...R0, 0.4), P3(...T0, 0.4)];
    q(face3, dark('#c98a4a'));
    q([P3(L0[0] + 0.09, L0[1], 0.402), P3(R0[0] - 0.09, R0[1], 0.402), P3(T0[0], T0[1] - 0.085, 0.402)], dark('#f6d7a0'));
    clipTo(ctx, poly(face3), () => speck(ctx, face3[1][0], face3[1][1], (face3[0][0] + face3[2][0]) / 2, (face3[0][1] + face3[2][1]) / 2, '#c88a50', 0.7));
  };
  half(0.13, 0.075, 0.1, 0.44);
  half(-0.13, -0.04, -0.12, 0.44);
}
/** The town behind the glass, seen along the lines: roofs under us, haze, a glow on the horizon */
function townAt(ctx, V, t) {
  const hz = V.p(1e5, V.y, V.z + (V.towards ?? 0)), y = hz[1];
  ctx.fillStyle = grad(ctx, 0, y - 760, 0, y + 6, '#080c38', [0.4, '#121c62'], [0.66, '#2a3184'], [0.82, '#58498f'], [0.92, '#b06e88'], [0.98, '#f7a56a'], [1, '#ffdc98']);
  ctx.fillRect(-600, -600, 3120, y + 620);
  ctx.fillStyle = grad(ctx, 0, y, 0, y + 420, '#8a5a78', '#3a3674', '#141848');
  ctx.fillRect(-600, y, 3120, 1700);
  wash(ctx, hz[0], y, 620, '#ffa65e', 0.4, { sy: 0.2 });
  // roofs in rows, far ones first
  for (let r = 11; r >= 0; r--) {
    const X0 = 9 + r * r * 1.7 + r * 5, h0 = -7 - 5 * rn(r + 40), haze = r / 11;
    for (let c = -7; c <= 9; c++) {
      const w = 6 + 5 * rn(r * 31 + c * 7 + 90), Z0 = V.z + c * (8 + r * 3.2) + 3 * rn(r * 11 + c), top = h0 - 9 * rn(r * 13 + c * 5 + 7), dp = 6 + r * 2.2;
      box3(ctx, V, [X0, X0 + dp, -46, top, Z0, Z0 + w * (1 + r * 0.32)], { left: mixc('#1b2160', '#a8697c', haze * 0.85), top: mixc('#2c357f', '#d98d78', haze * 0.9), front: mixc('#141a52', '#94607c', haze * 0.85), back: mixc('#141a52', '#94607c', haze * 0.85) });
    }
  }
  // the first windows over there
  ctx.save(); ctx.fillStyle = '#ffe2a4'; const base = ctx.globalAlpha;
  for (let i = 0; i < 110; i++) { const X = 26 + 170 * rn(i * 3 + 5) ** 1.4, p = V.p(X, -9 - 11 * rn(i * 7 + 2), V.z + (rn(i * 5 + 1) * 2 - 1) * X * 1.2); if (p[3] < 1 || p[0] < -20 || p[0] > 1940) continue; const s = Math.max(2.4, 0.42 * p[2]); ctx.globalAlpha = base * (0.3 + 0.5 * rn(i * 11)) * (0.8 + 0.2 * Math.sin(t * (0.6 + rn(i)) + i)); ctx.fillRect(p[0], p[1], s, s * 1.2); }
  ctx.restore();
}

// =====================================================================================================================
// E · THE CONTRACT IN CUT GLASS (4.13 to 4.18). Units of the pane: 1900 × 1150, letters cut into it
// =====================================================================================================================
export const CUT = { w: 1900, h: 1150, s: 0.001, top: 1.53, left: 1.17 };
const CLAUSES = [['1.', 'TERM', 'This agreement runs for two years.'], ['2.', 'PAYMENT', 'Invoices are due in thirty days.'], ['3.', 'NOTICE', 'Either side may leave with ninety days’ notice.'], ['4.', 'LIABILITY', 'Each side covers its own mistakes.'], ['5.', 'RENEWAL', 'It ends unless both sides sign again.']];
/** Every word of the contract: { s, x, y, size, line, i } */
export const WORDING = (() => {
  const all = [];
  CLAUSES.forEach(([no, head, text], line) => {
    let x = 130;
    const y = 372 + line * 118, put = (str, size, gap, font) => { const w = textW(str, { size, font }); all.push({ s: str, x, y, w, size, line, font, i: all.length }); x += w + gap; };
    put(no, 66, 22); put(head, 66, 34);
    for (const word of text.split(' ')) put(word, 66, 17);
  });
  return all;
})();
/** The hair crack, always the same one: main line and two short branches, pane units */
export const CRACK = [[[1106, 470], [1150, 548], [1138, 596], [1212, 668], [1236, 742], [1304, 790], [1330, 872], [1408, 936]], [[1212, 668], [1276, 676], [1330, 652]], [[1304, 790], [1268, 846], [1274, 890]]];
const LETTERS = { x: 100, y: 290, w: 1640, h: 600, q: 2.4 }; // the part of the pane with the clauses, and the px of its plates per unit
const lettersIn = (gold) => plate(`4.14 letters ${gold}`, LETTERS.w * LETTERS.q, LETTERS.h * LETTERS.q, (x) => { for (const w of WORDING) cutWord(x, (a, b) => [(a - LETTERS.x) * LETTERS.q, (b - LETTERS.y) * LETTERS.q], w, gold, { raw: true }); });
/** Letters cut into a surface, true in perspective: every word gets its own place through M (surface → screen). gold 0…1 */
function cutWord(ctx, M, w, gold, o) {
  const a = M(w.x, w.y), b = M(w.x + 40, w.y);
  if (!o.raw && (a[0] > 2300 || b[0] < -900 || a[1] < -300 || a[1] > 1500)) return;
  // long words bend with the perspective: letter by letter when near
  const near = Math.hypot(b[0] - a[0], b[1] - a[1]) / 40 > 1.6, q0 = { size: w.size, font: w.font }, parts = near ? [...w.s].map((ch, i) => [ch, textW(w.s.slice(0, i), q0)]) : [[w.s, 0]];
  if (near && !o.flat && !o.raw) { // cut once in frosted and once in golden glass, then every letter is put where the perspective wants it
    parts.forEach(([, dx], i) => {
      const to = i + 1 < parts.length ? parts[i + 1][1] : w.w + 12, from = i ? dx : -12, X = w.x + from, W = to - from, p = M(X, w.y), q = M(X + 30, w.y), r = M(X, w.y - 30); if (p[0] > 2000 || q[0] + (q[0] - p[0]) * W / 30 < -80) return;
      ctx.save(); ctx.transform((q[0] - p[0]) / 30, (q[1] - p[1]) / 30, (p[0] - r[0]) / 30, (p[1] - r[1]) / 30, p[0], p[1]);
      for (const [im, al] of [[lettersIn(0), gold < 0.98 ? 1 : 0], [lettersIn(1), gold]]) if (al > 0.01) { ctx.globalAlpha = (o.a ?? 1) * al; ctx.drawImage(im, (X - LETTERS.x) * LETTERS.q, (w.y - 72 - LETTERS.y) * LETTERS.q, W * LETTERS.q, 100 * LETTERS.q, 0, -72, W, 100); }
      ctx.restore();
    });
    return;
  }
  for (const [ch, dx] of parts) {
    const p = M(w.x + dx, w.y), q = M(w.x + dx + 30, w.y), r = M(w.x + dx, w.y - 30);
    ctx.save();
    ctx.transform((q[0] - p[0]) / 30, (q[1] - p[1]) / 30, (p[0] - r[0]) / 30, (p[1] - r[1]) / 30, p[0], p[1]);
    const g = step(gold, 12), t = { size: w.size, font: w.font };
    type(ctx, ch, -1.5, -1.6, { ...t, col: '#141247', a: (o.a ?? 1) * 0.62 });
    type(ctx, ch, 1.4, 1.5, { ...t, col: mixc('#eaf0ff', '#fffbe0', g), a: (o.a ?? 1) * (0.72 + 0.28 * g) });
    type(ctx, ch, 0, 0, { ...t, col: mixc(o.frost ?? '#bac2ea', '#ffc352', g), a: (o.a ?? 1) * lerp(0.86, 1, g), glow: g > 0.1 && !o.flat ? rgba('#ffab3c', 0.75 * g) : null, glowR: 16 });
    if (near && !o.flat) type(ctx, ch, 0, 0, { ...t, col: K.grainIn(ctx, mixc('#dfe5ff', '#fff0bd', g), 5), a: (o.a ?? 1) * 0.75 });
    ctx.restore();
  }
}
/**
 * All the writing in the glass. M(x, y) → screen. o: { gold(word) 0…1, a, title 0…1, check 0…1, sign 0…1 (line with the X), crack: { u 0…1 how far it has run, a brightness } }
 */
export function engraving(ctx, M, t, o = {}) {
  const a = o.a ?? 1;
  if (o.title !== 0) {
    for (const [d, col, al] of [[-2, '#141247', 0.62], [2, '#f4f5ff', 0.85], [0, '#b9c0e6', 0.95]]) hwOn(ctx, (x, y) => M(x + d, y + d), 'REVIEW A CONTRACT', 130, 206, 104, 1, { col, a: al * a, w: 0.125 });
    if ((o.check ?? 1) > 0) checkOn(ctx, M, 1580, 150, 210, o.check ?? 1, { col: '#ffc148', glow: '#ff9a40', glowA: a, soft: true, a });
  }
  for (const w of WORDING) cutWord(ctx, M, w, o.gold ? o.gold(w) : 0, o);
  if (o.sign) { for (const [d, col] of [[-1.6, '#141247'], [1.6, '#fff6dc'], [0, '#c9cdee']]) { ink(ctx, (x, y) => M(x + d, y + d), [[230, 1040], [1180, 1040]], col, 5, 1, { a: a * o.sign }); ink(ctx, (x, y) => M(x + d, y + d), [[138, 988], [190, 1040]], col, 8, 1, { a: a * o.sign }); ink(ctx, (x, y) => M(x + d, y + d), [[190, 988], [138, 1040]], col, 8, 1, { a: a * o.sign }); } }
  if (o.crack) crackLine(ctx, M, o.crack.u ?? 1, o.crack.a ?? 0, o.crack);
}
// the same crack from near: every straight piece has small kinks, and hair-thin side cracks start from them
export const FINE = CRACK.map((pts, k) => pts.slice(1).reduce((out, p, i) => {
  const [x0, y0] = pts[i], l = Math.hypot(p[0] - x0, p[1] - y0), n = Math.max(2, Math.round(l / 18)), nx = -(p[1] - y0) / l, ny = (p[0] - x0) / l;
  for (let j = 1; j <= n; j++) { const v = j / n, d = j < n ? (rn(k * 97 + i * 13 + j * 7) - 0.5) * 0.17 * l / n * 2 : 0; out.push([lerp(x0, p[0], v) + nx * d, lerp(y0, p[1], v) + ny * d]); }
  return out;
}, [pts[0]]));
const SIDE_CRACKS = [[5, 0.9, 34], [9, -0.8, 26], [13, 1.1, 30], [19, -1.0, 40], [24, 0.7, 28], [29, -0.9, 24]].map(([i, turn, len], k) => { const m = FINE[0], p = m[i], q = m[i + 1], w = Math.atan2(q[1] - p[1], q[0] - p[0]) + turn; return [p, [p[0] + len * 0.5 * Math.cos(w), p[1] + len * 0.5 * Math.sin(w)], [p[0] + len * Math.cos(w + 0.35 * (k % 2 ? 1 : -1)), p[1] + len * Math.sin(w + 0.35 * (k % 2 ? 1 : -1))]]; });
/** Colour of a soft glow (shadowColor) that is really a strong: this canvas does not apply globalAlpha to shadows, and their own alpha counts squared */
export const haze = (colour, a) => rgba(colour, Math.sqrt(clamp(a)));
/** Light caught in cracks: lines on the screen, each thinner towards its ends, with a soft glow. w = widest, glow in px */
export function crackLight(ctx, lines, { w = 4, glow = 26, col = '#fff3cc', warm = '#ff9d2e' } = {}) {
  const trace2 = () => { ctx.beginPath(); for (const l of lines) l.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); }, a0 = ctx.globalAlpha;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#ffb756';
  for (const [b, k, a] of [[glow, 1.5, 0.9], [glow * 0.34, 1.1, 0.8]]) { ctx.shadowColor = haze(warm, a0 * a); ctx.shadowBlur = b * Math.hypot(ctx.getTransform().a, ctx.getTransform().b); ctx.globalAlpha = a0 * a; ctx.lineWidth = w * k; trace2(); ctx.stroke(); }
  ctx.restore();
  for (const [j, l] of lines.entries()) { // the line itself as a long thin splinter
    const n = l.length - 1, side = (d) => l.map((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(n, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = i / n, r = d * w * 0.5 * (j ? 0.75 : 1) * Math.min(1, 0.22 + 3 * Math.min(j ? 1 : u + 0.03, 1 - u)); return [p[0] - (b[1] - a[1]) / m * r, p[1] + (b[0] - a[0]) / m * r]; });
    fill(ctx, poly([...side(1), ...side(-1).reverse()]), col);
  }
}
/** u is always 1; a = how brightly it catches the light; o.run(v) = brightness along it, v 0 (top) … 1 (bottom); o.near = splinters of glass beside it, for close views */
export function crackLine(ctx, M, u, a, o = {}) {
  if (u <= 0) return;
  const on = (l) => l.map(([x, y]) => M(x, y)), lines = FINE.map(on), hairs = o.near ? SIDE_CRACKS.map(on) : [], w = o.w ?? 4;
  for (const l of [...lines, ...hairs]) line(ctx, l.map(([x, y]) => [x + 1.6, y + 1.6]), '#f2f4ff', o.hair ?? 1.6, { a: 0.1 + 0.2 * a });
  if (a <= 0.01) return;
  masked(ctx, (c) => {
    if (o.near) { // where glass has chipped off along the crack, small faces catch the light
      const m = lines[0], k = Math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]) / 18;
      for (const [i, n, d, h] of [[1, 4, 1, 9], [6, 3, -1, 8], [10, 4, 1, 12], [14, 5, -1, 13], [20, 4, 1, 9], [25, 5, -1, 12], [30, 4, 1, 8]]) { // long and flat, the outer edge a bow
        const e = Math.min(m.length - 1, i + n), p = m[i], q = m[e], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l * h * d * k, ny = (q[0] - p[0]) / l * h * d * k;
        const bow = Array.from({ length: 9 }, (_, j) => { const v = 1 - j / 8, r = Math.sin(Math.PI * v ** 0.8); return [lerp(p[0], q[0], v) + nx * r, lerp(p[1], q[1], v) + ny * r]; });
        fill(c, poly([...m.slice(i, e + 1), ...bow]), grad(c, lerp(p[0], q[0], 0.5), lerp(p[1], q[1], 0.5), lerp(p[0], q[0], 0.5) + nx, lerp(p[1], q[1], 0.5) + ny, rgba('#ffe9b8', 0.62), rgba('#ffc277', 0.16)));
        c.save(); c.globalAlpha *= 0.55; line(c, bow, '#fff3d2', Math.max(0.8, 0.5 * k)); c.restore();
      }
    }
    crackLight(c, [...lines, ...hairs], { w, glow: o.glow ?? 26 });
  }, a, o.run && [lines[0][0], lines[0][lines[0].length - 1], o.run]);
}
/** Like layer(), but the picture is only seen where the light is just now: along = [from, to, f(v) → 0…1] on the screen */
function masked(ctx, draw, a, along) {
  if (!along) { ctx.save(); ctx.globalAlpha *= a; draw(ctx); ctx.restore(); return; }
  layer(ctx, (x) => {
    draw(x); const [p, q, f] = along; x.save(); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in';
    x.fillStyle = grad(x, p[0], p[1], q[0], q[1], ...Array.from({ length: 13 }, (_, i) => [i / 12, rgba('#ffffff', clamp(f(i / 12)))])); x.fillRect(-900, -900, 3720, 2900); x.restore();
  }, Math.min(0.995, a));
}
/** Glass itself: hardly a colour, a bevel all round, slanted reflections. corners = [TL, TR, BR, BL] on the screen, k = px per pane unit */
export function glassBody(ctx, q, k, o = {}) {
  const a = o.a ?? 1, P0 = K.persp(q), b = o.bevel ?? 0.013, bv = b * 1.65;
  ctx.save();
  ctx.globalAlpha *= a;
  fill(ctx, poly(q), rgba('#b7c4ff', o.tint ?? 0.075));
  clipTo(ctx, poly(q), () => {
    for (const [u, w, al] of [[0.16 + (o.slide ?? 0), 0.11, 0.1], [0.31 + (o.slide ?? 0), 0.035, 0.13], [0.74 + (o.slide ?? 0), 0.16, 0.07]]) fill(ctx, poly([P0(u + 0.16, 0), P0(u + 0.16 + w, 0), P0(u + w - 0.16, 1), P0(u - 0.16, 1)]), rgba('#f2f5ff', al));
  });
  // the bevel: four thin faces, each with its own light
  const inn = [P0(b, bv), P0(1 - b, bv), P0(1 - b, 1 - bv), P0(b, 1 - bv)], sides = [[q[0], q[1], inn[1], inn[0], '#dfe8ff', 0.55], [q[1], q[2], inn[2], inn[1], '#ffc98a', 0.8], [q[2], q[3], inn[3], inn[2], '#ffb869', 0.62], [q[3], q[0], inn[0], inn[3], '#7f93e4', 0.5]];
  for (const [A, B, C, D, col, al] of sides) fill(ctx, poly([A, B, C, D]), rgba(col, al));
  wire(ctx, poly(q), '#fff8e6', Math.max(1.2, 1.4 * k), 0.8);
  wire(ctx, poly(inn), '#f7f9ff', Math.max(0.8, 0.9 * k), 0.45);
  ctx.restore();
}
/** The view through the window behind the pane: the town of 4.12 out of focus */
export function townSoft(ctx, V, t, blur, near, over) { blurred(ctx, blur, (c) => { townAt(c, V, t); if (near) near(c); windowFrame4(c, V); if (over) over(c); }); }
/** Pane → screen for the pane that stands in your window (seen from inside, right on the screen is −Z) */
export const paneInWindow = (V) => (x, y) => V.p(PAGE.glass, CUT.top - y * CUT.s, CUT.left - x * CUT.s);

// ---------- lettering on any surface: M(x, y) → screen, letter by letter, so that it is true in perspective ----------
/** o: { size, font, weight, col, a, align, track, glow, glowR, from 0…1 (rises out of the surface, one word after the other is up to the caller) } */
export function typeOn(ctx, M, s, x, y, o = {}) {
  const size = o.size ?? 64, q = { size, font: o.font, weight: o.weight, italic: o.italic }, tr = (o.track ?? 0) * size, w = textW(s, q) + tr * (s.length - 1);
  if ((o.a ?? 1) <= 0.004) return w;
  const x0 = x - (o.align === 'center' ? w / 2 : o.align === 'right' ? w : 0), d = size * 0.4;
  [...s].forEach((ch, i) => {
    if (ch === ' ') return;
    const dx = textW(s.slice(0, i), q) + tr * i, a = M(x0 + dx, y), b = M(x0 + dx + d, y), c = M(x0 + dx, y - d);
    if (a[0] > 2600 || b[0] < -700 || a[1] < -500 || a[1] > 1700) return;
    ctx.save();
    ctx.transform((b[0] - a[0]) / d, (b[1] - a[1]) / d, (a[0] - c[0]) / d, (a[1] - c[1]) / d, a[0], a[1]);
    type(ctx, ch, 0, 0, { ...q, col: o.col, a: o.a, glow: o.glow, glowR: o.glowR });
    ctx.restore();
  });
  return w;
}
/** The same line with n points at equal distances */
export function resample(pts, n) {
  const l = [0];
  for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return Array.from({ length: n }, (_, j) => { const d = l[l.length - 1] * j / (n - 1); let i = 1; while (i < l.length - 1 && l[i] < d) i++; const u = clamp((d - l[i - 1]) / Math.max(1e-6, l[i] - l[i - 1])); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; });
}

// ---------- 4.15: five panes side by side in a timber rack at the end of a dark hall. The low sun stands behind them, so each one lays a long field of light on the floor ----------
export const RACK = { n: 5, pitch: 1.28, w: 1.16, y: 0.14, s: 1.16 / 1900, rise: 0.27, side: 0.1, whole: 3 };
const rackX = (k) => (k - 2) * RACK.pitch - RACK.w / 2;
/** Pane k as it stands in the rack, and the light it throws on the floor (its foot lies nearest to the rack). Units of the pane */
export const rackPane = (V, k) => (x, y) => V.p(rackX(k) + x * RACK.s, RACK.y + (CUT.h - y) * RACK.s, 0);
export const rackLight = (V, k) => (x, y) => { const d = (RACK.y + (CUT.h - y) * RACK.s) / RACK.rise; return V.p(rackX(k) + x * RACK.s - RACK.side * d, 0, -d); };
/** The cracks, one of its own for each pane; number 3 has none */
export const CRACKS = [
  [[[1480, 1150], [1350, 985], [1400, 868], [1180, 702], [1120, 520], [905, 424], [860, 250], [640, 132], [560, 0]], [[1180, 702], [1010, 742], [900, 690], [760, 720]], [[905, 424], [1010, 300], [980, 170]]],
  [[[0, 300], [330, 420], [620, 470], [980, 560], [1290, 480], [1560, 520], [1900, 400]], [[980, 560], [900, 330], [960, 160], [880, 0]], [[980, 560], [1080, 790], [1010, 960], [1100, 1150]], [[980, 560], [760, 720], [560, 760], [380, 930]], [[980, 560], [1240, 700], [1420, 690], [1600, 830]]],
  [[[620, 1150], [700, 1010], [660, 900], [820, 760], [860, 610], [1010, 500], [1060, 330], [1230, 190], [1290, 0]], [[820, 760], [990, 800], [1120, 750], [1290, 800]], [[1010, 500], [880, 400], [900, 270]]],
  null,
  [[[1900, 360], [1700, 470], [1560, 450], [1400, 640], [1220, 690], [1120, 880], [930, 960], [860, 1150]], [[1400, 640], [1290, 500], [1130, 480], [1010, 360]], [[1120, 880], [1250, 980], [1230, 1090]]],
];
const WHOLE_TEXT = { col: '#5a2c1c' };
/**
 * o: { crack(k) 0…1 how far the crack has run, dim(k) 0…1 the light of a cracked pane goes cool, gold 0…1 the light of the whole one, one, inFive 0…1 the lettering in it,
 *      gone: { k: number of the pane that is taken out, u 0…1 how far its light on the floor is gone }, cloud 0…1 no sun, sweep −0.2…1.2 a gleam that runs down the whole field }
 */
export function rackRoom(ctx, V, t, o = {}) {
  const sun = 1 - (o.cloud ?? 0), wallTop = 4.4;
  ctx.fillStyle = '#0d1040';
  ctx.fillRect(-600, -600, 3120, 2300);
  // floor of large slabs
  face(ctx, V, [[-9, 0, 0], [9, 0, 0], [9, 0, -9], [-9, 0, -9]], [[0, 0, 0], [0, 0, -5.4], '#2b2f7c', '#1a1d5c', '#101244'], [[[0, 0, -0.1], [0, 0, -3.4], '#5a5aae', 0.5]]);
  for (let i = -5; i <= 5; i++) { const a = V.p(i * 1.28 - 0.64, 0, 0), b = V.p(i * 1.28 - 0.64, 0, -4.9); if (a[3] > 0.1 && b[3] > 0.1) line(ctx, [a, b], '#0c0e3a', 2.2, { a: 0.7 }); }
  for (let i = 1; i <= 5; i++) { const a = V.p(-6, 0, -i * 0.92), b = V.p(6, 0, -i * 0.92); if (a[3] > 0.1 && b[3] > 0.1) line(ctx, [a, b], '#0c0e3a', 2.2, { a: 0.7 }); }
  // the fields of light
  for (let k = 0; k < RACK.n; k++) {
    const left = o.gone?.k === k ? 1 - o.gone.u : 1;
    if (left <= 0.004) continue;
    const M = rackLight(V, k), whole = k === RACK.whole, d = whole ? 0 : step(o.dim?.(k) ?? 0, 12), g = whole ? step(o.gold ?? 0, 12) : 0, q = [M(0, 0), M(CUT.w, 0), M(CUT.w, CUT.h), M(0, CUT.h)];
    if (q.some((p) => p[3] < 0.1)) continue;
    const near = mixc(mixc('#ffe0ae', '#c1a3cc', d), '#fff0b8', g), end = mixc(mixc('#e8a47c', '#7a69ae', d), '#ffbd55', g), mid = M(950, 575), k2 = mid[2];
    wash(ctx, mid[0], mid[1], k2 * 1.7, whole ? '#ff9d3c' : '#d47c6c', (whole ? 0.16 + 0.34 * g : 0.16 * (1 - 0.6 * d)) * sun * left, { sy: 1.25 });
    ctx.save();
    ctx.globalAlpha *= (0.12 + 0.88 * sun) * left;
    const top = M(950, CUT.h), low = M(950, 0);
    fill(ctx, poly(q), grad(ctx, top[0], top[1], low[0], low[1], near, [0.55, mixc(near, end, 0.55)], end));
    clipTo(ctx, poly(q), () => {
      speck(ctx, low[0], low[1], lerp(low[0], top[0], 0.8), lerp(low[1], top[1], 0.8), mixc('#8a4a6c', whole ? '#d98232' : '#3b3a8e', whole ? g : d), 0.55);
      speck(ctx, top[0], top[1], lerp(top[0], low[0], 0.5), lerp(top[1], low[1], 0.5), '#fffbe8', 0.5 + 0.4 * g);
      // the writing in the glass throws its shadow too
      const quiet = whole ? 1 - 0.8 * (o.one ?? 0) : 1, ink2 = mixc(mixc('#9a5a52', '#4a4488', d), '#e39a3e', g);
      ctx.save(); ctx.globalAlpha *= 0.62 * quiet; ctx.fillStyle = ink2; ctx.beginPath();
      for (const w of WORDING) { const y1 = w.y - 6, y0 = w.y - 44; [[w.x, y0], [w.x + w.w, y0], [w.x + w.w, y1], [w.x, y1]].forEach((c, i) => { const p = M(...c); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }
      ctx.fill(); ctx.restore();
      hwOn(ctx, M, 'REVIEW A CONTRACT', 130, 206, 104, 1, { col: ink2, a: 0.62 * quiet, w: 0.16 });
      // crack: a dark line with a bright edge, as cut glass throws it
      const c = CRACKS[k], u = c ? o.crack?.(k) ?? 1 : 0;
      if (u > 0) c.forEach((pts, i) => { const v = i ? clamp((u - 0.35) * 1.8) : u; if (v <= 0) return; ink(ctx, (x, y) => M(x + 26, y - 8), pts, '#fff3d8', 34, v, { a: 0.75 }); ink(ctx, M, pts, '#171552', i ? 30 : 44, v); });
      if (whole && (o.sweep ?? -1) > -0.15 && o.sweep < 1.15) { const y = lerp(CUT.h, 0, o.sweep), b = [M(-200, y + 210), M(2100, y + 210), M(2100, y - 210), M(-200, y - 210)], m0 = M(950, y + 210), m1 = M(950, y - 210); fill(ctx, poly(b), grad(ctx, m0[0], m0[1], m1[0], m1[1], rgba('#fffef0', 0), [0.5, rgba('#fffef0', 0.7)], rgba('#fffef0', 0))); }
    });
    if (whole) {
      const T = (x, y) => M(x, CUT.h - 130 - y * 0.42), one = o.one ?? 0, five = o.inFive ?? 0;
      if (one > 0) typeOn(ctx, T, '1', 950, 1130 + 60 * (1 - one), { size: 1380, ...WHOLE_TEXT, align: 'center', a: one });
      if (five > 0) typeOn(ctx, T, 'IN 5', 950, 1990 + 60 * (1 - five), { size: 760, ...WHOLE_TEXT, align: 'center', a: five });
    }
    ctx.restore();
  }
  // the wall with the rack
  face(ctx, V, [[-9, 0, 0], [9, 0, 0], [9, wallTop, 0], [-9, wallTop, 0]], [[0, 0, 0], [0, 2.6, 0], '#23276e', '#121548', '#0a0c32']);
  for (let i = -14; i <= 14; i++) { const x = i * 0.46 + 0.1, a = V.p(x, 1.1, 0), b = V.p(x, wallTop, 0); if (Math.abs(a[0] - 960) < 1500) line(ctx, [a, b], '#090b2e', 2, { a: 0.55 }); }
  const x0 = rackX(0) - 0.13, x1 = rackX(4) + RACK.w + 0.13;
  box3(ctx, V, [x0 - 0.1, x1 + 0.1, 0.86, 1.08, -0.1, 0], { front: '#2c2358', top: '#4a4a92', under: '#8d5a5c', left: '#2c2358', right: '#1a1748' }, { grains: [[[0, 0.86, -0.1], [0, 1.06, -0.1], '#c27a62', 0.75 * sun]] });
  const board = (x, y) => V.p(x0 + x * 0.002, 1.08 - y * 0.002, -0.1);
  if (o.source) typeOn(ctx, board, 'HARVEY LAB-AA  ·  ARTIFICIAL ANALYSIS, DEC 2026', 130, 60, { size: 62, font: 'sans', weight: 600, col: '#ffdcae', track: 0.05, a: 0.95 * o.source });
  for (let k = 0; k < RACK.n; k++) {
    const M = rackPane(V, k), q = [M(0, 0), M(CUT.w, 0), M(CUT.w, CUT.h), M(0, CUT.h)], whole = k === RACK.whole, g = whole ? o.gold ?? 0 : 0;
    const u = RACK.s * q[0][2];
    const empty = o.gone?.k === k ? o.gone.u : 0;
    if (empty > 0) { ctx.save(); ctx.globalAlpha *= empty; fill(ctx, poly(q), grad(ctx, q[0][0], q[0][1], q[3][0], q[3][1], mixc('#b98a8a', '#5a5a8a', 1 - sun), mixc('#e9a46a', '#6a6a98', 1 - sun))); wire(ctx, poly(q), '#0b0d36', 3, 0.7); ctx.restore(); }
    if (empty >= 1) continue;
    ctx.save(); ctx.globalAlpha *= 1 - empty;
    fill(ctx, poly(q), grad(ctx, q[0][0], q[0][1], q[3][0], q[3][1], mixc('#fff7e2', '#a9b0d4', 1 - sun), [0.6, mixc(mixc('#ffdca6', '#ffe9ae', g), '#8f97c4', 1 - sun)], mixc(mixc('#f9ae6c', '#ffc257', g), '#7a82b4', 1 - sun)));
    clipTo(ctx, poly(q), () => {
      ctx.save(); ctx.globalAlpha *= 0.55; ctx.fillStyle = '#b8785a'; ctx.beginPath();
      for (const w of WORDING) { [[w.x, w.y - 40], [w.x + w.w, w.y - 40], [w.x + w.w, w.y - 8], [w.x, w.y - 8]].forEach((c, i) => { const p = M(...c); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }
      ctx.fill(); ctx.restore();
      hwOn(ctx, M, 'REVIEW A CONTRACT', 130, 206, 104, 1, { col: '#a8684e', a: 0.7, w: 0.16 });
      const c = CRACKS[k], v = c ? o.crack?.(k) ?? 1 : 0;
      if (v > 0) c.forEach((pts, i) => ink(ctx, M, pts, '#4a2a5a', 22, i ? clamp((v - 0.35) * 1.8) : v, { a: 0.85 }));
    });
    wire(ctx, poly(q), '#fffaf0', Math.max(1.4, 16 * u), 0.9);
    ctx.restore();
  }
  for (let k = 0; k <= RACK.n; k++) { const x = k < RACK.n ? rackX(k) - 0.06 : rackX(4) + RACK.w + 0.06; box3(ctx, V, [x - 0.035, x + 0.035, 0, 0.9, -0.1, 0], { front: '#241d52', left: '#c98a66', right: '#c98a66', top: '#4a4a92' }, { side: [] }); }
  box3(ctx, V, [x0 - 0.1, x1 + 0.1, 0, 0.12, -0.14, 0], { front: '#1d1a4e', top: mixc('#ffc98c', '#5a5a92', 1 - sun), left: '#1d1a4e', right: '#1d1a4e' });
  // the light in the air, not on the panes themselves: they keep their gold
  ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 3120, 2300);
  for (let k = 0; k < RACK.n; k++) { const M = rackPane(V, k); [M(0, 0), M(CUT.w, 0), M(CUT.w, CUT.h), M(0, CUT.h)].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); }
  ctx.clip('evenodd');
  if (sun > 0.05 && o.air !== 0) for (let k = 0; k < RACK.n; k++) {
    if (o.gone === k) continue;
    const A = rackPane(V, k), B = rackLight(V, k), g = k === RACK.whole ? o.gold ?? 0 : 0, d = k === RACK.whole ? 0 : o.dim?.(k) ?? 0, q = [A(0, 0), A(CUT.w, 0), B(CUT.w, 0), B(0, 0)];
    if (q.some((p) => p[3] < 0.1)) continue;
    const m0 = A(950, 0), m1 = B(950, 0);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, poly(q), grad(ctx, m0[0], m0[1], m1[0], m1[1], rgba('#ffcf98', (0.2 + 0.12 * g - 0.08 * d) * sun), [0.5, rgba('#ffb878', (0.07 + 0.05 * g) * sun)], rgba('#ffb878', 0))); ctx.restore();
  }
  ctx.restore();
}
/** The pane in your hands: middle (cx, cy), width w in px, tip = tipped back or forward, turn = turned to the side, roll. Units of the pane → screen */
export const heldPane = ({ cx, cy, w, tip = 0, turn = 0, roll = 0 }) => {
  const D = 2300, [ct, st, cu, su, cr, sr] = [Math.cos(tip), Math.sin(tip), Math.cos(turn), Math.sin(turn), Math.cos(roll), Math.sin(roll)], s = w / CUT.w;
  return (x, y) => { const X = (x - CUT.w / 2) * s, Y = (y - CUT.h / 2) * s, a = X * cu, z0 = X * su, b = Y * ct, z = z0 - Y * st, k = D / (D + z); return [cx + (a * cr - b * sr) * k, cy + (a * sr + b * cr) * k, k * s * 1000, D]; };
};
/** Fingers behind the glass, seen through it: (x, y, s, flip) as for K.hand 'type' */
export function fingersBehind(ctx, x, y, s, f, o = {}) {
  const at = (a, b) => [x + f * a * s, y + b * s], m = o.m ?? K.SKIN.you, L = o.light ?? [-0.4, -0.9];
  [[-4, 60, 17, 0.02], [32, 74, 18, 0], [68, 66, 17.4, -0.02], [102, 40, 15.4, -0.05]].forEach(([dy, len, r, a], i) => {
    const y0 = 66 + dy, tipX = 78 - len - 22, y1 = y0 - 22 + i * 3;
    solid(ctx, limb([at(120, y0 + 16), at(70, y0), at(tipX, y1 + a * 100)], [r * s, r * 0.98 * s, r * 0.84 * s]), { fill: m.fill, light: L, lit: m.lit, litW: 10 * s, shade: m.shade, shadeW: 16 * s });
  });
}

// =====================================================================================================================
// F · YOUR HALLWAY FROM THE MORNING (4.19): the same place and the same picture as at the end of the hook
// =====================================================================================================================
const WIN = [[70, 116], [372, 232], [372, 660], [70, 742]], PAT = [[1130, 452], [1452, 414], [1518, 788], [1196, 826]];
export const HOOKCAM = [1040, 552, 1.02];
export const inHall = (c) => (x, y) => [(x - c[0]) * c[2] + 960, (y - c[1]) * c[2] + 540];
export const hallPatch = (c = HOOKCAM) => PAT.map(([x, y]) => inHall(c)(x, y));
/** o: { sun 0…1, onPatch(ctx, corners) draws shadows into the light on the wall } */
export function morningHall(ctx, t, c = HOOKCAM, o = {}) {
  const z = c[2], Q = inHall(c), sun = o.sun ?? 1, P4 = hallPatch(c);
  if (c === HOOKCAM && sun === 1) ctx.drawImage(plate('4.19 hall', 2520 * 1.12, 1500 * 1.12, (x) => { x.scale(1.12, 1.12); x.translate(300, 210); hallWalls(x, 586, c, sun); }), -300, -210, 2520, 1500); // nothing in it moves: painted once
  else hallWalls(ctx, t, c, sun);
  if (o.onPatch) o.onPatch(ctx, P4);
  const [kx, ky] = Q(1016, 268);
  K.clock(ctx, kx, ky, 134 * z, 8, 47, { rim: '#4a5cae', shadow: '#1d2560', sec: ((t % 60) / 60) });
  K.shaft(ctx, WIN.map(([a, b]) => Q(a, b)), P4, t, 0.95 * sun, { n: 40 });
}
function hallWalls(ctx, t, c, sun) {
  const z = c[2], Q = inHall(c);
  K.cam(ctx, c, () => K.hall(ctx, t, { floor: 872, side: { x: 470, vp: [1060, 500] } }));
  const rq = (x, y, w, h, r) => { const [a, b] = Q(x, y); return rrect(a, b, w * z, h * z, r * z); };
  solid(ctx, rq(1600, 440, 620, 34, 5), { fill: '#8a5a48', light: [-0.6, -0.8], lit: '#e8b58c', litW: 12 * z, shade: '#4a2f45', shadeW: 16 * z });
  for (const dx of [-116, 0, 116, 232]) {
    const [a, b] = Q(1784 + dx, 470), arc = curveOpen([[0, -10], [0, 22], [-3, 35], [-12, 40], [-21, 34], [-24, 21]].map(([p, q]) => [a + p * z, b + q * z]));
    line(ctx, arc.map(([x, y]) => [x + 9 * z, y + 14 * z]), '#2a2560', 11 * z, { a: 0.22 }); line(ctx, arc, '#6b4230', 13 * z); line(ctx, arc, '#d9a65a', 9.5 * z); line(ctx, arc.map(([x, y]) => [x - 1.6 * z, y - 1.4 * z]), '#fff0c4', 3.2 * z, { a: 0.9 });
  }
  const wq = WIN.map(([a, b]) => Q(a, b)), P4 = hallPatch(c), hills = (q, M) => {
    const [sx, sy] = M(0.62, 0.56), hl = Array.from({ length: 13 }, (_, i) => M(i / 12, 0.74 - 0.06 * Math.sin(i * 0.62 + 0.4) + 0.03 * Math.sin(i * 1.3)));
    glow(q, sx, sy, 230 * z, '#ffd9ae', 0.5 * sun, { hard: 0.2 }); fill(q, circ(sx, sy, 34 * z), '#fffbe6');
    const h = poly([...hl, M(1, 1.1), M(0, 1.1)]); fill(q, h, '#c98f86'); clipTo(q, h, () => speck(q, sx, M(0.6, 0.7)[1], sx, M(0.6, 1)[1], '#ffdca0', 0.8));
  };
  K.windowSide(ctx, wq, t, { jamb: 0.08, cross: 1, inside: hills });
  glow(ctx, ...Q(222, 430), 620 * z, '#ffd592', 0.2 * sun, { hard: 0.4 });
  K.patch(ctx, P4, 0.92 * sun, { op: 'over', col: '#ffe9b4', cross: 1, gap: 0.022 });
  glow(ctx, (P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, 420 * z, '#ffc98a', 0.16 * sun, { hard: 0.4 });
}
/**
 * The car key from 3.32 on its ring, and beside it your coin. (x, y) = where the fingers hold the ring, s = size, a = swing of the ring.
 * part 1 = the ring behind the thumb, 2 = what hangs in front. o: { coin 0…1 there or not, swing of the coin, glint, turn }
 */
export function keyRing(ctx, x, y, s, a, part, o = {}) {
  const ringAt = (c, dx, dy, a0, a1) => { c.moveTo(dx + 24 * s * Math.cos(a0), dy + 24 * s * Math.sin(a0)); c.arc(dx, dy, 24 * s, a0, a1); }, light = [-0.7, -0.6];
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  if (part === 1) { wire(ctx, circ(1 * s, 22 * s, 24 * s), '#6f5a48', 6.4 * s); wire(ctx, circ(0, 21 * s, 24 * s), '#f3dfae', 3 * s); ctx.restore(); return; }
  K.key(ctx, 11 * s, 88 * s, s, Math.PI / 2 - 0.12 - a * 0.4, { kind: 'car', ring: false, light });
  const front = (dx, dy) => (c) => ringAt(c, dx, dy, -0.35, Math.PI + 0.35);
  if ((o.coin ?? 1) > 0.01) {
    ctx.save(); ctx.translate(-15 * s, 40 * s); ctx.rotate((o.swing ?? 0) - a * 0.7 + 0.12); const k = o.coin ?? 1; ctx.scale(k, k);
    for (let i = 0; i < 4; i++) { const yy = (6 + i * 9.5) * s; wire(ctx, ell(0, yy, (i % 2 ? 2.2 : 4.2) * s, 6.2 * s), '#7a5a3c', 3.2 * s); wire(ctx, ell(-0.5 * s, yy - 0.4 * s, (i % 2 ? 2.2 : 4.2) * s, 6.2 * s), '#f3dfae', 1.5 * s); }
    wire(ctx, circ(0, 47 * s, 6.5 * s), '#a9661f', 3.4 * s); wire(ctx, circ(0, 47 * s, 6.5 * s), '#ffe39a', 1.6 * s);
    coin(ctx, 0, 88 * s, 37 * s, { light, turn: o.turn ?? 0, glint: o.glint ?? 0 });
    ctx.restore();
  }
  wire(ctx, front(1 * s, 22 * s), '#6f5a48', 6.4 * s); wire(ctx, front(0, 21 * s), '#f3dfae', 3 * s);
  ctx.restore();
}

// =====================================================================================================================
// G · WET CONCRETE (4.20 to 4.23). The slab is the floor Y = 0 in metres; the sun lies very low on the left, so every furrow has a dark and a bright edge
// =====================================================================================================================
export const SLAB = { joint: 0.56, split: 0.1, far: 4.6 };
/** Surface units (metres, y down towards us) → screen; (X0, Z0) = origin, st = how much the letters are stretched away from us */
export const onSlab = (V, X0 = 0, Z0 = 0, st = 1) => (x, y) => V.p(X0 + x, 0, Z0 - y * st);
/** Handwriting pressed into the wet surface. d = width of the edges in metres. Returns the tip on the surface */
export function furrow(ctx, M, str, x, y, cap, u, o = {}) {
  const d = o.d ?? cap * 0.05, w = o.w ?? 0.17, a = o.a ?? 1;
  if (u <= 0) return [x, y];
  hwOn(ctx, (p, q) => M(p + d * 1.15, q + d * 0.5), str, x, y, cap, u, { col: o.bright ?? '#ffe6bd', w: w * 0.98, a });
  hwOn(ctx, (p, q) => M(p - d * 0.9, q - d * 0.4), str, x, y, cap, u, { col: o.dark ?? '#2b2360', w: w * 0.98, a });
  return hwOn(ctx, M, str, x, y, cap, u, { col: o.floor ?? '#5b4e86', w: w * 0.72, a });
}
/** The same for any polyline on the surface: pts in surface units */
export function furrowLine(ctx, M, pts, w, u = 1, o = {}) {
  const d = o.d ?? w * 0.3, a = o.a ?? 1;
  if (u <= 0) return pts[0];
  ink(ctx, (p, q) => M(p + d * 1.15, q + d * 0.5), pts, o.bright ?? '#ffe6bd', w, u, { a });
  ink(ctx, (p, q) => M(p - d * 0.9, q - d * 0.4), pts, o.dark ?? '#2b2360', w, u, { a });
  return ink(ctx, M, pts, o.floor ?? '#5b4e86', w * 0.72, u, { a });
}
/**
 * The ground. o: { smooth: X up to which the trowel has gone, old 0…1 the hard slab with the name, press 0…1 the plate SUBSCRIBE goes in, gold 0…1 light in it, name 0…1 how strongly the name is lit }
 */
export function slab(ctx, V, t, o = {}) {
  const hz = V.pitch < 1.2 ? V.p(V.x + Math.sin(V.yaw), V.y, V.z + 1000)[1] : -1e4, smooth = o.smooth ?? 99;
  if (V.pitch < 1.2 && V.p(V.x, 0.1, SLAB.far)[1] > -20) street(ctx, V, t, hz);
  face(ctx, V, [[-9, 0, V.z - 2], [9, 0, V.z - 2], [9, 0, SLAB.far], [-9, 0, SLAB.far]], '#8c7fb0', [], () => {
    lightOnSlab(ctx, 'wet', (x) => {
      x.fillStyle = grad(x, -120, 300, 2040, 620, '#ecb78e', [0.28, '#b28fa8'], [0.62, '#7466a4'], '#3b397a'); x.fillRect(-400, -400, 2720, 2000);
      speck(x, -260, 420, 1050, 620, '#ffe2b6', 0.7); speck(x, 2240, 680, 640, 400, '#201f58', 0.9);
      wash(x, 0, 470, 1050, '#ff9f5c', 0.42, { sy: 0.8, op: 'source-over' });
    });
    ctx.fillStyle = grad(ctx, 0, Math.max(-200, hz), 0, Math.max(-200, hz) + 420, rgba('#ffd9a4', 0.6 * (1 - clamp((V.pitch - 0.3) / 0.5))), rgba('#ffd9a4', 0)); ctx.fillRect(-400, -400, 2720, 1500);
  });
  if (V.pitch < 0.8) { fenceShadow(ctx, V); mirror(ctx, V, t, hz); formwork(ctx, V); }
  swings(ctx, V, smooth);
  // small stones that still stick out, each with a long shadow
  for (let i = 0; i < 230; i++) {
    const X = lerp(-2.4, 2.8, rn(i * 3 + 1)), Z = lerp(-0.4, 3.6, rn(i * 5 + 2)), old = Z < SLAB.joint && X < SLAB.split;
    if (!old && X < smooth && rn(i + 60) < 0.86) continue;
    const p = V.p(X, 0, Z); if (p[3] < 0.1 || p[0] < -80 || p[0] > 2000 || p[1] > 1200) continue;
    const r = Math.min(9, (0.0035 + 0.005 * rn(i * 7)) * p[2]); fill(ctx, poly([[p[0], p[1] - r * 0.8], [p[0] + r * 7, p[1] + r * 0.1], [p[0], p[1] + r * 0.8]]), rgba('#2d2562', 0.5)); fill(ctx, ell(p[0], p[1] - r * 0.2, r, r * 0.8), '#d8b6b4'); fill(ctx, ell(p[0] - r * 0.35, p[1] - r * 0.4, r * 0.55, r * 0.5), '#fff0d6');
  }
  // the slab from day one: hard, matt, darker; the joint round it
  const near = -0.75, J = [[-9, 0, near], [SLAB.split, 0, near], [SLAB.split, 0, SLAB.joint], [-9, 0, SLAB.joint]];
  face(ctx, V, J, rgba('#4a4585', 0.42), [], () => lightOnSlab(ctx, 'hard', (x) => { speck(x, 1500, 1100, 200, 300, '#2b2763', 0.8); speck(x, -100, 300, 900, 700, '#e6c0b4', 0.4); }));
  const joint = (a, b, w) => { const [dx, dz] = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(dx, dz), n = [-dz / l * w, dx / l * w], q = (s1, s2, k) => face(ctx, V, [[a[0] + n[0] * s1, 0, a[1] + n[1] * s1], [b[0] + n[0] * s1, 0, b[1] + n[1] * s1], [b[0] + n[0] * s2, 0, b[1] + n[1] * s2], [a[0] + n[0] * s2, 0, a[1] + n[1] * s2]], k); q(-1.5, -0.7, '#fff0d2'); q(-0.8, 0.9, '#241d55'); };
  joint([-9, SLAB.joint], [SLAB.split, SLAB.joint], 0.009); joint([SLAB.split, SLAB.joint], [SLAB.split, near], 0.009);
  for (const c of [[[0.1, 0.43], [0.045, 0.4], [-0.005, 0.425], [-0.05, 0.375]], [[-0.1, -0.5], [-0.17, -0.3], [-0.12, -0.16]]]) ink(ctx, (x, y) => V.p(x, 0, y), c, '#2a2360', 0.005, 1, { a: 0.7 });
  if (V.pitch > 0.7 && V.x < 0.6) leafShade(ctx, V, t);
  if (V.z + 1 > 0) signature(ctx, V, o.name ?? 0);
  if ((o.press ?? 0) > 0) pressed(ctx, V, o.press, o.gold ?? 0);
}
/** The shadow of two boughs over the near part of the ground; they move a little in the evening wind */
const BOUGHS = [[-1.5, -0.2, 1.72, 0.2, 15, 0.115], [-1.45, -0.56, 1.95, 0.3, 17, 0.12]]; // start X, Z, reach in X, Z, leaves, size of a leaf
function leafShade(ctx, V, t) {
  ctx.beginPath();
  BOUGHS.forEach(([x0, z0, dx, dz, n, s], b) => {
    const turn = 0.022 * Math.sin(t * 0.9 + b * 1.7), c = Math.cos(turn), q = Math.sin(turn), at = (x, z) => V.p(x0 + x * c - z * q, 0, z0 + x * q + z * c), stem = (v) => [dx * v, dz * v - 0.1 * Math.sin(Math.PI * v)];
    const up = [], dn = []; for (let i = 0; i <= 12; i++) { const v = i / 12, [x, z] = stem(v), w = 0.011 * (1 - 0.8 * v); up.push(at(x, z + w)); dn.unshift(at(x, z - w)); } poly([...up, ...dn])(ctx);
    for (let i = 0; i < n; i++) {
      const v = (i + 1) / n, side = i % 2 ? 1 : -1, [x, z] = stem(v), a = 0.12 + side * (0.75 + 0.35 * rn(i * 3 + b)) * (i === n - 1 ? 0.1 : 1) + 0.09 * Math.sin(t * 1.9 + i * 1.3 + b), l = s * (0.75 + 0.5 * rn(i * 7 + b)), w = l * 0.3, L0 = (u, k) => at(x + Math.cos(a) * u - Math.sin(a) * k, z + Math.sin(a) * u + Math.cos(a) * k);
      const e = [L0(0, 0), L0(l * 0.3, w), L0(l * 0.65, w * 0.8), L0(l, 0), L0(l * 0.65, -w * 0.8), L0(l * 0.3, -w)]; blob(e.map((p, j) => [p[0], p[1], j % 3 ? 0 : 1]))(ctx);
    }
  });
  ctx.fillStyle = rgba('#231c5a', 0.4); ctx.fill();
}
/** The sun lies on the slab as it lies on the picture: it stays where it is while the camera moves, so it is painted once */
const lightOnSlab = (ctx, name, paint) => ctx.drawImage(plate(`4.20 ${name}`, 2520, 1700, (x) => { x.translate(300, 300); paint(x); }), -300, -300);
// the evening behind the slab: the sun stands low behind a fence, every picket throws a bar of shadow over the concrete towards us
const FENCE = { z: 5.3, h: 1.0, w: 0.1, step: 0.31, sun: -0.5 }; // sun = how far to the left it stands per metre of depth
function street(ctx, V, t, hz) {
  const F = FENCE, sx = V.p(V.x + F.sun * 900, V.y, V.z + 900)[0], sy = hz - 58, k = V.p(V.x, 0, F.z)[2];
  ctx.fillStyle = grad(ctx, 0, hz - 400, 0, hz + 20, '#232a80', [0.4, '#76599f'], [0.76, '#ee9c84'], '#ffd396'); ctx.fillRect(-300, -300, 2520, hz + 330);
  wash(ctx, sx, sy, 1050, '#ffb070', 0.9, { sy: 0.7, op: 'source-over' }); wash(ctx, sx, sy, 420, '#ffdfb0', 0.95, { op: 'source-over', core: 0.4 }); fill(ctx, circ(sx, sy, 118), '#fffbf2');
  ctx.fillStyle = grad(ctx, 0, hz, 0, hz + 130, '#4a3270', '#2a2360'); ctx.fillRect(-300, hz, 2520, 1600);
  const burn = (x, a) => 0.95 * Math.max(0, 1 - Math.abs(x - sx) / 400) ** 1.5 * a; // near the sun its light eats into the wood
  const Xs = V.x + F.sun * (F.z - V.z); for (const y of [0.26, 0.74]) face(ctx, V, [[-9, y, F.z], [9, y, F.z], [9, y + 0.09, F.z], [-9, y + 0.09, F.z]], [[Xs - 1.5, y, F.z], [Xs + 1.5, y, F.z], '#2a1c4e', '#5a2f50', '#d4684f', '#5a2f50', '#2a1c4e']);
  for (let i = -26; i <= 27; i++) {
    const X = i * F.step, h = F.h + 0.03 * Math.sin(i * 2.3), p = V.p(X, 0, F.z); if (p[0] < -340 || p[0] > 2260) continue;
    fill(ctx, poly([[X - F.w, 0], [X - F.w, h], [X, h + 0.12], [X + F.w, h], [X + F.w, 0]].map(([a, y]) => V.p(a, y, F.z))), grad(ctx, 0, V.p(X, h, F.z)[1], 0, p[1], mixc('#1c1748', '#e8705c', burn(p[0], 0.7)), [0.4, mixc('#241a4b', '#ff9a62', burn(p[0], 1))], mixc('#34204f', '#c8584e', burn(p[0], 0.6))));
    const side = p[0] > sx ? -1 : 1, near = clamp(1 - Math.abs(p[0] - sx) / 1500); line(ctx, [[X + side * F.w, 0.04], [X + side * F.w, h], [X, h + 0.12]].map(([a, y]) => V.p(a, y, F.z)), '#ffd08c', 0.014 * k, { a: 0.25 + 0.75 * near });
  }
  box3(ctx, V, [-9, 9, -0.02, 0.09, SLAB.far, SLAB.far + 0.05], { front: '#5a3d58', top: '#ffd8a0' });
}
/** The surface is wet: the fence and the evening stand on their heads in it, clearest where we look at it most flatly */
function mirror(ctx, V, t, hz) {
  const F = FENCE, top = V.p(V.x, 0, SLAB.far)[1], low = V.p(V.x, -F.h - 0.12, F.z)[1], wet = 0.95 - 0.75 * clamp((V.pitch - 0.2) / 0.42), sx = V.p(V.x + F.sun * 900, V.y, V.z + 900)[0]; // wet = how much of a mirror it is
  if (low < -10) return;
  ctx.save(); ctx.beginPath(); ctx.rect(-300, top, 2520, 1700); ctx.clip();
  ctx.fillStyle = grad(ctx, 0, top, 0, low + 0.55 * (low - top), rgba('#ffbe8c', 0.54 * wet), [0.3, rgba('#ee9c84', 0.34 * wet)], [0.66, rgba('#8a68a6', 0.22 * wet)], rgba('#76599f', 0)); ctx.fillRect(-300, top, 2520, 1700);
  // the sun lies in the water that stands on the concrete, broken into bars that keep trembling
  for (let i = 0; i < 17; i++) { const v = i / 16, y = lerp(top + 4, low + 0.9 * (low - top), v ** 1.25), w = lerp(150, 26, v) * (0.7 + 0.5 * rn(i + 900)) * (1 + 0.16 * Math.sin(t * 2.3 + i * 1.9)); fill(ctx, ell(sx + 16 * Math.sin(t * 1.3 + i * 2.4) * v + 24 * (rn(i + 940) - 0.5), y, w, lerp(3.4, 7.5, v)), rgba('#ffd9b4', wet * lerp(0.85, 0.06, v))); }
  wash(ctx, sx, top, 420, '#ff9a63', 0.5 * wet, { sy: 1.1 }); // more red than gold: gold on this violet turns green
  const post = grad(ctx, 0, top, 0, low + 6, rgba('#2a1d52', 0.58 * wet), [0.55, rgba('#33245c', 0.34 * wet)], rgba('#3a2a66', 0.02));
  for (const y of [0.26, 0.74]) face(ctx, V, [[-9, -y, F.z], [9, -y, F.z], [9, -y - 0.09, F.z], [-9, -y - 0.09, F.z]], rgba('#2a1d52', 0.3 * wet * (1 - y)));
  for (let i = -26; i <= 27; i++) { const X = i * F.step, h = F.h + 0.03 * Math.sin(i * 2.3), p = V.p(X, 0, F.z)[0]; if (p < -340 || p > 2260) continue; const near = clamp(1 - Math.abs(p - sx) / 330); ctx.save(); ctx.globalAlpha *= 1 - 0.55 * near; fill(ctx, poly([[X - F.w, 0], [X - F.w, -h], [X, -h - 0.12], [X + F.w, -h], [X + F.w, 0]].map(([a, y]) => V.p(a, y, F.z))), post); ctx.restore(); }
  ctx.restore();
}
/** The boards that hold the wet concrete, with their pegs, and the earth behind them: this is a sheet, and it is empty */
const FORM = { l: -2.45, r: 2.75, h: 0.12, b: 0.07 };
function formwork(ctx, V) {
  const { l, r, h, b } = FORM, far = SLAB.far;
  for (const [X, side] of [[l, -1], [r, 1]]) {
    const out = X + side * b;
    face(ctx, V, [[out, 0, V.z - 1], [out + side * 9, 0, V.z - 1], [out + side * 9, 0, far + 0.7], [out, 0, far + 0.7]], [[out, 0, 1], [out + side * 3, 0, far], '#33265a', '#4a3364']);
    for (let i = 0; i < 6; i++) { const z = 0.8 + i * 0.75; box3(ctx, V, side < 0 ? [out - 0.07, out, 0, h + 0.09, z, z + 0.07] : [out, out + 0.07, 0, h + 0.09, z, z + 0.07], { front: '#4a3058', top: '#ffd8a0', left: '#7a4a58', right: '#7a4a58' }); }
    face(ctx, V, [[X, 0, V.z - 1], [X, 0, far], [X, h, far], [X, h, V.z - 1]], side < 0 ? '#3b2752' : [[X, 0, 0], [X, 0, far], '#7d4c5a', '#e79a72']);
    face(ctx, V, [[X, h, V.z - 1], [X, h, far], [out, h, far], [out, h, V.z - 1]], side < 0 ? '#ffdca6' : '#f6c48e');
    face(ctx, V, [[X, 0, V.z - 1], [X, 0, far], [X, -h, far], [X, -h, V.z - 1]], rgba(side < 0 ? '#2a1d52' : '#d88c70', 0.42)); // and its picture in the wet
  }
}
/** Where the steel float went: one swing beside the other, like scales. Never a straight line, or it is a floor of boards */
function swings(ctx, V, smooth) {
  const a = lerp(0.27, 0.12, clamp((V.pitch - 0.2) / 0.4));
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) {
    const X = -2.6 + c * 0.78 + (r % 2 ? 0.39 : 0), Z = 0.72 + r * 0.56, tilt = 0.5 * (rn(r * 13 + c) - 0.5); if (X > smooth) continue;
    for (let k = 0; k < 4; k++) {
      const R = 0.52 - 0.105 * k + 0.02 * rn(r * 7 + c * 3 + k), pts = [];
      for (let j = 0; j <= 14; j++) { const w = tilt + Math.PI * (0.1 + 0.8 * j / 14), x = X + R * Math.cos(w), z = Z + R * 0.82 * Math.sin(w); if (z > SLAB.far - 0.04 || x < FORM.l + 0.03 || x > FORM.r - 0.03 || (z < SLAB.joint + 0.03 && x < SLAB.split + 0.03)) continue; const p = V.p(x, 0, z); if (p[3] > 0.12) pts.push(p); }
      if (pts.length < 4 || pts.every((p) => p[1] < -30 || p[1] > 1110)) continue;
      line(ctx, pts.map((p) => [p[0], p[1] - 1.8]), '#4a3f86', 2.2, { a: a * 0.8 }); line(ctx, pts, '#fff0d4', 1.8, { a });
    }
  }
}
/** The bars of shadow the fence throws over the ground */
function fenceShadow(ctx, V) {
  const F = FENCE, len = 2.4;
  for (let i = -26; i <= 27; i++) {
    const X = i * F.step, at = (w, l) => [X + w - F.sun * l, 0, F.z - l], a = V.p(...at(0, 0)), b = V.p(...at(0, len)); if ((a[0] < -200 && b[0] < -200) || (a[0] > 2100 && b[0] > 2100)) continue;
    face(ctx, V, [at(-F.w, 0), at(F.w, 0), at(F.w * 1.25, len), at(-F.w * 1.25, len)], [at(0, 0), at(0, len), rgba('#2c2264', 0.34), rgba('#2c2264', 0.2), rgba('#2c2264', 0)]);
  }
}
/** The name that has been hard for a long time: units of the surface */
function signature(ctx, V, lit) {
  const M = (x, y) => V.p(-0.8 + x / 1000, 0, 0.2 - y * 1.12 / 1000), D = (x, y) => V.p(-0.8 + x / 1000, 0, 0.055 - y * 1.12 / 1000), b = mixc('#d9b8be', '#fff0c8', step(lit, 10));
  for (const [d, col] of [[3.4, b], [-3, '#15123f'], [0, mixc('#3b3570', '#ffc463', step(lit, 10))]]) {
    typeOn(ctx, (x, y) => M(x + d, y + d * 0.45), 'The Good Takeoff', 0, 0, { size: 128, italic: true, col });
    typeOn(ctx, (x, y) => D(x + d * 0.7, y + d * 0.3), 'DAY ONE', 6, 0, { size: 50, font: 'sans', weight: 600, track: 0.16, col });
    // it stands on the line of a signature
    const W = V.p(-0.8, 0, 0.2)[2] / 1000, S = (x, y) => M(x + d * 0.8, y + d * 0.5); for (const [p, w] of [[[[-142, -66], [-78, 2]], 11], [[[-78, -66], [-142, 2]], 11], [[[-44, 42], [862, 42]], 6]]) ink(ctx, S, p, col, w * W, 1);
  }
}
export const PLATE = { x: 0.2, z: 0.31, w: 0.62, h: 0.19, r: 0.06 };
/** SUBSCRIBE: a plate with round corners pressed into the wet surface; u = how deep, gold = the sun lies in it */
function pressed(ctx, V, u, gold) {
  const { x, z, w, h, r } = PLATE, st = 1.12, at = (dx, dy) => { const out = []; for (const [cx, cy, a0] of [[w - r, r, -Math.PI / 2], [w - r, h - r, 0], [r, h - r, Math.PI / 2], [r, r, Math.PI]]) for (let i = 0; i <= 7; i++) { const a = a0 + i / 7 * Math.PI / 2; out.push(V.p(x + cx + r * Math.cos(a) + dx, 0, z - (cy + r * Math.sin(a)) * st - dy)); } return poly(out); };
  const d = 0.011 * u, g = step(gold, 10), a = V.p(x, 0, z), b = V.p(x + w, 0, z - h);
  ctx.save(); ctx.globalAlpha *= E.sio(clamp(u * 1.8));
  fill(ctx, at(d * 0.9, d * 0.7), '#fff0d0');
  fill(ctx, at(0, 0), '#241d58');
  clipTo(ctx, at(0, 0), () => { fill(ctx, at(d * 1.5, d), grad(ctx, a[0], a[1], b[0], b[1], mixc('#b795b2', '#ffd98e', g), mixc('#5c5394', '#f0a452', g))); clipTo(ctx, at(d * 1.5, d), () => { speck(ctx, b[0], b[1], a[0], a[1], mixc('#2f2a6c', '#a85a3a', g), 0.7); speck(ctx, a[0] - 60, a[1], b[0] - 200, b[1], mixc('#e7c4ba', '#fff6cf', g), 0.6); }); });
  const M = (p, q) => V.p(x + p / 1000, 0, z - q * st / 1000);
  for (const [k, col] of [[2.2, mixc('#fff0d2', '#fff8dc', g)], [-1.8, mixc('#241d58', '#5a2c20', g)], [0, mixc('#4c4284', '#7a3d22', g)]]) typeOn(ctx, (p, q) => M(p + k * u, q + k * 0.5 * u), 'SUBSCRIBE', w * 500 + 3, h * 1000 / 2 + 31, { size: 88, font: 'sans', weight: 600, track: 0.05, align: 'center', col });
  ctx.restore();
}
/** A stick: its tip at (x, y), leaning along the angle a, len long, s = thickness. It grows a little thicker towards the hand */
export function stick(ctx, x, y, a, len, s, o = {}) {
  const at = (d, w) => [x + Math.cos(a) * d - Math.sin(a) * w, y + Math.sin(a) * d + Math.cos(a) * w], g = o.grow ?? 1.25, n = 8, up = [], dn = [];
  for (let i = 0; i <= n; i++) { const v = i / n, w = 6.2 * s * lerp(0.62, g, Math.min(1, v * 1.4)) * (1 + 0.07 * Math.sin(i * 2.4)), bow = 5 * s * Math.sin(v * 3 + 0.4); up.push(at(v * len, -w + bow)); dn.unshift(at(v * len, w + bow)); }
  const sh = blob([...up, ...dn].map((p, i) => [p[0], p[1], i === 0 || i === n || i === n + 1 || i === 2 * n + 1 ? 1 : 0]), 0.6);
  solid(ctx, sh, { fill: '#8c5b45', light: [-0.8, -0.6], lit: '#ffd9a2', litW: 6 * s, shade: '#3c2450', shadeW: 8 * s, rim: '#fff0cc', rimW: 1.2 * s });
  for (const v of [0.22, 0.47, 0.71]) { const [p, q] = [at(v * len, -5 * s), at(v * len + 9 * s, 3 * s)]; if (p[0] < 2100) line(ctx, [p, q], '#4a2c3c', 2 * s, { a: 0.6 }); }
  clipTo(ctx, sh, () => fill(ctx, circ(...at(0, 0), 17 * s), '#a394b6'));
}
/** A steel float for the wet surface; (X, Z) = middle of the blade on the slab, turn = its angle. The hand of the worker holds the bow */
export function float(ctx, V, t, X, Z, turn) {
  const c = Math.cos(turn), n = Math.sin(turn), q = (a, b, y) => V.p(X + a * c - b * n, y, Z + a * n + b * c), side = [[-0.17, -0.055], [0.17, -0.055], [0.17, 0.055], [-0.17, 0.055]];
  fill(ctx, poly([q(-0.16, -0.06, 0), q(0.2, -0.07, 0), q(0.52, 0.02, 0), q(0.5, 0.08, 0), q(0.17, 0.06, 0)]), rgba('#1f1a52', 0.55));
  fill(ctx, poly(side.map(([a, b]) => q(a, b, 0.004))), '#1f2358');
  const top = poly(side.map(([a, b]) => q(a, b, 0.016))), l = q(-0.17, 0, 0.016), r = q(0.17, 0, 0.016);
  fill(ctx, top, grad(ctx, l[0], l[1], r[0], r[1], '#fff1d2', [0.3, '#b7b0d8'], [0.7, '#6f73b8'], '#3f4590'));
  const p0 = q(-0.1, 0, 0.016), p1 = q(-0.085, 0, 0.075), p2 = q(0.085, 0, 0.075), p3 = q(0.1, 0, 0.016), w = 0.014 * p0[2];
  line(ctx, [p0, p1], '#2a2f74', w); line(ctx, [p3, p2], '#2a2f74', w);
  solid(ctx, limb([p1, p2], [w * 1.25, w * 1.25]), { fill: '#a86a45', light: [-0.8, -0.6], lit: '#ffd59a', litW: w, shade: '#4a2a48', shadeW: w });
  return { grip: [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], k: p0[2] };
}

// =====================================================================================================================
// H · THE STREET THAT IS BEING MADE (4.24 to 4.26): one street in four states side by side. Pencil, then flat colour, then light and shade, then grain.
// World in px: the ground is y = 730, the states begin at MADE.b. Everything, the walking figure too, is cut by the same edges.
// =====================================================================================================================
export const MADE = { ground: 730, line: 800, b: [1130, 1570, 2010], note: [2640, 462], start: 732, stop: 2420, foot: 34 };
export const PAPER4 = '#efe3d4', LEAD = '#4c4579';
/** The small figure in the raincoat. phase = step, stride 0…1, up 0 (sits) … 1 (stands), reach 0…1 lifts the front hand. Units px, feet at (0, 0), 320 tall */
export function coatPose({ phase = 0, stride = 1, up = 1, reach = 0 } = {}) {
  const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], bob = -5 * Math.abs(Math.cos(phase)) * stride, S = mix([-16, -128], [6 + 5 * stride, -232 + bob], up), H = mix([-14, -34], [0, -136 + bob], up), C = [S[0] + lerp(7, 9, up), S[1] - 49];
  const leg = (i) => { const p = phase + i * Math.PI, a = 0.5 * Math.sin(p) * stride, b = (0.18 + 0.82 * Math.max(0, Math.sin(p + 1.15))) * stride, k = [H[0] + 68 * Math.sin(a), H[1] + 68 * Math.cos(a)], f = [k[0] + 66 * Math.sin(a - b), k[1] + 66 * Math.cos(a - b)]; return [H, mix([46 - i * 12, -66 + i * 8], k, up), mix([88 - i * 16, -4], f, up)]; };
  const arm = (i) => { const p = phase + i * Math.PI + Math.PI, a = 0.55 * Math.sin(p) * stride + 0.06, r = i ? 0 : reach, s0 = [S[0] + (i ? 4 : -2), S[1] + 16], e = [s0[0] + 46 * Math.sin(a), s0[1] + 46 * Math.cos(a)], h = [e[0] + 42 * Math.sin(a + 0.4), e[1] + 42 * Math.cos(a + 0.4)]; const E1 = mix(mix(i ? [18, -84] : [-52, -82], e, up), [s0[0] + 38, s0[1] - 8], r), H1 = mix(mix(i ? [54, -70] : [-66, -6], h, up), [s0[0] + 72, s0[1] - 46], r); return [s0, E1, H1]; };
  const L0 = leg(0), L1 = leg(1), hc = mix([24, -44], [0 - 7 * Math.sin(phase * 2) * stride, H[1] + 40], up), d = [hc[0] - S[0], hc[1] - S[1]], l = Math.hypot(...d), n = [-d[1] / l, d[0] / l], q = (c, k, v = 0) => [c[0] - n[0] * k + d[0] / l * v, c[1] - n[1] * k + d[1] / l * v];
  return { S, H, C, legs: [L0, L1], arms: [arm(0), arm(1)], coat: [q(S, -20, -4), q(S, 21, -4), q(mix(S, hc, 0.5), 33), q(hc, 49), q(hc, 0, 6), q(hc, -49), q(mix(S, hc, 0.5), -33)] };
}
const hoodOf = (C) => [[C[0] + 14, C[1] - 32], [C[0] - 14, C[1] - 38], [C[0] - 38, C[1] - 14], [C[0] - 37, C[1] + 16], [C[0] - 18, C[1] + 37], [C[0] + 12, C[1] + 36], [C[0] + 26, C[1] + 22]];
const around = (cx, cy, r, a0 = -1.2, n = 22) => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(a0 + i / n * TAU), cy + r * Math.sin(a0 + i / n * TAU)]);
/** The figure as strokes of one line, in the order in which a finger would draw them */
export const coatLines = (p) => [around(p.C[0] + 5, p.C[1] + 1, 24), curveOpen(hoodOf(p.C), 6), curveOpen([...p.coat, p.coat[0]], 6), curveOpen(p.arms[0], 6), curveOpen(p.arms[1], 6), curveOpen(p.legs[0], 6), curveOpen(p.legs[1], 6)];
/** o.style 0 pencil, 1 flat, 2 light, 3 grain */
export function coatFigure(ctx, x, y, k, p, style) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (style === 0) { fill(ctx, poly(curve(p.coat.map((q) => [q[0], q[1], 1]), 0.7, 6)), PAPER4); fill(ctx, blob(hoodOf(p.C), 0.9), PAPER4); for (const l of coatLines(p)) ink(ctx, FLAT, l, LEAD, 4.4); ctx.restore(); return; }
  const lit = style >= 2, col = (f, l, s0) => ({ fill: f, lit: l, shade: s0 }), draw = (shape, c, w = 14) => { if (style === 1) fill(ctx, shape, c.fill); else if (style === 2) { fill(ctx, shape, c.fill); clipTo(ctx, shape, () => { ctx.fillStyle = grad(ctx, -46, 0, 52, 0, rgba(c.shade, 0.95), [0.45, rgba(c.shade, 0.25)], [0.72, rgba(c.lit, 0)], rgba(c.lit, 0.95)); ctx.fillRect(-200, -420, 400, 480); }); } else solid(ctx, shape, { fill: c.fill, light: [0.9, -0.45], lit: c.lit, litW: w * 1.5, shade: c.shade, shadeW: w * 2.2, rim: '#fff3cf', rimW: 2.4, rimA: 0.95 }); };
  const Y = col('#f2ae2e', '#ffe08a', '#a45d2c'), Y2 = col('#dd962a', '#ffd472', '#8a4a30'), N = col('#39479c', '#8ea2ee', '#171b52'), B = col('#232a6a', '#7284d6', '#0d1038'), F = col('#e7a25a', '#ffe0b0', '#9c5434');
  const leg = (l) => { draw(limb(l, [15, 13, 10.5]), N, 9); const f = l[2], a = Math.atan2(f[1] - l[1][1], f[0] - l[1][0]) - Math.PI / 2; draw(blob([[-11, -16], [10, -16], [15, -3], [31, 2], [32, 9], [-11, 9]].map(([a0, b0]) => [f[0] + a0 * Math.cos(a) - b0 * Math.sin(a), f[1] - 4 + a0 * Math.sin(a) + b0 * Math.cos(a)]), 0.6), B, 7); };
  const arm = (l, c) => { draw(circ(l[2][0], l[2][1], 9.5), F, 6); draw(limb([l[0], l[1], [lerp(l[1][0], l[2][0], 0.82), lerp(l[1][1], l[2][1], 0.82)]], [15, 13.5, 11.5]), c, 9); };
  arm(p.arms[1], Y2); leg(p.legs[1]); leg(p.legs[0]);
  draw(circ(p.C[0] + 7, p.C[1] + 1, 27), F, 12);
  draw(poly(curve(p.coat.map((q) => [q[0], q[1], 1]), 0.75, 7)), Y, 20);
  draw(blob([...hoodOf(p.C), [p.C[0] + 6, p.C[1] + 12], [p.C[0] + 2, p.C[1] - 12]], 0.9), Y2, 14);
  arm(p.arms[0], Y);
  if (lit) line(ctx, curveOpen([p.coat[1], [lerp(p.coat[1][0], p.coat[3][0], 0.5) - 5, lerp(p.coat[1][1], p.coat[3][1], 0.5)], p.coat[3]].map((q) => [q[0] - 12, q[1]]), 6), Y.shade, 2.4, { a: 0.5 });
  ctx.restore();
}
const curveOf = (p) => poly(curve(p.map((q) => [q[0], q[1], 1]), 1, 7));
/** One thing of the street in one of the four states. u = how far the pencil has got */
function made(ctx, style, shape, c, o = {}) {
  if (style === 0) {
    const u = o.u ?? 1; if (u <= 0) return;
    if (u > 0.6 && o.solid !== false) fill(ctx, shape, rgba(PAPER4, seg(u, 0.6, 0.8)));
    ctx.save(); ctx.beginPath(); shape(ctx); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = LEAD; ctx.lineWidth = o.w ?? 3.4; if (u < 1) ctx.setLineDash([(o.len ?? 1500) * u, 1e5]); ctx.stroke(); ctx.globalAlpha *= 0.35; ctx.lineWidth = 1.6; ctx.translate(2.5, 3); ctx.stroke(); ctx.restore(); return;
  }
  if (style === 1) { fill(ctx, shape, c[0]); return; }
  const [x0, x1] = o.x ?? [0, 100];
  if (style === 2) { fill(ctx, shape, grad(ctx, x0, 0, x1, 0, c[2], [0.55, c[0]], c[1])); return; }
  solid(ctx, shape, { fill: grad(ctx, x0, 0, x1, 0, c[2], [0.62, c[0]], c[1]), light: [0.95, -0.4], lit: c[1], litW: (x1 - x0) * 0.42, shade: c[2], shadeW: (x1 - x0) * 0.62, rim: '#ffe7b4', rimW: 3, rimA: 0.8 });
}
const WALLS = [['#a47fb6', '#ffc79a', '#4c3f8a'], ['#c08a92', '#ffd9a0', '#5c4284'], ['#8f8fd0', '#ffd0a4', '#3d3c86'], ['#b98796', '#ffd59a', '#4a3a80']];
const ROOF = ['#3f4196', '#a58cd0', '#1d1f5c'], DOOR = ['#2d2b70', '#6a62b4', '#15154a'], CROWN = [['#5a6cc0', '#e8b9b0', '#262f7a'], ['#6f63b4', '#f3b99a', '#2f2a72']], TRUNK = ['#4a3568', '#b77a78', '#231c4c'], POST = ['#262b6c', '#8f86cc', '#10123e'];
/** A house: x = left edge, w wide, h to the eaves, r height of the roof */
function house4(ctx, style, x, w, h, r, k, u) {
  const g = MADE.ground, y = g - h, X = [x, x + w], on = (a) => clamp(u * 1.6 - a);
  if (style >= 2) shade4(ctx, style, x + w * 0.1, w * 0.95, h * 0.8);
  made(ctx, style, rrect(x + w * 0.68, y - r * 0.92, w * 0.11, r * 0.8, 2), DOOR, { u: on(0.5), x: [x + w * 0.68, x + w * 0.79], len: 500 });
  made(ctx, style, poly([[x, g], [x, y], [x + w / 2, y - r], [x + w, y], [x + w, g]]), WALLS[k], { u: on(0), x: X, len: 2 * h + w * 1.6 });
  made(ctx, style, poly([[x - 26, y + 14], [x + w / 2, y - r - 20], [x + w + 26, y + 14], [x + w + 10, y + 30], [x + w / 2, y - r + 14], [x - 10, y + 30]]), ROOF, { u: on(0.25), x: X, len: w * 3 });
  const dx = x + w * 0.16, dw = w * 0.2;
  made(ctx, style, rrect(dx, g - h * 0.52, dw, h * 0.52, 6), DOOR, { u: on(0.5), x: [dx, dx + dw], len: 700 });
  for (const [a, b] of [[0.5, 0.66], [0.74, 0.66]]) { const wx = x + w * a, wy = g - h * b, ww = w * 0.17, wh = h * 0.28; if (style === 3) wash(ctx, wx + ww / 2, wy + wh / 2, ww * 2.2, '#ffa94a', 0.55); made(ctx, style, rrect(wx, wy, ww, wh, 3), style >= 2 ? ['#ffcb6b', '#fff3c4', '#f09a4e'] : ['#ffd27c', '#fff3c4', '#f09a4e'], { u: on(0.6), x: [wx, wx + ww], len: 400 }); const bar = style === 0 ? LEAD : style === 1 ? '#6a4a80' : '#5a3358'; if (style > 0 || on(0.6) >= 1) { line(ctx, [[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], bar, style ? 5 : 2.6); line(ctx, [[wx, wy + wh / 2], [wx + ww, wy + wh / 2]], bar, style ? 5 : 2.6); } }
  made(ctx, style, circ(x + w / 2, y - r * 0.36, r * 0.15), style >= 2 ? ['#ffcb6b', '#fff3c4', '#f09a4e'] : ['#ffd27c', '#fff3c4', '#f09a4e'], { u: on(0.6), x: [x + w / 2 - r * 0.15, x + w / 2 + r * 0.15], len: 300 });
}
function shade4(ctx, style, x, w, len) { const g = MADE.ground; fill(ctx, poly([[x, g + 4], [x + w, g + 4], [x + w - len * 1.3, g + 118], [x - len * 1.3, g + 118]]), grad(ctx, 0, g, 0, g + 120, rgba('#211c58', style === 3 ? 0.62 : 0.45), rgba('#211c58', 0.05))); }
function tree4(ctx, style, x, h, k, u) {
  const g = MADE.ground, r = h * 0.3, on = (a) => clamp(u * 1.6 - a); if (style >= 2) shade4(ctx, style, x - r * 0.7, r * 1.4, h * 0.5);
  made(ctx, style, poly([[x - 11, g], [x - 7, g - h * 0.6], [x + 7, g - h * 0.6], [x + 12, g]]), TRUNK, { u: on(0), x: [x - 11, x + 12], len: 600 });
  const cy = g - h * 0.7; if (style === 0 && u > 0.2) { wire(ctx, circ(x, cy, r * 1.02), '#8d86b8', 1.6, 0.55 * on(0.1)); }
  made(ctx, style, curveOf([[x, cy - r * 1.14], [x + r * 0.78, cy - r * 0.72], [x + r * 1.02, cy + r * 0.1], [x + r * 0.62, cy + r * 0.8], [x - r * 0.1, cy + r * 0.94], [x - r * 0.8, cy + r * 0.72], [x - r * 1.04, cy], [x - r * 0.72, cy - r * 0.78]]), CROWN[k], { u: on(0.3), x: [x - r, x + r], len: r * 7 });
}
function lamp4(ctx, style, x, u) {
  const g = MADE.ground; if (style >= 2) shade4(ctx, style, x - 5, 10, 190);
  if (style === 3) wash(ctx, x + 34, g - 336, 260, '#ffb55c', 0.8);
  made(ctx, style, rrect(x - 5, g - 350, 10, 350, 3), POST, { u: clamp(u * 1.5), x: [x - 5, x + 5], len: 760 });
  made(ctx, style, rrect(x - 5, g - 354, 52, 9, 4), POST, { u: clamp(u * 1.5 - 0.3), x: [x, x + 46], len: 130 });
  made(ctx, style, poly([[x + 22, g - 345], [x + 46, g - 345], [x + 56, g - 318], [x + 12, g - 318]]), style >= 2 ? ['#ffd98c', '#fff7d6', '#ffb255'] : ['#ffd98c', '#fff7d6', '#ffb255'], { u: clamp(u * 1.5 - 0.5), x: [x + 12, x + 56], len: 130 });
}
export const NOTE = { w: 330, h: 214 };
const SLIP = 2.6; // px of the plate per px
const slipPlate = () => plate('4.26 slip', (NOTE.w + 110) * SLIP, (NOTE.h + 100) * SLIP, (x) => {
  x.scale(SLIP, SLIP); x.translate(NOTE.w / 2 + 60, 50);
  const { w, h } = NOTE, sh = poly([[-w / 2, -22], [w / 2, -20], [w / 2 + 2, h - 26], [w / 2 - 34, h - 20], [-w / 2 + 1, h - 21]]);
  K.drop(x, sh, -14, 16, '#1d164a', 0.5);
  fill(x, sh, grad(x, -w / 2, 0, w / 2, 0, '#e9d3bd', [0.5, '#fbeed2'], '#fffaea')); clipTo(x, sh, () => speck(x, -w / 2, h, w * 0.1, 0, '#c2947e', 0.45));
  fill(x, poly([[w / 2 + 2, h - 26], [w / 2 - 34, h - 20], [w / 2 - 22, h - 44]]), '#d9bda6');
  type(x, 'WAITLIST', 0, 78, { size: 74, align: 'center', col: '#221f5c' });
  fill(x, rrect(-104, 98, 208, 2.4, 1), rgba('#221f5c', 0.5));
  type(x, 'PINNED COMMENT', 0, 142, { size: 27, font: 'sans', weight: 600, align: 'center', col: '#4a3f7a', track: 0.09 });
});
/** The slip on the fence. pin 0…1 = the pin goes in, lift = the wind takes hold of it (radians) */
export function noteSlip(ctx, x, y, k, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(-0.035 + (o.lift ?? 0));
  ctx.drawImage(slipPlate(), -NOTE.w / 2 - 60, -50, NOTE.w + 110, NOTE.h + 100);
  const p = o.pin ?? 1; if (p > 0) { const q = (1 - p) * 46; ctx.translate(-NOTE.w / 2 + 40, 2); fill(ctx, ell(-6 + q * 0.3, -2 + q * 0.4, 11, 6, 0.4), rgba('#3a2350', 0.4)); line(ctx, [[0, -4], [7 + q * 0.5, -16 - q]], '#d8dcf6', 3); solid(ctx, circ(9 + q * 0.5, -21 - q, 11), { fill: '#e9a32e', light: [0.7, -0.7], lit: '#fff2bc', litW: 9, shade: '#94561f', shadeW: 10, rim: '#fff8dc', rimW: 1.4 }); }
  ctx.restore();
}
/** The left edge of state 1 (strokes of a broad brush) and of state 2 (the light falls in at an angle). State 3 begins as a scatter of grains, see scatter4 */
function edge4(ctx, i, far, wet = 0) {
  const B = MADE.b[i - 1] + wet; ctx.beginPath();
  if (i === 1) for (let r = 0; r < 46; r++) ctx.roundRect(B + 96 * (rn(r * 3 + 7) - 0.5) + 26 * Math.sin(r * 0.8), -260 + r * 34, far, 35, 16);
  else if (i === 2) { ctx.moveTo(B + 380, -300); ctx.lineTo(B + far, -300); ctx.lineTo(B + far, 1500); ctx.lineTo(B - 260, 1500); ctx.closePath(); }
  else ctx.rect(B + 98, -300, far, 1900);
}
const SCATTER = { x: MADE.b[2] - 170, y: -90, w: 280, h: 1260 };
let STRIP4;
/** Paints the strip in which state 3 breaks up into grains: draw() goes onto its own sheet, the grains are cut out of it */
function scatter4(ctx, draw) {
  STRIP4 ??= canvas(SCATTER.w, SCATTER.h);
  const [im, x] = STRIP4, B = MADE.b[2];
  x.clearRect(0, 0, SCATTER.w, SCATTER.h); x.save(); x.translate(-SCATTER.x, -SCATTER.y); draw(x); x.restore();
  x.save(); x.globalCompositeOperation = 'destination-in';
  x.drawImage(plate('4.24 grains', SCATTER.w, SCATTER.h, (g) => { g.translate(-SCATTER.x, -SCATTER.y); g.fillStyle = '#fff'; g.fillRect(B + 90, -300, 200, 1900); g.beginPath(); for (let j = 0; j < 620; j++) { const v = rn(j * 3 + 11) ** 1.7, r = lerp(12, 2.2, v) * (0.6 + 0.7 * rn(j + 5)), X = B + 94 - 250 * v, y = -260 + 1700 * rn(j * 7 + 3); g.moveTo(X + r, y); g.arc(X, y, r, 0, 7); } g.fill(); }), 0, 0);
  x.restore();
  ctx.drawImage(im, SCATTER.x, SCATTER.y);
}
/** What stands still in one state: 'far' = sky, sun and hills in their own coordinates (they lie further back and slide more slowly), 'near' = pavement, road and everything on it */
function sky4(ctx, style, v0, v1) {
  const g = MADE.ground, sx = 1905, sy = 236, mid = (v0 + v1) / 2;
  ctx.fillStyle = style === 1 ? '#c9bdec' : grad(ctx, 0, -120, 0, g, ['#6d6cd0', '#343a94'][style - 2], [0.55, ['#c79ad0', '#8f65ac'][style - 2]], ['#ffcfa0', '#ffb774'][style - 2]);
  ctx.fillRect(v0, -400, v1 - v0, g + 800);
  if (style === 3) speck(ctx, mid, -300, mid, 430, '#1b1f66', 0.75);
  if (style === 1) fill(ctx, circ(sx, sy, 96), '#fbe6d6'); else { wash(ctx, sx, sy, 640, '#ff9a6a', style === 3 ? 0.6 : 0.42); fill(ctx, circ(sx, sy, 96), '#fff3e2'); }
  if (style === 3) { ctx.save(); ctx.beginPath(); ctx.rect(v0, -400, v1 - v0, 2000); ctx.moveTo(sx + 96, sy); ctx.arc(sx, sy, 96, 0, TAU, true); ctx.clip(); K.stipple(ctx, sx, sy, 560, '#ffc7a0', 0.6, { pow: 1.7, top: 0.6 }); ctx.restore(); }
  for (let i = 0; i < 6; i++) { const x0 = -300 + i * 760; if (x0 + 1050 > v0 && x0 < v1) made(ctx, style, poly([...hillLine(x0, i), [x0 + 1050, g + 2], [x0, g + 2]]), HILL, { x: [x0, x0 + 1050] }); }
}
const HILL = ['#8f8bd0', '#e6a9a4', '#5c58ae'];
const hillLine = (x0, i) => Array.from({ length: 15 }, (_, k) => { const v = k / 14; return [x0 + v * 1050, MADE.ground - (150 + 60 * rn(i + 4)) * Math.sin(Math.PI * v) ** 1.4 - 12 * Math.sin(v * 9 + i)]; });
function clouds4(ctx, style, t, far, v0, v1) {
  for (let i = 0; i < 7; i++) {
    const x = 1180 + i * 330 + far * 1.3 + (t - 600) * 9, y = 150 + 120 * rn(i + 80), w = 90 + 80 * rn(i + 90); if (x + 300 < v0 || x - 200 > v1) continue;
    const c = blob([[x - w, y], [x - w * 0.5, y - 26], [x, y - 44], [x + w * 0.6, y - 24], [x + w * 1.1, y], [x, y + 9]], 1);
    fill(ctx, c, style === 1 ? '#ece2f5' : grad(ctx, x - w, y, x + w, y, rgba('#cfa6d6', 0.8), style === 3 ? '#ffd9ac' : '#ffe6cf'));
  }
}
/** Pavement, road, houses, trees, lamps and fence. u(x) = how far the pencil has got at that place */
function near4(ctx, style, v0, v1, u = () => 1) {
  const g = MADE.ground, seen = (a, b) => b > v0 && a < v1;
  if (style > 0) {
    const G = ['', '#7f78bd', '#7a6fb4', '#5a4f98'][style], R = ['', '#5d58a4', '#524c98', '#2c2a72'][style];
    ctx.fillStyle = style === 1 ? G : grad(ctx, 0, g, 0, g + 130, style === 3 ? '#e39a78' : '#c79ab4', [0.25, G], G); ctx.fillRect(v0, g, v1 - v0, 122); ctx.fillStyle = style === 1 ? R : grad(ctx, 0, g + 120, 0, g + 420, R, '#1b1b58'); ctx.fillRect(v0, g + 120, v1 - v0, 900);
    ctx.fillStyle = ['', '#cfc4ea', '#e9b7a4', '#c98f86'][style]; ctx.fillRect(v0, g + 116, v1 - v0, 5);
    for (let i = 0; i < 40; i++) { const x = 700 + i * 150; if (seen(x - 60, x)) line(ctx, [[x, g + 4], [x - 46, g + 116]], ['', '#6c66ac', '#645aa2', '#3a3480'][style], 3, { a: 0.8 }); }
    if (style === 3) { ctx.save(); ctx.beginPath(); ctx.rect(v0, g, v1 - v0, 900); ctx.clip(); speck(ctx, (v0 + v1) / 2, g + 460, (v0 + v1) / 2, g + 10, '#15164c', 0.7); ctx.restore(); }
  }
  const things = [[820, 180, () => tree4(ctx, style, 902, 330, 0, u(880))], [985, 290, () => house4(ctx, style, 985, 290, 240, 150, 0, u(1000))], [1345, 60, () => lamp4(ctx, style, 1350, u(1340))], [1360, 200, () => tree4(ctx, style, 1446, 300, 1, 1)], [1500, 320, () => house4(ctx, style, 1502, 312, 288, 165, 1, 1)], [1885, 60, () => lamp4(ctx, style, 1886, 1)], [1880, 260, () => tree4(ctx, style, 1994, 400, 0, 1)], [2095, 300, () => house4(ctx, style, 2096, 292, 252, 172, 2, 1)]];
  for (const [x, w, fn] of things) if (seen(x - 260, x + w + 260)) fn();
  if (style === 3) fence4(ctx, v0, v1);
}
// where each state can be seen, near and far, and the close framing of the note (world px); painted at the scale of the picture so that the grain keeps its size
const RANGE4 = { near: [null, [1010, 1980], [1210, 2130], [1820, 3820]], far: [null, [300, 1980], [500, 2130], [1120, 3130]], y: [-90, 1170], close: { near: [1790, 3430, 110, 1000], far: [1090, 2740, 110, 1000], k: 1.75 } };
function streetPlate(ctx, style, layer, close) {
  const [x0, x1, y0, y1] = close ? RANGE4.close[layer] : [...RANGE4[layer][style], ...RANGE4.y], k = close ? RANGE4.close.k : 1;
  const im = plate(`4.24 ${layer} ${style}${close ? ' close' : ''}`, (x1 - x0) * k, (y1 - y0) * k, (x) => { x.scale(k, k); x.translate(-x0, -y0); (layer === 'far' ? sky4 : near4)(x, style, x0 - 40, x1 + 40); });
  ctx.drawImage(im, x0, y0, x1 - x0, y1 - y0);
}
/** draw() only where a broad brush coming from the right has been; wet = how far to the right of its place the edge still is */
export function primed(ctx, wet, draw) {
  ctx.save(); ctx.translate(-13, 10); edge4(ctx, 1, 4200, wet); ctx.fillStyle = rgba('#1d1850', 0.4); ctx.fill(); ctx.restore();
  ctx.save(); edge4(ctx, 1, 4200, wet); ctx.clip(); draw(ctx); ctx.restore();
}
/** The paper before anything is on it */
export function sheet4(ctx, camX, v0, v1) { ctx.fillStyle = gradR(ctx, camX - 160, 470, 1500, [0, '#f7e9d6'], [0.26, '#ecdccc'], [0.52, '#c3adbd'], [0.8, '#8877aa'], [1, '#6c5c98']); ctx.fillRect(v0, -400, v1 - v0, 2000); speckR(ctx, camX - 160, 470, 1350, 380, '#6d5b98', 0.6); }
/** The whole street in one state */
function state4(ctx, style, t, o, view0, view1) {
  const g = MADE.ground, far = (o.camX - 960) * 0.42, seen = (a, b) => b > view0 && a < view1;
  if (style === 0) {
    const u = (x) => clamp((o.head - 40 - x) / 220), line4 = (y, late, w) => made(ctx, 0, (c) => { c.moveTo(MADE.line, y); c.lineTo(MADE.line + 1e4, y); }, null, { solid: false, u: clamp((o.head - late - MADE.line) / 1e4), len: 1e4, w });
    sheet4(ctx, o.camX, view0, view1);
    for (let i = 0; i < 6; i++) { const x0 = -300 + i * 760 + far; if (seen(x0, x0 + 1050)) made(ctx, 0, curveOf0(hillLine(x0, i)), HILL, { u: u(x0 + 210), solid: false, w: 2.4, len: 1365 }); }
    line4(g, 0, 4); line4(g + 120, 130, 3.4); for (let i = 1; i < 40; i++) { const x = 700 + i * 150, v = clamp((o.head - 60 - x) / 90); if (v > 0 && seen(x - 60, x)) line(ctx, [[x, g], [x - 46 * v, g + 120 * v]], LEAD, 2.2, { a: 0.6 }); }
    near4(ctx, 0, view0, view1, u);
  } else {
    const near = style === 3 ? seg(o.z ?? 1, 1.12, 1.36) : 0, both = (layer) => { if (near < 1) streetPlate(ctx, style, layer, false); if (near > 0) { ctx.save(); ctx.globalAlpha *= near; streetPlate(ctx, style, layer, true); ctx.restore(); } };
    ctx.save(); ctx.translate(far, 0); both('far'); ctx.restore();
    clouds4(ctx, style, t, far, view0, view1);
    both('near');
  }
}
/** The figure walks in every state it touches */
function walker4(ctx, style, o) {
  const g = MADE.ground;
  if (style >= 2) fill(ctx, poly([[o.x - 26, g + MADE.foot], [o.x + 26, g + MADE.foot], [o.x - 150, g + 114], [o.x - 216, g + 108]]), rgba('#211c58', style === 3 ? 0.6 : 0.42));
  coatFigure(ctx, o.x, g + MADE.foot, 1, o.pose, style);
}
const curveOf0 = (pts) => (c) => pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
function fence4(ctx, v0, v1) {
  const g = MADE.ground;
  for (const y of [g - 210, g - 78]) solid(ctx, rrect(2452, y, 2400, 22, 3), { fill: '#6b4a72', light: [0.6, -0.8], lit: '#ffcf98', litW: 10, shade: '#33265c', shadeW: 12 });
  for (let i = 0; i < 26; i++) { const x = 2462 + i * 74; if (x > v1 || x < v0 - 80) continue; solid(ctx, poly([[x, g + 6], [x, g - 250], [x + 27, g - 278], [x + 54, g - 250], [x + 54, g + 6]]), { fill: '#80597c', light: [0.95, -0.3], lit: '#ffc999', litW: 20, shade: '#3a2b66', shadeW: 34, rim: '#ffe6bd', rimW: 2.4, rimA: 0.85 }); }
}
/** o: { camX, z, cy: where the camera looks (world px) and how near it is, half: how much of the street is painted to either side of it; x = place of the figure, head = how far the pencil has got, brush = how far to the right of its place the first edge of colour still is, pose } */
export function makingStreet(ctx, t, o) {
  const z = o.z ?? 1, w = (o.half ?? 1030) / z, v0 = o.camX - w, v1 = o.camX + w, B = MADE.b, [x0, x1] = [o.x - 222, o.x + 104];
  ctx.save(); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-o.camX, -(o.cy ?? 540));
  // each state: the zone in which its left edge runs (over the whole height, and at the height of the figure)
  const wet = o.brush ?? 0, edge = [null, [B[0] - 76 + wet, B[0] + 76 + wet, B[0] - 76 + wet, B[0] + 76 + wet], [B[1] - 262, B[1] + 382, B[1] - 44, B[1] + 118], [B[2] - 168, B[2] + 108, B[2] - 168, B[2] + 108]];
  const ground4 = (c, i) => state4(c, i, t, o, Math.max(v0, i ? edge[i][0] : v0), v1);
  const cut = (i, draw) => { ctx.save(); edge4(ctx, i, v1 + 60 - B[i - 1], i === 1 ? wet : 0); ctx.clip(); draw(ctx); ctx.restore(); if (i === 3) scatter4(ctx, (x) => { ground4(x, i); if (x1 > edge[i][2] && x0 < v1) walker4(x, i, o); }); };
  for (let i = 0; i < 4; i++) {
    if (i === 1 && wet > 0) { if (edge[1][0] > v1) break; edge4(ctx, 1, 4000, wet); ctx.clip(); } // the colour comes in from the right like a broad brush; what it has not reached yet is still paper
    if (i > 0 && edge[i][0] > v1) break;
    if (i < 3 && edge[i + 1][1] < v0) continue;
    const walk = x1 > v0 && x0 < v1 && (i === 0 || x1 > edge[i][2]) && (i === 3 || x0 < edge[i + 1][3]);
    const crossing = walk && i > 0 && x0 < edge[i][3];
    if (i > 0 && edge[i][1] > v0) cut(i, (c) => { ground4(c, i); if (crossing) walker4(c, i, o); }); else ground4(ctx, i);
    if (walk && !crossing) walker4(ctx, i, o);
  }
  if (o.over) o.over(ctx);
  ctx.restore();
}

// =====================================================================================================================
// I · THE OFFICE HALL (4.27 to 4.31). Long narrow tables in fives: four side by side and one across them, so that the people are a tally when seen from above.
// Metres; the hall runs away from us along Z.
// =====================================================================================================================
export const HALL = { gx: 4.7, gz: 4.3, bar: 1.15, half: 0.24, gap: 0.82, top: 0.74, you: [1, 2], tray: { x0: -6.2, x1: 5.5, z0: 8.4, z1: 16.9, thick: 1.12, i: [0, 1], j: [2, 3] } };
export const groupAt = (i, j) => [(i - 0.5) * HALL.gx, j * HALL.gz + 2];
const CLOTHES = [['#4448a2', '#8f97ea', '#1c1f60'], ['#754c8c', '#c38fc4', '#33215a'], ['#4d6296', '#94b0da', '#1f2c5c'], ['#5a4aa0', '#a394e4', '#261f60'], ['#84587a', '#d29aa8', '#3e2650']], HAIRS = ['#15154a', '#2a1c46', '#3a2a4e', '#1a2456'];
/** The same camera, but the whole floor is tipped round its left edge by the angle a (right side up) */
export function tipped(V, a, x0 = HALL.tray.x0, y0 = 0) {
  const c = Math.cos(a), n = Math.sin(a), R = ([X, Y, Z]) => [x0 + (X - x0) * c - (Y - y0) * n, y0 + (X - x0) * n + (Y - y0) * c, Z];
  return { ...V, tip: a, p: (X, Y, Z) => V.p(...R([X, Y, Z])), cut: (q) => V.cut(q.map(R)) };
}
/** The same camera, but everything lies y metres higher (lower when negative) */
export const shifted = (V, y) => ({ ...V, p: (X, Y, Z) => V.p(X, Y + y, Z), cut: (q) => V.cut(q.map(([X, Y, Z]) => [X, Y + y, Z])) });
/** Someone at a table, simple enough to be right from every side. (X, Z) = the chair, turn = which way they look (0 = away from us) */
function worker(ctx, V, X, Z, turn, c, light, o = {}) {
  const k = V.p(X, 1, Z)[2], [cn, sn] = [Math.cos(turn), Math.sin(turn)], at = (a, y, b) => V.p(X + a * cn + b * sn, y, Z - a * sn + b * cn), up = o.up ?? 0;
  if (k < 9) return;
  const L = light, dk = (col) => mixc('#0b0d36', col, 0.16 + 0.84 * L), F = o.you ? ['#f2ab2c', '#ffe08a', '#9c5a2c'] : c, top = clamp(Math.sin(V.pitch));
  const hip = at(0, 0.46 + 0.36 * up, 0.02), neck = at(0, 1.02 + 0.42 * up, 0.04), head = at(0.0, 1.27 + 0.44 * up, 0.07), hair = o.you ? '#1d1a4e' : HAIRS[Math.abs(Math.round(X * 7 + Z * 3)) % 4];
  if (k < 25) { // far away: a body, shoulders, a head
    const w = V.p(X, 1, Z)[0]; if (w < -40 || w > 1960) return;
    line(ctx, [hip, neck], dk(F[0]), 0.385 * k); line(ctx, [at(-0.24, 0.98, 0.1), at(0.24, 0.98, 0.1)], dk(F[0]), 0.23 * k); fill(ctx, circ(head[0], head[1], 0.128 * k), dk(hair)); return;
  }
  const hands = [at(-0.2, 0.79, 0.5), at(0.2, 0.79, 0.5)], sh = [at(-0.2, 0.98 + 0.42 * up, 0.05), at(0.2, 0.98 + 0.42 * up, 0.05)];
  if (up < 0.5 && k > 16) { const seat = at(0, 0.45, -0.08), back = at(0, 0.86, -0.22); line(ctx, [seat, back], dk('#2a2c74'), 0.34 * k * (1 - 0.35 * top)); }
  if (up > 0.02) { for (const e of [-0.1, 0.1]) line(ctx, [at(e, 0.02, 0), at(e, 0.8, 0)], dk('#262c70'), 0.14 * k); }
  const body = limb([hip, neck], [0.2 * k, 0.185 * k]), shoulders = limb([sh[0], sh[1]], [0.105 * k, 0.105 * k]);
  for (const i of [0, 1]) if (!(o.raise && i === 1)) line(ctx, [sh[i], at(i ? 0.31 : -0.31, 0.86, 0.24), hands[i]], dk(F[0]), 0.115 * k);
  fill(ctx, body, dk(F[0])); fill(ctx, shoulders, dk(F[0]));
  if (k > 40) { // the grains keep their colours and only get weaker in the dark: a new colour would be new grain on every frame
    clipTo(ctx, body, () => speck(ctx, hip[0] - 0.24 * k, hip[1], hip[0] + 0.05 * k, neck[1], o.you ? F[2] : '#1f1b56', 0.9 * L)); clipTo(ctx, shoulders, () => speck(ctx, neck[0] + 0.28 * k, neck[1] - 0.2 * k, neck[0] - 0.05 * k, neck[1] + 0.1 * k, F[1], 0.9 * L));
    for (const h of hands) if (!(o.raise && h === hands[1])) fill(ctx, circ(h[0], h[1], 0.05 * k), dk(o.you ? '#e7a25a' : '#9a7a94'));
  }
  if (o.raise > 0) { const u = o.raise, s0 = sh[1], e = [lerp(at(0.31, 0.86, 0.24)[0], s0[0] + 0.05 * k, u), lerp(at(0.31, 0.86, 0.24)[1], s0[1] - 0.3 * k, u)], h = [lerp(hands[1][0], s0[0] + 0.07 * k, u), lerp(hands[1][1], s0[1] - 0.64 * k, u)]; fill(ctx, circ(h[0], h[1], 0.066 * k), '#e7a25a'); line(ctx, [s0, e, [lerp(e[0], h[0], 0.86), lerp(e[1], h[1], 0.86)]], F[0], 0.13 * k); }
  const r = 0.128 * k; fill(ctx, circ(head[0], head[1], r), dk(hair));
  if (k > 40) clipTo(ctx, circ(head[0], head[1], r), () => speck(ctx, head[0] + r, head[1] - r, head[0] - r * 0.3, head[1] + r * 0.3, o.you ? '#8f7ac0' : '#7480cc', 0.8 * L));
  if (L > 0.15 && k > 24) { ctx.save(); ctx.globalAlpha *= 0.75 * L; line(ctx, curveOpen([[head[0] - r * 0.5, head[1] - r * 0.84], [head[0] + r * 0.25, head[1] - r * 0.95], [head[0] + r * 0.88, head[1] - r * 0.36]], 5), o.rim ?? '#ffe3b0', Math.max(1.2, 0.022 * k)); ctx.restore(); }
}
/** above = 0: seen along the floor, on legs; 1: seen from above, with a shadow. Left out, the camera decides, and one goes over into the other */
function plankTable(ctx, V, X, Z, turn, len, half, y, light, t, slide = 0, shadow = true, above = null) {
  const c = Math.cos(turn), n = Math.sin(turn), L = light, at = (a, b, h) => [X + a * c + b * n - slide, h, Z - a * n + b * c], dk = (col) => mixc('#0c0e3a', col, 0.2 + 0.8 * L), th = 0.05;
  const T = [at(-half, -len, y), at(half, -len, y), at(half, len, y), at(-half, len, y)], k = V.p(...at(0, -len, y))[2]; if (k < 6) return;
  const down = above ?? (V.tip ? 1 : seg(V.pitch, 0.28, 0.72));
  if (k < 25 && down <= 0) { face(ctx, V, T, dk('#dca07a')); return; }
  if (down > 0 && shadow) face(ctx, V, T.map(([p, , q]) => [p + 0.16, 0.004, q - 0.1]), rgba('#070a2c', 0.55 * down));
  if (down < 1 && k > 14) for (const [a, b] of [[-half + 0.04, -len + 0.08], [half - 0.04, -len + 0.08]]) line(ctx, [V.p(...at(a, b, 0)), V.p(...at(a, b, y))], dk('#2b2c72'), 0.045 * k, { a: 1 - down });
  face(ctx, V, [at(-half, -len, y - th), at(half, -len, y - th), at(half, -len, y), at(-half, -len, y)], dk('#a4665c'));
  face(ctx, V, T, k > 30 ? [at(0, -len, y), at(0, len, y), dk('#f0b27c'), dk('#c98a72')] : dk('#dca07a'), k > 60 ? [[at(0, len, y), at(0, -len * 0.4, y), '#7a4a62', 0.6 * L]] : []);
}
/** One group of five: four tables side by side and one across them. o as in officeHall */
export function fiveOf(ctx, V, t, i, j, o = {}) {
  const [gx, gz] = groupAt(i, j); if (gz + 2.4 < V.z + 0.5 && V.pitch < 0.5) return;
  const me = V.p(gx, 0.7, gz); const wide = o.wide ?? 60; if (me[3] < 0.4 || me[0] < -wide - 2.9 * me[2] || me[0] > 1920 + wide + 2.9 * me[2] || (V.pitch > 0.9 && (me[1] < -wide - 2.6 * me[2] || me[1] > 1080 + wide + 2.6 * me[2]))) return;
  const l0 = clamp(o.light?.(gx, gz) ?? 0.6), lit = lerp(l0, clamp(l0 + 0.5), o.blaze?.(i, j) ?? 0), you = i === HALL.you[0] && j === HALL.you[1], seed = (i + 9) * 31 + j * 17, sl = o.slide?.(seed) ?? 0, DX = 1.92, DZ = 0.92, ta = Math.atan2(DX, DZ), dl = Math.hypot(DX, DZ);
  for (let k = 0; k < 4; k++) plankTable(ctx, V, gx + (k - 1.5) * HALL.gap, gz, 0, HALL.bar, HALL.half, HALL.top, lit, t, sl, !o.noShade, o.above);
  if (o.noShade && me[2] > 12 && V.pitch > 0.5) { // the floor has its shadows already; on the four tables the one across them still throws its own
    const c = Math.cos(ta), n = Math.sin(ta), cast = [[-0.2, -dl], [0.2, -dl], [0.2, dl], [-0.2, dl]].map(([a, b]) => [gx + 0.02 + a * c + b * n - sl * 1.1 + 0.16, 0.004, gz + 0.05 - a * n + b * c - 0.1]);
    ctx.save(); ctx.beginPath(); for (let k = 0; k < 4; k++) { const X = gx + (k - 1.5) * HALL.gap - sl; poly([[X - HALL.half, gz - HALL.bar], [X + HALL.half, gz - HALL.bar], [X + HALL.half, gz + HALL.bar], [X - HALL.half, gz + HALL.bar]].map(([x, z]) => V.p(x, HALL.top, z)))(ctx); } ctx.clip();
    face(ctx, V, cast, rgba('#070a2c', 0.55)); ctx.restore();
  }
  if (me[2] > 12) plankTable(ctx, V, gx + 0.02, gz + 0.05, ta, dl, 0.2, HALL.top + 0.07, clamp(lit * 1.15), t, sl * 1.1, !o.noShade, o.above);
  for (let k = 0; k < 4; k++) worker(ctx, V, gx + (k - 1.5) * HALL.gap - sl * (0.72 + 0.56 * rn(seed + k * 7)), gz - HALL.bar - 0.36, 0, CLOTHES[(seed + k * 3) % 5], lit, { rim: o.rim });
  if (me[2] > 12) worker(ctx, V, gx - DX - 0.32 - sl * (you ? 0.7 : 1), gz - DZ - 0.12, ta, CLOTHES[(seed + 2) % 5], you ? Math.max(lit, 0.8) : lit, { you, rim: o.rim, up: you ? o.stand ?? 0 : 0, raise: you ? o.raise ?? 0 : 0 });
}
/** Rows far away: painted once as REF sees them, from then on only moved and scaled with the camera. bands = [[first row, last row], …], o as in officeHall, a = how clearly they are seen */
export function farRows(ctx, V, REF, bands, t, o) {
  for (const [j0, j1] of bands) {
    const Z = groupAt(0, j0)[1], [a, b, A, B] = [REF.p(-5, 0.5, Z), REF.p(5, 0.5, Z), V.p(-5, 0.5, Z), V.p(5, 0.5, Z)], s = (B[0] - A[0]) / (b[0] - a[0]);
    const im = plate(`4.27 rows ${j0}`, 2520, 340, (x) => { x.translate(300, -240); for (let j = j1; j >= j0; j--) for (let i = -5; i <= 6; i++) fiveOf(x, REF, t, i, j, o); });
    ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(A[0], A[1]); ctx.scale(s, s); ctx.translate(-a[0], -a[1]); ctx.drawImage(im, -300, 240); ctx.restore();
  }
}
const POOL = 800;
const poolPlate = () => plate('4.28 pool', 2 * POOL, 2 * POOL, (x) => {
  x.translate(POOL, POOL); x.fillStyle = gradR(x, 0, 0, POOL, [0, '#c98a70'], [0.45, rgba('#a56a72', 0.8)], [0.8, rgba('#5f4684', 0.55)], [1, rgba('#3a3278', 0)]); x.fillRect(-POOL, -POOL, 2 * POOL, 2 * POOL);
  speckR(x, 0, 0, POOL * 0.15, POOL * 0.95, '#ffcf9a', 0.4);
});
/** The floor with the light of the lamp on it. o as in officeHall */
function hallFloor(ctx, V, o) {
  const T = HALL.tray, box = o.only ? [T.x0, T.x1, T.z0, T.z1] : [-26, 26, V.z - 30, 70];
  face(ctx, V, [[box[0], 0, box[2]], [box[1], 0, box[2]], [box[1], 0, box[3]], [box[0], 0, box[3]]], o.floor ?? '#191c5a', [], () => {
    if (!o.pool || o.pool[3] < 0.01) return;
    const c = V.p(o.pool[0], 0, o.pool[1]), e = V.p(o.pool[0] + o.pool[2], 0, o.pool[1]), r = Math.abs(e[0] - c[0]), sy = Math.max(0.03, Math.sin(clamp(V.pitch, 0.02, 1.57)));
    ctx.save(); ctx.globalAlpha *= o.pool[3]; ctx.translate(c[0], c[1]); ctx.scale(r / POOL, sy * r / POOL); ctx.drawImage(poolPlate(), -POOL, -POOL); ctx.restore();
  });
  const joints = seg(V.pitch, 0.3, 0.8);
  if (joints > 0) for (let n = -12; n <= 16; n++) { const a = V.p(n * 2.35, 0, box[2]), b = V.p(n * 2.35, 0, Math.min(box[3], V.z + 26)); if (a[3] > 0.1 && b[3] > 0.1 && Math.abs(a[0] - 960) < 1700) line(ctx, [a, b], '#12154a', 2, { a: 0.5 * joints }); }
}
/**
 * o: { light(X, Z) 0…1 on each table, pool: [X, Z, R, strength] the lamp light on the floor, slide(seed) metres everything has slipped to the left, only: draw just the tray, raise 0…1 your arm, stand 0…1,
 *      above 0…1: tables on legs (0) or with shadows (1), left out: as the camera looks, without: leave the tray out, rimOn 0…1 the light on its front edge, noShade: no shadows on the floor, wide: how far beyond the frame groups are painted, i: [first, last] columns, j: [first, last] rows, blaze(i, j) 0…1 a group is being counted, part: 'floor' or 'people' alone, floor: colour, text(ctx, V) lettering on the floor, front(ctx, V) things in front of the first row }
 */
export function officeHall(ctx, V, t, o = {}) {
  const T = HALL.tray, tray = o.only, [i0, i1] = o.i ?? [-4, 5], [j0, j1] = o.j ?? [0, 14];
  if (o.part !== 'people') hallFloor(ctx, V, o);
  if (o.text) o.text(ctx, V);
  if (o.part === 'floor') return;
  for (let j = j1; j >= j0; j--) for (let i = i0; i <= i1; i++) if (!(o.without && i >= T.i[0] && i <= T.i[1] && j >= T.j[0] && j <= T.j[1])) fiveOf(ctx, V, t, i, j, o);
  if (o.front) o.front(ctx, V);
  if (tray) {
    const th = T.thick, L0 = V.p(T.x0, 0, T.z0), R0 = V.p(T.x1, 0, T.z0);
    face(ctx, V, [[T.x0, -th, T.z0], [T.x1, -th, T.z0], [T.x1, 0, T.z0], [T.x0, 0, T.z0]], [[T.x0, 0, T.z0], [T.x1, 0, T.z0], '#6d4f86', '#c58674', '#b87a78', '#5b4584'], [[[0.4, -th, T.z0], [0.4, 0.1, T.z0], '#251f5a', 0.8]]);
    line(ctx, [L0, R0], '#ffe2b4', 5, { a: 0.95 * (o.rimOn ?? 1) });
  }
}
/** Lamp and cone of light that hang still while the floor tips: x, y = the lower rim of the shade, w = its width, foot = [x, y, half width] of the light on the floor */
export function hangingLamp(ctx, x, y, w, foot, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const [fx, fy, fr] = foot, cone = poly([[x - w * 0.46, y], [x + w * 0.46, y], [fx + fr, fy], [fx - fr, fy]]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; clipTo(ctx, cone, () => { ctx.fillStyle = grad(ctx, 0, y, 0, fy, rgba('#ffb878', 0.5), [0.5, rgba('#d9807a', 0.22)], rgba('#8a5aa0', 0.1)); ctx.fillRect(fx - fr, y, 2 * fr, fy - y); }); ctx.restore();
  // the grain of the light is painted once and grows with the lamp: worked out anew in every picture it takes longer than all the rest
  const k = (fy - y) * 1.1 / 860; clipTo(ctx, cone, () => { ctx.drawImage(plate('4.30 cone', 1740, 880, (c) => { c.translate(870, 6); speckR(c, 0, 0, 30, 860, '#ffd9a6', 0.42); }), x - 870 * k, y - 6 * k, 1740 * k, 880 * k); });
  line(ctx, [[x, -400], [x, y - w * 0.36]], '#0a0b30', 9);
  const shade = blob([[x - w * 0.12, y - w * 0.4, 1], [x + w * 0.12, y - w * 0.4, 1], [x + w * 0.2, y - w * 0.26], [x + w * 0.5, y, 1], [x - w * 0.5, y, 1], [x - w * 0.2, y - w * 0.26]]);
  fill(ctx, shade, '#262a72'); clipTo(ctx, shade, () => speck(ctx, x + w * 0.5, y, x - w * 0.2, y - w * 0.3, '#0c0d38', 0.9));
  fill(ctx, ell(x, y, w * 0.5, w * 0.07), '#ffe6b8'); fill(ctx, ell(x, y + 1, w * 0.36, w * 0.045), '#fffaf0'); wash(ctx, x, y + 6, w * 1.1, '#ffbe78', 0.55);
  ctx.restore();
}
/** A hand as large as the building, from the side: one finger on the slab, the thumb and the others under it. (x, y) = the middle of the slab's right end, a = how the slab is tipped, thick = its height on the screen, open = 0…1 how far the hand has not closed yet */
const GIANT = { S: 3.0, skin: { ...K.SKIN.dusk, fill: '#8f6a86', lit: '#ffcf9c', shade: '#3a2862', dark: '#1d1742', line: '#4a3260', nail: '#dcb0a8', nailLit: '#ffeedd', rim: '#ffe3b0' } };
export function liftHand(ctx, x, y, a, thick, open = 0) {
  const s = thick / 52, close = -1.0, o = { m: GIANT.skin, sl: K.SLEEVE.night, light: [-0.75, -0.7], sleeveLen: 620, rimA: 0.7 }, at = [x - (88 * Math.cos(a) + 63 * Math.sin(a)) * s, y - (88 * Math.sin(a) - 63 * Math.cos(a)) * s];
  if (open > 0.002) K.hand(ctx, 'pinch', at[0], at[1], s, 0, { ...o, r: a, close: close - 1.1 * open }); else stillHand(ctx, '4.30 giant', 'pinch', at[0], at[1], s, GIANT.S, { ...o, r: a, lit: 0, close });
}
/**
 * A waste-paper basket as large as a house, of wire. (x, y) = the middle of its opening, r = half the width of the opening.
 * part 'back' = its inside with the paper that is in it already, 'front' = the mesh towards us and the rim, dark against the light that falls in. full 0…1 how high the paper stands
 */
const BIN = { R: 420, W: 1000, H: 1000, x: 500, y: 130, ry: 0.215, low: 0.76, deep: 1.95 };
const binAt = (a, v) => { const k = lerp(1, BIN.low, v); return [BIN.x + BIN.R * k * Math.cos(a), BIN.y + BIN.R * (BIN.ry * k * Math.sin(a) + BIN.deep * v)]; }; // a = round the rim (0 = right, a quarter turn = towards us), v = 0 at the rim … 1 at the bottom
const arcOf = (a0, a1, v, n = 28) => Array.from({ length: n + 1 }, (_, i) => binAt(lerp(a0, a1, i / n), v));
const crumpled = (x, X, Y, q, i) => { // a ball of paper: a many-cornered outline with folds
  const n = 9, out = Array.from({ length: n }, (_, k) => { const a = k / n * TAU + i, d = q * (0.82 + 0.3 * rn(i * 17 + k * 5)); return [X + d * Math.cos(a), Y + d * Math.sin(a) * 0.92]; }), sh = poly(out);
  fill(x, sh, '#e7c9bb'); clipTo(x, sh, () => { speck(x, X - q, Y - q, X + q * 0.3, Y + q * 0.4, '#fff4da', 0.95); speck(x, X + q, Y + q, X - q * 0.1, Y, '#7a5f96', 0.9); for (let k = 0; k < 4; k++) { const a = rn(i * 5 + k) * TAU, b = a + 1.6 + rn(i + k * 3); line(x, [[X + q * Math.cos(a), Y + q * Math.sin(a)], [X + q * 0.25 * Math.cos(a + 2), Y + q * 0.25 * Math.sin(a + 2)], [X + q * Math.cos(b), Y + q * Math.sin(b)]], '#a487a6', 0.05 * q, { a: 0.7 }); } });
};
export function wasteBasket(ctx, x, y, r, part) {
  const { R, W, H } = BIN, k = r / R, im = plate(`4.30 bin ${part}`, W * 1.3, H * 1.3, (g) => {
    g.scale(1.3, 1.3); const rim = ell(BIN.x, BIN.y, R, R * BIN.ry);
    if (part === 'back') {
      fill(g, rim, grad(g, BIN.x - R, 0, BIN.x + R, 0, '#c08478', [0.35, '#7d5a86'], '#2a2563'));
      clipTo(g, rim, () => { speck(g, BIN.x - R, BIN.y - 40, BIN.x + 20, BIN.y + 60, '#ffd9a4', 0.8); for (let i = 0; i < 26; i++) { const p = binAt(Math.PI + i / 25 * Math.PI, 0), q = binAt(Math.PI + i / 25 * Math.PI, 0.2); line(g, [p, q], '#2a2360', 3, { a: 0.55 }); } });
      const body = poly([...arcOf(Math.PI, TAU, 0), ...arcOf(0, Math.PI, 1)]); clipTo(g, body, () => { [...Array(26)].map((_, i) => [lerp(-0.86, 0.86, rn(i * 3 + 2)), rn(i * 7 + 1), i]).sort((a, b) => a[1] - b[1]).forEach(([u, v, i]) => crumpled(g, BIN.x + u * R * 0.92, BIN.y + R * (0.1 + 0.34 * v), R * (0.13 + 0.05 * rn(i)), i + 1)); });
      line(g, arcOf(Math.PI, TAU, 0), '#1a1a52', 20); line(g, arcOf(Math.PI, TAU, 0).map(([a, b]) => [a, b - 6]), '#ffd6a2', 5, { a: 0.9 });
      return;
    }
    const wall = poly([...arcOf(0, Math.PI, 0), ...arcOf(Math.PI, 0, 1)]);
    fill(g, wall, grad(g, BIN.x - R, 0, BIN.x + R, 0, rgba('#2b2a72', 0.74), [0.3, rgba('#141545', 0.8)], [0.75, rgba('#0e0f3a', 0.86)], rgba('#25276c', 0.78)));
    clipTo(g, wall, () => { for (const turn of [-1, 1]) for (let i = -8; i <= 34; i++) { const a0 = i / 26 * Math.PI, pts = arcOf(0, 1, 0, 14).map((_, j) => binAt(a0 + turn * 0.62 * j / 14, j / 14)); const m = a0 + turn * 0.3; line(g, pts, mixc('#5a5cc0', '#ffc998', clamp(Math.abs(Math.cos(m)) ** 3 * 0.8)), 4.6, { a: 0.62 }); } });
    line(g, arcOf(0, Math.PI, 0), '#15164a', 34); line(g, arcOf(0, Math.PI, 0).map(([a, b]) => [a, b - 9]), '#54509e', 13); line(g, arcOf(0, Math.PI, 0).map(([a, b]) => [a, b - 15]), '#ffe0b0', 5, { a: 0.95 });
  });
  ctx.drawImage(im, x - BIN.x * k, y - BIN.y * k, W * k, H * k);
}
/** An empty office chair from the side, it faces to the right. (x, y) = the floor under it, k = pixels per metre, a = how it is tipped, flat = 0…1 seen from the side … from above, dark = 0…1 away from the light */
export function officeChair(ctx, x, y, k, a, flat = 0, dark = 0) {
  const c = (h) => mixc(h, '#2a2c78', 0.8 * dark), part = (q, f, w = 0.05) => solid(ctx, q, { fill: c(f), light: [0.6, -0.8], lit: c('#fff0d2'), litW: w * k, litA: 0.95 * (1 - dark), shade: c('#5a4c98'), shadeW: w * 1.5 * k });
  const cs = Math.cos(a), sn = Math.sin(a), f = Math.max(0.04, 1 - flat), M = (p) => p.map(([X, Y, z]) => [x + (X * cs - Y * sn) * k, y + (X * sn + Y * cs) * k * f, z]), dot = (X, Y, r) => { const [p] = M([[X, Y]]); fill(ctx, ell(p[0], p[1], r * k, r * k * f), c('#2b2868')); };
  line(ctx, M([[-0.27, -0.62], [-0.2, -0.5], [-0.05, -0.47]]), c('#6a5ca8'), 0.055 * k);
  part(poly(M([[-0.035, -0.46], [0.035, -0.46], [0.04, -0.1], [-0.04, -0.1]])), '#8d80cc', 0.02);
  part(blob(M([[-0.29, -0.075], [-0.06, -0.15], [0.06, -0.15], [0.29, -0.075], [0.2, -0.055], [0, -0.085], [-0.2, -0.055]])), '#8d80cc', 0.025); for (const [X, r] of [[-0.26, 0.042], [0.26, 0.042], [0.05, 0.036]]) dot(X, -r, r);
  part(blob(M([[-0.27, -0.6], [-0.37, -0.98], [-0.35, -1.1], [-0.28, -1.12], [-0.23, -1.0], [-0.18, -0.64], [-0.21, -0.57]])), '#d3c6ee');
  part(blob(M([[-0.27, -0.5], [-0.24, -0.555], [0, -0.57], [0.24, -0.555], [0.29, -0.5], [0.24, -0.45], [0, -0.44], [-0.22, -0.45]])), '#e2d3ee');
  line(ctx, M([[0.05, -0.55], [0.04, -0.75]]), c('#6a5ca8'), 0.035 * k); line(ctx, M([[-0.24, -0.77], [0.13, -0.76]]), c('#efe0ea'), 0.05 * k);
}
/** A sheet in the air: middle, size in metres, turn / tip / roll. lines of writing on it when it is near */
export function flyingSheet(ctx, V, X, Y, Z, size, turn, tip, roll, c, o = {}) {
  const [cy, sy, cx, sx, cr, sr] = [Math.cos(turn), Math.sin(turn), Math.cos(tip), Math.sin(tip), Math.cos(roll), Math.sin(roll)], w = size * 0.5, h = size * 0.68;
  const at = (a, b) => { const p = a * cr - b * sr, q = a * sr + b * cr; return V.p(X + p * cy + q * sx * sy, Y + q * cx, Z - p * sy + q * sx * cy); }, q4 = [at(-w, h), at(w, h), at(w, -h), at(-w, -h)];
  if (q4.some((p) => p[3] < 0.1)) return;
  fill(ctx, poly(q4), c); const k = q4[0][2] * size;
  if (k > (o.from ?? 70)) { const a = q4[3], b = q4[1]; clipTo(ctx, poly(q4), () => speck(ctx, a[0], a[1], lerp(a[0], b[0], 0.6), lerp(a[1], b[1], 0.6), o.shade ?? '#8f8fc8', 0.55)); for (let i = 0; i < 6; i++) { const v = lerp(0.66, -0.6, i / 5) * h; line(ctx, [at(-w * 0.72, v), at(w * (i === 5 ? 0 : 0.72), v)], '#7a78b4', Math.max(1.2, 0.03 * k), { a: 0.6 }); } }
}

// =====================================================================================================================
// J · THE EXPERIMENT (4.32 to 4.36): a bay seen from above, a boat with the machine on board, a lagoon. Map units; 35 units are one metre.
// =====================================================================================================================
/** A view from straight above (or slightly tipped) with the same p / cut as a real one: x to the right, y up out of the water, z away from us */
export const flatView = (x, y, s, turn = 0, lean = 0.3) => { const c = Math.cos(turn) * s, n = Math.sin(turn) * s, p = (X, Y, Z) => [x + X * c - Z * n, y - X * n - Z * c - Y * s * lean, s, 1]; return { x: 0, y: 99, z: -99, pitch: 1.5, p, cut: (q) => q.map((a) => p(...a)) }; };
const HULL = [[1.95, 0, 0.86], [1.62, 0.3, 0.8], [1.02, 0.58, 0.72], [0.2, 0.72, 0.66], [-0.9, 0.72, 0.62], [-1.62, 0.6, 0.62]];
const RING_OF = [...HULL, ...HULL.slice(1).reverse().map(([a, b, h]) => [a, -b, h])];
/**
 * The boat. (X, Z) = its place on the water, a = heading (0 = to the right, turning left), s = scale (1 = 3.6 m long)
 * o: { hull, lit, shade, stripe, deck, machine 0…1 cyan disc on board, light: [X, Y, Z] a lamp in space or a direction in the picture, dark 0…1, roll, pitch, y }
 */
export function boat(ctx, V, X, Z, a, s = 1, t = 0, o = {}) {
  const c = Math.cos(a), n = Math.sin(a), roll = o.roll ?? 0, pit = o.pitch ?? 0, y0 = o.y ?? 0, at = (f, y, r) => { const y1 = y * Math.cos(roll) - r * Math.sin(roll) + f * Math.sin(pit), r1 = r * Math.cos(roll) + y * Math.sin(roll), f1 = f * Math.cos(pit); return [X + (f1 * c + r1 * n) * s, y0 + y1 * s, Z + (f1 * n - r1 * c) * s]; };
  const dk = (col, d = o.dark) => (d ? mixc(col, o.night ?? '#090b30', step(d, 80)) : col), C = { hull: '#fff0d8', shade: '#8a72a8', stripe: '#e8895e', deck: '#d9a07a', well: '#2a2a68', ...o }, k = V.p(X, 0.4 * s, Z)[2] * s, low = RING_OF.map(([f, r]) => [f > 1.5 ? f - 0.42 : f * 0.94, r * 0.66]), sides = [];
  RING_OF.forEach((p, i) => { const j = (i + 1) % RING_OF.length, q = RING_OF[j], m = at((p[0] + q[0]) / 2, 0.4, (p[1] + q[1]) / 2), corners = [at(p[0], p[2], p[1]), at(q[0], q[2], q[1]), at(low[j][0], -0.06, low[j][1]), at(low[i][0], -0.06, low[i][1])]; const nx = (q[1] - p[1]), nz = -(q[0] - p[0]), d = Math.hypot(nx, nz) || 1, face2 = [(nx * c + nz * n) / d, (nx * n - nz * c) / d]; sides.push([V.depth ? V.depth(...m) : 0, corners, face2, p, q, i]); });
  sides.sort((p, q) => q[0] - p[0]);
  const L = o.light ?? [-0.6, 0.8];
  for (const [, q, nrm] of sides) {
    const lit = L.length === 3 ? clamp(0.5 + 0.6 * ((L[0] - X) * nrm[0] + (L[2] - Z) * nrm[1]) / (Math.hypot(L[0] - X, L[2] - Z) || 1)) : clamp(0.5 + 0.55 * (nrm[0] * L[0] + nrm[1] * L[1]));
    face(ctx, V, q, dk(mixc(C.shade, C.hull, step(lit, 60)))); const u = (g, h) => q[g].map((v, z) => lerp(v, q[h][z], 0.34)), w = (g, h) => q[g].map((v, z) => lerp(v, q[h][z], 0.58)); face(ctx, V, [u(0, 3), u(1, 2), w(1, 2), w(0, 3)], dk(mixc(C.stripe, C.shade, step(0.6 * (1 - lit), 60))));
  }
  const deck = RING_OF.map(([f, r, h]) => at(f, h, r)); face(ctx, V, deck, dk(C.hull)); face(ctx, V, RING_OF.map(([f, r, h]) => at(f * 0.88 - 0.02, h + 0.005, r * 0.82)), dk(C.deck), k > 40 ? [[at(-1.4, 0.6, -0.5), at(0.6, 0.6, 0.3), dk(C.shade, o.dark && 0.4), 0.7]] : []); // grain keeps its colour
  // the well with its seat, the wind screen in front of it, the machine at the wheel
  face(ctx, V, [[0.34, 0.42], [0.42, 0], [0.34, -0.42], [-1.12, -0.46], [-1.12, 0.46]].map(([f, r]) => at(f, 0.68, r)), dk(C.well));
  if (o.machine) { const m = at(-0.36, 0.98, 0), e = V.p(...m), r = 0.34 * k; wash(ctx, e[0], e[1], r * 3.6, '#37bde0', 0.6 * o.machine); K.machine(ctx, e[0], e[1], r, t, { think: 0.7, on: o.machine }); }
  face(ctx, V, [at(0.34, 0.68, 0.46), at(0.5, 0.7, 0), at(0.24, 1.02, 0), at(0.1, 0.98, 0.4)], rgba(o.dark ? '#5a6cae' : '#c5ecf4', 0.72)); face(ctx, V, [at(0.34, 0.68, -0.46), at(0.5, 0.7, 0), at(0.24, 1.02, 0), at(0.1, 0.98, -0.4)], rgba(o.dark ? '#3d4a8c' : '#a5d8e8', 0.72));
  return { at, k };
}
export const OTHERS = [{ hull: '#c9b2de', shade: '#4d3a78', stripe: '#6b4a92', deck: '#8f76b0' }, { hull: '#a9c4e6', shade: '#30477e', stripe: '#3d5ba0', deck: '#7390bd' }, { hull: '#d6a6b0', shade: '#5b355c', stripe: '#84507c', deck: '#a77a8e' }];

export const BAY = { w: 3000, h: 1900, start: 330, finish: 2110, targets: [[710, 800], [1150, 650], [1590, 716]], C: [2080, 1290], rho: 250, R: 420, drift: 42 };
const bayBlobs = {
  north: [[-500, -500, 1], [3600, -500, 1], [3600, 330, 1], [2900, 250], [2480, 330], [2110, 318], [1840, 220], [1420, 250], [1060, 150], [640, 210], [260, 130], [-100, 190], [-500, 160, 1]],
  south: [[-500, 1420, 1], [-60, 1400], [330, 1250], [720, 1330], [980, 1210], [1300, 1200], [1490, 1010], [1640, 830], [1900, 790], [2110, 772], [2420, 800], [2760, 700], [3100, 780], [3600, 700, 1], [3600, 2500, 1], [-500, 2500, 1]],
  isle: [[930, 1010], [1010, 930], [1130, 950], [1160, 1030], [1080, 1090], [970, 1080]], islet: [[1270, 440], [1360, 400], [1440, 450], [1400, 520], [1300, 520]], west: [[-500, 420, 1], [-90, 440], [60, 520], [90, 640], [30, 760], [70, 900], [-20, 1010], [-500, 1040, 1]],
};
const CHANNEL = [[1700, 720], [1830, 700], [1990, 760], [1960, 860], [1930, 960], [1930, 1080], [1740, 1100], [1750, 960], [1780, 850]];
const swell = (pts, d) => { const c = [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length]; return pts.map(([x, y, z]) => { const l = Math.hypot(x - c[0], y - c[1]) || 1; return [x + (x - c[0]) / l * d, y + (y - c[1]) / l * d, z]; }); };
const SHALLOW = '#3f8ba8'; // what the two shallow bands make of the sea at the mouth of the way in
const BQ = 1.3;
const bayPlate = () => plate('4.32 bay', (BAY.w + 800) * BQ, (BAY.h + 600) * BQ, (x) => {
  x.scale(BQ, BQ); x.translate(400, 300);
  const [cx, cy] = BAY.C, W = [-400, -300, BAY.w + 800, BAY.h + 600];
  x.fillStyle = grad(x, 0, -300, 1200, 2100, '#2f7fa6', [0.45, '#1f5a94'], '#163f7c'); x.fillRect(...W);
  x.save(); x.beginPath(); x.rect(...W); x.clip(); x.fillStyle = gradR(x, 300, 200, 1500, [0, rgba('#ffb48c', 0.42)], [0.5, rgba('#e79a9a', 0.16)], [1, rgba('#e79a9a', 0)]); x.fillRect(...W); speck(x, 1500, 1900, 1500, 300, '#122f6a', 0.7); speck(x, -400, -200, 1100, 900, '#63b8c4', 0.5); x.restore();
  const lands = ['north', 'south', 'west', 'isle', 'islet'], shape = (n, d) => blob(swell(bayBlobs[n], d)), lagoon = (d) => join(circ(cx, cy, BAY.R + d), blob(swell(CHANNEL, d)));
  // shallow water and foam round every shore
  for (const [d, a] of [[74, 0.28], [44, 0.4]]) for (const n of lands) fill(x, shape(n, d), rgba('#58b6bf', a)); for (const n of lands) { x.save(); if (n === 'south') { x.beginPath(); x.rect(...W); blob(swell(CHANNEL, 0))(x); x.clip('evenodd'); } wire(x, shape(n, 26), '#d8f2ea', 5, 0.45); x.restore(); }
  for (const n of lands) { fill(x, shape(n, 10), '#e9b98f'); clipTo(x, shape(n, 10), () => { speck(x, 2900, 1900, 600, 200, '#a8747a', 0.55); }); }
  // woods: dark green blue, crowns lit from the left
  const wood = (g) => { for (const n of lands) blob(swell(bayBlobs[n], -26))(g); };
  x.save(); x.beginPath(); wood(x); x.clip(); x.fillStyle = '#23476e'; x.fillRect(...W);
  const r = prng(77), crowns = []; for (let i = 0; i < 1700; i++) crowns.push([lerp(-400, 3400, r()), lerp(-300, 2200, r()), 24 + 36 * r() ** 1.4, r()]); crowns.sort((a, b) => a[1] - b[1]);
  for (const [a, b, q, z] of crowns) { if (Math.hypot(a - cx, b - cy) < BAY.R + 46 + q) continue; if (CHANNEL.some(([p, o]) => Math.hypot(a - p, b - o) < 96 + q)) continue; fill(x, circ(a + q * 0.45, b + q * 0.4, q), rgba('#10254f', 0.6)); fill(x, circ(a, b, q), mixc('#2b5c7a', '#43838a', z)); clipTo(x, circ(a, b, q), () => { speck(x, a - q, b - q, a + q * 0.3, b + q * 0.3, '#e3b28c', 0.75); speck(x, a + q, b + q, a - q * 0.2, b, '#122a58', 0.9); }); }
  x.restore();
  // the lagoon itself: a beach, bright water at the shore, deep in the middle; the way in opens to the sea
  clipTo(x, shape('south', 10), () => { fill(x, lagoon(36), '#f0c398'); clipTo(x, lagoon(36), () => speck(x, cx + 380, cy + 420, cx - 100, cy - 100, '#b27a78', 0.7)); });
  x.save(); x.beginPath(); shape('south', 11)(x); x.clip(); fill(x, blob(swell(CHANNEL, 0)), grad(x, 1871, 782, 1884, 912, SHALLOW, '#5dbcbd')); x.restore();
  fill(x, circ(cx, cy, BAY.R), '#4fb3b8'); clipTo(x, circ(cx, cy, BAY.R), () => { x.fillStyle = gradR(x, cx, cy, BAY.R, [0, '#1f6f97'], [0.55, '#2a86a3'], [0.86, '#48aab3'], [1, '#7fcfc6']); x.fillRect(cx - BAY.R, cy - BAY.R, 2 * BAY.R, 2 * BAY.R); speck(x, cx + 330, cy + 330, cx - 120, cy - 120, '#1b5686', 0.75); }); clipTo(x, circ(cx, cy, BAY.R + 1), () => { x.fillStyle = gradR(x, 1846, 968, 420, [0, '#5dbcbd'], [0.36, '#5dbcbd'], [0.62, rgba('#5dbcbd', 0.6)], [0.84, rgba('#5dbcbd', 0.16)], [1, rgba('#5dbcbd', 0)]); x.fillRect(1400, 500, 900, 900); }); wire(x, circ(cx, cy, BAY.R - 9), grad(x, 0, cy - 250, 0, cy - 60, rgba('#eafaf0', 0), rgba('#eafaf0', 0.35)), 5);
});
/** Where the boat is: s = way along the course in units (0 = start line, ends at the lagoon) */
const COURSE = [[250, 790], [430, 806], [710, 800], [930, 712], [1150, 650], [1370, 684], [1590, 716], [1790, 640], [1930, 590], [1996, 640], [1960, 742], [1884, 850], [1846, 980], [1830, 1130], [1830, 1290]];
export const courseLine = (() => { const p = curveOpen(COURSE, 14), d = [0]; for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, d, len: d[d.length - 1] }; })();
export function onCourse(s) { const { p, d, len } = courseLine, v = clamp(s, 0, len); let i = 1; while (i < d.length - 1 && d[i] < v) i++; const u = (v - d[i - 1]) / (d[i] - d[i - 1] || 1), a = p[i - 1], b = p[i], q = p[Math.min(p.length - 1, i + 1)], h0 = Math.atan2(-(b[1] - a[1]), b[0] - a[0]), h1 = Math.atan2(-(q[1] - b[1]), q[0] - b[0]); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), h0 + Math.atan2(Math.sin(h1 - h0), Math.cos(h1 - h0)) * u]; }
export const wayTo = (x) => { const { p, d } = courseLine; let i = 0; while (i < p.length - 1 && p[i][0] < x) i++; return d[i]; };
/** On the round of the lagoon: w = angle gone since the way in; the rounds wander, so that the wake becomes a rosette */
export const LAPS = 12;
export const onRound = (w, C = BAY.C, rho = BAY.rho, drift = BAY.drift) => { const a = Math.PI - w, f = w / LAPS, g = Math.min(1, w / 1.6), x = C[0] + rho * Math.cos(a) + g * drift * (Math.cos(f * 1.0 + 2.2) - 0), y = C[1] + rho * Math.sin(a) + g * drift * Math.sin(f + 2.2); return [x, y, Math.PI / 2 + Math.PI + w]; };
/** A target: a floating ring, up = 0…1 how far it has come out of the water */
export function target(ctx, x, y, r, up, t, i = 0, hitU = 0) {
  const b = 1 + 0.03 * Math.sin(t * 2.2 + i), R = r * b * (0.4 + 0.6 * up) * (1 + 0.5 * hitU), a = Math.min(1, up * 3) * (1 - hitU);
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; fill(ctx, ell(x + r * 0.16, y + r * 0.2, R, R), rgba('#0c2356', 0.35));
  wire(ctx, circ(x, y, R * 0.8), '#f0a070', R * 0.4); ctx.save(); ctx.setLineDash([R * 0.628, R * 0.628]); ctx.lineDashOffset = -t * 8; ctx.lineCap = 'butt'; ctx.strokeStyle = '#fff0dc'; ctx.lineWidth = R * 0.4; ctx.beginPath(); ctx.arc(x, y, R * 0.8, 0, TAU); ctx.stroke(); ctx.restore();
  wire(ctx, circ(x, y, R), '#ffd7a8', 2.5, 0.8); clipTo(ctx, circ(x, y, R), () => speck(ctx, x + R, y + R, x - R * 0.2, y - R * 0.2, '#8a4a6a', 0.55)); ctx.restore();
}
/** Water thrown up at a hit: a ring that runs out and drops */
export function splash(ctx, x, y, r, u, n = 14) {
  if (u <= 0 || u >= 1) return;
  const e = E.outC(u); wire(ctx, circ(x, y, r * (0.5 + 1.6 * e)), '#eafcf6', 9 * (1 - u) + 1, 0.8 * (1 - u)); wire(ctx, circ(x, y, r * (0.3 + 1.0 * e)), '#bfeeea', 6 * (1 - u) + 1, 0.6 * (1 - u));
  for (let i = 0; i < n; i++) { const a = i / n * TAU + rn(i), d = r * (0.6 + 1.9 * e * (0.6 + 0.6 * rn(i + 4))); fill(ctx, circ(x + d * Math.cos(a), y + d * Math.sin(a) - 26 * Math.sin(u * Math.PI), 7 * (1 - u) * (0.5 + rn(i + 9)) + 1), rgba('#f4fffa', 0.9 * (1 - u))); }
}
/** The wake behind the boat: points newest first */
export function wake(ctx, pts, w, a = 1, col = '#e9fbf4') {
  if (pts.length < 3 || a <= 0) return;
  for (let k = 1; k <= 8; k++) { const part = pts.slice(0, Math.max(2, Math.round(pts.length * k / 8))); line(ctx, part, col, w * (0.75 + 0.09 * k), { a: a * 0.06, cap: 'round' }); line(ctx, part, '#ffffff', w * 0.42, { a: a * 0.1, cap: 'round' }); }
}
/** The bay on the current transform, in map units */
export function bay(ctx, t) {
  ctx.drawImage(bayPlate(), -400, -300, BAY.w + 800, BAY.h + 600);
  // small waves that wander
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#bfe8ea'; ctx.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = rn(i * 3) * 2300 - 60, y = 330 + rn(i * 5 + 1) * 860, f = 0.5 + 0.5 * Math.sin(t * 1.3 + i * 2.1), w = 14 + 22 * rn(i + 40); if (x > 1500 && y > 760) continue; ctx.globalAlpha = 0.3 * f; ctx.beginPath(); ctx.moveTo(x + 10 * Math.sin(t * 0.5 + i) - w, y); ctx.quadraticCurveTo(x + 10 * Math.sin(t * 0.5 + i), y - 7, x + 10 * Math.sin(t * 0.5 + i) + w, y); ctx.stroke(); } ctx.restore();
  // start and finish
  line(ctx, [[BAY.start, 560], [BAY.start, 1060]], '#fff3df', 7, { a: 0.75, dash: [26, 22], cap: 'butt' });
  const n = 10, h = (736 - 344) / n; for (let r = 0; r < n; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = (r + c) % 2 ? '#20264f' : '#fff4e2'; ctx.fillRect(BAY.finish + c * 34, 344 + r * h, 34.5, h + 0.5); }
  for (const y of [344, 736]) { fill(ctx, circ(BAY.finish + 48, y + 14, 24), rgba('#0c2356', 0.4)); fill(ctx, circ(BAY.finish + 34, y, 24), '#f0a070'); fill(ctx, circ(BAY.finish + 34, y, 11), '#fff4e2'); }
}
/** The rings of the wake from angle w0 to w1, M: map point → picture */
export function rosette(ctx, M, w0, w1, col, w, a = 1) {
  if (w1 <= w0 || a <= 0) return;
  const n = Math.max(3, Math.ceil((w1 - w0) * 9)); ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= n; i++) { const p = onRound(lerp(w0, w1, i / n)), q = M(p[0], p[1]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
}
/** Runs through times and values without jerks: keys = [[t, value], …], rising values stay rising. end = speed at the last key */
export function glide(keys, t, end = 0) {
  const n = keys.length; if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1] + end * (t - keys[n - 1][0]);
  const d = keys.slice(1).map(([a, v], i) => (v - keys[i][1]) / (a - keys[i][0])), m = keys.map((_, i) => (i === 0 ? 0 : i === n - 1 ? end : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
  let i = 0; while (t > keys[i + 1][0]) i++; const h = keys[i + 1][0] - keys[i][0], u = (t - keys[i][0]) / h, u2 = u * u, u3 = u2 * u;
  return keys[i][1] * (2 * u3 - 3 * u2 + 1) + h * m[i] * (u3 - 2 * u2 + u) + keys[i + 1][1] * (3 * u2 - 2 * u3) + h * m[i + 1] * (u3 - u2);
}
/** The joystick that nobody touches. (x, y) = where the stick leaves the desk, tilt in radians, on = the ring round it */
export function joystick(ctx, x, y, s, tilt, t, o = {}) {
  const T = (a, b) => [x + (a * Math.cos(tilt) - b * Math.sin(tilt)) * s, y + (a * Math.sin(tilt) + b * Math.cos(tilt)) * s], ball = T(0, -640), rim = o.rim ?? '#8fd9e0', on = o.on ?? 1, body = '#1c1d5c';
  // the plate and the rubber boot
  fill(ctx, ell(x, y + 34 * s, 330 * s, 92 * s), '#0c0d38'); fill(ctx, ell(x, y + 16 * s, 316 * s, 84 * s), '#232668'); clipTo(ctx, ell(x, y + 16 * s, 316 * s, 84 * s), () => { speck(ctx, x + 330 * s, y - 40 * s, x - 60 * s, y + 40 * s, rim, 0.5); speck(ctx, x - 330 * s, y + 80 * s, x, y, '#0a0b34', 0.9); });
  for (let i = 0; i < 9; i++) { const v = i / 8, c = T(0, -16 - 132 * v), r = (lerp(196, 70, v ** 0.8) + (i % 2 ? 13 : 0)) * s, e = [lerp(x, c[0], v), lerp(y - 4 * s, c[1], 0.3 + 0.7 * v)]; const f = ell(e[0], e[1], r, r * 0.34, tilt * v); fill(ctx, f, mixc('#14154a', i % 2 ? '#34367f' : '#1f2162', 0.4 + 0.6 * v)); clipTo(ctx, f, () => { speck(ctx, e[0] + r, e[1] - r * 0.2, e[0] - r * 0.1, e[1], rim, 0.55); }); }
  const ringAt = T(0, -392), back = (front) => { ctx.save(); ctx.translate(...ringAt); ctx.rotate(tilt); ctx.beginPath(); if (front) ctx.rect(-400 * s, 0, 800 * s, 300 * s); else ctx.rect(-400 * s, -300 * s, 800 * s, 300 * s); ctx.clip(); cyanRing(ctx, 0, 0, 158 * s * (1 + 0.012 * Math.sin(t * 3)), on, { sy: 0.3, w: 15 * s, glow: front ? 0 : 1 }); ctx.restore(); };
  back(false);
  const shaft = limb([T(0, -96), T(0, -330), T(0, -560)], [46 * s, 40 * s, 40 * s]); fill(ctx, shaft, body); clipTo(ctx, shaft, () => { const m = T(60, -330), n = T(-10, -330); speck(ctx, m[0], m[1], n[0], n[1], rim, 0.95); const q = T(-60, -330), r = T(0, -330); speck(ctx, q[0], q[1], r[0], r[1], '#0a0b34', 0.9); });
  wash(ctx, ringAt[0], ringAt[1], 170 * s, '#8fe6ff', 0.55 * on, { sy: 0.5 });
  back(true);
  const R = 172 * s, b = circ(ball[0], ball[1], R); fill(ctx, b, '#34307e'); clipTo(ctx, b, () => { speck(ctx, ball[0] - R, ball[1] + R * 0.9, ball[0] + R * 0.2, ball[1] - R * 0.1, '#0d0e3e', 1); speck(ctx, ball[0] + R * 1.05, ball[1] - R * 0.35, ball[0] + R * 0.1, ball[1] + R * 0.05, rim, 1); speck(ctx, ball[0] + 10, ball[1] + R * 1.2, ball[0], ball[1] + R * 0.45, '#37bde0', 0.7 * on); });
  fill(ctx, ell(ball[0] + R * 0.42, ball[1] - R * 0.46, R * 0.17, R * 0.1, 0.7), rgba('#f2ffff', 0.9));
  return { ball, R };
}

// ---------- the same lagoon in metres, at night: the middle is the origin, Z runs north. One light: the fire on the boat ----------
export const inMetres = ([x, y, a]) => [(x - BAY.C[0]) / 35, -(y - BAY.C[1]) / 35, a];
const CROWNS4 = Array.from({ length: 112 }, (_, i) => { const a = lerp(-0.1, Math.PI + 0.1, rn(i * 3 + 7)), r = 14.6 + 9 * rn(i * 5 + 3); return [r * Math.cos(a), 0.9 + 1.6 * rn(i * 7), r * Math.sin(a), 0.9 + 1.0 * rn(i * 11)]; }).concat(Array.from({ length: 46 }, (_, i) => { const a = lerp(Math.PI + 0.5, TAU - 0.5, rn(i * 13 + 2)), r = 18.5 + 7 * rn(i * 17); return [r * Math.cos(a), 0.6, r * Math.sin(a), 0.8 + 0.8 * rn(i * 19)]; }), Array.from({ length: 44 }, (_, i) => { const a = lerp(0.04, 0.5, rn(i * 23 + 5)), r = 14.3 + 4.5 * rn(i * 29 + 1), left = i % 2; return [(left ? -1 : 1) * r * Math.cos(a), 0.3 + 0.8 * rn(i * 31), -r * Math.sin(a), 0.42 + 0.4 * rn(i * 37)]; }));
const NIGHT = { sky: ['#050722', '#0d1040', '#26306e'], land: '#0b0f38', sand: '#3a2f5c', water: '#101c52' };
const reach4 = (fire, X, Z, R) => (fire.a <= 0 ? 0 : fire.a * clamp(1.25 - Math.hypot(X - fire.X, Z - fire.Z) / R));
/** o: { fire: { X, Z, h, a }, rings: angle up to which the wake is drawn, stars, mid(ctx) things on the water behind the boat } */
export function lagoonNight(ctx, V, t, o = {}) {
  const fire = o.fire ?? { X: 0, Z: 0, h: 1, a: 0 }, far = V.p(0, 0, 400), hz = Math.sin(V.pitch) > 0.8 ? -400 : far[1];
  if (hz > -300) { ctx.fillStyle = grad(ctx, 0, -300, 0, hz, NIGHT.sky[0], [0.55, NIGHT.sky[1]], NIGHT.sky[2]); ctx.fillRect(-300, -300, 2520, hz + 302); ctx.fillStyle = '#dfe6ff'; for (let i = 0; i < 70; i++) { const y = hz - 60 - rn(i * 7) * 620; if (y > -40) { ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 0.9 + i * 2)) * rn(i); ctx.fillRect(((rn(i * 3) * 2300 - V.yaw * V.F - V.x * 9) % 2300 + 2300) % 2300 - 150, y, 2.6, 2.6); } } ctx.globalAlpha = 1; }
  ctx.fillStyle = NIGHT.land; ctx.fillRect(-300, hz, 2520, 1700 - hz); if (hz > -300) { ctx.fillStyle = grad(ctx, 0, hz, 0, hz + 150, NIGHT.sky[2], [0.4, rgba(NIGHT.sky[2], 0.45)], rgba(NIGHT.sky[2], 0)); ctx.fillRect(-300, hz - 1, 2520, 152); }
  const ringPts = (r, n = 72) => Array.from({ length: n }, (_, i) => [r * Math.cos(i / n * TAU), 0, r * Math.sin(i / n * TAU)]), F = V.p(fire.X, fire.h ?? 1, fire.Z), W = V.p(fire.X, 0, fire.Z), lie = Math.max(0.05, Math.sin(clamp(V.pitch, 0.02, 1.57)));
  const glowOn = (R, col, a) => { if (fire.a > 0) wash(ctx, W[0], W[1], R * W[2], col, a * fire.a, { sy: Math.max(lie, 0.16) }); };
  face(ctx, V, ringPts(13.1), NIGHT.sand, [], () => glowOn(9, '#ff9a5a', 0.75));
  face(ctx, V, ringPts(12), NIGHT.water, [], (q) => {
    let lo = 1e9, hi = -1e9; for (const p of q) { lo = Math.min(lo, p[1]); hi = Math.max(hi, p[1]); } ctx.fillStyle = grad(ctx, 0, lo, 0, hi, '#24367e', [0.25, '#16235f'], '#0b1240'); ctx.fillRect(-300, lo, 2520, hi - lo);
    glowOn(8.5, '#c4603a', 0.55); glowOn(4.2, '#ff9c50', 0.5);
    // rings of the wake
    if (o.rings) { const M = (x, y) => { const p = V.p((x - BAY.C[0]) / 35, 0, -(y - BAY.C[1]) / 35); return p[3] < 0.2 ? [-9999, 9999] : p; }; rosette(ctx, M, 0, o.rings, '#9db6ea', Math.max(1.6, 0.05 * V.p(0, 0, 0)[2]), o.ringA ?? 0.34); }
    if (fire.a > 0) fireOnWater(ctx, V, fire, t);
  });
  const all = CROWNS4.map((c) => [V.depth(c[0], c[1], c[2]), c]).filter((c) => c[0] > 0.8).sort((a, b) => b[0] - a[0]);
  for (const [, [X, Y, Z, r]] of all) { const p = V.p(X, Y, Z), R = r * p[2]; if (p[0] < -R - 60 || p[0] > 1980 + R || p[1] > 1200 + R) continue; const I = step(reach4(fire, X, Z, 15), 80), c = circ(p[0], p[1], R); fill(ctx, c, mixc('#10173f', '#6a4a52', I)); if (R > 7) { const dx = F[0] - p[0], dy = F[1] - p[1], l = Math.hypot(dx, dy) || 1; clipTo(ctx, c, () => { speck(ctx, p[0] - dx / l * R, p[1] - dy / l * R, p[0], p[1], '#070a28', 0.8); if (I > 0.05) speck(ctx, p[0] + dx / l * R, p[1] + dy / l * R, p[0] - dx / l * R * 0.1, p[1] - dy / l * R * 0.1, '#ffb071', I); }); }  }
  if (o.mid) o.mid(ctx);
}
/** The streak of light that runs over the water towards us, torn by the waves */
function fireOnWater(ctx, V, f, t) {
  const dx = V.x - f.X, dz = V.z - f.Z, len = Math.hypot(dx, dz) || 1, n = 30, low = 1 - clamp((V.pitch - 0.2) / 0.5); if (low <= 0) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const u = (i + 0.6) / n, d = u ** 1.25 * Math.min(len - 0.7, 9), p = V.p(f.X + dx / len * d, 0, f.Z + dz / len * d); if (p[3] < 0.5) continue; const w = (0.95 - 0.35 * u + 0.35 * Math.sin(t * 5.1 + i * 1.9)) * p[2] * 0.9, h = Math.max(2, 0.035 * p[2]), x = p[0] + 0.16 * p[2] * Math.sin(t * 3.3 + i * 2.6), a = low * f.a * (0.85 - 0.62 * u) * (0.75 + 0.25 * Math.sin(t * 7 + i * 3)); if (w <= 0) continue; ctx.fillStyle = rgba(mixc('#ffd58a', '#c4563c', u), a); ctx.beginPath(); ctx.ellipse(x, p[1], w, h, 0, 0, TAU); ctx.fill(); ctx.fillStyle = rgba('#fff0c0', a * 0.8 * (1 - u)); ctx.beginPath(); ctx.ellipse(x, p[1], w * 0.42, h * 0.6, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
/** Fire: (x, y) = middle of its foot, s = px for a flame one unit high, a = 0…1 how far it has caught */
export function flames(ctx, x, y, s, t, a, lean = 0) {
  if (a <= 0) return;
  wash(ctx, x, y - 0.5 * s, 3.4 * s * a, '#ff8a3c', 0.55 * a, { core: 0.2 }); wash(ctx, x, y - 0.45 * s, 1.3 * s * a, '#ffd080', 0.6 * a);
  const body = (col, w, hh, n, ph) => {
    const q = [[x - w * 0.34 * s, y + 0.02 * s], [x - w * 0.5 * s, y - 0.16 * hh * s * a]];
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) / n - 0.5) * w * 0.94, e = 1 - (Math.abs(c) / w * 1.9) ** 1.5, h = a * hh * (0.42 + 0.58 * e) * (0.84 + 0.2 * Math.sin(t * (7.1 + i * 0.9) + i * 2.3 + ph) + 0.08 * Math.sin(t * 15 + i * 5)), sw = 0.09 * Math.sin(t * 5.3 + i * 1.9 + ph) + lean * h, b = w / n * 0.5;
      q.push([x + (c - b * 0.62 + sw * 0.4) * s, y - h * 0.62 * s], [x + (c + sw + 0.05 * Math.sin(t * 4 + i)) * s, y - h * s, 1], [x + (c + b * 0.5 + sw * 0.5) * s, y - h * 0.6 * s]);
      if (i < n - 1) q.push([x + (c + b + sw * 0.25) * s, y - h * 0.4 * s]);
    }
    q.push([x + w * 0.5 * s, y - 0.16 * hh * s * a], [x + w * 0.34 * s, y + 0.02 * s]); fill(ctx, blob(q), col);
  };
  body('#dd6a3c', 1.0, 1.3, 5, 0); body('#ff9d4a', 0.8, 1.02, 4, 1.3); body('#ffcf78', 0.56, 0.72, 3, 2.6); body('#fff4cf', 0.34, 0.44, 3, 4);
  for (let i = 0; i < 5; i++) { const u = (t * (0.9 + 0.3 * rn(i + 60)) + rn(i * 9)) % 1, r = 0.07 * s * (1 - u) * a, px = x + ((rn(i * 5 + 3) - 0.5) * 0.6 + lean * (1.2 + u)) * s, py = y - (1.05 + 0.75 * u) * s * a; if (r > 1) fill(ctx, blob([[px, py + r], [px - r * 0.62, py], [px + lean * r, py - r * 1.9, 1], [px + r * 0.62, py]]), i % 2 ? '#ff9d4a' : '#ffc872'); }
  for (let i = 0; i < 16; i++) { const u = (t * (0.5 + 0.4 * rn(i)) + rn(i * 3)) % 1, r = (1 - u) * 0.026 * s + 1; fill(ctx, circ(x + (rn(i * 5) - 0.5 + (lean + 0.25 * Math.sin(t * 2 + i)) * u * 1.6) * s * 1.1, y - (0.7 + 2.2 * u) * s * a, r), rgba(mixc('#fff0c0', '#ff8a4a', u), a * (1 - u) * 0.95)); }
}
/** Smoke over the fire, dark against the sky */
export function smoke(ctx, x, y, s, t, a, lean = 0.3) { if (a <= 0) return; for (let i = 11; i >= 0; i--) { const u = ((t * 0.16 + i / 12) % 1 + 1) % 1, r = (0.2 + 0.75 * u) * s, cx = x + (lean * u * 2.4 + 0.16 * Math.sin(i * 2.3 + t * 0.5)) * s, cy = y - (0.9 + 2.9 * u) * s; const c = circ(cx, cy, r); fill(ctx, c, rgba(mixc('#6b4458', '#141845', Math.min(1, u * 1.7)), a * 0.62 * Math.min(1, u * 6) * (1 - u))); } }
/** A board on posts that shows the right way: an arrow to the left */
export function arrowBoard(ctx, V, X, Z, lit, w = 2.7) {
  const h = w * 0.46, y0 = 0.95, k = V.p(X, 0, Z)[2]; for (const e of [-0.32, 0.32]) line(ctx, [V.p(X + e * w, -0.1, Z), V.p(X + e * w, y0 + 0.1, Z)], mixc('#141a4c', '#7a4c54', lit), 0.11 * k);
  face(ctx, V, [[X - w / 2, y0, Z], [X + w / 2, y0, Z], [X + w / 2, y0 + h, Z], [X - w / 2, y0 + h, Z]], mixc('#1a2158', '#8a5a5a', lit), lit > 0.05 ? [[[X, y0, Z], [X, y0 + h, Z], '#ffb071', lit * 0.8]] : []);
  const A = [[-0.4, 0], [-0.1, 0.33], [-0.1, 0.14], [0.4, 0.14], [0.4, -0.14], [-0.1, -0.14], [-0.1, -0.33]].map(([a, b]) => [X + a * w, y0 + h / 2 + b * h * 1.05, Z - 0.01]); face(ctx, V, A, mixc('#39488c', '#fff0d0', lit));
}
/** The gauge in the water: post in metres, mark = height of the human players, now = height of the float, lit = light from the fire on its right side, o.rise = 0…1 how far it has come up out of the water, o.d = seconds since it started */
export function gauge(ctx, V, X, Z, now, mark, lit, t, o = {}) {
  const k = V.p(X, 0, Z)[2], w = 0.15, H = 3.6, up = -(1 - (o.rise ?? 1)) * (H + 0.25), foot = V.p(X, 0, Z), at = (a, y) => V.p(X + a, y + up, Z), skin = () => grad(ctx, foot[0] - w * k, 0, foot[0] + w * k, 0, '#14184c', [0.62, '#5a4a86'], mixc('#8c7ab0', '#ffc890', lit));
  // on the water: the reflection, the ring at the foot, waves that run away while it rises
  for (let i = 0; i < 7; i++) fill(ctx, ell(foot[0] + 5 * Math.sin(t * 2.2 + i * 1.4), foot[1] + (10 + i * 15) * k / 300, (w * k) * (1.05 - i * 0.07), 4.2 * k / 300), rgba(mixc('#4a4080', '#d79a8a', lit), 0.6 - i * 0.075)); wire(ctx, ell(foot[0], foot[1], w * k * (1.5 + 0.06 * Math.sin(t * 2)), w * k * 0.24), '#aeb8ea', 2.5, 0.5);
  for (const e of [0, 0.16, 0.34]) { const d = (o.d ?? 9) - e; if (d > 0 && d < 1.5) { const u = d / 1.5, R = (0.2 + 1.35 * E.outC(u)) * k; wire(ctx, ell(foot[0], foot[1], R, R * 0.17), '#e6dcf4', 0.03 * k * (1 - u) + 1, 0.75 * (1 - u)); } }
  ctx.save(); ctx.beginPath(); ctx.rect(foot[0] - 3 * k, -900, 6 * k, foot[1] + 900); ctx.clip();
  const top = at(0, H); fill(ctx, poly([at(-w, -1), at(w, -1), at(w, H), at(-w, H)]), skin()); fill(ctx, ell(top[0], top[1], w * k, w * k * 0.26), mixc('#b7a8dc', '#ffe0b0', lit));
  for (let i = -4; i <= 14; i++) { const y = i * mark / 10, a = at(-w, y), b = at(i % 5 ? 0 : w, y); if (y < H) line(ctx, [a, b], i === 10 ? '#fff0d0' : '#d8cbe8', i % 5 ? 4 : 7, { a: 0.8, cap: 'butt' }); }
  // the float is a lifebelt: half behind the post, half in front
  const rp = at(0, now), r = 0.36 * k, f = (front) => { ctx.save(); ctx.beginPath(); ctx.rect(rp[0] - 2 * r, front ? rp[1] : rp[1] - 2 * r, 4 * r, 2 * r); ctx.clip(); wire(ctx, ell(rp[0], rp[1], r, r * 0.3), '#f0a070', r * 0.34); ctx.save(); ctx.setLineDash([r * 0.6, r * 0.6]); ctx.lineCap = 'butt'; ctx.strokeStyle = '#fff0dc'; ctx.lineWidth = r * 0.34; ctx.beginPath(); ctx.ellipse(rp[0], rp[1], r, r * 0.3, 0, 0, TAU); ctx.stroke(); ctx.restore(); ctx.restore(); };
  f(false); fill(ctx, poly([at(-w, now - 0.1), at(w, now - 0.1), at(w, now + 0.16), at(-w, now + 0.16)]), skin()); f(true); wash(ctx, rp[0], rp[1], r * 2.4, '#8fe6ff', 0.35 * (o.glow ?? 1), { sy: 0.5 });
  ctx.restore();
  return { mark: at(-w, mark), now: at(w, now), k };
}
/** The certificate: the rings of the wake are its rosette, centre and scale of the rings as given. burn = radius of the hole in the middle */
export const DIPLOMA = { x: 1300, y: 468, k: 1.08 };
const paperPlate = () => plate('4.36 paper', 2520, 1700, (x, w, h) => {
  x.fillStyle = grad(x, 0, 0, w, h, '#fbf0da', [0.55, '#f3dfc2'], '#d9b59c'); x.fillRect(0, 0, w, h); speck(x, w, h, w * 0.4, h * 0.3, '#b98a8a', 0.55); speck(x, 0, h * 0.9, w * 0.3, h * 0.4, '#c49a90', 0.35);
  x.translate(300, 300); // border of woven lines
  const ribbon = (a, col, lw, ph) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); const R = [64, 58, 1792, 964], per = 2 * (R[2] + R[3]); for (let s0 = 0; s0 <= per; s0 += 6) { const q = s0 % per, d = a * Math.sin(s0 / per * TAU * 58 + ph), p = q < R[2] ? [R[0] + q, R[1] + d] : q < R[2] + R[3] ? [R[0] + R[2] - d, R[1] + q - R[2]] : q < 2 * R[2] + R[3] ? [R[0] + R[2] - (q - R[2] - R[3]), R[1] + R[3] - d] : [R[0] + d, R[1] + R[3] - (q - 2 * R[2] - R[3])]; if (s0) x.lineTo(...p); else x.moveTo(...p); } x.stroke(); };
  for (let i = 0; i < 6; i++) ribbon(17, i % 2 ? '#b9853f' : '#5d5aa6', 2.2, i * TAU / 6); x.strokeStyle = '#4a4790'; x.lineWidth = 3; x.strokeRect(98, 92, 1724, 896);
});
export function diploma(ctx, t, o = {}) {
  ctx.drawImage(paperPlate(), -300, -300); const { x, y, k } = DIPLOMA, M = (a, b) => [x + (a - BAY.C[0]) * k, y + (b - BAY.C[1]) * k], R = (BAY.rho + BAY.drift + 34) * k;
  // two ribbons and the gold seal
  for (const d of [-1, 1]) { const q = poly([[x + d * 60, y + R * 0.5], [x + d * 250, y + R * 0.4], [x + d * 262, y + R + 176], [x + d * 176, y + R + 128], [x + d * 96, y + R + 196]]); fill(ctx, q, '#4a4a9e'); clipTo(ctx, q, () => { speck(ctx, x + d * 100, y + R * 0.8, x + d * 170, y + R + 150, '#1f2064', 1); }); }
  const scallop = poly(Array.from({ length: 240 }, (_, i) => { const a = i / 240 * TAU, r = R * (1 + 0.035 * Math.cos(a * 36)); return [x + r * Math.cos(a), y + r * Math.sin(a)]; })); fill(ctx, (c) => scallop(c, 12, 16), rgba('#7a4a5a', 0.4)); fill(ctx, scallop, grad(ctx, x - R, y - R, x + R, y + R, '#ffe3a0', [0.5, '#eab45e'], '#b57a45')); clipTo(ctx, scallop, () => speck(ctx, x + R, y + R, x - R * 0.2, y - R * 0.2, '#8a5340', 0.8)); fill(ctx, circ(x, y, R * 0.93), '#f8e4bd');
  clipTo(ctx, circ(x, y, R * 0.93), () => speck(ctx, x + R, y + R, x - R * 0.3, y - R * 0.3, '#d6a27c', 0.7));
  for (let j = 0; j < LAPS; j++) rosette(ctx, M, j ? j * TAU : 1.6, (j + 1) * TAU + (j ? 0 : 0), j % 2 ? '#a87434' : '#47459a', 4.2, 0.92);
  if (o.words !== false) { type(ctx, '1ST', 176, 470, { size: 350, col: '#2a2a6c' }); type(ctx, 'PLACE', 184, 640, { size: 190, col: '#2a2a6c' }); line(ctx, [[190, 694], [690, 694]], '#b9853f', 4); type(ctx, 'MOST POINTS', 190, 752, { size: 36, font: 'sans', weight: 600, track: 0.2, col: '#4a4790' }); }
}
/** The edge of a hole that a glow eats into paper: charred rim, burning line. Returns the outline of the hole */
export function emberHole(ctx, x, y, r, t, o = {}) {
  if (r <= 1) return null;
  const n = 90, edge = (d, w) => poly(Array.from({ length: n }, (_, i) => { const a = i / n * TAU, j = 1 + w * (0.05 * Math.sin(a * 5 + 1.3) + 0.035 * Math.sin(a * 11 + 4) + 0.02 * Math.sin(a * 23 + t * 0.8)); return [x + (r * j + d) * Math.cos(a), y + (r * j + d) * Math.sin(a)]; })), heat = o.heat ?? 1, rough = o.rough ?? 1;
  if (heat > 0) { wash(ctx, x, y, r * 2 + 260, '#ff9a4a', 0.55 * heat, { op: 'source-over', core: 0.35 }); fill(ctx, edge(26 + r * 0.1, rough), rgba('#3a1f3a', 0.55 * heat)); fill(ctx, edge(13 + r * 0.045, rough), rgba('#231233', heat)); fill(ctx, edge(6, rough), rgba('#ff8a3c', heat)); fill(ctx, edge(2.5, rough), rgba('#ffe7a6', heat)); }
  return edge(0, rough);
}

/** Reeds in front, dark, with an edge of light when the fire is near */
export function reeds(ctx, V, X, Z, n, lit, t, seed = 0) {
  const g = V.p(X, 0, Z), k = g[2]; if (g[3] < 0.6 || k < 60) return;
  for (let i = 0; i < n; i++) { const x = X + (rn(i * 3 + seed) - 0.5) * 1.25, h = 0.42 + 0.62 * rn(i * 5 + seed), lean = (rn(i * 7 + seed) - 0.5) * 0.55 + 0.03 * Math.sin(t * 1.1 + i), a = V.p(x, -0.12, Z), b = [a[0] + lean * 0.3 * k, a[1] - h * 0.6 * k], c = [a[0] + lean * k, a[1] - h * k], w = 0.024 * k; const q = limb([a, b, c], [w, w * 0.8, w * 0.12]); fill(ctx, q, i % 3 ? '#0a0d34' : '#10144a'); if (lit > 0.03) line(ctx, [[a[0] - w * 0.6, a[1]], [b[0] - w * 0.5, b[1]], c], '#ffb071', Math.max(1.5, w * 0.24), { a: 0.75 * lit }); if (i % 4 === 1) { const d = limb([[lerp(b[0], c[0], 0.75), lerp(b[1], c[1], 0.75)], c], [w * 1.9, w * 1.7]); fill(ctx, d, '#1a1440'); } }
}

// =====================================================================================================================
// K · YOUR BEDROOM (4.37): a shadow that stands up, and the coat that threw it
// =====================================================================================================================
const COATLINE = [[0, -26, 1], [-34, 2], [-52, 46], [-50, 84], [-34, 108], [-78, 124], [-112, 160], [-134, 250], [-142, 344], [-104, 352], [-84, 262], [-70, 214], [-82, 330], [-100, 444], [-40, 458], [40, 458], [100, 444], [82, 330], [70, 214], [84, 262], [104, 352], [142, 344], [134, 250], [112, 160], [78, 124], [34, 108], [50, 84], [52, 46], [34, 2]];
/** Your raincoat on its hook: (x, y) = the hook */
export function hungCoat(ctx, x, y, s, o = {}) {
  const at = (p) => p.map(([a, b, z]) => [x + a * s, y + b * s, z]), q = blob(at(COATLINE)), L0 = o.light ?? [-1, 0.2];
  if (o.shadow) { ctx.save(); ctx.translate((o.shadow[0]) * s, o.shadow[1] * s); fill(ctx, q, rgba('#5a3a5c', 0.55)); ctx.restore(); }
  fill(ctx, q, '#e9a52f'); clipTo(ctx, q, () => { speck(ctx, x - L0[0] * 130 * s, y + 250 * s, x + L0[0] * 40 * s, y + 210 * s, '#93522e', 1); speck(ctx, x + L0[0] * 150 * s, y + 150 * s, x + L0[0] * 10 * s, y + 190 * s, '#ffe08c', 1); speck(ctx, x, y + 480 * s, x, y + 300 * s, '#8a4a34', 0.7); });
  const inner = blob(at([[0, 8], [-26, 26], [-34, 58], [-22, 92], [0, 104], [22, 92], [34, 58], [26, 26]])); fill(ctx, inner, '#6a3a2e'); clipTo(ctx, inner, () => speck(ctx, x, y + 110 * s, x, y + 20 * s, '#2a1a3a', 1));
  line(ctx, at([[0, 104], [2, 280], [0, 456]]), '#8f5228', 4 * s); for (const b of [170, 240, 310, 380]) fill(ctx, circ(x + 11 * s, y + b * s, 5.5 * s), '#fff0c8'); line(ctx, at([[-66, 316], [-28, 322]]), '#8f5228', 4 * s); line(ctx, at([[66, 316], [28, 322]]), '#8f5228', 4 * s);
  for (const d of [-1, 1]) line(ctx, curveOpen(at([[d * 72, 212], [d * 78, 260], [d * 92, 340]]), 5), '#a8642c', 3.5 * s, { a: 0.8 });
  line(ctx, at([[0, -40], [0, -20]]), '#c9b6d8', 9 * s); fill(ctx, circ(x, y - 42 * s, 9 * s), '#e8d9ec');
}
// Half of the shadow's outline from the tip of the hood to the hem, [side, down], in two states: the coat on its hook, and the thing with its claws up. Between them only the arm swings, round the shoulder
const ARMPIT = [92, 140], HALF = {
  hood: [[0, -26, 1], [32, 0], [51, 42], [49, 82], [35, 107], [74, 121]],
  arm: [ // sleeve, three claws, sleeve
    [[112, 160], [126, 104]], [[124, 204], [178, 82]], [[134, 250], [228, 90]], [[140, 298], [264, 136]], [[142, 336], [278, 194]],
    [[142, 341], [300, 236]], [[141, 343], [322, 288]], [[139, 346, 1], [318, 346, 1]], [[136, 346], [300, 292]], [[133, 347], [280, 250]],
    [[130, 347], [285, 304]], [[126, 348, 1], [268, 372, 1]], [[123, 348], [262, 304]], [[119, 349], [255, 252]],
    [[114, 350], [245, 298]], [[110, 351, 1], [216, 350, 1]], [[107, 350], [227, 288]], [[104, 346], [236, 208]], [[95, 306], [221, 166]], [[86, 262], [196, 146]], [[78, 236], [148, 166]], [[70, 214], [90, 220]],
  ],
  // the arm that comes for you when it leans over the bed, from the shoulder
  over: [[24, -30], [68, -50], [106, -50], [128, -14], [128, 24], [138, 50], [143, 80], [134, 116, 1], [128, 84], [120, 56], [117, 88], [100, 128, 1], [101, 86], [104, 56], [92, 80], [66, 108, 1], [76, 72], [97, 28], [98, 0], [82, -14], [44, 8], [0, 84]],
  hem: [[80, 330], [100, 444], [40, 458]],
};
/** The shadow the coat throws: up = 0…1 how far it has risen, bend = 0…1 how far it leans over the bed, reach = 0…1 arms and claws. Returns the middle of the head */
export function risenShadow(ctx, x, floor, s, t, o = {}) {
  const { up = 1, bend = 0, reach = 0 } = o, H = 484, breathe = 1 + 0.012 * Math.sin(t * 2.1), rise = (0.64 + 0.36 * up) * breathe, N = 24, phi = (h) => bend * 1.62 * Math.max(0, h - 0.2) ** 1.15 + 0.02 * Math.sin(t * 1.9 + h * 3) * up, S0 = [[0, 0]];
  for (let i = 1; i <= N; i++) { const f = phi((i - 0.5) / N), l = H * rise / N; S0.push([S0[i - 1][0] - Math.sin(f) * l, S0[i - 1][1] - Math.cos(f) * l]); }
  floor += (1 - up) * H * s * 0.62; // it comes up from behind the bed
  // the figure is bent along its own spine: h = height from hem to head, a = distance to the side
  const warp = ([a, b, z]) => { const h = (458 - b) / H, i = clamp(Math.floor(h * N), 0, N - 1), v = h * N - i, p = [lerp(S0[i][0], S0[i + 1][0], v), lerp(S0[i][1], S0[i + 1][1], v)], f = phi(clamp(h)), w = a * (1 + 0.34 * (1 - h) * (1 - up)); return [x + (p[0] + w * Math.cos(f)) * s, floor + (p[1] - w * Math.sin(f)) * s, z]; };
  // an arm hangs from the shoulder: it turns with the back only in part, and it swings up between its two states
  const arm = (d) => {
    const e = clamp(reach * (d < 0 ? 1 : 0.94)), root = warp([d * ARMPIT[0], ARMPIT[1]]), back = phi((458 - ARMPIT[1]) / H), f = lerp(back, d < 0 ? 0.62 * back * (1 - bend) : 0.4 * back, e), long = 1 + 0.08 * bend;
    return HALF.arm.map(([p, q], i) => {
      const P0 = [p[0] - ARMPIT[0], p[1] - ARMPIT[1]], P1 = [q[0] - ARMPIT[0], q[1] - ARMPIT[1]], r = lerp(Math.hypot(...P0), Math.hypot(...P1) * long, e), w = lerp(Math.atan2(P0[1], P0[0]), Math.atan2(P1[1], P1[0]), e) + (p[2] ? 0.02 * e * Math.sin(t * 4.3 + i * 1.7 + d) : 0);
      let X = d * Math.cos(w) * r, Y = Math.sin(w) * r * lerp(rise, 1, e); if (d < 0 && bend > 0) { const [a, b] = HALF.over[i], u = E.sio(clamp(bend)) * e; X = lerp(X, -1.12 * a, u); Y = lerp(Y, 1.05 * b + (p[2] ? 5 * Math.sin(t * 4.3 + i * 1.7) : 0), u); }
      return [root[0] + (X * Math.cos(f) + Y * Math.sin(f)) * s, root[1] + (Y * Math.cos(f) - X * Math.sin(f)) * s, p[2]];
    });
  };
  const side = (d) => [...HALF.hood.map(([a, b, z]) => warp([d * a, b, z])), ...arm(d), ...HALF.hem.map(([a, b]) => warp([d * a, b]))], shape = blob([...side(1), ...side(-1).slice(1).reverse()]);
  fill(ctx, shape, o.col ?? '#0c0e36'); const head = warp([0, 46]); return { head, shape, tilt: -phi(0.85), s };
}
/** A slit of cyan light that opens: the thing you should not picture */
export function wakingSlit(ctx, x, y, w, open, turn = 0) {
  if (open <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(turn); wash(ctx, 0, 0, w * 2.6, '#37bde0', 0.75 * open, { sy: 0.8 }); const q = blob([[-w, 0, 1], [-w * 0.4, -w * 0.2 * open], [w * 0.4, -w * 0.2 * open], [w, 0, 1], [w * 0.4, w * 0.2 * open], [-w * 0.4, w * 0.2 * open]]);
  wire(ctx, q, '#8fe6ff', w * 0.13, 0.5 * open); fill(ctx, q, '#c9f6ff'); fill(ctx, blob([[-w * 0.7, 0, 1], [0, -w * 0.1 * open], [w * 0.7, 0, 1], [0, w * 0.1 * open]]), '#ffffff'); ctx.restore();
}
/** The room: spot = [x, y, r] of the light on the wall, lamp 0…1, shade = the shadow's o or null, cower 0…1 you pull the blanket up */
export const BEDROOM = { spot: [1030, 400, 650], lamp: [212, 640], pool: [720, 392, 640], hook: [1108, 150], shade: [1130, 900, 1.72] };
export function bedroom(ctx, t, o = {}) {
  const lamp = o.lamp ?? 0, [sx, sy, sr] = o.spot ?? BEDROOM.spot, moon = (o.moon ?? 1) * (1 - lamp), warm = o.warm ?? 0; let SH = null;
  ctx.fillStyle = grad(ctx, 0, -100, 0, 1000, '#0a0c38', [0.6, '#12144c'], '#0a0b34'); ctx.fillRect(-300, -300, 2520, 1700);
  // the light on the wall
  if (moon > 0) { const c = circ(sx, sy, sr); ctx.save(); ctx.globalAlpha *= moon; wash(ctx, sx, sy, sr * 1.7, mixc('#6f7fd8', '#ff9a5a', warm), 0.4); fill(ctx, c, gradR(ctx, sx, sy, sr, [0, mixc('#d5dcff', '#ffe0a8', warm)], [0.55, mixc('#a9b4f0', '#ffc07c', warm)], [1, mixc('#7a84d2', '#e0855a', warm)])); clipTo(ctx, c, () => { for (const [g, a] of [['#4d56b0', 1 - warm], ['#a8564c', warm]]) if (a > 0.003) speckR(ctx, sx, sy, sr * 1.04, sr * 0.42, g, 0.85 * a); if (o.shade) SH = risenShadow(ctx, ...BEDROOM.shade, t, o.shade); }); ctx.restore(); if (SH && o.slit > 0) wakingSlit(ctx, SH.head[0], SH.head[1], 70, o.slit * moon, SH.tilt); }
  if (lamp > 0) { const [px, py, pr] = BEDROOM.pool, c = circ(px, py, pr); ctx.save(); ctx.globalAlpha *= lamp; wash(ctx, px, py, pr * 1.6, '#c4684a', 0.4); fill(ctx, c, gradR(ctx, lerp(px, BEDROOM.lamp[0], 0.45), py + 60, pr * 1.35, [0, '#fff0c6'], [0.4, '#f9cd92'], [1, '#bd7674'])); clipTo(ctx, c, () => { speckR(ctx, px - 60, py + 20, pr * 1.12, pr * 0.5, '#7a4468', 0.8); }); ctx.restore(); ctx.save(); ctx.globalAlpha *= lamp; clipTo(ctx, circ(px, py, pr + 900), () => hungCoat(ctx, BEDROOM.hook[0], BEDROOM.hook[1], 1.22, { shadow: [44, 16], light: [-1, 0.2] })); ctx.restore(); }
  bedAndYou(ctx, t, lamp, moon, o.cower ?? 0, o.reachLamp ?? 0);
}
/** The back of your head on the pillow, the same one as at your desk, one ear up. a = how it lies, light from the wall at night, from the lamp later */
function bedHead(ctx, x, y, a, lamp, rim) {
  const b = (c0, c1) => tone(c0, c1, lamp), on = lamp > 0.5, c = Math.cos(a), n = Math.sin(a), at = (X, Y) => [(X * c + Y * n) / 0.62, (Y * c - X * n) / 0.62]; // at: a place as seen in the picture, from the middle of the head
  const head = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95), ear = blob([[104, -14], [128, -26], [142, 0], [128, 36], [102, 42]], 0.9);
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(0.62, 0.62);
  fill(ctx, ear, b('#8d6a88', '#dd9a68')); clipTo(ctx, ear, () => speck(ctx, 150, on ? -60 : 20, 100, 10, rim, 0.8));
  fill(ctx, head, b('#15174c', '#2c1f52'));
  clipTo(ctx, head, () => { for (let i = 0; i < 9; i++) line(ctx, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), b('#3c3e94', '#6d4a7a'), 2.8, { a: 0.4 }); speck(ctx, ...at(...(on ? [-96, -40] : [88, -62])), ...at(...(on ? [-6, -4] : [8, -2])), b('#aeb8f4', '#f0a468'), 0.95); K.crescent(ctx, head, ...(on ? at(-0.62, -0.2) : at(0.5, -0.36)), 7, rim, 0.8, { n: 3 }); });
  ctx.restore();
}
// your skin and your yellow sleeve with only the blue of the wall on them
const SKIN_BLUE = { ...K.skinIn(1), fill: '#b98a88', lit: '#ddd4ff', shade: '#4a3f7c', dark: '#1c1a4c', line: '#4c3868', nail: '#d3b5be', nailLit: '#f0eaff', rim: '#cfd6ff' };
const SLEEVE_BLUE = { ...K.SLEEVE.low, fill: '#c98f30', lit: '#e8cf9a', shade: '#4d3668', dark: '#2a2450', line: '#6a4a40', rim: '#d9dcff' };
function bedAndYou(ctx, t, lamp, moon, cower, reachLamp) {
  const rim = tone('#aeb8f4', '#ffd9a0', lamp), br = Math.sin(t * 1.5) * 4, b = (c0, c1) => tone(c0, c1, lamp), on = lamp > 0.5, [lx, ly] = BEDROOM.lamp, ball = [lx + 74, ly + 80 + 14 * reachLamp * (1 - lamp)];
  // night table and lamp
  fill(ctx, poly([[40, 800], [372, 800], [372, 1200], [40, 1200]]), b('#0e1040', '#3c2a5e')); fill(ctx, poly([[24, 782], [388, 782], [388, 806], [24, 806]]), b('#171a56', '#a8705c')); fill(ctx, ell(lx, 782, 60, 12), b('#12154a', '#5a3a62')); line(ctx, [[lx, 780], [lx, ly + 40]], b('#191c5c', '#c08a62'), 16);
  const sh = poly([[lx - 66, ly - 112], [lx + 66, ly - 112], [lx + 122, ly + 52], [lx - 122, ly + 52]]); if (lamp > 0) wash(ctx, lx, ly - 20, 460, '#ffd9a0', 0.85 * lamp, { op: 'source-over', core: 0.3 }); fill(ctx, sh, b('#1d2064', '#fffaea')); clipTo(ctx, sh, () => { speck(ctx, lx - 130, ly + 60, lx - 40, ly - 30, b('#0c0e3a', '#ffcf8c'), 0.8); speck(ctx, lx, ly - 120, lx, ly - 50, b('#0c0e3a', '#f7b877'), 0.7); });
  const cord = b('#aeb8f4', '#8c5a48'); line(ctx, [[ball[0], ly + 50], ball], cord, 4); fill(ctx, circ(ball[0], ball[1], 9), cord);
  // headboard, mattress, pillow
  const post = rrect(388, 628, 60, 620, 24), bedding = poly([[418, 842], [760, 842], [760, 1200], [418, 1200]]), pillow = blob([[452, 838], [424, 772], [472, 720], [600, 702], [724, 726], [756, 800], [700, 868], [560, 886]]);
  fill(ctx, bedding, b('#0c0f3e', '#4a2f5c')); line(ctx, [[418, 846], [700, 846]], b('#2b307c', '#caa090'), 9, { cap: 'butt' }); fill(ctx, post, b('#0b0d38', '#5c3a62')); clipTo(ctx, post, () => { speck(ctx, ...(on ? [380, 640, 420, 700] : [452, 640, 424, 680]), b('#6a74c0', '#ffc58c'), 0.7); speck(ctx, 420, 1120, 420, 860, b('#070926', '#33204a'), 0.8); });
  fill(ctx, pillow, b('#3a3f8a', '#f0d2b4')); clipTo(ctx, pillow, () => { speck(ctx, 760, 700, 590, 800, rim, 0.8 * Math.max(moon, 0.4)); speck(ctx, 520, 900, 560, 780, b('#14174e', '#a56e74'), 0.9); for (const q of [[[506, 800], [540, 812], [566, 838]], [[470, 770], [492, 790], [500, 822]]]) line(ctx, curveOpen(q, 6), b('#1b1f60', '#a56e74'), 5, { a: 0.6 }); });
  bedHead(ctx, 606 + 8 * cower, 704 + 24 * cower, -0.86 - 0.1 * cower, lamp, rim);
  // the blanket over shoulder, hip and feet, its hem turned over; you hold it from the far side
  const top = 752 - 34 * cower + br * 0.4, near = [[600, 1010], [612, 880], [640, top + 66], [676, top + 4], [724, top - 34 - 8 * cower], [790, top - 36 - 8 * cower], [872, top - 4]], light = on ? [-0.9, -0.45] : [0.55, -0.85], skin = on ? K.SKIN.you : SKIN_BLUE;
  const collar = blob([[634, top + 44], [650, top - 2], [688, top - 30], [724, top - 26], [726, top + 30], [676, top + 70]]); fill(ctx, collar, b('#c98f30', '#f1ab2c')); clipTo(ctx, collar, () => { speck(ctx, ...(on ? [640, top - 30, 690, top + 20] : [724, top - 40, 690, top + 10]), b('#e8cf9a', '#ffd566'), 0.9); line(ctx, curveOpen([[646, top + 14], [676, top - 10], [716, top - 14]], 6), b('#6a4a40', '#8f531c'), 4, { a: 0.7 }); });
  if (reachLamp > 0) { // the other arm comes out from under the blanket and finds the cord
    const s = 0.43, G = [lerp(760, ball[0], reachLamp), lerp(872, ball[1] - 2, reachLamp)], O = [G[0] - 52 * s, G[1] + 62 * s], W = [O[0] + 364 * s, O[1] + 38 * s];
    for (const [i, a] of [[0, 1 - lamp], [1, lamp]]) { if (a <= 0.004) continue; ctx.save(); ctx.globalAlpha *= i ? a : 1; stillHand(ctx, `4.37 cord ${i}`, 'pinch', O[0], O[1], s, s, { sleeve: false, m: i ? K.SKIN.you : SKIN_BLUE, light: i ? [-0.85, -0.5] : [0.5, -0.85] }); K.sleeve(ctx, W[0], W[1], 0.25, 68 * s, 92 * s, 460, { m: i ? K.SLEEVE.coat : SLEEVE_BLUE, light: i ? [-0.85, -0.5] : [0.5, -0.85], snap: false }); ctx.restore(); }
  }
  const hills = blob([[606, 1200, 1], ...near, [968, 750 + br * 0.5], [1060, 706 - 8 * cower + br * 0.7], [1150, 682 - 14 * cower + br], [1270, 702 - 8 * cower], [1420, 770], [1640, 742 - 14 * cower], [1800, 790], [2300, 812], [2300, 1200, 1]]);
  fill(ctx, hills, grad(ctx, 640, 0, 2000, 0, b('#262a76', '#7a4a78'), b('#14164c', '#33245e'))); clipTo(ctx, hills, () => { speck(ctx, 1200, 660, 1220, 820, rim, 0.75); speck(ctx, 760, top - 50, 800, top + 90, rim, 0.6); speck(ctx, 1500, 1100, 1500, 800, '#0a0b34', 0.9); for (const [a, c, d] of [[850, 790, 1010], [1010, 760, 1160], [1290, 716, 1420]]) line(ctx, curveOpen([[a, c], [lerp(a, d, 0.4), c + 70], [d, c + 210]], 6), b('#14164c', '#4a2f66'), 7, { a: 0.6 }); });
  wire(ctx, hills, rim, 3.5, 0.5);
  const inner = [[826, top - 22 - 6 * cower], [768, top + 6], [728, top + 44], [698, top + 104], [672, 900], [662, 1020], [668, 1200, 1]], hem = blob([[606, 1200, 1], ...near.slice(0, 6), ...inner]);
  fill(ctx, hem, b('#4e56a6', '#f3d6ba')); clipTo(ctx, hem, () => { speck(ctx, 660, 1160, 640, 850, b('#15184f', '#8a5570'), 0.95); speck(ctx, 820, top - 60, 716, top + 60, rim, 0.8); for (const [x0, y0, x1, y1] of [[690, 46, 664, 150], [716, 26, 700, 96], [650, 120, 636, 210]]) line(ctx, curveOpen([[x0, top + y0], [lerp(x0, x1, 0.3), top + lerp(y0, y1, 0.6)], [x1, top + y1]], 6), b('#20245f', '#b98580'), 4.5, { a: 0.55 }); }); line(ctx, curveOpen(inner, 8), b('#14164c', '#4a2f66'), 5, { a: 0.7 });
  // four fingers over the hem
  const edge = curveOpen(near.slice(2), 14), high = (x) => edge.reduce((m, p) => (Math.abs(p[0] - x) < Math.abs(m[0] - x) ? p : m))[1], tight = 4 * cower;
  for (const [i, x, len, r] of [[0, 692, 30, 9.6], [1, 713, 34, 10.8], [2, 735, 34, 10.8], [3, 757, 29, 10.2]]) { const y = high(x) + 1.2 * Math.sin(t * 9 + i) * cower; K.digit(ctx, [[x + 3, y - 9], [x + 1, y + 5], [x - 4 + i, y + len - 10 - tight]], [r, r * 0.98, r * 0.84], { m: skin, light, full: true, nail: { turn: 0.05, len: 1.3, over: 0.6 }, rimA: 0.6 }); }
}

// =====================================================================================================================
// L · THE HOSPITAL AT NIGHT (4.38), handed over to station 5 (5.01)
//
//   corridor(ctx, t, o)   draws the whole picture. t is the time of the film, it only moves ripples and shimmer, so the water simply goes on.
//     o.cam     camera for view(): { x, y, z, pitch, yaw, F, cx, cy } in metres. The corridor runs along Z, 3.6 m wide (X from -1.8 to 1.8), 2.8 m high, 30 m long
//     o.ring    { X, Z, r, a }        the ring of light on the floor: middle, radius of the lit water in metres, brightness 0…1 (it is the only light)
//     o.boat    { phase, rho, s, laps, a }  angle of the boat on its round (radians, 0 = to the right, turning left seen from above), radius of the round, scale (1 = 3.6 m), rings of the wake, 0…1 there
//     o.calls   [0…1, …]              the call lamps over the doors, left and right in turn, from near to far (CALLS of them)
//     o.discs   [0…1, 0…1]            two equal cyan discs at the far end (5.01: "two of them"), 0 = dark
//     o.end     (ctx, V) => …         anything of your own at the far end, drawn after the end wall
//     o.low     0…1                   the shade that lies over the bottom of the picture (0.35)
//   CORRIDOR_END          exactly the last picture of 4.38. boat.speed and callsAt(d) say how it goes on: d = seconds after the start of 5.01
//     e.g.  const d = t - R['5.01'], o = { ...CORRIDOR_END, boat: { ...CORRIDOR_END.boat, phase: CORRIDOR_END.boat.phase + d * CORRIDOR_END.boat.speed }, calls: CORRIDOR_END.callsAt(d) }; corridor(ctx, t, o);
// =====================================================================================================================
export const HOUSE = { w: 1.8, h: 2.8, len: 30, first: 1.55, pitch: 3.1, door: 1.18, tall: 2.12 };
export const CALLS = 18;
const doorZ = (i) => HOUSE.first + Math.floor(i / 2) * HOUSE.pitch + (i % 2 ? 1.2 : 0);
/** Which call lamps glow, d = seconds after the start of 5.01: one more every now and then, each blinks in its own time */
export const callsAt = (d) => Array.from({ length: CALLS }, (_, i) => { const from = [-3.0, -1.9, -2.45, -1.15, -2.15, -1.55, -0.75, -0.95, -0.35, -0.55, 1.2, 2.4, 3.4, 4.6, 6, 7, 8, 9][i], on = clamp((d - from) * 5); return on * (0.62 + 0.38 * Math.cos((d - from) * TAU / (1.5 + 0.13 * (i % 5)))); });
export const CORRIDOR_END = {
  cam: { x: 0.12, y: 1.55, z: 0, pitch: 0.115, yaw: 0, F: 1300, cx: 960, cy: 470 },
  ring: { X: 0, Z: 5.1, r: 1.5, a: 1 },
  boat: { phase: 4.05, rho: 1.04, s: 0.245, laps: 9, a: 1, speed: 1.55 },
  calls: callsAt(0), discs: [0, 0], callsAt,
};
export function corridor(ctx, t, o = {}) {
  const V = view(o.cam ?? CORRIDOR_END.cam), ring = o.ring ?? CORRIDOR_END.ring, bt = { ...CORRIDOR_END.boat, ...o.boat }, calls = o.calls ?? CORRIDOR_END.calls, H = HOUSE, A = ring.a, breathe = 1 + 0.03 * Math.sin(t * 2.3);
  const I = (X, Y, Z, R = 7.2) => step(A * breathe * clamp(1.12 - Math.hypot((X - ring.X) * 0.8, Y * 0.95, Z - ring.Z) / R) ** 1.5, 18), col = (dark, lit, i) => mixc(dark, lit, i), W0 = Math.max(0.25, V.z + 0.3);
  ctx.fillStyle = '#080a2c'; ctx.fillRect(-300, -300, 2520, 1700);
  // walls in pieces, so that the light falls off along them; dir = -1 for the picture in the polished floor
  const walls = (M, mirror) => {
    const far = mirror ? 0.55 : 1;
    face(ctx, M, [[-H.w, 0, H.len], [H.w, 0, H.len], [H.w, H.h, H.len], [-H.w, H.h, H.len]], '#1a2158'); // end wall with double doors
    if (!mirror) { face(ctx, M, [[-H.w, H.h, W0], [H.w, H.h, W0], [H.w, H.h, H.len], [-H.w, H.h, H.len]], [[0, H.h, W0 + 1], [0, H.h, H.len], '#0a0c33', '#141a4c']); for (let i = 0; i < 9; i++) { const z = 2.6 + i * 3.1, l = I(0, 2.2, z, 9); face(ctx, M, [[-0.62, H.h - 0.01, z], [0.62, H.h - 0.01, z], [0.62, H.h - 0.01, z + 1.25], [-0.62, H.h - 0.01, z + 1.25]], col('#161c56', '#6a5c86', l)); } }
    for (const d of [-1, 1]) {
      const x = d * H.w, n = mirror ? 20 : 40, dz = H.len / n; for (let i = 0; i < n; i++) { const z0 = i * dz, z1 = z0 + dz + 0.02; if (z1 < W0) continue; const a = Math.max(z0, W0), lh = I(x, 1.9, (z0 + z1) / 2, 6.4); face(ctx, M, [[x, 1.02, a], [x, 1.02, z1], [x, H.h, z1], [x, H.h, a]], [[x, 1.02, z0], [x, H.h, z0], col('#1c2364', '#c78a72', lh * 0.8), col('#10143f', '#3f3568', lh * 0.6)]); face(ctx, M, [[x, 0, a], [x, 0, z1], [x, 1.02, z1], [x, 1.02, a]], [[x, 0.5, z0], [x, 0.5, z1], col('#20286c', '#e8a878', I(x, 0.55, z0) * 0.88), col('#20286c', '#e8a878', I(x, 0.55, z1) * 0.88)]); }
      if (!mirror && A > 0) shimmer(ctx, M, x, ring, t, A);
      for (let i = CALLS - 1; i >= 0; i--) { if ((i % 2 ? 1 : -1) !== d) continue; doorway(ctx, M, x, d, doorZ(i), I, calls[i] ?? 0, mirror); }
      // the rail along the wall
      const gaps = Array.from({ length: CALLS }, (_, i) => i).filter((i) => (i % 2 ? 1 : -1) === d).map(doorZ), runs = [0, ...gaps.map((z) => z + H.door + 0.17)].map((z, i) => [z, (gaps[i] ?? H.len + 0.17) - 0.17]).filter(([a, b]) => b - a > 0.2);
      for (const [b0, b1] of runs.reverse()) { const n = Math.max(1, Math.round((b1 - b0) / 0.9)), xi = x - d * 0.07, tone2 = (z) => col('#39459a', '#ffd6a0', I(x, 0.7, z, 5.4) * far); if (b1 < W0 + 0.05) continue;
        if (!mirror) face(ctx, M, [[x, 0.7, Math.max(b0, W0)], [x, 0.7, b1], [x, 0.84, b1], [x, 0.84, Math.max(b0, W0)]], rgba('#0b0f3c', 0.28)); // its shadow on the wall
        for (let i = n - 1; i >= 0; i--) { const z0 = lerp(b0, b1, i / n), z1 = lerp(b0, b1, (i + 1) / n) + (i < n - 1 ? 0.01 : 0); if (z1 < W0) continue; const a = Math.max(z0, W0); face(ctx, M, [[xi, 0.84, a], [xi, 0.84, z1], [xi, 0.98, z1], [xi, 0.98, a]], [[xi, 0.84, z0], [xi, 0.84, z1], tone2(z0), tone2(z1)]); }
        if (b0 > W0) face(ctx, M, [[x, 0.84, b0], [xi, 0.84, b0], [xi, 0.98, b0], [x, 0.98, b0]], col('#262f7c', '#c48a78', I(x, 0.7, b0, 5.4) * far)); // the end that faces us
      }
      face(ctx, M, [[x, 0, W0], [x, 0, H.len], [x, 0.12, H.len], [x, 0.12, W0]], '#0e1240');
    }
  };
  const Mir = { ...V, p: (X, Y, Z) => V.p(X, -Y, Z), cut: (q) => V.cut(q.map(([X, Y, Z]) => [X, -Y, Z])) };
  walls(Mir, true);
  // polished floor: the mirror shows through a dark film; the ring lights it
  face(ctx, V, [[-H.w, 0, W0], [H.w, 0, W0], [H.w, 0, H.len], [-H.w, 0, H.len]], null, [], () => {
    const n = V.p(0, 0, H.len), m = V.p(0, 0, Math.max(W0, 0.9)); ctx.fillStyle = grad(ctx, 0, n[1], 0, Math.min(1200, m[1]), rgba('#1c2560', 0.5), [0.3, rgba('#121a52', 0.74)], rgba('#0a0e38', 0.9)); ctx.fillRect(-300, n[1] - 2, 2520, 1700);
    const c = V.p(ring.X, 0, ring.Z), sy = Math.max(0.12, Math.sin(Math.atan2(V.y, ring.Z - V.z))); wash(ctx, c[0], c[1], 5.2 * c[2], '#e08a4c', 0.5 * A * breathe, { sy: sy * 1.25 }); wash(ctx, c[0], c[1], 2.7 * c[2], '#ffc27a', 0.5 * A * breathe, { sy: sy * 1.15 });
    for (let i = 0; i < 12; i++) { const z = 0.5 + i * 2.4, a = V.p(-H.w, 0, z), b = V.p(H.w, 0, z); if (a[3] > 0.3) line(ctx, [a, b], '#070a2c', Math.max(1, 0.012 * a[2]), { a: 0.35 }); }
  });
  walls(V, false);
  // the far end
  const ex = (X, Y) => V.p(X, Y, H.len - 0.02); for (const d of [-1, 1]) { const q = [ex(d * 0.04, 0), ex(d * 1.02, 0), ex(d * 1.02, 2.2), ex(d * 0.04, 2.2)]; fill(ctx, poly(q), '#262e78'); const c = ex(d * 0.53, 1.5), on = (o.discs ?? [0, 0])[d < 0 ? 0 : 1]; fill(ctx, circ(c[0], c[1], 0.24 * c[2]), '#0b0e38'); if (on > 0) K.machine(ctx, c[0], c[1], 0.36 * c[2], t, { think: 0.7, on }); }
  if (o.end) o.end(ctx, V);
  gurney(ctx, V, I);
  lightPool(ctx, V, ring, bt, t, A);
  dripStand(ctx, V, I, t);
  shadeLow(ctx, o.low ?? 0.35);
}
/** Light from the water that wanders over the wall: a net of bright seams, its cells swell and shrink like the waves that bend the light */
const NET = { cols: 15, rows: 8, dz: 0.4, dy: 0.27 };
function shimmer(ctx, V, x, ring, t, A) {
  if (A <= 0) return;
  const { cols, rows, dz, dy } = NET, side = Math.sign(x) * 0.012, at = (c, r) => { const n = c * 31 + r * 17 + (x > 0 ? 500 : 0), a = rn(n) * TAU, b = rn(n + 3) * TAU; return [ring.Z + (c - (cols - 1) / 2) * dz + 0.13 * (rn(n + 7) - 0.5) + 0.1 * Math.sin(t * 0.62 + a) + 0.05 * Math.sin(t * 1.13 + b), 0.2 + r * dy + 0.1 * (rn(n + 9) - 0.5) + 0.085 * Math.sin(t * 0.71 + b) + 0.035 * Math.sin(t * 1.31 + a)]; };
  const P0 = Array.from({ length: cols }, (_, c) => Array.from({ length: rows }, (_, r) => at(c, r))), LV = 8, seams = Array.from({ length: LV }, () => []);
  const seam = (a, b, n) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], a0 = clamp(1.15 - Math.abs(m[0] - ring.Z) / 2.9) * clamp(1.12 - m[1] / 1.95) * (0.78 + 0.22 * Math.sin(t * 0.9 + n * 2.1)); if (a0 <= 0.03) return; const bend = 0.16 * Math.sin(n * 1.7 + t * 0.5), nx = -(b[1] - a[1]) * bend, ny = (b[0] - a[0]) * bend, pts = []; for (let k = 0; k <= 5; k++) { const u = k / 5, h = 4 * u * (1 - u), q = V.p(x - side, Math.max(0.13, lerp(a[1], b[1], u) + ny * h), lerp(a[0], b[0], u) + nx * h); if (q[3] < 0.3) return; pts.push(q); } seams[Math.min(LV - 1, Math.floor(a0 * LV))].push(pts); };
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { if (c + 1 < cols) seam(P0[c][r], P0[c + 1][r], c * 9 + r * 4); if (r + 1 < rows && (c + r) % 2 === 0) seam(P0[c][r], P0[c][r + 1], c * 5 + r * 11 + 2); }
  const k = V.p(x, 0.6, ring.Z)[2]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  seams.forEach((list, i) => { if (!list.length) return; const a = A * (i + 0.6) / LV; ctx.beginPath(); for (const q of list) { ctx.moveTo(q[0][0], q[0][1]); for (let n = 1; n < q.length; n++) ctx.lineTo(q[n][0], q[n][1]); } for (const [col, w, b] of [['#ff9f58', 0.1, 0.1], ['#ffc88c', 0.042, 0.17], ['#fff0d0', 0.013, 0.42]]) { ctx.strokeStyle = rgba(col, b * a); ctx.lineWidth = Math.max(1.3, w * k); ctx.stroke(); } });
  ctx.restore();
}
function doorway(ctx, V, x, d, z0, I, call, mirror) {
  const H = HOUSE, z1 = z0 + H.door, m = (z0 + z1) / 2; if (V.p(x, 1, z1)[3] < 0.4) return;
  const li = I(x, 1, m), inn = x + d * 0.14, a0 = Math.max(z0, V.z + 0.28), k = V.p(x, 1, m)[2], fr = (y0, y1, a, b, c) => face(ctx, V, [[x - d * 0.012, y0, Math.max(a, V.z + 0.28)], [x - d * 0.012, y0, b], [x - d * 0.012, y1, b], [x - d * 0.012, y1, Math.max(a, V.z + 0.28)]], c), frame = mixc('#39459a', '#f0b88a', li * 0.8);
  face(ctx, V, [[x, 0, a0], [x, 0, z1], [x, H.tall, z1], [x, H.tall, a0]], '#0b0f3c'); face(ctx, V, [[inn, 0, Math.max(z0 + 0.03, V.z + 0.28)], [inn, 0, z1], [inn, H.tall, z1], [inn, H.tall, Math.max(z0 + 0.03, V.z + 0.28)]], [[inn, 0, m], [inn, H.tall, m], mixc('#2a3384', '#d89a78', li * 0.7), mixc('#1d246a', '#7a5a7c', li * 0.6)], k > 90 && !mirror ? [[[inn, 0, z0], [inn, H.tall * 0.6, z1], '#0e1244', 0.6]] : []);
  if (!mirror && k > 60) { const g = (y0, y1, z2, z3, c) => face(ctx, V, [[inn - d * 0.01, y0, Math.max(z2, V.z + 0.28)], [inn - d * 0.01, y0, z3], [inn - d * 0.01, y1, z3], [inn - d * 0.01, y1, Math.max(z2, V.z + 0.28)]], c); g(1.28, 1.82, z0 + 0.8, z0 + 0.98, mixc('#101548', '#4a3a68', li)); g(0.98, 1.05, z0 + 0.12, z0 + 0.34, mixc('#5a66b8', '#ffe0b0', li)); g(0.02, 0.26, z0 + 0.06, z1 - 0.06, mixc('#38439a', '#c99a86', li * 0.8)); }
  fr(0, H.tall + 0.09, z0 - 0.09, z0, frame); fr(0, H.tall + 0.09, z1, z1 + 0.09, frame); fr(H.tall, H.tall + 0.09, z0 - 0.09, z1 + 0.09, frame);
  // the call lamp over the door
  const c = V.p(x - d * 0.09, H.tall + 0.27, m), r = 0.105 * c[2]; if (c[3] < 0.5) return;
  if (!mirror) { fill(ctx, rrect(c[0] - r * 1.25, c[1] - r * 0.62, r * 2.5, r * 1.3, r * 0.3), '#1a2060'); fill(ctx, ell(c[0], c[1], r, r * 0.86), mixc('#4a4a86', '#ffc46e', call)); if (call > 0.02) { fill(ctx, ell(c[0], c[1], r * 0.55, r * 0.45), rgba('#fff3cf', call)); wash(ctx, c[0], c[1], r * 9, '#ff9f4a', 0.55 * call); wash(ctx, c[0], c[1], r * 3.2, '#ffd890', 0.6 * call); } } else if (call > 0.02) { wash(ctx, c[0], c[1], r * 5, '#ffa855', 0.95 * call, { sy: 1.9 }); }
}
/** A bed that stands by the left wall, and nobody in it */
function gurney(ctx, V, I) {
  const X0 = -1.62, X1 = -0.86, Z0 = 8.2, Z1 = 10.2, l = I(-1.2, 0.7, 8.4), bar = (a, b, w, c) => line(ctx, [V.p(...a), V.p(...b)], c, w * V.p(...a)[2]), m = mixc('#2f3a8c', '#e8b088', l); if (V.p(X1, 0.7, Z0)[3] < 0.5) return;
  for (const [x, z] of [[X0, Z1 - 0.2], [X1, Z1 - 0.2], [X0, Z0 + 0.2], [X1, Z0 + 0.2]]) { bar([x, 0.6, z], [x, 0.1, z], 0.045, m); const p = V.p(x, 0.07, z); fill(ctx, circ(p[0], p[1], 0.07 * p[2]), '#0a0d36'); }
  box3(ctx, V, [X0, X1, 0.58, 0.66, Z0, Z1], { left: '#141a50', right: mixc('#1c2463', '#b97f6c', l), front: mixc('#27307a', '#d89878', l), top: '#39459a' }); box3(ctx, V, [X0 + 0.02, X1 - 0.02, 0.66, 0.8, Z0 + 0.04, Z1 - 0.04], { left: '#39459a', right: mixc('#4a57ac', '#e8c0a4', l), front: mixc('#5a67bc', '#ffe0bc', l), top: mixc('#6a78cc', '#f4d6bc', l * 0.8) });
  for (const x of [X0, X1]) { bar([x, 0.68, Z0 + 0.3], [x, 1.06, Z0 + 0.3], 0.03, m); bar([x, 0.68, Z1 - 0.5], [x, 1.06, Z1 - 0.5], 0.03, m); bar([x, 1.06, Z0 + 0.3], [x, 1.06, Z1 - 0.5], 0.035, m); }
}
/** Drip stand, large and dark in front on the right */
function dripStand(ctx, V, I, t) {
  const X = 1.02, Z = 2.75, p = (x, y) => V.p(X + x, y, Z), k = p(0, 1)[2]; if (p(0, 1)[3] < 0.5) return;
  const lit = I(X, 0.6, Z), dark = '#0c0f3c', w = 0.03 * k, edge = mixc('#4a57b4', '#ffcf94', 0.35 + 0.6 * lit), sw = 0.012 * Math.sin(t * 0.8);
  for (const a of [-0.32, -0.16, 0.12, 0.3]) { line(ctx, [p(0, 0.16), V.p(X + a, 0.05, Z + (Math.abs(a) < 0.2 ? -0.24 : 0.06))], dark, w * 1.3); const f = V.p(X + a, 0.035, Z + (Math.abs(a) < 0.2 ? -0.24 : 0.06)); fill(ctx, circ(f[0], f[1], 0.045 * k), '#070a2c'); }
  line(ctx, [p(0, 0.12), p(0, 1.98)], dark, w * 1.2); line(ctx, [[p(0, 0.2)[0] - w * 0.42, p(0, 0.2)[1]], [p(0, 1.96)[0] - w * 0.42, p(0, 1.96)[1]]], edge, w * 0.24, { a: 0.95 }); line(ctx, curveOpen([p(-0.24, 1.9), p(-0.2, 1.97), p(0, 1.98), p(0.2, 1.97), p(0.24, 1.9)], 5), dark, w); line(ctx, curveOpen([p(-0.24, 1.905), p(-0.2, 1.985), p(0, 1.995)], 5), edge, w * 0.24, { a: 0.8 });
  const b = (x, y) => p(-0.22 + x + sw * (1.9 - y), y), bag = blob([b(-0.11, 1.86), b(0.11, 1.86), b(0.13, 1.7), b(0.115, 1.46), b(0, 1.4), b(-0.115, 1.46), b(-0.13, 1.7)]); fill(ctx, bag, '#2a3584'); clipTo(ctx, bag, () => { const a = b(-0.14, 1.5), c = b(0.06, 1.6); speck(ctx, a[0], a[1], c[0], c[1], mixc('#8f9cf0', '#ffd9a6', 0.3 + 0.7 * lit), 0.95); const y = b(0, 1.72); ctx.fillStyle = rgba('#141a56', 0.55); ctx.fillRect(y[0] - 200, y[1] - 300, 400, 300); }); wire(ctx, bag, edge, w * 0.2, 0.6);
  line(ctx, curveOpen([b(0, 1.4), b(0.004, 1.16), p(-0.21, 0.84), p(-0.17, 0.58), p(-0.07, 0.6), p(-0.004, 0.76)], 8), mixc('#39459a', '#d8a888', lit), w * 0.36);
}
/** The lit water on the floor, the rings the boat has drawn, and the boat */
function lightPool(ctx, V, ring, bt, t, A) {
  if (A <= 0) return;
  const M = (r, a) => V.p(ring.X + r * Math.cos(a), 0.002, ring.Z + r * Math.sin(a)), disc = (r, n = 80) => poly(Array.from({ length: n }, (_, i) => M(r, i / n * TAU))), c = V.p(ring.X, 0, ring.Z), R = ring.r * c[2], n = V.p(ring.X, 0, ring.Z - ring.r), f = V.p(ring.X, 0, ring.Z + ring.r), sy = Math.abs(n[1] - f[1]) / 2 / R, my = (n[1] + f[1]) / 2;
  ctx.save(); ctx.globalAlpha *= A;
  wash(ctx, c[0], my, R * 1.75, '#ffb768', 0.5, { sy: sy * 1.3, core: 0.55 }); fill(ctx, disc(ring.r), '#123c74'); clipTo(ctx, disc(ring.r), () => {
    ctx.save(); ctx.translate(c[0], my); ctx.scale(1, sy); ctx.fillStyle = gradR(ctx, 0, 0, R, [0, '#17568c'], [0.5, '#2a7f9f'], [0.8, '#56aab0'], [0.88, '#e6bd8c'], [0.95, '#ffe0ac'], [1, '#fff3d6']); ctx.fillRect(-1.2 * R, -1.2 * R, 2.4 * R, 2.4 * R); ctx.restore(); speckR(ctx, c[0], my, R * 1.0, R * 0.74, '#fff3d6', 0.85, { sy }); speckR(ctx, c[0], my, R * 0.05, R * 0.6, '#0f3f78', 0.5, { sy });
    for (let i = 0; i < 6; i++) { const u = ((t * 0.16 + i / 6) % 1 + 1) % 1; ctx.save(); ctx.globalAlpha *= 0.4 * Math.sin(u * Math.PI); wire(ctx, disc(0.12 + (ring.r - 0.12) * u, 60), '#dff6f0', Math.max(1.2, 0.012 * c[2])); ctx.restore(); }
  });
  wire(ctx, disc(ring.r), '#fff1cf', Math.max(2, 0.026 * c[2]), 0.95);
  if (bt.a > 0) { // the wake: rings of light that wander, the newest brightest
    ctx.save(); ctx.globalAlpha *= bt.a; const at = (w) => { const f2 = w / LAPS, dr = bt.rho * 0.13; return V.p(ring.X + bt.rho * Math.cos(w) + dr * Math.cos(f2 + 2.2), 0.004, ring.Z + bt.rho * Math.sin(w) + dr * Math.sin(f2 + 2.2)); };
    const loop = (w0, w1, col, w, a) => { const m = Math.ceil((w1 - w0) * 9), q = Array.from({ length: m + 1 }, (_, i) => at(lerp(w0, w1, i / m))); line(ctx, q, col, w, { a }); };
    const k = c[2]; loop(bt.phase - TAU * bt.laps, bt.phase - TAU, '#ffe9bd', Math.max(1.5, 0.014 * k), 0.42); for (let i = 5; i >= 1; i--) loop(bt.phase - TAU * i / 5, bt.phase, '#fff6dc', Math.max(2, 0.018 * k), 0.24); loop(bt.phase - 1.1, bt.phase, '#ffffff', 0.035 * k, 0.75);
    const p = [ring.X + bt.rho * Math.cos(bt.phase), ring.Z + bt.rho * Math.sin(bt.phase)], dr = bt.rho * 0.13, f2 = bt.phase / LAPS, X = p[0] + dr * Math.cos(f2 + 2.2), Z = p[1] + dr * Math.sin(f2 + 2.2), s = V.p(X, 0, Z); fill(ctx, ell(s[0] + 4, s[1] + 5, 1.8 * bt.s * s[2], 0.5 * bt.s * s[2]), rgba('#0a1f4a', 0.45));
    boat(ctx, V, X, Z, bt.phase + Math.PI / 2, bt.s, t, { machine: 1, light: [ring.X, 0.2, ring.Z], y: 0.012 + 0.006 * Math.sin(t * 4), pitch: 0.05, roll: 0.05 * Math.sin(t * 3) }); ctx.restore();
  }
  ctx.restore();
}
