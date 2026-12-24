// Film 111 · P1 package helpers (0:00–5:35, hook + chapters 1 and 2). Shared building blocks of the P1 scenes that the kit does not have.
// Import only from scenes/p1_*.mjs (the lead may lift pieces into lib/f111_kit.mjs). Same rules as the kit (REGELN §13.15): pure function
// of t, seeded randomness only, never setTransform/resetTransform (carriers wrap shots in ctx.transform), globalAlpha only multiplied,
// nothing switched fully on by `if (x > 0)` (everything grows, rises, is drawn on or morphs), no canvas/pattern per frame, text <= y 820.
import fs from 'node:fs';
import { Path2D, GlobalFonts } from '@napi-rs/canvas';
import * as K from './f111_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, T, big, caps, capsW, CYAN, PAPER, INK, GOLD, STEEL, measure, maskLine, rise, back } = K;

// ---------------------------------------------------------------- the heavy caps of the upload thumbnail (H.01 only): Inter Bold if present
const HEAVY = ['/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf', '/usr/share/fonts/opentype/inter/Inter-Bold.otf'].find((f) => fs.existsSync(f));
let HEAVY_OK = false; if (HEAVY) { try { GlobalFonts.registerFromPath(HEAVY, 'Inter Heavy'); HEAVY_OK = true; } catch {} }
export const heavyFont = (size) => (HEAVY_OK ? `${size}px "Inter Heavy"` : `600 ${size}px Inter`);

// ---------------------------------------------------------------- timing helpers
export const env = (t, a0, a1, b0, b1) => span(t, a0, a1) * (1 - span(t, b0, b1));      // in over [a0,a1], out over [b0,b1]
export const bell = (t, a, b) => Math.sin(Math.PI * span(t, a, b));
export const ease = { s: sineIO, q: quartIO, o: expoOut, i: expoIn, b: back };
// a phrase start searched from a row's start (s.w() searches from the shot start, which breaks in long shots): at(s, '1.05', 'own')
export function at(s, row, phrase, nth = 0, fb) { try { return s.T.G(phrase, nth, s.r(row) - .35); } catch { return fb ?? s.r(row) + .3; } }
export function atE(s, row, phrase, nth = 0, fb) { try { return s.T.GE(phrase, nth, s.r(row) - .35); } catch { return fb ?? s.r(row) + .8; } }
// smooth piecewise keyframes: keys = [[t, v], ...] (v number or array), eased with sineIO between neighbours
export function keys(t, ks, e = sineIO) {
  if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) { const [t1, v1] = ks[i]; if (t <= t1) { const [t0, v0] = ks[i - 1], u = e(span(t, t0, t1)); return Array.isArray(v0) ? v0.map((x, j) => lerp(x, v1[j], u)) : lerp(v0, v1, u); } }
  return ks[ks.length - 1][1];
}
// camera: world point (cx, cy) at the screen centre, zoom z (relative transform only)
export function view(ctx, z, cx = W / 2, cy = H / 2) { ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy); }
export function zoomAt(ctx, z, x, y) { ctx.translate(x, y); ctx.scale(z, z); ctx.translate(-x, -y); }
export const scr = (z, cx, cy, x, y) => [W / 2 + (x - cx) * z, H / 2 + (y - cy) * z];   // world → screen for view()
export function alpha(ctx, a, fn) { if (a <= 0.001) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }

// ---------------------------------------------------------------- carriers (shot.out k:'fn') that keep ONE element of A as the opening of B
// irisAt: B opens in a growing circle out of a round light of A at (ax, ay); B's own point (bx, by) starts there small and grows in place
// (the star becomes the nail, the spark becomes the waveform centre). o { r0, k0 (B scale at start), flare [core, edge], pushA, e (ease) }
export function irisAt(o) {
  return (ctx, u, dA, dB) => {
    const e = (o.e || quartIO)(clamp(u)), [ax, ay] = typeof o.a === 'function' ? o.a() : o.a, [bx, by] = o.b, r0 = o.r0 ?? 20;
    const R = Math.hypot(Math.max(ax, W - ax), Math.max(ay, H - ay)) * 1.05, r = Math.exp(lerp(Math.log(r0), Math.log(R), e)) * smooth(span(u, 0, .12));
    const zA = 1 + e * (o.pushA ?? .5); ctx.save(); ctx.translate(ax, ay); ctx.scale(zA, zA); ctx.translate(-ax, -ay); dA(ctx); ctx.restore();
    const k = Math.exp(lerp(Math.log(o.k0 ?? .3), 0, e)), px = lerp(ax, bx, e), py = lerp(ay, by, e);
    ctx.save(); ctx.beginPath(); ctx.arc(ax, ay, Math.max(.5, r), 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(px, py); ctx.scale(k, k); ctx.translate(-bx, -by); dB(ctx); ctx.restore();
    const [c0, c1] = o.flare || ['#fff2c4', GOLD.mark], la = 1 - smooth(span(u, .06, .4));
    if (la > .002) { const g = ctx.createRadialGradient(ax, ay, 0, ax, ay, Math.max(1, r)); g.addColorStop(0, rgba(c0, la)); g.addColorStop(1, rgba(c1, .8 * la)); ctx.fillStyle = g; ctx.fillRect(ax - r - 2, ay - r - 2, 2 * r + 4, 2 * r + 4); }
    ctx.restore();
    const fa = bell(u, 0, .45); if (fa > .01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const rr = r * 1.5 + 60, g = ctx.createRadialGradient(ax, ay, r * .7, ax, ay, rr); g.addColorStop(0, rgba(c1, .45 * fa)); g.addColorStop(1, rgba(c1, 0)); ctx.fillStyle = g; ctx.fillRect(ax - rr, ay - rr, rr * 2, rr * 2); ctx.restore(); }
  };
}
// ---------------------------------------------------------------- light primitives
export function glowDot(ctx, x, y, r, a = 1, col = GOLD.mark, core = '#fff6d6') {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = rad(ctx, x, y, r, [[0, rgba(core, .9 * a)], [.18, rgba(col, .55 * a)], [1, rgba(col, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
}
// concentric rings that pulse INWARD ("thinking"): n rings between r0 and r1 around (x, y). o { col, a, speed, w }
export function rings(ctx, x, y, r0, r1, n, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = o.w ?? 2.2;
  const col = o.col ?? GOLD.lit;
  for (let i = 0; i < n; i++) {
    const ph = ((i / n) - t * (o.speed ?? .045)) % 1, f = (ph + 1) % 1, r = lerp(r0, r1, f), k = Math.sin(Math.PI * f) ** .8 * (1 - f * .55);
    ctx.strokeStyle = rgba(col, .55 * a * k); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = rgba(col, .12 * a * k); ctx.lineWidth = (o.w ?? 2.2) * 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.lineWidth = o.w ?? 2.2;
  }
  ctx.restore();
}

// ---------------------------------------------------------------- THE CITY (H.01): two skyline layers with windows that can go to sleep
// o { y (ground line), lights 0..1 (share still lit), sleepT (time the lights start going out), t, seed, near (layer 0|1), x0, x1 }
const CITY = new Map();
function cityData(seed, x0, x1, hMin, hMax) {
  const key = [seed, x0, x1, hMin, hMax].join(':'); if (CITY.has(key)) return CITY.get(key);
  const r = prng(seed), b = []; let x = x0;
  while (x < x1) { const w = 40 + r() * 90, h = hMin + r() * (hMax - hMin), win = []; const cols = Math.max(1, Math.floor(w / 22)), rows = Math.max(1, Math.floor(h / 30));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < .22) win.push([i, j, r(), r()]);
    b.push({ x, w, h, win, cols, rows, roof: r() < .25 ? 1 : 0 }); x += w + (r() < .3 ? r() * 20 : 0); }
  CITY.set(key, b); return b;
}
export function city(ctx, t, o = {}) {
  const y = o.y ?? 820, near = o.near ?? 1, data = cityData(o.seed ?? 31, o.x0 ?? -80, o.x1 ?? W + 80, near ? 60 : 90, near ? 190 : 290);
  const body = near ? '#0a1338' : '#121c4c', rim = near ? rgba(P.blue0, .5) : rgba(P.blue1, .35);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (const bd of data) {
    if (o.skip && bd.x + bd.w > o.skip[0] && bd.x < o.skip[1]) continue;
    ctx.fillStyle = lin(ctx, 0, y - bd.h, 0, y, [[0, mixHex(body, P.blue1, near ? .12 : .2)], [1, body]]); ctx.fillRect(bd.x, y - bd.h, bd.w, bd.h + 400);
    if (bd.roof) { ctx.fillRect(bd.x + bd.w * .35, y - bd.h - 18, bd.w * .2, 18); }
    ctx.fillStyle = rim; ctx.fillRect(bd.x, y - bd.h, bd.w, 2);
    const cw = bd.w / bd.cols, ch = bd.h / bd.rows;
    for (const [i, j, k, ph] of bd.win) {
      const off = o.sleepT == null ? 1 : 1 - smooth(span(t, o.sleepT + k * (o.sleepDur ?? 1.1), o.sleepT + k * (o.sleepDur ?? 1.1) + .28));
      const lit = (o.lights ?? 1) * off; if (lit <= .01 && !o.dark) continue;
      const wx = bd.x + i * cw + cw * .28, wy = y - bd.h + j * ch + ch * .3;
      ctx.fillStyle = rgba(mixHex('#2a2f55', '#f3c66e', lit), .35 + .55 * lit * (.85 + .15 * Math.sin(t * .7 + ph * 9))); ctx.fillRect(wx, wy, cw * .44, ch * .38);
    }
  }
  ctx.restore();
}
// a still river with light streaks (the thumbnail's left half)
export function river(ctx, t, y0, y1, a = 1, lights = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, '#0d1846'], [1, '#09103a']]); ctx.fillRect(-60, y0, W + 120, y1 - y0);
  const r = prng(77); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const x = r() * 1100 - 40, w = 3 + r() * 5, yy = y0 + 4 + r() * (y1 - y0 - 8), L = 6 + r() * 26, k = lights * (.25 + .3 * Math.sin(t * (1 + r()) + i));
    ctx.fillStyle = rgba('#f3c66e', .35 * Math.max(0, k)); ctx.fillRect(x + Math.sin(t * .6 + i) * 3, yy, w, L * .25); }
  ctx.restore();
}

// ---------------------------------------------------------------- THE CHIP of the thumbnail (H.01): gold, pins on four sides, rings
// (x, y) centre, s = body size. o { a, glow, round 0..1 (square → disc), cyan 0..1 (gold → machine cyan), pins 0..1 (1 = out), t }
export function chip(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const cy = clamp(o.cyan ?? 0), rd = clamp(o.round ?? 0), pins = clamp(o.pins ?? 1);
  const C = (g, c) => mixHex(g, c, cy);
  const lit = C(GOLD.lit, CYAN.body), core = C('#fff6d6', CYAN.core), base = C(GOLD.base, '#3a9cc0'), shade = C(GOLD.shade, CYAN.deep), deep = C('#3b2a1a', '#0b2a40');
  ctx.save(); ctx.globalAlpha *= a;
  // halo behind
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, s * 1.6, [[0, rgba(lit, .42 * (o.glow ?? 1))], [.45, rgba(base, .14 * (o.glow ?? 1))], [1, rgba(base, 0)]]); ctx.fillRect(x - s * 1.7, y - s * 1.7, s * 3.4, s * 3.4); ctx.restore();
  // pins (7 per side), retract into the body with pins → 0
  if (pins > .01 && rd < .98) { const n = 7, pl = s * .11 * pins * (1 - rd), pw = s * .055, gap = s * .72 / (n - 1);
    ctx.fillStyle = lin(ctx, x - s, y - s, x + s, y + s, [[0, lit], [1, base]]);
    for (let i = 0; i < n; i++) { const d = -s * .36 + i * gap;
      ctx.fillRect(x + d - pw / 2, y - s / 2 - pl, pw, pl); ctx.fillRect(x + d - pw / 2, y + s / 2, pw, pl);
      ctx.fillRect(x - s / 2 - pl, y + d - pw / 2, pl, pw); ctx.fillRect(x + s / 2, y + d - pw / 2, pl, pw); }
    ctx.fillStyle = rgba(deep, .35); for (let i = 0; i < n; i++) { const d = -s * .36 + i * gap; ctx.fillRect(x + d - pw / 2, y + s / 2, pw, pl * .35); }
  }
  // body (dark frame) → rounds into a disc
  const R = lerp(s * .07, s / 2, rd);
  ctx.fillStyle = rgba('#05070f', .45); ctx.beginPath(); ctx.roundRect(x - s / 2 + s * .03, y - s / 2 + s * .04, s, s, R); ctx.fill();
  ctx.fillStyle = lin(ctx, x - s / 2, y - s / 2, x + s / 2, y + s / 2, [[0, C('#5a4022', '#12405a')], [1, deep]]); ctx.beginPath(); ctx.roundRect(x - s / 2, y - s / 2, s, s, R); ctx.fill();
  // die: bright gold plate with an inner core, grain-like dither in the falloff (dots, seeded)
  const d = s * lerp(.76, .82, rd), dR = lerp(s * .06, d / 2, rd);
  ctx.fillStyle = rad(ctx, x - d * .12, y - d * .14, d * .85, [[0, core], [.35, lit], [.8, base], [1, shade]]); ctx.beginPath(); ctx.roundRect(x - d / 2, y - d / 2, d, d, dR); ctx.fill();
  const d2 = d * .62; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, d2 * .8, [[0, rgba(core, .75)], [.7, rgba(lit, .25)], [1, rgba(lit, 0)]]);
  ctx.beginPath(); ctx.roundRect(x - d2 / 2, y - d2 / 2, d2, d2, lerp(s * .05, d2 / 2, rd)); ctx.fill(); ctx.restore();
  ctx.strokeStyle = rgba(core, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x - d / 2, y - d / 2, d, d, dR); ctx.stroke();
  const g = prng(19); ctx.fillStyle = rgba(shade, .35); for (let i = 0; i < 260; i++) { const u = g() * 2 - 1, v = g() * 2 - 1, rr = Math.max(Math.abs(u), Math.abs(v)); if (rr < .72) continue; ctx.fillRect(x + u * d / 2, y + v * d / 2, 1.6, 1.6); }
  ctx.restore();
}

// ---------------------------------------------------------------- the thumbnail title (H.01): AI IN 2027: / 10X FASTER (heavy caps)
export function thumbTitle(ctx, t, u1, u2, o = {}) {
  const x = o.x ?? 92, y1 = o.y ?? 372, size = o.size ?? 150;
  const line = (s, y, u, col, glowCol) => {
    if (u <= 0) return; const k = expoOut(clamp(u)), dy = (1 - k) * size * 1.1;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - size * 1.02, 1400, size * 1.18); ctx.clip();
    ctx.font = heavyFont(size); ctx.textBaseline = 'alphabetic'; ctx.letterSpacing = '0.01em';
    ctx.shadowColor = rgba(glowCol, (.75) * ctx.globalAlpha); ctx.shadowBlur = size * .32; ctx.fillStyle = col; ctx.fillText(s, x, y + dy); ctx.shadowBlur = 0; ctx.fillText(s, x, y + dy);
    ctx.restore();
  };
  line('AI IN 2027:', y1, u1, '#fff8e6', P.halo0); line('10X FASTER', y1 + size * 1.04, u2, GOLD.mark, '#f6c75a');
}

// ---------------------------------------------------------------- H.02 · three company blocks (office fronts), one lit cyan
// (x, base) = centre of the middle block on the ground line; u grows them (staggered rise), lit 0..1 lights the middle one
export function companyBlocks(ctx, x, base, t, u, lit, o = {}) {
  const gap = o.gap ?? 132, bw = o.w ?? 96, hs = [118, 150, 104];
  for (let i = 0; i < 3; i++) {
    const k = expoOut(span(u, i * .14, .55 + i * .14)); if (k <= 0) continue;
    const bx = x + (i - 1) * gap, h = hs[i] * k, L = i === 1 ? clamp(lit) : 0;
    ctx.save(); ctx.globalAlpha *= clamp(k * 1.5);
    if (L > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, bx, base - h * .5, h * 1.3, [[0, rgba(CYAN.body, .28 * L)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(bx - h * 1.3, base - h * 1.8, h * 2.6, h * 2.6); ctx.restore(); }
    ctx.fillStyle = lin(ctx, 0, base - h, 0, base, [[0, mixHex('#1c2a66', CYAN.deep, .6 * L)], [1, '#0e1640']]); ctx.beginPath(); ctx.roundRect(bx - bw / 2, base - h, bw, h, [6, 6, 0, 0]); ctx.fill();
    ctx.fillStyle = rgba(L > 0 ? CYAN.core : P.blue1, .5 + .4 * L); ctx.fillRect(bx - bw / 2, base - h, bw, 2);
    const cols = 3, rows = Math.max(1, Math.floor(h / 26));
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const on = L > 0 ? L * (.55 + .45 * Math.sin(t * 1.3 + c * 2 + r)) : ((c * 7 + r * 3 + i) % 4 === 0 ? .25 : 0);
      ctx.fillStyle = rgba(L > 0 ? CYAN.body : '#f3c66e', .15 + .7 * on); ctx.fillRect(bx - bw / 2 + 14 + c * (bw - 28) / cols, base - h + 16 + r * 26, (bw - 28) / cols - 8, 12); }
    ctx.restore();
  }
  ctx.save(); ctx.fillStyle = rgba(P.cream, .22 * clamp(u * 2)); ctx.fillRect(x - gap * 1.6, base, gap * 3.2 * smooth(clamp(u * 1.4)), 2); ctx.restore();
}

// ---------------------------------------------------------------- a rounded screen frame (no logo) and light text lines
export function bezel(ctx, x, y, w, h, a = 1, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col ?? rgba('#9fb2ea', .8); ctx.lineWidth = o.lw ?? 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 18); ctx.stroke();
  ctx.strokeStyle = rgba('#05070f', .6); ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(x - 7, y - 7, w + 14, h + 14, (o.r ?? 18) + 6); ctx.stroke(); ctx.restore();
}
// lines of "writing" as soft light bars, drawn left → right one after another (u 0..1); o { n, gap, col, lens }
export function writeLines(ctx, x, y, w, u, o = {}) {
  const n = o.n ?? 3, gap = o.gap ?? 34, lens = o.lens ?? [1, .86, .58];
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = o.col ?? rgba(P.cream, .85); ctx.lineWidth = o.lw ?? 6;
  for (let i = 0; i < n; i++) { const k = sineIO(span(u, i / n, (i + 1) / n)); if (k <= 0) continue; const L = w * lens[i % lens.length] * k;
    ctx.beginPath(); for (let j = 0; j <= 24; j++) { const xx = x + L * j / 24; ctx.lineTo(xx, y + i * gap + Math.sin(j * 1.9 + i * 3) * 1.6); } ctx.stroke(); }
  ctx.restore();
}

// ---------------------------------------------------------------- H.04–H.06 · the machines' year sheets: thin cyan light sheets
// one sheet at (x, y) centre, rotation r, size w×h, year label; a = alpha, hot 0..1 = flash
export function yearSheet(ctx, x, y, r, w, h, label, a = 1, o = {}) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(o.sx ?? 1, o.sy ?? 1); ctx.globalAlpha *= a;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, rgba(CYAN.core, .34)], [1, rgba(CYAN.body, .12)]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(CYAN.core, .75); ctx.lineWidth = 1.6; ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba(CYAN.core, .16); ctx.fillRect(-w * .36, -h * .08 + i * h * .14, w * .72 * (i % 2 ? .62 : .9), 2); }
  ctx.restore();
  if (label) T(ctx, label, 0, -h / 2 + 22, { size: o.ls ?? 15, weight: 600, col: CYAN.core, align: 'center', spacing: .12, a: o.la ?? 1 });
  ctx.restore();
}
export function starMark(ctx, x, y, r, t, a = 1, col = GOLD.lit) {
  if (a <= 0 || r <= 0) return; const tw = 1 + .12 * Math.sin(t * 3.1 + x);
  glowDot(ctx, x, y, r * 4.2 * tw, .55 * a, GOLD.mark);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4 - Math.PI / 2, rr = (i % 2 ? r * .38 : r) * tw; ctx.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr); } ctx.closePath(); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------- ROOM (calendar anchors H.07–H.10, H.26): wall, floor, window, lamp
// o { win: [x, y, w, h] window, floor (y), warm 0..1, glow (cyan dot of the machine on the window horizon 0..1), lampX, lampY }
export function room(ctx, t, o = {}) {
  const fy = o.floor ?? 812, [wx, wy, ww, wh] = o.win || [250, 200, 380, 430];
  ctx.fillStyle = lin(ctx, 0, 0, 0, fy, [[0, '#0b1236'], [1, '#121b4a']]); ctx.fillRect(-W, -H, W * 3, fy + H);
  ctx.fillStyle = lin(ctx, 0, fy, 0, H + 200, [[0, '#0a1030'], [1, '#05081c']]); ctx.fillRect(-W, fy, W * 3, H + 400);
  ctx.fillStyle = rgba(P.halo0, .18 * (o.warm ?? 1)); ctx.fillRect(-W, fy - 1, W * 3, 2);
  // the window: night outside, far roofs, snow, the machine's faint cyan glow on the horizon
  ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#08102e'], [1, '#1a3577']]); ctx.fillRect(wx, wy, ww, wh);
  const r = prng(23), ga = ctx.globalAlpha; ctx.fillStyle = P.cream; for (let i = 0; i < 26; i++) { ctx.globalAlpha = ga * (.3 + .5 * r()) * (.7 + .3 * Math.sin(t * (1 + r()) + i)); ctx.fillRect(wx + r() * ww, wy + r() * wh * .55, 1.6, 1.6); } ctx.globalAlpha = ga;
  const g = o.glow ?? .8; if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, wx + ww * .7, wy + wh * .78, ww * .5, [[0, rgba(CYAN.body, .45 * g)], [1, rgba(CYAN.deep, 0)]]); ctx.fillRect(wx, wy, ww, wh); ctx.restore();
    K.machine(ctx, wx + ww * .7, wy + wh * .78, 9, t, { pupil: false, a: g }); }
  ctx.fillStyle = '#070b26'; const rr = prng(5); let x = wx - 10; while (x < wx + ww) { const bw = 30 + rr() * 50, bh = 20 + rr() * 60; ctx.fillRect(x, wy + wh - bh, bw, bh); if (rr() < .5) { ctx.fillStyle = rgba('#f3c66e', .55); ctx.fillRect(x + bw * .3, wy + wh - bh + 10, 5, 6); ctx.fillStyle = '#070b26'; } x += bw; }
  for (let i = 0; i < 40; i++) { const fx = wx + ((i * 97.3 + t * (8 + i % 5 * 3)) % ww), fy2 = wy + ((i * 61.7 + t * (24 + i % 7 * 5)) % wh); ctx.fillStyle = rgba(P.cream, .45); ctx.beginPath(); ctx.arc(fx, fy2, 1.2 + (i % 3) * .5, 0, 7); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#1d2858'; ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .45); ctx.lineTo(wx + ww, wy + wh * .45); ctx.stroke();
  ctx.fillStyle = '#25306a'; ctx.fillRect(wx - 20, wy + wh + 6, ww + 40, 12);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, wx, wy + wh, wx + ww * .2, fy, [[0, rgba(P.blue0, .22)], [1, rgba(P.blue0, 0)]]); ctx.beginPath(); ctx.moveTo(wx, wy + wh + 18); ctx.lineTo(wx + ww, wy + wh + 18); ctx.lineTo(wx + ww + 120, fy); ctx.lineTo(wx + 60, fy); ctx.closePath(); ctx.fill(); ctx.restore();
  // warm lamp light from the top left of the calendar wall
  const la = o.warm ?? 1; if (la > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, o.lampX ?? 880, o.lampY ?? 120, 900, [[0, rgba(P.halo0, .2 * la)], [.5, rgba(P.halo1, .06 * la)], [1, rgba(P.halo1, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
}

// ---------------------------------------------------------------- PENCIL drawings on a calendar page that redraw into each other
// a drawing = strokes in unit coords of the grid box; morph(ctx, box, from, to, k, reveal) draws stroke i of `from` turning into stroke i of `to`
const rs = (pts, n = 28) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const tot = L[L.length - 1] || 1e-6, out = [];
  for (let k = 0; k < n; k++) { const d = tot * k / (n - 1); let i = 1; while (i < L.length - 1 && L[i] < d) i++; const u = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1e-6); out.push([lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]); } return out; };
const circ = (cx, cy, rx, ry = rx, a0 = 0, a1 = 6.2832, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const q = lerp(a0, a1, i / n); return [cx + Math.cos(q) * rx, cy + Math.sin(q) * ry]; });
export const DRAWINGS = {
  job: [[[.08, .64], [.92, .64]], [[.16, .64], [.16, .96]], [[.84, .64], [.84, .96]], [[.34, .58], [.34, .28], [.66, .28], [.66, .58], [.34, .58]], [[.28, .64], [.72, .64], [.66, .58]], [[.42, .58], [.5, .5]],
    [[.74, .63], [.74, .5], [.8, .5], [.8, .63]], [[.4, .4], [.6, .4]], [[.4, .47], [.54, .47]]],
  pay: [[[.1, .24], [.9, .24], [.9, .78], [.1, .78], [.1, .24]], [[.18, .36], [.56, .36]], [[.18, .45], [.44, .45]], [[.56, .58], [.84, .58]],
    [[.34, .52], [.28, .5], [.24, .56], [.33, .62], [.3, .69], [.23, .67]], [[.285, .46], [.285, .73]], [[.56, .69], [.62, .66], [.66, .7], [.72, .66], [.78, .7], [.84, .67]], [[.7, .32], [.84, .32]], [[.7, .4], [.8, .4]]],
  table: [circ(.5, .52, .27, .27 * 1.05), circ(.5, .3, .065), circ(.72, .52, .065), circ(.5, .74, .065), circ(.28, .52, .065),
    circ(.5, .17, .05, .035, 3.4, 6.0, 10), circ(.86, .52, .035, .05, -1.4, 1.4, 10), circ(.5, .87, .05, .035, .3, 2.8, 10), circ(.14, .52, .035, .05, 1.7, 4.6, 10)],
};
const DCACHE = new Map(); const prep = (name) => { if (!DCACHE.has(name)) DCACHE.set(name, DRAWINGS[name].map((s) => rs(s))); return DCACHE.get(name); };
export function pencilMorph(ctx, [gx, gy, gw, gh], from, to, k, reveal = 1, o = {}) {
  const A = prep(from), B = prep(to || from), n = Math.max(A.length, B.length), e = quartIO(clamp(k));
  ctx.save(); ctx.strokeStyle = rgba(o.col ?? PAPER.ink, o.a ?? .8); ctx.lineWidth = o.lw ?? 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const a = A[i] || A[A.length - 1].map(() => A[A.length - 1][13]), b = B[i] || B[B.length - 1].map(() => B[B.length - 1][13]);
    const rv = clamp(reveal * n - i * .7), m = Math.max(2, Math.round(a.length * clamp(rv))); if (rv <= 0) continue;
    ctx.beginPath(); for (let j = 0; j < m; j++) { const x = lerp(a[j][0], b[j][0], e), y = lerp(a[j][1], b[j][1], e), wob = Math.sin(j * 2.3 + i) * .002; j ? ctx.lineTo(gx + (x + wob) * gw, gy + y * gh) : ctx.moveTo(gx + x * gw, gy + y * gh); }
    ctx.stroke();
  }
  ctx.restore();
}
// a hand-written "?" in graphite or chalk (u draws it), at (x, y) with height h
export function question(ctx, x, y, h, u, o = {}) {
  if (u <= 0) return; const pts = [[-.28, -.28], [-.22, -.44], [0, -.52], [.24, -.44], [.28, -.26], [.12, -.1], [0, .02], [0, .18]], P2 = rs(pts.map(([a, b]) => [a, b]), 30), m = Math.max(2, Math.round(30 * clamp(u / .85)));
  ctx.save(); ctx.strokeStyle = o.col ?? rgba(PAPER.ink, .85); ctx.lineWidth = o.lw ?? h * .07; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.glow) { ctx.shadowColor = rgba(o.glow, (.8) * ctx.globalAlpha); ctx.shadowBlur = h * .2; }
  ctx.beginPath(); for (let j = 0; j < m; j++) { const [a, b] = P2[j]; j ? ctx.lineTo(x + a * h, y + b * h) : ctx.moveTo(x + a * h, y + b * h); } ctx.stroke();
  const d = span(u, .88, 1); if (d > 0) { ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.arc(x, y + .4 * h, h * .055 * expoOut(d), 0, 7); ctx.fill(); }
  ctx.restore();
}
// the bottom-right corner of a page lifts and folds back (riffle / curl). (px, py, w, h) page rect, d = fold size in px
export function pageCurl(ctx, px, py, w, h, d, o = {}) {
  if (d <= .5) return; const ax = px + w - d, ay = py + h, bx = px + w, by = py + h - d, cx = px + w - d, cy = py + h - d;
  ctx.save(); ctx.fillStyle = o.under ?? mixHex(PAPER.body, PAPER.edge, .25); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(px + w, py + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(P.night0, .28); ctx.beginPath(); ctx.moveTo(ax - d * .08, ay); ctx.lineTo(cx - d * .1, cy + d * .04); ctx.lineTo(bx, by - d * .08); ctx.lineTo(bx, by); ctx.lineTo(ax, ay); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, ax, ay, cx, cy, [[0, mixHex(PAPER.body, PAPER.edge, .55)], [1, PAPER.lit]]); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(cx, cy); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ---------------------------------------------------------------- HOUSES (H.11): a row of gabled houses, yours with a lit wide window
// o { win: [x, y, w, h] (your window, 16:9), inside(ctx, win) draws the room inside, lit 0..1, a }
export function houses(ctx, t, base, o = {}) {
  const row = [[880, 300, 250, '#0c1438'], [1170, 330, 270, '#0e173e'], [1460, 420, 400, '#121c4a'], [1800, 340, 260, '#0d153c']];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (const [x, wallH, w, col] of row) {
    const mine = x === 1460, top = base - wallH, peak = top - w * .42;
    ctx.fillStyle = lin(ctx, 0, peak, 0, base, [[0, mixHex(col, P.blue1, .15)], [1, col]]);
    ctx.beginPath(); ctx.moveTo(x - w / 2, base); ctx.lineTo(x - w / 2, top); ctx.lineTo(x, peak); ctx.lineTo(x + w / 2, top); ctx.lineTo(x + w / 2, base); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, top + 2); ctx.lineTo(x, peak - 2); ctx.lineTo(x + w / 2 + 6, top + 2); ctx.stroke();   // snow on the roof
    ctx.fillStyle = col; ctx.fillRect(x + w * .22, peak + w * .1, w * .09, w * .2);
    if (!mine) { ctx.fillStyle = rgba('#f3c66e', .18); ctx.fillRect(x - w * .2, top + wallH * .3, w * .16, wallH * .18); }
  }
  if (o.win) { const [x, y, w, h] = o.win, L = o.lit ?? 1;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x + w / 2, y + h / 2, w * 1.4, [[0, rgba(P.halo0, .35 * L)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - w, y - h * 2, w * 3, h * 5); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#3a3050', P.halo1, .55 * L)], [1, mixHex('#2a2445', P.shade0, .5 * L)]]); ctx.fillRect(x, y, w, h);
      if (o.inside) o.inside(ctx, o.win); ctx.restore();
    ctx.strokeStyle = '#0a1030'; ctx.lineWidth = 8; ctx.strokeRect(x, y, w, h); ctx.fillStyle = rgba(P.cream, .6); ctx.fillRect(x - 10, y + h + 4, w + 20, 6); }
  ctx.restore();
}
// a flowing ribbon of cyan light along a cubic bezier p0..p3, wide at the source and thinning (w0 → w1); u = how far it has flowed
export function stream(ctx, p, t, u, o = {}) {
  if (u <= 0) return; const N = 90, pts = []; const bz = (s) => { const m = 1 - s; return [m * m * m * p[0][0] + 3 * m * m * s * p[1][0] + 3 * m * s * s * p[2][0] + s * s * s * p[3][0], m * m * m * p[0][1] + 3 * m * m * s * p[1][1] + 3 * m * s * s * p[2][1] + s * s * s * p[3][1]]; };
  const n = Math.max(2, Math.round(N * clamp(u))); for (let i = 0; i < n; i++) pts.push(bz(i / (N - 1)));
  const w0 = o.w0 ?? 30, w1 = o.w1 ?? 3, wd = (i) => lerp(w0, w1, Math.pow(i / (N - 1), o.pow ?? .55)) * (1 + .08 * Math.sin(t * 3 + i * .3));
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= o.a ?? 1;
  const L = [], Rr = []; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = wd(i) / 2; L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]); }
  for (const [k, col] of [[2.6, rgba(CYAN.deep, .22)], [1.4, rgba(CYAN.body, .25)], [.55, rgba(CYAN.core, .55)]]) { ctx.fillStyle = col; ctx.beginPath(); L.forEach(([x, y], i) => { const c = pts[i]; const X = c[0] + (x - c[0]) * k, Y = c[1] + (y - c[1]) * k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); for (let i = n - 1; i >= 0; i--) { const c = pts[i], [x, y] = Rr[i]; ctx.lineTo(c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k); } ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba(CYAN.core, .9); for (let j = 0; j < 46; j++) { const s = ((j / 46) + t * (o.speed ?? .16)) % 1; if (s > (n - 1) / (N - 1)) continue; const [x, y] = bz(s), w = wd(Math.round(s * (N - 1))); ctx.beginPath(); ctx.arc(x + Math.sin(j * 7.1) * w * .3, y + Math.cos(j * 3.7) * w * .3, 1.2 + w * .05, 0, 7); ctx.fill(); }
  ctx.restore();
  return pts[n - 1];
}
// speech bubble (outline + soft fill), inflating with u (overshoot), tail toward (tx, ty)
export function bubble(ctx, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const k = back(clamp(u)), sx = k * (1 + .06 * Math.sin(Math.PI * clamp(u)) ), sy = k * (1 - .05 * Math.sin(Math.PI * clamp(u)));
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.globalAlpha *= clamp(u * 3);
  const tx = (o.tx ?? x + w * .3) - x, ty = (o.ty ?? y + h) - y;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * .45); ctx.moveTo(w * .08, h / 2 - 2); ctx.lineTo(tx / Math.max(.2, sx), ty / Math.max(.2, sy)); ctx.lineTo(w * .22, h / 2 - 2);
  ctx.fillStyle = rgba('#101a48', .85); ctx.fill(); ctx.strokeStyle = rgba(o.col ?? P.cream, .85); ctx.lineWidth = 3.2; ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------- THE BET (H.13–H.17, 2.41): table, banknotes, deadline tag, arrows
export function betTable(ctx, x0, x1, y, t, u = 1) {
  if (u <= 0) return; const e = sineIO(u), xm = (x0 + x1) / 2, hw = (x1 - x0) / 2 * e;
  ctx.save(); ctx.fillStyle = lin(ctx, 0, y, 0, y + 26, [[0, '#2a3672'], [1, '#141c4a']]); ctx.beginPath(); ctx.roundRect(xm - hw, y, hw * 2, 22, 6); ctx.fill();
  ctx.fillStyle = rgba(P.halo0, .35); ctx.fillRect(xm - hw, y, hw * 2, 2);
  ctx.fillStyle = '#0d143c'; const lh = 150 * smooth(span(u, .4, 1)); ctx.fillRect(xm - hw + 30, y + 22, 16, lh); ctx.fillRect(xm + hw - 46, y + 22, 16, lh); ctx.restore();
}
// a stack of banknotes (paper with a gold band), n notes, centre bottom (x, y); u builds the stack from the bottom
export function notes(ctx, x, y, w, n, u, t) {
  const m = Math.round(n * clamp(u)); for (let i = 0; i < m; i++) { const yy = y - i * 7, dx = Math.sin(i * 2.1) * 4;
    ctx.fillStyle = mixHex(PAPER.body, PAPER.edge, (i % 3) * .2); ctx.beginPath(); ctx.roundRect(x - w / 2 + dx, yy - 7, w, 7, 2); ctx.fill();
    ctx.fillStyle = rgba(GOLD.base, .8); ctx.fillRect(x - w * .1 + dx, yy - 7, w * .2, 7); }
  if (m > 0) { ctx.fillStyle = lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, PAPER.lit], [1, PAPER.body]]); const yy = y - m * 7; ctx.beginPath(); ctx.roundRect(x - w / 2, yy - 4, w, 6, 2); ctx.fill(); }
}
// paper tag on a string that swings down from (x, top) to length L; ang0 start angle, settles with a damped pendulum from t0
export function tag(ctx, x, top, L, t, t0, lines, o = {}) {
  const d = t - t0; if (d < 0) return null; const drop = expoOut(clamp(d / .7)), len = L * drop, ang = (o.ang0 ?? .5) * Math.exp(-d * 1.6) * Math.cos(d * 4.2) + Math.sin(t * .7) * .012;
  const ex = x + Math.sin(ang) * len, ey = top + Math.cos(ang) * len, tw = o.w ?? 300, th = o.h ?? 96;
  ctx.save(); ctx.strokeStyle = rgba(PAPER.edge, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.translate(ex, ey); ctx.rotate(ang * .6); ctx.fillStyle = rgba('#05070f', .35); ctx.beginPath(); ctx.roundRect(-tw / 2 + 6, 8, tw, th, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, -tw / 2, 0, tw / 2, th, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-tw / 2, 0, tw, th, 8); ctx.fill();
  ctx.fillStyle = '#2a3566'; ctx.beginPath(); ctx.arc(0, 14, 5, 0, 7); ctx.fill();
  let ly = 30; (lines || []).forEach(([s, size, serif, k]) => { ly += size * (serif ? .9 : 1) + 8; const kk = k ?? 1; if (kk > 0) T(ctx, s, 0, ly, { size, serif, weight: 600, col: PAPER.ink, align: 'center', spacing: serif ? 0 : .12, a: kk }); });
  ctx.restore(); return [ex, ey];
}
// a curved arrow drawn on along a quadratic (p0 → c → p1); bend (0..1) bends the end down (WON'T); cross 0..1 draws an x over its tip
export function arrow(ctx, p0, c, p1, u, o = {}) {
  if (u <= 0) return null; const N = 40, n = Math.max(2, Math.round(N * clamp(u))); const q = (s) => { const m = 1 - s; return [m * m * p0[0] + 2 * m * s * c[0] + s * s * p1[0], m * m * p0[1] + 2 * m * s * c[1] + s * s * p1[1]]; };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = o.col ?? CYAN.body; ctx.lineWidth = o.w ?? 7; if (o.glow) { ctx.shadowColor = rgba(o.glow, (.8) * ctx.globalAlpha); ctx.shadowBlur = 16; }
  ctx.beginPath(); for (let i = 0; i < n; i++) { const [x, y] = q(i / (N - 1)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  const [hx, hy] = q((n - 1) / (N - 1)), [px, py] = q(Math.max(0, (n - 3) / (N - 1))), a = Math.atan2(hy - py, hx - px), s = (o.head ?? 24) * smooth(clamp(u * 3));
  ctx.beginPath(); ctx.moveTo(hx + Math.cos(a) * s * .4, hy + Math.sin(a) * s * .4); ctx.lineTo(hx + Math.cos(a + 2.5) * s, hy + Math.sin(a + 2.5) * s); ctx.lineTo(hx + Math.cos(a - 2.5) * s, hy + Math.sin(a - 2.5) * s); ctx.closePath(); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
  ctx.restore();
  const cx = o.cross ?? 0; if (cx > 0) { ctx.save(); ctx.strokeStyle = o.crossCol ?? P.cream; ctx.lineWidth = 6; ctx.lineCap = 'round'; const r = 24, k1 = clamp(cx * 2), k2 = clamp(cx * 2 - 1);
    ctx.beginPath(); ctx.moveTo(hx - r, hy - r); ctx.lineTo(hx - r + 2 * r * k1, hy - r + 2 * r * k1); if (k2 > 0) { ctx.moveTo(hx + r, hy - r); ctx.lineTo(hx + r - 2 * r * k2, hy - r + 2 * r * k2); } ctx.stroke(); ctx.restore(); }
  return [hx, hy];
}
// a gold stake bar on a baseline (dataviz: baseline-anchored, rounded data end), grows with u
export function stakeBar(ctx, x, base, w, h, u, amt, t, o = {}) {
  const hh = h * expoOut(clamp(u)); if (hh <= .5) return; ctx.save(); ctx.globalAlpha *= clamp(u * 4);
  ctx.fillStyle = lin(ctx, 0, base - hh, 0, base, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(x - w / 2, base - hh, w, hh, [8, 8, 0, 0]); ctx.fill();
  ctx.fillStyle = rgba('#fff6d6', .5); ctx.fillRect(x - w / 2, base - hh, w, 2);
  if (amt) T(ctx, amt, x, base - hh - 18, { size: o.size ?? 44, serif: true, col: P.cream, align: 'center', a: span(u, .3, .8) });
  ctx.restore();
}

// ---------------------------------------------------------------- LAUREL WREATH (Nobel, never a medal): two gold branches that close
// (x, y) centre, r radius, u grows the branches from the bottom up (both sides), o { a, lit, open (0 = closed ring, 1 = split apart) }
export function laurel(ctx, x, y, r, u, t, o = {}) {
  if (u <= 0) return; const n = 9, open = o.open ?? 0;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  glowDot(ctx, x, y, r * 2.2, .3 * clamp(u) * (o.glow ?? 1), GOLD.mark);
  for (const side of [-1, 1]) {
    const k = clamp(u); ctx.save(); ctx.translate(x + side * open * r * .9, y); ctx.rotate(side * open * .5);
    ctx.strokeStyle = GOLD.base; ctx.lineWidth = r * .05; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= 30 * k; i++) { const q = Math.PI / 2 + side * (i / 30) * Math.PI * .86; const xx = Math.cos(q) * r, yy = Math.sin(q) * r; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
    for (let i = 0; i < n; i++) { const f = (i + .7) / n; if (f > k) break; const q = Math.PI / 2 + side * f * Math.PI * .86, px = Math.cos(q) * r, py = Math.sin(q) * r, grow = smooth(clamp((k - f) * 6));
      for (const sd of [-1, 1]) { const ang = q + side * Math.PI / 2 + sd * .55 * side, L = r * .34 * grow * (1 - f * .25); ctx.save(); ctx.translate(px, py); ctx.rotate(ang + (sd > 0 ? 0 : Math.PI));
        ctx.fillStyle = lin(ctx, 0, -L * .3, L, L * .3, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.ellipse(L * .5 * (sd > 0 ? 1 : 1), 0, L * .5, L * .2, 0, 0, 7); ctx.fill(); ctx.restore(); } }
    ctx.restore();
  }
  ctx.restore();
}

// ---------------------------------------------------------------- soft cloud (A FEELING) that sharpens into ruled list lines
export function feelingCloud(ctx, x, y, s, a, t) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  for (const [dx, dy, r] of [[-.45, .08, .32], [-.12, -.12, .42], [.25, -.02, .36], [.52, .12, .26], [0, .16, .34]]) {
    ctx.fillStyle = rad(ctx, x + dx * s + drift(t, 4, dx * 9), y + dy * s, r * s, [[0, rgba('#c9d3f2', .32)], [.7, rgba('#9fb2ea', .14)], [1, rgba('#9fb2ea', 0)]]); ctx.beginPath(); ctx.arc(x + dx * s + drift(t, 4, dx * 9), y + dy * s, r * s, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a generic chat bubble with a sparkle (H.23), outline drawn by u; flat = 0..1 morphs it from a flat waveform line
export function chatBubble(ctx, x, y, w, h, u, t, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= o.a ?? 1; const e = clamp(u);
  ctx.strokeStyle = rgba('#9fb2ea', .9); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  const hh = lerp(4, h, sineIO(e)); ctx.fillStyle = rgba('#101a48', .8 * e); ctx.beginPath(); ctx.roundRect(x - w / 2, y - hh / 2, w, hh, Math.min(hh / 2, 36)); ctx.fill(); ctx.stroke();
  if (e > .5) { const k = span(e, .5, 1); ctx.beginPath(); ctx.moveTo(x - w * .32, y + hh / 2 - 2); ctx.lineTo(x - w * .38, y + hh / 2 + 40 * k); ctx.lineTo(x - w * .2, y + hh / 2 - 2); ctx.fillStyle = rgba('#101a48', .8); ctx.fill(); ctx.stroke();
    writeLines(ctx, x - w * .3, y - hh * .12, w * .55, k, { n: 2, gap: 34, col: rgba('#9fb2ea', .6), lw: 7 });
    const sx = x + w * .3, sy = y - hh * .08, r = 26 * k * (1 + .1 * Math.sin(t * 4)); ctx.fillStyle = rgba(CYAN.core, .9); ctx.beginPath(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4, rr = i % 2 ? r * .3 : r; ctx.lineTo(sx + Math.cos(q) * rr, sy + Math.sin(q) * rr); } ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

// ---------------------------------------------------------------- serif italic (Instrument Serif Italic), rising from a mask line with u
export function italic(ctx, s, x, y, size, u = 1, o = {}) {
  if (u <= 0) return; const k = expoOut(clamp(u)), dy = (1 - k) * size * 1.1, a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `${size}px "Instrument Serif Italic"`; ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  const w = ctx.measureText(s).width, x0 = ctx.textAlign === 'center' ? x - w / 2 : ctx.textAlign === 'right' ? x - w : x;
  if (o.mask !== false) { ctx.beginPath(); ctx.rect(x0 - size, y - size * 1.2, w + size * 2, size * 1.5); ctx.clip(); }
  if (o.glow) { ctx.shadowColor = rgba(o.glow, (.55) * ctx.globalAlpha); ctx.shadowBlur = size * .22; }
  ctx.fillStyle = o.col ?? P.cream; ctx.fillText(s, x, y + dy); ctx.restore(); return w;
}
// a small month tag (gold outline, cream caps) that slides out to the left of a line start; u slides it out
export function monthTag(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const e = expoOut(clamp(u)), size = o.size ?? 22, w = capsW(s, size, .16) + 30, h = size + 20, xx = x - 14 - w * e;
  ctx.save(); ctx.beginPath(); ctx.rect(x - w - 30, y - h, w + 30, h * 2); ctx.clip();
  ctx.fillStyle = rgba('#2a2208', .55); ctx.beginPath(); ctx.roundRect(xx, y - h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.mark, .95); ctx.lineWidth = 2.5; ctx.stroke();
  T(ctx, s, xx + 16, y + size * .36, { size, weight: 600, col: P.cream, spacing: .16 }); ctx.restore();
}
// a spark (gold star with a halo and a short flare), r grows with u
export function spark(ctx, x, y, r, t, u = 1, o = {}) {
  if (u <= 0 || r <= 0) return; const k = expoOut(clamp(u)), fl = Math.exp(-Math.max(0, u - .15) * 3.5);
  glowDot(ctx, x, y, r * 7 * k * (1 + .6 * fl), (.5 + .4 * fl) * clamp(u * 3), o.col ?? GOLD.mark);
  starMark(ctx, x, y, r * k * (1 + .08 * Math.sin(t * 5)), t, clamp(u * 3), o.core ?? '#fff6d6');
}
// walking figure helper: walks from x0 to x1 over [t0, t1] (ease out), keeps a gentle idle after; returns current x
export function walker(ctx, t, x0, x1, y, h, t0, t1, o = {}) {
  const u = span(t, t0, t1), e = 1 - (1 - u) ** 2.2, x = lerp(x0, x1, e), dir = Math.sign(x1 - x0) || (o.dir ?? 1), moving = u > 0 && u < 1;
  const step = Math.abs(x1 - x0) * e / (h * .55) * Math.PI;
  const fn = o.you ? K.you : K.other;
  fn(ctx, x, y, h, t, moving ? { pose: 'walk', walk: step, dir, rim: o.rim, light: o.light, long: o.long } : { pose: o.end ?? 'stand', dir: o.endDir ?? dir, rim: o.rim, light: o.light, long: o.long, look: o.look });
  return x;
}

// ---------------------------------------------------------------- ORIGINAL AUDIO CARD (Clark C4/C5): the source is a lecture with a slide only,
// so a designed card: a live cyan waveform (louder while a cue is spoken), the quote line by line as spoken (cue windows spread over the slot
// by length; key words warm), the lower third. c = Tm.clip(id), I = K.clipInfo(id). o { lines: [[cueIdx...], ...], warm: [words], wy, qy }
export function clarkCard(ctx, t, c, I, o = {}) {
  const t0 = c.start, t1 = c.end, cues = I.cues.length ? I.cues : [I.quote], wy = o.wy ?? 300, qy = o.qy ?? 470, size = o.size ?? 54;
  const L = cues.map((s) => s.length + 6), tot = L.reduce((a, b) => a + b, 0), a0 = t0 + .35, a1 = t1 - .45; let acc = 0;
  const win = I.cueAt && I.cues.length ? K.cueWindows(I, t0) : cues.map((s, i) => { const s0 = lerp(a0, a1, acc / tot); acc += L[i]; return [s0, lerp(a0, a1, (acc - 6) / tot)]; });   // real cut: measured line starts
  const speaking = win.reduce((m, [s0, s1]) => Math.max(m, span(t, s0 - .06, s0 + .1) * (1 - span(t, s1, s1 + .18))), 0);
  const u0 = span(t, t0 - .2, t0 + .5) * (o.waveA ?? 1), flat = o.flat ?? 0;
  // waveform: 140 rounded bars, envelope tapered at both ends, smooth (no per-frame noise)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const n = 140, x0 = 960 - 660 * u0, x1 = 960 + 660 * u0;
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1), x = lerp(x0, x1, f), env = Math.sin(Math.PI * f) ** .7;
    const v = Math.abs(Math.sin(i * .37 + t * 7.1) * .55 + Math.sin(i * .91 - t * 11.3) * .3 + Math.sin(i * 2.3 + t * 3.7) * .15);
    const h = (3 + env * (8 + 92 * speaking * v)) * (1 - flat) + 2 * flat;
    ctx.fillStyle = rgba(i % 9 === 4 ? CYAN.core : CYAN.body, (.45 + .45 * env) * u0); ctx.beginPath(); ctx.roundRect(x - 2.2, wy - h, 4.4, h * 2, 2.2); ctx.fill();
  }
  glowDot(ctx, 960, wy, 520 * u0, .16 + .14 * speaking, CYAN.body, CYAN.core);
  ctx.restore();
  // the quote: cue groups per visual line; each word rises inside its cue window
  const groups = o.lines || cues.map((_, i) => [i]), warm = new Set((o.warm || []).map((w) => w.toLowerCase())), out = o.out ?? 0;
  groups.forEach((g, li) => {
    const words = []; for (const ci of g) { const ws = cues[ci].split(' '), [s0, s1] = win[ci]; ws.forEach((w, k) => words.push([w, lerp(s0, s1, k / ws.length)])); }
    const line = words.map((w) => w[0]).join(' '), lw = measure(line, size, true); let xx = 960 - lw / 2; const y = qy + li * size * 1.28;
    for (const [w, tw] of words) { const k = span(t, tw - .1, tw + .35) * (1 - out), hot = warm.has(w.replace(/[^\w']/g, '').toLowerCase()) ? 1 : 0;
      if (k > 0) maskLine(ctx, [[w, hot]], xx, y + out * 30, size, rise(k), { glow: true }); xx += measure(w + ' ', size, true); }
  });
  T(ctx, '“', 960 - Math.min(1400, measure(cues.slice(0, (groups[0] || [0]).length).join(' '), size, true)) / 2 - 56, qy + 22, { size: 150, serif: true, col: GOLD.lit, a: .55 * span(t, t0 - .2, t0 + .5) * (1 - out) });
  K.lowerThird(ctx, t, t0, t1, I.lt_name, I.lt_line);
}
