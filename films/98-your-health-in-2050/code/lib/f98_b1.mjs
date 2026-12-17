// Film 98 · B1's own helpers (c02 · c03 · c04) on top of lib/f98_kit.mjs (never edits the kit). Same rules as the kit: pure functions of t,
// seeded randomness only, never ctx.setTransform / resetTransform, design space 1920×1080, nothing important below y 860.
import * as K from './f98_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, measure, halo, lin, rad, prng, T, GOLD, CAPS, CYAN, STEEL, INK, PAPER, NIGHT, AMBER } = K;

// the date the A.I.-medicine tracker showed as its last check (faktencheck §8.2: update to the latest check before upload)
export const TRACKER_DATE = '13 DEC 2026';

// the kit's iris (K.iris) with a softer ease: sineIO instead of its built-in quartIO (peak speed 2.5× lower, no lurch when a bright
// frame opens onto a dark one). Use as out: { k: 'fn', lead, dur, fn: softIris((t) => [cx, cy, r0], { pushA }) }.
const invQuart = (y) => (y < .5 ? Math.pow(y / 8, .25) : 1 - Math.pow((1 - y) / 8, .25));
export const softIris = (cAt, o = {}) => (ctx, u, dA, dB, t) => K.iris(ctx, invQuart(sineIO(clamp(u))), cAt(t), dA, dB, o);

export const ease = (t, a, b) => sineIO(span(t, a, b));
export const zoomAt = (ctx, z, fx, fy) => { ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy); };
export const zpt = (z, fx, fy, x, y) => [fx + (x - fx) * z, fy + (y - fy) * z];
// "land inside an object": at k = 1 the point (gx, gy) sits at the frame centre, scaled Z; at k = 0 the shot is at rest (c01)
export const landIn = (ctx, k, Z, gx, gy) => { const z = lerp(1, Z, k); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-lerp(W / 2, gx, k), -lerp(H / 2, gy, k)); };
// a line of serif words, each rising on its spoken word: words = [[text, time, warm]]; o { align, out 0..1 } (as c01)
export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u, { col: o.col }); xx += ws[i]; });
}
// a quadratic arc point (for things that travel on curves, not lines)
export const arcPt = (p, q, lift, u) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 - lift; const a = (1 - u) ** 2, b = 2 * (1 - u) * u, c = u * u; return [a * p[0] + b * mx + c * q[0], a * p[1] + b * my + c * q[1]]; };

// ------------------------------------------------------------------ coins (money: gold)
// coin(ctx, x, y, r, t, o): a gold coin lying flat, seen from slightly above (ellipse), with its edge. o { tilt (.3), a, rot (rad), edge (px) }
export function coin(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; const ry = r * (o.tilt ?? .3), ed = o.edge ?? Math.max(2, r * .16);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  ctx.fillStyle = GOLD.shade; ctx.beginPath(); ctx.ellipse(0, ed, r, ry, 0, 0, Math.PI); ctx.lineTo(-r, 0); ctx.ellipse(0, 0, r, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, -r, -ry, r, ry, [[0, GOLD.core], [.45, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.ellipse(0, 0, r, ry, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .55); ctx.lineWidth = Math.max(1, r * .05); ctx.beginPath(); ctx.ellipse(0, 0, r * .76, ry * .76, 0, 0, 7); ctx.stroke();
  ctx.restore();
}
// coinFace(ctx, x, y, r, o): a coin seen face-on (round), for a coin in a hand or a slot
export function coinFace(ctx, x, y, r, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y, r * 3, .35 * (o.glow ?? 1), rgba(GOLD.lit, 1), GOLD.core);
  ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .7); ctx.lineWidth = Math.max(1, r * .1); ctx.beginPath(); ctx.arc(x, y, r * .74, 0, 7); ctx.stroke(); ctx.restore();
}

// ------------------------------------------------------------------ small objects
// seal(ctx, x, y, r, t, o): a round gold seal (wax-like rim of bumps), o { text (caps, 1–2 words), u (lands), a, col, crack 0..1 (splits in two) }
export function seal(ctx, x, y, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const k = 1 + (1 - expoOut(clamp(u * 1.4))) * .9, col = o.col || GOLD, cr = clamp(o.crack ?? 0);
  ctx.save(); ctx.globalAlpha *= clamp(u * 4) * (o.a ?? 1); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot ?? 0);
  const half = (side) => {
    ctx.save(); if (cr > 0) { ctx.translate(side * r * .5 * expoOut(cr), r * .9 * cr * cr); ctx.rotate(side * .35 * expoOut(cr)); }
    ctx.beginPath(); ctx.rect(side < 0 ? -r * 1.3 : 0, -r * 1.3, r * 1.3, r * 2.6); if (cr <= 0) { ctx.beginPath(); ctx.rect(-r * 1.3, -r * 1.3, r * 2.6, r * 2.6); } ctx.clip();
    ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.arc(r * .08, r * .12, r * 1.08, 0, 7); ctx.fill();
    ctx.beginPath(); for (let i = 0; i <= 48; i++) { const q = i / 48 * Math.PI * 2, rr = r * (1 + .05 * Math.sin(i * 3.1)); i ? ctx.lineTo(Math.cos(q) * rr, Math.sin(q) * rr) : ctx.moveTo(Math.cos(q) * rr, Math.sin(q) * rr); } ctx.closePath();
    ctx.fillStyle = rad(ctx, -r * .3, -r * .3, r * 1.5, [[0, col.core], [.45, col.lit], [1, col.shade]]); ctx.fill();
    ctx.strokeStyle = rgba(col.shade, .8); ctx.lineWidth = Math.max(1.5, r * .05); ctx.beginPath(); ctx.arc(0, 0, r * .78, 0, 7); ctx.stroke();
    if (o.text) { const lines = o.text.split('\n'); lines.forEach((ln, i) => T(ctx, ln, 0, r * (.12 + (i - (lines.length - 1) / 2) * .34), { size: r * (lines.length > 1 ? .27 : .3), weight: 700, col: col.deep || P.night0, align: 'center', spacing: .1 })); }
    ctx.restore();
  };
  if (cr > 0) { half(-1); half(1); } else half(0);
  ctx.restore();
}
// tag(ctx, x, y, w, t, o): a small steel label on a string (an evidence note, not a price): (x, y) the tie point. o { u, head, title, lines, col (STEEL), swing }
export function noteTag(ctx, x, y, w, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u), col = o.col || STEEL, lines = o.lines || [], h = 58 + (o.title ? 50 : 0) + lines.length * 26, str = 34;
  const ang = (.25 * (1 - e) * Math.sin(u * 12) + .03 * Math.sin(t * 1.2 + x * .01)) * (o.swing ?? 1);
  ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(col.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, str); ctx.stroke();
  ctx.translate(0, str + (1 - e) * -16);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.roundRect(-w / 2 + 6, 8, w, h, 8); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 0, 0, h, [[0, mixHex(NIGHT.d, col.deep, .3)], [1, NIGHT.b]]); ctx.beginPath(); ctx.roundRect(-w / 2, 0, w, h, 8); ctx.fill();
  ctx.strokeStyle = rgba(col.lit, .75); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = col.lit; ctx.beginPath(); ctx.arc(0, 14, 4, 0, 7); ctx.fill();
  let yy = 44; if (o.head) { T(ctx, o.head, 0, yy, { size: 17, weight: 700, col: col.lit, align: 'center', spacing: .16 }); yy += 12; }
  if (o.title) { yy += 34; T(ctx, o.title, 0, yy, { size: 34, serif: true, col: P.cream, align: 'center' }); yy += 6; }
  lines.forEach((ln) => { yy += 26; T(ctx, ln, 0, yy, { size: 15, weight: 600, col: INK.sub, align: 'center', spacing: .12 }); });
  ctx.restore();
}
// pillBottle(ctx, x, y, h, t, o): a pill bottle (cream body, steel cap, a label band, three pill marks), (x, y) bottom centre. o { a, rot, label }
export function pillBottle(ctx, x, y, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = h * .56, cap = h * .2, neck = h * .06;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); if (o.sq) ctx.scale(1 + o.sq * .12, 1 - o.sq * .12);
  ctx.fillStyle = rgba(P.night0, .45); ctx.beginPath(); ctx.ellipse(w * .1, 4, w * .62, w * .08, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, 0, [[0, PAPER.lit], [.55, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(-w / 2, -h + cap + neck, w, h - cap - neck, [w * .12, w * .12, w * .08, w * .08]); ctx.fill();
  ctx.fillStyle = PAPER.edge; ctx.fillRect(-w * .38, -h + cap, w * .76, neck + 2);
  ctx.fillStyle = lin(ctx, -w * .45, 0, w * .45, 0, [[0, STEEL.lit], [.5, STEEL.base], [1, STEEL.shade]]); ctx.beginPath(); ctx.roundRect(-w * .45, -h, w * .9, cap, 6); ctx.fill();
  ctx.fillStyle = rgba(STEEL.shade, .5); for (let i = 1; i < 8; i++) ctx.fillRect(-w * .45 + i * w * .9 / 8, -h + 4, 2, cap - 8);
  const ly = -h * .62, lh = h * .34; ctx.fillStyle = mixHex(PAPER.lit, '#ffffff', .3); ctx.fillRect(-w / 2, ly, w, lh); ctx.fillStyle = CAPS.base; ctx.fillRect(-w / 2, ly + lh - 8, w, 8);
  if (o.label) { const ls = o.label.split('\n'); ls.forEach((ln, i) => T(ctx, ln, 0, ly + 30 + i * h * .07, { size: Math.max(9, h * .055), weight: 700, col: PAPER.ink, align: 'center', spacing: .1 })); }
  for (let i = 0; i < 3; i++) K.capsule(ctx, -w * .22 + i * w * .22, ly + lh - 30, w * .17, -.5 + i * .4, t, { flat: true });
  ctx.restore();
}
// figureGlyph(ctx, x, y, s, col, a): one small upright figure (the unit chart glyph), (x, y) feet
export function figureGlyph(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, y - s * .8, s * .15, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .6, x, y - s * .61); ctx.quadraticCurveTo(x + s * .19, y - s * .6, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// heart(ctx, x, y, s, t, o): a flat heart icon (amber/gold, never red), centred; o { a, beat }
export function heart(ctx, x, y, s, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const b = 1 + (o.beat ?? 1) * .04 * Math.max(0, Math.sin(t * 5.2)) ** 8;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(b, b);
  halo(ctx, 0, 0, s * 1.6, .35, rgba(AMBER.base, 1), AMBER.core);
  ctx.beginPath(); ctx.moveTo(0, s * .42); ctx.bezierCurveTo(-s * .9, -s * .12, -s * .5, -s * .78, 0, -s * .32); ctx.bezierCurveTo(s * .5, -s * .78, s * .9, -s * .12, 0, s * .42); ctx.closePath();
  ctx.fillStyle = lin(ctx, -s * .5, -s * .5, s * .5, s * .5, [[0, AMBER.lit], [.6, AMBER.base], [1, AMBER.shade]]); ctx.fill();
  ctx.restore();
}
// recordCard(ctx, x, y, w, o): a small health-record card (cream, ink lines, a little heartbeat line), centre (x, y). o { a, rot, mine (your yellow mark 0..1) }
export function recordCard(ctx, x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0 || w <= 0) return; const h = w * .68;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-w / 2 + w * .05, -h / 2 + w * .07, w, h);
  ctx.fillStyle = lin(ctx, -w / 2, -h / 2, w / 2, h / 2, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = rgba(PAPER.ink, .7); ctx.lineWidth = Math.max(1, w * .03); ctx.beginPath(); ctx.moveTo(-w * .38, 0); ctx.lineTo(-w * .14, 0); ctx.lineTo(-w * .06, -h * .26); ctx.lineTo(w * .04, h * .2); ctx.lineTo(w * .12, 0); ctx.lineTo(w * .38, 0); ctx.stroke();
  ctx.fillStyle = rgba(PAPER.ink2, .45); ctx.fillRect(-w * .38, -h * .34, w * .4, Math.max(1, h * .07)); ctx.fillRect(-w * .38, h * .26, w * .6, Math.max(1, h * .06));
  const m = clamp(o.mine ?? 0); if (m > 0) { halo(ctx, w * .32, -h * .26, w * .5 * m, .6 * m, rgba(P.coat, 1), '#fff2c4'); ctx.fillStyle = P.coat; ctx.beginPath(); ctx.arc(w * .32, -h * .26, w * .09 * m, 0, 7); ctx.fill(); }
  ctx.restore();
}
// tickBox(ctx, x, y, s, u, col): a box with a tick drawn on u
export function tick(ctx, x, y, s, u, col = GOLD.lit, lw) {
  if (u <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw ?? s * .18; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const p0 = [x - s * .42, y], p1 = [x - s * .12, y + s * .3], p2 = [x + s * .48, y - s * .38], L1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), L2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), d = expoOut(clamp(u)) * (L1 + L2);
  ctx.beginPath(); ctx.moveTo(...p0); if (d <= L1) ctx.lineTo(lerp(p0[0], p1[0], d / L1), lerp(p0[1], p1[1], d / L1)); else { ctx.lineTo(...p1); ctx.lineTo(lerp(p1[0], p2[0], (d - L1) / L2), lerp(p1[1], p2[1], (d - L1) / L2)); } ctx.stroke(); ctx.restore();
}
// scribble(ctx, x, y, w, u, col, seed): a hand signature drawing itself on u
export function scribble(ctx, x, y, w, u, col = PAPER.ink, seed = 3) {
  if (u <= 0) return; const r = prng(seed), n = 46, pts = []; for (let i = 0; i <= n; i++) { const p = i / n; pts.push([x + w * p, y + Math.sin(p * 17 + r() * .6) * w * .07 * (1 - p * .4) - Math.sin(p * 4.2) * w * .04]); }
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const m = Math.max(1, Math.floor(n * clamp(u))); pts.slice(0, m + 1).forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); ctx.restore();
}
// panel(ctx, x, y, w, h, o): a dark night-blue panel (a rebuilt web page / plate), o { a, rim, r }
export function panel(ctx, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .55); ctx.beginPath(); ctx.roundRect(x + 12, y + 18, w, h, o.r ?? 16); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x, y + h, [[0, o.top || NIGHT.c], [1, o.bot || NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 16); ctx.fill();
  ctx.strokeStyle = rgba(o.rim || STEEL.base, .5); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
// paper(ctx, x, y, w, h, o): a cream paper sheet with a soft shadow. o { a, rot, r }
export function paper(ctx, x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, o.r ?? 6); ctx.fill();
  ctx.fillStyle = lin(ctx, x, y, x + w, y + h, [[0, PAPER.lit], [.65, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(x, y, w, h, o.r ?? 6); ctx.fill(); ctx.restore();
}
// twoBars(ctx, t, o): two horizontal bars from one zero line (dataviz: one hue, direct labels above each bar, value at the bar end, source
//   line small). o { x (zero line), y (first bar centre), gap, th, L (px for max), max, rows: [{ label, v, v2 (range end, lighter), text, sub, u, col }], a, col }
export function twoBars(ctx, t, o = {}) {
  const x = o.x ?? 520, y = o.y ?? 420, gap = o.gap ?? 150, th = o.th ?? 46, L = o.L ?? 1000, col = o.col || STEEL.lit; if ((o.a ?? 1) <= 0) return [];
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; const res = [];
  const z = clamp(Math.max(0, ...o.rows.map((r) => r.u ?? 1)) * 3); if (z > 0) { ctx.fillStyle = rgba(INK.sub, .55 * z); ctx.fillRect(x - 1, y - gap * .5 - 10, 2, gap * o.rows.length); }
  o.rows.forEach((r, i) => {
    const yy = y + i * gap, u = r.u ?? 1; if (u <= 0) { res.push([x, yy, 0]); return; } const c = r.col || col, len = L * r.v / o.max * expoOut(u), len2 = r.v2 ? L * r.v2 / o.max * expoOut(u) : 0;
    caps(ctx, r.label, x + 4, yy - th / 2 - 16, clamp(u * 3) * (r.la ?? 1), { size: 21, col: P.cream, spacing: .14 });
    if (len2 > len) { ctx.fillStyle = rgba(c, .4); ctx.beginPath(); ctx.roundRect(x + 2, yy - th / 2, len2, th, [0, 5, 5, 0]); ctx.fill(); }
    ctx.fillStyle = lin(ctx, x, yy - th / 2, x, yy + th / 2, [[0, mixHex(c, '#ffffff', .25)], [1, c]]); ctx.beginPath(); ctx.roundRect(x + 2, yy - th / 2, Math.max(2, len), th, [0, 5, 5, 0]); ctx.fill();
    const ex = x + Math.max(len, len2) + 24;
    if (r.text) T(ctx, r.text, ex, yy + th * .32, { size: r.size ?? 54, serif: true, col: P.cream, a: span(u, .45, 1) * (r.la ?? 1) });
    if (r.sub) caps(ctx, r.sub, ex + 4 + (r.text ? measure(r.text, r.size ?? 54, true) + 16 : 0), yy + th * .22, span(u, .6, 1) * (r.la ?? 1), { size: 17, col: INK.sub, spacing: .12 });
    res.push([x, yy, Math.max(len, 2)]);
  });
  ctx.restore(); return res;
}
// funnel(ctx, x, y, R, r, t, o): a bottleneck seen from above: a wide round hopper narrowing to a round mouth (r). o { u 0..1 (opens), a }
export function funnel(ctx, x, y, R, r, t, o = {}) {
  const u = clamp(o.u ?? 1); if (u <= 0) return; const e = expoOut(u), RR = lerp(r, R, e);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.arc(x + 10, y + 16, RR + 14, 0, 7); ctx.fill();
  ctx.fillStyle = rad(ctx, x, y, RR + 14, [[0, '#05081c'], [r / (RR + 14), NIGHT.a], [.7, mixHex(NIGHT.c, STEEL.deep, .4)], [1, mixHex(NIGHT.d, STEEL.shade, .35)]]); ctx.beginPath(); ctx.arc(x, y, RR + 14, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .75); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, RR + 12, 0, 7); ctx.stroke();
  for (let i = 1; i < 4; i++) { ctx.strokeStyle = rgba(STEEL.base, .12); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, lerp(r, RR, i / 4), 0, 7); ctx.stroke(); }
  // the mouth: a dark hole with a lit lip
  ctx.fillStyle = '#03050f'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.restore();
}
// mouth(ctx, x, y, r): just the mouth (the cut frame of MR 1: the round mouth at (960, 470), r 90)
export function mouth(ctx, x, y, r) { ctx.save(); ctx.fillStyle = '#03050f'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .85); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); }
// roundBox(ctx, x, y, r, h, t, o): a round archive box (a hat box) seen from above at an angle: (x, y) centre of the lid, r its radius, h body
//   height, o { tilt (ry / r: 1 = straight down, .4 = at an angle), lid 0..1 (the lid lifts and swings back), glow, a, label }
export function roundBox(ctx, x, y, r, h, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const ty = clamp(o.tilt ?? .42, .05, 1), ry = r * ty, bh = h * Math.sqrt(1 - ty * ty), lid = clamp(o.lid ?? 0), lh = r * .16 * Math.sqrt(1 - ty * ty);
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x + r * .1, y + bh + ry * .3, r * 1.08, ry * 1.05, 0, 0, 7); ctx.fill();
  // body
  ctx.fillStyle = lin(ctx, x - r, 0, x + r, 0, [[0, mixHex(PAPER.edge, GOLD.shade, .35)], [.35, PAPER.body], [.7, PAPER.edge], [1, mixHex(PAPER.edge, P.night0, .45)]]);
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r, y + bh); ctx.ellipse(x, y + bh, r, ry, 0, Math.PI, 0, true); ctx.lineTo(x + r, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.shade, .55); ctx.beginPath(); ctx.moveTo(x - r, y + bh * .55); ctx.ellipse(x, y + bh * .55, r, ry, 0, Math.PI, 0, true); ctx.lineTo(x + r, y + bh * .55 + 14); ctx.ellipse(x, y + bh * .55 + 14, r, ry, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
  if (o.label && bh > 30) T(ctx, o.label, x, y + bh * .55 + ry + 44, { size: Math.max(10, r * .13), weight: 700, col: PAPER.ink, align: 'center', spacing: .22, a: clamp((bh - 30) / 60) });
  // the open top (inside, lit) once the lid moves
  if (lid > 0) { ctx.fillStyle = mixHex('#2a1c10', CAPS.deep, .35 * lid); ctx.beginPath(); ctx.ellipse(x, y, r * .97, ry * .97, 0, 0, 7); ctx.fill(); halo(ctx, x, y - ry * .2, r * 1.3, .5 * lid * (o.glow ?? 1), rgba(CAPS.lit, 1), CAPS.core); }
  // the lid: lifts and swings back (up and to the right)
  const lx = x + r * .55 * sineIO(lid), ly = y - lerp(0, r * 1.25, sineIO(lid)), lry = ry * lerp(1, .55, sineIO(lid)), lrot = .22 * sineIO(lid);
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(lrot);
  ctx.fillStyle = mixHex(PAPER.edge, GOLD.shade, .3); ctx.beginPath(); ctx.moveTo(-r * 1.03, 0); ctx.lineTo(-r * 1.03, lh); ctx.ellipse(0, lh, r * 1.03, lry * 1.03, 0, Math.PI, 0, true); ctx.lineTo(r * 1.03, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rad(ctx, -r * .3, -lry * .4, r * 1.4, [[0, PAPER.lit], [.7, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.03, lry * 1.03, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.shade, .45); ctx.lineWidth = Math.max(1.5, r * .02); ctx.beginPath(); ctx.ellipse(0, 0, r * .82, lry * .82, 0, 0, 7); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
// weight(ctx, x, y, w, word, t, o): a hanging iron weight with a word on it, hung from (x, y) on a cord of length o.cord. o { a, swing }
export function weight(ctx, x, y, w, word, t, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const cord = o.cord ?? 120, h = w * .62, ang = (o.swing ?? 0) * Math.sin(t * 1.7 + x);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang);
  ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, cord); ctx.stroke();
  ctx.strokeStyle = STEEL.base; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, cord + 10, 14, Math.PI * 1.1, Math.PI * 1.9 + Math.PI); ctx.stroke();
  ctx.translate(0, cord + 18);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.moveTo(-w * .32 + 8, 12); ctx.lineTo(w * .32 + 8, 12); ctx.lineTo(w * .5 + 8, h + 12); ctx.lineTo(-w * .5 + 8, h + 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, -w / 2, 0, w / 2, h, [[0, mixHex(STEEL.shade, NIGHT.d, .2)], [.5, mixHex(STEEL.deep, NIGHT.c, .3)], [1, NIGHT.a]]); ctx.beginPath(); ctx.moveTo(-w * .32, 0); ctx.lineTo(w * .32, 0); ctx.lineTo(w * .5, h); ctx.lineTo(-w * .5, h); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(STEEL.lit, .55); ctx.lineWidth = 2; ctx.stroke();
  T(ctx, word, 0, h * .66, { size: w * .17, weight: 700, col: P.cream, align: 'center', spacing: .16 });
  ctx.restore();
}
