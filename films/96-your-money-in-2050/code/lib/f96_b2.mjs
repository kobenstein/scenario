// Film 96 · B2 helpers (c05-c07). Built on lib/f96_kit.mjs; nothing here is shared with other builders.
// glowLine / cutPts / qbez (same maths as c01, re-implemented: never import private parts of another chunk) · govBuilding + its shadow ·
// testBox (the four tests) · coin (one coin, a split wedge) · village (Kenya from above) · qMark (the breathing ? of a mid-roll) · arrowHead.
import * as K from './f96_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, expoOut, sineIO, halo, T, caps, GOLD, BLUE, PAPER, prng } = K;

export function glowLine(ctx, pts, col, w, a = 1) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const qbez = (a, c, b, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const f = i / n, g = 1 - f; o.push([g * g * a[0] + 2 * g * f * c[0] + f * f * b[0], g * g * a[1] + 2 * g * f * c[1] + f * f * b[1]]); } return o; };
export const ptAt = (pts, u) => cutPts(pts, Math.max(.0001, u)).at(-1);

// the government building: a columned hall with a pediment (indigo silhouette, cold rim light). Returns the door rect.
export function govBuilding(ctx, t, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x + w / 2, y - h * .5, w * 1.1, .12, BLUE.lit, BLUE.core);
  const ped = h * .26, body = h - ped, steps = h * .07;
  ctx.fillStyle = K.lin(ctx, x, y - h, x + w, y, [[0, '#26326e'], [1, '#121a44']]);
  ctx.beginPath(); ctx.moveTo(x - w * .04, y - body); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w * 1.04, y - body); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - w * .02, y - body, w * 1.04, h * .05);
  ctx.fillStyle = '#18214f'; ctx.fillRect(x - w * .06, y - steps, w * 1.12, steps);
  const n = 6, cw = w / (n * 2 - 1);
  for (let i = 0; i < n; i++) { const cx = x + i * cw * 2; ctx.fillStyle = K.lin(ctx, cx, 0, cx + cw, 0, [[0, '#2c3a80'], [1, '#161e4c']]); ctx.fillRect(cx, y - body + h * .05, cw, body - h * .05 - steps); }
  ctx.fillStyle = '#0c1234'; ctx.fillRect(x + cw, y - body + h * .05, w - cw * 2, body - h * .05 - steps); for (let i = 1; i < n - 1; i++) { const cx = x + i * cw * 2; ctx.fillStyle = K.lin(ctx, cx, 0, cx + cw, 0, [[0, '#2c3a80'], [1, '#161e4c']]); ctx.fillRect(cx, y - body + h * .05, cw, body - h * .05 - steps); }
  ctx.strokeStyle = rgba(BLUE.lit, .45); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - w * .04, y - body); ctx.lineTo(x + w / 2, y - h); ctx.lineTo(x + w * 1.04, y - body); ctx.stroke();
  // the door between the middle columns
  const dw = cw * 1.1, dh = body * .55, dx = x + w / 2 - dw / 2, dy = y - steps - dh, op = clamp(o.door ?? 0);
  ctx.fillStyle = '#080c26'; ctx.fillRect(dx, dy, dw, dh);
  if (op > 0) { ctx.fillStyle = rgba(GOLD.lit, .85 * op); ctx.fillRect(dx + 3, dy + 3, dw - 6, dh - 3); halo(ctx, dx + dw / 2, dy + dh / 2, dh * 1.5, .45 * op, GOLD.base, GOLD.core); }
  if (o.sign) caps(ctx, o.sign, x + w / 2, y - body - ped * .3, o.signU ?? 1, { size: 18, align: 'center', col: BLUE.lit });
  ctx.restore();
  return [dx, dy, dw, dh];
}
// the building's shadow falling across a rect (pediment silhouette, sliding in from the left), u 0..1 coverage, a strength
export function govShadow(ctx, rect, u, a = .5) {
  if (u <= 0 || a <= 0) return; const [rx, ry, rw, rh] = rect, e = expoOut(u);
  ctx.save(); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 8); ctx.clip();
  const w = rw * .9, x = lerp(rx - w * 1.1, rx + rw * .05, e), top = ry + rh * .08, base = ry + rh * 1.2, ped = (base - top) * .22;
  ctx.fillStyle = rgba('#070a22', a);
  ctx.beginPath(); ctx.moveTo(x - 30, base); ctx.lineTo(x, top + ped); ctx.lineTo(x + w / 2 + 40, top); ctx.lineTo(x + w + 80, top + ped); ctx.lineTo(x + w + 50, base); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#070a22', a * .5); for (let i = 0; i < 6; i++) { const cx = x + 20 + i * w / 5.6; ctx.fillRect(cx, top + ped + 10, w / 22, base - top); }
  ctx.restore();
}
// one test box: a square with a check, a caps label; lit 0..1 (gold), glow 0..1 (halo)
export function testBox(ctx, t, x, y, n, label, u, lit, glow = 0) {
  if (u <= 0) return; const e = expoOut(u), s = 58;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate((1 - e) * -40, 0);
  if (glow > 0) halo(ctx, x + s / 2, y, s * 2.4, .45 * glow, GOLD.base, GOLD.core);
  ctx.fillStyle = mixHex('#141d4c', GOLD.base, lit * .85); ctx.beginPath(); ctx.roundRect(x, y - s / 2, s, s, 10); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(BLUE.lit, GOLD.lit, lit), .8); ctx.lineWidth = 2.5; ctx.stroke();
  if (lit > 0) K.uiCheck(ctx, x + s / 2, y, s * .55, '#1b2a66', lit);
  else T(ctx, String(n), x + s / 2, y + 10, { size: 26, weight: 600, align: 'center', col: BLUE.lit });
  caps(ctx, label, x + s + 26, y + 8, Math.max(.001, lerp(.0, 1, clamp(lit * 3))) * 1, { size: 22, col: mixHex(P.cream, GOLD.lit, lit) });
  ctx.restore();
}
// one coin (flat, gold, a symbol); split 0..1 = a wedge (frac of the disc) turns rose and slides out along ang
export function coin(ctx, x, y, r, sym, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const sp = clamp(o.split ?? 0), frac = o.frac ?? .78, ang = o.ang ?? 0, off = (o.off ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(Math.cos(o.turn ?? 0) || .001, 1);
  halo(ctx, 0, 0, r * 2.4, .3, GOLD.base, GOLD.core);
  const a0 = ang - Math.PI * frac, a1 = ang + Math.PI * frac;
  const disc = (s, e) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, s, e); ctx.closePath(); };
  ctx.fillStyle = K.rad(ctx, -r * .3, -r * .3, r * 1.4, [[0, GOLD.lit], [.7, GOLD.base], [1, GOLD.deep]]);
  if (sp <= 0) { ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); }
  else {
    disc(a1, a0 + Math.PI * 2); ctx.fill();
    ctx.save(); ctx.translate(Math.cos(ang) * off, Math.sin(ang) * off);
    ctx.fillStyle = K.rad(ctx, -r * .3, -r * .3, r * 1.4, [[0, mixHex(GOLD.lit, K.LOSS.hot, sp)], [1, mixHex(GOLD.deep, K.LOSS.deep, sp)]]); disc(a0, a1); ctx.fill(); ctx.restore();
  }
  ctx.strokeStyle = rgba(GOLD.deep, .6); ctx.lineWidth = r * .06; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, 7); if (sp <= 0) ctx.stroke();
  if (sym && sp <= 0) T(ctx, sym, 0, r * .3, { size: r * .9, serif: true, align: 'center', col: GOLD.deep });
  ctx.restore();
}
// Kenya villages from above: compounds (round huts + square roofs) along paths on dry ground; lit(i) 0..1 per compound (cash landed)
export function village(ctx, t, x, y, w, h, o = {}) {
  const r = prng(o.seed ?? 254), a = o.a ?? 1, out = []; if (a <= 0) return out;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = K.lin(ctx, x, y, x + w, y + h, [[0, '#2a2140'], [1, '#1a1838']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip();
  ctx.strokeStyle = rgba('#8a6f8e', .35); ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); const yy = y + h * (.2 + k * .3); ctx.moveTo(x - 20, yy); ctx.bezierCurveTo(x + w * .3, yy + 50 * Math.sin(k * 2), x + w * .6, yy - 40, x + w + 20, yy + 30 * Math.cos(k)); ctx.stroke(); }
  for (let k = 0; k < 2; k++) { ctx.beginPath(); const xx = x + w * (.3 + k * .4); ctx.moveTo(xx, y - 20); ctx.bezierCurveTo(xx + 40, y + h * .4, xx - 60, y + h * .6, xx + 20, y + h + 20); ctx.stroke(); }
  for (let i = 0; i < (o.n ?? 26); i++) {
    const cx = x + 50 + r() * (w - 100), cy = y + 40 + r() * (h - 80), lt = o.lit ? clamp(o.lit(i)) : 0;
    ctx.fillStyle = rgba('#3b2f56', .9); ctx.beginPath(); ctx.ellipse(cx, cy, 34, 26, r() * 3, 0, 7); ctx.fill();   // the yard
    for (let j = 0; j < 3; j++) { const hx = cx + (r() - .5) * 40, hy = cy + (r() - .5) * 30, rr = 7 + r() * 5;
      ctx.fillStyle = mixHex('#5a4a78', GOLD.base, lt * .7); if (r() < .6) { ctx.beginPath(); ctx.arc(hx, hy, rr, 0, 7); ctx.fill(); } else ctx.fillRect(hx - rr, hy - rr * .8, rr * 2, rr * 1.6); }
    if (lt > 0) halo(ctx, cx, cy, 60, .35 * lt, GOLD.base, GOLD.core);
    out.push([cx, cy]);
  }
  ctx.restore(); ctx.restore(); return out;
}
// the breathing ? at a mid-roll point (gold serif), u appears
export function qMark(ctx, t, x, y, size, u, col = GOLD.lit) {
  if (u <= 0) return; const b = 1 + .04 * Math.sin(t * 3.1);
  ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.translate(x, y); ctx.scale(b, b);
  halo(ctx, 0, -size * .3, size * 1.6, .35 + .1 * Math.sin(t * 3.1), GOLD.base, GOLD.core);
  T(ctx, '?', 0, (1 - expoOut(u)) * 20, { size, serif: true, align: 'center', col });
  ctx.restore();
}
export function arrowHead(ctx, x, y, ang, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * .7, -s * .6); ctx.lineTo(-s * .4, 0); ctx.lineTo(-s * .7, s * .6); ctx.closePath(); ctx.fill(); ctx.restore(); }
// a rounded plate with a caps label (cards: 1 LET PEOPLE BUILD …), gold rim when hi
export function card(ctx, x, y, w, h, label, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), hi = o.hi ?? 0;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(0, (1 - e) * 26);
  if (hi > 0) halo(ctx, x + w / 2, y + h / 2, w * .7, .3 * hi, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba('#141d4c', .95); ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill();
  ctx.strokeStyle = rgba(mixHex(BLUE.lit, GOLD.lit, hi), .55 + .4 * hi); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = mixHex(BLUE.base, GOLD.base, hi); ctx.fillRect(x, y + 12, 6, h - 24);
  const lines = Array.isArray(label) ? label : [label];
  lines.forEach((l, i) => T(ctx, l, x + 28, y + h / 2 + 8 + (i - (lines.length - 1) / 2) * 30, { size: o.size ?? 22, weight: 600, col: mixHex(P.cream, GOLD.lit, hi), spacing: .12 }));
  ctx.restore();
}
// MR2 (c05 → c06): the ? at the end of the full share bar (D.14) = the − sign of − RENT (E.01), same spot, same size
export const SHARE_FULL = .42;
export const MR2 = (() => { const r = K.stmtGeom(K.STMT).rows.share; return { x: r.bx + r.bw * SHARE_FULL + 54, y: r.by + r.bh / 2 + 34, size: 104, col: '#b5730f' }; })();
// c06 → c07 seam (both B2): the statement after − RENT (rent small again, share full), frontal at STMT on stmtBack
export const LINES_S01 = (() => { const L = K.linesAt('rent', { warm: .6, bar: { share: SHARE_FULL } }); L.share.hi = .6; L.share.edge = .6; L.total.bar = 0; return L; })();
export function seamS01(ctx, t) { K.stmtBack(ctx, t); return K.stmtHome(ctx, t, { lines: LINES_S01, enough: 1 }); }
// a small flat house front (for Kenya / ground / households): w wide, windows lit
export function house(ctx, x, y, w, o = {}) { const h = w * .7, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = o.col || '#26306e'; ctx.fillRect(x - w / 2, y - h, w, h); ctx.beginPath(); ctx.moveTo(x - w * .6, y - h); ctx.lineTo(x, y - h - w * .42); ctx.lineTo(x + w * .6, y - h); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, (o.lit ?? .8)); ctx.fillRect(x - w * .3, y - h * .7, w * .18, w * .18); ctx.fillRect(x + w * .12, y - h * .7, w * .18, w * .18); ctx.restore(); }
