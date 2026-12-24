// Film 111 · P2 package helpers (chapters 3 + 4, rows 3.01–4.45 + clip C2). Only the three P2 scene files import this.
// Built on lib/f111_kit.mjs (shared kit, unchanged) + the generic f10/base layers. RULES (REGELN §13.15): pure function of t, seeded
// randomness only, never setTransform, globalAlpha only multiplied, nothing switched fully on by `if (x > 0)` (everything rises, grows,
// draws on or slides), no canvas/pattern per frame, design space 1920x1080, text baselines <= 820 (subtitle band free).
import { Path2D } from '@napi-rs/canvas';
import * as K from './f111_kit.mjs';
import * as E from './f10_editorial.mjs';
export * from './f111_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, rad, lin, prng, drift, capsW, measure, CYAN, PAPER, INK, GOLD, STEEL } = K;

// @napi-rs/canvas draws shadows WITHOUT the current globalAlpha: every shadow colour here is scaled by it (else a faded text/line
// leaves its glow behind). shc(ctx, col, k) → col with alpha × k × globalAlpha.
export function shc(ctx, col, k = 1) {
  const a = ctx.globalAlpha * k; if (col[0] === '#') return rgba(col, a);
  const m = col.match(/rgba?\(([^)]+)\)/); if (!m) return col; const q = m[1].split(',').map((v) => parseFloat(v)); return `rgba(${q[0]},${q[1]},${q[2]},${(q[3] ?? 1) * a})`;
}
export function gtext(ctx, s, x, y, o = {}) {   // = editorial glowText, with the glow scaled by the alpha
  const size = o.size ?? 30, font = o.serif ? `${size}px "Instrument Serif", Inter` : `${o.weight ?? 600} ${size}px Inter`;
  ctx.save(); ctx.font = font; ctx.textAlign = o.align ?? 'left'; ctx.textBaseline = o.base ?? 'alphabetic'; ctx.globalAlpha *= o.a ?? 1;
  if (o.spacing) ctx.letterSpacing = `${o.spacing}em`;
  if (o.glow !== false && o.glow !== 0) { ctx.shadowColor = shc(ctx, P.halo0, .8); ctx.shadowBlur = size * .45; }
  ctx.fillStyle = o.col ?? P.cream; ctx.fillText(s, x, y); ctx.shadowBlur = 0; ctx.fillText(s, x, y); ctx.restore();
}
export function T(ctx, s, x, y, o = {}) { if ((o.a ?? 1) <= 0) return; gtext(ctx, s, x, y, { glow: false, ...o }); }
const glowText = gtext;
export function strike(ctx, x0, y, x1, u, o = {}) {   // = kit strike, glow scaled by the alpha
  if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.strokeStyle = o.col ?? GOLD.mark; ctx.lineWidth = o.w ?? 5; ctx.lineCap = 'round';
  ctx.shadowColor = shc(ctx, GOLD.mark, .6); ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, e), y + (o.tilt ?? -6) * e); ctx.stroke(); ctx.restore();
}


// ---------------------------------------------------------------- timing helpers (t = film time; a = start, d = duration)
export const eo = (t, a, d = .45) => expoOut(span(t, a, a + d));      // landing (expo out)
export const qo = (t, a, d = .9) => quartIO(span(t, a, a + d));       // move (quart in-out)
export const so = (t, a, d = .9) => sineIO(span(t, a, a + d));        // glide (sine)
export const ei = (t, a, d = .4) => expoIn(span(t, a, a + d));        // exit (expo in)
export const sp = (t, a, d) => span(t, a, a + d);
export const co = (t, a, d = .9) => 1 - (1 - span(t, a, a + d)) ** 3;   // cubic out (deal, slide, land)
export const env = (t, a, b, din = .45, dout = .35) => sineIO(span(t, a, a + din)) * (1 - sineIO(span(t, b - dout, b)));
export const back = K.back;
// damped pendulum swing (tags, bulbs): angle at t for a release at t0
export const swing = (t, t0, amp = .3, f = 2.2, damp = 1.6) => t < t0 ? 0 : amp * Math.exp(-(t - t0) * damp) * Math.sin((t - t0) * f * 2 * Math.PI) + Math.sin(t * 1.1) * .012;
// camera: world point (cx, cy) at the screen point (ox, oy), zoom z
export function cam(ctx, cx, cy, z, fn, ox = W / 2, oy = H / 2) { ctx.save(); ctx.translate(ox, oy); ctx.scale(z, z); ctx.translate(-cx, -cy); fn(); ctx.restore(); }
export const lerp2 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
// keys(): a value through keyframes [[t, v], …] on a monotone cubic (PCHIP): smooth velocity through the inner keys, no overshoot
// (a hold stays a hold, a move never swings the wrong way first), eased start and end. For cameras and long carrier paths.
export function keys(t, ks) {
  const n = ks.length; if (t <= ks[0][0]) return ks[0][1]; if (t >= ks[n - 1][0]) return ks[n - 1][1];
  let i = 0; while (t > ks[i + 1][0]) i++;
  const slope = (k) => (ks[k + 1][1] - ks[k][1]) / (ks[k + 1][0] - ks[k][0]);
  const tan = (k) => { if (k <= 0 || k >= n - 1) return 0; const d0 = slope(k - 1), d1 = slope(k); if (d0 * d1 <= 0) return 0;
    const h0 = ks[k][0] - ks[k - 1][0], h1 = ks[k + 1][0] - ks[k][0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / d0 + w2 / d1); };
  const [t1, p1] = ks[i], [t2, p2] = ks[i + 1], d = t2 - t1, u = (t - t1) / d, u2 = u * u, u3 = u2 * u, m1 = tan(i) * d, m2 = tan(i + 1) * d;
  return (2 * u3 - 3 * u2 + 1) * p1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2 + (u3 - u2) * m2;
}
// zoom through keyframes in log space (equal ratios feel like equal speed)
export const zkeys = (t, ks) => Math.exp(keys(t, ks.map(([a, z]) => [a, Math.log(z)])));
// damped spring toward a target (weight settling): 0 before t0, then target with a decaying wobble
export const spring = (t, t0, target, f = 1.6, damp = 5) => t < t0 ? 0 : target * (1 - Math.exp(-(t - t0) * damp) * Math.cos((t - t0) * f * 2 * Math.PI));

// ---------------------------------------------------------------- ground: the film's continuous night (fixed seed: stars never jump)
export function ground(ctx, t, o = {}) { K.night(ctx, t, { glow: o.glow ?? [960, 470, 1000, .45], warm: o.warm ?? 0, snow: o.snow ?? .8, stars: o.stars ?? 60, seed: 11 }); }

// ---------------------------------------------------------------- kinetic type with an invisible baseline (rises in, sinks out)
function mtext(ctx, s, x, y, size, ui, uo, o) {
  if (ui <= 0 || uo >= 1 || !s) return;
  const serif = !!o.serif, spc = serif ? 0 : (o.spacing ?? .16), w = serif ? measure(s, size, true) : capsW(s, size, spc);
  const x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x, k = expoOut(ui), ko = uo * uo;
  const dy = (1 - k) * size * 1.15 + ko * size * 1.15;
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * Math.min(1, ui * 3) * (1 - ko * .5);
  ctx.beginPath(); ctx.rect(x0 - size * 1.2, y - size * 1.22, w + size * 2.4, size * 1.22 + size * .36); ctx.clip();
  glowText(ctx, s, x, y + dy, { size, serif, weight: o.weight ?? (serif ? undefined : 600), col: o.col ?? P.cream, align: o.align, spacing: spc || undefined, glow: o.glow ?? serif });
  ctx.restore();
}
// CAPS label (Inter 600): in at tin, out at tout. o { size, col, align, gold, a, din, dout, spacing }
export function cap(ctx, t, s, x, y, tin, tout = Infinity, o = {}) {
  mtext(ctx, s, x, y, o.size ?? 26, span(t, tin, tin + (o.din ?? .45)), tout === Infinity ? 0 : span(t, tout - (o.dout ?? .35), tout), { ...o, serif: false, col: o.gold ? GOLD.lit : o.col ?? P.cream });
}
// serif words (Instrument Serif): names, numbers, the one big word
export function ser(ctx, t, s, x, y, size, tin, tout = Infinity, o = {}) {
  mtext(ctx, s, x, y, size, span(t, tin, tin + (o.din ?? .5)), tout === Infinity ? 0 : span(t, tout - (o.dout ?? .35), tout), { ...o, serif: true, col: o.gold ? GOLD.lit : o.col ?? P.cream });
}
// a line of words, each rising on its spoken time: words = [[text, time, col?]]; o.serif, o.size, o.align ('left'|'center')
export function spoken(ctx, t, words, x, y, tout = Infinity, o = {}) {
  const size = o.size ?? 26, serif = !!o.serif, spc = serif ? 0 : (o.spacing ?? .16), gap = serif ? measure(' ', size, true) : size * .55;
  const ws = words.map(([s]) => (serif ? measure(s, size, true) : capsW(s, size, spc)));
  const total = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1); let xx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
  words.forEach(([s, tw, col], i) => { (serif ? ser : cap)(ctx, t, s, ...(serif ? [xx, y, size, tw - .06, tout] : [xx, y, tw - .06, tout]), { ...o, align: 'left', size, col: col ?? o.col }); xx += ws[i] + gap; });
  return total;
}
// the gold question mark (grows on u, breathes)
export function qmark(ctx, t, x, y, size, u, o = {}) {
  if (u <= 0) return; const k = back(clamp(u)), br = 1 + .04 * Math.sin(t * 2.4);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.scale(k * br, k * br);
  E.halo(ctx, 0, -size * .35, size * 1.2, .22, GOLD.base, GOLD.lit);
  glowText(ctx, '?', 0, 0, { size, serif: true, col: GOLD.lit, align: 'center' }); ctx.restore();
}
// a number rolling from → to on u (counter); fmt(v) formats
export function roll(ctx, x, y, size, u, fmt, o = {}) { glowText(ctx, fmt(lerp(o.from ?? 0, o.to ?? 1, expoOut(clamp(u)))), x, y, { size, serif: true, col: o.col ?? P.cream, align: o.align ?? 'left', a: (o.a ?? 1) * clamp(u * 4) }); }

// ---------------------------------------------------------------- marks
export function tick(ctx, x, y, s, u, col = GOLD.mark, w) {
  if (u <= 0) return; const e = expoOut(clamp(u)); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w ?? s * .16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * .42, y); const k1 = Math.min(1, e * 2.2); ctx.lineTo(x - s * .42 + s * .3 * k1, y + s * .3 * k1);
  if (e > .45) { const k2 = (e - .45) / .55; ctx.lineTo(x - s * .12 + s * .55 * k2, y + s * .3 - s * .7 * k2); } ctx.stroke(); ctx.restore();
}
export function cross(ctx, x, y, s, u, col = STEEL.lit, w) {
  if (u <= 0) return; const e = expoOut(clamp(u)), a = Math.min(1, e * 2), b = clamp(e * 2 - 1), r = s * .36;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w ?? s * .14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore();
}
// arrow drawing on from (x0,y0) to (x1,y1); o { col, w, head, dash, glow }
export function arrow(ctx, x0, y0, x1, y1, u, o = {}) {
  if (u <= 0) return; const e = clamp(u), x = lerp(x0, x1, e), y = lerp(y0, y1, e), ang = Math.atan2(y1 - y0, x1 - x0), hd = (o.head ?? 14) * Math.min(1, e * 3);
  ctx.save(); ctx.strokeStyle = o.col ?? rgba(P.cream, .8); ctx.lineWidth = o.w ?? 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.glow) { ctx.shadowColor = shc(ctx, o.col ?? P.cream); ctx.shadowBlur = o.glow; }
  if (o.dash) ctx.setLineDash(o.dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
  if (o.head !== 0) { ctx.beginPath(); ctx.moveTo(x - Math.cos(ang - .5) * hd, y - Math.sin(ang - .5) * hd); ctx.lineTo(x, y); ctx.lineTo(x - Math.cos(ang + .5) * hd, y - Math.sin(ang + .5) * hd); ctx.stroke(); }
  ctx.restore();
}
// polyline drawing on (u), optional dash
export function pline(ctx, pts, u, o = {}) {
  if (u <= 0 || pts.length < 2) return; const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const stop = L[L.length - 1] * clamp(u); ctx.save(); ctx.strokeStyle = o.col ?? rgba(P.cream, .8); ctx.lineWidth = o.w ?? 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (o.glow) { ctx.shadowColor = shc(ctx, o.gcol ?? o.col ?? P.cream); ctx.shadowBlur = o.glow; } if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let head = pts[0];
  for (let i = 1; i < pts.length; i++) { if (L[i - 1] >= stop) break; let q = pts[i]; if (L[i] > stop) { const f = (stop - L[i - 1]) / (L[i] - L[i - 1]); q = [lerp(pts[i - 1][0], q[0], f), lerp(pts[i - 1][1], q[1], f)]; } ctx.lineTo(q[0], q[1]); head = q; }
  ctx.stroke(); ctx.restore(); return head;
}
// soft additive glow disc
export function glow(ctx, x, y, r, a, col = GOLD.lit) { if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, x, y, r, [[0, rgba(col, a)], [.4, rgba(col, a * .35)], [1, rgba(col, 0)]]); ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }

// ---------------------------------------------------------------- paper and cards
// card(): centred at (x, y). o { w, h, rot, scale, a, style 'paper'|'dark'|'dashed'|'light', thick (sheet layers, float), glow (warm
// halo 0..1), cglow (cyan halo), face(ctx, w, h) (origin top left, clipped), r (corner), lift (shadow) }
export function card(ctx, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); if (o.scale != null && o.scale !== 1) ctx.scale(o.scale, o.scale);
  const r = o.r ?? Math.min(w, h) * .045, x0 = -w / 2, y0 = -h / 2, st = o.style ?? 'paper';
  if ((o.glow ?? 0) > 0) { glow(ctx, 0, 0, Math.max(w, h) * 1.5, .42 * o.glow, GOLD.base); glow(ctx, 0, 0, Math.max(w, h) * .8, .3 * o.glow, GOLD.lit); }
  if ((o.cglow ?? 0) > 0) glow(ctx, 0, 0, Math.max(w, h) * 1.25, .3 * o.cglow, CYAN.body);
  if (st === 'dashed') {
    ctx.setLineDash([12, 9]); ctx.lineDashOffset = -(o.t ?? 0) * 6; ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.stroke(); ctx.setLineDash([]);
    if (o.face) { ctx.save(); ctx.translate(x0, y0); o.face(ctx, w, h); ctx.restore(); } ctx.restore(); return;
  }
  if (st === 'light') {
    ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .16); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill();
    ctx.strokeStyle = rgba(CYAN.core, .7); ctx.lineWidth = 2; ctx.stroke(); ctx.globalCompositeOperation = 'source-over';
    if (o.face) { ctx.save(); ctx.translate(x0, y0); o.face(ctx, w, h); ctx.restore(); } ctx.restore(); return;
  }
  const dark = st === 'dark', step = 3.2, n = Math.max(0, o.thick ?? 0), D = n * step;
  ctx.fillStyle = rgba(P.night0, .5 * (o.lift ?? 1)); ctx.beginPath(); ctx.roundRect(x0 + 8 + D, y0 + 12 + D, w, h, r); ctx.fill();
  for (let d = D; d > .01; d -= step) { ctx.fillStyle = dark ? mixHex('#141c45', P.night0, d / 40) : mixHex(PAPER.edge, '#8f8568', clamp(d / 40)); ctx.beginPath(); ctx.roundRect(x0 + d, y0 + d, w, h, r); ctx.fill();
    ctx.fillStyle = dark ? rgba('#3a4a8a', .5) : rgba(PAPER.lit, .7); ctx.fillRect(x0 + d + r, y0 + d + h - 1.2, w - 2 * r, 1.2); }
  ctx.fillStyle = dark ? lin(ctx, x0, y0, w / 2, h / 2, [[0, '#1d2756'], [.7, '#121a44'], [1, '#0d1338']]) : lin(ctx, x0, y0, w / 2, h / 2, [[0, PAPER.lit], [.6, PAPER.body], [1, mixHex(PAPER.body, PAPER.edge, .6)]]);
  ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill();
  ctx.strokeStyle = dark ? rgba('#5a6aa8', .45) : rgba(PAPER.lit, .8); ctx.lineWidth = 1.5; ctx.stroke();
  if (o.face) { ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.clip(); ctx.translate(x0, y0); o.face(ctx, w, h); ctx.restore(); }
  ctx.restore();
}
// month page face (forecast cards of chapter 2): MON (serif ink), optional day, a rule, faint day lines, an ink icon
export const monthFace = (mon, day, icon, o = {}) => (ctx, w, h) => {
  const ink = o.ink ?? PAPER.ink;
  T(ctx, mon, w * .11, h * .25, { size: h * .2, serif: true, col: ink });
  if (day) T(ctx, day, w * .89, h * .25, { size: h * .2, serif: true, col: mixHex(GOLD.shade, ink, .3), align: 'right' });
  ctx.fillStyle = rgba(ink, .55); ctx.fillRect(w * .1, h * .33, w * .8, 2);
  ctx.fillStyle = rgba(PAPER.ink2, .16); for (let i = 1; i <= 3; i++) ctx.fillRect(w * .1, h * (.33 + i * .17), w * .8, 1.2);
  if (icon) ic(ctx, icon, w / 2, h * .66, h * .34, { ink, t: o.t });
};
// paper tag hanging from a string (pivot at its top); text in ink
export function hangTag(ctx, x, y, len, ang, text, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const size = o.size ?? 20, tw = Math.max(90, capsW(text, size, .14) + 40), th = size * 2.1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(PAPER.edge, .85); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len); ctx.stroke();
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-tw / 2 + 6, len + 8, tw, th, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, -tw / 2, len, tw / 2, len + th, [[0, PAPER.lit], [1, PAPER.body]]); ctx.beginPath(); ctx.roundRect(-tw / 2, len, tw, th, 6); ctx.fill();
  ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.arc(0, len + 8, 4, 0, 7); ctx.fill();
  if (o.flip != null) { const k = Math.cos(Math.PI * clamp(o.flip)); ctx.scale(1, 1); ctx.save(); ctx.translate(0, len + th / 2); ctx.scale(Math.abs(k), 1); T(ctx, k >= 0 ? text : o.back ?? text, 0, size * .38, { size, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 }); ctx.restore(); }
  else T(ctx, text, 0, len + th / 2 + size * .38, { size, weight: 600, col: PAPER.ink, align: 'center', spacing: .14 });
  ctx.restore(); return { w: tw, h: th };
}
// gold pin (drops in on u with a small settle)
export function pin(ctx, x, y, u, o = {}) {
  if (u <= 0) return; const k = back(clamp(u)), yy = y - (1 - k) * 90, s = o.s ?? 1;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.fillStyle = rgba(P.night0, .45 * k); ctx.beginPath(); ctx.ellipse(x + 6 * s, y + 6 * s, 9 * s, 4 * s, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 3 * s, yy + 14 * s); ctx.stroke();
  ctx.fillStyle = rad(ctx, x - 3 * s, yy - 3 * s, 12 * s, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(x, yy, 10 * s, 0, 7); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------- icons (ink line drawings, centred at (x, y), size s)
export function ic(ctx, name, x, y, s, o = {}) {
  const ink = o.ink ?? PAPER.ink, lw = o.lw ?? Math.max(1.5, s * .055), gold = o.gold ?? GOLD.base;
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha *= o.a ?? 1;
  const R = (x0, y0, w, h, r = 0) => { ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); };
  if (name === 'pill') { ctx.rotate(-.55); R(-s * .46, -s * .17, s * .92, s * .34, s * .17); ctx.save(); ctx.clip(); ctx.fillStyle = gold; ctx.fillRect(-s * .5, -s * .2, s * .5, s * .4); ctx.restore(); R(-s * .46, -s * .17, s * .92, s * .34, s * .17); ctx.stroke(); }
  else if (name === 'wreath') {   // laurel wreath (the prize): two leafy arcs rising from the bottom, open at the top
    const r = s * .34; ctx.beginPath(); for (const sd of [-1, 1]) { ctx.moveTo(0, r); for (let k = 1; k <= 20; k++) { const q = k / 20 * 2.5; ctx.lineTo(sd * Math.sin(q) * r, Math.cos(q) * r); } } ctx.stroke();
    ctx.fillStyle = gold; for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const q = .32 + i * .4, px = sd * Math.sin(q) * r, py = Math.cos(q) * r, ang = Math.atan2(-Math.sin(q), sd * Math.cos(q));
      for (const side of [-1, 1]) { ctx.save(); ctx.translate(px, py); ctx.rotate(ang + side * .55 * sd); ctx.beginPath(); ctx.ellipse(s * .07, 0, s * .075, s * .03, 0, 0, 7); ctx.fill(); ctx.restore(); } }
  }
  else if (name === 'vial') { R(-s * .14, -s * .3, s * .28, s * .66, s * .05); ctx.stroke(); ctx.fillStyle = gold; ctx.fillRect(-s * .17, -s * .44, s * .34, s * .14); ctx.fillStyle = rgba(ink, .25); ctx.fillRect(-s * .11, s * .02, s * .22, s * .3); }
  else if (name === 'tiles') { const n = 4, m = 3, c = s * .2, g = s * .04; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { R(-s * .46 + i * (c + g), -s * .34 + j * (c + g), c, c, 2); ctx.stroke(); } }
  else if (name === 'building') { R(-s * .3, -s * .44, s * .6, s * .88, 2); ctx.stroke(); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j * 2) % 5 === 1 ? CYAN.body : ink; ctx.fillRect(-s * .2 + i * s * .15, -s * .34 + j * s * .16, s * .09, s * .09); } }
  else if (name === 'badge') { R(-s * .3, -s * .36, s * .6, s * .8, s * .06); ctx.stroke(); R(-s * .09, -s * .46, s * .18, s * .12, 3); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -s * .1, s * .1, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, s * .1, s * .16, s * .08, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(-s * .18, s * .2, s * .36, lw); ctx.fillRect(-s * .12, s * .29, s * .24, lw); }
  else if (name === 'house') { ctx.beginPath(); ctx.moveTo(-s * .42, -s * .02); ctx.lineTo(0, -s * .4); ctx.lineTo(s * .42, -s * .02); ctx.stroke(); R(-s * .32, -s * .06, s * .64, s * .48); ctx.stroke(); ctx.fillStyle = gold; ctx.fillRect(-s * .08, s * .16, s * .16, s * .26); ctx.fillRect(s * .14, s * .04, s * .1, s * .1); }
  else if (name === 'school') { R(-s * .44, -s * .08, s * .88, s * .48); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .5, -s * .08); ctx.lineTo(0, -s * .3); ctx.lineTo(s * .5, -s * .08); ctx.stroke(); R(-s * .07, -s * .48, s * .14, s * .2); ctx.stroke(); ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, -s * .4, s * .035, 0, 7); ctx.fill(); ctx.fillRect(-s * .07, s * .16, s * .14, s * .24); for (const xx of [-.33, -.2, .13, .26]) ctx.fillRect(xx * s, s * .04, s * .08, s * .08); }
  else if (name === 'desk') { ctx.fillRect(-s * .44, -s * .02, s * .88, lw * 1.4); ctx.beginPath(); ctx.moveTo(-s * .38, 0); ctx.lineTo(-s * .38, s * .36); ctx.moveTo(s * .38, 0); ctx.lineTo(s * .38, s * .36); ctx.stroke(); R(-s * .2, -s * .32, s * .3, s * .22, 3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-s * .05, -s * .1); ctx.lineTo(-s * .05, -s * .02); ctx.stroke(); }
  else if (name === 'people') { for (const [dx, k] of [[-.27, .8], [.27, .8], [0, 1]]) { ctx.beginPath(); ctx.arc(dx * s, -s * .12 * k, s * .09 * k, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(dx * s, s * .2, s * .15 * k, s * .17 * k, 0, Math.PI, 0); ctx.fill(); } }
  else if (name === 'doc') { R(-s * .3, -s * .4, s * .6, s * .8, 3); ctx.stroke(); for (let i = 0; i < 4; i++) ctx.fillRect(-s * .2, -s * .24 + i * s * .14, s * (i === 3 ? .24 : .4), lw); }
  else if (name === 'law') { R(-s * .3, -s * .42, s * .6, s * .84, 3); ctx.stroke(); T(ctx, '§', 0, s * .08, { size: s * .44, serif: true, col: ink, align: 'center' }); ctx.fillRect(-s * .18, s * .2, s * .36, lw); }
  ctx.restore();
}

// ---------------------------------------------------------------- figures: du / others, with seated + walking legs (§13.14: upright)
// fig(): o.who 'you' | 'other' · o.sit 0..1 (standing → seated, seat height .23 h) · o.walk = phase (rad), o.wa 0..1 walk amount ·
// other options pass to the f10 figure (pose, armR, armL, look, dir, view, light). Without sit/walk the plain kit figure is drawn.
export function fig(ctx, x, footY, h, t, o = {}) {
  const you = o.who !== 'other', F = you ? K.you : K.other;
  if (o.sit == null && o.walk == null) return F(ctx, x, footY, h, t, o);
  const e = smooth(clamp(o.sit ?? 0)), dir = o.dir ?? 1, ph = o.walk ?? 0, wa = o.walk == null ? 0 : clamp(o.wa ?? 1) * (1 - e), sw = Math.sin(ph);
  const hipY = footY - h * lerp(.45, .23, e) - Math.abs(Math.cos(ph)) * h * .012 * wa, pants = you ? P.ind1 : P.night1, pantsLit = mixHex(pants, P.blue1, .45);
  const leg = (dx, aa, kk, col) => {
    const hx = x + dir * dx * h, kn = [hx + dir * Math.sin(aa) * .22 * h, hipY + Math.cos(aa) * .22 * h], ft = [kn[0] + dir * Math.sin(aa - kk) * .21 * h, kn[1] + Math.cos(aa - kk) * .21 * h];
    ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = .075 * h; ctx.beginPath(); ctx.moveTo(hx, hipY); ctx.lineTo(kn[0], kn[1]); ctx.stroke();
    ctx.lineWidth = .063 * h; ctx.beginPath(); ctx.moveTo(kn[0], kn[1]); ctx.lineTo(ft[0], ft[1]); ctx.stroke();
    ctx.fillStyle = P.night0; ctx.beginPath(); ctx.ellipse(ft[0] + dir * .035 * h, ft[1] - .006 * h, .058 * h, .024 * h, 0, 0, 7); ctx.fill();
  };
  const aN = lerp(.4 * sw * wa + .03 * (1 - wa), 1.5, e), kN = lerp(Math.max(0, Math.sin(ph + 1.7)) * .6 * wa, 1.5, e);
  const aF = lerp(-.4 * sw * wa - .03 * (1 - wa), 1.42, e), kF = lerp(Math.max(0, Math.sin(ph + 1.7 + Math.PI)) * .6 * wa, 1.42, e);
  ctx.save();
  leg(-.01, aF, kF, pants); leg(.01, aN, kN, pantsLit);
  const cutY = lerp(hipY + (you ? .272 : .035) * h, hipY + (you ? .004 : .03) * h, e);
  const arms = wa > 0 && !o.armR ? { armR: [-.42 * sw * wa + (o.armR0?.[0] ?? .2) * (1 - wa), (-.42 * sw + .3) * wa + (o.armR0?.[1] ?? .1) * (1 - wa)], armL: [.42 * sw * wa - .2 * (1 - wa), (.42 * sw + .3) * wa - .1 * (1 - wa)] } : {};
  ctx.save(); ctx.beginPath(); ctx.rect(x - 2 * h, footY - 3 * h, 4 * h, cutY - (footY - 3 * h)); ctx.clip();
  const hands = F(ctx, x, hipY + .47 * h, h, t, { view: 'side', ...o, ...arms, sit: undefined, walk: undefined });
  ctx.restore();
  if (e > .001 && you) {   // the raincoat continues over the lap: from the back of the hip over the thighs to just short of the knee
    const C = E.COAT, fx = (u) => x + dir * u * h, hy = (v) => hipY + v * h, sag = (1 - e) * .2;
    ctx.save(); ctx.globalAlpha *= clamp(e * 3);
    ctx.fillStyle = lin(ctx, 0, hy(-.045), 0, hy(.06), [[0, C.lit], [.45, C.base], [1, C.shade]]);
    ctx.beginPath(); ctx.moveTo(fx(-.1), hy(-.02 + sag)); ctx.lineTo(fx(.1), hy(-.036 + sag)); ctx.quadraticCurveTo(fx(.19 * e + .02), hy(-.042 + sag), fx(.2 * e + .015), hy(.004 + sag));
    ctx.quadraticCurveTo(fx(.205 * e + .01), hy(.046 + sag), fx(.16 * e), hy(.052 + sag)); ctx.lineTo(fx(-.088), hy(.056 + sag)); ctx.quadraticCurveTo(fx(-.116), hy(.03 + sag), fx(-.1), hy(-.02 + sag)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(mixHex(P.coat, P.core1, .75), .8); ctx.lineWidth = Math.max(1, h * .004); ctx.beginPath(); ctx.moveTo(fx(-.06), hy(-.026 + sag)); ctx.lineTo(fx(.1), hy(-.036 + sag)); ctx.quadraticCurveTo(fx(.19 * e + .02), hy(-.042 + sag), fx(.2 * e + .015), hy(.004 + sag)); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
  return hands;
}
// upper body of a person behind something (table, chair back): drawn above clipY only. o as fig (view 'back' for audiences)
export function bust(ctx, x, clipY, h, t, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x - h, clipY - 2 * h, 2 * h, 2 * h); ctx.clip();
  const r = fig(ctx, x, clipY + (o.drop ?? .4) * h, h, t, o); ctx.restore(); return r;
}

// ---------------------------------------------------------------- hand of light (gold = a person), cheap: gradient fill + soft halo
export function hand(ctx, x, y, ang, L, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const m = E.handMatrix(x, y, ang, L, o.flip ?? 1), path = new Path2D(); path.addPath(E.handPath({ pose: o.pose ?? 'open', curl: o.curl }), m);
  const [cx, cy] = E.applyM(m, .75, 0);
  ctx.save(); ctx.globalAlpha *= a; glow(ctx, cx, cy, L * 2.4, .2, GOLD.lit);
  ctx.fillStyle = rad(ctx, cx, cy, L * 3.2, [[0, GOLD.core], [.18, GOLD.lit], [.45, GOLD.base], [1, rgba(GOLD.shade, .0)]]); ctx.fill(path);
  ctx.strokeStyle = rad(ctx, cx, cy, L * 2.6, [[0, rgba(GOLD.core, .4)], [.45, rgba(GOLD.core, .22)], [1, rgba(GOLD.core, 0)]]); ctx.lineWidth = 1.2; ctx.stroke(path); ctx.restore();   // outline fades with the fill (no ghost forearm box)
  return E.applyM(m, ...E.handTip({ pose: o.pose ?? 'open' }, o.tip ?? 0));
}
// pen: tip at (x, y), body along ang (rad; default up-right), len px. Gold body, cream cone.
export function pen(ctx, x, y, ang = -2.2, len = 220, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang + Math.PI);
  const w = len * .075; ctx.fillStyle = rgba(P.night0, .35); ctx.beginPath(); ctx.roundRect(len * .16 + 10, -w / 2 + 14, len * .84, w, w / 2); ctx.fill();
  ctx.fillStyle = PAPER.lit; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * .17, -w / 2); ctx.lineTo(len * .17, w / 2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * .05, -w * .15); ctx.lineTo(len * .05, w * .15); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, -w / 2, 0, w / 2, [[0, GOLD.lit], [.5, GOLD.base], [1, GOLD.shade]]); ctx.beginPath(); ctx.roundRect(len * .16, -w / 2, len * .84, w, [0, w / 2, w / 2, 0]); ctx.fill();
  ctx.fillStyle = rgba(GOLD.core, .6); ctx.fillRect(len * .2, -w * .32, len * .7, w * .14); ctx.restore();
}

// ---------------------------------------------------------------- small explainer parts
// chain node: a pill of light with CAPS text (grows on u, text rises after); o { col (frame), size, a, crack 0..1, dim }
export function node(ctx, t, x, y, text, u, o = {}) {
  if (u <= 0) return null; const size = o.size ?? 24, w = capsW(text, size, .14) + 56, h = size * 2.3, k = expoOut(clamp(u * 1.6));
  ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(u * 4); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  const col = o.col ?? P.cream; glow(ctx, 0, 0, w * .7, .1 * (o.glow ?? 1), col);
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(-w / 2 * k, -h / 2, w * k, h, h / 2); ctx.fill();
  ctx.strokeStyle = rgba(col, .85); ctx.lineWidth = 2.4; ctx.shadowColor = shc(ctx, col); ctx.shadowBlur = 10 * (o.glow ?? 1); ctx.stroke(); ctx.shadowBlur = 0;
  mtext(ctx, text, 0, size * .36, size, span(u, .35, 1), 0, { align: 'center', spacing: .14, col: o.tcol ?? P.cream });
  ctx.restore(); return { w, h };
}
// vertical data bar on a baseline (dataviz: thin, 4-8 px rounded data end, anchored to the baseline). col: 'gold'|'cyan'|'cream'|'steel'
const BARC = { gold: [GOLD.lit, GOLD.shade], cyan: [CYAN.core, CYAN.deep], cream: [PAPER.lit, PAPER.edge], steel: [STEEL.lit, STEEL.deep] };
export function vbar(ctx, x, base, w, h, o = {}) {
  if (h <= .5) return; const [c0, c1] = BARC[o.col ?? 'gold'], r = Math.min(o.r ?? 8, w / 2, h);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; if (o.glow) glow(ctx, x, base - h * .6, Math.max(w, h) * .9, .16 * o.glow, c0);
  ctx.fillStyle = lin(ctx, 0, base - h, 0, base, [[0, c0], [1, c1]]); ctx.beginPath(); ctx.roundRect(x - w / 2, base - h, w, h, [r, r, 0, 0]); ctx.fill(); ctx.restore();
}
// stack of coins (gold): n coins (float), radius r, at (x, base)
export function coins(ctx, x, base, n, r, o = {}) {
  const th = r * .2, k = Math.max(0, n); ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let i = 0; i < Math.ceil(k); i++) { const y = base - i * th - th, sx = Math.sin(i * 2.3) * r * .05;
    ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, GOLD.shade], [.4, GOLD.base], [.7, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.ellipse(x + sx, y + th, r, r * .3, 0, 0, Math.PI); ctx.lineTo(x + sx - r, y); ctx.ellipse(x + sx, y, r, r * .3, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = lin(ctx, x - r, y - r * .3, x + r, y + r * .3, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.ellipse(x + sx, y, r, r * .3, 0, 0, 7); ctx.fill();
    if (i === Math.ceil(k) - 1) { ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x + sx, y, r * .72, r * .21, 0, 0, 7); ctx.stroke(); } }
  ctx.restore();
}
// a feather (the "hunch"): quill along its length, cream vane
export function feather(ctx, x, y, s, rot, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = lin(ctx, -s / 2, 0, s / 2, 0, [[0, rgba(P.cream, .5)], [.6, P.cream], [1, PAPER.body]]);
  ctx.beginPath(); ctx.moveTo(-s * .5, 0); ctx.bezierCurveTo(-s * .2, -s * .2, s * .3, -s * .16, s * .5, -s * .02); ctx.bezierCurveTo(s * .3, s * .1, -s * .2, s * .12, -s * .5, 0); ctx.fill();
  ctx.strokeStyle = rgba(PAPER.edge, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-s * .62, s * .02); ctx.quadraticCurveTo(0, -s * .03, s * .5, -s * .02); ctx.stroke(); ctx.restore();
}
// paycheck: paper with PAYCHECK head, a pay-to bar and the amount (o.amount; o.bad = scrambled glyphs in steel)
export function paycheck(ctx, x, y, w, h, o = {}) {
  card(ctx, x, y, w, h, { rot: o.rot, a: o.a, r: 8, face: (c, ww, hh) => {
    T(c, 'PAYCHECK', ww * .07, hh * .24, { size: hh * .11, weight: 600, col: PAPER.ink2, spacing: .16 });
    c.fillStyle = rgba(PAPER.ink2, .35); c.fillRect(ww * .07, hh * .52, ww * .42, 3); c.fillRect(ww * .07, hh * .72, ww * .3, 3);
    c.strokeStyle = rgba(PAPER.ink, .5); c.lineWidth = 2; c.strokeRect(ww * .56, hh * .36, ww * .37, hh * .36);
    T(c, o.amount ?? '$ 4,280.00', ww * .745, hh * .62, { size: hh * .2, serif: true, col: o.bad ? STEEL.base : PAPER.ink, align: 'center' });
    if (o.bad) { c.strokeStyle = rgba(STEEL.base, .8); c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(ww * (.58 + i * .028), hh * (.74 + Math.sin(i * 2.1) * .03)); c.stroke(); }
  } });
}
// round seal: scalloped gold disc, inner ring, a § in the centre (law); grows on u with a settle
export function seal(ctx, x, y, r, u, o = {}) {
  if (u <= 0) return; const k = back(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((1 - k) * .4);
  glow(ctx, 0, 0, r * 2, .22, GOLD.lit); ctx.beginPath(); for (let i = 0; i <= 48; i++) { const q = i / 48 * Math.PI * 2, rr = r * (1 + (i % 2 ? .06 : 0)); ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); }
  ctx.fillStyle = rad(ctx, -r * .3, -r * .3, r * 1.4, [[0, GOLD.core], [.4, GOLD.lit], [1, GOLD.shade]]); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .9); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(0, 0, r * .74, 0, 7); ctx.stroke();
  T(ctx, o.glyph ?? '§', 0, r * .3, { size: r * .9, serif: true, col: GOLD.deep, align: 'center' }); ctx.restore();
}
// medicine bottle (steel glass, paper label, cream cap)
export function bottle(ctx, x, y, s, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(s * .05, s * .52, s * .34, s * .05, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -s * .3, 0, s * .3, 0, [[0, STEEL.deep], [.45, STEEL.base], [.8, STEEL.lit], [1, STEEL.deep]]); ctx.beginPath(); ctx.roundRect(-s * .3, -s * .3, s * .6, s * .8, s * .08); ctx.fill();
  ctx.fillStyle = PAPER.body; ctx.fillRect(-s * .3, -s * .08, s * .6, s * .34); ctx.fillStyle = rgba(PAPER.ink2, .5); ctx.fillRect(-s * .2, s * .02, s * .4, 3); ctx.fillRect(-s * .2, s * .12, s * .26, 3);
  ctx.fillStyle = lin(ctx, 0, -s * .5, 0, -s * .3, [[0, PAPER.lit], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-s * .22, -s * .48, s * .44, s * .2, s * .04); ctx.fill(); ctx.restore();
}
// speech bubble (outline of light), tail toward (tx, ty) in local coords; grows from the tail on u
export function bubble(ctx, x, y, w, h, u, o = {}) {
  if (u <= 0) return; const k = expoOut(clamp(u)), tx = o.tx ?? -w * .3, ty = o.ty ?? h * .9;
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x + tx * (1 - k), y + ty * (1 - k)); ctx.scale(k, k);
  ctx.fillStyle = rgba(P.night0, .6); ctx.strokeStyle = rgba(o.col ?? P.cream, .85); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = rgba(P.night0, .6); ctx.beginPath(); ctx.moveTo(tx * .35 - 14, h / 2 - 1); ctx.lineTo(tx, ty); ctx.lineTo(tx * .35 + 14, h / 2 - 1); ctx.fill(); ctx.beginPath(); ctx.moveTo(tx * .35 - 14, h / 2); ctx.lineTo(tx, ty); ctx.lineTo(tx * .35 + 14, h / 2); ctx.stroke();
  ctx.restore();
}
// little sound marks over a head (3 arcs), grow on u
export function voiceMarks(ctx, t, x, y, s, u, o = {}) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.strokeStyle = rgba(o.col ?? P.cream, .75); ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const q = -Math.PI / 2 + (i - 1) * .55, wob = Math.sin(t * 7 + i * 2 + x) * .08, L = s * expoOut(clamp(u * 1.4 - i * .15)); if (L <= 0) continue;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(q + wob) * s * .5, y + Math.sin(q + wob) * s * .5); ctx.lineTo(x + Math.cos(q + wob) * (s * .5 + L), y + Math.sin(q + wob) * (s * .5 + L)); ctx.stroke(); }
  ctx.restore();
}
// spreadsheet sheet: paper with a cell grid; o { rows, cols, bad: [r, c, u] (wrong cell, steel), gold: [[r, c, u]], hdr }
export function sheet(ctx, x, y, w, h, o = {}) {
  card(ctx, x, y, w, h, { rot: o.rot, a: o.a, thick: o.thick, r: 6, face: (c, ww, hh) => {
    const rows = o.rows ?? 7, cols = o.cols ?? 4, gx = ww * .08, gy = hh * .14, gw = ww * .84, gh = hh * .78, cw = gw / cols, ch = gh / rows;
    c.fillStyle = rgba(PAPER.ink, .7); c.fillRect(gx, gy - hh * .05, gw * .4, hh * .03);
    c.strokeStyle = rgba(PAPER.ink2, .35); c.lineWidth = 1.2; for (let i = 0; i <= rows; i++) { c.beginPath(); c.moveTo(gx, gy + i * ch); c.lineTo(gx + gw, gy + i * ch); c.stroke(); } for (let j = 0; j <= cols; j++) { c.beginPath(); c.moveTo(gx + j * cw, gy); c.lineTo(gx + j * cw, gy + gh); c.stroke(); }
    const r = prng(o.seed ?? 3); for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const L = cw * (.35 + r() * .45); c.fillStyle = rgba(PAPER.ink2, .45); c.fillRect(gx + j * cw + cw * .12, gy + i * ch + ch * .42, L, Math.max(2, ch * .16)); }
    for (const [rr, cc, u] of o.gold || []) if (u > 0) { c.fillStyle = rgba(GOLD.mark, .45 * clamp(u)); c.fillRect(gx + cc * cw + 2, gy + rr * ch + 2, (cw - 4) * sineIO(clamp(u)), ch - 4); }
    if (o.bad) { const [rr, cc, u] = o.bad; if (u > 0) { c.fillStyle = rgba(STEEL.base, .35 * clamp(u)); c.fillRect(gx + cc * cw + 2, gy + rr * ch + 2, cw - 4, ch - 4); cross(c, gx + (cc + .5) * cw, gy + (rr + .5) * ch, ch * .8, u, STEEL.deep, 2.5); } }
  } });
}

// ---------------------------------------------------------------- places (flat, side view; grain comes from the finish)
// office block, front elevation (never a floor plan). x, y = top left. o { cols, rows, lit(r, c) → [k 0..1, 'gold'|'cyan'], tone, rim,
// ledge (window sills), t }. Returns { win(r, c) → [x, y, w, h], cell(r, c), floorY(r) }
export function block(ctx, x, y, w, h, o = {}) {
  const cols = o.cols ?? 8, rows = o.rows ?? 6, top = h * .06, gf = h * .1, fh = (h - top - gf) / rows, cw = w / cols, ww = cw * .58, wh = fh * .56;
  const win = (r, c) => [x + c * cw + (cw - ww) / 2, y + top + r * fh + (fh - wh) * .45, ww, wh];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const tone = o.tone ?? [P.ind2, P.night1];
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 14, y + 14, w, h);
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, tone[0]], [1, tone[1]]]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, rgba(P.night0, .25)], [.5, rgba(P.night0, 0)], [1, rgba(P.blue0, .12)]]); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = rgba(P.blue0, .5); ctx.fillRect(x, y, w, 3); ctx.fillStyle = rgba(P.blue1, .5); ctx.fillRect(x + w - 3, y, 3, h);
  ctx.fillStyle = rgba(P.night0, .35); for (let r = 1; r < rows; r++) ctx.fillRect(x, y + top + r * fh - 1, w, 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const [wx, wy] = win(r, c), [k, kind] = o.lit ? o.lit(r, c) : [0, 'gold'];
    ctx.fillStyle = lin(ctx, wx, wy, wx + ww, wy + wh, [[0, '#0d1640'], [1, '#070b26']]); ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = rgba(P.blue0, .1); ctx.beginPath(); ctx.moveTo(wx, wy + wh * .6); ctx.lineTo(wx + ww * .5, wy); ctx.lineTo(wx + ww * .75, wy); ctx.lineTo(wx, wy + wh); ctx.fill();
    if (k > 0) { const [c0, c1] = kind === 'cyan' ? [CYAN.core, CYAN.body] : [GOLD.core, GOLD.base]; ctx.save(); ctx.globalAlpha *= clamp(k); ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, c0], [1, c1]]); ctx.fillRect(wx, wy, ww, wh); ctx.restore(); glow(ctx, wx + ww / 2, wy + wh / 2, ww * 1.4, .25 * k, c1); }
    if (o.ledge) { ctx.fillStyle = rgba(P.blue1, .55); ctx.fillRect(wx - 4, wy + wh, ww + 8, 4); }
  }
  ctx.fillStyle = '#060a22'; ctx.fillRect(x + w * .44, y + h - gf * .9, w * .12, gf * .9); ctx.fillStyle = rgba(GOLD.lit, .12); ctx.fillRect(x + w * .44, y + h - gf * .9, w * .12, 3);
  ctx.restore();
  return { win, cell: (r, c) => [x + c * cw, y + top + r * fh, cw, fh], floorY: (r) => y + top + (r + 1) * fh, x, y, w, h, fh, cw };
}
// a night window with snow (frame, cross mullions, cool sky); returns rect
export function nightWin(ctx, t, x, y, w, h, o = {}) {
  ctx.save(); ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#1b3577'], [1, '#0e1b4a']]); ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); K.snow(ctx, t * 1.1 + 40, { a: 1.6 });
  ctx.fillStyle = rgba(P.cream, .06); ctx.beginPath(); ctx.moveTo(x, y + h * .7); ctx.lineTo(x + w * .6, y); ctx.lineTo(x + w * .8, y); ctx.lineTo(x, y + h); ctx.fill(); ctx.restore();
  ctx.strokeStyle = o.frame ?? '#151d48'; ctx.lineWidth = o.fw ?? 14; ctx.strokeRect(x, y, w, h); ctx.lineWidth = (o.fw ?? 14) * .6; ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h * .45); ctx.lineTo(x + w, y + h * .45); ctx.stroke();
  ctx.fillStyle = rgba(P.blue1, .6); ctx.fillRect(x - 10, y + h + 6, w + 20, 6);
}
// interior box: back wall + floor; o { floor (y), warm 0..1, lamp [x, y, r, a] (warm pool on the wall) }
export function room(ctx, t, o = {}) {
  const fy = o.floor ?? 840, wm = o.warm ?? 0;
  ctx.fillStyle = lin(ctx, 0, 0, 0, fy, [[0, mixHex('#0a1336', '#2a2440', wm * .5)], [1, mixHex('#111a45', '#3a3046', wm * .6)]]); ctx.fillRect(-W, -H, W * 3, fy + H);
  ctx.fillStyle = lin(ctx, 0, fy, 0, H + 200, [[0, mixHex('#0a1030', '#231c2c', wm * .5)], [1, '#05081c']]); ctx.fillRect(-W, fy, W * 3, H * 2);
  ctx.fillStyle = rgba(P.blue1, .35); ctx.fillRect(-W, fy - 2, W * 3, 3);
  if (o.lamp) { const [lx, ly, lr, la] = o.lamp; glow(ctx, lx, ly, lr, la * (.85 + .15 * wm), mixHex(GOLD.lit, P.halo0, .4)); }
}
// office chair, side view: seat at floorY - .23 h (figure height h), faces dir
export function chair(ctx, x, floorY, h, o = {}) {
  const dir = o.dir ?? 1, sy = floorY - .23 * h, d = .22 * h, col = o.col ?? '#1a2352', rim = rgba(o.rim ?? P.blue1, .9);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, floorY, d * .7, d * .1, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = h * .025; ctx.beginPath(); ctx.moveTo(x, sy); ctx.lineTo(x, floorY - h * .03); ctx.moveTo(x - d * .5, floorY - h * .02); ctx.lineTo(x + d * .5, floorY - h * .02); ctx.stroke();
  ctx.fillStyle = '#060a20'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(x + s * d * .5, floorY - h * .012, h * .014, 0, 7); ctx.fill(); }
  ctx.fillStyle = lin(ctx, 0, sy - h * .03, 0, sy + h * .02, [[0, mixHex(col, P.blue1, .4)], [1, col]]); ctx.beginPath(); ctx.roundRect(x - d * .55, sy - h * .028, d * 1.1, h * .045, h * .015); ctx.fill();
  const bx = x - dir * d * .56; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(bx - h * .03, sy - h * .33, h * .06, h * .31, h * .025); ctx.fill();
  ctx.fillStyle = rim; ctx.fillRect(bx + dir * h * .02 - 1, sy - h * .32, 2, h * .28); ctx.fillRect(x - d * .5, sy - h * .028, d, 2);
  ctx.restore();
}
// desk, side view: top at floorY - .36 h
export function desk(ctx, x0, x1, floorY, h, o = {}) {
  const ty = floorY - .36 * h; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = '#0d1438'; ctx.fillRect(x0 + h * .03, ty, h * .025, floorY - ty); ctx.fillRect(x1 - h * .055, ty, h * .025, floorY - ty);
  ctx.fillStyle = lin(ctx, 0, ty - 6, 0, ty + 14, [[0, mixHex('#2a3566', GOLD.shade, o.warm ?? 0)], [1, '#121a44']]); ctx.fillRect(x0, ty - 6, x1 - x0, 18);
  ctx.fillStyle = rgba(o.warm ? GOLD.lit : P.blue1, .6); ctx.fillRect(x0, ty - 6, x1 - x0, 2); ctx.restore(); return ty - 6;
}
// wall screen with bezel; content(ctx, w, h) drawn clipped in screen space (origin top left); o.on 0..1 (cyan light), o.warm
export function wallScreen(ctx, t, x, y, w, h, o = {}, content) {
  const on = o.on ?? 0; ctx.save();
  if (on > 0) glow(ctx, x + w / 2, y + h / 2, Math.max(w, h) * 1.1, .28 * on, CYAN.body);
  ctx.fillStyle = '#05081a'; ctx.beginPath(); ctx.roundRect(x - 10, y - 10, w + 20, h + 20, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, mixHex('#0b1230', '#0f4a63', on)], [1, mixHex('#070b22', '#0a2f45', on)]]); ctx.fillRect(x, y, w, h);
  if (content) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); content(ctx, w, h); ctx.restore(); }
  ctx.fillStyle = rgba(P.cream, .05); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w * .35, y); ctx.lineTo(x, y + h * .6); ctx.fill();
  ctx.restore();
}
// long table, side view (top at y)
export function table(ctx, x0, x1, y, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.fillStyle = '#0a1030'; ctx.fillRect(x0 + 30, y, 16, (o.leg ?? 160)); ctx.fillRect(x1 - 46, y, 16, (o.leg ?? 160));
  ctx.fillStyle = lin(ctx, 0, y - 8, 0, y + 22, [[0, mixHex('#2a3566', GOLD.shade, o.warm ?? 0)], [1, '#0e1540']]); ctx.fillRect(x0, y - 8, x1 - x0, 28);
  ctx.fillStyle = rgba(o.warm ? GOLD.lit : P.blue1, .55); ctx.fillRect(x0, y - 8, x1 - x0, 2); ctx.restore();
}
// pendant lamp hanging from the top: shade at (x, y), warm cone down to floorY
export function pendant(ctx, t, x, y, floorY, on = 1, o = {}) {
  const br = on * (.9 + .1 * Math.sin(t * 1.3 + x)); ctx.save();
  ctx.strokeStyle = rgba(P.cream, .25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, -200); ctx.lineTo(x, y - 30); ctx.stroke();
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, y, 0, floorY, [[0, rgba(GOLD.lit, .2 * br)], [1, rgba(GOLD.lit, .02 * br)]]);
  ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x + 34, y); ctx.lineTo(x + (o.spread ?? 260), floorY); ctx.lineTo(x - (o.spread ?? 260), floorY); ctx.closePath(); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
  glow(ctx, x, y + 6, 90, .5 * br, GOLD.lit);
  ctx.fillStyle = lin(ctx, 0, y - 30, 0, y, [[0, '#2a3566'], [1, '#141c48']]); ctx.beginPath(); ctx.moveTo(x - 12, y - 32); ctx.lineTo(x + 12, y - 32); ctx.lineTo(x + 40, y); ctx.lineTo(x - 40, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.core, .9 * br); ctx.beginPath(); ctx.ellipse(x, y, 36, 5, 0, 0, 7); ctx.fill(); ctx.restore();
}
// desk lamp (arm + shade) with a warm cone onto the desk at (x, y) = base on the desk top
export function deskLamp(ctx, t, x, y, s, on = 1, dir = 1) {
  ctx.save(); const hx = x + dir * s * .55, hy = y - s * .95;
  ctx.strokeStyle = '#222c5e'; ctx.lineWidth = s * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dir * s * .1, y - s * .6); ctx.lineTo(hx, hy); ctx.stroke();
  ctx.fillStyle = '#0d1438'; ctx.fillRect(x - s * .18, y - s * .05, s * .36, s * .06);
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, hy, 0, y, [[0, rgba(GOLD.lit, .3 * on)], [1, rgba(GOLD.lit, .04 * on)]]); ctx.beginPath(); ctx.moveTo(hx - dir * s * .1, hy + s * .08); ctx.lineTo(hx + dir * s * .2, hy + s * .02); ctx.lineTo(hx + dir * s * 1.0, y); ctx.lineTo(hx - dir * s * .5, y); ctx.closePath(); ctx.fill(); ctx.restore(); glow(ctx, hx + dir * s * .05, hy + s * .08, s * .6, .45 * on, GOLD.lit); }
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(dir * .5); ctx.fillStyle = lin(ctx, 0, -s * .12, 0, s * .1, [[0, '#2a3566'], [1, '#121a44']]); ctx.beginPath(); ctx.moveTo(-s * .08, -s * .1); ctx.lineTo(s * .08, -s * .1); ctx.lineTo(s * .2, s * .1); ctx.lineTo(-s * .2, s * .1); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.restore();
}
// the light pad of the machines (kit) with an optional continuous flip rate integral helper
export const flipsRamp = (t, t0, r0, r1, dur) => { const u = clamp((t - t0) / dur), tt = Math.max(0, t - t0); return t < t0 ? 0 : (u < 1 ? r0 * tt + (r1 - r0) * tt * u / 2 : r0 * dur + (r1 - r0) * dur / 2 + r1 * (tt - dur)); };

// ---------------------------------------------------------------- carriers for film.mjs out: { k: 'fn', fn } (both shots live)
// paperWipe: a big paper sheet sweeps across from the right (dir -1) and B is revealed behind its trailing edge; the sheet slows into
// the rest rect o.rest = [x, y, w, h] of B (the guest list, a page) and stays there as part of B.
export function paperWipe(o) {
  return (ctx, u, dA, dB) => {
    const e = quartIO(clamp(u)), [rx, ry, rw, rh] = o.rest, big = [W * .18, -H * .1, W * 1.1, H * 1.25];
    const x = lerp(W + 60, rx, e), y = lerp(big[1], ry, e), w = lerp(big[2], rw, e), h = lerp(big[3], rh, e), rot = lerp(-.08, o.rot ?? 0, e);
    dA(ctx); ctx.save(); ctx.beginPath(); ctx.rect(x + w * .5, 0, W * 2, H); ctx.clip(); dB(ctx); ctx.restore();
    if (e < .995) { ctx.save(); ctx.globalAlpha *= 1 - smooth(span(u, .82, 1)); card(ctx, x + w / 2, y + h / 2, w, h, { rot, r: 10, face: o.face }); ctx.restore(); }
  };
}

// ---------------------------------------------------------------- the late-night bedroom of chapter 3 (S2, S5, S6 share it)
// You sit on the edge of a bed in the night, phone in both hands; the graphics of your math float in the air to the left.
// World units = design px at zoom 1. BED.phone = the phone centre (the cards, threads and pulls anchor on it).
export const BED = { floor: 900, x: 1590, h: 640, top: 753, phone: [1405, 628], ph: 86 };
// the phone screen: a dark notes page being typed (u 0..1 = how much is written), cursor blinking
export const notesScreen = (u, t, o = {}) => (ctx, w, h) => {
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, '#16245a'], [1, '#0c1640']]); ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = rgba(P.cream, .5); ctx.fillRect(40, 70, 150, 16);
  const L = [300, 250, 320, 180, 280, 210, 260], n = u * L.length;
  for (let i = 0; i < L.length; i++) { const k = clamp(n - i); if (k <= 0) break; ctx.fillStyle = rgba(P.cream, i === 2 || i === 5 ? .8 : .45); ctx.fillRect(40, 140 + i * 62, L[i] * k, 14); }
  const i = Math.min(L.length - 1, Math.floor(n)), cx = 40 + L[i] * clamp(n - i) + 8;
  if (Math.sin(t * 7.5) > -.2) { ctx.fillStyle = rgba(GOLD.lit, .9 * (o.cursor ?? 1)); ctx.fillRect(cx, 134 + i * 62, 5, 26); }
  const on = o.on ?? 1; if (on < 1) { ctx.fillStyle = rgba('#03050f', .94 * (1 - on)); ctx.fillRect(0, 0, w, h); }
};
export function bedroom(ctx, t, o = {}) {
  const { floor: F, x: X, h: Hh, top } = BED;
  // the floor: a dark band the bed and your feet stand on (world space, so it leaves the frame when the camera rises)
  ctx.fillStyle = lin(ctx, 0, F - 40, 0, F + 260, [[0, rgba(P.night0, 0)], [.2, rgba(P.night0, .55)], [1, rgba(P.night0, .9)]]); ctx.fillRect(-1200, F - 40, 5200, 1400);
  ctx.fillStyle = rgba(P.blue1, .18); ctx.fillRect(-1200, F - 1, 5200, 2);
  // bed: frame, legs, mattress, blanket, pillow
  ctx.fillStyle = '#0b1236'; ctx.fillRect(1478, top + 46, 1200, 62); ctx.fillRect(1494, top + 100, 22, F - top - 100); ctx.fillRect(2600, top + 100, 22, F - top - 100);
  ctx.fillStyle = lin(ctx, 0, top - 6, 0, top + 52, [[0, '#26306a'], [.35, '#1a2356'], [1, '#111a46']]); ctx.beginPath(); ctx.roundRect(1462, top - 6, 1220, 58, 14); ctx.fill();
  ctx.fillStyle = rgba(P.blue1, .55); ctx.fillRect(1476, top - 6, 1190, 2);
  ctx.fillStyle = lin(ctx, 1660, top - 30, 1760, top + 90, [[0, '#2c3a7a'], [1, '#18225a']]);
  ctx.beginPath(); ctx.moveTo(1690, top - 14); ctx.bezierCurveTo(1900, top - 40, 2300, top - 30, 2700, top - 22); ctx.lineTo(2700, top + 60); ctx.lineTo(1740, top + 64);
  ctx.bezierCurveTo(1718, top + 80, 1700, top + 96, 1672, top + 92); ctx.bezierCurveTo(1660, top + 50, 1664, top + 10, 1690, top - 14); ctx.fill();
  ctx.strokeStyle = rgba(P.blue1, .35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1700, top + 20); ctx.quadraticCurveTo(1760, top + 40, 1735, top + 80); ctx.stroke();
  ctx.fillStyle = lin(ctx, 0, top - 70, 0, top, [[0, '#3a4683'], [1, '#232d66']]); ctx.beginPath(); ctx.roundRect(2290, top - 66, 250, 70, 30); ctx.fill();
  // you, seated on the edge, facing left, head bowed over the phone (custom seated legs, upright, no face)
  fig(ctx, X, F, Hh, t, { who: 'you', sit: 1, dir: -1, look: o.look ?? -.6, armR: [.545, 2.041], armL: [1.348, 1.348], ...(o.fig || {}) });
  // the phone in your hands, screen to us (editorial cheat), its cool glow on the coat
  const [px, py] = BED.phone, g = o.glow ?? 1;
  glow(ctx, px - 30, py - 10, 260, .22 * g, '#9db8ff');
  return K.phone(ctx, t, { x: px, y: py, h: BED.ph, rot: -.09, glow: Math.max(.001, g), hand: false }, o.screen || notesScreen(1, t));
}

// ---------------------------------------------------------------- rings of light round a disc (= P1's Q.rings: the machine thinking outward)
export function rings(ctx, x, y, r0, r1, n, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineWidth = o.w ?? 2.2; const col = o.col ?? GOLD.lit;
  for (let i = 0; i < n; i++) { const f = ((((i / n) - t * (o.speed ?? .045)) % 1) + 1) % 1, r = lerp(r0, r1, f), k = Math.sin(Math.PI * f) ** .8 * (1 - f * .55);
    ctx.strokeStyle = rgba(col, .55 * a * k); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = rgba(col, .12 * a * k); ctx.lineWidth = (o.w ?? 2.2) * 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.lineWidth = o.w ?? 2.2; }
  ctx.restore();
}
// arc / ellipse path that may run past a full turn (a pencil ring that overlaps its start): @napi-rs/canvas draws NOTHING for a sweep > 2π
// from a non-zero start, so it is split in two segments. Adds to the current path (call beginPath before, stroke after).
export function arcU(ctx, x, y, rx, ry, rot, a0, sweep) {
  ctx.ellipse(x, y, rx, ry, rot, a0, a0 + Math.min(sweep, 5.9)); if (sweep > 5.9) ctx.ellipse(x, y, rx, ry, rot, a0 + 5.9, a0 + Math.min(sweep, 12));
}
