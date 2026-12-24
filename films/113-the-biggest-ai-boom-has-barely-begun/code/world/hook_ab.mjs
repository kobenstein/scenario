// world/hook_ab.mjs · film 113 · 0:00 to 0:12, one take. The thumbnail comes alive: under the words, out of the harbour, to five people you know.
import { V, M, clamp, lerp, smooth, ease, curve, spring, wander, prog, SHADOW, MIRROR, MAIN, ALL, lin } from '../../../../engine/index.mjs';
import { MT, C, CL } from './look.mjs';
import * as H from './harbour.mjs';
import * as Y from './you.mjs';
import * as P from './people.mjs';
import * as T from './type.mjs';
import * as WA from './water.mjs';
const D = Math.PI / 180;
// ---------- the way of the camera: one curve, never quite still ----------
const cam = curve([[-.5, [0, 2.36, -.65], 'go'], [0, [0, 2.35, -.35]], [1.8, [0, 2.30, .75]], [3.4, [0, 2.18, 2.6]], [4.5, [.6, 1.88, 7.4]], [5.5, [3.7, 1.52, 13.0]], [6.4, [6.6, 1.32, 16.4]], [7.3, [7.6, 1.26, 17.7]], [8.6, [8.15, 1.28, 18.5]], [9.9, [8.8, 1.38, 19.35]], [10.8, [9.3, 1.45, 19.95]], [11.56, [9.72, 1.26, 20.55]], [12.4, [10.2, .74, 21.9], 'go']]);
const lens = curve([[0, [1700, 655, 960]], [3.6, [1700, 655, 960]], [5.4, [1760, 632, 990]], [7.2, [1900, 604, 1040]], [9.9, [1935, 640, 1000]], [12.4, [1935, 640, 980], 'go']]);
const sunR = curve([[0, .200], [3.4, .203], [7.0, .345], [12.4, .385, 'go']]);
const yaw = curve([[0, 0], [4.2, 0], [5.3, 5.5], [6.6, 1.2], [7.6, 0], [10.8, 0], [12.4, -2.5]]), pitch = curve([[0, 0], [10.70, 0], [11.10, -2.2], [11.56, -8.6], [12.0, -11.5], [12.4, -11.0]]), roll = curve([[0, 0], [4.2, 0], [5.2, -1.5], [6.6, .3], [7.8, 0], [10.7, 0], [11.5, .8], [12.4, 0]]);
// ---------- the way of the boat, and its strokes ----------
const way = curve([[-3, [0, 13.6], 'go'], [0, [0, 16.9]], [2.4, [.15, 19.3]], [4.2, [1.35, 21.2]], [6.2, [4.55, 23.2]], [8, [5.85, 23.75]], [12.4, [6.15, 23.9], 'go']]);
const beats = [-1.35, .95, 3.15, 5.0]; const len = [2.3, 2.2, 1.85, 1.9];                    // start and length of every stroke; after the last one the oars rest
function strokeAt(t) { for (let i = 0; i < beats.length; i++) if (t < beats[i] + len[i]) return { u: clamp((t - beats[i]) / len[i]), i, rest: 0 }; const e = beats.at(-1) + len.at(-1); return { u: 1, i: beats.length, rest: ease.inOut((t - e) / .9) }; }
const heading = (t) => { const a = way(t - .25), b = way(t + .25); return Math.atan2(b[0] - a[0], b[1] - a[1]); };
const hd = (t) => { let s = 0; for (const d of [-.5, -.25, 0, .25, .5]) s += heading(Math.min(t, 7.4) + d) / 5; return s; };
export function boatAt(t) { const p = way(t), s = strokeAt(t), d = Math.sin(clamp(s.u / .44) * Math.PI) * (s.rest ? 0 : 1), h = hd(t), surge = (s.u < .44 ? smooth(0, .44, s.u) : 1 - smooth(.44, 1, s.u)) * .16 * (1 - s.rest); return M.mul(M.at(p[0] + Math.sin(h) * surge, .025 * wander(t * .9, 3) + .012 * d, p[1] + Math.cos(h) * surge), M.ry(h), M.rx(-.022 * d + .010 * wander(t, 5)), M.rz(.022 * wander(t * .8, 8))); }
// where and when blades enter and leave the water: rings stay there while the boat moves on
const DIPS = beats.flatMap((b, i) => [[b + .03 * len[i], .62], [b + .43 * len[i], -.60]].flatMap(([t, sw]) => [1, -1].map((s) => { const p = M.p(boatAt(t), Y.oar(s, sw, 1).blade); return [t, p[0], p[2], sw > 0 ? .10 : .13]; })));
const DRIPS = [1, -1].flatMap((s) => [0, 1, 2, 3, 4].map((k) => { const t = 7.15 + k * .42 + (s > 0 ? 0 : .17), p = M.p(boatAt(t), Y.oar(s, .10, 0, .9).blade); return [t, p[0], p[2], .035 / (1 + k * .5)]; }));

// the hand that counts: from one to the next, resting on the two who use it
const TAPS = [[7.20, 0], [7.36, 1], [7.50, 2], [7.64, 3], [8.44, 4]], finger = curve([[7.0, -.3], [7.20, 0], [7.30, .1], [7.36, 1], [7.45, 1.1], [7.50, 2], [7.58, 2.1], [7.64, 3], [8.22, 3.03], [8.44, 4], [9.4, 4.05]]);
const local = (m, p) => { const d = V.sub(p, M.O(m)); return [V.dot(d, M.X(m)), V.dot(d, M.Y(m)), V.dot(d, M.Z(m))]; };
function pointing(t, m) { const k = clamp((t - 6.78) / .46) * (1 - clamp((t - 8.74) / .52)); if (k <= 0) return null; let tap = 0; for (const [q] of TAPS) tap += Math.exp(-(((t - q - .03) / .055) ** 2)); return { p: local(m, [Q.first + finger(t) * Q.step, W.y + 1.25, W.z + .8]), k, tap }; }
export const Q = { mole: { x0: 4.85, z: 27.0, y: 1.15 }, first: 5.95, step: 1.02 };
const W = Q.mole, at = (i, dz) => ({ x: Q.first + i * Q.step, y: W.y, z: W.z + .75 + dz });
// the app: comes out of the telephone on "use", loses its light on "unopened", and hits the water on "count" (11.56)
const APP = { a: [Q.first + 4 * Q.step - .13, W.y + 1.46, W.z + .62], b: [Q.first + 4 * Q.step + .40, W.y + 2.14, W.z + .10], size: .34, open: 8.42, grey: 10.44, hit: 11.56, vx: .82, vz: -1.45 }; APP.fall = APP.hit - Math.sqrt((APP.b[1] - .10) / 4.905); APP.at = [APP.b[0] + APP.vx * (APP.hit - APP.fall), APP.b[2] + APP.vz * (APP.hit - APP.fall)];
// the app itself: a rounded plate with a spark, unit size. k: 1 lit .. 0 grey
export function appTile(g, m, k) {
  const plate = g.mesh('app.plate', (G) => { const r = [], n = 4.2; for (const [z, s] of [[.13, .90], [.13, .97], [.10, 1.0], [-.10, 1.0], [-.13, .97], [-.13, .90]]) r.push({ o: [0, 0, z], x: [s, 0, 0], z: [0, s, 0], n }); G.loft(r, { seg: 40 }); });
  g.draw(plate, m, { dark: '#0a1846', mid: '#3a63c8', lit: '#ffd27a', hot: '#fff', amb1: .8, key: 1.2, rim: 1.4, stip: .5, haze: .1, emi: [.10 * k, .42 * k, .62 * k] });
  g.draw(g.mesh('app.spark', (G) => { const p = []; for (let i = 0; i < 48; i++) { const b = i / 48 * Math.PI * 2, c = Math.cos(b), s = Math.sin(b), rr = .70 / (Math.abs(c) ** .62 + Math.abs(s) ** .62) ** (1 / .62) * 1.0; p.push([c * rr, s * rr]); } G.extrude(p.reverse(), M.at(0, 0, -.165), .05); }), m, { unlit: 1, emi: [lerp(.20, .95, k), lerp(.26, 1.0, k), lerp(.45, 1.0, k)], hot: [lerp(.16, .72, k), lerp(.22, .96, k), lerp(.40, 1.0, k)], stip: .4, haze: 0 }, MIRROR | MAIN);
  g.draw(g.mesh('app.dot', (G) => G.ell(M.at(.80, .80, -.10), [.25, .25, .12], { seg: 20, rows: 10 })), m, { dark: '#5a3410', mid: '#c98a2a', lit: '#ffd27a', unlit: k > .5 ? 1 : 0, emi: '#ffd98a', hot: '#ffae2e', stip: .3, haze: 0 }, MIRROR | MAIN);
}
function tile(g, t) { if (t < APP.open) return null; const w = (t - APP.open) / .70, a = ease.back(w, 1.5), up = ease.out(w), gr = Math.round(smooth(APP.grey, APP.grey + .26, t) * 16) / 16, q = Math.max(0, t - APP.fall), hop = smooth(APP.fall - .26, APP.fall - .10, t) * smooth(APP.fall + .02, APP.fall - .08, t), hang = .035 * Math.sin(t * 2.1) * (1 - gr);
  const x = lerp(APP.a[0], APP.b[0], up) + APP.vx * q, y = lerp(APP.a[1], APP.b[1], up) + .22 * Math.sin(Math.PI * up) * (1 - up) + hang + .05 * hop - 4.905 * q * q, z = lerp(APP.a[2], APP.b[2], up) + APP.vz * q, rx = -.08 + 1.0 * q * q, rz = -.12 * gr - .9 * q - 1.2 * q * q; if (y < -.7) return { gone: 1 };
  const m = M.mul(M.at(x, y, z), M.rz(rz), M.rx(rx), M.ry(.20 * Math.sin(t * 1.3) * (1 - gr) + 1.0 * q), M.scale(a * APP.size)), k = 1 - gr;
  appTile(g, m, k);
  if (k > 0) g.dots([[x, y, z + .05, 1.25 * up, .10, .42, .60, .75 * k, 1, 0, 0]], { add: true }); return { p: [x, y, z - .3], k: k * a }; }

export const ENVK = { glow1: [.34, .13, .012, 20], glow2: [.034, .015, .010, 7], glow3: [.000, .006, .040, 1.4], disc0: '#ffeb96', disc1: '#f6b22e', zen: '#060a28', mid: '#0b1a5c', hor: '#1c3a9c', skyH: [1.5, 3.2], wDeep: '#081040', wLight: '#2348b0', wGlit: 6, wRefl: 1, hazeK: 9, hazeWarm: '#c98a3a', hazeCool: '#1b3694', hazeD: .003 };
export function scene(t, g) {
  const p = cam(t), l = lens(t), R = sunR(t), el = -.492 * R; const br = .012;
  g.camera({ pos: [p[0] + br * wander(t * .7, 1), p[1] + br * wander(t * .9, 2), p[2]], yaw: yaw(t) * D, pitch: pitch(t) * D, roll: roll(t) * D, f: l[0], cy: l[1], cx: l[2] });
  g.env({ ...ENVK, sun: [0, lerp(.07, .11, smooth(4, 7, t)), 1], disc: [0, Math.sin(el), Math.cos(el)], discR: R });
  const far = smooth(4.4, 6.4, t); g.shadowBox([lerp(0, 7, far), .5, lerp(13, 25, far)], lerp(19, 9, far));
  H.hills(g, [[-150, 330, 62, 40], [-95, 300, 38, 19], [150, 330, 60, 38], [98, 300, 36, 17], [-210, 360, 60, 52], [215, 360, 62, 50], [-300, 380, 70, 34], [300, 380, 70, 36]]);
  // left bank
  H.boat(g, 'punt', { x: -2.75, z: 4.9, head: 62 * D, seed: 7, t }); H.boat(g, 'trawler', { x: -5.5, z: 8.2, head: 74 * D, seed: 1, t }); H.boat(g, 'cutter', { x: -5.3, z: 13.4, head: 60 * D, seed: 2, t, lit: true }); H.boat(g, 'punt', { x: -4.2, z: 17.6, head: 80 * D, seed: 11, t }); H.boat(g, 'sloop', { x: -7.8, z: 20.5, head: 82 * D, seed: 3, t }); H.boat(g, 'trawler', { x: -10.5, z: 25, head: 66 * D, seed: 9, t });
  for (const [x, z, h] of [[-3.4, 10.6, 1.7], [-3.9, 11.3, 2.0], [-5.1, 16.0, 1.8], [-6.2, 23, 2.1], [-7, 23.8, 1.8]]) H.post(g, x, z, h, t);
  H.quay(g, 'a', M.at(-18.3, .5, 36), [6.6, 1.7, 2.6], t); H.lighthouse(g, -14.0, 2.2, 36, .98, t);
  // right bank: ends early, there the way out opens
  H.boat(g, 'cutter', { x: 5.3, z: 7.9, head: -74 * D, seed: 4, t }); H.boat(g, 'trawler', { x: 10.6, z: 12.4, head: -78 * D, seed: 5, t, lit: true }); for (const [x, z, h] of [[3.35, 8.9, 1.8], [7.4, 11.0, 2.0]]) H.post(g, x, z, h, t);
  H.mole(g, W); H.lighthouse(g, 15.4, W.y, W.z + 1.4, .80, t + 2);
  // the words stand over the water; the way leads under them
  const S = { z: 21.5, y: 4.50 + 5.8 * ease.in((t - 3.55) / 1.45), h: 2.40 }, w1 = T.width('AI BOOM:') * S.h, w2 = T.width('BARELY BEGUN') * S.h; { const m = M.at(0, S.y + .02 * wander(t * .6, 6), S.z), lift = 1; T.line(g, 'AI BOOM:', m, -w1 / 2, S.h * 1.11, S.h, { top: '#fffce6', low: '#fff0b4', glow: .40, a: lift }); T.line(g, 'BARELY BEGUN', m, -w2 / 2, 0, S.h, { top: '#ffd65a', low: '#f9b01f', glow: .34, glowCol: '#ff9a1a', a: lift }); }
  // you
  const b = boatAt(t), s = strokeAt(t), k = Y.stroke(s.u), re = s.rest, sw = lerp(k.sw, .10, re); Y.hull(g, b); Y.oars(g, b, { ...k, sw, feather: lerp(k.feather, .9, re) }, re * .9); const drive = s.rest ? 0 : k.sw < 0 || k.drive ? clamp((.62 - k.sw) / 1.28) : 0; const lean = lerp(-.13, .36, s.u < .44 ? ease.inOut(s.u / .44) : 1 - ease.inOut((s.u - .44) / .50)); const pt = pointing(t, b);
  Y.rower(g, b, { sw, dip: k.dip, rest: re * .9, pitch: lerp(lean, .03, re), look: .34 * smooth(4.6, 6.2, t) - .10 * smooth(7.1, 7.3, t) + .22 * smooth(7.3, 8.5, t), nod: .02, t, point: pt, breath: Math.sin(t * 1.8) });
  const h = hd(t), fr = M.p(b, [0, 0, 1.5]), sp = 1 - .75 * smooth(5.8, 8.2, t); g.wake(fr[0], fr[2], Math.sin(h), Math.cos(h), 6.5, .085 * sp, .62); for (const [q, x, z, a] of [...DIPS, ...DRIPS]) g.ring(x, z, t - q, a, .62, .11);
  // five people you know
  P.baker(g, t, { ...at(0, .15), ta: 5.72, turn: 5.92, psi1: -Math.PI * .90, seed: 1, offer: 6.5 }); P.roofer(g, t, { ...at(1, .42), ta: 5.94, turn: 6.12, psi1: -Math.PI * .95, seed: 2, down: 6.30 }); P.gran(g, t, { ...at(2, -.05), ta: 6.14, turn: 6.28, psi1: -Math.PI * .97, seed: 3, wave: 6.62 });
  const on = smooth(8.12, 8.42, t) * (1 - smooth(APP.grey, APP.grey + .28, t)), use = ease.out((t - 7.60) / .4), u = P.student(g, t, { ...at(3, .05), ta: 6.34, turn: 6.46, psi1: -Math.PI * .74, seed: 5, on: 1 }), a = tile(g, t), c = P.clerk(g, t, { ...at(4, .28), ta: 6.52, turn: 6.64, psi1: -Math.PI * .92, seed: 4, phone: 7.62, on, drop: 11.0 });
  if (u.glow) { g.light(u.glow, C.cyan, .55, 1.0 + 1.5 * use); g.dots([[...u.glow, .95, .10, .40, .58, .20 + .38 * use, 1, 0, 0]], { add: true }); } if (c.glow) g.light(c.glow, C.cyan, .42, 1.2 * on); if (a?.k) g.light(a.p, C.cyan, .85, 1.1 * a.k);
  WA.rings(g, t - APP.hit, ...APP.at, 1); WA.crown(g, t - APP.hit, ...APP.at, { k: .78, seed: 3, points: 15, push: [.16, -.22] }); count(g, t);
  return { shafts: .05, shaftLen: .82, shCol: [1, .56, .18] };
}
// the count, in letters of light on the harbour wall under their feet: how many really use it. "2" loses its light with the app and drops into the water
const N = { x: 8.10, y: .19, z: W.z - .10, h: .70, one: 7.64, two: 8.46, out: 11.24, slip: 11.33, back: 11.72 };
const CY = { top: '#f0ffff', low: '#9fe8ff', glowCol: '#3fb4e8' }, GO = { top: '#ffd65a', low: '#f9b01f', glowCol: '#ff9a1a' };
function count(g, t) { if (t < N.one - .05) return; const h = N.h, w1 = T.width('1') * h, w2 = T.width('2') * h, W2 = Math.max(w1, w2), gx = .20 * h, pop = (q, s = 1.7) => ease.back(clamp(q / .30), s), digit = (s, w, q, o = {}) => { const k = pop(q), sc = lerp(.55, 1, k); T.line(g, s, M.mul(M.at(N.x + W2 / 2, N.y + h / 2, N.z), M.scale(sc)), -w / 2, -h / 2, h, { ...CY, a: clamp(q / .07), glow: .55, front: 1, ...o }); };
  if (t < N.two) digit('1', w1, t - N.one); else if (t < N.back + .30) { const q = Math.max(0, t - N.slip), off = Math.round(smooth(N.out, N.out + .12, t) * 12) / 12, dy = -4.905 * q * q, rz = -.55 * q; if (dy > -1.1) T.line(g, '2', M.mul(M.at(N.x + W2 / 2 + .10 * q, N.y + h / 2 + dy, N.z - .25 * q), M.rz(rz), M.scale(lerp(.55, 1, pop(t - N.two)))), -w2 / 2, -h / 2, h, { a: clamp((t - N.two) / .07), glow: .55 * (1 - off), front: 1, top: V.mix(lin(CY.top), lin('#6f86c8'), off), low: V.mix(lin(CY.low), lin('#3c54a4'), off), glowCol: CY.glowCol }); }
  if (t >= N.back) digit('1', w1, t - N.back); const q5 = t - N.one - .14; T.line(g, 'OF 5', M.at(N.x + W2 + gx, N.y - .12 * h * (1 - ease.out(q5 / .3)), N.z), 0, 0, h, { ...GO, a: clamp(q5 / .16), glow: .42, front: 1 });
  const li = clamp((t - N.one) / .2) * (1 - .8 * smooth(N.out, N.out + .12, t) * (1 - smooth(N.back, N.back + .15, t))); g.light([N.x + W2 / 2, N.y + h * .5, N.z - .30], C.cyan, .50, .85 * li); g.light([N.x + W2 + gx + .55, N.y + h * .5, N.z - .32], C.gold, .55, .55 * clamp(q5 / .2)); const sl = N.slip + Math.sqrt(.60 / 4.905); WA.rings(g, t - sl, N.x + W2 / 2, N.z - .22, .55); WA.crown(g, t - sl, N.x + W2 / 2, N.z - .22, { k: .42, seed: 9, points: 9, jet: false, push: [0, -.3] }); }
