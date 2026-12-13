// Film 96 · B1 helpers (c02-c04) on top of lib/f96_kit.mjs. Pure functions of t, seeded randomness only, no setTransform.
import * as K from './f96_kit.mjs';
const { P, rgba, mixHex, clamp, lerp, span, expoOut, sineIO, halo, T, caps, big, GOLD, BLUE, CYAN, PAPER, INK } = K;

// glowing polyline + partial polyline + quadratic bezier sampling (same look as c01)
export function glowLine(ctx, pts, col, w, a = 1, dash) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const qbez = (a, c, b, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const f = i / n, g = 1 - f; o.push([g * g * a[0] + 2 * g * f * c[0] + f * f * b[0], g * g * a[1] + 2 * g * f * c[1] + f * f * b[1]]); } return o; };
export const ptOn = (pts, u) => cutPts(pts, u).at(-1);

// a light bar on a dark track (explainer bars, not the statement)
export function lightBar(ctx, x, y, w, h, f, col, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.track !== false) { ctx.fillStyle = rgba('#a9b2d8', .13); ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill(); }
  const bw = Math.max(0, w * f);
  if (bw > 1) { ctx.fillStyle = K.lin(ctx, x, 0, x + bw, 0, [[0, mixHex(col.deep, col.base, .6)], [1, col.lit]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, bw), h, h / 2); ctx.fill(); if (o.edge) halo(ctx, x + bw, y + h / 2, h * 2.4, o.edge, col.base, col.lit); }
  ctx.restore();
}
// the gold vertical ENOUGH TO LIVE WELL line for explainer tracks
export function enoughLine(ctx, x, y0, y1, u, o = {}) {
  if (u <= 0) return; const e = expoOut(u), yc = lerp(y1, y0, e);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, x - 10, 0, x + 10, 0, [[0, rgba(GOLD.base, 0)], [.5, rgba(GOLD.base, .5 * u)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x - 10, yc, 20, y1 - yc); ctx.restore();
  ctx.fillStyle = mixHex(GOLD.deep, GOLD.base, .6); ctx.fillRect(x - 1.5, yc, 3, y1 - yc);
  halo(ctx, x, y0 + 10, 60, .3 * u, GOLD.base, GOLD.core);
  if (o.label !== false) caps(ctx, 'ENOUGH TO LIVE WELL', x + (o.dx ?? 0), y0 - 18, span(u, .4, 1), { size: o.size ?? 18, col: GOLD.lit, align: o.align ?? 'center' });
}
// the big serif question mark (MR1 rhyme shape), breathing
export function ask(ctx, t, x, y, size, u, o = {}) {
  if (u <= 0) return; const br = 1 + .03 * Math.sin(t * 2.4);
  halo(ctx, x, y - size * .35, size * 1.6, .35 * u * br, GOLD.base, GOLD.core);
  ctx.save(); ctx.translate(x, y); ctx.scale(br, br); big(ctx, [['?', o.warm ?? .9]], 0, 0, size, u, { align: 'center' }); ctx.restore();
}
// a gold coin / token (mumbuca, share token, public money coin). kind: 'coin' | 'card'
export function token(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if (o.glow !== 0) halo(ctx, x, y, r * 3, .3 * (o.glow ?? 1), GOLD.base, GOLD.core);
  ctx.fillStyle = K.rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, GOLD.core], [.5, o.col || GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = Math.max(1, r * .12); ctx.beginPath(); ctx.arc(x, y, r * .66, 0, 7); ctx.stroke();
  if (o.label) T(ctx, o.label, x, y + r * .3, { size: r * .8, serif: true, col: GOLD.deep, align: 'center' });
  ctx.restore();
}
// a share card (small cream certificate with a gold seal)
export function shareCard(ctx, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * .62;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 4, -h / 2 + 6, w, h, w * .05); ctx.fill();
  ctx.fillStyle = K.lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w * .05); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, -h / 2 + h * .12, w, h * .18);
  if (w > 70) T(ctx, o.head || 'SHARE', -w / 2 + w * .08, -h / 2 + h * .26, { size: w * .085, weight: 600, col: PAPER.lit, spacing: .2 });
  ctx.fillStyle = rgba(PAPER.ink, .35); for (let i = 0; i < 2; i++) ctx.fillRect(-w / 2 + w * .08, h * .02 + i * h * .16, w * (i ? .38 : .5), h * .05);
  ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.arc(w * .3, h * .16, h * .16, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(w * .3, h * .16, h * .09, 0, 7); ctx.fill();
  ctx.restore();
}
// the chapter strip of YOUR SHARE (C.09-C.23): 1 PUBLIC MONEY · 2 WORKERS · 3 EVERYONE; on = which one is lit (0..3, fractional = fade)
export const WAYS = ['PUBLIC MONEY', 'WORKERS', 'EVERYONE'];
export const STRIP = { x: 1010, y: 64, w: 260, gap: 18, h: 44 };
export const stripRect = (i) => [STRIP.x + i * (STRIP.w + STRIP.gap), STRIP.y, STRIP.w, STRIP.h];
export function chapterStrip(ctx, t, u, lit = [0, 0, 0], o = {}) {
  if (u <= 0) return;
  WAYS.forEach((wd, i) => {
    const k = span(u * 3, i, i + 1); if (k <= 0) return; const [x, y, w, h] = stripRect(i), l = clamp(lit[i] ?? 0), e = expoOut(k);
    ctx.save(); ctx.globalAlpha *= e * (o.a ?? 1); ctx.translate(0, (1 - e) * 16);
    if (l > 0) halo(ctx, x + w / 2, y + h / 2, w * .8, .3 * l, GOLD.base, GOLD.core);
    ctx.fillStyle = mixHex('#141d4c', mixHex(GOLD.deep, GOLD.base, .5), l * .8); ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = rgba(l > .5 ? GOLD.lit : '#6f7fc0', .7); ctx.lineWidth = 1.5; ctx.stroke();
    T(ctx, `${i + 1}  ${wd}`, x + w / 2, y + h * .66, { size: 18, weight: 600, align: 'center', col: l > .5 ? P.cream : INK.sub, spacing: .16 });
    ctx.restore();
  });
}
// the chapter card WAY n OF 3 (big, left)
export function wayCard(ctx, n, x, y, u) {
  if (u <= 0) return;
  caps(ctx, `WAY ${n} OF 3`, x, y - 70, u, { size: 24, col: GOLD.lit });
  big(ctx, [[WAYS[n - 1][0] + WAYS[n - 1].slice(1).toLowerCase(), .9]], x, y + 20, 104, u);
}
// a row of simple worker silhouettes standing on y; drawn with person(); replace[i] 0..1 turns worker i into a cyan disc
export function workers(ctx, t, x0, y, n, gap, h, o = {}) {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * gap, r = clamp(o.replace?.[i] ?? 0), a = (o.a ?? 1);
    if (r < 1) { ctx.save(); ctx.globalAlpha *= a * (1 - r); K.person(ctx, x, y + K.drift(t + i, .6, i), h, { pose: o.pose || 'stand', dir: i % 2 ? -1 : 1, rim: o.rim }); ctx.restore(); }
    if (r > 0) K.machine(ctx, x, y - h * .55 - (1 - expoOut(r)) * 120, h * .2 * (.6 + .4 * expoOut(r)), t + i, { a: a * clamp(r * 2), think: .4 });
    if (o.tok?.[i] > 0) { const k = expoOut(o.tok[i]); token(ctx, x, y - h * 1.18 - (1 - k) * 60, h * .1, { a: a * clamp(o.tok[i] * 2), glow: .6 }); }
  }
}
// a simple oil derrick / offshore platform silhouette (x = centre, y = base), light on top
export function derrick(ctx, t, x, y, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = o.col || '#1a2458'; ctx.lineWidth = Math.max(1.5, h * .035); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - h * .28, y); ctx.lineTo(x, y - h); ctx.lineTo(x + h * .28, y); ctx.stroke();
  for (let i = 1; i < 5; i++) { const f = i / 5, yy = y - h * f, ww = h * .28 * (1 - f); ctx.beginPath(); ctx.moveTo(x - ww, yy); ctx.lineTo(x + ww * .8, yy - h * .2 * .6); ctx.moveTo(x - ww, yy); ctx.lineTo(x + ww, yy); ctx.stroke(); }
  if (o.platform) { ctx.fillStyle = o.col || '#1a2458'; ctx.fillRect(x - h * .5, y - h * .1, h, h * .1); ctx.fillRect(x - h * .42, y, h * .05, h * .25); ctx.fillRect(x + h * .37, y, h * .05, h * .25); }
  const fl = .8 + .2 * Math.sin(t * 3.1) * Math.sin(t * 1.7);
  halo(ctx, x, y - h, h * 1.4 * (o.glow ?? 1), .55 * fl * (o.glow ?? 1), GOLD.base, GOLD.core);
  ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y - h, Math.max(2, h * .05), 0, 7); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- lineTwo: the statement, line 2 (c02 S4 'A.08' AND c03 S1 'B.01' draw
// this same pure function, so the chunk boundary at B.01 − .35 s is invisible). A.08 the slot glows · B.01 YOUR ACCOUNT writes · B.02 the
// bar grows year by year, hundreds of company blocks fill a field on the left · B.03 the blocks gather into one CHILD ACCOUNT card.
export const ACARD = { x: 440, y: 470, w: 540 };
export const acardH = ACARD.w * .36 + 1 * ACARD.w * .085 + ACARD.w * .08;
export const acardRect = [ACARD.x - ACARD.w / 2, ACARD.y - acardH / 2, ACARD.w, acardH];
const FIELD = (() => { const r = K.prng(9631), o = []; for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) o.push({ x: 120 + i * 24 + (j % 2) * 8, y: 250 + j * 30, d: r(), w: 14 + r() * 6, h: 10 + r() * 12 }); return o; })();
export function lineTwo(ctx, t, s) {
  const Tm = s.T, R = s.R, A8 = R['A.08'] - .3, B1 = R['B.01'] - .3, B2 = R['B.02'] - .3, B3 = R['B.03'] - .3;
  const tNx = Tm.G('next one', 0, A8), tEx = Tm.G('exists', 0, A8), tAc = Tm.G('account', 0, B1), tGr = Tm.G('grown', 0, B2), tYe = Tm.G('years', 0, B2),
    tSp = Tm.G('spread', 0, B2), tCo = Tm.G('companies', 0, B2), tTo = Tm.G('Today', 0, B3), tBe = Tm.G('begun', 0, B3), tAm = Tm.G('America', 0, B3);
  const L = K.linesAt('wage', { warm: .6 });
  const pulse = .8 + .2 * Math.sin(t * 2.6);
  L.account.hi = .75 * span(t, tNx - .3, tNx + .5) * pulse * (1 - .6 * span(t, tAc + .3, tAc + 1.2));
  L.account.blank = span(t, tNx - .2, tNx + .5) * (1 - span(t, tAc - .2, tAc + .4)) * pulse;
  L.account.lab = span(t, tAc - .25, tAc + .45);
  const steps = 8, g = span(t, tGr - .2, tYe + 1.4) * steps, st = Math.floor(g) + expoOut(g - Math.floor(g));
  L.account.bar = .2 * st / steps; L.account.edge = .7 * span(t, tGr - .2, tGr + .3) * (1 - span(t, tYe + 1.2, tYe + 2));
  K.stmtBack(ctx, t);
  const geo = K.stmtHome(ctx, t, { lines: L, enough: 1 });
  const ar = K.stmtGeom(K.STMT).rows.account;
  // A.08 caption with a thread to the slot
  const cu = span(t, tEx - .3, tEx + .3) * (1 - span(t, tAc - .6, tAc - .1));
  if (cu > 0) { K.thread(ctx, 640, ar.y + ar.h / 2, ar.x - 6, ar.y + ar.h / 2, cu, { col: GOLD.lit, w: 2, t }); caps(ctx, 'LINE 2 · ALREADY EXISTS', 150, ar.y + ar.h / 2 + 8, cu, { size: 22, col: GOLD.lit }); }
  // B.02 hundreds of companies: a field of small blocks · B.03 they gather into one card
  const gat = K.quartIO(span(t, tTo - .2, tBe + .4));
  const fa = 1 - span(gat, .75, 1);
  if (fa > 0) {
    ctx.save();
    for (const b of FIELD) {
      const u = span(t, tSp - .4 + b.d * 1.3, tSp + .1 + b.d * 1.3); if (u <= 0) continue;
      const gx = lerp(b.x, ACARD.x - 8, gat * (0.7 + .3 * b.d) / 1), gy = lerp(b.y, ACARD.y, gat), k = expoOut(u);
      ctx.globalAlpha = k * fa * (.55 + .45 * Math.sin(t * .9 + b.d * 9) ** 2);
      ctx.fillStyle = mixHex(K.STEM.deep, K.STEM.base, b.d); ctx.fillRect(gx, gy - b.h * k, b.w * (1 - gat * .6), b.h * k);
    }
    ctx.restore();
  }
  caps(ctx, 'SPREAD ACROSS HUNDREDS OF COMPANIES', 120, 740, span(t, tCo - .3, tCo + .3) * (1 - span(t, tTo - .3, tTo + .1)), { size: 22, col: K.STEM.lit });
  const cardU = span(t, tBe - .4, tBe + .5);
  if (cardU > 0) {
    K.halo(ctx, ACARD.x, ACARD.y, ACARD.w * .9, .25 * cardU, GOLD.base, P.core1);
    K.paper(ctx, t, { ...ACARD, rot: -.015, u: cardU, head: 'CHILD ACCOUNT', sub: 'U.S. STOCK INDEX FUND · "TRUMP ACCOUNT"', rows: [['FOR', 'AN AMERICAN CHILD']] });
    K.thread(ctx, ACARD.x + ACARD.w / 2 + 6, ACARD.y - 20, ar.x - 6, ar.y + ar.h / 2, span(t, tAm - .2, tAm + .6), { col: K.STEM.lit, w: 2, t });
  }
  return geo;
}
// MR1 (c03 B.14 → c04 C.01): the gold ? at the end of the gap [x, baseline y, size]; its optical centre ≈ (x, y − .36·size) is where the
// oil platform light of Maricá sits after the hard cut.
export const MR1_AT = [1590, 470, 150];
export const MR1_LIGHT = [MR1_AT[0], MR1_AT[1] - MR1_AT[2] * .36];

// ---------------------------------------------------------------- the slow push (nothing ever stands still): a breathing zoom over a whole
// shot about (cx, cy). Carrier rects / iris centres of a pushed shot go through pushRect / pushC with the same k (as functions of t).
export const pushK = (t, s, amt = .035) => 1 + amt * sineIO(span(t, s.a - .4, s.b + .4));
export function push(ctx, t, s, amt = .035, cx = 960, cy = 540) { const k = pushK(t, s, amt); ctx.translate(cx, cy); ctx.scale(k, k); ctx.translate(-cx, -cy); return k; }
export const pushRect = ([x, y, w, h], k, cx = 960, cy = 540) => [cx + (x - cx) * k, cy + (y - cy) * k, w * k, h * k];
export const pushC = ([x, y, r], k, cx = 960, cy = 540) => [cx + (x - cx) * k, cy + (y - cy) * k, r * k];
