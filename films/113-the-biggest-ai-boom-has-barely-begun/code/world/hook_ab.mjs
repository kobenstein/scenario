// world/hook_ab.mjs · film 113 · 0:00 to 0:12, one take. The thumbnail comes alive: under the words, out of the harbour, to five people you know.
import { V, M, clamp, lerp, smooth, ease, curve, spring, wander, prog, SHADOW, MIRROR, MAIN, ALL } from '../../../../engine/index.mjs';
import { MT, C, CL } from './look.mjs';
import * as H from './harbour.mjs';
import * as Y from './you.mjs';
import * as P from './people.mjs';
import * as T from './type.mjs';
const D = Math.PI / 180;
// ---------- the way of the camera: one curve, never quite still ----------
const cam = curve([[-.5, [0, 2.36, -.65], 'go'], [0, [0, 2.35, -.35]], [1.8, [0, 2.30, .75]], [3.4, [0, 2.18, 2.6]], [4.5, [.6, 1.88, 7.4]], [5.5, [3.7, 1.52, 13.0]], [6.4, [6.7, 1.32, 16.4]], [7.4, [7.75, 1.25, 17.8]], [9.4, [8.0, 1.24, 18.25]], [12.4, [8.12, 1.22, 18.75], 'go']]);
const lens = curve([[0, [1700, 655, 960]], [3.6, [1700, 655, 960]], [5.4, [1760, 632, 990]], [7.2, [1900, 604, 1040]], [12.4, [1935, 602, 1040], 'go']]);
const sunR = curve([[0, .200], [3.4, .203], [7.0, .345], [12.4, .372, 'go']]);
const yaw = curve([[0, 0], [4.2, 0], [5.3, 5.5], [6.6, 1.2], [7.6, 0], [12.4, 0]]), roll = curve([[0, 0], [4.2, 0], [5.2, -1.5], [6.6, .3], [7.8, 0], [12.4, 0]]);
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

export const Q = { mole: { x0: 4.85, z: 27.0, y: 1.15 }, first: 5.95, step: 1.02 };
const W = Q.mole, at = (i, dz) => ({ x: Q.first + i * Q.step, y: W.y, z: W.z + .75 + dz });
const APP = { x: Q.first + 3 * Q.step + .02, y: W.y + 2.52, z: W.z + .35, size: .30, open: 8.62, grey: 10.42, fall: 11.02 };
// the unopened app: a rounded tile with a spark, lit from inside. grey 0..1
function tile(g, t) { if (t < APP.open) return null; const a = ease.back((t - APP.open) / .62, 1.5), up = ease.out((t - APP.open) / .62); const gr = Math.round(smooth(APP.grey, APP.grey + .30, t) * 16) / 16, q = Math.max(0, t - APP.fall), tip = smooth(APP.grey + .1, APP.fall + .1, t), y = lerp(W.y + 1.45, APP.y, up) + .035 * Math.sin(t * 2.1) * (1 - tip) - 4.9 * q * q - .02 * tip, z = APP.z - 1.35 * q, rx = -.10 + 1.5 * q * q, rz = -.16 * tip - 1.7 * q; if (y < -.5) return { gone: 1 };
  const m = M.mul(M.at(APP.x + .16 * q, y, z), M.rz(rz), M.rx(rx), M.ry(.20 * Math.sin(t * 1.3) * (1 - tip) + 1.1 * q), M.scale(a * APP.size)), k = 1 - gr;
  const plate = g.mesh('app.plate', (G) => { const r = [], n = 4.2; for (const [z, s] of [[.13, .90], [.13, .97], [.10, 1.0], [-.10, 1.0], [-.13, .97], [-.13, .90]]) r.push({ o: [0, 0, z], x: [s, 0, 0], z: [0, s, 0], n }); G.loft(r, { seg: 40 }); });
  g.draw(plate, m, { dark: '#0a1846', mid: '#3a63c8', lit: '#ffd27a', hot: '#fff', amb1: .8, key: 1.2, rim: 1.4, stip: .5, haze: .1, emi: [.10 * k, .42 * k, .62 * k] });
  g.draw(g.mesh('app.spark', (G) => { const p = []; for (let i = 0; i < 48; i++) { const b = i / 48 * Math.PI * 2, c = Math.cos(b), s = Math.sin(b), rr = .70 / (Math.abs(c) ** .62 + Math.abs(s) ** .62) ** (1 / .62) * 1.0; p.push([c * rr, s * rr]); } G.extrude(p.reverse(), M.at(0, 0, -.165), .05); }), m, { unlit: 1, emi: [lerp(.20, .95, k), lerp(.26, 1.0, k), lerp(.45, 1.0, k)], hot: [lerp(.16, .72, k), lerp(.22, .96, k), lerp(.40, 1.0, k)], stip: .4, haze: 0 }, MIRROR | MAIN);
  g.draw(g.mesh('app.dot', (G) => G.ell(M.at(.80, .80, -.10), [.25, .25, .12], { seg: 20, rows: 10 })), m, { dark: '#5a3410', mid: '#c98a2a', lit: '#ffd27a', unlit: k > .5 ? 1 : 0, emi: '#ffd98a', hot: '#ffae2e', stip: .3, haze: 0 }, MIRROR | MAIN);
  if (k > 0) g.dots([[APP.x, y, z + .05, 1.15 * up, .10, .42, .60, .75 * k, 1, 0, 0]], { add: true }); return { p: [APP.x, y, z - .3], k: k * a }; }

export const ENVK = { glow1: [.34, .13, .012, 20], glow2: [.034, .015, .010, 7], glow3: [.000, .006, .040, 1.4], disc0: '#ffeb96', disc1: '#f6b22e', zen: '#060a28', mid: '#0b1a5c', hor: '#1c3a9c', skyH: [1.5, 3.2], wDeep: '#081040', wLight: '#2348b0', wGlit: 6, wRefl: 1, hazeK: 9, hazeWarm: '#c98a3a', hazeCool: '#1b3694', hazeD: .003 };
export function scene(t, g) {
  const p = cam(t), l = lens(t), R = sunR(t), el = -.492 * R; const br = .012;
  g.camera({ pos: [p[0] + br * wander(t * .7, 1), p[1] + br * wander(t * .9, 2), p[2]], yaw: yaw(t) * D, roll: roll(t) * D, f: l[0], cy: l[1], cx: l[2] });
  g.env({ ...ENVK, sun: [0, lerp(.07, .11, smooth(4, 7, t)), 1], disc: [0, Math.sin(el), Math.cos(el)], discR: R });
  const far = smooth(4.4, 6.4, t); g.shadowBox([lerp(0, 7, far), .5, lerp(13, 25, far)], lerp(19, 9, far));
  H.hills(g, [[-150, 330, 62, 40], [-95, 300, 38, 19], [150, 330, 60, 38], [98, 300, 36, 17], [-210, 360, 60, 52], [215, 360, 62, 50], [-300, 380, 70, 34], [300, 380, 70, 36]]);
  // left bank
  H.boat(g, 'punt', { x: -2.75, z: 4.9, head: 62 * D, seed: 7, t }); H.boat(g, 'trawler', { x: -5.5, z: 8.2, head: 74 * D, seed: 1, t }); H.boat(g, 'cutter', { x: -5.3, z: 13.4, head: 60 * D, seed: 2, t, lit: true }); H.boat(g, 'punt', { x: -4.2, z: 17.6, head: 80 * D, seed: 11, t }); H.boat(g, 'sloop', { x: -7.8, z: 20.5, head: 82 * D, seed: 3, t }); H.boat(g, 'trawler', { x: -10.5, z: 25, head: 66 * D, seed: 9, t });
  for (const [x, z, h] of [[-3.4, 10.6, 1.7], [-3.9, 11.3, 2.0], [-5.1, 16.0, 1.8], [-6.2, 23, 2.1], [-7, 23.8, 1.8]]) H.post(g, x, z, h, t);
  H.quay(g, 'a', M.at(-15.5, .5, 36), [6.6, 1.7, 2.6], t); H.lighthouse(g, -11.2, 2.2, 36, .98, t);
  // right bank: ends early, there the way out opens
  H.boat(g, 'punt', { x: 2.85, z: 4.6, head: -60 * D, seed: 8, t }); H.boat(g, 'cutter', { x: 5.3, z: 7.9, head: -74 * D, seed: 4, t }); H.boat(g, 'trawler', { x: 10.6, z: 12.4, head: -78 * D, seed: 5, t, lit: true }); for (const [x, z, h] of [[3.35, 8.9, 1.8], [7.4, 11.0, 2.0]]) H.post(g, x, z, h, t);
  H.mole(g, W); H.lighthouse(g, 15.4, W.y, W.z + 1.4, .80, t + 2);
  // the words stand over the water; the way leads under them
  const S = { z: 21.5, y: 4.50 + 5.8 * ease.in((t - 3.55) / 1.45), h: 2.40 }, w1 = T.width('AI BOOM:') * S.h, w2 = T.width('BARELY BEGUN') * S.h; { const m = M.at(0, S.y + .02 * wander(t * .6, 6), S.z), lift = 1; T.line(g, 'AI BOOM:', m, -w1 / 2, S.h * 1.11, S.h, { top: '#fffce6', low: '#fff0b4', glow: .40, a: lift }); T.line(g, 'BARELY BEGUN', m, -w2 / 2, 0, S.h, { top: '#ffd65a', low: '#f9b01f', glow: .34, glowCol: '#ff9a1a', a: lift }); }
  // you
  const b = boatAt(t), s = strokeAt(t), k = Y.stroke(s.u), re = s.rest, sw = lerp(k.sw, .10, re); Y.hull(g, b); Y.oars(g, b, { ...k, sw, feather: lerp(k.feather, .9, re) }, re * .9); const drive = s.rest ? 0 : k.sw < 0 || k.drive ? clamp((.62 - k.sw) / 1.28) : 0; const lean = lerp(-.13, .36, s.u < .44 ? ease.inOut(s.u / .44) : 1 - ease.inOut((s.u - .44) / .50)); const wv = ease.inOut((t - 7.75) / .5) * (1 - ease.inOut((t - 9.3) / .6));
  Y.rower(g, b, { sw, dip: k.dip, rest: re * .9, pitch: lerp(lean, .03, re), look: .34 * smooth(4.6, 6.2, t) - .05 * smooth(8, 9, t), nod: .02, t, wave: wv, breath: Math.sin(t * 1.8) });
  const h = hd(t), fr = M.p(b, [0, 0, 1.5]), sp = 1 - .75 * smooth(5.8, 8.2, t); g.wake(fr[0], fr[2], Math.sin(h), Math.cos(h), 6.5, .085 * sp, .62); for (const [q, x, z, a] of [...DIPS, ...DRIPS]) g.ring(x, z, t - q, a, .62, .11);
  // five people you know
  { P.baker(g, t, { ...at(0, .15), ta: 6.15, turn: 6.4, psi1: -Math.PI * .90, seed: 1, offer: 6.9 }); P.roofer(g, t, { ...at(1, .42), ta: 6.42, turn: 6.65, psi1: -Math.PI * .95, seed: 2, down: 6.85 }); P.gran(g, t, { ...at(2, -.05), ta: 6.62, turn: 6.75, psi1: -Math.PI * .97, seed: 3, wave: 7.0 });
    const a = tile(g, t), c = P.clerk(g, t, { ...at(3, .28), ta: 6.85, turn: 7.0, psi1: -Math.PI * .92, seed: 4, phone: 7.9, on: smooth(8.4, 8.7, t) * (1 - smooth(APP.grey, APP.grey + .3, t)), drop: 11.3 }), u = P.student(g, t, { ...at(4, .05), ta: 7.05, turn: 7.2, psi1: -Math.PI * .72, seed: 5, on: 1 }), use = lerp(.35, 1, ease.out((t - 7.95) / .5));
    if (c.glow) g.light(c.glow, C.cyan, .42, 1.1 * smooth(8.4, 8.7, t) * (1 - smooth(APP.grey, APP.grey + .3, t))); if (a?.k) g.light(a.p, C.cyan, .8, 1.0 * a.k); if (u.glow) { g.light(u.glow, C.cyan, .55, 2.4 * use); g.dots([[...u.glow, .95, .10, .40, .58, .55 * use, 1, 0, 0]], { add: true }); }
    const sp1 = APP.fall + Math.sqrt((APP.y - .1) / 4.9); g.ring(APP.x + .13, APP.z - 1.08, t - sp1, .34, 1.15, .20); g.ring(APP.x + .13, APP.z - 1.08, t - sp1 - .16, .20, .95, .16); splash(g, t - sp1, APP.x + .13, APP.z - 1.08);
    count(g, t); }
  return { shafts: .05, shaftLen: .82, shCol: [1, .56, .18] };
}
// what the tile throws up: a thin crown of drops, each on its own arc, and a column that falls back
const DROPS = Array.from({ length: 90 }, (_, i) => { const a = i * 2.399, u = (i * .618) % 1, r = .25 + .95 * u; return [Math.cos(a) * r, 1.2 + 2.5 * ((i * .377) % 1) * (1.15 - .6 * u), Math.sin(a) * r * .8, .0045 + .0105 * ((i * .73) % 1) ** 2, .05 * ((i * .29) % 1)]; });
function splash(g, q, x, z) { if (q < 0 || q > 1.2) return; const L = [], M_ = []; for (const [vx, vy, vz, r, d] of DROPS) { const u = q - d; if (u < 0) continue; const y = vy * u - 4.9 * u * u; if (y < 0) continue; const v = vy - 9.8 * u; L.push([x + vx * (.12 + u), y, z + vz * (.12 + u), x + vx * (.12 + u - .016), y - v * .016, z + vz * (.12 + u - .016), r * 1.7, .62, .80, .95, .9, .8]); } if (q < .5) for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, h = Math.max(0, 1.5 * q - 4.2 * q * q) * (.7 + .3 * Math.sin(i * 4.1)), r = .10 + .55 * q; if (h > .01) M_.push([x + Math.cos(a) * r * .8, 0, z + Math.sin(a) * r * .6, x + Math.cos(a) * r * 1.15, h, z + Math.sin(a) * r * .85, .030 * (1 - q * 1.6), .40, .58, .85, .55, 2]); } g.lines(M_, { flags: MIRROR | MAIN, haze: 0 }); g.lines(L, { flags: MIRROR | MAIN, haze: 0 }); }
// the count, in the sky over their heads: how many really use it
function count(g, t) { const h = 1.16, z = W.z + 4.5, y = W.y + 2.50, one = 7.98, two = 8.80, back = 11.36, x0 = 6.30, m = M.at(x0, y, z); if (t < one - .1) return; const g1 = T.width('1') * h, g2 = T.width('2') * h, gt = T.width('OF 5') * h * .62;
  const inn = ease.back((t - one) / .42, 1.5), isTwo = t >= two && t < back, sw = isTwo ? clamp((t - two) / .34) : clamp((t - back) / .34), pop = t < two ? inn : ease.back(sw, 1.8), total = Math.max(g1, g2) + .26 * h + gt; const d = isTwo ? '2' : '1', w = isTwo ? g2 : g1, dy = (1 - Math.min(1, pop)) * -.16 * h, sc = lerp(.72, 1, pop); 
  T.line(g, d, M.mul(m, M.at(-total / 2 + Math.max(g1, g2) / 2, h * .5 + dy, 0), M.scale(sc)), -w / 2, -h / 2, h, { a: clamp((t < two ? t - one : sw * .34) / .10), glow: .5, top: '#f0ffff', low: '#9fe8ff', glowCol: '#3fb4e8' });
  T.line(g, 'OF 5', m, -total / 2 + Math.max(g1, g2) + .26 * h, 0, h * .62, { a: clamp((t - one - .16) / .18), glow: .3, top: '#ffd65a', low: '#f9b01f', glowCol: '#ff9a1a' }); }
