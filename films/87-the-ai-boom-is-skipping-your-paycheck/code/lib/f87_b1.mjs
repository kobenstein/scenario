// Film 87 · B1 helpers (c02-c04). Built on lib/f87_kit.mjs; nothing here edits the kit. Pure functions of t, seeded randomness only.
//   glowLine / cutPts / resample / along   polylines of light (as in c01, which keeps them private)
//   stream(ctx, t, pts, o)                 the GOLD STREAM of growth: a band of light with grains flowing along it (A.10 → A.14)
//   STREAM_SEAM / streamSeam(ctx, t)       the picture at the c02 → c03 hand-over (after C1): ground + the arched stream, nothing else
//   vPlate(ctx, t, T, id, rect, o)         a PORTRAIT clip plate (C1 is a 9:16 Short): the footage (or the placeholder) cover-cropped into a
//                                          9:16 rect, name / role left of it, ORIGINAL FOOTAGE (SOURCE) right of it; the slot times come from
//                                          the timing (audio/slots.json → timing.json), never from constants here
//   kLetterA(ctx, t, o)                   K.kLetter that also fades its blurred glow (the kit's beamGlow sets globalAlpha absolutely,
//                                          so a K faded by ctx.globalAlpha or o.a kept its full glow and vanished in one frame)
//   cabinet · plant · leaf · youngster · miniStub · strip   small parts of the B1 pictures
import * as K from './f87_kit.mjs';
import { clipPlate, CLIPS, hasFootage } from '../scenes/clips.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, T, big, caps, capsW, measure, GOLD, BLUE, CYAN, PAPER, INK, halo, prng } = K;

// ---------------------------------------------------------------- polylines
export function glowLine(ctx, pts, col, w, a = 1, o = {}) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
export const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
export const resample = (L, n = 16) => { const o = []; for (let j = 0; j < L.length - 1; j++) for (let q = 0; q < n; q++) o.push([lerp(L[j][0], L[j + 1][0], q / n), lerp(L[j][1], L[j + 1][1], q / n)]); o.push(L[L.length - 1]); return o; };
// point at arc-length fraction f of a polyline (+ the unit tangent)
export function along(pts, f) {
  let tot = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  let s = clamp(f) * tot; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const k = seg[i] ? s / seg[i] : 0, a = pts[i], b = pts[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), (b[0] - a[0]) / (seg[i] || 1), (b[1] - a[1]) / (seg[i] || 1)]; } s -= seg[i]; }
  return [...pts[pts.length - 1], 1, 0];
}
export const mixPts = (A, B, u) => A.map((p, i) => [lerp(p[0], B[i][0], u), lerp(p[1], B[i][1], u)]);

// ---------------------------------------------------------------- the gold stream (growth): a band + grains that flow along it
// o { w (14), u (draw-on 0..1), a, speed (.09 of the length per s), n (grains), col (GOLD), seed }
export function stream(ctx, t, pts, o = {}) {
  const a = o.a ?? 1, u = clamp(o.u ?? 1); if (a <= 0 || u <= 0 || pts.length < 2) return;
  const col = o.col || GOLD, w = o.w ?? 14, c = cutPts(pts, u);
  glowLine(ctx, c, col.base, w, a * .55);
  glowLine(ctx, c, col.lit, w * .28, a * .8);
  const n = o.n ?? 70, r = prng(o.seed || 87), sp = o.speed ?? .09;
  ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const ph = r(), off = (r() - .5) * w * 1.1, sz = 1.6 + r() * 2.6, f = (ph + t * sp * (.8 + .4 * r())) % 1;
    if (f > u) continue; const [x, y, tx, ty] = along(pts, f), k = Math.sin(Math.PI * Math.min(1, f / Math.max(u, .01)));
    ctx.fillStyle = rgba(col.core, .75 * k); ctx.beginPath(); ctx.arc(x - ty * off, y + tx * off, sz, 0, 7); ctx.fill();
  }
  ctx.restore();
  if (u < 1) { const p = c[c.length - 1]; halo(ctx, p[0], p[1], 60, .7 * a, col.base, col.core); }
}
// the arched stream of A.10 (it flows over your pay stub without touching it) = the hand-over picture c02 → c03
export const streamPts = (arch = 1, x0 = -90, x1 = 2010) => { const o = []; for (let i = 0; i <= 60; i++) { const x = lerp(x0, x1, i / 60); o.push([x, 470 - 175 * arch * Math.exp(-(((x - 960) / 360) ** 2)) + 10 * Math.sin(x * .006 + 1.1)]); } return o; };
export const STREAM_SEAM = { glow: [960, 470, 1000, .42] };
export function streamSeam(ctx, t, o = {}) {
  K.ground(ctx, t, { glow: STREAM_SEAM.glow });
  stream(ctx, t, streamPts(1), { a: 1, w: 16 });
}

// ---------------------------------------------------------------- portrait clip plate (C1 = a vertical Short, 1080×1920 with burned-in captions)
// rect = [x, y, w, h] of the plate on screen (animate it yourself: from the object it opens out of → VRECT → back). The frame (or the
// placeholder) is cover-cropped into it: a native 9:16 frame fits exactly, a 16:9 frame with the Short pillarboxed in the middle shows its
// middle 9:16. lu 0..1 shows the side labels (name, role · year left; ORIGINAL FOOTAGE (SOURCE) right).
export const VRECT = [757, 126, 405, 720];
export function vPlate(ctx, t, Tm, id, rect, lu = 0) {
  const info = CLIPS[id], c = Tm.clip(id) || { start: t, end: t + 1 };
  if (rect[2] < 2) return;
  ctx.save(); ctx.fillStyle = rgba(P.night0, .5 * clamp(rect[2] / 200)); ctx.beginPath(); ctx.roundRect(rect[0] - 6, rect[1] + 12, rect[2] + 12, rect[3] + 14, 12); ctx.fill(); ctx.restore();
  clipPlate(ctx, t, Tm, id, rect, 0, clamp(rect[2] / VRECT[2]));   // 8.12. bug fix: with m = 0 the footage alpha was 0 (C1 showed an empty frame)   // m = 0: the plate sits exactly in rect (the kit's 16:9 slot is not used)
  if (!hasFootage(id) && rect[2] > 160) {
    const [x, y, w, h] = rect, k = span(rect[2], 160, 380);
    ctx.save(); ctx.globalAlpha *= k;
    big(ctx, info.name, x + w / 2, y + h * .44, 44, 1, { align: 'center' });
    T(ctx, 'PLACEHOLDER · ' + id, x + w / 2, y + h * .52, { size: 17, weight: 600, align: 'center', col: P.halo2, spacing: .14 });
    T(ctx, 'VERTICAL FOOTAGE 9:16', x + w / 2, y + h * .52 + 28, { size: 17, weight: 600, align: 'center', col: P.halo2, spacing: .14 });
    ctx.fillStyle = rgba(P.halo2, .6); ctx.fillRect(x + w * .15, y + h * .86, w * .7 * clamp((t - c.start) / (c.end - c.start)), 3);
    ctx.restore();
  }
  if (lu > 0) {
    const [x, y, w, h] = rect, xl = x - 60, yb = y + h * .5;
    big(ctx, info.name, xl, yb, 52, lu, { align: 'right' });
    caps(ctx, [info.role, info.year].join(' · ').toUpperCase(), xl, yb + 44, span(lu, .15, 1), { size: 18, align: 'right', col: P.halo2, spacing: .12 });
    ctx.fillStyle = rgba(P.halo0, rise(lu)); ctx.fillRect(xl + 22, yb - 46, 4, 100 * rise(lu));
    const tag = `ORIGINAL FOOTAGE (${info.src.toUpperCase()})`;
    caps(ctx, 'ORIGINAL FOOTAGE', x + w + 60, yb - 8, span(lu, .25, 1), { size: 18, col: '#ffe7a8', spacing: .12 });
    caps(ctx, info.src.toUpperCase(), x + w + 60, yb + 22, span(lu, .3, 1), { size: 18, col: P.halo2, spacing: .12 });
    void tag;
  }
}

// ---------------------------------------------------------------- small parts
// the small pay stub (as hung at the end of the lower arm in c01): centre (x, y), scale s (1 = 160×90)
export function miniStub(ctx, x, y, s = 1, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-74, -36, 160, 90);
  ctx.fillStyle = PAPER.body; ctx.fillRect(-80, -45, 160, 90); ctx.fillStyle = PAPER.ink; ctx.fillRect(-80, -45, 160, 14);
  ctx.fillStyle = rgba(PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-64, -16 + i * 17, i === 2 ? 70 : 110, 5);
  ctx.restore();
}
// a gold strip of paper (the RAISE line, lifted off the stub): centre (x, y), width w
export function strip(ctx, x, y, w, rot, label, value, a = 1) {
  if (a <= 0) return; const h = w * .13; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  halo(ctx, 0, 0, w * .7, .35, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .4); ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  ctx.fillStyle = K.lin(ctx, -w / 2, 0, w / 2, 0, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(-w / 2, -h / 2, w, h);
  if (label) { T(ctx, label, -w / 2 + w * .06, h * .2, { size: h * .42, weight: 600, col: PAPER.ink, spacing: .1 }); T(ctx, value, w / 2 - w * .06, h * .24, { size: h * .62, serif: true, col: PAPER.ink, align: 'right' }); }
  ctx.restore();
}
// a flat server cabinet with the machine disc in its face; (x, y) = bottom centre, h = height. o.run 0..1 (the disc thinks, rack lights run)
// returns { slot: [x, y] (where paper goes in), out: [x, y] (where boxes come out), disc: [x, y, r] }
export function cabinet(ctx, t, x, y, h, o = {}) {
  const a = o.a ?? 1, w = h * .5, run = clamp(o.run ?? 0), res = { slot: [x, y - h * .9], out: [x + w / 2, y - h * .12], disc: [x, y - h * .58, h * .14] }; if (a <= 0) return res;
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x, y - h * .55, h * 1.1, .18 + .3 * run, CYAN.deep, CYAN.body);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.ellipse(x, y + 4, w * .8, 14, 0, 0, 7); ctx.fill();
  ctx.fillStyle = K.lin(ctx, x - w / 2, y - h, x + w / 2, y, [[0, '#24306a'], [1, '#0f1640']]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, 8); ctx.fill();
  ctx.fillStyle = rgba('#7f93d6', .45); ctx.fillRect(x - w / 2, y - h, w, 2);
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(x - w * .3, y - h * .92, w * .6, h * .03);   // the slot
  const r = prng(o.seed || 11);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) { const on = (Math.sin(t * (2 + r() * 3) * (.4 + run) + r() * 7) > .1 ? 1 : .25); ctx.fillStyle = rgba(CYAN.body, (.25 + .6 * run) * on); ctx.fillRect(x - w * .36 + i * w * .11, y - h * .32 + j * h * .045, w * .05, h * .012); }
  K.machine(ctx, res.disc[0], res.disc[1], res.disc[2], t, { think: .3 + .7 * run });
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(x + w / 2 - 4, y - h * .2, 8, h * .16);       // the out-chute
  ctx.restore(); return res;
}
// a power plant on standby (cooling tower + stack), (x, y) = bottom left, s = height; o.lamp 0..1 (the standby lamp)
export function plant(ctx, t, x, y, s, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#1b2556'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * .2, y - s * .55, x + s * .06, y - s); ctx.lineTo(x + s * .5, y - s); ctx.quadraticCurveTo(x + s * .36, y - s * .55, x + s * .56, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#212c62'; ctx.fillRect(x + s * .5, y - s * .45, s * .55, s * .45); ctx.fillStyle = '#16204e'; ctx.fillRect(x + s * .9, y - s * 1.15, s * .07, s * .7);
  ctx.fillStyle = rgba('#7f93d6', .4); ctx.fillRect(x + s * .5, y - s * .45, s * .55, 2);
  const l = (o.lamp ?? 1) * (.55 + .45 * Math.sin(t * 1.6 + x * .01));
  ctx.fillStyle = mixHex('#2b3670', GOLD.lit, l); ctx.fillRect(x + s * .62, y - s * .3, s * .1, s * .1); halo(ctx, x + s * .67, y - s * .25, s * .35, .35 * l, GOLD.base, GOLD.core);
  ctx.restore();
}
// a calendar leaf: (x, y) centre, w width; month / year strings; o.a, o.flip 0..1 (the page turns over its top edge)
export function leaf(ctx, x, y, w, month, year, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = w * 1.12, f = clamp(o.flip ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0);
  ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(-w / 2 + 8, -h / 2 + 12, w, h);
  const page = (mo, sy) => { ctx.save(); ctx.translate(0, -h / 2); ctx.scale(1, sy); ctx.fillStyle = K.lin(ctx, 0, 0, 0, h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(-w / 2, 0, w, h); ctx.fillStyle = PAPER.ink; ctx.fillRect(-w / 2, 0, w, h * .24);
    T(ctx, mo, 0, h * .17, { size: w * .13, weight: 600, col: PAPER.lit, align: 'center', spacing: .16 }); T(ctx, year, 0, h * .74, { size: w * .36, serif: true, col: PAPER.ink, align: 'center' }); ctx.restore(); };
  page(o.next ?? month, 1);
  if (f < 1) page(month, Math.cos(f * Math.PI / 2) * (f < .5 ? 1 : 1));
  ctx.fillStyle = rgba(PAPER.edge, 1); for (const sx of [-.28, .28]) { ctx.beginPath(); ctx.arc(sx * w, -h / 2 + 4, w * .03, 0, 7); ctx.fill(); }
  ctx.restore();
}
// a young person just starting out: an indigo silhouette with a backpack (person + pack); o.walk phase, o.dir, o.cap (graduate cap 0..1)
export function youngster(ctx, x, y, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const d = o.dir ?? 1; if ((o.glow ?? 1) > 0) halo(ctx, x, y - h * .5, h * .8, .2 * (o.glow ?? 1), P.halo0, P.core1);
  ctx.fillStyle = '#26306a'; ctx.beginPath(); ctx.roundRect(x - d * h * .14 - h * .06, y - h * .74, h * .12, h * .26, h * .04); ctx.fill();
  K.person(ctx, x, y, h, { pose: o.pose || 'stand', walk: o.walk, dir: d, look: o.look, rim: '#8fa8ff' });
  if (o.cap > 0) { ctx.save(); ctx.globalAlpha *= clamp(o.cap); K.icon87(ctx, 'cap', x + d * h * .01, y - h * .96 - (1 - clamp(o.cap)) * 20, h * .26, 0, { col: P.cream }); ctx.restore(); }
  ctx.restore();
}
// a little house for the street that the K becomes (A.35/A.36), (x, y) = bottom centre, s = size, lit 0..1 (gold window)
export function house(ctx, x, y, s, lit = 0, a = 1) {
  if (a <= 0 || s < 1) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#1b2556'; ctx.fillRect(x - s * .45, y - s * .6, s * .9, s * .6); ctx.beginPath(); ctx.moveTo(x - s * .55, y - s * .6); ctx.lineTo(x, y - s); ctx.lineTo(x + s * .55, y - s * .6); ctx.closePath(); ctx.fillStyle = '#141c48'; ctx.fill();
  ctx.fillStyle = lit > 0 ? mixHex('#2a3570', P.halo0, lit) : '#10183e'; ctx.fillRect(x - s * .16, y - s * .44, s * .32, s * .24);
  if (lit > .05) halo(ctx, x, y - s * .32, s * 1.2, .3 * lit, P.halo0, P.core1);
  ctx.restore();
}

// K.kLetter with the glow faded together with the letter (workaround for the kit's absolute globalAlpha in beamGlow)
export function kLetterA(ctx, t, o = {}) { const A = ctx.globalAlpha * (o.a ?? 1); return K.kLetter(ctx, t, { ...o, glow: (o.glow ?? 1) * A }); }
