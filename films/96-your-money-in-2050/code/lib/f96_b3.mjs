// Film 96 · B3 helpers (c08–c10). Built on lib/f96_kit.mjs (never edits it). Pure functions of t, no per-frame canvases, no randomness
// except K.prng. Shared between c08, c09 and c10 so the hand-over frames of B3's own chunks are drawn by the SAME call on both sides.
import * as K from './f96_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, T, caps, big, measure, wrap, GOLD, CYAN, PAPER, INK, STMT } = K;

// ---------------------------------------------------------------- lines
export function glowLine(ctx, pts, col, w, a = 1) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const qbez = (a, c, b, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const f = i / n, g = 1 - f; o.push([g * g * a[0] + 2 * g * f * c[0] + f * f * b[0], g * g * a[1] + 2 * g * f * c[1] + f * f * b[1]]); } return o; };
export const ptAt = (pts, u) => cutPts(pts, u).at(-1);
// an arrow of light along a path, drawn to u, head at the tip
export function arrow(ctx, pts, u, col, w = 4, a = 1) {
  if (u <= 0 || a <= 0) return; const p = cutPts(pts, u); glowLine(ctx, p, col, w, a);
  if (p.length < 2) return; const [x1, y1] = p.at(-1), [x0, y0] = p.at(-2), ang = Math.atan2(y1 - y0, x1 - x0), s = w * 4;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.translate(x1, y1); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(s * .6, 0); ctx.lineTo(-s * .6, -s * .6); ctx.lineTo(-s * .3, 0); ctx.lineTo(-s * .6, s * .6); ctx.closePath(); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------- small objects
// a hanging weight (flat iron trapezoid with a ring), top of the ring at x, y
export function weight(ctx, x, y, s, a = 1, col = '#2a3576') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = s * .08; ctx.beginPath(); ctx.arc(x, y + s * .14, s * .14, 0, 7); ctx.stroke();
  ctx.fillStyle = K.lin(ctx, x - s * .5, 0, x + s * .5, 0, [[0, mixHex(col, '#0b1030', .4)], [.6, col], [1, mixHex(col, GOLD.lit, .25)]]);
  ctx.beginPath(); ctx.moveTo(x - s * .3, y + s * .28); ctx.lineTo(x + s * .3, y + s * .28); ctx.lineTo(x + s * .5, y + s * .95); ctx.quadraticCurveTo(x, y + s * 1.02, x - s * .5, y + s * .95); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the company pie: an indigo disc of investor slices; one slice (frac of the circle) slides out along `dir` by `out` px, lit gold by `gold`
export function pie(ctx, t, x, y, r, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u), fr = o.frac ?? .14, a0 = o.a0 ?? -.35, out = o.out ?? 0, g = clamp(o.gold ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x, y); ctx.scale(e, e); ctx.rotate(.04 * Math.sin(t * .4));
  K.halo(ctx, 0, 0, r * 1.8, .12, P.blue1, P.core1);
  const segs = 6, rest = Math.PI * 2 * (1 - fr);
  for (let i = 0; i < segs; i++) { const s0 = a0 + Math.PI * 2 * fr + rest * i / segs, s1 = s0 + rest / segs - .02; ctx.fillStyle = mixHex('#24306e', '#3a4a9c', i % 2 ? .25 : .6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, s0, s1); ctx.closePath(); ctx.fill(); }
  const am = a0 + Math.PI * fr, dx = Math.cos(am) * out, dy = Math.sin(am) * out;
  ctx.translate(dx, dy); if (g > 0) K.halo(ctx, Math.cos(am) * r * .55, Math.sin(am) * r * .55, r * .9, .5 * g, GOLD.base, GOLD.core);
  ctx.fillStyle = mixHex('#3a4a9c', GOLD.base, g); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a0, a0 + Math.PI * 2 * fr); ctx.closePath(); ctx.fill();
  ctx.restore();
  return [x + dx + Math.cos(am) * r * .55, y + dy + Math.sin(am) * r * .55];
}
// a gold coin with $ (a public dollar)
export function coin(ctx, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; K.halo(ctx, x, y, r * 3, .45, GOLD.base, GOLD.core);
  ctx.fillStyle = K.rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, GOLD.lit], [.7, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  T(ctx, '$', x, y + r * .36, { size: r * 1.1, serif: true, col: GOLD.deep, align: 'center' }); ctx.restore();
}
// a small share certificate (cream card with a gold seal), centre x, y, width w
export function shareCard(ctx, x, y, w, a = 1, rot = 0, lab = 'SHARE') {
  if (a <= 0) return; const h = w * .62; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  K.halo(ctx, 0, 0, w * 1.1, .3, GOLD.base, GOLD.core);
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .05); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = Math.max(1, w * .02); ctx.strokeRect(-w / 2 + w * .06, -h / 2 + w * .06, w - w * .12, h - w * .12);
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(w * .28, h * .12, w * .09, 0, 7); ctx.fill();
  if (w > 50) T(ctx, lab, -w * .36, -h * .08, { size: w * .12, weight: 600, col: PAPER.ink, spacing: .12 });
  ctx.restore();
}
// a child-account card (small cream card, CHILD band)
export function childCard(ctx, x, y, w, a = 1, fill = 0, lab = 'CHILD ACCOUNT') {
  if (a <= 0) return; const h = w * .6; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, -h / 2 + h * .1, w, h * .22); T(ctx, lab, -w / 2 + w * .07, -h / 2 + h * .26, { size: w * .075, weight: 600, col: PAPER.lit, spacing: .14 });
  ctx.fillStyle = rgba(PAPER.ink, .1); ctx.beginPath(); ctx.roundRect(-w * .4, h * .12, w * .8, h * .16, h * .08); ctx.fill();
  if (fill > 0) { ctx.fillStyle = STEMGOLD; ctx.beginPath(); ctx.roundRect(-w * .4, h * .12, Math.max(h * .16, w * .8 * fill), h * .16, h * .08); ctx.fill(); }
  ctx.restore();
}
const STEMGOLD = K.STEM.base;
// a dark card with a gold number and caps text (the three asks, the three chances); returns its rect
export function askCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const e = expoOut(u), w = o.w ?? 420, h = o.h ?? 300, x = o.x, y = o.y + (1 - e) * 40, hi = clamp(o.hi ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate((o.rot ?? 0) + K.drift(t, .004, o.seed ?? 3)); ctx.translate(-x, -y);
  if (hi > 0) K.halo(ctx, x, y, w * 1.1, .35 * hi, GOLD.base, P.core1);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x - w / 2 + 10, y - h / 2 + 16, w, h, 14); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x - w / 2, y - h / 2, x + w / 2, y + h / 2, [[0, mixHex('#1e2a6c', GOLD.deep, .15 * hi)], [1, '#121a48']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 14); ctx.fill();
  ctx.strokeStyle = rgba(mixHex('#7d8ccf', GOLD.lit, hi), .35 + .5 * hi); ctx.lineWidth = 2; ctx.stroke();
  if (o.num != null) T(ctx, String(o.num), x - w / 2 + 30, y - h / 2 + 74, { size: 64, serif: true, col: mixHex(P.cream, GOLD.lit, .4 + .6 * hi) });
  if (o.text) { const tu = clamp(o.tu ?? 1), lines = wrap(o.text, o.size ?? 26, w - 60, false, 600); lines.forEach((l, i) => caps(ctx, l, x - w / 2 + 30, y - h / 2 + 128 + i * (o.size ?? 26) * 1.45, span(tu, i * .15, .6 + i * .15), { size: o.size ?? 26, col: P.cream, spacing: .1 })); }
  else if (o.blank != null) { ctx.fillStyle = rgba('#a9b2d8', .16 * (o.blank)); for (let i = 0; i < 3; i++) ctx.fillRect(x - w / 2 + 30, y - h / 2 + 118 + i * 38, (w - 60) * (i === 2 ? .55 : 1), 10); }
  ctx.restore();
  return [x - w / 2, y - h / 2, w, h];
}
// the blank rule sheet (G.18): a cream sheet with empty lines and ONE waiting line of light (u arrival, glow of the waiting line)
export const RULE = { x: 560, y: 470, w: 480 };
export function ruleSheet(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return null; const w = o.w ?? RULE.w, h = w * 1.18, x = o.x ?? RULE.x, y = (o.y ?? RULE.y) + (1 - expoOut(u)) * 60;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(-.02 + K.drift(t, .003, 11)); ctx.translate(-x, -y);
  K.halo(ctx, x, y, w * 1.2, .16, GOLD.base, P.core1);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x - w / 2 + 12, y - h / 2 + 18, w, h, 8); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x - w / 2, y - h / 2, x + w / 2, y + h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 8); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.fillRect(x - w / 2, y - h / 2 + w * .07, w, w * .1); T(ctx, 'THE RULE', x - w / 2 + w * .08, y - h / 2 + w * .14, { size: w * .045, weight: 600, col: PAPER.lit, spacing: .22 });
  for (let i = 0; i < 7; i++) { const yy = y - h / 2 + w * .32 + i * w * .11; ctx.fillStyle = rgba(PAPER.ink, .12); ctx.fillRect(x - w / 2 + w * .08, yy, w * .84 * (i % 3 === 2 ? .6 : 1), 3); }
  const g = clamp(o.glow ?? 0); if (g > 0) { const yy = y - h / 2 + w * .32, lw = w * .84, pen = .5 + .5 * Math.sin(t * 2.2);
    K.halo(ctx, x - w / 2 + w * .08, yy, w * .22, .7 * g * (.7 + .3 * pen), GOLD.base, GOLD.core);
    ctx.fillStyle = rgba(GOLD.base, .45 * g); ctx.fillRect(x - w / 2 + w * .08, yy - 2, lw, 7); }
  ctx.restore();
  return { x: x - w / 2, y: y - h / 2, w, h };
}
// a dark veil over the picture (the darker statement of "if we never decide")
export function veil(ctx, a) { if (a <= 0) return; ctx.fillStyle = rgba('#05071a', a); ctx.fillRect(-200, -200, 2320, 1480); }
// a breathing gold question mark (the mid-roll question), centred on x, baseline y
export function qmark(ctx, t, x, y, size, u, col) {
  if (u <= 0) return; const b = 1 + .035 * Math.sin(t * 2.6); K.halo(ctx, x, y - size * .35, size * 1.2, .45 * clamp(u) * (.8 + .2 * Math.sin(t * 2.6)), GOLD.base, GOLD.core);
  ctx.save(); ctx.translate(x, y - size * .35); ctx.scale(b, b); ctx.translate(-x, -(y - size * .35)); big(ctx, '?', x, y, size, u, col ? { col, align: 'center', glow: false } : { warm: .95, align: 'center' }); ctx.restore();
}
export const rowsAt = (o = STMT) => K.stmtGeom(o).rows;

// the hand-over frame c09 → c10 (T.01 − .35 s): the night, the rule sheet alone, its first line waiting as a line of light
export function handoverT01(ctx, t) { K.stmtBack(ctx, t); ruleSheet(ctx, t, { u: 1, glow: 1 }); }
