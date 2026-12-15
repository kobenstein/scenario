// Film 99 · B3's own helpers for c08–c10 (builders import lib/f99_kit.mjs and never edit it; this file is B3's). Same rules as the kit:
// pure functions of t, seeded randomness only, no canvas created per frame, never setTransform / resetTransform, no red, no logos, no faces.
import * as K from './f99_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, capsW, measure, drift, prng, halo, rad, lin, T,
  GOLD, CYAN, STEEL, INK, PAPER, NIGHT, SUN, VIOLET, COLD, AMBER, back } = K;

// ---------------------------------------------------------------- shared (the same helpers as scenes/c01.mjs, so c10 moves like c01)
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1, col }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, o.col ? { col: o.col } : {}); xx += ws[i]; });
}
// a camera that centres (cx, cy) of a world drawn in its own space, zoom z: screen = (W/2 + (x - cx) z, H/2 + (y - cy) z)
export const camApply = (ctx, c) => { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.cx, -c.cy); };
export const camPt = (c, x, y) => [W / 2 + (x - c.cx) * c.z, H / 2 + (y - c.cy) * c.z];
export const camRect = (c, x, y, w, h) => { const p = camPt(c, x, y); return [p[0], p[1], w * c.z, h * c.z]; };
// keyframed camera: keys [{ t, z, cx, cy (numbers or fn(t)) }]; each key glides in over d seconds (sineIO), starting .45 s before its time
export function camKeys(keys, d = 1.3) {
  const v = (x, t) => (typeof x === 'function' ? x(t) : x);
  return (t) => { let z = v(keys[0].z, t), cx = v(keys[0].cx, t), cy = v(keys[0].cy, t);
    for (let i = 1; i < keys.length; i++) { const k = keys[i], e = sineIO(span(t, k.t - .45, k.t - .45 + (k.d ?? d))); if (e <= 0) break; z = Math.exp(lerp(Math.log(z), Math.log(v(k.z, t)), e)); cx = lerp(cx, v(k.cx, t), e); cy = lerp(cy, v(k.cy, t), e); }
    return { z: z * (1 + .006 * Math.sin(t * .4)), cx: cx + drift(t, 6, 1), cy: cy + drift(t, 4, 3) }; };
}
// a small caps label that rises on t0 and sinks after t1 (screen space)
export function lab(ctx, t, txt, x, y, t0, t1, o = {}) {
  const k = span(t, t0 - .1, t0 + .35) * (t1 == null ? 1 : 1 - span(t, t1, t1 + .4)); if (k <= 0) return 0;
  caps(ctx, txt, x, y, k, { size: o.size ?? 26, col: o.col || P.cream, align: o.align, spacing: o.spacing ?? .26 }); return k;
}
// a soft night shade under type that has to sit over light (keeps it readable)
export function shade(ctx, x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.fillStyle = rad(ctx, x, y, r, [[0, rgba(P.night0, .55 * a)], [.6, rgba(P.night0, .3 * a)], [1, rgba(P.night0, 0)]]); ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }

// ======================================================================= c08 · the S&P 500 index disc (4.13–4.18)
// SPY holdings 10 DEC 2026 (State Street; faktencheck): Apple 8.18 · Microsoft 5.38 · Alphabet 4.72 · Amazon 4.03 · Meta 2.35 · Tesla 1.61 ·
// Nvidia 4.99 = 31.26 % (Nvidia last = the right-most wedge, the chart's leader starts there). No names, no logos on the wedges.
export const GIANTS = [8.18, 5.38, 4.72, 4.03, 2.35, 1.61, 4.99];
const GSUM = GIANTS.reduce((a, b) => a + b, 0);
export const GIANT_SPAN = Math.PI * 2 * GSUM / 100;                       // ≈ 1.964 rad, centred on 12 o'clock
export const G0 = -Math.PI / 2 - GIANT_SPAN / 2, G1 = -Math.PI / 2 + GIANT_SPAN / 2;
const GANG = (() => { const out = []; let a = G0; for (const g of GIANTS) { const s = Math.PI * 2 * g / 100; out.push([a, a + s]); a += s; } return out; })();
// the other ~490 companies as 64 wedges of falling size (seeded), filling the remaining 68.74 %
const OTHERS = (() => { const r = prng(5003), n = 64, ws = []; for (let i = 0; i < n; i++) ws.push(Math.pow(1 / (i + 4), .75) * (.7 + .6 * r())); const s = ws.reduce((a, b) => a + b, 0), out = []; let a = G1;
  for (let i = 0; i < n; i++) { const d = (Math.PI * 2 - GIANT_SPAN) * ws[i] / s; out.push([a, a + d, .2 + .5 * r()]); a += d; } return out; })();
// indexDisc(ctx, x, y, r, t, o): THE S&P 500 as a disc of company wedges (pale steel on night blue). o { u 0..1 (draws in), lit [7] 0..1 (each
//   giant lights gold), drop 0..1 (the seven sink toward the centre and cool), hollow 0..1 (dashed outline where they stood), gold 0..1
//   (overall gold of the seven, multiplied with lit), bracket 0..1 (a dashed arc outside the seven), a }
//   Returns { top: y of the seven's outer edge at 12 o'clock, nv: [x, y] (the Nvidia wedge, .8 r) }.
export function indexDisc(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1), drop = clamp(o.drop ?? 0), lit = o.lit || [], gold = o.gold ?? 1, res = { top: y - r * (1 - .4 * drop) };
  const nvA = (GANG[6][0] + GANG[6][1]) / 2, rd = r * (1 - .4 * drop); res.nv = [x + Math.cos(nvA) * rd * .8, y + Math.sin(nvA) * rd * .8];
  if (a <= 0 || u <= 0) return res;
  ctx.save(); ctx.globalAlpha *= a; const g0 = ctx.globalAlpha;
  halo(ctx, x, y, r * 1.6, .22 * u, STEEL.shade, STEEL.lit);
  ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, mixHex(NIGHT.d, STEEL.deep, .3)], [.7, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.arc(x, y, r * 1.02, 0, 7); ctx.fill();
  const gap = .010, wedge = (a0, a1, rr, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, rr, a0 + gap / 2, a1 - gap / 2); ctx.closePath(); ctx.fill(); };
  // the others: draw in clockwise from the seven (u), each a pale steel tone
  OTHERS.forEach(([a0, a1, k], i) => { const ap = clamp(u * 1.25 - i / OTHERS.length * .25); if (ap <= 0) return; ctx.globalAlpha = g0 * ap; wedge(a0, a1, r, mixHex(NIGHT.d, STEEL.shade, .25 + .5 * k)); });
  ctx.globalAlpha = g0;
  // the seven giants
  GANG.forEach(([a0, a1], i) => { const ap = clamp(u * 1.4 - .15); if (ap <= 0) return; const l = clamp(lit[i] ?? 0) * gold * (1 - .75 * drop);
    const base = mixHex(mixHex(NIGHT.edge, STEEL.base, .5), COLD.base, .5 * drop), col = mixHex(base, GOLD.base, .9 * l);
    ctx.globalAlpha = g0 * ap; wedge(a0, a1, rd, col);
    if (l > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = g0 * ap * .2 * l; wedge(a0, a1, rd * .98, GOLD.lit); ctx.restore(); } });
  ctx.globalAlpha = g0;
  // the hollow: where the seven stood before they sank
  const ho = clamp(o.hollow ?? 0); if (ho > 0) { ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(STEEL.lit, .55 * ho); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(G0) * rd, y + Math.sin(G0) * rd); ctx.arc(x, y, r, G0, G1); ctx.lineTo(x + Math.cos(G1) * rd, y + Math.sin(G1) * rd); ctx.stroke(); ctx.restore(); }
  // rim + hub
  ctx.strokeStyle = rgba(STEEL.lit, .55 * u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * 1.02, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(u)); ctx.stroke();
  ctx.fillStyle = NIGHT.a; ctx.beginPath(); ctx.arc(x, y, r * .16, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 1.5; ctx.stroke();
  // the bracket over the seven (dataviz: one highlight, direct label beside it)
  const br = clamp(o.bracket ?? 0); if (br > 0) { const rb = r * 1.1, e = sineIO(br), b0 = -Math.PI / 2 - GIANT_SPAN / 2 * e, b1 = -Math.PI / 2 + GIANT_SPAN / 2 * e;
    ctx.strokeStyle = rgba(GOLD.lit, .85 * clamp(br * 3)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, rb, b0, b1); ctx.stroke();
    for (const q of [b0, b1]) { ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * rb, y + Math.sin(q) * rb); ctx.lineTo(x + Math.cos(q) * (rb - 18), y + Math.sin(q) * (rb - 18)); ctx.stroke(); } }
  ctx.restore(); return res;
}
// the gold share as N thin slivers: from one compact slice (a0..a1) to N wedges spread evenly round the disc (spread 0..1)
export function slivers(ctx, x, y, r, t, o = {}) {
  const n = o.n ?? 18, a0 = o.a0 ?? -Math.PI / 2 - .45, a1 = o.a1 ?? -Math.PI / 2 + .45, sp = clamp(o.spread ?? 0), a = o.a ?? 1; if (a <= 0) return;
  const tot = a1 - a0, wEnd = tot / n; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const c0 = a0 + (i + .5) * tot / n, dist = Math.abs(i - (n - 1) / 2) / ((n - 1) / 2), e = sineIO(clamp(sp * 1.25 - dist * .25)), c1 = -Math.PI / 2 + (i - (n - 1) / 2) * (Math.PI * 2 / n);
    const c = lerp(c0, c1, e), hw = lerp(tot / n / 2, wEnd / 2 * .82, e) * (o.thin ?? 1), rr = r * (o.k ?? 1);
    const ri = rr * (o.inner ?? .2) * e; ctx.fillStyle = mixHex(GOLD.lit, GOLD.core, .25 + .2 * Math.sin(t * 1.4 + i)); ctx.beginPath(); ctx.arc(x, y, rr, c - hw, c + hw); ctx.arc(x, y, ri, c + hw, c - hw, true); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// THE NVIDIA CHART (4.16): one line, two labelled points, zero line, no invented path between them (dataviz: plot only the data you have).
//   Closing prices (Yahoo Finance, faktencheck): $228.38 on 30 SEP 2026 → $127.53 on 11 DEC 2026 = −44 %.
//   o { u (frame + zero line), line 0..1 (the line draws), p0, p1 (point labels), drop 0..1 (bracket + −44 %), weeks 0..1, a }
export const NV = { x0: 1160, x1: 1560, base: 660, v0: 228.38, v1: 127.53, max: 250, h: 330 };
export function nvChart(ctx, t, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0) return; const { x0, x1, base, v0, v1, max, h } = NV, y0 = base - v0 / max * h, y1 = base - v1 / max * h;
  ctx.save(); ctx.globalAlpha *= a;
  // zero line + axis labels
  ctx.fillStyle = rgba(STEEL.lit, .45 * u); ctx.fillRect(x0 - 50, base, (x1 - x0 + 110) * sineIO(u), 2);
  caps(ctx, '$0', x0 - 60, base + 6, u, { size: 16, col: INK.sub, align: 'right' });
  caps(ctx, 'NVIDIA · SHARE PRICE (US $)', x0 - 50, 286, u, { size: 24, col: P.cream, spacing: .2 });
  // the two points + the one straight line between them
  const L = clamp(o.line ?? 0), p0 = clamp(o.p0 ?? 0), p1 = clamp(o.p1 ?? 0);
  if (p0 > 0) { ctx.fillStyle = rgba(STEEL.lit, .25 * p0); ctx.fillRect(x0 - 1, y0, 2, base - y0); }
  if (L > 0) { const e = sineIO(L); ctx.strokeStyle = COLD.lit; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, e), lerp(y0, y1, e)); ctx.stroke(); }
  if (p1 > 0) { ctx.fillStyle = rgba(STEEL.lit, .25 * p1); ctx.fillRect(x1 - 1, y1, 2, base - y1); }
  const dot = (x, y, k) => { if (k <= 0) return; ctx.fillStyle = P.night0; ctx.beginPath(); ctx.arc(x, y, 9 * expoOut(k), 0, 7); ctx.fill(); ctx.fillStyle = COLD.lit; ctx.beginPath(); ctx.arc(x, y, 6.5 * expoOut(k), 0, 7); ctx.fill(); };
  dot(x0, y0, p0); dot(x1, y1, p1);
  big(ctx, '$228', x0, y0 - 24, 46, p0, { align: 'center', glow: false }); caps(ctx, '30 SEP 2026', x0, base + 36, p0, { size: 18, col: P.cream, align: 'center', spacing: .14 });
  big(ctx, '$128', x1, y1 + 60, 46, p1, { align: 'center', glow: false }); caps(ctx, '11 DEC 2026', x1, base + 36, p1, { size: 18, col: P.cream, align: 'center', spacing: .14 });
  // the drop: the old level (dashed) and a bracket down to the new one, −44 % beside it
  const d = clamp(o.drop ?? 0); if (d > 0) { const bx = x1 + 44, e = sineIO(d);
    ctx.save(); ctx.setLineDash([7, 7]); ctx.strokeStyle = rgba(STEEL.lit, .5 * clamp(d * 3)); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 14, y0); ctx.lineTo(lerp(x0 + 14, bx, e), y0); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = rgba(COLD.lit, .9 * clamp(d * 2 - .4)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx - 10, y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, lerp(y0, y1, e)); if (e > .98) ctx.lineTo(bx - 10, y1); ctx.stroke();
    big(ctx, '−44 %', bx + 26, (y0 + y1) / 2 + 34, 96, span(d, .35, 1) * (o.out ?? 1), { col: COLD.core }); }   // o.out sinks it (a glow under an alpha fade would stay: canvas shadows ignore globalAlpha)
  caps(ctx, 'IN TEN WEEKS', x1 + 72, (y0 + y1) / 2 + 80, clamp(o.weeks ?? 0), { size: 24, col: COLD.lit, spacing: .26 });
  ctx.restore();
}

// ======================================================================= c08 · the build (4.20–4.24): pedestal, the two supports, the envelope
// pedestal(ctx, x, top, w, h, t, o): a stone block (warm grey stone, pale steel light), engraved BASIC PENSION; o { a, glow 0..1, text 0..1, line 0..1 }
export function pedestal(ctx, x, top, w, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const stone = mixHex(STEEL.deep, PAPER.edge, .32), lit = mixHex(stone, STEEL.lit, .35);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(x, top + h + 6, w * .56, 16, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, top, x + w / 2, top + h, [[0, mixHex(lit, GOLD.lit, .12)], [.55, stone], [1, mixHex(stone, NIGHT.a, .45)]]); ctx.beginPath(); ctx.roundRect(x - w / 2, top, w, h, 6); ctx.fill();
  ctx.fillStyle = mixHex(lit, P.cream, .2); ctx.beginPath(); ctx.roundRect(x - w / 2 - 14, top - 14, w + 28, 18, 4); ctx.fill();   // the cap stone
  const r = prng(41); ctx.fillStyle = rgba(P.night0, .14); for (let i = 0; i < 70; i++) ctx.fillRect(x - w / 2 + r() * w, top + 8 + r() * (h - 14), 2, 2);   // stone grain (fixed)
  const tx = clamp(o.text ?? 1); if (tx > 0) { const fs = Math.round(h * .3); T(ctx, 'BASIC PENSION', x + 1.5, top + h * .64 + 1.5, { size: fs, weight: 600, col: rgba(P.cream, .55), align: 'center', spacing: .3, a: tx }); T(ctx, 'BASIC PENSION', x, top + h * .64, { size: fs, weight: 600, col: mixHex(NIGHT.a, P.night0, .5), align: 'center', spacing: .3, a: tx }); }
  const g = clamp(o.glow ?? 0); if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .22 * g); ctx.beginPath(); ctx.roundRect(x - w / 2 - 14, top - 14, w + 28, h + 14, 6); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = rgba(GOLD.lit, .55 + .45 * g); ctx.fillRect(x - w / 2 - 14, top - 15, w + 28, 3);   // the lit top edge (becomes the path)
  ctx.restore();
}
// slipStack(ctx, x, bottom, w, n, t, o): a stack of pay slips seen from the front (PAYCHECKS): n layers (fractional: the top one rises in),
//   cream sheets with the gold strip of the pay slip. o { a, glow 0..1 }
export function slipStack(ctx, x, bottom, w, n, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || n <= 0) return; const lh = 12; ctx.save(); ctx.globalAlpha *= a; const g0 = ctx.globalAlpha;
  for (let i = 0; i < Math.ceil(n); i++) { const k = clamp(n - i), y = bottom - (i + 1) * lh + (1 - expoOut(k)) * -18, dx = Math.sin(i * 2.3) * 4 + drift(t, .6, i);
    ctx.globalAlpha = g0 * clamp(k * 2);
    ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(x - w / 2 + dx + 3, y + 3, w, lh - 3);
    ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(x - w / 2 + dx, y, w, lh - 3, 2); ctx.fill();
    ctx.fillStyle = GOLD.base; ctx.fillRect(x - w / 2 + dx, y, w * .07, lh - 3); }
  ctx.globalAlpha = g0;
  const g = clamp(o.glow ?? 0); if (g > 0) halo(ctx, x, bottom - n * lh / 2, w * 1.1, .5 * g, GOLD.lit, GOLD.core);
  ctx.restore();
}
// THE PATH LINE (c08 → c09): the pedestal's lit top edge run out to the frame's edges (lo 0..1); both shots draw it with this, so the seam is
//   the same picture. PATH_Y = the line's top (the pedestal's top edge sits there).
export const PATH_Y = 660;
export function pathLine(ctx, lo, o = {}) {
  const hw = (o.pw ?? 800) / 2 + 14, x0 = lerp(960 - hw, -60, lo), x1 = lerp(960 + hw, W + 60, lo), a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = GOLD.lit; ctx.fillRect(x0, PATH_Y, x1 - x0, 3); halo(ctx, 960, PATH_Y, 700 * (.5 + .5 * lo), .18 * lo, GOLD.lit, GOLD.core); ctx.restore();
}

// ======================================================================= c09 · people sitting (the care home 2040), the tank, the house camera
// armchair(ctx, x, y, w, t, o): a soft armchair (front view, warm muted cloth), feet on the floor y. o { a, col }
export function armchair(ctx, x, y, w, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || mixHex(VIOLET.b, GOLD.shade, .28), dk = mixHex(col, NIGHT.a, .45), h = w * 1.05;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(x, y, w * .62, w * .06, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x - w / 2, y - h, x + w / 2, y, [[0, mixHex(col, GOLD.lit, .12)], [1, dk]]); ctx.beginPath(); ctx.roundRect(x - w * .42, y - h, w * .84, h * .72, w * .14); ctx.fill();   // back
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w * .46, y - h * .42, w * .92, h * .22, w * .06); ctx.fill();                                                                       // seat
  for (const s of [-1, 1]) { ctx.fillStyle = mixHex(col, s < 0 ? GOLD.lit : NIGHT.a, .18); ctx.beginPath(); ctx.roundRect(x + s * w * .5 - w * .12, y - h * .58, w * .24, h * .42, w * .08); ctx.fill(); ctx.fillStyle = dk; ctx.fillRect(x + s * w * .4 - 4, y - h * .18, 8, h * .18); }
  ctx.restore();
}
// seated(ctx, x, y, h, t, o): a person sitting on a chair, front view (h = floor → top of the head), faceless. o { kind 'resident' | 'carer',
//   hair, lean (rad, toward dir), dir ±1, look, a, light ±1, cup (a cup in the lap) }. Returns { head: [x, y, r], hand: [x, y] (the dir side) }
export function seated(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return {}; const dir = o.dir ?? 1, carer = o.kind === 'carer', light = o.light ?? 1;
  const body = carer ? mixHex(P.ind2, P.blue0, .35) : mixHex(P.ind2, VIOLET.b, .4), lit = mixHex(body, carer ? GOLD.lit : P.blue0, carer ? .28 : .5), shadeC = mixHex(body, P.night0, .45);
  const hair = o.hair || (carer ? '#0d1236' : '#d9d5e8'), seatY = y - h * .36, br = drift(t, h * .004, x * .013);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((o.lean ?? 0) * dir * .5); ctx.translate(-x, -y);
  // lower legs + feet
  ctx.fillStyle = shadeC; for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(x + s * h * .07 - h * .035, seatY + h * .02, h * .07, y - seatY - h * .03, h * .02); ctx.fill(); ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(x + s * h * .075, y - h * .012, h * .05, h * .018, 0, 0, 7); ctx.fill(); ctx.fillStyle = shadeC; }
  // lap (thighs toward us) + torso (a coat), shoulders
  ctx.fillStyle = lin(ctx, x - h * .2, 0, x + h * .2, 0, [[0, light > 0 ? shadeC : lit], [1, light > 0 ? lit : shadeC]]);
  ctx.beginPath(); ctx.roundRect(x - h * .16, seatY - h * .05, h * .32, h * .12, h * .05); ctx.fill();
  const sy = y - h * .66 - br; ctx.beginPath(); ctx.moveTo(x - h * .15, seatY + h * .02); ctx.quadraticCurveTo(x - h * .17, sy + h * .06, x - h * .12, sy); ctx.lineTo(x + h * .12, sy); ctx.quadraticCurveTo(x + h * .17, sy + h * .06, x + h * .15, seatY + h * .02); ctx.closePath(); ctx.fill();
  // arms resting toward the lap (the dir arm a little forward, for a cup or a hand on the armrest)
  ctx.strokeStyle = mixHex(body, P.night0, .2); ctx.lineCap = 'round'; ctx.lineWidth = h * .055;
  for (const s of [-1, 1]) { const fwd = s === dir ? .05 : 0; ctx.beginPath(); ctx.moveTo(x + s * h * .13, sy + h * .04); ctx.quadraticCurveTo(x + s * h * .19, seatY - h * .12, x + s * h * (.08 + fwd), seatY - h * .03); ctx.stroke(); }
  const hand = [x + dir * h * .13, seatY - h * .03];
  if (o.cup) { ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.roundRect(hand[0] - h * .03, hand[1] - h * .07, h * .06, h * .07, h * .01); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .25); ctx.lineWidth = 1.5; ctx.beginPath(); for (let k = 0; k < 8; k++) ctx.lineTo(hand[0] + Math.sin(t * 2 + k * .7 + x) * 3, hand[1] - h * .08 - k * h * .02); ctx.stroke(); }
  // neck, head (faceless), hair (a bun)
  const hy = sy - h * .1 - (o.look ?? 0) * h * .01, hr = h * .075;
  ctx.fillStyle = shadeC; ctx.fillRect(x - h * .025, sy - h * .04, h * .05, h * .05);
  ctx.fillStyle = mixHex(P.shade0, P.night1, .5); ctx.beginPath(); ctx.arc(x + dir * h * .01, hy, hr, 0, 7); ctx.fill();
  ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(x + dir * h * .01, hy - hr * .25, hr * 1.02, Math.PI * 1.02, Math.PI * 1.98); ctx.fill(); ctx.beginPath(); ctx.arc(x - dir * hr * .2, hy - hr * 1.05, hr * .42, 0, 7); ctx.fill();
  // rim light (warm for people)
  ctx.strokeStyle = rgba(mixHex(GOLD.lit, P.cream, .3), .55); ctx.lineWidth = Math.max(1.5, h * .008); ctx.beginPath(); ctx.arc(x + dir * h * .01, hy, hr, -1.2 * light, .2 * light, light < 0); ctx.stroke();
  ctx.restore(); return { head: [x, hy, hr], hand };
}
// tank(ctx, x, y, w, h, t, o): THE TRUST FUND as a tank (the gauge of 1.18 in the scenario): a level in pale steel, an EMPTY mark at the
//   bottom. (x, y) = top-left. o { u (rises), level 0..1, a }
export function tank(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const lv = clamp(o.level ?? .3) * (1 + .01 * Math.sin(t * 2.2)), e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= a * clamp(u * 3); ctx.translate(0, (1 - e) * 30);
  ctx.fillStyle = rgba(NIGHT.a, .85); ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .2); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .2); ctx.clip();
  const ly = y + h - h * lv; ctx.fillStyle = lin(ctx, 0, ly, 0, y + h, [[0, rgba(STEEL.lit, .85)], [1, rgba(STEEL.shade, .85)]]); ctx.fillRect(x, ly, w, h * lv);
  ctx.fillStyle = rgba(STEEL.core, .7); ctx.fillRect(x, ly, w, 2); ctx.restore();
  ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .2); ctx.stroke();
  ctx.setLineDash([4, 4]); ctx.strokeStyle = rgba(STEEL.lit, .6); ctx.beginPath(); ctx.moveTo(x - 10, y + h - 6); ctx.lineTo(x + w + 10, y + h - 6); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
}
// c10 S10a (6.01–6.02, the same moves as c01 S2): the helper's way up the stairs with the groceries and the house camera that follows it.
// c09's last carrier lands on HS.win in this camera (616.0–617.75): its first key must stay { z .8, cx 960, cy 540 }.
export function house10(Tm, R) {
  const t0 = R['6.01'], tGr = Tm.G('The groceries', 0, t0 - .5), tOwn = Tm.G('own', 0, tGr);
  const up0 = t0 + .5, up1 = tOwn - .4, toDoor = up1 + .5;
  const helperAt = (t) => {
    if (t < up1) { const p = K.HS.stairAt(lerp(.35, 1, sineIO(span(t, up0, up1)))); return { x: p[0], y: p[1], step: t > up0 ? t * 7 : null, dir: 1 }; }
    const e = sineIO(span(t, up1, toDoor)); return { x: lerp(705, 722, e), y: 470, step: e < 1 ? t * 7 : null, dir: 1 }; };
  const cam = camKeys([
    { t: 0, z: .8, cx: 960, cy: 540 },
    { t: tGr, z: 1.3, cx: (t) => helperAt(t).x + 160, cy: (t) => helperAt(t).y - 120, d: 1.5 },
    { t: up1 - .3, z: 1.22, cx: 990, cy: 365, d: 1.5 },
  ]);
  return { cam, helperAt, up0, up1, toDoor };
}
export const houseCam10 = (Tm, R) => house10(Tm, R).cam;
// the subscribe light (c10 6.12; the same idea as subscribe 1 in c05): a park lamp by the path, foot (x, y), height h; o { on 0..1 }
export function lamp(ctx, x, y, h, t, o = {}) {
  const on = clamp(o.on ?? 0), ly = y - h;
  ctx.fillStyle = mixHex(NIGHT.a, VIOLET.a, .3); ctx.fillRect(x - 4, ly, 8, h); ctx.fillRect(x - 16, y - 8, 32, 8);
  ctx.fillStyle = mixHex(NIGHT.b, VIOLET.a, .4); ctx.beginPath(); ctx.moveTo(x - 22, ly - 4); ctx.lineTo(x + 22, ly - 4); ctx.lineTo(x + 12, ly - 22); ctx.lineTo(x - 12, ly - 22); ctx.closePath(); ctx.fill();
  if (on > 0) { halo(ctx, x, ly + 6, 130 + 30 * on, .65 * on * (1 + .04 * Math.sin(t * 1.3)), SUN.hot, SUN.core);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly, 0, y, [[0, rgba(SUN.hot, .2 * on)], [1, rgba(SUN.hot, 0)]]); ctx.beginPath(); ctx.moveTo(x - 14, ly + 4); ctx.lineTo(x + 14, ly + 4); ctx.lineTo(x + 70, y); ctx.lineTo(x - 70, y); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = mixHex(mixHex(NIGHT.d, SUN.deep, .3), SUN.core, on * .85); ctx.beginPath(); ctx.ellipse(x, ly + 2, 14, 9, 0, 0, 7); ctx.fill();
  return [x, ly + 2];
}
// a cup seen from above (the table top of c10 S10b)
export function cupTop(ctx, x, y, r, t) {
  ctx.fillStyle = rgba(P.night0, .3); ctx.beginPath(); ctx.arc(x + r * .15, y + r * .2, r * 1.04, 0, 7); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = mixHex(GOLD.shade, P.night0, .45); ctx.beginPath(); ctx.arc(x, y, r * .74, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(GOLD.lit, .16 + .04 * Math.sin(t * 1.1)); ctx.beginPath(); ctx.arc(x - r * .2, y - r * .22, r * .22, 0, 7); ctx.fill();
  ctx.strokeStyle = PAPER.body; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.arc(x + r * 1.18, y, r * .3, -1.2, 1.2); ctx.stroke();
}
// the kit's iris (base_kit), with a soft start: its first frame shows B inside the round object at full strength (a POP in smooth.py);
// here the dark and B inside the circle come up over the first part of u (o.fade, .18). No rim (a shadowed rim ignores alpha and pops).
// Use as { k: 'fn', fn: irisSoft((t) => [cx, cy, r0], { pushA }) }.
export function irisSoft(getC, o = {}) {
  return (ctx, u, dA, dB, t) => {
    const [cx, cy, r0] = typeof getC === 'function' ? getC(t) : getC, e = quartIO(clamp(u));
    const R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e));
    const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); dA(ctx); ctx.restore();
    const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
    ctx.save(); ctx.globalAlpha *= K.smooth(span(u, 0, o.fade ?? .18)); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H);
    ctx.transform(k, 0, 0, k, bx - W / 2 * k, by - H / 2 * k); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  };
}
