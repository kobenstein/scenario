// world/people.mjs · film 113 · the five people you know: baker, roofer, grandmother, bookkeeper, student. Dark against the sun, told apart by outline, gait and tool.
import { V, M, clamp, lerp, smooth, ease, wander, TAU, SHADOW, MIRROR, MAIN, ALL } from '../../../../engine/index.mjs';
import * as R from '../../../../engine/rig.mjs';
import { CL, MT, C } from './look.mjs';
const hm = (J) => M.axes(M.X(J.hd), M.Y(J.hd), M.Z(J.hd), J.head);
const frame = (J) => ({ X: M.v(J.ch, [1, 0, 0]), Y: M.v(J.ch, [0, 1, 0]), Z: M.v(J.ch, [0, 0, 1]), Xp: M.v(J.pel, [1, 0, 0]), Yp: M.v(J.pel, [0, 1, 0]), Zp: M.v(J.pel, [0, 0, 1]) });
const fold = (A, p, a = 6, b = 11) => (q) => 1 + A * (.6 * Math.cos(q * a + p) + .4 * Math.cos(q * b + 1.3 * p));
// jacket body from hip to collar. w, d: [hem, waist, chest, shoulder] half sizes in metres; hem: how far below the hip it ends; late: the hem swings after the body
function jacket(G, J, h, { w, d, hem = .10, late = [0, 0], open = 0, folds = .02, phase = 0, collar = 1, seg = 24 }) {
  const f = frame(J), S = (o, a, b, n, k, fo) => ({ o, x: V.mul(V.norm(V.mix(f.X, f.Xp, k)), a), z: V.mul(V.norm(V.mix(f.Z, f.Zp, k)), b), n, f: fo }), low = V.add(V.mad(J.hip, f.Yp, -hem), [late[0], 0, late[1]]), mid = V.add(V.mad(J.hip, f.Yp, -hem * .35), [late[0] * .4, 0, late[1] * .4]);
  G.loft([S(low, w[0], d[0], 2.4, 1, fold(folds, phase)), S(mid, lerp(w[0], w[1], .35), lerp(d[0], d[1], .35), 2.4, 1, fold(folds * .5, phase)), S(V.mix(J.hip, J.waist, .62), w[1], d[1], 2.3, .7), S(J.chest, w[2], d[2], 2.4, 0), S(V.mad(J.top, f.Y, -.060 * h / 1.74), w[3], d[3], 2.4, 0), S(V.mad(J.top, f.Y, -.022), w[3] * .86, d[3] * .92, 2.2, 0), S(V.mad(J.top, f.Y, .010), w[3] * .62, d[3] * .82, 2.1, 0), S(V.mad(J.top, f.Y, .036), .082 * collar, .078 * collar, 2, 0), S(V.mad(J.top, f.Y, .064), .066 * collar, .066 * collar, 2, 0)], { seg }); }
const sleeve = (G, J, n, [a, b, c], cuff = 1) => { const s = J['sh' + n], e = J['el' + n], h = J['ha' + n], w = V.mix(e, h, .84); G.tube([V.mad(s, V.sub(e, s), .02), V.mix(s, e, .5), e, V.mix(e, w, .55), w], [a * .96, (a + b) / 2 * 1.03, b, (b + c) / 2 * 1.04, c * cuff], { seg: 12, sub: 3 }); };
const skin = (g, D, J, m, hands = 'LR', nose = 1) => g.dyn(MT.skin, (G) => { for (const n of hands) R.hand(G, D, J, n, { r: .0195 }); R.head(G, D, J, { nose }); const q = hm(J), r = D.head; for (const s of [-1, 1]) G.ell(M.mul(q, M.at(s * r * .80, -r * .02, -r * .06)), [r * .10, r * .22, r * .14], { seg: 8, rows: 5 }); }, ALL, m);
const hairCap = (G, J, r, k = 1) => { const q = hm(J); G.ell(M.mul(q, M.at(0, r * .28, -r * .16)), [r * .90 * k, r * .88 * k, r * .98 * k], { seg: 16, rows: 10 }); G.ell(M.mul(q, M.at(0, -r * .08, -r * .42)), [r * .74 * k, r * .58, r * .60 * k], { seg: 14, rows: 7 }); };
// a telephone: slab with a lit face. on: 0..1 light. Returns where its light sits
export function phone(g, m, o, up, face, { on = 0, k = 1, col = C.cyan } = {}) { const Y = V.norm(up), Zf = V.norm(V.sub(face, V.mul(Y, V.dot(face, Y)))), X = V.cross(Y, Zf), q = M.axes(X, Y, Zf, o), w = .052 * k, h = .105 * k; g.dyn(MT.shoe, (G) => G.box(q, [w, h, .008], .006), ALL, m); const a = Math.round(clamp(on) * 20) / 20; if (a > 0) g.dyn({ unlit: 1, emi: '#f2feff', hot: col, stip: .3, haze: 0, alpha: 1 }, (G) => { const P = (x, y) => M.p(q, [x, y, .0095]); G.quad(P(-w * .86, h * .90), P(w * .86, h * .90), P(w * .86, -h * .90), P(-w * .86, -h * .90)); }, MIRROR | MAIN, m); return M.p(m, V.mad(o, Zf, .10)); }

export const WHO = {
  baker: { h: 1.75, head: .115, gait: { bob: .020, sway: .046, arm: .20, lean: -.02, twist: .09, wide: 1.35 }, L: .62, v: 1.16 },
  roofer: { h: 1.86, head: .114, gait: { bob: .022, sway: .034, arm: .36, lean: .035, twist: .10, wide: 1.15 }, L: .74, v: 1.36 },
  gran: { h: 1.57, head: .110, gait: { bob: .012, sway: .036, arm: .22, lean: .035, twist: .06, wide: 1.0 }, L: .46, v: .92 },
  clerk: { h: 1.80, head: .110, gait: { bob: .018, sway: .022, arm: .34, lean: .02, twist: .09, wide: .9 }, L: .72, v: 1.32 },
  student: { h: 1.72, head: .112, gait: { bob: .030, sway: .034, arm: .30, lean: .03, twist: .12, wide: 1.0 }, L: .68, v: 1.22 },
};
const plans = new Map();
// walks along -x, arrives at ta, stands, then turns to psi1 (0 = into the picture, 180 deg = to us). Returns pose, root matrix, state
export function walkIn(who, t, { x, y, z, ta, turn = null, psi1 = -Math.PI, seed = 0 }) {
  const o = WHO[who], D = R.DIM(o.h, { head: o.head }), td = .75, s = (q) => { const r = ta - q; return r >= td ? -o.v * (r - td / 2) : r > 0 ? -o.v * r * r / (2 * td) : 0; }, key = `${who}:${ta}`; let st = plans.get(key); if (!st) { st = R.steps({ s, t0: ta - 6, t1: ta, L: o.L, w: .062 * o.h / 1.74 }); plans.set(key, st); }
  const P = R.walkPose(D, st, s, t, o.gait), psi0 = -Math.PI / 2; let psi = psi0; if (turn !== null) psi = R.turnFeet(P, D, t, turn, psi0, psi1, { w: .095, toe: .20 }); const q = clamp((t - (turn ?? ta)) / .8), b = Math.sin(t * 1.75 + seed * 2); P.k = q; P.still = smooth(ta - .2, ta + .5, t);
  P.hip = V.add(P.hip, [P.still * .018 * wander(t * .62, seed), -.004 * b * P.still, 0]); P.chest = V.add(P.chest, [.012 * b * P.still, 0, -.012 * P.still * wander(t * .62, seed)]); P.head = V.add(P.head, [0, .05 * P.still * wander(t * .5, seed + 3), 0]);
  P.late = [0, clamp(-P.v * .05, -.08, .08) + .02 * Math.sin(s(t) / o.L * Math.PI * 2) * P.a]; return { D, P, s: s(t), m: M.mul(M.at(x - s(t), y, z), M.ry(psi)), psi, st, h: o.h }; }

// ---------- baker: round, apron, soft cap, a tray of loaves held in front ----------
export function baker(g, t, o) { const A = walkIn('baker', t, o), { D, P, m, h } = A, bob = P.still * .006 * Math.sin(t * 1.75); const lift = o.offer ? ease.inOut((t - o.offer) / .9) * .10 : 0;
  P.armL = { hand: [.215, 1.02 + bob + lift, .42 + lift * .6], pole: [.8, -.6, -.4] }; P.armR = { hand: [-.215, 1.02 + bob + lift, .42 + lift * .6], pole: [-.8, -.6, -.4] }; P.chest[0] -= .05; P.head[0] += .06;
  const J = R.solve(P), f = frame(J), r = D.head;
  g.dyn(CL.deep, (G) => R.legs(G, D, J, { r: [.070, .050, .040] }), ALL, m); g.dyn(MT.shoe, (G) => R.shoes(G, D, J), ALL, m);
  g.dyn(CL.pale, (G) => { jacket(G, J, h, { w: [.222, .232, .225, .205], d: [.205, .225, .180, .118], hem: .06, late: P.late, folds: .01 }); sleeve(G, J, 'L', [.070, .060, .044]); sleeve(G, J, 'R', [.070, .060, .044]); }, ALL, m);
  g.dyn(CL.white, (G) => { const S = (o_, w, d, u) => ({ o: o_, x: V.mul(f.Xp, w), z: V.mul(f.Zp, d), n: 2.4, f: fold(.045 * u, .8) }), K = V.add(V.mix(J.knL, J.knR, .5), [0, -.02, .02]); G.loft([S(V.mad(J.waist, f.Yp, .015), .236, .230, 0), S(V.mad(J.hip, f.Yp, .02), .240, .226, .3), S(V.add(V.mix(J.hip, K, .5), V.mul(P.late, 0).length ? [0, 0, P.late[1] * .5] : [0, 0, 0]), .238, .200, .8), S(V.add(K, [0, 0, P.late[1]]), .236, .185, 1.1)], { seg: 26 }); G.tube([V.add(J.waist, V.add(V.mul(f.X, -.20), V.mul(f.Z, .13))), V.add(J.waist, V.mul(f.Z, .236)), V.add(J.waist, V.add(V.mul(f.X, .20), V.mul(f.Z, .13)))], [.012, .012, .012], { seg: 6 }); }, ALL, m);
  skin(g, D, J, m); g.dyn(MT.hair, (G) => { hairCap(G, J, r, .97); }, ALL, m);
  g.dyn(CL.white, (G) => { const q = M.mul(hm(J), M.at(0, r * .52, -r * .06), M.rx(-.10)); G.lathe([[r * .88, 0], [r * .92, r * .06], [r * .92, r * .42], [r * 1.02, r * .56], [r * 1.12, r * .80], [r * 1.02, r * 1.04], [r * .66, r * 1.18], [.002, r * 1.22]], q, { seg: 20 }); }, ALL, m);
  const T = V.add(V.mix(J.haL, J.haR, .5), [0, .02, .05]); g.dyn(CL.wood, (G) => { G.box(M.at(...T), [.31, .010, .19], .006); for (const s of [-1, 1]) { G.box(M.at(T[0], T[1] + .018, T[2] + s * .19), [.31, .022, .008], .004); G.box(M.at(T[0] + s * .31, T[1] + .018, T[2]), [.008, .022, .19], .004); } }, ALL, m);
  g.dyn(CL.bread, (G) => { for (const [x, z, a, k] of [[-.17, .02, .3, 1], [.02, -.03, -.2, 1.08], [.19, .03, .15, .95], [-.07, .10, 1.2, .8], [.10, -.10, -.9, .85]]) G.ell(M.mul(M.at(T[0] + x, T[1] + .055 * k, T[2] + z), M.ry(a)), [.098 * k, .056 * k, .062 * k], { seg: 14, rows: 8 }); }, ALL, m);
  return { ...A, J }; }

// ---------- roofer: tall, cap with a peak, tool belt, ladder on the shoulder; then the ladder stands beside him ----------
export function roofer(g, t, o) { const A = walkIn('roofer', t, o), { D, P, m, h } = A, u = ease.inOut((t - (o.down ?? 1e9)) / .95);
  // ladder: in body space, from "on the near shoulder, level" to "upright at the side"
  const Lh = 1.98, carry = { c: [-.265, 1.50, .10], a: Math.PI / 2 - .10 + .015 * Math.sin(A.s / WHO.roofer.L * TAU) }, stand = { c: [-.50, Lh / 2 + .01, .10], a: .055 }, c = V.mix(carry.c, stand.c, u), ang = lerp(carry.a, stand.a, u); c[1] += .10 * Math.sin(Math.PI * u); const Lm = M.mul(M.at(...c), M.ry(-.0 * u), M.rx(ang));
  P.armR = { hand: V.mix([-.30, 1.36, .36], V.add(M.p(Lm, [.17, 1.36 - Lh / 2 - .02, 0]), [0, 0, .02]), u), pole: [-.9, -.45, -.25] };
  const J = R.solve(P), f = frame(J), r = D.head;
  g.dyn(CL.ink, (G) => R.legs(G, D, J, { r: [.062, .047, .040] }), ALL, m); g.dyn(MT.shoe, (G) => R.shoes(G, D, J, { k: 1.08 }), ALL, m);
  g.dyn(CL.blue, (G) => { jacket(G, J, h, { w: [.206, .188, .212, .216], d: [.158, .134, .140, .108], hem: .09, late: P.late, folds: .012 }); sleeve(G, J, 'L', [.064, .054, .040]); sleeve(G, J, 'R', [.064, .054, .040]); }, ALL, m);
  g.dyn(MT.dark, (G) => { G.loft([{ o: V.mad(J.hip, f.Yp, -.010), x: V.mul(f.Xp, .210), z: V.mul(f.Zp, .162), n: 2.4 }, { o: V.mad(J.hip, f.Yp, .036), x: V.mul(f.Xp, .204), z: V.mul(f.Zp, .154), n: 2.4 }], { seg: 20 }); const B = M.axes(f.Xp, f.Yp, f.Zp, J.hip); for (const s of [-1, 1]) G.box(M.mul(B, M.at(s * .205, -.085, .02)), [.030, .080, .062], .018); }, ALL, m);
  g.dyn(CL.metal, (G) => { const B = M.axes(f.Xp, f.Yp, f.Zp, J.hip); G.box(M.mul(B, M.at(.245, -.04, .05)), [.014, .012, .060], .006); G.tube([M.p(B, [.245, -.02, .02]), M.p(B, [.235, -.24, .01])], [.011, .013], { seg: 6 }); }, ALL, m);
  skin(g, D, J, m); g.dyn(MT.hair, (G) => { hairCap(G, J, r, .95); }, ALL, m);
  g.dyn(CL.deep, (G) => { const q = M.mul(hm(J), M.at(0, r * .40, -r * .06)); G.lathe([[r * .96, 0], [r * .98, r * .18], [r * .86, r * .50], [r * .52, r * .74], [.002, r * .82]], q, { seg: 18 }); G.loft([[-.3, .90, .05], [.35, .86, .05], [.80, .66, .04], [1.02, .34, .03]].map(([z, w, y], i) => ({ o: M.p(q, [0, r * (.05 - i * .02), r * (.62 + z * .72)]), x: V.mul(M.X(q), r * w), z: V.mul(M.Y(q), r * y), n: 2.6 })), { seg: 14 }); }, ALL, m);
  g.dyn(CL.wood, (G) => { for (const s of [-1, 1]) G.box(M.mul(Lm, M.at(s * .17, 0, 0)), [.019, Lh / 2, .030], .008); for (let i = 0; i < 6; i++) { const y = -Lh / 2 + .24 + i * .30; G.tube([M.p(Lm, [-.165, y, 0]), M.p(Lm, [.165, y, 0])], [.0155, .0155], { seg: 7 }); } }, ALL, m);
  return { ...A, J }; }

// ---------- grandmother: small, upright, long coat, bun, handbag; greets you ----------
export function gran(g, t, o) { const A = walkIn('gran', t, o), { D, P, m, h } = A, w = o.wave ? ease.inOut((t - o.wave) / .55) * (1 - ease.inOut((t - o.wave - 1.9) / .8)) : 0;
  P.armL = { hand: [.175, .92, .175], pole: [.7, -.7, -.35] }; const hi = [-.33 + .085 * Math.sin((t - (o.wave || 0)) * 8.2) * w, 1.42, .14]; if (w > 0) { const j0 = R.solve(P); P.armR = { hand: V.mix(j0.haR, hi, w), pole: V.mix([-.7, -.7, -.3], [-.95, -.35, -.1], w) }; } P.head = V.add(P.head, [-.05 * w, 0, .10 * w]);
  const J = R.solve(P), f = frame(J), r = D.head;
  g.dyn(CL.ink, (G) => R.legs(G, D, J, { r: [.040, .034, .024] }), ALL, m); g.dyn(MT.shoe, (G) => R.shoes(G, D, J, { k: .94 }), ALL, m);
  g.dyn(CL.plum, (G) => { const S = (o_, a, b, k, u, n = 2.3) => ({ o: V.add(o_, [P.late[0] * u, 0, P.late[1] * 1.6 * u * u]), x: V.mul(V.norm(V.mix(f.X, f.Xp, k)), a), z: V.mul(V.norm(V.mix(f.Z, f.Zp, k)), b), n, f: fold(.055 * u * u, .5 + .5 * Math.sin(A.s * 3) * P.a, 5, 9) }), y0 = .30, H = J.hip, low = [H[0] * .5, y0, H[2] * .4];
    G.loft([S(low, .262, .245, 1, 1), S(V.mix(low, H, .5), .232, .212, 1, .6), S(V.mad(H, f.Yp, .02), .196, .176, 1, .15), S(J.waist, .165, .140, .5, 0), S(J.chest, .176, .138, 0, 0), S(V.mad(J.top, f.Y, -.054), .170, .104, 0, 0, 2.4), S(V.mad(J.top, f.Y, -.020), .146, .096, 0, 0), S(V.mad(J.top, f.Y, .010), .106, .084, 0, 0), S(V.mad(J.top, f.Y, .036), .070, .066, 0, 0)], { seg: 30 }); sleeve(G, J, 'L', [.056, .048, .040]); sleeve(G, J, 'R', [.056, .048, .040]); }, ALL, m);
  g.dyn(CL.white, (G) => { const c = V.mad(J.top, f.Y, .040); G.tube([[-.075, .0, -.035], [-.055, .012, .055], [0, -.012, .092], [.055, .012, .055], [.075, 0, -.035], [0, .012, -.078], [-.075, 0, -.035]].map((q) => V.add(c, M.v(J.ch, q))), new Array(7).fill(.027), { seg: 8, sub: 3, round: false }); }, ALL, m);
  skin(g, D, J, m); g.dyn(CL.white, (G) => { hairCap(G, J, r, 1.04); G.ell(M.mul(hm(J), M.at(0, r * .92, -r * .62)), [r * .46, r * .44, r * .46], { seg: 14, rows: 9 }); }, ALL, m);
  const el = V.mix(J.elL, J.haL, .55), sw = .05 * Math.sin(A.s / WHO.gran.L * Math.PI) * P.a + .015 * wander(t, 4), B = M.mul(M.at(el[0], el[1], el[2]), M.rx(sw), M.at(.0, -.30, 0)); g.dyn(CL.ink, (G) => { G.loft([[-.115, .150, .062], [-.03, .158, .064], [.07, .128, .044], [.10, .110, .024]].map(([y, a, b]) => ({ o: M.p(B, [0, y, 0]), x: V.mul(M.Z(B), a), z: V.mul(M.X(B), b), n: 3.4 })), { seg: 18 }); G.tube([M.p(B, [0, .08, -.085]), M.p(B, [0, .235, -.060]), M.p(B, [0, .315, 0]), M.p(B, [0, .235, .060]), M.p(B, [0, .08, .085])], new Array(5).fill(.0095), { seg: 6, sub: 4 }); }, ALL, m);
  return { ...A, J }; }

// ---------- bookkeeper: slim suit, briefcase; takes the telephone out of the jacket ----------
export function clerk(g, t, o) { const A = walkIn('clerk', t, o), { D, P, m, h } = A, u = ease.inOut((t - (o.phone ?? 1e9)) / .75), d = o.drop ? ease.inOut((t - o.drop) / .8) : 0;
  P.armL = { sw: P.armL.sw * .35 + .03, el: .10, out: .13 }; const j0 = R.solve(P); if (u > 0) P.armR = { hand: V.mix(V.mix(j0.haR, [-.06, 1.10, .19], smooth(0, .5, u)), [-.115, 1.30 - .10 * d, .33], smooth(.35, 1, u)), pole: [-.8, -.7, -.25] }; P.head = V.add(P.head, [.24 * u - .10 * d, -.10 * u, .02]);
  const J = R.solve(P), f = frame(J), r = D.head;
  g.dyn(CL.ink, (G) => R.legs(G, D, J, { r: [.054, .040, .034] }), ALL, m); g.dyn(MT.shoe, (G) => R.shoes(G, D, J, { k: 1.04 }), ALL, m);
  g.dyn(CL.deep, (G) => { jacket(G, J, h, { w: [.194, .164, .190, .200], d: [.150, .116, .124, .098], hem: .165, late: P.late, folds: .012 }); sleeve(G, J, 'L', [.054, .045, .034]); sleeve(G, J, 'R', [.054, .045, .034]); }, ALL, m);
  g.dyn(CL.white, (G) => { const c = V.mad(J.top, f.Y, .066); G.loft([{ o: V.mad(c, f.Y, -.012), x: V.mul(f.X, .066), z: V.mul(f.Z, .066), n: 2 }, { o: V.mad(c, f.Y, .022), x: V.mul(f.X, .062), z: V.mul(f.Z, .062), n: 2 }], { seg: 14 }); }, ALL, m);
  skin(g, D, J, m); g.dyn(MT.hair, (G) => { hairCap(G, J, r, 1); G.ell(M.mul(hm(J), M.at(r * .22, r * .82, r * .30), M.rz(-.35)), [r * .62, r * .26, r * .52], { seg: 12, rows: 6 }); }, ALL, m);
  const H = J.haL, sw = .04 * Math.sin(A.s / WHO.clerk.L * Math.PI) * P.a; g.dyn(CL.wood, (G) => { const B = M.mul(M.at(H[0] + .005, H[1] - .045, H[2]), M.rx(sw), M.at(0, -.185, 0)); G.box(B, [.046, .150, .225], .022); G.tube([M.p(B, [0, .15, -.06]), M.p(B, [0, .192, -.052]), M.p(B, [0, .192, .052]), M.p(B, [0, .15, .06])], new Array(4).fill(.010), { seg: 6, sub: 3 }); }, ALL, m);
  let glow = null; if (u > .15) { const n = V.norm(V.sub(J.head, J.haR)); glow = phone(g, m, V.add(J.haR, [.0, .075, .02]), V.norm([0, .92, .30]), V.mad(n, [0, 0, -1], .4), { on: (o.on ?? 0) * smooth(.5, .9, u), k: 1.35 }); }
  return { ...A, J, glow }; }

// ---------- student: hood, backpack, headphones, telephone in both hands; the light of it on the face ----------
export function student(g, t, o) { const A = walkIn('student', t, o), { D, P, m, h } = A, u = ease.inOut((t - (o.phone ?? -1e9)) / .7), tap = Math.max(0, Math.sin(t * 5.1)) ** 6 * .008;
  P.armL = { hand: [.052, 1.18 + tap, .335], pole: [.75, -.75, -.25] }; P.armR = { hand: [-.052, 1.18, .335], pole: [-.75, -.75, -.25] }; P.head = V.add(P.head, [.36 - .22 * (o.up ? ease.inOut((t - o.up) / .5) * (1 - ease.inOut((t - o.up - 1.2) / .6)) : 0), 0, 0]);
  const J = R.solve(P), f = frame(J), r = D.head;
  g.dyn(CL.pale, (G) => R.legs(G, D, J, { r: [.057, .044, .038], flare: 1.12 }), ALL, m); g.dyn(CL.white, (G) => R.shoes(G, D, J, { k: 1.08 }), ALL, m);
  g.dyn(CL.blue, (G) => { jacket(G, J, h, { w: [.200, .186, .190, .194], d: [.160, .140, .136, .106], hem: .10, late: P.late, folds: .015, collar: 1.15 }); sleeve(G, J, 'L', [.060, .054, .040]); sleeve(G, J, 'R', [.060, .054, .040]); const c = V.add(J.neck, M.v(J.ch, [0, -.03, -.085])); G.loft([[-.10, .058, .026], [-.05, .112, .052], [.01, .124, .066], [.055, .098, .052]].map(([y, a, b]) => ({ o: V.mad(c, f.Y, y), x: V.mul(f.X, a), z: V.mul(f.Z, b), n: 2.1 })), { seg: 16, dome1: .02 }); }, ALL, m);
  g.dyn(CL.ink, (G) => { const b = V.add(J.chest, M.v(J.ch, [0, .02, -.215])); G.loft([[-.225, .135, .070], [-.20, .155, .092], [.05, .160, .098], [.185, .138, .080], [.225, .095, .050]].map(([y, a, d]) => ({ o: V.mad(b, f.Y, y), x: V.mul(f.X, a), z: V.mul(f.Z, d), n: 3.2 })), { seg: 20, dome1: .012 }); G.box(M.mul(M.axes(f.X, f.Y, f.Z, b), M.at(0, -.09, -.105)), [.105, .085, .025], .02); for (const s of [-1, 1]) G.tube([V.add(J.top, M.v(J.ch, [s * .10, .010, -.10])), V.add(J.top, M.v(J.ch, [s * .108, .030, .015])), V.add(J.chest, M.v(J.ch, [s * .118, .03, .140])), V.add(J.waist, M.v(J.ch, [s * .150, .05, .05]))], [.020, .020, .020, .018], { seg: 7, sub: 4, flat: .5 }); }, ALL, m);
  skin(g, D, J, m); g.dyn(MT.hair, (G) => { hairCap(G, J, r, 1.05); const q = hm(J); G.ell(M.mul(q, M.at(-r * .20, r * .80, r * .42), M.rz(.3)), [r * .62, r * .28, r * .50], { seg: 12, rows: 6 }); }, ALL, m);
  g.dyn(CL.metal, (G) => { const q = hm(J), a = []; for (let i = 0; i <= 10; i++) { const b = Math.PI * i / 10; a.push(M.p(q, [Math.cos(b) * r * .98, r * .06 + Math.sin(b) * r * 1.18, -r * .10])); } G.tube(a, a.map(() => r * .085), { seg: 7, sub: 2 }); for (const s of [-1, 1]) G.ell(M.mul(q, M.at(s * r * .95, -r * .02, -r * .08)), [r * .18, r * .36, r * .32], { seg: 12, rows: 7 }); }, ALL, m);
  const mid = V.mix(J.haL, J.haR, .5), glow = phone(g, m, V.add(mid, [0, .055, .015]), V.norm([0, .80, .55]), [0, .5, -.8], { on: o.on ?? 0, k: 1.4 }); return { ...A, J, glow }; }
