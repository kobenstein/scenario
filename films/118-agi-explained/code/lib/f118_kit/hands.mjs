// f118 kit · hands from close by: real forms with palm, fingers, thumb, nails, creases and a sleeve. Every pose has joints, so fingers can move.
import { unloop, patBand, plate, P, clamp, lerp, seg, E, sway, breath, ik, mixc, rgba, grad, poly, blob, circ, ell, rrect, join, spine, xf, solid, fill, clipTo, crescent, speck, speckR, wire, line, form, curve, lightDir } from './core.mjs';

export const SKIN = {
  you: { fill: '#e7a25a', lit: '#ffdfae', shade: '#a75a30', dark: '#6a3324', line: '#8a4628', nail: '#f8cf98', nailLit: '#fff0cf', rim: '#fff1c4' },
  night: { fill: '#34448c', lit: '#7f98e4', shade: '#141c52', dark: '#0a0f34', line: '#10174a', nail: '#5468b8', nailLit: '#9fb4f2', rim: '#b9ccff' },
  dusk: { fill: '#7a6690', lit: '#c3aed0', shade: '#3a2c5c', dark: '#221a40', line: '#2e2350', nail: '#a593b8', nailLit: '#e0d2e6', rim: '#ffe3b0' },
};
// night, dusk = other people, never you.
// RULE: "you" have ONE skin in the whole film: SKIN.you. In the dark only the shadow changes (wider, blue): SKIN.low has the same fill, light and nails. How dark it is comes from the light
// round it: dusk(ctx, x, y, …) in world.mjs multiplies everything outside the lit circle with blue, so what lies in the light keeps its colour. Never another skin colour for "you".
SKIN.low = { ...SKIN.you, shade: '#54406f', dark: '#2a2458', line: '#6a4058', rim: '#fff3cf' };
const SKINS = new Map([[0, SKIN.you], [6, SKIN.low]]);
export const skinIn = (dark) => { const k = Math.round(clamp(dark) * 6); let m = SKINS.get(k); if (!m) { m = Object.fromEntries(Object.keys(SKIN.you).map((q) => [q, mixc(SKIN.you[q], SKIN.low[q], k / 6)])); SKINS.set(k, m); } return m; };   // your skin while the light goes down: 0 lamp on … 1 dark; same colour, bluer shadow
export const SLEEVE = {
  coat: { fill: '#f1ab2c', lit: '#ffd566', shade: '#a9651f', dark: '#76401f', line: '#8f531c', rim: '#fff0b8' },
  night: { fill: '#1c2862', lit: '#4460b4', shade: '#0a0f34', dark: '#070a28', line: '#0a1038', rim: '#8fa9ee' },
  scrubs: { fill: '#2f5c8f', lit: '#7db2dd', shade: '#153054', dark: '#0e2040', line: '#15305a', rim: '#bfe0fa' },
  low: { fill: '#ffb71f', lit: '#ffe27a', shade: '#7a4a58', dark: '#3a2850', line: '#8a5236', rim: '#fff4c4' },   // the same coat by the light of a screen: blue shadow, a little more colour, because dusk() takes some
  white: { fill: '#c3cce6', lit: '#f4f6ff', shade: '#6c7ab0', dark: '#46538a', line: '#5a689e', rim: '#ffffff' },
};
const nrm = (S) => S.map((p, i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; });
// one finger or thumb around its joints J with radii R; it grows out of the palm without an outline at its base.
// o: { m, light, from, to (share of the length where the modelling fades in), nail: null | { turn −1…1, len }, crease: [joint index, …], cast: shape the finger throws its shadow on, castD, k, rim, w }
export function digit(ctx, J, R, o = {}) {
  const m = o.m || SKIN.you, NB = R[0] > 60 ? 16 : 9, S = spine(J, R, NB, o.k ?? .9), N = nrm(S), n = S.length, L = o.light || [-.5, -.85], from = o.from ?? .04, to = o.to ?? .42, wt = (i) => { if (o.full) return 1; const u = clamp((i / (n - 1) - from) / (to - from)); return u * u * (3 - 2 * u); }, r1 = S[n - 1][2], A = [], B = [];
  S.forEach((p, i) => { A.push([p[0] + N[i][0] * p[2], p[1] + N[i][1] * p[2], wt(i)]); B.push([p[0] - N[i][0] * p[2], p[1] - N[i][1] * p[2], wt(i)]); });
  const e = S[n - 1], ne = N[n - 1], cap = [], K = Math.max(11, Math.min(40, Math.round(r1 * .8))), sq = o.tip ?? 1.06; for (let j = 1; j < K; j++) { const a = Math.PI * j / K, c = Math.cos(a), s = Math.sin(a) * sq; cap.push([e[0] + (ne[0] * c + ne[1] * s) * r1, e[1] + (ne[1] * c - ne[0] * s) * r1, 1]); }
  const b0 = S[0], nb = N[0], base = [], bq = o.full ? 1 : .55; for (let j = 1; j < 8; j++) { const a = Math.PI * j / 8, c = Math.cos(a), s = Math.sin(a) * bq; base.push([b0[0] - (nb[0] * c + nb[1] * s) * b0[2], b0[1] - (nb[1] * c - nb[0] * s) * b0[2], wt(0)]); }
  unloop(A); unloop(B); const pts = [...A, ...cap, ...B.reverse(), ...base];
  if (o.cast) { const d = o.castD ?? r1 * .5, [dx, dy] = lightDir(L, e[0], e[1]), cs = poly(pts.filter((p) => p[2] > .55)); clipTo(ctx, o.cast, () => { for (const q of [1.3, .9, .5]) { ctx.save(); ctx.globalAlpha *= .2; fill(ctx, (c) => cs(c, -dx * d * q, -dy * d * q), m.dark); ctx.restore(); } }); }
  let fl = m.fill; if (o.melt) { const q = S[Math.round((n - 1) * (o.melt === true ? to * .85 : o.melt))]; fl = grad(ctx, b0[0], b0[1], q[0], q[1], [0, rgba(m.fill, 0)], [o.melt0 ?? .35, rgba(m.fill, 0)], [1, rgba(m.fill, 1)]); }   // melt: the base dissolves into the palm below
  const sh = form(ctx, pts, { fill: fl, light: L, lit: m.lit, litW: r1 * (o.litW ?? .95), litA: o.litA ?? .85, shade: m.shade, shadeW: r1 * (o.shadeW ?? 1.25), shadeA: o.shadeA ?? .95, line: m.line, lineW: Math.max(1.4, r1 * .11), lineA: .75, rim: o.rim === null ? null : o.rim || m.rim, rimW: Math.max(1.2, r1 * .13), rimA: o.rimA ?? .85, inside: () => {
    for (const c of o.crease || []) { const i = Math.min(n - 2, Math.round(c * NB)), p = S[i], q = N[i], tx = q[1], ty = -q[0]; for (const [d, w, a] of [[-.16, .62, .5], [.14, .5, .34]]) { const pt = []; for (let j = -4; j <= 4; j++) { const v = j / 4; pt.push([p[0] + q[0] * v * w * p[2] + tx * (d + .14 * v * v) * p[2], p[1] + q[1] * v * w * p[2] + ty * (d + .14 * v * v) * p[2]]); } line(ctx, pt, m.line, Math.max(1, p[2] * .075), { a: a * (o.creaseA ?? 1) }); } }
    if (o.nail) { const tn = o.nail.turn ?? 0, ln = (o.nail.len ?? 1.5) * r1, fx = ne[1], fy = -ne[0], ox = e[0] + ne[0] * tn * r1 * .52, oy = e[1] + ne[1] * tn * r1 * .52, hw = r1 * .66 * (1 - Math.abs(tn) * .42), P2 = (a, b) => [ox + fx * a + ne[0] * b, oy + fy * a + ne[1] * b], f1 = r1 * (o.nail.over ?? .78), nl = blob([P2(f1, 0), P2(f1 * .8, hw * .72), P2(f1 * .2, hw), P2(f1 - ln * .72, hw * .9), P2(f1 - ln, hw * .34), P2(f1 - ln, -hw * .34), P2(f1 - ln * .72, -hw * .9), P2(f1 * .2, -hw), P2(f1 * .8, -hw * .72)], .95);
      wire(ctx, nl, m.line, Math.max(1, r1 * .1), .45); solid(ctx, nl, { fill: m.nail, light: L, lit: m.nailLit, litW: hw * .9, litA: .9, shade: mixc(m.fill, m.shade, .35), shadeW: hw * .7, shadeA: .7 }); }
    if (o.inside) o.inside(ctx, S, N); } });
  sh.S = S; sh.N = N; sh.pts = pts; return sh;
}
// palm / back of the hand: control points [x, y, weight, corner]
export function palm(ctx, pts, o = {}) { const m = o.m || SKIN.you, c = curve(pts, o.k ?? 1, 9), W = o.w ?? 40, f = form(ctx, c, { fill: m.fill, light: o.light || [-.5, -.85], lit: m.lit, litW: W * .6, litA: o.litA ?? .8, shade: m.shade, shadeW: W, shadeA: o.shadeA ?? .95, line: m.line, lineW: Math.max(1.5, W * .05), lineA: .7, rim: o.rim === null ? null : o.rim || m.rim, rimW: Math.max(1.4, W * .06), rimA: o.rimA ?? .85, inside: () => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of c) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, [dx, dy] = lightDir(o.light, cx, cy), R = Math.abs(dx) * (x1 - x0) / 2 + Math.abs(dy) * (y1 - y0) / 2; speck(ctx, cx - dx * R * 1.05, cy - dy * R * 1.05, cx + dx * R * .35, cy + dy * R * .35, m.shade, o.turnA ?? .5, { soft: .45, grain: .5, top: .7 }); if (o.inside) o.inside(ctx); } }); return f; }
// sleeve: starts at the wrist (x, y), runs along the angle a. w0 = half width at the cuff, w1 at the far end, len. bow > 0: cuff edge bulges towards the hand
export function sleeve(ctx, x, y, a, w0, w1, len, o = {}) {
  const m = o.m || SLEEVE.coat, L = o.light || [-.5, -.85], bow = o.bow ?? .24, t = o.t ?? 0, M = (p) => xf(p, { x, y, r: a }), sw = sway(t, o.p ?? 1) * w0 * .02, W = (u) => lerp(w0, w1, u ** .8), q = [], f = o.flip ?? 1;
  for (let j = -4; j <= 4; j++) { const v = j / 4; q.push([-bow * w0 * (1 - v * v), v * w0, 1, Math.abs(j) === 4 ? 1 : 0]); }
  const lo = [], up = []; for (let i = 1; i <= 6; i++) { const u = i / 6, b = Math.sin(i * 2.3 + (o.p ?? 0)) * w0 * .05; lo.push([len * u, W(u) + b + sw, i === 6 ? 0 : 1]); up.unshift([len * u, -W(u) + Math.sin(i * 1.9 + 1 + (o.p ?? 0)) * w0 * .05 + sw, i === 6 ? 0 : 1]); }
  const c = curve(M([...q, ...lo, ...up].map((p) => [p[0], p[1]])).map((p, i) => { const s = [...q, ...lo, ...up][i]; return [p[0], p[1], s[2], s[3]]; }), .9, 8), S = (p) => M(p);
  // shadow of the cuff on the hand (o.on): soft, stippled, one pass per band (many weak layers on top of each other would leave coloured steps)
  if (o.on) clipTo(ctx, o.on, () => { const sh = poly(c), n = 9, ux = -Math.cos(a) * w0 * .44, uy = -Math.sin(a) * w0 * .44, g0 = ctx.globalAlpha, dk = o.onCol || SKIN.you.dark; for (let i = 1; i <= n; i++) { const p = i > 1 ? (i - 1) / n : -.25, k = 1 - (i - .5) / n; ctx.beginPath(); sh(ctx, ux * i / n, uy * i / n); sh(ctx, ux * p, uy * p); ctx.globalAlpha = g0 * .46 * k ** 1.3; ctx.fillStyle = dk; ctx.fill('evenodd'); ctx.globalAlpha = g0 * .7; ctx.fillStyle = patBand(dk, i, n, .55, .3); ctx.fill('evenodd'); } });
  if (o.only === 'cast') return null;
  return form(ctx, c, { fill: m.fill, light: L, lit: m.lit, litW: w0 * .55, litA: .85, shade: m.shade, shadeW: w0 * .85, line: m.line, lineW: Math.max(1.5, w0 * .035), lineA: .7, rim: o.rim === null ? null : o.rim || m.rim, rimW: Math.max(1.4, w0 * .035), rimA: o.rimA ?? .8, inside: () => {
    // folds: soft valleys that start at one side and die out in the cloth
    for (const [u0, v0, u1, v1, wd] of [[.2, .98, .36, .05, .5], [.34, -1, .56, .1, .55], [.56, 1, .76, -.05, .6], [.78, -1, .95, .15, .5]]) { const up1 = [], dn = [], p0 = [len * u0, v0 * W(u0)], p1 = [len * u1, v1 * W(u1)], md = [len * lerp(u0, u1, .3), lerp(v0, v1, .65) * W(u0)]; for (let i = 0; i <= 12; i++) { const u = i / 12, A = (1 - u) ** 2, B = 2 * u * (1 - u), C = u * u, px = A * p0[0] + B * md[0] + C * p1[0], py = A * p0[1] + B * md[1] + C * p1[1], w = wd * w0 * .5 * Math.sin(Math.PI * Math.min(1, .16 + u * .84)) ** .8; up1.push([px, py]); dn.unshift([px + w, py + w * .16 * -Math.sign(v0)]); }
      const g = poly(S([...up1, ...dn])), s0 = S(up1), mid = s0[4], far = S([[lerp(p0[0], p1[0], .35) + wd * w0 * .5, lerp(p0[1], p1[1], .35)]])[0]; clipTo(ctx, g, () => speck(ctx, mid[0], mid[1], far[0], far[1], m.shade, .8, { soft: .5, grain: .6 })); line(ctx, s0.slice(0, 7), m.line, Math.max(1, w0 * .024), { a: .4 }); line(ctx, s0.slice(0, 4), m.line, Math.max(1, w0 * .034), { a: .35 }); }
    // cuff: seam, stitches, snap
    const arc = (d, v0 = -1, v1 = 1) => S(Array.from({ length: 13 }, (_, i) => { const v = lerp(v0, v1, i / 12); return [-bow * w0 * (1 - v * v) + d * w0, v * w0 * (1 + .06 * d)]; })); line(ctx, arc(.34), m.line, Math.max(1.2, w0 * .03), { a: .75 }); line(ctx, arc(.41), m.lit, Math.max(1, w0 * .018), { a: .5 }); line(ctx, arc(.27), m.line, Math.max(1, w0 * .016), { a: .45, dash: [w0 * .07, w0 * .06] });
    if (o.snap !== false) { const [p] = S([[-bow * w0 * .62 + w0 * .17, f * w0 * .52]]); solid(ctx, circ(p[0], p[1], w0 * .1), { fill: m.shade, light: L, lit: m.lit, litW: w0 * .08, rim: m.rim, rimW: Math.max(1, w0 * .016) }); }
  } });
}
function speckIn(ctx, g, [a, b], col) { clipTo(ctx, g, () => speck(ctx, a[0], a[1], b[0], b[1], col, 1, { soft: .4, grain: .7 })); }

// ---------- poses. Origin = the point that matters (centre of the phone, tip of the pen, tip of the finger, middle of the palm). Units: phone width 150 ----------
// hand(ctx, pose, x, y, s, t, o)  pose: 'type' (thumb on a phone / sheet held at its right edge) | 'hold' (one hand round a phone, thumb free) | 'pinch' (pen, key, card) | 'point' | 'open' | 'grip'
// o: { m: skin, sl: sleeve material, light, r (turn), flip −1 = left hand, item: (ctx, K) => draws the held thing between the finger layers, sleeve: false, sleeveLen, …pose values }
// K = { P(a, b) → screen point, M(pts), s, r, flip } maps the local units of the pose to the screen
export function hand(ctx, pose, x, y, s, t = 0, o = {}) {
  const r = o.r ?? 0, f = o.flip ?? 1, m = o.m || SKIN.you, L = o.light || [-.5, -.85], M = (p) => xf(p.map((q) => [q[0], q[1]]), { x, y, s, r, flip: f }).map((q, i) => [q[0], q[1], p[i][2] ?? 1, p[i][3] ?? 0]), P1 = (a, b) => M([[a, b]])[0].slice(0, 2), K = { P: P1, M, s, r, flip: f, x, y, t, light: L, m }, A = (a) => (f > 0 ? a : Math.PI - a) + r;
  const D = (J, R, q = {}) => digit(ctx, M(J).map((p) => [p[0], p[1]]), R.map((v) => v * s), { m, light: L, rim: o.rim, rimA: o.rimA, ...q }), Q = (p, q = {}) => palm(ctx, M(p), { m, light: L, w: 40 * s, rim: o.rim, rimA: o.rimA, ...q }), Z = (px, py, a, w0, w1, q = {}) => { if (o.sleeve === false) return; const p = P1(px, py); sleeve(ctx, p[0], p[1], A(a), w0 * s, w1 * s, (o.sleeveLen ?? 420) * s, { m: o.sl || SLEEVE.coat, light: L, t, p: f > 0 ? 1 : 3, flip: f, rim: o.sleeveRim, rimA: o.rimA, onCol: m.dark, ...q }); };
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const res = POSE[pose](ctx, { K, D, Q, Z, t, o, m, L, s, item: () => o.item && o.item(ctx, K) }); ctx.restore(); return res || K;
}
const flexThumb = (base, mcp, l1, l2, tip, bend) => { const r = ik(mcp[0], mcp[1], tip[0], tip[1], l1, l2, bend); return [base, mcp, r.j, r.e]; };
const TYPE_PALM = [[20, 40, 0], [70, 0, .3], [100, -2, 1], [122, 20, 1], [137, 64, 1], [150, 120, 1], [164, 176, 1], [182, 236, .5], [164, 300, 0], [92, 290, .3], [58, 214, .4], [30, 150, 0]];
const POSE = {
  // thumb in front, fingers behind the thing. tip: where the thumb pad lands (local), press 0…1. layer 1 = only what lies behind the thing, 2 = only what lies in front, 3 = only the sleeve, 4 = thumb without the sleeve
  type(ctx, { K, D, Q, Z, o, s, item }) {
    const tip = o.tip || [34, 58], pr = o.press ?? 0, mv = [clamp((tip[0] - 34) / 80, -1, 1) * 9, clamp((tip[1] - 58) / 90, -1, 1) * 12], ly = o.layer ?? 0;
    const cf = o.cuff ?? 0, Zz = (q) => Z(lerp(160, 118, cf), lerp(268, 210, cf), lerp(1.14, 1.1, cf), lerp(54, 66, cf), 88, q);
    if (ly < 2) { Q(TYPE_PALM, { inside: () => { line(ctx, curveOpen(K.M([[92, 14], [112, 48], [124, 100]])), K.m.line, 2.2 * s, { a: .5 }); } }); Zz({ on: poly(curve(K.M(TYPE_PALM), 1, 9)), only: 'cast' }); }   // the cuff throws its shadow on the whole width of the hand, not only on the thumb
    if (item) item(); if (ly === 1) return K;
    if (ly === 3) { Zz({}); return K; }
    const J = flexThumb([136, 236], [116 + mv[0], 142 + mv[1]], 72, 55, [tip[0], tip[1] + pr * 2], 1), th = D(J, [38, 28, 21, 15.6 + pr * .8], { nail: { turn: .12 }, crease: [2], from: .1, to: .5, melt: lerp(.36, .46, cf), melt0: lerp(.35, .62, cf), cast: o.on, castD: (12 - pr * 7) * s });
    if (ly !== 4) Zz({}); return { ...K, thumb: K.P(J[3][0], J[3][1]) };
  },
  hold(ctx, { K, D, Q, Z, o, s, t, item }) {
    const tip = o.tip || [26, 6], pr = o.press ?? 0, gr = o.gripT ?? 0, ly = o.layer ?? 0;
    if (ly !== 2) Q([[50, -30, 0], [84, -8, .2], [112, 24, 1], [132, 76, 1], [146, 140, 1], [150, 200, 1], [140, 262, 1], [136, 330, .3], [20, 336, .3], [4, 262, 1], [-28, 206, 1], [-52, 150, .3], [-20, 60, 0]], { w: 52 * s });
    if (item) item(); if (ly === 1) return K;
    for (const [i, yy, rr] of [[3, 106, 15], [2, 68, 17.6], [1, 26, 18.6], [0, -17, 17.8]]) D([[-91 + (i === 3 ? 5 : 0), yy + 7], [-78, yy + 2], [-61 + gr * 3 + (i === 3 ? 4 : 0) - (i === 0 ? -2 : 0), yy - 5]], [rr, rr * .98, rr * .82], { full: true, nail: { turn: -.3, len: 1.3, over: .62 }, cast: o.on, castD: 6 * s });
    const mv = [clamp((tip[0] - 26) / 80, -1, 1) * 8, clamp((tip[1] - 6) / 90, -1, 1) * 16], J = flexThumb([98, 226], [108 + mv[0], 112 + mv[1]], 76, 58, tip, 1), th = D(J, [42, 30, 21.5, 16 + pr * .8], { nail: { turn: .1 }, crease: [2], from: .16, to: .54, melt: .36, cast: o.on, castD: (16 - pr * 10) * s });
    Z(80, 318, 1.5, 66, 96, { on: th }); return { ...K, thumb: K.P(J[3][0], J[3][1]) };
  },
  // three fingers close on a thing at (52, −62); the thing's axis runs through the origin at −52°. close 0…1 opens the grip a little
  pinch(ctx, { K, D, Q, Z, o, s, item }) {
    const op = 1 - (o.close ?? 1), pi = D([[232, 70], [168, 72], [124, 52], [106, 60]], [24, 19.5, 16.5, 13], { from: .1, to: .4 }), ri = D([[222, 40], [144, 34], [94, 14], [76, 24]], [26, 21.5, 18, 14], { crease: [1], from: .1, to: .4 });
    const mi = D([[204, -44], [128, -62], [78, -46 + op * 10], [44, -26 + op * 14]], [26, 20.5, 17, 13], { crease: [2], from: .1, to: .45 });
    const pa = Q([[150, -90, 0], [182, -140, .2], [222, -152, 1], [272, -128, 1], [326, -80, 1], [376, -22, .5], [372, 96, 0], [310, 112, .7], [246, 104, 1], [196, 74, .2], [150, 20, 0], [140, -40, 0]], { w: 46 * s });
    const ix = D([[226, -116], [150, -148 - op * 6], [90, -116 - op * 10], [52, -72 - op * 16]], [27, 21.5, 17.5, 13.4], { nail: { turn: -.42, len: 1.4 }, crease: [1, 2], from: .1, to: .42 });
    if (item) item();
    const th = D([[250, 34], [168, 2 + op * 4], [106, -26 + op * 8], [58, -50 + op * 14]], [40, 28, 21, 15.4], { nail: { turn: .3, len: 1.5 }, crease: [2], from: .16, to: .5, melt: .4, cast: o.on, castD: 6 * s });
    Z(364, 38, .32, 66, 96, { on: pa }); return K;
  },
  // forefinger out, tip at the origin, hand comes from below right (seen from the back of the hand). press 0…1
  point(ctx, { K, D, Q, Z, o, s, item }) {
    const pr = o.press ?? 0, k = pr * 5; if (item) item();
    const th = D([[204, 268], [138, 226], [100, 178], [101, 134]], [30, 24, 19.6, 15], { nail: { turn: -.5 }, crease: [2], from: .12, to: .4 });
    const pi = D([[240, 178], [222, 122], [208, 98]], [20, 18, 15.5], { from: .1, to: .5, litA: .6 }), ri = D([[214, 170], [190, 110], [174, 86]], [23, 21, 18], { from: .1, to: .5, litA: .7, cast: pi, castD: 5 * s }), mi = D([[182, 170], [154, 108], [136, 82]], [25, 22.5, 19.5], { from: .1, to: .5, litA: .8, cast: ri, castD: 5 * s });
    const pa = Q([[118, 176, 0], [138, 140, 0], [180, 122, 0], [222, 126, 0], [252, 152, .5], [272, 204, 1], [298, 268, 1], [322, 326, .3], [236, 366, .2], [204, 318, 1], [178, 282, .2], [140, 224, 0]], { inside: () => { for (const [a, b, c] of [[[150, 160], [184, 232], [232, 300]], [[186, 152], [212, 224], [248, 288]], [[218, 154], [236, 214], [262, 270]]]) tendon(ctx, curveOpen(K.M([a, b, c])), K.m.shade, 6 * s, .2); for (const [a, b] of [[142, 156], [184, 144], [220, 146]]) { const p = K.P(a, b); speckR(ctx, p[0], p[1], 0, 18 * s, K.m.lit, .3, { soft: .3, grain: .7 }); } } });
    const ix = D([[150, 178], [92 + k * .3, 106 + k * .2], [48 + k * .4, 56], [9, 10]], [25, 20.5, 17, 13 + pr * .7], { nail: { turn: .08, len: 1.55 }, crease: [1, 2], from: .12, to: .4, melt: .26, cast: mi, castD: 6 * s });
    Z(280, 346, 1.02, 62, 92, { on: pa }); return K;
  },
  // back of the hand, fingers up. spread −.5…1.5, curl 0…1 or curls: [forefinger, middle, ring, little] (two fingers through a ring), palmUp: true shows the inside
  open(ctx, { K, D, Q, Z, o, s, t, item }) {
    const sp = o.spread ?? .5, cu = o.curl ?? 0, up = o.palmUp, F = [[-45, -2, 106, 14.4, -.17], [-15, -13, 120, 15.2, -.05], [16, -9, 111, 14.6, .07], [45, 8, 86, 12.6, .2]], idle = (i) => sway(t, i * 1.3 + 2, .8) * .02;
    if (item && o.under) item();
    const th = () => { const a = -.72 - sp * .42 + (o.thumbIn ?? 0) * .6 + idle(5); const b = [-22, 118], m1 = [-66 - sp * 6, 72], j = [m1[0] + 46 * Math.sin(a), m1[1] - 46 * Math.cos(a)], e = [j[0] + 38 * Math.sin(a + .34), j[1] - 38 * Math.cos(a + .34)]; return D([b, m1, j, e], [30, 23, 18.6, 14], { nail: up ? null : { turn: -.3 }, crease: [2], from: .12, to: .45 }); };
    th(); const fs = F.map(([fx, fy, ln, rr, a0], i) => { const cu = o.curls?.[i] ?? o.curl ?? 0, a = a0 * (.6 + sp * 1.15) + idle(i), c = 1 - cu * .5, l1 = ln * .44 * c, l2 = ln * .32 * Math.max(.05, 1 - cu * 1.06), l3 = ln * .24 * Math.max(.05, 1 - cu * 1.2), ad = a * (1 - cu * .3), p0 = [fx * .84, fy + 34], p1 = [fx, fy], p2 = [fx + l1 * Math.sin(a), fy - l1 * Math.cos(a)], p3 = [p2[0] + l2 * Math.sin(ad), p2[1] - l2 * Math.cos(ad)], p4 = [p3[0] + l3 * Math.sin(ad), p3[1] - l3 * Math.cos(ad)]; const tl = l2 + l3, q = E.sio(seg(cu, .5, .74)), h = clamp(cu / .5), J = cu < .5 ? [p0, p1, p2, p3, p4] : tl > rr * .7 ? [p0, p1, p2, [p2[0] + tl * Math.sin(ad), p2[1] - tl * Math.cos(ad)]] : [p0, p1, [p2[0] + tl * Math.sin(ad), p2[1] - tl * Math.cos(ad)]], r2 = lerp(1.11, 1.18, q), re = lerp(.95, 1.18, q), RR = (J.length === 5 ? [1.1, 1.2, 1.11, lerp(.98, 1.03, h), lerp(.82, .95, h)] : J.length === 4 ? [1.1, lerp(1.2, 1.24, q), r2, re] : [1.12, 1.24, 1.18]).map((k) => k * rr), nl = 1.45 * (1 - cu / .46); return () => D(J, RR, { nail: up || nl < .14 ? null : { turn: a0 * .8, len: nl }, crease: up ? [1, 2, 3] : cu > .5 ? [] : [2, 3], creaseA: up ? 1 : 1 - h, from: lerp(.22, .3, q), to: lerp(.46, .62, q) }); }); fs[3](); fs[0](); fs[2](); fs[1]();
    const pa = Q([[-62, 10, .5], [-46, -14, 0], [-14, -26, 0], [18, -22, 0], [50, -4, 0], [66, 18, .7], [66, 70, 1], [54, 122, 1], [46, 176, .3], [-34, 176, .3], [-46, 126, 1], [-64, 90, .3], [-70, 48, .5]], { inside: () => { if (up) { for (const g of [[[-60, 34], [-10, 44], [40, 26]], [[-62, 40], [-24, 70], [-18, 130]], [[-44, 62], [6, 66], [54, 40]]]) line(ctx, curveOpen(K.M(g)), K.m.line, 2.6 * s, { a: .5 }); const p = K.P(-34, 92); speckR(ctx, p[0], p[1], 0, 40 * s, K.m.lit, .4); } else { for (const [a, b, c] of [[[-44, 14], [-28, 70], [-14, 130]], [[-15, 4], [-8, 66], [0, 128]], [[17, 8], [14, 68], [10, 128]], [[46, 22], [34, 74], [20, 128]]]) tendon(ctx, curveOpen(K.M([a, b, c])), K.m.shade, 7 * s, .18); for (const [a, b] of F) { const p = K.P(a, b + 9); speckR(ctx, p[0], p[1], 0, 16 * s, K.m.lit, .28, { soft: .3, grain: .7 }); } } } });
    if (item && !o.under) item(); Z(6, 158, Math.PI / 2 + (o.wrist ?? 0), 52, 78, { on: pa }); return K;
  },
  // fist round an upright handle at x = 0 (stamp, magnifier, lever); the arm comes from the right
  grip(ctx, { K, D, Q, Z, o, s, item }) {
    const pa = Q([[20, -58, 0], [66, -70, .8], [118, -56, 1], [164, -22, 1], [206, 12, .4], [196, 104, .2], [142, 112, 1], [84, 112, 1], [30, 96, 0]], { w: 44 * s }); if (item) item();
    for (const [i, yy, rr] of [[3, 82, 16], [2, 46, 19.5], [1, 6, 21], [0, -34, 20]]) D([[96 - i * 3, yy + 2], [34, yy - 4], [-22 + i * 3, yy - 1], [-40 + i * 4, yy + 7]], [rr * 1.05, rr, rr * .92, rr * .76], { crease: [1], from: .12, to: .4, melt: .34 });
    const th = D([[132, 22], [84, -34], [28, -58], [-18, -48]], [32, 24, 20, 15], { nail: { turn: .2 }, crease: [2], from: .12, to: .45, melt: .36, castD: 6 * s }); Z(196, 56, .3, 60, 90, { on: pa }); return K;
  },
};
const tendon = (ctx, p, col, w, a) => { const n = p.length; for (let i = 0; i < n - 1; i += 2) line(ctx, p.slice(i, Math.min(n, i + 3)), col, w * (1 - i / n * .5), { a: a * Math.sin(Math.PI * (i + 1) / n), cap: 'butt' }); };
export const curveOpen = (p, n = 9) => { const q = [p[0], ...p, p[p.length - 1]], o = []; for (let i = 1; i < q.length - 2; i++) for (let j = 0; j < n; j++) { const u = j / n, h = (k) => .5 * (2 * q[i][k] + (q[i + 1][k] - q[i - 1][k]) * u + (2 * q[i - 1][k] - 5 * q[i][k] + 4 * q[i + 1][k] - q[i + 2][k]) * u * u + (3 * q[i][k] - q[i - 1][k] - 3 * q[i + 1][k] + q[i + 2][k]) * u * u * u); o.push([h(0), h(1)]); } o.push([p[p.length - 1][0], p[p.length - 1][1]]); return o; };
// what does not move of a hand (palm, sleeve) as a plate: painted once at hand scale S, drawn at scale hs. Saves about 70 ms per picture when the hands are large
const IDS = new WeakMap(), idOf = (m) => { if (!m) return 0; let i = IDS.get(m); if (!i) IDS.set(m, i = ++idOf.n); return i; }; idOf.n = 0;
function stillPart(ctx, part, x, y, hs, S, f, q, L, m) {
  const bm = 720 / S, [a0, b0, a1, b1] = part === 'palm' ? [4, -20, 202, Math.min(318, bm)] : [40, 130, 137 + Math.max(0, bm - 200) * .51 + 140, bm]; if (b1 <= b0) return; const ox = f > 0 ? -a0 * S : a1 * S, oy = -b0 * S, u = hs / S;
  const c = plate(['hand', part, f, S.toFixed(3), idOf(m), idOf(q.sl), q.cuff ?? 0, q.sleeveLen ?? 0, q.rimA ?? 1, L.map((v) => (typeof v === 'number' ? Math.round(v * 20) / 20 : v)).join(',')].join('|'), (a1 - a0) * S, (b1 - b0) * S, (g) => { g.translate(ox, oy); hand(g, 'type', 0, 0, S, 0, { ...q, on: undefined, tip: undefined, m, light: L, flip: f, layer: part === 'palm' ? 1 : 3 }); });
  ctx.save(); ctx.translate(x, y); ctx.scale(u, u); ctx.drawImage(c, -ox, -oy); ctx.restore();
}
// both hands on one thing (phone, sheet): hands behind, thing, thumbs in front. o: { tipL, tipR, pressL, pressR (local units of the right hand; tipL mirrored), item, m, sl, light }
//   still: S0 + states: [{ light, m }, { light, m }] + mix 0…1: palms and sleeves come from plates painted at scale S0 in two lights (a point light is given relative to the thing, in pixels at S0) and mixed; use it for long close views
export function hands2(ctx, x, y, s, t = 0, o = {}) {   // o.ratio: size of the hands relative to the thing (1; .88 for a close view), o.hy: hands higher or lower (units), o.cuff 0…1: sleeves pulled up over the heel of the hand. Tips stay in the units of the thing
  const k = o.ratio ?? 1, hs = s * k, dx = 75 * s * (1 - k), dy = (o.hy ?? 0) * s, tp = (p) => p && [(p[0] * s - dx) / hs, (p[1] * s - dy) / hs], q = { m: o.m, sl: o.sl, light: o.light, r: o.r, rimA: o.rimA, sleeveLen: o.sleeveLen, on: o.on, cuff: o.cuff }, R = { ...q, tip: tp(o.tipR), press: o.pressR }, G = { ...q, flip: -1, tip: tp(o.tipL), press: o.pressL };
  const S0 = o.still, ST = S0 && !o.r && o.states ? o.states : null, both = (part) => { for (const f of [-1, 1]) ST.forEach((c, i) => { const a = i ? clamp(o.mix ?? 0) : 1; if (a <= .004 || (i === 0 && ST[1] && (o.mix ?? 0) >= .996)) return; const L = c.light[2] === 'p' ? [c.light[0] - f * 75 * S0 * (1 - k), c.light[1] - (o.hy ?? 0) * S0, 'p'] : c.light; ctx.save(); ctx.globalAlpha *= a; stillPart(ctx, part, x + f * dx, y + dy + (part === 'palm' ? 0 : .8 * sway(t, f + 2)), hs, S0 * k, f, c.sl ? { ...q, sl: c.sl } : q, L, c.m || SKIN.you); ctx.restore(); }); };
  if (ST) both('palm'); else { hand(ctx, 'type', x - dx, y + dy, hs, t, { ...G, layer: 1 }); hand(ctx, 'type', x + dx, y + dy, hs, t, { ...R, layer: 1 }); }
  const K = { P: (a, b) => xf([[a, b]], { x, y, s, r: o.r ?? 0 })[0], x, y, s, r: o.r ?? 0, t, light: o.light }; if (o.item) o.item(ctx, K);
  const l = hand(ctx, 'type', x - dx, y + dy, hs, t, { ...G, layer: ST ? 4 : 2 }), r = hand(ctx, 'type', x + dx, y + dy, hs, t, { ...R, layer: ST ? 4 : 2 }); if (ST) both('sleeve'); return { ...K, thumbL: l.thumb, thumbR: r.thumb };
}
