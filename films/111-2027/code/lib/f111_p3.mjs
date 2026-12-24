// Film 111 · P3 package helpers (5.01–5.60, S.01–S.25, END). Imported only by scenes/p3_k5.mjs, p3_k5b.mjs, p3_s.mjs.
// Everything builds on lib/f111_kit.mjs (night, figures, type, calendars, bulb wire, stakes …); this file adds what P3 needs on top:
// time envelopes + an in-shot camera, the forecast axis (5.03–5.06), the game map (5.07–5.17), the Christmas room (5.09–5.12), forms and
// office (5.18–5.20), tags/icons on the kit bulb wire (5.31–5.59), small props (pins, coin, pencil, sign, gates), window + roofs (S.01,
// S.10, END). RULES (REGELN §13.15): pure functions of t, seeded randomness only (geometry built once at import), no setTransform,
// globalAlpha only multiplied, nothing switched on by `if (x > 0)` without a fade/grow, no canvas/pattern per frame, text baselines <= 820.
import * as K from './f111_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, T, big, caps, capsW, CYAN, PAPER, INK, GOLD, STEEL, measure, back } = K;

// ---------------------------------------------------------------- time
// env(): 0 → 1 over [a, a+fi], back to 0 over [b-fo, b]
export const env = (t, a, b, fi = .4, fo = .4) => span(t, a, a + fi) * (1 - span(t, b - fo, b));
export const qo = (x) => 1 - (1 - clamp(x)) ** 2;            // quad out: starts with speed (continues a moving stroke)
export const pulse = (t, t0, d = .5) => Math.sin(Math.PI * span(t, t0, t0 + d));
// keyed scalar: keys = [[t, v, ease?], …] (ease of the segment that ENDS at this key: 's' sine (default) · 'q' quart · 'o' expo out · 'i' expo in · 'l' linear)
const EZ = { s: sineIO, q: quartIO, o: expoOut, i: expoIn, l: (x) => clamp(x), b: back };
export function key(t, ks) {
  if (t <= ks[0][0]) return ks[0][1]; const n = ks.length; if (t >= ks[n - 1][0]) return ks[n - 1][1];
  let i = 0; while (t > ks[i + 1][0]) i++; const a = ks[i], b = ks[i + 1], u = (EZ[b[2] || 's'])((t - a[0]) / (b[0] - a[0]));
  return lerp(a[1], b[1], u);
}
// camera keys [[t, {x, y, z}, ease]] → {x, y, z}; z in log space (a push feels even); plus a slow breath so a hold never freezes
export function cam(t, ks, breath = 1) {
  const f = (k) => key(t, ks.map(([tt, c, e]) => [tt, c[k], e])), z = Math.exp(key(t, ks.map(([tt, c, e]) => [tt, Math.log(c.z), e])));
  return { x: f('x') + drift(t, 6 * breath, 1.3), y: f('y') + drift(t, 4 * breath, 4.1), z: z * (1 + .006 * breath * Math.sin(t * .43)) };
}
export const HOME = { x: W / 2, y: H / 2, z: 1 };
export function withCam(ctx, c, fn) { ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); fn(); ctx.restore(); }
export const toScr = (c, x, y) => [(x - c.x) * c.z + W / 2, (y - c.y) * c.z + H / 2];

// ---------------------------------------------------------------- ground (one seed + star count for every P3 explainer → seamless joins)
export const G0 = [960, 500, 1050, .42];
export function grd(ctx, t, o = {}) { K.night(ctx, t, { glow: o.glow ?? G0, warm: o.warm, snow: o.snow ?? .75, stars: o.stars ?? 60, seed: 11, low: o.low }); }

// ---------------------------------------------------------------- type
// NOTE (measured, @napi-rs/canvas 0.1.100): a shadow is drawn at FULL strength whatever ctx.globalAlpha is (even at 0). Every glow in
// P3 therefore scales its shadow colour by the current globalAlpha (glowT, gline, ring, tick); otherwise a fading text leaves its glow
// behind and the glow vanishes in one frame (ghosts + pops). The kit's glowText/maskLine/strike/stamp still have the old behaviour.
export function glowT(ctx, s, x, y, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; if (ctx.globalAlpha < .002) { ctx.restore(); return; }
  const size = o.size ?? 30; ctx.font = o.serif ? `${size}px "Instrument Serif", Inter` : `${o.weight ?? 600} ${size}px Inter`;
  ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = 'alphabetic'; if (o.spacing) ctx.letterSpacing = `${o.spacing}em`;
  if (o.glow) { ctx.shadowColor = rgba(o.glowCol ?? P.halo0, .8 * ctx.globalAlpha); ctx.shadowBlur = size * .45; }
  ctx.fillStyle = o.col ?? P.cream; ctx.fillText(s, x, y); ctx.shadowBlur = 0; ctx.fillText(s, x, y); ctx.restore();   // two passes = the kit's look
}
// mline(): serif (or sans) line rising from an invisible baseline, = kit maskLine with alpha-correct glow. segs [[text, warm 0..1], …]
export function mline(ctx, segs, x, y, size, u, o = {}) {
  if (u <= 0) return null; const serif = o.serif ?? true, k = expoOut(clamp(u)), dy = (1 - k) * size * 1.15;
  const total = segs.reduce((a, [txt]) => a + measure(txt, size, serif, o.weight), 0); let xx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x; const x0 = xx;
  ctx.save(); ctx.beginPath(); ctx.rect(xx - size, y - size * 1.25, total + size * 2, size * 1.25 + size * .32); ctx.clip();
  for (const [txt, warm] of segs) {
    const col = warm > 0 ? mixHex(o.col ?? P.cream, P.halo0, clamp(warm)) : (o.col ?? P.cream);
    glowT(ctx, txt, xx, y + dy, { size, serif, col, weight: o.weight, glow: o.glow ?? true });
    if (warm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; glowT(ctx, txt, xx, y + dy, { size, serif, col: rgba(P.halo0, .35), a: clamp(warm), weight: o.weight, glow: true }); ctx.restore(); }
    xx += measure(txt, size, serif, o.weight);
  }
  ctx.restore(); return { w: total, x0 };
}
const riseU = (x) => 1 - (1 - clamp(x)) ** 3;
// say(): serif line rising in at t0; o.warm 0..1 gold glow, o.align, o.t1 (sinks out after), o.col, o.a, o.dur
export function say(ctx, s, x, y, size, t, t0, o = {}) {
  const u = span(t, t0 - .06, t0 + (o.dur ?? .45)), out = o.t1 != null ? span(t, o.t1, o.t1 + .35) : 0; if (u <= 0 || out >= 1 || (o.a ?? 1) <= 0) return;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * (1 - out); mline(ctx, typeof s === 'string' ? [[s, o.warm ?? 0]] : s, x, y - out * size * .25, size, riseU(u), { align: o.align, col: o.col }); ctx.restore();
}
// words(): a line whose words rise on their spoken times. list [[word, time, warm?], …]
export function words(ctx, t, list, x, y, size, o = {}) {
  const sp = measure(' ', size, true), ws = list.map(([w]) => measure(w, size, true)), tot = ws.reduce((a, b) => a + b, 0) + sp * (list.length - 1);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x;
  list.forEach(([w, tw, warm], i) => { const u = span(t, tw - .08, tw + .3); if (u > 0) mline(ctx, [[w, warm || 0]], xx, y, size, riseU(u), { col: o.col }); xx += ws[i] + sp; });
}
// lab(): caps label (no glow); o.col, o.size, o.align, o.t1 (exit), o.gold, o.a
export function lab(ctx, s, x, y, t, t0, o = {}) {
  const u = span(t, t0 - .05, t0 + .4), out = o.t1 != null ? span(t, o.t1, o.t1 + .3) : 0; if (u <= 0 || out >= 1 || (o.a ?? 1) <= 0) return;
  caps(ctx, s, x, y - out * 10, u, { size: o.size ?? 26, col: o.gold ? GOLD.lit : o.col ?? P.cream, align: o.align ?? 'center', spacing: o.spacing ?? .2, a: (o.a ?? 1) * (1 - out) });
}
export const src = (ctx, s, t, t0, t1) => { const u = span(t, t0, t0 + .6) * (1 - span(t, t1 - .4, t1)); if (u > 0) K.source(ctx, s, u, { y: 816 }); };

// ---------------------------------------------------------------- small geometry
export const rl = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));   // lerp of [x, y, w, h] (or any array)
export function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); }
// paper(): a cream paper card (top-left x, y), soft shadow on the night, o.rot about its centre, o.a, o.draw(ctx, w, h) for its content
export function paper(ctx, x, y, w, h, o = {}) {
  if ((o.a ?? 1) <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x + w / 2, y + h / 2); ctx.rotate(o.rot ?? 0); ctx.scale(o.sx ?? 1, 1); ctx.translate(-w / 2, -h / 2);
  if (o.shadow !== false) { ctx.fillStyle = rgba(P.night0, .45); rr(ctx, 8, 14, w, h, o.r ?? 8); ctx.fill(); }
  ctx.fillStyle = o.fill ?? lin(ctx, 0, 0, w * .4, h, [[0, PAPER.lit], [1, o.dark ? mixHex(PAPER.body, PAPER.edge, .5) : PAPER.body]]); rr(ctx, 0, 0, w, h, o.r ?? 8); ctx.fill();
  if (o.draw) { ctx.save(); rr(ctx, 0, 0, w, h, o.r ?? 8); ctx.clip(); o.draw(ctx, w, h); ctx.restore(); }
  ctx.restore();
}
// filler(): grey text bars (unreadable body text on paper / screens)
export function filler(ctx, x, y, w, n, o = {}) {
  const r = prng(o.seed ?? 7), lh = o.lh ?? 18, col = o.col ?? rgba(PAPER.ink2, .32);
  for (let i = 0; i < n; i++) { const k = clamp((o.u ?? 1) * n - i); if (k <= 0) break; ctx.fillStyle = col; rr(ctx, x, y + i * lh, w * (.55 + r() * .45) * k, o.bh ?? 6, 3); ctx.fill(); }
}
// gold line drawn from a to b (u 0..1), soft glow; o.col, o.w, o.dash
export function gline(ctx, x0, y0, x1, y1, u, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = o.w ?? 4; ctx.lineCap = 'round';
  if (o.dash) ctx.setLineDash(o.dash); if (o.glow !== false) { ctx.shadowColor = rgba(o.col ?? GOLD.mark, .55 * ctx.globalAlpha); ctx.shadowBlur = o.blur ?? 10; }
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, u), lerp(y0, y1, u)); ctx.stroke(); ctx.restore();
}
// cyan light line (machine): o.w, o.a
export function cline(ctx, pts, u, o = {}) {
  if (u <= 0 || pts.length < 2) return null; const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let rem = tot * clamp(u), head = pts[0]; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let r2 = rem; for (let i = 1; i < pts.length && r2 > 0; i++) { const k = Math.min(1, r2 / L[i - 1]); head = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; ctx.lineTo(head[0], head[1]); r2 -= L[i - 1]; } };
  ctx.globalCompositeOperation = 'lighter'; path(); ctx.strokeStyle = rgba(CYAN.body, .22); ctx.lineWidth = (o.w ?? 5) * 3.2; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; path(); ctx.strokeStyle = o.col ?? CYAN.body; ctx.lineWidth = o.w ?? 5; ctx.stroke();
  ctx.restore(); return head;
}

// ---------------------------------------------------------------- pins / markers / ticks
// pin(): a map / timeline pin dropping in (u 0..1: falls from above with a small settle), head colour o.col, o.r
export function pin(ctx, x, y, u, o = {}) {
  if (u <= 0) return; const r = o.r ?? 12, k = back(clamp(u * 1.15)), dy = (1 - expoOut(u)) * -60, a = clamp(u * 3) * (o.a ?? 1), len = o.len ?? r * 2.6;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + dy);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(0, -dy + 2, r * .7 * k, r * .22, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = o.stem ?? rgba(P.cream, .8); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -len * k); ctx.stroke();
  ctx.fillStyle = o.col ?? GOLD.mark; ctx.beginPath(); ctx.arc(0, -len * k, r * k, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#ffffff', .35); ctx.beginPath(); ctx.arc(-r * .3 * k, -len * k - r * .3 * k, r * .35 * k, 0, 7); ctx.fill();
  ctx.restore();
}
export function ring(ctx, x, y, r, u, o = {}) {   // a ring drawn round (u 0..1), o.col, o.w, o.a, o.start
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = o.w ?? 4; ctx.lineCap = 'round';
  if (o.glow !== false) { ctx.shadowColor = rgba(o.col ?? GOLD.mark, .6 * ctx.globalAlpha); ctx.shadowBlur = 12; }
  const s0 = o.start ?? -Math.PI / 2, sw = Math.PI * 2 * expoOut(u); ctx.beginPath();
  if (sw > Math.PI * 2 - 1e-3) ctx.arc(x, y, r, 0, 7); else ctx.arc(x, y, r, s0, s0 + sw);   // napi-rs: an arc of exactly 2π from s0 ≠ 0 draws nothing
  ctx.stroke(); ctx.restore();
}
// tick mark (✓) drawn with u, o.col, o.w
export function tick(ctx, x, y, s, u, o = {}) {
  if (u <= 0) return; const e = clamp(u), p = [[x - s * .45, y], [x - s * .12, y + s * .32], [x + s * .5, y - s * .42]]; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = o.w ?? s * .16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.glow !== false) { ctx.shadowColor = rgba(o.col ?? GOLD.mark, .6 * ctx.globalAlpha); ctx.shadowBlur = 10; }
  ctx.beginPath(); ctx.moveTo(...p[0]); const a = Math.min(1, e * 2.2); ctx.lineTo(lerp(p[0][0], p[1][0], a), lerp(p[0][1], p[1][1], a)); if (e > .45) { const b = (e - .45) / .55; ctx.lineTo(lerp(p[1][0], p[2][0], b), lerp(p[1][1], p[2][1], b)); } ctx.stroke(); ctx.restore();
}

// ---------------------------------------------------------------- FORECAST AXIS (5.03–5.06): years on one line, a mapping that can open 2027
// ax = { y, x0 (x of 2026), px (px per year) } full view; zoom view maps 2027..2028 onto [zx0, zx1]. z 0..1 blends the two mappings.
export const AX = { y: 560, x0: 280, px: 70, zx0: 330, zx1: 1590 };
export const axX = (yr, z = 0) => lerp(AX.x0 + (yr - 2026) * AX.px, AX.zx0 + (yr - 2027) * (AX.zx1 - AX.zx0), quartIO(z));
export function axis(ctx, t, o = {}) {
  const z = o.z ?? 0, a = o.a ?? 1, u = o.u ?? 1, y = AX.y; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const xa = lerp(axX(2026, z), axX(2026, z), 1), xb = Math.min(W + 200, axX(2046.4, z));
  if (!o.noLine) { ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(o.from ?? xa, y); ctx.lineTo(lerp(o.from ?? xa, xb, u), y); ctx.stroke(); }
  for (let yr = 2026; yr <= 2046; yr++) {
    const x = axX(yr, z), k = clamp((u * 21 - (yr - 2026)) / 2), major = yr === 2027 || yr % 5 === 0; if (k <= 0 || x > W + 80) continue;
    ctx.fillStyle = rgba(P.cream, (major ? .8 : .35) * k); ctx.fillRect(x - 1.5, y - (major ? 14 : 8) * k, 3, (major ? 28 : 16) * k);
    if (major && yr !== 2026) caps(ctx, String(yr), x, y + 48, k * (o.labA ?? 1) * (1 - (yr === 2027 ? 0 : z)), { size: 22, col: INK.sub, align: 'center', spacing: .08 });
  }
  caps(ctx, 'TODAY', axX(2026, z), y + 48, clamp(u * 3) * (o.labA ?? 1) * (1 - z), { size: 18, col: INK.faint, align: 'center', spacing: .16 });
  // months of 2027 open up as the year widens
  const mw = (axX(2028, z) - axX(2027, z)) / 12;
  if (mw > 30) for (let m = 0; m < 12; m++) { const k = clamp((mw - 30) / 50), x = axX(2027, z) + (m + .5) * mw, hot = m === 11 ? (o.dec ?? 0) : 0;
    ctx.fillStyle = rgba(P.cream, .3 * k); ctx.fillRect(axX(2027, z) + m * mw - 1, y - 6, 2, 12);
    T(ctx, 'JFMAMJJASOND'[m], x, y + 46, { size: 24, weight: 600, col: mixHex(INK.sub, GOLD.core, hot), align: 'center', a: k });
    if (hot > 0) { ctx.fillStyle = rgba(GOLD.mark, .9 * hot * k); ctx.fillRect(x - mw * .38, y + 58, mw * .76, 4); } }
  ctx.restore();
}

// ---------------------------------------------------------------- GAME MAP (5.07–5.17): a city of streets and blocks in a unit square
// Built once (seeded). drawMap(ctx, t, [x, y, w, h], o): o.reveal = path progress 0..1 (fog lifts along the explorer path), o.fog 0..1
// (how dark the unseen part is), o.lines 0..1 (streets lit cyan where learned), o.mess 0..1 (scrambled: the map does not make sense yet),
// o.world 0..1 (morph into YOUR world: regular streets, a home and an office), o.dense (more, smaller blocks: a big game city).
const GX = [0, .1, .23, .35, .5, .62, .76, .88, 1], GY = [0, .14, .29, .43, .57, .71, .86, 1];
const WX = [0, .14, .28, .42, .56, .7, .84, .93, 1], WY = [0, .16, .3, .45, .58, .72, .85, 1];   // your world: calmer grid
const MAPR = prng(1111), BLK = [];
for (let i = 0; i < GX.length - 1; i++) for (let j = 0; j < GY.length - 1; j++) BLK.push({ i, j, park: MAPR() < .09, sub: MAPR() < .45, h: MAPR(), tone: MAPR() });
// explorer path along the streets (grid indices): start bottom-left, finish top-right (both inside the map, never on its edge)
const PATHG = [[1, 5], [3, 5], [3, 3], [5, 3], [5, 1], [7, 1]];
export const MAP = { GX, GY, WX, WY, PATHG };
const gxAt = (i, w) => lerp(GX[i], WX[i], w), gyAt = (j, w) => lerp(GY[j], WY[j], w);
export function mapPath(rect, w = 0) { const [x, y, ww, hh] = rect; return PATHG.map(([i, j]) => [x + gxAt(i, w) * ww, y + gyAt(j, w) * hh]); }
export function mapPt(rect, i, j, w = 0) { return [rect[0] + gxAt(i, w) * rect[2], rect[1] + gyAt(j, w) * rect[3]]; }
// point at fraction u along the path (length-weighted)
export function along(pts, u) {
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let r = tot * clamp(u); for (let i = 1; i < pts.length; i++) { if (r <= L[i - 1]) { const k = r / L[i - 1]; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; } r -= L[i - 1]; }
  return pts[pts.length - 1];
}
export function drawMap(ctx, t, rect, o = {}) {
  const [x, y, w, h] = rect, wo = clamp(o.world ?? 0), mess = clamp(o.mess ?? 0), sw = Math.max(3, w * .012), a = o.a ?? 1; if (a <= 0) return;
  const jit = (k, s) => mess * Math.sin(k * 12.9898 + s) * w * .035 * Math.sin(t * 2 + k), dn = o.dense ?? 0, ln = o.lines ?? 0;
  const paint = () => {
    ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, '#0d1846'], [1, '#0a1238']]); ctx.fillRect(x, y, w, h);
    if (wo < 1) { ctx.save(); ctx.globalAlpha *= 1 - wo; ctx.strokeStyle = rgba('#24408f', .9); ctx.lineWidth = w * .035; ctx.lineCap = 'round'; ctx.beginPath();   // river (game only)
      for (let k = 0; k <= 30; k++) { const u = k / 30, px = x + u * w, py = y + h * (.8 - .55 * u + .06 * Math.sin(u * 7)); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
    for (const b of BLK) {
      const x0 = x + gxAt(b.i, wo) * w + sw * 1.4 + jit(b.i * 7 + b.j, 1), x1 = x + gxAt(b.i + 1, wo) * w - sw * 1.4 + jit(b.i * 7 + b.j, 2);
      const y0 = y + gyAt(b.j, wo) * h + sw * 1.4 + jit(b.j * 5 + b.i, 3), y1 = y + gyAt(b.j + 1, wo) * h - sw * 1.4 + jit(b.j * 5 + b.i, 4);
      if (x1 - x0 < 4 || y1 - y0 < 4) continue;
      if (b.park && wo < .9) { ctx.fillStyle = rgba('#1b3a6e', .9 * (1 - wo)); rr(ctx, x0, y0, x1 - x0, y1 - y0, Math.min(x1 - x0, y1 - y0) * .4); ctx.fill(); continue; }
      ctx.fillStyle = mixHex('#16245e', '#1f2f72', b.tone); rr(ctx, x0, y0, x1 - x0, y1 - y0, sw * .8); ctx.fill();
      if ((b.sub || dn > 0) && x1 - x0 > 20) { ctx.fillStyle = rgba('#0c1440', .6 * Math.max(b.sub ? 1 - wo : 0, dn)); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        ctx.fillRect(cx - sw * .25, y0, sw * .5, y1 - y0); if (dn > 0) ctx.fillRect(x0, cy - sw * .25, x1 - x0, sw * .5 * dn); }
    }
    if (ln > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';   // streets learned: cyan sweeps from the start corner
      const seg = (x0, y0, x1, y1, d) => { const k = clamp(ln * 2.2 - d * 1.2); if (k <= 0) return; ctx.strokeStyle = rgba(CYAN.body, .35 * k); ctx.lineWidth = sw * .5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); ctx.stroke(); };
      for (let i = 1; i < GX.length - 1; i++) seg(x + gxAt(i, wo) * w, y + h, x + gxAt(i, wo) * w, y, i / GX.length);
      for (let j = 1; j < GY.length - 1; j++) seg(x, y + gyAt(j, wo) * h, x + w, y + gyAt(j, wo) * h, 1 - j / GY.length);
      ctx.restore(); }
  };
  ctx.save(); ctx.globalAlpha *= a; rr(ctx, x, y, w, h, o.r ?? 0); ctx.clip(); paint();
  // fog of war: the unseen city stays dark; what the explorer has seen = the union of discs along its path up to o.reveal (clip, nonzero)
  const fog = o.fog ?? 0, rv = o.reveal ?? 0;
  if (fog > 0) {
    ctx.fillStyle = rgba('#050820', .8 * fog); ctx.fillRect(x, y, w, h);
    if (rv > 0) { const pts = mapPath(rect, wo); ctx.save(); ctx.beginPath();
      for (let k = 0; k <= 60 * rv; k++) { const [px, py] = along(pts, k / 60), r0 = w * (.075 + .01 * Math.sin(k)) * clamp((60 * rv - k) / 3 + .35); ctx.moveTo(px + r0, py); ctx.arc(px, py, r0, 0, Math.PI * 2); }
      ctx.clip(); paint(); ctx.restore(); }
  }
  ctx.restore();
  if (o.frame !== false) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; rr(ctx, x, y, w, h, o.r ?? 0); ctx.stroke(); ctx.restore(); }
}
// finish flag: a gold ring that draws itself (u), small pole
export function finish(ctx, x, y, s, u, t) { if (u <= 0) return; ring(ctx, x, y, s, u, { w: s * .22 }); K.halo(ctx, x, y, s * 3, .35 * clamp(u * 2), GOLD.base, GOLD.core); }

// ---------------------------------------------------------------- SCREEN: a rounded screen frame (game screen, TV, office monitor)
export function screen(ctx, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if (o.glow) K.halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * .9, .22 * o.glow, o.glowCol ?? P.blue0, o.glowCore ?? '#cfe0ff');
  ctx.fillStyle = '#060a22'; rr(ctx, x - 12, y - 12, w + 24, h + 24, (o.r ?? 18) + 8); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

// ================================================================ CHRISTMAS ROOM (5.09–5.12) · world coords · o.day 0 morning → .5 afternoon → 1 night
export const ROOM = { floor: 800, win: [640, 150, 300, 340], tv: [1250, 372, 512, 288], tree: [400, 800, 430], kid: [1000, 800, 200], gift: [1128, 800] };
const TREER = prng(2512), TREEB = Array.from({ length: 24 }, () => [TREER(), TREER(), TREER()]);
const SKY = (d) => d < .5 ? [mixHex('#8fb2ea', '#e3a35e', d * 2), mixHex('#f6deaa', '#f0b46a', d * 2)] : [mixHex('#e3a35e', '#070b2a', (d - .5) * 2), mixHex('#f0b46a', '#162058', (d - .5) * 2)];
export function room(ctx, t, o = {}) {
  const d = clamp(o.day ?? 0), F = ROOM.floor, [wx, wy, ww, wh] = ROOM.win, night = span(d, .6, 1);
  ctx.fillStyle = lin(ctx, 0, -200, 0, F, [[0, '#0a1140'], [1, mixHex('#16205c', '#0f1648', night)]]); ctx.fillRect(-600, -400, W + 1200, F + 400);
  ctx.fillStyle = lin(ctx, 0, F, 0, H + 300, [[0, '#101850'], [1, '#070b2c']]); ctx.fillRect(-600, F, W + 1200, H + 400);
  ctx.fillStyle = rgba(STEEL.deep, .9); ctx.fillRect(-600, F - 8, W + 1200, 8);
  // window: sky by time of day, snow outside, a pale light patch on the floor that fades as the day goes
  const [s0, s1] = SKY(d); ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, s0], [1, s1]]); ctx.fillRect(wx, wy, ww, wh);
  if (night > 0) { const r = prng(77); ctx.fillStyle = rgba('#fff6d6', .8 * night); for (let i = 0; i < 18; i++) { const sx = wx + r() * ww, sy = wy + r() * wh * .7; ctx.fillRect(sx, sy, 2, 2); } }
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); const sr = prng(78);
  for (let i = 0; i < 26; i++) { const sx = wx + ((sr() * ww + t * (8 + sr() * 10)) % ww), sy = wy + ((sr() * wh + t * (22 + sr() * 18)) % wh); ctx.fillStyle = rgba('#ffffff', .55); ctx.beginPath(); ctx.arc(sx, sy, 1.6 + sr() * 1.4, 0, 7); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#0a0f33'; ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .45); ctx.lineTo(wx + ww, wy + wh * .45); ctx.stroke();
  ctx.fillStyle = '#0a0f33'; ctx.fillRect(wx - 22, wy + wh + 4, ww + 44, 12);
  const pa = .16 * (1 - span(d, .45, .8)); if (pa > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(mixHex('#f6deaa', '#f0a050', d * 1.6), pa);
    ctx.beginPath(); ctx.moveTo(wx + 40, F + 4); ctx.lineTo(wx + ww + 40, F + 4); ctx.lineTo(wx + ww + 330 + d * 200, H + 200); ctx.lineTo(wx + 260 + d * 200, H + 200); ctx.closePath(); ctx.fill(); ctx.restore(); }
  // evening: the room lamp and the screen are the light now
  if (night > 0) K.halo(ctx, 1500, 520, 900, .16 * night, '#f0b46a', '#ffe4b0');
}
// tree: tiers, gold lights that twinkle, a star; lit from the window (left)
export function tree(ctx, x, base, h, t, o = {}) {
  ctx.fillStyle = '#1a1030'; ctx.fillRect(x - h * .035, base - h * .12, h * .07, h * .12);
  for (let i = 0; i < 4; i++) { const y0 = base - h * (.1 + i * .2), w0 = h * (.38 - i * .075), th = h * .34;
    ctx.fillStyle = lin(ctx, x - w0, 0, x + w0, 0, [[0, '#2a3f95'], [.55, '#1a2766'], [1, '#111a4c']]); ctx.beginPath(); ctx.moveTo(x, y0 - th); ctx.lineTo(x - w0, y0); ctx.quadraticCurveTo(x, y0 + h * .03, x + w0, y0); ctx.closePath(); ctx.fill(); }
  for (const [u, v, ph] of TREEB) { const yy = base - h * (.13 + .74 * v), hw = h * .36 * (1 - .82 * v), xx = x + (u * 2 - 1) * hw * .8, tw = .55 + .45 * Math.sin(t * 2.1 + ph * 6.3);
    K.halo(ctx, xx, yy, 16, .35 * tw * (o.a ?? 1), GOLD.base, GOLD.core); ctx.fillStyle = mixHex(GOLD.base, GOLD.core, tw); ctx.beginPath(); ctx.arc(xx, yy, 4, 0, 7); ctx.fill(); }
  const sx = x, sy = base - h * .98, sr = h * .045; K.halo(ctx, sx, sy, sr * 5, .5, GOLD.base, GOLD.core);
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr0 = k % 2 ? sr * .45 : sr; ctx.lineTo(sx + Math.cos(a) * rr0, sy + Math.sin(a) * rr0); } ctx.closePath(); ctx.fill();
}
export function gift(ctx, x, base, w, h, col, rib = GOLD.base) {
  ctx.fillStyle = col; rr(ctx, x - w / 2, base - h, w, h, 4); ctx.fill(); ctx.fillStyle = rgba(P.night0, .25); ctx.fillRect(x + w * .1, base - h, w * .4, h);
  ctx.fillStyle = rib; ctx.fillRect(x - w * .06, base - h, w * .12, h); ctx.fillRect(x - w / 2, base - h * .62, w, h * .12);
  ctx.beginPath(); ctx.ellipse(x - w * .12, base - h - 6, w * .13, 7, -.4, 0, 7); ctx.ellipse(x + w * .12, base - h - 6, w * .13, 7, .4, 0, 7); ctx.fill();
}
// the new game (box under the wrapping) and the wrapping torn off (tear 0..1)
const SCRAP = Array.from({ length: 12 }, (_, i) => { const r = prng(300 + i); return [r() * 2 - 1, .4 + r() * .9, r() * 6, r() * .8 + .5]; });
export function bigGift(ctx, x, base, t, tear) {
  const w = 170, h = 116;
  ctx.fillStyle = '#0d1748'; rr(ctx, x - w / 2, base - h, w, h, 6); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .7); ctx.lineWidth = 2.5; ctx.stroke();
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = rgba(CYAN.body, .35); rr(ctx, x - 52 + i * 26, base - 84 + j * 22, 20, 16, 3); ctx.fill(); }
  K.machine(ctx, x + 44, base - 64, 11, t, { pupil: false, a: span(tear, .3, .8) });
  if (tear >= 1) return;
  const e = expoOut(tear), halfs = [[-1, x - w / 2], [1, x + w / 2]];
  for (const [sd, px] of halfs) {
    ctx.save(); ctx.globalAlpha *= 1 - span(tear, .55, 1); ctx.translate(px, base); ctx.rotate(sd * e * 1.1); ctx.translate(sd * e * 60, -e * 30 + e * e * 40);
    ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h - 4); ctx.lineTo(-sd * (w / 2 + 2), -h - 4);
    for (let k = 0; k <= 8; k++) ctx.lineTo(-sd * (w / 2 + 2 + (k % 2 ? 7 : -5)), -h - 4 + (h + 4) * k / 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = GOLD.base; ctx.fillRect(sd < 0 ? 0 : -14, -h * .62, sd < 0 ? w / 2 - 4 : -(w / 2 - 18), h * .12); ctx.restore();
  }
  if (tear > 0) for (const [vx, vy, rot, s] of SCRAP) { const k = tear, px = x + vx * 160 * k, py = base - h * .7 - vy * 180 * k + 260 * k * k;
    ctx.save(); ctx.globalAlpha *= 1 - span(tear, .5, 1); ctx.translate(px, py); ctx.rotate(rot + k * 6 * vx); ctx.fillStyle = vx > 0 ? PAPER.lit : PAPER.body; ctx.fillRect(-9 * s, -6 * s, 18 * s, 12 * s); ctx.restore(); }
  if (tear <= 0) { ctx.fillStyle = PAPER.body; rr(ctx, x - w / 2 - 2, base - h - 4, w + 4, h + 4, 6); ctx.fill(); ctx.fillStyle = GOLD.base; ctx.fillRect(x - 8, base - h - 4, 16, h + 4); ctx.fillRect(x - w / 2 - 2, base - h * .62, w + 4, h * .12);
    ctx.beginPath(); ctx.ellipse(x - 18, base - h - 12, 20, 9, -.4, 0, 7); ctx.ellipse(x + 18, base - h - 12, 20, 9, .4, 0, 7); ctx.fill(); }
}
// controller in two hands
export function pad(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#0a0f33'; rr(ctx, -s, -s * .38, s * 2, s * .76, s * .36); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = CYAN.body; ctx.beginPath(); ctx.arc(s * .5, -s * .06, s * .12, 0, 7); ctx.arc(s * .72, s * .1, s * .12, 0, 7); ctx.fill();
  ctx.fillStyle = STEEL.lit; ctx.fillRect(-s * .72, -s * .08, s * .36, s * .12); ctx.fillRect(-s * .6, -s * .2, s * .12, s * .36); ctx.restore();
}
// TV on a low cabinet; o.draw(ctx, rect) = the screen; o.glow (screen light into the room), o.on 0..1
export function tvSet(ctx, rect, t, o = {}) {
  const [x, y, w, h] = rect, F = ROOM.floor;
  ctx.fillStyle = '#0b1138'; rr(ctx, x - 40, y + h + 40, w + 80, F - (y + h + 40), 6); ctx.fill(); ctx.fillStyle = rgba(STEEL.deep, .6); ctx.fillRect(x - 40, y + h + 40, w + 80, 4);
  ctx.fillStyle = '#05081e'; ctx.fillRect(x + w / 2 - 30, y + h + 10, 60, 30);
  if ((o.glow ?? 0) > 0) K.halo(ctx, x + w / 2, y + h / 2, w * 1.3, .18 * o.glow, P.blue0, '#cfe8ff');
  ctx.fillStyle = '#04061a'; rr(ctx, x - 14, y - 14, w + 28, h + 28, 10); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .45); ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = '#060a26'; ctx.fillRect(x, y, w, h);
  if (o.draw) { ctx.save(); ctx.globalAlpha *= o.on ?? 1; o.draw(ctx, rect); ctx.restore(); } ctx.restore();
}

// ================================================================ GAME MAP ICONS (5.14) and the empty manual (5.16)
export function car(ctx, x, y, s, ang, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = '#e8ecff'; rr(ctx, -s, -s * .5, s * 2, s, s * .35); ctx.fill();
  ctx.fillStyle = rgba(CYAN.core, .9); ctx.fillRect(s * .75, -s * .38, s * .22, s * .22); ctx.fillRect(s * .75, s * .16, s * .22, s * .22); ctx.fillStyle = '#1a2766'; ctx.fillRect(-s * .35, -s * .38, s * .7, s * .76); ctx.restore(); }
export function shop(ctx, x, y, s) { ctx.fillStyle = '#1c2a70'; ctx.fillRect(x - s, y - s * 1.1, s * 2, s * 1.1); ctx.fillStyle = rgba(GOLD.core, .85); ctx.fillRect(x - s * .7, y - s * .7, s * .6, s * .5); ctx.fillRect(x + s * .15, y - s * .7, s * .5, s * .7);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? PAPER.lit : GOLD.base; ctx.beginPath(); ctx.moveTo(x - s * 1.15 + i * s * 2.3 / 6, y - s * 1.1); ctx.lineTo(x - s * 1.15 + (i + 1) * s * 2.3 / 6, y - s * 1.1); ctx.lineTo(x - s * 1.15 + (i + 1) * s * 2.3 / 6, y - s * .82); ctx.arc(x - s * 1.15 + (i + .5) * s * 2.3 / 6, y - s * .82, s * 2.3 / 12, 0, Math.PI); ctx.closePath(); ctx.fill(); } }
export function quest(ctx, x, y, s, t) { const by = y + Math.sin(t * 2.4) * s * .12; K.halo(ctx, x, by, s * 3, .4, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x, by, s, 0, 7); ctx.fill();
  ctx.fillStyle = '#1b2a66'; ctx.fillRect(x - s * .13, by - s * .62, s * .26, s * .72); ctx.beginPath(); ctx.arc(x, by + s * .42, s * .15, 0, 7); ctx.fill(); }
export function booklet(ctx, x, y, w, h, u, t) {   // a manual that is NOT there: a dashed outline drawing itself
  if (u <= 0) return; ctx.save(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.lineDashOffset = -t * 18;
  const per = 2 * (w + h), L = per * expoOut(u); ctx.beginPath(); ctx.moveTo(x, y); const pts = [[x + w, y], [x + w, y + h], [x, y + h], [x, y]]; let rem = L, px = x, py = y;
  for (const [qx, qy] of pts) { const dd = Math.hypot(qx - px, qy - py); if (rem <= 0) break; const k = Math.min(1, rem / dd); ctx.lineTo(px + (qx - px) * k, py + (qy - py) * k); rem -= dd; px = qx; py = qy; } ctx.stroke();
  ctx.globalAlpha *= span(u, .6, 1); ctx.beginPath(); ctx.moveTo(x + w * .5, y + 10); ctx.lineTo(x + w * .5, y + h - 10); ctx.stroke(); ctx.restore();
}
// 5.16 the manual nobody hands it: an open booklet drops in, its right page claps shut over the left (the back is a blue-grey MANUAL cover),
// then a line strikes it out. (x, y) = top of the spine; open it spans x − w/2 … x + w/2, shut x − w/2 … x. o.u drop in, o.close, o.strike 0..1
export function manual(ctx, x, y, w, h, t, o = {}) {
  const u = clamp(o.u ?? 1), cl = quartIO(clamp(o.close ?? 0)), st = clamp(o.strike ?? 0), pw = w / 2; if (u <= 0 || (o.a ?? 1) <= 0) return;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2.5); ctx.translate(x, y - (1 - expoOut(u)) * 40 + Math.sin(t * 1.3) * 3);
  const page = (seed) => { ctx.fillStyle = lin(ctx, 0, 0, pw * .4, h, [[0, PAPER.lit], [1, PAPER.body]]); rr(ctx, 0, 0, pw, h, 5); ctx.fill(); filler(ctx, pw * .16, h * .18, pw * .68, 6, { seed, lh: h * .12, bh: h * .035 }); };
  ctx.fillStyle = rgba(P.night0, .45); rr(ctx, -pw + 8, 12, lerp(w, pw, cl), h, 6); ctx.fill();
  ctx.save(); ctx.translate(-pw, 0); page(3); ctx.restore();
  const k = Math.cos(Math.PI * cl);   // the right page turns over the spine: 1 → −1
  if (k >= 0) { ctx.save(); ctx.scale(Math.max(k, .001), 1); page(5); ctx.restore(); }
  else { ctx.save(); ctx.scale(-k, 1); ctx.translate(-pw, 0); ctx.fillStyle = lin(ctx, 0, 0, pw, h, [[0, STEEL.lit], [1, STEEL.deep]]); rr(ctx, 0, 0, pw, h, 5); ctx.fill();
    T(ctx, 'MANUAL', pw / 2, h * .44, { size: h * .12, weight: 800, col: P.cream, align: 'center', spacing: .14 }); ctx.fillStyle = rgba(P.cream, .45); rr(ctx, pw * .22, h * .56, pw * .56, 4, 2); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = rgba(P.night0, .35); ctx.fillRect(-1.5, 0, 3, h);
  if (st > 0) { const x0 = -pw - 16, y0 = h * .8, x1 = 16, y1 = h * .2, e = expoOut(st); ctx.lineCap = 'round';
    ctx.strokeStyle = rgba(P.night0, .5); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, e), lerp(y0, y1, e)); ctx.stroke();
    ctx.strokeStyle = P.cream; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(lerp(x0, x1, e), lerp(y0, y1, e)); ctx.stroke(); }
  ctx.restore();
}
// your world on the map (5.17): home (lit window = the portal into 5.18) and an office
export function house(ctx, x, base, s, lit, t) {
  ctx.fillStyle = '#22307a'; ctx.beginPath(); ctx.moveTo(x - s, base); ctx.lineTo(x - s, base - s * 1.1); ctx.lineTo(x, base - s * 1.9); ctx.lineTo(x + s, base - s * 1.1); ctx.lineTo(x + s, base); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0d1440'; ctx.fillRect(x - s * .25, base - s * .7, s * .5, s * .7);
  if (lit > 0) K.halo(ctx, x + s * .55, base - s * .78, s * 2.4, .45 * lit, GOLD.base, GOLD.core);
  ctx.fillStyle = mixHex('#0d1440', GOLD.lit, lit); ctx.fillRect(x + s * .3, base - s * .92, s * .5, s * .28);
}
export const HOUSE_WIN = (x, base, s) => [x + s * .3, base - s * .92, s * .5, s * .28];   // 16:9 (s * .5 × s * .28)
export function office(ctx, x, base, w, h, t) {
  ctx.fillStyle = '#1d2a72'; ctx.fillRect(x - w / 2, base - h, w, h);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const on = ((i * 7 + j * 3) % 5) < 2; ctx.fillStyle = on ? rgba(GOLD.core, .42) : '#17215e'; ctx.fillRect(x - w / 2 + 8 + i * (w - 16) / 4, base - h + 10 + j * (h - 20) / 7, (w - 16) / 4 - 6, (h - 20) / 7 - 6); }
}

// ================================================================ FORM + OFFICE SOFTWARE (5.18–5.20)
// form(): a paper form in rect, u = how far the machine has filled it (cyan rows), lifts a slight perspective via o.rot
export function form(ctx, x, y, w, h, u, t, o = {}) {
  paper(ctx, x, y, w, h, { rot: o.rot ?? 0, a: o.a, draw: (c, ww, hh) => {
    c.fillStyle = PAPER.ink; c.fillRect(ww * .08, hh * .06, ww * .4, hh * .035); filler(c, ww * .08, hh * .13, ww * .5, 2, { seed: 4, lh: hh * .03 });
    const n = 9; for (let i = 0; i < n; i++) { const yy = hh * (.22 + i * .075), k = clamp(u * n * 1.05 - i);
      c.fillStyle = rgba(PAPER.ink2, .5); c.fillRect(ww * .08, yy + hh * .02, ww * .26, 5);
      c.strokeStyle = rgba(PAPER.ink2, .6); c.lineWidth = 1.5; c.strokeRect(ww * .4, yy, ww * .52, hh * .05);
      if (k > 0) { c.fillStyle = rgba(CYAN.body, .55); c.fillRect(ww * .4 + 2, yy + 2, (ww * .52 - 4) * expoOut(k), hh * .05 - 4); c.fillStyle = rgba(CYAN.deep, .9); c.fillRect(ww * .43, yy + hh * .018, ww * .3 * expoOut(k), 4); } }
  } });
}
// the clunky office program: title bar, panels, many small buttons; o.hot = [col, row] of the cyan highlight (the machine clicking)
export function software(ctx, x, y, w, h, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = '#c9cde0'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#5a6699'; ctx.fillRect(x, y, w, h * .08);
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#e8eaf3'; ctx.fillRect(x + w * .02 + i * w * .07, y + h * .1, w * .06, h * .05); }
  ctx.fillStyle = '#aeb4cf'; ctx.fillRect(x + w * .02, y + h * .18, w * .2, h * .78); ctx.fillStyle = '#f3f4f9'; ctx.fillRect(x + w * .24, y + h * .18, w * .5, h * .78); ctx.fillStyle = '#aeb4cf'; ctx.fillRect(x + w * .76, y + h * .18, w * .22, h * .78);
  filler(ctx, x + w * .27, y + h * .24, w * .42, 8, { seed: 9, lh: h * .085, col: rgba('#5a6699', .45), bh: Math.max(3, h * .025) });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 2; c++) { ctx.fillStyle = '#8f97bd'; ctx.fillRect(x + w * (.78 + c * .1), y + h * (.21 + r * .105), w * .08, h * .07); }
  if (o.hot) { const [c, r] = o.hot, hx = x + w * (.78 + c * .1), hy = y + h * (.21 + r * .105); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .7 * (o.hotA ?? 1)); ctx.fillRect(hx - 3, hy - 3, w * .08 + 6, h * .07 + 6); }
  ctx.restore();
}

// ================================================================ YEAR CARD (5.21–5.22): Clark's 10 years in 1 → in 6 months?
export const CARD = [448, 396, 1024, 288];
export function yearCard(ctx, t, o = {}) {
  const [x, y, w, h] = CARD, half = clamp(o.half ?? 0), hw = w / 2, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  // right half (JUL–DEC) slides away and dims as the question narrows the year
  const dx = expoIn(half) * 0 + quartIO(half) * 380, dy = quartIO(half) * 40;
  paper(ctx, x + hw + dx, y + dy, hw, h, { r: 6, a: 1 - .62 * half, rot: .05 * quartIO(half), draw: (c, ww, hh) => { for (let m = 6; m < 12; m++) T(c, MONL[m], (m - 6 + .5) * ww / 6, hh - 26, { size: 26, serif: true, col: PAPER.ink2, align: 'center' }); c.fillStyle = rgba(PAPER.edge, .8); c.fillRect(0, 0, 3, hh); } });
  paper(ctx, x, y, hw, h, { r: 6, draw: (c, ww, hh) => { for (let m = 0; m < 6; m++) T(c, MONL[m], (m + .5) * ww / 6, hh - 26, { size: 26, serif: true, col: PAPER.ink, align: 'center' }); } });
  // ten cyan light sheets standing in the year: spread over 12 months, then squeezed into 6
  const span0 = lerp(w - 80, hw - 60, quartIO(half));
  ctx.save();
  for (let i = 0; i < 10; i++) { const k = clamp((o.u ?? 1) * 10 - i), sx = x + 40 + span0 * (i + .5) / 10, sh = (h - 90) * expoOut(k);
    if (k <= 0) continue; ctx.fillStyle = rgba(CYAN.body, .75); rr(ctx, sx - 15, y + h - 66 - sh, 30, sh, 4); ctx.fill(); ctx.strokeStyle = rgba(CYAN.deep, .9); ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = rgba(CYAN.core, .8); ctx.fillRect(sx - 9, y + h - 58 - sh + 8, 18, 3); }
  ctx.restore(); ctx.restore();
}
const MONL = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

// ================================================================ PROBABILITY BAR (5.23–5.25) · 0 % (NO) … 100 % (YES)
export const PB = { x0: 360, x1: 1560, y: 560 };
export const pbX = (p) => lerp(PB.x0, PB.x1, p / 100);
export function probBar(ctx, t, o = {}) {
  const a = o.a ?? 1, u = o.u ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(STEEL.base, .5); rr(ctx, PB.x0, PB.y - 4, (PB.x1 - PB.x0) * u, 8, 4); ctx.fill();
  for (const p of [0, 25, 50, 75, 100]) { const k = clamp(u * 5 - p / 25); if (k <= 0) continue; ctx.fillStyle = rgba(P.cream, .5 * k); ctx.fillRect(pbX(p) - 1.5, PB.y + 14, 3, 14); T(ctx, p + ' %', pbX(p), PB.y + 58, { size: 20, weight: 600, col: INK.sub, align: 'center', a: k }); }
  T(ctx, 'NO', PB.x0 - 30, PB.y + 9, { size: 22, weight: 600, col: STEEL.lit, align: 'right', spacing: .16, a: clamp(u * 3) });
  T(ctx, 'YES', PB.x1 + 30, PB.y + 9, { size: 22, weight: 600, col: STEEL.lit, spacing: .16, a: span(u, .8, 1) });
  ctx.restore();
}
// band [p0, p1] of light on the bar; o.lit 0..1 (cyan) → blue-grey as o.cool goes 0..1; the 16:9 rect of the band = the C3 pull window
export const BAND = (p0 = 10, p1 = 20) => { const x = pbX(p0), w = pbX(p1) - x, h = w * 9 / 16; return [x, PB.y - h / 2, w, h]; };
export function band(ctx, t, o = {}) {
  const [x, y, w, h] = BAND(), a = o.a ?? 1, col = mixHex(CYAN.body, STEEL.base, o.cool ?? 0); if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(col, .2); ctx.fillRect(x - 10, y - 10, w + 20, h + 20); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(col, .75); rr(ctx, x, y, w, h, 6); ctx.fill(); ctx.strokeStyle = rgba(mixHex(CYAN.core, STEEL.lit, o.cool ?? 0), .9); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}

// ================================================================ SKILLS ROW (5.28): what we can do, on one board; o.lit = per icon cyan 0..1, o.fold 0..1
export const SK = { y: 640, x0: 470, dx: 140, n: 8 };
export function skillIcon(ctx, k, x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = s * .09; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (k === 0) { ctx.moveTo(-s * .45, s * .45); ctx.lineTo(s * .35, -s * .35); ctx.moveTo(s * .2, -s * .5); ctx.lineTo(s * .5, -s * .2); ctx.moveTo(-s * .45, s * .45); ctx.lineTo(-s * .3, s * .1); }   // pen
  else if (k === 1) { ctx.moveTo(0, s * .45); ctx.bezierCurveTo(-s * .7, -s * .05, -s * .35, -s * .6, 0, -s * .2); ctx.bezierCurveTo(s * .35, -s * .6, s * .7, -s * .05, 0, s * .45); }   // heart (care)
  else if (k === 2) { ctx.arc(-s * .1, -s * .1, s * .3, 0, 7); ctx.moveTo(s * .12, s * .12); ctx.lineTo(s * .45, s * .45); }   // magnifier (find out)
  else if (k === 3) { ctx.arc(0, 0, s * .42, 0, 7); ctx.moveTo(-s * .42, 0); ctx.lineTo(s * .42, 0); ctx.moveTo(0, 0); ctx.lineTo(0, s * .42); }   // wheel (drive)
  else if (k === 4) { ctx.roundRect(-s * .48, -s * .38, s * .96, s * .6, s * .14); ctx.moveTo(-s * .15, s * .22); ctx.lineTo(-s * .28, s * .48); ctx.lineTo(s * .08, s * .22); }   // speech (talk)
  else if (k === 5) { ctx.moveTo(-s * .4, s * .45); ctx.lineTo(s * .2, -s * .15); ctx.moveTo(0, -s * .45); ctx.lineTo(s * .45, 0); ctx.lineTo(s * .3, s * .15); ctx.lineTo(-s * .15, -s * .3); ctx.closePath(); }   // hammer (build)
  else if (k === 6) { ctx.moveTo(s * .2, -s * .45); ctx.lineTo(s * .2, s * .2); ctx.moveTo(s * .2, -s * .45); ctx.quadraticCurveTo(s * .45, -s * .3, s * .42, -s * .1); ctx.moveTo(s * .2 + s * .17, s * .22); ctx.arc(s * .03, s * .22, s * .17, 0, 7); }   // note (music)
  else { ctx.arc(0, -s * .22, s * .18, 0, 7); ctx.moveTo(-s * .38, s * .45); ctx.quadraticCurveTo(-s * .38, s * .02, 0, s * .02); ctx.quadraticCurveTo(s * .38, s * .02, s * .38, s * .45); }   // person (teach / care for)
  ctx.stroke(); ctx.restore();
}
export function skills(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < SK.n; i++) {
    const x = SK.x0 + i * SK.dx, k = clamp((o.u ?? 1) * SK.n - i), f = clamp((o.fold ?? 0) * SK.n * 1.4 - (SK.n - 1 - i) * .55), L = clamp(o.lit?.[i] ?? 0); if (k <= 0) continue;
    const sy = expoOut(k) * (1 - quartIO(f)), cy = SK.y - 70;
    if (sy <= .01) continue;
    if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, cy, 90, [[0, rgba(CYAN.body, .35 * L * sy)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(x - 90, cy - 90, 180, 180); ctx.restore(); }
    ctx.save(); ctx.translate(x, SK.y); ctx.scale(1, sy); ctx.translate(-x, -SK.y); skillIcon(ctx, i, x, cy, 64, mixHex(P.cream, CYAN.core, L)); ctx.restore();
  }
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(SK.x0 - 90, SK.y, (SK.n - 1) * SK.dx + 180, 3);
  ctx.restore();
}

// the board line under the skills (5.28) = the edge of the bet table (5.29): the seamless cut between p3_k5 and p3_k5b
export const BOARD = { x0: SK.x0 - 90, x1: SK.x0 + (SK.n - 1) * SK.dx + 90, y: SK.y };

// ================================================================ THE BET again (5.29–5.48): same stage as P1 H.13 (table y 640, men at 430 / 1560, floor 800,
// wire x 260–1760, y 150, sag 50, big bulbs 8–10). Own copies of the look (P1's file is being built in parallel).
export const STAGE = { tx0: 520, tx1: 1400, ty: 640, men: [430, 1560], floor: 800 };
export function table(ctx, x0, x1, y, t, u = 1) {   // u 0: the board line (3 px), 1: the table top with legs
  const e = sineIO(clamp(u)), th = lerp(3, 22, e), lh = 150 * smooth(span(u, .45, 1));
  ctx.save(); ctx.fillStyle = e < .02 ? rgba(P.cream, .55) : lin(ctx, 0, y, 0, y + th + 4, [[0, mixHex('#c8c6d8', '#2a3672', clamp(e * 2))], [1, '#141c4a']]); rr(ctx, x0, y, x1 - x0, th, lerp(1, 6, e)); ctx.fill();
  if (e > 0) { ctx.fillStyle = rgba(P.halo0, .35 * e); ctx.fillRect(x0, y, x1 - x0, 2); ctx.fillStyle = '#0d143c'; ctx.fillRect(x0 + 30, y + th, 16, lh); ctx.fillRect(x1 - 46, y + th, 16, lh); }
  ctx.restore();
}
export function notes(ctx, x, y, w, n, u) {
  const m = Math.round(n * clamp(u)); for (let i = 0; i < m; i++) { const yy = y - i * 7, dx = Math.sin(i * 2.1) * 4;
    ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, (i % 3) * .2); rr(ctx, x - w / 2 + dx, yy - 7, w, 7, 2); ctx.fill(); ctx.fillStyle = rgba(GOLD.base, .8); ctx.fillRect(x - w * .1 + dx, yy - 7, w * .2, 7); }
}
// curved arrow along a quadratic p0 → c → p1, drawn with u; o.col, o.w, o.head
export function arrow(ctx, p0, c, p1, u, o = {}) {
  if (u <= 0) return null; const N = 40, n = Math.max(2, Math.round(N * clamp(u))), q = (s) => { const m = 1 - s; return [m * m * p0[0] + 2 * m * s * c[0] + s * s * p1[0], m * m * p0[1] + 2 * m * s * c[1] + s * s * p1[1]]; };
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = o.col ?? CYAN.body; ctx.lineWidth = o.w ?? 7;
  ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = q(i / (N - 1)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  const [hx, hy] = q((n - 1) / (N - 1)), [px, py] = q(Math.max(0, (n - 3) / (N - 1))), a = Math.atan2(hy - py, hx - px), s = (o.head ?? 24) * smooth(clamp(u * 3));
  ctx.fillStyle = o.col ?? CYAN.body; ctx.beginPath(); ctx.moveTo(hx + Math.cos(a) * s * .4, hy + Math.sin(a) * s * .4); ctx.lineTo(hx + Math.cos(a + 2.5) * s, hy + Math.sin(a + 2.5) * s); ctx.lineTo(hx + Math.cos(a - 2.5) * s, hy + Math.sin(a - 2.5) * s); ctx.closePath(); ctx.fill();
  ctx.restore(); return [hx, hy];
}
// ---------------------------------------------------------------- the wire (kit bulbWire geometry) + own tags that flip to an icon
export const WIRE = { x0: 260, x1: 1760, y: 150, sag: 50, big: [8, 9, 10] };
export const wirePt = (u, t) => [lerp(WIRE.x0, WIRE.x1, u), WIRE.y + WIRE.sag * Math.sin(Math.PI * u) + Math.sin(t * .8 + u * 4) * 3];
export const bulbR = (i) => (WIRE.big.includes(i + 1) ? 20 : 15);
const bulbSw = (i, t) => Math.sin(t * 1.1 + i * .7) * .06;
export const bulbC = (i, t) => { const [x, y] = wirePt((i + .5) / 10, t), r = bulbR(i), a = bulbSw(i, t); return [x - Math.sin(a) * r * 1.8, y + Math.cos(a) * r * 1.8]; };
export function wire(ctx, t, o = {}) { K.bulbWire(ctx, t, { x0: WIRE.x0, x1: WIRE.x1, y: WIRE.y, sag: WIRE.sag, big: WIRE.big, lit: o.lit, unroll: o.unroll, a: o.a }); }
// wireTag(): paper tag under bulb i. o.drop 0..1 (string lengthens, tag swings in), o.flip 0..1 (blank back → face), o.face(ctx, w, h), o.w, o.h, o.away (turned edge-on)
export function wireTag(ctx, i, t, o = {}) {
  const d = clamp(o.drop ?? 1); if (d <= 0 || (o.a ?? 1) <= 0) return; const [x, y] = wirePt((i + .5) / 10, t), r = bulbR(i), a = bulbSw(i, t), w = o.w ?? 92, h = o.h ?? 70, L = 26 * expoOut(d);
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(d * 3); ctx.translate(x, y); ctx.rotate(a + (1 - expoOut(d)) * .5 * Math.sin(t * 3 + i));
  ctx.strokeStyle = rgba(PAPER.edge, .75); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(0, r * 3); ctx.lineTo(0, r * 3 + L); ctx.stroke();
  const f = clamp(o.flip ?? 0), sx = Math.max(.04, Math.abs(Math.cos(Math.PI * f))) * (1 - .9 * clamp(o.away ?? 0)), ty = r * 3 + L;
  ctx.translate(0, ty); ctx.scale(sx, 1);
  ctx.fillStyle = rgba('#05070f', .3); rr(ctx, -w / 2 + 4, 6, w, h, 6); ctx.fill();
  ctx.fillStyle = f < .5 ? mixHex(PAPER.body, PAPER.edge, .25) : lin(ctx, -w / 2, 0, w / 2, h, [[0, PAPER.lit], [1, PAPER.body]]); rr(ctx, -w / 2, 0, w, h, 6); ctx.fill();
  ctx.fillStyle = '#2a3566'; ctx.beginPath(); ctx.arc(0, 9, 3.5, 0, 7); ctx.fill();
  if (f < .5) { filler(ctx, -w * .34, h * .42, w * .68, 3, { seed: 40 + i, lh: 12, bh: 5 }); }
  else if (o.face) { ctx.save(); ctx.translate(-w / 2, 0); o.face(ctx, w, h); ctx.restore(); }
  ctx.restore();
}
// icons for the four named tasks (drawn in a tag of w × h)
export function iconPad(ctx, w, h) { pad(ctx, w / 2, h * .58, w * .22); }
export function iconWreath(ctx, w, h, u = 1, col = GOLD.base) {
  const cx = w / 2, cy = h * .6, r = Math.min(w, h) * .3; ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 2.4;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI / 2 + sd * .25, Math.PI / 2 + sd * (.25 + 2.3 * clamp(u)), sd < 0); ctx.stroke();
    for (let k = 0; k < 6; k++) { const q = Math.PI / 2 + sd * (.45 + k * .36); if ((k + 1) / 6 > clamp(u) + .01) break; const lx = cx + Math.cos(q) * r, ly = cy + Math.sin(q) * r;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(q + sd * .9); ctx.beginPath(); ctx.ellipse(0, -r * .2, r * .1, r * .22, 0, 0, 7); ctx.fill(); ctx.restore(); } }
  ctx.restore();
}
export function iconPaper(ctx, w, h) { ctx.save(); ctx.fillStyle = '#e9e4d2'; ctx.fillRect(w * .2, h * .3, w * .6, h * .56); ctx.fillStyle = PAPER.ink; ctx.fillRect(w * .26, h * .36, w * .48, h * .09);
  ctx.fillStyle = rgba(PAPER.ink2, .7); for (let k = 0; k < 4; k++) { ctx.fillRect(w * .26, h * (.52 + k * .08), w * .2, 3); ctx.fillRect(w * .54, h * (.52 + k * .08), w * .2, 3); } ctx.restore(); }
export function iconReel(ctx, w, h, t = 0) { const cx = w / 2, cy = h * .6, r = Math.min(w, h) * .27; ctx.save(); ctx.fillStyle = '#26326e'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.fillStyle = PAPER.lit; for (let k = 0; k < 5; k++) { const q = k * Math.PI * 2 / 5 + t * .4; ctx.beginPath(); ctx.arc(cx + Math.cos(q) * r * .55, cy + Math.sin(q) * r * .55, r * .2, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.arc(cx, cy, r * .12, 0, 7); ctx.fill(); ctx.restore(); }
// ---------------------------------------------------------------- reading lamp (5.40), cinema (5.41)
export function readingNook(ctx, t, o = {}) {   // you in an armchair under a lamp; the open book glows (o.glow); (x, y) = book centre
  const x = o.x ?? 980, y = o.y ?? 560, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x - 40, y - 260, 620, .3 * (.85 + .15 * Math.sin(t * 1.3)), '#f0b46a', '#ffe8bc');
  ctx.strokeStyle = '#2a2350'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 330, 800); ctx.lineTo(x - 330, y - 300); ctx.quadraticCurveTo(x - 300, y - 380, x - 160, y - 360); ctx.stroke();
  ctx.fillStyle = '#2a2350'; ctx.beginPath(); ctx.moveTo(x - 200, y - 390); ctx.lineTo(x - 90, y - 390); ctx.lineTo(x - 60, y - 320); ctx.lineTo(x - 230, y - 320); ctx.closePath(); ctx.fill();
  K.halo(ctx, x - 145, y - 315, 160, .55, GOLD.base, GOLD.core);
  ctx.fillStyle = '#1a1744'; rr(ctx, x - 250, y - 150, 340, 380, 60); ctx.fill(); ctx.fillStyle = '#221d52'; rr(ctx, x - 290, y + 20, 420, 200, 40); ctx.fill();
  K.you(ctx, x - 70, y + 190, 300, t, { dir: 1, lean: .08, look: -.1, armR: [1.1, 2.3], armL: [1.0, 2.2] });
  const g = o.glow ?? 1; K.halo(ctx, x + 10, y - 20, 140, .5 * g, GOLD.base, '#fff6d6');
  ctx.save(); ctx.translate(x + 12, y - 18); ctx.rotate(-.12); ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(-46, -8); ctx.quadraticCurveTo(-22, -16, 0, -6); ctx.quadraticCurveTo(22, -16, 46, -8); ctx.lineTo(46, 22); ctx.quadraticCurveTo(22, 14, 0, 24); ctx.quadraticCurveTo(-22, 14, -46, 22); ctx.closePath(); ctx.fill();
  const pf = (t * .35) % 1; ctx.fillStyle = rgba(PAPER.body, .9 * Math.sin(Math.PI * pf)); ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(46 * Math.cos(Math.PI * pf), -10 - 8 * Math.sin(Math.PI * pf)); ctx.lineTo(46 * Math.cos(Math.PI * pf), 20 - 8 * Math.sin(Math.PI * pf)); ctx.lineTo(0, 24); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
}
export function cinema(ctx, t, o = {}) {   // a screen with rows of silhouettes in its light; o.scr = [x, y, w, h], o.a
  const a = o.a ?? 1; if (a <= 0) return; const [x, y, w, h] = o.scr ?? [460, 150, 1000, 420]; ctx.save(); ctx.globalAlpha *= a;
  const fl = .85 + .15 * Math.sin(t * 7.3) * Math.sin(t * 2.1);
  K.halo(ctx, x + w / 2, y + h / 2, w * .9, .3 * fl, '#bcd2ff', '#f4f7ff');
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, mixHex('#dfe6ff', '#9db8ff', .3)], [1, '#f2efe0']]); ctx.globalAlpha *= .92; ctx.fillRect(x, y, w, h); ctx.globalAlpha /= .92;
  ctx.fillStyle = rgba('#7d8fc8', .5); ctx.beginPath(); ctx.moveTo(x + w * .1, y + h); ctx.lineTo(x + w * .35, y + h * .45); ctx.lineTo(x + w * .52, y + h * .7); ctx.lineTo(x + w * .7, y + h * .35); ctx.lineTo(x + w * .95, y + h); ctx.closePath(); ctx.fill();
  for (let row = 0; row < 3; row++) { const yy = 760 + row * 70, n = 9 + row; for (let k = 0; k < n; k++) { const xx = 200 + (k + .5) * (1520 / n) + (row % 2) * 40, s = 70 + row * 16;
    ctx.fillStyle = mixHex('#0a0f33', '#05081e', row / 2); ctx.beginPath(); ctx.ellipse(xx, yy - s * .55, s * .2, s * .24, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(xx, yy + s * .1, s * .42, s * .42, 0, Math.PI, 0); ctx.fill(); } }
  ctx.restore();
}
// ---------------------------------------------------------------- coin (5.52), forecast card without a date (5.53), the pin 31 DEC 2027 (5.54)
export function coin(ctx, x, y, r, spin, t, o = {}) {   // spin = turns (float); edge-on when |cos| small
  const c = Math.cos(spin * Math.PI * 2), sx = Math.max(.08, Math.abs(c)); ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.scale(sx, 1);
  ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.arc(0, 3, r, 0, 7); ctx.fill(); ctx.fillStyle = lin(ctx, -r, -r, r, r, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .8); ctx.lineWidth = r * .08; ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, 7); ctx.stroke();
  T(ctx, c > 0 ? '?' : '?', 0, r * .32, { size: r * .95, serif: true, col: GOLD.shade, align: 'center' }); ctx.restore();
}
export function forecastCard(ctx, x, y, w, h, t, o = {}) {   // centre x, y; o.date 0..1 (the date field filled), o.hole (pin entry) , o.a
  paper(ctx, x - w / 2, y - h / 2, w, h, { a: o.a, rot: o.rot ?? 0, draw: (c, ww, hh) => {
    K.T(c, 'FORECAST', ww * .08, hh * .2, { size: hh * .1, weight: 600, col: PAPER.ink2, spacing: .2 });
    c.fillStyle = PAPER.ink; c.fillRect(ww * .08, hh * .27, ww * .5, 4); filler(c, ww * .08, hh * .38, ww * .8, 3, { seed: 12, lh: hh * .09, bh: 6 });
    K.T(c, 'WHEN:', ww * .08, hh * .82, { size: hh * .085, weight: 600, col: PAPER.ink2, spacing: .16 });
    c.setLineDash([8, 7]); c.strokeStyle = rgba(PAPER.ink2, .7); c.lineWidth = 2; c.strokeRect(ww * .32, hh * .7, ww * .58, hh * .16); c.setLineDash([]);
    const dk = clamp(o.date ?? 0); if (dk > 0) K.T(c, '31 DEC 2027', ww * .61, hh * .82, { size: hh * .1, weight: 700, col: PAPER.ink, align: 'center', spacing: .08, a: dk });
  } });
}
export function datePin(ctx, x, y, u, o = {}) {   // a long gold pin stabbing down into (x, y): u 0 above, 1 in; head shows 31 DEC 2027 on a flag
  if (u <= 0) return; const e = expoIn(clamp(u)), dy = (1 - e) * -340, a = clamp(u * 4) * (o.a ?? 1);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + dy);
  ctx.strokeStyle = rgba(P.cream, .9); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -150); ctx.stroke();
  ctx.fillStyle = GOLD.mark; ctx.beginPath(); ctx.arc(0, -150, 16, 0, 7); ctx.fill();
  ctx.fillStyle = GOLD.lit; rr(ctx, 14, -196, 214, 52, 6); ctx.fill(); T(ctx, '31 DEC 2027', 121, -161, { size: 26, weight: 700, col: PAPER.ink, align: 'center', spacing: .08 });
  ctx.restore();
}
// ---------------------------------------------------------------- your kitchen table from above (5.60): plates, hands, the lamp's light
export function kitchenTop(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const cx = o.x ?? 960, cy = o.y ?? 520, R0 = o.r ?? 300; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#120f30'], [1, '#0b0a26']]); ctx.fillRect(-W, -H, 3 * W, 3 * H);
  K.halo(ctx, cx, cy, R0 * 2.3, .42 * (.92 + .08 * Math.sin(t * 1.2)), '#f0b46a', '#ffe6b8');
  ctx.fillStyle = rgba('#05070f', .4); ctx.beginPath(); ctx.ellipse(cx + 14, cy + 22, R0, R0 * .98, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, cx - R0 * .2, cy - R0 * .25, R0 * 1.2, [[0, '#4a3a5e'], [1, '#2a2148']]); ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 7); ctx.fill();
  for (let k = 0; k < 4; k++) { const q = -Math.PI / 2 + k * Math.PI / 2, px = cx + Math.cos(q) * R0 * .62, py = cy + Math.sin(q) * R0 * .62;
    ctx.fillStyle = rgba('#05070f', .3); ctx.beginPath(); ctx.arc(px + 4, py + 6, R0 * .17, 0, 7); ctx.fill();
    ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.arc(px, py, R0 * .17, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, R0 * .12, 0, 7); ctx.stroke();
    const hx = cx + Math.cos(q) * R0 * .93, hy = cy + Math.sin(q) * R0 * .93, mv = Math.sin(t * .9 + k * 1.7) * 6;   // a hand (sleeve + hand) reaching in from each seat
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(q + Math.PI); ctx.fillStyle = k === 2 ? P.coat : ['#3a4a9a', '#2d3a86', '#2d3a86', '#33428f'][k]; rr(ctx, -16, -28 - mv, 32, 70, 14); ctx.fill();
    ctx.fillStyle = mixHex(P.shade0, P.night1, .35); ctx.beginPath(); ctx.ellipse(0, 40 - mv, 14, 18, 0, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = PAPER.body; ctx.beginPath(); ctx.arc(cx, cy, R0 * .14, 0, 7); ctx.fill(); ctx.fillStyle = rgba(GOLD.base, .8); ctx.beginPath(); ctx.arc(cx, cy, R0 * .09, 0, 7); ctx.fill();
  ctx.restore();
}

// ================================================================ SCHLUSS (S.01–END): the H.11 callback world (looks copied from P1 lib/f111_p1.mjs
// houses/stream/yearSheet/rings so the callback matches; report to the lead for one shared kit version). WIN = your lit window (16:9, = P1 WIN),
// DSK = the machines' disc on the horizon. S01WIN is where 5.60's kitchen table pulls into.
export const WIN = [1316, 530, 288, 162], DSK = { x: 330, y: 640, r: 64 }, S01WIN = WIN, BASE = 896;
export function rings(ctx, x, y, r0, r1, n, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lw = o.w ?? 2.2, col = o.col ?? GOLD.lit;
  for (let i = 0; i < n; i++) {
    const f = ((((i / n) - t * (o.speed ?? .045)) % 1) + 1) % 1, r = lerp(r0, r1, f), k = Math.sin(Math.PI * f) ** .8 * (1 - f * .55);
    ctx.lineWidth = lw; ctx.strokeStyle = rgba(col, .55 * a * k); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.lineWidth = lw * 5; ctx.strokeStyle = rgba(col, .12 * a * k); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
export function lightSheet(ctx, x, y, r, w, h, a = 1, o = {}) {   // one thin cyan light page (= P1 yearSheet without label)
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, rgba(CYAN.core, .34)], [1, rgba(CYAN.body, .12)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.core, .75); ctx.lineWidth = 1.6; ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(CYAN.core, .16); ctx.fillRect(-w * .36, -h * .08 + i * h * .14, w * .72 * (i % 2 ? .62 : .9), 2); }
  ctx.restore();
}
// the row of houses with your window (o.win, o.lit 0..1, o.inside(ctx, win), o.lamp 0..1 = lamp inside on, o.dawn 0..1 = morning light)
export function houses(ctx, t, base, o = {}) {
  const row = [[880, 300, 250, '#0c1438'], [1170, 330, 270, '#0e173e'], [1460, 420, 400, '#121c4a'], [1800, 340, 260, '#0d153c']], dawn = o.dawn ?? 0;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (const [x, wallH, w, col0] of row) {
    const col = mixHex(col0, '#3a3466', .5 * dawn), mine = x === 1460, top = base - wallH, peak = top - w * .42;
    ctx.fillStyle = lin(ctx, 0, peak, 0, base, [[0, mixHex(col, P.blue1, .15)], [1, col]]);
    ctx.beginPath(); ctx.moveTo(x - w / 2, base); ctx.lineTo(x - w / 2, top); ctx.lineTo(x, peak); ctx.lineTo(x + w / 2, top); ctx.lineTo(x + w / 2, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, top + 2); ctx.lineTo(x, peak - 2); ctx.lineTo(x + w / 2 + 6, top + 2); ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(x + w * .22, peak + w * .1, w * .09, w * .2);
    if (!mine) { ctx.fillStyle = rgba('#f3c66e', .18 * (1 - .6 * dawn)); ctx.fillRect(x - w * .2, top + wallH * .3, w * .16, wallH * .18); }
  }
  if (o.win) { const [x, y, w, h] = o.win, L = o.lit ?? 1;
    if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w / 2, y + h / 2, w * 1.4, [[0, rgba(P.halo0, .35 * L)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - w, y - h * 2, w * 3, h * 5); ctx.restore(); }
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#1c2250', mixHex('#3a3050', P.halo1, .55), L)], [1, mixHex('#141a40', mixHex('#2a2445', P.shade0, .5), L)]]); ctx.fillRect(x, y, w, h);
      if (o.inside) o.inside(ctx, o.win); ctx.restore();
    ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h); ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(x - 10, y + h + 4, w + 20, 6); }
  ctx.restore();
}
// a flowing ribbon of cyan light along a cubic bezier p0..p3, wide at the source and thinning (w0 → w1); u = how far it has flowed; returns its head
export function bz(p, s) { const m = 1 - s; return [m * m * m * p[0][0] + 3 * m * m * s * p[1][0] + 3 * m * s * s * p[2][0] + s * s * s * p[3][0], m * m * m * p[0][1] + 3 * m * m * s * p[1][1] + 3 * m * s * s * p[2][1] + s * s * s * p[3][1]]; }
export function stream(ctx, p, t, u, o = {}) {
  if (u <= 0) return null; const N = 90, pts = [], n = Math.max(2, Math.round(N * clamp(u))); for (let i = 0; i < n; i++) pts.push(bz(p, i / (N - 1)));
  const w0 = o.w0 ?? 30, w1 = o.w1 ?? 3, wd = (i) => lerp(w0, w1, Math.pow(i / (N - 1), o.pow ?? .55)) * (1 + .08 * Math.sin(t * 3 + i * .3)) * (o.slow ? o.slow(i / (N - 1)) : 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= o.a ?? 1;
  const L = [], Rr = []; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = wd(i) / 2; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); }
  for (const [k, col] of [[2.6, rgba(CYAN.deep, .22)], [1.4, rgba(CYAN.body, .25)], [.55, rgba(CYAN.core, .55)]]) { ctx.fillStyle = col; ctx.beginPath();
    L.forEach(([x, y], i) => { const c = pts[i], X = c[0] + (x - c[0]) * k, Y = c[1] + (y - c[1]) * k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
    for (let i = n - 1; i >= 0; i--) { const c = pts[i], [x, y] = Rr[i]; ctx.lineTo(c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k); } ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba(CYAN.core, .9); const sp = o.speed ?? .16;
  for (let j = 0; j < 46; j++) { let s = ((j / 46) + t * sp) % 1; if (o.warp) s = o.warp(s); if (s > (n - 1) / (N - 1)) continue; const [x, y] = bz(p, s), w = wd(Math.round(s * (N - 1))); ctx.beginPath(); ctx.arc(x + Math.sin(j * 7.1) * w * .3, y + Math.cos(j * 3.7) * w * .3, 1.2 + w * .05, 0, 7); ctx.fill(); }
  ctx.restore(); return pts[n - 1];
}
// the machines on the horizon: rings, disc, the ten light pages in an arc (o.u 0..1 pages out, o.flick 0..1 pages flicking = awake)
export function machines(ctx, t, o = {}) {
  const x = o.x ?? DSK.x, y = o.y ?? DSK.y, r = (o.r ?? DSK.r), u = o.u ?? 1, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  rings(ctx, x, y, r * 1.3, r * 3.6, 6, t, { col: CYAN.body, a: .35 + .45 * (o.ring ?? 1), speed: .05 + .04 * (o.flick ?? 0) });
  K.machine(ctx, x, y, r * (.8 + .2 * (o.ring ?? 1)), t, { pupil: false, a: .55 + .45 * (o.ring ?? 1), think: .4 + .4 * (o.flick ?? 0) });
  for (let i = 0; i < 10; i++) { const f = expoOut(clamp(u * 1.4 - i * .04)), q = lerp(-2.75, -.39, i / 9), rr0 = lerp(r * .5, r * 3.2, f), fl = (o.flick ?? 0) * (.5 + .5 * Math.sin(t * 9 + i * 1.7));
    lightSheet(ctx, x + Math.cos(q) * rr0, y + Math.sin(q) * rr0, (q + Math.PI / 2) * f + fl * .12, 40 * lerp(.4, 1, f) * r / 64, 54 * lerp(.4, 1, f) * r / 64, f * (1 - .4 * fl)); }
  ctx.restore();
}
// the street: dark ground strip under the houses with a snow line
export function street(ctx, base, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = lin(ctx, 0, base - 16, 0, H, [[0, mixHex('#18235a', '#4a3c66', .5 * (o.dawn ?? 0))], [1, '#0a1035']]); ctx.fillRect(-200, base, W + 400, H - base + 200);
  ctx.fillStyle = rgba(P.cream, .22); ctx.fillRect(-200, base, W + 400, 3); ctx.restore();
}

// ---------------------------------------------------------------- SCHLUSS props
// the paycheck card face (S.02): title, rows, the amount as a block (no figures), and what the pay is made of: your work + the machines' sliver
export function paycheckFace(ctx, w, h, o = {}) {
  T(ctx, 'PAYCHECK', w * .07, h * .2, { size: h * .085, weight: 700, col: PAPER.ink, spacing: .16 });
  T(ctx, 'DEC 2027', w * .93, h * .2, { size: h * .06, weight: 600, col: PAPER.ink2, align: 'right', spacing: .12 });
  ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(w * .07, h * .27, w * .86, 2);
  filler(ctx, w * .07, h * .36, w * .46, 3, { seed: 77, lh: h * .085, bh: h * .028 });
  ctx.fillStyle = rgba(PAPER.ink, .78); rr(ctx, w * .62, h * .38, w * .31, h * .1, 4); ctx.fill();
  const bx = w * .07, by = h * .7, bw = w * .86, bh = h * .09;
  ctx.fillStyle = rgba(PAPER.ink2, .55); rr(ctx, bx, by, bw * .975, bh, bh * .3); ctx.fill();
  const sl = o.sl ?? 0; if (sl > 0) { const p = 1 + .6 * (o.pulse ?? 0), sx = bx + bw * .975 + 3, sw = Math.max(2, bw * .014 * sl), sh = bh * p;
    ctx.fillStyle = CYAN.body; ctx.fillRect(sx, by + bh / 2 - sh / 2, sw, sh); ctx.strokeStyle = CYAN.deep; ctx.lineWidth = 1.5; ctx.strokeRect(sx, by + bh / 2 - sh / 2, sw, sh); }
}
export const sliverAt = ([x, y, w, h]) => [x + w * (.07 + .86 * .975) + 4, y + h * .745];
// a glass tube that fills with gold from the bottom (S.04 WHAT YOU KNOW)
export function gauge(ctx, x, y, w, h, fill, t, o = {}) {
  if ((o.a ?? 1) <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  rr(ctx, x, y, w, h, w / 2); ctx.fillStyle = rgba('#0a1035', .6); ctx.fill();
  if (fill > 0) { const fh = (h - 8) * clamp(fill), top = y + h - 4 - fh + Math.sin(t * 3) * 1.5; ctx.save(); rr(ctx, x, y, w, h, w / 2); ctx.clip();
    ctx.fillStyle = lin(ctx, 0, top, 0, y + h, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.fillRect(x, top, w, y + h - top); ctx.fillStyle = rgba('#fff6d6', .75); ctx.fillRect(x + 5, top, w - 10, 2); ctx.restore();
    K.halo(ctx, x + w / 2, top, w * 2.4, .28 * clamp(fill * 3), GOLD.base, GOLD.core); }
  rr(ctx, x, y, w, h, w / 2); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
// the checking room (S.05, like P2 4.10: the small lit room at the end of the hall), a cutaway box; SC = its wall screen (16:9)
export const RM = { x: 1180, y: 300, w: 560, h: 420 }, SC = [1290, 348, 320, 180];
export function checkRoom(ctx, t, o = {}) {
  const { x, y, w, h } = RM, fl = y + h, a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  K.halo(ctx, x + w / 2, y + h * .55, w * 1.15, .28, P.halo0, '#fff0c8');
  ctx.fillStyle = lin(ctx, 0, y, 0, fl, [[0, '#272c63'], [1, '#1b204f']]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#12173f'; ctx.fillRect(x, fl - 56, w, 56);
  const [sx, sy, sw, sh] = SC; K.halo(ctx, sx + sw / 2, sy + sh / 2, sw * 1.05, .42, CYAN.body, CYAN.core);
  ctx.fillStyle = '#081226'; rr(ctx, sx - 10, sy - 10, sw + 20, sh + 20, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, sx, sy, sx, sy + sh, [[0, '#11506f'], [1, '#08304a']]); ctx.fillRect(sx, sy, sw, sh);
  if (o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(sx, sy, sw, sh); ctx.clip(); o.screen(ctx, SC); ctx.restore(); }
  ctx.fillStyle = '#0c1134'; ctx.fillRect(x + 60, fl - 152, w - 120, 12); ctx.fillRect(x + 84, fl - 140, 10, 84); ctx.fillRect(x + w - 94, fl - 140, 10, 84);
  ctx.fillStyle = '#0c1134'; ctx.fillRect(x + 100, fl - 210, 6, 58); ctx.beginPath(); ctx.moveTo(x + 84, fl - 210); ctx.lineTo(x + 122, fl - 210); ctx.lineTo(x + 112, fl - 232); ctx.lineTo(x + 94, fl - 232); ctx.closePath(); ctx.fill();
  K.halo(ctx, x + 103, fl - 200, 90, .5, GOLD.base, GOLD.core);
  K.you(ctx, x + w * .86, fl - 46, 250, t, { view: 'back', look: .3 + .25 * (o.look ?? 0), back: .55, armR: [.25, .4], armL: [-.2, -.3] });
  ctx.strokeStyle = rgba(P.cream, .42); ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.restore();
}
// the news ticker (S.06): a long dark band with a gold NEWS tag and scrolling headline bars; o.rect, o.u (draws in), o.a
export const TK = [140, 318, 860, 64];
export function ticker(ctx, t, o = {}) {
  const [x, y, w, h] = o.rect ?? TK, u = o.u ?? 1, a = o.a ?? 1; if (a <= 0 || u <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; const ww = w * expoOut(u);
  ctx.fillStyle = '#060a20'; rr(ctx, x, y, ww, h, 8); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .5); ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); rr(ctx, x + 130, y + 4, Math.max(0, ww - 134), h - 8, 6); ctx.clip(); const off = (t * 80) % 260;
  for (let k = -1; k < w / 260 + 2; k++) { const bx = x + 140 + k * 260 - off; ctx.fillStyle = rgba(P.cream, .55); rr(ctx, bx, y + h * .36, 150, h * .28, 4); ctx.fill(); ctx.fillStyle = rgba(GOLD.lit, .7); ctx.beginPath(); ctx.arc(bx + 200, y + h / 2, 4, 0, 7); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = GOLD.mark; rr(ctx, x + 10, y + 12, 108, h - 24, 4); ctx.fill(); T(ctx, 'NEWS', x + 64, y + h / 2 + 8, { size: 21, weight: 800, col: PAPER.ink, align: 'center', spacing: .14 });
  ctx.restore();
}
// a crowd of small silhouettes seen from behind, waiting (o.x0, o.x1, o.base, o.n, o.h, o.look, o.a, o.seed, o.in = 0..1 staggered arrival)
export function crowd(ctx, t, o = {}) {
  const r = prng(o.seed ?? 606), n = o.n ?? 14, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const ppl = Array.from({ length: n }, (_, i) => ({ x: lerp(o.x0, o.x1, (i + .2 + r() * .6) / n), h: (o.h ?? 130) * (.84 + r() * .32), dy: r() * (o.depth ?? 22), d: r() < .5 ? 1 : -1, lk: r() })).sort((p, q) => p.dy - q.dy);
  ppl.forEach((p, i) => { const k = o.in == null ? 1 : span(o.in * (n + 4) - i * .7, 0, 1); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k;
    K.other(ctx, p.x, o.base + p.dy + (1 - k) * 14, p.h * (1 - .04 * (p.dy / (o.depth ?? 22))), t, { view: 'back', look: (o.look ?? .5) * (.6 + .4 * p.lk), back: .65, dir: p.d, long: p.lk > .5, rim: o.rim }); ctx.restore(); });
  ctx.restore();
}
// a stack of n slabs (cyan light pages or paper pages) on the floor line; o.kind 'light' | 'paper', o.u (slabs stacked so far, float)
export function slabStack(ctx, x, floor, w, sh, n, t, o = {}) {
  const u = o.u ?? n; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < n; i++) { const k = clamp(u - i); if (k <= 0) break; const e = expoOut(k), yy = floor - (i + 1) * sh - (1 - e) * 60, xx = x - w / 2 + Math.sin(i * 2.3) * 3;
    ctx.save(); ctx.globalAlpha *= clamp(k * 3);
    if (o.kind === 'paper') { ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(xx + 6, yy + 6, w, sh - 4); ctx.fillStyle = lin(ctx, xx, yy, xx + w, yy + sh, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(xx, yy, w, sh - 4); ctx.fillStyle = rgba(PAPER.edge, .8); ctx.fillRect(xx, yy + sh - 7, w, 3); }
    else { ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, yy, 0, yy + sh, [[0, rgba(CYAN.core, .42)], [1, rgba(CYAN.body, .16)]]); ctx.fillRect(xx, yy, w, sh - 5); ctx.strokeStyle = rgba(CYAN.core, .75); ctx.lineWidth = 1.6; ctx.strokeRect(xx, yy, w, sh - 5); }
    ctx.restore(); }
  ctx.restore();
}
// the warning sign (S.11–S.12): hangs on two chains from the sky; front blue-grey WARNING, back warm gold with a crescent moon. o.turn 0..1, o.drop 0..1, o.t0 (landing, for the swing)
export function sign(ctx, x, y, w, h, t, o = {}) {
  const d = clamp(o.drop ?? 1); if (d <= 0) return; const e = expoOut(d), land = o.t0 ?? 0, sw = t > land ? .09 * Math.exp(-(t - land) * 1.4) * Math.sin((t - land) * 4.6) : 0, ang = sw + Math.sin(t * .7) * .012;
  const yy = y - (1 - e) * 700; ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(d * 3);
  ctx.translate(x, yy - h * 1.6); ctx.rotate(ang); ctx.translate(0, h * 1.6);
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 3; for (const sx of [-w * .32, w * .32]) { ctx.setLineDash([10, 6]); ctx.beginPath(); ctx.moveTo(sx, -h / 2); ctx.lineTo(sx * .6, -h / 2 - 900); ctx.stroke(); } ctx.setLineDash([]);
  const k = Math.cos(Math.PI * clamp(o.turn ?? 0)), warm = k < 0; ctx.scale(Math.max(.03, Math.abs(k)), 1);
  ctx.fillStyle = rgba('#05070f', .4); rr(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 14); ctx.fill();
  ctx.fillStyle = warm ? lin(ctx, 0, -h / 2, 0, h / 2, [[0, GOLD.lit], [1, GOLD.base]]) : lin(ctx, 0, -h / 2, 0, h / 2, [[0, '#3a4680'], [1, '#26305e']]); rr(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill();
  ctx.strokeStyle = warm ? rgba('#fff6d6', .8) : rgba(STEEL.lit, .85); ctx.lineWidth = 5; rr(ctx, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 9); ctx.stroke();
  if (!warm) T(ctx, 'WARNING', 0, h * .14, { size: h * .36, weight: 800, col: STEEL.lit, align: 'center', spacing: .2 });
  else { ctx.fillStyle = '#5a4020'; ctx.beginPath(); ctx.arc(0, 0, h * .3, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(h * .12, -h * .08, h * .27, 0, 7); ctx.fill();
    for (const [sx, sy, s] of [[-w * .3, -h * .1, 6], [w * .28, h * .12, 5], [w * .34, -h * .18, 4]]) { ctx.fillStyle = '#5a4020'; ctx.beginPath(); ctx.arc(sx, sy, s, 0, 7); ctx.fill(); } }
  ctx.restore();
}
// a gate on the stream (S.14): a tall arch outline; o.u draws it, o.gold 0..1 glows it gold
export function gate(ctx, x, y, w, h, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const g = o.gold ?? 0; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (g > 0) K.halo(ctx, x, y, h * .9, .45 * g, GOLD.base, GOLD.core);
  const col = mixHex(P.cream, GOLD.mark, g); ctx.strokeStyle = rgba(col, .85); ctx.lineWidth = 5 + 2 * g; ctx.lineCap = 'round';
  const per = 2 * h + Math.PI * w / 2, L = per * expoOut(u); ctx.setLineDash([L, per]); ctx.beginPath(); ctx.moveTo(x - w / 2, y + h / 2); ctx.lineTo(x - w / 2, y - h / 2 + w / 2); ctx.arc(x, y - h / 2 + w / 2, w / 2, Math.PI, 0); ctx.lineTo(x + w / 2, y + h / 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = rgba(col, .8); ctx.fillRect(x - w / 2 - 14, y + h / 2, w + 28, 6 * u);
  ctx.restore();
}
// gateWarp(): phase → position along a stream whose speed drops after each gate (gates gs ascending 0..1, speeds vs = one more than gates)
export function gateWarp(gs, vs) {
  const b = [0, ...gs, 1], tau = vs.map((v, k) => (b[k + 1] - b[k]) / Math.max(.02, v)), tot = tau.reduce((p, q) => p + q, 0);
  return (p) => { let tg = p * tot; for (let k = 0; k < vs.length; k++) { if (tg <= tau[k] || k === vs.length - 1) return b[k] + Math.min(tg, tau[k]) * Math.max(.02, vs[k]); tg -= tau[k]; } return 1; };
}
// the meeting table (S.17): chairs, people seated behind a solid table front, one empty chair; o.empty (index), o.a, o.people 0..1
export const MTG = { x0: 470, x1: 1450, y: 640, floor: 800, seats: [570, 770, 960, 1150, 1350], empty: 2 };
export function meeting(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const { x0, x1, y, floor, seats } = MTG;
  K.halo(ctx, 960, y - 160, 700, .26, P.halo0, '#fff0c8');
  ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(960, -40); ctx.lineTo(960, y - 330); ctx.stroke();
  ctx.fillStyle = '#0d1236'; ctx.beginPath(); ctx.moveTo(910, y - 330); ctx.lineTo(1010, y - 330); ctx.lineTo(990, y - 360); ctx.lineTo(930, y - 360); ctx.closePath(); ctx.fill(); K.halo(ctx, 960, y - 320, 160, .6, GOLD.base, GOLD.core);
  seats.forEach((sx, i) => { ctx.fillStyle = i === (o.empty ?? 2) ? '#2c3576' : '#1a2154'; rr(ctx, sx - 52, y - 190, 104, 150, 14); ctx.fill(); ctx.fillStyle = rgba(P.halo0, .14); rr(ctx, sx - 52, y - 190, 104, 10, 5); ctx.fill();
    if (i !== (o.empty ?? 2) && (o.people ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= o.people ?? 1; K.other(ctx, sx, y + 95, 300, t, { dir: sx < 960 ? 1 : -1, long: true, rim: P.halo0, light: sx < 960 ? 1 : -1, armR: [.9, 1.5], armL: [-.6, -1.2] }); ctx.restore(); } });
  ctx.fillStyle = lin(ctx, 0, y, 0, floor, [[0, '#2a3270'], [1, '#141a46']]); ctx.fillRect(x0, y, x1 - x0, floor - y); ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(x0 - 10, y - 4, x1 - x0 + 20, 8);
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(x0 - 40, floor, x1 - x0 + 80, 6);
  ctx.restore();
}
// the YOU tag (S.17): a small gold tag on a string, dropping onto the empty chair's back at (x, y)
export function youTag(ctx, x, y, t, u, t0, text = 'YOU') {
  if (u <= 0) return; const e = expoOut(clamp(u)), sw = t > t0 ? .3 * Math.exp(-(t - t0) * 2.2) * Math.sin((t - t0) * 7) : .25 * (1 - e);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y - (1 - e) * 420); ctx.rotate(sw);
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 34); ctx.stroke();
  ctx.fillStyle = GOLD.mark; rr(ctx, -44, 34, 88, 50, 6); ctx.fill(); ctx.fillStyle = '#5a4020'; ctx.beginPath(); ctx.arc(0, 44, 3.5, 0, 7); ctx.fill();
  const tw = Math.max(88, measure(text, 24, false, 800) + text.length * 24 * .14 + 28); if (tw > 88) { ctx.fillStyle = GOLD.mark; rr(ctx, -tw / 2, 34, tw, 50, 6); ctx.fill(); ctx.fillStyle = '#5a4020'; ctx.beginPath(); ctx.arc(0, 44, 3.5, 0, 7); ctx.fill(); }
  T(ctx, text, 0, 72, { size: 24, weight: 800, col: PAPER.ink, align: 'center', spacing: .14 }); ctx.restore();
}
// the New Year's Eve room (S.18): back wall with a big window onto the night city (fireworks of light, snow); o.a
export function nyeRoom(ctx, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const [wx, wy, ww, wh] = [360, 250, 1200, 450];
  ctx.fillStyle = '#10153d'; ctx.fillRect(-200, -200, W + 400, H + 400);
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#0a0e2e'], [1, '#1d2560']]); ctx.fillRect(wx, wy, ww, wh);
  const r = prng(2027); for (let i = 0; i < 60; i++) { const bx = wx + r() * ww, bh = 40 + r() * 160, bw = 30 + r() * 60; ctx.fillStyle = mixHex('#0a1035', '#141c4f', r()); ctx.fillRect(bx, wy + wh - bh, bw, bh); if (r() < .7) { ctx.fillStyle = rgba('#f3c66e', .25 + .2 * r()); ctx.fillRect(bx + bw * .3, wy + wh - bh * .7, 4, 4); } }
  K.snow(ctx, t, { a: .8 }); ctx.restore();
  ctx.strokeStyle = '#070a24'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh); for (const k of [1, 2]) { ctx.fillStyle = '#070a24'; ctx.fillRect(wx + ww * k / 3 - 6, wy, 12, wh); }
  ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(wx - 16, wy + wh + 8, ww + 32, 6);
  ctx.fillStyle = '#0b1034'; ctx.fillRect(-200, 800, W + 400, 400);
  ctx.restore();
}
// big serif number (S.18 countdown), drawn rising in with u
export function bigNum(ctx, s, x, y, size, u, o = {}) { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); const k = .8 + .2 * expoOut(u); ctx.translate(x, y); ctx.scale(k, k); T(ctx, s, 0, 0, { size, serif: true, col: o.col ?? P.cream, align: 'center' }); ctx.restore(); }
// per-page marks for "every page written" (S.19, END)
export const MK = (m) => { const r = prng(500 + m * 17), out = []; for (let i = 0; i < 4 + (m % 3); i++) out.push([Math.floor(r() * 7), Math.floor(r() * 5), r() < .5 ? 'circle' : 'tick']); return out; };
// the channel's eye (S.20–S.21): a gold ring with a pupil that looks at (lx 0..1: left .. right); o.u draws, o.pulse
export function eyeRing(ctx, x, y, r, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const p = o.pulse ?? 0; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  K.halo(ctx, x, y, r * (2.4 + .8 * p), .35 + .25 * p, GOLD.base, GOLD.core);
  ring(ctx, x, y, r * (1 + .08 * p), u, { w: 7, col: GOLD.mark });
  const lx = o.look ?? .5, px = x + (lx - .5) * r * .7; ctx.fillStyle = rgba(GOLD.lit, clamp(u * 2 - 1)); ctx.beginPath(); ctx.arc(px, y, r * .3, 0, 7); ctx.fill();
  ctx.restore();
}
// the subscribe button (S.22): o.u (grows from the ring), o.done 0..1 (SUBSCRIBED), o.press 0..1 (click squash)
export function subButton(ctx, x, y, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; const d = clamp(o.done ?? 0), pr = Math.sin(Math.PI * clamp(o.press ?? 0)), w = lerp(160, 420, expoOut(u)) * (1 - .06 * pr), h = lerp(160, 96, expoOut(u)) * (1 - .1 * pr);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; K.halo(ctx, x, y, w * .9, .25 * (1 - d), GOLD.base, GOLD.core);
  ctx.fillStyle = d < .5 ? GOLD.mark : '#2a3266'; rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); if (d >= .5) { ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2; ctx.stroke(); }
  const ta = span(u, .5, 1); if (ta > 0) { if (d < .5) T(ctx, 'SUBSCRIBE', x, y + 11, { size: 32, weight: 800, col: PAPER.ink, align: 'center', spacing: .14, a: ta * (1 - d * 2) });
    else { T(ctx, 'SUBSCRIBED', x + 18, y + 11, { size: 30, weight: 800, col: STEEL.lit, align: 'center', spacing: .14, a: ta * (d * 2 - 1) }); tick(ctx, x - w / 2 + 52, y + 2, 34, (d - .5) * 2, { col: STEEL.lit, glow: false, w: 5 }); } }
  ctx.restore();
}
// how this film is made (S.23): one small frame of a calendar page in three stages: 0 sketch, 1 flat, 2 finished
export function makingFrame(ctx, x, y, w, h, stage, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2); ctx.translate(0, (1 - expoOut(u)) * 40);
  ctx.fillStyle = rgba(P.night0, .5); rr(ctx, x + 8, y + 10, w, h, 8); ctx.fill();
  ctx.fillStyle = stage === 0 ? '#e9e2cf' : stage === 1 ? '#1c2458' : '#141b4c'; rr(ctx, x, y, w, h, 8); ctx.fill();
  ctx.save(); rr(ctx, x, y, w, h, 8); ctx.clip(); const cx = x + w / 2, py = y + h * .18, pw = h * .52, ph = pw * 1.25;
  if (stage === 2) K.halo(ctx, cx - pw * .2, py + ph * .3, pw * 1.6, .35, P.halo0, '#fff0c8');
  if (stage === 0) { ctx.strokeStyle = rgba('#3a3a3a', .8); ctx.lineWidth = 1.6; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.rect(cx - pw / 2 + k * 1.5, py + k, pw, ph); ctx.stroke(); }
    for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(cx - pw * .4, py + ph * (.3 + i * .14)); ctx.lineTo(cx + pw * .4, py + ph * (.3 + i * .14)); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(cx + w * .3, y + h * .9); ctx.lineTo(cx + w * .3, y + h * .55); ctx.stroke(); }
  else { ctx.fillStyle = stage === 1 ? '#efe6cf' : lin(ctx, cx - pw / 2, py, cx + pw / 2, py + ph, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(cx - pw / 2, py, pw, ph);
    ctx.fillStyle = stage === 1 ? '#6a78a8' : PAPER.ink; ctx.fillRect(cx - pw * .4, py + ph * .1, pw * .4, ph * .08); ctx.fillStyle = rgba(PAPER.ink2, .4); for (let i = 1; i < 5; i++) ctx.fillRect(cx - pw * .4, py + ph * (.3 + i * .14), pw * .8, 1.5);
    if (stage === 2) { ctx.strokeStyle = GOLD.mark; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx + pw * .15, py + ph * .58, pw * .1, ph * .06, -.1, 0, 7); ctx.stroke(); K.you(ctx, cx + w * .3, y + h * .92, h * .42, t, { pose: 'look' }); }
    else { ctx.fillStyle = '#f2b632'; ctx.beginPath(); ctx.moveTo(cx + w * .3, y + h * .55); ctx.lineTo(cx + w * .34, y + h * .92); ctx.lineTo(cx + w * .26, y + h * .92); ctx.closePath(); ctx.fill(); } }
  ctx.restore(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2; rr(ctx, x, y, w, h, 8); ctx.stroke(); ctx.restore();
}
// the pinned comment card (S.25): avatar, name bar, WAITLIST line, the pin (o.pin 0..1 drops), o.u
export function commentCard(ctx, x, y, w, h, t, o = {}) {
  const u = o.u ?? 1; if (u <= 0) return; ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 2); const e = expoOut(u); ctx.translate(x + w / 2, y + h / 2); ctx.scale(.9 + .1 * e, .9 + .1 * e); ctx.translate(-w / 2, -h / 2);
  if (!o.bare) { ctx.fillStyle = rgba(P.night0, .5); rr(ctx, 10, 14, w, h, 14); ctx.fill(); ctx.fillStyle = lin(ctx, 0, 0, w * .4, h, [[0, PAPER.lit], [1, PAPER.body]]); rr(ctx, 0, 0, w, h, 14); ctx.fill(); }   // o.bare: content only (END morph draws the sheet itself)
  ctx.fillStyle = '#2a3566'; ctx.beginPath(); ctx.arc(h * .3, h * .36, h * .16, 0, 7); ctx.fill(); ctx.fillStyle = GOLD.mark; ctx.beginPath(); ctx.arc(h * .3, h * .36, h * .07, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAPER.ink, .8); rr(ctx, h * .56, h * .24, w * .22, h * .09, 4); ctx.fill(); ctx.fillStyle = rgba(PAPER.ink2, .5); rr(ctx, h * .56 + w * .25, h * .25, w * .1, h * .07, 4); ctx.fill();
  T(ctx, 'WAITLIST', h * .56, h * .58, { size: h * .15, weight: 800, col: PAPER.ink, spacing: .14 }); filler(ctx, h * .56, h * .7, w * .55, 1, { seed: 9, bh: h * .05 });
  const pk = clamp(o.pin ?? 0); if (pk > 0) { const pe = expoIn(pk), py = -h * .1 - (1 - pe) * 200; ctx.save(); ctx.globalAlpha *= clamp(pk * 3); ctx.translate(w - h * .32, py); ctx.rotate(.5);
    ctx.fillStyle = GOLD.mark; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.fillStyle = rgba(P.cream, .9); ctx.fillRect(-2, 14, 4, 34); ctx.restore();
    T(ctx, 'PINNED', w - h * .32 - 30, h * .3, { size: h * .09, weight: 700, col: PAPER.ink2, align: 'right', spacing: .14, a: span(pk, .8, 1) }); }
  ctx.restore();
}
// END: your room at the first light of 1 January: window with the dawn (snow, the disc small and calm), the calendar on the wall, you
export const ENDW = [690, 250, 400, 460], ENDCAL = { x: 1180, y: 300, w: 150 };
export function endRoom(ctx, t, o = {}) {
  const u = o.dawn ?? 1, [wx, wy, ww, wh] = ENDW; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex('#141a46', '#2a2246', .5 * u)], [1, mixHex('#0d1234', '#1e1838', .5 * u)]]); ctx.fillRect(-400, -400, W + 800, H + 800);
  K.halo(ctx, wx + ww / 2, wy + wh * .7, ww * 1.6, .25 + .25 * u, P.halo1, '#ffe2b8');
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex('#141c52', '#3a3a78', u)], [.62, mixHex('#2a2a66', '#f0a868', u * .8)], [1, mixHex('#1e2456', '#ffd9a0', u)]]); ctx.fillRect(wx, wy, ww, wh);
  K.halo(ctx, wx + ww * .62, wy + wh * .78, ww * .7, .35 * u, '#ffcf8a', '#fff3dc');
  machines(ctx, t, { x: wx + ww * .3, y: wy + wh * .66, r: 13, a: .8, ring: .6 });
  ctx.fillStyle = mixHex('#141a46', '#3a2e5a', .6 * u); ctx.beginPath(); ctx.moveTo(wx, wy + wh * .8); for (let i = 0; i <= 12; i++) ctx.lineTo(wx + ww * i / 12, wy + wh * (.78 + .03 * Math.sin(i * 1.7))); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx, wy + wh); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(wx, wy + wh * .8, ww, 2);
  K.snow(ctx, t, { a: .9 }); ctx.restore();
  ctx.strokeStyle = '#0a0f30'; ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.fillStyle = '#0a0f30'; ctx.fillRect(wx + ww / 2 - 5, wy, 10, wh); ctx.fillRect(wx, wy + wh * .42, ww, 10);
  ctx.fillStyle = rgba(P.cream, .55); ctx.fillRect(wx - 18, wy + wh + 6, ww + 36, 8);
  K.wallCalendar(ctx, ENDCAL.x, ENDCAL.y, t, { w: ENDCAL.w, page: 11, marks: MK(11), lamp: .4 + .4 * u });
  K.you(ctx, wx + ww * .5, wy + wh + 190, 230, t, { view: 'back', look: .45, back: .7 });
  ctx.fillStyle = mixHex('#0b1032', '#1a1530', .5 * u); ctx.fillRect(-400, wy + wh + 190, W + 800, 600);
  ctx.restore();
}
