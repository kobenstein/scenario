// Film 118 · station 3 · own drawings (only for scenes/s3.mjs; myPage, envelope, CHART and mornings may be reused by later stations). Everything is a pure function of t, drawn with Canvas 2D over the kit of the film.
// Cameras are MAPPINGS (C.p), never ctx.scale, so grain and ink stay sharp from close by.
import * as K from './f118_kit.mjs';
import { hw, hwW, hwTip, sheet, penHand, bent, bentMesh, wood } from './f118_s1.mjs';
import { canvas } from '../../../../bausatz/base.mjs';
export { hw, hwW, hwTip, sheet, penHand, bent, bentMesh, wood };
const { P, E, seg, go, lerp, clamp, sway, breath, flick, spring, shake, prng, fill, clipTo, line, wire, poly, blob, circ, ell, rrect, join, solid, form, curve, curveOpen, limb, xf, ik, speck, speckR, glow, halo, grad, gradR, rgba, mixc, type, textW, pat, drop, tickbox, check, crescent } = K;
// A canvas that was only painted is copied in full (8 bytes … 15 MB) by every single drawImage: slow, and the memory is only given back by the garbage collector.
// One read and one empty stroke later it is drawn directly (measured: 40 strips of a page 122 ms, 316 MB → 7 ms, 8 MB). So every plate is settled once after painting
export const settle = (x) => { x.getImageData(0, 0, 1, 1); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 0; x.fillRect(0, 0, 1, 1); x.restore(); };
// One key, one picture: two plates under one name would show whichever was painted first, so a second size under the same key stops the render
const SIZE = new Map();
export const plate = (key, w, h, paint) => { const q = Math.ceil(w) * 1e5 + Math.ceil(h), was = SIZE.get(key); if (was === undefined) SIZE.set(key, q); else if (was !== q) throw new Error(`[s3] plate "${key}" is used for two pictures`); return K.plate(key, w, h, (x, a, b) => { paint(x, a, b); settle(x); }); };

// ---------- a table of chance: rn(i) 0…1, always the same ----------
const RND = (() => { const r = prng(3303); return Array.from({ length: 1009 }, () => r()); })();
export const rn = (i) => RND[((Math.floor(i) % 1009) + 1009) % 1009];
export const TAU = Math.PI * 2, RAD = Math.PI / 180;

// ---------- cameras ----------
export const cam = ([cx, cy, z = 1]) => ({ z, cx, cy, p: (x, y) => [(x - cx) * z + 960, (y - cy) * z + 540], X: (x) => (x - cx) * z + 960, Y: (y) => (y - cy) * z + 540, m: (pts) => pts.map((q) => [(q[0] - cx) * z + 960, (q[1] - cy) * z + 540, ...q.slice(2)]) });
export const camPath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = K.camMix(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };
// numbers or points along moves: [[t0, dur, target, ease?], …]
export const along = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; const u = (e || E.sio)(seg(t, t0, t0 + d)); c = Array.isArray(c) ? c.map((v, i) => lerp(v, to[i] ?? v, u)) : lerp(c, to, u); } return c; };
// the eye itself in space: X right, Y up, Z away from us. q = { x, y, z (where the eye is), phi (degrees it looks down), F, cx, cy } → p(X, Y, Z) = [x, y, scale, depth]
export function eye(q) { const F = q.F ?? 1500, a = q.phi * RAD, s = Math.sin(a), c = Math.cos(a), cx = q.cx ?? 960, cy = q.cy ?? 540, p = (X, Y, Z) => { const dx = X - q.x, dy = Y - q.y, dz = Z - q.z, d = Math.max(60, dz * c - dy * s), k = F / d; return [cx + dx * k, cy - (dy * c + dz * s) * k, k, d]; }; return { q, p, F }; }
export const eyeMix = (a, b, u) => { const o = {}; for (const [k, d] of [['x', 0], ['y', 0], ['z', 0], ['phi', 0], ['F', 1500], ['cx', 960], ['cy', 540]]) o[k] = lerp(a[k] ?? d, b[k] ?? d, u); return o; };
export const eyePath = (t, first, moves) => { let c = first; for (const [t0, d, to, e] of moves) { if (t <= t0) break; c = eyeMix(c, to, (e || E.sio)(seg(t, t0, t0 + d))); } return c; };
// flat things lying on the plane Y = y: fn(ctx) draws in world units round (X, Z), x to the right, y towards us
export function flatOn(ctx, C, X, Z, fn, y = 0, h = 10) { const o = C.p(X, y, Z), a = C.p(X + h, y, Z), b = C.p(X, y, Z - h); ctx.save(); ctx.transform((a[0] - o[0]) / h, (a[1] - o[1]) / h, (b[0] - o[0]) / h, (b[1] - o[1]) / h, o[0], o[1]); fn(ctx); ctx.restore(); }

// ---------- light of the day ----------
export const ALL = (ctx, st) => { ctx.fillStyle = st; ctx.fillRect(-1920, -1080, 5760, 3240); };
// the lower edge of a bright picture lies in its own shade, so white subtitles stay readable
export const shadeLow = (ctx, a = .5, col = '#3a2338', y0 = 800, y1 = 1100) => { if (a <= 0) return; ctx.fillStyle = grad(ctx, 0, y0, 0, y1, rgba(col, 0), [.45, rgba(col, a * .72)], [1, rgba(col, a)]); ctx.fillRect(-1920, y0, 5760, 2400); };
// morning sky as three colours with a few flat bands of cloud
export function morningSky(ctx, y0, y1, c = ['#8ea9e4', '#ecc8c6', '#ffd9a0']) { ctx.fillStyle = grad(ctx, 0, y0, 0, y1, c[0], [.55, c[1]], [1, c[2]]); ctx.fillRect(-1920, -1080, 5760, 3240); }
// clothes for the light of the day (nobody but you wears yellow). Skin of others: warm mauve
const legs = (f, l, s) => ({ fill: f, lit: l, shade: s, dark: s });
Object.assign(K.WEAR, {
  d3tweed: { m: { fill: '#8a6152', lit: '#e3b58c', shade: '#4c3346', dark: '#38263a', seam: '#432c3c' }, hem: 41, leg: legs('#3c4078', '#7a86c8', '#1f2350') },
  d3lilac: { m: { fill: '#8f7fbe', lit: '#d9ccf2', shade: '#51437f', dark: '#3b3064', seam: '#4d3f78' }, hem: 41, leg: legs('#3a3f7c', '#7683c6', '#1e2250') },
  d3rose: { m: { fill: '#c08189', lit: '#f6c6b8', shade: '#734459', dark: '#573248', seam: '#6d4055' }, hem: 21, leg: legs('#4a3f6e', '#8a7bb0', '#2a2350') },
  d3clay: { m: { fill: '#b4714f', lit: '#f0b688', shade: '#6b3c3a', dark: '#512c32', seam: '#643836' }, hem: 24, leg: legs('#513b5c', '#8d6f98', '#2e2140') },
  d3sage: { m: { fill: '#8d8f86', lit: '#dcd6bb', shade: '#52505f', dark: '#3d3b4c', seam: '#4c4a59' }, hem: 21, leg: legs('#43406a', '#7f7cb2', '#262348') },
  d3navy: { m: { fill: '#35437f', lit: '#8093d8', shade: '#1a2250', dark: '#12183e', seam: '#1a2250' }, hem: 41, leg: legs('#2a2f60', '#5c68a8', '#14183e') },
});
export const SKIND = { fill: '#c28c74', lit: '#fbd9bd', shade: '#7c5060', dark: '#5a3a4c', line: '#6c4450', nail: '#e4bba6', nailLit: '#ffeadb', rim: '#fff0d8' };   // the skin of somebody else by day (same roles as K.SKIN). The golden one stays yours
export const SK4 = { deep: { fill: '#7a4a3a', lit: '#c98d6c', shade: '#43262e', dark: '#2f1a26', line: '#3a2028', nail: '#b98470', nailLit: '#e6bca4', rim: '#fff0d8' }, brown: { fill: '#9c6448', lit: '#e2ac84', shade: '#593440', dark: '#41263a', line: '#4f2e36', nail: '#cf9f86', nailLit: '#f3cdb4', rim: '#fff0d8' },
  tan: { fill: '#b87c60', lit: '#f3c6a4', shade: '#724750', dark: '#543244', line: '#663e46', nail: '#dcae96', nailLit: '#ffe0ca', rim: '#fff0d8' }, light: { fill: '#d3a18a', lit: '#ffe4d2', shade: '#8f6168', dark: '#6b4658', line: '#805558', nail: '#eec9b8', nailLit: '#fff2e8', rim: '#fff0d8' } };
export const SLEEVED = (f, l, s, d) => ({ fill: f, lit: l, shade: s, dark: d, line: d, rim: '#fff0d8' });

// ---------- YOUR PAGE as stations 1 and 2 know it: eight rows, the ninth breaks off. PG = where it lies on the table (contract of 1.01) ----------
export const PG = { x: 960, y: 520, w: 600, h: 800 }, ROWS = ['SMALL TALK', 'MENTAL MATH', 'TRANSLATE', 'A NEW GAME', 'WRITE A LETTER', 'COMFORT A CHILD', 'PLAN A TRIP', 'FOLD A TOWEL'], RY = (i) => 200 + 78 * i, BX = 722, TX = 764, CAP = 30, BS = 42, HAD = [0, 1, 2, 3, 4, 6];
export const squig = (C, y, z, X0 = TX) => curveOpen([[0, .1], [.08, -.55], [.15, .45], [.24, -.35], [.31, .4], [.42, -.18], [.5, .3], [.62, .02], [.74, .2], [1, .12]].map(([a, b]) => [C.X(X0 + a * 74), y + b * 14 * z]), 7);
// the small line of the man from Google, squeezed in between two rows
export const SMALL = { y: RY(6) + 40, x: TX + 10, cap: 17, box: 22, text: 'BOOK A RESTAURANT' };
// o: { had: rows with a check, extra 0…1 (box), extraT 0…1 (its words), ninth: 'squig' | 0…1 (DECIDE WHAT MATTERS written so far) | false, glowBox 0…1 (light in the ninth box), ink, lift, on(C) more, rows: false, dim 0…1 (rows 1–8 fade back), all: also the rows outside the frame (when the picture is drawn smaller) }
export function myPage(ctx, C, o = {}) {
  sheet(ctx, C, PG, { fold: [.42], foldV: [.5], lift: o.lift, on: () => {
    const z = C.z, vis = (y, h = 60) => o.all || (y > -h * z && y < (o.H ?? 1080) + h * z); ctx.save(); if (o.dim) ctx.globalAlpha *= 1 - .75 * o.dim;
    if (o.rows !== false) ROWS.forEach((s, i) => { const y = C.Y(RY(i)); if (!vis(y)) return; tickbox(ctx, C.X(BX), y, BS * z, 1, { seed: i + 3, w: BS * z * .088 }); hw(ctx, s, C.X(TX), y + CAP * z * .5, CAP * z, 1); if ((o.had || HAD).includes(i)) check(ctx, C.X(BX), y, BS * z, 1); }); ctx.restore();
    if ((o.extra ?? 0) > 0) smallLine(ctx, C, o.extra, o.extraT ?? o.extra);
    if (o.ninth !== false) { const y = C.Y(RY(8)); if (vis(y)) { if (o.glowBox) { fill(ctx, rrect(C.X(BX) - BS * z / 2, y - BS * z / 2, BS * z, BS * z, 2), rgba('#fbbd4a', .85 * o.glowBox)); glow(ctx, C.X(BX), y, BS * z * 1.5, '#e08a2a', .4 * o.glowBox); } tickbox(ctx, C.X(BX), y, BS * z, 1, { seed: 23, w: BS * z * .088, lean: .035 }); if (o.ninth == null || o.ninth === 'squig') K.stroke(ctx, squig(C, y, z), 3.5 * z, 1, { taper: [1, .1], press: (k) => (k < .55 ? 1 : lerp(1, .12, (k - .55) / .45)), n: 60 }); } }
    if (o.on) o.on(C);
  } });
}
export function smallLine(ctx, C, ub, ut) { const z = C.z, x = C.X(SMALL.x), y = C.Y(SMALL.y), b = SMALL.box * z; tickbox(ctx, x, y, b, ub, { seed: 5, w: b * .095, col: '#26357c' }); hw(ctx, SMALL.text, x + b * .5 + 12 * z, y + SMALL.cap * z * .5, SMALL.cap * z, ut, { col: '#26357c', w: .12 }); }
// the page as a picture (for views in space). k = pixels per unit
export const pagePlate = (k = 2, o = {}) => plate('s3page|' + k + '|' + JSON.stringify(o), PG.w * k, PG.h * k, (x) => myPage(x, cam([PG.x - PG.w / 2 + 960 / k, PG.y - PG.h / 2 + 540 / k, k]), { ...o, H: PG.h * k }));

// =====================================================================================================================
// 3.01  THOMAS BLOOM, the same man as in the last picture of station 2 (drawn like there: whole figure from behind, (x, y) = collar, height from crown to sole = 797 s), now by day
// =====================================================================================================================
const TWEED = { fill: '#7a5a55', lit: '#e8bd92', shade: '#46324a', dark: '#30223c', seam: '#3c2a42' };
export function himBack(ctx, x, y, s, t, o = {}) {
  const m = o.m || { fill: '#1c2560', lit: '#3f58b0', shade: '#070b2a', line: '#0a1034' }, sk = o.skin || K.SKIN.night, hm = o.hair || { fill: '#0b1034', lit: '#2c3f90', shade: '#04061a', line: '#2a3a80' }, LG = o.lights || [[-.95, .1, '#ffc46a', .95], [.6, -.8, '#93a9ee', .7]], b = breath(t, o.ph ?? 0) * 2.2, tl = (o.tilt ?? 0) + .012 * sway(t, 3 + (o.ph ?? 0)), tn = (o.turn ?? 0) * 7, up = (o.raise ?? 0) * 9;
  const R0 = o.r ?? 0, M = (p, r = 0, oy = 0) => xf(p.map((q) => [q[0], q[1] + oy]), { x, y, s, r: r + R0 }).map((q, i) => [q[0], q[1], p[i][2] ?? 1, p[i][3] ?? 0]), rims = (pts, w, k0 = 1) => { for (const [dx, dy, c, k] of LG) form(ctx, pts, { fill: null, light: [dx, dy], lit: c, litW: w * 5.5 * s, litA: .4 * k * k0, rim: c, rimW: Math.max(1.2, w * s), rimA: .95 * k * k0, grain: .55, soft: .35 }); };
  const hy = -b * 1.15, main = LG[0];
  // neck: a lit column with two soft folds
  const nk = curve(M([[-25, -64], [-27, -34], [-29, -14], [-42, 8], [42, 8], [29, -14], [27, -34], [25, -64]], tl * .6, -b), .8, 6); form(ctx, nk, { fill: sk.fill, light: [main[0], main[1]], lit: sk.lit, litW: 20 * s, litA: .8, shade: sk.shade, shadeW: 26 * s, inside: () => { for (const q of [[[-17, -20], [0, -16], [15, -19]], [[-13, -33], [0, -30], [12, -32]]]) line(ctx, curveOpen(M(q, tl * .6, -b).map((a) => [a[0], a[1]]), 6), sk.shade, 1.6 * s, { a: .5 }); } }); rims(nk, 1.6, .9);
  // shoulders and back
  const HM = o.hem ?? 480, bd = curve(M(o.arms === false ? [[-24, -22, .4], [-40, 2, 1], [-66, 15], [-101, 30 - up], [-119, 62 - up * .8], [-112, 140], [-107, 215], [-116, HM, 1, 1], [-40, HM + 7], [40, HM + 7], [116, HM, 1, 1], [107, 215], [112, 140], [119, 62], [101, 30], [66, 15], [40, 2, 1], [24, -22, .4]] : [[-24, -22, .4], [-40, 2, 1], [-64, 16], [-103, 33 - up], [-128, 70 - up * .8], [-139, 150], [-150, 480, 1, 1], [150, 480, 1, 1], [139, 150], [128, 70], [103, 33], [64, 16], [40, 2, 1], [24, -22, .4]], 0, -b), .95, 8);
  form(ctx, bd, { fill: m.fill, light: [0, -1], lit: m.lit, litW: 44 * s, litA: .55, shade: m.shade, shadeW: 62 * s, inside: () => { const L = (p, w, a) => line(ctx, curveOpen(M(p, 0, -b).map((q) => [q[0], q[1]]), 7), m.line, w * s, { a }); L([[0, 34], [1, 160], [0, HM]], 1.8, .55); L([[-124, 74], [-60, 60], [0, 57], [60, 60], [124, 74]], 1.8, .5); if (o.arms === false) { L([[-104, 218], [-50, 226], [0, 228], [50, 226], [104, 218]], 1.6, .4); L([[-1, HM - 74], [-3, HM - 30], [-9, HM + 8]], 2.6, .8); } else for (const k of [-1, 1]) { L([[k * 100, 52], [k * 108, 140], [k * 113, 290], [k * 117, 480]], 2.2, .65); L([[k * 96, 150], [k * 74, 176], [k * 40, 188]], 1.5, .32); } } }); rims(bd, 2.4);
  // ears lie behind the hair edge
  for (const k of [-1, 1]) { const w = k * (o.turn ?? 0), er = curve(M([[k * 47 + tn * .4, -101], [k * (57 - w * 3) + tn * .4, -104], [k * (61 - w * 4) + tn * .4, -92], [k * (57 - w * 3) + tn * .4, -76], [k * 48 + tn * .4, -70]], tl, hy), 1, 5); form(ctx, er, { fill: sk.fill, light: [k, -.4], lit: sk.lit, litW: 7 * s, shade: sk.shade, shadeW: 9 * s, inside: () => line(ctx, curveOpen(M([[k * 54 + tn * .4, -99], [k * 57 + tn * .4, -90], [k * 53 + tn * .4, -80]], tl, hy).map((q) => [q[0], q[1]]), 5), sk.shade, 1.8 * s, { a: .6 }) }); rims(er, 1.4); }
  // head with cropped hair: widest above the ears, a straight neckline
  const hp = curve(M([[0, -157], [29, -151], [47, -131], [54, -103], [51, -80], [43, -63], [31, -52, 1], [13, -47], [0, -49], [-13, -47], [-31, -52, 1], [-43, -63], [-51, -80], [-54, -103], [-47, -131], [-29, -151]].map(([a, c, w]) => [a + tn * clamp((-c - 40) / 90), c, w ?? 1]), tl, hy), 1, 7);
  form(ctx, hp, { fill: hm.fill, light: [main[0] * .6, -1], lit: hm.lit, litW: 34 * s, litA: .8, shade: hm.shade, shadeW: 40 * s, inside: () => { const cw = [tn * .9 + 4, -128]; for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + .2, r0 = 5 + (i % 3) * 5, r1 = 30 + (i * 7 % 5) * 6, q = [0, .5, 1].map((v) => { const r = lerp(r0, r1, v), g = a + v * .5; return [cw[0] + Math.cos(g) * r * .82, cw[1] + Math.sin(g) * r * (Math.sin(g) > 0 ? 1.75 : .72)]; }); line(ctx, curveOpen(M(q, tl, hy).map((e) => [e[0], e[1]]), 6), hm.line, 1.5 * s, { a: .32 + .22 * (i % 3) }); } } }); rims(hp, 2.2);
  // collar: a stand-up band that folds over
  const cl = curve(M([[-44, 9], [-38, -7], [-24, -15], [0, -17], [24, -15], [38, -7], [44, 9], [24, 15], [0, 18], [-24, 15]], 0, -b), .95, 6); form(ctx, cl, { fill: mixc(m.fill, m.lit, .3), light: [0, -1], lit: m.lit, litW: 10 * s, shade: m.shade, shadeW: 16 * s, inside: () => line(ctx, curveOpen(M([[-40, 2], [-22, 8], [0, 10], [22, 8], [40, 2]], 0, -b).map((q) => [q[0], q[1]]), 7), m.line, 1.6 * s, { a: .6 }) }); rims(cl, 1.5);
  return { head: M([[0, -96]], tl, hy)[0].slice(0, 2), y: y - b * s };
}
export function himStand(ctx, x, y, s, t, o = {}) {
  const m = o.m || TWEED, sk = o.skin || K.SKIN.dusk, r = o.lean ?? 0, LG = o.lights || [[.7, .55, '#ffb866', .9], [-.5, -.8, '#8fa6ee', .5]], b = breath(t) * 2.2, T = (a, c) => xf([[a, c - b]], { x, y, s, r })[0], lg = [LG[0][0], LG[0][1]], legM = o.leg || { fill: '#2a3270', lit: '#6f83cc', shade: '#0e133c', dark: '#0a0e2e' };
  const S = (sh, mm, w = 1) => { const [d0, d1] = LG; solid(ctx, sh, { fill: mm.fill, light: lg, lit: mm.lit, litW: 24 * s * w, litA: .7, shade: mm.shade, shadeW: 34 * s * w, shadeA: .9, rim: d0[2], rimW: Math.max(1, 2 * s), rimA: .9 * d0[3] }); if (d1) clipTo(ctx, sh, () => { ctx.globalAlpha *= .8 * d1[3]; ctx.beginPath(); ctx.rect(-6000, -6000, 14000, 14000); const v = Math.max(1, 1.8 * s) / Math.hypot(d1[0], d1[1]); sh(ctx, -d1[0] * v, -d1[1] * v); ctx.fillStyle = d1[2]; ctx.fill('evenodd'); }); };
  // legs: hips under the jacket, feet on their rungs
  const feet = o.feet || [T(-44, 640), T(44, 640)]; [[-1, feet[0]], [1, feet[1]]].forEach(([k, f]) => { const h = T(k * 46, 296), a = [f[0], f[1] - 30 * s], q = ik(h[0], h[1], a[0], a[1], 172 * s, 168 * s, k > 0 ? -1 : 1), kn = [lerp((h[0] + a[0]) / 2 + k * 9 * s, q.j[0], .2), q.j[1]]; S(limb([h, kn, a], [55 * s, 43 * s, 34 * s], { capB: .3, n: 16 }), legM, .9); S(blob([[f[0] - 34 * s, f[1] - 4 * s, 1], [f[0] - 32 * s, f[1] - 34 * s], [f[0], f[1] - 44 * s], [f[0] + 32 * s, f[1] - 34 * s], [f[0] + 34 * s, f[1] - 4 * s, 1], [f[0], f[1] + 1 * s]], .8), { fill: '#0d1238', lit: '#6a7bc0', shade: '#04061a' }, .6); });
  // an arm: shoulder → elbow → wrist, hand at the end
  const armOf = (k, H, bend, L1 = 142, L2 = 124) => { const sh = T(k * 96, 52), q = ik(sh[0], sh[1], H[0], H[1], L1 * s, L2 * s, bend); return { sh, el: q.j, wr: q.e }; };
  const sleeve9 = (A, rr = [37, 32, 25]) => { S(limb([A.sh, A.el, A.wr], rr.map((v) => v * s), { capB: .3, n: 18 }), m); const dx = A.wr[0] - A.el[0], dy = A.wr[1] - A.el[1], d = Math.hypot(dx, dy) || 1, n = [-dy / d, dx / d]; line(ctx, [[A.wr[0] + n[0] * 23 * s - dx / d * 9 * s, A.wr[1] + n[1] * 23 * s - dy / d * 9 * s], [A.wr[0] - n[0] * 23 * s - dx / d * 9 * s, A.wr[1] - n[1] * 23 * s - dy / d * 9 * s]], m.seam, 3 * s, { a: .6 }); };
  const hs = .36 * s, HA = (A, fl, e) => { const a = Math.atan2(A.wr[1] - A.el[1], A.wr[0] - A.el[0]); return { a, p: [A.wr[0] + Math.cos(a) * e * s, A.wr[1] + Math.sin(a) * e * s] }; };
  if (o.grip) { const A = armOf(1, o.grip, 1), G = HA(A, 1, 34); K.hand(ctx, 'open', G.p[0], G.p[1], hs, t, { m: sk, light: lg, r: G.a + Math.PI / 2, curl: .86, spread: 0, sleeve: false, rim: '#ffcf8a' }); sleeve9(A); }
  if (o.hand) { const A = armOf(-1, o.hand, o.bend ?? 1), G = HA(A, -1, 48), L9 = Math.hypot(o.hand[0] - A.sh[0], o.hand[1] - A.sh[1]); K.hand(ctx, 'open', G.p[0], G.p[1], hs, t, { flip: -1, m: sk, light: lg, r: G.a + Math.PI / 2, curl: .3, spread: .25, sleeve: false, rim: '#ffcf8a' }); sleeve9(A); void L9; }
  const mb = himBack(ctx, x, y, s, t, { m: { ...m, line: m.seam }, skin: sk, hair: o.hair || { fill: '#1a1a3e', lit: '#6b5a78', shade: '#0a0b26', line: '#4a4468' }, lights: LG, tilt: o.head ?? 0, turn: o.turn ?? 0, raise: o.raise ?? 0, r, arms: false, hem: 332 });
  { const S9 = [[-78, 24], [-44, 70], [22, 158], [84, 232], [112, 262]].map(([a, c]) => T(a, c)), q = curveOpen(S9, 7); line(ctx, q, '#3a2430', 11 * s); line(ctx, q.map(([a, c]) => [a - 1.5 * s, c - 2.4 * s]), '#c98f62', 3.4 * s, { a: .9 }); }
  return mb;
}

// an image that lies on a plane in space, in strips from far to near: centre (X, Z), size w × h in world units, turned by r, height y above the table
export const planeCorner = (C, X, Z, r, y = 0) => (a, b) => { const c = Math.cos(r), s = Math.sin(r); return C.p(X + a * c + b * s, y, Z + b * c - a * s); };   // a to the right, b away from us
export function planeImg(ctx, C, im, X, Z, w, h, r = 0, o = {}) { const M = planeCorner(C, X, Z, r, o.y ?? 0), q = [M(-w / 2, h / 2), M(w / 2, h / 2), M(w / 2, -h / 2), M(-w / 2, -h / 2)]; strips(ctx, im, q, (v) => ({ a: M(-w / 2, h * (.5 - v)), b: M(w / 2, h * (.5 - v)), sh: o.sh ? o.sh(v) : 0 }), o); return M; }
// an image in narrow strips inside the true outline q (no steps along the slanting edges); o.col = colour under it
export function strips(ctx, im, q, f, o = {}) { const sh = poly(q), ys = q.map((p) => p[1]), H = Math.max(...ys) - Math.min(...ys), n = o.n ?? clamp(Math.round(H / 6), 8, 230), g = 1.2 / Math.max(80, im.width); if (Math.min(...ys) > 1160 || Math.max(...ys) < -80) return; if (o.col) fill(ctx, sh, o.col); clipTo(ctx, sh, () => bent(ctx, im, (v) => { const e = f(v), dx = e.b[0] - e.a[0], dy = e.b[1] - e.a[1]; return { a: [e.a[0] - dx * g, e.a[1] - dy * g], b: [e.b[0] + dx * g, e.b[1] + dy * g], sh: e.sh }; }, n, { ov: 1 })); }

// ---------- 3.01 – 3.03  a tall room in the first light: window in three parts, where the slate stood a moment ago; far below our eye the table with your page ----------
export const ROOM = { floor: -2100, zw: 24500, k: 1500 / 26000, x0: -20000, x1: 20000, top: 15000, win: [-14489, 12132, 14000, -1090], man: [7333, 20500] };
const roomWall = () => plate('s3room', (ROOM.x1 - ROOM.x0) * ROOM.k, (ROOM.top - ROOM.floor) * ROOM.k, (x, w, h) => {
  const X = (v) => (v - ROOM.x0) * ROOM.k, Y = (v) => (ROOM.top - v) * ROOM.k, [a, b, t, u] = ROOM.win, x0 = X(a), x1 = X(b), y0 = Y(t), y1 = Y(u), W3 = (x1 - x0) / 3;
  x.fillStyle = grad(x, 0, 0, 0, h, '#7a5a80', [.55, '#8d6478'], [1, '#a9766a']); x.fillRect(0, 0, w, h); speck(x, x1 + 40, 500, x1 + 620, 420, '#4c3a6a', .8, { soft: .5, grain: .5 }); speck(x, x0 - 20, 500, x0 - 500, 420, '#4c3a6a', .8, { soft: .5, grain: .5 }); for (const q of [x0, x1]) speck(x, q, 0, q + (q === x0 ? -170 : 170), 0, '#ffcf98', .55, { soft: .3, grain: .7, wide: 4000 });
  const op = rrect(x0, y0, x1 - x0, y1 - y0, 2); fill(x, op, grad(x, 0, y0, 0, y1, '#8ea8e6', [.42, '#c9bfe0'], [.7, '#f8d3bb'], [1, '#ffe2a8'])); clipTo(x, op, () => {
    const sx = x0 + W3 * .62, sy = y1 - 250; glow(x, sx, sy, 620, '#ffcf86', .75, { hard: .25 }); speckR(x, sx, sy, 60, 430, '#fff0c4', .8, { soft: .3, grain: .7 }); fill(x, circ(sx, sy, 58), '#fffbe4');
    for (const [yy, am, c, l, sd] of [[y1 - 178, 64, '#dba79c', '#ffdcb4', 1], [y1 - 104, 52, '#bd8489', '#f5b896', 4], [y1 - 42, 26, '#94648a', '#d99a90', 9]]) { const p = []; for (let i = 0; i <= 60; i++) { const q = i / 60; p.push([x0 + (x1 - x0) * q, yy - am * (.5 + .5 * Math.sin(q * 9 + sd) * Math.sin(q * 4.3 + sd * 2) + .35 * Math.sin(q * 17 + sd))]); } const sh = poly([...p, [x1, y1 + 4], [x0, y1 + 4]]); solid(x, sh, { fill: c, light: [-.3, -1], lit: l, litW: 46, litA: .8 }); speck(x, 0, y1, 0, yy, '#ffd9a8', .35, { soft: .5, grain: .5 }); } });
  // the frame: wood as round the slate; two posts, one bar
  const fr = { fill: '#7b4f40', light: [-.5, -.8], lit: '#e0a271', litW: 8, shade: '#432a3c', shadeW: 12 }; for (const q of [0, 1, 2]) solid(x, rrect(x0 + W3 * q, y0 + 420, W3, 8, 1), { ...fr, litW: 4, shadeW: 5 }); for (const q of [1, 2]) solid(x, rrect(x0 + W3 * q - 11, y0, 22, y1 - y0, 1), fr); for (const [p, q, r, s] of [[x0 - 24, y0, 24, y1 - y0], [x1, y0, 24, y1 - y0], [x0 - 40, y1, x1 - x0 + 80, 20]]) solid(x, rrect(p, q, r, s, 2), fr);
  x.fillStyle = '#d7b0a2'; x.fillRect(0, h - 15, w, 15); line(x, [[0, h - 15], [w, h - 15]], '#ffe6c4', 1.6, { a: .8 });
});
export function room301(ctx, C, t) {
  const { floor, zw, x0, x1, top, win } = ROOM, a = C.p(x0, floor, zw), f = (v) => { const Y = lerp(top, floor, v), l = C.p(x0, Y, zw), r = C.p(x1, Y, zw); return { a: l, b: r }; };
  ctx.fillStyle = '#5b4470'; ctx.fillRect(-1920, -1080, 5760, 3240); if (a[1] > -40) { const e0 = f(0), e1 = f(1); if (C.q.phi < .05) bent(ctx, roomWall(), f, 1); else strips(ctx, roomWall(), [e0.a, e0.b, e1.b, e1.a], f, { n: 110 }); }
  // the floor
  const y0 = a[1], yb = 1140; if (y0 > 1140) return; ctx.fillStyle = grad(ctx, 0, Math.max(-200, y0), 0, Math.max(400, y0 + 420), '#9a675a', [.5, '#774b52'], [1, '#553550']); ctx.fillRect(-1920, y0, 5760, 3400);
  ctx.save(); ctx.beginPath(); ctx.rect(-1920, y0, 5760, 3400); ctx.clip(); for (let i = -22; i <= 22; i++) line(ctx, [C.p(i * 1150, floor, zw), C.p(i * 1150, floor, 1500)], '#40263e', 2.2, { a: .5 });
  const W3 = (win[1] - win[0]) / 3, sl = -.16; ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 3; i++) { const q = (u, Z) => C.p(win[0] + W3 * (i + u) + sl * (zw - Z), floor, Z); for (const [z0, z1, al] of [[23200, 15600, .62], [15200, 9600, .5], [9200, 6200, .3]]) { const s = poly([q(.05, z0), q(.95, z0), q(.95, z1), q(.05, z1)]), p = q(.5, z0), e = q(.5, z1); ctx.save(); ctx.globalAlpha *= al; fill(ctx, s, grad(ctx, 0, p[1], 0, e[1], '#b9764a', '#6b3f2c')); ctx.restore(); clipTo(ctx, s, () => speck(ctx, p[0], p[1], p[0], e[1], '#ffc98a', .5 * al, { soft: .2, grain: .8 })); } } ctx.restore();
}
// a small desk lamp: (x, y) = foot on the desk, shade to the left, chain under it. Returns where the chain ends
export function deskLamp(ctx, x, y, s, on, pull = 0) {
  const J = [[0, -6], [16, -62], [-30, -112]].map(([a, b]) => [x + a * s, y + b * s]), hd = [x - 44 * s, y - 104 * s], ch = [x - 52 * s, y - (58 - 7 * pull) * s], br = { fill: '#d29a58', light: [-.7, -.6], lit: '#fff0c4', litW: 5 * s, shade: '#7d4d36', shadeW: 6 * s };
  if (on > .01) { const c = poly([[hd[0] - 30 * s, hd[1] + 12 * s], [hd[0] + 18 * s, hd[1] + 22 * s], [x + 40 * s, y], [x - 210 * s, y]]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= .5 * on; fill(ctx, c, grad(ctx, 0, hd[1], 0, y, '#ffc65c', '#8a5a1c')); ctx.restore(); glow(ctx, hd[0] - 8 * s, hd[1] + 22 * s, 230 * s, '#ffb23e', .85 * on, { hard: .3 }); }
  line(ctx, J, '#7d4d36', 7.5 * s); line(ctx, J, '#e2ad68', 4.6 * s); solid(ctx, ell(x, y - 3 * s, 30 * s, 7 * s), br); solid(ctx, circ(J[1][0], J[1][1], 6 * s), br); line(ctx, [[hd[0] - 6 * s, hd[1] + 14 * s], ch], '#f6d79a', 1.8 * s); fill(ctx, circ(ch[0], ch[1], 3.4 * s), '#fff0c4');
  if (on > .01) fill(ctx, ell(hd[0] - 7 * s, hd[1] + 17 * s, 21 * s, 9 * s, .2), mixc('#7a5340', '#fffbe0', on)); solid(ctx, blob(xf([[-34, 14, 1], [-26, -8], [-8, -22], [10, -22], [26, -6], [32, 14, 1], [0, 19]], { x: hd[0] - 4 * s, y: hd[1], s, r: .2 }), .9), { fill: '#4a5aa6', light: [-.7, -.7], lit: '#a9baf4', litW: 9 * s, shade: '#262f6c', shadeW: 13 * s, rim: '#ffe9bd', rimW: 1.6 * s, inside: () => { if (on > .01) speck(ctx, hd[0], hd[1] + 20 * s, hd[0], hd[1] - 8 * s, '#ffce74', .8 * on, { soft: .3, grain: .7 }); } }); return ch;
}
// the big table in front: boards along X, morning light in three panes lies across it
export const TAB = { x0: -3600, x1: 4600, z0: -1500, z1: 1080 };
const TGR = (() => { const r = prng(613), o = []; for (let z = TAB.z0; z < TAB.z1; z += 258) { const g = []; for (let j = 0; j < 7; j++) g.push({ z: z + 10 + r() * 238, a: r() * 6.28, m: 3 + r() * 6, d: r() < .62, w: .8 + r() * 1.5, al: .16 + r() * .22 }); o.push({ z, g, k: r(), j: -1500 + r() * 4200 }); } return o; })();
export const PANES = [[-1500, -720], [-560, 220], [380, 1160], [1320, 2100]];
export const paneQuad = (C, i, z0 = TAB.z1, z1 = TAB.z0, dx = 0) => { const [a, b] = PANES[i], X = (x, z) => x + dx - .34 * (TAB.z1 - z); return [C.p(X(a, z0), 0, z0), C.p(X(b, z0), 0, z0), C.p(X(b, z1), 0, z1), C.p(X(a, z1), 0, z1)]; };
export function table301(ctx, C, t, o = {}) {
  const { x0, x1, z0, z1 } = TAB, q = [C.p(x0, 0, z1), C.p(x1, 0, z1), C.p(x1, 0, z0), C.p(x0, 0, z0)], top = q[0][1]; if (top > 1140) return; const sh = poly(q); ctx.save(); ctx.globalAlpha *= .5; fill(ctx, poly(q.map((p, i) => (i < 2 ? [p[0], p[1] - 26 * p[2]] : p))), '#2c1a34'); ctx.restore(); fill(ctx, sh, grad(ctx, 0, top, 0, 1120, '#a4694a', [.5, '#8d5641'], [1, '#603a3c']));
  clipTo(ctx, sh, () => { for (const b of TGR) { const a = C.p(0, 0, b.z), e = C.p(0, 0, b.z + 258); if (a[1] < -40 && e[1] < -40) continue; if (e[1] > 1130) continue; const xs = Array.from({ length: 27 }, (_, i) => x0 + (x1 - x0) * i / 26); ctx.save(); ctx.globalAlpha *= .22 * Math.abs(b.k - .5); fill(ctx, poly([C.p(x0, 0, b.z), C.p(x1, 0, b.z), C.p(x1, 0, b.z + 258), C.p(x0, 0, b.z + 258)]), b.k < .5 ? '#2c1530' : '#ffd08c'); ctx.restore();
      for (const g of b.g) line(ctx, xs.map((x, i) => C.p(x, 0, g.z + Math.sin(i * .7 + g.a) * g.m)), g.d ? '#4f2c30' : '#e2a469', g.w, { a: g.al }); line(ctx, [C.p(x0, 0, b.z), C.p(x1, 0, b.z)], '#331c2a', 2.6, { a: .7 }); line(ctx, [C.p(x0, 0, b.z - 5), C.p(x1, 0, b.z - 5)], '#eab27c', 1.3, { a: .3 }); line(ctx, [C.p(b.j, 0, b.z), C.p(b.j, 0, b.z + 258)], '#331c2a', 2.2, { a: .55 }); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const p = paneQuad(C, i, z1, z0, o.dx ?? 0), s = poly(p); ctx.save(); ctx.globalAlpha *= .5; fill(ctx, s, grad(ctx, 0, top, 0, 1000, '#9a5f34', '#5c3522')); ctx.restore(); clipTo(ctx, s, () => speck(ctx, 0, top, 0, 1000, '#ffc98a', .34, { soft: .3, grain: .7 })); } ctx.restore(); });
  line(ctx, [q[0], q[1]], '#ffd9a0', 3, { a: .8 });
}
// a pen that can roll: like the pen of the kit, but the clip goes round with it. (x, y) = tip, a = direction up the shaft, roll in radians
export function rollPen(ctx, x, y, s, a, roll = 0, o = {}) {   // o.lf: length against thickness (a pen lying in perspective is shorter, not thinner)
  const lf = o.lf ?? 1, M = (p) => xf(p.map((q) => [q[0] * lf, q[1]]), { x, y, s, r: a }), m = { fill: '#1c2a6c', lit: '#8ea6f2', shade: '#090e2e', rim: '#dbe5ff' }, c = Math.cos(roll), off = -12.5 * Math.sin(roll); if (o.shadow !== false) for (const [d, al] of [[9, .3], [16, .16]]) line(ctx, M([[6, 0], [350, 0]]).map((p) => [p[0] + d * s * .8, p[1] + d * s]), o.shadow || '#3a1c30', 20 * s, { a: al });
  if (c <= 0) line(ctx, M([[258, off], [322, off]]), '#a87a3a', 4 * s); fill(ctx, poly(M([[0, 0], [22, -5.4], [22, 5.4]])), '#e3b768'); fill(ctx, poly(M([[0, 0], [7, -1.8], [7, 1.8]])), P.ink); const b = curve(M([[20, -6], [34, -9.6], [70, -10.4], [330, -10.4], [348, -8.4], [352, 0], [348, 8.4], [330, 10.4], [70, 10.4], [34, 9.6], [20, 6]]).map((p, i) => [p[0], p[1], 1, i === 0 || i === 10 ? 1 : 0]), .9, 6);
  form(ctx, b, { fill: m.fill, light: o.light || [-.5, -.85], lit: m.lit, litW: 9 * s, shade: m.shade, shadeW: 12 * s, rim: m.rim, rimW: 1.6 * s, inside: () => { for (const [q, w] of [[252, 5], [262, 2]]) line(ctx, M([[q, -11], [q, 11]]), '#e3b768', w * s, { cap: 'butt' }); } }); if (c > 0) { line(ctx, M([[258, off + 1.5], [322, off + 1.5]]), '#5a3a26', 4.6 * s, { a: .5 }); line(ctx, M([[258, off], [322, off]]), '#f0c878', 4 * s); }
}

// ---------- THE ENVELOPE of Thomas Bloom (3.03, comes back in 6.17, 6.19, 6.29): closed, its flap held by a seal of wax ----------
export const ENV = { w: 800, h: 500, seal: [0, 18], sr: 50 };   // units; seal = place from the middle (x to the right, y up)
export const envPlate = (text = true) => plate(text ? 's3env' : 's3envB', ENV.w * 2, ENV.h * 2, (x, w, h) => {
  const s = rrect(0, 0, w, h, 10); fill(x, s, grad(x, 0, 0, w, h, '#fff1cd', [.5, '#f6dfb0'], [1, '#e2c088'])); K.fibreFill(x, s); clipTo(x, s, () => {
    const tip = [w / 2, h / 2 + 20], fl = poly([[0, 0], [w, 0], tip]); for (const k of [-1, 1]) { const e = k < 0 ? [0, h] : [w, h]; line(x, [e, [w / 2 + k * 120, h * .6]], '#b98f5c', 3, { a: .55 }); speck(x, e[0], e[1], w / 2, h * .62, '#c99a62', .3, { soft: .4, grain: .5 }); }
    drop(x, fl, 0, 20, '#7a4c3a', .5, 5); fill(x, fl, grad(x, 0, 0, 0, h * .55, '#fff6dc', '#f3d9a6')); clipTo(x, fl, () => { K.fibreFill(x, fl); speck(x, tip[0], tip[1], tip[0], tip[1] - 220, '#d7a96c', .5, { soft: .4, grain: .5 }); }); line(x, [[0, 0], tip, [w, 0]], '#a87c4c', 3, { a: .8 }); line(x, [[0, -4], [tip[0], tip[1] - 4], [w, -4]], '#fffdf0', 2.4, { a: .9 });
    if (text) type(x, 'HIS REASON', w / 2, h * .9, { size: 176, col: '#2a2150', align: 'center', track: .03 }); });
  line(x, [[1, h - 1], [w - 1, h - 1]], '#a67a4a', 4, { a: .7 }); line(x, [[w - 1, 1], [w - 1, h - 1]], '#a67a4a', 3, { a: .5 });
});
export function envelope(ctx, C, X, Z, r = 0, o = {}) {
  const y = o.y ?? 0, w = ENV.w, h = ENV.h, M = planeCorner(C, X, Z, r, y), G = planeCorner(C, X + 14, Z - 16, r, 0), dr = poly([G(-w / 2, h / 2), G(w / 2, h / 2), G(w / 2, -h / 2), G(-w / 2, -h / 2)]); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, dr, '#33182c'); ctx.restore(); planeImg(ctx, C, envPlate(), X, Z, w, h, r, { y, col: '#f3deb0' }); if (o.wash > 0) { ctx.save(); ctx.globalAlpha *= o.wash; planeImg(ctx, C, envPlate(false), X, Z, w, h, r, { y, col: '#f3deb0' }); ctx.restore(); } if (o.seal !== false) seal(ctx, C, M(...ENV.seal), ENV.sr, o.sealA ?? 1, o.heat ?? 0); return M;
}
export function seal(ctx, C, c, r, a = 1, heat = 0) {   // the wax: a round, warm drop with a pressed ring; heat 0…1: it begins to shine like a sun
  const s = Math.sin(C.q.phi * RAD), R = r * c[2], w = Array.from({ length: 14 }, (_, i) => { const g = i / 14 * TAU, q = R * (1.05 + .07 * Math.sin(i * 2.3) + .05 * Math.sin(i * 5.1)); return [c[0] + Math.cos(g) * q, c[1] + Math.sin(g) * q * s]; }), sh = blob(w, 1); ctx.save(); ctx.globalAlpha *= a; drop(ctx, sh, R * .12, R * .2 * s, '#6a3324', .6, 4); solid(ctx, sh, { fill: '#e08a35', light: [-.5, -.8], lit: '#ffd38a', litW: R * .34, shade: '#a04e28', shadeW: R * .42, rim: '#fff0c4', rimW: Math.max(1.4, R * .04) });
  solid(ctx, ell(c[0], c[1], R * .7, R * .7 * s), { fill: '#d97f2f', light: [.5, .8], lit: '#ffc777', litW: R * .16, shade: '#a04e28', shadeW: R * .2 }); wire(ctx, ell(c[0], c[1], R * .7, R * .7 * s), '#a04e28', Math.max(1.2, R * .035), .8); if (heat > 0) { ctx.save(); ctx.globalAlpha *= heat; fill(ctx, ell(c[0], c[1], R * lerp(.6, 1.04, heat), R * lerp(.6, 1.04, heat) * s), '#fffbe2'); ctx.restore(); glow(ctx, c[0], c[1], R * 8, '#ffb95c', .5 * heat, { hard: .2 }); } ctx.restore();
}

// a hand with a pen whose sleeve reaches out of the picture (penHand of station 1 with a long arm). (x, y) = tip of the pen; lift 0…1 off the paper
export function longPen(ctx, x, y, s, t, o = {}) {
  const lift = o.lift ?? 0, r = o.r ?? 0, M = (p, k = 0) => xf(p, { x: x + (10 + 60 * lift) * s, y: y + (14 + 80 * lift) * s, s, r: r + .1 + k }); if (o.shadow !== false) { ctx.save(); ctx.globalAlpha *= (o.sa ?? .3) * (1 - .4 * lift); for (const [g, k] of [[1.08, .35], [1, .4], [.9, .5]]) { ctx.save(); ctx.globalAlpha *= k; fill(ctx, blob(M([[30, -26], [96, -104], [190, -140], [300, -118], [420, -40], [1000, 330], [1500, 640], [1500, 880], [900, 470], [420, 168], [250, 116], [150, 90], [92, 58], [80, 6]].map((p) => [220 + (p[0] - 220) * g, 20 + (p[1] - 20) * g])), .9), o.shadow || '#4a2a24'); ctx.restore(); } ctx.restore(); }
  return K.hand(ctx, 'pinch', x, y - lift * 18 * s, s, t, { close: o.close ?? 1, light: o.light, m: o.m, sl: o.sl, r, sleeveLen: o.sleeveLen ?? 1500, item: o.pen === false ? null : (c, k) => K.pen(c, k.x, k.y, k.s, -52 * RAD + r, { light: o.light }) });
}

// a whole scene as one layer (one canvas, made once): for matches where two pictures already have the same shape
const [LAYC, LAYX] = canvas(1920, 1080);
export function layer(ctx, draw, a = 1) { if (a <= 0) return; if (a >= 1) return draw(ctx); LAYX.save(); LAYX.globalAlpha = 1; LAYX.globalCompositeOperation = 'source-over'; LAYX.clearRect(0, 0, 1920, 1080); draw(LAYX); LAYX.restore(); settle(LAYX); ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(LAYC, 0, 0); ctx.restore(); }

// =====================================================================================================================
// THE GRIPPER (3.04 – 3.06, 3.23 – 3.28): only a hand and its arm, never more. Porcelain shell, dark joints, the ring of light at the wrist.
// (x, y) = the point where its fingers meet; the hand hangs above it, r turns it round that point. s = 1: 330 px from finger tip to wrist
// o: { open 0…1, r, arm: [X, Y] where the arm goes, w0/w1 radii of the arm, light, think 0…1 (the ring), back: true (third finger only behind) , night }
// =====================================================================================================================
export const GRIP = { shell: { fill: '#c4bcdc', lit: '#fffaf0', shade: '#6e659c', rim: '#fff3d6' }, dark: { fill: '#3b3b6c', lit: '#8d90cc', shade: '#191a40' }, pad: '#23234c' };
export const GRIPN = { shell: { fill: '#7f8bc8', lit: '#dfe8ff', shade: '#333c80', rim: '#d5e2ff' }, dark: { fill: '#262a5e', lit: '#6c76c0', shade: '#0e1134' }, pad: '#14163a' };
export function gripper(ctx, x, y, s, t, o = {}) {
  const q = o.m || GRIP, r = o.r ?? 0, op = o.open ?? 0, L0 = o.light || [-.5, -.85], M = (p) => xf(p, { x, y, s, r }), P1 = (a, b) => M([[a, b]])[0], S = (sh, m, w = 1, more = {}) => solid(ctx, sh, { fill: m.fill, light: L0, lit: m.lit, litW: 20 * s * w, shade: m.shade, shadeW: 26 * s * w, rim: m.rim, rimW: Math.max(1, 1.8 * s), ...more });
  const th = o.think ?? .5, wr = P1(0, -322), arm = o.arm || P1(0, -1200), front = o.only === 'front';
  // the arm behind the wrist
  if (o.noArm !== true && !front) { const a = limb([wr, [(wr[0] * 2 + arm[0]) / 3 + (o.bow?.[0] ?? 0), (wr[1] * 2 + arm[1]) / 3 + (o.bow?.[1] ?? 0)], arm], [(o.w0 ?? 50) * s, (o.w0 ?? 50) * 1.16 * s, (o.w1 ?? 74) * s], { capA: .4, capB: 0, n: 22 }); S(a, q.shell, 1.5); const dx = arm[0] - wr[0], dy = arm[1] - wr[1], d = Math.hypot(dx, dy) || 1, n = [-dy / d, dx / d], c = (u, w) => [wr[0] + dx / d * u * s + n[0] * w * s, wr[1] + dy / d * u * s + n[1] * w * s]; clipTo(ctx, a, () => { line(ctx, [c(120, -90), c(132, 0), c(120, 90)], q.dark.fill, 7 * s); line(ctx, [c(128, -90), c(140, 0), c(128, 90)], q.shell.lit, 2.5 * s, { a: .8 }); line(ctx, [c(150, 30), c(460, 40)], q.shell.shade, 3 * s, { a: .5 }); }); }
  // a finger: base, knuckle, tip
  const finger = (J0, J1, T, k, dim) => { const A = P1(...J0), B = P1(...J1), D = P1(...T), e = [lerp(B[0], D[0], .9), lerp(B[1], D[1], .9)]; const m = dim ? { fill: mixc(q.shell.fill, q.shell.shade, .55), lit: mixc(q.shell.lit, q.shell.fill, .5), shade: mixc(q.shell.shade, q.dark.fill, .5) } : q.shell;
    S(limb([A, B], [26 * s, 22 * s], { n: 8 }), m, .8); S(limb([B, e, D], [21 * s, 17 * s, 12.5 * s], { n: 12 }), m, .7); const u = [D[0] - B[0], D[1] - B[1]], l = Math.hypot(u[0], u[1]) || 1, nn = [-u[1] / l * k, u[0] / l * k], at = (v, w) => [B[0] + u[0] * v + nn[0] * w * s, B[1] + u[1] * v + nn[1] * w * s]; fill(ctx, limb([at(.5, 9), at(.78, 10), at(1.0, 6)], [6 * s, 8.5 * s, 6.5 * s], { n: 8 }), q.pad);
    for (const [c, R] of [[A, 20], [B, 15.5]]) { S(circ(c[0], c[1], R * s), q.dark, .5); fill(ctx, circ(c[0], c[1], R * .34 * s), q.dark.lit); } };
  if (front) { finger([-50, -212], [-(82 + 34 * op), -118 + 6 * op], [-(7 + 74 * op), -4 - 16 * op], -1); return; }
  finger([4, -214], [10 + 14 * op, -122 + 6 * op], [6 + 10 * op, -26 + 4 * op], 1, true);
  finger([-50, -212], [-(82 + 34 * op), -118 + 6 * op], [-(7 + 74 * op), -4 - 16 * op], -1); finger([50, -212], [82 + 34 * op, -118 + 6 * op], [7 + 74 * op, -4 - 16 * op], 1);
  // palm, collar, ring of light
  const pal = blob(M([[-74, -206, 1], [-60, -188], [0, -180], [60, -188], [74, -206, 1], [70, -262], [52, -300, 1], [0, -308], [-52, -300, 1], [-70, -262]]), .8); S(pal, q.shell, 1.2, { inside: () => { line(ctx, curveOpen(M([[-66, -222], [0, -208], [66, -222]]), 8), q.shell.shade, 3 * s, { a: .7 }); } }); const pc = P1(0, -252); S(circ(pc[0], pc[1], 21 * s), q.dark, .5); 
  const col = poly(M([[-49, -300], [49, -300], [47, -328], [-47, -328]])); S(col, q.dark, .6); const ca = P1(-50, -314), cb = P1(50, -314); line(ctx, [ca, cb], '#19a6cf', 13 * s); line(ctx, [ca, cb], '#d9fbff', 6 * s, { a: .75 + .25 * Math.sin(t * 5) * th }); const cc = P1(0, -314); glow(ctx, cc[0], cc[1], (78 + 20 * th) * s, P.cyanM, .5 + .25 * th * Math.sin(t * 5));
  // eye of light in the palm
  fill(ctx, circ(pc[0], pc[1], 11 * s), '#7fe6ff'); fill(ctx, circ(pc[0], pc[1], 6 * s), '#eafdff'); return { wrist: wr, palm: pc, P: P1 };
}

// =====================================================================================================================
// 3.04  THE TOWEL AS A MOUNTAIN RANGE. World coordinates = screen at zoom 1; valley at (960, 508), the peak it goes for at (1372, 296)
// o: { h lift of the right peak in px (+ pulled up, − slumped), flop 0…1 (a corner with hem and loop falls over), sun [x, y, r] }
// =====================================================================================================================
const TCL = { hi: '#fff3d6', mid: '#f3d5b4', lo: '#c79496', deep: '#7c5a78' };
const loops = (ctx, C, pts, seed, a = .8) => { const z = C.z; if (z < .5) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#fff6df'; ctx.lineWidth = Math.max(1.1, 1.7 * z); ctx.lineCap = 'round'; ctx.beginPath(); const q = curveOpen(pts, 14); let L0 = 0; for (let i = 1; i < q.length; i++) { const dx = q[i][0] - q[i - 1][0], dy = q[i][1] - q[i - 1][1], l = Math.hypot(dx, dy); let u = 7 - L0; while (u < l) { const k = u / l, x = q[i - 1][0] + dx * k, y = q[i - 1][1] + dy * k, j = Math.round((x + seed) * .41), h = 4.6 + 2.4 * rn(j), [X, Y] = C.p(x, y); if (X > -20 && X < 1940) { ctx.moveTo(X - 2.6 * z, Y + z); ctx.bezierCurveTo(X - 3.4 * z, Y - h * z, X + 3.4 * z, Y - h * z, X + 2.6 * z, Y + z); } u += 7; } L0 = (L0 + l) % 7; } ctx.stroke(); ctx.restore(); };
// a crease in cloth: stippled shadow on one side of the line, a thin light on the other
export function crease(ctx, C, pts, w, a = .6, side = 1, c = ['#7c5a78', '#fffaf0']) { const z = C.z, q = curveOpen(C.m(pts), 8), n = q.length, off = (k) => q.map(([x, y], i) => [x + side * k * w * z * Math.sin(Math.PI * clamp((i + .6) / n)) ** .5, y]).reverse(), s1 = poly([...q, ...off(1)]), s2 = poly([...q, ...off(-.32)]); clipTo(ctx, s1, () => crescent(ctx, s1, -side, -.15, w * z * .95, c[0], a)); clipTo(ctx, s2, () => crescent(ctx, s2, side, -.1, w * z * .3, c[1], a * .9)); }
export const PEAK = [1372, 296];
export function sun3(ctx, x, y, r) { glow(ctx, x, y, r * 8, '#ffb95c', .5, { hard: .2 }); speckR(ctx, x, y, r * .9, r * 5, '#ffe9b0', .5, { soft: .4, grain: .6 }); fill(ctx, circ(x, y, r), '#fffbe2'); wire(ctx, circ(x, y, r), '#ffe39a', Math.max(1.5, r * .045), .8); }
export function towelRange(ctx, C, t, o = {}) {
  const z = C.z, h = o.h ?? 0, R = (x) => { const d = Math.abs(x - PEAK[0]) / 250; return d >= 1 ? 0 : (1 - d * d) ** 2; }, up = (p) => p.map((q) => [q[0] + (h < 0 ? -h * .5 * R(q[0]) : 0), q[1] - h * R(q[0]) * clamp((720 - q[1]) / 380), ...q.slice(2)]), sun = o.sun || [960, 452, 62];
  if (o.sun !== false) sun3(ctx, ...C.p(sun[0], sun[1]), sun[2] * z);
  const lay = (pts, y0, y1, c, m = {}) => { const q = C.m(pts), top = C.Y(y0), bot = C.Y(y1); solid(ctx, blob(q, m.k ?? .85), { fill: grad(ctx, 0, top, 0, bot, ...c), light: m.light || [-.15, -1], lit: m.lit || TCL.hi, litW: (m.litW ?? 34) * z, litA: m.litA ?? .85, shade: m.shade || TCL.deep, shadeW: (m.shadeW ?? 0) * z, rim: m.rim ?? '#fffdf0', rimW: Math.max(1.4, 2.6 * z), inside: m.inside }); };
  // far folds in the haze
  lay([[-700, 600], [-300, 520], [40, 470], [300, 500], [560, 452], [820, 520], [1100, 498], [1400, 540], [1720, 462], [2060, 520], [2700, 480], [2700, 1300], [-700, 1300]], 440, 760, ['#f7cfae', [1, '#d9a5a4']], { litW: 20, litA: .6, rim: '#ffe9c0' });
  const cr = (pts, w, al, side) => crease(ctx, C, pts, w, al, side);
  const band = (pts, cols) => { const q = curveOpen(pts, 10); for (const [d, w, c] of cols) line(ctx, C.m(q.map(([x, y]) => [x + d * .16, y + d])), c, w * z, { cap: 'butt', a: .92 }); };
  const BANDS = [[0, 15, '#c9774e'], [26, 34, '#4f5aa6'], [54, 11, '#c9774e']];
  // the left mountain
  const LM = [[-700, 690], [-420, 640], [-160, 560], [60, 520], [220, 430], [360, 372], [470, 330], [556, 292, 1.1], [640, 322], [742, 382], [850, 448], [962, 510], [1180, 640], [1300, 1300], [-700, 1300]];
  lay(LM, 300, 900, ['#fdeccb', [.35, '#f0cfae'], [.75, '#c79a9a'], [1, '#8d6a86']], { litW: 46, inside: () => { band([[-700, 790], [-300, 720], [40, 640], [330, 560], [560, 530], [780, 580], [980, 690], [1160, 830]], BANDS); cr([[556, 296], [520, 400], [560, 520], [640, 640], [660, 780]], 80, .7, 1); cr([[470, 334], [380, 440], [330, 560], [240, 700], [200, 860]], 64, .55, 1); cr([[742, 384], [760, 470], [840, 560], [900, 690]], 60, .55, 1); cr([[60, 522], [20, 620], [-40, 760], [-60, 900]], 60, .5, 1); } });
  loops(ctx, C, [[60, 520], [220, 430], [360, 372], [470, 330], [556, 292], [640, 322], [742, 382], [850, 448], [962, 510]], 11);
  if (o.between) o.between(ctx);
  // the right mountain with the peak it goes for
  const RM = up([[470, 900], [640, 726], [800, 604], [962, 508], [1064, 452], [1170, 392], [1272, 334], [1372, 292, 1.05], [1466, 330], [1560, 420], [1680, 486], [1830, 512], [2020, 470], [2240, 520], [2700, 600], [2700, 1300], [300, 1300]]);
  lay(RM, 290, 900, ['#fdeccb', [.35, '#f0cfae'], [.75, '#c79a9a'], [1, '#8d6a86']], { litW: 46, inside: () => { band(up([[380, 1010], [640, 850], [880, 712], [1090, 590], [1260, 520], [1400, 500], [1560, 570], [1760, 660], [2020, 640], [2400, 700], [2700, 720]]), BANDS); cr(up([[1372, 296], [1330, 400], [1350, 520], [1420, 650], [1430, 800]]), 84, .75, 1); cr(up([[1272, 336], [1200, 440], [1130, 560], [1080, 700], [1070, 860]]), 66, .55, 1); cr(up([[1466, 332], [1500, 430], [1580, 540], [1620, 680], [1610, 820]]), 66, .6, 1); cr([[1830, 514], [1810, 620], [1850, 740], [1840, 880]], 60, .5, 1); if (h < -8) { const k = clamp(-h / 90); for (const [a, b] of [[-70, .5], [10, .8], [80, .5]]) cr(up([[1372 + a, 380], [1360 + a * 1.6, 440 + 20 * k], [1330 + a * 1.8, 500 + 40 * k]]), 40, .7 * k * b, a < 0 ? -1 : 1); } } });
  if (o.over) o.over(ctx);
  loops(ctx, C, up([[962, 508], [1064, 452], [1170, 392], [1272, 334], [1372, 292], [1466, 330], [1560, 420], [1680, 486], [1830, 512], [2020, 470], [2240, 520]]), 44);
  if (o.behind) return;
  // the front fold with the woven border, and the hem
  lay([[-700, 770], [-300, 740], [60, 712], [330, 736], [600, 800], [900, 842], [1180, 800], [1480, 742], [1760, 752], [2100, 800], [2700, 770], [2700, 1400], [-700, 1400]], 712, 1080, ['#f6dcb8', [.3, '#cf9f98'], [.7, '#8b6583'], [1, '#5b426a']], { litW: 30, inside: () => { band([[-700, 850], [-300, 822], [60, 794], [330, 818], [600, 880], [900, 922], [1180, 880], [1480, 822], [1760, 832], [2100, 880], [2700, 850]], BANDS); cr([[330, 738], [300, 830], [340, 960]], 54, .5, 1); cr([[1480, 744], [1500, 850], [1460, 980]], 54, .5, -1); } });
  loops(ctx, C, [[-300, 740], [60, 712], [330, 736], [600, 800], [900, 842], [1180, 800], [1480, 742], [1760, 752], [2100, 800]], 90, .7);
}

// =====================================================================================================================
// 3.05 / 3.06  HOMES: a row of houses like a dolls' house. Ground floors open upwards like hatches. World = screen at zoom 1. House i = 0…2 (left to right) at HX[i], 580 wide; rooms y 462 … 806, floor line 764
// =====================================================================================================================
export const HX = [50, 660, 1270], HW = 580, HT = 462, HB = 806, HFL = 764;
const HK = 1.6;   // plate pixels per unit
const wall3 = (x, X, Y, W, H, c, o = {}) => { fill(x, rrect(X, Y, W, H), c[0]); clipTo(x, rrect(X, Y, W, H), () => { speck(x, X + W, Y + H, X + W * .3, Y, c[1], o.a ?? .5, { soft: .5, grain: .5 }); if (o.lit !== false) speck(x, X, Y, X + W * .45, Y + H * .5, c[2], .45, { soft: .5, grain: .5 }); }); };
const wood3 = { fill: '#8a5745', light: [-.6, -.7], lit: '#dca172', litW: 5, shade: '#4c2c3c', shadeW: 7 };
const sky3 = (x, X, Y, W, H, k = 0) => { fill(x, rrect(X, Y, W, H), grad(x, 0, Y, 0, Y + H, ['#a9b9ee', '#b5c4ee', '#9fb4ee'][k % 3], [.55, '#efcfca'], [1, '#ffdfae'])); clipTo(x, rrect(X, Y, W, H), () => { fill(x, blob([[X - 20, Y + H * .86], [X + W * .3, Y + H * .7], [X + W * .62, Y + H * .82], [X + W + 20, Y + H * .66], [X + W + 20, Y + H + 20], [X - 20, Y + H + 20]], .8), '#b98a9c'); }); };
export function win3(x, X, Y, W, H, k = 0, o = {}) { const f = { fill: o.col || '#fff3dc', light: [-.5, -.8], lit: '#ffffff', litW: 3, shade: '#b99a94', shadeW: 5 }; solid(x, rrect(X - 9, Y - 9, W + 18, H + 18, 2), f); (o.view || sky3)(x, X, Y, W, H, k); for (const s of [rrect(X + W / 2 - 3, Y, 6, H), rrect(X, Y + H * .42, W, 6)]) solid(x, s, f); solid(x, rrect(X - 15, Y + H + 6, W + 30, 9, 2), f); }
// what lies in the three rooms, painted once. 0 bed · 1 towels · 2 toys
const ROOM3 = [['#9fb0dc', '#5d6aa8', '#d5e2ff'], ['#c3b2da', '#7a68a4', '#efe4ff'], ['#ecbf98', '#b0766a', '#fff0d0']];
export const roomPlate = (i) => plate('s3home|' + i, HW * HK, (HB - HT) * HK, (x) => { x.scale(HK, HK); const H = HB - HT, F = HFL - HT; wall3(x, 0, 0, HW, H, ROOM3[i]);
  // floor with a patch of sun
  fill(x, rrect(0, F, HW, H - F), grad(x, 0, F, 0, H, '#b57a5e', '#7d4d4c')); for (let k = 0; k < 7; k++) line(x, [[k * 96 + 18, F], [k * 104 - 14, H]], '#5f3640', 1.6, { a: .5 }); solid(x, rrect(0, F - 9, HW, 9), { fill: '#fbe9d0', light: [0, -1], lit: '#ffffff', litW: 3, shade: '#b48f90', shadeW: 4 });
  if (i === 2) { win3(x, 44, 46, 112, 130, 1); fill(x, poly([[96, F + 4], [236, F + 4], [300, H], [130, H]]), rgba('#ffd9a0', .5)); solid(x, rrect(392, 74, 150, 9, 1), wood3); for (const [a, b, c, d] of [[404, 34, 14, '#6a78c4'], [420, 42, 12, '#c9774e'], [434, 30, 16, '#e7d3a8'], [454, 40, 12, '#7f6aa8'], [500, 26, 24, '#d9a066']]) solid(x, rrect(a, 74 - b, c, b, 1), { fill: d, light: [-.6, -.7], lit: '#fff3da', litW: 3, shade: '#5a3a4a', shadeW: 4 }); solid(x, rrect(236, 38, 104, 78, 2), wood3); fill(x, rrect(244, 46, 88, 62), '#fff0d2'); fill(x, blob([[250, 102], [272, 74], [292, 92], [306, 70], [326, 102]], .8), '#d9a066'); fill(x, ell(352, F + 18, 196, 13), '#7f8cc6'); fill(x, ell(352, F + 17, 176, 10), '#a9b4e2'); }
  if (i === 1) { win3(x, 40, 46, 104, 126, 0); solid(x, rrect(250, 60, 270, 9, 1), wood3); for (const [a, w, h, c] of [[266, 26, 40, '#f0d6a8'], [298, 20, 52, '#8f9bd6'], [326, 30, 34, '#e8b48a'], [380, 24, 46, '#fff0d2'], [470, 34, 30, '#c9774e']]) solid(x, blob([[a, 60, 1, 1], [a, 60 - h * .7], [a + w * .3, 60 - h], [a + w * .7, 60 - h], [a + w, 60 - h * .7], [a + w, 60, 1, 1]], .7), { fill: c, light: [-.6, -.7], lit: '#fffaf0', litW: 4, shade: '#6b4a66', shadeW: 6 }); solid(x, rrect(92, 214, 400, 13, 2), { ...wood3, fill: '#a86d50', lit: '#f3c08a' }); solid(x, rrect(112, 227, 360, 26, 1), wood3); for (const k of [116, 452]) solid(x, rrect(k, 253, 16, F - 253, 1), wood3); solid(x, blob([[196, F, 1, 1], [188, F - 48], [270, F - 54], [352, F - 48], [344, F, 1, 1]], .4), { fill: '#d9a46c', light: [-.5, -.8], lit: '#ffe6b8', litW: 7, shade: '#7e4f48', shadeW: 12, inside: () => { for (let k = 0; k < 5; k++) line(x, [[180, F - 8 - k * 10], [360, F - 8 - k * 10]], '#9b6a4c', 2, { a: .6 }); } }); }
  if (i === 0) { win3(x, 392, 44, 126, 128, 2); solid(x, rrect(60, F - 176, 20, 176, 3), wood3); solid(x, blob([[56, F - 172, 1, 1], [70, F - 204], [84, F - 172, 1, 1]], .8), wood3); solid(x, rrect(80, F - 62, 420, 24, 2), wood3); for (const k of [96, 474]) solid(x, rrect(k, F - 40, 14, 40, 1), wood3); solid(x, rrect(494, F - 104, 14, 104, 2), wood3); solid(x, blob([[80, F - 62, 1, 1], [80, F - 96], [110, F - 104], [470, F - 104], [496, F - 92], [496, F - 62, 1, 1]], .5), { fill: '#e8dcc6', light: [-.3, -1], lit: '#fffaf0', litW: 10, shade: '#9a88a4', shadeW: 16 }); solid(x, rrect(196, 50, 92, 66, 2), wood3); fill(x, rrect(203, 57, 78, 52), '#fbe3bd'); fill(x, circ(242, 84, 15), '#e7a55c'); solid(x, rrect(520, F - 66, 44, 66, 2), wood3); solid(x, blob([[528, F - 100, 1, 1], [536, F - 126], [552, F - 126], [560, F - 100, 1, 1]], .3), { fill: '#ffd9a0', light: [-.5, -.8], lit: '#fff8e0', litW: 6, shade: '#c98a5c', shadeW: 8 }); solid(x, rrect(541, F - 100, 5, 34), wood3); }
});
// the fronts: roofs and upper floors as one wide picture, ground floors as single hatches
const FRONT = [['#93a3d6', '#56649f', '#d3dfff'], ['#eeb98f', '#b57a68', '#ffeccb'], ['#d79480', '#935a63', '#ffd9bc'], ['#d9c3a0', '#99805f', '#fff3d6']];
const doorway = (x, X, Y, W, H, c) => { solid(x, rrect(X - 12, Y - 12, W + 24, H + 12, 2), { fill: '#fbeed8', light: [-.5, -.8], lit: '#ffffff', litW: 4, shade: '#b0929a', shadeW: 7 }); solid(x, rrect(X, Y, W, H, 1), { fill: c, light: [-.6, -.7], lit: '#ffe3bf', litW: 8, shade: '#2f2348', shadeW: 16, inside: () => { for (const [a, b, w, h] of [[.12, .3, .34, .28], [.54, .3, .34, .28], [.12, .64, .34, .3], [.54, .64, .34, .3]]) { wire(x, rrect(X + W * a, Y + H * b, W * w, H * h, 1), '#2f2348', 2.4, .6); wire(x, rrect(X + W * a + 2.4, Y + H * b + 2.4, W * w, H * h, 1), '#ffe3bf', 1.3, .5); } } }); sky3(x, X + 12, Y + 12, W - 24, H * .18, 0); line(x, [[X + W / 2, Y + 12], [X + W / 2, Y + 12 + H * .18]], '#fbeed8', 4); fill(x, circ(X + W - 15, Y + H * .56, 5), '#ffd98a'); };
const groundFloor = (x, k) => { const H = HB - HT; wall3(x, 0, 0, HW, H, FRONT[k]); solid(x, rrect(0, H - 46, HW, 46), { fill: mixc(FRONT[k][0], FRONT[k][1], .55), light: [0, -1], lit: FRONT[k][2], litW: 5, litA: .7, shade: FRONT[k][1], shadeW: 16 }); if (k === 2) { doorway(x, 190, 74, 132, H - 74, '#4b5aa8'); win3(x, 44, 86, 96, 130, 1); win3(x, 430, 86, 108, 130, 1); } else if (k === 1) { doorway(x, 60, 74, 128, H - 74, '#7a5ea0'); win3(x, 262, 86, 112, 130, 0); win3(x, 424, 86, 112, 130, 0); } else if (k === 0) { win3(x, 54, 86, 112, 130, 2); win3(x, 218, 86, 112, 130, 2); doorway(x, 396, 74, 128, H - 74, '#c08a4e'); } else { win3(x, 80, 86, 120, 130, 0); win3(x, 300, 86, 120, 130, 0); }
  for (const [a, b] of k === 1 ? [[262, 112], [424, 112]] : k === 0 ? [[54, 112], [218, 112]] : k === 2 ? [[430, 108]] : []) { solid(x, rrect(a - 12, 228, b + 24, 20, 2), wood3); for (let j = 0; j < 9; j++) solid(x, circ(a + j * b / 8, 222 - 5 * rn(j + k * 9), 8.5), { fill: j % 3 ? '#8f8a5e' : '#e6a14e', light: [-.5, -.8], lit: '#ffe9b0', litW: 3, shade: '#5a4a50', shadeW: 4 }); } };
export const frontPlate = (k) => plate('s3front|' + k, HW * HK, (HB - HT) * HK, (x) => { x.scale(HK, HK); groundFloor(x, k); });
export const STREET = { x0: -620, y0: 60, w: 3160, h: 1080, k: 1.36 };
export const streetPlate = () => plate('s3street', STREET.w * STREET.k, STREET.h * STREET.k, (x) => { x.scale(STREET.k, STREET.k); x.translate(-STREET.x0, -STREET.y0); const H = HB - HT;
  [[-560, 3, 60], [HX[0], 0, 0], [HX[1], 1, 0], [HX[2], 2, 0], [1880, 3, 40]].forEach(([X, k, dy], i) => { const c = FRONT[k], top = 222 - dy;
    // roof
    const rf = { fill: '#6d5a94', light: [-.4, -1], lit: '#c3aede', litW: 12, shade: '#3c3064', shadeW: 24 }; if (k === 1) solid(x, poly([[X - 16, top + 6], [X + HW / 2, top - 96], [X + HW + 16, top + 6]]), { ...rf, fill: '#b5694f', lit: '#f3b487', shade: '#6d3a45', inside: () => { for (let q = 0; q < 6; q++) line(x, [[X - 20, top - 6 - q * 16], [X + HW + 20, top - 6 - q * 16]], '#7f4350', 1.6, { a: .5 }); } }); else if (k === 2) { solid(x, rrect(X + 420, top - 116, 54, 70, 1), { fill: '#a5675a', light: [-.6, -.6], lit: '#f3c09c', litW: 6, shade: '#5e3546', shadeW: 10 }); solid(x, poly([[X - 14, top + 6], [X + 60, top - 66], [X + HW - 60, top - 66], [X + HW + 14, top + 6]]), { ...rf, inside: () => { for (let q = 0; q < 4; q++) line(x, [[X - 20, top - 8 - q * 16], [X + HW + 20, top - 8 - q * 16]], '#453868', 1.6, { a: .5 }); } }); win3(x, X + 180, top - 48, 58, 40, 1); win3(x, X + 340, top - 48, 58, 40, 1); } else solid(x, rrect(X - 12, top - 14, HW + 24, 24, 2), { fill: mixc(c[0], '#fff6e0', .4), light: [0, -1], lit: '#fffaf0', litW: 5, shade: c[1], shadeW: 9 });
    wall3(x, X, top, HW, HT - top, c); solid(x, rrect(X - 6, HT - 14, HW + 12, 14, 1), { fill: mixc(c[0], '#fff6e0', .45), light: [0, -1], lit: '#fffaf0', litW: 4, shade: c[1], shadeW: 6 }); for (const wx of k === 1 ? [86, 246, 406] : [84, 380]) { win3(x, X + wx, top + 62, 98, 122, k); if (k !== 1) for (const e of [-1, 1]) solid(x, rrect(X + wx + (e < 0 ? -46 : 110), top + 56, 34, 136, 1), { fill: k === 0 ? '#c08a4e' : k === 2 ? '#4b5aa8' : '#7f8a78', light: [-.6, -.6], lit: '#ffe9c8', litW: 4, shade: '#40305a', shadeW: 6, inside: () => { for (let q = 0; q < 9; q++) line(x, [[X + wx - 60, top + 66 + q * 14], [X + wx + 160, top + 66 + q * 14]], '#40305a', 1.6, { a: .4 }); } }); }
    line(x, [[X + HW + 15, top], [X + HW + 15, HB]], '#5d4a72', 26, { cap: 'butt', a: i < 4 ? 1 : 0 }); if (i === 0 || i === 4) { x.save(); x.translate(X, HT); groundFloor(x, k); x.restore(); } });
  // pavement and street
  fill(x, rrect(STREET.x0, HB, STREET.w, 400), grad(x, 0, HB, 0, HB + 260, '#d9b6a4', [.18, '#b98d8a'], [.2, '#7c5f86'], [1, '#4a3a68'])); line(x, [[STREET.x0, HB + 2], [2600, HB + 2]], '#fff0d8', 3, { a: .8 }); line(x, [[STREET.x0, HB + 47], [2600, HB + 47]], '#ffe6cc', 4, { a: .7 }); for (let q = -6; q < 28; q++) line(x, [[q * 100, HB + 4], [q * 108 - 60, HB + 46]], '#8a6474', 2, { a: .5 });
});
// o: { open: [θ0, θ1, θ2] degrees of the three hatches, seen: x left of which the rooms are still dark, line 0…1, over(i, ctx) things that move in room i }
export function homes(ctx, C, t, o = {}) {
  const z = C.z, op = o.open || [0, 0, 0], S = STREET; ctx.save(); const [a, b] = C.p(S.x0, S.y0); ctx.transform(z / S.k, 0, 0, z / S.k, a, b); ctx.drawImage(streetPlate(), 0, 0); ctx.restore();
  HX.forEach((X, i) => { const [x, y] = C.p(X, HT), w = HW * z, h = (HB - HT) * z; if (x > 1960 || x + w < -40) return; if (op[i] > 0) { clipTo(ctx, rrect(x, y, w, h), () => { ctx.save(); ctx.translate(x, y); ctx.scale(z / HK, z / HK); ctx.drawImage(roomPlate(i), 0, 0); ctx.restore(); if (o.over) o.over(i, ctx, C); if (o.shade) o.shade(i, ctx, x, y, w, h); crescent(ctx, rrect(x, y, w, h), .3, -1, 34 * z, '#2f2050', .7 * clamp(op[i] / 40)); }); wire(ctx, rrect(x, y, w, h), '#5d4a72', 5 * z, 1); } });
  // the hatches swing up towards us
  HX.forEach((X, i) => { const th = op[i] * RAD, [x, y] = C.p(X, HT), w = HW * z, h = (HB - HT) * z; if (x > 2300 || x + w < -400) return; if (th <= .002) { ctx.save(); ctx.translate(x, y); ctx.scale(z / HK, z / HK); ctx.drawImage(frontPlate(i), 0, 0); ctx.restore(); return; } const Fv = 1900, row = (v) => { const pf = Fv / (Fv - h * v * Math.sin(th)), yy = y + h * v * Math.cos(th) * pf - (pf - 1) * 60 * z, cx = 960; return { a: [cx + (x - cx) * pf, yy], b: [cx + (x + w - cx) * pf, yy] }; }, e0 = row(0), e1 = row(1); if (Math.abs(e1.a[1] - e0.a[1]) < 2) return; const q = [e0.a, e0.b, e1.b, e1.a]; if (e1.a[1] > e0.a[1]) { strips(ctx, frontPlate(i), q, row, { n: 60 }); fill(ctx, poly(q), rgba('#2a1a44', .4 * Math.sin(th))); wire(ctx, poly(q), '#5d4a72', 2.4 * z, .8); } else { const s = poly(q); solid(ctx, s, { fill: mixc(ROOM3[i][0], '#6b4f70', .35), light: [0, 1], lit: '#fff0d6', litW: 5 * z, shade: '#4a3560', shadeW: 16 * z }); wire(ctx, s, '#5d4a72', 2.4 * z, .8); } });
}

// woven basket seen from the side, (x, y) = middle of its foot
export function basket3(ctx, x, y, w, h, o = {}) { const s = blob([[x - w * .38, y, 1, 1], [x - w * .46, y - h * .6], [x - w * .5, y - h, 1, 1], [x + w * .5, y - h, 1, 1], [x + w * .46, y - h * .6], [x + w * .38, y, 1, 1]], .5); solid(ctx, s, { fill: '#d59d62', light: [-.5, -.8], lit: '#ffe2b0', litW: w * .1, shade: '#7e4c48', shadeW: w * .16, inside: () => { for (let i = 0; i < 6; i++) { const yy = y - h * (i + .5) / 6; line(ctx, Array.from({ length: 13 }, (_, k) => [x - w * .55 + w * 1.1 * k / 12, yy + ((k + i) % 2 ? 1 : -1) * h * .028]), '#93603f', h * .035, { a: .7 }); } } }); solid(ctx, rrect(x - w * .53, y - h - h * .09, w * 1.06, h * .15, h * .07), { fill: '#e2ae72', light: [-.4, -1], lit: '#fff0cf', litW: h * .06, shade: '#8a5648', shadeW: h * .08 }); }
export const ball3 = (ctx, x, y, r, a = 0) => { const b = circ(x, y, r); solid(ctx, b, { fill: '#4f63b8', light: [-.5, -.85], lit: '#d3deff', litW: r * .5, shade: '#232a64', shadeW: r * .7, inside: () => { for (const k of [0, 1]) line(ctx, Array.from({ length: 15 }, (_, i) => { const u = i / 14 * 2 - 1, g = a + k * Math.PI / 2; const X = u * r * 1.05, Y = Math.sin(u * 1.4) * r * .32; return [x + X * Math.cos(g) - Y * Math.sin(g), y + X * Math.sin(g) + Y * Math.cos(g)]; }), '#ffd9a0', r * .2); }, rim: '#fff6df', rimW: Math.max(1, r * .05) }); };
export const block3 = (ctx, x, y, a, c, r = 0) => solid(ctx, poly(xf([[-a / 2, -a], [a / 2, -a], [a / 2, 0], [-a / 2, 0]], { x, y, s: 1, r })), { fill: c, light: [-.5, -.8], lit: '#fff3da', litW: a * .2, shade: '#54364c', shadeW: a * .28, rim: '#fff6df', rimW: 1.4 });
// a piece of cloth on four corners with waves: f folds that hang down, the woven border at one end. c: colours
export const CLOTH = ['#fff3d8', '#f2dbb8', '#c39aa0'];
export function cloth4(ctx, q, t, o = {}) {   // q = [TL, TR, BR, BL]
  const amp = o.amp ?? .03, n = 18, ph = o.ph ?? 0, W = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), H = Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]), P = (u, v) => { const x = lerp(lerp(q[0][0], q[1][0], u), lerp(q[3][0], q[2][0], u), v), y = lerp(lerp(q[0][1], q[1][1], u), lerp(q[3][1], q[2][1], u), v), w = amp * (v * .8 + .2) * W * Math.sin(u * 9 + t * (o.sp ?? 2) + ph) * .4; return [x + amp * W * .5 * Math.sin(v * 5 + t * (o.sp ?? 2) + ph) * v, y + w]; };
  const e = []; for (let i = 0; i <= n; i++) e.push(P(i / n, 0)); for (let i = 1; i <= n; i++) e.push(P(1, i / n)); for (let i = 1; i <= n; i++) e.push(P(1 - i / n, 1)); for (let i = 1; i < n; i++) e.push(P(0, 1 - i / n)); const s = poly(e), c = o.c || CLOTH, a = P(.1, 0), b = P(.95, 1);
  if (o.shadow) drop(ctx, s, W * .03, W * .05, o.shadow, .4, 4); fill(ctx, s, grad(ctx, a[0], a[1], b[0], b[1], c[0], [.5, c[1]], [1, mixc(c[1], c[2], .7)]));
  clipTo(ctx, s, () => { const C1 = { z: 1, m: (p) => p }; for (const [u, w, al, sd] of o.folds || [[.2, .09, .55, 1], [.46, .12, .5, 1], [.74, .1, .55, -1]]) crease(ctx, C1, Array.from({ length: 7 }, (_, i) => { const v = -.04 + 1.08 * i / 6; return P(clamp(u + .03 * Math.sin(v * 4 + ph + t * .7)), clamp(v, -.05, 1.05)); }), W * w, al, sd);
    if (o.band !== false) for (const [v, w, k] of [[.78, .035, '#c9774e'], [.845, .06, '#4f5aa6'], [.91, .035, '#c9774e']]) line(ctx, Array.from({ length: 15 }, (_, i) => P(-.03 + 1.06 * i / 14, v)), k, H * w, { cap: 'butt', a: .9 }); });
  const ln = Math.max(1.3, W * .009); line(ctx, e.slice(0, n + 1), '#fffdf2', ln * 1.4, { a: .9 }); line(ctx, [...e.slice(n, 3 * n)], '#8f6a80', ln, { a: .5 }); return { P, W, H };
}

// =====================================================================================================================
// 3.11 / 3.12  the door frame with the marks of growing up · 3.13 the bedroom behind it
// =====================================================================================================================
export const DOOR3 = { x: 1190, y: 96, w: 450, h: 754, post: 72 }, MARKS = [['HOLD A SPOON', 622], ['GET DRESSED', 522], ['COUNT', 422], ['READ', 322], ['ALGEBRA', 214]];
const paint3 = { fill: '#fdf1dc', light: [.6, -.7], lit: '#ffffff', litW: 7, shade: '#b99a9c', shadeW: 13 };
export const bedroomPlate = () => plate('s3bedroom', 2640, 1500, (x, w, h) => { x.translate(360, 210); const F = 790;
  fill(x, rrect(-360, -210, w, h), grad(x, -300, -200, 2200, 900, '#d3d6f4', [.45, '#bdc0ea'], [1, '#8f8fc4'])); for (let i = 0; i < 40; i++) line(x, [[-340 + i * 66, -210], [-340 + i * 66, F]], '#a9abdc', 2, { a: .35 }); speck(x, 2280, 0, 900, 0, '#6b67a6', .5, { soft: .5, grain: .5 });
  // window with curtains, the sun low in it
  const X = 196, Y = 86, W = 380, H = 420; fill(x, rrect(X, Y, W, H), grad(x, 0, Y, 0, Y + H, '#a9baf0', [.5, '#f1d2cb'], [1, '#ffe2a6'])); clipTo(x, rrect(X, Y, W, H), () => { glow(x, X + 250, Y + 300, 260, '#ffbf62', .8, { hard: .2 }); fill(x, circ(X + 250, Y + 300, 38), '#fffbe2'); fill(x, blob([[X - 20, Y + 390], [X + 90, Y + 340], [X + 210, Y + 372], [X + 330, Y + 330], [X + 420, Y + 360], [X + 420, Y + 500], [X - 20, Y + 500]], .8), '#b78ca2'); }); for (const s of [rrect(X - 18, Y - 18, W + 36, 18), rrect(X - 18, Y, 18, H), rrect(X + W, Y, 18, H), rrect(X + W / 2 - 7, Y, 14, H), rrect(X, Y + H * .4, W, 12), rrect(X - 34, Y + H, W + 68, 22, 3)]) solid(x, s, paint3);
  for (const k of [-1, 1]) { const cx = k < 0 ? X - 46 : X + W + 46, p = [[cx - 58, Y - 44, 1, 1], [cx + 58, Y - 44, 1, 1], [cx + 50 - k * 12, Y + 180], [cx + 66 + k * 6, Y + H + 110, 1, 1], [cx - 64 + k * 6, Y + H + 118, 1, 1], [cx - 50 - k * 12, Y + 180]], s = blob(p, .7); solid(x, s, { fill: '#f0c39c', light: [-k * .4, -.8], lit: '#fff3da', litW: 20, shade: '#a9707c', shadeW: 30, inside: () => { for (let i = -2; i <= 2; i++) { const sh = poly([[cx + i * 24 - 3, Y - 40], [cx + i * 24 + 9, Y - 40], [cx + i * 26 + 10, Y + H + 120], [cx + i * 26 - 8, Y + H + 120]]); clipTo(x, sh, () => speck(x, cx + i * 24 - 4, 0, cx + i * 24 + 14, 0, '#a9707c', .6)); } } }); } solid(x, rrect(X - 130, Y - 58, W + 260, 12, 6), wood3);
  // floor, sun on it, the bed
  fill(x, rrect(-360, F, w, 700), grad(x, 0, F, 0, F + 330, '#a87a86', [.4, '#7f5b7a'], [1, '#54406a'])); for (let i = -5; i < 26; i++) line(x, [[i * 110, F], [i * 150 - 260, F + 420]], '#5a3f62', 2.4, { a: .5 }); solid(x, rrect(-360, F - 24, w, 24), paint3); fill(x, poly([[190, F + 6], [600, F + 6], [760, F + 150], [240, F + 150]]), rgba('#ffd59c', .45)); fill(x, ell(880, 878, 700, 30), rgba('#2c1f48', .5));
  solid(x, rrect(900, 700, 1600, 84, 4), wood3); for (const q of [926, 1700]) solid(x, rrect(q, 784, 40, 72, 3), wood3); solid(x, rrect(872, 560, 40, 300, 5), { ...wood3, litW: 10 }); solid(x, circ(892, 548, 24), { ...wood3, litW: 10 }); solid(x, blob([[912, 706, 1, 1], [908, 640], [930, 610], [2500, 606, 1, 1], [2500, 706, 1, 1]], .5), { fill: '#f3e8da', light: [-.2, -1], lit: '#ffffff', litW: 20, shade: '#a596bc', shadeW: 30 });
  solid(x, blob([[1660, 612], [1690, 520], [1820, 494], [2300, 500], [2320, 616]], .7), { fill: '#fff6e6', light: [-.4, -.9], lit: '#ffffff', litW: 26, shade: '#a99ac2', shadeW: 34 });
});
export function doorWall(ctx, C, t, o = {}) { // wall and frame; the opening is left to o.inside(ctx)
  const z = C.z, D = DOOR3, [x, y] = C.p(D.x, D.y), w = D.w * z, h = D.h * z, op = rrect(x, y, w, h); clipTo(ctx, op, () => { if (o.inside) o.inside(ctx); }); ctx.save(); ctx.beginPath(); ctx.rect(-1920, -1080, 5760, 3240); op(ctx); ctx.clip('evenodd');
  ctx.fillStyle = grad(ctx, x, 0, x - 1300 * z, 0, '#f8d9b0', [.4, '#ecbd98'], [1, '#c98f88']); ctx.fillRect(-1920, -1080, 5760, 3240); speck(ctx, x + w, 0, x + w + 760 * z, 0, '#a8707c', 0, {}); speck(ctx, C.X(-200), 0, C.X(760), 0, '#a56f80', .4, { soft: .5, grain: .5 }); speck(ctx, C.X(2100), 0, C.X(1740), 0, '#a56f80', .4, { soft: .5, grain: .5 });
  // floor of the hall and the light that falls through the door
  const yf = C.Y(850); ctx.fillStyle = grad(ctx, 0, yf, 0, yf + 260 * z, '#9a6660', [1, '#573a58']); ctx.fillRect(-1920, yf, 5760, 3000); ctx.save(); ctx.globalAlpha *= .75; fill(ctx, poly([[x, yf], [x + w, yf], [x + w - 210 * z, yf + 300 * z], [x - 330 * z, yf + 300 * z]]), '#e9a46e'); ctx.restore(); for (const [a, b] of [[-400, D.x - D.post], [D.x + D.w + D.post, 2400]]) solid(ctx, rrect(C.X(a), C.Y(822), (b - a) * z, 28 * z), { ...paint3, light: [0, -1], litW: 5 * z, shadeW: 8 * z });
  const pt = { ...paint3, litW: 8 * z, shadeW: 14 * z }, post = (X) => solid(ctx, rrect(C.X(X), C.Y(D.y - D.post), D.post * z, (D.h + D.post) * z, 1), pt); post(D.x - D.post); post(D.x + D.w); solid(ctx, rrect(C.X(D.x - D.post - 14), C.Y(D.y - D.post - 16), (D.w + 2 * D.post + 28) * z, (D.post + 6) * z, 2), pt); for (const X of [D.x - D.post, D.x + D.w]) for (const k of [16, 56]) line(ctx, [C.p(X + k, D.y + 10), C.p(X + k, D.y + D.h)], '#c7a7a4', 2 * z, { a: .8 }); ctx.restore(); wire(ctx, op, '#8a5f70', 2.4 * z, .7); }
// a ring of light round a post: back half and front half. (x, y) = middle, w = width of the post
export function postRing(ctx, x, y, w, t, o = {}) { const rx = w * .92, ry = w * .26, a = o.a ?? 1, arc = (p, q) => Array.from({ length: 25 }, (_, i) => { const g = lerp(p, q, i / 24); return [x + Math.cos(g) * rx, y + Math.sin(g) * ry]; }), dr = (pts, k) => { line(ctx, pts, '#138fb8', w * .2, { a }); line(ctx, pts, P.cyan, w * .13, { a }); line(ctx, pts, '#e8fdff', w * .05, { a: a * (.8 + .2 * Math.sin(t * 7)) }); }; if (o.back) { dr(arc(Math.PI, TAU)); return; } glow(ctx, x, y, w * 2.1, P.cyanM, .55 * a, { sy: .6 }); dr(arc(0, Math.PI)); }

// two poses of the kit mixed (a figure that walks up and stops, or bends down)
export const mixPose = (A, B, u) => (t, o) => { const a = A(t, o), b = B(t, o), r = {}; for (const n of Object.keys(a)) r[n] = Array.isArray(a[n]) && Array.isArray(b[n]) ? a[n].map((v, i) => lerp(v, b[n][i], u)) : typeof a[n] === 'number' || typeof b[n] === 'number' ? lerp(a[n] ?? 0, b[n] ?? 0, u) : a[n]; return r; };
// bent over a bed; reach 0…1 = how far the hands have pushed the sheet away from the body, head 0…1 = ear pressed on the shoulder
export const bendBed = (reach = 0, ear = 0) => (t, o) => { const b = breath(t, 0) * .4, w = 4 * reach; return { hip: [-3 + reach * .6, -45], sh: [16.5 + w * .5, -68.8 - b], neck: [20 + w * .5, -68.6 - b], head: [29.4 + w * .5 - 2.2 * ear, -76.6 - b + 3.4 * ear], kN: [-1, -25], aN: [-3, -4], kF: [4, -25], aF: [5, -4], rN: 0, rF: 0, eN: [27.6 + w, -53.8 + ear * -.8], wN: [36.5 + w * 2.0, -36.4 + reach * .8], eF: [30.6 + w, -55.2], wF: [43 + w * 2.0, -37.6 + reach * .8], hemF: [11, -23], hemB: [-17, -25.5], back: [-2.8, -60.6], belly: [12, -48] }; };
// a phone as a slab seen from its side: (x, y) = middle, s = px per unit of the figure, a = lean
export function slab(ctx, x, y, s, a, o = {}) { const M = (p) => xf(p, { x, y, s, r: a }), sh = blob(M([[-1.15, -5.6, 1], [1.15, -5.6, 1], [1.35, 0], [1.15, 5.6, 1], [-1.15, 5.6, 1], [-1.35, 0]]), .3); solid(ctx, sh, { fill: '#1c2558', light: o.light || [-.5, -.8], lit: '#93a7ec', litW: 1.1 * s, shade: '#0a0f33', shadeW: 1.2 * s, rim: '#e3ebff', rimW: Math.max(1.2, .28 * s) }); }

// =====================================================================================================================
// 3.14 / 3.15  THE LONG CLOTH from above: pair after pair of hands does what yours do. World: the cloth runs up the y axis (x 560 … 1360), your end at y = 960, one pair every 430
// =====================================================================================================================
export const PAIR = 430, CLX = [560, 1360], CLEND = 960;
const ERA = [ // sleeve · skin · cloth [light, mid, shade] · pattern
  { sl: 'coat', sk: 'you', c: ['#ffffff', '#f3e8dc', '#b3a2c0'], pt: 0 }, { sl: ['#c08189', '#f6c6b8', '#734459', '#573248'], sk: 'light', hr: ['bun', 'dark'], c: ['#fff6e2', '#f3dcb8', '#b98d92'], pt: 1 }, { sl: ['#5f7fae', '#c3d8f2', '#33486f', '#26365a'], sk: 'brown', hr: ['grey', 'grey'], c: ['#f7e6c6', '#e6c79c', '#a4766e'], pt: 2 },
  { sl: ['#d6c3a0', '#fff6dc', '#8f7660', '#6e5a50'], sk: 'deep', hr: ['scarf', 'scarf'], c: ['#f2d6a6', '#d9a96f', '#925c4c'], pt: 3 }, { sl: ['#8d6b4c', '#dcb384', '#523a36', '#40292e'], sk: 'tan', hr: ['braid', 'brown'], c: ['#e6bd8a', '#c48a58', '#7a4a42'], pt: 4 }, { sl: ['#7a4e3c', '#c98e62', '#442a2e', '#331e28'], sk: 'deep', hr: ['curly', 'dark'], c: ['#d9a06c', '#b07348', '#673a38'], pt: 5 }];
export const eraOf = (j) => (j < 0 ? 0 : j < 6 ? j : 3 + (j % 3));
const APW = 1250, APH = 330, APS = 1.08;
const armPlate = (e, side, up) => plate(['s3arm', e, side, up].join('|'), APW, APH, (x) => { const E0 = ERA[e], you = E0.sk === 'you', m = you ? K.SKIN.you : SK4[E0.sk], sl = you ? K.SLEEVE.coat : SLEEVED(...E0.sl); const L0 = [-.5, -.85], tx = side < 0 ? APW - 170 : 170; K.hand(x, 'open', tx, APH / 2 + (up ? 6 : -6), APS, 3 + e, { m, sl, light: L0, r: side < 0 ? Math.PI / 2 : -Math.PI / 2, flip: (side < 0) === up ? -1 : 1, spread: .35, curl: .04, sleeveLen: 1400, wrist: 0 }); });
const clothPlate = (e) => plate('s3cloth|' + e, 840, PAIR, (x, w, h) => { const c = ERA[e].c, k = ERA[e].pt; fill(x, rrect(20, 0, 800, h), grad(x, 0, 0, w, h, c[0], [.5, c[1]], [1, mixc(c[1], c[2], .45)])); clipTo(x, rrect(20, 0, 800, h), () => { K.fibreFill(x, rrect(20, 0, 800, h)); speck(x, 820, 0, 560, 0, c[2], .45, { soft: .5, grain: .5 }); const ink = ['#4f5aa6', '#c9774e', '#7d4b40'];
    const row = (y, f) => { for (let i = 0; i < 20; i++) f(40 + i * 40, y, i); }; if (k === 0) for (const [y, W, q] of [[30, 9, 1], [48, 16, 0], [68, 9, 1]]) line(x, [[20, y], [820, y]], ink[q], W, { cap: 'butt' }); if (k === 1) row(44, (X, y, i) => { line(x, [[X - 12, y], [X, y - 14], [X + 12, y], [X, y + 14]], ink[i % 2], 4, { close: true }); }); if (k === 2) { row(40, (X, y) => line(x, [[X - 20, y + 10], [X, y - 10], [X + 20, y + 10]], ink[0], 5)); row(62, (X, y) => line(x, [[X - 20, y + 10], [X, y - 10], [X + 20, y + 10]], ink[1], 5)); } if (k === 3) row(48, (X, y, i) => { fill(x, circ(X, y, 6), ink[2]); line(x, [[X, y + 10], [X, y + 26]], ink[2], 3); line(x, [[X - 8, y + 16], [X + 8, y + 16]], ink[2], 3); }); if (k === 4) for (let i = 0; i < 40; i++) line(x, [[20 + i * 21, 30], [32 + i * 21, 62]], ink[2], 5, { a: .8 }); if (k === 5) row(46, (X, y, i) => { if (i % 2) for (const a of [0, 1, 2, 3, 4]) line(x, [[X, y], [X + 22 * Math.cos(-2.6 + a * .5), y + 22 * Math.sin(-2.6 + a * .5)]], ink[2], 5); }); });
  for (let i = 0; i < 27; i++) line(x, [[26 + i * 30, 7], [42 + i * 30, 7]], mixc(c[2], '#4a2a3a', .4), 4); line(x, [[20, 1], [820, 1]], '#fffaf0', 2, { a: .6 }); for (const q of [[21, '#fffaf0'], [819, c[2]]]) line(x, [[q[0], 0], [q[0], h]], q[1], 3, { a: .7 }); });
// draw the cloth for pairs j0 … j1. g(j) 0…1: how far the hands of pair j have smoothed; hide 0…1 fades the arms
export function longCloth(ctx, t, j0, j1, g, o = {}) {
  for (let j = j1; j >= j0; j--) { const y1 = CLEND - (j) * PAIR, e = eraOf(j); if (o.wide && j <= 0) continue; ctx.drawImage(clothPlate(e), CLX[0] - 20, y1 - PAIR, 840, PAIR + 1); }
  if (o.wide) { const [x0, x1, y0, y1] = [-900, 2900, CLEND - PAIR, CLEND + 1100], sh = rrect(x0, y0, x1 - x0, y1 - y0); drop(ctx, sh, 12, -10, '#6a3a4a', .4, 4); fill(ctx, sh, grad(ctx, 200, y0, 1700, y1, '#ffffff', [.5, '#f6eee6'], [1, '#d3c6da'])); for (const [y, W, c] of [[30, 9, '#c9774e'], [48, 16, '#4f5aa6'], [68, 9, '#c9774e']]) line(ctx, [[x0, y0 + y], [x1, y0 + y]], c, W, { cap: 'butt' }); line(ctx, [[x0, y0 + 8], [x1, y0 + 8]], '#b59aa8', 4, { dash: [16, 14], cap: 'butt' }); line(ctx, [[x0, y0], [x1, y0]], '#ffffff', 3); }   // your own piece is a whole bed sheet as long as we look at it from close by
  // creases that the hands push away
  if (o.creases) for (let j = Math.max(0, j0); j <= Math.min(j1, 5); j++) { const u = g(j), y0 = CLEND - (j + .5) * PAIR, sd = j % 2 ? 1 : -1, c = ERA[eraOf(j)].c; for (let k = 0; k < 5; k++) { const base = (k / 4 - .5) * 560 * -sd, xx = 960 + base, at = ((base * -sd) / 560 + .5), gone = E.sio(seg(u, at * .8, at * .8 + .25)); if (gone >= 1) continue; const h = 150 * (1 - .4 * gone), C1 = { z: 1, m: (p) => p }; ctx.save(); ctx.globalAlpha *= 1 - gone; crease(ctx, C1, [[xx + 10 * rn(k + j * 7), y0 - h + (j ? 0 : 26)], [xx - 14 + 26 * rn(k + 20 + j), y0 - h * .3], [xx + 12 - 24 * rn(k + 40 + j), y0 + h * .4], [xx + 6, y0 + h]], 46, .8, sd, [c[2], '#ffffff']); ctx.restore(); } }
  // the people, seen from above: arms from plates, shoulders and head over them
  for (let j = j1; j >= Math.max(0, j0); j--) { const y0 = CLEND - (j + .5) * PAIR, e = eraOf(j), side = j % 2 ? 1 : -1, u = g(j), dx = o.dx ? o.dx(j) * side : 0, X = 960 + dx + side * lerp(330, 10, u), bx = 960 + dx + side * lerp(850, 770, u), ln = Math.abs(X - bx) + 170 + 44;
    for (const up of [true, false]) { const im = armPlate(e, side, up), yy = y0 + (up ? -92 : 92) + 5 * sway(t, j * 2 + (up ? 1 : 0)); ctx.save(); ctx.translate(X, yy); ctx.rotate(-side * (up ? 1 : -1) * .054); ctx.translate(-X, -yy); if (o.shadows !== false) { ctx.save(); ctx.globalAlpha *= .22; fill(ctx, blob([[X - side * -60, yy + 26], [X + side * 40, yy - 20], [X + side * 220, yy - 8], [bx, yy - 20], [bx, yy + 92], [X + side * 220, yy + 84], [X + side * 40, yy + 80]], .8), '#2c1838'); ctx.restore(); } if (side < 0) ctx.drawImage(im, APW - ln, 0, ln, APH, X + 170 - ln, yy - APH / 2, ln, APH); else ctx.drawImage(im, 0, 0, ln, APH, X - 170, yy - APH / 2, ln, APH); ctx.restore(); }
    const bp = topPlate(e, side); ctx.drawImage(bp, bx - bp.width / 2, y0 - bp.height / 2); }
}
const topPlate = (e, side) => plate(['s3top', e, side].join('|'), 460, 560, (x, w, h) => { const E0 = ERA[e], you = E0.sk === 'you', q = you ? null : E0.sl, m = you ? null : { fill: q[0], lit: q[1], shade: q[2], dark: q[3], seam: q[3] }; ctxShadow(x, w / 2 + 14, h / 2 + 26, 120, 210); x.save(); x.translate(w / 2, h / 2); x.rotate(side < 0 ? Math.PI / 2 : -Math.PI / 2); K.duTop(x, 0, 0, 1.12, 2 + e, { ...(m ? { m } : {}), light: side < 0 ? [-.85, .5] : [.85, -.5], rim: '#fff3da' }); if (!you) hairTop(x, 1.12, E0, side < 0 ? [-.85, .5] : [.85, -.5]); x.restore(); });
// five heads from above (faces up, the middle of the hair at (0, -12)): bun, short and grey, a scarf, a braid, curls
const HRC = { dark: { fill: '#1b1838', lit: '#5a4a72', shade: '#0a0820', line: '#4a3c62' }, brown: { fill: '#4c2c34', lit: '#a4705c', shade: '#26141f', line: '#7c5048' }, grey: { fill: '#aaa0b0', lit: '#fbf3f0', shade: '#6a6078', line: '#7f748c' }, scarf: { fill: '#b0708c', lit: '#f4c2d0', shade: '#6a3e62', line: '#7c4a6c' } };
const hairTop = (x, s, E0, light) => { const [kind, col] = E0.hr, h = HRC[col], k = s, S = (sh, w = 1) => solid(x, sh, { fill: h.fill, light, lit: h.lit, litW: 30 * k * w, shade: h.shade, shadeW: 36 * k * w, rim: '#fff3da', rimW: 2.6 * k }), P2 = (a) => a.map(([p, q]) => [p * k, q * k]), ring = (rx, ry, cy, n = 14, wob = 0) => blob(Array.from({ length: n }, (_, i) => { const a = i / n * TAU, w = 1 + wob * (i % 2 ? 1 : -1); return [Math.cos(a) * rx * w * k, (cy + Math.sin(a) * ry * w) * k]; }), 1);
  if (kind === 'braid') for (let i = 6; i >= 0; i--) S(ell((i % 2 ? 4 : -4) * k, (60 + i * 19) * k, (17 - i * 1.1) * k, 14 * k, .3 * (i % 2 ? 1 : -1)), .45); if (kind === 'bun') S(ring(30, 27, 60), .6);
  S(kind === 'scarf' ? ring(69, 72, -8) : kind === 'curly' ? ring(70, 73, -10, 22, .045) : ring(64, 67, -12)); const ln = (a, w = 2, al = .7) => line(x, curveOpen(P2(a), 6), h.line, w * k, { a: al });
  if (kind === 'curly') for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 11.5 * Math.sqrt(i); wire(x, circ(Math.cos(a) * r * k, (-10 + Math.sin(a) * r) * k, (7 + i % 3 * 2) * k), h.line, 2 * k, .75); }
  else if (kind === 'scarf') { S(blob(P2([[-26, 58], [0, 50], [26, 58], [20, 74], [0, 80], [-20, 74]]), .9), .5); S(poly(P2([[-8, 74], [-40, 122], [-18, 128], [2, 80]])), .5); S(poly(P2([[8, 74], [30, 126], [50, 114], [12, 72]])), .5); for (const q of [-.9, -.45, 0, .45, .9]) ln([[q * 58, -52 + 22 * Math.abs(q)], [q * 44, 4], [q * 16, 56]], 2.4, .75); }
  else { ln([[0, -76], [2, -30], [0, 20]], 2.2, .5); for (let i = 0; i < 12; i++) { const f = i % 2 ? 1 : -1, u = (Math.floor(i / 2) + .5) / 6; ln([[2 * f, -70 + 82 * u], [34 * f, -60 + 88 * u], [(kind === 'grey' ? 58 : 44) * f * Math.cos((u - .4) * 1.2), lerp(-44, 42, u)]], 1.8, .5); } } };
const ctxShadow = (x, X, Y, rx, ry) => { x.save(); x.globalAlpha *= .22; fill(x, ell(X, Y, rx, ry), '#2c1838'); x.restore(); };
export const armW = APW;

// the small paper tag ALGEBRA (3.15), whose paper becomes the report card (3.16). (x, y) = its middle
export const TAGP = { w: 268, h: 78 };
export function tagPaper(ctx, x, y, s = 1, r = 0) { const { w, h } = TAGP; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); const sh = poly([[-w / 2, -h / 2], [w / 2 - 20, -h / 2], [w / 2, -h / 2 + 20], [w / 2, h / 2 - 20], [w / 2 - 20, h / 2], [-w / 2, h / 2]]); drop(ctx, sh, 5, 9, '#5a2f34', .5, 4); solid(ctx, sh, { fill: '#f8ecc6', light: [-.5, -.85], lit: '#fffbe2', litW: 22, shade: '#d3b57c', shadeW: 22 }); fill(ctx, circ(w / 2 - 24, -h / 2 + 24, 7), '#8a5a3a'); type(ctx, 'ALGEBRA', -w / 2 + 26, 14, { size: 40, font: 'sans', weight: 600, col: '#1b2358', track: .05 }); ctx.restore(); }

// =====================================================================================================================
// 3.16 / 3.17  the report card on the fridge, held by a round magnet that is the machine's own disc
// =====================================================================================================================
export const CARD = { x: 960, y: 494, w: 620, h: 704, disc: [960, 170, 42], rows: [412, 528, 644], bx: 706, tx: 752, gx: 1190 };
const FR = { fill: '#d98d63', light: [-.6, -.75], lit: '#ffd9a8', litW: 60, shade: '#8f4d4a', shadeW: 120 };
// the front of the fridge; x0 = where its left or right edge is. World = screen
export const fridgePlate = () => plate('s3fridge', 2500, 1500, (x, w, h) => { x.translate(290, 210); fill(x, rrect(-290, -210, w, h), grad(x, 0, -100, 1920, 1200, '#efae7e', [.5, '#d98d63'], [1, '#a75f51'])); speck(x, 2210, 0, 1300, 0, '#8f4d4a', .55, { soft: .5, grain: .5 }); speck(x, -290, 0, 300, 0, '#8f4d4a', .2, { soft: .5, grain: .5 });
  // light of the kitchen window on the door
  x.save(); x.globalAlpha *= .62; for (const q of [[[60, -210], [420, -210], [760, 1290], [400, 1290]], [[480, -210], [840, -210], [1180, 1290], [820, 1290]]]) fill(x, poly(q), rgba('#ffdfa6', .8)); x.restore();
  // seam to the freezer, handle
  line(x, [[-290, 30], [2210, 30]], '#7f4246', 9); line(x, [[-290, 37], [2210, 37]], '#ffd2a0', 3, { a: .8 }); const hd = { fill: '#f5e6cf', light: [-.6, -.7], lit: '#ffffff', litW: 10, shade: '#a37a78', shadeW: 16 }; drop(x, rrect(1640, 130, 44, 470, 20), 16, 14, '#6b3038', .5, 5); solid(x, rrect(1640, 130, 44, 470, 20), hd); for (const y of [146, 556]) solid(x, rrect(1632, y, 60, 30, 8), hd); drop(x, rrect(1640, -190, 44, 170, 20), 16, 14, '#6b3038', .5, 5); solid(x, rrect(1640, -190, 44, 170, 20), hd);
  // a child's drawing and a note under plain magnets, so that it is a kitchen
  K.paper(x, 330, 360, 330, 250, { r: -.06, lift: .1, shadow: '#6b3038' }); x.save(); x.translate(330, 360); x.rotate(-.06); line(x, [[-120, 80], [120, 78]], '#8d8f56', 7); solid(x, poly([[-70, 78], [-70, 6], [-20, -34], [30, 6], [30, 78]]), { fill: '#e9a15a', light: [-.5, -.8], lit: '#ffe1ac', litW: 14, shade: '#a4603f', shadeW: 16 }); fill(x, rrect(-34, 34, 26, 44), '#4f5aa6'); fill(x, circ(84, -56, 24), '#f7b63e'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(x, [[84 + Math.cos(a) * 32, -56 + Math.sin(a) * 32], [84 + Math.cos(a) * 46, -56 + Math.sin(a) * 46]], '#f7b63e', 5); } x.restore(); solid(x, circ(326, 250, 20), { fill: '#f5e6cf', light: [-.6, -.7], lit: '#ffffff', litW: 8, shade: '#a37a78', shadeW: 10 });
  K.paper(x, 1478, 700, 170, 150, { r: .08, lift: .1, shadow: '#6b3038', col: ['#fff3d8', '#fbdfa8', '#d9a86a'] }); x.save(); x.translate(1478, 700); x.rotate(.08); for (const [a, b] of [[-28, 100], [0, 84], [28, 60]]) line(x, [[-56, a + 10], [-56 + b, a + 10]], '#4a3a6a', 6, { a: .8 }); x.restore(); solid(x, circ(1484, 638, 17), { fill: '#6a78c4', light: [-.6, -.7], lit: '#d5defc', litW: 7, shade: '#2c3578', shadeW: 9 });
});
// one side of the card. side 0: what you got grades for · 1: what nobody praised. o: { grade [u,u,u], tick [u,u,u], ring 0…1 (empty grade fields), box 0…1 }
export const SUBJ = [['ALGEBRA', 'SPELLING', 'CHESS'], ['MAKE A BED', 'TIE A SHOE', 'FOLD A TOWEL']];
export function cardFace(ctx, side, o = {}) {
  const Q = CARD, x0 = Q.x - Q.w / 2, y0 = Q.y - Q.h / 2, sh = rrect(x0, y0, Q.w, Q.h, 6), ink = '#1b2358', c = side ? ['#fff6dc', '#f3e0b6', '#cfa878'] : ['#fffbe2', '#f8ecc6', '#dcc595']; fill(ctx, sh, grad(ctx, x0, y0, x0 + Q.w, y0 + Q.h, c[0], [.5, c[1]], [1, mixc(c[1], c[2], .6)])); K.fibreFill(ctx, sh); clipTo(ctx, sh, () => { speck(ctx, x0 + Q.w, y0 + Q.h, x0 + Q.w * .4, y0 + Q.h * .4, c[2], .5, { soft: .4, grain: .45 }); });
  if (!side) { type(ctx, 'REPORT CARD', Q.x, 312, { size: 70, col: ink, align: 'center', track: .02 }); } line(ctx, [[x0 + 44, 338], [x0 + Q.w - 44, 338]], ink, 3, { a: .8 }); if (!side) line(ctx, [[x0 + 44, 345], [x0 + Q.w - 44, 345]], ink, 1.4, { a: .6 });
  SUBJ[side].forEach((s, i) => { const y = Q.rows[i]; tickbox(ctx, Q.bx, y, 46, o.box ?? 1, { seed: i + 61 + side * 9, w: 4 }); type(ctx, s, Q.tx, y + 15.4, { size: 44, font: 'sans', weight: 600, col: ink, track: .05 }); if (i < 2) line(ctx, [[x0 + 44, y + 58], [x0 + Q.w - 44, y + 58]], ink, 1.6, { a: .3 });
    const g = o.grade?.[i] ?? 0, k = o.tick?.[i] ?? 0, r = o.ring?.[i] ?? 0; if (g > 0) { const [gx, gy] = [Q.gx, y]; hw(ctx, 'A', gx - 21, gy + 29, 58, g, { col: '#b8621a', w: .13 }); if (g > .55) K.stroke(ctx, Array.from({ length: 30 }, (_, j) => { const a = -2.2 + j / 29 * 6.7; return [gx + Math.cos(a) * (42 + j * .14), gy + Math.sin(a) * (38 + j * .1)]; }), 4, seg(g, .55, 1), { col: '#b8621a' }); } if (r > 0) wire2(ctx, Q.gx, y, 38, r, ink); if (k > 0) check(ctx, Q.bx, y, 46, k, { col: '#1b2358' }); });
}
const wire2 = (ctx, x, y, r, u, col) => { const n = 16; for (let i = 0; i < n; i++) { if (i / n >= u) break; const a = -Math.PI / 2 + i / n * TAU, b = a + TAU / n * .55; line(ctx, Array.from({ length: 5 }, (_, k) => { const g = lerp(a, b, k / 4); return [x + Math.cos(g) * r, y + Math.sin(g) * r]; }), col, 3.2, { a: .55 }); } };
// the card turns round its upright axis. a = 0 front … 180 back; faces come from plates while it turns
export function cardTurn(ctx, deg, front, back) {
  const Q = CARD, a = deg * RAD, c = Math.cos(a), s = Math.sin(a); if (deg <= 0 || deg >= 180) return (deg <= 0 ? front : back)(ctx); const side = c > 0 ? front : back, F = 2100, X0 = Q.x - Q.w / 2, Y0 = Q.y - Q.h / 2, n = 44; void s;
  layerTo(side); const w = Math.abs(c), sg = c > 0 ? 1 : -1; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, f = (u) => { const X = (u - .5) * Q.w, z = X * Math.sin(a) * sg, k = F / (F + z); return [Q.x + X * w * k, k]; }, [xa, ka] = f(u0), [xb, kb] = f(u1), k = (ka + kb) / 2, sx = X0 + u0 * Q.w; if (xb - xa < .05) continue; ctx.drawImage(LAYC, sx, Y0 - 4, Q.w / n + .6, Q.h + 8, xa, Q.y - (Q.h / 2 + 4) * k, xb - xa + .7, (Q.h + 8) * k); }
  const f = (u) => { const X = (u - .5) * Q.w, z = X * Math.sin(a) * sg, k = F / (F + z); return [Q.x + X * w * k, k]; }, [xa, ka] = f(0), [xb, kb] = f(1); fill(ctx, poly([[xa, Q.y - Q.h / 2 * ka], [xb, Q.y - Q.h / 2 * kb], [xb, Q.y + Q.h / 2 * kb], [xa, Q.y + Q.h / 2 * ka]]), rgba(c > 0 ? '#a8623c' : '#fff0c8', (c > 0 ? .3 : .3) * Math.sin(a)));
}
const layerTo = (draw) => { LAYX.save(); LAYX.globalAlpha = 1; LAYX.globalCompositeOperation = 'source-over'; LAYX.clearRect(0, 0, 1920, 1080); draw(LAYX); LAYX.restore(); settle(LAYX); };

// =====================================================================================================================
// 3.18  two ways out of the morning sun: on one stand all who practised before you, the other one is empty
// =====================================================================================================================
export const MV = [960, 452], MP = [396, 852], MD = [1506, 852], MQ = .862;   // vanishing point, where you stand, where the disc stands, how much smaller the next one is
const ANC = [['d3rose', 'bun', .97], ['d3navy', 'short', 1.02], ['d3lilac', 'long', .95], ['d3tweed', 'short', 1.0], ['d3clay', 'bun', .94], ['d3sage', 'curly', .99], ['d3tweed', 'long', .95], ['d3clay', 'short', .98], ['d3rose', 'long', .92], ['d3sage', 'short', .96], ['d3clay', 'curly', .93], ['d3tweed', 'bun', .9], ['d3clay', 'long', .93], ['d3sage', 'short', .92], ['d3tweed', 'short', .9], ['d3clay', 'bun', .9]];
export const ANCN = ANC.length, ancAt = (i) => { const q = MQ ** (i + 1); return [MV[0] + (MP[0] - MV[0]) * q, MV[1] + (MP[1] - MV[1]) * q, q]; };
const ancPlate = (i) => { const [wear, hair, hh] = ANC[i], q = MQ ** (i + 1), H = 548 * hh, k = Math.min(1.5, q * 1.6 + .1); return plate('s3anc|' + i, 420 * k, 660 * k, (x) => { x.scale(k, k); K.person(x, 230, 630, H, 1.7 * i, { wear, hair, dir: -1, hand: [19, -73.4 - 2 * rn(i)], handF: [16, -70], light: [.75, -.55], rim: '#ffe2a4', rimA: 1, skin: SK4[['light', 'deep', 'tan', 'brown'][i % 4]], ph: i }); }); };
export function meadow318(ctx, C, t, o = {}) {
  const z = C.z, [vx, vy] = C.p(...MV); K.flat?.(ctx, '#f7cf9f'); ctx.fillStyle = grad(ctx, 0, C.Y(-120), 0, vy, '#a9b7ec', [.5, '#e9cdd6'], [.82, '#ffdca8'], [1, '#fff0c6']); ctx.fillRect(-1920, -1080, 5760, 3240);
  glow(ctx, vx, vy, 900 * z, '#ffbf66', .55, { hard: .15 }); speckR(ctx, vx, vy, 150 * z, 620 * z, '#fff3cc', .6, { soft: .4, grain: .6 }); fill(ctx, circ(vx, vy - 24 * z, 156 * z), '#fffdf0'); wire(ctx, circ(vx, vy - 24 * z, 156 * z), '#ffe7ab', 3 * z, .8);
  const hill = (y, am, sd, c, l, lw) => { const p = Array.from({ length: 41 }, (_, i) => { const X = -500 + i * 75; return C.p(X, y - am * (.6 * Math.sin(X * .0027 + sd) + .4 * Math.sin(X * .0061 + sd * 2))); }); solid(ctx, poly([...p, [2600, 1600], [-600, 1600]]), { fill: c, light: [0, -1], lit: l, litW: lw * z }); }; hill(446, 26, 1.3, '#d9b0b8', '#ffe0bf', 26); hill(462, 13, 4.2, '#b6a07f', '#ffe9b4', 30);
  const g0 = C.Y(470); ctx.fillStyle = grad(ctx, 0, g0, 0, C.Y(900), rgba('#c5b178', 0), [.12, '#bfae78'], [.5, '#9d9a68'], [1, '#6f7358']); ctx.fillRect(-1920, g0, 5760, 3000); speckR(ctx, vx, C.Y(500), 0, 900 * z, '#ffe9ac', .6, { soft: .5, grain: .5, sy: .42 });
  // two trodden ways
  for (const [P0, w] of [[MP, 210], [MD, 210]]) { const W2 = (u) => { const q = lerp(.03, 2.1, u), x = MV[0] + (P0[0] - MV[0]) * q, y = MV[1] + (P0[1] - MV[1]) * q; return [C.p(x - w * .5 * q, y), C.p(x + w * .5 * q, y)]; }, L0 = [], R0 = []; for (let i = 0; i <= 14; i++) { const [a, b] = W2((i / 14) ** 1.6); L0.push(a); R0.push(b); } const sh = poly([...L0, ...R0.reverse()]); fill(ctx, sh, grad(ctx, 0, g0, 0, C.Y(900), '#ffe6b0', [.4, '#e6c68c'], [1, '#c39a72'])); clipTo(ctx, sh, () => speck(ctx, 0, C.Y(1000), 0, C.Y(560), '#9b7560', .5, { soft: .4, grain: .6 })); }
  for (let i = 0; i < 80; i++) { const q = .16 + 1.0 * rn(i + 300) ** .8, s = rn(i + 500) < .5 ? -1 : 1, X = MV[0] + s * (rn(i) < .4 ? 200 * rn(i + 9) : 760 + 900 * rn(i + 9)) * q, Y = MV[1] + 400 * q, [a, b] = C.p(X, Y); if (a < -30 || a > 1950 || b > 1100) continue; const h = 26 * q * z; for (const k of [-.4, .1, .5]) line(ctx, [[a + k * 12 * q * z, b], [a + (k * 26 + 5 * sway(t, X * .01, 1.1)) * q * z, b - h]], rn(i + 7) < .5 ? '#e3d596' : '#5f6650', 2.6 * q * z, { a: .8 }); }
}
export function ancestors318(ctx, C, t, o = {}) { // far to near; o.light 0…1 runs from the far end to you
  const z = C.z; for (let i = ANCN - 1; i >= 0; i--) { const [X, Y, q] = ancAt(i), [a, b] = C.p(X, Y), k = q * z, im = ancPlate(i), pk = Math.min(1.5, q * 1.6 + .1); if (a < -300 || a > 2200) continue; ctx.save(); ctx.globalAlpha *= .4; fill(ctx, poly([[a - 40 * k, b - 4 * k], [a + 40 * k, b - 4 * k], [a - 150 * k, b + 70 * k], [a - 280 * k, b + 70 * k]]), '#5d4a4a'); ctx.restore(); const s = q * z / pk; ctx.drawImage(im, a - 230 * pk * s + 1.2 * k * sway(t, i), b - 630 * pk * s, im.width * s, im.height * s);
    const li = clamp((o.light ?? 0) * (ANCN + 5) - (ANCN - 1 - i)), on = Math.max(0, li) * (1 - .45 * clamp(((o.light ?? 0) * (ANCN + 5) - (ANCN - 1 - i) - 3) / 3)); if (on > 0) glow(ctx, a - 6 * k, b - 400 * k, 170 * k, '#ffb23e', .75 * on, { hard: .25 });
    if (i > 2) { ctx.fillStyle = grad(ctx, 0, b - 620 * k, 0, b, rgba('#ffe7bd', .1), [.7, rgba('#ffe7bd', .16)], [1, rgba('#ffe7bd', 0)]); ctx.fillRect(-1920, b - 620 * k, 5760, 620 * k); } }
}

// =====================================================================================================================
// 3.19 – 3.22  THE WORKSHOP: a bench, a row of stones that is a proof, a sign that says at once whether it holds, a window in which the night goes by. World = screen at zoom 1
// =====================================================================================================================
export const WB = { y: 716, x0: 440, dx: 71, n: 14, h: 116, w: 25, r: 76, sign: [1646, 556, 204], win: [196, 92, 640, 392], strip: [996, 236, 80] };
const toolsOn = (x) => { const dk = '#8a5848', S = (sh, c = dk) => { drop(x, sh, 8, 12, '#7a4538', .4, 4); solid(x, sh, { fill: c, light: [-.5, -.8], lit: '#e8b584', litW: 9, shade: '#4f2f38', shadeW: 13 }); }; const st = { fill: '#8f97c4' };
  // hammer, saw, square, chisels on nails
  S(rrect(930, 418, 20, 170, 6)); S(blob([[902, 418, 1, 1], [902, 384, 1], [968, 384, 1], [984, 396], [968, 420, 1], [902, 420, 1, 1]], .4), st.fill); x.save(); x.translate(1108, 520); S(poly([[-56, -86], [-10, -100], [66, 66], [44, 80]]), '#a9b0d6'); for (let i = 0; i < 15; i++) line(x, [[-52 + i * 6.7, -76 + i * 10.4], [-60 + i * 6.7, -70 + i * 10.4]], '#5a6196', 3); S(blob([[-66, -90, 1], [-60, -146], [-18, -156], [4, -128], [-6, -96, 1]], .7), '#a56a4c'); x.restore(); S(poly([[1262, 400], [1282, 400], [1282, 560], [1376, 560], [1376, 580], [1262, 580]]), '#b98556'); for (let i = 0; i < 3; i++) { const X = 1430 + i * 38; S(rrect(X, 400, 16, 78, 5), ['#c9774e', '#a56a4c', '#6a78c4'][i]); S(poly([[X + 3, 478], [X + 13, 478], [X + 15, 548], [X + 1, 552]]), '#a9b0d6'); } };
export const shopPlate = () => plate('s3shop', 2760, 1500, (x, w, h) => { x.translate(420, 210); const T = WB.y; fill(x, rrect(-420, -210, w, h), grad(x, -300, -100, 2200, 900, '#f7d3a0', [.5, '#eab98a'], [1, '#c98f74'])); for (let i = -4; i < 24; i++) line(x, [[i * 108, -210], [i * 108, T]], '#b67d5c', 2.4, { a: .5 }); for (let i = -4; i < 24; i++) line(x, [[i * 108 + 3, -210], [i * 108 + 3, T]], '#ffe6bd', 1.6, { a: .5 }); speck(x, 2300, 0, 1500, 0, '#a5665a', .4, { soft: .5, grain: .5 }); for (const q of [[[900, -210], [1180, -210], [820, T], [540, T]], [[1240, -210], [1520, -210], [1160, T], [880, T]]]) fill(x, poly(q), rgba('#ffe2ac', .34));
  toolsOn(x);
  // the bench: thick top, apron with a drawer, a vice at the left end
  const wd = { fill: '#a4684a', light: [-.3, -1], lit: '#f1bf8a', litW: 13, shade: '#5b3440', shadeW: 24 }; fill(x, rrect(-420, T + 46, w, 600), grad(x, 0, T + 46, 0, T + 400, '#7a4a44', [1, '#38223a'])); solid(x, rrect(-440, T, w + 60, 50, 2), wd); line(x, [[-440, T + 1.5], [2400, T + 1.5]], '#ffe2b4', 3.4, { a: .9 }); for (let i = 0; i < 9; i++) line(x, [[-420 + i * 330, T + 12 + (i % 3) * 11], [-200 + i * 330, T + 13 + (i % 3) * 11]], '#7c4a3c', 2, { a: .6 }); drop(x, rrect(-440, T + 50, w + 60, 10), 0, 22, '#241430', .6, 5); for (const X of [560, 1180]) { solid(x, rrect(X, T + 86, 460, 118, 3), { ...wd, fill: '#8d5744', litW: 8, shadeW: 18 }); solid(x, circ(X + 230, T + 146, 15), { fill: '#e2b368', light: [-.5, -.8], lit: '#fff0c4', litW: 7, shade: '#8d5a3a', shadeW: 9 }); }
});
const mixArr = (A, u) => { const i = Math.min(A.length - 2, Math.floor(u)), v = u - i; return A[i].map((c, k) => mixc(c, A[i + 1][k], v)); };
const SKY5 = [['#9db4ee', '#f1d6c6', '#ffe3ac'], ['#7c7fc4', '#ef9f86', '#ffcf86'], ['#1a2360', '#2f3c86', '#5a5aa6'], ['#5d6cc0', '#e6a4a4', '#ffd092'], ['#a3bbf0', '#f4dbca', '#fff0c0']];   // morning · evening · night · dawn · morning
// the window of the workshop. day 0 … 4: morning, evening, night, dawn, morning again
export function shopWin(ctx, C, t, day) { const z = C.z, [X, Y, W0, H0] = WB.win, q = (x, y, w, h, r = 0) => rrect(C.X(x), C.Y(y), w * z, h * z, r), sky = mixArr(SKY5, clamp(day, 0, 3.999)), op = q(X, Y, W0, H0), nt = clamp(1 - Math.abs(day - 2) * 1.25); fill(ctx, op, grad(ctx, 0, C.Y(Y), 0, C.Y(Y + H0), sky[0], [.6, sky[1]], [1, sky[2]]));
  clipTo(ctx, op, () => { if (nt > 0) for (let i = 0; i < 26; i++) { const [a, b] = C.p(X + W0 * rn(i + 60), Y + H0 * .7 * rn(i + 90)); fill(ctx, circ(a, b, (1.2 + 1.5 * rn(i)) * z), rgba('#fff4d6', nt * (.5 + .5 * rn(i + 3)))); }
    // sun goes down on the right, the moon crosses, the sun comes up on the left
    const arc = (u) => C.p(X + W0 * lerp(-.1, 1.1, u), Y + H0 * (.92 - .72 * Math.sin(Math.PI * clamp(u)))); const S = (p, r, c) => { glow(ctx, p[0], p[1], r * 7 * z, c, .6, { hard: .2 }); fill(ctx, circ(p[0], p[1], r * z), '#fffbe2'); }; if (day < 1.6) S(arc(.45 + day * .42), 36, '#ffb95c'); if (day > 1.2 && day < 3) { const p = arc((day - 1.2) / 1.7), r = 30 * z; glow(ctx, p[0], p[1], r * 5, '#8fa6ee', .5); fill(ctx, circ(p[0], p[1], r), '#f3f0dc'); fill(ctx, circ(p[0] + r * .42, p[1] - r * .12, r * .86), mixc(sky[0], sky[1], .3)); } if (day > 2.7) S(arc((day - 2.7) * .34), 36, '#ffb95c');
    for (const [b, am, sd, c0, c1] of [[.82, .09, 1, '#c99aa4', '#39407e'], [.93, .07, 5, '#a37a8c', '#222a60']]) { const p = Array.from({ length: 21 }, (_, i) => C.p(X - 10 + (W0 + 20) * i / 20, Y + H0 * (b - am * Math.sin(i * .5 + sd) - am * .5 * Math.sin(i * 1.13 + sd)))); fill(ctx, poly([...p, C.p(X + W0 + 10, Y + H0 + 10), C.p(X - 10, Y + H0 + 10)]), mixc(c0, c1, nt)); } });
  const f = { fill: '#fbeed8', light: [-.4, -.9], lit: '#ffffff', litW: 6 * z, shade: '#b38f8c', shadeW: 10 * z }; for (const a of [[X - 20, Y - 20, W0 + 40, 20], [X - 20, Y, 20, H0], [X + W0, Y, 20, H0], [X + W0 / 3 - 7, Y, 14, H0], [X + W0 * 2 / 3 - 7, Y, 14, H0], [X, Y + H0 * .46, W0, 12], [X - 38, Y + H0, W0 + 76, 24]]) solid(ctx, q(...a, 2), f); }
// one stone; a = how far it has fallen (radians, to the right, round its lower right corner); up 0…1 it is just being set up
export function stone(ctx, C, i, a, o = {}) { const z = C.z, x = WB.x0 + i * WB.dx + WB.w, y = WB.y, [X, Y] = C.p(x, y), M = (p) => xf(p, { x: X, y: Y, s: z, r: a }); const sh = poly(M([[-WB.w, 0], [-WB.w, -WB.h], [0, -WB.h], [0, 0]])); if (o.a != null && o.a <= 0) return; if (a < 1.4) { ctx.save(); ctx.globalAlpha *= .34; fill(ctx, poly([C.p(x - WB.w, y + 2), C.p(x + 4, y + 2), C.p(x + 58 + 60 * a, y + 24), C.p(x + 20 + 60 * a, y + 24)]), '#3a1f30'); ctx.restore(); }
  solid(ctx, sh, { fill: '#f6e8cc', light: [-.6, -.75], lit: '#ffffff', litW: 9 * z, shade: '#b58d84', shadeW: 13 * z, rim: '#fffdf2', rimW: 1.6 * z }); for (const v of [-.8, -.2]) { const p = M([[-WB.w / 2, v * WB.h]])[0]; fill(ctx, circ(p[0], p[1], 4 * z), '#4f5aa6'); } line(ctx, M([[-WB.w + 5, -WB.h / 2], [-5, -WB.h / 2]]), '#4f5aa6', 2.4 * z, { a: .8 }); }
// how far stone i has fallen, v seconds after the first one was touched; dt from one to the next; gap = the stone that is missing (−1: none)
export const fallOf = (i, v, dt, gap) => { if (gap >= 0 && i >= gap) return 0; const u = (v - i * dt) / (dt / .58), last = i === WB.n - 1, free = gap >= 0 && i === gap - 1, m = last ? 84 * RAD : free ? 90 * RAD : 60 * RAD; if (u <= 0) return 0; const f = u < 1 ? u ** 2.3 : 1; if (free || last) return m * (u < 1.35 ? (u / 1.35) ** 2.4 : 1 - .05 * Math.abs(Math.sin((u - 1.35) * 5)) * Math.exp(-(u - 1.35) * 2.4)); return m * f; };
export const chainEnd = (dt, gap) => { const i = gap >= 0 ? gap - 1 : WB.n - 1; return i * dt + dt / .58 * 1.35; };
// the sign at the end of the row
export function sign3(ctx, C, o = {}) { const z = C.z, [sx, sy, s] = WB.sign, S = (x, y, w, h, r) => rrect(C.X(x), C.Y(y), w * z, h * z, r * z), wd = { fill: '#8a5745', light: [-.6, -.7], lit: '#e8b27e', litW: 7 * z, shade: '#4c2c3c', shadeW: 10 * z }; ctx.save(); ctx.globalAlpha *= .34; fill(ctx, poly([C.p(sx - 84, WB.y + 2), C.p(sx + 84, WB.y + 2), C.p(sx + 150, WB.y + 26), C.p(sx - 20, WB.y + 26)]), '#3a1f30'); ctx.restore(); solid(ctx, S(sx - 9, sy + s / 2 - 6, 18, WB.y - sy - s / 2, 1), wd); solid(ctx, S(sx - 76, WB.y - 22, 152, 22, 4), wd);
  const [X, Y] = C.p(sx, sy); K.paper(ctx, X, Y, s * z, s * z, { lift: .1, shadow: '#5a2f34', col: ['#fffbe2', '#fbeecb', '#dcc08c'] }); const g = o.flash ?? 0; if (g > 0) { glow(ctx, X, Y, 170 * z, '#ffb23e', .7 * g); fill(ctx, rrect(X - 56 * z, Y - 56 * z, 112 * z, 112 * z, 3), rgba('#ffc65c', .45 * g)); } tickbox(ctx, X, Y, 112 * z, 1, { seed: 77, w: 8.6 * z }); if ((o.check ?? 0) > 0) check(ctx, X, Y, 112 * z, o.check); return [X, Y]; }
// the strip on the wall: one box for every try. n = how many so far (last one growing), ok = check in the last
export function strip3(ctx, C, n, ok = 0, N = 7) { const z = C.z, [x, y, h] = WB.strip, dx = 74, w = lerp(120, N * dx + 34, E.out(clamp(n / N * 1.0 + .06))); if (n <= 0) return; const sh = rrect(C.X(x), C.Y(y - h / 2), w * z, h * z, 2); drop(ctx, sh, 7 * z, 11 * z, '#7a4538', .5, 4); fill(ctx, sh, grad(ctx, C.X(x), 0, C.X(x + w), 0, '#fffbe2', [.7, '#f8ecc6'], [1, '#e0c692'])); K.fibreFill(ctx, sh); for (const a of [x + 9, x + w - 9]) fill(ctx, circ(C.X(a), C.Y(y - h / 2 + 10), 3.6 * z), '#8a5745'); for (let i = 0; i < Math.ceil(n); i++) { const u = clamp(n - i), X = C.X(x + 54 + i * dx), Y = C.Y(y); tickbox(ctx, X, Y, 44 * z, u, { seed: i + 90, w: 3.8 * z }); if (i === N - 1 && ok > 0) check(ctx, X, Y, 44 * z, ok); } }

// a price tag on a thread: hangs from (x, y), swings by a; words = [[word, time], …] rise on it. o.w = width, o.len = thread
export function priceTag(ctx, t, x, y, s, a, words, o = {}) { const w = o.w ?? 420, h = o.h ?? 128, len = o.len ?? 70, sz = o.size ?? 72; ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); line(ctx, [[0, 0], [0, len + 14]], '#8a5a3a', 4); line(ctx, [[-1, 0], [-1, len + 14]], '#f0d6a0', 1.4, { a: .8 }); ctx.translate(-w / 2, len); const c = 30, sh = poly([[c, 0], [w - c, 0], [w, c], [w, h], [0, h], [0, c]]); drop(ctx, sh, 9, 14, o.shadow || '#5a2f34', .5, 5); solid(ctx, sh, { fill: '#f8ecc6', light: [-.5, -.85], lit: '#fffbe2', litW: 30, shade: '#d3b57c', shadeW: 34 }); K.fibreFill(ctx, sh, .6); fill(ctx, circ(w / 2, 20, 10), '#8a5a3a'); if (o.draw) o.draw(ctx, w, h); else K.rise(ctx, t, words, w / 2, h * .5 + sz * .47, { size: sz, col: '#1b2358', align: 'center', gap: .2, dur: .4 }); ctx.restore(); }

// =====================================================================================================================
// 3.23 – 3.25  ONE FLOOR DOWN: a bare table on paper; on its word a room folds up round it. World = screen at zoom 1; floor line y = 806, table top y = 640
// =====================================================================================================================
export const ST = { floor: 806, table: [520, 1290, 640], tow: [1096, 640], wall: { x0: 300, x1: 1620, y1: 806, h: 650 }, disc: [622, 58] };
export const limboPlate = () => plate('s3limbo', 2760, 1700, (x, w, h) => { x.translate(420, 210); fill(x, rrect(-420, -210, w, h), grad(x, 0, -210, 0, ST.floor, '#fbe9c8', [.6, '#f7dcb4'], [1, '#f0cba0'])); fill(x, rrect(-420, ST.floor, w, 900), grad(x, 0, ST.floor, 0, ST.floor + 320, '#d9a37c', [.5, '#b07a68'], [1, '#6f4a5a'])); line(x, [[-420, ST.floor], [2400, ST.floor]], '#fff3d8', 3, { a: .8 }); speck(x, 2300, 0, 1400, 0, '#c98f74', .4, { soft: .5, grain: .5 }); });
const wallPlate = () => { const W = ST.wall, w = W.x1 - W.x0; return plate('s3wall', w, W.h, (x) => { fill(x, rrect(0, 0, w, W.h), grad(x, 0, 0, w, W.h, '#dfe0bd', [.5, '#cbd0a8'], [1, '#a5a98a'])); for (let i = 1; i < 14; i++) line(x, [[i * w / 14, 0], [i * w / 14, W.h - 190]], '#aeb48c', 2, { a: .4 }); speck(x, w, 0, w * .5, 0, '#8d8f78', .4, { soft: .5, grain: .5 });
  win3(x, 150, 92, 250, 250, 1, { view: (c, X, Y, W0, H0) => { fill(c, rrect(X, Y, W0, H0), grad(c, 0, Y, 0, Y + H0, '#a5b7ee', [.6, '#e9d6dc'], [1, '#ffe4b4'])); clipTo(c, rrect(X, Y, W0, H0), () => { fill(c, blob([[X - 20, Y + H0 * .82], [X + W0 * .3, Y + H0 * .66], [X + W0 * .66, Y + H0 * .8], [X + W0 + 20, Y + H0 * .62], [X + W0 + 20, Y + H0 + 30], [X - 20, Y + H0 + 30]], .8), '#b79aa8'); fill(c, circ(X + W0 * .72, Y + H0 * .3, 20), '#fffbe2'); }); } });
  // shelf with folded things, wainscot
  solid(x, rrect(880, 196, 300, 14, 2), wood3); for (const [a, c] of [[0, '#6a78c4'], [1, '#e9b05c'], [2, '#c98a94']]) solid(x, rrect(908, 196 - 22 * (a + 1), 118, 21, 9), { fill: c, light: [-.5, -.9], lit: '#fff6e0', litW: 6, shade: '#54405a', shadeW: 8 }); solid(x, rrect(1070, 124, 62, 72, 6), { fill: '#f3e2c4', light: [-.5, -.8], lit: '#ffffff', litW: 7, shade: '#a98870', shadeW: 10 });
  solid(x, rrect(0, W.h - 190, w, 190), { fill: '#f7ecd6', light: [0, -1], lit: '#ffffff', litW: 7, shade: '#c3a894', shadeW: 30 }); for (let i = 0; i < 9; i++) wire(x, rrect(24 + i * 146, W.h - 158, 104, 118, 2), '#cbb29a', 2.6, .8); solid(x, rrect(0, W.h - 198, w, 12), { fill: '#fffaf0', light: [0, -1], lit: '#ffffff', litW: 3, shade: '#b99a86', shadeW: 5 }); solid(x, rrect(0, W.h - 26, w, 26), { fill: '#fffaf0', light: [0, -1], lit: '#ffffff', litW: 4, shade: '#b99a86', shadeW: 9 }); }); };
// the back wall folds up from the floor, then the side walls open. u 0…1
export function roomFold(ctx, C, u) {
  if (u <= 0) return; const W = ST.wall, a = E.outC(clamp(u / .72)), phi = lerp(88, 0, a) * RAD, F = 1500, hz = 400, w = W.x1 - W.x0, cx = 960, P2 = (x, up, sd = 0) => { const Y3 = up * W.h * Math.cos(phi), Z3 = up * W.h * Math.sin(phi) + sd, k = F / (F + Z3); return C.p(cx + (x - cx) * k, hz + (W.y1 - hz) * k - Y3 * k); };
  const q = [P2(W.x0, 1), P2(W.x1, 1), P2(W.x1, 0), P2(W.x0, 0)], im = wallPlate(); strips(ctx, im, q, (v) => ({ a: P2(W.x0, 1 - v), b: P2(W.x1, 1 - v) }), { n: 80 }); line(ctx, [q[0], q[1]], '#fffaf0', 5 * C.z, { a: .9 });
  // the side walls lie folded in on the back wall (one sees their plain backs) and swing out towards us: hinge, free end d in front of the back wall
  const s = E.io(seg(u, .5, 1)), cs = Math.cos(phi), sn = Math.sin(phi), P3 = (x, up, d) => { const Y3 = up * W.h * cs + d * sn, Z3 = up * W.h * sn - d * cs, k = F / (F + Z3); return C.p(cx + (x - cx) * k, hz + (W.y1 - hz) * k - Y3 * k); }, z = C.z, D = 330 * Math.sin(s * Math.PI / 2), wv = 190 / W.h;
  for (const k of [-1, 1]) { const x = k < 0 ? W.x0 : W.x1, xe = x - k * 250 * Math.cos(s * Math.PI / 2), qq = [P2(x, 1), P3(xe, 1, D), P3(xe, 0, D), P2(x, 0)], back = (qq[2][0] - qq[3][0]) * k < 0, sh = poly(qq);
    if (back) { solid(ctx, sh, { fill: '#e6c79a', light: [-.4, -.8], lit: '#fff0cc', litW: 22 * z, shade: '#a9805f', shadeW: 34 * z }); for (const v of [.33, .66]) line(ctx, [P3(lerp(x, xe, v), .97, D * v), P3(lerp(x, xe, v), .03, D * v)], '#b78f68', 2 * z, { a: .55 }); }
    else { solid(ctx, sh, { fill: k < 0 ? '#b3b793' : '#d6d9b6', light: [k, -.3], lit: '#f3f0d2', litW: 34 * z, shade: '#7f816c', shadeW: 60 * z }); solid(ctx, poly([P2(x, wv), P3(xe, wv, D), P3(xe, 0, D), P2(x, 0)]), { fill: k < 0 ? '#d9c8b0' : '#f3e6ce', light: [0, -1], lit: '#fffaf0', litW: 6 * z, shade: '#a98f7f', shadeW: 24 * z }); }
    line(ctx, [qq[0], qq[1]], '#fffaf0', 5 * z, { a: .9 }); line(ctx, [qq[1], qq[2]], '#fffaf0', 4 * z, { a: .7 }); }
  if (sn > .003) fill(ctx, poly(q), rgba('#5a4a4a', .5 * sn));
}
export function table3(ctx, C) { const z = C.z, [x0, x1, y] = ST.table, R = (a, b, w, h, r = 2) => rrect(C.X(a), C.Y(b), w * z, h * z, r * z), m = { fill: '#c98e62', light: [-.4, -.9], lit: '#ffe0ae', litW: 8 * z, shade: '#6f4040', shadeW: 14 * z }; ctx.save(); ctx.globalAlpha *= .36; fill(ctx, ell(...C.p((x0 + x1) / 2 + 30, 860), 470 * z, 20 * z), '#3a2030'); ctx.restore(); for (const a of [x0 + 34, x1 - 62]) solid(ctx, R(a, y + 24, 28, 206), { ...m, fill: '#a56a4c' }); solid(ctx, R(x0 + 24, y + 22, x1 - x0 - 48, 40), { ...m, fill: '#b47853' }); solid(ctx, R(x0, y, x1 - x0, 25, 5), m); line(ctx, [C.p(x0 + 4, y + 1.6), C.p(x1 - 4, y + 1.6)], '#fff3d4', 3 * z, { a: .9 }); }
// the towel on the table from the side. st = [heap, flat, folded] weights that add up to 1; wob = how much it is being worked at
const TH = [[-112, 1, 1, .6], [-100, -30], [-56, -74], [-12, -58], [34, -88], [82, -50], [112, -20], [116, 1, 1, .6]], TF = [[-168, 1, 1, .6], [-168, -10], [-100, -17], [-34, -16], [34, -17], [100, -16], [168, -10], [168, 1, 1, .6]], TP = [[-88, 1, 1, .6], [-94, -26], [-86, -54], [-34, -58], [34, -58], [86, -54], [94, -26], [88, 1, 1, .6]];
export function towel3(ctx, C, x, y, st, t, wob = 0) { const z = C.z, [a, b, c] = st, P3 = TH.map((p, i) => { const X = p[0] * a + TF[i][0] * b + TP[i][0] * c, Y = p[1] * a + TF[i][1] * b + TP[i][1] * c, j = wob * (i > 0 && i < 7 ? 1 : .3); return [...C.p(x + X + 9 * j * Math.sin(t * 23 + i * 2.1), y + Y + 11 * j * Math.sin(t * 19 + i * 1.7)), p[2] ?? 1, p[3] ?? 0]; }), sh = blob(P3, .85), M = (pp) => pp.map(([u, v]) => C.p(x + u, y + v)); ctx.save(); ctx.globalAlpha *= .4; fill(ctx, ell(...C.p(x + 12, y + 3), lerp(lerp(124, 176, b), 100, c) * z, 7 * z), '#4a2430'); ctx.restore();
  solid(ctx, sh, { fill: '#f3ddbb', light: [-.4, -.95], lit: '#fffaf0', litW: 17 * z, shade: '#a07488', shadeW: 24 * z, rim: '#fffdf2', rimW: 2 * z, inside: () => { if (a > .05) { ctx.save(); ctx.globalAlpha *= a; line(ctx, curveOpen(M([[-100, -10], [-34, -30], [38, -40], [112, -6]]), 8), '#4f5aa6', 11 * z, { cap: 'butt' }); line(ctx, curveOpen(M([[-100, 2], [-34, -17], [38, -26], [112, 5]]), 8), '#c9774e', 5.5 * z, { cap: 'butt' }); crease(ctx, C, [[x - 12, y - 58], [x - 18, y - 32], [x - 8, y]], 28, .6, 1); crease(ctx, C, [[x + 82, y - 48], [x + 64, y - 28], [x + 70, y]], 26, .5, 1); ctx.restore(); } if (c > .05) { ctx.save(); ctx.globalAlpha *= c; for (const v of [-20, -39]) { line(ctx, M([[-96, v], [96, v]]), '#a07488', 3 * z, { a: .7 }); line(ctx, M([[-96, v + 3], [96, v + 3]]), '#fffaf0', 2 * z, { a: .8 }); } for (const [u, w, k] of [[46, 9, '#c9774e'], [60, 14, '#4f5aa6'], [74, 9, '#c9774e']]) line(ctx, M([[u, -60], [u, 3]]), k, w * z * .8, { cap: 'butt', a: .92 }); ctx.restore(); } if (b > .05) { ctx.save(); ctx.globalAlpha *= b; for (const [u, w, k] of [[112, 9, '#c9774e'], [126, 14, '#4f5aa6'], [140, 9, '#c9774e']]) line(ctx, M([[u, -22], [u, 3]]), k, w * z * .8, { cap: 'butt', a: .92 }); ctx.restore(); } } }); }
// the towel while its right half goes over to the left (f 0…1), as thick lines
export function towelFold(ctx, C, x, y, f) { const z = C.z, a = Math.PI * f, T5 = (u) => { const r = 168 * u, g = a * lerp(lerp(.55, 1, f ** 3), 1, u); return C.p(x + Math.cos(g) * r, y - 9 - Math.sin(g) * r - 12 * f); }, low = [C.p(x - 164, y - 8), C.p(x, y - 8)], top = Array.from({ length: 14 }, (_, k) => T5(k / 13)); for (const [w, c] of [[21, '#a07488'], [17, '#f8e4c4']]) { line(ctx, low, c, w * z); line(ctx, top, c, w * z); } line(ctx, low.map((p) => [p[0], p[1] - 5 * z]), '#fffaf0', 3.4 * z, { a: .9 }); line(ctx, top.map((p) => [p[0], p[1] - 5 * z]), '#fffaf0', 3.4 * z, { a: .8 }); for (const [k, c] of [[9, '#c9774e'], [10, '#4f5aa6'], [11, '#c9774e']]) line(ctx, [top[k], [lerp(top[k][0], top[k + 1][0], .8), lerp(top[k][1], top[k + 1][1], .8)]], c, 17 * z, { cap: 'butt' }); return { tip: top[13] }; }
// coins on a tag: rows of flat round pieces
export const coin3 = (ctx, x, y, r) => { solid(ctx, circ(x, y, r), { fill: '#e9a53c', light: [-.5, -.85], lit: '#ffe39a', litW: r * .5, shade: '#a8601f', shadeW: r * .6 }); wire(ctx, circ(x, y, r * .68), '#a8601f', Math.max(1, r * .1), .7); };

// the big price tag: (0, 0) = middle of its upper edge
export function bigTag(ctx, w, h, inside) { const c = 38, sh = poly([[-w / 2 + c, 0], [w / 2 - c, 0], [w / 2, c], [w / 2, h], [-w / 2, h], [-w / 2, c]]); drop(ctx, sh, 14, 22, '#6a5a4a', .5, 5); solid(ctx, sh, { fill: '#f8ecc6', light: [-.5, -.85], lit: '#fffbe2', litW: 40, shade: '#d3b57c', shadeW: 44 }); K.fibreFill(ctx, sh, .6); for (const k of [-1, 1]) fill(ctx, circ(k * 40, 20, 8), '#8a5a3a'); if (inside) inside(ctx); }

// ====================================================================================================================
// 3.26 – 3.29  a table seen through a camera that can tilt.  X to the right, Y away from us, Z up.  pitch 90 = straight from above
// ====================================================================================================================
export function eye3(v) {
  const D = v.D, sp = Math.sin(v.pitch * RAD), cp = Math.cos(v.pitch * RAD), sy = Math.sin(v.yaw * RAD), cy = Math.cos(v.yaw * RAD), F = D * v.z, h = v.h || 0, X0 = v.cx ?? 960, Y0 = v.cy ?? 540;
  const rf = (X, Y) => { const a = X - v.x, b = Y - v.y; return [a * cy + b * sy, -a * sy + b * cy]; }, dep = (X, Y, Z = 0) => D + rf(X, Y)[1] * cp - (Z - h) * sp;
  const p = (X, Y, Z = 0) => { const [r, f] = rf(X, Y), q = Z - h, d = D + f * cp - q * sp, k = F / d; return [X0 + r * k, Y0 - (f * sp + q * cp) * k, k, d]; };
  return { v, D, F, sp, cp, sy, cy, X0, Y0, p, dep, hor: cp > .02 ? Y0 - F * sp / cp : -9e4 };
}
export const viewPath = (t, v0, steps) => { let v = { ...v0 }; for (const [t0, d, to, e] of steps) { const u = (e || E.io)(seg(t, t0, t0 + d)); if (u <= 0) continue; const n = { ...v }; for (const k in to) n[k] = k === 'z' ? v[k] * (to[k] / v[k]) ** u : lerp(v[k], to[k], u); v = n; } return v; };
const nearClip = (C, pts) => { const lim = C.D * .2, o = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], da = C.dep(...a) - lim, db = C.dep(...b) - lim; if (da >= 0) o.push(a); if (da * db < 0) { const u = da / (da - db); o.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]); } } return o; };
export const quad3 = (C, x0, y0, x1, y1) => nearClip(C, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]).map((q) => C.p(q[0], q[1]));
export const poly3 = (C, pts) => nearClip(C, pts).map((q) => C.p(q[0], q[1]));
// text that is printed on the table
export function type3(ctx, C, s, X, Y, o) { const a = C.p(X, Y), b = C.p(X + 1, Y), c = C.p(X, Y - 1); ctx.save(); ctx.transform(b[0] - a[0], b[1] - a[1], c[0] - a[0], c[1] - a[1], a[0], a[1]); const w = type(ctx, s, 0, 0, o); ctx.restore(); return w; }
export function on3(ctx, C, X, Y, fn) { const a = C.p(X, Y), b = C.p(X + 1, Y), c = C.p(X, Y - 1); ctx.save(); ctx.transform(b[0] - a[0], b[1] - a[1], c[0] - a[0], c[1] - a[1], a[0], a[1]); fn(ctx); ctx.restore(); }
// graph paper, as far as the light reaches
export function graph3(ctx, C, o = {}) {
  const x0 = o.x0 ?? -4200, x1 = o.x1 ?? 4200, y0 = o.y0 ?? -2200, y1 = o.y1 ?? 5200, q = quad3(C, x0, y0, x1, y1), hy = Math.max(-200, C.hor), low = clamp((52 - C.v.pitch) / 34); if (q.length < 3) return;
  fill(ctx, C.hor > -4000 && o.x1 === undefined ? rrect(-1920, hy, 5760, 3000) : poly(q), grad(ctx, 0, hy, 0, 1180, mixc('#fbf0d3', '#fff3d2', low), [.35, mixc('#f8ebca', '#f9dfb0', low)], [1, mixc('#efdcb2', '#dcae86', low)]));
  const near = C.D * .2, seg3 = (a, b, w, al) => { let da = C.dep(...a) - near, db = C.dep(...b) - near; if (da < 0 && db < 0) return; if (da < 0) { const u = da / (da - db); a = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; } else if (db < 0) { const u = db / (db - da); b = [lerp(b[0], a[0], u), lerp(b[1], a[1], u)]; } const A = C.p(...a), B = C.p(...b); if (Math.max(A[1], B[1]) < -60 || Math.min(A[1], B[1]) > 1140 || Math.max(A[0], B[0]) < -60 || Math.min(A[0], B[0]) > 1980) return; const nearer = A[2] > B[2] ? A : B, farer = nearer === A ? B : A; ctx.save(); ctx.globalAlpha *= al * clamp((nearer[2] - .3) / .5); ctx.lineWidth = w * Math.max(.7, Math.min(1.5, (A[2] + B[2]) / 2)); ctx.strokeStyle = Math.abs(A[2] - B[2]) > .25 ? grad(ctx, nearer[0], nearer[1], farer[0], farer[1], '#8d9fce', [.7, rgba('#a9a0c0', .62)], [1, rgba('#c9b5b0', 0)]) : '#8d9fce'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore(); };
  const S = 100, R = low > .02 ? 2600 : 1300, gx = Math.round(C.v.x / S) * S, gy = Math.round(C.v.y / S) * S; for (let i = -R / S; i <= R / S; i++) { const X = gx + i * S, Y = gy + i * S, m = (k) => ((k / S) % 5 === 0 ? [2.8, .62] : [1.9, .4]); if (X > x0 && X < x1) seg3([X, Math.max(y0, gy - R)], [X, Math.min(y1, gy + R)], ...m(X)); if (Y > y0 && Y < y1) seg3([Math.max(x0, gx - R), Y], [Math.min(x1, gx + R), Y], ...m(Y)); }
}
// a round column: (X, Y) on the table, from Z0 to Z1, r in table units.  m = { side, lit, shade, top }
export function col3(ctx, C, X, Y, Z0, Z1, r, m, o = {}) {
  const a = C.p(X, Y, Z0), b = C.p(X, Y, Z1), ra = r * a[2], rb = r * b[2], sa = ra * C.sp, sb = rb * C.sp; if (a[1] - b[1] > .6 || C.cp > .03) { const sh = (g) => { g.moveTo(b[0] - rb, b[1]); g.lineTo(a[0] - ra, a[1]); g.ellipse(a[0], a[1], ra, sa, 0, Math.PI, 0, true); g.lineTo(b[0] + rb, b[1]); g.ellipse(b[0], b[1], rb, sb, 0, 0, Math.PI, true); g.closePath(); }, tall = a[1] - b[1] > 24; const L0 = m.light || [-1, -.1]; fill(ctx, sh, grad(ctx, a[0] - ra, 0, a[0] + ra, 0, L0[0] < 0 ? m.lit : m.shade, [.34, m.side], [.62, m.side], [1, L0[0] < 0 ? m.shade : m.lit])); if (tall && o.grain !== false) clipTo(ctx, sh, () => { speck(ctx, a[0] + ra, 0, a[0] - ra * .1, 0, m.shade, .7); if (o.foot) speck(ctx, 0, a[1] + sa, 0, a[1] - Math.min(150, (a[1] - b[1]) * .7), o.foot, .7); }); }
  fill(ctx, ell(b[0], b[1], rb, Math.max(.4, sb)), m.top); if (m.rim) wire(ctx, ell(b[0], b[1], rb - 1.4 * b[2], Math.max(.4, sb - 1.4 * b[2])), m.rim, 2.6 * b[2]); return b;
}
// coins as small columns; the top is the same coin as on the price tag
export function coins3(ctx, C, X, Y, n, o = {}) { const T = 17; for (let i = 0; i < n; i++) { const off = o.off ? o.off(i) : [0, 0, 0]; coinAt(ctx, C, X + off[0], Y + off[1], i * T + (off[2] || 0)); } }
export function coinAt(ctx, C, X, Y, Z, r = 29, T = 17) { const b = col3(ctx, C, X, Y, Z, Z + T, r, { lit: '#f2b650', side: '#c9822e', shade: '#7d4426', top: '#e8a33c' }, { grain: false }); ctx.save(); ctx.translate(b[0], b[1]); ctx.scale(b[2], b[2] * Math.max(.05, C.sp)); coin3(ctx, 0, 0, r); ctx.restore(); }
// the tasks: [price of the grade, time to the checkmark]; a loose cloud, no law
export const CHART = {
  path: [[-590, -196], [-420, -150], [-246, -92], [-56, 4], [146, 96], [384, 196], [612, 316]],
  rest: [[-668, -96], [-520, -44], [-502, -232], [-330, -224], [-338, 8], [-160, -196], [-172, 92], [-70, -110], [40, 168], [56, -96], [232, 236], [250, -20], [300, 330], [420, 66], [486, 316], [530, 150], [676, 196]],
  stacks: [[-560, 1], [-280, 2], [0, 3], [280, 4], [560, 5]], axis: { x0: -760, x1: 760, y0: -290, y1: 390, coinY: -346 }, h: (Y) => 50 + (Y + 262) * .9,
};
export const DOTS = [...CHART.path, ...CHART.rest].map(([x, y], i) => ({ x, y, i, path: i < CHART.path.length ? i : -1, h: CHART.h(y) }));
const TOKM = ['#7fae8c', '#9fb27a', '#d2a56a', '#d88f6c', '#c97a78', '#a56f92', '#7a6ba6'], tokMat = (x) => { const u = clamp((x + 680) / 1360) * 5.999, i = Math.floor(u), c = mixc(TOKM[i], TOKM[i + 1], u - i); return { side: c, lit: mixc(c, '#fff4d8', .42), shade: mixc(c, '#3a2458', .5), top: mixc(c, '#fff4d8', .3) }; };
export const TOKR = 40;
// one task: a column of height h with its round counter; flat 0 … 1 = the counter stands up towards us;  lift = still in the air
export function token3(ctx, C, d, o = {}) {
  const m = tokMat(d.x), h = o.h || 0, z = o.lift || 0, up = o.up || 0, r = TOKR; if (h > 1) col3(ctx, C, d.x, d.y, 0, h, r * .8, { ...m, light: o.light }, { foot: '#5a3358' }); const T = 14, b = C.p(d.x, d.y, h + z + T * (1 - up) + r * .97 * up), k = b[2], R = r * k, sq = lerp(C.sp, 1, up), th = lerp(T * C.cp, 0, up) * k + 3.5 * k * up;
  const edge = (g) => { g.moveTo(b[0] - R, b[1]); g.ellipse(b[0], b[1] + th, R, R * sq, 0, Math.PI, 0, true); g.lineTo(b[0] + R, b[1]); g.ellipse(b[0], b[1], R, R * sq, 0, 0, Math.PI, false); g.closePath(); }; fill(ctx, edge, m.shade); const f = o.flash || 0;
  if (f > 0) glow(ctx, b[0], b[1], R * 3.4, '#ffd27a', .75 * f); fill(ctx, ell(b[0], b[1], R, R * sq), m.side); fill(ctx, ell(b[0], b[1], R * .86, R * .86 * sq), f > 0 ? mixc('#fbf0d2', '#ffffff', f) : '#fbf0d2'); if (R > 24) { ctx.save(); ctx.translate(b[0], b[1]); ctx.scale(1, sq); clipTo(ctx, circ(0, 0, R * .86), () => speck(ctx, R * .7, R * .9, -R * .2, -R * .2, '#d8b98a', .6)); ctx.restore(); }
  if (o.check !== 0) { ctx.save(); ctx.translate(b[0], b[1]); ctx.scale(1, sq); K.check(ctx, 0, 0, R * 1.16, o.check ?? 1, { col: '#1b2358' }); ctx.restore(); } return b;
}
// shadows on the table, all in one path so that they never add up
export function shade3(ctx, C, list, S, col, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); for (const [X, Y, h, r, z = 0] of list) { const ang = Math.atan2(S[1], S[0]), x0 = X + S[0] * z, y0 = Y + S[1] * z, x1 = X + S[0] * (z + h), y1 = Y + S[1] * (z + h), pts = []; for (let i = 0; i <= 8; i++) { const q = ang - Math.PI / 2 + Math.PI * i / 8; pts.push([x1 + r * Math.cos(q), y1 + r * Math.sin(q)]); } for (let i = 0; i <= 8; i++) { const q = ang + Math.PI / 2 + Math.PI * i / 8; pts.push([x0 + r * Math.cos(q), y0 + r * Math.sin(q)]); } const s = poly3(C, pts); if (s.length < 3) continue; let ar = 0; for (let i = 0; i < s.length; i++) { const u = s[i], v = s[(i + 1) % s.length]; ar += u[0] * v[1] - v[0] * u[1]; } if (ar < 0) s.reverse(); s.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); } ctx.fill('nonzero'); ctx.restore(); }

// ---------------------------------------------------------------- 3.28 a bright washing day
Object.assign(K.WEAR, { d3steel: { m: { fill: '#5b74b8', lit: '#b7cbf5', shade: '#26356f', dark: '#1a2554', seam: '#22306a' }, hem: 41, leg: legs('#26305f', '#5a6aa8', '#121a44') } });
export function lawn3(ctx, hy, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; fill(ctx, rrect(-1920, hy, 5760, 2400), grad(ctx, 0, hy, 0, 1100, '#e2d08c', [.2, '#b9b868'], [.62, '#7f9458'], [1, '#4c6250'])); ctx.beginPath(); ctx.rect(-400, hy, 2800, 1400); ctx.save(); ctx.clip(); speck(ctx, 0, hy, 0, hy + 150, '#fff0bc', .8); const r = prng(91); for (let i = 0; i < 70; i++) { const v = r() ** 1.5, y = hy + 24 + v * 470, x = -60 + r() * 2040, k = .3 + v * 1.1, l = (10 + 16 * r()) * k; for (let j = -1; j <= 1; j++) line(ctx, [[x + j * 5 * k, y], [x + j * 9 * k + 3 * k, y - l * (j ? .8 : 1)]], v > .5 ? '#5f7a4c' : '#93a05a', 2.6 * k, { a: .6 }); } ctx.restore(); ctx.restore(); }
export function hills3(ctx, hy, up) { if (up <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 2800, hy + 400); ctx.clip(); const H = (pts, c, d) => { const q = curveOpen(pts.map(([x, y]) => [x, hy + 8 - y * up]), 9), sh = poly([...q, [2400, hy + 60], [-400, hy + 60]]); fill(ctx, sh, c); clipTo(ctx, sh, () => speck(ctx, 0, hy, 0, hy - 90 * up, d, .8)); }; H([[-400, 60], [200, 110], [700, 70], [1060, 124], [1420, 66], [1800, 120], [2400, 80]], '#d3b0b4', '#f6d9b4'); H([[-400, 20], [300, 52], [820, 26], [1240, 58], [1700, 22], [2400, 60]], '#a9a27c', '#e6d294'); ctx.restore(); }
export const lineY = (x) => { const S = [[560, 214], [1085, 214], [1905, 214], [2700, 214]]; let i = 0; while (i < 2 && x > S[i + 1][0]) i++; const u = (x - S[i][0]) / (S[i + 1][0] - S[i][0]); return 214 + [30, 44, 30][i] * 4 * u * (1 - u); };
export const peg = (ctx, x, y, s = 1) => solid(ctx, rrect(x - 6 * s, y - 13 * s, 12 * s, 40 * s, 4 * s), { fill: '#c98a55', light: [.6, -.7], lit: '#ffe0ae', litW: 6 * s, shade: '#7a4a3c', shadeW: 6 * s });
export function pole3(ctx, x, y0, y1) { const s = rrect(x - 13, y0 - 26, 26, y1 - y0 + 26, 5); solid(ctx, s, { fill: '#a8694a', light: [1, -.2], lit: '#ffd9a2', litW: 14, shade: '#5e3844', shadeW: 18, rim: '#ffe9bd', rimW: 2 }); solid(ctx, rrect(x - 62, y0 - 10, 124, 16, 5), { fill: '#a8694a', light: [.4, -1], lit: '#ffd9a2', litW: 7, shade: '#5e3844', shadeW: 8 }); }
export function shirt3(ctx, x, y, s, t, o = {}) { const c = o.c || ['#aebfe6', '#e9f1ff', '#5f6fae'], w = .05 * sway(t, o.ph || 0, .8), P0 = (a, b) => [x + s * (a + w * b), y + s * b], q = (p) => p.map(([a, b, ...r]) => [...P0(a, b), ...r]); const body = blob(q([[-62, 0, 1, 1], [62, 0, 1, 1], [104, 46], [138, 122, 1, 1], [98, 140, 1, 1], [76, 92, 1, 1], [80, 262, 1, 1], [0, 270], [-80, 262, 1, 1], [-76, 92, 1, 1], [-98, 140, 1, 1], [-138, 122, 1, 1], [-104, 46]]), .5); solid(ctx, body, { fill: c[0], light: [.7, -.6], lit: c[1], litW: 40 * s, shade: c[2], shadeW: 56 * s, rim: '#fff3d2', rimW: 2, inside: () => { line(ctx, q([[0, 26], [2, 140], [0, 268]]), c[2], 2.6 * s, { a: .7 }); for (let i = 0; i < 4; i++) fill(ctx, circ(...P0(9, 70 + i * 50), 4.2 * s), c[2]); } }); fill(ctx, poly(q([[-34, -2], [0, 40], [34, -2]])), c[2]); for (const k of [-1, 1]) solid(ctx, poly(q([[k * 40, -8], [k * 6, 34], [k * 30, 58], [k * 58, 4]])), { fill: c[1], light: [.6, -.7], lit: '#ffffff', litW: 8 * s, shade: c[0], shadeW: 12 * s }); peg(ctx, ...P0(-54, 2), s); peg(ctx, ...P0(54, 2), s); }
// your coat, washed once too often: (x, y) = where its hanger hangs; the hanger has the size of every other hanger
export function mini(ctx, x, y, s, a, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); const c = K.COAT, L0 = [.6, -.75];
  line(ctx, curveOpen([[-13, 2], [-8, -12], [5, -14], [11, -3], [6, 9], [0, 17], [0, 30]], 8), '#8a7f9c', 5); line(ctx, curveOpen([[-13, 2], [-8, -12], [5, -14], [11, -3], [6, 9], [0, 17], [0, 30]], 8), '#efe8f2', 2, { a: .8 });
  solid(ctx, poly([[0, 24], [118, 74], [124, 88], [112, 90], [0, 42], [-112, 90], [-124, 88], [-118, 74]]), { fill: '#b9774d', light: L0, lit: '#ffdca8', litW: 8, shade: '#6b4038', shadeW: 9 });
  ctx.translate(0, 26); ctx.rotate(-a * .35 + (o.lag || 0));
  const sl = (k) => blob([[k * 20, 14, 1, 1], [k * 40, 24], [k * 58, 74], [k * 62, 112, 1, 1], [k * 42, 116, 1, 1], [k * 34, 78]], .6); solid(ctx, sl(-1), { fill: c.fill, light: L0, lit: c.lit, litW: 10, shade: c.shade, shadeW: 18 }); solid(ctx, sl(1), { fill: c.fill, light: L0, lit: c.lit, litW: 14, shade: c.shade, shadeW: 12 });
  const b = blob([[-26, 10], [0, 4], [26, 10], [36, 30], [40, 90], [50, 158, 1, 1], [0, 166], [-50, 158, 1, 1], [-40, 90], [-36, 30]], .7); solid(ctx, b, { fill: c.fill, light: L0, lit: c.lit, litW: 22, shade: c.shade, shadeW: 34, rim: '#fff0b8', rimW: 2, inside: () => { line(ctx, [[1, 24], [2, 90], [1, 170]], c.dark, 2.6, { a: .85 }); for (let i = 0; i < 3; i++) fill(ctx, circ(9, 52 + i * 32, 3.8), c.dark); for (const k of [-1, 1]) line(ctx, [[k * 16, 112], [k * 37, 108]], c.dark, 2.8, { a: .8 }); } });
  solid(ctx, blob([[-29, 14], [-20, -4], [0, -10], [20, -4], [29, 14], [14, 27], [0, 31], [-14, 27]], .8), { fill: c.fill, light: L0, lit: c.lit, litW: 9, shade: c.shade, shadeW: 14 }); fill(ctx, blob([[-17, 12], [0, 2], [17, 12], [0, 24]], .8), c.dark); ctx.restore();
}

// ---------------------------------------------------------------- 3.29 the table beyond the edge of the paper
export function planks3(ctx, C) {
  fill(ctx, rrect(-1920, -1080, 5760, 3240), grad(ctx, 0, -40, 0, 1120, '#cf9560', [.5, '#b87848'], [1, '#7f4a34'])); const r = prng(37), near = C.D * .25, run = (Y, x0, x1, a, ph) => { const p = []; for (let i = 0; i <= 16; i++) { const X = lerp(x0, x1, i / 16), y = Y + a * Math.sin(X * .0031 + ph) + a * .5 * Math.sin(X * .0077 + ph * 2); if (C.dep(X, y) < near) continue; const q = C.p(X, y); p.push(q); } return p; };
  for (let k = -6; k < 9; k++) { const Y = k * 196 + 60; for (let i = 0; i < 5; i++) { const p = run(Y + 24 + 148 * r(), -1500, 3900, 5 + 7 * r(), r() * 6), w = 1.4 + 2.2 * r(), lit = r() < .4, a = .18 + .2 * r(); if (p.length > 1 && Math.max(...p.map((q) => q[1])) > -40 && Math.min(...p.map((q) => q[1])) < 1120) line(ctx, p, lit ? '#f2c088' : '#6d3d30', w * p[8 % p.length][2], { a }); } const s1 = run(Y, -1500, 3900, 0, 0); if (s1.length > 1 && s1[0][1] > -40 && s1[0][1] < 1120) { line(ctx, s1, '#5a3030', 5 * s1[s1.length >> 1][2], { a: .75 }); line(ctx, s1.map((q) => [q[0], q[1] + 4 * q[2]]), '#f6cd98', 2 * s1[s1.length >> 1][2], { a: .5 }); } }
}
// the blank counter: r, thickness T
export function blank3(ctx, C, X, Y, r, T, o = {}) { const a = C.p(X, Y, 0), b = C.p(X, Y, T), k = b[2]; col3(ctx, C, X, Y, 0, T, r, { lit: '#fff3d6', side: '#d9bd92', shade: '#8a6456', top: '#e6cfa2', light: [1, 0] }, { grain: false }); const sq = Math.max(.05, C.sp); fill(ctx, ell(b[0], b[1], r * .955 * k, r * .955 * k * sq), '#fbf1d6'); ctx.save(); ctx.translate(b[0], b[1]); ctx.scale(1, sq); clipTo(ctx, circ(0, 0, r * .955 * k), () => { speck(ctx, -r * k, r * k, r * .4 * k, -r * .4 * k, '#d9b98c', .75, { soft: .5, grain: .6 }); if (o.sweep !== undefined) { const x = lerp(-r * 2.4, r * 2.4, o.sweep) * k; ctx.save(); ctx.globalCompositeOperation = 'lighter'; fill(ctx, poly([[x - r * .3 * k, r * k], [x + r * .2 * k, r * k], [x + r * .9 * k, -r * k], [x + r * .4 * k, -r * k]]), rgba('#fff2cc', .1)); ctx.restore(); } }); wire(ctx, circ(0, 0, r * .955 * k - 4 * k), '#e2c795', 3 * k); ctx.restore(); return b; }

// ====================================================================================================================
// 3.30 – 3.35  the hallway of the hook, one hour of light later: same window, same clock, same patch on the wall
// ====================================================================================================================
export const FL = { win: [[70, 116], [372, 232], [372, 660], [70, 742]], clock: { x: 1016, y: 268, r: 134 }, patch: [[1130, 452], [1452, 414], [1196, 826]], x: 470, floor: 872, vp: [1060, 500] };
export function hall3(ctx, C, t, o = {}) {
  const z = C.z, X = C.X, Y = C.Y, p = C.p, cx = X(FL.x), fy = Y(FL.floor), sk = Y(836), [vx, vy] = FL.vp, f = (px, y) => p(px, vy + (y - vy) * (px - vx) / (FL.x - vx)), sun = o.sun ?? 1;
  // floor
  fill(ctx, rrect(-1920, fy - 2, 5760, 2400), grad(ctx, 0, fy, 0, fy + 300 * z, '#b08a86', [.5, '#80607a'], [1, '#54406a'])); clipTo(ctx, rrect(-1920, fy, 5760, 2400), () => { for (let i = -26; i < 24; i++) { const bx = vx + i * 92; line(ctx, [p(bx, FL.floor), p(vx + (bx - vx) * 3.4, vy + (FL.floor - vy) * 3.4)], '#4f3a62', 2.4 * z, { a: .5 }); } speck(ctx, 0, fy, 0, fy + 170 * z, '#f0c39c', .55, { soft: .4, grain: .5 }); });
  // the wall in front of us
  fill(ctx, rrect(cx, -1080, 5760, sk + 1080), grad(ctx, 0, Y(-60), 0, sk, '#767dc6', [.45, '#9b93cb'], [.8, '#c5a5bd'], [1, '#d6aca9'])); clipTo(ctx, rrect(cx, -1080, 5760, sk + 1080), () => { speck(ctx, X(2300), Y(100), X(1150), Y(560), '#5a5fae', .7, { soft: .5, grain: .5 }); speck(ctx, 0, Y(-300), 0, Y(210), '#5a62b4', .5, { soft: .4, grain: .5 }); });
  fill(ctx, rrect(cx, sk, 5760, fy - sk), grad(ctx, 0, sk, 0, fy, '#efe2ee', '#b9a8d0')); line(ctx, [[cx, sk], [4000, sk]], '#fff6ee', 2 * z, { a: .8 });
  // the side wall with the window in it
  const L0 = -700, lw = poly([[cx, -1080], [X(L0), -1080], f(L0, FL.floor), [cx, fy]]); fill(ctx, lw, grad(ctx, cx, 0, X(0), 0, '#666ebc', [1, '#4d56a4'])); clipTo(ctx, lw, () => { speck(ctx, cx, 0, cx - 300 * z, 0, '#9fa2de', .5, { soft: .4, grain: .5 }); speck(ctx, 0, Y(1100), 0, Y(560), '#b69ac0', .5, { soft: .4, grain: .5 }); }); fill(ctx, poly([f(L0, 836), [cx, sk], [cx, fy], f(L0, FL.floor)]), grad(ctx, cx, 0, X(0), 0, '#cfc2e2', '#9d94c8')); line(ctx, [f(L0, 836), [cx, sk]], '#f4e8f4', 2 * z, { a: .7 }); line(ctx, [[cx, -1080], [cx, sk]], '#3f4690', 3 * z, { a: .5 });
  // hook rail
  if (o.rail !== false) { const r = p(1600, 440); solid(ctx, rrect(r[0], r[1], 700 * z, 34 * z, 5 * z), { fill: '#9a6650', light: [-.6, -.8], lit: '#f3c39a', litW: 12 * z, shade: '#593a4c', shadeW: 16 * z }); for (const dx of [1668, 1784, 1900, 2016]) { const c = curveOpen([[0, -10], [0, 22], [-3, 35], [-12, 40], [-21, 34], [-24, 21]].map(([a, b]) => p(dx + a, 470 + b)), 8); line(ctx, c, '#6b4230', 13 * z); line(ctx, c, '#d9a65a', 9.5 * z); line(ctx, c.map((q) => [q[0] - 1.6 * z, q[1] - 1.4 * z]), '#fff0c4', 3.2 * z, { a: .9 }); const e = c[c.length - 1]; fill(ctx, circ(e[0], e[1], 8 * z), '#d9a65a'); } }
  // window, light on the wall, clock
  const wq = FL.win.map((q) => p(...q)), P0 = FL.patch, P4 = [P0[0], P0[1], [P0[1][0] + P0[2][0] - P0[0][0], P0[1][1] + P0[2][1] - P0[0][1]], P0[2]].map((q) => p(...q)); K.windowSide(ctx, wq, t, { jamb: .08, cross: 1, col: '#e9ddea', sky: ['#9fc0f0', '#f8e4d2', '#ffd59c'], inside: (q, M) => { const [sx, sy] = M(.62, .5), hl = []; for (let i = 0; i <= 12; i++) hl.push(M(i / 12, .74 - .06 * Math.sin(i * .62 + .4) + .03 * Math.sin(i * 1.3))); glow(q, sx, sy, 240 * z, '#ffe2b0', .5, { hard: .2 }); fill(q, circ(sx, sy, 38 * z), '#fffbe6'); const h = poly([...hl, M(1, 1.1), M(0, 1.1)]); fill(q, h, '#cf9a88'); clipTo(q, h, () => speck(q, sx, M(.6, .7)[1], sx, M(.6, 1)[1], '#ffdca0', .8, { soft: .5, grain: .6 })); } });
  glow(ctx, ...p(222, 430), 620 * z, '#ffd592', .22 * sun, { hard: .4 }); K.patch(ctx, P4, .95 * sun, { op: 'over', col: '#fff0c0', cross: 1, gap: .022 }); glow(ctx, (P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, 460 * z, '#ffc98a', .2 * sun, { hard: .4 });
  if (o.clock !== false) clock3(ctx, ...p(FL.clock.x, FL.clock.y), FL.clock.r * z, t, o); if (o.between) o.between(); K.shaft(ctx, wq, P4, t, sun, { n: 26 });
}
// the clock; show 0 = a blank round field like the counter, 1 = the clock you know
export function clock3(ctx, x, y, r, t, o = {}) { const u = o.show ?? 1; K.clock(ctx, x, y, r, o.h ?? 8, o.m ?? 47, { rim: '#5667be', shadow: '#3a3f8c', sec: o.sec ?? ((t % 60) / 60) }); if (u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; fill(ctx, circ(x, y, r * .945), gradR(ctx, x - r * .3, y - r * .35, r * 1.5, '#fffaea', [.6, '#f9edd2'], [1, '#e6cfa4'])); ctx.restore(); } }
// a picture out of focus: drawn small, blown up again
const [SC, SX] = canvas(960, 540), [TC, TX3] = canvas(480, 270);
export function soft(ctx, draw, b) { if (b < .03) return draw(ctx); const q = 1 / (4 + 14 * b), w = Math.ceil(1920 * q), h = Math.ceil(1080 * q); SX.save(); SX.globalAlpha = 1; SX.globalCompositeOperation = 'source-over'; SX.clearRect(0, 0, 960, 540); SX.scale(.5, .5); draw(SX); SX.restore(); TX3.save(); TX3.globalAlpha = 1; TX3.globalCompositeOperation = 'source-over'; TX3.clearRect(0, 0, 480, 270); TX3.imageSmoothingEnabled = true; TX3.imageSmoothingQuality = 'medium'; TX3.drawImage(SC, 0, 0, 960, 540, 0, 0, 1920 * q, 1080 * q); TX3.restore(); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(TC, 0, 0, w, h, 0, 0, w / q, h / q); ctx.restore(); }
// two keys on one ring, hanging from (x, y); a = swing
export function keys3(ctx, x, y, s, a = 0, part = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); const L0 = [-.6, -.7]; if (part === 1) { wire(ctx, circ(1 * s, 22 * s, 24 * s), '#6f5a48', 6.4 * s); wire(ctx, circ(0, 21 * s, 24 * s), '#f3dfae', 3 * s); ctx.restore(); return; } K.key(ctx, 12 * s, 84 * s, s * .84, Math.PI / 2 - .16 - a * .5, { kind: 'house', ring: false, light: L0 }); K.key(ctx, -10 * s, 88 * s, s, Math.PI / 2 + .1 + a * .4, { kind: 'car', ring: false, light: L0 }); const arc = (dx, dy) => (g) => { g.moveTo(dx + 24 * s * Math.cos(-.35), dy + 24 * s * Math.sin(-.35)); g.arc(dx, dy, 24 * s, -.35, Math.PI + .35); }; wire(ctx, part ? arc(1 * s, 22 * s) : circ(1 * s, 22 * s, 24 * s), '#6f5a48', 6.4 * s); wire(ctx, part ? arc(0, 21 * s) : circ(0, 21 * s, 24 * s), '#f3dfae', 3 * s); ctx.restore(); }
// what a child tells: small flat pictures in ink and warm colours, r = half their size
// a big bubble with a tail at its lower side corner (sd -1 left, 1 right): ONE outline, so light and shade have no seams. tip = [out, down] from that corner; o: { shadow, lit 0…1 how glossy, on(ctx, shape) }
export function softBub(ctx, x, y, w, h, r, sd, m, o = {}) {
  const X = w / 2, Y = h / 2, p = [], arc = (cx, cy, a0, a1 = a0 + Math.PI / 2) => { for (let i = 0; i <= 14; i++) { const a = lerp(a0, a1, i / 14); p.push([x + sd * (cx + r * Math.cos(a)), y + cy + r * Math.sin(a)]); } }, [tx, ty] = o.tip || [h * .15, -h * .04], bz = (A, B, D, n = 10) => { for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u; p.push([x + sd * (v * v * A[0] + 2 * v * u * B[0] + u * u * D[0]), y + v * v * A[1] + 2 * v * u * B[1] + u * u * D[1]]); } };
  arc(-X + r, -Y + r, Math.PI); arc(X - r, -Y + r, -Math.PI / 2); const T = [X + tx, Y + ty], a1 = 1.02, P2 = [X - r + r * Math.cos(a1), Y - r + r * Math.sin(a1)]; p.push([x + sd * X, y + Y - r]); bz([X, Y - r], [X + tx * .1, lerp(Y - r, T[1], .74)], T); bz(T, [lerp(P2[0], T[0], .42), Math.max(P2[1], T[1]) + r * .02], P2); arc(X - r, Y - r, a1, Math.PI / 2); arc(-X + r, Y - r, Math.PI / 2);
  const sh = poly(p), g = o.lit ?? .42; if (o.shadow) drop(ctx, sh, Math.min(20, h * .035), Math.min(34, h * .06), o.shadow, .5, 4); fill(ctx, sh, grad(ctx, x - X * .7, y - Y, x + X * .5, y + Y, mixc(m.fill, m.lit, g), [.34, m.fill], [.72, mixc(m.fill, m.shade, .3)], [1, mixc(m.fill, m.shade, .62)]));
  clipTo(ctx, sh, () => { speck(ctx, x, y + Y, x, y - Y * .1, m.shade, .4, { soft: .5, grain: .5 }); speck(ctx, x, y - Y, x, y - Y * .2, m.lit, .5, { soft: .5, grain: .5 }); ctx.beginPath(); ctx.rect(x - w - h, y - 2 * h, 2 * w + 2 * h, 4 * h); const q = clamp(h * .008, 1.6, 5); sh(ctx, q * .7, q); ctx.fillStyle = rgba(m.rim, .85); ctx.fill('evenodd'); }); if (o.on) clipTo(ctx, sh, () => o.on(ctx)); return sh; }
export const STORY = [
  (c, r) => { solid(c, rrect(-r * .8, -r * .2, r * 1.6, r * .95, 3), { fill: '#d98a5c', light: [-.5, -.8], lit: '#ffd3a4', litW: r * .2, shade: '#8a4a48', shadeW: r * .3 }); solid(c, poly([[-r * .98, -r * .18], [0, -r * .92], [r * .98, -r * .18]]), { fill: '#7a5a86', light: [-.5, -.8], lit: '#c9b0d6', litW: r * .15, shade: '#46335c', shadeW: r * .2 }); fill(c, rrect(-r * .16, r * .25, r * .32, r * .5, 3), '#4a2f45'); for (const k of [-.55, .55]) fill(c, rrect(r * k - r * .15, r * .08, r * .3, r * .3, 2), '#fff3cf'); fill(c, circ(0, -r * .42, r * .16), '#fff3cf'); },
  (c, r) => { c.save(); c.rotate(-.7); solid(c, rrect(-r * .85, -r * .2, r * 1.3, r * .4, 3), { fill: '#e2a23c', light: [0, -1], lit: '#ffe09a', litW: r * .14, shade: '#a2622c', shadeW: r * .16 }); fill(c, poly([[r * .45, -r * .2], [r * .95, 0], [r * .45, r * .2]]), '#f6dcb4'); fill(c, poly([[r * .78, -r * .07], [r * .95, 0], [r * .78, r * .07]]), '#2a2550'); fill(c, rrect(-r * 1.02, -r * .2, r * .2, r * .4, 4), '#d9898a'); c.restore(); },
  (c, r) => { for (const [x, k, col, hc] of [[-r * .42, 1, '#8f7fbe', '#33264a'], [r * .42, .9, '#c08189', '#6b3f2e']]) { fill(c, rrect(x - r * .24, r * .02, r * .48, r * .78, r * .16), col); solid(c, circ(x, -r * .28 * k, r * .29), { fill: '#e6a877', light: [-.6, -.7], lit: '#ffe0b8', litW: r * .1, shade: '#b06f52', shadeW: r * .14 }); clipTo(c, circ(x, -r * .28 * k, r * .3), () => fill(c, rrect(x - r * .4, -r * .28 * k - r * .4, r * .8, r * .33, 0), hc)); } },
  (c, r) => { fill(c, rrect(-r * .09, r * .1, r * .18, r * .75, 3), '#7a4a38'); solid(c, blob([[-r * .7, r * .1], [-r * .6, -r * .5], [0, -r * .85], [r * .6, -r * .5], [r * .7, r * .1], [0, r * .3]], .9), { fill: '#8fa468', light: [-.5, -.8], lit: '#dfe6a4', litW: r * .25, shade: '#4f6348', shadeW: r * .4 }); solid(c, circ(r * .2, -r * .3, r * .22), { fill: '#d9774c', light: [-.5, -.8], lit: '#ffd0a4', litW: r * .09, shade: '#8a4440', shadeW: r * .12 }); },
  (c, r) => { solid(c, blob([[-r * .85, r * .1], [-r * .7, -r * .35], [-r * .2, -r * .62], [r * .32, -r * .5], [r * .8, -r * .2], [r * .78, r * .14], [0, r * .2]], .9), { fill: '#8f9ac8', light: [-.5, -.8], lit: '#e6ecff', litW: r * .22, shade: '#59639c', shadeW: r * .3 }); for (let i = 0; i < 4; i++) line(c, [[-r * .5 + i * r * .34, r * .36], [-r * .6 + i * r * .34, r * .74]], '#5a6cb4', r * .09); },
  (c, r) => { solid(c, rrect(-r * .62, -r * .8, r * 1.24, r * 1.6, 4), { fill: '#fffdf4', light: [-.5, -.8], lit: '#ffffff', litW: r * .1, shade: '#cdb9a4', shadeW: r * .2 }); for (let i = 0; i < 3; i++) line(c, [[-r * .4, -r * .42 + i * r * .32], [r * (i === 2 ? .1 : .4), -r * .42 + i * r * .32]], '#7a80ae', r * .08); fill(c, circ(r * .26, r * .5, r * .18), '#e2a23c'); },
  (c, r) => { solid(c, blob([[-r * .7, r * .5], [-r * .8, 0], [-r * .5, -r * .3], [r * .3, -r * .22], [r * .5, -r * .7], [r * .86, -r * .5], [r * .72, 0], [r * .6, r * .5], [0, r * .3]], .7), { fill: '#a9734e', light: [-.5, -.8], lit: '#f0c696', litW: r * .2, shade: '#643c3c', shadeW: r * .3 }); fill(c, circ(r * .82, -r * .46, r * .07), '#2a1f3a'); line(c, [[-r * .76, -r * .06], [-r * 1.0, -r * .46]], '#a9734e', r * .13); },
];

// your daughter: a coral jacket, a lilac school bag, your skin
Object.assign(K.WEAR, { d3kid: { m: { fill: '#cf7f7c', lit: '#ffcdb4', shade: '#86465c', dark: '#5f3148', seam: '#844a5e' }, hem: 40, leg: legs('#4a4f94', '#8d97dc', '#2a2d64') } });
export const KIDSKIN = { fill: '#e2a06c', lit: '#ffe0b4', shade: '#a3624c' }, KIDPACK = { fill: '#7f74c0', lit: '#d3cbf6', shade: '#463c86' };
export const kid3 = (ctx, x, y, h, t, o = {}) => K.person(ctx, x, y, h, t, { wear: 'd3kid', kid: true, pack: o.pack === false ? undefined : KIDPACK, hair: 'pony', skin: KIDSKIN, dir: -1, light: [-.8, -.45], rim: '#fff3cf', rimA: 1, ...o, ...(o.pack === false ? { pack: false } : { pack: KIDPACK }) });
// her story: a bubble that starts at her mouth and grows to the left, picture after picture; (x, y) = its right end, len = how long it is by now
export function tale3(ctx, x, y, h, len, n, t, o = {}) { const r = h / 2, w = Math.max(h * .9, len); softBub(ctx, x - w / 2, y, w, h, r * .92, 1, { fill: '#fdf1d4', lit: '#fffdf2', shade: '#dcb98c', rim: '#ffffff' }, { tip: [r * .75, -r * .02], shadow: '#5a4a86', lit: .8, on: () => { for (let i = 0; i < n.length; i++) { const u = n[i].u; if (u <= 0) continue; const X = x - r * 1.05 - (n[i].d); if (X < -140 || X > 2060) continue; ctx.save(); ctx.translate(X, y + 3 * Math.sin(t * 2 + i)); ctx.scale(E.back(Math.min(1, u), 1.5), E.back(Math.min(1, u), 1.5)); STORY[i % STORY.length](ctx, r * .66); ctx.restore(); } } }); void o; }

// ====================================================================================================================
// 3.36 / 3.37  the same end of the hallway twice, next to each other like rooms of a doll's house. Local: 0 … 1920 wide, floor 812
// ====================================================================================================================
export const RM = { w: 2080, floor: 812, door: [236, 262, 306, 550], step: (i) => [1190 + i * 98, 812 - 66 * (i + 1)], n: 9, dress: [640, 570, 330] };
const stairPlate = () => plate('s3stairs', 2080, 1080, (x) => { x.translate(80, 0); const F = RM.floor;
  fill(x, rrect(-80, -60, 2080, 1300), '#4c3658'); fill(x, rrect(0, 34, 1920, F - 34), grad(x, 0, 34, 0, F, '#8d92cf', [.55, '#b3a4cf'], [1, '#dcb7b4'])); x.save(); x.beginPath(); x.rect(0, 34, 1920, F - 34); x.clip(); speck(x, 1920, 0, 1100, 500, '#666cb8', .6, { soft: .5, grain: .5 }); speck(x, 0, 20, 0, 260, '#6a70bc', .4, { soft: .4, grain: .5 });
  fill(x, rrect(0, F - 36, 1920, 36), grad(x, 0, F - 36, 0, F, '#f3e6ee', '#c0aed2')); line(x, [[0, F - 36], [1920, F - 36]], '#fffaf2', 2, { a: .8 });
  // stairs against the back wall
  const st = [[RM.step(0)[0], F]]; for (let i = 0; i < 11; i++) { const [a, b] = RM.step(i); st.push([a, b], [a + 98, b]); } st.push([2400, 90], [2400, F]); const S1 = poly(st); fill(x, S1, grad(x, 1190, 0, 1920, 0, '#f0dfe2', [1, '#c3b0d0'])); clipTo(x, S1, () => { speck(x, 1920, F, 1300, 400, '#7f73ae', .8, { soft: .5, grain: .5 }); }); for (let i = 0; i < 11; i++) { const [a, b] = RM.step(i); solid(x, rrect(a - 12, b - 1, 112, 15, 4), { fill: '#a9704e', light: [-.5, -1], lit: '#ffd9a6', litW: 9, shade: '#5e3a44', shadeW: 8 }); line(x, [[a, b + 15], [a, b + 66]], '#a893c4', 2.4, { a: .6 }); }
  // rail
  for (let i = 0; i < 9; i++) { const [a, b] = RM.step(i); line(x, [[a + 46, b], [a + 46, b - 172]], '#f6e9ea', 7); line(x, [[a + 49, b], [a + 49, b - 172]], '#a996c6', 2.4); } line(x, [[1196, 574], [2200, -102]], '#7a4a40', 17); line(x, [[1196, 569], [2200, -107]], '#e2a878', 5); solid(x, rrect(1184, 560, 24, 252, 5), { fill: '#a9704e', light: [-1, -.4], lit: '#ffd9a6', litW: 10, shade: '#5e3a44', shadeW: 12 }); solid(x, circ(1196, 556, 21), { fill: '#a9704e', light: [-.6, -.8], lit: '#ffd9a6', litW: 12, shade: '#5e3a44', shadeW: 14 });
  // dresser
  const [dx, dy, dw] = RM.dress; for (const k of [22, dw - 34]) solid(x, poly([[dx + k, F - 40], [dx + k + 14, F - 40], [dx + k + 11, F], [dx + k + 3, F]]), { fill: '#7e4d42', light: [-1, 0], lit: '#d9a07a', litW: 6, shade: '#4a2d3c', shadeW: 7 }); solid(x, rrect(dx, dy, dw, F - 40 - dy, 5), { fill: '#b57a56', light: [-.6, -.8], lit: '#ffd7a4', litW: 30, shade: '#6a4148', shadeW: 46 }); solid(x, rrect(dx - 12, dy - 14, dw + 24, 17, 5), { fill: '#c48a62', light: [-.4, -1], lit: '#ffe2b4', litW: 9, shade: '#6a4148', shadeW: 8 }); for (let i = 0; i < 2; i++) { wire(x, rrect(dx + 18, dy + 20 + i * 92, dw - 36, 78, 4), '#7e4d42', 3); for (const k of [.3, .7]) solid(x, circ(dx + dw * k, dy + 59 + i * 92, 9), { fill: '#e6c08a', light: [-.6, -.8], lit: '#fff3cf', litW: 5, shade: '#8a5a3c', shadeW: 5 }); }
  // plant and a picture she once drew
  solid(x, poly([[dx + 246, dy - 14], [dx + 254, dy - 66], [dx + 316, dy - 66], [dx + 324, dy - 14]].reverse()), { fill: '#7f74c0', light: [-.6, -.7], lit: '#d3cbf6', litW: 14, shade: '#463c86', shadeW: 18 }); for (const [a, l, w] of [[-2.2, 92, 17], [-1.85, 128, 19], [-1.5, 140, 18], [-1.15, 120, 19], [-.8, 84, 16]]) { const X = dx + 285, Y = dy - 62; solid(x, blob([[X, Y], [X + Math.cos(a) * l * .5 - Math.sin(a) * w, Y + Math.sin(a) * l * .5 + Math.cos(a) * w], [X + Math.cos(a) * l, Y + Math.sin(a) * l], [X + Math.cos(a) * l * .5 + Math.sin(a) * w, Y + Math.sin(a) * l * .5 - Math.cos(a) * w]], .8), { fill: '#7f9a62', light: [-.6, -.7], lit: '#dbe6a6', litW: 12, shade: '#42583f', shadeW: 14 }); }
  solid(x, rrect(694, 268, 196, 150, 4), { fill: '#b57a56', light: [-.6, -.8], lit: '#ffd7a4', litW: 8, shade: '#6a4148', shadeW: 10 }); fill(x, rrect(706, 280, 172, 126, 2), '#fff8e4'); fill(x, poly([[742, 392], [742, 344], [776, 318], [810, 344], [810, 392]]), '#d98a5c'); fill(x, circ(846, 312, 15), '#e2a23c'); line(x, [[712, 392], [872, 392]], '#7f9a62', 6); for (const [a, h] of [[830, 34], [850, 48]]) { line(x, [[a, 392], [a, 392 - h]], '#6a6fb4', 6); fill(x, circ(a, 384 - h, 8), '#e6a877'); }
  x.restore();
  // the cut through the house: ceiling, walls, floor
  fill(x, rrect(-80, 20, 2080, 16), '#fff0d6'); fill(x, rrect(-80, F, 2080, 14), '#fbe3bd'); for (const k of [-80, 1920]) { fill(x, rrect(k, -60, 80, 1300), '#5d4366'); fill(x, rrect(k === -80 ? -16 : 1920, 20, 16, F - 6), '#fff0d6'); } fill(x, rrect(-80, F + 14, 2080, 400), grad(x, 0, F + 14, 0, 1080, '#6a4a68', '#3c2a4c')); });
// light 0 … 1: how far the front door stands open; inside(…) = what is seen outside in front of the morning
export function room3(ctx, X0, C, t, open, o = {}) {
  const z = C.z, [ox, oy] = C.p(X0 - 80, 0); ctx.drawImage(stairPlate(), ox, oy, 2080 * z, 1080 * z); const P0 = (x, y) => C.p(X0 + x, y), [dx, dy, dw, dh] = RM.door, op = clamp(open), F = RM.floor;
  // outside
  const o0 = P0(dx, dy), W0 = dw * z, H0 = dh * z, hole = rrect(o0[0], o0[1], W0, H0); solid(ctx, rrect(o0[0] - 24 * z, o0[1] - 24 * z, W0 + 48 * z, H0 + 24 * z, 3 * z), { fill: '#f0e2ea', light: [-.4, -.8], lit: '#ffffff', litW: 10 * z, shade: '#a391c4', shadeW: 12 * z }); fill(ctx, hole, grad(ctx, 0, o0[1], 0, o0[1] + H0, '#a9cbf2', [.45, '#fbe6cf'], [.75, '#ffd9a0'])); clipTo(ctx, hole, () => { const s = P0(dx + 196, dy + 236); glow(ctx, s[0], s[1], 260 * z, '#ffd9a0', .8); fill(ctx, circ(s[0], s[1], 58 * z), '#fffbe6'); const hd = (pts, c) => fill(ctx, poly([...curveOpen(pts.map(([a, b]) => P0(dx + a, dy + b)), 7), P0(dx + 420, dy + 700), P0(dx - 80, dy + 700)]), c); hd([[-60, 330], [60, 300], [170, 336], [330, 300]], '#d0a08c'); hd([[-60, 420], [90, 392], [220, 414], [330, 392]], '#a3a268'); fill(ctx, poly([P0(dx + 118, dy + dh), P0(dx + 156, dy + 404), P0(dx + 182, dy + 404), P0(dx + 250, dy + dh)]), '#f3d9a8'); if (o.out) o.out(ctx, P0); });
  // the leaf: hinge at the left, it swings into the room
  const a = op * 1.32, w1 = Math.cos(a), k = Math.sin(a) * .16, x1 = dx + dw * w1, leaf = [P0(dx, dy), P0(x1, dy - dh * k * .55), P0(x1, dy + dh + dh * k * .28), P0(dx, dy + dh)], M = K.persp(leaf), R = (u0, v0, u1, v1) => poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); if (op > .003) fill(ctx, poly([[leaf[1][0], leaf[1][1]], [leaf[1][0] + 9 * z * Math.sin(a), leaf[1][1] + 3 * z], [leaf[2][0] + 9 * z * Math.sin(a), leaf[2][1] - 3 * z], [leaf[2][0], leaf[2][1]]]), '#fff3d2'); const lf = poly(leaf); fill(ctx, lf, mixc('#6b76bd', '#58609f', op)); clipTo(ctx, lf, () => { speck(ctx, leaf[1][0], 0, leaf[0][0], 0, '#3d4488', .6, { soft: .5, grain: .5 }); for (const [u0, v0, u1, v1] of [[.14, .07, .86, .42], [.14, .5, .86, .92]]) { fill(ctx, R(u0, v0, u1, v1), rgba('#4a5298', .8)); line(ctx, [M(u0, v1), M(u1, v1), M(u1, v0)], '#a9b2ea', 2.4 * z, { a: .8 }); line(ctx, [M(u0, v1), M(u0, v0), M(u1, v0)], '#363d80', 2.4 * z, { a: .8 }); } const kb = M(.9, .47); fill(ctx, circ(kb[0], kb[1], 11 * z), '#e6b86a'); fill(ctx, circ(kb[0] - 3 * z, kb[1] - 3 * z, 4 * z), '#fff3cf'); });
  // light on the floor and through the room, as wide as the gap
  if (op > .01) { const gap = clamp((1 - w1) * 1.15), b0 = [P0(dx + dw + 24, dy - 4), P0(1920, 250), P0(1920, F), P0(dx + dw + 24, F)]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(P0(dx + dw, 0)[0], 0, P0(1720, 0)[0], 0); g.addColorStop(0, rgba('#ffcf8a', .34 * gap)); g.addColorStop(.6, rgba('#ffcf8a', .13 * gap)); g.addColorStop(1, rgba('#ffcf8a', 0)); fill(ctx, poly(b0), g); ctx.restore(); }
}

// the sheet from school: lines and a gold star, as she drew it in her story
export function note3(ctx, x, y, s, r = 0, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); const q = rrect(-34 * s, -46 * s, 68 * s, 92 * s, 3 * s); drop(ctx, q, 5 * s, 8 * s, '#2a2050', .4, 3); solid(ctx, q, { fill: '#fffaea', light: [-.6, -.7], lit: '#ffffff', litW: 12 * s, shade: '#d9c5a8', shadeW: 16 * s, rim: '#fffef6', rimW: 1.6 * s }); for (let i = 0; i < 4; i++) line(ctx, [[-22 * s, (-28 + i * 14) * s], [(i === 3 ? 2 : 22) * s, (-28 + i * 14) * s]], '#7a80ae', 4 * s); solid(ctx, circ(14 * s, 28 * s, 11 * s), { fill: '#e2a23c', light: [-.5, -.8], lit: '#ffe39a', litW: 6 * s, shade: '#a2622c', shadeW: 6 * s }); ctx.restore(); }
// a soap bubble; u > 0 = it has burst
export function soap(ctx, x, y, r, t, u = 0) { if (u <= 0) { const sh = ell(x, y, r * (1 + .03 * Math.sin(t * 6)), r * (1 - .03 * Math.sin(t * 6))); fill(ctx, sh, rgba('#fff6ea', .3)); clipTo(ctx, sh, () => { speckR(ctx, x, y, r * .5, r * 1.02, '#fff0dc', .8, { soft: .5, grain: .4 }); }); wire(ctx, sh, '#fffaf0', Math.max(2, r * .05), .95); line(ctx, Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.08 + .32 * i / 8); return [x + Math.cos(a) * r * .74, y + Math.sin(a) * r * .74]; }), '#ffffff', r * .1); line(ctx, Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (.2 + .2 * i / 6); return [x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8]; }), '#f0c9e4', r * .07, { a: .8 }); } else if (u < 1) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .2, d = r * (1 + .62 * E.out(u)), l = r * .26 * (1 - u); line(ctx, [[x + Math.cos(a) * d, y + Math.sin(a) * d], [x + Math.cos(a) * (d + l), y + Math.sin(a) * (d + l)]], '#fffaf0', r * .07 * (1 - u) + 1); } } }

// ====================================================================================================================
// 3.40  dinner: one cone of light in a dark room
// ====================================================================================================================
Object.assign(K.WEAR, { d3clay: { m: { fill: '#a85f58', lit: '#f6b48e', shade: '#4e2548', dark: '#371a38', seam: '#48223f' }, hem: 21, leg: legs('#33346e', '#6d72b8', '#171840') } });
export const DN = { floor: 850, top: 582, x0: 600, x1: 1320, lamp: [960, 214, 1.18] };
const dinePlate = () => plate('s3dine', 2500, 1500, (x) => { x.translate(290, 210); const F = DN.floor; fill(x, rrect(-290, -210, 2500, F + 210), grad(x, 0, -100, 0, F, '#1f1c4e', [.6, '#35265c'], [1, '#4c2f5c'])); speck(x, 0, F, 0, 300, '#6d3d5a', .45, { soft: .5, grain: .5 });
  // the window: night, a moon, the roofs over there
  const [wx, wy, ww, wh] = [150, 128, 250, 330]; solid(x, rrect(wx - 16, wy - 16, ww + 32, wh + 32, 3), { fill: '#54407a', light: [.8, .5], lit: '#d79a7c', litW: 10, shade: '#2a2152', shadeW: 12 }); const W = rrect(wx, wy, ww, wh); fill(x, W, grad(x, 0, wy, 0, wy + wh, '#0d1240', [1, '#2f3a86'])); clipTo(x, W, () => { for (const [a, b, r] of [[40, 46, 2.4], [96, 24, 1.8], [150, 84, 2.2], [212, 40, 2.6], [70, 130, 1.8], [226, 134, 2]]) fill(x, circ(wx + a, wy + b, r), '#e8ecff'); solid(x, circ(wx + 176, wy + 74, 25), { fill: '#f3ead0', light: [-.6, -.6], lit: '#ffffff', litW: 14, shade: '#b9a8c8', shadeW: 16 }); fill(x, poly([[wx, wy + wh], [wx, wy + 246], [wx + 44, wy + 214], [wx + 92, wy + 250], [wx + 92, wy + 270], [wx + 130, wy + 270], [wx + 130, wy + 232], [wx + 176, wy + 204], [wx + 222, wy + 238], [wx + 260, wy + 238], [wx + 260, wy + wh]]), '#141a4c'); for (const [a, b] of [[24, 262], [152, 262], [198, 268]]) fill(x, rrect(wx + a, wy + b, 17, 21), '#e9b565'); }); fill(x, rrect(wx + ww / 2 - 4, wy, 8, wh), '#54407a'); fill(x, rrect(wx, wy + 156, ww, 8), '#54407a');
  // a shelf
  solid(x, rrect(1540, 372, 250, 15, 3), { fill: '#5b3b5e', light: [-.8, .5], lit: '#d79a7c', litW: 7, shade: '#2a1f48', shadeW: 8 }); for (const [a, w, h, c] of [[1560, 26, 92, '#594a8c'], [1590, 20, 78, '#7a4a64'], [1614, 30, 100, '#4a4686'], [1650, 22, 84, '#8a5a5c']]) solid(x, rrect(a, 372 - h, w, h, 2), { fill: c, light: [-1, .2], lit: '#e2a88c', litW: 8, shade: '#231c48', shadeW: 9 }); solid(x, blob([[1702, 372, 1], [1692, 330], [1716, 306], [1744, 330], [1734, 372, 1]], .9), { fill: '#6f4f86', light: [-1, .2], lit: '#e2a88c', litW: 12, shade: '#231c48', shadeW: 14 });
  fill(x, rrect(-290, F, 2500, 700), grad(x, 0, F, 0, 1120, '#3a2450', [1, '#170f30'])); line(x, [[-290, F], [2210, F]], '#7a4a68', 3, { a: .7 }); });
export function dine3(ctx, C, t, o = {}) {
  const z = C.z, p = (x, y) => C.p(x, y), F = DN.floor, T = DN.top, [ax, ay] = p(-290, -210), R = (x, y, w, h, r = 2) => rrect(C.X(x), C.Y(y), w * z, h * z, r * z); ctx.drawImage(dinePlate(), ax, ay, 2500 * z, 1500 * z);
  { const g = ctx.createRadialGradient(...p(960, F + 26), 0, ...p(960, F + 26), 620 * z); g.addColorStop(0, rgba('#e8a25c', .5)); g.addColorStop(1, rgba('#e8a25c', 0)); ctx.save(); const [cx, cy] = p(960, F + 26); ctx.translate(cx, cy); ctx.scale(1, .16); ctx.translate(-cx, -cy); fill(ctx, circ(cx, cy, 620 * z), g); ctx.restore(); }
  const L0 = [...p(DN.lamp[0], DN.lamp[1]), 'p'], wd = { fill: '#8a5247', light: [0, -1], lit: '#ffd08c', litW: 14 * z, shade: '#3a2148', shadeW: 14 * z }; K.lamp(ctx, ...p(DN.lamp[0], DN.lamp[1]), DN.lamp[2] * z, t, { coneW: 1060, coneH: 540, coneA: .92, m: { fill: '#7c3f54', lit: '#f2a47c', shade: '#34193f', rim: '#ffd9b0' }, cord: '#160f34' });
  K.chair(ctx, ...p(468, F - 184), 1.22 * z, { view: 'side', dir: 1, light: L0.slice(0, 2).map((v, i) => (i ? -1 : 1)), m: { fill: '#53376a', lit: '#e3a07e', shade: '#241a44', rim: '#ffd9b0' } }); K.chair(ctx, ...p(1452, F - 184), 1.22 * z, { view: 'side', dir: -1, light: [-1, -1], m: { fill: '#53376a', lit: '#e3a07e', shade: '#241a44', rim: '#ffd9b0' } });
  K.person(ctx, ...p(468, F), 660 * z, t, { pose: 'sit', wear: 'd3clay', hair: 'curly', skin: { fill: '#c98a68', lit: '#ffdcb0', shade: '#74425a' }, dir: 1, look: o.lookL ?? 0, light: [.8, -.5], rim: '#ffe0a8', rimA: 1, ph: 2.2, hand: o.handL }); K.du(ctx, ...p(1452, F), 660 * z, t, { pose: 'sit', dir: -1, look: o.lookR ?? 0, light: [-.8, -.5], rim: '#ffe9b8', rimA: 1, hand: o.handR });
  // the table in front of the knees
  for (const x of [DN.x0 + 46, DN.x1 - 74]) solid(ctx, poly([p(x, T + 20), p(x + 28, T + 20), p(x + 23, F), p(x + 6, F)]), { ...wd, light: [x < 960 ? 1 : -1, -.2], litW: 7 * z }); solid(ctx, R(DN.x0, T, DN.x1 - DN.x0, 22, 6), wd); line(ctx, [p(DN.x0 + 90, T + 2), p(DN.x1 - 90, T + 2)], '#fff0c4', 4 * z, { a: .9 });
  const pt = (x, w) => { solid(ctx, blob([p(x - w, T - 13), p(x - w * .5, T - 3), p(x, T - 1), p(x + w * .5, T - 3), p(x + w, T - 13)].concat([p(x, T - 8)]), .6), { fill: '#efe0e6', light: [0, -1], lit: '#ffffff', litW: 6 * z, shade: '#a886a8', shadeW: 6 * z }); }; pt(716, 62); pt(1204, 62);
  { const b = blob([[...p(872, T - 44), 1], [...p(880, T - 14)], [...p(910, T - 1), 1], [...p(1010, T - 1), 1], [...p(1040, T - 14)], [...p(1048, T - 44), 1]], .8); solid(ctx, b, { fill: '#7f6fb8', light: [0, -1], lit: '#efd6e8', litW: 12 * z, shade: '#33265e', shadeW: 18 * z }); fill(ctx, ell(C.X(960), C.Y(T - 44), 88 * z, 11 * z), '#ffd9a0'); for (const [i, k] of [[0, -34], [1, 6], [2, 40]]) line(ctx, Array.from({ length: 12 }, (_, j) => p(960 + k + 11 * Math.sin(j * .62 + t * 1.5 + i * 2), T - 56 - j * 8.5)), '#fff0d8', 7 * z, { a: .24 * (1 - i * .1) }); }
  for (const [x, u] of [[806, .5], [1118, .38]]) { solid(ctx, R(x - 15, T - 62, 30, 61, 4), { fill: '#a98fc0', light: [x < 960 ? 1 : -1, -.6], lit: '#fff3e2', litW: 9 * z, shade: '#4f3d7c', shadeW: 10 * z }); fill(ctx, R(x - 12, T - 61 * u, 24, 61 * u - 4, 3), rgba('#d58a62', .8)); }
}

// ====================================================================================================================
// the front door from inside, in any mapping.  P(x, y): local units, opening 306 × 550, (0, 0) = its top left corner; z = pixels per unit; op 0 … 1 (hinge left, swings into the room)
// o: { sky: [top, middle, low], sun: [x, y, r] | false, land: [far, near, path] | false, out(ctx, P), frame: false, leaf: colour set }
// ====================================================================================================================
export function frontDoor(ctx, P, z, op, o = {}) {
  const quad = (a, b, c, d) => poly([P(a, b), P(c, b), P(c, d), P(a, d)]), y0 = P(0, 0)[1], y1 = P(0, 550)[1], hole = quad(0, 0, 306, 550);
  if (o.frame !== false) solid(ctx, quad(-24, -24, 330, 550), { fill: '#f0e2ea', light: [-.4, -.8], lit: '#ffffff', litW: 10 * z, shade: '#a391c4', shadeW: 12 * z });
  if (op > .002) { const sk = o.sky || ['#a9cbf2', '#fbe6cf', '#ffd9a0']; fill(ctx, hole, grad(ctx, 0, y0, 0, y1, sk[0], [.45, sk[1]], [.75, sk[2]])); clipTo(ctx, hole, () => { if (o.sun !== false) { const [a, b, r] = o.sun || [196, 236, 58], q = P(a, b); glow(ctx, q[0], q[1], r * 4.4 * z, '#ffd9a0', .8); fill(ctx, circ(q[0], q[1], r * z), '#fffbe6'); } if (o.air) o.air(ctx, P); if (o.land !== false) { const [l1, l2, l3] = o.land || ['#d0a08c', '#a3a268', '#f3d9a8'], hd = (pts, c) => fill(ctx, poly([...curveOpen(pts.map(([a, b]) => P(a, b)), 7), P(420, 700), P(-80, 700)]), c); hd([[-60, 330], [60, 300], [170, 336], [330, 300]], l1); hd([[-60, 420], [90, 392], [220, 414], [330, 392]], l2); fill(ctx, poly([P(118, 550), P(156, 404), P(182, 404), P(250, 550)]), l3); } if (o.out) o.out(ctx, P); }); }
  const a = clamp(op) * 1.32, w1 = Math.cos(a), k = Math.sin(a) * .16, x1 = 306 * w1, leaf = [P(0, 0), P(x1, -550 * k * .55), P(x1, 550 + 550 * k * .28), P(0, 550)], M = K.persp(leaf), R = (u0, v0, u1, v1) => poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); if (o.leaf === false) return;
  if (op > .003) fill(ctx, poly([leaf[1], [leaf[1][0] + 9 * z * Math.sin(a), leaf[1][1] + 3 * z], [leaf[2][0] + 9 * z * Math.sin(a), leaf[2][1] - 3 * z], leaf[2]]), '#fff3d2'); const lf = poly(leaf); fill(ctx, lf, mixc('#6b76bd', '#58609f', op));
  clipTo(ctx, lf, () => { speck(ctx, leaf[1][0], 0, leaf[0][0], 0, '#3d4488', .6, { soft: .5, grain: .5 }); for (const [u0, v0, u1, v1] of [[.14, .07, .86, .42], [.14, .5, .86, .92]]) { fill(ctx, R(u0, v0, u1, v1), rgba('#4a5298', .8)); line(ctx, [M(u0, v1), M(u1, v1), M(u1, v0)], '#a9b2ea', 2.4 * z, { a: .8 }); line(ctx, [M(u0, v1), M(u0, v0), M(u1, v0)], '#363d80', 2.4 * z, { a: .8 }); } const kb = M(.9, .47); fill(ctx, circ(kb[0], kb[1], 11 * z), '#e6b86a'); fill(ctx, circ(kb[0] - 3 * z, kb[1] - 3 * z, 4 * z), '#fff3cf'); });
}

// ====================================================================================================================
// 3.41 / 3.42  your page as a pop-up.  Table units: X = page x − 976, Y = 839 − page y (the base line of row nine is Y = 0), Z up.  Everything that stands on the line is flat card: from above it is only a line
// ====================================================================================================================
const PK = 2.3, POPS = {}, popItem = (key, w, h, paint) => { const W = (w + 16) * PK, H = (h + 12) * PK, it = { w: w + 16, h: h + 12, im: () => plate('s3pop|' + key, W, H, (x) => { x.scale(PK, PK); x.translate(w / 2 + 8, h + 10); paint(x); }), sh: () => plate('s3popS|' + key, W, H, (x) => { x.drawImage(it.im(), 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#5a3550'; x.fillRect(0, 0, W, H); }) }; POPS[key] = it; return it; };
const cutOut = (x, shapes, st) => { for (const q of shapes) wire(x, q, '#fff9ea', 7); shapes.forEach((q, i) => solid(x, q, Array.isArray(st) ? st[i] : st)); }, CS = (f, l, s, a = 7) => ({ fill: f, light: [-.8, -.6], lit: l, litW: a, shade: s, shadeW: a * 1.5 });
const wins = (x, list, col, seed, k = 1) => { const r = prng(seed); for (const [a, w, h] of list) for (let j = 12; j < h - 14; j += 13 * k) for (let i = a - w / 2 + 6; i < a + w / 2 - 7; i += 10 * k) if (r() < .72) { fill(x, rrect(i, -h + j, 5 * k, 7 * k, .6), rgba(col, .35 + .6 * r())); } };
const TW = [[-196, 40, 142], [-150, 48, 196], [-98, 50, 160], [-46, 40, 236], [6, 54, 178], [60, 42, 218], [112, 52, 166], [160, 40, 202], [200, 38, 136]], TM = [[-186, 60, 104], [-122, 56, 138], [-66, 48, 96], [-8, 60, 150], [54, 54, 112], [112, 58, 142], [178, 72, 92]];
popItem('back', 440, 240, (x) => { cutOut(x, TW.map(([a, w, h], i) => (i === 3 ? poly([[a - w / 2, 0], [a - w / 2, -h + 34], [a, -h], [a + w / 2, -h + 34], [a + w / 2, 0]]) : i === 5 ? poly([[a - w / 2, 0], [a - w / 2, -h + 22], [a + w / 2, -h], [a + w / 2, 0]]) : rrect(a - w / 2, -h, w, h, 1))), CS('#b9b2e6', '#f6efff', '#8d86c8')); wins(x, TW.map(([a, w, h], i) => [a, w, h - (i === 3 ? 34 : i === 5 ? 24 : 0)]), '#fff6d0', 5); });
popItem('mid', 440, 156, (x) => { cutOut(x, TM.map(([a, w, h]) => rrect(a - w / 2, -h, w, h, 1)), TM.map((_, i) => (i % 3 === 1 ? CS('#e59a80', '#ffd9b8', '#b0607a') : CS('#7d86cf', '#ced6ff', '#4c55a2')))); wins(x, TM, '#fff0b8', 11, 1.15); });
popItem('front', 424, 66, (x) => { const H = [[-186, 52, 40], [-134, 46, 52], [-78, 50, 36], [84, 48, 50], [136, 50, 38], [188, 44, 48]]; cutOut(x, H.map(([a, w, h]) => poly([[a - w / 2, 0], [a - w / 2, -h + 16], [a, -h - 4], [a + w / 2, -h + 16], [a + w / 2, 0]])), H.map((_, i) => [CS('#f6e3c4', '#ffffff', '#cfa891', 5), CS('#5f68b8', '#bcc6fb', '#363e88', 5), CS('#dd8a72', '#ffd0b0', '#9d5468', 5)][i % 3])); for (const [a, , h] of H) { fill(x, rrect(a - 5, -17, 10, 17, 1), '#3a4186'); fill(x, rrect(a - 4, -h + 18, 8, 9, 1), '#fff0b8'); }
  const br = blob([[-52, 0, 1, 1], [-52, -22, 1, 1], [0, -40], [52, -22, 1, 1], [52, 0, 1, 1], [34, 0, 1, 1], [0, -22], [-34, 0, 1, 1]], .9); cutOut(x, [br], CS('#a9a2d8', '#f2ecff', '#6f68b4', 5)); });
popItem('desk', 132, 96, (x) => { const wd = CS('#c98a5c', '#ffdcae', '#8a5148', 5), ch = CS('#6f60b4', '#cfc6f8', '#3c3280', 6); cutOut(x, [rrect(-6, -50, 68, 7, 2), poly([[-2, -44], [5, -44], [2, 0], [-3, 0]]), poly([[52, -44], [58, -44], [59, 0], [54, 0]])], wd); cutOut(x, [rrect(16, -78, 38, 25, 3), rrect(32, -54, 6, 6, 1)], CS('#4c559f', '#aeb9f4', '#2b3272', 4)); fill(x, rrect(19, -75, 32, 19, 2), '#fff0c0'); cutOut(x, [blob([[-46, -34], [-50, -72], [-38, -82], [-28, -72], [-30, -34]], .9), rrect(-46, -38, 40, 9, 4), rrect(-29, -30, 5, 20, 1), poly([[-46, 0], [-27, -13], [-8, 0], [-14, 0], [-27, -7], [-40, 0]])], ch); });
popItem('table', 214, 100, (x) => { const wd = CS('#b8744e', '#ffd2a0', '#74404a', 6), ch = CS('#7a62a8', '#d9c8f6', '#43326e', 6); cutOut(x, [[-1], [1]].flatMap(([k]) => [rrect(k * 92 - 4, -92, 8, 92, 3), rrect(k > 0 ? 58 : -96, -44, 38, 8, 3), rrect(k * 60 - 3, -38, 6, 38, 2)]), ch); cutOut(x, [rrect(-66, -60, 132, 9, 3), poly([[-54, -52], [-46, -52], [-48, 0], [-53, 0]]), poly([[46, -52], [54, -52], [53, 0], [48, 0]])], wd); cutOut(x, [blob([[-22, -76, 1, 1], [-16, -62], [0, -60], [16, -62], [22, -76, 1, 1]], .9)], CS('#f3e6ee', '#ffffff', '#b79ac0', 4)); for (const k of [-44, 44]) fill(x, rrect(k - 10, -64, 20, 4, 2), '#fff9ea'); for (const k of [-7, 3]) line(x, Array.from({ length: 6 }, (_, j) => [k + 3 * Math.sin(j * 1.2), -80 - j * 3.6]), '#fff9ea', 3); });
popItem('tree', 196, 232, (x) => { cutOut(x, [poly([[-34, 0], [-28, -120], [-14, -120], [-10, 0]]), poly([[-24, -130], [66, -158], [68, -150], [-22, -118]])], CS('#8f5a48', '#e9b48a', '#57324a', 6)); cutOut(x, [blob([[-92, -136], [-84, -190], [-40, -222], [10, -214], [40, -180], [34, -136], [-10, -116], [-60, -114]], .9)], CS('#8fa866', '#e6efb0', '#4f6a4c', 20)); for (const k of [38, 62]) line(x, [[k, -150], [k, -40]], '#6a4452', 2.4); cutOut(x, [rrect(32, -42, 36, 6, 2)], CS('#c98a5c', '#ffdcae', '#8a5148', 3)); });
popItem('cradle', 116, 104, (x) => { cutOut(x, [blob([[-46, -52, 1, 1], [-38, -16], [0, -8], [38, -16], [46, -52, 1, 1]], .9), blob([[-44, -6, 1, 1], [0, 4], [44, -6, 1, 1], [42, -12, 1, 1], [0, -4], [-42, -12, 1, 1]], .9)], CS('#e6a07c', '#ffe0c0', '#a8606c', 8)); cutOut(x, [blob([[-40, -54, 1, 1], [-24, -66], [6, -64], [38, -54, 1, 1]], .9)], CS('#f6ecf2', '#ffffff', '#bda4cc', 6)); line(x, [[-40, -48], [-44, -96], [-12, -98]], '#6a4452', 3); for (const [a, b, c] of [[-26, -84, '#7d86cf'], [-12, -78, '#e2a23c'], [-38, -80, '#cf7f7c']]) { line(x, [[a, -97], [a, b]], '#6a4452', 1.4); fill(x, circ(a, b, 4.6), c); } });
popItem('sea', 290, 128, (x) => { const wv = (y, n, d) => { const p = [[-142, 0, 1, 1], [-142, y, 1, 1]]; for (let i = 0; i <= n; i++) p.push([-142 + 284 * (i + .5) / (n + 1), y + (i % 2 ? d : -d)]); p.push([142, y, 1, 1], [142, 0, 1, 1]); return blob(p, .9); }; cutOut(x, [poly([[-26, -52], [-26, -122], [34, -52]]), poly([[-32, -52], [-32, -104], [-62, -52]])], [CS('#fff3dc', '#ffffff', '#d8b79c', 6), CS('#e59a80', '#ffd9b8', '#b0607a', 6)]); cutOut(x, [poly([[-70, -48], [46, -48], [28, -26], [-54, -26]])], CS('#8a5148', '#e8ad84', '#57324a', 6)); cutOut(x, [wv(-34, 6, 5)], CS('#7f97d8', '#dbe6ff', '#5568b4', 10)); fill(x, wv(-18, 8, 4), '#6a80cc'); });
popItem('bike', 112, 70, (x) => { for (const k of [-32, 32]) { wire(x, circ(k, -22, 20), '#fff9ea', 9); wire(x, circ(k, -22, 20), '#4a4a94', 4); for (let i = 0; i < 4; i++) line(x, [[k + 19 * Math.cos(i * .785), -22 + 19 * Math.sin(i * .785)], [k - 19 * Math.cos(i * .785), -22 - 19 * Math.sin(i * .785)]], '#8d90cc', 1); } const F = [[-32, -22], [-14, -52], [20, -52], [2, -22], [-32, -22]]; for (const [c, w] of [['#fff9ea', 9], ['#cf6f62', 4.5]]) { line(x, F, c, w); line(x, [[2, -22], [-16, -58]], c, w); line(x, [[32, -22], [18, -62], [8, -64]], c, w); line(x, [[-24, -60], [-8, -60]], c, w + 1); } });
popItem('case', 56, 56, (x) => { cutOut(x, [rrect(-24, -40, 48, 38, 5)], CS('#a8604f', '#f3b48e', '#6a3548', 7)); wire(x, rrect(-9, -51, 18, 13, 4), '#6a3548', 3.4); for (const k of [-14, 14]) fill(x, rrect(k - 2.4, -40, 4.8, 38), '#7a4052'); });
export const POP = POPS;
const PX0 = 976, PY0 = 839, PP = 2.3, popPage = () => plate('s3pop|page', PG.w * PP, PG.h * PP, (x) => { const C = cam([PG.x - PG.w / 2 + 960 / PP, PG.y - PG.h / 2 + 540 / PP, PP]); myPage(x, C, { H: PG.h * PP, ninth: false, extra: 1, extraT: 1, on: () => { const y = C.Y(RY(8)), b = BS * PP; fill(x, rrect(C.X(BX) - b / 2, y - b / 2, b, b, 2), '#fbc65a'); glow(x, C.X(BX), y, b * 1.6, '#e08a2a', .35); tickbox(x, C.X(BX), y, b, 1, { seed: 23, w: b * .088, lean: .035 }); hw(x, 'DECIDE WHAT MATTERS', C.X(TX), y + CAP * PP * .5, CAP * PP, 1, { w: .125 }); } }); });
// sky, table, page
export function popStage(ctx, C, t, o = {}) {
  const far = 1250, top = C.sp > .985 ? -200 : Math.max(-200, C.p(0, far)[1]); if (top > -10) { fill(ctx, rrect(-1920, -1080, 5760, 3240), grad(ctx, 0, top - 560, 0, top, '#7fa6e6', [.45, '#c9c4e6'], [.8, '#ffd9bd'], [1, '#ffe3b0'])); const sx = 330 - C.v.yaw * 22, sy = top - 96; glow(ctx, sx, sy, 620, '#ffcf8e', .75, { hard: .2 }); fill(ctx, circ(sx, sy, 66), '#fffbe8'); for (const [a, b, s, v] of [[1500, -330, 1.25, 5], [820, -432, .8, 3], [250, -300, .72, 4], [1180, -190, .6, 6]]) { const x = a + v * (t - 500) - C.v.yaw * 14, y = top + b, c = blob([[x - 170 * s, y + 26 * s, 1, 1], [x - 176 * s, y - 12 * s], [x - 108 * s, y - 44 * s], [x - 34 * s, y - 86 * s], [x + 52 * s, y - 62 * s], [x + 112 * s, y - 34 * s], [x + 180 * s, y - 14 * s], [x + 176 * s, y + 26 * s, 1, 1]], .9); solid(ctx, c, { fill: '#f7ecf4', light: [-.7, -.6], lit: '#ffffff', litW: 46 * s, shade: '#cfb9dc', shadeW: 54 * s }); } }
  ctx.save(); ctx.beginPath(); ctx.rect(-1920, top, 5760, 3240); ctx.clip(); planks3(ctx, C); ctx.restore(); if (top > -10) { fill(ctx, rrect(-1920, top, 5760, 5), '#ffe6b8'); }
  // the page
  const q = (y) => [C.p(-316, y), C.p(284, y)], TT = q(719), BB = q(-81), L4 = [TT[0], TT[1], BB[1], BB[0]], dx = 10 * C.p(0, 0)[2], sh = poly([[TT[0][0], TT[0][1]], [TT[1][0] + dx, TT[1][1] + dx * C.sp], [BB[1][0] + dx * 1.3, BB[1][1] + dx * (.35 + .65 * C.sp)], [BB[0][0] + dx * .6, BB[0][1] + dx * (.35 + .65 * C.sp)]]); fill(ctx, sh, rgba('#4a2434', .5)); strips(ctx, popPage(), L4, (v) => { const [a, b] = q(lerp(719, -81, v)); return { a, b, sh: 0 }; }, { col: '#f6e9c8' });
}
const aff = (ctx, pt, W, H, v0, fn) => { const a = pt(-W / 2, H + v0), b = pt(W / 2, H + v0), c = pt(-W / 2, v0), d = pt(W / 2, v0), ux = (b[0] - a[0] + d[0] - c[0]) / 2 / W, uy = (b[1] - a[1] + d[1] - c[1]) / 2 / W, vx = (c[0] - a[0] + d[0] - b[0]) / 2 / H, vy = (c[1] - a[1] + d[1] - b[1]) / 2 / H, mx = (a[0] + b[0] + c[0] + d[0]) / 4, my = (a[1] + b[1] + c[1] + d[1]) / 4; ctx.save(); ctx.transform(ux, uy, vx, vy, mx - ux * W / 2 - vx * H / 2, my - uy * W / 2 - vy * H / 2); fn(); ctx.restore(); };
// list: [{ k: key, X, Y, a: 0 (flat, falls away from us) … 1 (upright), s, draw(ctx, P, z)? }]
export function pops3(ctx, C, list, o = {}) {
  const L1 = list.filter((q) => (q.s ?? 1) > .02).sort((a, b) => b.Y - a.Y), S = [.4, -.58];
  for (const q of L1) { const it = POPS[q.k]; if (!it) continue; const s = q.s ?? 1, a = q.a * Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a); ctx.save(); ctx.globalAlpha *= (o.sh ?? .34) * clamp(sa * 2); aff(ctx, (x, v) => C.p(q.X + (x + v * sa * S[0]) * s, q.Y + (v * ca + v * sa * S[1]) * s, 0), it.w, it.h, -2, () => ctx.drawImage(it.sh(), 0, 0, it.w, it.h)); ctx.restore(); }
  for (const q of L1) { const s = q.s ?? 1, a = q.a * Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), it = POPS[q.k]; if (q.draw) { q.draw(ctx, (x, y) => C.p(q.X + x * s, q.Y, y * s), C.p(q.X, q.Y, 0)[2] * s); continue; } aff(ctx, (x, v) => C.p(q.X + x * s, q.Y + v * ca * s, v * sa * s), it.w, it.h, -2, () => ctx.drawImage(it.im(), 0, 0, it.w, it.h)); }
}

// ====================================================================================================================
// 3.43  the kitchen in the morning sun, a phone leaning on the jam jar, an answer in five tidy rows
// ====================================================================================================================
const kitchPlate = () => plate('s3kitch', 2500, 1500, (x) => { x.translate(290, 210); fill(x, rrect(-290, -210, 2500, 1500), grad(x, -200, -200, 1900, 900, '#fbe6c4', [.5, '#f4c9a2'], [1, '#dc9c8c'])); speck(x, 1920, 0, 900, 500, '#b9707c', .55, { soft: .5, grain: .5 });
  // the window lies on the wall as light, a plant in it
  const W = [[250, -40], [980, 40], [860, 700], [130, 620]], M = K.persp(W); for (const [a, b, c, d] of [[0, 0, .47, .46], [.53, 0, 1, .46], [0, .54, .47, 1], [.53, .54, 1, 1]]) { const q = poly([M(a, b), M(c, b), M(c, d), M(a, d)]); fill(x, q, '#fff3cc'); }
  // table
  const T = 800; fill(x, rrect(-290, T, 2500, 700), grad(x, 0, T, 0, 1100, '#d79a68', [.4, '#b97650'], [1, '#7a4644'])); fill(x, rrect(-290, T, 2500, 8), '#ffe3b4'); speck(x, 0, 1100, 0, T, '#5e3140', .5, { soft: .5, grain: .5 });
  const sh = (a, b) => fill(x, poly([[a, T + 6], [b, T + 6], [b + 190, T + 62], [a + 210, T + 62]]), rgba('#7a4040', .4)); sh(318, 628); sh(640, 748); sh(1668, 1868);
  // jam jar with a spoon, a bowl with oranges
  line(x, [[706, 660], [752, 560]], '#8a7aa8', 9); line(x, [[704, 658], [749, 560]], '#f6eefc', 3); solid(x, rrect(640, 664, 108, 136, 16), { fill: '#d8675e', light: [-.7, -.4], lit: '#ffb39a', litW: 26, shade: '#8a3350', shadeW: 34 }); fill(x, rrect(640, 664, 108, 26, 10), '#f3dcd6'); fill(x, rrect(652, 716, 84, 52, 4), '#fff6e2'); line(x, [[664, 734], [724, 734]], '#b98a7a', 5); line(x, [[664, 750], [706, 750]], '#b98a7a', 5);
  for (const [a, b, r] of [[1716, 706, 40], [1788, 700, 42], [1752, 676, 40], [1836, 712, 36]]) solid(x, circ(a, b, r), { fill: '#ec9a3c', light: [-.7, -.6], lit: '#ffdf96', litW: 22, shade: '#b25a34', shadeW: 26 }); solid(x, blob([[1664, 716, 1, 1], [1680, 772], [1722, 800, 1, 1], [1822, 800, 1, 1], [1864, 772], [1880, 716, 1, 1]], .8), { fill: '#7d86cf', light: [-.8, -.4], lit: '#dfe5ff', litW: 34, shade: '#454d9c', shadeW: 40 }); });
export function kitchen43(ctx, C, t) { const z = C.z, [a, b] = C.p(-290, -210); ctx.drawImage(kitchPlate(), a, b, 2500 * z, 1500 * z); }
// the five small pictures of the answer: when, how, who, where to, what it weighs
export const ICON5 = [
  (c, s) => { wire(c, circ(0, 0, 25 * s), '#eafcff', 6 * s); line(c, [[0, 0], [0, -15 * s]], '#eafcff', 5 * s); line(c, [[0, 0], [-10 * s, 5 * s]], '#eafcff', 5 * s); },
  (c, s) => { wire(c, circ(-11 * s, -9 * s, 13 * s), '#eafcff', 6 * s); line(c, [[-1 * s, 1 * s], [22 * s, 22 * s]], '#eafcff', 6 * s); line(c, [[13 * s, 14 * s], [20 * s, 6 * s]], '#eafcff', 6 * s); },
  (c, s) => { fill(c, circ(-1 * s, -14 * s, 11 * s), '#eafcff'); fill(c, blob([[8 * s, -20 * s], [22 * s, -13 * s], [19 * s, 0], [11 * s, -9 * s]], .9), '#eafcff'); fill(c, blob([[-20 * s, 25 * s, 1, 1], [-16 * s, 6 * s], [-1 * s, 1 * s], [14 * s, 6 * s], [18 * s, 25 * s, 1, 1]], .9), '#eafcff'); },
  (c, s) => { wire(c, rrect(-17 * s, -26 * s, 34 * s, 52 * s, 3 * s), '#eafcff', 6 * s); fill(c, circ(8 * s, 2 * s, 4 * s), '#eafcff'); },
  (c, s) => { line(c, [[0, -24 * s], [0, 22 * s]], '#eafcff', 5 * s); line(c, [[-13 * s, 23 * s], [13 * s, 23 * s]], '#eafcff', 6 * s); line(c, [[-23 * s, -17 * s], [23 * s, -17 * s]], '#eafcff', 5 * s); for (const k of [-1, 1]) { fill(c, poly([[(k * 23 - 11) * s, -1 * s], [(k * 23 + 11) * s, -1 * s], [(k * 23 + 6) * s, 8 * s], [(k * 23 - 6) * s, 8 * s]]), '#eafcff'); line(c, [[(k * 23 - 9) * s, -1 * s], [k * 23 * s, -16 * s], [(k * 23 + 9) * s, -1 * s]], '#eafcff', 2.6 * s); } }];
export const ANS = { x: 1186, y: 424, w: 960, h: 612, ix: 826, tx: 886, dy: 104, len: [628, 560, 650, 520, 610], sub: [420, 500, 330, 440, 380] };
// v = seconds since the bubble began to open
export function answer43(ctx, C, t, v) {
  const z = C.z, u = E.back(clamp(v / .42), 1.1), A = ANS; if (v <= 0) return; const [ox, oy] = C.p(640, 560), [cx, cy] = C.p(A.x, A.y), k = Math.max(.02, u); softBub(ctx, lerp(ox, cx, u), lerp(oy, cy, u), A.w * z * k, A.h * z * k, 92 * z * k, -1, K.BUB.cyan, { shadow: '#7a4a5a' });
  for (let i = 0; i < 5; i++) { const w = v - .3 - i * .19, a = clamp(w / .12); if (a <= 0) continue; const y = A.y + (i - 2) * A.dy, b = E.out(clamp(w / .34)), p = C.p(A.ix, y), q = C.p(A.tx, y - 13), s = z * lerp(.6, 1, E.back(clamp(w / .26), 1.6)); ctx.save(); ctx.globalAlpha *= a; ctx.translate(p[0], p[1]); ICON5[i](ctx, s); ctx.restore(); fill(ctx, rrect(q[0], q[1] - 9 * z, A.len[i] * z * b, 18 * z, 9 * z), '#eafcff'); const b2 = E.out(clamp((w - .12) / .34)); if (b2 > 0) fill(ctx, rrect(q[0], q[1] + 22 * z, A.sub[i] * z * b2, 12 * z, 6 * z), rgba('#c3f2ff', .72)); }
}

// ====================================================================================================================
// 3.44 – 3.47  a wall, a door, what lies behind it
// ====================================================================================================================
export const WD = { s: 1.12, x: 960 - 153 * 1.12, y: 810 - 550 * 1.12, floor: 810 };   // the one door of 3.44 / 3.45
export const YH = 424;   // height of you in the open door (opening = 550)
export const youBack = () => plate('s3youback', 460, 1120, (x) => K.du(x, 230, 1096, 1000, 0, { pose: 'back', light: [.3, -.9], rim: '#fff3cf', rimA: 1 }));   // 1000 high, feet at (230, 1096)
// the slit of light under a closed door
export const slit = (ctx, P, z, a) => { if (a <= 0) return; const p = P(0, 550), w = 306 * z; ctx.save(); ctx.globalAlpha *= a; fill(ctx, rrect(p[0], p[1] - 7 * z, w, 7 * z), '#fff3c8'); glow(ctx, p[0] + w / 2, p[1] - 3 * z, 230 * z, '#ffc46a', .75, { sy: .22 }); ctx.restore(); };
const dayWall = () => plate('s3wall44', 2500, 1500, (x) => { x.translate(290, 210); const F = WD.floor; fill(x, rrect(-290, -210, 2500, 1500), grad(x, 0, -160, 0, F, '#a3a7e2', [.5, '#cdb8da'], [1, '#f2cbbb'])); speck(x, 1920, 0, 1000, 500, '#7f84cc', .5, { soft: .5, grain: .5 });
  const W = [[96, 60], [560, 118], [470, 640], [6, 582]], M = K.persp(W); for (const [a, b, c, d] of [[0, 0, .46, .47], [.54, 0, 1, .47], [0, .53, .46, 1], [.54, .53, 1, 1]]) fill(x, poly([M(a, b), M(c, b), M(c, d), M(a, d)]), '#ffeecb');
  fill(x, rrect(-290, F - 34, 2500, 34), grad(x, 0, F - 34, 0, F, '#fdf3f2', '#d3bfd8')); line(x, [[-290, F - 34], [2210, F - 34]], '#ffffff', 2, { a: .8 }); fill(x, rrect(-290, F, 2500, 700), grad(x, 0, F, 0, 1120, '#d39a72', [.5, '#a86c58'], [1, '#6a3f4a'])); fill(x, rrect(-290, F, 2500, 5), '#ffe3b8'); speck(x, 0, 1100, 0, F, '#5a2f42', .45, { soft: .5, grain: .5 }); });
export function wall44(ctx, C, t, o = {}) {
  const z = C.z, [a, b] = C.p(-290, -210); ctx.drawImage(dayWall(), a, b, 2500 * z, 1500 * z); if (o.wide) { const im = dayWall(); fill(ctx, rrect(a - 3000, b - 2000, 9000, 2002), '#a3a7e2'); fill(ctx, rrect(a - 3000, b + 1500 * z - 2, 9000, 2000), '#6a3f4a'); ctx.drawImage(im, 1, 0, 2, 1500, a - 3000, b, 3001, 1500 * z); ctx.drawImage(im, 2496, 0, 2, 1500, a + 2500 * z - 1, b, 3000, 1500 * z); } const P = (x, y) => C.p(WD.x + x * WD.s, WD.y + y * WD.s); frontDoor(ctx, P, z * WD.s, 0); slit(ctx, P, z * WD.s, o.slit ?? 1); return P;
}
// every day has its door. Cell (0, 0) is this morning. o: { open(i, j) 0 … 1, ring(i, j) 0 … 1, glow(i, j) 0 … 1, you: 0 … 1, wall: false }
export const DAYS = { x: 960, y: 486, dx: 252, dy: 352, s: .47 };
const SKIES = [{}, { sky: ['#8a92d8', '#f3b7b0', '#ffd2a0'], sun: [90, 318, 40], land: ['#b98aa4', '#8a7aa0', '#e6b9a4'] }, { sky: ['#7584ba', '#a3aed2', '#c6c6dc'], sun: false, land: ['#8f98bc', '#7f8f8c', '#b9bccb'], w: 'rain' }, { sky: ['#aebbe6', '#dfe3f6', '#f6f1f7'], sun: false, land: ['#d9ddf0', '#fbf8ff', '#e4e0f2'], w: 'snow' }, { sky: ['#6a9ae4', '#b1d0f4', '#e7eedd'], sun: [226, 96, 34], land: ['#9db7a4', '#7fa062', '#efdcb0'] }, { sky: ['#d9977c', '#f6c79c', '#ffe3b6'], sun: [150, 262, 72], land: ['#c98a5c', '#b4633f', '#f0c890'] }, { sky: ['#2f3678', '#6f62a6', '#e3a5a2'], sun: false, land: ['#5a5490', '#3d3f78', '#a48aae'], w: 'stars' }, { sky: ['#c6c3de', '#e6dae4', '#f2e2da'], sun: [170, 210, 44], land: ['#cfc6da', '#bdbccb', '#e9dfe0'] }, { sky: ['#93b8ee', '#dcd9f0', '#ffe2ce'], sun: false, land: ['#a9b8a0', '#8fae6a', '#f2dfb4'], w: 'cloud' }];
export const dayOf = (i, j) => (i === 0 && j === 0 ? 0 : 1 + ((i * 3 + j * 5 + 80) % 8));
const air = (k, seed, t, z) => (ctx, P) => { const r = prng(seed); if (k === 'rain') for (let i = 0; i < 16; i++) { const a = r() * 340 - 10, v = (r() * 620 + t * 900) % 620 - 40, p = P(a, v), q = P(a - 9, v + 52); line(ctx, [p, q], '#eef2ff', 4 * z, { a: .75 }); } if (k === 'snow') for (let i = 0; i < 16; i++) { const p = P(r() * 306 + 10 * Math.sin(t * 1.4 + i), (r() * 600 + t * 90) % 600 - 20); fill(ctx, circ(p[0], p[1], 8 * z), '#ffffff'); } if (k === 'stars') for (let i = 0; i < 9; i++) { const p = P(r() * 290 + 8, r() * 200 + 8); fill(ctx, circ(p[0], p[1], 5 * z), '#fff7dc'); } if (k === 'cloud') { for (const [a, b, s] of [[90, 120, 1], [240, 210, .8]]) { const q = (x, y) => P(a + 8 * Math.sin(t * .4) + x * s, b + y * s); fill(ctx, blob([[...q(-90, 24), 1, 1], q(-70, -16), q(-10, -46), q(50, -20), [...q(90, 24), 1, 1]], .9), '#ffffff'); } } };
export function mornings(ctx, C, t, o = {}) {
  const D = DAYS, z = C.z; if (o.wall !== false) { fill(ctx, rrect(-1920, -1080, 5760, 3240), grad(ctx, 0, 0, 0, 1080, '#b1b0e4', [.55, '#d3bcd8'], [1, '#eac3bd'])); speckR(ctx, 960, 500, 1500, 700, '#7f7cc4', .5, { soft: .6, grain: .4 }); }
  for (let j = -3; j <= 3; j++) { const fy = C.Y(D.y + j * D.dy + 275 * D.s); if (fy < -40 || fy > 1080 + D.dy * z) continue; fill(ctx, rrect(-1920, fy, 5760, 7 * z), '#fff0d4'); fill(ctx, rrect(-1920, fy + 7 * z, 5760, 5 * z), rgba('#8f7ab4', .5));
    for (let i = -6; i <= 6; i++) { const X = D.x + i * D.dx, Y = D.y + j * D.dy, [sx, sy] = C.p(X, Y); if (sx < -200 * z || sx > 1920 + 200 * z || sy < -260 * z || (o.only && !o.only(i, j))) continue; const op = o.open ? o.open(i, j) : 0, q = z * D.s, P = (x, y) => [sx + (x - 153) * q, sy + (y - 275) * q], k = SKIES[dayOf(i, j)];
      frontDoor(ctx, P, q, op, { ...k, air: k.w ? air(k.w, i * 7 + j * 31 + 300, t, q) : null, out: (o.you ?? 1) <= 0 ? null : (c, pp) => { const f = pp(166, 542), h = YH * q / 1000; c.drawImage(youBack(), f[0] - 230 * h, f[1] - 1096 * h, 460 * h, 1120 * h); } }); if (op < .3) slit(ctx, P, q, .8 * (1 - op / .3) * (o.slit ? o.slit(i, j) : 1));
      const rg = o.ring ? o.ring(i, j) : 1; if (rg > 0) { const c = P(420, 104), gl = o.glow ? o.glow(i, j) : 0, r = 60 * q * E.back(clamp(rg), 1.5) * (1 + .13 * gl); if (gl > .02) glow(ctx, c[0], c[1], r * 2.6, '#ffc25a', .7 * gl); ctx.save(); ctx.globalAlpha *= clamp(rg * 3); fill(ctx, circ(c[0] + 5 * q, c[1] + 8 * q, r * 1.02), rgba('#5a4a8c', .3)); fill(ctx, circ(c[0], c[1], r), gl > .02 ? mixc('#fff8e6', '#ffd886', gl) : '#fff8e6'); wire(ctx, circ(c[0], c[1], r * .8), '#2a3270', 7 * q); ctx.restore(); } } }
}
// the last picture: from inside, you on the threshold
export const THR = { s: 1.43, x: 960 - 153 * 1.43, y: 822 - 550 * 1.43, floor: 822 };
const threshPlate = () => plate('s3thresh', 2500, 1500, (x) => { x.translate(290, 210); const F = THR.floor; fill(x, rrect(-290, -210, 2500, 1500), grad(x, 0, -200, 0, F, '#b4b1e2', [.5, '#cfbbda'], [1, '#e8c3bf'])); fill(x, rrect(-290, F - 40, 2500, 40), grad(x, 0, F - 40, 0, F, '#fdf3f2', '#d3bfd8')); fill(x, rrect(-290, F, 2500, 800), grad(x, 0, F, 0, 1140, '#c48c70', [.5, '#9a6458'], [1, '#5c3844'])); fill(x, rrect(-290, F, 2500, 5), '#ffe3b8'); });
const threshDark = () => plate('s3threshD', 2500, 1500, (x) => { x.translate(290, 210); fill(x, rrect(-290, -210, 2500, 1500), rgba('#352a6e', .5)); for (const [a, b] of [[-290, 640], [2210, 1280]]) speck(x, a, 500, b, 500, '#1f1a52', .85, { soft: .5, grain: .5 }); speck(x, 0, -210, 0, 330, '#1f1a52', .5, { soft: .5, grain: .5 }); speck(x, 0, 1290, 0, 800, '#1f1a3e', .6, { soft: .5, grain: .5 }); });
export function thresh47(ctx, C, t, o = {}) {
  const z = C.z, [a, b] = C.p(-290, -210), s = THR.s, q = z * s; ctx.drawImage(threshPlate(), a, b, 2500 * z, 1500 * z); if ((o.dark ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= o.dark ?? 1; ctx.drawImage(threshDark(), a, b, 2500 * z, 1500 * z); ctx.restore(); } const P = (x, y) => C.p(THR.x + x * s, THR.y + y * s), F = THR.floor, li = o.light ?? 1;
  // light on the floor, towards us, and on the wall round the frame
  { const c = P(153, 300); glow(ctx, c[0], c[1], 760 * z, '#ffc07a', .42 * li * (o.dark ?? 1), { sy: 1 }); const fan = poly([C.p(THR.x + 76 * s, F), C.p(THR.x + 306 * s, F), C.p(THR.x + 306 * s + 560, F + 330), C.p(THR.x - 330, F + 330)]); ctx.save(); ctx.globalAlpha *= li * (.35 + .65 * (o.dark ?? 1)); fill(ctx, fan, grad(ctx, 0, C.Y(F), 0, C.Y(F + 300), '#ffe3ab', [.5, rgba('#ffc27c', .8)], [1, rgba('#f0a878', .45)])); ctx.restore(); }
  { const f = P(164, 548), k = q, sh = poly([[f[0] - 40 * k, f[1]], [f[0] + 40 * k, f[1]], [f[0] + 118 * k, f[1] + 250 * z], [f[0] - 128 * k, f[1] + 250 * z]]); fill(ctx, sh, grad(ctx, 0, f[1], 0, f[1] + 250 * z, rgba('#5a3358', .8), rgba('#5a3358', .5))); }
  frontDoor(ctx, P, q, 1, { air: o.air, out: (c, pp) => { const f = pp(166, 542); K.du(c, f[0], f[1], YH * q, t, { pose: 'back', light: [.3, -.9], rim: '#fff6d8', rimA: 1, look: o.look ?? 0, wind: o.wind ?? .3 }); } });
}

// =====================================================================================================================
// SPACE: a pinhole camera anywhere in a room, in metres. X to the right, Y up, Z away from us.
// yaw > 0 looks to the right, pitch > 0 looks down, roll > 0 tilts the picture clockwise.
// =====================================================================================================================
const VIEW = { x: 0, y: 1.6, z: 0, yaw: 0, pitch: 0, roll: 0, F: 1400, cx: 960, cy: 540, near: 0.06 };
export function view(q) {
  const v = { ...VIEW, ...q };
  const [sy, cy, sp, cp, sr, cr] = [v.yaw, v.pitch, v.roll].flatMap((a) => [Math.sin(a), Math.cos(a)]);
  const local = ([X, Y, Z]) => { // right, up, depth as the eye sees them
    const [dx, dy, dz] = [X - v.x, Y - v.y, Z - v.z];
    const ahead = dx * sy + dz * cy;
    return [dx * cy - dz * sy, dy * cp + ahead * sp, ahead * cp - dy * sp];
  };
  const put = ([a, b, d]) => {
    const k = v.F / Math.max(v.near, d);
    return [v.cx + (a * cr + b * sr) * k, v.cy + (a * sr - b * cr) * k, k, d];
  };
  const p = (X, Y, Z) => put(local([X, Y, Z]));
  /** The outline of a flat polygon on the screen, cut off where it runs behind the eye. Empty if nothing of it lies in front. */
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
  return { ...v, p, cut, depth: (X, Y, Z) => local([X, Y, Z])[2] };
}
export const viewMix = (a, b, u) => Object.fromEntries(Object.keys(VIEW).map((k) => [k, lerp(a[k] ?? VIEW[k], b[k] ?? VIEW[k], u)]));
/** The camera on its way: moves = [[start, duration, target, ease], …] */
export const viewWay = (t, first, moves) => {
  let now = first;
  for (const [t0, d, to, ease = E.sio] of moves) {
    if (t <= t0) break;
    now = viewMix(now, { ...now, ...to }, ease(seg(t, t0, t0 + d)));
  }
  return now;
};
const trace = (ctx, q) => { ctx.beginPath(); q.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
/**
 * A flat face in space. fill = a colour or [A, B, colour at A, …, colour at B] with two points in space.
 * grains = [[A, B, colour, alpha], …]: stipple, dense at A and gone at B. more(outline) draws inside the clip.
 */
export function face(ctx, V, corners, fill, grains = [], more) {
  const q = V.cut(corners);
  if (q.length < 3) return null;
  trace(ctx, q);
  if (fill) {
    if (typeof fill === 'string') ctx.fillStyle = fill;
    else {
      const [A, B, ...colours] = fill;
      const [a, b] = [V.p(...A), V.p(...B)];
      ctx.fillStyle = grad(ctx, a[0], a[1], b[0], b[1], ...colours.map((c, i) => [i / (colours.length - 1), c]));
    }
    ctx.fill();
  }
  if (grains.length || more) {
    ctx.save();
    ctx.clip();
    for (const [A, B, colour, alpha = 1] of grains) {
      const [a, b] = [V.p(...A), V.p(...B)];
      speck(ctx, a[0], a[1], b[0], b[1], colour, alpha);
    }
    if (more) more(q);
    ctx.restore();
  }
  return q;
}
/** A box standing in the room, light from the left. m = { left, front, right, top, under } colours, g = grain colour on the front, dense at its left or lower edge */
export function box3(ctx, V, [x0, x1, y0, y1, z0, z1], m, o = {}) {
  const faces = [
    [V.y > y1, m.top, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]],
    [V.y < y0, m.under ?? m.right, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
    [V.x < x0, m.left, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]]],
    [V.x > x1, m.right, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]],
    [V.z < z0, m.front, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]]],
  ];
  for (const [seen, colour, corners] of faces) {
    if (!seen || !colour) continue;
    const front = colour === m.front;
    face(ctx, V, corners, colour, front ? (o.grains ?? []) : (o.side ?? []), front ? o.more : null);
  }
}
/** Something flat that stands upright and faces us, drawn in metres round its foot point: x to the right, y down (so up is negative) */
export function stand(ctx, V, X, Z, draw, { y = 0, turn = 0, min = 0.12 } = {}) {
  const [x, sy, k, d] = V.p(X, y, Z);
  if (d < min || x < -3000 || x > 4900) return;
  ctx.save();
  ctx.translate(x, sy);
  if (V.roll || turn) ctx.rotate(V.roll + turn);
  draw(ctx, k);
  ctx.restore();
}
/** Where the shadow of a point lies on the floor. sun = [dx, dy, dz], the way the light travels (dy < 0) */
export const shadeOf = ([X, Y, Z], sun, floor = 0) => { const k = (Y - floor) / -sun[1]; return [X + sun[0] * k, floor, Z + sun[2] * k]; };
/** Light of a window on the floor: the window is the rectangle z0 … z1, y0 … y1 in the wall X = x. n × m panes */
export function floorPanes(ctx, V, { x, z0, z1, y0, y1, sun, n = 2, m = 2, bar = 0.05, floor = 0 }, colour, alpha = 1, grains = [], cut = null) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const [za, zb] = [lerp(z0, z1, i / n) + bar / 2, lerp(z0, z1, (i + 1) / n) - bar / 2];
    const [ya, yb] = [lerp(y0, y1, j / m) + bar / 2, lerp(y0, y1, (j + 1) / m) - bar / 2];
    const at = (y, z) => { const q = shadeOf([x, y, z], sun, floor); return cut ? cut(q) : q; };
    face(ctx, V, [at(ya, za), at(yb, za), at(yb, zb), at(ya, zb)], colour, grains);
  }
  ctx.restore();
}
/** A round patch lying on the floor, in metres */
export function floorDisc(ctx, V, X, Z, r, draw, y = 0) {
  const c = V.p(X, y, Z), a = V.p(X + r, y, Z), b = V.p(X, y, Z + r), n = V.p(X, y, Z - r);
  if (c[3] < 0.2 || n[3] < 0.1) return;
  ctx.save();
  ctx.translate(c[0], (b[1] + n[1]) / 2);
  ctx.scale(1, Math.max(0.02, Math.abs(n[1] - b[1]) / 2 / Math.max(1, Math.abs(a[0] - c[0]))));
  draw(ctx, Math.abs(a[0] - c[0]));
  ctx.restore();
}
/** Dust in a beam of light. area = [x0, y0, x1, y1] on the screen */
export function dust(ctx, t, [x0, y0, x1, y1], n, colour = '#fff0cf', a = 0.6, seed = 0) {
  ctx.save();
  ctx.fillStyle = colour;
  const base = ctx.globalAlpha;
  for (let i = 0; i < n; i++) {
    const u = (rn(i * 7 + seed) + t * (0.006 + 0.014 * rn(i * 3 + 1 + seed))) % 1;
    const v = (rn(i * 5 + 2 + seed) + t * (0.004 + 0.012 * rn(i + 9 + seed)) + 0.02 * Math.sin(t * 0.7 + i)) % 1;
    const r = 1.2 + 2.6 * rn(i * 11 + 4 + seed) ** 2;
    ctx.globalAlpha = base * a * (0.35 + 0.65 * Math.abs(Math.sin(t * 0.8 + i * 1.7))) * Math.min(1, 6 * u, 6 * (1 - u));
    ctx.beginPath();
    ctx.arc(lerp(x0, x1, u), lerp(y1, y0, v), r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
/** A smooth wide light without grain: cheap at any size */
export function wash(ctx, x, y, r, colour, a, { op = 'lighter', sy = 1, core = 0.25 } = {}) {
  if (a <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.translate(x, y);
  ctx.scale(1, sy);
  ctx.fillStyle = gradR(ctx, 0, 0, r, [0, rgba(colour, a)], [core, rgba(colour, a * 0.62)], [0.6, rgba(colour, a * 0.16)], [1, rgba(colour, 0)]);
  ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
}
/** A wide light with grain, painted once and only moved and scaled afterwards */
export function grainLight(ctx, x, y, r, colour, a, { sy = 1, pow = 1.7, op = 'source-over' } = {}) {
  if (a <= 0) return;
  const R = 640;
  const im = plate(`3 light ${colour} ${pow}`, 2 * R, 2 * R, (g) => { g.translate(R, R); K.stipple(g, 0, 0, R, colour, 1, { pow, top: 0.74 }); });
  ctx.save();
  ctx.globalCompositeOperation = op;
  ctx.globalAlpha *= a;
  ctx.drawImage(im, x - r, y - r * sy, 2 * r, 2 * r * sy);
  ctx.restore();
}

// ---------- solid things that can lie, tip and fly: a box with eight corners, shaded by the way each side faces the sun ----------
const FACES = [[0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7], [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]]; // front, back, left, right, top, bottom
/** Turn a point round the three axes, in the order z (tilt), x (nod), y (turn) */
export const spin = ([x, y, z], [ax = 0, ay = 0, az = 0]) => {
  let a = x * Math.cos(az) - y * Math.sin(az), b = x * Math.sin(az) + y * Math.cos(az), c = z;
  [b, c] = [b * Math.cos(ax) - c * Math.sin(ax), b * Math.sin(ax) + c * Math.cos(ax)];
  return [a * Math.cos(ay) + c * Math.sin(ay), b, -a * Math.sin(ay) + c * Math.cos(ay)];
};
/** Corners of a box of half sizes [hx, hy, hz], turned round `pivot` (in its own units) and moved to `at` */
export const boxCorners = (at, [hx, hy, hz], turn = [0, 0, 0], pivot = [0, 0, 0]) => [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]
  .map(([x, y, z]) => spin([x * hx - pivot[0], y * hy - pivot[1], z * hz - pivot[2]], turn).map((v, i) => v + pivot[i] + at[i]));
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crossed = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unitOf = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
/** The colour of a side with the normal n under a sun that stands in the direction `sun` */
export const toneOf = (m, n, sun) => { const l = dot(n, unitOf(sun)); return l > 0 ? mixc(m.fill, m.lit, clamp(0.12 + l * 1.05)) : mixc(m.fill, m.shade, clamp(0.35 - l * 0.8)); };
/**
 * m = { fill, lit, shade }, sun = direction to the sun. o.grain = alpha of the stipple that darkens every side away from the light,
 * o.on(side, corners of the side, colour) draws on a side (0 front, 1 back, 2 left, 3 right, 4 top, 5 bottom), inside its clip.
 */
export function solidBox(ctx, V, corners, m, sun, o = {}) {
  const eyeAt = [V.x, V.y, V.z];
  const sides = FACES.map((f, side) => {
    const q = f.map((i) => corners[i]);
    const mid = [0, 1, 2].map((k) => (q[0][k] + q[2][k]) / 2);
    let n = unitOf(crossed(minus(q[1], q[0]), minus(q[3], q[0])));
    const out = minus(mid, [0, 1, 2].map((k) => (corners[0][k] + corners[6][k]) / 2));
    if (dot(n, out) < 0) n = n.map((v) => -v);
    return { side, q, mid, n, seen: dot(n, minus(eyeAt, mid)) > 0, far: Math.hypot(...minus(mid, eyeAt)) };
  }).filter((s) => s.seen).sort((a, b) => b.far - a.far);
  for (const s of sides) {
    const colour = toneOf(m, s.n, sun);
    const grains = o.grain ? [[s.q[2], s.q[0], mixc(m.shade, '#0d0a2c', 0.25), o.grain]] : [];
    face(ctx, V, s.q, colour, grains, o.on ? () => o.on(s.side, s.q, colour) : null);
  }
}
/** The shadow of a box on the floor: hull of its corners pushed along the light */
export function boxShade(ctx, V, corners, light, colour = 'rgba(14,8,44,.6)', floor = 0) {
  const pts = [...corners.map(([x, , z]) => [x, z]), ...corners.map((c) => { const s = shadeOf(c, light, floor); return [s[0], s[2]]; })];
  face(ctx, V, hull2(pts).map(([x, z]) => [x, floor, z]), colour);
}
export const hull2 = (pts) => {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), side = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => { const h = []; for (const q of list) { while (h.length > 1 && side(h.at(-2), h.at(-1), q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.slice().reverse())];
};
/** Draws on a plane in space: O = its origin, U = one metre to the right on it, D = one metre down on it. fn draws in metres times `unit` */
export function onPlane(ctx, V, O, U, D, fn, { h = 0.02, unit = 1 } = {}) {
  const at = (a, b) => V.p(...[0, 1, 2].map((k) => O[k] + U[k] * a + D[k] * b));
  const o = at(0, 0);
  if (o[3] < V.near * 1.5) return;
  const [a, b] = [at(h, 0), at(0, h)];
  ctx.save();
  ctx.transform((a[0] - o[0]) / h / unit, (a[1] - o[1]) / h / unit, (b[0] - o[0]) / h / unit, (b[1] - o[1]) / h / unit, o[0], o[1]);
  fn(ctx);
  ctx.restore();
}
/** Lettering painted on a plane, letter by letter in true perspective. (0, 0) of the plane is the middle of the base line, size in metres */
export function planeText(ctx, V, str, O, U, D, size, o = {}) {
  const px = 200, style = { size: px, font: o.font ?? 'sans', weight: o.weight ?? 700, col: o.col ?? '#fff3d6' };
  const wide = (s) => (textW(s, style) / px) * size, gap = (o.track ?? 0) * size;
  const whole = wide(str) + gap * (str.length - 1);
  let x = o.align === 'left' ? 0 : -whole / 2;
  [...str].forEach((ch, i) => {
    const w = wide(ch), u = o.show ? clamp(o.show(i, str.length)) : 1;
    if (ch !== ' ' && u > 0) {
      const at = [0, 1, 2].map((k) => O[k] + U[k] * (x + w / 2));
      onPlane(ctx, V, at, U, D, (c) => { c.globalAlpha *= u * (o.a ?? 1); type(c, ch, 0, 0, { ...style, align: 'center' }); }, { unit: px / size, h: 0.01 });
    }
    x += w + gap;
  });
  return whole;
}
/** A painted picture on a plane in space, in upright strips, so that it keeps its true perspective. at(u, v) = the point in space, u and v = 0…1 */
export function hang(ctx, V, im, at, n = 12) {
  const [w, h] = [im.width, im.height], s = w / n;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [[i / n, 0], [(i + 1) / n, 0], [i / n, 1], [(i + 1) / n, 1]].map(([u, v]) => V.p(...at(u, v)));
    if (Math.min(a[3], b[3]) < V.near * 2 || Math.max(a[0], b[0], c[0], d[0]) < -90 || Math.min(a[0], b[0], c[0], d[0]) > 2010) continue;
    ctx.save();
    ctx.transform((b[0] - a[0] + d[0] - c[0]) / 2 / s, (b[1] - a[1] + d[1] - c[1]) / 2 / s, (c[0] - a[0]) / h, (c[1] - a[1]) / h, a[0], a[1]);
    ctx.drawImage(im, i * s, 0, Math.min(s + 1, w - i * s), h, 0, 0, Math.min(s + 1, w - i * s), h);
    ctx.restore();
  }
}

// ---------- the machine's small light: a cone from its eye to the place it looks at, and a spot of cyan with a grainy edge ----------
/** from, to = points on the screen, R = radius of the spot, sy = how flat the lit surface lies */
export function feelLight(ctx, from, to, R, { a = 1, sy = 0.8, cone = 1 } = {}) {
  if (a <= 0) return;
  const d = Math.atan2(to[1] - from[1], to[0] - from[0]), n = [-Math.sin(d) * R * 0.86, Math.cos(d) * R * 0.86 * lerp(sy, 1, Math.abs(Math.cos(d)))];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  ctx.moveTo(...from);
  ctx.lineTo(to[0] + n[0], to[1] + n[1]);
  ctx.lineTo(to[0] - n[0], to[1] - n[1]);
  ctx.closePath();
  ctx.fillStyle = grad(ctx, from[0], from[1], to[0], to[1], [0, rgba('#5fdcf6', 0.4 * a * cone)], [0.7, rgba('#2ba6d2', 0.1 * a * cone)], [1, rgba('#2ba6d2', 0)]);
  ctx.fill();
  ctx.restore();
  wash(ctx, to[0], to[1], R * 1.7, '#1f9cc8', 0.34 * a, { sy, core: 0.5 });
  grainLight(ctx, to[0], to[1], R * 1.12, '#6fe2f8', 0.62 * a, { sy, pow: 0.9, op: 'lighter' });
}

// ---------- a towel that somebody crumpled: thick folds that wind over each other, a loose end with the blue border ----------
const HEAPS = [ // folds from back to front: [way of the fold, its half width there], then the four corners of the loose end
  { folds: [[[[-0.98, 0.0], [-0.72, -0.62], [-0.1, -0.98], [0.5, -0.72], [0.66, -0.4]], [0.1, 0.3, 0.32, 0.26, 0.08]], [[[0.2, -0.94], [0.74, -0.66], [1.02, -0.22], [0.98, 0.08]], [0.06, 0.26, 0.27, 0.14]], [[[-0.5, -0.86], [-0.2, -1.12], [0.16, -1.06], [0.36, -0.8]], [0.04, 0.17, 0.18, 0.04]], [[[-0.62, -0.5], [-0.12, -0.72], [0.36, -0.56], [0.3, -0.22], [-0.1, -0.22]], [0.05, 0.22, 0.24, 0.2, 0.05]], [[[-1.06, 0.1], [-0.72, -0.24], [-0.1, -0.24], [0.42, 0.0], [0.9, 0.06]], [0.08, 0.26, 0.3, 0.24, 0.06]]], end: [[0.3, 0.04], [1.0, -0.16], [1.66, 0.16], [0.92, 0.42]], band: 4 },
  { folds: [[[[0.98, 0.02], [0.8, -0.56], [0.24, -0.92], [-0.42, -0.8], [-0.7, -0.4]], [0.1, 0.28, 0.32, 0.28, 0.06]], [[[-0.3, -0.98], [-0.8, -0.72], [-1.04, -0.24], [-0.96, 0.08]], [0.06, 0.24, 0.27, 0.12]], [[[0.0, -0.96], [0.3, -1.16], [0.62, -1.0], [0.72, -0.7]], [0.04, 0.16, 0.17, 0.04]], [[[0.66, -0.6], [0.1, -0.7], [-0.36, -0.46], [-0.18, -0.18], [0.24, -0.2]], [0.05, 0.22, 0.23, 0.19, 0.05]], [[[1.08, 0.08], [0.6, -0.2], [0.02, -0.16], [-0.5, -0.02], [-0.92, 0.1]], [0.07, 0.25, 0.28, 0.22, 0.06]]], end: [[-0.32, 0.04], [-1.0, -0.14], [-1.62, 0.18], [-0.9, 0.42]], band: 4 },
  { folds: [[[[-0.9, -0.1], [-0.4, -0.78], [0.3, -0.84], [0.86, -0.42], [1.0, 0.04]], [0.08, 0.3, 0.33, 0.27, 0.08]], [[[-1.04, 0.06], [-0.92, -0.46], [-0.48, -0.64], [-0.12, -0.42]], [0.1, 0.24, 0.24, 0.05]], [[[-0.1, -0.92], [0.2, -1.2], [0.42, -0.94], [0.34, -0.66]], [0.05, 0.15, 0.17, 0.05]], [[[0.76, -0.3], [0.34, -0.5], [-0.1, -0.34], [0.02, -0.08], [0.4, -0.08]], [0.05, 0.21, 0.23, 0.18, 0.04]], [[[-1.1, 0.12], [-0.6, -0.12], [-0.06, -0.06], [0.5, 0.1], [0.92, 0.12]], [0.06, 0.24, 0.26, 0.18, 0.04]]], end: [[0.3, 0.08], [1.0, -0.18], [1.62, 0.06], [0.98, 0.4]], band: 1 },
];
const HEAPCOL = { fill: '#cc9088', lit: '#ffe3b4', shade: '#5a3873', deep: '#2f1a58', blue: '#3d57a6', orange: '#c8743a' };
function paintHeap(ctx, seed, S, glowA) {
  const h = HEAPS[seed % HEAPS.length], c = { ...HEAPCOL, fill: mixc(HEAPCOL.fill, '#f0ae78', glowA), lit: mixc(HEAPCOL.lit, '#fff4d0', glowA), shade: mixc(HEAPCOL.shade, '#7c4064', glowA) };
  const at = ([x, y]) => [x * S, y * S];
  // what lies between the folds is dark
  fill(ctx, blob([[-1.0, 0.14], [-0.98, -0.3], [-0.6, -0.8], [0, -1.02], [0.6, -0.8], [1.0, -0.28], [1.02, 0.14], [0, 0.22]].map(at), 0.9), c.deep);
  const [p, q, m, n] = h.end, across = (u, w, colour) => line(ctx, [[p, q], [n, m]].map(([a, b]) => at([lerp(a[0], b[0], u), lerp(a[1], b[1], u)])), colour, w * S, { cap: 'butt' });
  solid(ctx, blob([[...at(p), 0.3], [...at(q), 1], [...at(m), 1], [...at(n), 0.3]], 0.5), { fill: c.fill, light: [-1, -0.5], lit: c.lit, litW: 0.24 * S, shade: c.shade, shadeW: 0.34 * S, inside: () => { across(0.66, 0.11, c.blue); across(0.55, 0.022, c.orange); across(0.77, 0.022, c.orange); } });
  h.folds.forEach(([way, wide], i) => {
    const shape = limb(way.map(at), wide.map((w) => w * S), { n: 26, k: 0.9 }), mid = at(way[way.length >> 1]), w = Math.max(...wide) * S;
    fill(ctx, (g, dx = 0, dy = 0) => shape(g, dx + 0.05 * S, dy + 0.07 * S), rgba(c.deep, 0.55)); // the shade it throws on the fold below
    solid(ctx, shape, { fill: mixc(c.fill, c.shade, i < 2 ? 0.16 : 0), light: [-0.75, -1], lit: c.lit, litW: 0.62 * w, shade: c.shade, shadeW: 0.95 * w, inside: () => {
      const soft = curveOpen(way.map(at), 8);
      if (i === h.band) { const lift = (d) => soft.map(([x, y]) => [x, y + d * S]); line(ctx, lift(0.05), c.blue, 0.1 * S); line(ctx, lift(-0.02), c.orange, 0.022 * S); line(ctx, lift(0.12), c.orange, 0.022 * S); } else line(ctx, soft.slice(6, -4).map(([x, y]) => [x + 0.04 * S, y + 0.06 * S]), c.shade, Math.max(1.4, 0.022 * S), { a: 0.7 });
    } });
    void mid;
  });
}
/** s = half its width in px, (x, y) = middle of its foot. glow 0…1 (three steps) turns it golden. live: painted anew, for the big ones */
export function towelHeap(ctx, x, y, s, seed = 0, { glow: g = 0, live = false, flip = 1, high = 1, turn = 0 } = {}) {
  const S = 210, W2 = 760, H2 = 460, step = Math.round(clamp(g) * 3) / 3, k = s / (1.2 * S);
  ctx.save();
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  if (live) { ctx.scale(flip, high); paintHeap(ctx, seed, s / 1.2, step); } else {
    const im = plate(`3 heap ${seed % 3} ${step}`, W2, H2, (c) => { c.translate(W2 / 2, H2 - 120); paintHeap(c, seed % 3, S, step); });
    ctx.scale(k * flip, k * high);
    ctx.drawImage(im, -W2 / 2, -(H2 - 120));
  }
  ctx.restore();
}

// =====================================================================================================================
// YOUR PAGE HANGS OVER THE EDGE OF A TABLE (3.08, 3.09). The front edge is the line Y = 0, Z = 0; one unit of the page is a millimetre
// =====================================================================================================================
export const EDGE = 473; // the page bends here: rows 1 to 4 lie on the table, the others hang down
/** The camera of the hanging part as a flat mapping, so that ink stays sharp at every distance (only for a view without pitch) */
export const hangCam = (V) => { const k = V.p(V.x, V.y, 0)[2], z = k * 0.001; return cam([960 + V.x * 1000 - (V.cx - 960) / z, EDGE - V.y * 1000 - (V.cy - 540) / z, z]); };
/** Where a point of the page lies in space */
export const pageAt = (u, v) => { const px = PG.x - PG.w / 2 + PG.w * u, py = PG.y - PG.h / 2 + PG.h * v; return py < EDGE ? [(px - PG.x) * 0.001, 0.0015, (EDGE - py) * 0.001] : [(px - PG.x) * 0.001, (EDGE - py) * 0.001, -0.002]; };
const NU = 9, NV = 13;
const CRUMPLED = Array.from({ length: (NU + 1) * (NV + 1) }, (_, n) => { const i = n % (NU + 1), j = (n / (NU + 1)) | 0, u = i / NU, v = j / NV, r = (k) => rn(n * 7 + k) - 0.5, a = (u - 0.5) * 2.3 + r(1) * 0.9; return [0.24 * Math.sin(a) + 0.09 * r(2), 0.09 + 0.13 * Math.cos(a) * (0.5 + rn(n * 3)) + 0.1 * r(3), 0.42 + (0.5 - v) * 0.26 + 0.12 * r(4)]; });
/** A triangle of a picture, moved to three points of the screen */
function triangle(ctx, im, s, d) {
  const [[x0, y0], [x1, y1], [x2, y2]] = s, [[X0, Y0], [X1, Y1], [X2, Y2]] = d, q = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
  const a = ((X1 - X0) * (y2 - y0) - (X2 - X0) * (y1 - y0)) / q, b = ((Y1 - Y0) * (y2 - y0) - (Y2 - Y0) * (y1 - y0)) / q, c = ((X2 - X0) * (x1 - x0) - (X1 - X0) * (x2 - x0)) / q, e = ((Y2 - Y0) * (x1 - x0) - (Y1 - Y0) * (x2 - x0)) / q;
  const mx = (X0 + X1 + X2) / 3, my = (Y0 + Y1 + Y2) / 3, grow = ([x, y]) => { const l = Math.hypot(x - mx, y - my) || 1; return [x + ((x - mx) / l) * 0.9, y + ((y - my) / l) * 0.9]; };
  ctx.save();
  ctx.beginPath(); [d[0], d[1], d[2]].map(grow).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip();
  ctx.transform(a, b, c, e, X0 - a * x0 - c * y0, Y0 - b * x0 - e * y0);
  ctx.drawImage(im, 0, 0);
  ctx.restore();
}
/** The page as a net of small faces: open 0 = a crumpled ball, 1 = flat. rows = which part of the page, 0 … 1 */
const netPoint = (open) => (i, j) => {
    const u = i / NU, v = j / NV, n = j * (NU + 1) + i, far = Math.hypot(u - 0.5, (v - 0.45) * 1.2);
    const e = E.io(seg(open, 0.42 * far, 0.42 * far + 0.62)), a = CRUMPLED[n], b = pageAt(u, v), k = 0.05 * Math.sin(Math.PI * e) * (rn(n * 5) - 0.3);
    return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + k, lerp(a[2], b[2], e) - Math.abs(k), e];
};
/** The frame of the net on the screen: middle, lower edge, width */
export function netBox(V, open) {
  const at = netPoint(open), p = Array.from({ length: (NU + 1) * (NV + 1) }, (_, n) => at(n % (NU + 1), (n / (NU + 1)) | 0)).map((q) => V.p(q[0], q[1], q[2])), x = p.map((q) => q[0]), y = p.map((q) => q[1]);
  return { x: (Math.min(...x) + Math.max(...x)) / 2, y0: Math.min(...y), y1: Math.max(...y), w: Math.max(...x) - Math.min(...x) };
}
export function pageNet(ctx, V, im, open, { to = 1 } = {}) {
  const at = netPoint(open), cells = [];
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    if (j / NV >= to) continue;
    const c = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
    cells.push({ i, j, c, far: c.reduce((s, p) => s + V.depth(p[0], p[1], p[2]), 0) });
  }
  if (open < 1) cells.sort((a, b) => b.far - a.far);
  for (const { i, j, c } of cells) {
    const d = c.map((p) => V.p(p[0], p[1], p[2])), x = [i, i + 1].map((n) => (n / NU) * im.width), y = [j, j + 1].map((n) => (n / NV) * im.height), S = [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]];
    for (const [n, tri] of [[0, 1, 2], [0, 2, 3]].entries()) {
      triangle(ctx, im, tri.map((k) => S[k]), tri.map((k) => d[k]));
      const rough = 1 - (c[0][3] + c[2][3]) / 2;
      if (rough > 0.02) { // every small face stands differently to the light
        const [p, q, r] = tri.map((k) => c[k]), ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1, s = nz > 0 ? -1 : 1; [nx, ny, nz] = [nx, ny, nz].map((w) => (w / l) * s);
        const sun = -0.8 * nx + 0.5 * ny - 0.2 * nz; void n;
        fill(ctx, poly(tri.map((k) => d[k])), sun > 0.1 ? rgba('#ffe9b8', 0.5 * sun * rough) : rgba('#4b2a6c', clamp((0.72 - sun * 0.6) * rough)));
      }
    }
  }
}
/** Shade that lies over bright paper: multiplied, so ink and paper stay what they are. stops from the light side to the dark side */
export function paperShade(ctx, shape, [x0, y0, x1, y1], stops, a = 1) {
  if (a <= 0) return;
  ctx.save();
  ctx.beginPath(); shape(ctx); ctx.clip();
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= a;
  ctx.fillStyle = grad(ctx, x0, y0, x1, y1, ...stops);
  ctx.fillRect(-400, -400, 2720, 1880);
  ctx.restore();
}

// ---------- a wooden sign: hand-painted capitals, lit from the left. (x, y) = its middle, h = height of the board ----------
const PLANK = { fill: '#c98a62', lit: '#ffe1a6', shade: '#54305f', ink: '#1c1140', line: '#8b5358' };
const FROST = { fill: '#2f7f9f', lit: '#c4f6ff', shade: '#133c6e', ink: '#e9fdff', line: '#1f5f86' };
export function sign(ctx, x, y, h, text, { r = 0, cold = false, bright = 0, pad = 0.55, ropes = null, u = 1 } = {}) {
  const cap = h * 0.44, w = (hwW(text, cap) + 2 * pad * h) * u, m = cold ? FROST : PLANK;
  if (u <= 0.02) return w;
  if (ropes) for (const k of [-0.36, 0.36]) line(ctx, [[ropes[0] + k * w, ropes[1]], [x + k * w * Math.cos(r) + 0.45 * h * Math.sin(r), y - 0.45 * h + k * w * Math.sin(r)]], cold ? '#6fd3ea' : '#7a4a58', h * 0.05);
  ctx.save();
  ctx.translate(x, y); ctx.rotate(r);
  const board = poly([[-w / 2, -h * 0.47], [w / 2 - h * 0.1, -h * 0.5], [w / 2, -h * 0.36], [w / 2 - h * 0.03, h * 0.5], [-w / 2 + h * 0.08, h * 0.48], [-w / 2 - h * 0.02, h * 0.3]]);
  solid(ctx, board, { fill: mixc(m.fill, m.lit, 0.35 * bright), light: [-1, -0.2], lit: m.lit, litW: w * (0.3 + 0.3 * bright), litA: 0.9, shade: m.shade, shadeW: w * 0.36, shadeA: 0.85 - 0.45 * bright, inside: () => {
    for (const v of [-0.22, 0.12, 0.3]) line(ctx, [[-w / 2, h * v], [w * 0.1, h * (v + 0.03)], [w / 2, h * (v - 0.02)]], m.line, h * 0.02, { a: 0.45 });
  } });
  if (u > 0.98) hw(ctx, text, -hwW(text, cap) / 2, cap / 2, cap, 1, { col: m.ink, w: 0.15 });
  ctx.restore();
  return w;
}
// ---------- a tree that grows. Trunk along `way`, branches at their heights, leaves in soft clouds; `grown` 0…1 ----------
const LEAFGOLD = [{ fill: '#3b3a72', lit: '#ffc98a', shade: '#1a1648' }, { fill: '#4a3f7c', lit: '#ffd79a', shade: '#211a50' }];
const LEAFCYAN = [{ fill: '#1f6d96', lit: '#aef2ff', shade: '#0f2f66' }, { fill: '#2a83a8', lit: '#c9faff', shade: '#123a72' }];
const pointOn = (way, u) => { const n = way.length - 1, i = Math.min(n - 1, Math.floor(u * n)), k = u * n - i; return [lerp(way[i][0], way[i + 1][0], k), lerp(way[i][1], way[i + 1][1], k)]; };
export function tree(ctx, C, t, { way, wide, limbs, grown, cold = false, light = [-1, -0.15], seed = 0 }) {
  if (grown <= 0) return [];
  const z = C.z, dense = curveOpen(way, 10), upTo = Math.max(2, Math.ceil(grown * (dense.length - 1)) + 1), part = dense.slice(0, upTo), leaf = cold ? LEAFCYAN : LEAFGOLD;
  part[part.length - 1] = pointOn(dense, grown);
  const bark = cold ? { fill: '#1d5f8a', lit: '#9ceeff', shade: '#0e2a5e' } : { fill: '#4a2f58', lit: '#ffbf80', shade: '#1b1138' };
  const thick = (u) => lerp(wide[0], wide[1], u) * z * (0.35 + 0.65 * Math.min(1, (grown - u) * 5 + 0.1));
  const heads = [];
  const cloud = (x, y, r, i) => { // a head of leaves: three soft balls that breathe
    if (r < 4) return;
    const m = leaf[i % 2], sw = 0.03 * r * Math.sin(t * 1.3 + i * 2);
    for (const [k, [a, b, s]] of [[-0.55, 0.12, 0.66], [0.5, 0.2, 0.6], [0, -0.22, 0.86]].entries()) {
      const pts = Array.from({ length: 9 }, (_, j) => { const w = (j / 9) * TAU, q = 1 + 0.16 * (rn(seed + i * 31 + k * 11 + j) - 0.5) + 0.02 * Math.sin(t * 2 + j * 2 + i); return [x + sw + (a + Math.cos(w) * s * q) * r, y + (b + Math.sin(w) * s * 0.82 * q) * r]; });
      solid(ctx, blob(pts, 0.95), { fill: m.fill, light, lit: m.lit, litW: 0.34 * r, shade: m.shade, shadeW: 0.95 * r });
    }
  };
  // branches behind the trunk
  const out = [];
  limbs.forEach((b, i) => {
    const u = clamp((grown - b.at) / 0.16); if (u <= 0) return;
    const root = pointOn(dense, b.at), e = E.back(u), end = [root[0] + b.to[0] * e, root[1] + b.to[1] * e], mid = [root[0] + b.to[0] * 0.5 * e, root[1] + b.to[1] * 0.2 * e];
    const sh = limb(C.m([root, mid, end]), [thick(b.at) * 0.62, thick(b.at) * 0.42, 5 * z], { n: 14 });
    solid(ctx, sh, { fill: bark.fill, light, lit: bark.lit, litW: 7 * z, shade: bark.shade, shadeW: 14 * z });
    out.push({ ...b, end, u, i });
  });
  const P2 = C.m(part), sizes = part.map((_, i) => thick(i / (dense.length - 1)));
  const trunk = limb(P2, sizes.length > 1 ? sizes : [sizes[0], sizes[0]], { n: Math.min(60, P2.length * 2), k: 0.4 });
  solid(ctx, trunk, { fill: bark.fill, light, lit: bark.lit, litW: 15 * z, shade: bark.shade, shadeW: 34 * z });
  for (const o of out) for (const [n, l] of (o.leaves ?? []).entries()) { const [x, y] = C.p(o.end[0] + l[0], o.end[1] + l[1]); cloud(x, y, l[2] * z * E.back(clamp(o.u * 1.4 - 0.15 * n)), o.i * 3 + n); }
  const top = part[part.length - 1], [tx, ty] = C.p(...top);
  cloud(tx, ty, (cold ? 118 : 108) * z * clamp(0.18 + grown * 1.05), 77);
  heads.push(top);
  return out;
}
/** Tufts of grass right in front of the lens, dark */
export function grassFront(ctx, t, y, n, { col = '#120a30', high = 150, seed = 0, x0 = -80, x1 = 2000 } = {}) {
  ctx.save(); ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, (i + rn(i + seed)) / n), h = high * (0.4 + rn(i * 3 + seed) * 0.9), lean = (rn(i * 7 + seed) - 0.4) * 70 + 9 * Math.sin(t * 1.4 + i * 0.7), w = 7 + 9 * rn(i * 5 + seed);
    ctx.moveTo(x - w, y + 60); ctx.quadraticCurveTo(x + lean * 0.3, y - h * 0.5, x + lean, y - h); ctx.quadraticCurveTo(x + lean * 0.3 + w, y - h * 0.45, x + w, y + 60);
  }
  ctx.rect(x0 - 400, y + 30, x1 - x0 + 800, 700);
  ctx.fill(); ctx.restore();
}

// =====================================================================================================================
// CLOTH AS A LANDSCAPE: draw() paints light itself (black = deep shade, white = full sun) at half size, and the grain
// decides for every pixel which colour of the ramp it takes. For waving sheets, towels from above and heaps of coins.
// =====================================================================================================================
const MAPW = 960, MAPH = 540;
const mapNoise = (() => { const r = prng(90118); return Uint8Array.from({ length: 65536 }, () => 255 * clamp((r() - 0.5) * 1.18 + 0.5)); })();
let lightCanvas = null;
const ramps = new Map();
const rampOf = (colours) => { const key = colours.join(); let q = ramps.get(key); if (!q) { q = Uint32Array.from(colours, (c) => { const [r, g, b] = c.match(/\w\w/g).map((h) => parseInt(h, 16)); return (b << 16) | (g << 8) | r; }); ramps.set(key, q); } return q; };
/** box = the part of the picture that is painted: [x0, y0, x1, y1]. other = a second ramp for all that is painted with full blue (see inkOf) */
export function lightMap(ctx, colours, draw, { box = [0, 0, 1920, 1080], other = null } = {}) {
  lightCanvas ??= canvas(MAPW, MAPH);
  const [cv, g] = lightCanvas, x0 = Math.max(0, Math.floor(box[0] / 2)), y0 = Math.max(0, Math.floor(box[1] / 2)), x1 = Math.min(MAPW, Math.ceil(box[2] / 2)), y1 = Math.min(MAPH, Math.ceil(box[3] / 2)), w = x1 - x0, h = y1 - y0;
  if (w <= 0 || h <= 0) return;
  g.save(); g.clearRect(0, 0, MAPW, MAPH); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); g.scale(0.5, 0.5); draw(g); g.restore();
  const im = g.getImageData(x0, y0, w, h), d = new Uint32Array(im.data.buffer), ramp = rampOf(colours), n = ramp.length, m = n - 1, second = other ? rampOf(other) : null;
  for (let y = 0, i = 0; y < h; y++) { const row = ((y + y0) & 255) << 8; for (let x = 0; x < w; x++, i++) { const p = d[i], a = p >>> 24; if (a === 0) continue; let k = ((p & 255) * m + mapNoise[row | ((x + x0) & 255)]) / 255 | 0; if (k > m) k = m; d[i] = ((a << 24) | (second && ((p >>> 16) & 255) > 127 ? second[k] : ramp[k])) >>> 0; } }
  g.putImageData(im, x0, y0);
  ctx.drawImage(cv, x0, y0, w, h, x0 * 2, y0 * 2, w * 2, h * 2);
}
const grey = (v) => { const g = Math.round(255 * clamp(v)); return `rgb(${g},${g},${g})`; };
/** light v on something of the first or (second = true) of the second colour; only inside a lightMap with two ramps */
export const inkOf = (v, second) => { const g = Math.round(255 * clamp(v)); return `rgb(${g},${g},${second ? 255 : 0})`; };
/**
 * A cloth over the ground x0 … x1, z0 … z1 (metres), its height above `floor` is h(x, z), light(x, z, n) = 0 … 1.
 * Painted from far to near in strips, so that a wave hides what lies behind it. Only for use inside lightMap.
 */
export function relief(g, V, { x0, x1, z0, z1, floor = 0, h, light, nx = 46, nz = 64, near = 1.9, hem = null }) {
  const e = 0.012, row = (v) => { const z = lerp(z0, z1, v); return Array.from({ length: nx + 1 }, (_, i) => { const x = lerp(x0, x1, i / nx), y = h(x, z), n = unitOf([-(h(x + e, z) - y) / e, 1, -(h(x, z + e) - y) / e]); return { p: V.p(x, floor + y, z), v: light(x, z, n, y) }; }); };
  let far = row(1);
  for (let j = nz - 1; j >= 0; j--) {
    const goal = row((j / nz) ** near), from = far, tall = Math.max(...goal.map((q, i) => Math.abs(q.p[1] - from[i].p[1]))), cuts = Math.min(8, Math.max(1, Math.round(tall / 12)));
    for (let c = 1; c <= cuts; c++) { const next = c === cuts ? goal : goal.map((q, i) => ({ p: [lerp(from[i].p[0], q.p[0], c / cuts), lerp(from[i].p[1], q.p[1], c / cuts)], v: lerp(from[i].v, q.v, c / cuts) }));
    const a = next[0].p[0], b = next[nx].p[0], style = g.createLinearGradient(a, 0, b, 0);
    let last = 0; next.forEach((q, i) => { last = Math.max(last, clamp((q.p[0] - a) / (b - a || 1))); style.addColorStop(last, grey((q.v + far[i].v) / 2)); });
    g.beginPath(); far.forEach((q, i) => (i ? g.lineTo(q.p[0], q.p[1] - 1) : g.moveTo(q.p[0], q.p[1] - 1))); for (let i = nx; i >= 0; i--) g.lineTo(next[i].p[0], next[i].p[1] + 2.5); g.closePath(); g.fillStyle = style; g.fill();
    far = next; }
  }
  // the end that hangs over the edge towards us
  if (hem) { const n = 40, top = Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); return { x, y: floor + h(x, z0) }; }), a = V.p(x0, floor, z0), b = V.p(x1, floor, z0), style = g.createLinearGradient(a[0], 0, b[0], 0); for (let i = 0; i <= 80; i++) style.addColorStop(i / 80, grey(hem.light(lerp(x0, x1, i / 80)))); g.beginPath(); top.forEach(({ x, y }, i) => { const q = V.p(x, y, z0); if (i) g.lineTo(q[0], q[1] - 2); else g.moveTo(q[0], q[1] - 2); }); top.slice().reverse().forEach(({ x, y }) => { const q = V.p(x, y - hem.drop(x), z0); g.lineTo(q[0], q[1]); }); g.closePath(); g.fillStyle = style; g.fill(); }
}
export const SHEETS = ['#1d1650', '#33296f', '#51438f', '#7c68ac', '#b28db4', '#e8ae9c', '#ffd49a', '#fff0c6'];

// ---------- you make your bed: seen from its foot, bent over it, the phone between ear and shoulder ----------
const flatHand = (c, k, dir) => { // a hand lying on the cloth, fingers towards us, seen a little from above. dir −1 = the hand at our left
  const F = [[-34, 8, -44, 74, 11], [-12, 14, -15, 96, 12], [12, 14, 15, 92, 12], [33, 8, 43, 70, 10]], skin = { fill: '#c98866', light: [-1, -0.4], lit: '#ffdcae', shade: '#7c4a58' };
  c.save(); c.scale(k * dir, k); c.rotate(-0.12);
  solid(c, limb([[-36, -8], [-62, 14], [-72, 42]], [15, 13, 9], { n: 12 }), { ...skin, litW: 8, shadeW: 10 });
  for (const [ax, ay, bx, by, r] of F) solid(c, limb([[ax, ay], [(ax + bx) / 2 + 1, (ay + by) / 2], [bx, by]], [r * 1.12, r, r * 0.8], { n: 12 }), { ...skin, litW: 8, shadeW: 10 });
  solid(c, blob([[-46, -44], [-50, 6], [-38, 26], [0, 32], [38, 24], [48, 2], [42, -44]], 0.8), { ...skin, litW: 26, shadeW: 30 });
  c.restore();
};
/**
 * V = the camera, at = [x, z] where you stand, hands = [[x, z], [x, z]] on the bed (its height: bed), nod 0…1, lift 0…1 = shoulder at the phone, call 0…1 = somebody talks,
 * edge = far edge of the bed on the screen, from left to right: it hides your legs
 */
export function youMakingBed(ctx, V, t, { at = [0, 1.7], hands, bed = 0.6, nod = 0, lift = 1, call = 0, sway: sw = 0, edge } = {}) {
  const [bx, bz] = at, p = (x, y, z) => V.p(bx + x + sw * (y - 0.6), y - 0.03 * nod, bz + z), q = (x, y, z = 0) => p(x, y, z).slice(0, 2), k = p(0, 1.2, 0)[2], up = 0.055 * lift;
  const coat = { fill: '#d6942f', light: [-1, -0.4], lit: '#ffe08c', shade: '#5b3350' };
  const arm = ([hx, hz], side) => { const S = [side * 0.215, 1.19 + (side > 0 ? up : 0), 0], W = [hx - bx, bed + 0.085, hz - bz + 0.12], M = [lerp(S[0], W[0], 0.52) + side * 0.13, lerp(S[1], W[1], 0.44) + 0.02, lerp(S[2], W[2], 0.5)], a = p(...S), b = p(...M), c = p(...W); return { a, b, c, limb: limb([a, b, c].map((v) => v.slice(0, 2)), [0.098 * a[2], 0.08 * b[2], 0.058 * c[2]], { n: 30 }) }; };
  const L0 = arm(hands[0], -1), R0 = arm(hands[1], 1);
  const back = blob([q(-0.19, 0.6), q(-0.25, 0.98), q(-0.31, 1.13), q(-0.285, 1.27), q(-0.16, 1.375), q(0.0, 1.41), q(0.15, 1.405 + up * 0.5), q(0.285, 1.3 + up), q(0.325, 1.17 + up * 0.6), q(0.26, 0.98), q(0.2, 0.6)], 0.9);
  const above = poly([[-200, -200], [2120, -200], [2120, edge.at(-1)[1]], ...edge.slice().reverse(), [-200, edge[0][1]]]);
  const sleeves = () => { for (const [A, side] of [[L0, -1], [R0, 1]]) {
    solid(ctx, A.limb, { ...coat, litW: 0.055 * k, shadeW: 0.1 * k });
    const [x0, y0] = q(side * 0.19, 1.2 + (side > 0 ? up : 0)); clipTo(ctx, A.limb, () => { // the sleeve grows out of the shoulder, without a seam
      ctx.fillStyle = gradR(ctx, x0, y0, 0.19 * k, [0, side < 0 ? '#e9b75a' : '#c98a35'], [0.5, rgba(side < 0 ? '#e2a944' : '#cf8f33', 0.95)], [1, rgba('#d6942f', 0)]); ctx.fillRect(x0 - 0.2 * k, y0 - 0.2 * k, 0.4 * k, 0.4 * k); });
    for (const [u, w] of [[0.8, 0.05], [1, 0.036]]) { const m = [lerp(A.a[0], A.b[0], u), lerp(A.a[1], A.b[1], u)]; line(ctx, curveOpen([[m[0] - w * k, m[1] - 0.012 * k], [m[0], m[1] + 0.012 * k], [m[0] + w * k * 0.7, m[1]]], 6), '#7c4640', 0.006 * k, { a: 0.55 }); }
  } };
  clipTo(ctx, above, () => {
    solid(ctx, back, { ...coat, litW: 0.1 * k, shadeW: 0.36 * k });
    clipTo(ctx, back, () => { const a = q(0, 0.66), b = q(0.02, 1.12); speck(ctx, a[0], a[1], b[0], b[1], '#3a1f4c', 0.95); }); // the shade under your chest
    sleeves();
  });
  clipTo(ctx, poly([[-200, 1400], [-200, edge[0][1]], ...edge, [2120, edge.at(-1)[1]], [2120, 1400]]), sleeves);
  for (const [[hx, hz], A, side] of [[hands[0], L0, -1], [hands[1], R0, 1]]) {
    const h = V.p(hx, bed + 0.03, hz), { c } = A; ctx.save(); ctx.translate(h[0], h[1]); flatHand(ctx, h[2] * 0.00104, side); ctx.restore();
    const cuff = limb([[c[0] - 0.05 * c[2], c[1] + 0.035 * c[2]], [c[0] + 0.05 * c[2], c[1] + 0.035 * c[2]]], [0.03 * c[2], 0.03 * c[2]], { n: 8 }); solid(ctx, cuff, { fill: '#c5842c', light: [-1, -0.5], lit: '#ffe08e', litW: 0.02 * k, shade: '#5b3350', shadeW: 0.03 * k });
  }
  // the hood lies on the neck
  const hood = blob([q(-0.19, 1.22), q(-0.175, 1.34), q(-0.03, 1.415), q(0.13, 1.385 + up * 0.4), q(0.2, 1.27 + up * 0.5), q(0.02, 1.15)], 0.95); solid(ctx, hood, { fill: '#e8a93a', light: [-1, -0.5], lit: '#ffe9a4', litW: 0.06 * k, shade: '#7c4640', shadeW: 0.13 * k });
  const hi = blob([q(-0.145, 1.2), q(-0.13, 1.3), q(-0.01, 1.355), q(0.11, 1.32), q(0.15, 1.2), q(0.0, 1.12)], 0.95); fill(ctx, hi, '#6b3a4c');
  // the phone, wedged between ear and shoulder: its back is dark, its lit side lights ear, hood and shoulder
  const H = [0.0 + 0.045 * lift, 1.225 - 0.035 * nod, -0.2], ph = p(H[0] + 0.172, H[1] + 0.01 + up * 0.4, -0.18), pk = ph[2], tilt = -0.42 - 0.1 * lift + 0.04 * nod + 0.015 * Math.sin(t * 2.2);
  wash(ctx, ph[0], ph[1], 0.4 * pk, '#46c6ee', 0.36 * (0.75 + 0.25 * call));
  ctx.save(); ctx.translate(ph[0], ph[1]); ctx.rotate(tilt); solid(ctx, rrect(-0.024 * pk, -0.12 * pk, 0.07 * pk, 0.235 * pk, 0.017 * pk), { fill: '#232466', light: [1, -0.3], lit: '#7f8ae0', litW: 0.012 * pk, shade: '#0a0a2e', shadeW: 0.03 * pk }); fill(ctx, rrect(-0.04 * pk, -0.11 * pk, 0.021 * pk, 0.215 * pk, 0.01 * pk), '#d6f9ff'); fill(ctx, circ(0.024 * pk, -0.092 * pk, 0.011 * pk), '#0a0a2e'); ctx.restore();
  // the head: hair from above, still in the shape of the pillow
  const h = p(...H), hk = h[2] * 1.2; ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(0.3 + 0.08 * lift + 0.06 * nod + 0.012 * Math.sin(t * 1.4)); const m = (pts) => pts.map(([a, b, ...r]) => [a * hk, b * hk, ...r]);
  solid(ctx, blob(m([[0.106, -0.03], [0.134, -0.042], [0.142, 0.0], [0.128, 0.045], [0.102, 0.05]]), 0.9), { fill: '#b97460', light: [1, -0.1], lit: '#bdf1ff', litW: 0.012 * hk, shade: '#7c4a58', shadeW: 0.02 * hk });
  const tuft = (pts) => fill(ctx, blob(m(pts), 0.8), '#1a1750'); const w = 0.006 * Math.sin(t * 2.6);
  tuft([[0.02, -0.128], [0.05, -0.172 + w], [0.1, -0.178 + w], [0.142, -0.148 + w, 1], [0.108, -0.142], [0.082, -0.102]]); tuft([[0.055, -0.115], [0.1, -0.142 + w], [0.146, -0.128], [0.168, -0.092 + w, 1], [0.136, -0.098], [0.104, -0.066]]); tuft([[-0.03, -0.13], [-0.012, -0.168 + w], [0.034, -0.186 + w, 1], [0.022, -0.156], [0.034, -0.126]]);
  const hair = blob(m([[-0.12, 0.0], [-0.11, -0.076], [-0.062, -0.128], [0.01, -0.142], [0.078, -0.118], [0.118, -0.056], [0.12, 0.022], [0.094, 0.092], [0.05, 0.13], [-0.004, 0.142], [-0.056, 0.128], [-0.1, 0.076]]), 0.95); solid(ctx, hair, { fill: '#221d5e', light: [-1, -0.35], lit: '#a893d2', litW: 0.055 * hk, shade: '#0c0932', shadeW: 0.12 * hk });
  clipTo(ctx, hair, () => { for (let i = 0; i < 17; i++) { const a = -2.9 + i * 0.37; line(ctx, curveOpen(m([[0.02 + 0.012 * Math.cos(a), -0.05 + 0.01 * Math.sin(a)], [0.02 + 0.075 * Math.cos(a + 0.28), -0.05 + 0.08 * Math.sin(a + 0.28)], [0.02 + 0.17 * Math.cos(a + 0.42), -0.05 + 0.2 * Math.sin(a + 0.42)]]), 8), i % 3 ? '#0d0a38' : '#554f9c', 0.0046 * hk, { a: 0.62 }); } });
  line(ctx, curveOpen(m([[-0.121, 0.03], [-0.117, -0.03], [-0.098, -0.092], [-0.05, -0.133]]), 10), '#ffdca0', 0.009 * hk, { a: 0.95 }); line(ctx, curveOpen(m([[0.121, 0.012], [0.112, 0.062], [0.078, 0.112]]), 8), '#7fe4fb', 0.007 * hk, { a: 0.85 });
  ctx.restore();
  // somebody talks
  for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1, r = (0.05 + 0.13 * u) * pk; ctx.save(); ctx.globalAlpha *= call * Math.sin(Math.PI * u) * 0.95; ctx.beginPath(); ctx.strokeStyle = '#b4efff'; ctx.lineWidth = 0.012 * pk; ctx.lineCap = 'round'; ctx.arc(ph[0] + 0.02 * pk, ph[1] - 0.11 * pk, r, -1.35, -0.1); ctx.stroke(); ctx.restore(); }
}

// =====================================================================================================================
// THE TOWER OF BLANKETS under your bed: folded cloth of everybody before you, older and older the deeper it lies
// =====================================================================================================================
const PX32 = 720, WIDE32 = 1.96, DEEP32 = 1.62;
const PATCHES = ['#d58f7c', '#8f7cc4', '#e2b076', '#5f66b4', '#c59cbc', '#7e8fae', '#b9798e', '#e6c6a0'];
const CLOTHS = { // colour, number of folds, what is woven into it. (0, 0) = upper left corner, w × h in px
  ticking: ['#d9cbe2', 1, (c, w, h) => { for (let x = 10; x < w; x += 58) { line(c, [[x, -9], [x, h + 9]], '#6f78c0', 11); line(c, [[x + 18, -9], [x + 18, h + 9]], '#a99cd0', 4); } for (let x = 150; x < w; x += 290) { fill(c, circ(x, h * 0.5, 13), '#6b5a9c'); fill(c, circ(x - 3, h * 0.5 - 3, 7), '#e9d8e4'); } }],
  patchwork: ['#c59cbc', 2, (c, w, h) => { const s = h / 2; for (let i = 0; i * s < w; i++) for (let j = 0; j < 2; j++) { const col = PATCHES[Math.floor(rn(i * 5 + j * 11 + 3) * 8)], x = i * s, y = j * s; fill(c, rrect(x, y, s, s, 0), col); if ((i + j) % 3 === 0) for (let d = 1; d < 5; d++) line(c, [[x + d * s / 5, y], [x + d * s / 5, y + s]], '#f3dcc0', 4, { a: 0.5 }); if ((i * 2 + j) % 5 === 1) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) fill(c, circ(x + (a + 0.5) * s / 3, y + (b + 0.5) * s / 3, 6), '#f6e0c4'); line(c, [[x + 5, y + 5], [x + s - 5, y + 5], [x + s - 5, y + s - 5]], '#fbe9d2', 2.4, { dash: [9, 7], a: 0.8 }); } }],
  plaid: ['#7a6cc0', 3, (c, w, h) => { for (let x = 30; x < w; x += 150) { c.globalAlpha *= 0.55; fill(c, rrect(x, -5, 54, h + 10, 0), '#e6b67c'); c.globalAlpha /= 0.55; line(c, [[x + 92, -5], [x + 92, h + 5]], '#f7dfb6', 5, { a: 0.8 }); line(c, [[x + 104, -5], [x + 104, h + 5]], '#3d3488', 7, { a: 0.8 }); } for (let y = 12; y < h; y += h / 3) line(c, [[0, y], [w, y]], '#3d3488', 8, { a: 0.55 }); }],
  knit: ['#d9a27a', 2, (c, w, h) => { for (let y = 8; y < h; y += 17) { const p = []; for (let x = 0; x <= w; x += 15) p.push([x, y + ((x / 15) % 2 ? 7 : -7)]); line(c, p, y % 51 < 17 ? '#7a4f86' : '#f2d1a8', 4.4, { a: 0.6 }); } }],
  diamonds: ['#4d4498', 2, (c, w, h) => { const s = h / 2; for (let j = 0; j < 2; j++) for (let x = 0; x < w; x += s * 1.3) { const cy = (j + 0.5) * s; fill(c, poly([[x, cy], [x + s * 0.52, cy - s * 0.42], [x + s * 1.04, cy], [x + s * 0.52, cy + s * 0.42]]), '#eeb583'); fill(c, poly([[x + s * 0.24, cy], [x + s * 0.52, cy - s * 0.22], [x + s * 0.8, cy], [x + s * 0.52, cy + s * 0.22]]), '#8a4f8c'); } }],
  felt: ['#9a6f9e', 2, (c, w, h) => { for (let x = 60; x < w; x += 190) { const y = h * 0.5; line(c, Array.from({ length: 30 }, (_, i) => { const a = i * 0.36, r = 5 + i * 1.55; return [x + r * Math.cos(a), y + r * Math.sin(a) * 0.86]; }), '#f0c79a', 9); fill(c, blob([[x + 74, y - 34], [x + 112, y], [x + 74, y + 34], [x + 88, y]], 0.8), '#f0c79a'); } }],
  weave: ['#cfa676', 2, (c, w, h) => { const s = 34; for (let y = 0, j = 0; y < h; y += s, j++) for (let x = (j % 2) * s - s; x < w; x += 2 * s) { fill(c, rrect(x + 2, y + 3, s * 2 - 4, s * 0.8, 7), '#e6c08c'); line(c, [[x + 6, y + s * 0.42], [x + 2 * s - 8, y + s * 0.42]], '#a87c5c', 3, { a: 0.6 }); } }],
  stripes: ['#b98a9c', 3, (c, w, h) => { for (let x = 0, i = 0; x < w; i++) { const d = 16 + 40 * rn(i * 3 + 2); fill(c, rrect(x, -5, d, h + 10, 0), ['#6a58a8', '#e3b47e', '#a5688a', '#f1d6b0', '#8a86c4'][i % 5]); x += d + 10; } }],
  reeds: ['#b9976c', 3, (c, w, h) => { for (let i = 0; i < 90; i++) { const y = h * rn(i * 7), x = w * rn(i * 13); line(c, [[x, y], [x + 260, y + 6 * (rn(i) - 0.5)]], rn(i * 5) > 0.5 ? '#ddbf8a' : '#7d5f5c', 5, { a: 0.8 }); } for (let x = 40; x < w; x += 130) line(c, [[x, -5], [x + 5, h + 5]], '#6d4f5c', 7); }],
  fur: ['#83606a', 1, (c, w, h) => { for (let i = 0; i < 620; i++) { const x = w * rn(i * 3 + 1), y = h * rn(i * 7 + 5), l = 24 + 26 * rn(i * 11); line(c, [[x, y], [x + 7 * (rn(i * 17) - 0.2), y + l]], ['#a98078', '#5d4258', '#c79c86'][i % 3], 4.6, { a: 0.75 }); } }],
  hide: ['#6c4c62', 1, (c, w, h) => { for (let i = 0; i < 12; i++) fill(c, blob([[w * rn(i * 9) - 60, h * rn(i * 5)], [w * rn(i * 9), h * rn(i * 5) - 34], [w * rn(i * 9) + 80, h * rn(i * 5) + 6], [w * rn(i * 9) + 10, h * rn(i * 5) + 34]], 0.9), i % 2 ? '#8b6a72' : '#523a58'); for (let i = 0; i < 260; i++) { const x = w * rn(i * 3 + 7), y = h * rn(i * 5 + 2); line(c, [[x, y], [x + 3, y + 17]], '#a27c78', 3.4, { a: 0.5 }); } }],
};
// from your mattress downwards: [cloth, height in metres, whose it is]
const FIRST32 = [['ticking', 0.3, 'YOU'], ['patchwork', 0.27, 'YOUR MOTHER'], ['plaid', 0.24, 'HER MOTHER'], ['knit', 0.22, 'HER MOTHER'], ['diamonds', 0.23, 'HER MOTHER'], ['stripes', 0.2, 'HER MOTHER'], ['felt', 0.2, 'HER MOTHER'], ['weave', 0.17, 'HER MOTHER'], ['patchwork', 0.2, 'HER MOTHER'], ['reeds', 0.17, 'HER MOTHER'], ['fur', 0.24, 'HER MOTHER'], ['weave', 0.16, 'HER MOTHER'], ['hide', 0.2, 'HER MOTHER'], ['reeds', 0.15, 'HER MOTHER'], ['fur', 0.24, 'HER MOTHER'], ['hide', 0.18, 'HER MOTHER']];
export const TOWER = (() => {
  const all = []; let y = 0.58;
  for (let i = 0; i < 46; i++) { const [cloth, th, who] = FIRST32[i] ?? [['hide', 'reeds', 'fur', 'weave', 'hide', 'fur'][i % 6], 0.15 + 0.09 * rn(i * 3), null]; all.push({ i, cloth, th, who, y1: y, y0: y - th, dx: i ? 0.05 * (rn(i * 7 + 1) - 0.5) - 0.012 : 0, dz: i ? 0.05 * (rn(i * 5 + 3) - 0.5) : 0 }); y -= th * (i ? 0.97 : 1); }
  return Object.assign(all, { foot: y });
})();
const mip = (key, w, h, paint, level) => (level ? plate(`${key} /${1 << level}`, Math.max(2, w >> level), Math.max(2, h >> level), (c) => { const from = mip(key, w, h, paint, level - 1); c.imageSmoothingQuality = 'high'; c.drawImage(from, 0, 0, Math.max(2, w >> level), Math.max(2, h >> level)); }) : plate(key, w, h, paint));
/** One folded cloth from the front (in shade, light only grazes it) or from its sunny left side */
function paintCloth(c, name, w, h, side) {
  const [colour, folds, pattern] = CLOTHS[name], n = side ? folds * 2 : folds, bar = h / n, shapes = Array.from({ length: n }, (_, i) => rrect(4 + 9 * rn(i * 3 + h), i * bar + 1, w - 8 - 18 * rn(i * 5 + h), bar - 1.5, Math.min(bar * 0.48, 46)));
  const shaggy = name === 'fur' || name === 'hide';
  if (shaggy) { shapes[0] = poly([...Array.from({ length: 90 }, (_, i) => [6 + (w - 12) * i / 89, 3 + 9 * rn(i * 3)]), ...Array.from({ length: 150 }, (_, i) => [w - 6 - (w - 12) * i / 149, h - (i % 2 ? 3 : 24) - 9 * rn(i * 5)])]); shapes.length = 1; }
  shapes.forEach((s, i) => { const y0 = i * (shaggy ? 0 : bar), hb = shaggy ? h : bar;
    fill(c, s, colour); clipTo(c, s, () => {
      c.save(); pattern(c, w, h); c.restore();
      if (!side) { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, 0, 0, w, 0, '#c0a0c4', [0.12, '#8a77b8'], [0.5, '#6d5fae'], [1, '#544a9c']); c.fillRect(0, 0, w, h); c.restore(); }
      else { c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = grad(c, 0, 0, w, 0, '#f0b592', [1, '#fff0d8']); c.fillRect(0, 0, w, h); c.restore(); }
      speck(c, 0, y0 + hb + 4, 0, y0 + hb * 0.3, side ? '#7a3f63' : '#17113f', side ? 0.75 : 0.95); speck(c, 0, y0 - 3, 0, y0 + hb * 0.42, side ? '#fff0c4' : '#ffbf96', side ? 0.9 : 0.42);
      if (!side) speck(c, -20, 0, 250, 0, '#ffcf9a', 0.95);
    });
    line(c, [[20, y0 + 4], [w - 26, y0 + 4]], side ? '#fff3cf' : '#f0b48e', side ? 5 : 3.4, { a: side ? 0.9 : 0.5, cap: 'round' });
  });
}
const label32 = (who) => plate(`3 tower label ${who}`, 640, 190, (c) => {
  const s = poly([[6, 8], [634, 4], [636, 182], [320, 187], [4, 184]]); solid(c, s, { fill: '#f3dcc6', light: [-1, -0.4], lit: '#fff4d8', litW: 90, shade: '#a884ac', shadeW: 120 });
  for (const y of [16, 174]) line(c, [[16, y], [624, y]], '#8d6fa4', 4, { dash: [15, 11] });
  type(c, who, 320, who === 'YOU' ? 134 : 124, { size: who === 'YOU' ? 112 : 84, font: 'sans', weight: 800, col: '#2a1f66', align: 'center', track: 0.02 });
});
/** V = camera, from … to = the layers that can be seen; tags = their labels are sewn on */
export function tower(ctx, V, { from = 0, to = TOWER.length, tags = true } = {}) {
  const X0 = -WIDE32 / 2, Z0 = -0.04, seen = TOWER.slice(from, to).filter((l) => { const a = V.p(X0, l.y1, Z0), b = V.p(X0, l.y0, Z0); return a[1] < 1180 && b[1] > -120; });
  if (!seen.length) return;
  const a = seen[0].y1, b = seen.at(-1).y0;
  face(ctx, V, [[X0 + 0.03, a, Z0 + 0.03], [-X0 - 0.03, a, Z0 + 0.03], [-X0 - 0.03, b, Z0 + 0.03], [X0 + 0.03, b, Z0 + 0.03]], '#120d38'); if (V.x < X0) face(ctx, V, [[X0 + 0.03, a, Z0 + 0.03], [X0 + 0.03, a, Z0 + DEEP32], [X0 + 0.03, b, Z0 + DEEP32], [X0 + 0.03, b, Z0 + 0.03]], '#3f2752');
  for (const l of seen.slice().reverse()) {
    const c = V.p(X0, (l.y0 + l.y1) / 2, Z0), lv = Math.max(0, Math.min(4, Math.floor(Math.log2(PX32 / c[2]) + 0.35))), H = Math.round(l.th * PX32), n = Math.max(3, Math.min(14, Math.round(c[2] / 55)));
    if (V.x < X0 + l.dx) hang(ctx, V, mip(`3 cloth side ${l.cloth} ${H}`, Math.round(DEEP32 * PX32), H, (g, w, h) => paintCloth(g, l.cloth, w, h, true), lv), (u, v) => [X0 + l.dx, l.y1 - v * l.th, Z0 + l.dz + DEEP32 * (1 - u)], n);
    hang(ctx, V, mip(`3 cloth front ${l.cloth} ${H}`, Math.round(WIDE32 * PX32), H, (g, w, h) => paintCloth(g, l.cloth, w, h, false), lv), (u, v) => [X0 + l.dx + WIDE32 * u, l.y1 - v * l.th, Z0 + l.dz], n);
    if (tags && l.who && c[2] > 200) { const s = l.i ? 0.44 : 0.4, x = X0 + 0.34 + 0.1 * (l.i % 2) + 0.05 * rn(l.i * 3), y = l.y1 - l.th * (l.i ? 0.5 : 0.72) + s * 0.15; hang(ctx, V, label32(l.who), (u, v) => [x + s * u, y - s * 0.3 * v - 0.008 * Math.sin(u * 3), Z0 + l.dz - 0.012], 3); }
  }
}
/** A picture on a moving cloth: at(u, v) = point in space, tone(u) = −1 dark … 1 light, seen(u) = 0…1 which of two pictures shows there */
export function flagCloth(ctx, V, [im, later], at, { n = 60, tone, seen } = {}) {
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, src = later && seen(u) > 0.5 ? later : im, one = { width: src.width, height: src.height };
    const [a, b, c, d] = [[i / n, 0], [(i + 1) / n, 0], [i / n, 1], [(i + 1) / n, 1]].map(([x, y]) => V.p(...at(x, y))), s = one.width / n;
    if (Math.max(a[0], b[0], c[0], d[0]) < -60 || Math.min(a[0], b[0], c[0], d[0]) > 1980) continue;
    ctx.save(); ctx.transform((b[0] - a[0] + d[0] - c[0]) / 2 / s, (b[1] - a[1] + d[1] - c[1]) / 2 / s, (c[0] - a[0]) / one.height, (c[1] - a[1]) / one.height, a[0], a[1]);
    const w = Math.min(s + 1.5, one.width - i * s); ctx.drawImage(src, i * s, 0, w, one.height, 0, 0, w, one.height);
    const k = tone ? tone(u) : 0; if (Math.abs(k) > 0.02) { ctx.fillStyle = k < 0 ? rgba('#2a1a62', -k * 0.62) : rgba('#fff0c0', k * 0.42); ctx.fillRect(0, 0, w, one.height); }
    ctx.restore();
  }
}
/** Lettering on cloth. lines = [[text, y, size, font], …] */
export const bannerPlate = (key, w, h, colours, lines) => plate(`3 banner ${key}`, w, h, (c) => {
  fill(c, rrect(0, 0, w, h, 0), colours[0]); speck(c, 0, h, 0, h * 0.3, colours[1], 0.6); speck(c, w, 0, w * 0.4, 0, colours[1], 0.5); speck(c, 0, 0, w * 0.5, 0, colours[2], 0.7);
  for (const y of [h * 0.05, h * 0.95]) line(c, [[0, y], [w, y]], colours[1], h * 0.012, { a: 0.8 }); line(c, [[w - 12, 0], [w - 12, h]], colours[1], 7, { a: 0.8 });
  for (const [s, x, y, size, font] of lines) type(c, s, x, y, { size, font: font ?? 'serif', col: '#241a5c', align: 'left', weight: font === 'sans' ? 800 : 400 });
});

// =====================================================================================================================
// THE NURSERY YOU WERE A CHILD IN: wallpaper with three framed certificates, and on the floor what nobody ever praised
// =====================================================================================================================
export const NURSERY = { wall: 3, left: -2.5, right: 2.7, high: 3.0 };
export const FRAMED = [['ALGEBRA', -1.0, 1.76, -0.025], ['SPELLING', 0.02, 1.83, 0.02], ['CHESS', 1.03, 1.74, -0.018]].map(([word, x, y, r]) => ({ word, x, y, r, w: 0.86, h: 0.62 }));
/** A certificate in its frame, 900 × 650 px. bare: only the sheet */
export const certificate = (word) => plate(`3 certificate ${word}`, 900, 650, (c) => {
  solid(c, rrect(4, 4, 892, 642, 7), { fill: '#a8683c', light: [-1, -0.6], lit: '#ffcb8a', litW: 30, shade: '#4e2a4c', shadeW: 46 }); fill(c, rrect(34, 34, 832, 582, 2), '#4b2a4e');
  const s = rrect(42, 42, 816, 566, 1); fill(c, s, '#ecd8ca'); clipTo(c, s, () => { speck(c, 860, 620, 420, 250, '#a48ab8', 0.7); speck(c, 40, 40, 420, 320, '#fff8e2', 0.8); });
  wire(c, rrect(66, 66, 768, 518, 2), '#8d6fa4', 5); wire(c, rrect(78, 78, 744, 494, 2), '#8d6fa4', 2);
  for (const [x, y, a] of [[78, 78, 0], [822, 78, 1], [822, 572, 2], [78, 572, 3]]) { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 2); line(c, curveOpen([[0, 74], [44, 62], [62, 44], [74, 0]], 8), '#8d6fa4', 4); fill(c, circ(26, 26, 8), '#8d6fa4'); c.restore(); }
  type(c, word, 450, 300, { size: word.length > 7 ? 138 : 150, font: 'serif', col: '#241a5c', align: 'center' }); line(c, [[206, 338], [694, 338]], '#8d6fa4', 4);
  for (const [y, w] of [[392, 330], [432, 250]]) line(c, Array.from({ length: 30 }, (_, i) => [450 - w / 2 + w * i / 29 - 90, y + 6 * Math.sin(i * 1.3 + y)]), '#6d5a9c', 4.4, { a: 0.8 });
  c.save(); c.translate(664, 470); for (const s of [-1, 1]) solid(c, poly([[s * 8, 40], [s * 58, 26], [s * 70, 122], [s * 42, 104], [s * 24, 128]]), { fill: '#7a5fb4', light: [-1, -0.4], lit: '#c4aee0', litW: 10, shade: '#3f3080', shadeW: 16 });
  solid(c, poly(Array.from({ length: 36 }, (_, i) => { const a = i * Math.PI / 18, r = i % 2 ? 78 : 67; return [r * Math.cos(a), r * Math.sin(a)]; })), { fill: '#f0b144', light: [-1, -0.6], lit: '#fff0b0', litW: 26, shade: '#a8613c', shadeW: 34 }); wire(c, circ(0, 0, 52), '#a8613c', 3); type(c, 'A', 0, 28, { size: 82, font: 'serif', col: '#4b2a4e', align: 'center' }); c.restore();
});
/** Where the window lies on the wall: four panes, slanted. (u, v) → [x, y] on the wall */
const lightAt33 = (u, v) => [-1.72 + 2.0 * u + 0.42 * v, 2.66 - 1.5 * v - 0.22 * u];
const wallpaper = () => plate('3 wallpaper', 2600, 1560, (c) => { // 500 px = 1 metre, x from −2.6, top 3.05
  const X = (x) => (x + 2.6) * 500, Y = (y) => (3.05 - y) * 500;
  const stars = (col, a) => { for (let i = 0; i < 27; i++) for (let j = 0; j < 14; j++) { const x = 50 + i * 100, y = 56 + j * 116 + (i % 2) * 58; c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(0.3 * Math.sin(i * 3 + j)); if ((i + j * 2) % 3 === 0) { fill(c, poly(Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 7 : 17; return [r * Math.cos(g), r * Math.sin(g)]; })), col); } else if ((i + j * 2) % 3 === 1) { fill(c, circ(0, 0, 14), col); c.globalCompositeOperation = 'source-over'; } else line(c, [[-12, 6], [0, -12], [12, 6]], col, 6); c.restore(); } };
  const paper = (base, stripe, star) => { c.fillStyle = base; c.fillRect(0, 0, 2600, 1560); for (let i = 0; i < 26; i += 2) { c.fillStyle = stripe; c.fillRect(i * 100, 0, 100, 1560); } stars(star, 0.9); };
  paper('#5b4d9c', '#64559f', '#8574ba');
  speck(c, 2600, 0, 900, 700, '#1d1650', 0.95); speck(c, 1300, 1600, 1300, 900, '#1d1650', 0.9); speck(c, 1300, -40, 1300, 330, '#2c2368', 0.75);
  // the low sun through the window
  const M = (u, v) => { const [x, y] = lightAt33(u, v); return [X(x), Y(y)]; }; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = gradR(c, ...M(0.45, 0.5), 900, [0, 'rgba(255,140,80,.34)'], [1, 'rgba(255,120,80,0)']); c.fillRect(0, 0, 2600, 1560); c.restore();
  for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.48, 1], [0.53, 0.54, 1, 1]]) { const s = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); clipTo(c, s, () => { paper('#e79f86', '#eeac8c', '#ffd6a6'); speck(c, ...M(0, 0.1), ...M(1, 0.9), '#ffe2a6', 0.85); }); }
});
/** The paper behind a frame has never seen the sun: its colours are as strong as on the first day */
const dots33 = (c, col) => { for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { c.save(); c.translate(56 + a * 88, 50 + b * 104 + (a % 2) * 40); fill(c, (a + b) % 2 ? circ(0, 0, 13) : poly(Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 7 : 17; return [r * Math.cos(g), r * Math.sin(g)]; })), col); c.restore(); } };
const fresh = (i) => plate(`3 fresh paper ${i}`, 430, 310, (c) => { c.fillStyle = '#8a68cf'; c.fillRect(0, 0, 430, 310); for (let k = 0; k < 5; k += 2) { c.fillStyle = '#9a7ada'; c.fillRect(k * 100 + 10, 0, 100, 310); } dots33(c, '#ecdcff'); speck(c, 430, 310, 160, 80, '#6a56a4', 0.6);
  const f = FRAMED[i], K0 = 430 / (f.w * 0.965), M = (u, v) => { const [x, y] = lightAt33(u, v), a = x - f.x, b = f.y - y, co = Math.cos(f.r), si = Math.sin(f.r); return [215 + (a * co - b * si) * K0, 155 + (a * si + b * co) * K0]; };
  for (const [u0, v0, u1, v1] of [[0, 0, 0.48, 0.46], [0.53, 0, 1, 0.46], [0, 0.54, 0.48, 1], [0.53, 0.54, 1, 1]]) { const q = poly([M(u0, v0), M(u1, v0), M(u1, v1), M(u0, v1)]); clipTo(c, q, () => { c.save(); c.globalAlpha *= 0.9; c.fillStyle = '#cf6680'; c.fillRect(0, 0, 430, 310); c.restore(); for (let k = 0; k < 5; k += 2) { c.fillStyle = 'rgba(224,128,136,.6)'; c.fillRect(k * 100 + 10, 0, 100, 310); } dots33(c, '#ffe2a0'); speck(c, 0, 0, 430, 310, '#ffb98a', 0.6); }); }
  wire(c, rrect(3, 3, 424, 304, 0), '#5b4a94', 5); });
const flatIm = (ctx, V, im, x, y, w, h, z, r = 0) => { const co = Math.cos(r), si = Math.sin(r); hang(ctx, V, im, (u, v) => { const a = (u - 0.5) * w, b = (0.5 - v) * h; return [x + a * co - b * si, y + a * si + b * co, z]; }, 6); };
/** V = camera; gone(i) = 0 … 1: certificate i has left its nail; sun 0 … 1 */
export function childRoom(ctx, V, t, { gone = () => 0, glint = () => 0 } = {}) {
  const { wall, left } = NURSERY;
  ctx.fillStyle = '#1d174f'; ctx.fillRect(-80, -80, 2080, 1240);
  hang(ctx, V, wallpaper(), (u, v) => [-2.6 + 5.2 * u, 3.05 - 3.12 * v, wall], 12);
  // floor boards, dark, and on them the long band of sun
  const FL = [[left, 0, -1.4], [4.4, 0, -1.4], [4.4, 0, wall], [left, 0, wall]]; face(ctx, V, FL, [[0, 0, wall], [0, 0, -0.6], '#4a3a78', '#33285f', '#1a1444'], [[[-1.6, 0, wall], [1.2, 0, wall - 1.4], '#8a5f8c', 0.7]]);
  for (let i = 0; i < 19; i++) { const x = left + i * 0.36; const a = V.cut([[x, 0, -1.4], [x + 0.012, 0, -1.4], [x + 0.012, 0, wall], [x, 0, wall]]); if (a.length > 2) fill(ctx, poly(a.map((p) => p.slice(0, 2))), 'rgba(18,12,52,.6)'); }
  face(ctx, V, [[left, 0, wall - 0.02], [4, 0, wall - 0.02], [4, 0.13, wall - 0.02], [left, 0.13, wall - 0.02]], '#7d6bb0', [[[2.6, 0, wall], [0, 0, wall], '#2b2160', 0.9]]); face(ctx, V, [[left, 0.13, wall - 0.03], [4, 0.13, wall - 0.03], [4, 0.142, wall - 0.03], [left, 0.142, wall - 0.03]], '#c6a8cc');
  FRAMED.forEach((f, i) => { const g = gone(i), n = V.p(f.x, f.y + f.h / 2 + 0.012, wall - 0.01);
    if (g > 0) { flatIm(ctx, V, fresh(i), f.x, f.y, f.w * 0.965, f.h * 0.955, wall - 0.004, f.r); solid(ctx, circ(n[0], n[1] + 0.05 * n[2], 0.011 * n[2]), { fill: '#d9b27c', light: [-1, -1], lit: '#fff0c4', litW: 0.006 * n[2], shade: '#6b4060', shadeW: 0.008 * n[2] }); }
    else { const s = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => V.p(f.x + a * f.w + 0.06, f.y - b * f.h - 0.045, wall - 0.004).slice(0, 2)); fill(ctx, poly(s), 'rgba(20,12,60,.5)'); flatIm(ctx, V, certificate(f.word), f.x, f.y, f.w, f.h, wall - 0.03, f.r); const c = V.p(f.x + 0.205, f.y - 0.14, wall - 0.04), gl = glint(i); if (gl > 0) { wash(ctx, c[0], c[1], 0.42 * c[2], '#ffcf6a', 0.75 * gl); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2, r0 = 0.1 * c[2], r1 = (0.12 + 0.07 * gl * (k % 2 ? 0.6 : 1)) * c[2]; line(ctx, [[c[0] + r0 * Math.cos(a), c[1] + r0 * Math.sin(a)], [c[0] + r1 * Math.cos(a), c[1] + r1 * Math.sin(a)]], '#fff0b8', 0.011 * c[2], { a: gl }); } } }
  });
  void t;
}
/** One certificate on its way: e 0 … 1 from its nail to the light at `to` (a point in space) */
export function liftedFrame(ctx, V, i, e, to) {
  const f = FRAMED[i], p = [lerp(f.x, to[0], e), lerp(f.y, to[1], e) + 0.2 * Math.sin(Math.PI * e), lerp(NURSERY.wall - 0.05, to[2], e)], s = lerp(1, 0.34, E.in(e)), r = f.r + 0.5 * e * (i - 0.6), ya = 0.9 * e, co = Math.cos(r), si = Math.sin(r);
  hang(ctx, V, certificate(f.word), (u, v) => { const a = (u - 0.5) * f.w * s, b = (0.5 - v) * f.h * s, x = a * co - b * si, y = a * si + b * co; return [p[0] + x * Math.cos(ya), p[1] + y, p[2] - x * Math.sin(ya)]; }, 8);
  return V.p(...p);
}
// ---------- a child's shoe, untied, seen from the floor: 1300 × 800 px, the sole stands on y = 700 ----------
export const openShoe = () => plate('3 open shoe', 1300, 860, (c) => {
  const cloth = { fill: '#c98a34', light: [-1, -0.7], lit: '#ffe094', shade: '#4f2a52' }, L1 = [-1, -0.7];
  // inside of the shaft, dark
  fill(c, blob([[760, 170], [860, 96], [1010, 78], [1126, 120], [1140, 220], [980, 270], [820, 250]], 0.9), '#2a1746');
  // tongue
  solid(c, blob([[640, 330], [700, 180], [770, 70], [850, 34], [906, 70], [880, 190], [800, 330]], 0.9), { ...cloth, fill: '#b87a36', litW: 40, shadeW: 60 });
  // upper: toe to the left
  const up = blob([[110, 640, 0.4], [120, 540], [190, 450], [330, 404], [520, 376], [650, 316], [730, 214], [776, 160, 0.6], [850, 206], [960, 214], [1080, 172], [1146, 118, 0.6], [1190, 250], [1204, 440], [1196, 640, 0.6]], 0.85); solid(c, up, { ...cloth, litW: 90, shadeW: 190 });
  clipTo(c, up, () => { speck(c, 700, 720, 620, 430, '#3a1f52', 0.7); // seams, eyelet strip
    line(c, curveOpen([[520, 376], [600, 440], [640, 540], [620, 640]], 10), '#fff0c0', 5, { dash: [16, 11], a: 0.7 }); line(c, curveOpen([[1010, 210], [986, 360], [1010, 520], [1000, 640]], 10), '#fff0c0', 5, { dash: [16, 11], a: 0.6 });
    solid(c, blob([[590, 420], [660, 330], [742, 206], [806, 226], [760, 340], [680, 470], [640, 500]], 0.8), { fill: '#a96c32', light: L1, lit: '#ffd58a', litW: 26, shade: '#4f2a52', shadeW: 40 });
    solid(c, circ(1080, 420, 74), { fill: '#e8c9a8', light: L1, lit: '#fff6dc', litW: 24, shade: '#8a608c', shadeW: 34 }); fill(c, poly(Array.from({ length: 10 }, (_, k) => { const g = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 19 : 47; return [1080 + r * Math.cos(g), 422 + r * Math.sin(g)]; })), '#5a4aa0');
  });
  // toe cap and sole of rubber
  solid(c, blob([[96, 650, 0.4], [98, 560], [160, 472], [270, 424], [356, 470], [392, 560], [386, 650, 0.4]], 0.85), { fill: '#d9bfb0', light: L1, lit: '#fff8e4', litW: 70, shade: '#6d4a80', shadeW: 110 });
  solid(c, blob([[70, 628, 0.5], [640, 616], [1222, 618, 0.5], [1240, 668], [1216, 716, 0.6], [640, 722], [92, 720, 0.6], [62, 676]], 0.7), { fill: '#d4b8ae', light: [-1, -1], lit: '#fff6dc', litW: 30, shade: '#5f4078', shadeW: 60 }); line(c, curveOpen([[84, 664], [640, 658], [1226, 662]], 8), '#7d5fa4', 9); for (let i = 0; i < 26; i++) line(c, [[110 + i * 43, 684], [118 + i * 43, 712]], '#8a6a9c', 5, { a: 0.7 });
  // eyelets
  for (const [x, y] of [[664, 392], [704, 326], [738, 262]]) { fill(c, circ(x, y, 13), '#f3dcb8'); fill(c, circ(x + 1, y + 1, 7), '#2a1746'); }
});
/** Loose laces: a = the end that something tries to lift, 0 … 1 */
export function shoeLaces(ctx, lift = 0, t = 0) { // in the units of openShoe
  const col = { fill: '#e9d3bd', light: [-1, -0.8], lit: '#fffbe8', litW: 9, shade: '#8a6494', shadeW: 13 }, lace = (pts, r = 11) => { solid(ctx, limb(pts, pts.map(() => r), { n: 46, k: 0.95 }), col); };
  const sh = (pts) => fill(ctx, limb(pts.map(([x, y]) => [x + 26, y + 16]), pts.map(() => 10), { n: 40, k: 0.95 }), 'rgba(16,8,48,.5)');
  lace([[738, 262], [668, 300], [600, 356], [560, 430]]); lace([[704, 326], [640, 360], [606, 420], [600, 470]]);
  const w = 4 * Math.sin(t * 2), a = [[560, 430], [470, 520], [400, 640], [300, 752], [170, 782], [40, 760 - 330 * lift + w], [-90 + 60 * lift, 778 - 560 * lift + w]], b = [[600, 470], [610, 600], [700, 742], [860, 786], [980, 764], [1010, 716], [930, 700], [830, 748], [770, 806], [900, 832], [1120, 822]];
  sh(a.map(([x, y]) => [x, Math.max(y, 740)])); sh(b.slice(2)); lace(a); lace(b);
  for (const [[x0, y0], [x1, y1]] of [[a.at(-2), a.at(-1)], [b.at(-2), b.at(-1)]]) { const d = Math.atan2(y1 - y0, x1 - x0); solid(ctx, limb([[x1 - 6 * Math.cos(d), y1 - 6 * Math.sin(d)], [x1 + 46 * Math.cos(d), y1 + 46 * Math.sin(d)]], [9, 8], { n: 8 }), { fill: '#7f78c4', light: [-1, -0.8], lit: '#e6e0ff', litW: 6, shade: '#3f3684', shadeW: 8 }); }
}
/** The bed nobody has made: pillow, a mountain of blanket that slides to the floor. (x, y) = its lower left corner, s px per metre, lift = a corner something tugs at */
export function unmadeBed(ctx, x, y, s, lift = 0) {
  const m = (pts) => pts.map(([a, b, ...r]) => [x + a * s, y + b * s, ...r]), wood = { fill: '#7a4c5c', light: [-1, -0.4], lit: '#ffc08a', shade: '#2a1746' };
  solid(ctx, poly(m([[0.02, -0.92], [0.1, -0.95], [0.1, 0], [0.02, 0]])), { ...wood, litW: 0.03 * s, shadeW: 0.05 * s }); solid(ctx, poly(m([[0.02, -0.36], [2.3, -0.36], [2.3, -0.2], [0.02, -0.2]])), { ...wood, litW: 0.03 * s, shadeW: 0.09 * s }); solid(ctx, poly(m([[0.02, -0.88], [0.1, -0.9], [0.1, -0.36], [0.02, -0.36]])), { ...wood, litW: 0.03 * s, shadeW: 0.04 * s });
  solid(ctx, blob(m([[0.08, -0.38, 0.4], [0.08, -0.55, 0.5], [2.3, -0.57, 0.5], [2.3, -0.38, 0.4]]), 0.5), { fill: '#b79ac0', light: [-0.8, -1], lit: '#ffe6c4', litW: 0.05 * s, shade: '#4a3782', shadeW: 0.12 * s });
  solid(ctx, blob(m([[0.12, -0.56], [0.13, -0.74], [0.28, -0.84], [0.52, -0.8], [0.64, -0.66], [0.6, -0.54], [0.36, -0.52]]), 0.9), { fill: '#c9aac4', light: [-1, -0.7], lit: '#fff0cc', litW: 0.09 * s, shade: '#5a4590', shadeW: 0.14 * s });
  const cl = { fill: '#7565b2', light: [-1, -0.8], lit: '#ffcf9e', shade: '#2a1f62' }, f = (pts, o = {}) => solid(ctx, blob(m(pts), 0.92), { ...cl, litW: 0.09 * s, shadeW: 0.2 * s, ...o });
  f([[0.62, -0.5], [0.7, -0.78], [0.96, -0.98], [1.28, -0.9], [1.6, -1.02], [1.98, -0.86], [2.3, -0.8], [2.3, -0.44], [1.5, -0.4]]); f([[0.86, -0.48], [1.0, -0.74], [1.34, -0.8], [1.66, -0.68], [1.74, -0.44], [1.3, -0.36]], { fill: '#8473bd' }); f([[1.4, -0.5], [1.62, -0.78], [2.0, -0.74], [2.3, -0.62], [2.3, -0.36], [1.7, -0.34]], { fill: '#6d5dab' });
  const u = 0.34 * lift; f([[0.72, -0.5], [0.94, -0.6], [1.18, -0.5], [1.2, -0.24], [1.1, -0.03 - u * 0.3], [0.86 - 0.1 * lift, -0.02 - u], [0.62 - 0.16 * lift, -0.05 - u * 1.5, 0.4], [0.74, -0.26]], { fill: '#8c7ac4' });
  for (const [a, b, c2, d] of [[0.82, -0.42, 0.78, -0.12], [0.98, -0.46, 0.96, -0.1], [1.42, -0.72, 1.6, -0.46], [1.86, -0.7, 2.02, -0.48], [1.12, -0.86, 1.02, -0.66]]) line(ctx, curveOpen(m([[a, b], [(a + c2) / 2 + 0.02, (b + d) / 2], [c2, d - u * 0.8]]), 8), '#2f2468', 0.014 * s, { a: 0.6 });
  for (let i = 0; i < 9; i++) fill(ctx, circ(...m([[0.92 + 0.16 * i, -0.62 - 0.12 * Math.abs(Math.sin(i * 2.2))]])[0], 0.018 * s), i % 2 ? '#e7b27c' : '#c4b2e8');
}

// =====================================================================================================================
// OUT IN THE LAST LIGHT: a meadow with two ways to the sun, and the long table on which a proof stands in stones.
// All of it is one place (metres): the ways run along AWAY, the sun stands where they end.
// =====================================================================================================================
export const AWAY = [0.1, 1]; // sideways metres for every metre into the depth
export const YOURWAY = -1.35, ITSWAY = 2.3; // where both ways cross Z = 0
export const wayAt = (x0, z, side = 0) => [x0 + AWAY[0] * z + side, 0, z];
const FAR34 = 420;
/** The sky above the hills. kind: 0 evening · 1 night · 2 morning. 2800 × 1100 px, the horizon lies at y = 900 */
const skyPlate = (kind) => plate(`3 sky ${kind}`, 2800, 1100, (c) => {
  const S = [['#2f2768', '#7d4c86', '#d97f78', '#ffc27e', '#ffe2a0'], ['#080a2c', '#111544', '#1f2768', '#343f8c', '#4a56a4'], ['#3e3c8c', '#8d74ae', '#e39c94', '#ffcb8c', '#fff0bc']][kind];
  c.fillStyle = grad(c, 0, 0, 0, 910, S[0], [0.38, S[1]], [0.7, S[2]], [0.9, S[3]], [1, S[4]]); c.fillRect(0, 0, 2800, 1100);
  speck(c, 2800, 0, 1500, 620, S[0], 0.9); speck(c, 0, 0, 500, 420, S[0], 0.7);
  if (kind === 1) for (let i = 0; i < 260; i++) fill(c, circ(2800 * rn(i * 3), 830 * rn(i * 7 + 1) ** 0.8, 1.1 + 2.2 * rn(i * 11) ** 3), rgba('#f4ecff', 0.35 + 0.65 * rn(i * 5)));
  if (kind !== 1) for (const [x, y, w, h] of [[500, 470, 900, 34], [1500, 330, 1000, 30], [1180, 610, 760, 24], [2150, 540, 900, 34], [300, 700, 520, 18], [1900, 730, 640, 18], [2500, 380, 600, 24]]) { const s = blob([[x - w / 2, y, 1], [x - w * 0.2, y - h * 0.8], [x + w * 0.1, y - h * 0.4], [x + w * 0.26, y - h], [x + w / 2, y, 1], [x, y + h * 0.5]], 0.9); fill(c, s, mixc(S[1], S[0], 0.25)); clipTo(c, s, () => speck(c, x, y + h, x, y - h * 0.7, S[3], 0.95)); }
  const hills = [['#8d5a8a', '#f2a47c', 846, 26, 0.7], ['#5f3f7c', '#d68474', 872, 20, 2.1], ['#3d2a66', '#b0687a', 890, 11, 4.0]], night = [['#232c6c', '#4a58a4', 846, 26, 0.7], ['#181f56', '#333f88', 872, 20, 2.1], ['#10153f', '#242e6c', 890, 11, 4.0]];
  for (const [col, lit, y, h, p] of kind === 1 ? night : hills) { const s = poly([...Array.from({ length: 57 }, (_, i) => [i * 50, y - h * Math.sin(i * 0.33 + p) - h * 0.5 * Math.sin(i * 0.81 + p * 2)]), [2800, 1100], [0, 1100]]); fill(c, s, col); clipTo(c, s, () => speck(c, 0, y - h, 0, y + 46, lit, 0.85)); }
});
/** day = 0 evening … 1 night … 2 morning, sun = height of the sun over the horizon in degrees */
export function farSky(ctx, V, day, sun = 2, t = 0) {
  const h = V.p(AWAY[0] * FAR34, 0, FAR34), x = h[0] - 1400, y = V.p(0, V.y, FAR34)[1] - 900, a = Math.floor(clamp(day, 0, 1.999)), m = clamp(day - a);
  ctx.drawImage(skyPlate(a), x, y); if (m > 0) { ctx.save(); ctx.globalAlpha *= m; ctx.drawImage(skyPlate(a + 1), x, y); ctx.restore(); }
  const light = 1 - clamp(1.25 - Math.abs(day - 1) * 1.6), sy = y + 884 - sun * 30;
  if (light > 0) { L34glow(ctx, h[0], sy, light, sun); }
  const moon = clamp(1 - Math.abs(day - 1) * 1.5); if (moon > 0) { const mx = h[0] - 250 + 300 * (day - 1), my = y + 722 + 150 * (day - 1) ** 2; ctx.save(); ctx.globalAlpha *= moon; wash(ctx, mx, my, 420, '#6f8ae0', 0.5); solid(ctx, circ(mx, my, 46), { fill: '#e7e4f0', light: [-1, -0.4], lit: '#fffdf2', litW: 26, shade: '#8f8fc4', shadeW: 34 }); for (const [a1, b1, r] of [[-12, -7, 8], [14, 12, 11], [7, -20, 5]]) fill(ctx, circ(mx + a1, my + b1, r), 'rgba(150,150,205,.5)'); ctx.restore(); }
  void t; return [h[0], sy];
}
const L34glow = (ctx, x, y, a, sun) => { const up = clamp((sun + 2.2) / 1.6); wash(ctx, x, y, 1150, '#ff9a4e', 0.42 * a * (0.5 + 0.5 * up), { core: 0.3 }); grainLight(ctx, x, y, 620, '#ffe2a0', 0.85 * a * up, { sy: 0.8 }); if (sun > -2.4) { ctx.save(); ctx.beginPath(); ctx.rect(-80, -80, 2080, y + sun * 30 + 4 + 80); ctx.clip(); fill(ctx, circ(x, y, 66), rgba('#fff8dc', a)); ctx.restore(); } };
/** The meadow in the backlight; both ways are trodden into it. near = where the grass begins: outside the window of the workshop it is far */
export function meadow(ctx, V, t, a = 1, near = 1.1) {
  if (a <= 0) return;
  const hy = V.p(0, 0, FAR34)[1], sx = V.p(AWAY[0] * FAR34, 0, FAR34)[0]; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = grad(ctx, 0, hy - 2, 0, 1120, '#f0a56e', [0.05, '#c97a6a'], [0.2, '#7c4a74'], [0.5, '#46306c'], [1, '#1c1546']); ctx.fillRect(-80, hy - 2, 2080, 1200);
  clipTo(ctx, rrect(-80, hy - 2, 2080, 1200, 0), () => { grainLight(ctx, sx, hy + 10, 900, '#ffcf86', 0.9, { sy: 0.24 }); speck(ctx, 960, 1130, 960, hy + 120, '#120c36', 0.9); });
  for (const x0 of [YOURWAY, ITSWAY]) { const q = V.cut([wayAt(x0, -1.5, -0.62), wayAt(x0, -1.5, 0.62), wayAt(x0, FAR34, 0.62), wayAt(x0, FAR34, -0.62)]); if (q.length < 3) continue; const s = poly(q.map((p) => p.slice(0, 2))); fill(ctx, s, grad(ctx, 0, hy, 0, 1100, '#ffe0a0', [0.1, '#eaa379'], [0.36, '#a96a80'], [1, '#54397c'])); clipTo(ctx, s, () => speck(ctx, 960, hy, 960, 980, '#ffdf9e', 0.8)); }
  // grass: the light comes from behind, only the tips burn
  for (let i = 210; i >= 0; i--) { const z = near + 26 * (i / 210) ** 1.7, x = V.x + (rn(i * 7) - 0.5) * (2.6 + z * 1.6) + AWAY[0] * z, off = (x0) => Math.abs(x - x0 - AWAY[0] * z) < 0.68; if (off(YOURWAY) || off(ITSWAY)) continue; const [px, py, k] = V.p(x, 0, z), h = (0.16 + 0.16 * rn(i * 3)) * k; if (px < -80 || px > 2000) continue; for (let j = -1; j < 2; j++) { const b = 0.05 * k * j, s = 0.02 * k * Math.sin(t * 1.4 + i + j); line(ctx, [[px + b, py + 2], [px + b * 1.5 + s, py - h * (1 - 0.2 * Math.abs(j))]], z < 5 ? '#241a52' : '#5b3a68', Math.max(1.4, 0.014 * k)); line(ctx, [[px + b * 1.32 + s * 0.7, py - h * 0.68], [px + b * 1.5 + s, py - h * (1 - 0.2 * Math.abs(j))]], '#ffcf8a', Math.max(1, 0.009 * k), { a: 0.75 }); } }
  ctx.restore();
}
const OLDER = [['d3rose', 'bun', 0.97], ['d3navy', 'short', 1.02], ['d3lilac', 'long', 0.95], ['d3tweed', 'short', 1], ['d3clay', 'bun', 0.94], ['d3sage', 'curly', 0.99], ['d3tweed', 'long', 0.95], ['d3clay', 'short', 0.98], ['d3rose', 'long', 0.92], ['d3sage', 'short', 0.96], ['d3clay', 'curly', 0.93], ['d3tweed', 'bun', 0.9], ['d3clay', 'long', 0.93], ['d3sage', 'short', 0.92], ['d3tweed', 'short', 0.9], ['d3clay', 'bun', 0.9]];
const SKINS34 = [['#d79a78', '#ffd6a8', '#8a5358'], ['#7a4a4a', '#c98a72', '#3a2342'], ['#bd8770', '#f6cda2', '#6f4358'], ['#8f5d4e', '#dba27e', '#4a2c46']].map(([f, l, s]) => ({ fill: f, lit: l, shade: s, dark: '#2a1c3c', line: s }));
/** One of those before you, in the backlight: a dark shape with burning edges */
const forebear = (i) => { const [wear, hair, hh] = OLDER[i % OLDER.length], q = i < 3 ? 1.5 : 0.8; return plate(`3 forebear ${i}`, 420 * q, 680 * q, (c) => {
  c.scale(q, q); const who = (g) => K.person(g, 220, 650, 548 * hh, 1.7 * i, { wear, hair, dir: -1, light: [0.5, -0.8], rim: '#ffe0a0', rimA: 1, skin: SKINS34[i % 4], ph: i }); who(c);
  c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = grad(c, 0, 90, 0, 660, 'rgba(38,22,78,.66)', [1, 'rgba(24,14,60,.86)']); c.fillRect(0, 0, 420, 680); c.restore(); }); };
/** They stand behind each other up to the sun, n of them; from is the depth of the first */
export function forebears(ctx, V, t, { from = 2.5, n = 15, grow = 1.27 } = {}) {
  const S = V.p(AWAY[0] * FAR34, 0, FAR34), row = Array.from({ length: n }, (_, i) => from * grow ** i);
  for (let i = n - 1; i >= 0; i--) { const [x, y, k, d] = V.p(...wayAt(YOURWAY, row[i], 0.1 * Math.sin(i * 2.1))); if (d < 0.5 || x < -700 || x > 2500) continue;
    const s = (1.72 / 548) * k, im = forebear(i), q = i < 3 ? 1.5 : 0.8, far = [x + (x - S[0]) * 0.9, y + (y - S[1]) * 0.9];
    fill(ctx, poly([[x - 0.16 * k, y - 0.01 * k], [x + 0.2 * k, y - 0.01 * k], [far[0] + 0.42 * k, far[1]], [far[0] - 0.36 * k, far[1]]]), 'rgba(18,10,48,.5)');
    ctx.save(); ctx.translate(x, y + 0.02 * k); ctx.rotate(0.006 * Math.sin(t * 0.9 + i)); ctx.scale(s / q, s / q); ctx.drawImage(im, -220 * q, -650 * q); ctx.restore();
    if (i > 3) { ctx.save(); ctx.globalAlpha *= Math.min(0.5, (i - 3) * 0.05); wash(ctx, x, y - 0.9 * k, 1.1 * k, '#ffb870', 0.7); ctx.restore(); } }
}

// ---------- the stones of the proof ----------
const SIGN34 = { // strokes in a box of −0.5 … 0.5, y downwards
  all: [[[-0.4, -0.5], [0, 0.5], [0.4, -0.5]], [[-0.24, -0.1], [0.24, -0.1]]], is: [[[-0.28, -0.5], [0.3, -0.5], [0.3, 0.5], [-0.28, 0.5]], [[0.3, 0], [-0.16, 0]]], then: [[[-0.48, 0], [0.46, 0]], [[0.18, -0.28], [0.46, 0], [0.18, 0.28]]],
  and: [[[-0.38, 0.42], [0, -0.42], [0.38, 0.42]]], or: [[[-0.38, -0.42], [0, 0.42], [0.38, -0.42]]], not: [[[-0.42, -0.16], [0.42, -0.16], [0.42, 0.26]]], eq: [[[-0.4, -0.16], [0.4, -0.16]], [[-0.4, 0.16], [0.4, 0.16]]], proves: [[[-0.3, -0.5], [-0.3, 0.5]], [[-0.3, 0], [0.42, 0]]],
  x: [[[-0.34, -0.36], [0.34, 0.4]], [[0.34, -0.36], [-0.34, 0.4]]], y: [[[-0.34, -0.4], [0, 0.04]], [[0.34, -0.4], [-0.2, 0.5]]], one: [[[-0.2, -0.28], [0.04, -0.48], [0.04, 0.48]]], less: [[[0.34, -0.38], [-0.34, 0], [0.34, 0.38]]], plus: [[[-0.38, 0], [0.38, 0]], [[0, -0.38], [0, 0.38]]], zero: [Array.from({ length: 17 }, (_, i) => [0.28 * Math.cos(i * TAU / 16), 0.44 * Math.sin(i * TAU / 16)])],
  p: [[[-0.24, -0.34], [-0.24, 0.52]], Array.from({ length: 13 }, (_, i) => [-0.24 + 0.5 * Math.sin(i * Math.PI / 12), -0.1 - 0.24 * Math.cos(i * Math.PI / 12)])], in: [Array.from({ length: 13 }, (_, i) => [0.3 - 0.62 * Math.sin(i * Math.PI / 12), -0.42 * Math.cos(i * Math.PI / 12)]), [[-0.28, 0], [0.24, 0]]],
};
const PAIRS34 = [['all', 'x'], ['is', 'y'], ['x', 'less'], ['p', 'then'], ['and', 'one'], ['not', 'p'], ['zero', 'eq'], ['or', 'x'], ['proves', 'p'], ['in', 'y'], ['plus', 'one'], ['then', 'all'], ['eq', 'x'], ['less', 'y'], ['is', 'zero'], ['p', 'and']];
export const STONE = { w: 0.2, h: 0.4, d: 0.055 }; // half sizes
const NIGHT34 = { fill: '#5a62a8', lit: '#bfe6ff', shade: '#161a4c' }, DAY34 = { fill: '#8a78b2', lit: '#ffdca2', shade: '#2c2260' };
/** pose = { x, z, turn, fall (radians, towards us), drop (height over the table) }, night 0…1 */
export function stone34(ctx, V, i, pose, { night = 0, shadeTo = null, glow: g = 0 } = {}) {
  const { w, h, d } = STONE, c = boxCorners([pose.x, h + (pose.drop ?? 0), pose.z], [w, h, d], [-(pose.fall ?? 0), pose.turn ?? 0, 0], [0, -h, -d]), m = { fill: mixc(DAY34.fill, NIGHT34.fill, night), lit: mixc(DAY34.lit, NIGHT34.lit, night), shade: mixc(DAY34.shade, NIGHT34.shade, night) }, k = V.p(pose.x, h, pose.z);
  if (k[3] < 0.35) return;
  if (shadeTo) boxShade(ctx, V, c, shadeTo, rgba('#0d0834', 0.5));
  solidBox(ctx, V, c, m, night > 0.5 ? [-0.3, 0.9, 0.2] : [-0.8, 0.42, 0.44], { grain: 0.55, on: (side, q) => {
    if (side === 2 || side === 4) { const a = V.p(...q[0]), b = V.p(...q[2]); speck(ctx, a[0], a[1], b[0], b[1], night > 0.5 ? '#e8f8ff' : '#fff0c0', 0.6); }
    if (side > 1) return; // both broad sides carry the signs
    const mid = [0, 1, 2].map((n) => (q[0][n] + q[2][n]) / 2), U = [0, 1, 2].map((n) => (q[1][n] - q[0][n]) / (2 * w) * (side ? 1 : 1)), D = [0, 1, 2].map((n) => (q[0][n] - q[3][n]) / (2 * h)), col = mixc('#fbe6cf', '#e2f4ff', night), thick = 0.034;
    onPlane(ctx, V, mid, U, D, (n) => { n.lineCap = 'round'; n.lineJoin = 'round'; n.strokeStyle = col; const draw = (name, y) => { n.lineWidth = thick; for (const s of SIGN34[name]) { n.beginPath(); s.forEach(([a, b], j) => (j ? n.lineTo(a * 0.2, y + b * 0.2) : n.moveTo(a * 0.2, y + b * 0.2))); n.stroke(); } }; const [a, b] = PAIRS34[i % PAIRS34.length]; n.globalAlpha *= side ? 0.55 : 0.95; draw(a, -0.2); draw(b, 0.2); n.lineWidth = 0.012; n.globalAlpha *= 0.7; n.beginPath(); n.moveTo(-w + 0.04, 0); n.lineTo(w - 0.04, 0); n.stroke(); n.strokeRect(-w + 0.022, -h + 0.022, 2 * w - 0.044, 2 * h - 0.044); });
  } });
  if (g > 0) { const p = V.p(pose.x, h * 1.1, pose.z); wash(ctx, p[0], p[1], 0.9 * p[2], '#49c8f0', 0.6 * g); }
}
/** Where a stone is missing: only its outline blinks */
export function missing34(ctx, V, pose, a) { if (a <= 0) return; const { w, h, d } = STONE, c = boxCorners([pose.x, h, pose.z], [w, h, d], [0, pose.turn ?? 0, 0]), q = c.slice(0, 4).map((p) => V.p(...p)); if (q[0][3] < 0.4) return; const k = q[0][2]; ctx.save(); ctx.globalAlpha *= a; fill(ctx, poly(q.map((p) => p.slice(0, 2))), 'rgba(90,214,246,.13)'); for (let i = 0; i < 4; i++) line(ctx, [q[i].slice(0, 2), q[(i + 1) % 4].slice(0, 2)], '#8fe9ff', Math.max(2.4, 0.014 * k), { dash: [0.05 * k, 0.04 * k] }); ctx.restore(); }
/** The board at the end of the row: an empty box, and nothing else decides */
export function verdict(ctx, V, X, Z, t, { tick = 0, lit = 0, night = 0, shake: sh = 0, s = 0.46 } = {}) {
  const f = V.p(X, 0, Z), k = f[2]; if (f[3] < 0.3) return; ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(0.02 + sh * 0.05 * Math.sin(t * 46));
  fill(ctx, poly([[-0.05 * k, 0], [0.12 * k, 0.0], [0.62 * k, 0.12 * k], [0.4 * k, 0.15 * k]]), 'rgba(13,8,52,.5)');
  solid(ctx, rrect(-0.028 * k, -0.36 * k, 0.056 * k, 0.36 * k, 0), { fill: '#7a4c5c', light: [-1, -0.2], lit: '#ffbf8a', litW: 0.02 * k, shade: '#2a1746', shadeW: 0.03 * k }); solid(ctx, rrect(-0.15 * k, -0.035 * k, 0.3 * k, 0.045 * k, 0.01 * k), { fill: '#7a4c5c', light: [-1, -0.8], lit: '#ffbf8a', litW: 0.02 * k, shade: '#2a1746', shadeW: 0.03 * k });
  const y = -0.36 * k - s * k / 2, b = poly([[-s / 2 * k, y - s / 2 * k], [s / 2 * k, y - s * 0.51 * k], [s * 0.505 * k, y + s * 0.49 * k], [-s * 0.49 * k, y + s / 2 * k]]);
  if (lit > 0) wash(ctx, 0, y, 1.1 * k, '#ffb45e', 0.7 * lit);
  solid(ctx, b, { fill: mixc(mixc('#cdb2c4', '#8d92cc', night), '#ffe6b0', lit), light: [-1, -0.6], lit: mixc('#ffeac0', '#e6f6ff', night), litW: 0.11 * k, shade: mixc('#6a4f8e', '#343a80', night), shadeW: 0.16 * k });
  tickbox(ctx, 0, y, s * 0.6 * k, 1, { seed: 77, w: s * 0.055 * k, col: '#241a5c' }); if (tick > 0) check(ctx, 0, y, s * 0.66 * k, tick, { col: '#241a5c' });
  ctx.restore();
}
// ---------- one coin in space: it stands, spins, rolls and lies, always in true perspective, with its own long shadow ----------
const GOLD35 = { fill: '#e9a53c', lit: '#ffe39a', shade: '#a8601f', edge: '#8a4a22', mark: '#a8601f' };
/**
 * P = the point where it touches the ground, r = radius (metres). turn: its face round the upright axis (0 = it faces us and rolls sideways),
 * lean: 0 upright … π/2 it lies on its back, roll = the angle of the mark on it, sun = the way the light travels (for the shadow, null = none)
 */
export function coinInSpace(ctx, V, P, r, { turn = 0, lean = 0, roll = 0, sun = [0.34, -0.42, -0.62], floor = 0, shade = 'rgba(13,8,52,.55)', dim = 0, th = 0.16 } = {}) {
  const u = [Math.cos(turn), 0, Math.sin(turn)], n0 = [Math.sin(turn), 0, -Math.cos(turn)], cl = Math.cos(lean), sl = Math.sin(lean);
  const v = [-n0[0] * sl, cl, -n0[2] * sl], n = [n0[0] * cl, sl, n0[2] * cl], T = th * r, C = P.map((p, i) => p + v[i] * r + n[i] * T * 0.5 * sl);
  const at = (a, b, o) => [0, 1, 2].map((i) => C[i] + (u[i] * a + v[i] * b) * r + n[i] * o), ring = (o, q = 1, m = 30) => Array.from({ length: m }, (_, i) => at(q * Math.cos((i * TAU) / m), q * Math.sin((i * TAU) / m), o));
  const c = V.p(...C); if (c[3] < 0.12) return null; const R = r * c[2]; if (c[0] < -4 * R - 200 || c[0] > 2120 + 4 * R) return c;
  const front = ring(T / 2), back = ring(-T / 2), facing = [0, 1, 2].reduce((s, i) => s + n[i] * ([V.x, V.y, V.z][i] - C[i]), 0) > 0, near = facing ? front : back, o = facing ? T / 2 : -T / 2;
  if (sun && shade) face(ctx, V, hull2([...front, ...back].map((p) => { const s = shadeOf(p, sun, floor); return [s[0], s[2]]; })).map(([x, z]) => [x, floor, z]), shade);
  const flat = (list) => list.map((p) => V.p(...p).slice(0, 2)), m = dim ? { fill: mixc(GOLD35.fill, '#5a3f70', dim), lit: mixc(GOLD35.lit, '#a07a90', dim), shade: mixc(GOLD35.shade, '#30204e', dim), edge: mixc(GOLD35.edge, '#24183f', dim) } : GOLD35;
  fill(ctx, poly(hull2(flat([...front, ...back]))), m.edge);
  solid(ctx, poly(flat(near)), { fill: m.fill, light: [-0.7, -0.7], lit: m.lit, litW: R * 0.55, shade: m.shade, shadeW: R * 0.5 });
  if (R > 7) { line(ctx, flat([...ring(o, 0.74)]), m.shade, Math.max(1.2, R * 0.075), { a: 0.75, close: true }); const mk = (a, b) => { const q = Math.cos(roll), s = Math.sin(roll); return V.p(...at((facing ? 1 : 1) * (a * q - b * s), a * s + b * q, o)).slice(0, 2); }; line(ctx, [mk(-0.36, 0.0), mk(-0.08, -0.3), mk(0.42, 0.34)], m.shade, Math.max(1.6, R * 0.15), { cap: 'round' }); }
  return [...c.slice(0, 2), R, c[3]];
}
// =====================================================================================================================
// THE ROUND TABLE: a towel as a net of points that can lie flat, be folded and be crumpled, seen from the side and from
// exactly above · a robot arm and a person from above · a room that folds up · coins until nothing else can be seen
// =====================================================================================================================
const fold36 = (x) => Math.sqrt(Math.sin(x) ** 2 + 0.004), mix3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export const TOWEL = { w: 1.5, d: 1.0 };
/** Folded: fold 0 … 1 lays its left half over the right one, fold 1 … 2 the lower half over the upper one */
export function foldedAt(u, v, fold) {
  const { w, d } = TOWEL, a = clamp(fold), b = clamp(fold - 1), t1 = Math.PI * E.sio(a), t2 = Math.PI * E.sio(b);
  let x = (u - 0.5) * w, z = (v - 0.5) * d, y = 0.012 + 0.006 * Math.sin(u * 23 + v * 9) * (1 - a);
  if (u < 0.5) { const l = -x; x = -l * Math.cos(t1); y += l * Math.sin(t1) * 0.92 + 0.03 * a; }
  x -= 0.25 * w * E.sio(a);
  if (v < 0.5) { const l = -z; z = -l * Math.cos(t2); y = lerp(y, 0.1 - y, E.sio(b)) + l * Math.sin(t2) * 0.92; }
  z -= 0.25 * d * E.sio(b);
  return [x, y, z];
}
/** Crumpled: a heap of thick folds, round on top and with sharp dark valleys between them. seed makes another heap. The fourth number says how deep in a valley the point lies */
export function crumpledAt(u, v, seed = 0) {
  const s = seed * 1.7, a = (u - 0.5) * 2, b = (v - 0.5) * 2, r0 = (Math.abs(a) ** 3 + Math.abs(b) ** 3) ** (1 / 3), r = Math.min(1, r0), swirl = 1.5 * (1 - r) + 0.35 * Math.sin(s + 2 * a), q = Math.atan2(b, a) + swirl;
  const e = 0.86 * r0 ** 0.86 * (1 + 0.12 * Math.sin(3 * q + s) + 0.05 * Math.sin(5 * q + 2 * s)), top = (1 - r ** 2.4) ** 0.8;
  const w1 = 2.5 * a + 1.2 * b + 0.5 * Math.sin(2.4 * b + s) + s, w2 = 3.1 * b - 1.3 * a + 0.6 * Math.sin(2 * a + 1) + 1.1 + s * 2, f1 = fold36(w1), f2 = fold36(w2), f3 = fold36(4.6 * a - 2.4 * b + 0.6 + s);
  const y = 0.012 + top * (0.12 + 0.24 * f1 * (0.72 + 0.28 * f2) + 0.13 * f2 + 0.035 * f3) + 0.05 * (1 - top) * f3 * (1 - r ** 6);
  return [0.62 * e * Math.cos(q) + 0.05 * Math.sin(5 * b + s), y, 0.5 * e * Math.sin(q) + 0.04 * Math.sin(5 * a + s), Math.max((1 - f1) ** 3, 0.8 * (1 - f2) ** 3) * (0.35 + 0.65 * top)];
}
export const TOWELS = ['#24124c', '#4a2a68', '#7f4a7c', '#b8708a', '#dd9a8c', '#f6c396', '#ffe2b4', '#fff6dc'], STRIPE = ['#12123f', '#1d2560', '#2d3f8c', '#4460ae', '#6d8bcb', '#a9bfe2', '#dbe6f2', '#f6f8ff'];
/**
 * at(u, v) = a point of the towel in space (metres), sun = the way to the sun. dark 0 … 1 takes the light away.
 * What lies nearer to the eye hides what lies behind it. The blue border takes its colours from a second ramp.
 */
export function towelNet(ctx, V, at, { sun = [-0.72, 0.5, 0.42], nu = 44, nv = 30, dark = 0, ramp = TOWELS, stripe = STRIPE, flat = 0.0 } = {}) {
  const S = unitOf(sun), P = [], Q = []; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = at(i / nu, j / nv), q = V.p(...p); P.push(p); Q.push(q); if (q[3] > 0.1) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); } }
  if (x1 < -40 || x0 > 1960 || y1 < -40 || y0 > 1120) return;
  const tiles = [], eyeAt = [V.x, V.y, V.z], m = nu + 1, at2 = (i, j) => P[clamp(j, 0, nv) * m + clamp(i, 0, nu)];
  const tones = P.map((p, id) => { const i = id % m, j = (id - i) / m; let n = unitOf(crossed(minus(at2(i + 1, j), at2(i - 1, j)), minus(at2(i, j + 1), at2(i, j - 1)))); if (dot(n, minus(eyeAt, p)) < 0) n = n.map((k) => -k); const l = dot(n, S); return clamp((l > 0 ? 0.3 + 0.78 * l : 0.3 + 0.3 * l) + 0.1 * (p[1] / 0.45 - 0.5) + flat - 0.42 * (p[3] ?? 0)) * (1 - dark); });
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * m + i, b = a + 1, c = a + m + 1, d = a + m, far = (Q[a][3] + Q[b][3] + Q[c][3] + Q[d][3]) / 4, v = (j + 0.5) / nv; if (Math.min(Q[a][3], Q[b][3], Q[c][3], Q[d][3]) < 0.08) continue; tiles.push([far, a, b, c, d, 0, (v > 0.77 && v < 0.87) || (v > 0.13 && v < 0.23)]); }
  tiles.sort((p, q) => q[0] - p[0]);
  const box = [x0 - 6, y0 - 6, x1 + 6, y1 + 6], half = (a, b) => [(Q[a][0] + Q[b][0]) / 2, (Q[a][1] + Q[b][1]) / 2], paint = (g) => { g.lineWidth = 1.4; g.lineJoin = 'round'; for (const [, a, b, c, d, , s] of tiles) {
    const across = tones[b] + tones[c] - tones[a] - tones[d], along2 = tones[c] + tones[d] - tones[a] - tones[b], wide = Math.max(Math.abs(across), Math.abs(along2)); let col;
    if (wide < 0.06) col = inkOf((tones[a] + tones[b] + tones[c] + tones[d]) / 4, s); else { const [p, q, l0, l1] = Math.abs(across) > Math.abs(along2) ? [half(a, d), half(b, c), (tones[a] + tones[d]) / 2, (tones[b] + tones[c]) / 2] : [half(a, b), half(d, c), (tones[a] + tones[b]) / 2, (tones[c] + tones[d]) / 2]; col = g.createLinearGradient(p[0], p[1], q[0], q[1]); col.addColorStop(0, inkOf(l0, s)); col.addColorStop(1, inkOf(l1, s)); }
    g.fillStyle = col; g.strokeStyle = col; g.beginPath(); g.moveTo(Q[a][0], Q[a][1]); g.lineTo(Q[b][0], Q[b][1]); g.lineTo(Q[c][0], Q[c][1]); g.lineTo(Q[d][0], Q[d][1]); g.closePath(); g.fill(); g.stroke(); } };
  lightMap(ctx, ramp, paint, { box, other: stripe });
}
/** The shade the towel throws on the plane below it */
export function netShade(ctx, V, at, light, floor, colour = 'rgba(13,8,52,.5)') {
  const pts = []; for (let i = 0; i <= 12; i++) for (let j = 0; j <= 8; j++) { const p = at(i / 12, j / 8), s = shadeOf(p, light, floor); pts.push([p[0], p[2]], [s[0], s[2]]); }
  face(ctx, V, hull2(pts).map(([x, z]) => [x, floor, z]), colour);
}
const WOOD36 = { lit: '#e2a27c', mid: '#a5667a', low: '#573468', deep: '#2c1a4a' };
/** The round table: c = [x, y, z] of its middle, R = radius, turn = how far it has been turned. inside(ctx) draws on its top (light, shade) */
export function roundTop(ctx, V, [cx, y, cz], R, turn = 0, { inside = null, dim = 0 } = {}) {
  const ring = (r, h = 0, n = 64) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i * TAU) / n), y + h, cz + r * Math.sin((i * TAU) / n)]), d = (c) => mixc(c, '#1a1344', dim);
  const low = V.cut(ring(R, -0.085)); if (low.length > 2) { const s = poly(low.map((p) => p.slice(0, 2))); fill(ctx, s, d('#3a2154')); if (V.pitch < 1.2) { const mid = V.cut(ring(R, -0.045)); fill(ctx, poly(mid.map((p) => p.slice(0, 2))), d('#5a3565')); } }
  face(ctx, V, ring(R), [[cx - R, y, cz + 0.4 * R], [cx + R, y, cz - 0.4 * R], d(WOOD36.mid), d(WOOD36.low), d(WOOD36.deep)], [[[cx - R, y, cz + 0.3 * R], [cx - 0.1 * R, y, cz], d(WOOD36.lit), 0.8]], () => {
    const co = Math.cos(turn), si = Math.sin(turn), at = (a, b) => [cx + a * co - b * si, y, cz + a * si + b * co];
    for (let i = -3; i <= 3; i++) { const o = i * 0.34, l = Math.sqrt(Math.max(0, (0.9 * R) ** 2 - o * o)), q = V.cut([at(-l, o), at(l, o), at(l, o + 0.009), at(-l, o + 0.009)]); if (q.length > 2) fill(ctx, poly(q.map((p) => p.slice(0, 2))), 'rgba(24,12,56,.62)'); const j = 0.55 * Math.sin(i * 2.3), e = V.cut([at(j, o), at(j + 0.008, o), at(j + 0.008, o + 0.34), at(j, o + 0.34)]); if (e.length > 2 && i < 3) fill(ctx, poly(e.map((p) => p.slice(0, 2))), 'rgba(24,12,56,.5)'); }
    for (const [r, w, col] of [[0.905 * R, 0.022, 'rgba(24,12,56,.6)'], [0.985 * R, 0.014, d('#ffc995')]]) { const a = V.cut(ring(r)), b = V.cut(ring(r - w)); if (a.length > 2 && b.length > 2) { ctx.beginPath(); for (const q of [a, b]) { q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); } ctx.fillStyle = col; ctx.fill('evenodd'); } }
    for (let i = 0; i < 16; i++) { const a = turn + (i * TAU) / 16, p = V.p(cx + 0.95 * R * Math.cos(a), y, cz + 0.95 * R * Math.sin(a)); if (p[3] > 0.1) { ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.017 * p[2], 0.017 * p[2] * Math.max(0.12, Math.sin(V.pitch)), 0, 0, TAU); ctx.fillStyle = d(i % 8 ? '#d9a06c' : '#8fe9ff'); ctx.fill(); } }
    if (inside) inside(ctx);
  });
}
const SHELL36 = { fill: '#a79dcb', lit: '#fff1d8', shade: '#4d4286' }, DARK36 = { fill: '#34336a', lit: '#8c86c8', shade: '#15143a' };
/** The robot arm, from above as well as from the side: base and tip are points in space; two links, a wrist, two fingers. plane = height on which its shade falls */
export function robotArm(ctx, V, base, tip, t, { reach = 1.15, side = 1, open = 0.4, high = 0.62, light = [0.8, -0.42, -0.1], plane = 0, a = 1, only = null } = {}) {
  const dx = tip[0] - base[0], dz = tip[2] - base[2], d = Math.min(Math.hypot(dx, dz), 1.96 * reach), u = [dx / (Math.hypot(dx, dz) || 1), dz / (Math.hypot(dx, dz) || 1)], h = Math.sqrt(Math.max(0, reach * reach - (d / 2) ** 2)), wrist = [tip[0] - u[0] * 0.3, tip[1] + 0.24, tip[2] - u[1] * 0.3], el = [base[0] + (u[0] * d) / 2 - u[1] * h * side, Math.max(base[1], high), base[2] + (u[1] * d) / 2 + u[0] * h * side];
  const Q = [base, el, wrist, tip].map((p) => V.p(...p)), S = [base, el, wrist, tip].map((p) => V.p(...shadeOf(p, light, plane)).slice(0, 2)); if (Math.min(...Q.map((q) => q[3])) < 0.15) return null;
  ctx.save(); ctx.globalAlpha *= a;
  if (only !== 'arm') line(ctx, S, 'rgba(13,8,52,.42)', 0.13 * Q[2][2], { cap: 'round' });
  if (only === 'shade') { ctx.restore(); return Q[3]; }
  const L1 = [-1, -0.45], link = (p, q, r0, r1) => { const s = limb([p.slice(0, 2), q.slice(0, 2)], [r0 * p[2], r1 * q[2]], { n: 10 }); solid(ctx, s, { ...SHELL36, light: L1, litW: 0.05 * q[2], shadeW: 0.075 * q[2] }); const mx = (v) => lerp(p[0], q[0], v), my = (v) => lerp(p[1], q[1], v), n = Math.atan2(q[1] - p[1], q[0] - p[0]) + Math.PI / 2, w = 0.05 * q[2]; line(ctx, [[mx(0.2), my(0.2)], [mx(0.8), my(0.8)]], '#4d4286', 0.012 * q[2], { a: 0.6 }); for (const v of [0.24, 0.76]) line(ctx, [[mx(v) - Math.cos(n) * w, my(v) - Math.sin(n) * w], [mx(v) + Math.cos(n) * w, my(v) + Math.sin(n) * w]], DARK36.fill, 0.024 * q[2]); };
  const joint = (p, r, on = 1) => { solid(ctx, circ(p[0], p[1], r * p[2]), { ...DARK36, light: L1, litW: 0.4 * r * p[2], shadeW: 0.6 * r * p[2] }); line(ctx, Array.from({ length: 25 }, (_, i) => [p[0] + 0.62 * r * p[2] * Math.cos((i * TAU) / 24), p[1] + 0.62 * r * p[2] * Math.sin((i * TAU) / 24)]), '#6fe6ff', 0.02 * p[2], { a: on }); };
  // fingers and palm lie lowest
  const va = Math.atan2(Q[3][1] - Q[1][1], Q[3][0] - Q[1][0]), kT = Q[3][2], n = [-Math.sin(va), Math.cos(va)], f = [Math.cos(va), Math.sin(va)], at = (p, a1, b1, k) => [p[0] + f[0] * a1 * k + n[0] * b1 * k, p[1] + f[1] * a1 * k + n[1] * b1 * k];
  const w2 = Q[2][2], palm = poly([at(Q[2], 0.04, -0.09, w2), at(Q[2], 0.13, -0.105, w2), at(Q[2], 0.15, 0, w2), at(Q[2], 0.13, 0.105, w2), at(Q[2], 0.04, 0.09, w2)]);
  for (const s of [-1, 1]) { solid(ctx, limb([at(Q[2], 0.12, s * 0.085, w2), at(Q[2], 0.24, s * (0.1 + 0.05 * open), w2), at(Q[3], 0.05, s * (0.03 + 0.075 * open), kT)], [0.036 * kT, 0.034 * kT, 0.022 * kT], { n: 14 }), { ...SHELL36, light: L1, litW: 0.02 * kT, shadeW: 0.03 * kT }); fill(ctx, circ(...at(Q[2], 0.24, s * (0.1 + 0.05 * open), w2), 0.02 * w2), DARK36.fill); fill(ctx, circ(...at(Q[3], 0.045, s * (0.028 + 0.075 * open), kT), 0.017 * kT), '#8fe9ff'); }
  solid(ctx, palm, { ...DARK36, light: L1, litW: 0.03 * w2, shadeW: 0.05 * w2 });
  link(Q[1], Q[2], 0.075, 0.062); joint(Q[2], 0.088, 0.7 + 0.3 * Math.sin(t * 6)); link(Q[0], Q[1], 0.105, 0.085); joint(Q[1], 0.12, 0.8);
  ctx.restore(); return Q[3];
}
/** Somebody seen from above. at = [x, z], dir = the way he faces (angle in the plan, 0 = to the right, up = +), y0 = the floor, hands = two points in space, step = walking phase */
export function personAbove(ctx, V, [x, z], dir, t, { y0 = -1.1, hands = null, lean = 0.5, step = 0, coat = { fill: '#8d8f86', lit: '#f3e2b8', shade: '#45425c' }, skin = { fill: '#a06a54', lit: '#f0b98c', shade: '#54324c' }, hair = { fill: '#2c1e46', lit: '#b07a8c', shade: '#120c2c' }, light = [0.8, -0.42, -0.1] } = {}) {
  const F = [Math.cos(dir), Math.sin(dir)], S = [F[1], -F[0]], W = (f, s, y) => [x + F[0] * f + S[0] * s, y0 + y, z + F[1] * f + S[1] * s], p = (f, s, y) => V.p(...W(f, s, y)), q = (f, s, y) => p(f, s, y).slice(0, 2), k = p(0, 0, 1.4)[2]; if (p(0, 0, 1.7)[3] < 0.2) return;
  const sh = (list) => poly(hull2(list.map((w) => V.p(...shadeOf(w, light, y0)).slice(0, 2)))); fill(ctx, sh([W(-0.14, -0.2, 0), W(0.1, -0.2, 0), W(0.1, 0.2, 0), W(-0.14, 0.2, 0), W(0, -0.24, 1.4), W(0, 0.24, 1.4), W(0.1, 0, 1.7)]), 'rgba(13,8,52,.42)');
  const L1 = [-1, -0.4], st = Math.sin(step ?? 0), c0 = { ...coat, light: L1, litW: 0.07 * k, shadeW: 0.12 * k };
  if (step !== null) for (const s of [-1, 1]) solid(ctx, blob([q(0.2 + 0.2 * st * s, s * 0.09 - 0.04, 0.03), q(0.2 + 0.2 * st * s, s * 0.09 + 0.04, 0.03), q(-0.06 + 0.2 * st * s, s * 0.09 + 0.045, 0.03), q(-0.06 + 0.2 * st * s, s * 0.09 - 0.045, 0.03)], 0.8), { fill: '#2c2560', light: L1, lit: '#8a7fc0', litW: 0.03 * k, shade: '#120d38', shadeW: 0.05 * k });
  solid(ctx, blob([[-0.16, -0.19], [-0.17, 0.19], [0.06, 0.2], [0.12, 0], [0.06, -0.2]].map(([f, s]) => q(f, s, 0.95)), 0.9), { ...c0, fill: mixc(coat.fill, coat.shade, 0.4) });
  const f0 = 0.16 * lean, H = hands ?? [-1, 1].map((s) => W(0.24, s * 0.26, 0.95));
  H.forEach((h, i) => { const s = i ? 1 : -1, a = p(f0, s * 0.2, 1.36), b = V.p(...h), m0 = W(f0, s * 0.2, 1.36), m = V.p((m0[0] + h[0]) / 2 + S[0] * s * 0.1, (m0[1] + h[1]) / 2 - 0.06, (m0[2] + h[2]) / 2 + S[1] * s * 0.1), an = Math.atan2(b[1] - m[1], b[0] - m[0]), R = 0.052 * b[2], g = (u, v) => [b[0] + u * R * Math.cos(an) - v * R * Math.sin(an), b[1] + u * R * Math.sin(an) + v * R * Math.cos(an)], sk = { fill: skin.fill, light: L1, lit: skin.lit, shade: skin.shade };
    for (const v of [-0.7, -0.24, 0.24, 0.7]) solid(ctx, limb([g(0.5, v), g(1.9 - 0.4 * Math.abs(v), v * 1.25)], [0.27 * R, 0.21 * R], { n: 8 }), { ...sk, litW: 0.2 * R, shadeW: 0.24 * R }); solid(ctx, limb([g(-0.1, -s * 0.9), g(0.9, -s * 1.5)], [0.28 * R, 0.22 * R], { n: 8 }), { ...sk, litW: 0.2 * R, shadeW: 0.24 * R });
    solid(ctx, blob([g(-0.9, -0.62), g(0.7, -0.95), g(0.95, 0), g(0.7, 0.95), g(-0.9, 0.62)], 0.8), { ...sk, litW: 0.5 * R, shadeW: 0.6 * R });
    solid(ctx, limb([a.slice(0, 2), m.slice(0, 2), g(-0.7, 0)], [0.082 * a[2], 0.066 * m[2], 0.052 * b[2]], { n: 22 }), c0); });
  solid(ctx, blob([[-0.12, -0.15], [-0.13, 0.15], [-0.04, 0.25], [0.08, 0.2], [0.11, 0], [0.08, -0.2], [-0.04, -0.25]].map(([f, s]) => q(f + f0, s, 1.42)), 0.9), c0);
  line(ctx, [q(f0 - 0.1, 0, 1.44), q(f0 - 0.02, 0, 1.46)], coat.shade, 0.012 * k, { a: 0.6 });
  const hx = f0 * 1.9 + 0.03, nod = 0.01 * Math.sin(t * 1.7), kH = p(hx, 0, 1.66)[2]; solid(ctx, circ(...q(hx + 0.115 + nod, 0, 1.56), 0.022 * kH), { fill: skin.fill, light: L1, lit: skin.lit, litW: 0.01 * kH, shade: skin.shade, shadeW: 0.016 * kH }); for (const s of [-1, 1]) fill(ctx, circ(...q(hx - 0.005, s * 0.1, 1.56), 0.022 * kH), skin.shade);
  const head = blob([[-0.12, 0], [-0.08, 0.085], [0.02, 0.095], [0.1, 0.055], [0.115, 0], [0.1, -0.055], [0.02, -0.095], [-0.08, -0.085]].map(([f, s]) => q(hx + f + nod, s, 1.66)), 1); solid(ctx, head, { ...hair, light: L1, litW: 0.045 * kH, shadeW: 0.07 * kH }); solid(ctx, circ(...q(hx - 0.13 + nod, 0, 1.68), 0.052 * kH), { ...hair, light: L1, litW: 0.03 * kH, shadeW: 0.04 * kH }); line(ctx, [q(hx + 0.1 + nod, 0.01, 1.7), q(hx - 0.02, 0.018, 1.72), q(hx - 0.09, 0, 1.7)], hair.lit, 0.008 * kH, { a: 0.5 });
}
/** Four walls that fold up round the table like the sides of a box. b = [x0, x1, z0, z1], up(i) 0 … 1 for left, far, right, near */
export function foldedRoom(ctx, V, [x0, x1, z0, z1], floor, high, up, { door = [-0.42, 0.42, 2.05] } = {}) {
  const c = (z0 + z1) / 2, sides = [[[x0, z1], [x0, z0], [-1, 0], '#33276e', '#241a56'], [[x0, z1], [x1, z1], [0, 1], '#5d4890', '#3b2d74'], [[x1, z0], [x1, z1], [1, 0], '#c98683', '#6d4a80'], [[x1, z0], [x0, z0], [0, -1], '#46377e', '#2a1f5c']];
  sides.forEach(([[ax, az], [bx, bz], n, lit, low], i) => { const u = up(i); if (u <= 0) return; const a = Math.PI / 2 * Math.min(1.06, u), out = high * Math.cos(a), h = high * Math.sin(a), P0 = (s, v) => [lerp(ax, bx, s) + n[0] * out * v, floor + h * v, lerp(az, bz, s) + n[1] * out * v];
    face(ctx, V, [P0(0, 0), P0(1, 0), P0(1, 1), P0(0, 1)], [P0(0.5, 0), P0(0.5, 1), low, lit], [[P0(0.5, 1), P0(0.5, 0.1), mixc(lit, '#ffd9a4', i === 2 ? 0.6 : 0.25), i === 2 ? 0.7 : 0.4]], () => {
      const bar = (v0, v1, col) => { const q = V.cut([P0(0, v0), P0(1, v0), P0(1, v1), P0(0, v1)]); if (q.length > 2) fill(ctx, poly(q.map((p) => p.slice(0, 2))), col); }; bar(0, 0.045, mixc(low, '#120b38', 0.5)); bar(0.045, 0.055, mixc(lit, '#ffe0b0', 0.4));
      if (i === 2) { const s0 = (c + door[0] - z0) / (z1 - z0), s1 = (c + door[1] - z0) / (z1 - z0), v1 = door[2] / high, q = (p0, p1, v, col) => { const r = V.cut([P0(p0, 0), P0(p1, 0), P0(p1, v), P0(p0, v)]); if (r.length > 2) fill(ctx, poly(r.map((p) => p.slice(0, 2))), col); }; q(s0 - 0.03, s1 + 0.03, v1 + 0.03, '#ffd9a4'); q(s0, s1, v1, '#170f3c'); } });
    const e = V.cut([P0(0, 1), P0(1, 1), P0(1, 0.985), P0(0, 0.985)]); if (e.length > 2) fill(ctx, poly(e.map((p) => p.slice(0, 2))), mixc(lit, '#ffe6b8', 0.6)); });
  // the corners of the room lie in shade
  for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) { const a = V.p(x, floor, z), b = V.p(x, floor + high, z), u = Math.min(up(0), up(1), up(2), up(3)); if (u > 0.9 && b[3] > 0.1) line(ctx, [a.slice(0, 2), b.slice(0, 2)], '#170f3c', 3, { a: 0.55 * seg(u, 0.9, 1) }); }
}
// ---------- coins, more and more of them, until the towel has gone ----------
export const HEAP36 = Array.from({ length: 170 }, (_, i) => { const g = i / 169, big = 0.3 + 0.62 * g ** 0.5, r = i === 0 ? 0.04 : big * Math.sqrt(rn(i * 7 + 3)) * 0.98, a = TAU * rn(i * 11 + 5), H = 0.1 + 0.66 * g ** 0.8, q = r / big; return { x: r * 1.12 * Math.cos(a), z: r * 0.92 * Math.sin(a), y: i === 0 ? 0.13 : 0.03 + H * (1 - q * q) ** 0.9, tilt: 0.16 + 0.3 * q + 0.16 * rn(i * 3), away: a, r: 0.135 + 0.02 * rn(i * 5) }; });
/** when(i) = the moment coin i lands, c = [x, y, z] middle of the heap on the table. dim 0 … 1 = the light goes */
export function coinHeap(ctx, V, [cx, cy, cz], t, when, { dim = 0, sun = [-0.72, 0.5, 0.42], drop = 0.34, from = 2.7, turn = 0 } = {}) {
  const co = Math.cos(turn), si = Math.sin(turn);
  const S = unitOf(sun), list = []; for (let i = 0; i < HEAP36.length; i++) { const w = when(i); if (t < w - drop) continue; const c = HEAP36[i], u = seg(t, w - drop, w), up = (1 - u * u) * from + (u >= 1 ? 0.05 * Math.abs(Math.sin((t - w) * 16)) * Math.exp(-(t - w) * 9) : 0), P0 = [cx + c.x * co - c.z * si, cy + c.y + up, cz + c.x * si + c.z * co], roll = (1 - u) * (5 + 4 * rn(i)); list.push([V.depth(...P0), P0, c, roll, u]); }
  if (!list.length) return; list.sort((a, b) => b[0] - a[0]);
  const N = 18, d = (c) => mixc(c, '#231a58', dim);
  for (const [far, P0, c, roll] of list) { if (far < 0.25) continue; const tl = c.tilt + roll, n = [Math.sin(tl) * Math.cos(c.away + turn), Math.cos(tl), Math.sin(tl) * Math.sin(c.away + turn)], a = unitOf(crossed(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n)), b = crossed(n, a), th = 0.036, eye = minus([V.x, V.y, V.z], P0), face0 = dot(n, eye) > 0 ? 1 : -1, ring = (o, q = 1) => Array.from({ length: N }, (_, j) => { const w = (j * TAU) / N, ca = c.r * q * Math.cos(w), sa = c.r * q * Math.sin(w); return V.p(P0[0] + a[0] * ca + b[0] * sa + n[0] * o, P0[1] + a[1] * ca + b[1] * sa + n[1] * o, P0[2] + a[2] * ca + b[2] * sa + n[2] * o).slice(0, 2); });
    const near = ring((th / 2) * face0), back = ring((-th / 2) * face0), l = clamp(0.5 + 0.62 * dot(n, S) * face0), R = c.r * V.F / far;
    fill(ctx, poly(back.map(([x, y]) => [x + 0.05 * R, y + 0.07 * R])), 'rgba(40,14,50,.5)'); fill(ctx, poly(hull2([...near, ...back])), d(mixc('#6a3440', '#a8622e', l))); fill(ctx, poly(near), d(mixc('#c07a34', '#ffd982', l)));
    if (R > 10) { const inner = ring((th / 2) * face0, 0.74); line(ctx, inner, d(mixc('#8a4c34', '#c98a3c', l)), Math.max(1.2, 0.06 * R), { close: true }); line(ctx, near.slice(7, 13), d(mixc('#e2a65c', '#fff3c4', l)), Math.max(1.4, 0.07 * R), { a: 0.9 }); } }
}

// =====================================================================================================================
// THE SLOPE (3.26 to 3.28, reused by station 4 for its edge of light): terraces with fields, crest far and high, valley near and low.
// u = 0 in the valley … 1 on the crest. Everything is a pure function of the camera and of the line where the light ends.
// =====================================================================================================================
export const SLOPE = { z0: 8, z1: 62, top: 26, wide: 70 };
const slopeZ = (u) => lerp(SLOPE.z0, SLOPE.z1, u);
const swell = (X, Z) => 0.5 * Math.sin(X * 0.16 + Z * 0.07) + 0.3 * Math.sin(X * 0.31 - Z * 0.11 + 1.7);
/** The hill is highest at X = 7 and falls away to both sides */
const crown = (X) => 1 - 0.3 * Math.min(1.4, ((X - 7) / 60) ** 2) - 0.018 * Math.sin(X * 0.13 + 1) - 0.01 * Math.sin(X * 0.31);
export const slopeY = (X, u) => (u <= 0 ? 0.12 * swell(X, slopeZ(u)) : SLOPE.top * crown(X) * u ** 1.32 + swell(X, slopeZ(u)) * Math.sin(Math.PI * Math.min(1, u)) + 0.12 * swell(X, slopeZ(u)));
/** A point on the slope: X to the right, u up the slope, h metres above the ground */
export const onSlope = (X, u, h = 0) => [X, slopeY(X, u) + h, slopeZ(u)];
/** How far the light has come down at X: `edge` is the height of its line, a ridge on our side throws the bumps */
export const lightAt = (X, edge) => edge + 0.05 * Math.sin(X * 0.071 + 0.8) + 0.032 * Math.sin(X * 0.17 + 2.1) + 0.012 * Math.sin(X * 0.43);
const STEPS = [-0.22, 0.02, 0.15, 0.28, 0.41, 0.53, 0.65, 0.77, 0.885, 1], BANK = 1.15;
const stepU = (j, X) => (j === 0 || j === STEPS.length - 1 ? STEPS[j] : STEPS[j] + 0.016 * Math.sin(X * 0.09 + j * 1.9) + 0.009 * Math.sin(X * 0.23 + j));
const SHADED = ['#2c2566', '#352c70', '#272060', '#3d3277', '#31296c', '#443579', '#2a2a68'];
const SUNNY = ['#eeb083', '#f7d38c', '#dd9580', '#e6bd7e', '#ffdc9c', '#cf8c93', '#d8b274'];
const FIELDS = [];
for (let j = STEPS.length - 2; j >= 0; j--) {
  let x = -SLOPE.wide - 6 * rn(j * 3 + 1);
  for (let c = 0; x < SLOPE.wide; c++) {
    const w = lerp(9, 21, rn(j * 17 + c * 5 + 2)), lean = [(rn(j * 7 + c) - 0.5) * 5, (rn(j * 7 + c + 1) - 0.5) * 5], n = 6;
    const up = (v, X) => { const a = stepU(j, X), b = stepU(j + 1, X); return [X, slopeY(X, lerp(a, b, v)) + BANK * (1 - v), slopeZ(lerp(a, b, v))]; };
    const at = (s, v) => up(v, lerp(x + lean[0] * v, x + w + lean[1] * v, s));
    const rows = rn(j * 5 + c * 3) < 0.55 ? Array.from({ length: 9 }, (_, i) => Array.from({ length: n }, (_, q) => at((i + 0.6) / 9.4, 0.04 + (q / (n - 1)) * 0.92))) : Array.from({ length: 6 }, (_, i) => Array.from({ length: n }, (_, q) => at(0.02 + (q / (n - 1)) * 0.96, (i + 0.6) / 6.2)));
    FIELDS.push({ j, tone: Math.floor(rn(j * 11 + c * 7 + 4) * 7), rows, crop: rn(j * 13 + c) < 0.72, w, mid: at(0.5, 0.5),
      out: [...Array.from({ length: n }, (_, i) => at(i / (n - 1), 0)), ...Array.from({ length: n }, (_, i) => at(1 - i / (n - 1), 1))],
      bank: [...Array.from({ length: n }, (_, i) => at(i / (n - 1), 0)), ...Array.from({ length: n }, (_, i) => { const q = at(1 - i / (n - 1), 0); return [q[0], q[1] - BANK, q[2]]; })],
      bushes: Array.from({ length: 5 }, (_, i) => [rn(j * 19 + c * 3 + i), 0.55 + 0.75 * rn(j * 23 + c + i * 5)]).filter(([, r]) => r > 0.86).map(([s, r]) => [at(s, 0), r]) });
    x += w;
  }
}
const seenOn = (q) => { let [a, b, c, d] = [1e9, -1e9, 1e9, -1e9]; for (const [x, y] of q) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); } return b > -40 && a < 1960 && d > -40 && c < 1120 && q.length > 2; };
const run = (ctx, V, pts) => { let pen = false; for (const [X, Y, Z] of pts) { const q = V.p(X, Y, Z); if (q[3] < 0.5) { pen = false; continue; } if (pen) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); pen = true; } };
/** All fields once, by night or by day */
export function slopeFields(ctx, V, day) {
  const tones = day ? SUNNY : SHADED;
  for (const f of FIELDS) {
    const q = V.cut(f.out);
    if (!seenOn(q)) continue;
    const k = V.p(...f.mid)[2];
    trace(ctx, q); ctx.fillStyle = tones[f.tone]; ctx.fill();
    ctx.strokeStyle = tones[f.tone]; ctx.lineWidth = 1.5; ctx.stroke();
    if (f.crop) { ctx.beginPath(); f.rows.forEach((r) => run(ctx, V, r)); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, Math.min(70, k * 0.26)); ctx.strokeStyle = day ? rgba(f.tone % 2 ? '#b8706c' : '#fff0c2', 0.5) : rgba(f.tone % 2 ? '#181345' : '#5a4a92', 0.55); ctx.stroke(); }
    const b = V.cut(f.bank);
    if (b.length > 2) { trace(ctx, b); ctx.fillStyle = day ? '#7c3f66' : '#171143'; ctx.fill(); ctx.beginPath(); run(ctx, V, f.out.slice(0, 6)); ctx.lineWidth = Math.max(1, Math.min(14, k * 0.09)); ctx.strokeStyle = day ? '#fff0c0' : '#5d4d96'; ctx.stroke(); }
    for (const [[X, Y, Z], r] of f.bushes) { const p = V.p(X, Y + r * 0.35, Z), s = r * p[2]; if (p[3] < 1 || p[0] < -200 || p[0] > 2120) continue; bush(ctx, p[0], p[1], s, day, X * 7 + r); }
  }
  const way = V.cut(PATH);
  if (seenOn(way)) { trace(ctx, way); ctx.fillStyle = day ? 'rgba(255,244,208,.92)' : 'rgba(104,88,158,.75)'; ctx.fill(); }
}
function bush(ctx, x, y, r, day, seed) {
  const tall = rn(seed * 3 + 1) > 0.62, [w, h] = tall ? [0.5, 2.1] : [1.12, 0.86], cy = tall ? y - r * 1.5 : y;
  const pts = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * TAU - Math.PI / 2, q = 1 + (tall ? 0.1 : 0.2) * (rn(seed + i) - 0.5); return [x + Math.cos(a) * r * w * q * (tall && Math.sin(a) < -0.5 ? 0.6 : 1), cy + Math.sin(a) * r * h * q]; }), sh = blob(pts, 0.95);
  fill(ctx, sh, day ? '#4a2a5e' : '#130e3c');
  if (r < 3) return;
  ctx.save(); sh(ctx.beginPath() ?? ctx); ctx.clip(); ctx.beginPath(); ctx.ellipse(x - r * w * 0.78, cy - r * h * 0.3, r * w * 0.86, r * h * 1.05, 0, 0, TAU); ctx.fillStyle = day ? '#f0a676' : '#2c2462'; ctx.fill(); ctx.restore();
}
/** A pale path that climbs the hill, beside it lies the price */
const PATHX = (u) => 9.4 + 3.4 * Math.sin(u * 7.2 + 0.4) * (1 - 0.35 * u);
const PATH = (() => { const l = [], r = []; for (let i = 0; i <= 40; i++) { const u = lerp(-0.2, 0.985, i / 40), X = PATHX(u), w = 0.55; l.push(onSlope(X - w, u, 0.62)); r.push(onSlope(X + w, u, 0.62)); } return [...l, ...r.reverse()]; })();
export const pathX = PATHX;
/** The line where the light ends, as points in space */
export const lightLine = (edge, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const X = lerp(-SLOPE.wide, SLOPE.wide, i / n); return onSlope(X, lightAt(X, edge), BANK * 0.4); });
/**
 * The slope in the last shade before sunrise, and the light that comes down on it to `edge` (1.1 = none yet, 0 = all of it).
 * Between night and day lies the first, red light: a grainy seam along the line.
 */
export function slope(ctx, V, edge) {
  const crest = V.p(0, SLOPE.top, SLOPE.z1), foot = V.p(0, 0, SLOPE.z0);
  slopeFields(ctx, V, false);
  const all = V.cut([...Array.from({ length: 41 }, (_, i) => onSlope(lerp(-SLOPE.wide, SLOPE.wide, i / 40), 1, 0.4)), [SLOPE.wide, -2, slopeZ(-0.22)], [-SLOPE.wide, -2, slopeZ(-0.22)]]);
  ctx.save(); trace(ctx, all); ctx.clip();
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = grad(ctx, 0, crest[1], 0, Math.max(crest[1] + 200, Math.min(foot[1], 1400)), [0, '#ffffff'], [0.4, '#c3b7ea'], [1, '#6d5fae']); ctx.fillRect(-60, -60, 2040, 1200); ctx.restore();
  if (edge > 1.09) { ctx.restore(); return; }
  const line3 = lightLine(edge), lit = V.cut([...line3, ...Array.from({ length: 41 }, (_, i) => onSlope(lerp(SLOPE.wide, -SLOPE.wide, i / 40), 1, 2.5))]);
  if (lit.length < 3) { ctx.restore(); return; }
  ctx.save(); trace(ctx, lit); ctx.clip();
  slopeFields(ctx, V, true);
  // warm, low, from the left: the right side of the slope keeps a violet breath, near the seam the light is red
  const seam = line3.map((q) => V.p(...q)).filter((q) => q[3] > 0.5 && q[0] > -900 && q[0] < 2800);
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = grad(ctx, 0, 0, 1920, 260, [0, '#fff6e4'], [0.55, '#ffeadb'], [1, '#d9a9bb']); ctx.fillRect(-60, -60, 2040, 1200);
  ctx.globalCompositeOperation = 'source-over';
  if (seam.length > 2) {
    const kSeam = seam[Math.floor(seam.length / 2)][2], deep = Math.min(420, Math.max(26, 3.4 * kSeam));
    for (const [w, a, col] of [[1, 0.26, '#e06a63'], [0.62, 0.28, '#e8715f'], [0.3, 0.4, '#f08a62']]) { fill(ctx, poly([...seam.map(([x, y]) => [x, y + 4]), ...seam.map(([x, y]) => [x, y - deep * w]).reverse()]), rgba(col, a)); }
    const low = Math.max(...seam.map((q) => q[1])), high = Math.min(...seam.map((q) => q[1]));
    clipTo(ctx, poly([...seam.map(([x, y]) => [x, y + 4]), ...seam.map(([x, y]) => [x, y - deep * 1.5]).reverse()]), () => speck(ctx, 960, low, 960, high - deep * 1.3, '#d9625f', 0.5));
  }
  ctx.restore();
  // the light spills a little over the line, as grain
  const spill = line3.map((q) => V.p(...q)).filter((q) => q[3] > 0.5 && q[0] > -900 && q[0] < 2800);
  if (spill.length > 2) { const k = spill[Math.floor(spill.length / 2)][2], deep = Math.min(260, 1.7 * k), hi = Math.min(...spill.map((q) => q[1])), lo = Math.max(...spill.map((q) => q[1])); clipTo(ctx, poly([...spill.map(([x, y]) => [x, y - 1]), ...spill.map(([x, y]) => [x, y + deep]).reverse()]), () => speck(ctx, 960, hi, 960, lo + deep, '#ff9c74', 0.62)); line(ctx, spill.map(([x, y]) => [x, y]), '#ffd9a0', Math.min(6, 0.09 * k), { a: 0.75 }); }
  ctx.restore();
}
/**
 * EDGE OF LIGHT for any other picture (4.10: it lies over your list): pts = the line on the screen from left to right, `lit(ctx)` draws the
 * same picture in sunlight, it is shown above the line only; below it stays what is there already.
 */
export function edgeOfLight(ctx, pts, lit, { deep = 90, red = '#e8715f', spill = '#ff9c74', rim = '#ffd9a0', w = 3 } = {}) {
  const shape = poly([...pts, [pts.at(-1)[0], -200], [pts[0][0], -200]]), lo = Math.max(...pts.map((p) => p[1])), hi = Math.min(...pts.map((p) => p[1]));
  clipTo(ctx, shape, () => { lit(ctx); ctx.save(); ctx.globalCompositeOperation = 'multiply'; for (const [q, a] of [[1, 0.2], [0.6, 0.22], [0.28, 0.3]]) fill(ctx, poly([...pts.map(([x, y]) => [x, y + 3]), ...pts.map(([x, y]) => [x, y - deep * q]).reverse()]), rgba(red, a)); ctx.restore(); });
  clipTo(ctx, poly([...pts, ...pts.map(([x, y]) => [x, y + deep * 0.6]).reverse()]), () => speck(ctx, 960, hi, 960, lo + deep * 0.6, spill, 0.6));
  line(ctx, pts, rim, w, { a: 0.8 });
}
/** A marker of the testers: a board with an empty box on a post, (0, 0) = its foot, k = pixels in one metre. lit = the sun is on it, tick = 0…1 */
export function marker(ctx, k, t, { lit = 0, tick = 0, size = 1.5, planted = 1, seed = 0, flash = 0, face: name = null } = {}) {
  const s = size * k, drop = planted < 1 ? (1 - E.back(clamp(planted))) * -1.1 * k : 0, lean = 0.05 * (rn(seed) - 0.5) + (planted < 1 ? 0.16 * Math.sin(planted * 14) * (1 - planted) : 0);
  const board = lit > 0.5 ? '#fff1c6' : mixc('#6a5aa2', '#fff1c6', lit), ink = lit > 0.5 ? '#241a5c' : mixc('#1b1548', '#241a5c', lit);
  ctx.save(); ctx.rotate(lean); ctx.translate(0, drop);
  fill(ctx, poly([[-0.07 * k, 0.12 * k], [0.07 * k, 0.12 * k], [0.06 * k, -0.95 * k], [-0.06 * k, -0.95 * k]]), lit > 0.5 ? '#8a4c5e' : '#1a1446');
  const y = -0.9 * k - s / 2;
  if (flash > 0) { glow(ctx, 0, y, s * 1.9, '#ffd27a', 0.95 * flash); }
  const sh = poly([[-s / 2, y - s / 2], [s / 2, y - s * 0.52], [s * 0.51, y + s * 0.49], [-s * 0.49, y + s / 2]]);
  fill(ctx, sh, board);
  if (s > 34) clipTo(ctx, sh, () => speck(ctx, s * 0.6, y + s * 0.4, -s * 0.2, y - s * 0.1, lit > 0.5 ? '#e2a77e' : '#2e2566', 0.75));
  if (!name) { tickbox(ctx, 0, y, s * 0.6, 1, { col: ink, w: s * 0.06, seed: 3 + (seed % 7) }); if (tick > 0) check(ctx, 0, y, s * 0.68, tick, { col: ink }); }
  ctx.restore();
}
/** Coins in stacks, (0, 0) = the ground under the pile, k = pixels in one metre, n coins; they are the price of a grade, never a number */
export function coinPile(ctx, k, n, { lit = 0, r = 0.5, seed = 0, per = 6, a = 1 } = {}) {
  const h = 0.115 * k, R = r * k, cols = Math.ceil(n / per), tone = lit > 0.5 ? ['#ffdc84', '#c47c2e', '#fff6cf'] : ['#b08a5c', '#5d3f5c', '#e2ba7e'];
  const at = Array.from({ length: cols }, (_, i) => [(i - (cols - 1) / 2) * R * 1.75 + (rn(seed + i) - 0.5) * R * 0.4, (i % 2) * -R * 0.42, Math.min(per - (i % 3), n - i * per)]).filter((c) => c[2] > 0).sort((p, q) => p[1] - q[1]);
  ctx.save(); ctx.globalAlpha *= a;
  for (const [x, y, m] of at) for (let i = 0; i < m; i++) {
    const X = x + (rn(seed + i * 5 + x) - 0.5) * R * 0.22, Y = y - i * h, e = R * 0.4;
    ctx.beginPath(); ctx.ellipse(X, Y, R, e, 0, 0, Math.PI); ctx.lineTo(X - R, Y - h); ctx.ellipse(X, Y - h, R, e, 0, Math.PI, 0, true); ctx.closePath(); ctx.fillStyle = tone[1]; ctx.fill();
    ctx.beginPath(); ctx.moveTo(X - R, Y - h); ctx.lineTo(X - R, Y); ctx.ellipse(X, Y, R, e, 0, Math.PI, Math.PI * 0.62, true); ctx.lineTo(X - R * 0.37, Y - h + e * 0.92); ctx.ellipse(X, Y - h, R, e, 0, Math.PI * 0.62, Math.PI); ctx.closePath(); ctx.fillStyle = tone[2]; ctx.globalAlpha *= 0.7; ctx.fill(); ctx.globalAlpha /= 0.7;
    ctx.beginPath(); ctx.ellipse(X, Y - h, R, e, 0, 0, TAU); ctx.fillStyle = tone[0]; ctx.fill();
    if (i === m - 1 && R > 9) { ctx.beginPath(); ctx.ellipse(X, Y - h, R * 0.68, e * 0.68, 0, 0, TAU); ctx.strokeStyle = tone[1]; ctx.lineWidth = Math.max(1, R * 0.06); ctx.stroke(); }
  }
  ctx.restore();
}
/** Hand lettering that fills exactly the width w */
export function lettering(ctx, text, x, y, w, cap, col) { const size = Math.min(cap, cap * (w / hwW(text, cap))); hw(ctx, text, x, y - (cap - size) / 2, size, 1, { col, w: 0.15 }); }

// =====================================================================================================================
// THE HALLWAY (H.14, 3.30 to 3.37, 3.44 to 3.46, station 6). The numbers are those of the hook; the picture only goes on further to all sides:
// the front door in the left wall, nearer to us than the window, and the foot of the stairs on the right.
// World = pixels of the hook at zoom 1, back wall 270 px per metre. C = cam({ cx, cy, z }) or cam([cx, cy, z]).
// =====================================================================================================================
export const HALL = {
  window: [[70, 116], [372, 232], [372, 660], [70, 742]], patch: [[1130, 452], [1452, 414], [1518, 788], [1196, 826]], clock: [1016, 268, 134], rail: [1600, 440, 620], hooks: [1668, 1784, 1900, 2016],
  floor: 872, corner: 470, vp: [1060, 500], door: { far: -60, near: -560, top: 250 }, metre: 270,
};
/** Point on the left wall: x where it stands in the picture, y = its height measured on the back wall */
export const onLeftWall = (x, y) => [x, HALL.vp[1] + ((y - HALL.vp[1]) * (x - HALL.vp[0])) / (HALL.corner - HALL.vp[0])];
/** How much bigger things are on the floor line y than on the back wall */
export const floorScale = (y) => (y - HALL.vp[1]) / (HALL.floor - HALL.vp[1]);
const HP = [-900, -420, 3600, 1960];
const HWALL = { morning: { wall: ['#34438f', '#6169b2', '#b293a4'], side: ['#2f3c88', '#232d74', '#171f58'], skirt: ['#c0abc2', '#8379b0'], sskirt: ['#9a8cb4', '#524d88'], floor: ['#5d4a63', '#221a44'], warm: '#e8b58c', cold: '#1a2159' }, evening: { wall: ['#1d1a52', '#433068', '#7d4c62'], side: ['#1f1b54', '#171447', '#0f0d38'], skirt: ['#7f5a74', '#4b3666'], sskirt: ['#4d3a6a', '#2b2352'], floor: ['#4a2f4c', '#170f34'], warm: '#e2925c', cold: '#100d3a' } };
const hallPlate = (kind) => plate(`3.30 hall ${kind}`, HP[2], HP[3], (x) => {
  const m = HWALL[kind], [x0, y0, w, h] = HP, F = HALL.floor, X = HALL.corner; x.translate(-x0, -y0);
  x.fillStyle = grad(x, 0, -140, 0, F, [0, m.wall[0]], [0.6, m.wall[1]], [1, m.wall[2]]); x.fillRect(x0, y0, w, F - y0);
  x.save(); x.beginPath(); x.rect(X, y0, w, F - y0); x.clip();
  speck(x, 2160, 0, 900, 500, m.cold, 0.85); speck(x, 2760, 300, 1700, 500, m.cold, 0.7); speck(x, 960, F, 960, F - 420, m.warm, 0.4); speck(x, 960, -300, 960, 300, m.cold, 0.7); x.restore();
  x.fillStyle = grad(x, 0, F - 34, 0, F, ...m.skirt); x.fillRect(X, F - 36, w, 36); line(x, [[X, F - 36], [x0 + w, F - 36]], '#fff0e0', 2, { a: 0.6 });
  // floor
  x.fillStyle = grad(x, 0, F, 0, F + 380, ...m.floor); x.fillRect(x0, F, w, h);
  const [vx, vy] = HALL.vp;
  for (let i = -44; i < 40; i++) { const bx = vx + i * 92; line(x, [[bx, F], [vx + (bx - vx) * 4.2, vy + (F - vy) * 4.2]], '#1c163c', 2.4, { a: 0.6 }); }
  for (let i = 0; i < 60; i++) { const s = 1.12 + 3 * rn(i * 3) ** 1.6, c = Math.floor((rn(i) - 0.5) * 60), a = vx + c * 92 * s, y = vy + (F - vy) * s; line(x, [[a, y], [a + 92 * s, y]], '#1c163c', 2 * Math.min(2, s), { a: 0.5 }); }
  x.save(); x.beginPath(); x.rect(x0, F, w, h); x.clip(); speck(x, 960, F, 960, F + 190, m.warm, 0.5); speck(x, 2700, F + 100, 1300, F + 60, m.cold, 0.7); speck(x, 960, F + 640, 960, F + 200, m.cold, 0.8); x.restore();
  // the left wall
  const f = onLeftWall, lw = poly([[X, y0], [x0, y0], f(x0, F), [X, F]]);
  fill(x, lw, grad(x, X, 0, -300, 0, [0, m.side[0]], [0.5, m.side[1]], [1, m.side[2]]));
  clipTo(x, lw, () => { speck(x, X, 400, X - 420, 400, kind === 'morning' ? '#5f6ab4' : '#4a3a78', 0.5); speck(x, 0, F + 200, 0, 400, kind === 'morning' ? '#7a6a9c' : '#7a4a6a', 0.45); });
  fill(x, poly([f(x0, F - 36), [X, F - 36], [X, F], f(x0, F)]), grad(x, X, 0, -300, 0, ...m.sskirt)); line(x, [f(x0, F - 36), [X, F - 36]], '#e4d6e6', 2, { a: 0.6 });
  line(x, [[X, y0], [X, F - 36]], '#141c54', 3, { a: 0.55 }); line(x, [[X + 2.4, y0], [X + 2.4, F - 36]], kind === 'morning' ? '#93a0e0' : '#6a5490', 1.6, { a: 0.5 });
});
/** What stands outside the window: the orange hills of the hook, in the evening the same hills in blue */
const outside = (sun, eve) => (q, M) => {
  const [sx, sy] = M(0.62, 0.56), z = Math.abs(M(1, 0)[0] - M(0, 0)[0]) / 302, hl = []; for (let i = 0; i <= 12; i++) hl.push(M(i / 12, 0.74 - 0.06 * Math.sin(i * 0.62 + 0.4) + 0.03 * Math.sin(i * 1.3)));
  if (eve < 1) { q.save(); q.globalAlpha *= 1 - eve; wash(q, sx, sy, 270 * z, '#ffd9ae', 0.95 * sun, { op: 'source-over', core: 0.3 }); fill(q, circ(sx, sy, 34 * z), '#fffbe6'); q.restore(); }
  if (eve > 0) for (const [u, v, r] of [[0.28, 0.2, 3.4], [0.7, 0.12, 2.6], [0.45, 0.36, 2.2], [0.86, 0.34, 2.8]]) { const [a, b] = M(u, v); fill(q, circ(a, b, r * z), rgba('#fff3d0', eve)); }
  const h = poly([...hl, M(1, 1.1), M(0, 1.1)]); fill(q, h, mixc('#c98f86', '#2b2a68', eve)); clipTo(q, h, () => speck(q, sx, M(0.6, 0.7)[1], sx, M(0.6, 1)[1], mixc('#ffdca0', '#6a5a9c', eve), 0.8));
};
/**
 * The whole place. o: { sun 0…1 the light through the window, eve 0…1 evening, hands [hour, minute] of the clock, second 0…1, clock: false, rail: false,
 * patch: 0…1, patchAt: quad (another place of the light on the wall), wall(ctx): drawn on the back wall, under the shaft of light, dust, door 0…1 (open), out(ctx, P): what is seen through it }
 */
export function hallway(ctx, C, t, o = {}) {
  const { p, z, X, Y } = C, sun = o.sun ?? 1, eve = o.eve ?? 0, put = (im) => ctx.drawImage(im, X(HP[0]), Y(HP[1]), HP[2] * z, HP[3] * z);
  const right = X(HP[0] + HP[2]); // further to the right the wall goes on as its own mirror picture
  if (right < 1960) { ctx.save(); ctx.translate(2 * right - 2, 0); ctx.scale(-1, 1); if (eve < 1) put(hallPlate('morning')); if (eve > 0) { ctx.globalAlpha *= eve; put(hallPlate('evening')); } ctx.restore(); }
  if (eve < 1) put(hallPlate('morning'));
  if (eve > 0) { ctx.save(); ctx.globalAlpha *= eve; put(hallPlate('evening')); ctx.restore(); }
  const wq = HALL.window.map((q) => p(...q)), P4 = (o.patchAt ?? HALL.patch).map((q) => p(...q)), pa = (o.patch ?? 1) * sun * (1 - eve);
  if (X(400) > -80) {
    K.windowSide(ctx, wq, t, { jamb: 0.08, cross: 1, col: mixc('#d8cde2', '#4c4080', eve), lit: mixc('#fffaf0', '#8f7fc0', eve), dark: mixc('#7d74a8', '#1f1a50', eve), sky: ['#8fb0ec', '#f4dccd', '#ffc987'].map((c, i) => mixc(c, ['#1a1f5c', '#3a3580', '#8a5a8c'][i], eve)), inside: outside(sun, eve) });
    wash(ctx, ...p(222, 430), 680 * z, '#ffd592', 0.34 * sun * (1 - eve));
  }
  if (o.door != null || X(HALL.door.far) > 0) hallDoor(ctx, C, t, o.door ?? 0, o.out, { eve, sun });
  if (pa > 0) { K.patch(ctx, P4, pa * 0.92, { op: 'over', col: '#ffe9b4', cross: o.cross ?? 1, gap: 0.022 }); wash(ctx, (P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, 480 * z, '#ffc98a', 0.22 * pa); }
  if (o.rail !== false && X(1600) < 1960) hallRail(ctx, C, eve);
  if (o.wall) o.wall(ctx, P4);
  if (o.clock !== false) { const [cx, cy, r] = HALL.clock; K.clock(ctx, X(cx), Y(cy), r * z, o.hands?.[0] ?? 8, o.hands?.[1] ?? 47, { rim: mixc('#4a5cae', '#3a2f6e', eve), shadow: mixc('#1d2560', '#120e3c', eve), sec: o.second, face: eve > 0 ? ['#fffdf0', '#f6ead0', '#d9c6a0'].map((c) => mixc(c, '#8f6f8c', 0.75 * eve)) : undefined, under: o.under }); }
  if (pa > 0) K.shaft(ctx, wq, P4, t, pa * 0.95, { n: o.dust ?? 30 });
}
/** The rail with its four hooks; the ring with the car key hangs on the second one in the hook of the film */
export function hallRail(ctx, C, eve = 0) {
  const { z, X, Y, p } = C, [x, y, w] = HALL.rail; solid(ctx, rrect(X(x), Y(y), w * z, 34 * z, 5 * z), { fill: mixc('#8a5a48', '#4c2f4c', eve), light: [-0.6, -0.8], lit: mixc('#e8b58c', '#a86a5c', eve), litW: 12 * z, shade: '#4a2f45', shadeW: 16 * z });
  for (const hx of HALL.hooks) { const c = curveOpen([[0, -10], [0, 22], [-3, 35], [-12, 40], [-21, 34], [-24, 21]].map(([a, b]) => p(hx + a, 470 + b)), 8); line(ctx, c, '#3b2540', 13 * z); line(ctx, c, mixc('#d9a65a', '#8a5a50', eve), 9.5 * z); line(ctx, c.map((q) => [q[0] - 1.6 * z, q[1] - 1.4 * z]), mixc('#fff0c4', '#d99a72', eve), 3.2 * z, { a: 0.9 }); const e = c[c.length - 1]; fill(ctx, circ(e[0], e[1], 8 * z), mixc('#d9a65a', '#8a5a50', eve)); }
}
/** The front door in the left wall. open 0…1: the leaf hangs on the near side and swings outwards, so the gap closes away from us, towards the window */
export function hallDoor(ctx, C, t, open, out, { eve = 0, sun = 1 } = {}) {
  const { far, near, top } = HALL.door, F = HALL.floor, f = onLeftWall, q = (x, y) => C.p(...f(x, y)), [z] = [C.z], edge = lerp(far, near, clamp(open)), fr = 40;
  const R = (xa, ya, xb, yb) => poly([q(xa, ya), q(xb, ya), q(xb, yb), q(xa, yb)]);
  if (C.X(far) < -90) return;
  // frame
  fill(ctx, poly([q(near - 90, top - 26), q(far + fr, top - 22), q(far + fr, F), q(far, F), q(far, top), q(near, top), q(near, F), q(near - 90, F)]), mixc('#b9aed0', '#4c4080', eve)); line(ctx, [q(far + fr, top - 22), q(far + fr, F)], mixc('#fff3e0', '#8f7fc0', eve), 3 * z, { a: 0.8 });
  // the leaf, seen from inside, in shade
  const leaf = R(near, top, far, F); fill(ctx, leaf, mixc('#3a3a7c', '#241c50', eve));
  clipTo(ctx, leaf, () => { const a = q(far, 500), b = q(near, 500); speck(ctx, b[0], b[1], a[0], a[1], '#1a1950', 0.8); for (const [y0, y1] of [[290, 520], [560, 830]]) { const xa = lerp(far, near, 0.14), xb = lerp(far, near, 0.86); fill(ctx, R(xa, y0, xb, y1), rgba('#24225c', 0.9)); line(ctx, [q(xa, y0), q(xa, y1), q(xb, y1)], '#6a68b0', 3 * z, { a: 0.7 }); } const k = q(lerp(far, near, 0.09), 590); fill(ctx, circ(k[0], k[1], 17 * z), '#d9a65a'); fill(ctx, circ(k[0] - 5 * z, k[1] - 5 * z, 6 * z), '#fff0c4'); });
  if (open > 0.004) {
    const gap = R(far, top, edge, F), a = q(far, top), b = q(far, F); fill(ctx, gap, grad(ctx, 0, a[1], 0, b[1], ...[['#9fc0f0', '#1a1f5c'], ['#fbe6cf', '#3a3580'], ['#ffd59a', '#7a4f86'], ['#ffe9bd', '#5a4078']].map(([m, e], i) => [[0, 0.4, 0.75, 1][i], mixc(m, e, eve)])));
    clipTo(ctx, gap, () => { const s = q(lerp(far, near, 0.42), 470); wash(ctx, s[0], s[1], 420 * z, '#fff0c4', 0.9 * sun * (1 - eve), { op: 'source-over' }); const hills = curveOpen([0, 0.25, 0.5, 0.75, 1].map((u, i) => q(lerp(far + 20, near - 40, u), 610 - [0, 26, 8, 30, 4][i])), 6); fill(ctx, poly([...hills, q(near - 40, F + 60), q(far + 20, F + 60)]), mixc('#cf9a88', '#2b2a68', eve)); fill(ctx, poly([q(far + 10, 760), q(near - 40, 740), q(near - 40, F + 40), q(far + 10, F + 40)]), mixc('#e9c7a0', '#3a2f68', eve)); if (out) out(ctx, q); });
    line(ctx, [q(edge, top), q(edge, F)], '#fff6d8', 4 * z, { a: 0.9 * (1 - 0.7 * eve) });
  }
}
/** The light that falls through the gap of the front door: a slab with two upright sides. Returns the strip on the floor [[far line], [near line]] in the world of the hall */
export const doorStrip = (open) => { const { far, near } = HALL.door, e = lerp(far, near, clamp(open)), vpS = 5200, run = (x) => { const [a, b] = onLeftWall(x, HALL.floor); return (X) => b + ((HALL.vp[1] - b) * (X - a)) / (vpS - a); }; return [run(far), run(e), far, e]; };
/** x on the depth line y where the slab of light begins and ends: things that stand there are lit between the two */
export const slabAt = (open, y) => { const { far, near } = HALL.door, e = lerp(far, near, clamp(open)), at = (x) => { const [a, b] = onLeftWall(x, HALL.floor); return a + ((b - y) / (b - HALL.vp[1])) * (5200 - a); }; return [at(far), at(e)]; };
export function doorLight(ctx, C, t, open, a = 1) {
  if (open <= 0 || a <= 0) return;
  const [f0, f1, x0, x1] = doorStrip(open), p = C.p, xs = [0, 0.2, 0.4, 0.6, 0.8, 1], top = xs.map((u) => { const x = lerp(x0, 2700, u); return p(x, f0(x)); }), low = xs.map((u) => { const x = lerp(x1, 2700, u); return p(x, f1(x)); }), sh = poly([...top, ...low.reverse()]);
  ctx.save(); ctx.globalAlpha *= a; fill(ctx, sh, grad(ctx, C.X(-100), 0, C.X(2500), 0, [0, 'rgba(255,240,196,.95)'], [0.5, 'rgba(255,220,160,.85)'], [1, 'rgba(255,190,130,.55)']));
  if (open > 0.02) clipTo(ctx, sh, () => speck(ctx, C.X(2300), 0, C.X(500), 0, '#e39a78', 0.6)); line(ctx, top, '#fff8dc', 3 * C.z, { a: 0.9 }); ctx.restore();
}
/** The foot of the stairs on the right, near to us. step(i) = [x of its front edge, y of its tread] in the world of the hall */
export const HSTAIR = { x: 1235, y: 1196, run: 138, rise: 88, n: 9, deep: 0.8 };
export const stairAt = (i) => [HSTAIR.x + i * HSTAIR.run, HSTAIR.y - (i + 1) * HSTAIR.rise];
export function hallStairs(ctx, C, { eve = 0, part = 'all' } = {}) {
  const { p, z } = C, S = HSTAIR, [vx, vy] = HALL.vp, back = (x, y) => [lerp(x, vx, 0.17), lerp(y, vy, 0.17)], F = S.y;
  if (C.X(S.x) > 2000) return;
  const c = { tread: mixc('#a9704e', '#6a3f4c', eve), lit: mixc('#ffd9a6', '#d98a62', eve), front: mixc('#8a7cb4', '#4a3a74', eve), side: mixc('#2f2868', '#1d1646', eve), dark: '#120d3a' };
  // shadow on the floor, then step by step from far to near ones on top
  if (part !== 'front') fill(ctx, poly([p(S.x - 10, F + 4), p(S.x + 1500, F + 4), p(S.x + 1500, F + 120), p(S.x + 120, F + 70)]), 'rgba(14,8,44,.6)');
  if (part !== 'front') for (let i = S.n - 1; i >= 0; i--) {
    const [x, y] = stairAt(i), x1 = x + S.run + 14, y1 = y + S.rise;
    fill(ctx, poly([p(...back(x, y)), p(...back(x1, y)), p(x1, y), p(x, y)]), c.tread); // tread
    line(ctx, [p(...back(x + 2, y)), p(x + 2, y)], c.lit, 5 * z, { a: 0.9 });
    fill(ctx, poly([p(...back(x, y + 10)), p(x, y + 10), p(x, y1), p(...back(x, y1))]), c.front); // riser, it looks to the window
  }
  if (part === 'back') return;
  const cheek = [[S.x, F]]; for (let i = 0; i < S.n; i++) { const [x, y] = stairAt(i); cheek.push([x, y + 12], [x + S.run, y + 12]); } cheek.push([S.x + S.n * S.run, F]);
  const side = poly(cheek.map((q) => p(...q))); fill(ctx, side, c.side); clipTo(ctx, side, () => { const a = p(S.x, F), b = p(S.x + 620, F - 200); speck(ctx, b[0], b[1], a[0], a[1], c.dark, 0.85); speck(ctx, a[0], a[1] - 200 * z, a[0] + 230 * z, a[1] - 120 * z, mixc('#a3789c', '#6a3f5c', eve), 0.6); });
  for (let i = 0; i < S.n; i++) { const [x, y] = stairAt(i); solid(ctx, poly([p(x - 16, y - 2), p(x + S.run + 4, y - 2), p(x + S.run + 4, y + 15), p(x - 16, y + 15)]), { fill: c.tread, light: [-0.7, -1], lit: c.lit, litW: 9 * z, shade: '#4a2d3c', shadeW: 8 * z }); }
}
// ---------- shadows: any drawing as a flat silhouette ----------
const [SILC, SILX] = canvas(1920, 1080);
/** Draws `draw(ctx)` as one flat shape in one colour: the shadow of a person on a wall. a = strength */
export function silhouette(ctx, colour, draw, a = 1) {
  if (a <= 0) return;
  SILX.save(); SILX.globalAlpha = 1; SILX.globalCompositeOperation = 'source-over'; SILX.clearRect(0, 0, 1920, 1080); draw(SILX); SILX.restore();
  SILX.save(); SILX.globalAlpha = 1; SILX.globalCompositeOperation = 'source-in'; SILX.fillStyle = colour; SILX.fillRect(0, 0, 1920, 1080); SILX.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(SILC, 0, 0); ctx.restore();
}

/** A picture out of focus: drawn small and blown up again. b = 0 … 1 */
const [BLA, BLX] = canvas(960, 540), [BLB, BLY] = canvas(480, 270);
export function blurred(ctx, b, draw) {
  if (b < 0.03) return draw(ctx);
  const q = 1 / (4 + 15 * b), w = 1920 * q, h = 1080 * q;
  BLX.save(); BLX.globalAlpha = 1; BLX.globalCompositeOperation = 'source-over'; BLX.clearRect(0, 0, 960, 540); BLX.scale(0.5, 0.5); draw(BLX); BLX.restore();
  BLY.save(); BLY.globalAlpha = 1; BLY.globalCompositeOperation = 'source-over'; BLY.clearRect(0, 0, 480, 270); BLY.imageSmoothingEnabled = true; BLY.imageSmoothingQuality = 'medium'; BLY.drawImage(BLA, 0, 0, 960, 540, 0, 0, w, h); BLY.restore();
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(BLB, 0, 0, w, h, 0, 0, 1920, 1080); ctx.restore();
}

/** The clock of the hallway, drawn like the one in the hook. marks 0…1: its twelve strokes, hands 0…1: they spring from twelve to h:m, u = daylight 0…1 (0 = the pale blank board of 3.29) */
export function hallClock(ctx, x, y, r, { h = 8, m = 47, hands = 1, marks = 1, second = null, eve = 0, u = 1 } = {}) {
  if (x < -2 * r || x > 1920 + 2 * r || y < -2 * r) return;
  const LT = [-0.6, -0.7], ink = '#1a214e', f = circ(x, y, r * 0.95), day = mixc('#a99cc9', '#fffdf0', u);
  K.drop(ctx, circ(x, y, r * 1.08), r * 0.16, r * 0.22, '#1d2560', 0.55, 5);
  solid(ctx, circ(x, y, r * 1.08), { fill: mixc('#4a5cae', '#3a2f6e', eve), light: LT, lit: '#93a9ec', litW: r * 0.09, shade: '#0c1240', shadeW: r * 0.12, rim: '#dbe5ff', rimW: 2 });
  fill(ctx, f, gradR(ctx, x - r * 0.3, y - r * 0.35, r * 1.5, [0, mixc(day, '#8f6f8c', 0.7 * eve)], [0.6, mixc(mixc('#8f82b8', '#f6ead0', u), '#8f6f8c', 0.75 * eve)], [1, mixc(mixc('#6b5f9e', '#d9c6a0', u), '#5a4470', 0.8 * eve)]));
  clipTo(ctx, f, () => K.crescent(ctx, f, LT[0], LT[1], r * 0.2, '#8d7a78', 0.75));
  if (marks > 0) for (let i = 0; i < 12; i++) { const v = E.back(clamp(marks * 2.4 - i * 0.12)); if (v <= 0) continue; const a = (i / 12) * TAU - Math.PI / 2, q = i % 3 === 0, P2 = (d) => [x + Math.cos(a) * d, y + Math.sin(a) * d]; line(ctx, [P2(r * 0.84), P2(r * lerp(0.84, q ? 0.68 : 0.76, v))], ink, r * (q ? 0.05 : 0.026), { cap: 'butt' }); }
  if (hands > 0) {
    const e = 1 + Math.exp(-6 * hands) * Math.sin(hands * 21) * 0.09 - Math.max(0, 1 - hands * 2.6) ** 2, grow = E.back(clamp(hands * 3)), at = ((((h % 12) + m / 60) / 12) * TAU) * e, am = (m / 60) * TAU * e;
    const hand = (a0, l, w) => { const a = a0 - Math.PI / 2, n = [-Math.sin(a) * w, Math.cos(a) * w], P2 = (d) => [x + Math.cos(a) * d, y + Math.sin(a) * d], [p, q] = [P2(-r * 0.12), P2(l * grow)]; fill(ctx, poly([[p[0] + n[0], p[1] + n[1]], [q[0] + n[0] * 0.55, q[1] + n[1] * 0.55], [q[0] - n[0] * 0.55, q[1] - n[1] * 0.55], [p[0] - n[0], p[1] - n[1]]]), ink); };
    hand(at, r * 0.47, r * 0.04); hand(am, r * 0.72, r * 0.03);
    if (second != null) { const a = second * TAU - Math.PI / 2; line(ctx, [[x - Math.cos(a) * r * 0.16, y - Math.sin(a) * r * 0.16], [x + Math.cos(a) * r * 0.76, y + Math.sin(a) * r * 0.76]], '#d98a24', r * 0.014); }
    fill(ctx, circ(x, y, r * 0.05), second != null ? '#d98a24' : ink);
  }
}

// =====================================================================================================================
// YOUR DAUGHTER in the hallway, her shadow that tells, the bubble. `kid3` is the figure itself (coral jacket, lilac school bag, pony tail, never a face).
// =====================================================================================================================
/** Her sheet from school, something golden is stuck on it. s = size (1 = 68 × 92 px), glint 0…1 */
export function goldSheet(ctx, x, y, s, r, { glint = 0, shade = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(r); const q = poly([[-34 * s, -45 * s], [33 * s, -47 * s], [35 * s, 46 * s], [-33 * s, 47 * s]]), c = (a, b) => mixc(a, b, shade);
  solid(ctx, q, { fill: c('#fff3d2', '#8a7db4'), light: [-1, -0.4], lit: c('#fffdf0', '#a99ccc'), litW: 16 * s, shade: c('#d9a88c', '#4b3f80'), shadeW: 26 * s, shadeA: 0.8 });
  for (let i = 0; i < 4; i++) line(ctx, [[-22 * s, (-30 + i * 12) * s], [(i === 3 ? 0 : 21) * s, (-30 + i * 12) * s]], c('#7a80ae', '#54488a'), 3.6 * s);
  const st = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * TAU) / 10, R = (i % 2 ? 6.6 : 15) * s; return [9 * s + Math.cos(a) * R, 26 * s + Math.sin(a) * R]; });
  if (glint > 0) glow(ctx, 9 * s, 26 * s, 60 * s, '#ffd36a', 0.9 * glint);
  solid(ctx, poly(st), { fill: c('#eba92e', '#8f6a6c'), light: [-0.6, -0.8], lit: c('#fff0a8', '#b08a86'), litW: 7 * s, shade: '#a2622c', shadeW: 7 * s });
  if (glint > 0) for (const [a, l] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, 0.5], [-Math.PI / 4, 0.5]]) line(ctx, [[9 * s - Math.cos(a) * 34 * s * l * glint, 26 * s - Math.sin(a) * 34 * s * l * glint], [9 * s + Math.cos(a) * 34 * s * l * glint, 26 * s + Math.sin(a) * 34 * s * l * glint]], '#fffbe0', 2.6 * s, { a: 0.9 });
  ctx.restore();
}
/**
 * She stands with her feet at (x, y), h = height, looking to the left (dir -1) or right. tell 0…1: how much her hands speak.
 * sheet: 'back' (hidden behind her), 'front' (held out; lower 0…1 lets it sink), null
 */
export function daughter(ctx, x, y, h, t, { dir = -1, tell = 0, sheet = 'back', lower = 0, look = 0.35, light = [-1, -0.3], rim = '#fff3cf', rimA = 1, glint = 0, shade = 0, pack = true, hop = 0, hands = null } = {}) {
  const k = h / 100, w1 = Math.sin(t * 5.2) * tell, w2 = Math.sin(t * 5.2 + 1.9) * tell, up = Math.max(0, w1) * 1.4 * hop, Y = y - up * k;
  const near = sheet === 'front' ? [lerp(27, 12, lower), lerp(-66, -40, lower)] : [lerp(4, 17 + 6 * w1, tell), lerp(-41, -62 - 13 * w1, tell)], far = sheet === 'back' ? [-11.5, -43] : sheet ? [lerp(24, 13, lower), lerp(-64, -39, lower)] : [lerp(5, 21 + 7 * w2, tell), lerp(-41, -66 - 15 * w2, tell)];
  if (sheet === 'back') goldSheet(ctx, x - dir * 16.5 * k, Y - 38 * k, 0.17 * k, dir * 0.3, { glint, shade });
  kid3(ctx, x, Y, h, t, { dir, look, hand: hands?.[0] ?? near, handF: hands?.[1] ?? far, light, rim, rimA, pack });
  if (sheet === 'front') { const at = [x + dir * lerp(32, 15, lower) * k, Y + lerp(-68, -37, lower) * k]; goldSheet(ctx, at[0], at[1], 0.2 * k, dir * lerp(-0.16, 0.3, lower), { glint, shade }); }
}
// ---------- what the shadow tells: figures cut from one dark paper. Units: 100 = the height of a door; (0, 0) = left foot, up is negative ----------
const hole = (ctx, sh, light) => fill(ctx, sh, light);
const TALE = [
  { w: 118, draw(ctx, t, c, hi) { // the school
    fill(ctx, poly([[4, 0], [4, -58], [-3, -58], [30, -80], [42, -88], [42, -104], [37, -104], [50, -124], [63, -104], [58, -104], [58, -88], [70, -80], [103, -58], [96, -58], [96, 0]]), c);
    line(ctx, [[50, -124], [50, -140]], c, 2.4); fill(ctx, poly([[50, -140], [66 + 2 * Math.sin(t * 6), -135], [50, -129]]), c);
    for (const x of [12, 28, 62, 78]) hole(ctx, rrect(x, -46, 10, 17, 1), hi); hole(ctx, rrect(44, -30, 12, 30, 2), hi); hole(ctx, circ(50, -78, 6), hi); hole(ctx, poly([[46, -100], [54, -100], [54, -92], [46, -92]]), hi); fill(ctx, circ(50 + 2.4 * Math.sin(t * 9), -94, 2.6), c);
  } },
  { w: 92, draw(ctx, t, c) { // a dog that runs along
    const r = t * 9, y = -4 * Math.abs(Math.sin(r / 2)); ctx.save(); ctx.translate(0, y);
    for (const [hx, ph] of [[18, 0], [24, 0.7], [58, 2.4], [63, 3.1]]) { const a = Math.sin(r + ph) * 0.75, kx = hx + Math.sin(a) * 14, ky = -26 + Math.cos(a) * 14; fill(ctx, limb([[hx, -28], [kx, ky], [kx + Math.sin(a - 0.5) * 13, ky + Math.cos(a - 0.5) * 12]], [9, 6, 4.6], { n: 10 }), c); }
    fill(ctx, blob([[10, -36], [26, -44], [52, -44], [70, -48], [72, -30], [56, -22], [28, -22], [12, -26]], 0.95), c); fill(ctx, limb([[12, -36], [2, -48], [-6 - 3 * Math.sin(t * 16), -58]], [6, 5, 3], { n: 10 }), c);
    fill(ctx, blob([[64, -46], [66, -60], [78, -66], [90, -60], [104, -54], [104, -47], [90, -46], [80, -42], [70, -40]], 0.8), c); fill(ctx, blob([[70, -62], [64, -52 + 3 * Math.sin(r)], [68, -44 + 3 * Math.sin(r)], [76, -52]], 0.9), c); ctx.restore();
  } },
  { w: 104, draw(ctx, t, c) { // a friend: two girls and a skipping rope
    const j = Math.abs(Math.sin(t * 5)) * 11, girl = (x, y, tails, arm) => { fill(ctx, circ(x, y - 66, 11), c); for (const s of [-1, 1]) if (tails) fill(ctx, blob([[x + s * 8, y - 72], [x + s * 18, y - 74 + 2 * Math.sin(t * 10)], [x + s * 21, y - 62], [x + s * 13, y - 62]], 0.9), c); fill(ctx, poly([[x - 6, y - 57], [x + 6, y - 57], [x + 17, y - 20], [x - 17, y - 20]]), c); for (const s of [-1, 1]) { fill(ctx, limb([[x + s * 6, y - 22], [x + s * 7, y - 9], [x + s * 6, y]], [6, 5, 5], { n: 8 }), c); fill(ctx, limb([[x + s * 4, y - 54], [x + s * 16, y - 46], [x + s * (arm ? 26 : 20), y - (arm ? 54 : 34)]], [5, 4.4, 4], { n: 8 }), c); } };
    girl(32, -j, true, true); girl(80, -j * 0.6, false, false);
    const a = t * 5 * 2, ry = -32 - 44 * Math.cos(a) - j; line(ctx, curveOpen([[6, -54 - j], [2, (ry - 40) / 2 - 10], [32, ry], [62, (ry - 40) / 2 - 10], [58, -54 - j]], 8), c, 2.2);
  } },
  { w: 128, draw(ctx, t, c) { // rain, and one umbrella for two
    fill(ctx, blob([[6, -118], [16, -140], [40, -146], [62, -152], [88, -144], [112, -138], [122, -118], [96, -110], [60, -112], [28, -108]], 0.95), c);
    for (let i = 0; i < 22; i++) { const u = (rn(i * 3) + t * (1.3 + 0.4 * rn(i))) % 1, x = 6 + 116 * rn(i * 7) - 16 * u, y = -108 + 108 * u; if (Math.abs(x - 62) < 40 && y > -78 + Math.abs(x - 62) * 0.4) continue; line(ctx, [[x, y], [x - 2.4, y + 11]], c, 2.1); }
    fill(ctx, poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI + (i / 12) * Math.PI; return [62 + 41 * Math.cos(a), -56 + 31 * Math.sin(a)]; }), [90, -51], [76, -56], [62, -51], [48, -56], [34, -51]]), c); line(ctx, [[62, -88], [62, -20]], c, 2.6);
    for (const [x, s] of [[48, 1], [74, 0.88]]) { fill(ctx, circ(x, -45 * s, 7.5), c); fill(ctx, poly([[x - 5, -39 * s], [x + 5, -39 * s], [x + 11, -14], [x - 11, -14]]), c); for (const q of [-4, 4]) fill(ctx, limb([[x + q, -15], [x + q, 0]], [5, 5], { n: 4 }), c); }
  } },
  { w: 190, draw(ctx, t, c, hi) { // the bus home, too long for the picture
    const b = -1.2 * Math.abs(Math.sin(t * 11)); fill(ctx, rrect(4, -74 + b, 180, 62, 9), c); for (let i = 0; i < 6; i++) { hole(ctx, rrect(14 + i * 27, -64 + b, 20, 22, 3), hi); if (i % 2 === 0) { fill(ctx, circ(24 + i * 27, -48 + b, 6.5), c); fill(ctx, rrect(17 + i * 27, -44 + b, 14, 6, 2), c); } } for (const x of [38, 146]) { fill(ctx, circ(x, -11, 13), c); hole(ctx, circ(x, -11, 5), hi); }
  } },
  { w: 120, draw(ctx, t, c) { // and a tree, and so on
    fill(ctx, poly([[50, 0], [54, -52], [66, -52], [72, 0]]), c); fill(ctx, blob([[8, -70], [16, -112], [50, -140], [92, -128], [114, -92], [100, -58], [60, -46], [24, -50]], 0.95), c); line(ctx, curveOpen([[86, -66], [90, -44], [88, -22]], 5), c, 2.4); fill(ctx, rrect(78, -22, 22, 4, 1), c);
  } },
];
/** x where the figures begin (units) */
const TALEX = TALE.reduce((l, f) => [...l, l.at(-1) + f.w + 10], [0]);
/**
 * HER SHADOW TELLS: the figures stand on one dark ribbon that runs to the right, each grows out of the end of the one before.
 * (x, y) = where the ribbon leaves her hand / its base line, s = px per unit, front(i) = 0…1 how far figure i has grown, light = colour of the wall that shines through the holes
 */
export function shadowTale(ctx, x, y, s, t, front, { colour = '#4a3578', light = '#ffe9b4', from = null } = {}) {
  const n = TALE.length; let last = -1; for (let i = 0; i < n; i++) if (front(i) > 0) last = i;
  if (last < 0) return;
  const end = TALEX[last] + (TALE[last].w + 4) * E.sio(clamp(front(last) * 1.3));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const top = [], N = 60; for (let i = 0; i <= N; i++) { const X = (end * i) / N; top.push([X, -1.6 - 1.5 * Math.sin(X * 0.05 + t * 3) - 3 * Math.exp(-(((X - end) / 14) ** 2)) * 2]); }
  fill(ctx, poly([...top, [end + 5, 2], [0, 7]]), colour);
  if (from) { const [a, b] = [(from[0] - x) / s, (from[1] - y) / s]; fill(ctx, limb([[a, b], [a + 26, b + 34 + 4 * Math.sin(t * 3)], [2, -26], [10, 0]], [3.4, 5, 7, 9], { n: 30 }), colour); }
  for (let i = 0; i <= last; i++) { const u = front(i); if (u <= 0) continue; ctx.save(); ctx.translate(TALEX[i], 0); const g = E.back(clamp(u)), w = 1 - clamp(u); ctx.transform(0.55 + 0.45 * Math.min(1, g), 0, -0.5 * w, g, 0, 0); TALE[i].draw(ctx, t, colour, light); ctx.restore(); }
  ctx.restore();
}
export const TALEAT = (i) => TALEX[i];
/** The story as a soap bubble, small dark figures drift in it. pop 0…1 = it bursts */
export function storyBubble(ctx, x, y, r, t, pop = 0, colour = '#5a4590') {
  if (pop <= 0) {
    const sh = blob(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (1 + 0.022 * Math.sin(t * 5 + i * 2.4)); return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }), 1);
    fill(ctx, sh, gradR(ctx, x - r * 0.2, y - r * 0.25, r * 1.24, [0, 'rgba(255,250,236,.10)'], [0.6, 'rgba(255,226,214,.20)'], [0.84, 'rgba(176,222,255,.42)'], [1, 'rgba(255,196,224,.78)']));
    clipTo(ctx, sh, () => {
      ctx.save(); ctx.globalAlpha *= 0.62; const u = (t * 0.16) % 1; [0, 1, 2].forEach((i) => { const a = ((i / 3 + u) % 1), px = x + (a * 2.6 - 1.5) * r, sc = r * 0.0068; ctx.save(); ctx.translate(px, y + r * 0.42 - 0.16 * r * Math.sin(a * 6)); ctx.scale(sc, sc); TALE[i].draw(ctx, t, colour, 'rgba(255,240,220,.8)'); ctx.restore(); }); ctx.restore();
      line(ctx, Array.from({ length: 16 }, (_, i) => { const a = 0.25 + (i / 15) * 1.25; return [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86]; }), '#ffd3a4', r * 0.07, { a: 0.75 }); line(ctx, Array.from({ length: 16 }, (_, i) => { const a = 3.4 + (i / 15) * 1.1; return [x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9]; }), '#bff0ff', r * 0.05, { a: 0.8 });
    });
    wire(ctx, sh, '#fffaf0', Math.max(1.6, r * 0.022), 0.95);
    // the window of the hallway shines in it
    for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const px = x + (-0.62 + a * 0.17) * r, py = y + (-0.56 + b * 0.19 - a * 0.05) * r; fill(ctx, poly([[px, py], [px + 0.15 * r, py - 0.045 * r], [px + 0.14 * r, py + 0.13 * r], [px - 0.01 * r, py + 0.17 * r]]), 'rgba(255,255,250,.95)'); }
  } else if (pop < 1) {
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + 0.2 * rn(i), d = r * (1 + (0.35 + 0.5 * rn(i + 3)) * E.outC(pop)), l = r * 0.2 * (1 - pop) * (0.5 + rn(i + 7)); line(ctx, [[x + Math.cos(a) * d, y + Math.sin(a) * d + 60 * pop * pop], [x + Math.cos(a) * (d + l), y + Math.sin(a) * (d + l) + 60 * pop * pop]], i % 3 ? '#fffaf0' : '#ffd3e6', (r * 0.045 + 1) * (1 - pop)); }
    wire(ctx, circ(x, y, r * (1 + 0.16 * pop)), '#fffaf0', r * 0.03 * (1 - pop), 0.8 * (1 - pop));
  }
}

// =====================================================================================================================
// THE CAR IN FRONT OF YOUR HOUSE (3.47): seen from the back seat. You at the wheel from behind, the key in your hand, and behind the
// windscreen the house in the morning with one bright window.
//   carBeforeHouse(ctx, t, { pull, from, push, key, swing, glint, look, shadow, lamp })
//   pull 0…1   0 = nothing but the window, exactly in the rectangle from = [x, y, w, h] on the screen; 1 = we sit in the car
//   push 0…1   slow way in · key 0…1 your hand comes up with the key · swing how much the key still swings · glint 0…1 on the key · look 0…1 your head turns to the window
//   shadow(ctx, x, y, h)   draws who stands in the window: foot point and height; only the outline is used
// =====================================================================================================================
const PANE = { x: 1250, y: 372, w: 256, h: 310, sx: 1062, sy: 372 }; // middle of the window in the painting, its size, its place on the screen
const housePlate = () => plate('3.47 house', 2300, 1000, (x) => {
  x.fillStyle = grad(x, 0, 0, 0, 640, '#5a66b0', [0.45, '#bfa0c6'], [0.75, '#f7bd96'], [1, '#ffe0a8']); x.fillRect(0, 0, 2300, 1000);
  speck(x, 2300, 0, 1000, 420, '#454a98', 0.75); K.stipple(x, 330, 560, 900, '#ffe9b4', 0.9, { pow: 1.6 }); fill(x, circ(330, 520, 46), '#fff6d8');
  for (const [cx, cy, w, h] of [[520, 190, 560, 34], [1900, 100, 700, 30], [760, 330, 420, 20]]) { const s = blob([[cx - w / 2, cy, 1], [cx - w * 0.2, cy - h], [cx + w * 0.2, cy - h * 0.6], [cx + w / 2, cy, 1], [cx, cy + h * 0.5]], 0.9); fill(x, s, '#8a6fae'); clipTo(x, s, () => speck(x, cx - w * 0.4, cy + h, cx + w * 0.1, cy - h, '#ffd2a4', 0.9)); }
  const F = 650, tree = (cx, cy, r, c, l) => { fill(x, poly([[cx - r * 0.07, cy], [cx + r * 0.07, cy], [cx + r * 0.1, F + 8], [cx - r * 0.1, F + 8]]), c); solid(x, blob(Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * TAU, q = r * (0.86 + 0.26 * rn(cx + i * 3)); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q * 0.9]; }), 0.95), { fill: c, light: [-1, -0.3], lit: l, litW: r * 0.8, shade: '#2a2358', shadeW: r }); };
  // hills and neighbours in the haze
  fill(x, poly([[0, 560], [330, 520], [760, 556], [1200, 520], [1700, 548], [2300, 512], [2300, 1000], [0, 1000]]), '#a07a98'); clipTo(x, poly([[0, 560], [330, 520], [760, 556], [1200, 520], [1700, 548], [2300, 512], [2300, 1000], [0, 1000]]), () => speck(x, 250, 520, 900, 560, '#ffcf9a', 0.8));
  tree(610, 520, 84, '#6f5486', '#ffcf98'); tree(2010, 430, 150, '#4b3b74', '#eba786'); tree(2230, 500, 96, '#53427c', '#eba786');
  // the house: its narrow side in the sun, its front in shade, the light only grazes it
  const [L0, R0] = [900, 1850], side = poly([[L0 - 170, 318], [L0, 262], [L0, F], [L0 - 170, F - 8]]), front = rrect(L0, 226, R0 - L0, F - 226, 0);
  fill(x, side, '#ffc992'); clipTo(x, side, () => { speck(x, L0, F, L0 - 190, 400, '#e2876d', 0.75); for (let i = 0; i < 16; i++) line(x, [[L0 - 170, 330 + i * 24], [L0, 276 + i * 27]], '#c97f68', 2, { a: 0.4 }); });
  fill(x, front, grad(x, L0, 0, R0, 0, '#8d79b8', [0.4, '#7a69ac'], [1, '#544a8c'])); clipTo(x, front, () => { for (let i = 0; i < 17; i++) line(x, [[L0, 250 + i * 25], [R0, 250 + i * 25]], '#463c80', 2.2, { a: 0.42 }); speck(x, R0, 240, L0 + 300, 560, '#352c6a', 0.8); speck(x, L0, 640, L0 + 220, 520, '#f0b09a', 0.75); });
  fill(x, poly([[L0 - 40, 252], [R0 + 50, 252], [R0 + 50, 276], [L0, 290]]), 'rgba(38,28,88,.5)');
  const roof = poly([[L0 - 226, 330], [L0 - 40, 20], [R0 - 130, 20], [R0 + 60, 254], [L0 - 12, 254]]); fill(x, roof, '#453871'); clipTo(x, roof, () => { for (let i = 0; i < 12; i++) line(x, [[L0 - 300, 36 + i * 22], [R0 + 80, 36 + i * 22]], '#2c2456', 3, { a: 0.7 }); speck(x, L0 - 240, 260, L0 + 330, 130, '#ffb38c', 0.85); speck(x, R0, 30, L0 + 500, 200, '#2a2254', 0.7); });
  fill(x, poly([[L0 - 230, 330], [L0 - 12, 254], [L0 - 12, 266], [L0 - 230, 342]]), '#fff0dc'); fill(x, rrect(L0 - 14, 252, R0 - L0 + 76, 11, 0), '#9d8cc2');
  // front door, two steps, a path
  const dx = 1610, dw = 136, dy = 330; solid(x, rrect(dx - 14, dy - 14, dw + 28, F - dy + 14, 2), { fill: '#b9a7d0', light: [-1, -0.3], lit: '#ffeedd', litW: 9, shade: '#8573a8', shadeW: 10 }); fill(x, rrect(dx, dy, dw, F - dy, 1), '#2f2f6c'); clipTo(x, rrect(dx, dy, dw, F - dy, 1), () => { speck(x, dx + dw, F, dx + 20, dy + 40, '#1b1b52', 0.85); speck(x, dx, F, dx + 50, dy + 60, '#8a7ac0', 0.5); }); for (const y0 of [dy + 20, dy + 160]) wire(x, rrect(dx + 20, y0, dw - 40, 118, 1), '#6562ac', 3); fill(x, circ(dx + 20, dy + 152, 6), '#ffd28a');
  // the window: only frame and sill, its light is alive
  const [wx, wy] = [PANE.x - PANE.w / 2, PANE.y - PANE.h / 2]; solid(x, rrect(wx - 17, wy - 17, PANE.w + 34, PANE.h + 34, 2), { fill: '#d9c8df', light: [-1, -0.4], lit: '#fff5e6', litW: 9, shade: '#8a78ac', shadeW: 12 }); fill(x, rrect(wx - 32, wy + PANE.h + 15, PANE.w + 64, 15, 1), '#fff0e4'); fill(x, rrect(wx - 26, wy + PANE.h + 30, PANE.w + 52, 10, 0), 'rgba(38,28,88,.5)');
  // garden: hedge, lawn, path
  const lawn = poly([[0, 662], [900, 646], [1850, 646], [2300, 656], [2300, 1000], [0, 1000]]); fill(x, lawn, '#6f5a86'); clipTo(x, lawn, () => { speck(x, 200, 670, 1200, 780, '#ffc08e', 0.8); });
  fill(x, poly([[dx - 26, 650], [dx + dw + 26, 650], [dx + dw + 90, 780], [dx - 150, 780]]), '#cbaab4'); fill(x, poly([[dx - 30, F - 4], [dx + dw + 30, F - 4], [dx + dw + 40, F + 14], [dx - 44, F + 14]]), '#e9cfcf');
  const hedge = (x0, x1, c, l, s) => { const n = Math.round((x1 - x0) / 74), top = Array.from({ length: n + 1 }, (_, i) => [lerp(x0, x1, i / n), 652 - 26 * rn(i * 5 + x0) - (i % 2 ? 14 : 0)]); solid(x, blob([[x0 - 10, 770, 1], ...top, [x1 + 10, 770, 1]], 0.8), { fill: c, light: [-0.7, -1], lit: l, litW: 26, shade: s, shadeW: 70 }); };
  hedge(-30, 820, '#5a4680', '#ffc592', '#2a2156'); hedge(980, 1500, '#40356a', '#eba786', '#211a4c'); hedge(1850, 2340, '#3f3468', '#d9917c', '#211a4c');
});
/** Everything round the windscreen, and the dashboard with the low sun on its edge. (100, 60) = upper left corner of the screen */
const cabin = () => plate('3.47 cabin', 2120, 1240, (x) => {
  x.translate(100, 60);
  const glass = blob([[150, 90], [540, 40], [960, 28], [1380, 40], [1772, 90], [1868, 380], [1908, 660, 1], [1500, 640], [960, 630], [420, 640], [12, 660, 1], [52, 380]], 0.72);
  x.save(); x.beginPath(); x.rect(-100, -60, 2120, 1240); glass(x); x.clip('evenodd');
  x.fillStyle = grad(x, 0, -60, 0, 1080, '#241d56', [0.3, '#1c1648'], [0.6, '#151037'], [1, '#0a0726']); x.fillRect(-100, -60, 2120, 1240);
  speck(x, 1920, 200, 1700, 420, '#7a4a68', 0.55); speck(x, 0, -60, 0, 60, '#0d0a2c', 0.8); x.restore();
  line(x, curveOpen([[12, 660], [52, 380], [150, 90], [540, 40], [960, 28], [1380, 40], [1772, 90], [1868, 380], [1908, 660]], 12), '#0b0826', 17); line(x, curveOpen([[1380, 53], [1762, 102], [1856, 384], [1895, 656]], 12), '#ffbd8e', 3.6, { a: 0.85 });
  // the sun visor
  solid(x, blob([[300, 20], [330, 104], [800, 86], [812, 14]], 0.35), { fill: '#2b2360', light: [-0.4, 1], lit: '#7a5a86', litW: 14, shade: '#120e38', shadeW: 30 });
  const top = [[-100, 700, 1], [260, 664], [960, 646], [1660, 664], [2020, 700, 1]], dash = blob([...top, [2020, 1200, 1], [-100, 1200, 1]], 0.7); fill(x, dash, grad(x, 0, 650, 0, 960, '#2a2056', [0.25, '#1b1546'], [1, '#0b0828']));
  clipTo(x, dash, () => { speck(x, 150, 650, 900, 730, '#ffb487', 0.95); speck(x, 0, 640, 0, 700, '#c98070', 0.6); fill(x, blob([[-100, 790, 1], [300, 742], [960, 726], [1660, 742], [2020, 790, 1], [2020, 1200, 1], [-100, 1200, 1]], 0.7), grad(x, 0, 730, 0, 1000, '#1b1546', [1, '#0a0724'])); });
  line(x, curveOpen([[-100, 700], [260, 664], [960, 646], [1660, 664], [2020, 700]], 12), '#ffcf9e', 3.4, { a: 0.75 }); line(x, curveOpen([[-100, 790], [300, 742], [960, 726], [1660, 742], [2020, 790]], 12), '#8a5a74', 2.6, { a: 0.7 });
  for (const a of [1150, 1330]) { solid(x, rrect(a, 764, 156, 56, 9), { fill: '#0f0a30', light: [-0.4, -1], lit: '#5a4070', litW: 4, shade: '#060318', shadeW: 10 }); for (let i = 1; i < 5; i++) line(x, [[a + i * 31, 771], [a + i * 31 - 4, 813]], '#30266a', 4.4); }
  // steering wheel
  const [sx, sy, R] = [566, 846, 262]; x.save(); x.translate(sx, sy); x.scale(1, 0.9); wire(x, circ(0, 0, R), '#0a0626', 40); wire(x, circ(0, 0, R + 13), '#2c2258', 7); x.restore(); line(x, Array.from({ length: 24 }, (_, i) => { const a = 4.9 + (i / 23) * 1.1; return [sx + Math.cos(a) * (R + 15), sy + Math.sin(a) * (R + 15) * 0.9]; }), '#ffb98a', 6, { a: 0.9 }); for (const a of [0.15, 1.57]) line(x, [[sx, sy], [sx + Math.cos(a) * R, sy + Math.sin(a) * R * 0.9]], '#0a0626', 46);
});
/** You from behind: dark hair, neck, the hood of the yellow coat, before it the headrest and the back of the seat. (430, 300) = middle of the head */
const driver = () => plate('3.47 driver', 860, 1060, (x) => {
  x.translate(430, 300);
  const coat = blob([[-330, 800, 1], [-318, 420], [-250, 262], [-120, 208], [120, 208], [250, 262], [318, 420], [330, 800, 1]], 0.85);
  solid(x, coat, { fill: '#dc9a2c', light: [-1, -0.35], lit: '#ffdf86', litW: 46, shade: '#6e3f3a', shadeW: 230 });
  // neck, ear, hair
  fill(x, blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6), '#a2614a'); clipTo(x, blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6), () => speck(x, -70, 120, 20, 130, '#ffca98', 0.8));
  const ear = blob([[104, -14], [128, -24], [138, 0], [126, 34], [102, 40]], 0.9); solid(x, ear, { fill: '#c98058', light: [-1, -0.3], lit: '#ffd9a8', litW: 6, shade: '#8a4c44', shadeW: 14 });
  const hair = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95);
  solid(x, hair, { fill: '#1d1a56', light: [-1, -0.45], lit: '#7f86d6', litW: 60, shade: '#0b0830', shadeW: 130 }); clipTo(x, hair, () => { for (let i = 0; i < 9; i++) line(x, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), '#3a3a8c', 2.4, { a: 0.34 }); });
  line(x, curveOpen([[-117, 10], [-105, -78], [-50, -129], [10, -137]], 10), '#ffd9a0', 6, { a: 0.95 });
  // the hood, thrown back
  const hood = blob([[-196, 196], [-150, 128], [-70, 106], [0, 118], [74, 106], [156, 130], [200, 198], [150, 262], [0, 306], [-150, 262]], 0.95); solid(x, hood, { fill: '#eda92f', light: [-1, -0.5], lit: '#ffe795', litW: 52, shade: '#8a4f38', shadeW: 120 });
  line(x, curveOpen([[-168, 190], [-90, 150], [0, 160], [96, 150], [172, 192]], 10), '#9a5c34', 5, { a: 0.75 }); line(x, curveOpen([[-120, 236], [0, 262], [120, 238]], 10), '#9a5c34', 4, { a: 0.5 }); line(x, curveOpen([[-197, 192], [-151, 126], [-70, 104]], 8), '#fff0bc', 5, { a: 0.9 });
  // headrest and seat
  for (const a of [-52, 40]) line(x, [[a, 330], [a, 400]], '#5a4f8c', 13); solid(x, blob([[-150, 262], [-128, 214], [0, 204], [128, 214], [150, 262], [146, 330], [116, 362], [-116, 362], [-146, 330]], 0.8), { fill: '#241c52', light: [-1, -0.5], lit: '#a8789a', litW: 17, shade: '#0c0828', shadeW: 110 });
  const seat = blob([[-262, 800, 1], [-256, 480], [-216, 404], [-110, 384], [110, 384], [216, 404], [256, 480], [262, 800, 1]], 0.8); solid(x, seat, { fill: '#1f184a', light: [-1, -0.6], lit: '#a8789a', litW: 22, shade: '#0a0624', shadeW: 220 }); line(x, curveOpen([[-190, 800], [-184, 500], [-120, 440], [120, 440], [184, 500], [190, 800]], 12), '#0c0828', 6, { a: 0.8 });
});
const nextSeat = () => plate('3.47 next seat', 560, 640, (x) => {
  x.translate(280, 40); for (const a of [-44, 44]) line(x, [[a, 110], [a, 190]], '#4a4078', 12); solid(x, blob([[-136, 62], [-116, 14], [0, 4], [116, 14], [136, 62], [132, 124], [104, 150], [-104, 150], [-132, 124]], 0.8), { fill: '#1b1546', light: [-1, -0.4], lit: '#c98a86', litW: 15, shade: '#090521', shadeW: 90 });
  solid(x, blob([[-246, 640, 1], [-240, 270], [-200, 194], [-100, 174], [100, 174], [200, 194], [240, 270], [246, 640, 1]], 0.8), { fill: '#181240', light: [-1, -0.4], lit: '#b87c84', litW: 20, shade: '#080420', shadeW: 190 });
});
/** Your hand with the key ring between two fingers; (560, 200) = where they meet */
const keyHand = () => plate('3.47 hand', 760, 620, (x) => K.hand(x, 'pinch', 560, 200, 0.86, 0, { m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-1, -0.5], rim: '#ffe6b0', rimA: 1, sleeveLen: 700, r: 0.12, flip: -1 }));
export function carBeforeHouse(ctx, t, { pull = 1, from = null, push = 0, key = 1, swing = 0, glint = 0, look = 0, shadow = null, lamp = 1 } = {}) {
  const zEnd = lerp(1, 1.07, push), z0 = from ? from[3] / PANE.h : zEnd, Z = z0 ** (1 - pull) * zEnd ** pull, mid = from ? [from[0] + from[2] / 2, from[1] + from[3] / 2] : [PANE.sx, PANE.sy], cx = lerp(mid[0], PANE.sx, pull), cy = lerp(mid[1], PANE.sy, pull);
  ctx.drawImage(housePlate(), cx - PANE.x * Z, cy - PANE.y * Z, 2300 * Z, 1000 * Z);
  // the window and who stands in it
  const [w, h] = [PANE.w * Z, PANE.h * Z], [x0, y0] = [cx - w / 2, cy - h / 2], win = rrect(x0, y0, w, h, 0);
  wash(ctx, cx, cy, 1.3 * h, '#ffc26a', 0.42 * lamp); fill(ctx, win, grad(ctx, 0, y0, 0, y0 + h, '#ffe9b0', [1, '#ffc67c']));
  const bar = seg(pull, 0.05, 0.4); if (bar > 0) { ctx.save(); ctx.globalAlpha *= bar; for (const b of [rrect(cx - 3.4 * Z, y0, 6.8 * Z, h, 0), rrect(x0, y0 + h * 0.4, w, 6.8 * Z, 0)]) fill(ctx, b, '#cf9560'); ctx.restore(); }
  if (shadow) clipTo(ctx, win, () => silhouette(ctx, '#5d3a63', (c) => shadow(c, x0 + w * 0.52, y0 + h * 1.04, h * 0.88), 0.94));
  if (pull < 0.02) return;
  // glass: two bands of sun
  const e = pull, S = (k) => lerp(k, 1, e) * (1 + 0.03 * push * k), about = (s, dx, dy, fn) => { ctx.save(); ctx.translate(PANE.sx + dx, PANE.sy + dy); ctx.scale(s, s); ctx.translate(-PANE.sx, -PANE.sy); fn(); ctx.restore(); };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= e; fill(ctx, poly([[1240, 20], [1420, 24], [1130, 660], [930, 660]]), 'rgba(255,226,176,.10)'); fill(ctx, poly([[1480, 30], [1536, 32], [1262, 660], [1196, 660]]), 'rgba(255,226,176,.08)'); ctx.restore();
  about(S(2.1), 0, 60 * (1 - e), () => ctx.drawImage(cabin(), -100, -60));
  about(S(3.2), 0, 0, () => { ctx.drawImage(nextSeat(), 1600 - 280, 560 - 40);
    // the hand with the key comes up from behind the seat
    const up = 1 - key, hx = 1046 - 150 * up, hy = 604 + 330 * up + 3 * Math.sin(t * 1.7) * swing, a = 0.3 * swing * Math.sin(t * 8.2) + 0.03;
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.42 + 0.25 * up); ctx.translate(-560, -200); const ring = (part) => { ctx.save(); ctx.translate(560, 200); ctx.rotate(0.42 - 0.25 * up); keys3(ctx, 5, -6, 1.02, a, part); ctx.restore(); };
    ring(1); ctx.drawImage(keyHand(), 0, 0); ring(2); ctx.restore();
    if (glint > 0.02) { wash(ctx, hx + 4, hy + 60, 120, '#ffe6a8', 0.75 * glint); for (const r of [0, Math.PI / 2]) { const l = 62 * glint; line(ctx, [[hx + 2 - Math.cos(r) * l, hy + 58 - Math.sin(r) * l], [hx + 2 + Math.cos(r) * l, hy + 58 + Math.sin(r) * l]], '#fff8e2', 3.4, { a: glint }); } }
    ctx.save(); ctx.translate(500 + 7 * look, 404); ctx.rotate(0.03 * look); ctx.drawImage(driver(), -430, -300); ctx.restore(); });
}

// =====================================================================================================================
// THE DINNER (3.40) AND ITS WINDOW IN THE MORNING (3.41): one room, one camera
// =====================================================================================================================
export const PANES40 = { x: -60, y: 96, w: 480, h: 370 }; // the window in the units of the dinner room
/** Your street behind the window; night and morning have the same outlines, so the light may change while we look */
const acrossStreet = (night) => plate(`3.40 street ${night ? 'night' : 'morning'}`, 1536, 1184, (g) => {
  g.scale(3.2, 3.2); const c = (a, b) => (night ? a : b), [W, H] = [480, 370];
  g.fillStyle = night ? grad(g, 0, 0, 0, 300, '#0c1140', [1, '#38408c']) : grad(g, 0, 0, 0, 300, '#6a79c2', [0.5, '#d9a9bc'], [0.82, '#ffcf9a'], [1, '#ffe3ae']); g.fillRect(0, 0, W, H);
  if (night) { for (let i = 0; i < 26; i++) fill(g, circ(480 * rn(i + 5), 170 * rn(i * 3 + 1), 0.7 + rn(i * 7)), '#e8ecff'); solid(g, circ(384, 62, 21), { fill: '#f3ead0', light: [-0.6, -0.6], lit: '#ffffff', litW: 12, shade: '#b9a8c8', shadeW: 14 }); }
  else { K.stipple(g, 34, 200, 200, '#fff0c4', 0.75, { pow: 1.7 }); for (const [x, y, w] of [[250, 60, 170], [410, 120, 150], [60, 90, 110]]) { const s = blob([[x - w / 2, y, 1], [x - w * 0.2, y - 13], [x + w * 0.2, y - 9], [x + w / 2, y, 1], [x, y + 5]], 0.9); fill(g, s, '#a98fc0'); clipTo(g, s, () => speck(g, x - w * 0.4, y + 12, x + w * 0.1, y - 12, '#ffd9b0', 0.9)); } }
  // hills, then the houses across the street
  const far = poly([[0, 250], [90, 228], [200, 246], [330, 222], [480, 244], [480, 370], [0, 370]]); fill(g, far, c('#1d2360', '#b98aa0')); clipTo(g, far, () => speck(g, 60, 220, 330, 260, c('#2c3480', '#ffcf9a'), 0.8));
  const house = (x, w, h, roof, m) => { const y = 318, wall = rrect(x, y - h, w, h, 0), side = poly([[x - w * 0.22, y - h + 8], [x, y - h], [x, y], [x - w * 0.22, y - 4]]); fill(g, side, c(m[0], m[2])); if (!night) clipTo(g, side, () => speck(g, x, y, x - w * 0.24, y - h, '#e58f70', 0.6)); fill(g, wall, c(m[1], m[3])); clipTo(g, wall, () => speck(g, x + w, y - h * 0.4, x + w * 0.1, y, c('#0a0d36', '#3c3276'), 0.8)); const top = poly([[x - w * 0.3, y - h + 10], [x + w * 0.42, y - h - roof], [x + w + 6, y - h + 3], [x + w + 6, y - h + 7], [x, y - h + 5], [x - w * 0.3, y - h + 14]]); fill(g, top, c('#141848', '#4a3a72')); clipTo(g, top, () => speck(g, x - w * 0.3, y - h, x + w * 0.4, y - h - roof * 0.4, c('#2a3074', '#ffb088'), 0.8)); return [x, y, w, h]; };
  const pane = (x, y, w, h, on) => { fill(g, rrect(x - 1.6, y - 1.6, w + 3.2, h + 3.2, 0.5), c('#3a3f80', '#e9d6e2')); fill(g, rrect(x, y, w, h, 0), on ? c('#f3bd66', '#ffdf9a') : c('#1b2058', '#54488c')); fill(g, rrect(x + w / 2 - 0.7, y, 1.4, h, 0), c('#3a3f80', '#d9c4da')); };
  house(330, 104, 66, 40, ['#1f2562', '#171b50', '#f2b48c', '#7b69a6']); pane(350, 272, 15, 19, true); pane(394, 272, 15, 19, false);
  house(206, 92, 78, 34, ['#232968', '#1a1f58', '#f5c096', '#8676b2']); pane(222, 258, 14, 18, false); pane(258, 258, 14, 18, true); fill(g, rrect(238, 288, 16, 30, 0.6), c('#10133e', '#3a3f86'));
  house(62, 100, 70, 38, ['#1f2562', '#171b50', '#ffd0a0', '#75639f']); pane(80, 268, 15, 19, true); pane(122, 268, 15, 19, true);
  const tree = (x, y, r) => { fill(g, poly([[x - 2.4, y], [x + 2.4, y], [x + 3.4, 320], [x - 3.4, 320]]), c('#0f1238', '#4a3560')); solid(g, blob(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * TAU, q = r * (0.86 + 0.26 * rn(x + i * 3)); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.92]; }), 0.95), { fill: c('#171c50', '#6b5488'), light: [-1, -0.3], lit: c('#333a86', '#ffc592'), litW: r * 0.8, shade: c('#0a0d34', '#33296a'), shadeW: r }); }; tree(182, 262, 24); tree(454, 250, 30); tree(24, 274, 20);
  // the street in front of them, long shadows to the right
  fill(g, rrect(0, 318, W, 52, 0), c('#161a4c', '#a78aa8')); if (!night) { for (const x of [62, 206, 330]) fill(g, poly([[x, 318], [x + 104, 318], [x + 220, 342], [x + 96, 342]]), '#7a659a'); speck(g, 0, 330, 220, 344, '#ffd3a0', 0.8); } fill(g, rrect(0, 342, W, 30, 0), c('#101340', '#6d5a92')); fill(g, rrect(0, 340, W, 2.4, 0), c('#2c3174', '#e8c4b4')); for (let i = 0; i < 6; i++) fill(g, rrect(14 + i * 84, 355, 40, 2.4, 0), c('#2c3174', '#c7aabf'));
  // a lantern post
  fill(g, rrect(306, 214, 2.6, 128, 0), c('#0d1038', '#4a3a72')); fill(g, poly([[300, 214], [314, 214], [311, 203], [303, 203]]), c('#ffd98c', '#6a5a92')); if (night) K.glow(g, 307, 210, 40, '#ffc870', 0.7);
});
const dinnerRoom = () => plate('3.40 room', 2500, 1500, (x) => {
  x.translate(290, 210); const F = 850; fill(x, rrect(-290, -210, 2500, F + 210), grad(x, 0, -100, 0, F, '#1f1c4e', [0.6, '#35265c'], [1, '#4c2f5c'])); speck(x, 0, F, 0, 300, '#6d3d5a', 0.45, { soft: 0.5, grain: 0.5 });
  solid(x, rrect(1540, 372, 250, 15, 3), { fill: '#5b3b5e', light: [-0.8, 0.5], lit: '#d79a7c', litW: 7, shade: '#2a1f48', shadeW: 8 });
  for (const [a, w, h, c] of [[1560, 26, 92, '#594a8c'], [1590, 20, 78, '#7a4a64'], [1614, 30, 100, '#4a4686'], [1650, 22, 84, '#8a5a5c']]) solid(x, rrect(a, 372 - h, w, h, 2), { fill: c, light: [-1, 0.2], lit: '#e2a88c', litW: 8, shade: '#231c48', shadeW: 9 });
  solid(x, blob([[1702, 372, 1], [1692, 330], [1716, 306], [1744, 330], [1734, 372, 1]], 0.9), { fill: '#6f4f86', light: [-1, 0.2], lit: '#e2a88c', litW: 12, shade: '#231c48', shadeW: 14 });
  fill(x, rrect(-290, F, 2500, 700), grad(x, 0, F, 0, 1120, '#3a2450', [1, '#170f30'])); line(x, [[-290, F], [2210, F]], '#7a4a68', 3, { a: 0.7 });
});
/** The wall with its window. dawn 0…1: night turns to morning; between(ctx) = what floats outside, behind the bars */
export function eveningWall(ctx, C, t, { dawn = 0, between = null } = {}) {
  const { X, Y, z } = C, { x, y, w, h } = PANES40, [ax, ay] = C.p(-290, -210); ctx.drawImage(dinnerRoom(), ax, ay, 2500 * z, 1500 * z);
  if (dawn > 0) { ctx.save(); ctx.globalAlpha *= dawn; ctx.fillStyle = grad(ctx, X(-300), 0, X(700), 0, '#4d3f82', [0.5, '#5c4a8e'], [1, '#3a2f70']); ctx.fillRect(-80, -80, 2080, 1240); ctx.restore(); }
  const W = rrect(X(x), Y(y), w * z, h * z, 0);
  if (dawn > 0) wash(ctx, X(x + w * 0.4), Y(y + h * 0.5), 560 * z, '#ffc592', 0.42 * dawn);
  solid(ctx, rrect(X(x - 17), Y(y - 17), (w + 34) * z, (h + 34) * z, 2), { fill: mixc('#54407a', '#8c79b4', dawn), light: [0.8, 0.5], lit: mixc('#d79a7c', '#ffd9b8', dawn), litW: 9 * z, shade: mixc('#2a2152', '#4a3d84', dawn), shadeW: 11 * z });
  clipTo(ctx, W, () => { ctx.drawImage(acrossStreet(true), X(x), Y(y), w * z, h * z); if (dawn > 0) { ctx.save(); ctx.globalAlpha *= dawn; ctx.drawImage(acrossStreet(false), X(x), Y(y), w * z, h * z); ctx.restore(); } if (between) between(ctx); });
  for (const b of [rrect(X(x + w / 2 - 5), Y(y), 10 * z, h * z, 0), rrect(X(x), Y(y + 150), w * z, 9 * z, 0)]) solid(ctx, b, { fill: mixc('#4a3870', '#75639f', dawn), light: [-1, -0.4], lit: mixc('#8a6a96', '#ffdcb8', dawn), litW: 3 * z, shade: '#33296a', shadeW: 4 * z });
  solid(ctx, rrect(X(x - 30), Y(y + h + 15), (w + 60) * z, 16 * z, 2), { fill: mixc('#5b3b5e', '#9d86b8', dawn), light: [-0.4, -1], lit: mixc('#d79a7c', '#ffe6cc', dawn), litW: 6 * z, shade: '#33296a', shadeW: 8 * z });
}
/** Table, lamp, the two at dinner. C may be closer to us than the wall: they leave the picture first */
export function eveningTable(ctx, C, t, { lookL = 0, lookR = 0, handL, handR, lamp = 1 } = {}) {
  const { X, Y, z, p } = C, F = 850, T = 582, [x0, x1] = [600, 1320], R = (x, y, w, h, r = 2) => rrect(X(x), Y(y), w * z, h * z, r * z);
  if (X(330) > 1990) return;
  wash(ctx, X(960), Y(F + 30), 640 * z, '#e8a25c', 0.5 * lamp, { sy: 0.16 });
  const wood = { fill: '#8a5247', light: [0, -1], lit: '#ffd08c', litW: 14 * z, shade: '#3a2148', shadeW: 14 * z };
  K.lamp(ctx, X(960), Y(214), 1.18 * z, t, { coneW: 1060, coneH: 540, coneA: 0.92 * lamp, on: lamp, m: { fill: '#7c3f54', lit: '#f2a47c', shade: '#34193f', rim: '#ffd9b0' }, cord: '#160f34' });
  const chair = { fill: '#53376a', lit: '#e3a07e', shade: '#241a44', rim: '#ffd9b0' }; K.chair(ctx, X(468), Y(F - 184), 1.22 * z, { view: 'side', dir: 1, light: [1, -1], m: chair }); K.chair(ctx, X(1452), Y(F - 184), 1.22 * z, { view: 'side', dir: -1, light: [-1, -1], m: chair });
  K.person(ctx, X(468), Y(F), 660 * z, t, { pose: 'sit', wear: 'd3clay', hair: 'curly', skin: { fill: '#c98a68', lit: '#ffdcb0', shade: '#74425a' }, dir: 1, look: lookL, light: [0.8, -0.5], rim: '#ffe0a8', rimA: 1, ph: 2.2, hand: handL });
  K.du(ctx, X(1452), Y(F), 660 * z, t, { pose: 'sit', dir: -1, look: lookR, light: [-0.8, -0.5], rim: '#ffe9b8', rimA: 1, hand: handR });
  for (const x of [x0 + 46, x1 - 74]) solid(ctx, poly([p(x, T + 20), p(x + 28, T + 20), p(x + 23, F), p(x + 6, F)]), { ...wood, light: [x < 960 ? 1 : -1, -0.2], litW: 7 * z });
  solid(ctx, R(x0, T, x1 - x0, 22, 6), wood); line(ctx, [p(x0 + 90, T + 2), p(x1 - 90, T + 2)], '#fff0c4', 4 * z, { a: 0.9 });
  for (const x of [716, 1204]) solid(ctx, blob([p(x - 62, T - 13), p(x - 31, T - 3), p(x, T - 1), p(x + 31, T - 3), p(x + 62, T - 13), p(x, T - 8)], 0.6), { fill: '#efe0e6', light: [0, -1], lit: '#ffffff', litW: 6 * z, shade: '#a886a8', shadeW: 6 * z });
  const bowl = blob([[...p(872, T - 44), 1], p(880, T - 14), [...p(910, T - 1), 1], [...p(1010, T - 1), 1], p(1040, T - 14), [...p(1048, T - 44), 1]], 0.8); solid(ctx, bowl, { fill: '#7f6fb8', light: [0, -1], lit: '#efd6e8', litW: 12 * z, shade: '#33265e', shadeW: 18 * z }); fill(ctx, ell(X(960), Y(T - 44), 88 * z, 11 * z), '#ffd9a0');
  for (const [i, k] of [[0, -34], [1, 6], [2, 40]]) line(ctx, Array.from({ length: 12 }, (_, j) => p(960 + k + 11 * Math.sin(j * 0.62 + t * 1.5 + i * 2), T - 56 - j * 8.5)), '#fff0d8', 7 * z, { a: 0.24 * (1 - i * 0.1) });
  for (const [x, u] of [[806, 0.5], [1118, 0.38]]) { solid(ctx, R(x - 15, T - 62, 30, 61, 4), { fill: '#a98fc0', light: [x < 960 ? 1 : -1, -0.6], lit: '#fff3e2', litW: 9 * z, shade: '#4f3d7c', shadeW: 10 * z }); fill(ctx, R(x - 12, T - 61 * u, 24, 61 * u - 4, 3), rgba('#d58a62', 0.8)); }
}

// ---------- the letter with the job in the other city, held against the light ----------
const LET = { w: 600, h: 700, hold: 70 };
const holdLetter = (part) => plate(`3.41 hands ${part}`, 1500, 900, (g) => { for (const f of [-1, 1]) K.hand(g, 'type', 750 + f * (LET.w / 2 - 84), 420, 1.12, 0, { flip: f, layer: part, tip: [36, 40], m: K.SKIN.you, sl: K.SLEEVE.coat, light: [-0.9, -0.5], rim: '#fff0c4', rimA: 1, sleeveLen: 700 }); });
/** (x, y) = middle of the sheet. city 0…1: the skyline shines through the paper and comes up. bars = [x of the upright bar, y of the level bar] of the window behind it, on the screen */
export function jobLetter(ctx, x, y, s, r, { city = 0, fold = 0, bars = null, hands = true, text = 1 } = {}) {
  const { w, h } = LET, page = rrect(-w / 2, -h / 2, w, h, 3); ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s);
  if (hands) ctx.drawImage(holdLetter(1), -750, LET.hold - 420);
  fill(ctx, page, grad(ctx, -w / 2, -h / 2, w / 2, h / 2, '#fff2cf', [0.45, '#ffe0b4'], [1, '#e9b3a8']));
  clipTo(ctx, page, () => {
    speck(ctx, w / 2, h / 2, -w * 0.1, -h * 0.1, '#c98a9c', 0.75);
    // what stands behind the paper darkens it: the bars of the window …
    ctx.save(); ctx.globalCompositeOperation = 'multiply';
    if (bars) { ctx.save(); ctx.rotate(-r); ctx.scale(1 / s, 1 / s); ctx.translate(-x, -y); for (const [grow, a] of [[16, 0.35], [4, 0.45]]) { ctx.fillStyle = rgba('#c79aa4', a); ctx.fillRect(bars[0] - 16 - grow, -200, 32 + 2 * grow, 1600); ctx.fillRect(-200, bars[1] - 13 - grow, 2400, 26 + 2 * grow); } ctx.restore(); }
    ctx.restore();
    // … and the other city
    if (city > 0) for (const [layer, c, top] of [[0, '#dcb7bd', 1.12], [1, '#b193be', 0.92], [2, '#8672b4', 0.6]]) { const n = 9 - layer; for (let i = 0; i < n; i++) { const bw = (w / n) * 1.04, bx = -w / 2 + (i * w) / n, tall = (130 + 250 * rn(i * 13 + layer * 31)) * top, up = E.back(clamp(city * 1.7 - 0.09 * ((i * 5 + layer * 3) % 8)), 1.1), by = h / 2 + 20 - tall * up, k = Math.floor(3.99 * rn(i * 7 + layer * 17)); if (up <= 0) continue; const roof = k === 0 ? [[bx + bw * 0.5, by - 58 * up]] : k === 1 ? [[bx + bw, by - 40 * up]] : k === 2 ? [[bx + bw * 0.3, by], [bx + bw * 0.3, by - 34 * up], [bx + bw * 0.7, by - 34 * up], [bx + bw * 0.7, by]] : []; fill(ctx, poly([[bx, h], [bx, by], ...roof, [bx + bw, by], [bx + bw, h]]), c); } }
    if (city > 0.4) for (let i = 0; i < 46; i++) { const a = -w / 2 + 14 + rn(i * 11) * (w - 40), b = h / 2 - 14 - rn(i * 17) * 170 * clamp(city * 1.4 - 0.4); fill(ctx, rrect(a, b, 9, 13, 0), rgba('#fff3cf', 0.75 * clamp(city * 3 - 1.2 - rn(i)))); }
    // the ink of the letter itself
    type(ctx, 'JOB OFFER', 0, -h / 2 + 126, { size: 100, font: 'serif', weight: 400, col: '#241f5a', align: 'center', a: text });
    for (const [i, u] of [[0, 1], [1, 0.94], [2, 0.98], [3, 0.6]]) fill(ctx, rrect(-w / 2 + 70, -h / 2 + 172 + i * 36, (w - 140) * u, 9, 4), rgba('#3a3474', 0.78 * text));
    // folded once: the crease, and the lower half turns out of the light
    if (fold > 0) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha *= fold; fill(ctx, rrect(-w / 2, 0, w, h, 0), grad(ctx, 0, 0, 0, h / 2, '#a48bc4', [1, '#7a66ac'])); ctx.restore(); }
    line(ctx, [[-w / 2, 0], [w / 2, 0]], '#a8748c', 2.4, { a: 0.55 }); line(ctx, [[-w / 2, 3], [w / 2, 3]], '#fffbe6', 2.4, { a: 0.9 });
  });
  line(ctx, [[-w / 2, h / 2], [-w / 2, -h / 2], [w / 2, -h / 2]], '#fffbe8', 4, { a: 0.95 });
  if (hands) ctx.drawImage(holdLetter(2), -750, LET.hold - 420);
  ctx.restore();
}

// =====================================================================================================================
// THINGS THAT STAND ON THE INK LINE (3.42). (0, 0) = middle of the foot, up is negative; a grown-up is 330 high. All of them take the sun from the left
// =====================================================================================================================
const LEFT = [-1, -0.28], sunned = (fillC, lit = '#ffe0a8', shade = '#2e2460', litW = 14, shadeW = 26) => ({ fill: fillC, light: LEFT, lit, litW, shade, shadeW });
export const ONLINE = {
  /** The box of the ninth line is the bright window of the house. box = [middle x, middle y, size] */
  house(c, t, { box = [0, -72, 126], glow: a = 1 } = {}) {
    const wall = rrect(-176, -224, 356, 224, 0), side = poly([[-228, -206], [-176, -224], [-176, 0], [-228, -4]]), roof = poly([[-262, -200], [-110, -388], [98, -388], [212, -216], [-176, -216], [-262, -188]]);
    solid(c, rrect(66, -440, 42, 110, 0), sunned('#6a5088')); solid(c, side, sunned('#f0b48e', '#ffe6b0', '#b5708a', 12, 20)); fill(c, wall, '#8575b8'); clipTo(c, wall, () => { speck(c, 190, -80, -120, 0, '#4a3d88', 0.9); speck(c, -180, 0, -80, 0, '#ffc9a0', 0.7); for (let i = 0; i < 8; i++) line(c, [[-176, -200 + i * 27], [180, -200 + i * 27]], '#5a4c98', 2, { a: 0.5 }); });
    solid(c, roof, sunned('#4d3b78', '#ffb98c', '#2a2054', 30, 60)); fill(c, rrect(92, -128, 58, 128, 1), '#33336f'); wire(c, rrect(92, -128, 58, 128, 1), '#d9c6df', 5); fill(c, circ(138, -62, 4), '#ffd28a');
    const [x, y, s] = box; if (a > 0) { glow(c, x, y, s * 1.5, '#ff9f3e', 0.45 * a); fill(c, rrect(x - s / 2, y - s / 2, s, s, 2), grad(c, x - s / 2, y - s / 2, x + s / 2, y + s / 2, '#ffe39c', [1, '#ffb04a'])); }
  },
  /** A table, two who sit at it, and the steam of a bowl */
  table(c, t) {
    K.person(c, -118, 0, 316, t, { pose: 'sit', wear: 'd3clay', hair: 'bun', dir: 1, look: -0.1, light: LEFT, rim: '#fff0c0', rimA: 1 }); K.person(c, 124, 0, 316, t, { pose: 'sit', wear: 'd3navy', hair: 'round', dir: -1, look: 0.1 + 0.2 * Math.sin(t * 1.3), light: LEFT, rim: '#fff0c0', rimA: 1, hand: [22, -56 - 4 * Math.sin(t * 2.6)] });
    for (const x of [-158, 128]) for (const k of [0, 34]) line(c, [[x + k, -84], [x + k, 0]], '#4d3b78', 6); for (const x of [-60, 60]) solid(c, rrect(x - 6, -118, 12, 118, 1), sunned('#a5685f')); solid(c, rrect(-98, -130, 196, 14, 5), sunned('#c98468', '#ffe0a8', '#5a3763', 8, 8)); solid(c, blob([[-28, -152, 1], [-22, -136], [0, -130], [22, -136], [28, -152, 1]], 0.7), sunned('#7f86cc', '#fff0d0', '#3a3a80', 9, 14));
    for (const k of [-9, 8]) line(c, Array.from({ length: 9 }, (_, j) => [k + 6 * Math.sin(j * 0.7 + t * 1.8 + k), -160 - j * 7]), '#fff3d8', 5, { a: 0.4 });
  },
  bicycle(c, t) {
    for (const x of [-68, 70]) { wire(c, circ(x, -50, 48), '#3a3078', 8); wire(c, circ(x - 2, -51, 50), '#ffe0a8', 2.4, 0.7); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI + t * 0.1; line(c, [[x - Math.cos(a) * 45, -50 - Math.sin(a) * 45], [x + Math.cos(a) * 45, -50 + Math.sin(a) * 45]], '#6c5fae', 1.6); } }
    const f = (p, w = 9, col = '#d97a5c') => { line(c, p, col, w); line(c, p.map(([a, b]) => [a - 2, b - 2]), '#ffd9a0', 2.4, { a: 0.85 }); }; f([[-68, -50], [-26, -116], [48, -116], [-4, -50], [-68, -50]]); f([[-26, -116], [-4, -50]]); f([[70, -50], [44, -134]]); f([[44, -134], [28, -146], [58, -148]], 7, '#3a3078'); f([[-26, -116], [-30, -130]], 7, '#3a3078'); fill(c, blob([[-52, -134], [-30, -140], [-8, -134], [-28, -126]], 0.9), '#2a2060'); fill(c, circ(-4, -50, 11), '#3a3078');
    solid(c, poly([[50, -122], [104, -122], [96, -82], [58, -82]]), sunned('#a5685f', '#ffe0a8', '#5a3763', 8, 12)); for (const [x, y, r] of [[66, -130, 10], [80, -134, 12], [94, -129, 9]]) fill(c, circ(x, y, r), '#f0b8c0');
  },
  /** A tree with a swing, and your daughter on it */
  tree(c, t) {
    solid(c, blob([[-24, 0, 1], [-15, -120], [-18, -250, 1], [14, -250, 1], [16, -120], [30, 0, 1]], 0.7), sunned('#7a5080', '#ffd9a0', '#33205a', 11, 18)); solid(c, blob([[0, -196], [70, -236], [182, -246, 1], [182, -256, 1], [60, -262], [4, -230]], 0.8), sunned('#7a5080', '#ffd9a0', '#33205a', 6, 8));
    solid(c, blob([[-150, -300], [-158, -392], [-86, -478], [20, -500], [128, -460], [176, -372], [132, -286], [30, -262], [-70, -262]], 0.95), sunned('#94719c', '#ffd694', '#40306e', 96, 150)); clipTo(c, blob([[-150, -300], [-158, -392], [-86, -478], [20, -500], [128, -460], [176, -372], [132, -286], [30, -262], [-70, -262]], 0.95), () => { speck(c, -170, -400, 40, -360, '#ffd694', 1); speck(c, -170, -400, -60, -380, '#fff0c0', 0.8); });
    const a = 0.42 * Math.sin(t * 2.7), P = [150, -250], S = [P[0] + Math.sin(a) * 178, P[1] + Math.cos(a) * 178]; for (const k of [-13, 13]) line(c, [[P[0] + k, P[1]], [S[0] + k * Math.cos(a), S[1] - k * Math.sin(a)]], '#33205a', 3.4);
    c.save(); c.translate(...S); c.rotate(-a); fill(c, rrect(-26, -4, 52, 8, 2), '#c98468'); K.person(c, 4, 70 + 10 * a, 196, t, { pose: 'sit', wear: 'd3kid', hair: 'pony', kid: true, dir: 1, look: 0.3, skin: KIDSKIN, light: LEFT, rim: '#fff0c0', rimA: 1, hand: [12, -70], handF: [-6, -70] }); c.restore();
  },
  cradle(c, t) {
    c.save(); c.rotate(0.05 * Math.sin(t * 2.2)); for (const x of [-46, 46]) line(c, [[x, -40], [x * 1.15, -6]], '#7a5080', 9); line(c, curveOpen([[-76, -14], [-40, -1], [0, 2], [40, -1], [76, -14]], 6), '#5a3763', 9);
    solid(c, blob([[-74, -98, 1], [-62, -40], [-40, -26], [40, -26], [62, -40], [74, -84, 1]], 0.6), sunned('#c98468', '#ffe6b0', '#5a3763', 12, 24)); solid(c, blob([[-80, -92, 1], [-82, -132], [-52, -156], [-18, -140], [-16, -92, 1]], 0.8), sunned('#e6cfdc', '#fff6dc', '#8a76b0', 10, 20)); solid(c, blob([[-16, -92], [20, -106], [70, -92], [66, -76], [-12, -78]], 0.8), sunned('#f1e2e4', '#fffbe8', '#a48fc0', 8, 12)); c.restore();
  },
  suitcase(c) {
    wire(c, rrect(-20, -110, 40, 24, 6), '#5a3763', 6); solid(c, rrect(-62, -92, 124, 88, 8), sunned('#a5685f', '#ffe0a8', '#4a2f5c', 14, 30)); for (const x of [-36, 26]) fill(c, rrect(x, -92, 10, 88, 0), '#6a4468'); fill(c, rrect(-8, -56, 16, 11, 2), '#ffd28a');
  },
  /** A boat; the line under it is water */
  boat(c, t) {
    c.save(); c.translate(0, 3 * Math.sin(t * 1.5)); c.rotate(0.03 * Math.sin(t * 1.1)); solid(c, poly([[-4, -46], [-4, -262], [102, -62]]), sunned('#e6cfdc', '#fff3cf', '#9a84b8', 26, 40)); solid(c, poly([[-14, -60], [-14, -234], [-84, -60]]), sunned('#d9a090', '#ffe0a8', '#8a5a80', 18, 24)); line(c, [[-9, -40], [-9, -272]], '#4d3b78', 7); solid(c, blob([[-112, -40, 1], [118, -40, 1], [86, 6, 1], [-78, 6, 1]], 0.3), sunned('#a5685f', '#ffe0a8', '#4a2f5c', 12, 22)); c.restore();
  },
};
/** Rises out of the line and sinks back into it. h = its height */
export function fromLine(ctx, x, u, h, draw) {
  if (u <= 0) return; ctx.save(); ctx.translate(x, 0); if (u < 1) { ctx.beginPath(); ctx.rect(-900, -1200, 1800, 1200); ctx.clip(); ctx.translate(0, (1 - u) * h * 1.06); } draw(ctx); ctx.restore();
}

// ---------- you from behind, large and close (3.43, 3.47). (0, 0) = middle of the head, the head is 270 high ----------
export function youBehind(x) {
  const coat = blob([[-420, 900, 1], [-372, 470], [-280, 282], [-120, 208], [120, 208], [280, 282], [372, 470], [420, 900, 1]], 0.85); solid(x, coat, { fill: '#dc9a2c', light: [-1, -0.35], lit: '#ffdf86', litW: 46, shade: '#6e3f3a', shadeW: 250 });
  const neck = blob([[-58, 60, 1], [-50, 180, 1], [62, 180, 1], [66, 60, 1]], 0.6); fill(x, neck, '#a2614a'); clipTo(x, neck, () => speck(x, -70, 120, 20, 130, '#ffca98', 0.8));
  solid(x, blob([[104, -14], [128, -24], [138, 0], [126, 34], [102, 40]], 0.9), { fill: '#c98058', light: [-1, -0.3], lit: '#ffd9a8', litW: 6, shade: '#8a4c44', shadeW: 14 });
  const hair = blob([[-116, 6], [-104, -78], [-50, -128], [22, -136], [86, -104], [116, -36], [112, 40], [92, 92], [50, 128], [-6, 134], [-62, 116], [-100, 70]], 0.95); solid(x, hair, { fill: '#1d1a56', light: [-1, -0.45], lit: '#7f86d6', litW: 60, shade: '#0b0830', shadeW: 130 }); clipTo(x, hair, () => { for (let i = 0; i < 9; i++) line(x, curveOpen([[-86 + i * 22, -96 - 16 * Math.sin(i / 2.6)], [-98 + i * 25, 0], [-66 + i * 17, 118]], 8), '#3a3a8c', 2.4, { a: 0.34 }); });
  line(x, curveOpen([[-117, 10], [-105, -78], [-50, -129], [10, -137]], 10), '#ffd9a0', 6, { a: 0.95 });
  const hood = blob([[-196, 196], [-150, 128], [-70, 106], [0, 118], [74, 106], [156, 130], [200, 198], [150, 262], [0, 306], [-150, 262]], 0.95); solid(x, hood, { fill: '#eda92f', light: [-1, -0.5], lit: '#ffe795', litW: 52, shade: '#8a4f38', shadeW: 120 });
  line(x, curveOpen([[-168, 190], [-90, 150], [0, 160], [96, 150], [172, 192]], 10), '#9a5c34', 5, { a: 0.75 }); line(x, curveOpen([[-120, 236], [0, 262], [120, 238]], 10), '#9a5c34', 4, { a: 0.5 }); line(x, curveOpen([[-197, 192], [-151, 126], [-70, 104]], 8), '#fff0bc', 5, { a: 0.9 });
}
/** One line of an answer made of light: a small sign, a long bar, a short one. sign: 'clock' | 'key' | 'girl' | 'door' | 'scales' */
const SIGNS = {
  clock(c) { wire(c, circ(0, 0, 25), '#eafcff', 6); line(c, [[0, 0], [0, -14]], '#eafcff', 5); line(c, [[0, 0], [10, 6]], '#eafcff', 5); },
  key(c) { wire(c, circ(-13, -9, 12), '#eafcff', 7); line(c, [[-4, 0], [24, 22]], '#eafcff', 7); line(c, [[14, 14], [20, 6]], '#eafcff', 6); },
  girl(c) { fill(c, circ(-3, -14, 13), '#eafcff'); fill(c, blob([[8, -22], [24, -16], [25, 6], [16, -2]], 0.9), '#eafcff'); fill(c, blob([[-24, 28, 1], [-20, 8], [-3, 1], [14, 8], [18, 28, 1]], 0.8), '#eafcff'); },
  door(c) { wire(c, rrect(-17, -27, 34, 54, 2), '#eafcff', 6); fill(c, circ(8, 2, 4), '#eafcff'); },
  scales(c) { line(c, [[0, -26], [0, 24]], '#eafcff', 5); line(c, [[-14, 25], [14, 25]], '#eafcff', 6); line(c, [[-24, -16], [24, -20]], '#eafcff', 5); for (const [x, y] of [[-24, -16], [24, -20]]) { line(c, [[x - 10, y + 22], [x, y], [x + 10, y + 22]], '#eafcff', 3); fill(c, poly([[x - 13, y + 21], [x + 13, y + 21], [x + 6, y + 30], [x - 6, y + 30]]), '#eafcff'); } },
};
export function lightLine2(ctx, x, y, w1, w2, u, sign, a = 1) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= a; const v = E.outQ(clamp(u * 1.15)), pop = E.back(clamp(u * 3)); wash(ctx, x + 60 + w1 * v * 0.5, y + 12, w1 * 0.62 * v + 60, '#39b8e6', 0.34, { sy: 0.16 }); ctx.save(); ctx.translate(x, y + 8); ctx.scale(pop, pop); SIGNS[sign](ctx); ctx.restore();
  fill(ctx, rrect(x + 58, y - 15, w1 * v, 19, 9), '#effcff'); fill(ctx, rrect(x + 58, y + 17, w2 * clamp(u * 1.6 - 0.6), 11, 5), '#a5e6fa'); ctx.restore();
}
