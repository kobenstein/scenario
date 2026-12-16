// Film 102 · explainer parts: charts (dataviz: one hue per series, thin marks, rounded data ends, direct labels, source line), cards
// (chapter cards WAY n OF N, rule sheet, name cards), icons (energy, water, farm, sea) and the subscribe ring. Channel palette only
// (night indigo, gold, cyan, amber, cream, steel / ash, leaf green ONLY for living nature, violet for WAY 2). No red anywhere.
// Pure functions of t; no canvas created per frame; no setTransform.
import { Path2D } from '@napi-rs/canvas';
import * as K from './f102_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, halo, T, big, caps,
  capsW, measure, wrap, rise, maskLine, INK, PAPER, CYAN, GOLD, AMBER, NIGHT, STEEL, du, person, lab, back, LEAF, ASH, SEA, DRY, VIOLET2 } = K;

// ======================================================================= small marks
// gold tick drawn as a stroke (u 0..1 draws it), s = size (px)
export function tick(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = clamp(u), col = o.col || GOLD.lit;
  const pts = [[x - s * .45, y], [x - s * .1, y + s * .35], [x + s * .5, y - s * .4]], L1 = Math.hypot(s * .35, s * .35), L2 = Math.hypot(s * .6, s * .75), d = e * (L1 + L2);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = rgba(col, .7); ctx.shadowBlur = s * .3;
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  if (d <= L1) ctx.lineTo(lerp(pts[0][0], pts[1][0], d / L1), lerp(pts[0][1], pts[1][1], d / L1));
  else { ctx.lineTo(...pts[1]); const k = (d - L1) / L2; ctx.lineTo(lerp(pts[1][0], pts[2][0], k), lerp(pts[1][1], pts[2][1], k)); }
  ctx.stroke(); ctx.restore();
}
// a strike line through something (steel, never red): from (x0, y0) to (x1, y1), drawn with u
export function strike(ctx, x0, y0, x1, y1, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u));
  ctx.save(); ctx.strokeStyle = o.col || STEEL.lit; ctx.lineWidth = o.lw ?? 8; ctx.lineCap = 'round'; ctx.shadowColor = rgba(P.night0, .6); ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, e), lerp(y0, y1, e)); ctx.stroke(); ctx.restore();
}
// small caps label with a thin rule above it (used as direct labels on charts)
export function tag(ctx, s, x, y, u, o = {}) { if (u <= 0) return; caps(ctx, s, x, y, u, { size: o.size ?? 22, col: o.col || P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .16 }); }
// a count that rolls (integers or with a fixed number of decimals); o { dec, suf, pre, warm, align }
export function count(ctx, v, x, y, size, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), d = o.dec ?? 0, val = v * e;
  const s = (o.pre ?? '') + (d ? val.toFixed(d) : Math.round(val).toLocaleString('en-US')) + (o.suf ?? '');
  big(ctx, [[s, o.warm ?? .7]], x, y, size, clamp(u * 3), { align: o.align ?? 'center' });
}

// ======================================================================= charts
// vertical bar from a baseline: (x centre, yb baseline), w width, h full height at u = 1. o { col (palette {lit, base, shade}), dashed,
//   label (caps under the baseline), val (string above the bar), valSize, a, r (corner) }
export function vbar(ctx, x, yb, w, h, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), hh = h * e, C = o.col || GOLD, a = o.a ?? 1, r = Math.min(o.r ?? 4, w / 2);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.dashed) { ctx.strokeStyle = rgba(C.lit, .9); ctx.lineWidth = 2.5; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.roundRect(x - w / 2, yb - hh, w, hh, [r, r, 0, 0]); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = rgba(C.base, .12); ctx.fill(); }
  else { ctx.fillStyle = lin(ctx, 0, yb - hh, 0, yb, [[0, C.lit], [1, C.shade ?? C.base]]); ctx.beginPath(); ctx.roundRect(x - w / 2, yb - hh, w, hh, [r, r, 0, 0]); ctx.fill(); }
  ctx.restore();
  if (o.val) big(ctx, [[o.val, o.warm ?? .6]], x, yb - hh - 18, o.valSize ?? 48, clamp(u * 2 - .3), { align: 'center' });
  if (o.label) caps(ctx, o.label, x, yb + 40, clamp(u * 2), { size: o.labSize ?? 20, col: INK.sub, align: 'center', spacing: .16 });
}
// horizontal bar from x (left), y centre: w full length at u = 1, th thickness. o { col, label (caps above-left), val (right of the bar), a }
export function hbar(ctx, x, y, w, th, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), ww = w * e, C = o.col || GOLD, r = Math.min(4, th / 2);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (o.track) { ctx.fillStyle = rgba(STEEL.base, .12); ctx.beginPath(); ctx.roundRect(x, y - th / 2, o.track, th, r); ctx.fill(); }
  ctx.fillStyle = lin(ctx, x, 0, x + Math.max(ww, 1), 0, [[0, C.shade ?? C.base], [1, C.lit]]); ctx.beginPath(); ctx.roundRect(x, y - th / 2, Math.max(ww, 1), th, [0, r, r, 0]); ctx.fill();
  ctx.restore();
  if (o.label) caps(ctx, o.label, x, y - th / 2 - 16, clamp(u * 2), { size: o.labSize ?? 21, col: o.labCol || P.cream, spacing: .15 });
  if (o.val) big(ctx, [[o.val, o.warm ?? .6]], x + ww + 22, y + (o.valSize ?? 54) * .33, o.valSize ?? 54, clamp(u * 2 - .3));
}
// stacked horizontal bar: segs [{ v (share 0..1), col, label, lab2 }]; segments grow in order; 3 px surface gaps; labels alternate above/below
export function stack(ctx, x, y, w, th, segs, u, o = {}) {
  if (u <= 0) return; let xx = x; const n = segs.length;
  segs.forEach((g, i) => {
    const k = clamp(u * n - i * .8), ww = w * g.v; if (k <= 0) { xx += ww; return; }
    const e = expoOut(k), C = g.col; ctx.save(); ctx.fillStyle = lin(ctx, 0, y - th / 2, 0, y + th / 2, [[0, C.lit], [1, C.shade ?? C.base]]);
    ctx.beginPath(); ctx.roundRect(xx + 1.5, y - th / 2, Math.max(1, ww * e - 3), th, i === 0 ? [4, 0, 0, 4] : i === n - 1 ? [0, 4, 4, 0] : 0); ctx.fill(); ctx.restore();
    if (g.label) { const up = (o.alt ?? true) ? i % 2 === 0 : true, ly = up ? y - th / 2 - 18 : y + th / 2 + 34; caps(ctx, g.label, xx + ww / 2, ly, span(k, .4, 1), { size: o.labSize ?? 20, col: g.labCol || P.cream, align: 'center', spacing: .12 }); }
    xx += ww;
  });
}
// 24-hour strip: 24 cells; o.fill(h) → 0..1 lit share of hour h; o { col (lit palette), off (palette of unmatched hours), u (cells appear), hours (labels) }
export function strip24(ctx, x, y, w, h, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const cw = w / 24, C = o.col || GOLD, OFF = o.off || STEEL;
  for (let i = 0; i < 24; i++) {
    const k = clamp(u * 26 - i), f = clamp(o.fill ? o.fill(i) : 1); if (k <= 0) continue;
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba(OFF.shade ?? OFF.base, .35); ctx.beginPath(); ctx.roundRect(x + i * cw + 1.5, y, cw - 3, h, 3); ctx.fill();
    if (f > 0) { ctx.fillStyle = lin(ctx, 0, y + h * (1 - f), 0, y + h, [[0, C.lit], [1, C.base]]); ctx.beginPath(); ctx.roundRect(x + i * cw + 1.5, y + h * (1 - f), cw - 3, h * f, 3); ctx.fill(); }
    ctx.restore();
  }
  if (o.hours !== false) for (const hh of [0, 6, 12, 18, 24]) caps(ctx, String(hh).padStart(2, '0') + ':00', x + hh * cw, y + h + 30, u, { size: 16, col: INK.sub, align: 'center', spacing: .08 });
}
// semicircle gauge: v 0..1 filled arc (gold), mark (0..1) a threshold tick; o { label, txt (centre), col }
export function arcGauge(ctx, cx, cy, r, v, u, o = {}) {
  if (u <= 0) return; const C = o.col || GOLD, e = clamp(u);
  ctx.save(); ctx.globalAlpha *= clamp(e * 2); ctx.lineCap = 'round';
  ctx.strokeStyle = rgba(STEEL.base, .22); ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * 2); ctx.stroke();
  const vv = clamp(v) * expoOut(span(e, .2, 1)); if (vv > 0) { ctx.strokeStyle = lin(ctx, cx - r, 0, cx + r, 0, [[0, C.base], [1, C.lit]]); ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI * (1 + vv)); ctx.stroke(); }
  for (let i = 0; i <= 10; i++) { const q = Math.PI * (1 + i / 10); ctx.strokeStyle = rgba(STEEL.lit, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + Math.cos(q) * r * .78, cy + Math.sin(q) * r * .78); ctx.lineTo(cx + Math.cos(q) * r * .84, cy + Math.sin(q) * r * .84); ctx.stroke(); }
  if (o.mark != null) { const q = Math.PI * (1 + o.mark); ctx.strokeStyle = GOLD.core; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + Math.cos(q) * r * .7, cy + Math.sin(q) * r * .7); ctx.lineTo(cx + Math.cos(q) * r * 1.16, cy + Math.sin(q) * r * 1.16); ctx.stroke(); }
  ctx.restore();
  if (o.txt) big(ctx, [[o.txt, .7]], cx, cy - r * .12, o.txtSize ?? r * .42, span(e, .4, 1), { align: 'center' });
  if (o.label) caps(ctx, o.label, cx, cy + 46, span(e, .5, 1), { size: 20, col: INK.sub, align: 'center', spacing: .16 });
}
// thermometer: (x, yb) bulb centre, h tube height; v 0..1 level (amber); ticks with labels o.ticks [[v, label]]
export function thermo(ctx, x, yb, h, v, u, o = {}) {
  if (u <= 0) return; const r = o.r ?? 30, tw = r * .9, e = clamp(u);
  ctx.save(); ctx.globalAlpha *= clamp(e * 2);
  ctx.fillStyle = rgba(NIGHT.d, .9); ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x - tw / 2, yb - h, tw, h, tw / 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, yb, r, 0, 7); ctx.fill(); ctx.stroke();
  const lv = clamp(v) * expoOut(span(e, .15, 1)); ctx.fillStyle = lin(ctx, 0, yb - h, 0, yb, [[0, AMBER.lit], [1, AMBER.base]]);
  ctx.beginPath(); ctx.arc(x, yb, r - 7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - tw / 2 + 7, yb - (h - 14) * lv - 4, tw - 14, (h - 14) * lv + 10, (tw - 14) / 2); ctx.fill();
  halo(ctx, x, yb, r * 2.4, .35 * lv, AMBER.base, AMBER.core);
  for (const [tv, tl] of o.ticks || []) { const yy = yb - (h - 14) * tv - 4; ctx.fillStyle = rgba(P.cream, .7); ctx.fillRect(x + tw / 2 + 6, yy - 1, 18, 2); caps(ctx, tl, x + tw / 2 + 32, yy + 7, span(e, .3, 1), { size: 18, col: INK.sub, spacing: .1 }); }
  ctx.restore();
}
// status scale (IUCN categories): 7 cells, steel (gone) → gold (safe); marker at pos (0..6, float); o { u, labels }
export const IUCN = ['EX', 'EW', 'CR', 'EN', 'VU', 'NT', 'LC'];
export function statusScale(ctx, x, y, w, pos, u, o = {}) {
  if (u <= 0) return; const n = 7, cw = w / n, e = clamp(u);
  for (let i = 0; i < n; i++) {
    const k = clamp(e * 9 - i * .9); if (k <= 0) continue; const f = i / (n - 1), col = mixHex(STEEL.shade, GOLD.base, f), act = Math.max(0, 1 - Math.abs(pos - i));
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = mixHex(col, '#0b1338', .35 - .35 * act); ctx.beginPath(); ctx.roundRect(x + i * cw + 3, y - 36, cw - 6, 72, 8); ctx.fill();
    T(ctx, IUCN[i], x + i * cw + cw / 2, y + 12, { size: 30, weight: 600, col: act > .5 ? '#14183a' : rgba(P.cream, .85), align: 'center', spacing: .06 }); ctx.restore();
  }
  const mx = x + (pos + .5) * cw, k = span(e, .5, 1);
  if (k > 0) { ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = GOLD.core; ctx.lineWidth = 4; ctx.shadowColor = rgba(GOLD.lit, .8); ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(mx - cw / 2 + 1, y - 42, cw - 2, 84, 10); ctx.stroke(); ctx.restore(); }
}
// the EU energy label A–G: arrows of growing length, gold (A) → steel (G); hl = highlighted class (0..6, float) or null
export function labelAG(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = clamp(u), L = 'ABCDEFG', h = 44 * s, g = 8 * s;
  ctx.save(); ctx.globalAlpha *= clamp(e * 2);
  ctx.fillStyle = rgba(PAPER.lit, .95); ctx.beginPath(); ctx.roundRect(x - 26 * s, y - 70 * s, 430 * s, 7 * (h + g) + 100 * s, 14 * s); ctx.fill();
  T(ctx, 'ENERGY', x, y - 30 * s, { size: 26 * s, weight: 600, col: PAPER.ink, spacing: .2 });
  for (let i = 0; i < 7; i++) {
    const k = clamp(e * 10 - i * 1.1); if (k <= 0) continue; const yy = y + i * (h + g), ww = (150 + i * 32) * s * expoOut(k), col = mixHex(GOLD.base, STEEL.shade, i / 6), act = o.hl == null ? 0 : Math.max(0, 1 - Math.abs(o.hl - i));
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + ww, yy); ctx.lineTo(x + ww + h * .45, yy + h / 2); ctx.lineTo(x + ww, yy + h); ctx.lineTo(x, yy + h); ctx.closePath(); ctx.fill();
    if (act > 0) { ctx.save(); ctx.strokeStyle = rgba('#14183a', act); ctx.lineWidth = 4 * s; ctx.stroke(); ctx.restore(); }
    T(ctx, L[i], x + 16 * s, yy + h * .74, { size: 32 * s, weight: 700, col: '#14183a', spacing: 0 });
  }
  ctx.restore();
}
// a strip of years with a moving marker (cur = a year value, float) and the current year big above; o { y0, y1, u, big (size) }
export function yearStrip(ctx, x, y, w, years, cur, u, o = {}) {
  if (u <= 0) return; const e = clamp(u), y0 = years[0], y1 = years[years.length - 1], X = (yr) => x + (yr - y0) / (y1 - y0) * w;
  ctx.save(); ctx.globalAlpha *= clamp(e * 2);
  ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(x, y - 1, w * sineIO(e), 2);
  const xc = X(clamp(cur, y0, y1)); ctx.fillStyle = lin(ctx, x, 0, xc, 0, [[0, rgba(GOLD.base, .2)], [1, GOLD.lit]]); ctx.fillRect(x, y - 3, Math.max(0, xc - x), 6);
  for (const yr of years) { const xx = X(yr), on = cur >= yr - .02; ctx.fillStyle = on ? GOLD.lit : rgba(P.cream, .5); ctx.beginPath(); ctx.arc(xx, y, on ? 7 : 5, 0, 7); ctx.fill(); caps(ctx, String(yr), xx, y + 38, e, { size: 20, col: on ? GOLD.lit : INK.sub, align: 'center', spacing: .1 }); }
  halo(ctx, xc, y, 50, .6, GOLD.lit, GOLD.core); ctx.restore();
}
// chapter card (REGELN §13.12): WAY n OF N with the counting dots, the way's sign and title. (x, y) = top left; o { sign 'sun'|'steady', col }
export function chapterCard(ctx, t, n, N, title, x, y, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), C = o.col || GOLD, w = o.w ?? 560;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5); ctx.translate(0, (1 - e) * 40);
  ctx.fillStyle = rgba(NIGHT.a, .8); ctx.strokeStyle = rgba(C.lit, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, 150, 16); ctx.fill(); ctx.stroke();
  const sx = x + 76, sy = y + 75;
  if (o.sign === 'steady') { ctx.strokeStyle = C.lit; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx - 34, sy + 14); ctx.lineTo(sx + 34, sy + 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx - 34, sy - 8); ctx.lineTo(sx + 34, sy - 8); ctx.stroke(); halo(ctx, sx, sy, 60, .35, C.base, C.core); }
  else { halo(ctx, sx, sy, 70, .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(sx, sy, 22, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 + t * .2; ctx.beginPath(); ctx.moveTo(sx + Math.cos(q) * 32, sy + Math.sin(q) * 32); ctx.lineTo(sx + Math.cos(q) * 44, sy + Math.sin(q) * 44); ctx.stroke(); } }
  caps(ctx, `WAY ${n} OF ${N}`, x + 150, y + 52, span(u, .1, 1), { size: 22, col: C.lit, spacing: .24 });
  for (let i = 0; i < N; i++) { ctx.fillStyle = i < n ? C.lit : rgba(C.lit, .25); ctx.beginPath(); ctx.arc(x + 150 + capsW(`WAY ${n} OF ${N}`, 22, .24) + 26 + i * 22, y + 44, 7, 0, 7); ctx.fill(); }
  big(ctx, title, x + 150, y + 112, 46, span(u, .2, 1));
  ctx.restore();
}

// ======================================================================= icons: energy
export function sun(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y, r * 3.2, .45, GOLD.base, GOLD.core);
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .2, r, [[0, GOLD.core], [1, GOLD.lit]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = GOLD.lit; ctx.lineWidth = r * .16; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 + t * .15; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * 1.35, y + Math.sin(q) * r * 1.35); ctx.lineTo(x + Math.cos(q) * r * 1.7, y + Math.sin(q) * r * 1.7); ctx.stroke(); }
  ctx.restore();
}
// solar panel on a stand: (x, y) = foot centre, w = width
export function solarPanel(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .42; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(STEEL.shade, .9); ctx.fillRect(x - 3, y - h * .9, 6, h * .9);
  ctx.translate(x, y - h * .9); ctx.transform(1, 0, -.35, 1, 0, 0);
  ctx.fillStyle = lin(ctx, 0, -h, 0, 0, [[0, '#4d74d6'], [1, '#1f3a8a']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h * .62, w, h * .62, 3); ctx.fill();
  ctx.strokeStyle = rgba('#a9c4ff', .55); ctx.lineWidth = 1.2; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w / 2 + w * i / 6, -h * .62); ctx.lineTo(-w / 2 + w * i / 6, 0); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-w / 2, -h * .31); ctx.lineTo(w / 2, -h * .31); ctx.stroke();
  const gl = Math.max(0, Math.sin(t * .9 + x * .02)) ** 8; if (gl > .02) { ctx.fillStyle = rgba('#fff2c4', .6 * gl); ctx.beginPath(); ctx.roundRect(-w / 2, -h * .62, w, h * .62, 3); ctx.fill(); }
  ctx.restore();
}
export function battery(ctx, x, y, s, fill, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const w = 46 * s, h = 80 * s;
  ctx.strokeStyle = P.cream; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 6 * s); ctx.stroke(); ctx.fillStyle = P.cream; ctx.fillRect(x - 9 * s, y - h - 7 * s, 18 * s, 7 * s);
  const f = clamp(fill); ctx.fillStyle = lin(ctx, 0, y - h, 0, y, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(x - w / 2 + 6 * s, y - 6 * s - (h - 12 * s) * f, w - 12 * s, (h - 12 * s) * f); ctx.restore();
}
// power pylon (lattice silhouette): (x, y) = foot, h height; returns the two arm tips (for wires)
export function pylon(ctx, x, y, h, o = {}) {
  const a = o.a ?? 1; const col = o.col || '#c9cfe6'; if (a > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, h * .018); ctx.lineJoin = 'round';
    const b = h * .22, top = y - h; ctx.beginPath(); ctx.moveTo(x - b, y); ctx.lineTo(x - h * .04, top + h * .12); ctx.lineTo(x, top); ctx.lineTo(x + h * .04, top + h * .12); ctx.lineTo(x + b, y);
    for (let i = 1; i < 5; i++) { const yy = lerp(y, top + h * .12, i / 5), ww = lerp(b, h * .04, i / 5); ctx.moveTo(x - ww, yy); ctx.lineTo(x + lerp(b, h * .04, (i - 1) / 5), lerp(y, top + h * .12, (i - 1) / 5)); }
    for (const yy of [top + h * .2, top + h * .36]) { ctx.moveTo(x - h * .28, yy); ctx.lineTo(x + h * .28, yy); }
    ctx.stroke(); ctx.restore(); }
  return [[x - h * .28, y - h + h * .2], [x + h * .28, y - h + h * .2]];
}
// sagging wire between two points (drawn with u from p to q)
export function wire(ctx, p, q, u, o = {}) {
  if (u <= 0) return; const sag = o.sag ?? 26, n = 24, e = clamp(u); ctx.save(); ctx.strokeStyle = o.col || rgba('#c9cfe6', .8); ctx.lineWidth = o.lw ?? 2; ctx.beginPath();
  for (let i = 0; i <= n * e; i++) { const k = i / n, xx = lerp(p[0], q[0], k), yy = lerp(p[1], q[1], k) + sag * 4 * k * (1 - k); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
  ctx.stroke(); if (o.glow) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(GOLD.lit, .35 * o.glow); ctx.lineWidth = 6; ctx.stroke(); } ctx.restore();
}
// nuclear plant: a cooling tower (hyperbolic) with a steam plume + a reactor dome; (x, y) = foot of the tower, s scale (1 ≈ 200 px)
export function nuclear(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || VIOLET2; ctx.save(); ctx.globalAlpha *= a;
  const h = 200 * s, wb = 70 * s, wm = 46 * s, wt = 52 * s;
  ctx.fillStyle = lin(ctx, x - wb, 0, x + wb, 0, [[0, col.lit], [.5, col.base], [1, col.shade]]); ctx.beginPath(); ctx.moveTo(x - wb, y); ctx.quadraticCurveTo(x - wm * .8, y - h * .55, x - wt, y - h); ctx.lineTo(x + wt, y - h); ctx.quadraticCurveTo(x + wm * .8, y - h * .55, x + wb, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, x + 70 * s, 0, x + 170 * s, 0, [[0, col.lit], [1, col.shade]]); ctx.beginPath(); ctx.moveTo(x + 80 * s, y); ctx.lineTo(x + 80 * s, y - 60 * s); ctx.arc(x + 125 * s, y - 60 * s, 45 * s, Math.PI, 0); ctx.lineTo(x + 170 * s, y); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) { const ph = ((t * .18 + i / 6) % 1), r = (24 + 50 * ph) * s; ctx.fillStyle = rgba('#eef0fa', .4 * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(x + ph * 60 * s, y - h - 20 * s - ph * 160 * s, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
// evaporative cooling tower of a data centre (box + fan + white plume); (x, y) foot, s scale
export function evapTower(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, x - 60 * s, 0, x + 60 * s, 0, [[0, STEEL.base], [1, STEEL.shade]]); ctx.fillRect(x - 60 * s, y - 120 * s, 120 * s, 120 * s);
  ctx.strokeStyle = rgba(STEEL.deep, .5); ctx.lineWidth = 2 * s; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x - 60 * s, y - i * 20 * s); ctx.lineTo(x + 60 * s, y - i * 20 * s); ctx.stroke(); }
  ctx.fillStyle = STEEL.shade; ctx.beginPath(); ctx.ellipse(x, y - 122 * s, 48 * s, 10 * s, 0, 0, 7); ctx.fill();
  const pl = o.plume ?? 1; for (let i = 0; i < 6; i++) { const ph = ((t * .3 + i / 6) % 1), r = (20 + 46 * ph) * s; ctx.fillStyle = rgba('#f2f5fc', .45 * pl * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(x + ph * 30 * s, y - 130 * s - ph * 150 * s, r, 0, 7); ctx.fill(); }
  ctx.restore();
}
// industry under the cap: a chimney pair, a car exhaust, a furnace; (x, y) = ground centre, s scale
export function stacks(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const sm = o.smoke ?? 1, cut = o.cut ?? 1e9;
  // factory
  ctx.fillStyle = ASH.shade; ctx.fillRect(x - 330 * s, y - 90 * s, 200 * s, 90 * s); ctx.beginPath(); for (let i = 0; i < 4; i++) { ctx.moveTo(x - 330 * s + i * 50 * s, y - 90 * s); ctx.lineTo(x - 305 * s + i * 50 * s, y - 120 * s); ctx.lineTo(x - 280 * s + i * 50 * s, y - 90 * s); } ctx.fill();
  for (const dx of [-300, -250]) { ctx.fillStyle = ASH.base; ctx.fillRect(x + (dx - 9) * s, y - 220 * s, 18 * s, 130 * s); K.smoke(ctx, x + dx * s, Math.max(y - 222 * s, cut), s * 1.2, t, sm, dx); }
  // power plant chimney
  ctx.fillStyle = ASH.shade; ctx.beginPath(); ctx.moveTo(x - 40 * s, y); ctx.lineTo(x - 24 * s, y - 240 * s); ctx.lineTo(x + 24 * s, y - 240 * s); ctx.lineTo(x + 40 * s, y); ctx.closePath(); ctx.fill(); K.smoke(ctx, x, Math.max(y - 244 * s, cut), s * 1.5, t, sm, 3);
  // furnace (steel works) with an amber mouth
  ctx.fillStyle = ASH.base; ctx.beginPath(); ctx.roundRect(x + 110 * s, y - 130 * s, 110 * s, 130 * s, 10 * s); ctx.fill(); ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.roundRect(x + 140 * s, y - 60 * s, 50 * s, 40 * s, 6 * s); ctx.fill(); halo(ctx, x + 165 * s, y - 40 * s, 70 * s, .4, AMBER.base, AMBER.core);
  // a car
  ctx.fillStyle = ASH.lit; ctx.beginPath(); ctx.roundRect(x + 260 * s, y - 40 * s, 110 * s, 30 * s, 8 * s); ctx.fill(); ctx.beginPath(); ctx.roundRect(x + 282 * s, y - 62 * s, 62 * s, 26 * s, 8 * s); ctx.fill();
  ctx.fillStyle = '#14183a'; for (const dx of [284, 346]) { ctx.beginPath(); ctx.arc(x + dx * s, y - 10 * s, 12 * s, 0, 7); ctx.fill(); }
  for (let i = 0; i < 4; i++) { const ph = ((t * .5 + i / 4) % 1); ctx.fillStyle = rgba(ASH.lit, .4 * (1 - ph)); ctx.beginPath(); ctx.arc(x + 250 * s - ph * 50 * s, y - 22 * s - ph * 20 * s, (6 + 14 * ph) * s, 0, 7); ctx.fill(); }
  ctx.restore();
}
// the cap: a long lid with screws (u draws it in, loose 0..1 turns the screws out and lifts one end)
export function lid(ctx, x, y, w, u, t, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), lo = clamp(o.loose ?? 0), col = o.col || GOLD;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x + w / 2, y - (1 - e) * 120); ctx.rotate(-.06 * lo * lo);
  ctx.fillStyle = lin(ctx, 0, -18, 0, 18, [[0, col.lit], [1, col.shade]]); ctx.beginPath(); ctx.roundRect(-w / 2, -16, w, 32, 8); ctx.fill();
  halo(ctx, 0, 0, w * .55, .18, col.base, col.core);
  for (let i = 0; i < 6; i++) { const sx = -w / 2 + 40 + i * (w - 80) / 5, up = lo * (14 + 8 * Math.sin(i * 1.7)); ctx.fillStyle = mixHex(col.lit, '#ffffff', .3); ctx.fillRect(sx - 3, -16 - up, 6, up + 6); ctx.beginPath(); ctx.arc(sx, -18 - up, 9, 0, 7); ctx.fill();
    ctx.strokeStyle = col.shade; ctx.lineWidth = 2.5; const q = lo * 9 + i; ctx.beginPath(); ctx.moveTo(sx + Math.cos(q) * 6, -18 - up + Math.sin(q) * 6); ctx.lineTo(sx - Math.cos(q) * 6, -18 - up - Math.sin(q) * 6); ctx.stroke(); }
  ctx.restore();
}
// a grid gate: two small pylons with a barrier between them; open 0..1 lifts the barrier. (x, y) = centre of the ground line
export function gate(ctx, x, y, s, open, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  pylon(ctx, x - 90 * s, y, 150 * s, { col: o.col || STEEL.lit }); pylon(ctx, x + 90 * s, y, 150 * s, { col: o.col || STEEL.lit });
  ctx.save(); ctx.translate(x - 70 * s, y - 50 * s); ctx.rotate(-1.35 * sineIO(open)); ctx.fillStyle = GOLD.lit; ctx.fillRect(0, -6 * s, 150 * s, 12 * s); ctx.fillStyle = '#14183a'; for (let i = 0; i < 4; i++) ctx.fillRect(16 * s + i * 34 * s, -6 * s, 14 * s, 12 * s); ctx.restore();
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(x - 70 * s, y - 50 * s, 9 * s, 0, 7); ctx.fill();
  ctx.restore();
}
// clean-power block that travels with a data centre: a small plate with panels + a turbine + battery
export function cleanBlock(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(GOLD.base, .18); ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - 80 * s, y - 120 * s, 160 * s, 120 * s, 10 * s); ctx.fill(); ctx.stroke();
  solarPanel(ctx, x - 40 * s, y - 8 * s, 50 * s, t); K.turbine(ctx, x + 30 * s, y - 8 * s, 100 * s, t, { col: '#e9e0cf' }); battery(ctx, x + 62 * s, y - 10 * s, .45 * s, .7 + .3 * Math.sin(t));
  ctx.restore();
}

// ======================================================================= icons: people, paper, money
// a paper sheet (rule, contract, decree); (x, y) = centre; o { w, h, title, lines, seal (0..1), sign (0..1 signature drawn), signLine, rot, glow }
export function paper(ctx, x, y, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = o.w ?? 300, h = o.h ?? 390;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + drift(t, .004, x * .01));
  if (o.glow) halo(ctx, 0, 0, w * 1.2, .4 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 10, -h / 2 + 14, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.75, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  let yy = -h / 2 + 52;
  if (o.title) { T(ctx, o.title, 0, yy, { size: o.titleSize ?? w * .085, weight: 700, col: PAPER.ink, align: 'center', spacing: .14 }); yy += 22; ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(-w / 2 + 30, yy, w - 60, 2); yy += 26; }
  const r = prng(o.seed ?? 5), nL = o.lines ?? 6; for (let i = 0; i < nL; i++) { ctx.fillStyle = rgba(PAPER.ink2, .4); ctx.fillRect(-w / 2 + 30, yy + i * (h * .055), (w - 60) * (.55 + .45 * r()), 5); }
  if (o.mark) { const [i0, k] = o.mark; ctx.fillStyle = rgba(GOLD.base, .45 * clamp(k)); ctx.fillRect(-w / 2 + 24, yy + i0 * (h * .055) - 9, (w - 48) * sineIO(k), 20); }
  if (o.signLine !== false) { const sy = h / 2 - 64; ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(-w / 2 + 30, sy, w * .5, 2); const sg = clamp(o.sign ?? 0);
    if (sg > 0) { ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); const n = 30; for (let i = 0; i <= n * sg; i++) { const k = i / n, xx = -w / 2 + 36 + k * w * .44, yy2 = sy - 12 - 9 * Math.sin(k * 19) * (1 - k * .5) - 6 * Math.sin(k * 7); i ? ctx.lineTo(xx, yy2) : ctx.moveTo(xx, yy2); } ctx.stroke(); } }
  if ((o.seal ?? 0) > 0) seal(ctx, w / 2 - 62, h / 2 - 66, 34, o.seal);
  ctx.restore();
}
export function seal(ctx, x, y, r, u) {
  if (u <= 0) return; const e = back(clamp(u)); ctx.save(); ctx.translate(x, y); ctx.scale(e, e);
  ctx.fillStyle = GOLD.base; ctx.beginPath(); for (let i = 0; i < 24; i++) { const q = i * Math.PI / 12, rr = i % 2 ? r : r * 1.12; ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, 0, r * .72, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD.shade; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r * .56, 0, 7); ctx.stroke(); ctx.restore();
}
export function coin(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.ellipse(x, y + r * .18, r, r * (o.flat ?? 1), 0, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, x - r * .3, y - r * .3, r * 1.2, [[0, GOLD.core], [.6, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.ellipse(x, y, r, r * (o.flat ?? 1), 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = Math.max(1, r * .1); ctx.beginPath(); ctx.ellipse(x, y, r * .7, r * .7 * (o.flat ?? 1), 0, 0, 7); ctx.stroke(); ctx.restore();
}
// a coin stack (n coins high) at (x, y) bottom centre
export function coinStack(ctx, x, y, r, n, o = {}) { for (let i = 0; i < Math.floor(n); i++) coin(ctx, x, y - i * r * .32, r, { flat: .32, a: o.a }); const f = n % 1; if (f > 0) coin(ctx, x, y - Math.floor(n) * r * .32 - (1 - f) * 40, r, { flat: .32, a: f * (o.a ?? 1) }); }
// a phone with an SMS bubble (o.msg 0..1)
export function phoneSMS(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const w = 92 * s, h = 170 * s;
  ctx.fillStyle = '#121a44'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 14 * s); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = mixHex('#1b2a66', '#2a3e8a', clamp(o.msg ?? 0)); ctx.beginPath(); ctx.roundRect(x - w / 2 + 7 * s, y - h / 2 + 14 * s, w - 14 * s, h - 28 * s, 8 * s); ctx.fill();
  const m = clamp(o.msg ?? 0); if (m > 0) { const e = expoOut(m); halo(ctx, x, y, 90 * s, .4 * m, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, m); ctx.beginPath(); ctx.roundRect(x - w / 2 + 12 * s, y - 40 * s * e, w - 30 * s, 50 * s, 8 * s); ctx.fill();
    ctx.fillStyle = rgba('#1b2350', .8 * m); for (let i = 0; i < 3; i++) ctx.fillRect(x - w / 2 + 20 * s, y - 30 * s * e + i * 12 * s, (w - 50 * s) * [1, .8, .55][i], 5 * s);
    // a raincloud glyph on the message
  }
  ctx.restore();
}
// a satellite (the machine's eye in orbit: cyan): body + two panels; (x, y) centre, s scale, rot
export function satellite(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -.3);
  ctx.fillStyle = '#2a4aa0'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.roundRect(sx > 0 ? 26 * s : -86 * s, -16 * s, 60 * s, 32 * s, 3); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .6); ctx.lineWidth = 1.2; for (let i = 1; i < 4; i++) { const xx = (sx > 0 ? 26 : -86) * s + i * 15 * s; ctx.beginPath(); ctx.moveTo(xx, -16 * s); ctx.lineTo(xx, 16 * s); ctx.stroke(); } }
  ctx.fillStyle = mixHex(CYAN.deep, '#ffffff', .2); ctx.fillRect(-12 * s, -6 * s, 38 * s, 12 * s); ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.roundRect(-24 * s, -20 * s, 48 * s, 40 * s, 6 * s); ctx.fill();
  ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.arc(0, 22 * s, 7 * s, 0, 7); ctx.fill(); halo(ctx, 0, 0, 60 * s, .35, CYAN.body, CYAN.core);
  ctx.restore();
}
// a scan cone from the satellite down to the ground (cyan, soft): apex (x, y) to a ground ellipse at (gx, gy, rx)
export function scanCone(ctx, x, y, gx, gy, rx, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, x, y, gx, gy, [[0, rgba(CYAN.body, .32 * a)], [1, rgba(CYAN.body, .06 * a)]]);
  ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(gx - rx, gy); ctx.ellipse(gx, gy, rx, rx * .3, 0, Math.PI, 0, true); ctx.lineTo(x + 6, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.body, .6 * a); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(gx, gy, rx, rx * .3, 0, 0, 7); ctx.stroke(); ctx.restore();
}
// industry skyline (factories, towers) whose windows light up (lit 0..1); (x, yb) left of the ground line, w width
export function skyline(ctx, x, yb, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const r = prng(o.seed ?? 21), lit = clamp(o.lit ?? 0); let xx = x, n = 0;
  while (xx < x + w) { const bw = 40 + r() * 70, bh = 80 + r() * 220, kind = r(); ctx.fillStyle = mixHex('#141c48', '#1f2a62', r());
    ctx.fillRect(xx, yb - bh, bw, bh); if (kind < .3) { ctx.fillRect(xx + bw * .6, yb - bh - 60, 12, 60); }
    for (let j = 0; j < Math.floor(bh / 26); j++) for (let i = 0; i < Math.floor(bw / 20); i++) { const on = r() < lit * 1.15 - .05 && r() < .9; if (!on) continue; const fl = .75 + .25 * Math.sin(t * 1.3 + n * 7.1); ctx.fillStyle = rgba(n % 5 ? GOLD.lit : AMBER.lit, .85 * fl); ctx.fillRect(xx + 6 + i * 20, yb - bh + 10 + j * 26, 9, 12); n++; }
    xx += bw + 6; }
  if (lit > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, yb - 320, 0, yb, [[0, rgba(GOLD.base, 0)], [1, rgba(GOLD.base, .16 * lit)]]); ctx.fillRect(x, yb - 320, w, 320); }
  ctx.restore();
}
// green sea turtle (seen from above-behind, crawling up the beach): (x, y) centre, s scale (1 ≈ 220 px long), dir (heading rad, -PI/2 = up)
export function turtle(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ph = t * (o.speed ?? 2.2); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.dir ?? -Math.PI / 2) + Math.PI / 2);
  const sk = (px, py, rx, ry, rot) => { ctx.beginPath(); ctx.ellipse(px, py, rx, ry, rot, 0, 7); ctx.fill(); };
  ctx.fillStyle = rgba('#05081a', .45); sk(6 * s, 10 * s, 92 * s, 112 * s, 0);
  ctx.fillStyle = LEAF.shade; const f1 = Math.sin(ph) * .45, f2 = Math.sin(ph + Math.PI) * .45;
  for (const [sx, fl] of [[-1, f1], [1, f2]]) { ctx.save(); ctx.translate(sx * 62 * s, -40 * s); ctx.rotate(sx * (.9 + fl)); sk(sx * 46 * s, 0, 58 * s, 18 * s, 0); ctx.restore(); ctx.save(); ctx.translate(sx * 52 * s, 62 * s); ctx.rotate(sx * (.5 - fl * .6)); sk(sx * 22 * s, 12 * s, 30 * s, 14 * s, .3 * sx); ctx.restore(); }
  ctx.fillStyle = LEAF.base; sk(0, -112 * s, 26 * s, 32 * s, 0);
  ctx.fillStyle = lin(ctx, -80 * s, -90 * s, 80 * s, 90 * s, [[0, LEAF.lit], [.55, LEAF.base], [1, LEAF.shade]]); sk(0, 0, 80 * s, 100 * s, 0);
  ctx.strokeStyle = rgba(LEAF.deep, .55); ctx.lineWidth = 2.5 * s; ctx.beginPath(); for (const [x0, y0, x1, y1] of [[0, -98, 0, 98], [-28, -88, -28, 88], [28, -88, 28, 88], [-78, -20, 78, -20], [-70, 36, 70, 36]]) { ctx.moveTo(x0 * s, y0 * s); ctx.lineTo(x1 * s, y1 * s); } ctx.save(); ctx.clip(new Path2D(`M ${-80 * s} 0 a ${80 * s} ${100 * s} 0 1 0 ${160 * s} 0 a ${80 * s} ${100 * s} 0 1 0 ${-160 * s} 0`)); ctx.stroke(); ctx.restore();
  ctx.fillStyle = rgba('#fff6d8', .25); sk(-24 * s, -36 * s, 26 * s, 40 * s, -.3);
  ctx.restore();
}
// a buffalo / cow silhouette walking (x, y) = feet, s scale (1 ≈ 120 px long), dir 1 right / -1 left
export function cow(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale((o.dir ?? 1) * s, s); const ph = t * 5 + (o.ph ?? 0), wk = o.walk ?? 1;
  ctx.fillStyle = o.col || '#2a2f52';
  for (const [lx, p] of [[-38, 0], [-26, Math.PI], [30, Math.PI], [42, 0]]) { ctx.save(); ctx.translate(lx, -34); ctx.rotate(.3 * Math.sin(ph + p) * wk); ctx.fillRect(-5, 0, 10, 36); ctx.restore(); }
  ctx.beginPath(); ctx.ellipse(0, -52, 58, 24, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(58, -62, 18, 13, .4, 0, 7); ctx.fill();
  ctx.strokeStyle = o.col || '#2a2f52'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(52, -72); ctx.quadraticCurveTo(48, -88, 36, -84); ctx.moveTo(62, -74); ctx.quadraticCurveTo(70, -90, 80, -84); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-56, -56); ctx.quadraticCurveTo(-72, -40 + 4 * Math.sin(ph), -66, -24); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
// a well with a pump house (side view): (x, y) ground centre, s scale; o { run 0..1 (water flows), solar 0..1 }
export function pumpHouse(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#2b2a52'; ctx.fillRect(x - 60 * s, y - 80 * s, 120 * s, 80 * s); ctx.fillStyle = '#211f45'; ctx.beginPath(); ctx.moveTo(x - 72 * s, y - 80 * s); ctx.lineTo(x, y - 118 * s); ctx.lineTo(x + 72 * s, y - 80 * s); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#14183a'; ctx.fillRect(x - 14 * s, y - 48 * s, 28 * s, 48 * s);
  ctx.fillStyle = STEEL.shade; ctx.fillRect(x + 60 * s, y - 34 * s, 70 * s, 12 * s);
  const run = clamp(o.run ?? 0); if (run > 0) { ctx.fillStyle = lin(ctx, x + 130 * s, y - 30 * s, x + 150 * s, y, [[0, rgba(SEA.lit, .9 * run)], [1, rgba(SEA.base, .7 * run)]]); ctx.beginPath(); ctx.moveTo(x + 128 * s, y - 32 * s); ctx.quadraticCurveTo(x + 150 * s, y - 28 * s, x + 152 * s + 2 * Math.sin(t * 9), y); ctx.lineTo(x + 140 * s, y); ctx.quadraticCurveTo(x + 136 * s, y - 20 * s, x + 128 * s, y - 22 * s); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) { const ph = ((t * 1.4 + i / 5) % 1); ctx.fillStyle = rgba(SEA.core, .7 * (1 - ph) * run); ctx.beginPath(); ctx.arc(x + 146 * s + ph * 30 * s, y - 2 * s, 3 * s, 0, 7); ctx.fill(); } }
  ctx.restore();
}
// a lantern held by a person (x, y feet), h person height; the lantern glows amber
export function lanternPerson(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  person(ctx, x, y, h, { pose: 'stand', dir: o.dir ?? 1, look: .1 + .05 * Math.sin(t * .6 + x), light: 1, long: o.long });
  const lx = x + (o.dir ?? 1) * h * .26, ly = y - h * .42 + Math.sin(t * 1.7 + x) * 2; halo(ctx, lx, ly, h * 1.1, .55, AMBER.base, AMBER.core);
  ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.roundRect(lx - h * .05, ly - h * .07, h * .1, h * .12, h * .02); ctx.fill(); ctx.restore();
}
// a fishing net with an escape hatch (TED): (x, y) mouth centre, w width; hatch 0..1 opens the hatch
export function netTED(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .42, L = w; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba('#cfd8ff', .5); ctx.lineWidth = 1.6;
  const wob = (k) => Math.sin(t * 1.4 + k * 6) * 6 * k;
  for (let i = 0; i <= 10; i++) { const k = i / 10, xx = x + k * L, hh = h * (1 - k * .7); ctx.beginPath(); ctx.moveTo(xx, y - hh / 2 + wob(k)); ctx.lineTo(xx, y + hh / 2 + wob(k)); ctx.stroke(); }
  for (let j = 0; j <= 6; j++) { const v = j / 6 - .5; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const k = i / 20, xx = x + k * L, yy = y + v * h * (1 - k * .7) + wob(k); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  const hx = x + L * .62, hy = y - h * (1 - .62 * .7) / 2 + wob(.62), op = clamp(o.hatch ?? 0);
  ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx - 40, hy); ctx.lineTo(hx + 40 - 30 * op, hy - 60 * op); ctx.stroke(); ctx.beginPath(); ctx.arc(hx - 40, hy, 5, 0, 7); ctx.fillStyle = GOLD.lit; ctx.fill();
  ctx.restore(); return [hx, hy];
}
// a tiny chat bubble (one question)
export function chatBubble(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = back(clamp(u)); ctx.save(); ctx.translate(x, y); ctx.scale(e * s, e * s); ctx.fillStyle = o.col || P.cream; ctx.beginPath(); ctx.roundRect(-34, -26, 68, 44, 14); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, 16); ctx.lineTo(-24, 32); ctx.lineTo(2, 16); ctx.fill();
  ctx.fillStyle = '#1b2350'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-14 + i * 14, -4, 4, 0, 7); ctx.fill(); } ctx.restore();
}
// the subscribe ring: a gold ring of light with THE GOOD TAKEOFF + SUBSCRIBE pill; click 0..1 (press + pulse)
export function subscribeRing(ctx, cx, cy, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const click = clamp(o.click ?? 0), pulse = clamp(o.pulse ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const [lw, al] of [[r * .1, .1], [r * .035, .3], [r * .012, .95]]) { ctx.strokeStyle = rgba(GOLD.lit, al); ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(.9999, sineIO(u))); ctx.stroke(); }   // (napi: an exact 2π arc from -π/2 draws nothing)
  if (pulse > 0) { const pr = r * (1 + .35 * pulse); ctx.strokeStyle = rgba(GOLD.lit, .5 * (1 - pulse)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, pr, 0, 7); ctx.stroke(); }
  ctx.restore();
  caps(ctx, 'THE GOOD TAKEOFF', cx, cy - 12, span(u, .3, 1), { size: r * .12, col: GOLD.lit, align: 'center', spacing: .26 });
  const pk = span(u, .5, 1); if (pk > 0) { const pw = r * 1.05, ph = r * .26, sc = 1 - .06 * Math.sin(Math.PI * click); ctx.save(); ctx.translate(cx, cy + r * .28); ctx.scale(sc, sc); ctx.globalAlpha *= pk;
    ctx.fillStyle = click > .5 ? GOLD.lit : rgba(GOLD.base, .2); ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill(); ctx.stroke();
    T(ctx, click > .5 ? 'SUBSCRIBED' : 'SUBSCRIBE', 0, ph * .2, { size: ph * .42, weight: 700, col: click > .5 ? '#1b1a33' : GOLD.lit, align: 'center', spacing: .2 }); ctx.restore(); }
  ctx.restore();
}

// ======================================================================= worlds (top-down forest, fields, cross-section, rooms)
// THE AMAZON from above: canopy of round crowns (leaf palette), a river on a diagonal, mist. o { clear (0..1 clearings spread), regrow (0..1
// the clearings green over), scan [x, y, r] (satellite scan circle), dawn (light), riverA, seed }. The canopy is drawn from a cached list.
const CANOPY = new Map();
function crowns(seed) { if (CANOPY.has(seed)) return CANOPY.get(seed); const r = prng(seed), L = []; for (let i = 0; i < 2300; i++) L.push([r() * 2400 - 240, r() * 1400 - 160, 16 + r() * 26, r(), r()]); L.sort((p, q) => p[1] - q[1]); CANOPY.set(seed, L); return L; }
export const RIVER_AM = (x) => 1040 - x * .52 + 40 * Math.sin(x * .006 + .8);   // the river's centre line (top-down), diagonal ↗
export const CLEARINGS = [[420, 380, 110, .1], [760, 250, 80, .25], [1220, 760, 120, .05], [1500, 300, 95, .35], [980, 520, 70, .5], [300, 740, 90, .6], [1700, 620, 100, .45], [600, 900, 70, .7], [1320, 520, 60, .8]];
export function forestTop(ctx, t, o = {}) {
  const L = crowns(o.seed ?? 11), clr = clamp(o.clear ?? 0), rg = clamp(o.regrow ?? 0);
  ctx.fillStyle = '#163222'; ctx.fillRect(-W, -H, W * 3, H * 3);
  // clearings: ash ground patches (pale), growing with clr; when regrow the crowns come back inside them
  const holes = CLEARINGS.map(([cx, cy, r, d]) => { const k = clamp((clr - d * .8) / .35); return [cx, cy, r * sineIO(k) * (1 + .35 * clr)]; });
  for (const [cx, cy, r] of holes) if (r > 2) { ctx.fillStyle = rgba(mixHex(DRY.lit, '#b9a684', .4), .9 * (1 - rg)); ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.25, r, .3, 0, 7); ctx.fill(); }
  for (const [x, y, r, k, k2] of L) {
    if (Math.abs(y - RIVER_AM(x)) < 46 + r * .6) continue;
    let hidden = 0; for (const [cx, cy, hr] of holes) { if (hr <= 2) continue; const d = Math.hypot((x - cx) / 1.25, y - cy); if (d < hr) { hidden = 1 - rg * clamp((k2 + .2)); break; } }
    if (hidden >= 1) continue; const rr = r * (hidden > 0 ? (1 - hidden) * .9 : 1);
    ctx.fillStyle = k < .33 ? LEAF.shade : k < .7 ? mixHex(LEAF.shade, LEAF.base, .55) : LEAF.base; ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(LEAF.lit, .3 + .2 * k2); ctx.beginPath(); ctx.arc(x - rr * .28, y - rr * .3, rr * .5, 0, 7); ctx.fill();
  }
  // river
  ctx.save(); ctx.strokeStyle = lin(ctx, 0, 1100, 1900, 0, [[0, '#4f86c8'], [1, '#c9d9e8']]); ctx.lineWidth = 64; ctx.lineCap = 'round'; ctx.beginPath(); for (let x = -200; x <= 2200; x += 40) { const y = RIVER_AM(x); x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba('#fff1cc', .25); ctx.lineWidth = 14; ctx.setLineDash([60, 90]); ctx.lineDashOffset = -t * 30; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  // dawn light + mist
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1500, 120, 1300, [[0, rgba('#f2c35a', .22 * (o.dawn ?? 1))], [1, rgba('#f2c35a', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore();
  const r = prng(4); for (let i = 0; i < 7; i++) { const mx = ((r() * 2400 + t * 14 * (1 + r())) % 2600) - 300, my = 200 + r() * 700; ctx.fillStyle = rgba('#e6ecf4', .07 + .05 * r()); ctx.beginPath(); ctx.ellipse(mx, my, 260 + r() * 200, 50 + r() * 30, -.4, 0, 7); ctx.fill(); }
  if (o.scan) { const [sx, sy, sr] = o.scan; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.stroke(); ctx.fillStyle = rgba(CYAN.body, .08); ctx.fill(); ctx.restore(); }
  return holes;
}
// AQUIFER cross-section (Punjab): fields on top, soil layers, the water table (a band), wells (pipes) going down. o { level 0..1 (table height:
//   1 high, 0 low), pump 0..1 (pumping arrows up), recharge 0..1 (arrows down), lidA (0..1 a lid of light over the water layer), crit 0..1 }
export function aquifer(ctx, t, o = {}) {
  const gy = 430, lvl = o.level ?? .8, wt = lerp(860, 600, lvl);
  ctx.fillStyle = lin(ctx, 0, 0, 0, gy, o.sky || [[0, '#0c1446'], [1, '#2a2f6a']]); ctx.fillRect(-W, -H, W * 3, gy + H);
  // fields: rice paddies strip with small plants
  ctx.fillStyle = '#29466a'; ctx.fillRect(-W, gy - 30, W * 3, 30); const r = prng(8); ctx.strokeStyle = LEAF.base; ctx.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = -100 + i * 24, h = 14 + r() * 12; ctx.beginPath(); ctx.moveTo(x, gy - 28); ctx.quadraticCurveTo(x + 3, gy - 28 - h * .6, x + 8 * Math.sin(t * .8 + i), gy - 28 - h); ctx.stroke(); }
  // soil layers
  const layers = [[gy, '#4a3a33'], [gy + 90, '#3d312e'], [gy + 200, '#33292b'], [gy + 330, '#2a2228']];
  for (const [y, c] of layers) { ctx.fillStyle = c; ctx.fillRect(-W, y, W * 3, H * 2); }
  // water layer (aquifer): from the water table down
  ctx.fillStyle = lin(ctx, 0, wt, 0, 1080, [[0, rgba(SEA.base, .75)], [1, rgba(SEA.deep, .9)]]); ctx.beginPath(); ctx.moveTo(-W, wt); for (let x = -200; x <= 2200; x += 40) ctx.lineTo(x, wt + 6 * Math.sin(x * .01 + t * .6)); ctx.lineTo(2200, 1300); ctx.lineTo(-200, 1300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(SEA.core, .7); ctx.lineWidth = 3; ctx.beginPath(); for (let x = -200; x <= 2200; x += 40) { const y = wt + 6 * Math.sin(x * .01 + t * .6); x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
  if (o.crit) { const cy = lerp(860, 600, .35); ctx.save(); ctx.setLineDash([12, 10]); ctx.strokeStyle = rgba(GOLD.lit, .8 * o.crit); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-100, cy); ctx.lineTo(2100, cy); ctx.stroke(); ctx.restore(); caps(ctx, o.critLabel || 'CRITICAL DEPTH', o.critX ?? 1460, cy - 14, o.crit, { size: 18, col: GOLD.lit, spacing: .16 }); }
  // wells
  const wells = o.wells || [360, 760, 1160, 1560];
  wells.forEach((x, i) => { ctx.fillStyle = rgba(STEEL.lit, .8); ctx.fillRect(x - 4, gy - 30, 8, 1080 - gy); ctx.fillStyle = '#2b2a52'; ctx.fillRect(x - 26, gy - 70, 52, 40);
    const pu = clamp(o.pump ?? 0); if (pu > 0) for (let k = 0; k < 4; k++) { const ph = ((t * (.9 + pu) + k / 4 + i * .17) % 1), yy = lerp(wt + 40, gy - 30, ph); ctx.fillStyle = rgba(SEA.core, .8 * pu); ctx.beginPath(); ctx.moveTo(x - 10, yy + 8); ctx.lineTo(x, yy - 6); ctx.lineTo(x + 10, yy + 8); ctx.closePath(); ctx.fill(); } });
  const rc = clamp(o.recharge ?? 0); if (rc > 0) for (const x of o.rwells || [560, 960, 1360]) { ctx.fillStyle = rgba(GOLD.lit, .8 * rc); ctx.fillRect(x - 3, gy - 30, 6, (wt - gy + 60) * sineIO(rc)); for (let k = 0; k < 4; k++) { const ph = ((t * .8 + k / 4) % 1), yy = lerp(gy - 10, wt + 20, ph); ctx.fillStyle = rgba(GOLD.core, .85 * rc); ctx.beginPath(); ctx.moveTo(x - 10, yy - 8); ctx.lineTo(x, yy + 6); ctx.lineTo(x + 10, yy - 8); ctx.closePath(); ctx.fill(); } }
  const la = clamp(o.lidA ?? 0); if (la > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, wt - 30, 0, wt + 10, [[0, rgba(GOLD.lit, 0)], [1, rgba(GOLD.lit, .4 * la)]]); ctx.fillRect(-W, wt - 30, W * 3, 40); ctx.strokeStyle = rgba(GOLD.core, .9 * la); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lerp(960, -100, sineIO(la)), wt - 10); ctx.lineTo(lerp(960, 2020, sineIO(la)), wt - 10); ctx.stroke(); ctx.restore(); }
  return { gy, wt };
}
// a meeting room from above: a long table with people (heads + shoulders) round it; nobody is a villain (all the same cream-grey)
export function meetingRoom(ctx, t, o = {}) {
  const cx = o.x ?? 960, cy = o.y ?? 470, w = o.w ?? 1000, h = o.h ?? 240;
  ctx.fillStyle = '#121a46'; ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = rad(ctx, cx, cy, 800, [[0, rgba('#2a3a80', .6)], [1, rgba('#2a3a80', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  halo(ctx, cx, cy, 500, .25, GOLD.base, GOLD.core);
  ctx.fillStyle = '#3a2f5e'; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .25); ctx.lineWidth = 3; ctx.stroke();
  const r = prng(o.seed ?? 6); for (let i = 0; i < 14; i++) { const sx = (i % 7) - 3, side = i < 7 ? -1 : 1, x = cx + sx * (w / 7.6), y = cy + side * (h / 2 + 34);
    ctx.fillStyle = '#5a6290'; ctx.beginPath(); ctx.ellipse(x, y + side * 6, 34, 20, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixHex('#c8b9a0', '#8d8aa0', r()); ctx.beginPath(); ctx.arc(x + Math.sin(t * .5 + i) * 2, y - side * 2, 15, 0, 7); ctx.fill();
    ctx.fillStyle = PAPER.lit; ctx.fillRect(x - 14, cy + side * (h / 2 - 40) - 12, 28, 36); }
}
// a speedometer: needle at v (0..1) held back by a gold limit notch at lim; o { label }
export function speedo(ctx, cx, cy, r, v, u, t, o = {}) {
  if (u <= 0) return; const e = clamp(u), ang = (p) => Math.PI * .8 + p * Math.PI * 1.4; ctx.save(); ctx.globalAlpha *= clamp(e * 2);
  ctx.fillStyle = rgba(NIGHT.a, .9); ctx.beginPath(); ctx.arc(cx, cy, r * 1.08, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.stroke();
  for (let i = 0; i <= 14; i++) { const q = ang(i / 14); ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = i % 2 ? 2 : 4; ctx.beginPath(); ctx.moveTo(cx + Math.cos(q) * r * .82, cy + Math.sin(q) * r * .82); ctx.lineTo(cx + Math.cos(q) * r * .95, cy + Math.sin(q) * r * .95); ctx.stroke(); }
  if (o.lim != null) { const q = ang(o.lim); ctx.fillStyle = GOLD.lit; ctx.save(); ctx.translate(cx + Math.cos(q) * r * .86, cy + Math.sin(q) * r * .86); ctx.rotate(q); ctx.fillRect(-14, -8, 28, 16); ctx.restore(); }
  const q = ang(clamp(v) + .006 * Math.sin(t * 9)); ctx.strokeStyle = P.cream; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(q) * r * .78, cy + Math.sin(q) * r * .78); ctx.stroke();
  ctx.fillStyle = P.cream; ctx.beginPath(); ctx.arc(cx, cy, 12, 0, 7); ctx.fill(); ctx.restore();
  if (o.label) caps(ctx, o.label, cx, cy + r * .55, e, { size: 22, col: INK.sub, align: 'center', spacing: .18 });
}
// a jigsaw piece (side 'L' has a knob on the right, 'R' a socket on the left); (x, y) centre, s size
export function puzzle(ctx, x, y, s, side, col, label, u = 1) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); const p = new Path2D(), h = s, w = s * 1.2;
  if (side === 'L') { p.moveTo(x - w / 2, y - h / 2); p.lineTo(x + w / 2, y - h / 2); p.lineTo(x + w / 2, y - h * .14); p.arc(x + w / 2 + h * .12, y, h * .16, Math.PI * 1.25, Math.PI * .75); p.lineTo(x + w / 2, y + h / 2); p.lineTo(x - w / 2, y + h / 2); p.closePath(); }
  else { p.moveTo(x - w / 2, y - h / 2); p.lineTo(x + w / 2, y - h / 2); p.lineTo(x + w / 2, y + h / 2); p.lineTo(x - w / 2, y + h / 2); p.lineTo(x - w / 2, y + h * .14); p.arc(x - w / 2 + h * .12, y, h * .16, Math.PI * .75, Math.PI * 1.25, true); p.closePath(); }
  ctx.fillStyle = lin(ctx, x - w / 2, y - h / 2, x + w / 2, y + h / 2, [[0, col.lit], [1, col.shade ?? col.base]]); ctx.fill(p); ctx.strokeStyle = rgba(P.cream, .4); ctx.lineWidth = 2; ctx.stroke(p);
  if (label) caps(ctx, label, x + (side === 'L' ? -h * .05 : h * .08), y + 8, 1, { size: s * .13, col: '#14183a', align: 'center', spacing: .14 });
  ctx.restore();
}
// a fuel nozzle (the pump handle) pointing down-left; (x, y) tip
export function nozzle(ctx, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = ASH.base;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, -40); ctx.lineTo(82, -26); ctx.lineTo(14, 12); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.roundRect(66, -70, 70, 60, 14); ctx.fill();
  ctx.strokeStyle = ASH.lit; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(76, -16); ctx.quadraticCurveTo(100, 10, 128, -10); ctx.stroke();
  ctx.strokeStyle = ASH.shade; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(130, -40); ctx.bezierCurveTo(200, -40, 210, 60, 280, 80); ctx.stroke(); ctx.restore();
}
// one dollar as 100 cents (10 × 10 dots): the first `lit` dots gold, the rest steel; (x, y) top left, cell size c
export function dollar100(ctx, x, y, c, lit, u, t) {
  if (u <= 0) return; for (let i = 0; i < 100; i++) { const k = clamp(u * 12 - (i % 10 + Math.floor(i / 10)) * .5); if (k <= 0) continue; const on = i < lit, cx = x + (i % 10) * c + c / 2, cy = y + Math.floor(i / 10) * c + c / 2;
    ctx.fillStyle = on ? GOLD.lit : rgba(STEEL.base, .4); ctx.beginPath(); ctx.arc(cx, cy, c * .36 * expoOut(k), 0, 7); ctx.fill(); if (on) halo(ctx, cx, cy, c, .35 * k, GOLD.base, GOLD.core); }
}
// the town meeting hall: rows of seated people seen from behind, a lectern + a screen at the front. o { you 0..1 (you stand up, amber) }
export function townHall(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#141a46'], [1, '#0a0f2e']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = '#1d2560'; ctx.fillRect(560, 150, 800, 330); ctx.strokeStyle = rgba(P.cream, .2); ctx.lineWidth = 3; ctx.strokeRect(560, 150, 800, 330);
  halo(ctx, 960, 300, 600, .25, '#6f86d8', '#cfe0f4');
  ctx.fillStyle = '#2a2550'; ctx.beginPath(); ctx.roundRect(880, 470, 160, 120, 8); ctx.fill();
  const r = prng(17); for (let row = 0; row < 4; row++) { const y = 680 + row * 90, n = 9 + row, sc = .8 + row * .16; for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * 150 * sc + (r() - .5) * 20;
    if (o.youAt && row === o.youAt[0] && i === o.youAt[1]) continue;
    ctx.fillStyle = '#2a3366'; ctx.beginPath(); ctx.ellipse(x, y + 40 * sc, 52 * sc, 50 * sc, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = mixHex('#3a4378', '#5a6290', r()); ctx.beginPath(); ctx.arc(x, y - 22 * sc, 24 * sc, 0, 7); ctx.fill(); } }
}

// ======================================================================= helpers for shots
// chain(t, v0, keys): an object of numbers moved by eased keys [[t0, dur, {k: v}, ease]] applied in order (camera moves, layouts)
export function chain(t, v0, keys) { const v = { ...v0 }; for (const [t0, d, v1, ease] of keys) { const k = (ease || quartIO)(span(t, t0, t0 + d)); if (k <= 0) continue; for (const key in v1) v[key] = lerp(v[key] ?? 0, v1[key], k); } return v; }
// globePt(cx, cy, R, t, o, lat, lon): screen point of a place on the globe drawn by K.earth with the same options → [x, y, nz] (nz > 0 visible)
export function globePt(cx, cy, R, t, o, lat, lon) {
  const tilt = o.tilt ?? .32, lon0 = (o.lon ?? -78) + (o.spin ?? 1.2) * t, f = lat * Math.PI / 180, l = (lon - lon0) * Math.PI / 180;
  const xw = Math.cos(f) * Math.sin(l), yw = Math.sin(f), zw = Math.cos(f) * Math.cos(l), ct = Math.cos(tilt), st = Math.sin(tilt);
  const ny = yw * ct - zw * st, nz = yw * st + zw * ct; return [cx + xw * R, cy - ny * R, nz];
}
// a card that flips (scaleX through 0): back (night blue, gold frame, a small Earth glyph) → front (fn draws the face in local coords,
// origin = card centre). (x, y) centre, w, h; flip 0..1; o { u (rise in), tick 0..1 }
export function flipCard(ctx, t, x, y, w, h, flip, face, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u), k = clamp(flip), sx = Math.cos(Math.PI * k), front = k > .5;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 140 + Math.sin(t * .9 + x) * 3); ctx.rotate((o.rot ?? 0) * (1 - k)); ctx.scale(Math.max(.002, Math.abs(sx)) * (.96 + .04 * e), .96 + .04 * e);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 12, -h / 2 + 16, w, h, 18); ctx.fill();
  if (!front) {
    ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#1d2a6e'], [1, '#111a4c']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
    ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 12); ctx.stroke();
    ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, h * .2, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 0, h * .09, h * .2, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-h * .2, 0); ctx.lineTo(h * .2, 0); ctx.stroke();
    caps(ctx, 'A FACT', 0, h * .34, 1, { size: 20, col: rgba(GOLD.lit, .8), align: 'center', spacing: .3 });
  } else {
    ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#141f5a'], [1, '#0d1442']]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .22); ctx.lineWidth = 2; ctx.stroke();
    if (face) face(ctx, w, h);
  }
  ctx.restore();
  if ((o.tick ?? 0) > 0) { tick(ctx, x + 40, y - h / 2 - 44, 50, o.tick); caps(ctx, 'TRUE', x - 10, y - h / 2 - 34, o.tick, { size: 24, col: GOLD.lit, align: 'right', spacing: .26 }); }
}
export const CY = { core: CYAN.core, lit: CYAN.core, base: CYAN.body, shade: CYAN.deep };   // cyan as a bar palette
// a crowd facing one way (face 1 = right), with signs: 'heal' (a green Earth with a leaf), 'eat' (a grey Earth with a bite), 'no' (crossed
// building), 'yes' (building + tick); lift 0..1 = the middle person lifts both arms (holds up a card)
function campSign(ctx, x, y, s, kind, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#c9b98c'; ctx.fillRect(x - 1.5 * s, y, 3 * s, 34 * s);
  ctx.fillStyle = '#f1ead2'; ctx.beginPath(); ctx.roundRect(x - 18 * s, y - 24 * s, 36 * s, 26 * s, 3 * s); ctx.fill();
  const cx = x, cy = y - 11 * s, r = 8.5 * s;
  if (kind === 'heal') { ctx.fillStyle = '#3f74c8'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.fillStyle = LEAF.base; ctx.beginPath(); ctx.ellipse(cx - 2 * s, cy - 1 * s, 5 * s, 6 * s, .5, 0, 7); ctx.fill(); ctx.fillStyle = LEAF.lit; ctx.beginPath(); ctx.ellipse(cx + 9 * s, cy - 8 * s, 4 * s, 2 * s, -.6, 0, 7); ctx.fill(); }
  else if (kind === 'eat') { ctx.fillStyle = '#8d8a83'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.fillStyle = '#f1ead2'; ctx.beginPath(); ctx.arc(cx + 8 * s, cy - 4 * s, 5.5 * s, 0, 7); ctx.fill(); }
  else K.signCard(ctx, x, y, s, kind, 1);
  ctx.restore();
}
export function crowdFace(ctx, x, y, t, o = {}) {
  const n = o.n ?? 9, h = o.h ?? 64, gap = o.gap ?? h * .6, r = prng(o.seed ?? 7), u = o.u ?? 1; if (u <= 0) return;
  const face = o.face ?? 1, mid = Math.floor(n / 2), lift = clamp(o.lift ?? 0);
  for (let i = 0; i < n; i++) {
    const hh = h * (.86 + r() * .22), xx = x + (i - (n - 1) / 2) * gap + (r() - .5) * gap * .4, sg = r() < .55, k = clamp(u * 1.6 - i / n * .6); if (k <= 0) continue;
    const lifts = lift > 0 && i === mid;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - expoOut(k)) * 20);
    person(ctx, xx, y, hh, { pose: lifts ? 'lift' : sg && o.signs ? 'reach' : 'stand', dir: face, look: .2 + .05 * Math.sin(t * .7 + i), light: 1, long: i % 3 === 0, armR: lifts ? [lerp(.2, 2.92, lift), lerp(.1, 3.08, lift)] : sg && o.signs ? [2.7, 2.9] : undefined, armL: lifts ? [lerp(-.2, -2.92, lift), lerp(-.1, -3.08, lift)] : undefined });
    if (sg && o.signs && !lifts) campSign(ctx, xx + face * hh * .12, y - hh * 1.32 + Math.sin(t * 1.6 + i) * 2, hh / 70, o.signs, k);
    ctx.restore();
  }
}
// a soft night backing behind a label in a busy picture (centre x, centre y, w, h)
export function backing(ctx, x, y, w, h, u) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u) * .55; ctx.fillStyle = rad(ctx, x, y, w * .62, [[0, rgba('#070b26', .85)], [.7, rgba('#070b26', .55)], [1, rgba('#070b26', 0)]]); ctx.beginPath(); ctx.ellipse(x, y, w * .62, h * .9, 0, 0, 7); ctx.fill(); ctx.restore(); }
