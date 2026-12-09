// Film 87 kit · "Why AI Is Creating a K-Shaped Society" · owned by the LEAD (builders import, never edit; wishes go into the report,
// own helpers into lib/f87_b1.mjs / f87_b2.mjs / f87_b3.mjs). Base: lib/f87_base.mjs (generic parts of the film-88 kit: ground, type,
// doc, nameCard, quoteCard, source, stamp, machine, carriers) on lib/f10_editorial.mjs (Editorial-Nacht: palette P, halo, dust, du(), person(), finish()).
// RULES for every draw function in this film:
//   · pure function of t, seeded randomness only (prng), no canvas / pattern kept per frame outside the call
//   · NEVER ctx.setTransform / resetTransform (the carriers wrap whole shots in ctx.transform); use save / translate / scale / restore
//   · design space 1920×1080; the subtitle band (y > 860) carries no type and no key object; HUD tag top left (x < 960, y < 100)
//   · colour code: UPPER ARM / owners / the boom = GOLD light · LOWER ARM / paychecks = cold BLUE light (warms towards gold when it bends up)
//     · the MACHINE (any A.I., servers, data centres) = CYAN · paper (pay stub, bill, contract, documents) = cream paper, indigo ink, gold marker
//     · you = the yellow raincoat (du) · everyone else = indigo silhouettes (person) · LOSS (jobs lost, the bill amount) = ONE rose accent, rare
import { Path2D } from '@napi-rs/canvas';
import * as B from './f87_base.mjs';
export * from './f87_base.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, prng, drift, halo, dust, du, person, stars, T, big, caps, capsW, measure, wrap, rise, PAPER, CYAN, INK, machine, doc } = B;
const grad = B.lin;   // gradient helper grad(ctx, x0, y0, x1, y1, stops)

// ---------------------------------------------------------------- palette
export const GOLD = { core: '#fffbe8', lit: '#ffe9a6', base: '#f5c451', deep: '#9a6317' };          // upper arm, owners, the boom
export const BLUE = { core: '#e4eeff', lit: '#9ec0ff', base: '#4a78dc', deep: '#1a2c72' };          // lower arm, paychecks
export const STEM = { core: '#fffdf0', lit: '#fff2c4', base: '#f4dd9a', deep: '#8b6a2c' };          // the stem: the shared past
export const LOSS = { hot: '#ff7a7a', body: '#d94f5c', deep: '#4c1424' };                            // lost jobs, the bill (rare)
export const armCol = (warm = 0) => ({ core: mixHex(BLUE.core, GOLD.core, warm), lit: mixHex(BLUE.lit, GOLD.lit, warm), base: mixHex(BLUE.base, GOLD.base, warm), deep: mixHex(BLUE.deep, GOLD.deep, warm) });

// =====================================================================================================================
// THE K OF LIGHT (the leitbild + the grammar of the film). One geometry, seen two ways by a pinhole camera:
//   tilt 0 = the K lies on the night plain (thumbnail A: stem from the bottom left to the horizon, upper arm to the far right, lower arm
//   towards the bottom right), tilt 1 = the K stands upright, facing us (the letter, the diagram; the stem can become a y-axis).
// Letter plane coords (u right, v up / away): fork F = (0,0), stem from (0,-L) to (0,+L), arms from F.
// view = { tilt, d (distance camera → fork), S (world units per plane unit), su (extra stretch along u), w (stroke width scale), x (camera x),
//          h (camera height), f (focal px), hy (horizon y), cx (screen x of the vanishing point) }. Presets KV.ground (thumbnail) and KV.upright; blend with kViewMix(a, b, u).
// =====================================================================================================================
export const KG = { L: 1.25, arm: 1.6, ang: .74, wStem: .2, wArm: .15 };
export const KV = {
  ground: { tilt: 0, d: 1, S: 7.8, su: 1.5, w: .14, x: .02, h: .39, f: 560, hy: 368, cx: 560 },
  upright: { tilt: 1, d: 6, S: 1, su: 1, w: 1, x: .5, h: 0, f: 1450, hy: 560, cx: 960 },
};
export const kViewMix = (a, b, u) => { const o = {}; for (const k of Object.keys(a)) o[k] = lerp(a[k], b[k] ?? a[k], u); return o; };
// projector: (u, v) plane → [sx, sy, px per plane unit, Z]
export function kProj(V) {
  const phi = clamp(V.tilt) * Math.PI / 2, sp = Math.sin(phi), cp = Math.cos(phi);
  return (u, v) => {
    const X = u * V.S * (V.su ?? 1), Y = v * V.S * sp, Zr = V.d + v * V.S * cp, Z = Math.max(.02, Zr);
    return [V.cx + V.f * (X - V.x) / Z, V.hy + V.f * (V.h - Y) / Z, V.f * V.S / Z, Zr];
  };
}
// arm polylines in plane coords. o: split 0..1 (0 = both arms on one line out of F, 1 = full angles), up / low (length 0..1+),
// climb / slide (extra angle, rad), bend 0..1 (the lower arm's end turns upward, from bendAt on), bendMax (rad), stem [v0, v1]
export function kGeom(o = {}) {
  const sp = clamp(o.split ?? 1), angU = (KG.ang + (o.climb ?? 0)) * sp, angL = -(KG.ang + (o.slide ?? 0)) * sp, N = 28;
  const lenU = KG.arm * (o.up ?? 1), lenL = KG.arm * (o.low ?? 1), bend = clamp(o.bend ?? 0), bAt = o.bendAt ?? .5, bMax = o.bendMax ?? 1.45;
  const upper = [], lower = [];
  for (let i = 0; i <= N; i++) { const s = i / N * lenU; upper.push([Math.cos(angU) * s, Math.sin(angU) * s]); }
  let x = 0, y = 0, a = angL; lower.push([0, 0]);
  for (let i = 1; i <= N; i++) { const f = i / N; if (f > bAt) a = angL + bend * bMax * smooth(span(f, bAt, 1)) * 1.12; x += Math.cos(a) * lenL / N; y += Math.sin(a) * lenL / N; lower.push([x, y]); }
  const st = o.stem ?? [-KG.L, KG.L];
  return { stem: [[0, st[0]], [0, st[1]]], upper, lower };
}
// a beam of light along a plane polyline with plane width w, projected; col = { core, lit, base, deep }
function beam(ctx, Pj, pts, w, col, o = {}) {
  if (pts.length < 2) return null;
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], n = Math.hypot(dx, dy) || 1;
    const nx = -dy / n * w / 2, ny = dx / n * w / 2; L.push([pts[i][0] + nx, pts[i][1] + ny]); R.push([pts[i][0] - nx, pts[i][1] - ny]);
  }
  const poly = [...L.map((p) => Pj(...p)), ...R.reverse().map((p) => Pj(...p))];
  const a = o.a ?? 1, s0 = Pj(...pts[0]), s1 = Pj(...pts[pts.length - 1]);
  const path = () => { ctx.beginPath(); poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
  ctx.save(); ctx.globalAlpha *= a;
  // body: bright core along the near part, falling off as grain-free light towards the far end
  ctx.fillStyle = grad(ctx, s0[0], s0[1], s1[0], s1[1], [[0, mixHex(col.lit, col.core, o.hot ?? .35)], [.55, col.lit], [1, mixHex(col.base, col.lit, .3)]]); path(); ctx.fill();
  // a darker inner edge on the shadow side: volume
  if (o.edge !== false) { ctx.globalAlpha *= .22; ctx.strokeStyle = col.deep; ctx.lineWidth = 1.5; path(); ctx.stroke(); }
  ctx.restore();
  return { poly, s0, s1 };
}
// soft glow around a projected beam: the same plane polyline drawn wider, blurred and additive (keeps the perspective)
function beamGlow(ctx, Pj, pts, w, col, a, px) {
  if (a <= 0 || pts.length < 2) return;
  const b = clamp(px * w * .9, 6, 70);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [k, al, bb] of [[3.2, .22, b * 1.6], [1.5, .34, b * .5]]) { ctx.filter = `blur(${bb.toFixed(1)}px)`; ctx.globalAlpha = a * al; beam(ctx, Pj, pts, w * k, { core: col.base, lit: col.base, base: col.base, deep: col.base }, { hot: 0, edge: false }); }
  ctx.filter = 'none'; ctx.restore();
}
// clip a plane polyline to the part in front of the near plane (Z >= zn): the near ends of the K leave the frame instead of folding over
function clipNear(Pj, pts, zn) {
  if (!zn) return pts; const out = []; let prev = null;
  for (const p of pts) { const z = Pj(...p)[3]; if (z >= zn) { if (prev && prev.z < zn) { const f = (zn - prev.z) / (z - prev.z); out.push([lerp(prev.p[0], p[0], f), lerp(prev.p[1], p[1], f)]); } out.push(p); } else if (prev && prev.z >= zn) { const f = (prev.z - zn) / (prev.z - z); out.push([lerp(prev.p[0], p[0], f), lerp(prev.p[1], p[1], f)]); } prev = { p, z }; }
  return out.length >= 2 ? out : [];
}
const cut = (pts, u) => { if (u >= 1) return pts; if (u <= 0) return [pts[0], pts[0]]; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, out = pts.slice(0, i + 1); if (i + 1 < pts.length) out.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return out; };
const atFrac = (pts, f) => { const c = cut(pts, clamp(f)); return c[c.length - 1]; };
// kLetter(ctx, t, o): draws the K; o = { view, geom (kGeom options), a, stemU / upU / lowU (draw-on 0..1 from the fork outwards; stem from the
//   bottom), warm (lower arm blue → gold), upA / lowA / stemA (alpha per part), glow (1), fork (0..1: the glowing point at F), dust (1) }
// Returns { P (plane → screen), F (fork screen), up(f), low(f), stem(f) → screen points along the parts, geom, px (px per plane unit at F),
//   pw (px per WORLD unit at F: size figures with it, e.g. du(ctx, F[0] + pw * .12, F[1], pw * .17) = you at the knick on the ground) }
export function kLetter(ctx, t, o = {}) {
  const V = o.view || KV.upright, Pj = kProj(V), g = kGeom(o.geom || {}), a = o.a ?? 1, gl = o.glow ?? 1, ws = V.w ?? 1;
  const zn = V.h > .01 ? V.f * V.h / (H + 260 - V.hy) : 0, st2 = [];
  for (let i = 0; i <= 24; i++) st2.push([0, lerp(g.stem[0][1], g.stem[1][1], i / 24)]);
  const stemP = clipNear(Pj, cut(st2, o.stemU ?? 1), zn), upP = clipNear(Pj, cut(g.upper, o.upU ?? 1), zn), lowP = clipNear(Pj, cut(g.lower, o.lowU ?? 1), zn), lc = armCol(o.warm ?? 0);
  const F = Pj(0, 0), wS = KG.wStem * ws, wA = KG.wArm * ws;
  if (a > 0) {
    ctx.save(); ctx.globalAlpha *= a;
    halo(ctx, F[0], F[1], F[2] * 1.2 * ws, .14 * gl, P.halo0, P.core1);   // light spilled around the fork
    beamGlow(ctx, Pj, stemP, wS, STEM, (o.stemA ?? 1) * gl, F[2]); beamGlow(ctx, Pj, upP, wA, GOLD, (o.upA ?? 1) * gl, F[2]); beamGlow(ctx, Pj, lowP, wA, lc, (o.lowA ?? 1) * gl, F[2]);
    beam(ctx, Pj, lowP, wA, lc, { a: o.lowA ?? 1, hot: .15 });
    beam(ctx, Pj, upP, wA, GOLD, { a: o.upA ?? 1 });
    beam(ctx, Pj, stemP, wS, STEM, { a: o.stemA ?? 1, hot: .5 });
    const tip = (pts, u, col, al) => { if (u > 0 && u < 1 && pts.length > 1) { const p = Pj(...pts[pts.length - 1]); halo(ctx, p[0], p[1], p[2] * .5 * ws, .8 * al, col.base, col.core); } };
    tip(upP, o.upU ?? 1, GOLD, o.upA ?? 1); tip(lowP, o.lowU ?? 1, lc, o.lowA ?? 1);
    if (o.fork) halo(ctx, F[0], F[1], F[2] * (.3 + .3 * o.fork) * ws, o.fork, P.halo0, P.core0);
    if (o.dust !== 0) { dust(ctx, 87, 220, F[0], F[1], F[2] * .45 * ws, F[2] * .25 * ws, t, .45 * gl, P.halo0); const e = Pj(...atFrac(g.upper, .55)); dust(ctx, 88, 160, e[0], e[1], e[2] * .35 * ws, e[2] * .18 * ws, t, .3 * gl * (o.upA ?? 1), P.halo2); }
    ctx.restore();
  }
  const along = (pts) => (f) => Pj(...atFrac(pts, f));
  return { P: Pj, F, px: F[2], pw: F[2] / V.S, geom: g, up: along(g.upper), low: along(g.lower), stem: (f) => Pj(0, lerp(g.stem[0][1], g.stem[1][1], f)), view: V };
}
// the night plain under the K (horizon at view.hy): sky + stars above, two far ridges, the plain in deep blue with a pale band at the horizon
export function plain(ctx, t, V, o = {}) {
  const hy = V.hy, sx = -(V.x ?? 0) * 18;
  ctx.fillStyle = grad(ctx, 0, hy - 900, 0, hy, [[0, P.night0], [.7, P.night1], [1, mixHex(P.ind1, P.blue0, .45)]]); ctx.fillRect(-W, -H, W * 3, hy + H);
  stars(ctx, o.seed || 87, o.stars ?? 90, t, [0, Math.max(0, hy - 700), W, Math.min(700, hy) * .9], .55 * (o.starA ?? 1));
  ctx.fillStyle = grad(ctx, 0, hy, 0, H, [[0, mixHex(P.blue0, P.ind1, .35)], [.25, P.ind1], [1, P.night0]]); ctx.fillRect(-W, hy, W * 3, H * 2);
  // far ridges (seeded), parallax with the camera x
  for (const [k, col, amp, par] of [[0, mixHex(P.ind2, P.blue1, .35), 34, .3], [1, mixHex(P.night1, P.ind1, .6), 22, .6]]) {
    const r = prng(41 + k); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, hy + 2);
    for (let x = -60; x <= W + 60; x += 60) ctx.lineTo(x + sx * par, hy - amp * (.35 + .65 * Math.abs(Math.sin(x * .0021 + k * 2.1 + r() * .4))) - (k ? 0 : 6));
    ctx.lineTo(W + 60, hy + 2); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = grad(ctx, 0, hy - 4, 0, hy + 60, [[0, rgba(P.blue0, .55)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(-W, hy - 4, W * 3, 64);
}

// =====================================================================================================================
// PAPER: the pay stub (the film's recurring real object), the power bill, statements. Cream paper, indigo ink, gold marker.
// paper(ctx, t, o): o { x, y (centre), w, rot, u (arrives: rises + settles), a, head (caps band), title (serif), sub (caps),
//   rows: [[label, value, hi 0..1, a 0..1]], total: [label, value, hi], perf (perforated top edge), seed, ink }
// returns { rows: [{ x, y, w, h }] (design coords, unrotated), total, x, y, w, h }
// =====================================================================================================================
export function paper(ctx, t, o) {
  const u = clamp(o.u ?? 1), res = { rows: [], total: null }; if (u <= 0) return res;
  const e = expoOut(u), w = o.w ?? 520, rows = o.rows || [], rh = w * .085, h = o.h ?? (w * .36 + rows.length * rh + (o.total ? rh * 1.5 : 0) + w * .08);
  const x0 = o.x - w / 2, y0 = o.y - h / 2 + (1 - e) * 80;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1);
  ctx.translate(o.x, y0 + h / 2); ctx.rotate((o.rot ?? -.02) + (1 - e) * .06 + drift(t, .003, o.seed || 2)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(12, 18, w, h, 6); ctx.fill();
  ctx.fillStyle = grad(ctx, 0, 0, w, h, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  if (o.perf !== false) { ctx.fillStyle = rgba(PAPER.edge, .9); for (let x = 14; x < w - 8; x += 18) { ctx.beginPath(); ctx.arc(x, 14, 3, 0, 7); ctx.fill(); } }
  const pad = w * .075, ink = o.ink || PAPER.ink; let yy = w * .1;
  if (o.head) { ctx.fillStyle = ink; ctx.fillRect(0, yy - w * .03, w, w * .075); T(ctx, o.head, pad, yy + w * .027, { size: w * .036, weight: 600, col: PAPER.lit, spacing: .2 }); yy += w * .1; }
  if (o.title) { T(ctx, o.title, pad, yy + w * .05, { size: w * .072, serif: true, col: ink }); yy += w * .085; }
  if (o.sub) { T(ctx, o.sub, pad, yy + w * .03, { size: w * .03, weight: 600, col: PAPER.ink2, spacing: .14 }); yy += w * .06; }
  ctx.fillStyle = rgba(ink, .35); ctx.fillRect(pad, yy, w - pad * 2, 1.5); yy += rh * .9;
  const row = (r, big2) => {
    const [lab, val, hi = 0, ra = 1] = r; if (ra <= 0) { yy += rh * (big2 ? 1.4 : 1); return null; }
    const sz = w * (big2 ? .05 : .04), rect = { x: x0 + pad - 8, y: y0 + yy - sz * 1.05, w: w - pad * 2 + 16, h: sz * 1.5 };
    if (hi > 0) { ctx.fillStyle = rgba(PAPER.mark, .75); ctx.fillRect(pad - 8, yy - sz * 1.05, (w - pad * 2 + 16) * sineIO(hi), sz * 1.5); }
    ctx.save(); ctx.globalAlpha *= ra;
    T(ctx, lab, pad, yy, { size: sz * (big2 ? .8 : .78), weight: 600, col: ink, spacing: .1 });
    T(ctx, val, w - pad, yy + (big2 ? sz * .06 : 0), { size: sz * (big2 ? 1.35 : 1.2), serif: true, col: ink, align: 'right' });
    ctx.restore(); yy += rh * (big2 ? 1.4 : 1); return rect;
  };
  for (const r of rows) res.rows.push(row(r, false));
  if (o.total) { ctx.fillStyle = rgba(ink, .55); ctx.fillRect(pad, yy - rh * .55, w - pad * 2, 2); yy += rh * .25; res.total = row(o.total, true); }
  ctx.restore();
  Object.assign(res, { x: x0, y: y0, w, h }); return res;
}
// the pay stub (defaults: PAY STUB band, no employer name); rows like [['GROSS PAY', '$1,232.00'], ['TAXES', '−$188.20']], total ['NET PAY', …]
export const payStub = (ctx, t, o) => paper(ctx, t, { head: 'PAY STUB', sub: o.sub ?? 'PAY PERIOD · YOUR EMPLOYER', ...o });
// the power bill
export const powerBill = (ctx, t, o) => paper(ctx, t, { head: 'ELECTRICITY BILL', sub: o.sub ?? 'YOUR HOUSEHOLD', perf: false, ink: '#25306b', ...o });
// an envelope: open 0..1 lifts the flap; window shows a hint of paper
export function envelope(ctx, x, y, w, o = {}) {
  const h = w * .58, open = clamp(o.open ?? 0); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 5); ctx.fill();
  ctx.fillStyle = grad(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, '#e9dfc4'], [1, '#c9b98f']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 5); ctx.fill();
  ctx.fillStyle = rgba('#8b7a52', .35); ctx.beginPath(); ctx.moveTo(-w / 2, h / 2); ctx.lineTo(0, 0); ctx.lineTo(w / 2, h / 2); ctx.closePath(); ctx.fill();
  if (o.window !== false) { ctx.fillStyle = rgba(PAPER.lit, .9); ctx.fillRect(-w * .36, -h * .1, w * .38, h * .2); ctx.fillStyle = rgba(PAPER.ink, .35); ctx.fillRect(-w * .33, -h * .03, w * .26, 3); }
  ctx.save(); ctx.translate(0, -h / 2); ctx.scale(1, Math.cos(open * Math.PI)); ctx.fillStyle = open > .5 ? '#bfae84' : '#ddd1b2'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(0, h * .55); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
}

// =====================================================================================================================
// PLACES: data centre, power line, street, buildings (office / factory / bank / workshop), doors. Flat shapes, one light each.
// =====================================================================================================================
// dataCenter(ctx, t, x, y, w, o): (x, y) = bottom centre. o { lit 0..1 (the cyan rack lights), build 0..1 (< 1: steel frame + crane),
//   a, fans (1), halo (1), seed }. Returns { top: [x, y], door: [x, y], w, h }
export function dataCenter(ctx, t, x, y, w, o = {}) {
  const h = w * .26, a = o.a ?? 1, lit = clamp(o.lit ?? 1), bld = clamp(o.build ?? 1), r = prng(o.seed || 7); if (a <= 0) return { top: [x, y - h], w, h };
  ctx.save(); ctx.globalAlpha *= a;
  if (o.halo !== 0) halo(ctx, x, y - h * .4, w * .9, .28 * lit * bld, CYAN.deep, CYAN.body);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 2, w * .62, w * .035, 0, 0, 7); ctx.fill();
  if (bld < 1) {   // the frame: columns and beams, then the walls rise
    ctx.strokeStyle = rgba('#7f93d6', .65); ctx.lineWidth = Math.max(1.2, w * .006);
    for (let i = 0; i <= 8; i++) { const xx = x - w / 2 + i * w / 8; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y - h * span(bld, 0, .4)); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x - w / 2, y - h * span(bld, 0, .4)); ctx.lineTo(x + w / 2, y - h * span(bld, 0, .4)); ctx.stroke();
    const cx = x + w * .38, ch = h * 2.2; ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx, y - ch); ctx.lineTo(cx - w * .55, y - ch); ctx.moveTo(cx, y - ch); ctx.lineTo(cx + w * .12, y - ch); ctx.stroke();   // crane
    ctx.beginPath(); ctx.moveTo(cx - w * .4, y - ch); ctx.lineTo(cx - w * .4, y - ch + h * (.6 + .1 * Math.sin(t * .8))); ctx.stroke();
  }
  const wh = h * span(bld, .3, 1); if (wh > 1) {
    ctx.fillStyle = grad(ctx, x, y - wh, x, y, [[0, '#1d2856'], [1, '#0d1434']]); ctx.fillRect(x - w / 2, y - wh, w, wh);
    ctx.fillStyle = rgba('#7f93d6', .5); ctx.fillRect(x - w / 2, y - wh, w, 2);   // rim light on the roof edge
    ctx.fillStyle = rgba(P.night0, .4); for (let i = 1; i < 6; i++) ctx.fillRect(x - w / 2 + i * w / 6, y - wh, 2, wh);
    // rack lights: rows of tiny cyan marks, each blinking on its own clock
    for (let row = 0; row < 3; row++) for (let i = 0; i < 30; i++) {
      const xx = x - w / 2 + w * (.04 + .92 * i / 29), yy = y - wh + wh * (.3 + row * .22), f = .6 + r() * 2.2, ph = r() * 7, on = .35 + .65 * (Math.sin(t * f + ph) > -.2 ? 1 : .2);
      if (yy > y - 3) continue; ctx.fillStyle = rgba(CYAN.body, lit * on * .9); ctx.fillRect(xx, yy, Math.max(1.5, w * .008), Math.max(1.5, w * .004));
    }
    ctx.fillStyle = rgba(CYAN.core, .6 * lit); ctx.fillRect(x - w * .04, y - h * .28, w * .08, h * .28);   // the door glows
    if (o.fans !== 0 && bld > .9) for (let i = 0; i < 4; i++) {   // cooling fans on the roof
      const fx = x - w * .3 + i * w * .2, fy = y - wh - h * .07, fr = w * .045;
      ctx.fillStyle = '#141d45'; ctx.fillRect(fx - fr * 1.2, fy - fr * .1, fr * 2.4, h * .07 + fr * .1);
      ctx.save(); ctx.translate(fx, fy); ctx.scale(1, .32); ctx.strokeStyle = rgba('#9db0e8', .5); ctx.lineWidth = Math.max(1, fr * .12);
      for (let k = 0; k < 3; k++) { const an = t * 3.1 + i + k * 2.09; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * fr, Math.sin(an) * fr); ctx.stroke(); } ctx.restore();
    }
  }
  ctx.restore();
  return { top: [x, y - h], door: [x, y - h * .14], w, h };
}
// powerLine(ctx, t, towers, o): towers = [[x, yBase, h], …] lattice pylons left → right; cables sag between the arm tips;
//   o.flow 0..1 sends small gold pulses along the cables (towards the last tower unless o.dir = -1), o.a, o.col
export function powerLine(ctx, t, towers, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const col = o.col || mixHex(P.ind2, '#7f93d6', .45);
  const tips = towers.map(([x, y, h]) => [[x - h * .2, y - h * .82], [x + h * .2, y - h * .82], [x, y - h]]);
  for (const [x, y, h] of towers) {
    ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, h * .025); ctx.beginPath();
    ctx.moveTo(x - h * .16, y); ctx.lineTo(x - h * .04, y - h); ctx.lineTo(x + h * .04, y - h); ctx.lineTo(x + h * .16, y);
    for (let k = 1; k < 6; k++) { const yy = y - h * k / 6, ww = lerp(.16, .04, k / 6) * h; ctx.moveTo(x - ww, yy); ctx.lineTo(x + ww, yy - h / 6); }
    ctx.moveTo(x - h * .22, y - h * .82); ctx.lineTo(x + h * .22, y - h * .82); ctx.stroke();
  }
  for (let i = 0; i + 1 < towers.length; i++) for (let c = 0; c < 3; c++) {
    const [x0, y0] = tips[i][c], [x1, y1] = tips[i + 1][c], sag = Math.abs(x1 - x0) * .08;
    ctx.strokeStyle = rgba('#9db0e8', .55); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
    if (o.flow > 0) for (let k = 0; k < 3; k++) {
      let f = ((t * .35 + k / 3 + c * .13 + i * .07) % 1); if (o.dir === -1) f = 1 - f;
      const px = (1 - f) ** 2 * x0 + 2 * (1 - f) * f * (x0 + x1) / 2 + f * f * x1, py = (1 - f) ** 2 * y0 + 2 * (1 - f) * f * ((y0 + y1) / 2 + sag * 2) + f * f * y1;
      halo(ctx, px, py, 12, .7 * o.flow, P.halo0, P.core0);
    }
  }
  ctx.restore();
}
// street(ctx, t, o): ONE continuous ground (§13.11) with a row of houses. o { y (ground line, default 760), x0 (scroll px), n (houses, 9),
//   seed, lit(i, t) → 0..1 window light (default: a few warm windows), you (index of your house: mailbox), lamps (1), a, sky (1 = draw night sky) }
// returns { houses: [{ x, w, top, door: [x, y], mail: [x, y] }], y }
export function street(ctx, t, o = {}) {
  const y = o.y ?? 760, r = prng(o.seed || 23), n = o.n ?? 9, x0 = o.x0 ?? 0, res = { houses: [], y };
  if (o.sky !== 0) { ctx.fillStyle = grad(ctx, 0, 0, 0, y, [[0, P.night0], [1, P.ind1]]); ctx.fillRect(-W, -H, W * 3, y + H); stars(ctx, 31, 60, t, [0, 0, W, y * .6], .5); }
  ctx.fillStyle = grad(ctx, 0, y, 0, H, [[0, '#1a2660'], [.1, P.ind1], [1, P.night0]]); ctx.fillRect(-W, y, W * 3, H * 2);   // the ONE ground
  ctx.fillStyle = rgba('#7f93d6', .25); ctx.fillRect(-W, y + 46, W * 3, 2);                                              // kerb
  let x = -120 + x0;
  for (let i = 0; i < n; i++) {
    const w = 230 + r() * 110, bh = 150 + r() * 80, rh = 60 + r() * 40, gap = 50 + r() * 40, lit = o.lit ? o.lit(i, t) : (r() < .45 ? .8 : 0);
    const body = mixHex('#1a2350', '#232e66', r()), top = y - bh - rh;
    ctx.fillStyle = body; ctx.fillRect(x, y - bh, w, bh);
    ctx.fillStyle = mixHex(body, P.night0, .35); ctx.beginPath(); ctx.moveTo(x - 12, y - bh); ctx.lineTo(x + w / 2, top); ctx.lineTo(x + w + 12, y - bh); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba('#7f93d6', .35); ctx.fillRect(x + w * .7, top + rh * .2, 22, rh * .55);   // chimney
    const nw = w > 290 ? 3 : 2;
    for (let k = 0; k < nw; k++) { const wx = x + w * (k + .5) / nw - 22, wy = y - bh * .72; const l = typeof lit === 'number' ? lit : lit[k] ?? 0;
      ctx.fillStyle = l > 0 ? mixHex('#2a3570', P.halo0, l) : '#111a40'; ctx.fillRect(wx, wy, 44, 52); if (l > .05) halo(ctx, wx + 22, wy + 26, 70, .25 * l, P.halo0, P.core1); }
    const dx = x + w * .5 - 20; ctx.fillStyle = '#0e1536'; ctx.fillRect(dx, y - 86, 40, 86);
    let mail = null; if (o.you === i) { mail = [x + w + 18, y - 52]; ctx.fillStyle = '#2b3670'; ctx.fillRect(mail[0] - 3, y - 40, 6, 40); ctx.fillStyle = '#3a4790'; ctx.beginPath(); ctx.roundRect(mail[0] - 18, mail[1] - 12, 36, 26, 8); ctx.fill(); }
    res.houses.push({ x, w, top, door: [dx + 20, y - 43], mail });
    if (o.lamps !== 0 && i % 2 === 1) { const lx = x + w + gap / 2; ctx.fillStyle = '#2a3468'; ctx.fillRect(lx - 3, y - 210, 6, 210); ctx.beginPath(); ctx.arc(lx, y - 214, 9, 0, 7); ctx.fillStyle = P.core1; ctx.fill(); halo(ctx, lx, y - 214, 120, .35 + .03 * Math.sin(t * 1.3 + i), P.halo0, P.core0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 0, y - 210, 0, y + 30, [[0, rgba(P.halo0, .1)], [1, rgba(P.halo0, .02)]]); ctx.beginPath(); ctx.moveTo(lx - 8, y - 210); ctx.lineTo(lx + 8, y - 210); ctx.lineTo(lx + 90, y + 30); ctx.lineTo(lx - 90, y + 30); ctx.closePath(); ctx.fill(); ctx.restore(); }
    x += w + gap;
  }
  return res;
}
// building(ctx, t, x, y, w, h, o): (x, y) = bottom left. o.kind 'office' | 'factory' | 'bank' | 'workshop'; o.lit(i) → 0..1 per window
//   (default seeded), o.sign (caps text above the door), o.door 0..1 (open: warm light spills out), o.a, o.warm (window colour gold, else cool)
//   returns { door: [x, y, w, h], win: [[x, y, w, h] …], top: [x, y] }
export function building(ctx, t, x, y, w, h, o = {}) {
  const kind = o.kind || 'office', r = prng(o.seed || 3), a = o.a ?? 1, res = { win: [] }; if (a <= 0) return res;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + w / 2, y + 3, w * .6, 10, 0, 0, 7); ctx.fill();
  const body = grad(ctx, x, y - h, x + w, y, [[0, '#232e66'], [1, '#121a42']]);
  ctx.fillStyle = body; ctx.beginPath();
  if (kind === 'factory') { const n = 4, tw = w / n; ctx.moveTo(x, y); ctx.lineTo(x, y - h * .7); for (let i = 0; i < n; i++) { ctx.lineTo(x + i * tw + tw * .8, y - h); ctx.lineTo(x + i * tw + tw * .8, y - h * .7); ctx.lineTo(x + (i + 1) * tw, y - h * .7); } ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1a2252'; ctx.fillRect(x + w * .08, y - h * 1.45, w * .07, h * .8); }
  else if (kind === 'bank') { ctx.moveTo(x - 10, y - h * .78); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w + 10, y - h * .78); ctx.closePath(); ctx.fill(); ctx.fillRect(x, y - h * .78, w, h * .78); ctx.fillStyle = rgba('#7f93d6', .22); for (let i = 0; i < 5; i++) ctx.fillRect(x + w * (.1 + i * .19), y - h * .7, w * .06, h * .66); }
  else { ctx.rect(x, y - h, w, h); ctx.fill(); }
  ctx.fillStyle = rgba('#7f93d6', .45); ctx.fillRect(x, y - (kind === 'factory' ? h * .7 : kind === 'bank' ? h * .78 : h), w, 2);
  // windows
  const cols = kind === 'office' ? Math.max(3, Math.round(w / 70)) : Math.max(2, Math.round(w / 110)), rows = kind === 'office' ? Math.max(2, Math.round(h / 80)) : 1;
  if (kind !== 'bank') for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const ww = w / cols * .55, wh = kind === 'office' ? (h * .78 / rows) * .55 : h * .2, wx = x + w * (i + .5) / cols - ww / 2, wy = (kind === 'office' ? y - h + h * .1 + (h * .78 / rows) * j : y - h * .55);
    const k = res.win.length, l = o.lit ? o.lit(k, t) : (r() < .4 ? .85 : 0);
    ctx.fillStyle = l > 0 ? mixHex('#26306a', o.warm === false ? CYAN.body : P.halo0, l) : '#0f1638'; ctx.fillRect(wx, wy, ww, wh); res.win.push([wx, wy, ww, wh]);
  }
  const dw = Math.min(70, w * .18), dh = Math.min(110, h * .42), dx = x + w / 2 - dw / 2, op = clamp(o.door ?? 0);
  ctx.fillStyle = '#0b1130'; ctx.fillRect(dx, y - dh, dw, dh);
  if (op > 0) { ctx.fillStyle = mixHex('#0b1130', P.core1, op); ctx.fillRect(dx + dw * (1 - op) * .5, y - dh, dw * op, dh); halo(ctx, dx + dw / 2, y - dh / 2, dh * 1.6, .45 * op, P.halo0, P.core0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 0, y, 0, y + 120, [[0, rgba(P.halo0, .25 * op)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.moveTo(dx, y); ctx.lineTo(dx + dw, y); ctx.lineTo(dx + dw * 2.2, y + 120); ctx.lineTo(dx - dw * 1.2, y + 120); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (o.sign) caps(ctx, o.sign, x + w / 2, y - dh - 18, 1, { size: Math.max(14, Math.min(22, w * .05)), align: 'center', col: o.signCol || P.cream });
  ctx.restore();
  res.door = [dx, y - dh, dw, dh]; res.top = [x + w / 2, y - h]; return res;
}
// door(ctx, t, x, y, h, o): a free-standing door frame on the ground (the ways in). o.open 0..1 (warm light spills, a slit first: anticipation),
//   o.sign (small caps plate on the door, e.g. ON HOLD), o.a, o.cool (cold light instead of warm). Returns { rect: [x, y, w, h], light: [x, y] }
export function door(ctx, t, x, y, h, o = {}) {
  const w = h * .48, a = o.a ?? 1, op = clamp(o.open ?? 0), col = o.cool ? BLUE : GOLD; if (a <= 0) return { rect: [x - w / 2, y - h, w, h], light: [x, y - h / 2] };
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#18214d'; ctx.fillRect(x - w / 2 - h * .06, y - h - h * .06, w + h * .12, h + h * .06);
  ctx.fillStyle = '#0a1030'; ctx.fillRect(x - w / 2, y - h, w, h);
  if (op > 0) {
    halo(ctx, x, y - h / 2, h * 1.4, .5 * op, col.base, col.core);
    ctx.fillStyle = grad(ctx, x, y - h, x, y, [[0, col.core], [1, col.lit]]); ctx.fillRect(x - w / 2, y - h, w * op, h);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = grad(ctx, 0, y, 0, y + h * .6, [[0, rgba(col.base, .35 * op)], [1, rgba(col.base, 0)]]); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2 + w * op, y); ctx.lineTo(x + w * 1.3 * op, y + h * .6); ctx.lineTo(x - w * .9, y + h * .6); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.fillStyle = '#16204a'; ctx.save(); ctx.translate(x - w / 2 + w * op, y - h); ctx.fillRect(0, 0, w * (1 - op) * .35 + 4, h); ctx.restore();   // the door leaf, swung
  } else { ctx.fillStyle = rgba(P.halo2, .5); ctx.beginPath(); ctx.arc(x + w * .32, y - h * .48, h * .018, 0, 7); ctx.fill(); }
  if (o.sign) { const sz = h * .065, sw = capsW(o.sign, sz, .14) + sz * 1.2; ctx.fillStyle = rgba(PAPER.body, .92); ctx.fillRect(x - sw / 2, y - h * .72, sw, sz * 1.9); T(ctx, o.sign, x, y - h * .72 + sz * 1.3, { size: sz, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 }); }
  ctx.restore();
  return { rect: [x - w / 2, y - h, w, h], light: [x, y - h / 2] };
}
// contract(ctx, t, o): a contract on paper (doc) + a gold wax seal + a signature that writes itself.
//   o { x, y (top left), w, h, u, title, head, clauses: [string | null], marks, seal 0..1 (lands), sealBreak 0..1, sign 0..1, name (revealed at
//   sealBreak, shown on the seal ribbon), hide (true: the head is blank until sealBreak) }
export function contract(ctx, t, o) {
  const r = doc(ctx, t, { head: o.hide && (o.sealBreak ?? 0) < .5 ? '' : o.head, title: o.title ?? 'Agreement', lines: o.clauses || [null, null, null, null], size: o.size ?? 26, ...o });
  if (!r.w) return r;
  const sx = r.x + r.w * .8, sy = r.y + r.h * .82, s = r.w * .09, sl = clamp(o.seal ?? 0), br = clamp(o.sealBreak ?? 0);
  if (o.sign > 0) { ctx.save(); ctx.strokeStyle = rgba(PAPER.ink, .85); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); const x0 = r.x + r.w * .12, y0 = r.y + r.h * .85, n = Math.floor(40 * clamp(o.sign));
    for (let i = 0; i <= n; i++) { const f = i / 40, xx = x0 + f * r.w * .4, yy = y0 - Math.sin(f * 19) * 10 * (1 - f * .4) - Math.sin(f * 7) * 6; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
    ctx.fillStyle = rgba(PAPER.ink, .4); ctx.fillRect(x0, y0 + 12, r.w * .42, 1.5); ctx.restore(); }
  if (sl > 0) {
    const k = 1 + (1 - expoOut(sl)) * 1.2; ctx.save(); ctx.translate(sx, sy); ctx.scale(k, k); ctx.globalAlpha *= clamp(sl * 3);
    if (br > 0) { ctx.save(); ctx.translate(-s * .5 * br, s * .3 * br); ctx.rotate(-.4 * br); }
    ctx.fillStyle = rad(ctx, -s * .25, -s * .3, s * 1.2, [[0, GOLD.lit], [.6, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); for (let i = 0; i < 18; i++) { const an = i / 18 * Math.PI * 2, rr = s * (i % 2 ? .92 : 1); ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.deep, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, s * .62, 0, 7); ctx.stroke();
    if (br > 0) ctx.restore();
    if (br > .3 && o.name) T(ctx, o.name, 0, s * 1.75, { size: s * .55, weight: 600, col: PAPER.ink, align: 'center', spacing: .12, a: span(br, .3, .8) });
    ctx.restore();
  }
  return { ...r, seal: [sx, sy, s] };
}

// =====================================================================================================================
// CHARTS (dataviz: one hue per meaning, direct labels, source line; every number with source + "as of")
// =====================================================================================================================
// lineChart(ctx, t, o): o { x, y (top left), w, h, dom: [x0, x1], rng: [y0, y1], axis 0..1, grid: [values], unit ('%'), xTicks: [[v, label]],
//   series: [{ pts: [[x, y]], col, w, u (draw 0..1), dots (1), label, labelU, labelDy, dash }], a }. Returns { X, Y } (data → screen)
export function lineChart(ctx, t, o) {
  const X = (v) => o.x + (v - o.dom[0]) / (o.dom[1] - o.dom[0]) * o.w, Y = (v) => o.y + o.h - (v - o.rng[0]) / (o.rng[1] - o.rng[0]) * o.h, ax = clamp(o.axis ?? 1), a = o.a ?? 1;
  if (a <= 0) return { X, Y };
  ctx.save(); ctx.globalAlpha *= a;
  if (ax > 0) {
    ctx.strokeStyle = rgba(INK.sub, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(o.x, o.y + o.h); ctx.lineTo(o.x + o.w * sineIO(ax), o.y + o.h); ctx.stroke();
    for (const g of o.grid || []) { ctx.strokeStyle = rgba(INK.sub, .16 * ax); ctx.lineWidth = 1; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.moveTo(o.x, Y(g)); ctx.lineTo(o.x + o.w * sineIO(ax), Y(g)); ctx.stroke(); ctx.setLineDash([]); T(ctx, `${g}${o.unit ?? ''}`, o.x - 16, Y(g) + 7, { size: 20, weight: 600, col: INK.sub, align: 'right', a: ax }); }
    for (const [v, l] of o.xTicks || []) caps(ctx, l, X(v), o.y + o.h + 36, ax, { size: 18, align: 'center' });
  }
  for (const s of o.series || []) {
    const u = clamp(s.u ?? 1); if (u <= 0) continue; const pts = s.pts.map(([px, py]) => [X(px), Y(py)]), c = cut(pts, u), col = s.col || P.halo0;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (s.dash) ctx.setLineDash(s.dash);
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .18); ctx.lineWidth = (s.w ?? 6) * 4; ctx.beginPath(); c.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
    ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = s.w ?? 6; ctx.stroke(); ctx.restore();
    if (s.dots !== 0) pts.forEach(([px, py], i) => { const k = clamp((u * (pts.length - 1) - i + .3) / .3); if (k > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py, (s.w ?? 6) * 1.4 * expoOut(k), 0, 7); ctx.fill(); } });
    if (u < 1) { const p = c[c.length - 1]; halo(ctx, p[0], p[1], 40, .6, col, P.core0); }
    if (s.label && (s.labelU ?? u) > 0) { const p = pts[pts.length - 1]; caps(ctx, s.label, p[0] + 22, p[1] + 8 + (s.labelDy ?? 0), s.labelU ?? span(u, .8, 1), { size: 20, col }); }
  }
  ctx.restore();
  return { X, Y };
}
// bars(ctx, t, o): horizontal bars. o { x, y, w (length of max), h (bar height 46), gap, max, rows: [{ label, v, text, col, u }], a, valueSize }
//   label above each bar (caps), value text at the bar's end (serif). Returns [{ x, y, w, h }]
export function bars(ctx, t, o) {
  const h = o.h ?? 46, gap = o.gap ?? 70, out = [], a = o.a ?? 1; if (a <= 0) return out;
  ctx.save(); ctx.globalAlpha *= a;
  o.rows.forEach((r, i) => {
    const y = o.y + i * (h + gap), u = clamp(r.u ?? 1), len = Math.max(0, r.v / o.max) * o.w * expoOut(u), col = r.col || P.halo0;
    caps(ctx, r.label, o.x, y - 14, span(u, 0, .4), { size: 20 });
    if (u > 0) { ctx.fillStyle = grad(ctx, o.x, 0, o.x + Math.max(len, 1), 0, [[0, mixHex(col, P.night1, .35)], [1, col]]); ctx.beginPath(); ctx.roundRect(o.x, y, Math.max(len, 3), h, 6); ctx.fill(); halo(ctx, o.x + len, y + h / 2, h * 1.4, .35 * u, col, P.core0); }
    if (r.text) big(ctx, r.text, o.x + len + 24, y + h * .82, o.valueSize ?? 58, span(u, .5, 1), { col: r.textCol });
    out.push({ x: o.x, y, w: len, h });
  });
  ctx.restore(); return out;
}
// dotGrid(ctx, t, o): o { x, y (top left), cols, rows, gap (28), r (8), n (how many light up, in reading order), u (grid appears 0..1),
//   litU (0..1: how far the lighting has run), on (colour), off, kind 'dot' | 'person' }. Returns the screen centre of the last lit dot.
export function dotGrid(ctx, t, o) {
  const cols = o.cols ?? 10, rows = o.rows ?? 10, gap = o.gap ?? 28, r = o.r ?? 8, n = o.n ?? 0, u = clamp(o.u ?? 1), lu = clamp(o.litU ?? 1);
  let last = null;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const k = j * cols + i, ap = span(u * (cols + rows), i + j, i + j + 2); if (ap <= 0) continue;
    const on = k < n ? span(lu * n, k, k + 1.2) : 0, x = o.x + i * gap, y = o.y + j * gap, col = mixHex(o.off || '#2b3878', o.on || P.halo0, on);
    ctx.save(); ctx.globalAlpha *= ap;
    if (o.kind === 'person') { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - r * .9, r * .55, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - r * .7, y - r * .25, r * 1.4, r * 1.3, [r * .6, r * .6, 2, 2]); ctx.fill(); }
    else { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    if (on > 0) halo(ctx, x, y, r * 3, .25 * on, o.on || P.halo0, P.core0);
    ctx.restore(); if (on > 0) last = [x, y];
  }
  return last;
}
// counter(ctx, t, o): a number counting up on the voice. o { x, y, size, from, to, u, dec (0), prefix, suffix, align, warm, col }
export function counter(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const v = lerp(o.from ?? 0, o.to, expoOut(u)), dec = o.dec ?? 0;
  const s = (o.prefix ?? '') + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (o.suffix ?? '');
  return big(ctx, s, o.x, o.y, o.size ?? 140, span(u, 0, .25), { align: o.align, warm: o.warm, col: o.col });
}
// tally(ctx, t, o): n strokes in groups of five, drawn on the voice. o { x, y, n, u, h (50), col } — for counts without a picture (27 states)
export function tally(ctx, t, o) {
  const n = o.n, h = o.h ?? 50, sp = h * .28, k = clamp(o.u ?? 1) * n; ctx.save(); ctx.strokeStyle = o.col || P.halo0; ctx.lineWidth = h * .08; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const q = clamp(k - i); if (q <= 0) break; const g = Math.floor(i / 5), j = i % 5, x = o.x + g * (sp * 5.6) + j * sp;
    ctx.beginPath(); if (j < 4) { ctx.moveTo(x, o.y); ctx.lineTo(x, o.y - h * expoOut(q)); } else { ctx.moveTo(x - sp * 4.3, o.y - h * .2); ctx.lineTo(x - sp * 4.3 + (sp * 4.6) * expoOut(q), o.y - h * .2 - h * .55 * expoOut(q)); } ctx.stroke(); }
  ctx.restore();
}

// =====================================================================================================================
// MAPS (simplified outlines, lon/lat; equirectangular with cos(lat) correction). mapShape(ctx, t, name, x, y, w, o) fits the shape into width w
// centred on (x, y). o { fill, edge, a, u (draw-in: the outline runs, then fills), glow, ref (another map name whose frame to use: draw Nevada
// inside the USA frame) }. Names: 'usa' (contiguous), 'nevada', 'ohio', 'korea' (South Korea), 'germany'. Returns proj(lon, lat) → [x, y].
// RENO = [-119.81, 39.53]. Outlines are simplified on purpose (a picture of the place, not a cartographic claim).
// =====================================================================================================================
export const GEO = {
  usa: [[-124.7, 48.4], [-123, 49], [-95.2, 49], [-94.8, 49.4], [-89.6, 48], [-84.8, 46.5], [-82.4, 43], [-83.1, 42], [-79, 42.5], [-76.4, 44.2], [-74.7, 45], [-71.5, 45], [-70, 46.7], [-69.2, 47.4], [-67.8, 47.1], [-67, 44.8], [-70.2, 43.6], [-70.6, 42.6], [-70, 41.7], [-71.9, 41.3], [-74, 40.6], [-74, 39.5], [-75.5, 38.5], [-76, 37], [-75.5, 35.3], [-77.9, 33.9], [-79.9, 32.7], [-81.4, 30.4], [-80, 26.7], [-80.4, 25.2], [-81.1, 25.1], [-81.8, 26.3], [-82.6, 27.9], [-83.6, 29.9], [-85.4, 29.7], [-88, 30.6], [-89.6, 30.2], [-89.4, 29], [-91.5, 29.5], [-93.8, 29.7], [-95, 29.3], [-97.2, 27.8], [-97.4, 26], [-99.5, 27.5], [-101.4, 29.8], [-103, 29], [-104.5, 29.6], [-106.5, 31.8], [-108.2, 31.8], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.4, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.8], [-124.4, 40.4], [-124.2, 42], [-124, 46.2]],
  nevada: [[-120, 42], [-114.04, 42], [-114.04, 36.2], [-114.6, 35], [-120, 39]],
  ohio: [[-84.8, 41.7], [-83.5, 41.7], [-82.7, 41.5], [-81.7, 41.5], [-80.5, 42], [-80.5, 40.6], [-80.7, 40], [-81, 39.4], [-81.7, 39], [-82.6, 38.4], [-83.6, 38.7], [-84.8, 39.1]],
  korea: [[126.1, 37.7], [126.6, 37.75], [127.1, 38.3], [128.35, 38.6], [128.6, 38.2], [129, 37.6], [129.4, 36.8], [129.6, 36], [129.4, 35.5], [129, 35.1], [128.4, 34.85], [127.6, 34.7], [126.9, 34.4], [126.3, 34.5], [126.5, 35], [126.4, 35.6], [126.8, 36], [126.5, 36.4], [126.2, 36.8], [126.8, 37.1], [126.6, 37.5]],
  germany: [[7, 53.6], [8.6, 53.9], [8.9, 54.4], [8.6, 54.9], [9.9, 54.8], [11, 54.4], [10.9, 54], [12.5, 54.4], [13.7, 54.6], [14.2, 53.9], [14.4, 53.3], [14.7, 52.6], [14.6, 51.8], [15, 51.1], [14.3, 51], [12.9, 50.4], [12.1, 50.3], [12.5, 49.8], [13.5, 48.9], [13.8, 48.6], [13, 48.1], [13, 47.5], [12.2, 47.6], [10.9, 47.5], [10, 47.6], [8.6, 47.6], [7.6, 47.6], [8.2, 49], [6.4, 49.2], [6.1, 49.5], [6.4, 50.3], [6, 50.8], [6, 51.8], [6.8, 52.1], [7, 52.6], [7.2, 53.2]],
};
export const RENO = [-119.81, 39.53];
export function geoProj(name, x, y, w) {
  const pts = GEO[name], lat0 = pts.reduce((s, p) => s + p[1], 0) / pts.length, c = Math.cos(lat0 * Math.PI / 180);
  const xs = pts.map((p) => p[0] * c), ys = pts.map((p) => -p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = w / (x1 - x0);
  return (lon, lat) => [x + (lon * c - (x0 + x1) / 2) * k, y + (-lat - (y0 + y1) / 2) * k];
}
export function mapShape(ctx, t, name, x, y, w, o = {}) {
  const pr = o.proj || geoProj(o.ref || name, x, y, w), pts = GEO[name].map(([lo, la]) => pr(lo, la)), u = clamp(o.u ?? 1), a = o.a ?? 1;
  if (u <= 0 || a <= 0) return pr;
  ctx.save(); ctx.globalAlpha *= a;
  const fillA = span(u, .55, 1);
  if (fillA > 0) { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.globalAlpha *= 1; ctx.fillStyle = o.fill || rgba('#2a3a86', .85 * fillA); ctx.fill();
    if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(o.glowCol || P.halo0, .25 * o.glow * fillA); ctx.fill(); ctx.restore(); } }
  const ln = cut([...pts, pts[0]], span(u, 0, .7)); ctx.strokeStyle = o.edge || rgba('#a9c0ff', .85); ctx.lineWidth = o.lw ?? 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ln.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke();
  ctx.restore(); return pr;
}
// pin(ctx, t, x, y, u, label, o): a light pin dropping onto the map with a caps label
export function pin(ctx, t, x, y, u, label, o = {}) {
  if (u <= 0) return; const e = expoOut(u), col = o.col || P.halo0;
  halo(ctx, x, y, 60 * e, .55 * e, col, P.core0); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - (1 - e) * 40, 9, 0, 7); ctx.fill();
  if (label) caps(ctx, label, x + (o.dx ?? 22), y + (o.dy ?? 8), span(u, .3, 1), { size: o.size ?? 22, col: P.cream });
}

// =====================================================================================================================
// SMALL PARTS
// =====================================================================================================================
// thread(ctx, x0, y0, x1, y1, u, o): a taut thread of light that pulls (u = how far it has run from (x0,y0)); o.col, o.w, o.tension (vibration)
export function thread(ctx, x0, y0, x1, y1, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), xe = lerp(x0, x1, e), ye = lerp(y0, y1, e), col = o.col || BLUE.lit, n = 24, vib = (o.tension ?? 1) * 3;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .25); ctx.lineWidth = (o.w ?? 3) * 4; ctx.lineCap = 'round';
  const path = () => { ctx.beginPath(); for (let i = 0; i <= n; i++) { const f = i / n, off = Math.sin(f * Math.PI) * Math.sin(f * 9 + (o.t ?? 0) * 14) * vib; const dx = ye - y0, dy = -(xe - x0), m = Math.hypot(dx, dy) || 1; const px = lerp(x0, xe, f) + dx / m * off, py = lerp(y0, ye, f) + dy / m * off; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } };
  path(); ctx.stroke(); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = rgba(col, .95); ctx.lineWidth = o.w ?? 3; path(); ctx.stroke(); ctx.restore();
  if (u < 1) halo(ctx, xe, ye, 26, .7, col, '#ffffff');
}
// subscribe(ctx, t, x, y, u, o): quiet subscribe mark (no QR): a pill SUBSCRIBE + THE GOOD TAKEOFF; o.pulse 0..1 lights it once
export function subscribe(ctx, t, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), w = 300, h = 66, p = clamp(o.pulse ?? 0);
  ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 20);
  halo(ctx, x, y, 220, .18 + .35 * p, P.halo0, P.core1);
  ctx.fillStyle = mixHex('#1c2766', GOLD.base, .25 + .6 * p); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, 'SUBSCRIBE', x, y + 9, { size: 26, weight: 600, align: 'center', col: P.cream, spacing: .2 });
  caps(ctx, o.sub ?? 'THE GOOD TAKEOFF', x, y + h / 2 + 40, 1, { size: 18, align: 'center' });
  ctx.restore();
}
// icon87(ctx, kind, x, y, s, t, o): small flat icons of size s (centre x, y). kinds: 'stock' (card with a rising line), 'company' (office block),
//   'machine' (the cyan disc), 'chip', 'server', 'hardhat', 'house', 'tax' (a form with %), 'cap' (graduate), 'clock', 'box', 'person'. o.a, o.col
export function icon87(ctx, kind, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const col = o.col || P.cream, dark = '#18214f';
  if (kind === 'stock') { ctx.fillStyle = dark; ctx.beginPath(); ctx.roundRect(-s * .6, -s * .45, s * 1.2, s * .9, s * .1); ctx.fill(); ctx.strokeStyle = GOLD.base; ctx.lineWidth = s * .08; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-s * .45, s * .25); ctx.lineTo(-s * .15, 0); ctx.lineTo(s * .05, s * .1); ctx.lineTo(s * .45, -s * .3); ctx.stroke(); }
  else if (kind === 'company') { ctx.fillStyle = dark; ctx.fillRect(-s * .4, -s * .6, s * .8, s * 1.1); ctx.fillStyle = GOLD.lit; for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) if ((i + j) % 3) ctx.fillRect(-s * .3 + i * s * .22, -s * .5 + j * s * .24, s * .12, s * .13); }
  else if (kind === 'machine') machine(ctx, 0, 0, s * .32, t, { think: o.think ?? .5 });
  else if (kind === 'chip') { ctx.fillStyle = dark; ctx.fillRect(-s * .4, -s * .4, s * .8, s * .8); ctx.strokeStyle = '#8ea2e0'; ctx.lineWidth = s * .05; for (let i = 0; i < 5; i++) { const q = -s * .32 + i * s * .16; for (const [x1, y1, x2, y2] of [[q, -s * .4, q, -s * .55], [q, s * .4, q, s * .55], [-s * .4, q, -s * .55, q], [s * .4, q, s * .55, q]]) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); } } ctx.fillStyle = CYAN.body; ctx.fillRect(-s * .18, -s * .18, s * .36, s * .36); halo(ctx, 0, 0, s * .6, .4, CYAN.body, CYAN.core); }
  else if (kind === 'server') { ctx.fillStyle = dark; ctx.fillRect(-s * .3, -s * .6, s * .6, s * 1.2); for (let j = 0; j < 6; j++) { ctx.fillStyle = '#263270'; ctx.fillRect(-s * .25, -s * .54 + j * s * .19, s * .5, s * .14); ctx.fillStyle = rgba(CYAN.body, .5 + .5 * (Math.sin(t * 3 + j * 1.7) > 0)); ctx.fillRect(s * .12, -s * .49 + j * s * .19, s * .06, s * .04); } }
  else if (kind === 'hardhat') { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, s * .4, Math.PI, 0); ctx.fill(); ctx.fillRect(-s * .52, -s * .02, s * 1.04, s * .1); }
  else if (kind === 'house') { ctx.fillStyle = dark; ctx.fillRect(-s * .4, -s * .2, s * .8, s * .6); ctx.beginPath(); ctx.moveTo(-s * .5, -s * .2); ctx.lineTo(0, -s * .6); ctx.lineTo(s * .5, -s * .2); ctx.closePath(); ctx.fill(); ctx.fillStyle = o.lit ? GOLD.lit : '#2b3670'; ctx.fillRect(-s * .12, -s * .05, s * .24, s * .22); }
  else if (kind === 'tax') { ctx.fillStyle = PAPER.body; ctx.fillRect(-s * .35, -s * .5, s * .7, s); ctx.fillStyle = rgba(PAPER.ink, .5); for (let j = 0; j < 4; j++) ctx.fillRect(-s * .25, -s * .35 + j * s * .16, s * (j % 2 ? .3 : .5), s * .05); T(ctx, '%', 0, s * .4, { size: s * .4, serif: true, col: PAPER.ink, align: 'center' }); }
  else if (kind === 'cap') { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-s * .55, -s * .1); ctx.lineTo(0, -s * .35); ctx.lineTo(s * .55, -s * .1); ctx.lineTo(0, s * .15); ctx.closePath(); ctx.fill(); ctx.fillRect(-s * .3, -s * .05, s * .6, s * .25); }
  else if (kind === 'clock') { ctx.strokeStyle = col; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.arc(0, 0, s * .42, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * .9 - 1.57) * s * .3, Math.sin(t * .9 - 1.57) * s * .3); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * .075 - 1.57) * s * .2, Math.sin(t * .075 - 1.57) * s * .2); ctx.stroke(); }
  else if (kind === 'box') { ctx.fillStyle = mixHex(GOLD.base, '#8a6a30', .3); ctx.fillRect(-s * .35, -s * .3, s * .7, s * .6); ctx.fillStyle = rgba(P.night0, .25); ctx.fillRect(-s * .35, -s * .05, s * .7, s * .06); }
  else if (kind === 'person') { ctx.fillStyle = o.col || '#3a4790'; ctx.beginPath(); ctx.arc(0, -s * .35, s * .17, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(-s * .25, -s * .15, s * .5, s * .6, [s * .2, s * .2, 2, 2]); ctx.fill(); }
  ctx.restore();
}
