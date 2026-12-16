// Film 100 · builder B2 helpers (c07–c11). Owned by B2; the shared kit (lib/f100_kit.mjs) stays untouched. Same rules as the kit:
// pure functions of t, seeded randomness only, never setTransform, design space 1920×1080, nothing important below y 860, HUD zones free.
import * as K from './f100_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rad, lin, prng, drift, halo, T, big, caps, measure, GOLD, STEEL, AMBER, NIGHT, CYAN, INK, SUN, DAWN } = K;

// ---------------------------------------------------------------- small tools
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
// the slow push every shot lives in (nothing ever stands still): z grows by `amt` over the shot, plus a little drift
export function push(ctx, t, s, o = {}) { const z = 1 + (o.amt ?? .035) * sineIO(span(t, s.a - .5, s.b)); zoomAt(ctx, z, (o.fx ?? W / 2) + drift(t, o.dx ?? 4, o.ph ?? 1), (o.fy ?? H / 2) + drift(t, o.dy ?? 3, (o.ph ?? 1) + 2)); return z; }
// panS(o): K.panFn with a calmer ease (sineIO by default, o.ease) for pans that carry big bright objects (a quartIO full-frame pan reads as a
//   whip). Same contract: A slides out, B slides in (o.dir -1 = the camera pans right), each clipped to its frame; o.carrier(ctx, u, t) on top.
export const panS = (o = {}) => (ctx, u, dA, dB, t) => {
  const e = (o.ease ?? sineIO)(u), d = (o.dir ?? -1) * W;
  ctx.save(); ctx.translate(d * e, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dA(ctx); ctx.restore();
  ctx.save(); ctx.translate(-d * (1 - e), 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); dB(ctx); ctx.restore();
  if (o.carrier) o.carrier(ctx, u, t);
};
// irisS(c, o): a calm porthole iris (fn carrier) for a hole that starts SMALL (a light point inside a ring). K.iris eases on a fixed quartIO
//   and shrinks B into its own frame, so a small r0 rushes open and shows B's frame edge inside the circle (smooth.py LURCH 14.8 at 8.13).
//   Here the radius grows in log space on sineIO (o.ease), B lies behind the hole at near full scale (o.k0 → 1) and slides from the hole's
//   centre to the frame centre (no frame edge ever shows), A is pushed in by o.pushA (.35), the rim (o.rim colour | false, o.glow) fades in
//   over the first 12 % (no pop at u = 0) and out with the opening. c = [x, y, r0] or (t) => [x, y, r0].
export const irisS = (c, o = {}) => (ctx, u, dA, dB, t) => {
  const [cx, cy, r0] = typeof c === 'function' ? c(t) : c, e = (o.ease ?? sineIO)(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02;
  const r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e)), zA = 1 + e * (o.pushA ?? .35);
  ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); dA(ctx); ctx.restore();
  const k = lerp(o.k0 ?? 1.25, 1, e), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H);
  ctx.transform(k, 0, 0, k, bx - W / 2 * k, by - H / 2 * k); dB(ctx); ctx.restore();
  const ra = .9 * (1 - e) * span(u, 0, .12);
  if (o.rim !== false && ra > .003) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', ra); ctx.lineWidth = 4; ctx.shadowColor = rgba(o.glow || '#f2b632', .9 * ra); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
};
// a phrase finder with a fence: G(phrase, after, fallback) – the first hit after `after` (warns once on a miss)
export function finder(Tm) { const warned = new Set(); return (ph, after = -1, fb = null) => { try { return Tm.G(ph, 0, after); } catch { if (!warned.has(ph)) { warned.add(ph); console.warn(`[b2] phrase not found: "${ph}" after ${after}`); } return fb ?? after + 1; } }; }
export function finderE(Tm) { return (ph, after = -1, fb = null) => { try { return Tm.GE(ph, 0, after); } catch { return fb ?? after + 1.5; } }; }
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 (sinks the line back), col }
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, { col: o.col }); xx += ws[i]; });
  return { x0: o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x, w: tot };
}
// the standard hand-over: B (which starts on the carrier exactly where A leaves it) underneath, A dissolves away on top
export const handOver = (o = {}) => ({ k: 'fn', lead: o.lead ?? .2, dur: o.dur ?? .7, fn: (ctx, u, dA, dB) => { dB(ctx); const a = 1 - sineIO(clamp(u)); if (a > 0.002) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); } } });
// a sequenced dissolve for shots whose figures sit in the same place: A leaves first, then B comes out of the shared ground
// (no double exposure); bg(ctx) draws that ground; the carrier is drawn on top by the caller
export function seq(ctx, u, dA, dB, bg, o = {}) {
  const [a0, a1] = o.aOut ?? [0, .4], [b0, b1] = o.bIn ?? [.3, .9], a = 1 - sineIO(span(u, a0, a1)), b = sineIO(span(u, b0, b1));
  if (b >= 1) dB(ctx); else { bg(ctx); if (b > 0) { ctx.save(); ctx.globalAlpha = b; dB(ctx); ctx.restore(); } }
  if (a > 0.002) { ctx.save(); ctx.globalAlpha = a; dA(ctx); ctx.restore(); }
}
// a soft light pool on the floor of a scene
export function pool(ctx, x, y, r, a, col = GOLD.lit, sy = .22) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, y); ctx.scale(1, sy); ctx.fillStyle = rad(ctx, 0, 0, r, [[0, rgba(col, .32 * a)], [.55, rgba(col, .1 * a)], [1, rgba(col, 0)]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- THE PLAN pieces (floor plank and ladder) – same look as the kit's
// priceTag(ctx, x, y, s, t, o): the BLANK PRICE TAG of the floor, LYING on the plank (never hanging: #95): a cream tag with a hole and a short
//   string loop to the plank. (x, y) = where the string meets the plank. o { u 0..1 (folds up from the plank), text (fills the blank), tcol, a, rot }
export function priceTag(ctx, x, y, s, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || (o.a ?? 1) <= 0) return; const e = expoOut(u), w = s * 1.5, h = s * .78;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 3); ctx.translate(x, y); ctx.rotate((o.rot ?? -.06) + drift(t, .01, 3));
  ctx.scale(1, lerp(.08, 1, e));   // folds up from flat on the plank
  ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = Math.max(1.5, s * .03); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .2, -s * .32, s * .42, -h * .5 - s * .06); ctx.stroke();
  const x0 = s * .36; ctx.translate(x0, -h * .5 - s * .06);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); tagPath(ctx, w, h, 6, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -h / 2, w, h / 2, [[0, mixHex(P.cream, GOLD.lit, .25)], [1, mixHex(GOLD.lit, GOLD.base, .35)]]); ctx.beginPath(); tagPath(ctx, w, h, 0, 0); ctx.fill();
  ctx.fillStyle = mixHex(GOLD.shade, P.night0, .3); ctx.beginPath(); ctx.arc(h * .32, 0, s * .06, 0, 7); ctx.fill();
  if (o.text) T(ctx, o.text, w * .58, s * .1, { size: o.tsize ?? s * .34, serif: true, col: o.tcol || GOLD.deep, align: 'center', a: clamp(o.textU ?? 1) });
  ctx.restore();
}
function tagPath(ctx, w, h, dx, dy) { const r = h * .5; ctx.moveTo(dx, dy); ctx.lineTo(dx + r, dy - r); ctx.lineTo(dx + w, dy - r); ctx.lineTo(dx + w, dy + r); ctx.lineTo(dx + r, dy + r); ctx.closePath(); }
// coinsUp(ctx, t, o): money climbing a ladder (7.05): coins run along the plank from x0 to the ladder foot, then zigzag up the rungs.
//   o { x0, y (plank top), rungs [[xa, xb, y]], t0 (first coin leaves), n, gap (s between coins), dur (s per coin), r } → lit share per rung [0..1]
export function coinsUp(ctx, t, o) {
  const R = o.rungs || [], n = o.n ?? 7, gap = o.gap ?? .28, dur = o.dur ?? 1.6, lit = R.map(() => 0); if (!R.length) return lit;
  const foot = [(R[0][0] + R[0][1]) / 2, o.y - 6], pts = [[o.x0, o.y - 14], [foot[0] - 90, o.y - 14]];
  R.forEach(([xa, xb, y], i) => pts.push([i % 2 ? xb - 16 : xa + 16, y - 12]));
  const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const at = (p) => { let goal = L * p, acc = 0; for (let i = 1; i < pts.length; i++) { if (acc + seg[i - 1] >= goal) return K.lerpPt(pts[i - 1], pts[i], (goal - acc) / seg[i - 1]); acc += seg[i - 1]; } return pts[pts.length - 1]; };
  const rungAt = R.map(([, , y]) => { let acc = 0; for (let i = 1; i < pts.length; i++) { acc += seg[i - 1]; if (Math.abs(pts[i][1] - (y - 12)) < 1) return acc / L; } return 1; });
  const pAt = rungAt.map((rp) => 1 - (1 - clamp(rp)) ** (1 / 1.6));   // the coin's progress p when it passes rung i
  for (let k = 0; k < n; k++) {
    const p = (t - o.t0 - k * gap) / dur; if (p <= 0) continue; const q = 1 - (1 - clamp(p)) ** 1.6;
    pAt.forEach((pa, i) => { const dt = (p - pa) * dur; if (dt >= 0) lit[i] = Math.max(lit[i], clamp(dt / .35)); });   // a passed rung stays lit
    if (p >= 1.12) continue; const [cx, cy] = at(clamp(q)), a = 1 - span(p, 1, 1.12); if (o.top !== undefined && cy < o.top - 20) continue;
    ctx.save(); ctx.globalAlpha *= a; halo(ctx, cx, cy, 34, .45, rgba(GOLD.lit, 1), GOLD.core); K.coin(ctx, cx, cy, o.r ?? 13, t, { label: '' }); ctx.restore();
  }
  return lit;
}
// litRungs(ctx, rungs, lit, t): gold light on the rungs (lit 0..1 each), drawn over K.ladder
export function litRungs(ctx, rungs, lit, t, top = -1e9) {
  rungs.forEach(([xa, xb, y], i) => { const k = y >= top - 1 ? lit[i] ?? 0 : 0; if (k <= 0) return; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, k); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y); ctx.stroke(); ctx.restore(); halo(ctx, (xa + xb) / 2, y, (xb - xa) * .8, .3 * k, rgba(GOLD.lit, 1), GOLD.core); });
}

// ---------------------------------------------------------------- voice and machines
// wave(ctx, pts, t, o): a voice note as a gold waveform travelling along a polyline pts. o { u 0..1 (drawn from the start), amp, col, w, k (wave
//   number per px), speed, a, flat 0..1 (amplitude → 0) } → the head position
export function wave(ctx, pts, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0 || (o.a ?? 1) <= 0) return pts[0]; const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const amp = (o.amp ?? 26) * (1 - clamp(o.flat ?? 0)), kk = o.k ?? .09, sp = o.speed ?? 9, L1 = L * u, step = 3; let head = pts[0];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || GOLD.lit; ctx.lineWidth = o.w ?? 3.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  let acc = 0, first = true;
  for (let i = 1; i < pts.length && acc < L1; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = seg[i - 1], nx = -(y1 - y0) / d, ny = (x1 - x0) / d;
    for (let l = 0; l <= d && acc + l <= L1; l += step) {
      const s = acc + l, env = Math.sin(Math.PI * clamp(s / Math.max(1, L1))) ** .6 * (.55 + .45 * Math.abs(Math.sin(s * .021 + 1.3)) * Math.abs(Math.sin(s * .047 - t * 2))), a = amp * env * Math.sin(s * kk - t * sp);
      const x = x0 + (x1 - x0) * l / d + nx * a, y = y0 + (y1 - y0) * l / d + ny * a; if (first) { ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); head = [x0 + (x1 - x0) * l / d, y0 + (y1 - y0) * l / d];
    }
    acc += d;
  }
  ctx.stroke(); ctx.restore(); return head;
}
// chip(ctx, s, x, y, u, o): a small caps word on a dark rounded plate (language names, tags in a picture)
export function chip(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const size = o.size ?? 20, w = K.capsW(s, size, .18) + size * 1.4, h = size * 1.9, e = expoOut(clamp(u)), col = o.col || CYAN.body;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y + (1 - e) * 18);
  ctx.fillStyle = rgba(P.night0, .78); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = rgba(col, .75); ctx.lineWidth = 1.6; ctx.stroke();
  caps(ctx, s, 0, size * .36, 1, { size, col, align: 'center', spacing: .18 }); ctx.restore();
}

// ---------------------------------------------------------------- 2050 rooms and places
// screenWall(ctx, t, o): a wall of screens (rows of language data: cream text bars + small waveforms, no code), o { x, y, cols, rows, w, h, gap,
//   u (on), glow, rowsLit [0..1 per row], seed } → screen rects
export function screenWall(ctx, t, o = {}) {
  const cols = o.cols ?? 5, rows = o.rows ?? 3, w = o.w ?? 230, h = o.h ?? 124, g = o.gap ?? 22, x = o.x ?? W / 2 - (cols * (w + g) - g) / 2, y = o.y ?? 200, u = clamp(o.u ?? 1), r = prng(o.seed ?? 71), out = [];
  if (u <= 0) return out;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + cols * (w + g) / 2, y + rows * (h + g) / 2, cols * (w + g) * .7, [[0, rgba(CYAN.body, .14 * (o.glow ?? 1) * u)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(x - 400, y - 300, cols * (w + g) + 800, rows * (h + g) + 600); ctx.restore();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const sx = x + i * (w + g), sy = y + j * (h + g), k = clamp(u * 2.2 - (i + j) * .12); out.push([sx, sy, w, h]); if (k <= 0) { r(); r(); continue; }
    ctx.save(); ctx.globalAlpha *= k;
    ctx.fillStyle = '#060a24'; ctx.beginPath(); ctx.roundRect(sx - 5, sy - 5, w + 10, h + 10, 6); ctx.fill();
    ctx.fillStyle = lin(ctx, 0, sy, 0, sy + h, [[0, mixHex('#0a1446', CYAN.deep, .35)], [1, '#081036']]); ctx.fillRect(sx, sy, w, h);
    const rl = (o.rowsLit || [])[j] ?? 0;
    if (r() < .5) { for (let l = 0; l < 4; l++) { ctx.fillStyle = rgba(l === 0 ? CYAN.core : P.cream, l === 0 ? .7 : .32); ctx.fillRect(sx + 16, sy + 20 + l * 22, (w - 32) * (.35 + .6 * Math.abs(Math.sin(i * 3.1 + j * 1.7 + l * 2.3))), l === 0 ? 7 : 5); } r(); }
    else { const ph = r() * 6; ctx.strokeStyle = rgba(CYAN.body, .75); ctx.lineWidth = 2; ctx.beginPath(); for (let xx = 0; xx <= w - 32; xx += 4) { const a = Math.sin(xx * .11 + ph - t * 2.2) * (10 + 14 * Math.abs(Math.sin(xx * .03 + ph))); xx ? ctx.lineTo(sx + 16 + xx, sy + h * .56 + a) : ctx.moveTo(sx + 16 + xx, sy + h * .56 + a); } ctx.stroke(); }
    if (rl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .22 * rl); ctx.fillRect(sx, sy, w, h); ctx.restore(); }
    ctx.restore();
  }
  return out;
}
// skyline(ctx, t, o): a night (or dawn) city skyline band: towers with a few warm windows, two cranes. o { x0, x1, y (ground), h, seed, a, dawn }
export function skyline(ctx, t, o = {}) {
  const r = prng(o.seed ?? 33), x0 = o.x0 ?? 0, x1 = o.x1 ?? W, y = o.y ?? 560, h = o.h ?? 260, col = mixHex(NIGHT.a, P.night0, .3);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  let x = x0 - 20; while (x < x1) { const bw = 40 + r() * 90, bh = h * (.25 + r() * .75); ctx.fillStyle = mixHex(col, NIGHT.c, r() * .5); ctx.fillRect(x, y - bh, bw, bh + 4);
    for (let wy = y - bh + 14; wy < y - 10; wy += 18) for (let wx = x + 8; wx < x + bw - 10; wx += 14) { if (r() < .2) { ctx.fillStyle = rgba(AMBER.base, .35 + .4 * r()); ctx.fillRect(wx, wy, 5, 7); } }
    x += bw + 4 + r() * 10; }
  ctx.strokeStyle = mixHex(col, NIGHT.d, .5); ctx.lineWidth = 3; for (const cx of [x0 + (x1 - x0) * .22, x0 + (x1 - x0) * .7]) { ctx.beginPath(); ctx.moveTo(cx, y); ctx.lineTo(cx, y - h * 1.1); ctx.lineTo(cx + h * .5, y - h * 1.1); ctx.moveTo(cx - h * .15, y - h * 1.1); ctx.lineTo(cx, y - h * 1.1); ctx.stroke(); ctx.fillStyle = rgba(AMBER.lit, .6 + .4 * Math.sin(t * 2 + cx)); ctx.fillRect(cx - 2, y - h * 1.1 - 6, 4, 4); }
  ctx.restore();
}
// field(ctx, t, o): a field at dawn from a low eye level: rows of crops converging to a vanishing point. o { x0, x1, y (horizon), yb (bottom), vx (vanishing x), n, a, lit }
export function field(ctx, t, o = {}) {
  const x0 = o.x0 ?? 0, x1 = o.x1 ?? W, y = o.y ?? 640, yb = o.yb ?? H, vx = o.vx ?? (x0 + x1) / 2, n = o.n ?? 18;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = lin(ctx, 0, y, 0, yb, [[0, mixHex(NIGHT.c, SUN.deep, .32)], [.3, mixHex(NIGHT.b, '#2f5a52', .25)], [1, P.night0]]); ctx.fillRect(x0, y, x1 - x0, yb - y);
  for (let i = 0; i <= n; i++) { const xb = lerp(x0 - 600, x1 + 600, i / n); ctx.strokeStyle = rgba(mixHex('#2f5a52', SUN.gold, .25), .35 + .25 * (i % 2)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lerp(vx, xb, .03), y + 2); ctx.lineTo(xb, yb); ctx.stroke(); }
  const r = prng(o.seed ?? 8); for (let k = 0; k < 140; k++) { const p = r(), py = y + (yb - y) * p * p, xb = lerp(x0 - 600, x1 + 600, Math.floor(r() * (n + 1)) / n), px = lerp(vx, xb, (py - y) / (yb - y)), s = 2 + 9 * (py - y) / (yb - y);
    ctx.fillStyle = rgba(mixHex('#3d6b5c', SUN.hot, .15 * (o.lit ?? 1)), .8); ctx.beginPath(); ctx.ellipse(px, py - s * .6, s * .5, s, drift(t, .1, k), 0, 7); ctx.fill(); }
  ctx.restore();
}
// kiosk(ctx, x, y, w, h, t, o): a small shop front under a flat awning (one kiosk, never market stalls: #74). (x, y) = bottom left
export function kiosk(ctx, x, y, w, h, t, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = mixHex(NIGHT.c, P.night0, .2); ctx.fillRect(x, y - h, w, h);
  ctx.fillStyle = lin(ctx, 0, y - h * .82, 0, y - h * .2, [[0, mixHex(P.night0, AMBER.base, .55)], [1, mixHex(P.night0, AMBER.base, .25)]]); ctx.fillRect(x + w * .1, y - h * .78, w * .8, h * .5);
  for (let j = 0; j < 3; j++) { ctx.fillStyle = rgba(P.night0, .6); ctx.fillRect(x + w * .1, y - h * .78 + (j + 1) * h * .5 / 3.2, w * .8, 4); for (let i = 0; i < 7; i++) { ctx.fillStyle = mixHex(NIGHT.d, AMBER.shade, .3 + .3 * ((i + j) % 3) / 2); ctx.fillRect(x + w * .14 + i * w * .1, y - h * .78 + j * h * .5 / 3.2 + 10, w * .06, h * .5 / 3.2 - 12); } }
  ctx.fillStyle = mixHex(NIGHT.a, P.night0, .4); ctx.fillRect(x + w * .05, y - h * .25, w * .9, h * .25);
  ctx.save(); ctx.translate(x - w * .08, y - h - 6); ctx.fillStyle = lin(ctx, 0, 0, 0, h * .22, [[0, mixHex(STEEL.shade, SUN.deep, .25)], [1, mixHex(NIGHT.d, STEEL.shade, .4)]]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 1.16, 0); ctx.lineTo(w * 1.2 + 6 * Math.sin(t * .8), h * .2); ctx.lineTo(-w * .04 + 6 * Math.sin(t * .8), h * .2); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();
}
// talker(ctx, x, y, h, t, o): an upright person holding a phone to the mouth (a voice note): person() with the right forearm up; returns the phone point
export function talker(ctx, x, y, h, t, o = {}) {
  const dir = o.dir ?? 1, hands = K.person(ctx, x, y, h, { pose: 'stand', dir, long: o.long, look: .05 + .03 * Math.sin(t * .7), light: o.light ?? dir, rim: o.rim, armR: [.55, 2.65 + .04 * Math.sin(t * 1.3)] });
  const ph = hands.R || [x + dir * h * .1, y - h * .8]; K.miniPhone(ctx, ph[0] + dir * 4, ph[1] - h * .02, h * .1, t, { lit: o.lit ?? 1, rot: dir * .5 }); return ph;
}

// ---------------------------------------------------------------- money and debt (c08)
// qPt(p0, c, p1, u): a point on a quadratic arc (coin streams)
export const qPt = ([x0, y0], [cx, cy], [x1, y1], u) => { const v = 1 - u; return [v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1]; };
// smallCoin(ctx, x, y, r, o): a flat coin; o { col: 'amber' (interest) | 'gold' (money that arrives), a }
export function smallCoin(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const am = o.col === 'amber', c0 = am ? AMBER.lit : GOLD.lit, c1 = am ? AMBER.base : GOLD.base, c2 = am ? mixHex(AMBER.base, P.night0, .45) : GOLD.shade;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rad(ctx, x - r * .3, y - r * .35, r * 1.4, [[0, mixHex(c0, '#ffffff', .25)], [.5, c0], [1, c1]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(c2, .8); ctx.lineWidth = Math.max(1, r * .12); ctx.beginPath(); ctx.arc(x, y, r * .72, 0, 7); ctx.stroke(); ctx.restore();
}
// stream(ctx, t, o): coins flowing along a quadratic arc p0 → c → p1. o { p0, c, p1, n (coins on the arc), speed (arc lengths per s), u (how much of
//   the arc is in use, 0..1, grows from p0), r, col, a, thin 0..1 (share of coins left: fair rates thin the stream) } → nothing
export function stream(ctx, t, o) {
  const n = o.n ?? 14, sp = o.speed ?? .35, u = clamp(o.u ?? 1), r = o.r ?? 12, keep = 1 - clamp(o.thin ?? 0); if (u <= 0 || (o.a ?? 1) <= 0) return;
  for (let i = 0; i < n; i++) { const p = ((t * sp + i / n) % 1 + 1) % 1; if (p > u) continue; const thin = ((i * 7) % n) / n < keep ? 1 : 0; if (!thin) continue;
    const [x, y] = qPt(o.p0, o.c, o.p1, p), edge = clamp(p * 8) * clamp((u - p) * 8 + .2) * clamp((1 - p) * 8);
    smallCoin(ctx, x, y, r, { col: o.col || 'amber', a: (o.a ?? 1) * edge }); }
}
// slab(ctx, cx, cy, w, h, ang, o): a glowing gold slab (the sixth of 8.02–8.04) centred at (cx, cy), rotated ang. o { col, a, glow }
export function slab(ctx, cx, cy, w, h, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.col || GOLD.lit;
  halo(ctx, cx, cy, Math.max(w, h) * .9, .35 * (o.glow ?? 1) * a, rgba(col, 1), GOLD.core);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(cx, cy); ctx.rotate(ang);
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, mixHex(GOLD.core, col, .4)], [.5, col], [1, mixHex(col, GOLD.shade, .45)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 3); ctx.fill();
  ctx.fillStyle = rgba(GOLD.core, .6); ctx.fillRect(-w / 2, -h / 2, w, 2); ctx.restore();
}
// steelBlock(ctx, x, y, w, h, o): a country's economy as a steel block standing on y. o { a, col (STEEL.base), lit (top edge), u (rises) }
export function steelBlock(ctx, x, y, w, h, o = {}) {
  const u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return; const hh = h * expoOut(u), col = o.col || STEEL.base;
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex(col, P.night0, .35)], [.55, col], [1, mixHex(col, P.night0, .55)]]); ctx.fillRect(x, y - hh, w, hh);
  ctx.fillStyle = rgba(o.lit || STEEL.lit, .7); ctx.fillRect(x, y - hh, w, 2); ctx.restore();
}
// rateLines(ctx, t, o): the two interest-rate levels (8.06) with their own timing (alpha-safe; the kit's rateGap has no per-part timing).
//   o { x, y (base), w, lo, hi (px above y), uLo, uHi, uGap (fill), labels [lo, hi], a }
export function rateLines(ctx, t, o) {
  const x = o.x, y = o.y, w = o.w, lo = o.lo, hi = o.hi, uLo = clamp(o.uLo ?? 1), uHi = clamp(o.uHi ?? 1), uG = clamp(o.uGap ?? 0), L = o.labels || ['RICH-COUNTRY RATES', 'WHAT DEVELOPING COUNTRIES PAY'];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (uLo > 0) { const ww = w * sineIO(uLo); ctx.fillStyle = rgba(STEEL.shade, .5); ctx.fillRect(x, y - lo, ww, lo); ctx.fillStyle = STEEL.lit; ctx.fillRect(x, y - lo, ww, 3); caps(ctx, L[0], x + 20, y - lo + 36, span(uLo, .4, 1), { size: 19, col: P.cream, spacing: .14 }); }
  if (uHi > 0) { const ww = w * sineIO(uHi); ctx.strokeStyle = rgba(AMBER.lit, .95); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y - hi); ctx.lineTo(x + ww, y - hi); ctx.stroke(); caps(ctx, L[1], x + 20, y - hi - 18, span(uHi, .4, 1), { size: 19, col: AMBER.lit, spacing: .14 }); }
  if (uG > 0) { const g = ctx.createLinearGradient(0, y - hi, 0, y - lo); g.addColorStop(0, rgba(AMBER.lit, .62)); g.addColorStop(1, rgba(GOLD.lit, .5)); ctx.fillStyle = g; ctx.fillRect(x, y - lo - (hi - lo) * expoOut(uG), w * sineIO(clamp(uG * 1.4)), (hi - lo) * expoOut(uG)); }
  ctx.restore();
}
// pair(ctx, x, y, s, t, o): the interest block (amber edge) beside the floor block (gold), the same size (8.07/8.08): x = left edge, y = base,
//   s = block side. o { a, gap, labels (draw captions), u }
export function pair(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const g = o.gap ?? s * .22;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, x, 0, x + s, 0, [[0, mixHex(AMBER.base, P.night0, .3)], [.5, AMBER.lit], [1, mixHex(AMBER.base, P.night0, .45)]]); ctx.fillRect(x, y - s, s, s);
  ctx.strokeStyle = rgba(AMBER.lit, .9); ctx.lineWidth = Math.max(1.5, s * .012); ctx.strokeRect(x, y - s, s, s);
  ctx.fillStyle = lin(ctx, x + s + g, 0, x + 2 * s + g, 0, [[0, mixHex(GOLD.base, P.night0, .25)], [.5, GOLD.lit], [1, mixHex(GOLD.base, P.night0, .4)]]); ctx.fillRect(x + s + g, y - s, s, s);
  ctx.fillStyle = rgba(GOLD.core, .7); ctx.fillRect(x + s + g, y - s, s, Math.max(1, s * .008)); ctx.restore();
}
// fitGeo(name, box): a projection (lon, lat) → [x, y] that fits the shape `name` of K.GEO into box [x, y, w, h] (aspect kept, centred, cos(lat) scaled)
export function fitGeo(name, [bx, by, bw, bh]) {
  const shp = K.GEO[name]; const rings = Array.isArray(shp[0][0]) ? shp : [shp]; let lo0 = 1e9, lo1 = -1e9, la0 = 1e9, la1 = -1e9;
  for (const r of rings) for (const [lo, la] of r) { lo0 = Math.min(lo0, lo); lo1 = Math.max(lo1, lo); la0 = Math.min(la0, la); la1 = Math.max(la1, la); }
  const k = Math.cos(((la0 + la1) / 2) * Math.PI / 180), sw = (lo1 - lo0) * k, sh = la1 - la0, sc = Math.min(bw / sw, bh / sh), ox = bx + (bw - sw * sc) / 2, oy = by + (bh - sh * sc) / 2;
  return (lon, lat) => [ox + (lon - lo0) * k * sc, oy + (la1 - lat) * sc];
}
// forest(ctx, t, o): a forest seen from above, a hex grid of round crowns; EXACTLY `lost` crowns (a count) turn to bare ground as lossU runs 0..1
//   (seeded order, honest counts for comparisons). o { x, y (top-left), cols, rows, s, lost, lossU, seed, u (grows in), a, ring (cyan-green
//   protection: 0..1) }
export function forest(ctx, t, o = {}) {
  const cols = o.cols ?? 10, rows = o.rows ?? 8, s = o.s ?? 34, n = cols * rows, u = clamp(o.u ?? 1), a = o.a ?? 1; if (u <= 0 || a <= 0) return;
  const r = prng(o.seed ?? 3), order = Array.from({ length: n }, (_, i) => [r(), i]).sort((p, q) => p[0] - q[0]).map(([, i]) => i), rank = new Array(n); order.forEach((i, k) => { rank[i] = k; });
  const lost = o.lost ?? 0, lu = clamp(o.lossU ?? 0) * lost, tone = prng((o.seed ?? 3) + 50);
  ctx.save(); ctx.globalAlpha *= a;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const id = j * cols + i, x = (o.x ?? 300) + i * s + (j % 2) * s / 2, y = (o.y ?? 300) + j * s * .86, ap = clamp(u * 2 - (i + j) / (cols + rows)), tn = tone();
    if (ap <= 0) continue; const g = clamp(lu - rank[id]);   // 0 = tree, 1 = gone
    ctx.fillStyle = rgba(mixHex('#2f5a52', '#4f7a5c', tn * .6), ap * (1 - g)); ctx.beginPath(); ctx.arc(x, y, s * .47 * (1 - .5 * g), 0, 7); ctx.fill();
    if (g > 0) { ctx.fillStyle = rgba(mixHex(GOLD.shade, P.night0, .35), ap * g * .8); ctx.beginPath(); ctx.arc(x, y, s * .2, 0, 7); ctx.fill();
      ctx.strokeStyle = rgba(AMBER.base, ap * g * .85); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, s * .4, 0, 7); ctx.stroke(); } }
  ctx.restore();
}
// outlineSmooth(ctx, name, Pj, o): K.outline with rounded corners (quadratic curves through the edge midpoints): coarse 1:50m rings of small
//   countries (Barbados, Togo) read as land, not as polygons, when drawn large. o { a, fill, stroke, lw } → the shape's centre on screen
export function outlineSmooth(ctx, name, Pj, o = {}) {
  const shp = K.GEO[name]; if (!shp || (o.a ?? 1) <= 0) return null; const rings = Array.isArray(shp[0][0]) ? shp : [shp];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.beginPath();
  for (const r of rings) { const p = r.map(([lo, la]) => Pj(lo, la)), n = p.length; if (n < 3) continue; const mid = (i) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2];
    const m0 = mid(0); ctx.moveTo(m0[0], m0[1]); for (let i = 1; i <= n; i++) { const c = p[i % n], m = mid(i); ctx.quadraticCurveTo(c[0], c[1], m[0], m[1]); } ctx.closePath(); }
  if (o.fill !== null) { ctx.fillStyle = o.fill || rgba(STEEL.shade, .35); ctx.fill(); }
  if (o.stroke !== null) { ctx.strokeStyle = o.stroke || rgba(STEEL.lit, .55); ctx.lineWidth = o.lw ?? 2; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore(); const c = K.geoCentre(name); return Pj(c[0], c[1]);
}
// ringArc(ctx, x, y, r, u): an arc that closes into a full ring as u → 1 (a full 2π sweep draws nothing in skia: capped below 2π)
export function ringArc(ctx, x, y, r, u, a0 = -Math.PI / 2) { ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + Math.PI * 2 * Math.min(clamp(u), .99995)); }

// ---------------------------------------------------------------- c10 / c11: the Lomé room (10.11, 11.14, 11.15 → END through its window)
// LOME = the room's layout: the big display on the back wall, the window to its right over the roofs of Lomé, the floor line
export const LOME = { disp: [470, 210, 760, 420], win: [1330, 170, 440, 470], floor: 700 };
// lomeRoom(ctx, t, o): the control room. o { dawn 0..1 (the window's sky warms), sun 0..1 (the morning's light rises over the roofs), on 0..1
//   (the display lit), screen(ctx, [x, y, w, h], t) (draws the display's content, clipped), glowCol (the display's light),
//   ring [x, y, R, r, a] (the sun's ring rising behind the roofs, 11.15: it becomes the leitbild ring of END) }
export function lomeRoom(ctx, t, o = {}) {
  const [dx, dy, dw, dh] = LOME.disp, [wx, wy, ww, wh] = LOME.win, dawn = clamp(o.dawn ?? 0), on = clamp(o.on ?? 1), gc = o.glowCol || CYAN.body;
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.55, mixHex('#0a1240', SUN.deep, .16 * dawn)], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // the window: the sky, the morning's light, the roofs of Lomé
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, mixHex(P.night0, DAWN.a, dawn * .8)], [.6, mixHex(P.ind1, DAWN.b, dawn)], [1, mixHex(NIGHT.edge, DAWN.glow, dawn * .85)]]); ctx.fillRect(wx, wy, ww, wh);
  K.stars(ctx, 61, 30, t, [wx, wy, ww, wh * .55], .7 * (1 - dawn));
  const su = clamp(o.sun ?? 0); if (su > 0) { const sx = wx + ww * .5, sy = lerp(wy + wh * .95, wy + wh * .6, sineIO(su));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, sx, sy, ww * .9, [[0, rgba(SUN.hot, .5 * su)], [.3, rgba(SUN.gold, .22 * su)], [1, rgba(SUN.deep, 0)]]); ctx.fillRect(wx, wy, ww, wh); ctx.restore(); }
  if (o.ring && (o.ring[4] ?? 1) > 0) { const [rx, ry, rR, rr, ra] = o.ring; K.ring(ctx, rx, ry, rR, rr, t, { a: ra ?? 1, rays: ra ?? 1, inner: mixHex(P.ind1, DAWN.b, dawn * .6) }); }
  roofs(ctx, t, wx - 10, wx + ww + 10, wy + wh, dawn);
  ctx.restore();
  ctx.strokeStyle = mixHex(NIGHT.d, STEEL.shade, .45); ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .42); ctx.lineTo(wx + ww, wy + wh * .42); ctx.stroke();
  // the display (bezel, screen, its content, its light on the wall)
  ctx.fillStyle = '#04071c'; ctx.beginPath(); ctx.roundRect(dx - 18, dy - 18, dw + 36, dh + 36, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, dy, 0, dy + dh, [[0, mixHex('#05081c', mixHex('#0a1446', CYAN.deep, .35), on)], [1, mixHex('#03051a', '#081036', on)]]); ctx.fillRect(dx, dy, dw, dh);
  if (on > 0 && o.screen) { ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip(); ctx.globalAlpha *= on; o.screen(ctx, [dx, dy, dw, dh], t); ctx.restore(); }
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, dx + dw / 2, dy + dh / 2, dw * .95, [[0, rgba(gc, .13 * on)], [1, rgba(gc, 0)]]); ctx.fillRect(dx - dw * .6, dy - dh * .6, dw * 2.2, dh * 2.4); ctx.restore(); }
  // the floor, the display's pool, the window's pool at dawn
  ctx.fillStyle = lin(ctx, 0, LOME.floor, 0, H, [[0, mixHex(mixHex(NIGHT.a, CYAN.deep, .1 * on), SUN.deep, .18 * dawn)], [1, P.night0]]); ctx.fillRect(-W, LOME.floor, W * 3, H);
  pool(ctx, dx + dw / 2, 830, 820, .7 * on, gc, .16);
  if (dawn > 0) pool(ctx, wx + ww / 2, 820, 640, .7 * dawn, SUN.hot, .15);
}
// roofs(ctx, t, x0, x1, y, dawn): low roofs of a West African city (tin gables and flat tops, a few lit windows, two palms) against the sky
export function roofs(ctx, t, x0, x1, y, dawn = 0) {
  const r = prng(404), col = mixHex(P.night0, mixHex(NIGHT.b, SUN.deep, .35), dawn); let x = x0;
  K.palm(ctx, x0 + (x1 - x0) * .22, y - 30, 150, t, { lean: -.12, seed: 7 }); K.palm(ctx, x0 + (x1 - x0) * .8, y - 40, 120, t, { lean: .1, seed: 8 });
  while (x < x1) { const w = 46 + r() * 70, h = 26 + r() * 56, gab = r() < .55, lit = r() < .4, ly = r();
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h); if (gab) ctx.lineTo(x + w / 2, y - h - 14 - ly * 10); ctx.lineTo(x + w, y - h); ctx.lineTo(x + w, y); ctx.fill();
    if (lit) { ctx.fillStyle = rgba(AMBER.base, (.45 + .3 * ly) * (1 - .6 * dawn)); ctx.fillRect(x + w * .35, y - h * .62, 7, 9); }
    x += w + 1 + r() * 6; }
}
