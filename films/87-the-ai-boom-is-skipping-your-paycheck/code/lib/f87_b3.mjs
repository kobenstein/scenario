// Film 87 · B3 helpers (c08-c10) on top of lib/f87_kit.mjs (never edit the kit; these are the parts it does not have).
//   glowLine / cutPts / resample (charts drawn as light) · cam (a camera move as save/translate/scale; identity when z = 1, d = 0)
//   miniStub (the small stub that hangs at an arm) · card (a small cream card with a caps word) · hand (a flat hand reaching down from
//   the top edge: E.23) · monthCells (months / years as a row of cells) · board (the PUBLIC COMMENT notice board) · dawn (the END sky)
//   · kAt (the shared upright K of c10, so shots can cut on an identical frame)
import * as K from './f87_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, T, caps, PAPER, GOLD, BLUE } = K;

export function glowLine(ctx, pts, col, w, a = 1, o = {}) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const resample = (L, q = 16) => { const o = []; for (let j = 0; j < L.length - 1; j++) for (let k = 0; k < q; k++) o.push([lerp(L[j][0], L[j + 1][0], k / q), lerp(L[j][1], L[j + 1][1], k / q)]); o.push(L[L.length - 1]); return o; };
// smooth curve through control points (Catmull-Rom), n samples per segment
export function curve(L, n = 14) {
  const o = [];
  for (let i = 0; i < L.length - 1; i++) {
    const p0 = L[Math.max(0, i - 1)], p1 = L[i], p2 = L[i + 1], p3 = L[Math.min(L.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((d) => .5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3))); }
  }
  o.push(L[L.length - 1]); return o;
}
// camera: zoom z around the focus (fx, fy), then shift by (dx, dy). Identity for z = 1, dx = dy = 0 (seam frames stay exact).
export function cam(ctx, fx, fy, z, dx = 0, dy = 0) { ctx.translate(fx + dx, fy + dy); ctx.scale(z, z); ctx.translate(-fx, -fy); }
export const camPt = (x, y, fx, fy, z, dx = 0, dy = 0) => [fx + dx + (x - fx) * z, fy + dy + (y - fy) * z];
export const camRect = ([x, y, w, h], fx, fy, z, dx = 0, dy = 0) => { const [a, b] = camPt(x, y, fx, fy, z, dx, dy); return [a, b, w * z, h * z]; };

// the small stub that hangs at an arm (as c01 S4): centre (x, y), width w; o.rot, o.a, o.glow (gold edge light 0..1), o.mark (net row gold 0..1)
export function miniStub(ctx, t, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return [x - w / 2, y - w * .28, w, w * .56];
  const h = w * .56; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? (-.03 + .04 * Math.sin(t * 1.1 + (o.seed ?? 0))));
  if (o.glow > 0) K.halo(ctx, 0, 0, w * 1.1, .45 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 5, -h / 2 + 7, w, h);
  ctx.fillStyle = mixHex(PAPER.body, GOLD.lit, .35 * (o.glow ?? 0)); ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, -h / 2, w, h * .16);
  ctx.fillStyle = rgba(PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-w * .4, -h * .18 + i * h * .19, i === 2 ? w * .44 : w * .69, h * .055);
  if (o.mark > 0) { ctx.fillStyle = rgba(PAPER.mark, .85); ctx.fillRect(-w * .42, -h * .18 + 2 * h * .19 - h * .05, w * .84 * sineIO(o.mark), h * .15); }
  ctx.restore(); return [x - w / 2, y - h / 2, w, h];
}
// a small cream card with one caps word (the three cards of E.20-E.22, result cards); (x, y) = centre. o.rot, o.a, o.check (0..1 ✓), o.sub
export function card(ctx, t, x, y, w, h, label, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u));
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 40); ctx.rotate((o.rot ?? 0) + (1 - e) * .08 + K.drift(t, .004, o.seed ?? 1));
  if (o.glow > 0) K.halo(ctx, 0, 0, w * .9, .4 * o.glow, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 8); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  ctx.fillStyle = o.band || PAPER.ink; ctx.fillRect(-w / 2, -h / 2, w, Math.max(6, h * .1));
  const sz = o.size ?? Math.min(30, h * .26), cx = o.check != null ? -h * .22 : 0;
  T(ctx, label, cx, (o.sub ? -h * .02 : h * .1) + sz * .35, { size: sz, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 });
  if (o.sub) T(ctx, o.sub, cx, h * .3, { size: sz * .55, weight: 600, col: PAPER.ink2, align: 'center', spacing: .14 });
  if (o.check != null && o.check > 0) { const r = h * .2, x0 = w / 2 - h * .42; ctx.fillStyle = mixHex('#2b3a86', GOLD.base, expoOut(o.check)); ctx.beginPath(); ctx.arc(x0, 0, r, 0, 7); ctx.fill(); K.uiCheck(ctx, x0 + r * .1, -r * .05, r * 1.1, PAPER.lit, o.check); }
  ctx.restore();
}
// a flat hand + sleeve reaching DOWN from above the frame to (x, y) (the fingertips); o.open 0..1 (fingers spread → closed grip), o.a, o.label
export function hand(ctx, t, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const g = clamp(o.grip ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  const sleeve = '#1b2558', skin = mixHex(P.shade0, P.night1, .45), rim = rgba(BLUE.lit, .55);
  ctx.fillStyle = sleeve; ctx.beginPath(); ctx.roundRect(-s * .36, -s * 1.15 - 1400, s * .72, 1400, s * .08); ctx.fill();     // the sleeve up out of frame
  ctx.fillStyle = mixHex(sleeve, P.night0, .4); ctx.fillRect(-s * .4, -s * 1.22, s * .8, s * .14);                                // cuff
  ctx.fillStyle = rim; ctx.fillRect(s * .3, -s * 1.15 - 1400, s * .05, 1400);
  ctx.fillStyle = skin; ctx.beginPath(); ctx.roundRect(-s * .3, -s * 1.1, s * .6, s * .62, s * .16); ctx.fill();                // palm
  for (let i = 0; i < 4; i++) { const fx = -s * .24 + i * s * .16, len = s * (.42 - Math.abs(i - 1.5) * .05) * (1 - .45 * g); ctx.beginPath(); ctx.roundRect(fx - s * .065, -s * .56, s * .13, len, s * .065); ctx.fill(); }
  ctx.save(); ctx.translate(s * .3, -s * .82); ctx.rotate(-.6 + .5 * g); ctx.beginPath(); ctx.roundRect(-s * .06, 0, s * .13, s * .34, s * .065); ctx.fill(); ctx.restore();   // thumb
  ctx.fillStyle = rgba(BLUE.lit, .35); ctx.fillRect(s * .27, -s * 1.08, s * .03, s * .55);
  ctx.restore();
  if (o.label) caps(ctx, o.label, x + s * .55, y - s * 1.45, o.labelU ?? 1, { size: 22, col: P.cream });
}
// a row of n cells (months, the 24 months of the 2-year band): x, y top left, cw × ch per cell, lit(i) → 0..1, col
export function monthCells(ctx, t, x, y, n, cw, ch, gap, lit, o = {}) {
  for (let i = 0; i < n; i++) {
    const ap = o.u == null ? 1 : span(o.u * (n + 3), i, i + 3); if (ap <= 0) continue; const l = clamp(lit(i));
    ctx.save(); ctx.globalAlpha *= ap * (o.a ?? 1);
    ctx.fillStyle = mixHex(o.off || '#1d2860', o.col || GOLD.base, l); ctx.beginPath(); ctx.roundRect(x + i * (cw + gap), y, cw, ch, Math.min(6, cw * .2)); ctx.fill();
    if (l > .05) K.halo(ctx, x + i * (cw + gap) + cw / 2, y + ch / 2, ch * 1.2, .18 * l, o.col || GOLD.base, P.core0);
    if (o.label) T(ctx, o.label(i), x + i * (cw + gap) + cw / 2, y + ch / 2 + 7, { size: Math.min(20, ch * .4), weight: 600, align: 'center', col: l > .5 ? P.night0 : K.INK.sub });
    ctx.restore();
  }
}
// the notice board on a post (F.06): (x, y) = foot of the post; u rises; returns the paper rect
export function board(ctx, t, x, y, u, o = {}) {
  if (u <= 0) return [x - 150, y - 330, 300, 200]; const e = expoOut(clamp(u)), w = 300, h = 210, by = y - 340 + (1 - e) * 60;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3);
  ctx.fillStyle = '#26306a'; ctx.fillRect(x - 70, by + h, 10, y - by - h); ctx.fillRect(x + 60, by + h, 10, y - by - h);
  ctx.fillStyle = '#1c2556'; ctx.fillRect(x - w / 2 - 14, by - 14, w + 28, h + 28); ctx.fillStyle = rgba('#7f93d6', .4); ctx.fillRect(x - w / 2 - 14, by - 14, w + 28, 3);
  ctx.fillStyle = K.lin(ctx, x - w / 2, by, x + w / 2, by + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x - w / 2, by, w, h);
  ctx.fillStyle = PAPER.ink; ctx.fillRect(x - w / 2, by, w, 44);
  T(ctx, 'PUBLIC COMMENT', x, by + 31, { size: 22, weight: 600, align: 'center', col: PAPER.lit, spacing: .16 });
  T(ctx, 'STATE UTILITY COMMISSION', x, by + 76, { size: 15, weight: 600, align: 'center', col: PAPER.ink2, spacing: .14 });
  ctx.fillStyle = rgba(PAPER.ink2, .3); for (let i = 0; i < 4; i++) ctx.fillRect(x - w / 2 + 28, by + 100 + i * 22, (w - 56) * (i % 2 ? .7 : .95), 7);
  if (o.glow > 0) K.halo(ctx, x, by + h / 2, 260, .35 * o.glow, P.halo0, P.core1);
  ctx.restore(); return [x - w / 2, by, w, h];
}
// END: dawn over the plain (u 0..1 how far the dawn has come). Draw AFTER K.plain, before the K.
export function dawn(ctx, t, hy, u) {
  if (u <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = K.lin(ctx, 0, hy - 620, 0, hy + 8, [[0, rgba('#3b2f6e', 0)], [.55, rgba('#6b3f6e', .22 * u)], [.85, rgba('#c8714a', .3 * u)], [1, rgba('#ffb35c', .42 * u)]]); ctx.fillRect(-K.W, hy - 620, K.W * 3, 628);
  ctx.fillStyle = K.rad(ctx, 1500 + K.drift(t, 12, 4), hy + 10, 760, [[0, rgba('#ffcf8a', .3 * u)], [.4, rgba('#ff9a5c', .12 * u)], [1, rgba('#ff9a5c', 0)]]); ctx.fillRect(-K.W, -K.H, K.W * 3, K.H * 3);
  ctx.restore();
}
