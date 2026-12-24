// Generic kit (film 105's lib/base_kit.mjs, itself from film 88; film-specific objects removed): type (T, big, caps, wordsIn, wrap), ground,
// documents, posts, stamps, name and quote cards, source line, the machine disc, dial, phone, mark, lightCone and the carriers portal / pull /
// iris / slide. Film 111 imports it through lib/f111_kit.mjs (builders import f111_kit only). Changes for 111: type helpers from lib/type.mjs
// (not the film 13/16 kits), no red (CRIM removed, stamps default to gold), carriers multiply globalAlpha (REGELN §13.15). RULES: pure function of t, seeded randomness only, never
// ctx.setTransform / resetTransform, design space 1920x1080, subtitle band (y > 860) free.
import { Path2D } from '@napi-rs/canvas';
import * as E from './f10_editorial.mjs';
import { maskLine, measure, rise } from './type.mjs';
export const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, prng, drift, glowText, halo, dust, du, person, stars } = E;
export const lin = E.lin;
export { maskLine, measure, rise };
export const PRINT = { grain: 12, floor: 3, vig: .5 };
export const back = (x) => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };   // overshoot-and-settle (stamps, shackles)
export const bump = (t, t0, d) => Math.sin(Math.PI * span(t, t0, t0 + d));
export const ease = { s: sineIO, q: quartIO, o: expoOut, i: expoIn, b: back };
const OLD = { core: '#fff6d6', lit: '#f3d58a', base: '#d2a552', shade: '#8a6230', deep: '#4a3320', sh: '#e2cf9e', shShade: '#8d7a52' };
const NEW = { core: '#ffffff', lit: '#e6f3ff', base: '#a9c8ea', shade: '#55719f', deep: '#27375f', sh: '#dbe9f7', shShade: '#6f86ad' };
export const CYAN = { core: '#e8fbff', body: '#8fe6ff', deep: '#0a6f8c' };
export const PAPER = { body: '#efe6cf', lit: '#fbf5e4', edge: '#cbbd9a', ink: '#1b2a66', ink2: '#6a78a8', mark: '#f2b632' };
export const INK = { text: P.cream, sub: '#a9b2d8', faint: rgba('#a9b2d8', .5) };

// ---------------------------------------------------------------- ground
// the night ground of every explainer: deep blue with one soft pool of light (o.glow = [x, y, r, a]) and a few slow stars
export function ground(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, P.night1], [1, o.low || P.ind0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  const [gx, gy, gr, ga] = o.glow || [W * .5, H * .45, 900, .5];
  ctx.fillStyle = rad(ctx, gx + drift(t, 10, 2), gy + drift(t, 6, 5), gr, [[0, rgba(o.col || P.blue0, ga)], [.6, rgba(o.col || P.blue0, ga * .25)], [1, rgba(P.blue0, 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  if (o.stars !== 0) stars(ctx, o.seed || 3, o.stars || 70, t, [0, 0, W, H * .8], .5);
}

// ---------------------------------------------------------------- type
// T: plain text (no rise). o { size, serif, col, align, a, spacing (em), weight, glow }
export function T(ctx, s, x, y, o = {}) { if ((o.a ?? 1) <= 0) return; glowText(ctx, s, x, y, { glow: false, ...o }); }
// big(): serif line rising from an invisible baseline (u 0..1). segs = string or [[text, warm 0..1], …]
export function big(ctx, segs, x, y, size, u, o = {}) { if (u <= 0) return null; return maskLine(ctx, typeof segs === 'string' ? [[segs, o.warm ?? 0]] : segs, x, y, size, rise(u), { glow: true, ...o }); }
// caps(): small letter-spaced label (Inter 600) rising in
export function caps(ctx, s, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), size = o.size ?? 24;
  ctx.save(); ctx.globalAlpha *= k * (o.a ?? 1); glowText(ctx, s, x, y + (1 - k) * size * .6, { size, weight: 600, col: o.col || INK.sub, align: o.align, spacing: o.spacing ?? .16, glow: false }); ctx.restore();
}
export const capsW = (s, size = 24, sp = .16) => measure(s, size, false, 600) + s.length * size * sp;
// wordsIn(): a line whose words appear on their spoken times. words = [[text, time], …] (time = s.w('word')); returns nothing
export function wordsIn(ctx, t, words, x, y, size, o = {}) {
  let xx = x; const serif = o.serif ?? true, total = words.reduce((s, [w]) => s + measure(w + ' ', size, serif, o.weight), 0);
  if (o.align === 'center') xx = x - total / 2;
  for (const [w, tw, warm] of words) { const u = span(t, tw - .08, tw + .3); if (u > 0) maskLine(ctx, [[w, warm || 0]], xx, y, size, rise(u), { serif, glow: o.glow ?? true, col: o.col, weight: o.weight }); xx += measure(w + ' ', size, serif, o.weight); }
}
// wrap a string to lines of max width
export function wrap(s, size, maxW, serif = true, weight = 600) { const out = []; let cur = ''; for (const w of s.split(' ')) { const nx = cur ? cur + ' ' + w : w; if (cur && measure(nx, size, serif, weight) > maxW) { out.push(cur); cur = w; } else cur = nx; } if (cur) out.push(cur); return out; }


// ---------------------------------------------------------------- your phone (H.02-H.12, 4.10, 6.22-6.26)
// phone(ctx, t, o, screen): o { x, y (centre), h (device height), rot, hand (false = no hand), glow }. screen(ctx, w, h, t) draws the UI in
// screen coordinates (0..w, 0..h; w = 400 at h = 820 design units, already clipped). Returns { x, y, w, h, k } of the screen rect (unrotated).
export const PHONE = { w: 400, h: 820 };
export function phone(ctx, t, o, screen) {
  const h = o.h ?? 760, k = h / 860, x = o.x ?? W / 2, y = o.y ?? 450, rot = (o.rot ?? -.035) + drift(t, .006, 3), dw = 440 * k, dh = 860 * k;
  ctx.save(); ctx.translate(x + drift(t, 3, 1), y + drift(t, 4, 6)); ctx.rotate(rot);
  if (o.glow !== 0) halo(ctx, 0, 0, dh * .95, .34 * (o.glow ?? 1), P.blue0, '#9db8ff');
  if (o.hand !== false) {   // fingers behind the left edge, sleeve below
    ctx.fillStyle = '#0c1436'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(-dw / 2 - 2 * k, dh * (-.02 + i * .095), 30 * k, 36 * k, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = lin(ctx, -dw * .2, dh * .42, dw * .6, dh * .75, [[0, E.COAT.shade], [1, E.COAT.deep]]); ctx.beginPath(); ctx.moveTo(dw * .05, dh * .47); ctx.lineTo(dw * .78, dh * .4); ctx.lineTo(dw * 1.2, dh * .95); ctx.lineTo(dw * .32, dh * .95); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0c1436'; ctx.beginPath(); ctx.ellipse(dw * .25, dh * .44, dw * .5, dh * .09, -.12, 0, 7); ctx.fill();
  }
  ctx.fillStyle = lin(ctx, -dw / 2, -dh / 2, dw / 2, dh / 2, [[0, '#2a3566'], [.5, '#131b40'], [1, '#0a1030']]); ctx.beginPath(); ctx.roundRect(-dw / 2, -dh / 2, dw, dh, 46 * k); ctx.fill();
  ctx.strokeStyle = rgba('#7f93d6', .55); ctx.lineWidth = 2 * k; ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.roundRect(-200 * k, -410 * k, 400 * k, 820 * k, 30 * k); ctx.clip(); ctx.translate(-200 * k, -410 * k); ctx.scale(k, k);
  ctx.fillStyle = '#0d1538'; ctx.fillRect(0, 0, 400, 820); screen(ctx, 400, 820, t);
  ctx.fillStyle = lin(ctx, 0, 0, 400, 820, [[0, 'rgba(190,210,255,.07)'], [.4, 'rgba(190,210,255,0)']]); ctx.fillRect(0, 0, 400, 820);
  ctx.restore();
  if (o.hand !== false) {   // thumb over the right edge
    ctx.fillStyle = '#0c1436'; ctx.save(); ctx.translate(dw * .5, dh * .2); ctx.rotate(-.5 + (o.thumb ?? 0)); ctx.beginPath(); ctx.ellipse(-20 * k, 0, 120 * k, 44 * k, 0, 0, 7); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(dw * .6, dh * .36, 110 * k, 130 * k, .3, 0, 7); ctx.fill();
  }
  ctx.restore();
  return { x: x - 200 * k, y: y - 410 * k, w: 400 * k, h: 820 * k, k, rot };
}
// UI pieces inside a phone screen (screen coordinates)
export function uiBar(ctx, x, y, w, h, col, a = 1, r = 6) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.restore(); }
export function uiCheck(ctx, x, y, s, col, u = 1) { if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const e = expoOut(u); ctx.beginPath(); ctx.moveTo(x - s * .4, y); ctx.lineTo(x - s * .4 + s * .3 * Math.min(1, e * 2), y + s * .3 * Math.min(1, e * 2)); if (e > .5) ctx.lineTo(x - s * .1 + s * .6 * (e - .5) * 2, y + s * .3 - s * .7 * (e - .5) * 2); ctx.stroke(); ctx.restore(); }

// ---------------------------------------------------------------- documents, posts, stamps (evidence plates: rebuilt, exact wording, no screenshots)
// doc(ctx, t, o): a paper document. o { x, y (top left), w, h, u (0..1 arrives: rises + settles), rot, head (small caps line), title (serif),
//   date, lines: [string | null (= grey filler bar)], size (body text px), marks: [{ line, from, to (fractions of that line's width), u }],
//   a }. Returns { lines: [{x, y, w}] } (design coords, for marks and carriers).
export function doc(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return { lines: [] };
  const e = expoOut(u), x = o.x, y = o.y + (1 - e) * 90, w = o.w, h = o.h, size = o.size ?? 26, pad = o.pad ?? 44, res = { lines: [] };
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + w / 2, y + h / 2); ctx.rotate((o.rot ?? 0) + (1 - e) * .05 + drift(t, .002, o.seed || 1)); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 16, w, h, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 6); ctx.fill();
  let yy = pad + 6;
  if (o.head) { T(ctx, o.head, pad, yy + 8, { size: 17, weight: 600, col: PAPER.ink2, spacing: .14 }); yy += 30; ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(pad, yy, w - pad * 2, 2); yy += 40; }
  if (o.title) { for (const ln of wrap(o.title, o.titleSize ?? 36, w - pad * 2)) { T(ctx, ln, pad, yy + 8, { size: o.titleSize ?? 36, serif: true, col: PAPER.ink }); yy += (o.titleSize ?? 36) * 1.15; } yy += 8; }
  if (o.date) { T(ctx, o.date, pad, yy + 4, { size: 16, weight: 600, col: PAPER.ink2, spacing: .12 }); yy += 36; }
  const r = prng(o.seed || 5);
  (o.lines || []).forEach((ln, i) => {
    const lw = ln ? measure(ln, size, true) : (w - pad * 2) * (.72 + r() * .28);
    const m = (o.marks || []).filter((k) => k.line === i);
    for (const k of m) if (k.u > 0) { ctx.fillStyle = rgba(PAPER.mark, .78); const x0 = pad + lw * (k.from ?? 0) - 6, x1 = pad + lw * (k.to ?? 1) + 6; ctx.fillRect(x0, yy - size * .82, (x1 - x0) * sineIO(k.u), size * 1.12); }
    if (ln) T(ctx, ln, pad, yy, { size, serif: true, col: PAPER.ink }); else { ctx.fillStyle = rgba(PAPER.ink2, .28); ctx.fillRect(pad, yy - size * .5, lw, size * .34); }
    res.lines.push({ x: x + pad, y: y + yy, w: lw }); yy += size * 1.42;
  });
  ctx.restore(); res.x = x; res.y = y; res.w = w; res.h = h;
  return res;
}
// postCard(): a rebuilt social post. o { x, y, w, u, rot, name, sub, text (wrapped), a, hot (0..1 gold edge) }. Returns its height.
export function postCard(ctx, t, o) {
  const u = clamp(o.u ?? 1); if (u <= 0) return 0; const w = o.w ?? 420, size = o.size ?? 24, lines = o.text ? wrap(o.text, size, w - 48, false, 500) : [], h = 86 + Math.max(lines.length, o.bars || 0) * size * 1.4 + 22;
  ctx.save(); ctx.globalAlpha *= clamp(u * 2.5) * (o.a ?? 1); ctx.translate(o.x + w / 2, o.y + h / 2); ctx.rotate(o.rot ?? 0); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = lin(ctx, 0, 0, w, h, [[0, '#1d2a62'], [1, '#111a45']]); ctx.beginPath(); ctx.roundRect(0, 0, w, h, 14); ctx.fill();
  ctx.strokeStyle = o.hot ? rgba(P.halo0, .4 + .5 * o.hot) : rgba('#7f93d6', .4); ctx.lineWidth = 1.5 + (o.hot || 0) * 1.5; ctx.stroke();
  ctx.fillStyle = rgba('#7f93d6', .7); ctx.beginPath(); ctx.arc(40, 42, 20, 0, 7); ctx.fill();
  if (o.name) { T(ctx, o.name, 72, 40, { size: 20, weight: 600, col: P.cream }); if (o.sub) T(ctx, o.sub, 72, 62, { size: 14, weight: 500, col: INK.sub, spacing: .08 }); } else { uiBar(ctx, 72, 26, 120, 12, rgba('#a9b2d8', .6)); uiBar(ctx, 72, 46, 80, 9, rgba('#a9b2d8', .3)); }
  lines.forEach((ln, i) => T(ctx, ln, 24, 104 + i * size * 1.4, { size, weight: 500, col: P.cream }));
  for (let i = lines.length; i < (o.bars || 0); i++) uiBar(ctx, 24, 92 + i * size * 1.4, (w - 48) * (i % 2 ? .6 : .9), 12, rgba('#a9b2d8', .35));
  ctx.restore(); return h;
}
// stamp(): a rubber stamp that lands (u 0..1) and can drop off (off 0..1). o { col, size, rot }
export function stamp(ctx, s, x, y, u, o = {}) {
  if (u <= 0 || (o.off ?? 0) >= .98) return; const size = o.size ?? 54, col = o.col || PAPER.mark, off = clamp(o.off ?? 0), k = 1 + (1 - expoOut(clamp(u * 1.6))) * 1.4, w = capsW(s, size, .18) + size * .9;
  ctx.save(); ctx.globalAlpha *= clamp(u * 4) * (1 - off); ctx.translate(x, y + expoIn(off) * 260); ctx.rotate((o.rot ?? -.1) + off * .5); ctx.scale(k, k);
  ctx.strokeStyle = col; ctx.lineWidth = size * .09; ctx.shadowColor = rgba(col, (.6) * ctx.globalAlpha); ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .78, w, size * 1.36, size * .16); ctx.stroke(); ctx.shadowBlur = 0;
  T(ctx, s, 0, size * .28, { size, weight: 600, col, align: 'center', spacing: .18 }); ctx.restore();
}
// nameCard(): NAME (serif) + ROLE · DATE (caps) with a gold rule on the left; u rises. For every person named in the script.
export function nameCard(ctx, name, role, x, y, u, o = {}) {
  if (u <= 0) return; const k = rise(u), size = o.size ?? 64;
  ctx.fillStyle = rgba(P.halo0, k); ctx.fillRect(x - 26, y - size * .82 + (1 - k) * 20, 5, size * 1.5 * k);
  big(ctx, name, x, y, size, u, { glow: true }); caps(ctx, role, x + 2, y + size * .58, span(u, .25, 1), { size: o.sub ?? 22 });
}
// quoteCard(): a quote in the ORIGINAL wording, words appear as spoken. o { x, y, w, size, words: [[word, time, warm]] or text + u, who, src }
export function quoteCard(ctx, t, o) {
  const size = o.size ?? 60, x = o.x, w = o.w ?? 1100, u = clamp(o.u ?? 1); if (u <= 0) return;
  ctx.save(); ctx.globalAlpha *= u; T(ctx, '“', x - size * .55, o.y + size * .35, { size: size * 1.9, serif: true, col: P.halo0, a: .85 });
  const toks = o.words || o.text.split(' ').map((wd) => [wd, -1, 0]); let xx = x, yy = o.y;
  for (const [wd, tw, warm] of toks) { const ww = measure(wd + ' ', size, true); if (xx + ww - x > w && xx > x) { xx = x; yy += size * 1.2; } const k = tw < 0 ? 1 : span(t, tw - .08, tw + .28); if (k > 0) maskLine(ctx, [[wd, warm || 0]], xx, yy, size, rise(k), { glow: true }); xx += ww; }
  if (o.who) caps(ctx, o.who, x, yy + size * .85, 1, { size: 21 }); if (o.src) caps(ctx, o.src, x, yy + size * .85 + 32, 1, { size: 16, col: INK.faint });
  ctx.restore();
}
// source(): the small source line, bottom left above the subtitle band
export function source(ctx, s, u, o = {}) { caps(ctx, s, o.x ?? 110, o.y ?? 838, u, { size: 16, col: INK.faint, spacing: .14 }); }

// ---------------------------------------------------------------- the machine (ANY AI in this film: Claude, agents): a cyan disc with rings
export function machine(ctx, x, y, r, t, o = {}) {
  const a = o.a ?? 1, think = o.think ?? 0; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r * 3.2, [[0, rgba(CYAN.body, .35)], [1, rgba(CYAN.deep, 0)]]); ctx.beginPath(); ctx.arc(x, y, r * 3.2, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rad(ctx, x - r * .2, y - r * .25, r * 1.2, [[0, CYAN.core], [.55, CYAN.body], [1, CYAN.deep]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  if (r > 5) for (let i = 0; i < 3; i++) { const ph = ((t * (.25 + .5 * think) + i / 3) % 1), rr = r * (2.3 - 1.25 * ph); ctx.strokeStyle = rgba(CYAN.body, .5 * Math.sin(Math.PI * ph)); ctx.lineWidth = Math.max(1, r * .05); ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.stroke(); }
  if (o.pupil !== false) { ctx.fillStyle = rgba(P.night0, .85); ctx.beginPath(); ctx.arc(x, y, r * .34 * (1 + .06 * Math.sin(t * 2.3)), 0, 7); ctx.fill(); }
  else { ctx.strokeStyle = rgba(CYAN.deep, .55); ctx.lineWidth = Math.max(1, r * .06); ctx.beginPath(); ctx.arc(x, y, r * .62, 0, 7); ctx.stroke(); }   // film 95: a calm disc, no pupil (never an eye)
  ctx.restore();
}

// ---------------------------------------------------------------- small graphic parts shared by all chunks
// dial(): a plain running hand on a ring (the clock of the hook: "for today"; the two clocks of c08). ang in turns.
export function dial(ctx, x, y, r, ang, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const col = o.col || P.halo0;
  ctx.strokeStyle = rgba(col, .7); ctx.lineWidth = Math.max(1.5, r * .05); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  for (let i = 0; i < 12; i++) { const q = i / 12 * Math.PI * 2; ctx.strokeStyle = rgba(col, i % 3 ? .3 : .7); ctx.beginPath(); ctx.moveTo(x + Math.sin(q) * r * .86, y - Math.cos(q) * r * .86); ctx.lineTo(x + Math.sin(q) * r * .96, y - Math.cos(q) * r * .96); ctx.stroke(); }
  const q = ang * Math.PI * 2; ctx.strokeStyle = o.hand || P.core1; ctx.lineWidth = Math.max(2, r * .07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(q) * r * .74, y - Math.cos(q) * r * .74); ctx.stroke();
  ctx.fillStyle = o.hand || P.core1; ctx.beginPath(); ctx.arc(x, y, r * .08, 0, 7); ctx.fill();
  if (o.label) T(ctx, o.label, x, y + r + 34, { size: o.size ?? 20, weight: 600, col: INK.sub, align: 'center', spacing: .16 });
  ctx.restore();
}
export function mark(ctx, x, y, w, size, u, col = PAPER.mark) { if (u <= 0) return; ctx.fillStyle = rgba(col, .3); ctx.fillRect(x - 8, y - size * .82, (w + 16) * sineIO(u), size * 1.1); }
// lightCone(): a lamp cone from above onto (x, y) with radius r
export function lightCone(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, -100, 0, y, [[0, rgba(P.halo0, .16 * a)], [1, rgba(P.halo0, .03 * a)]]); ctx.beginPath(); ctx.moveTo(x - r * .12, -100); ctx.lineTo(x + r * .12, -100); ctx.lineTo(x + r, y); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.translate(x, y); ctx.scale(1, .22); ctx.fillStyle = rad(ctx, 0, 0, r * 1.15, [[0, rgba(P.halo0, .4 * a)], [1, rgba(P.halo0, 0)]]); ctx.beginPath(); ctx.arc(0, 0, r * 1.15, 0, 7); ctx.fill(); ctx.restore(); }

// ---------------------------------------------------------------- carriers (film.mjs calls them for shot.out; both shots are drawn live)
// All take drawA / drawB = (ctx) => draws the full 1920×1080 shot; they wrap them in ctx.transform, so shots must never setTransform.
const inFrame = (ctx, m, fn) => { ctx.save(); ctx.transform(m.k, 0, 0, m.k, m.e, m.f); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fn(ctx); ctx.restore(); };
// o.ease (portal / pull): easing of the move, default quartIO; sineIO halves the peak speed (a long push without a lurch, Film 81).
// portal: the camera pushes INTO the rect win = [x, y, w, h] of A (a screen, a document line, a plate); B lives inside it.
export function portal(ctx, u, win, drawA, drawB, o = {}) {
  const e = (o.ease || quartIO)(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, zEnd = Math.max(W / win[2], H / win[3]) * 1.02, z = Math.pow(zEnd, e);
  const ox = lerp(cx, W / 2, e), oy = lerp(cy, H / 2, e), mA = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mA.k, 0, 0, mA.k, mA.e, mA.f); drawA(ctx); ctx.restore();
  const kB = lerp(Math.max(win[2] / W, win[3] / H) * z, 1, smooth(span(e, .6, 1)));
  ctx.save(); ctx.beginPath(); ctx.roundRect(mA.e + win[0] * z, mA.f + win[1] * z, win[2] * z, win[3] * z, (o.radius ?? 0) * z * (1 - e)); ctx.clip(); ctx.globalAlpha *= smooth(span(u, o.fadeFrom ?? 0, o.fadeTo ?? .35));
  inFrame(ctx, { k: kB, e: ox - W / 2 * kB, f: oy - H / 2 * kB }, drawB); ctx.restore();
}
// pull: the reverse. The camera pulls BACK: all of A shrinks into the rect win of B (A was "inside" that object of B).
export function pull(ctx, u, win, drawA, drawB, o = {}) {
  const e = (o.ease || quartIO)(clamp(u)), cx = win[0] + win[2] / 2, cy = win[1] + win[3] / 2, z0 = Math.max(W / win[2], H / win[3]), z = Math.pow(z0, 1 - e);
  const ox = lerp(W / 2, cx, e), oy = lerp(H / 2, cy, e), mB = { k: z, e: ox - cx * z, f: oy - cy * z };
  ctx.save(); ctx.transform(mB.k, 0, 0, mB.k, mB.e, mB.f); drawB(ctx); ctx.restore();
  const kA = Math.min(win[2] / W, win[3] / H) * z;   // contain: kA = 1 at u = 0 for any window shape (Film 81 fix; max() jumped to 3× on tall windows)
  ctx.save(); ctx.globalAlpha *= 1 - smooth(span(u, o.fadeFrom ?? .55, o.fadeTo ?? .95)); ctx.beginPath(); ctx.roundRect(ox - W / 2 * kA, oy - H / 2 * kA, W * kA, H * kA, (o.radius ?? 0) * e); ctx.clip();
  inFrame(ctx, { k: kA, e: ox - W / 2 * kA, f: oy - H / 2 * kA }, drawA); ctx.restore();
}
// iris: B opens inside a growing circle that starts as a ROUND object of A at (cx, cy, r0) (a keyhole, a dial, the machine disc, the globe)
// o.flare (Film 105): the iris opens out of a LIGHT (the crack, a lantern): the hole grows from 0 as a disc of that light, which then clears
// to show B (no dark dot popping onto the light and sitting there while quartIO starts slowly). Default on (cream→gold); [core, edge]
// for another light; flare: false = the old iris (B appears inside a round object of the same size: a ring, a node).
export function iris(ctx, u, [cx, cy, r0], drawA, drawB, o = {}) {
  const fl = o.flare ?? true, e = quartIO(clamp(u)), R = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.02, r = Math.exp(lerp(Math.log(Math.max(4, r0)), Math.log(R), e)) * (fl ? smooth(span(u, 0, .2)) : 1);
  const zA = 1 + e * (o.pushA ?? .6); ctx.save(); ctx.transform(zA, 0, 0, zA, cx - cx * zA, cy - cy * zA); drawA(ctx); ctx.restore();
  const k = Math.exp(lerp(Math.log(clamp(r0 * 2.2 / H, .05, 1)), 0, e)), bx = lerp(cx, W / 2, e), by = lerp(cy, H / 2, e);
  const [c0, c1] = Array.isArray(fl) ? fl : ['#fff2c4', '#f2b632'];
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); ctx.fillStyle = P.night0; ctx.fillRect(0, 0, W, H); inFrame(ctx, { k, e: bx - W / 2 * k, f: by - H / 2 * k }, drawB);
  if (fl) { const la = 1 - smooth(span(u, .1, .42)); if (la > .002 && r > .5) { const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, rgba(c0, la)); g.addColorStop(1, rgba(c1, .85 * la)); ctx.fillStyle = g; ctx.fillRect(cx - r - 2, cy - r - 2, 2 * r + 4, 2 * r + 4); } }
  ctx.restore();
  if (o.rim !== false && e < .98 && r > .5) { ctx.save(); ctx.strokeStyle = rgba(o.rim || '#fff2c4', .9 * (1 - e)); ctx.lineWidth = 4; ctx.shadowColor = rgba('#f2b632', (.9) * ctx.globalAlpha); ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
  if (fl) {   // a soft halo of the same light round the disc while it is small
    const fa = smooth(span(u, 0, .1)) * (1 - smooth(span(u, .15, .5))), rr = r * 1.4 + 80;
    if (fa > .002) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(cx, cy, r * .8, cx, cy, rr); g.addColorStop(0, rgba(c1, .5 * fa)); g.addColorStop(1, rgba(c1, 0)); ctx.fillStyle = g; ctx.fillRect(cx - rr, cy - rr, rr * 2, rr * 2); ctx.restore(); }
  }
}
// slide: a plate / paper of A (drawn by o.plate(ctx, u)) sweeps across the frame and wipes B in behind its trailing edge (dir -1 = right→left)
export function slide(ctx, u, drawA, drawB, o = {}) {
  const dir = o.dir ?? -1, e = quartIO(clamp(u)), x = dir < 0 ? lerp(W + 40, -40, e) : lerp(-40, W + 40, e);
  drawA(ctx); ctx.save(); ctx.beginPath(); if (dir < 0) ctx.rect(x, 0, W - x, H); else ctx.rect(0, 0, x, H); ctx.clip(); drawB(ctx); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, x - 60, 0, x + 60, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .35 * Math.sin(Math.PI * u))], [1, rgba(P.halo0, 0)]]); ctx.fillRect(x - 60, 0, 120, H); ctx.restore();
}
