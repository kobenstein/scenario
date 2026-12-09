// Film 81 · B1 helpers (c02–c04), built on lib/f81_kit.mjs (the kit stays untouched). Pure functions of t, no setTransform.
//   sayLine      a serif line whose words rise on their spoken times (same as c01)
//   glyph        one small upright figure glyph (the unitGrid figure, free size / colour)
//   PYR / pyramid the staffing pyramid (1 · 3 · 5 · 7 · 9 figures, seniors on top, beginners at the base), returns the figure points
//   deskGlyph    a tiny desk with chair and lamp (a unit glyph: 1 desk = 100 jobs), empty or occupied
//   firmIcon     a tiny company building (a unit glyph: 1 icon = 1 firm)
//   arrowBand    a thick flow arrow (IN / OUT flows of a company), particles running along it
//   mic          a flat studio microphone on a stand (the podcast plate)
//   MEMO / memo  the rebuilt Meta memo (base doc(), exact quote fragments only, filler bars elsewhere)
//   ringToLineFn a carrier: a round object of A flattens into a horizontal line, B opens in a slot around that line
import * as K from './f81_kit.mjs';
const { P, W, H, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, measure, caps, GOLD, STEEL, CYAN, NIGHT, INK, PAPER } = K;

export function sayLine(ctx, t, words, x, y, size, o = {}) {
  const ws = words.map(([w]) => measure(w + ' ', size, true)), tot = ws.reduce((a, b) => a + b, 0) - measure(' ', size, true);
  let xx = o.align === 'center' ? x - tot / 2 : o.align === 'right' ? x - tot : x; const out = o.out ?? 1;
  words.forEach(([w, tw, warm], i) => { const u = span(t, tw - .1, tw + .35) * out; if (u > 0) big(ctx, [[w, warm ?? 0]], xx, y, size, u); xx += ws[i]; });
}

// glyph(ctx, x, y, s, col, a): (x, y) = feet, s = height
export function glyph(ctx, x, y, s, col, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(x, y - s * .78, s * .16, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .44); ctx.quadraticCurveTo(x - s * .19, y - s * .58, x, y - s * .59); ctx.quadraticCurveTo(x + s * .19, y - s * .58, x + s * .2, y - s * .44); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// the staffing pyramid: rows of 1 · 3 · 5 · 7 · 9 upright figures; PYR.tri = its outline (apex, base right, base left)
export const PYR = { x: 960, gy: 790, dx: 84, dy: 96, s: 72, rows: [1, 3, 5, 7, 9], tri: [[960, 292], [1390, 822], [530, 822]] };
export const pyrPts = (() => { const out = []; PYR.rows.forEach((n, r) => { for (let c = 0; c < n; c++) out.push({ r, c, x: PYR.x + (c - (n - 1) / 2) * PYR.dx, y: PYR.gy - (PYR.rows.length - 1 - r) * PYR.dy, s: PYR.s * (1.12 - r * .05) }); }); return out; })();
// pyramid(ctx, t, o): o { build 0..1 (rows appear top → base), style(p, i) → { col, a, lift } , outline 0..1, a }
export function pyramid(ctx, t, o = {}) {
  const b = o.build ?? 1; ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  const ol = o.outline ?? 0;
  if (ol > 0) { ctx.strokeStyle = rgba(GOLD.lit, .5 * ol); ctx.lineWidth = 3; ctx.beginPath(); PYR.tri.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); }
  pyrPts.forEach((p, i) => {
    const k = expoOut(clamp(b * 6 - p.r * 1.1 - p.c * .06)); if (k <= 0) return;
    const st = o.style ? o.style(p, i) : {}, col = st.col || mixHex(INK.sub, P.cream, .35);
    if (st.glow) K.halo(ctx, p.x, p.y - p.s * .5, p.s * 1.3, .25 * st.glow, rgba(GOLD.lit, 1), GOLD.core);
    glyph(ctx, p.x + K.drift(t, 1.2, i), p.y - (1 - k) * 14 - (st.lift || 0), p.s, col, k * (st.a ?? 1));
  });
  ctx.restore(); return pyrPts;
}

// deskGlyph(ctx, x, y, s, o): a tiny desk (top + two legs), a chair, a lamp; (x, y) = floor centre, s = desk width. o { lamp 0..1, who, a, col }
export function deskGlyph(ctx, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const lamp = o.lamp ?? 1, h = s * .5;
  ctx.save(); ctx.globalAlpha *= a;
  if (lamp > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x - s * .25, y - h, s * .7, [[0, rgba(o.col || GOLD.lit, .3 * lamp)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - s, y - h - s * .7, s * 2, s * 1.4); ctx.restore(); }
  if (o.who) glyph(ctx, x + s * .1, y - h * .2, s * 1.15, o.who, 1);
  else { ctx.fillStyle = mixHex(NIGHT.edge, STEEL.shade, .75); ctx.fillRect(x + s * .38, y - h * 1.05, s * .1, h * .7); ctx.fillRect(x + s * .3, y - h * .42, s * .26, s * .06); ctx.fillRect(x + s * .42, y - h * .42, s * .04, h * .42); }   // the pulled-out chair
  ctx.fillStyle = mixHex(STEEL.shade, STEEL.base, .35); ctx.fillRect(x - s / 2, y - h, s, s * .08); ctx.fillRect(x - s * .44, y - h, s * .06, h); ctx.fillRect(x + s * .2, y - h, s * .06, h);
  ctx.strokeStyle = mixHex(NIGHT.edge, GOLD.shade, .4); ctx.lineWidth = Math.max(1.2, s * .035); ctx.beginPath(); ctx.moveTo(x - s * .36, y - h); ctx.lineTo(x - s * .3, y - h - s * .3); ctx.lineTo(x - s * .18, y - h - s * .34); ctx.stroke();
  if (lamp > 0) { ctx.fillStyle = rgba(GOLD.core, lamp); ctx.beginPath(); ctx.arc(x - s * .18, y - h - s * .3, Math.max(1.6, s * .06), 0, 7); ctx.fill(); }
  ctx.restore();
}

// firmIcon(ctx, x, y, s, o): a small flat company building (x, y = ground centre, s = height); o { col, a, rim (cyan rim 0..1), win (lit windows 0..1) }
export function firmIcon(ctx, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const w = s * .72, col = o.col || mixHex(STEEL.shade, INK.sub, .3);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2, y - s, w, s, 2); ctx.fill();
  ctx.fillStyle = rgba(o.winCol || GOLD.lit, .25 + .6 * (o.win ?? .4)); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) ctx.fillRect(x - w * .3 + c * w * .36, y - s * .86 + r * s * .26, w * .22, s * .13);
  if ((o.rim ?? 0) > 0) { ctx.strokeStyle = rgba(CYAN.body, o.rim); ctx.lineWidth = 2.5; ctx.shadowColor = rgba(CYAN.body, .8); ctx.shadowBlur = 10; ctx.beginPath(); ctx.roundRect(x - w / 2 - 5, y - s - 5, w + 10, s + 10, 4); ctx.stroke(); }
  ctx.restore();
}

// arrowBand(ctx, t, x0, x1, y, th, col, o): a flow arrow left → right (x0 < x1) of thickness th with an arrow head and running particles. o { a, u (drawn), rate }
export function arrowBand(ctx, t, x0, x1, y, th, col, o = {}) {
  const u = o.u ?? 1, a = o.a ?? 1; if (u <= 0 || a <= 0) return; const xe = lerp(x0, x1, sineIO(u)), hd = Math.max(16, th * .9);
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(col, .55); ctx.fillRect(x0, y - th / 2, Math.max(0, xe - x0 - hd * .6), th);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(xe, y); ctx.lineTo(xe - hd, y - Math.max(th, 14) * .9); ctx.lineTo(xe - hd, y + Math.max(th, 14) * .9); ctx.closePath(); ctx.fill();
  const n = Math.max(1, Math.round(th / 4)); ctx.fillStyle = rgba(K.P.core1, .85);
  for (let i = 0; i < n * 3; i++) { const ph = (t * (o.rate ?? .45) + i / (n * 3) + (i * 37 % 11) / 30) % 1, px = lerp(x0, xe - hd, ph), py = y + ((i * 53 % 17) / 17 - .5) * th * .7; ctx.globalAlpha = a * Math.sin(Math.PI * ph) * .9; ctx.fillRect(px, py - 1.5, 8, 3); }
  ctx.restore();
}

// mic(ctx, x, y, s, col): a flat studio microphone on a short stand, (x, y) = foot
export function mic(ctx, x, y, s, col = STEEL.lit) {
  ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = s * .05; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * .55); ctx.stroke(); ctx.fillRect(x - s * .22, y - s * .03, s * .44, s * .05);
  ctx.beginPath(); ctx.roundRect(x - s * .13, y - s * 1.05, s * .26, s * .46, s * .13); ctx.fill();
  ctx.fillStyle = rgba(NIGHT.a, .5); for (let i = 0; i < 4; i++) ctx.fillRect(x - s * .1, y - s * .95 + i * s * .07, s * .2, s * .02);
  ctx.beginPath(); ctx.strokeStyle = rgba(col, .7); ctx.arc(x, y - s * .72, s * .2, .1, Math.PI - .1); ctx.stroke();
  ctx.restore();
}

// the rebuilt Meta memo (April 23, 2026; Janelle Gale, Head of People). Only the two quoted fragments are real text; every other line is a filler bar.
export const MEMO = { head: 'META · MEMO TO EMPLOYEES', title: 'From Janelle Gale, Head of People', date: 'APRIL 23, 2026', lines: [null, null, null, '… offset the other investments we’re making.', null, null, 'This is not an easy tradeoff.', null] };
export const memo = (ctx, t, o) => K.doc(ctx, t, { ...MEMO, size: 30, titleSize: 34, seed: 81, ...o });

// ringToLineFn(from, to): carrier. from(t) → [x, y, r] a round object of A; to = [x0, x1, y] a horizontal line of B (a title rule).
// The ring flattens into the line (its colour turns from cyan to the paper's ink-gold), then B opens in a slot around it.
export const ringToLineFn = (from, to, o = {}) => (ctx, u, dA, dB, t) => {
  const [cx, cy, r] = typeof from === 'function' ? from(t) : from, [x0, x1, ly] = to, e1 = quartIO(span(u, 0, .55)), e2 = quartIO(span(u, .4, 1));
  dA(ctx);
  const hh = lerp(0, H * 2.2, e2);
  if (hh > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, ly - hh * .5, W, hh); ctx.clip(); dB(ctx); ctx.restore(); }
  const x = lerp(cx, (x0 + x1) / 2, e1), y = lerp(cy, ly, e1), rx = lerp(r, (x1 - x0) / 2, e1), ry = Math.max(.5, lerp(r, 0, e1)), fade = 1 - span(u, .75, 1);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(mixHex(CYAN.body, o.col || GOLD.lit, e1), .95 * fade); ctx.lineWidth = 3.5; ctx.shadowColor = rgba(CYAN.body, .7 * (1 - e1)); ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.stroke(); ctx.restore();
};
