// world/you.mjs · film 113 · "you": the small figure in the yellow raincoat, seen from behind, in a rowing boat. Pushes the oars towards the sun.
import { V, M, clamp, lerp, smooth, ease, wander, SHADOW, MIRROR, MAIN, ALL } from '../../../../engine/index.mjs';
import * as R from '../../../../engine/rig.mjs';
import { hullRows, sheer } from './harbour.mjs';
import { MT } from './look.mjs';
export const ROW = { L: 3.5, B: 1.48, h0: .44, bow: .30, stern: .12, tuck: .74, rake: .34, full: 2.3, K: 15, N: 18 };
const LOCK = [.735, .56, .16], OUT = 1.80, IN = .66, SEAT = [0, .47, -.32];
export function hull(g, m) {
  const rows = hullRows(ROW), P = (n, f) => g.mesh(`row.${n}`, f);
  g.draw(P('skin', (q) => { q.grid(rows); q.fan([...rows[0]].reverse(), [0, .12, -1]); }), m, { ...MT.boat, twoSided: 1, aoY: 0, aoK: 2.2 });
  g.draw(P('in', (q) => { const r = rows.map((w, i) => w.map((p) => [p[0] * .93, Math.max(.075, p[1] - .01), p[2] * .965])); q.grid(r, { flip: true }); q.fan([...r[0]], [0, 0, 1]); for (let i = 3; i < 15; i += 2) q.tube(r[i].map((p) => [p[0] * .985, p[1] + .012, p[2]]), r[i].map(() => .017), { seg: 5, sub: 1 }); }), m, { ...MT.boat, mid: '#2d4190', twoSided: 1 });
  g.draw(P('rail', (q) => { for (const s of [-1, 1]) { const p = sheer(rows, s); q.tube(p.map((v) => [v[0] * .985, v[1] + .012, v[2]]), p.map(() => .036), { seg: 8, sub: 1 }); } const a = sheer(rows, -1)[0], b = sheer(rows, 1)[0]; q.tube([[a[0] * .98, a[1] + .012, a[2]], [0, a[1] + .05, a[2]], [b[0] * .98, b[1] + .012, b[2]]], [.036, .036, .036], { seg: 8, sub: 4 }); }), m, MT.rail);
  g.draw(P('seats', (q) => { q.box(M.at(0, .335, SEAT[2]), [.64, .022, .14], .012); q.box(M.at(0, .335, .86), [.56, .022, .12], .012); q.box(M.at(0, .33, -1.36), [.50, .022, .17], .012); q.box(M.mul(M.at(0, .17, SEAT[2] + .80), M.rx(-.9)), [.36, .06, .012], .008); }), m, MT.deck);
  g.draw(P('locks', (q) => { for (const s of [-1, 1]) { q.box(M.at(s * (LOCK[0] - .005), LOCK[1] - .075, LOCK[2]), [.03, .03, .09], .01); q.tube([[s * LOCK[0], LOCK[1] - .05, LOCK[2] - .035], [s * LOCK[0], LOCK[1] + .035, LOCK[2] - .04]], [.010, .008], { seg: 6 }); q.tube([[s * LOCK[0], LOCK[1] - .05, LOCK[2] + .035], [s * LOCK[0], LOCK[1] + .035, LOCK[2] + .04]], [.010, .008], { seg: 6 }); } }), m, MT.dark);
}
// one stroke, u 0..1: blade in at the front, pushed through, out behind, carried back flat. sweep > 0: blade ahead
export function stroke(u) { const D = .44; if (u < D) { const k = u / D, e = ease.inOut(k) * .75 + k * .25; return { sw: lerp(.62, -.66, e), dip: smooth(0, .10, k) * smooth(1, .90, k), feather: 0, k, drive: 1 }; } const k = (u - D) / (1 - D), e = k * k * (3 - 2 * k); return { sw: lerp(-.66, .62, e), dip: 0, feather: smooth(0, .16, k) * smooth(1, .80, k), k, drive: 0 }; }
// place of an oar: angles -> handle, lock, blade in boat space. side +1 right on the screen when seen from behind
export function oar(side, sw, dip, rest = 0) { const down = lerp(.140, .315, dip) - .10 * rest, c = Math.cos(down), d = [side * Math.cos(sw) * c, -Math.sin(down), Math.sin(sw) * c], L = [side * LOCK[0], LOCK[1], LOCK[2]]; return { L, d, hand: V.mad(L, d, -IN + .07), end: V.mad(L, d, -IN - .02), tip: V.mad(L, d, OUT + .50), blade: V.mad(L, d, OUT + .26) }; }
export function oars(g, m, s, rest = 0) { const o = [oar(1, s.sw, s.dip, rest), oar(-1, s.sw, s.dip, rest)]; for (const q of o) { const up = V.norm(V.cross(V.cross(q.d, [0, 1, 0]), q.d)), sd = V.cross(q.d, up), a = s.feather * 1.35, H = V.add(V.mul(up, Math.cos(a)), V.mul(sd, Math.sin(a))), T = V.cross(q.d, H), at = (k) => V.mad(q.L, q.d, k);
    g.dyn(MT.oar, (G) => { G.tube([q.end, V.mad(q.end, q.d, .14)], [.021, .021], { seg: 7 }); G.tube([V.mad(q.end, q.d, .13), at(0), at(OUT + .06)], [.027, .027, .021], { seg: 8, sub: 2 }); const Rg = (k, w, h) => ({ o: at(OUT + k), x: V.mul(H, w), z: V.mul(T, h), n: 3 }); G.loft([Rg(-.02, .021, .021), Rg(.07, .045, .016), Rg(.17, .078, .011), Rg(.40, .088, .009), Rg(.52, .082, .008)], { seg: 12 }); }, ALL, m); } return o; }
// the body. pitch: lean, look: turn of the head, wave 0..1: right hand (screen right) greets
export function rower(g, m, { sw = 0, dip = 0, rest = 0, pitch = 0, look = 0, nod = 0, t = 0, wave = 0, breath = 0 }) {
  const D = R.DIM(1.70, { head: .112 }), oR = oar(1, sw, dip, rest), oL = oar(-1, sw, dip, rest), lag = 0;
  const P = { D, sit: 1, hip: [0, SEAT[1], SEAT[2] + .02], pelvis: [pitch * .45, 0, 0], chest: [pitch + breath * .02, look * .10, 0], head: [nod - pitch * .55, look, 0], L: { p: [.15, .13, SEAT[2] + .74], pitch: .55, yaw: .12, stance: 0 }, R: { p: [-.15, .13, SEAT[2] + .74], pitch: .55, yaw: -.12, stance: 0 } };
  P.armL = { hand: oR.hand, pole: [.75, -.55, -.55] }; P.armR = { hand: oL.hand, pole: [-.75, -.55, -.55] };
  if (wave > 0) { const w = Math.sin(t * 9) * .10 * wave, h = [.40 + w, 1.40, SEAT[2] + .46]; P.armL = { hand: V.mix(oR.hand, h, ease.inOut(wave)), pole: V.mix([.75, -.55, -.55], [.9, -.6, .1], wave) }; }
  const J = R.solve(P), X = M.v(J.ch, [1, 0, 0]), Y = M.v(J.ch, [0, 1, 0]), Z = M.v(J.ch, [0, 0, 1]), Xp = M.v(J.pel, [1, 0, 0]), Zp = M.v(J.pel, [0, 0, 1]), S = (o, w, d, n = 2.3, f = null, k = 0) => ({ o, x: V.mul(V.norm(V.mix(X, Xp, k)), w), z: V.mul(V.norm(V.mix(Z, Zp, k)), d), n, f });
  g.dyn(MT.dark, (G) => { R.legs(G, D, J, { r: [.060, .044, .034] }); R.shoes(G, D, J, { k: 1.05 }); }, ALL, m);
  const fold = (A, p) => (a) => 1 + A * (.6 * Math.cos(a * 6 + p) + .4 * Math.cos(a * 11 + 1.3 * p));
  g.dyn(MT.coat, (G) => {
    const hem = V.add(J.hip, [0, -.105, -.02]); G.loft([S(hem, .285, .245, 2.4, fold(.05, .4), 1), S(V.add(J.hip, [0, .0, -.01]), .262, .215, 2.4, fold(.03, .4), 1), S(J.waist, .222, .165, 2.3, fold(.012, .9), .5), S(J.chest, .226, .150, 2.4), S(V.mad(J.top, Y, -.055), .222, .132, 2.4), S(V.mad(J.top, Y, -.015), .190, .122, 2.2), S(V.mad(J.top, Y, .018), .140, .105, 2.1), S(V.mad(J.top, Y, .048), .096, .088, 2), S(V.mad(J.top, Y, .075), .078, .080, 2)], { seg: 26 });
    for (const n of ['L', 'R']) { const s = J['sh' + n], e = J['el' + n], h = J['ha' + n], w = V.mix(e, h, .82); G.tube([V.mad(s, V.sub(e, s), -.02), V.mix(s, e, .45), e, V.mix(e, w, .55), w], [.082, .079, .067, .060, .062], { seg: 12, sub: 3 }); }
    const hd = V.add(J.neck, V.add(V.mul(Z, -.105), V.mul(Y, -.035))); G.loft([S(V.mad(hd, Y, -.13), .060, .030, 2), S(V.mad(hd, Y, -.085), .118, .058, 2.2), S(V.mad(hd, Y, -.02), .140, .078, 2.2), S(V.mad(hd, Y, .045), .122, .074, 2), S(V.mad(hd, Y, .085), .082, .050, 2)], { seg: 18, dome0: .02, dome1: .015 }); }, ALL, m);
  g.dyn(MT.skin, (G) => { R.hand(G, D, J, 'L', { r: .021 }); R.hand(G, D, J, 'R', { r: .021 }); R.head(G, D, J); const hm = M.axes(M.X(J.hd), M.Y(J.hd), M.Z(J.hd), J.head), r = D.head; for (const s of [-1, 1]) G.ell(M.mul(hm, M.at(s * r * .80, -r * .02, -r * .02)), [r * .10, r * .22, r * .14], { seg: 8, rows: 5 }); }, ALL, m);
  g.dyn(MT.hair, (G) => { const hm = M.axes(M.X(J.hd), M.Y(J.hd), M.Z(J.hd), J.head), r = D.head; G.ell(M.mul(hm, M.at(0, r * .26, -r * .16)), [r * .93, r * .94, r * 1.02], { seg: 18, rows: 11 }); G.ell(M.mul(hm, M.at(0, -r * .10, -r * .36)), [r * .80, r * .62, r * .70], { seg: 16, rows: 8 }); G.ell(M.mul(hm, M.at(r * .18, r * .92, r * .15), M.rz(-.3)), [r * .52, r * .26, r * .60], { seg: 12, rows: 6 }); }, ALL, m);
  return J;
}
