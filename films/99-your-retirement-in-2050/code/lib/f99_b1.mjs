// Film 99 · B1's own helpers for c02–c04 (docs/BRIEF-builders.md: builders keep their additions in their own lib file; the shared kit
// lib/f99_kit.mjs stays untouched). Everything is a pure function of t; randomness only through prng with fixed seeds.
import * as K from './f99_kit.mjs';
import { Path2D } from '@napi-rs/canvas';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, drift, GOLD, CYAN, STEEL, INK, PAPER, NIGHT, AMBER, T, halo, prng, lin, rad } = K;

// ---------------------------------------------------------------- type + camera (the c01 pattern)
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1, col, glow }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, { col: o.col, glow: o.glow }); xx += ws[i]; });
}
// a camera that centres (cx, cy) of a world drawn in its own space, zoom z: screen = (W/2 + (x - cx) z, H/2 + (y - cy) z)
export const camApply = (ctx, c) => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); };
export const camPt = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
export const camRect = (c, x, y, w, h) => { const p = camPt(c, x, y); return [p[0], p[1], w * c.z, h * c.z]; };
// keyframed camera: keys [{ t, z, cx, cy, d }]; each key glides in over d seconds (sineIO), starting .45 s before its time; o.breath scales the drift
export function camKeys(keys, d = 1.4, o = {}) {
  const v = (x, t) => (typeof x === 'function' ? x(t) : x), br = o.breath ?? 1;
  return (t) => { let z = v(keys[0].z, t), cx = v(keys[0].cx, t), cy = v(keys[0].cy, t);
    for (let i = 1; i < keys.length; i++) { const k = keys[i], e = sineIO(span(t, k.t - .45, k.t - .45 + (k.d ?? d))); if (e <= 0) break; z = Math.exp(lerp(Math.log(z), Math.log(v(k.z, t)), e)); cx = lerp(cx, v(k.cx, t), e); cy = lerp(cy, v(k.cy, t), e); }
    return { z: z * (1 + .006 * br * Math.sin(t * .4)), cx: cx + drift(t, 6 * br, 1) / z, cy: cy + drift(t, 4 * br, 3) / z }; };
}
// is a world box [x0, y0, x1, y1] on screen under camera c (with margin m px)?
export const onCam = (c, x0, y0, x1, y1, m = 80) => { const a = camPt(c, x0, y0), b = camPt(c, x1, y1); return b[0] > -m && a[0] < W + m && b[1] > -m && a[1] < H + m; };

// ---------------------------------------------------------------- polygons (shape morphs: the slice becomes a card, a wedge, a pane)
export function resample(pts, n) {
  const segs = []; let L = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); segs.push([a, b, l]); L += l; }
  const out = []; let si = 0, acc = 0; for (let k = 0; k < n; k++) { const d = k / n * L; while (si < segs.length - 1 && acc + segs[si][2] < d) { acc += segs[si][2]; si++; } const [a, b, l] = segs[si], f = l > 0 ? (d - acc) / l : 0; out.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); }
  return out;
}
// the outline of a wedge (apex first, then the arc clockwise) and of a rect (bottom-left first, then clockwise: up, right, down)
export function wedgePts(x, y, r, a0, a1, n = 120) { const p = [[x, y]]; for (let i = 0; i <= 24; i++) { const q = lerp(a0, a1, i / 24); p.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); } return resample(p, n); }
export function rectPts(x, y, w, h, n = 120) { return resample([[x, y + h], [x, y], [x + w, y], [x + w, y + h]], n); }
export const morphPts = (A, B, e) => A.map((p, i) => [lerp(p[0], B[i][0], e), lerp(p[1], B[i][1], e)]);
export function ptsPath(pts) { const p = new Path2D(); pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); return p; }
// sectioned outlines: a morph between two shapes keeps its orientation when both are built from the same number of sections
//   (each section an open polyline sampled with n points; a degenerate section [p, p] stands for a corner that grows into an edge)
export function openPts(poly, n) { const out = []; for (let k = 0; k < n; k++) out.push(alongPath(poly, k / n)); return out; }
export const secPoly = (sections, n = 30) => sections.flatMap((s) => openPts(s, n));
export const arcPoly = (x, y, r, a0, a1, m = 16) => Array.from({ length: m + 1 }, (_, i) => { const q = lerp(a0, a1, i / m); return [x + Math.cos(q) * r, y + Math.sin(q) * r]; });
export const ptsBox = (pts) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1, y1]; };

// ---------------------------------------------------------------- the slice, close up (c02 1.01: the camera starts INSIDE it)
// goldSlice(ctx, x, y, r, a0, a1, t, o): the gold wedge of the machine economy with FINE detail for a close camera: a smooth gold gradient,
//   a cyan rim arc, n small chips (each a real K.chip, readable at zoom 12, specks at zoom 1). o { a, glow, chips (40), seed, rim (1) }
export function goldSlice(ctx, x, y, r, a0, a1, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const m = (a0 + a1) / 2; ctx.save(); ctx.globalAlpha *= a;
  if ((o.glow ?? .6) > 0) halo(ctx, x + Math.cos(m) * r * .6, y + Math.sin(m) * r * .6, r * .95, .45 * (o.glow ?? .6), GOLD.lit, GOLD.core);
  const p = new Path2D(); p.moveTo(x, y); p.arc(x, y, r, a0, a1); p.closePath();
  ctx.fillStyle = rad(ctx, x + Math.cos(m) * r * .42, y + Math.sin(m) * r * .42, r * .95, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.base]]); ctx.fill(p);
  ctx.strokeStyle = rgba(GOLD.shade, .55); ctx.lineWidth = Math.max(1, r * .004); ctx.stroke(p);
  if ((o.rim ?? 1) > 0) { ctx.strokeStyle = rgba(CYAN.body, o.rim ?? 1); ctx.lineWidth = Math.max(2, r * .018); ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
  const rr = prng(o.seed ?? 41), n = o.chips ?? 40, span0 = a1 - a0;
  ctx.save(); ctx.clip(p);
  for (let i = 0; i < n; i++) { const q = a0 + span0 * (.06 + .88 * rr()), d = r * (.18 + .76 * Math.sqrt(rr())), s = r * (.008 + .008 * rr()), ph = rr() * 6;
    K.chip(ctx, x + Math.cos(q) * d, y + Math.sin(q) * d, s, t, { glow: .35 + .25 * Math.sin(t * 1.1 + ph), rot: (rr() - .5) * .3 }); }
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------- pipes, paths, coins
export function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; }
export function alongPath(pts, u) { const L = pathLen(pts) * clamp(u); let acc = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc + l >= L || i === pts.length - 1) { const f = l > 0 ? clamp((L - acc) / l) : 0; return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } acc += l; } return pts[pts.length - 1]; }
// pipe(ctx, pts, t, o): a pipe along a polyline, drawn in from its start (o.u), a slow dashed flow inside (o.flow: px/s, sign = direction).
//   o { w (18), col (inner light), u 0..1, flow, a }
export function pipe(ctx, pts, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const L = pathLen(pts), w = o.w ?? 18, col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([L * u, L * 2]);
  const line = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  ctx.strokeStyle = mixHex(NIGHT.a, STEEL.deep, .5); ctx.lineWidth = w + 6; line();
  ctx.strokeStyle = mixHex(NIGHT.d, STEEL.shade, .45); ctx.lineWidth = w; line();
  ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = Math.max(1.5, w * .14); ctx.save(); ctx.translate(-w * .2, -w * .2); line(); ctx.restore();
  if (o.flow) { ctx.setLineDash([w * .7, w * 1.3]); ctx.lineDashOffset = -t * o.flow; ctx.strokeStyle = rgba(col, .55 * clamp((u - .9) * 10)); ctx.lineWidth = w * .3; line(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the trust-fund tank (1.18): a glass column, the gold level drains
export function tank(ctx, x, y, w, h, t, o = {}) {
  const a = o.a ?? 1, f = clamp(o.fill ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, w * .18); ctx.fill();
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, rgba(STEEL.deep, .9)], [.5, rgba(NIGHT.d, .9)], [1, rgba(STEEL.deep, .9)]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .18); ctx.fill();
  if (f > 0) { const top = y + h - (h - 16) * f - 8; ctx.save(); ctx.beginPath(); ctx.roundRect(x + 6, y + 6, w - 12, h - 12, w * .14); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, top, 0, y + h, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.moveTo(x, y + h);
    for (let i = 0; i <= 20; i++) { const xx = x + w * i / 20; ctx.lineTo(xx, top + Math.sin(i * .9 + t * 2.2) * 3 * clamp(f * 8)); } ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .18); ctx.stroke();
  ctx.fillStyle = rgba(P.cream, .16); ctx.fillRect(x + w * .16, y + h * .08, w * .07, h * .8);
  for (let i = 1; i < 4; i++) { ctx.fillStyle = rgba(STEEL.lit, .5); ctx.fillRect(x + w - 16, y + h * i / 4, 12, 2); }
  ctx.restore();
}

// ---------------------------------------------------------------- a hanging tag (2.21 "the latest pension raise?")
export function hangTag(ctx, x, y, text, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const size = o.size ?? 26, w = K.capsW(text, size, .16) + 56, h = size * 2.1, sw = Math.sin(t * 1.3) * .05 * (1 - .5 * u) + (1 - expoOut(u)) * .5;
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y); ctx.rotate(sw);
  ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 46); ctx.stroke();
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, 50, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 46, w / 2, 46 + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.moveTo(-w / 2 + 14, 46); ctx.lineTo(w / 2 - 14, 46); ctx.lineTo(w / 2, 60); ctx.lineTo(w / 2, 46 + h); ctx.lineTo(-w / 2, 46 + h); ctx.lineTo(-w / 2, 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(0, 58, 5, 0, 7); ctx.fill();
  T(ctx, text, 0, 46 + h * .72, { size, weight: 600, col: PAPER.ink, align: 'center', spacing: .16 });
  ctx.restore();
}

// ---------------------------------------------------------------- Bolivia's gas money: a burner ring (amber flames round a dark disc)
// burner(ctx, x, y, r, t, o): o { flame 0..1 (height of the flames), u 0..1 (rises in), slice { a0, a1, u, hollow 0..1 (only the dashed
//   outline stays), shrink 0..1 }, label, a }
export function burner(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return; const fl = clamp(o.flame ?? 1); ctx.save(); ctx.globalAlpha *= a * clamp(u * 2.5);
  const e = expoOut(u), rr = r * (.9 + .1 * e);
  halo(ctx, x, y, rr * 1.7, .35 * fl, AMBER.base, AMBER.core || '#ffe3b8');
  // flames: 28 tongues round the rim, each flickering (seeded phases)
  const rp = prng(77); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 28; i++) { const q = i / 28 * Math.PI * 2 + .05, ph = rp() * 6, hh = rr * (.1 + .09 * rp()) * fl * (1 + .22 * Math.sin(t * 7.3 + ph) + .12 * Math.sin(t * 11.1 + ph * 2)); if (hh <= .5) continue;
    const bx = x + Math.cos(q) * rr * 1.02, by = y + Math.sin(q) * rr * 1.02, tx = x + Math.cos(q) * (rr * 1.02 + hh), ty = y + Math.sin(q) * (rr * 1.02 + hh), nx = -Math.sin(q) * rr * .045, ny = Math.cos(q) * rr * .045;
    ctx.fillStyle = lin(ctx, bx, by, tx, ty, [[0, rgba(AMBER.base, .9)], [.6, rgba(AMBER.base, .45)], [1, rgba(AMBER.base, 0)]]); ctx.beginPath(); ctx.moveTo(bx - nx, by - ny); ctx.quadraticCurveTo(tx - nx * .2, ty - ny * .2, tx, ty); ctx.quadraticCurveTo(tx + nx * .2, ty + ny * .2, bx + nx, by + ny); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // the disc: dark metal with burner holes
  ctx.fillStyle = rad(ctx, x - rr * .2, y - rr * .25, rr * 1.2, [[0, mixHex(NIGHT.d, AMBER.base, .14)], [.7, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.base, .55 + .3 * fl); ctx.lineWidth = Math.max(2, rr * .02); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(AMBER.base, .16); ctx.lineWidth = 1.5; for (const k of [.45, .72]) { ctx.beginPath(); ctx.arc(x, y, rr * k, 0, 7); ctx.stroke(); }
  for (let i = 0; i < 18; i++) { const q = i / 18 * Math.PI * 2 + t * .01; ctx.fillStyle = rgba(AMBER.base, .25 + .25 * fl); ctx.beginPath(); ctx.arc(x + Math.cos(q) * rr * .86, y + Math.sin(q) * rr * .86, rr * .018, 0, 7); ctx.fill(); }
  const s = o.slice; if (s && (s.u ?? 1) > 0) { const sr = rr * (1 - .0 * (s.shrink ?? 0)), su = clamp(s.u ?? 1), ho = clamp(s.hollow ?? 0), a1 = lerp(s.a0, s.a1, sineIO(su));
    if (ho < 1) goldSliceSimple(ctx, x, y, sr, s.a0, a1, t, { a: 1 - ho });
    if (ho > 0) { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(GOLD.lit, .55 * ho); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, sr, s.a0, s.a1); ctx.closePath(); ctx.stroke(); ctx.restore(); } }
  if (o.label) caps(ctx, o.label, x, y + rr + 62, u, { size: 24, col: AMBER.base, align: 'center', spacing: .28 });
  ctx.restore();
}
// a plain gold wedge (the kit's slice without its fixed chip pattern; usable at any size)
export function goldSliceSimple(ctx, x, y, r, a0, a1, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || a1 <= a0) return; const m = (a0 + a1) / 2; ctx.save(); ctx.globalAlpha *= a;
  if ((o.glow ?? .5) > 0) halo(ctx, x + Math.cos(m) * r * .55, y + Math.sin(m) * r * .55, r * .8, .4 * (o.glow ?? .5), GOLD.lit, GOLD.core);
  ctx.fillStyle = rad(ctx, x + Math.cos(m) * r * .3, y + Math.sin(m) * r * .3, r, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0, a1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .6); ctx.lineWidth = 1.5; ctx.stroke();
  if (o.rim !== false) { ctx.strokeStyle = CYAN.body; ctx.lineWidth = Math.max(2, r * .02); ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- New Zealand: a letterbox with the pension envelope in its slot
export function mailbox(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return; const e = expoOut(u); ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y + (1 - e) * 40);
  ctx.fillStyle = mixHex(NIGHT.a, STEEL.deep, .4); ctx.fillRect(-s * .05, -s * .2, s * .1, s * 1.0);   // post
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(0, s * .8, s * .4, s * .05, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -s * .45, 0, s * .45, 0, [[0, mixHex(STEEL.shade, NIGHT.d, .35)], [1, mixHex(STEEL.base, NIGHT.d, .3)]]); ctx.beginPath(); ctx.roundRect(-s * .45, -s * .62, s * .9, s * .5, [s * .25, s * .25, s * .04, s * .04]); ctx.fill();
  ctx.fillStyle = NIGHT.a; ctx.fillRect(-s * .3, -s * .5, s * .6, s * .05);
  const env = clamp(o.env ?? 0); if (env > 0) K.envelope(ctx, 0, -s * .52 - s * .16 * sineIO(env), s * .44, t, { a: clamp(env * 3), rot: -.04 });
  ctx.fillStyle = mixHex(STEEL.shade, NIGHT.d, .2); ctx.beginPath(); ctx.roundRect(-s * .45, -s * .47, s * .9, s * .35, s * .04); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- a small form field (2.12 "no questions about income or assets")
// formBox(ctx, x, y, w, label, t, o): a paper field LABEL with an empty box; o.cross 0..1 draws a steel line through it; o { u, a }
export function formBox(ctx, x, y, w, label, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const h = 74, e = expoOut(u); ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y + (1 - e) * 30);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(6, 8, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  T(ctx, label, 26, h * .62, { size: 26, weight: 600, col: PAPER.ink, spacing: .14 });
  ctx.strokeStyle = rgba(PAPER.ink2, .8); ctx.lineWidth = 2; ctx.strokeRect(w - 66, h / 2 - 20, 40, 40);
  const c = clamp(o.cross ?? 0); if (c > 0) { ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(14, h * .5); ctx.lineTo(14 + (w - 28) * sineIO(c), h * .5 - 4 * sineIO(c)); ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- the puzzle: piece geometry (same as K.piece) + the board of three slots
export function piecePath(s, tabs) {
  const p = new Path2D(), h = s / 2, k = s * .17;
  const edge = (x0, y0, x1, y1, tb) => { const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = (x1 - x0) / s, dy = (y1 - y0) / s, nx = dy, ny = -dx; if (!tb) { p.lineTo(x1, y1); return; }
    p.lineTo(mx - dx * k * .8, my - dy * k * .8); p.bezierCurveTo(mx - dx * k * 1.4 + nx * k * tb * 1.3, my - dy * k * 1.4 + ny * k * tb * 1.3, mx + dx * k * 1.4 + nx * k * tb * 1.3, my + dy * k * 1.4 + ny * k * tb * 1.3, mx + dx * k * .8, my + dy * k * .8); p.lineTo(x1, y1); };
  p.moveTo(-h, -h); edge(-h, -h, h, -h, tabs[0]); edge(h, -h, h, h, tabs[1]); edge(h, h, -h, h, tabs[2]); edge(-h, h, -h, -h, tabs[3]); p.closePath(); return p;
}
export const BOARD_TABS = [[0, 1, 0, 0], [0, 1, 0, -1], [0, 0, 0, -1]];
// board(ctx, x, y, s, t, o): three interlocking dashed slots in a row (centre x, y; side s; spacing s). o { u 0..1 (draws in), hot [0..1 ×3]
//   (a slot glows), fill [0..1 ×3] (the slot holds its piece: drawn by the caller), a }. Returns the three slot centres.
export function board(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1, cs = [-1, 0, 1].map((i) => [x + i * s, y]); if (u <= 0 || a <= 0) return cs;
  ctx.save(); ctx.globalAlpha *= a;
  cs.forEach(([cx, cy], i) => { const k = clamp(u * 2.2 - i * .4); if (k <= 0) return; const hot = (o.hot || [])[i] ?? 0, p = piecePath(s, BOARD_TABS[i]);
    ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha *= k;
    if (hot > 0) { ctx.save(); ctx.fillStyle = rgba(GOLD.lit, .12 * hot); ctx.fill(p); ctx.restore(); }
    ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 6; ctx.strokeStyle = rgba(mixHex(INK.sub, GOLD.lit, hot), .55 + .4 * hot); ctx.lineWidth = 2 + 1.5 * hot; ctx.stroke(p); ctx.restore(); });
  ctx.restore(); return cs;
}

// ---------------------------------------------------------------- a grid of person glyphs (1.20, 2.19): o { x, y, n, cols, s, gap, u, k (lit),
//   col, dim, elder, a }; glyphs appear row by row (u), the first k are lit
export function glyphGrid(ctx, t, o = {}) {
  const n = o.n ?? 10, cols = o.cols ?? 10, s = o.s ?? 40, gx = o.gap ?? s * .9, gy = s * 1.3, u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return;
  for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), c = i % cols, k = clamp(u * (Math.ceil(n / cols) + 3) - r - c * .05); if (k <= 0) continue;
    const lit = clamp((o.k ?? n) - i), col = mixHex(mixHex(P.blue2 || NIGHT.edge, INK.sub, .4), o.col || GOLD.lit, lit);
    K.figGlyph(ctx, (o.x ?? 0) + c * gx, (o.y ?? 0) + r * gy + (1 - expoOut(k)) * 10, s, col, { elder: o.elder, a: a * clamp(k * 2) * (lit > 0 ? 1 : (o.dim ?? .5)) }); }
}

// ---------------------------------------------------------------- the three cards of the take (2.01–2.05): a blank card that fills
export function takeCard(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .006, x * .01)); ctx.scale(lerp(.6, 1, e), lerp(.6, 1, e));
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 12); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  const hot = o.hot ?? 0; ctx.strokeStyle = rgba(GOLD.base, .45 + .5 * hot); ctx.lineWidth = 2 + 2 * hot; ctx.stroke();
  if (o.icon) o.icon(ctx, 0, -h * .14, clamp(o.fill ?? 0));
  const f = clamp(o.fill ?? 0); if (f > 0 && o.lines) o.lines.forEach((ln, i) => { const k = span(f, .15 + i * .15, .6 + i * .15); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; T(ctx, ln, 0, h * (.22 + i * .14) + (1 - expoOut(k)) * 8, { size: o.size ?? 22, weight: 600, col: PAPER.ink, align: 'center', spacing: .12 }); ctx.restore(); } });
  ctx.restore();
}
