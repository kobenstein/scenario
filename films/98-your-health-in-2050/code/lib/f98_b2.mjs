// Film 98 · B2's own helpers for c05 / c06 / c07 (on top of lib/f98_kit.mjs; never edited by others).
// Same rules as the kit: pure functions of t, seeded randomness only, no setTransform, design space 1920×1080, nothing important below y 860.
// Parts: sayLine / landIn / zoomAt / ease (as in c01) · coin, coinStack · meter · months (12 month cells with ticks) · loaf · balance ·
// house · kenya polygon + inside test · sketchOf (draws a picture as a pencil outline: Akinyi is fiction) · bubble · flatCard ·
// akinyiKneel (Akinyi crouched beside a child; the kit's headscarf sits too high in the 'sit' pose) · lyingChild · quoteB2 (Q1 with the
// attribution of faktencheck: "former Minister of Health, Rwanda · RCSI, Nov 2025").
import { createCanvas } from '@napi-rs/canvas';
import * as K from './f98_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, measure, halo, lin, rad, prng, T, wrap, rise, maskLine,
  GOLD, CYAN, INK, STEEL, CAPS, AMBER, NIGHT, PAPER, COLD } = K;

export const ease = (t, a, b) => sineIO(span(t, a, b));
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// "land inside an object": at k = 1 the point (gx, gy) sits at the frame centre, scaled Z; at k = 0 the shot is at rest
// the zoom runs in log space (an even perceived speed) and the point's screen offset shrinks linearly with k: no burst at the low zooms
export const landIn = (ctx, k, Z, gx, gy) => { const z = Math.exp(Math.log(Z) * k), f = 1 - (1 - k) / z; ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-lerp(W / 2, gx, f), -lerp(H / 2, gy, f)); };
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}

// ---------------------------------------------------------------- money
// coin(ctx, x, y, r, t, o): a gold coin. o.tilt 1 = face on (a disc with a rim and an inner ring), .3 = lying flat (an ellipse with its edge)
export function coin(ctx, x, y, r, t, o = {}) {
  const tl = o.tilt ?? .32, a = o.a ?? 1; if (a <= 0 || r <= 0) return; const th = r * .16 * (1 - tl * .7);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) halo(ctx, x, y, r * 2.4, .35 * o.glow, rgba(CAPS.lit, 1), CAPS.core);
  ctx.fillStyle = CAPS.deep; ctx.beginPath(); ctx.ellipse(x, y + th, r, r * tl, 0, 0, 7); ctx.fill(); ctx.fillRect(x - r, y, r * 2, th);
  ctx.fillStyle = lin(ctx, x - r, y - r * tl, x + r, y + r * tl, [[0, CAPS.hot], [.5, CAPS.lit], [1, CAPS.base]]); ctx.beginPath(); ctx.ellipse(x, y, r, r * tl, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(CAPS.shade, .55); ctx.lineWidth = Math.max(1, r * .07); ctx.beginPath(); ctx.ellipse(x, y, r * .74, r * .74 * tl, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
// coinStack(ctx, x, base, n, r, t, o): n coins lying flat, stacked up from y = base; o.u 0..1 (coins drop in one by one), o.a
export function coinStack(ctx, x, base, n, r, t, o = {}) {
  const u = clamp(o.u ?? 1), th = r * .2, rr = prng(o.seed ?? 4); if (u <= 0) return base;
  const k = u * n; let top = base;
  for (let i = 0; i < n; i++) { const dx = (rr() - .5) * r * .12, f = clamp(k - i); if (f <= 0) break; const drop = (1 - expoOut(f)) * 80; coin(ctx, x + dx, base - i * th - drop, r, t, { tilt: .3, a: (o.a ?? 1) * clamp(f * 3) }); top = base - i * th; }
  return top;
}

// ---------------------------------------------------------------- explainer parts
// meter(ctx, x, y, w, t, o): a flat horizontal meter (dataviz: one hue). o { u (in), v 0..1 (fill), col, label (caps above), val (serif, right) , a }
export function meter(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const h = o.h ?? 30, col = o.col || GOLD.lit, v = clamp(o.v ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1);
  if (o.label) caps(ctx, o.label, x, y - 22, u, { size: o.size ?? 24, col: o.lcol || P.cream, spacing: .16 });
  ctx.fillStyle = rgba(STEEL.base, .2); ctx.beginPath(); ctx.roundRect(x, y, w * sineIO(u), h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .45); ctx.lineWidth = 2; ctx.stroke();
  if (v > 0) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, w * v), h, h / 2); ctx.fill(); halo(ctx, x + w * v, y + h / 2, 70, .3 * v, rgba(col, 1), GOLD.core); }
  if (o.val) T(ctx, o.val, x + w + 26, y + h * .92, { size: 46, serif: true, col: o.vcol || P.cream, a: clamp(u * 2) });
  ctx.restore();
}
const MON = 'JFMAMJJASOND';
// months(ctx, t, o): 12 month cells in a row (a year of pay days). o { x, y (top left), w (whole row), h (cell), u (in, cells grow left→right),
//   ticks [12 × 0..1] (a gold tick lands in the cell), miss [indices drawn as empty dashed cells], col (tick colour), cold (steel look), a }
//   Returns the cell centres.
export function months(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), n = 12, gap = o.gap ?? 14, cw = ((o.w ?? 1400) - gap * (n - 1)) / n, ch = o.h ?? cw, x0 = o.x ?? 260, y0 = o.y ?? 400, res = [];
  const miss = new Set(o.miss || []), col = o.col || GOLD.lit;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) {
    const k = clamp(u * (n * .35 + 1) - i * .35); const cx = x0 + i * (cw + gap), e = expoOut(k); res.push([cx + cw / 2, y0 + ch / 2]); if (k <= 0) continue;
    ctx.save(); ctx.globalAlpha *= clamp(k * 3); ctx.translate(cx + cw / 2, y0 + ch / 2); ctx.scale(e, e);
    const tk = clamp((o.ticks || [])[i] ?? 0), ms = miss.has(i);
    ctx.fillStyle = ms ? rgba(NIGHT.a, .6) : mixHex(o.cold ? NIGHT.c : NIGHT.d, GOLD.shade, .5 * tk); ctx.beginPath(); ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 10); ctx.fill();
    if (ms) { ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(STEEL.base, .6); } else ctx.strokeStyle = rgba(tk > 0 ? col : STEEL.lit, .35 + .5 * tk);
    ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
    if (tk > 0) { halo(ctx, 0, 0, cw * .9, .25 * tk, rgba(col, 1), GOLD.core); K.uiCheck(ctx, 0, -ch * .04, cw * .5, col, tk); }
    if (ms) { ctx.fillStyle = rgba(STEEL.base, .55); ctx.fillRect(-cw * .18, -1.5, cw * .36, 3); }
    ctx.restore();
    T(ctx, MON[i], cx + cw / 2, y0 + ch + 34, { size: 22, weight: 600, col: INK.sub, align: 'center', a: clamp(k * 2) });
  }
  ctx.restore(); return res;
}
// loaf(ctx, x, y, w, t, o): a loaf of bread (bottom centre x, y), warm crust, three scores.
export function loaf(ctx, x, y, w, t, o = {}) {
  const h = w * .46, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .4); ctx.beginPath(); ctx.ellipse(x + w * .04, y + 3, w * .52, w * .05, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y - h, x, y, [[0, mixHex(AMBER.lit, '#fff0d0', .2)], [.55, AMBER.base], [1, AMBER.shade]]);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.bezierCurveTo(x - w * .56, y - h * .7, x - w * .34, y - h * 1.02, x, y - h); ctx.bezierCurveTo(x + w * .34, y - h * 1.02, x + w * .56, y - h * .7, x + w / 2, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.deep, .55); ctx.lineWidth = Math.max(2, w * .025); ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { const sx = x + i * w * .22; ctx.beginPath(); ctx.moveTo(sx - w * .07, y - h * .45); ctx.quadraticCurveTo(sx, y - h * .82, sx + w * .08, y - h * .78); ctx.stroke(); }
  ctx.fillStyle = rgba('#ffffff', .18); ctx.beginPath(); ctx.ellipse(x - w * .12, y - h * .78, w * .22, h * .1, -.15, 0, 7); ctx.fill();
  ctx.restore();
}
// balance(ctx, t, o): a balance scale. o { x, y (pivot), L (beam), tilt (rad, + = right side down), drop 0..1 (stand and pans fall away),
//   hang (string length), left(ctx, x, y) / right(ctx, x, y) draw what lies on each pan (x, y = pan centre top), a }. Returns beam ends.
export function balance(ctx, t, o = {}) {
  const x = o.x ?? 960, y = o.y ?? 330, L = o.L ?? 760, tl = o.tilt ?? 0, dr = clamp(o.drop ?? 0), hg = o.hang ?? 190, ed = expoOut(dr) * 0 + dr * dr;
  const ex = Math.cos(tl) * L / 2, ey = Math.sin(tl) * L / 2, ends = [[x - ex, y - ey], [x + ex, y + ey]];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  // stand (falls away with drop)
  ctx.save(); ctx.globalAlpha *= 1 - dr; ctx.translate(0, ed * 500);
  ctx.fillStyle = lin(ctx, x - 20, 0, x + 20, 0, [[0, NIGHT.edge], [1, NIGHT.b]]); ctx.fillRect(x - 9, y, 18, (o.base ?? 760) - y);
  ctx.beginPath(); ctx.ellipse(x, o.base ?? 760, 130, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(x - 128, (o.base ?? 760) - 2, 256, 2);
  ctx.restore();
  // pans
  ends.forEach(([px, py], i) => {
    ctx.save(); ctx.globalAlpha *= 1 - dr; ctx.translate(0, ed * (620 + i * 80));
    const by = py + hg, sw = .03 * Math.sin(t * 1.3 + i);
    ctx.translate(px, py); ctx.rotate(sw); ctx.translate(-px, -py);
    ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 110, by); ctx.moveTo(px, py); ctx.lineTo(px + 110, by); ctx.stroke();
    ctx.fillStyle = lin(ctx, 0, by, 0, by + 26, [[0, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.moveTo(px - 130, by); ctx.lineTo(px + 130, by); ctx.quadraticCurveTo(px + 100, by + 34, px, by + 34); ctx.quadraticCurveTo(px - 100, by + 34, px - 130, by); ctx.fill();
    const f = i ? o.right : o.left; if (f) f(ctx, px, by);
    ctx.restore();
  });
  // beam + pivot (stays: it becomes the strip)
  ctx.strokeStyle = lin(ctx, ends[0][0], 0, ends[1][0], 0, [[0, GOLD.base], [.5, GOLD.lit], [1, GOLD.base]]); ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(...ends[0]); ctx.lineTo(...ends[1]); ctx.stroke();
  ctx.fillStyle = GOLD.core; ctx.beginPath(); ctx.arc(x, y, 12 * (1 - dr), 0, 7); ctx.fill();
  ctx.restore(); return ends;
}
// house(ctx, x, y, s, col, a): a small house glyph (bottom centre x, y; height s): one household
export function house(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x - s * .42, y); ctx.lineTo(x - s * .42, y - s * .55); ctx.lineTo(x, y - s * .95); ctx.lineTo(x + s * .42, y - s * .55); ctx.lineTo(x + s * .42, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.night0, .55); ctx.fillRect(x - s * .1, y - s * .32, s * .2, s * .32); ctx.restore();
}
// the Kenya outline as the kit draws it (same points), for dots inside it
const KENYA = [[.36, 0], [.5, .02], [.62, .1], [.78, .08], [.98, .04], [.86, .3], [.88, .62], [.74, .74], [.66, .9], [.6, 1], [.44, .86], [.14, .66], [.06, .6], [.1, .42], [0, .3], [.08, .16], [.18, .02]];
export const kenyaPt = (x, y, s, fx, fy) => [x - s * .88 / 2 + fx * s * .88, y - s / 2 + fy * s];
export function insideKenya(fx, fy) { let c = false; for (let i = 0, j = KENYA.length - 1; i < KENYA.length; j = i++) { const [xi, yi] = KENYA[i], [xj, yj] = KENYA[j]; if ((yi > fy) !== (yj > fy) && fx < (xj - xi) * (fy - yi) / (yj - yi) + xi) c = !c; } return c; }
export const KDOTS = (() => { const r = prng(98), out = []; while (out.length < 190) { const fx = r(), fy = r(); if (insideKenya(fx, fy) && insideKenya(fx + .02, fy) && insideKenya(fx - .02, fy)) out.push([fx, fy, r()]); } return out; })();

// ---------------------------------------------------------------- the pencil outline (4.10: Akinyi is fiction)
// sketchOf(ctx, k, draw, o): draws `draw(c)` (a picture in design coordinates) normally at k = 0 and as a cream pencil outline with a faint
// fill at k = 1 (in between: the colour drains). One pair of module-level canvases, no canvas per frame. o { box [x, y, w, h] (work area), col }
const SK = createCanvas(W, H), SKX = SK.getContext('2d'), SK2 = createCanvas(W, H), SKX2 = SK2.getContext('2d');
export function sketchOf(ctx, k, draw, o = {}) {
  k = clamp(k); if (k <= 0) { draw(ctx); return; }
  const [bx, by, bw, bh] = o.box || [0, 0, W, H];
  SKX.save(); SKX.clearRect(bx - 4, by - 4, bw + 8, bh + 8); SKX.beginPath(); SKX.rect(bx, by, bw, bh); SKX.clip(); draw(SKX); SKX.restore();
  SKX2.save(); SKX2.clearRect(bx - 4, by - 4, bw + 8, bh + 8); SKX2.globalCompositeOperation = 'source-over';
  for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-1.5, -1.5], [1.5, 1.5], [-1.5, 1.5], [1.5, -1.5]]) SKX2.drawImage(SK, bx, by, bw, bh, bx + dx, by + dy, bw, bh);
  SKX2.globalCompositeOperation = 'source-in'; SKX2.fillStyle = o.col || P.cream; SKX2.fillRect(bx - 4, by - 4, bw + 8, bh + 8);
  SKX2.globalCompositeOperation = 'destination-out'; SKX2.drawImage(SK, bx, by, bw, bh, bx, by, bw, bh); SKX2.restore();
  ctx.save(); ctx.globalAlpha *= 1 - .88 * k; ctx.drawImage(SK, bx, by, bw, bh, bx, by, bw, bh); ctx.restore();
  ctx.save(); ctx.globalAlpha *= .9 * k; ctx.drawImage(SK2, bx - 4, by - 4, bw + 8, bh + 8, bx - 4, by - 4, bw + 8, bh + 8); ctx.restore();
}

// ---------------------------------------------------------------- people
// akinyiKneel(ctx, x, y, h, o): Akinyi crouched beside a child (person 'sit' pose, long coat, her backpack on her back, the headscarf on her
//   head). o { dir, armR, look, a } → hands
export function akinyiKneel(ctx, x, y, h, o = {}) {
  const dir = o.dir ?? 1; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = mixHex(mixHex(P.blue1, GOLD.shade, .25), P.night0, .2); ctx.beginPath(); ctx.roundRect(x - dir * h * .2 - h * .1, y - h * .56, h * .2, h * .28, h * .05); ctx.fill();
  ctx.fillStyle = rgba(CAPS.lit, .7); ctx.fillRect(x - dir * h * .2 - h * .012, y - h * .5, h * .024, h * .07);
  const hands = K.person(ctx, x, y, h, { pose: 'sit', long: true, light: 1, back: .5, dir, armR: o.armR ?? [1.4, 1.65], look: o.look ?? 0 });
  const hx = x + dir * h * .075, hy = y - h * .545; ctx.fillStyle = mixHex(P.blue0, GOLD.shade, .35);
  ctx.beginPath(); ctx.ellipse(hx - dir * h * .005, hy - h * .02, h * .07, h * .058, 0, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hx - dir * h * .055, hy + h * .012, h * .03, h * .05, .3 * dir, 0, 7); ctx.fill();
  ctx.restore(); return hands;
}
// lyingChild(ctx, x, y, h, t, o): a small child lying on its back (feet at x, y; head toward -dir), breathing. o { dir (1: head left), a }
export function lyingChild(ctx, x, y, h, t, o = {}) {
  const dir = o.dir ?? 1; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(-dir * Math.PI / 2); ctx.scale(1, 1 + .015 * Math.sin(t * 2.2));
  // person() starts with a ground-shadow ellipse along its feet; turned 90 degrees it would stand up as a dark bar through the floor: skip it
  let skip = true; ctx.ellipse = function (...a) { if (skip) { skip = false; return; } return Object.getPrototypeOf(this).ellipse.apply(this, a); };
  try { K.person(ctx, 0, 0, h, { pose: 'stand', light: 1, back: .3, armR: [.25, .2], armL: [-.25, -.2] }); } finally { delete ctx.ellipse; }
  ctx.restore();
}
// bubble(ctx, x, y, w, h, dir, u, t, o): a plain speech bubble (no words: two or three wavy lines), the tail points down toward dir side
export function bubble(ctx, x, y, w, h, dir, u, t, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), col = o.col || P.cream; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 16); ctx.scale(.85 + .15 * e, .85 + .15 * e);
  ctx.fillStyle = rgba(col, .92); ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, h * .45); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-dir * w * .18, -2); ctx.lineTo(-dir * w * .34, h * .32); ctx.lineTo(-dir * w * .02, -2); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.ink2, .7); ctx.lineWidth = 3; ctx.lineCap = 'round';
  const n = o.lines ?? 2; for (let i = 0; i < n; i++) { const yy = -h + h * (i + 1) / (n + 1), lw = w * (.62 - i * .12); ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = -lw / 2 + lw * k / 20, wy = yy + 3 * Math.sin(k * 1.3 + t * 3 + i * 2); k ? ctx.lineTo(xx, wy) : ctx.moveTo(xx, wy); } ctx.stroke(); }
  ctx.restore();
}
// flatCard(ctx, x, y, w, h, u, o): a small cream index card (a part of the rule) with one caps line; o { text, rot, a, gold (rim 0..1) }
export function flatCard(ctx, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 40); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 12, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 8); ctx.fill();
  if (o.gold) { ctx.strokeStyle = rgba(GOLD.base, o.gold); ctx.lineWidth = 3; ctx.stroke(); }
  ctx.fillStyle = CAPS.base; ctx.fillRect(-w / 2, -h / 2, 10, h);
  T(ctx, o.text || '', 4, 10, { size: o.size ?? 24, weight: 700, col: PAPER.ink, align: 'center', spacing: .1 });
  ctx.restore();
}

// ---------------------------------------------------------------- Q1: the quote card with faktencheck's attribution
export const Q1META = { name: 'Agnes Binagwaho', role: 'FORMER MINISTER OF HEALTH, RWANDA', src: 'WRITTEN STATEMENT · RCSI · NOV 2025', warm: ['community', 'engagement'] };
// quoteLayout(Tm, id, o) → { lines: [[{w, s, x}]], size, y0, lh, x }: the quote's words on their spoken times (as kit quoteCard98)
export function quoteLayout(Tm, id, o = {}) {
  const q = Tm.quote(id); const ws = Tm.words.filter((w) => w.s >= q.start - .05 && w.s <= q.end + .05), n = ws.reduce((s, w) => s + w.w.length + 1, 0);
  const size = o.size ?? (n < 90 ? 74 : n < 150 ? 62 : 52), x = o.x ?? 700, w = o.w ?? 1080;
  const lines = []; let cur = [], cw = 0; for (const wd of ws) { const ww = measure(wd.w + ' ', size, true); if (cw + ww > w && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push({ ...wd, x: x + cw }); cw += ww; } if (cur.length) lines.push(cur);
  const lh = size * 1.22, y0 = o.y ?? Math.round(470 - (lines.length - 1) * lh / 2); return { lines, size, y0, lh, x, q };
}
export function quoteWords(ctx, t, L, o = {}) {
  const warm = new Set(Q1META.warm), out = clamp(o.out ?? 0); if (out >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - quartIO(out);
  // o.exit: from this time every word but the kept ones (o.keep: word indices) sinks back behind its baseline, in reading order (a mask, so the
  // glow leaves with it: shadows ignore globalAlpha)
  const ex = (j) => o.exit == null ? 0 : sineIO(span(t, o.exit + j * .012, o.exit + .3 + j * .012)), keep = new Set(o.keep || []);
  T(ctx, '“', L.x - L.size * .62, L.y0 + L.size * .32, { size: L.size * 2, serif: true, col: GOLD.lit, a: .85 * rise(clamp(o.u ?? 1)) * (1 - ex(0)) });
  let j = 0; L.lines.forEach((ln, li) => { for (const wd of ln) { const kk = span(t, wd.s - .1, wd.s + .3), k = rise(kk) * (keep.has(j) ? 1 : 1 - ex(j)); j++;
    if (k > 0) maskLine(ctx, [[wd.w, warm.has(wd.w.toLowerCase().replace(/[^a-z]/g, '')) ? .9 : 0]], wd.x, L.y0 + li * L.lh, L.size, k, { glow: true }); } });
  ctx.restore();
}
