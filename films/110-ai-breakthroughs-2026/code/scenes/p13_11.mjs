// Film 110 · PLACES 13–11 (9:17–11:10) · builder B. One shot per new image (id = its first row); carriers (MOTION.md §6):
// 14's right dish opens as the round chat bubble on the kid's tablet (13) · portal into the bubble → the question bubble · HARD CUT at
// mid-roll 3: the same bubble at the same spot becomes the tablet screen in the kid's hands · pull back out of that tablet: kid | tutor ·
// pull back into one window of ten schools · iris from a rising bubble → twenty bubbles → two bars · portal into the bars → the exam sheet
// · its dashed equal line opens the stage (lineOpen): tutor and disc the same size · portal into the disc → the draft page; the send ·
// portal into the arriving bubble → the recipe card (12) · pull into a box label on the pharmacy shelf · iris on its ring → the molecule ·
// pull into one well of the plate · iris from a gold well → the bench · portal into the spark's glow → seven flasks · portal into the gold
// liquid → flowing water (11) · portal into the wave's foam → the whirlpool · iris → the drop in the sink · the water line opens the
// formula (lineOpen) · iris on the vortex → ten thousand programs · pull back: the gold-circled breaking point is star 11 (az.mjs A.01).
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f110_kit.mjs';
import { lineOpen } from './common.mjs';
import { wipe, glowPath, gnum, shade, pnAt, capAt, personW, disc } from './p18_14.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, STEEL, clamp, lerp, span, sineIO, quartIO, expoOut, on, live, at, shot, FN, caps, T, rgba,
  mixHex, lin, rad, halo, prng, hash01, back, PULL, PORT, IRIS, CUT, mrPre, scanRing } = K;
const H01 = hash01;

// ======================================================================= private helpers
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
const lerpR = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
// a warm night room: wall, a window onto the night city (o.win), a lamp (o.lamp)
function room(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, -300, 0, 900, [[0, o.top || '#0b1036'], [1, o.bot || '#1a1d50']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  if (o.win) { const [x, y, w, h] = o.win; ctx.fillStyle = '#060a26'; ctx.fillRect(x - 12, y - 12, w + 24, h + 24); ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#0a1440'], [1, '#1d2a6a']]); ctx.fillRect(x, y, w, h);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); for (let i = 0; i < 14; i++) { const bx = x + i * w / 13 - 10, bh = 40 + H01(1301 + i + x) * h * .55; ctx.fillStyle = '#0a0f30'; ctx.fillRect(bx, y + h - bh, w / 13 + 4, bh);
      for (let k = 0; k < 5; k++) if (H01(i * 7 + k + x) > .55) { ctx.fillStyle = rgba(AMBER.lit, .55); ctx.fillRect(bx + 6, y + h - bh + 8 + k * 14, 4, 5); } } ctx.restore();
    ctx.fillStyle = '#060a26'; ctx.fillRect(x + w / 2 - 5, y, 10, h); ctx.fillRect(x, y + h / 2 - 5, w, 10); }
  if (o.lamp) halo(ctx, o.lamp[0], o.lamp[1], o.lamp[2] ?? 620, o.lamp[3] ?? .32, AMBER.base, AMBER.lit);
}
function table(ctx, x0, x1, y, o = {}) { ctx.fillStyle = o.col || '#241c44'; ctx.fillRect(x0, y, x1 - x0, 22); ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(x0, y, x1 - x0, 2); ctx.fillStyle = '#120f2a'; ctx.fillRect(x0 + 30, y + 22, 18, o.leg ?? 200); ctx.fillRect(x1 - 48, y + 22, 18, o.leg ?? 200); }
const kid = (ctx, x, y, h, o = {}) => personW(ctx, x, y, h, { pose: 'sit', dir: 1, look: .2, ...o });
// a tablet seen from the front: R = its screen; o.glow, o.content(ctx, R)
function tabletF(ctx, R, t, o = {}) {
  const [x, y, w, h] = R, m = o.m ?? Math.max(8, w * .045); ctx.fillStyle = '#070a24'; rr(ctx, x - m, y - m, w + 2 * m, h + 2 * m, m * 1.6); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .2); ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); rr(ctx, x, y, w, h, m * .6); ctx.clip(); ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, '#13205c'], [1, '#0d1746']]); ctx.fillRect(x, y, w, h); if (o.content) o.content(ctx, R); ctx.restore();
  halo(ctx, x + w / 2, y + h / 2, Math.max(w, h) * .9, .16 * (o.glow ?? 1), '#6f8fe0', CYAN.core);
}
// a chat bubble: rounded rect with a tail at the bottom (side -1 left, 1 right); tail 0..1
function bubblePath(R, r, tail = 1, side = -1) {
  const [x, y, w, h] = R, p = new Path2D(); r = Math.max(0, Math.min(r, w / 2, h / 2)); p.roundRect(x, y, w, h, r);
  if (tail > .01) { const bx = side < 0 ? x + Math.min(w * .18, 120) : x + w - Math.min(w * .18, 120), tw = Math.min(46, w * .1) * tail, th = Math.min(60, h * .3) * tail;
    p.moveTo(bx - tw / 2, y + h - 1); p.lineTo(bx + side * tw * .1 - side * tw * .9 * 0, y + h + th); p.lineTo(bx + tw / 2, y + h - 1); p.closePath(); }
  return p;
}
function chatBubble(ctx, R, o = {}) {
  const p = bubblePath(R, o.r ?? Math.min(R[3] * .3, 60), o.tail ?? 1, o.side ?? -1); ctx.fillStyle = o.fill || rgba(NIGHT.b, .96); ctx.fill(p, 'nonzero');
  ctx.strokeStyle = o.stroke || rgba(P.cream, .85); ctx.lineWidth = o.lw ?? 3; ctx.stroke(p); return p;
}
function chatLines(ctx, x, y, w, k, o = {}) {   // three message lines (no words), drawn in by k
  const n = o.n ?? 3, gap = o.gap ?? 22, th = o.th ?? 7; for (let i = 0; i < n; i++) { const kk = clamp(k * n - i); if (kk <= 0) continue; ctx.fillStyle = o.col || rgba(P.cream, .8); ctx.fillRect(x, y + i * gap, w * (i === n - 1 ? .55 : .92) * sineIO(kk), th); }
}
function typing(ctx, x, y, s, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 3; i++) { const b = Math.max(0, Math.sin(t * 6 - i * .9)); ctx.fillStyle = rgba(P.cream, a * (.45 + .55 * b)); ctx.beginPath(); ctx.arc(x + (i - 1) * s * 2.6, y - b * s * .7, s, 0, 7); ctx.fill(); } }
function cursor(ctx, x, y, h, t, a = 1) { if (a <= 0) return; const on2 = (t * 1.6) % 1 < .6 ? 1 : .15; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, a * on2); ctx.fillRect(x, y - h / 2, Math.max(3, h * .09), h); halo(ctx, x, y, h * .9, .35 * a * on2, CYAN.body, CYAN.core); ctx.restore(); }
function pie(ctx, x, y, r, n, k, o = {}) {   // a fraction as a pie (no digits): n slices, k of them gold; o.dash for the empty answer
  ctx.save(); ctx.lineWidth = o.lw ?? 4; if (o.dash) ctx.setLineDash([12, 10]); ctx.strokeStyle = rgba(P.cream, o.a ?? .9);
  for (let i = 0; i < k; i++) { ctx.fillStyle = rgba(GOLD.base, .9); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2 + i / n * Math.PI * 2, -Math.PI / 2 + (i + 1) / n * Math.PI * 2); ctx.closePath(); ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); if (!o.dash) for (let i = 0; i < n; i++) { const q = -Math.PI / 2 + i / n * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(q) * r, y + Math.sin(q) * r); ctx.stroke(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the schools (13.07)
const SCH = (i) => 105 + i * 190, SCHW = 160, WIN13 = [SCH(4) + 64, 590, 30, 40];
function school(ctx, x, t, lit) {
  const y0 = 560, y1 = 760; ctx.fillStyle = '#141b4e'; ctx.fillRect(x, y0, SCHW, y1 - y0); ctx.fillStyle = '#0c1240'; ctx.beginPath(); ctx.moveTo(x - 12, y0 + 4); ctx.lineTo(x + SCHW / 2, y0 - 66); ctx.lineTo(x + SCHW + 12, y0 + 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#10174a'; ctx.fillRect(x + SCHW / 2 - 14, y0 - 104, 28, 44); ctx.beginPath(); ctx.moveTo(x + SCHW / 2 - 20, y0 - 102); ctx.lineTo(x + SCHW / 2, y0 - 128); ctx.lineTo(x + SCHW / 2 + 20, y0 - 102); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(GOLD.base, .35 + .5 * lit); ctx.beginPath(); ctx.arc(x + SCHW / 2, y0 - 84, 6, 0, 7); ctx.fill();
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const wx = x + 20 + c * 44, wy = y0 + 30 + r * 70, k = clamp(lit * 1.4 - (r * 3 + c) * .06); ctx.fillStyle = mixHex('#0a0f30', '#ffd9a0', .85 * k); ctx.fillRect(wx, wy, 30, 40); if (k > 0) halo(ctx, wx + 15, wy + 20, 34, .25 * k, AMBER.base, AMBER.lit); }
  ctx.fillStyle = '#2a1e3c'; ctx.fillRect(x + SCHW / 2 - 14, y1 - 50, 28, 50);
}
// ---------------------------------------------------------------- the molecule (12.03), the plate (12.05), the bench (12.08), flasks (12.10)
function atom(ctx, x, y, r, a = 1, o = {}) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rad(ctx, x - r * .3, y - r * .3, r * 1.3, [[0, o.core || '#fffaf0'], [1, o.col || '#d9cfb4']]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(o.rim || GOLD.base, .9); ctx.lineWidth = Math.max(2, r * .1); ctx.stroke(); ctx.restore(); }
function bond(ctx, a, b, w = 7, col = P.cream, al = .9) { ctx.strokeStyle = rgba(col, al); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); }
function scissors(ctx, x, y, s, open, ang) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); for (const sg of [-1, 1]) { ctx.save(); ctx.rotate(sg * open * .5); ctx.fillStyle = lin(ctx, 0, -s * .1, 0, s * .1, [[0, STEEL.lit], [1, STEEL.shade]]);
    ctx.beginPath(); ctx.moveTo(-s * .05, 0); ctx.lineTo(-s * 1.15, -sg * s * .05); ctx.lineTo(-s * 1.2, sg * s * .02); ctx.lineTo(0, sg * s * .09); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = STEEL.base; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.ellipse(s * .42, sg * s * .2, s * .26, s * .16, sg * .3, 0, 7); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = STEEL.core; ctx.beginPath(); ctx.arc(0, 0, s * .06, 0, 7); ctx.fill(); ctx.restore();
}
const PL = { x0: 500, y0: 236, p: 40, c: 24, r: 16 }, wellAt = (c, r) => [PL.x0 + c * PL.p, PL.y0 + r * PL.p];
const GOODW = [[15, 9], [6, 3], [19, 13], [3, 11], [11, 1], [21, 5]], isGood = (c, r) => GOODW.some(([a, b]) => a === c && b === r);
function bottle(ctx, x, y, s, t, o = {}) {   // a reagent bottle on the bench: dark glass, a cream label with a small ink mark
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.fillStyle = lin(ctx, -s * .5, 0, s * .5, 0, [[0, '#1a2458'], [.6, '#2c3a7a'], [1, '#141c4c']]); rr(ctx, -s * .5, -s * 1.5, s, s * 1.5, s * .16); ctx.fill();
  ctx.fillStyle = '#121a48'; ctx.fillRect(-s * .2, -s * 1.85, s * .4, s * .38); ctx.fillStyle = PAPER.body; ctx.fillRect(-s * .4, -s * 1.05, s * .8, s * .55); ctx.fillStyle = PAPER.ink;
  if (o.mark === 0) { ctx.beginPath(); ctx.arc(0, -s * .78, s * .14, 0, 7); ctx.fill(); } else { ctx.beginPath(); ctx.moveTo(0, -s * .95); ctx.lineTo(s * .16, -s * .62); ctx.lineTo(-s * .16, -s * .62); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = rgba('#ffffff', .12); ctx.fillRect(s * .22, -s * 1.4, s * .1, s * 1.2); ctx.restore();
}
function flaskG(ctx, x, y, s, fill, col, t) {   // a round-bottom flask: glass outline, liquid level fill 0..1
  const neck = s * .22, r = s * .62, cy = y - r; ctx.save();
  if (fill > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, cy, r - 3, 0, 7); ctx.clip(); const ly = cy + r - fill * r * 1.6 + 3 * Math.sin(t * 2 + x); ctx.fillStyle = lin(ctx, 0, ly, 0, cy + r, [[0, col], [1, mixHex(col, '#000', .35)]]); ctx.fillRect(x - r, ly, r * 2, r * 2); ctx.restore(); if (col === GOLD.base) halo(ctx, x, cy, r * 2.2, .35 * fill, GOLD.base, GOLD.core); }
  ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x, cy, r, -Math.PI / 2 + .34, Math.PI * 1.5 - .34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - neck / 2, cy - r * .94); ctx.lineTo(x - neck / 2, cy - r - s * .55); ctx.moveTo(x + neck / 2, cy - r * .94); ctx.lineTo(x + neck / 2, cy - r - s * .55); ctx.stroke(); ctx.restore();
}
// ---------------------------------------------------------------- water (11)
// the Navier–Stokes line, set by hand: the serif has no ∂, ∇, ν or ² (Inter has no ∇ either), so those are drawn as strokes
const FT = ['d', 'u', '/', 'd', 't', ' + (u', '·', 'N', ')u = −', 'N', 'p + ', 'v', 'N', '2', 'u'];
const ftok = (size) => FT.map((k) => (k === 'd' ? { k, w: size * .46 } : k === 'N' ? { k, w: size * .58 } : k === '2' ? { k, w: K.measure('2', size * .55, true) + size * .03 } : { k: 't', s: k, w: K.measure(k, size, true) }));
const fWidth = (size) => ftok(size).reduce((a, o) => a + o.w, 0);
function fdraw(ctx, x, y, size, col = P.cream) {   // centred on x, baseline y
  let xx = x - fWidth(size) / 2; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, size * .045); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const o of ftok(size)) {
    if (o.k === 't') T(ctx, o.s, xx, y, { size, serif: true, col, align: 'left' });
    else if (o.k === '2') T(ctx, '2', xx + size * .02, y - size * .36, { size: size * .55, serif: true, col, align: 'left' });
    else if (o.k === 'N') { const a = size * .07, top = y - size * .64; ctx.beginPath(); ctx.moveTo(xx + a, top); ctx.lineTo(xx + o.w - a, top); ctx.lineTo(xx + o.w / 2, y); ctx.closePath(); ctx.stroke(); }
    else { const cx = xx + o.w * .46, cy = y - size * .19, r = size * .17; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .95, 0, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + r * .95, cy - r * .1); ctx.bezierCurveTo(cx + r * 1.2, cy - r * 2.4, cx + r * .2, cy - r * 3.5, cx - r * .9, cy - r * 3.0); ctx.stroke(); }
    xx += o.w; }
  ctx.restore();
}
function formula(ctx, x, y, size, a, crack = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  if (crack <= 0) { fdraw(ctx, x, y, size); ctx.restore(); return; }
  const wd = fWidth(size), x0 = x - wd / 2, cut = x0 + wd * .52, e = sineIO(clamp(crack * 1.2));
  const zig = (i) => [cut + (i % 2 ? 9 : -9), y - size * 1.4 + i * size * 2.6 / 6];
  for (const [sg, xe] of [[-1, x0 - 40], [1, x0 + wd + 40]]) { ctx.save(); ctx.beginPath(); ctx.moveTo(xe, y - size * 1.4); for (let i = 0; i <= 6; i++) ctx.lineTo(...zig(i)); ctx.lineTo(xe, y + size * 1.2); ctx.closePath();
    ctx.clip(); ctx.translate(cut + sg * 16 * e, y + sg * 10 * e); ctx.rotate(sg * .03 * e); ctx.translate(-cut, -y); fdraw(ctx, x, y, size); ctx.restore(); }
  const k = clamp(crack * 2.5); ctx.strokeStyle = rgba(AMBER.base, .95 * (1 - .5 * e)); ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i <= 6 * k; i++) { const yy = y - size * 1.4 + i * size * 2.6 / 6; i ? ctx.lineTo(cut + (i % 2 ? 9 : -9), yy) : ctx.moveTo(cut - 9, yy); } ctx.stroke();
  halo(ctx, cut, y - size * .2, size * 2.2, .4 * (1 - e * .6), AMBER.base, AMBER.lit); ctx.restore();
}
function vortex(ctx, x, y, R, t, o = {}) {   // a whirlpool: spiral arms around (x, y); o.spin (rad offset), o.tight 0..1, o.a, o.gold (one gold arm)
  const a = o.a ?? 1; if (a <= 0) return; const arms = o.arms ?? 9, tight = o.tight ?? .3, sp = o.spin ?? t; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  halo(ctx, x, y, R * 1.2, .25, '#3b5bc2', '#9fb4f2');
  for (let i = 0; i < arms; i++) { const q0 = i / arms * Math.PI * 2 + sp, pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40, r = R * (1 - u) + R * .04, q = q0 + u * (2.2 + tight * 9); pts.push([x + Math.cos(q) * r, y + Math.sin(q) * r * (o.flat ?? 1)]); }
    const gold = o.gold && i === 0; ctx.strokeStyle = gold ? rgba(GOLD.lit, .95) : rgba(P.cream, .22 + .45 * (i % 3 === 0)); ctx.lineWidth = gold ? 4 : 2.6; ctx.beginPath(); pts.forEach(([px, py], k) => (k ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); }
  ctx.fillStyle = rad(ctx, x, y, R * .18, [[0, '#02030f'], [1, rgba('#02030f', 0)]]); ctx.beginPath(); ctx.arc(x, y, R * .18, 0, 7); ctx.fill(); ctx.restore();
}

// ======================================================================= the shots
export default function (Tm, R) {
  const BUB13 = [1050, 678, 44], TAB13 = [950, 610, 200, 136], QB = [460, 300, 1000, 400], TABS = [500, 170, 920, 560], KTAB = [540, 650, 150, 100];
  return [
    // 13.01 the round bubble on the tablet (14's dish) · the camera pulls back: a kid at the table with the tablet, "13"
    shot({ id: '13.01', type: 'M', push: .02, c0: [BUB13[0], BUB13[1], 5.0], cam: [[['13.01', .2], 900, 600, 1.3, 2.3]],
      bg: (ctx, t, s) => {
        room(ctx, t, { win: [1080, 170, 300, 240], lamp: [430, 470, 560, .22] });
        ctx.fillStyle = '#0d1036'; ctx.fillRect(-W, 900, W * 3, H); kid(ctx, 700, 900, 380, { look: .15 });
        table(ctx, 520, 1480, 760); ctx.fillStyle = '#0d1036'; ctx.fillRect(1030, 746, 40, 14);
        tabletF(ctx, TAB13, t, { content: (c, [x, y, w, h]) => { const k = on(t, s, 'tutor', .5); c.save(); c.globalAlpha *= 1; c.strokeStyle = rgba(P.cream, .85); c.lineWidth = 2; c.fillStyle = rgba(NIGHT.b, .96);
          c.beginPath(); c.arc(BUB13[0], BUB13[1], BUB13[2], 0, 7); c.fill(); c.stroke(); typing(c, BUB13[0], BUB13[1], 4.5, t, 1); c.restore(); chatLines(c, x + 20, y + h - 22, 70, k, { n: 1, th: 4, col: rgba(P.cream, .4) }); } });
        halo(ctx, 900, 690, 260, .25, '#6f8fe0', '#bcd0ff');
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, '13.01', 13, 300, 450, '13.02'),
      out: PORT([BUB13[0] - BUB13[2], BUB13[1] - BUB13[2], BUB13[2] * 2, BUB13[2] * 2], { lead: .5, dur: 1.1, radius: BUB13[2] }) }),
    // 13.02 the question as a picture: one big chat bubble, typing dots, a cyan cursor; the disc appears as the writer on "machine"; a
    // small kid receives on "child" · HARD CUT (mid-roll 3)
    shot({ id: '13.02', type: 'E', push: 0, out: CUT,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 480, 950, .42], stars: 30 });
        chatBubble(ctx, QB, { r: 60 }); typing(ctx, 960, 500, 15, t, 1); cursor(ctx, 1060, 500, 58, t, on(t, s, 'writing', .4));
        const dk = on(t, s, 'machine', .6); if (dk > 0) disc(ctx, 330, 700, 46 * (.7 + .3 * expoOut(dk)), t, { a: dk, think: .9 });
        const ck = on(t, s, 'child', .6); if (ck > 0) personW(ctx, 1590, 860, 230, { pose: 'look', dir: -1, look: .3, a: ck, glow: 1.6 });
      } }),
    // 13.03 on the cut the same bubble at the same spot becomes the tablet screen: a fraction as pies, the kid's hands rise holding it, the
    // bowed head in front of us · 13.04 the tutor's message grows as a bubble from the corner of the screen (it does not pop)
    shot({ id: '13.03', type: 'M', pre: mrPre('13.03', 3), push: .02, cam: [['stuck', 840, 470, 1.12, 1.6], ['message', 1110, 560, 1.22, 1.3]],
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 480, 950, .42], stars: 30 });
        const m = sineIO(span(t, s.a + .25, s.a + 1.35)), hk = quartIO(span(t, s.a + .8, s.a + 2.0)), Rr = lerpR(QB, TABS, m);
        if (m > .02) { const [x, y, w, h] = TABS, mm = 30 * m; ctx.save(); ctx.globalAlpha *= m; ctx.fillStyle = '#070a24'; rr(ctx, x - mm, y - mm, w + 2 * mm, h + 2 * mm, 40); ctx.fill(); ctx.restore(); halo(ctx, 960, 450, 760, .22 * m, '#6f8fe0', CYAN.core); }
        const p = chatBubble(ctx, Rr, { r: lerp(60, 16, m), tail: 1 - m, fill: mixHex(NIGHT.b, '#13205c', m) }); typing(ctx, 960, 500, 15, t, 1 - clamp(m * 2));
        const ck = span(t, s.a + 1.0, s.a + 1.9); if (ck > 0) { ctx.save(); ctx.clip(p); ctx.globalAlpha *= ck; const st = on(t, s, 'stuck', .6), pu = 1 + .06 * Math.sin((t - at(s, 'stuck')) * 6) * st;
          pie(ctx, 650, 390, 100, 8, 3); T(ctx, '+', 790, 412, { size: 70, col: P.cream, align: 'center' }); pie(ctx, 930, 390, 100, 8, 2); T(ctx, '=', 1070, 412, { size: 70, col: P.cream, align: 'center' });
          pie(ctx, 1210, 390, 100 * pu, 8, 0, { dash: true, a: .7 }); T(ctx, '?', 1210, 425 , { size: 96 * pu, serif: true, col: mixHex(P.cream, GOLD.lit, st), align: 'center' });
          ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 3; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(560, 560); ctx.lineTo(880, 560); ctx.stroke(); ctx.setLineDash([]);
          // 13.04 the tutor's message grows out of the corner
          const g = expoOut(on(t, s, 'message', .9)); if (g > 0) { const B0 = [1360, 690, 10, 10], B1 = [930, 520, 450, 160], BR = lerpR(B0, B1, g); chatBubble(ctx, BR, { r: 30 * g, tail: g, side: 1, fill: rgba('#1b2a6a', .97) });
            if (g > .5) { const k2 = (g - .5) * 2; halo(ctx, BR[0] + 44, BR[1] + BR[3] / 2, 40, .5 * k2, AMBER.base, AMBER.lit); ctx.fillStyle = rgba(AMBER.base, k2); ctx.beginPath(); ctx.arc(BR[0] + 44, BR[1] + BR[3] / 2, 20, 0, 7); ctx.fill();
              chatLines(ctx, BR[0] + 86, BR[1] + 44, 320, on(t, s, 'tutor', .8), { gap: 28, th: 8 }); } }
          ctx.restore(); }
        // the hands rise holding the tablet; the bowed head in front (from behind, amber rim from the screen)
        if (hk > 0) { const dy = (1 - hk) * 420, bow = .08 + .1 * on(t, s, 'stuck', .8);
          K.hand(ctx, 474, 600 + dy * .3, 58, Math.PI - .25, hk); K.hand(ctx, 1446, 560 + dy * .3, 58, .25, hk);
          ctx.save(); ctx.translate(300, 1010 + dy * .8); ctx.rotate(bow); ctx.fillStyle = '#05081c'; ctx.beginPath(); ctx.ellipse(0, 150, 330, 170, 0, 0, 7); ctx.fill();
          ctx.beginPath(); ctx.arc(10, -40, 170, 0, 7); ctx.fill(); ctx.fillStyle = '#0a0e2c'; ctx.beginPath(); ctx.arc(-20, -120, 120, Math.PI, Math.PI * 1.9); ctx.fill();
          ctx.strokeStyle = rgba(AMBER.base, .85); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(10, -40, 172, -Math.PI * .45, Math.PI * .05); ctx.stroke(); ctx.restore(); }
      },
      out: PULL(KTAB, { lead: .5, dur: 1.15, radius: 6 }) }),
    // 13.05 pulled back out of the kid's tablet: kid | tutor, a gold seam between them; the tutor's amber light on "real person" · 13.06 the
    // camera goes to the tutor: behind her screen the cyan disc rises and drafts the lines
    shot({ id: '13.05', type: 'M', push: .02, cam: [['But', 1290, 600, 1.42, 1.7]],
      bg: (ctx, t, s) => {
        ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W + 960, H * 3); ctx.clip(); room(ctx, t, { top: '#0a1038', bot: '#151c52', win: [120, 220, 300, 260] }); ctx.fillStyle = '#0c1036'; ctx.fillRect(-W, 900, W * 3, H);
        kid(ctx, 330, 900, 360, { look: .1 }); table(ctx, 140, 900, 780); ctx.fillStyle = '#0d1036'; ctx.fillRect(600, 766, 30, 14);
        tabletF(ctx, KTAB, t, { m: 8, content: (c, [x, y, w, h]) => { chatBubble(c, [x + 16, y + 20, w - 32, h - 46], { r: 12, side: 1, lw: 2, fill: rgba('#1b2a6a', .97) }); c.fillStyle = AMBER.base; c.beginPath(); c.arc(x + 32, y + 46, 7, 0, 7); c.fill(); chatLines(c, x + 46, y + 36, 80, 1, { gap: 10, th: 4 }); } });
        ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(960, -H, W * 2, H * 3); ctx.clip(); room(ctx, t, { top: '#120f34', bot: '#221b4a', lamp: [1760, 330, 640, .4] }); ctx.fillStyle = '#100c2c'; ctx.fillRect(960, 900, W * 2, H);
        const rp = on(t, s, 'real person', .6); halo(ctx, 1600, 740, 260, .3 + .35 * rp, AMBER.base, AMBER.lit);
        const dk = on(t, s, 'drafted', .9); if (dk > 0) { const dy = (1 - expoOut(dk)) * 90; disc(ctx, 1190, 600 + dy, 58, t, { a: dk, think: .9 });
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const u = ((t * .7 + i / 4) % 1); ctx.fillStyle = rgba(CYAN.body, .8 * Math.sin(Math.PI * u) * dk); ctx.fillRect(lerp(1236, 1310, u), 590 + i * 14 - 10 * Math.sin(Math.PI * u), 26, 4); } ctx.restore(); }
        ctx.fillStyle = '#0a0d2c'; ctx.beginPath(); ctx.moveTo(1302, 780); ctx.lineTo(1336, 780); ctx.lineTo(1300, 612); ctx.lineTo(1268, 616); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .35 + .4 * dk); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1336, 780); ctx.lineTo(1300, 612); ctx.stroke();
        ctx.fillStyle = '#141032'; ctx.fillRect(1290, 772, 150, 9);
        personW(ctx, 1600, 900, 390, { pose: 'sit', dir: -1, look: .15, glow: 1.2 }); table(ctx, 1060, 1760, 780, { col: '#2a1e40' });
        ctx.restore();
        const sk = sineIO(span(t, s.a + .1, s.a + .9)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(958, 540 - 700 * sk, 4, 1400 * sk); halo(ctx, 960, 540, 60, .3 * sk, GOLD.base, GOLD.core); ctx.restore();
      },
      out: PULL(WIN13, { lead: .5, dur: 1.2, radius: 4 }) }),
    // 13.07 ten ordinary schools along a street at dusk; they light on "ten"; message bubbles rise from every window, "~100,000"
    shot({ id: '13.07', type: 'M', push: .02, cam: [['schools', 960, 520, 1.04, 2.5]],
      bg: (ctx, t, s) => {
        ctx.fillStyle = lin(ctx, 0, -300, 0, 760, [[0, '#070b2c'], [.7, '#1a1d56'], [1, '#33305f']]); ctx.fillRect(-W, -H, W * 3, H * 2); halo(ctx, 960, 760, 1200, .22, '#6a4f8a', '#c79a7a');
        for (let i = 0; i < 50; i++) { ctx.fillStyle = rgba(P.cream, .3 + .3 * Math.sin(t + i)); ctx.fillRect(H01(1371 + i) * 2200 - 140, H01(1421 + i) * 380 - 80, 1.6, 1.6); }
        ctx.fillStyle = '#0a0e30'; ctx.fillRect(-W, 760, W * 3, H); ctx.fillStyle = rgba(P.cream, .3); ctx.fillRect(-W, 760, W * 3, 2); ctx.fillStyle = rgba(P.cream, .14); for (let x = -300; x < 2300; x += 150) ctx.fillRect(x, 830, 76, 4);
        const t0 = at(s, 'ten'); for (let i = 0; i < 10; i++) { const lit = i === 4 ? 1 : clamp((t - t0 - i * .09) / .5); school(ctx, SCH(i), t, lit); if (i < 9) { const lx = SCH(i) + SCHW + 15; ctx.fillStyle = '#0a0e30'; ctx.fillRect(lx - 2, 640, 4, 120); halo(ctx, lx, 640, 40, .45, AMBER.base, AMBER.lit); } }
        const th = at(s, 'happened'), n = Math.round(240 * span(t, th, at(s, 'times') + .2)); ctx.lineWidth = 2;
        for (let j = 0; j < n; j++) { const i = j % 10, c = Math.floor(j / 10) % 3, ph = H01(1460 + j), age = ((t - th) * .5 + ph) % 1, x = SCH(i) + 35 + c * 44 + 18 * Math.sin(age * 6 + j), y = 600 - age * 520; if (y < 120) continue;
          ctx.strokeStyle = rgba(CYAN.body, .75 * (1 - age)); rr(ctx, x - 10, y - 7, 20, 14, 5); ctx.stroke(); }
        const hb = sineIO(span(t, at(s, 'times') - .6, s.b - .5)); if (hb > 0) { const y = lerp(600, 420, hb), x = lerp(SCH(4) + 79, 960, hb); halo(ctx, x, y, 60, .5 * hb, CYAN.body, CYAN.core); ctx.fillStyle = rgba(NIGHT.b, .95); ctx.strokeStyle = rgba(CYAN.body, .95); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); ctx.fill(); ctx.stroke(); typing(ctx, x, y, 3.2, t, hb); }
      },
      els: [FN('hundred thousand', (ctx, t, u) => { shade(ctx, 960, 190, 440, 120, u); gnum(ctx, '~100,000', 960, 230, 130, u); }, { d: .7 })],
      out: IRIS(960, 420, 24, { lead: .45, dur: 1.0 }) }),
    // 13.08 twenty drafts; nineteen go out untouched (cyan), one gets the amber pen, "19 / 20" · 13.09 two short bars, nearly equal:
    // the machine's mistakes and an expert tutor's, "BY ITS MAKER'S COUNT"
    shot({ id: '13.08', type: 'E', push: .02,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 500, 1000, .4], stars: 24 });
        const out = sineIO(on(t, s, '13.09', .8)), ts = at(s, 'sent'), tc = at(s, 'changing');
        if (out < 1) for (let i = 0; i < 20; i++) { const c = i % 5, r = Math.floor(i / 5), x0 = 560 + c * 200, y0 = 280 + r * 130, d = Math.hypot(x0 - 960, y0 - 540), k = clamp((t - s.a - d * .0012) / .5); if (k <= 0) continue;
          const ed = i === 13, go = ed ? sineIO(span(t, tc + .7, tc + 1.3)) : sineIO(span(t, ts + i * .06, ts + i * .06 + .5)), x = x0 + go * 26, y = y0 - out * 300, e = expoOut(k);
          ctx.save(); ctx.globalAlpha *= (1 - out) * clamp(k * 2); ctx.translate(x, y); ctx.scale(.6 + .4 * e, .6 + .4 * e);
          const col = ed ? mixHex(CYAN.body, AMBER.base, span(t, tc, tc + .4)) : CYAN.body; chatBubble(ctx, [-75, -40, 150, 80], { r: 18, lw: 2.5, stroke: rgba(col, .95) }); chatLines(ctx, -52, -20, 104, 1, { gap: 16, th: 5, col: rgba(P.cream, .7) });
          if (go > 0 && !ed) { ctx.strokeStyle = rgba(CYAN.core, .8 * go); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(48, 22); ctx.lineTo(56, 30); ctx.lineTo(70, 12); ctx.stroke(); }
          if (ed) { const pk = span(t, tc - .2, tc + .5); if (pk > 0) { ctx.strokeStyle = AMBER.base; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-54, -2); ctx.lineTo(-54 + 80 * pk, -2 - 3 * Math.sin(pk * 9)); ctx.stroke();
            ctx.save(); ctx.translate(-54 + 80 * pk + 6, -10); ctx.rotate(-.9); ctx.fillStyle = AMBER.base; ctx.fillRect(0, -4, 46, 8); ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(-10, 0); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill(); ctx.restore(); } }
          ctx.restore(); }
        // 13.09 the bars (short: mistakes were rare), the long faint track gives the scale
        const bk = on(t, s, '13.09', .8); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk;
          for (const [y, len, ph, who] of [[450, 170, 'mistakes', 0], [630, 158, 'expert tutors', 1]]) { ctx.fillStyle = rgba(P.cream, .1); rr(ctx, 680, y - 26, 900, 52, 10); ctx.fill();
            const u = expoOut(on(t, s, ph, .9)); ctx.fillStyle = who ? AMBER.base : CYAN.body; rr(ctx, 680, y - 26, Math.max(1, len * u), 52, 10); ctx.fill(); if (u > 0) halo(ctx, 680 + len * u, y, 70, .45 * u, who ? AMBER.base : CYAN.body, who ? AMBER.lit : CYAN.core);
            if (who) personW(ctx, 580, y + 78, 160, { pose: 'stand', dir: 1, glow: 1.4 }); else disc(ctx, 580, y, 46, t, { think: .7 }); }
          ctx.restore(); }
      },
      els: [FN('Nineteen', (ctx, t, u) => { shade(ctx, 960, 170, 360, 100, u); gnum(ctx, '19 / 20', 960, 210, 110, u); }, { d: .7, to: ['13.09', .2] }),
        FN("maker's", (ctx, t, u) => caps(ctx, "BY ITS MAKER'S COUNT", 960, 790, u, { size: 26, col: INK.sub, align: 'center', spacing: .3 }), { d: .6 })],
      out: PORT([640, 400, 980, 290], { lead: .5, dur: 1.1 }) }),
    // 13.10 the outside exam on the kid's desk from above: the kid's hands fill the sheet · 13.11 the camera goes to the results: two equal
    // ink bars (with a tutor, with no tutor at all), a dashed line across both
    shot({ id: '13.10', type: 'M', push: .02, c0: [960, 600, 1.25], cam: [[['13.10', .2], 960, 520, 1.0, 1.6], ['outside exam', 960, 700, 1.5, 1.6]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#1a1430'); ctx.fillStyle = lin(ctx, 0, 0, 1920, 0, [[0, '#1d1636'], [.5, '#251c42'], [1, '#1b1534']]); ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 600, 100, 1200, .25, AMBER.base, AMBER.lit);
        const SX = 620, SY = 110, SW = 680, SH = 900; ctx.fillStyle = rgba('#000010', .4); ctx.fillRect(SX + 14, SY + 18, SW, SH); ctx.fillStyle = lin(ctx, 0, SY, 0, SY + SH, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(SX, SY, SW, SH);
        ctx.fillStyle = PAPER.ink; ctx.fillRect(SX + 50, SY + 50, 260, 16); ctx.fillStyle = rgba(PAPER.ink2, .8); ctx.fillRect(SX + 50, SY + 80, 160, 8);
        const tq = at(s, 'Did'); for (let i = 0; i < 6; i++) { const y = SY + 140 + i * 62; ctx.strokeStyle = rgba(PAPER.ink, .8); ctx.lineWidth = 3; ctx.strokeRect(SX + 50, y - 14, 26, 26); ctx.fillStyle = rgba(PAPER.ink2, .7); ctx.fillRect(SX + 100, y - 4, 300 + 160 * H01(1310 + i), 8);
          const k = span(t, tq + i * .18, tq + i * .18 + .25); if (k > 0) { ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(SX + 54, y); ctx.lineTo(SX + 54 + 8 * clamp(k * 2), y + 8 * clamp(k * 2)); if (k > .5) ctx.lineTo(SX + 62 + 14 * (k - .5) * 2, y + 8 - 20 * (k - .5) * 2); ctx.stroke(); } }
        // the results box
        const BX = SX + 70, BY = 560, BW = 540, BH = 330; ctx.strokeStyle = rgba(PAPER.ink, .55); ctx.lineWidth = 2.5; ctx.strokeRect(BX, BY, BW, BH);
        const k1 = expoOut(on(t, s, 'no more', .9)), k2 = expoOut(on(t, s, 'no tutor', .9)), bh = 190;
        for (const [x, k, who] of [[BX + 120, k1, 0], [BX + 330, k2, 1]]) { ctx.fillStyle = who ? rgba(PAPER.ink, .9) : rgba(PAPER.ink, .9); ctx.fillRect(x, BY + 260 - bh * k, 90, bh * k);
          ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(x + 30, BY + 288, 9, 0, 7); ctx.fill(); ctx.fillRect(x + 22, BY + 298, 16, 18);
          if (!who) { ctx.strokeStyle = CYAN.deep; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 66, BY + 300, 11, 0, 7); ctx.stroke(); ctx.fillStyle = AMBER.shade; ctx.beginPath(); ctx.arc(x + 66, BY + 300, 4, 0, 7); ctx.fill(); } }
        const dl = on(t, s, ['no tutor', .3], .7); if (dl > 0) { ctx.strokeStyle = rgba(GOLD.shade, .95); ctx.lineWidth = 3; ctx.setLineDash([12, 9]); ctx.beginPath(); ctx.moveTo(BX + 60, BY + 70); ctx.lineTo(BX + 60 + 420 * sineIO(dl), BY + 70); ctx.stroke(); ctx.setLineDash([]); }
        // the kid's hands with the pencil
        const hx = 1250 + 16 * Math.sin(t * .8), hy = 880 + 6 * Math.sin(t * 1.3); K.hand(ctx, hx, hy, 46, .85, 1); ctx.save(); ctx.translate(hx - 8, hy - 6); ctx.rotate(-2.3); ctx.fillStyle = AMBER.base; ctx.fillRect(0, -6, 150, 12); ctx.fillStyle = PAPER.edge; ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(-18, 0); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill(); ctx.restore();
        K.hand(ctx, 600, 950, 46, 2.3, 1);
      },
      out: (next) => lineOpen(540 + (BYL() - 700) * 1.5, { lead: .4, dur: 1.0 }) }),
    // 13.12 out of that line: the tutor and the cyan disc the same size side by side, one gold level across their tops
    shot({ id: '13.12', type: 'M', push: .03,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 620, 1000, .4], stars: 30 }); ctx.fillStyle = '#080c28'; ctx.fillRect(-W, FLOOR12, W * 3, H); ctx.fillStyle = rgba(GOLD.lit, .5); ctx.fillRect(-W, FLOOR12, W * 3, 2);
        const pk = on(t, s, 'person', .6); halo(ctx, 760, FLOOR12 - 200, 300, .35 + .3 * pk, AMBER.base, AMBER.lit);
        personW(ctx, 760, FLOOR12, 420, { pose: 'stand', dir: 1, look: .1, glow: 1.2 }); disc(ctx, 1200, FLOOR12 - 214, 204, t, { think: .8 });
        // the level: 13.11's dashed equal line carried over (screen y 435), it closes to a solid gold line on "better" and ticks the two tops
        const lv = sineIO(on(t, s, 'better', .8)), y = FLOOR12 - 424, gl = 1 - sineIO(span(t, s.a + .2, s.a + 1.4)) * .55;
        glowPath(ctx, [[-60, y], [1980, y]], GOLD.lit, 3, .95 * gl * (1 - lv), { dash: [12, 9], glow: false }); glowPath(ctx, [[lerp(960, 600, lv), y], [lerp(960, 1480, lv), y]], GOLD.lit, 3, .95 * lv);
        for (const x of [760, 1200]) { const k = clamp(lv * 2 - (x > 1000 ? .6 : 0)); if (k > 0) { ctx.fillStyle = rgba(GOLD.lit, k); ctx.fillRect(x - 1.5, y - 14, 3, 28); halo(ctx, x, y, 40, .4 * k, GOLD.base, GOLD.core); } }
      },
      out: PORT([1200 - 204, FLOOR12 - 214 - 204, 408, 408], { lead: .5, dur: 1.1, radius: 204 }) }),
    // 13.13 inside the disc: the draft page on the tutor's laptop, cyan lines write themselves · 13.14 * the tutor's amber hand presses
    // send; the message lifts off and flies; the camera pulls back: a gold thread from her laptop to the kid's tablet, where it lands
    shot({ id: '13.13', type: 'M', push: .02, cam: [['person still', 1000, 560, 1.05, 1.2], [['decides', .45], 230, 560, .52, 1.6]],
      bg: (ctx, t, s) => {
        ctx.fillStyle = lin(ctx, 0, -600, 0, 1200, [[0, '#0a0d30'], [1, '#1e1a48']]); ctx.fillRect(-1800, -800, 4800, 2800); halo(ctx, 1500, 300, 900, .3, AMBER.base, AMBER.lit);
        ctx.fillStyle = '#1d1838'; ctx.fillRect(-1800, 760, 4800, 30); ctx.fillStyle = '#0c0a22'; ctx.fillRect(-1800, 790, 4800, 1200);
        // the kid far to the left (seen when the camera pulls back), the tablet waiting
        kid(ctx, -820, 900, 380, { look: .15 }); ctx.fillStyle = '#0d1036'; ctx.fillRect(-560, 746, 40, 14); const KT = [-650, 610, 200, 136];
        const ar = span(t, at(s, 'decides') + 1.7, at(s, 'decides') + 2.3); tabletF(ctx, KT, t, { glow: 1 + ar, content: (c, [x, y, w, h]) => { if (ar > 0) { const g = expoOut(ar); chatBubble(c, [x + 30, y + 24, (w - 60) * g, (h - 50) * g], { r: 14, side: 1, fill: rgba('#1b2a6a', .97) }); if (g > .6) { c.fillStyle = AMBER.base; c.beginPath(); c.arc(x + 52, y + 56, 9, 0, 7); c.fill(); chatLines(c, x + 70, y + 46, 90, 1, { gap: 12, th: 4 }); } } } });
        // the laptop and the draft page
        ctx.fillStyle = '#070a24'; rr(ctx, 540, 160, 840, 540, 22); ctx.fill(); ctx.fillStyle = lin(ctx, 0, 180, 0, 680, [[0, '#14205c'], [1, '#0d1746']]); ctx.fillRect(560, 180, 800, 500);
        ctx.fillStyle = '#1a2458'; ctx.beginPath(); ctx.moveTo(480, 700); ctx.lineTo(1440, 700); ctx.lineTo(1500, 760); ctx.lineTo(420, 760); ctx.closePath(); ctx.fill();
        const tw = at(s, 'writes'), lift = sineIO(span(t, at(s, 'decides') + .15, at(s, 'decides') + .7)), fly = span(t, at(s, 'decides') + .5, at(s, 'decides') + 1.8);
        const PG = lerpR([700, 220, 520, 420], [880, 330, 160, 90], lift); if (fly < 1) { const fx = lerp(PG[0], KT[0] + 40, sineIO(fly)), fy = lerp(PG[1], KT[1] + 30, sineIO(fly)) - Math.sin(Math.PI * fly) * 260;
          ctx.save(); if (fly > 0) ctx.translate(fx - PG[0], fy - PG[1]); if (lift > .3) chatBubble(ctx, PG, { r: 16 * lift, side: 1, fill: rgba('#1b2a6a', .97), stroke: rgba(GOLD.lit, .9 * lift) }); else { ctx.fillStyle = PAPER.lit; ctx.fillRect(...PG); }
          for (let i = 0; i < 8; i++) { const k = clamp((t - tw - i * .14) / .3); if (k <= 0) continue; ctx.fillStyle = rgba(lift > .3 ? P.cream : CYAN.deep, .9); ctx.fillRect(PG[0] + PG[2] * .1, PG[1] + PG[3] * (.12 + i * .095), PG[2] * (i % 3 === 2 ? .45 : .8) * sineIO(k), Math.max(3, PG[3] * .03)); }
          if (lift < .3 && t > tw) { const i = Math.min(7, Math.floor((t - tw) / .14)); cursor(ctx, PG[0] + PG[2] * .1 + PG[2] * (i % 3 === 2 ? .45 : .8) + 8, PG[1] + PG[3] * (.12 + i * .095) + 6, 26, t, 1 - lift); }
          ctx.restore(); }
        if (fly > 0) { const pts = []; for (let i = 0; i <= 40 * Math.min(1, fly); i++) { const u = i / 40; pts.push([lerp(960, KT[0] + 100, u), lerp(380, KT[1] + 68, u) - Math.sin(Math.PI * u) * 260]); } glowPath(ctx, pts, GOLD.lit, 4, .95, { gw: 5 }); }
        const bt = at(s, 'decides'), press = span(t, bt - .12, bt) * (1 - span(t, bt + .1, bt + .4)); ctx.fillStyle = mixHex(GOLD.base, GOLD.core, press); rr(ctx, 1210, 600, 110, 50, 25); ctx.fill(); if (press > 0 || (t > bt && t < bt + .8)) halo(ctx, 1265, 625, 120, .7 * Math.max(press, 1 - (t - bt) / .8), GOLD.base, GOLD.core);
        ctx.fillStyle = '#3a2a10'; ctx.beginPath(); ctx.moveTo(1244, 612); ctx.lineTo(1290, 625); ctx.lineTo(1244, 638); ctx.closePath(); ctx.fill();
        const hk = on(t, s, 'person still', .8); if (hk > 0) K.hand(ctx, 1282 - 6 * press, 640 + 8 * press, 64, .75, hk);
        disc(ctx, 640, 230, 26, t, { a: 1 - lift, think: .9 });
      },
      out: PORT([-650 + 30, 610 + 24, 140, 86], { lead: .5, dur: 1.1, radius: 14 }) }),
    // 12.01 the lab bench: the recipe card (steps as marks), the last step gets an amber cross; the flask fizzles, "12"
    shot({ id: '12.01', type: 'M', push: .02, c0: [960, 470, 1.8], cam: [[['12.01', .2], 960, 540, 1.0, 2.0]],
      bg: (ctx, t, s) => {
        room(ctx, t, { top: '#090d30', bot: '#141a4c', lamp: [400, 200, 800, .3] }); for (let i = 0; i < 4; i++) { ctx.fillStyle = '#0c1140'; ctx.fillRect(-200, 160 + i * 150, 2400, 10); }
        ctx.fillStyle = '#1b1838'; ctx.fillRect(-W, 760, W * 3, 26); ctx.fillStyle = '#0c0a22'; ctx.fillRect(-W, 786, W * 3, H);
        const [cx, cy, cw, ch] = [700, 260, 520, 420]; ctx.fillStyle = rgba('#000010', .4); ctx.fillRect(cx + 12, cy + 16, cw, ch); ctx.fillStyle = lin(ctx, 0, cy, 0, cy + ch, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(cx, cy, cw, ch); ctx.fillStyle = rgba(GOLD.base, .7); ctx.fillRect(cx, cy + 60, cw, 3);
        ctx.fillStyle = PAPER.ink; ctx.fillRect(cx + 40, cy + 28, 200, 14);
        for (let i = 0; i < 5; i++) { const y = cy + 104 + i * 62; ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx + 60, y, 14, 0, 7); ctx.stroke(); ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.arc(cx + 60, y, 4 + i * 1.2, 0, 7); ctx.fill();
          ctx.fillStyle = rgba(PAPER.ink2, .8); ctx.fillRect(cx + 100, y - 4, 260 + 80 * H01(1201 + i), 8); }
        const fx = at(s, 'failing'), xk = span(t, fx - .1, fx + .25), sh = Math.exp(-Math.max(0, t - fx) * 6) * Math.sin((t - fx) * 50) * 4 * (t > fx); if (xk > 0) { const y = cy + 104 + 4 * 62; ctx.save(); ctx.translate(cx + 60 + sh, y); ctx.strokeStyle = AMBER.base; ctx.lineWidth = 7; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-18, -18); ctx.lineTo(-18 + 36 * clamp(xk * 2), -18 + 36 * clamp(xk * 2)); if (xk > .5) { ctx.moveTo(18, -18); ctx.lineTo(18 - 36 * (xk - .5) * 2, -18 + 36 * (xk - .5) * 2); } ctx.stroke(); ctx.restore(); }
        flaskG(ctx, 1420, 760, 150, .45, mixHex(AMBER.shade, '#3b2f6e', .4), t); const pf = on(t, s, 'kept', .3); if (pf > 0) for (let i = 0; i < 5; i++) { const u = ((t - at(s, 'kept')) * .7 + i * .21) % 1; ctx.fillStyle = rgba(AMBER.base, .35 * (1 - u) * pf); ctx.beginPath(); ctx.arc(1420 + 30 * Math.sin(i * 2 + u * 4), 560 - u * 220, 18 + u * 40, 0, 7); ctx.fill(); }
      },
      fg: (ctx, t, s) => pnAt(ctx, t, s, '12.01', 12, 300, 450, '12.02'),
      out: PULL(LABEL12, { lead: .5, dur: 1.15 }) }),
    // 12.02 the pharmacy shelf; the machine's disc above; on "shape" one gold ring lights up in many medicines
    shot({ id: '12.02', type: 'M', push: .025,
      bg: (ctx, t, s) => {
        room(ctx, t, { top: '#0a0e32', bot: '#161b4e' }); halo(ctx, 960, 120, 900, .2, '#6f8fe0', '#bcd0ff');
        const ts = at(s, 'shape');
        for (let r = 0; r < 3; r++) { const y = 360 + r * 200; ctx.fillStyle = '#231d44'; ctx.fillRect(140, y, 1640, 16); ctx.fillStyle = rgba(GOLD.lit, .15); ctx.fillRect(140, y, 1640, 2);
          for (let i = 0; i < 11; i++) { const x = 190 + i * 146 + (r % 2) * 30, hero = r === 1 && i === 5, box = hero || H01(1220 + i + r * 13) > .45, hh = box ? 120 : 140, ww = box ? 104 : 70; const lab = hero ? [...LABEL12] : box ? [x - 40, y - hh + 30, 80, 45] : [x - 28, y - hh + 50, 56, 40];
            ctx.fillStyle = box ? mixHex('#1b2560', '#2a336e', H01(i + r)) : '#1c2a66'; if (box) ctx.fillRect(x - ww / 2, y - hh, ww, hh); else { rr(ctx, x - ww / 2, y - hh, ww, hh, 14); ctx.fill(); ctx.fillStyle = '#121a4a'; ctx.fillRect(x - 22, y - hh - 18, 44, 22); }
            ctx.fillStyle = PAPER.body; ctx.fillRect(...lab); const glow = hero || H01(1260 + i * 3 + r) > .55, k = glow ? clamp((t - ts - Math.abs(i - 5) * .07 - r * .05) / .4) : 0;
            const mx = lab[0] + lab[2] / 2, my = lab[1] + lab[3] / 2; if (k > 0) { ctx.fillStyle = mixHex(PAPER.body, GOLD.lit, k); ctx.fillRect(...lab); } const rr2 = 12 + 3 * k; ctx.strokeStyle = k > 0 ? mixHex(PAPER.ink2, GOLD.shade, k) : rgba(PAPER.ink2, .6); ctx.lineWidth = 2.5 + 1.5 * k; ctx.beginPath(); for (let j = 0; j <= 6; j++) { const q = j * Math.PI / 3; j ? ctx.lineTo(mx + Math.cos(q) * rr2, my + Math.sin(q) * rr2) : ctx.moveTo(mx + rr2, my); } ctx.stroke();
            if (k > 0) halo(ctx, mx, my, 90, .75 * k, GOLD.base, GOLD.core); } }
        const dk = on(t, s, 'machine', .7); if (dk > 0) { disc(ctx, 960, 170, 40, t, { a: dk, think: .9 }); const sw = live(t, s, 'machine', ['shape', .6], .4); if (sw > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 170, 0, 800, [[0, rgba(CYAN.body, .18 * sw)], [1, rgba(CYAN.body, 0)]]); const x = 960 + 700 * Math.sin((t - at(s, 'machine')) * 1.4); ctx.beginPath(); ctx.moveTo(950, 190); ctx.lineTo(970, 190); ctx.lineTo(x + 120, 800); ctx.lineTo(x - 120, 800); ctx.closePath(); ctx.fill(); ctx.restore(); } }
      },
      out: IRIS(LABEL12[0] + LABEL12[2] / 2, LABEL12[1] + LABEL12[3] / 2, 14, { lead: .45, dur: 1.0 }) }),
    // 12.03 the molecule: on "Snip" the scissors cut one atom out, the ring pulls tight · 12.04 a second piece slides in, a gold stitch
    shot({ id: '12.03', type: 'E', push: .02,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 520, 1000, .4], stars: 24 });
        const sn = at(s, 'Snip'), cutT = sn + .7, cut = span(t, cutT, cutT + .15), pull = sineIO(span(t, cutT + .3, cutT + 1.2)), st = at(s, 'Stitch'), slide = sineIO(span(t, st - .1, st + .9)), sw = span(t, at(s, 'together') - .5, at(s, 'together') + .3);
        const C = [1000 - 140 * slide, 520], R6 = 170, pts = []; for (let i = 0; i < 6; i++) { const q = i / 6 * Math.PI * 2; pts.push([C[0] + Math.cos(q) * R6, C[1] + Math.sin(q) * R6]); }
        const five = []; for (let i = 0; i < 5; i++) { const q = Math.PI / 5 * 0 + (i + .5) / 5 * Math.PI * 2 + Math.PI / 5 - Math.PI / 5; five.push([C[0] + Math.cos((i + 1) / 6 * Math.PI * 2 + (i - 2) * 0) * 0, 0]); }
        const P5 = []; for (let i = 0; i < 5; i++) { const q = Math.PI / 5 + i / 5 * Math.PI * 2; P5.push([C[0] + 20 + Math.cos(q) * 150, C[1] + Math.sin(q) * 150]); }
        const ringPts = pts.slice(1).map((p, i) => [lerp(p[0], P5[i][0], pull), lerp(p[1], P5[i][1], pull)]);
        for (let i = 0; i < ringPts.length; i++) { const a = ringPts[i], b = ringPts[(i + 1) % ringPts.length]; if (i === ringPts.length - 1 && pull <= 0) continue; bond(ctx, a, b, 8, P.cream, i === ringPts.length - 1 ? pull : .9); }
        if (cut < 1) { bond(ctx, pts[5], pts[0], 8, P.cream, .9 * (1 - cut)); bond(ctx, pts[0], pts[1], 8, P.cream, .9 * (1 - cut)); }
        bond(ctx, ringPts[1], [ringPts[1][0] - 20, ringPts[1][1] + 120], 6); atom(ctx, ringPts[1][0] - 20, ringPts[1][1] + 130, 20);
        const fa = span(t, cutT, cutT + 1.2), A0 = [pts[0][0] + 260 * fa, pts[0][1] - 180 * fa + 260 * fa * fa]; if (fa < 1) atom(ctx, A0[0], A0[1], 34, 1 - fa * .9, { rim: AMBER.base });
        for (const p of ringPts) atom(ctx, p[0], p[1], 34);
        const sx = lerp(1500, pts[0][0] + 74, sineIO(span(t, sn - .3, sn + .3))) + (fa > 0 ? 300 * fa : 0), op = .6 * (1 - span(t, cutT - .25, cutT)); if (t > sn - .4 && fa < 1) scissors(ctx, sx, pts[0][1], 150, op, Math.PI);
        // the second piece (12.04)
        if (slide > 0) { const F = [lerp(-200, C[0] - 340, slide), 520], fp = [[F[0], F[1]], [F[0] - 120, F[1] - 70], [F[0] - 120, F[1] + 70], [F[0] - 230, F[1]]];
          bond(ctx, fp[0], fp[1], 8); bond(ctx, fp[0], fp[2], 8); bond(ctx, fp[1], fp[3], 8); bond(ctx, fp[2], fp[3], 8); for (const p of fp) atom(ctx, p[0], p[1], 30);
          const tgt = ringPts[2]; if (sw > 0) { const pts2 = []; const a = [fp[0][0] + 30, fp[0][1]], b = [tgt[0] - 30, tgt[1]]; for (let i = 0; i <= 12 * sw; i++) { const u = i / 12; pts2.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) + (i % 2 ? -14 : 14)]); } glowPath(ctx, pts2, GOLD.lit, 5, 1, { gw: 4 }); } }
      },
      out: PULL(WELL12, { lead: .5, dur: 1.2, radius: 16 }) }),
    // 12.05 robot pipettes over a plate of 384 wells: the gantry runs the plan, the wells fill, "384" · 12.07 almost every one turns grey
    shot({ id: '12.05', type: 'M', push: .02, cam: [['eighty-four', 960, 520, .96, 1.6]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#080b26'); ctx.fillStyle = rgba('#2c3d84', .14); for (let x = -400; x < 2400; x += 60) ctx.fillRect(x, -300, 2, 1800);
        const [x0, y0] = wellAt(0, 0); ctx.fillStyle = '#18225a'; rr(ctx, x0 - 34, y0 - 34, PL.c * PL.p + 28, PL.r * PL.p + 28, 18); ctx.fill(); ctx.strokeStyle = rgba(STEEL.lit, .35); ctx.lineWidth = 3; ctx.stroke();
        const tr = at(s, 'Robots') + .3, tf = at(s, 'failed') - .4, gx = lerp(x0 - 80, x0 + PL.c * PL.p + 40, span(t, tr, tr + 3.6));
        for (let c = 0; c < PL.c; c++) for (let r = 0; r < PL.r; r++) { const [x, y] = wellAt(c, r), fill = gx > x ? 1 : (c === 11 && r === 7 ? 1 : 0), gray = !isGood(c, r) ? clamp((t - tf - c * .03 - H01(c * 31 + r) * .2) / .3) : 0;
          ctx.fillStyle = '#0a0f30'; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fill(); if (fill) { const col = isGood(c, r) && t > tf + .6 ? GOLD.base : mixHex(mixHex(CYAN.body, AMBER.base, H01(c * 7 + r * 3) * .6), '#4a4f6a', gray); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 10, 0, 7); ctx.fill(); if (isGood(c, r) && t > tf + .6) halo(ctx, x, y, 34, .5, GOLD.base, GOLD.core); } }
        if (t < tr + 4.2) { ctx.fillStyle = '#2a356e'; ctx.fillRect(-W, y0 - 90, W * 3, 14); ctx.fillRect(-W, y0 + PL.r * PL.p + 10, W * 3, 14); ctx.fillStyle = lin(ctx, gx - 30, 0, gx + 30, 0, [[0, '#1e2862'], [.5, '#3a4a8c'], [1, '#1e2862']]); ctx.fillRect(gx - 30, y0 - 96, 60, PL.r * PL.p + 126);
          for (let k = 0; k < 8; k++) { const y = y0 + (k * 2 + (Math.floor((t - tr) * 6) % 2)) * PL.p; ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.arc(gx, y, 9, 0, 7); ctx.fill(); halo(ctx, gx, y, 22, .5, CYAN.body, CYAN.core); } }
      },
      els: [FN('eighty-four', (ctx, t, u) => { shade(ctx, 960, 150, 300, 90, u); gnum(ctx, '384', 960, 185, 120, u); }, { d: .7, to: ['failed', .6] })],
      out: IRIS(...wellAt(15, 9), 16, { lead: .45, dur: 1.0 }) }),
    // 12.08 the bench: two ingredient bottles slide together and clash, an amber spark · 12.09 the camera pulls back: the chemist and the
    // disc both turn toward it; neither saw it coming
    shot({ id: '12.08', type: 'M', push: .02, c0: [960, 640, 1.6], cam: [['Neither', 960, 560, 1.0, 1.6]],
      bg: (ctx, t, s) => {
        room(ctx, t, { top: '#0a0d30', bot: '#171a4c', lamp: [960, 200, 700, .25] }); ctx.fillStyle = '#1b1838'; ctx.fillRect(-W, 780, W * 3, 26); ctx.fillStyle = '#0c0a22'; ctx.fillRect(-W, 806, W * 3, H);
        const tc = at(s, 'clashed') - .15, sl = sineIO(span(t, at(s, 'Two') - .1, tc)), hit = t - tc, rec = hit > 0 ? Math.exp(-hit * 4) : 0;
        bottle(ctx, lerp(640, 904, sl) - 18 * rec, 780, 90, t, { mark: 0, rot: -.05 * rec }); bottle(ctx, lerp(1280, 1016, sl) + 18 * rec, 780, 90, t, { mark: 1, rot: .05 * rec });
        if (hit > 0) { const k = Math.exp(-hit * 1.6); halo(ctx, 960, 690, 300 * (1 + hit), .95 * k + .25, AMBER.base, AMBER.core); halo(ctx, 960, 690, 120, 1.0 * Math.exp(-hit * 5), '#ffffff', '#ffffff'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(AMBER.lit, .9 * Math.exp(-hit * 3)); ctx.lineWidth = 4;
          for (let i = 0; i < 12; i++) { const q = i / 12 * Math.PI * 2 + .2, r0 = 40 + hit * 260, r1 = r0 + 60; ctx.beginPath(); ctx.moveTo(960 + Math.cos(q) * r0, 690 + Math.sin(q) * r0); ctx.lineTo(960 + Math.cos(q) * r1, 690 + Math.sin(q) * r1); ctx.stroke(); } ctx.restore(); }
        const pk = on(t, s, 'people', .6), mk = on(t, s, 'machine', .6), lean = on(t, s, 'seen', .6);
        personW(ctx, 420 - 20 * lean, 900, 400, { pose: 'look', dir: 1, look: lerp(-.3, .25, pk), glow: 1.1 }); disc(ctx, 1500 + 20 * lean, 520, 84, t, { think: .5 + .5 * mk });
        if (mk > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .4 * mk); ctx.lineWidth = 2; ctx.setLineDash([8, 10]); ctx.beginPath(); ctx.moveTo(1420, 560); ctx.lineTo(1040, 680); ctx.stroke(); ctx.restore(); }
      },
      out: PORT([930, 660, 60, 60], { lead: .5, dur: 1.1, radius: 30 }) }),
    // 12.10 seven flasks; a month later six fill with gold, one stays empty, "6 / 7"
    shot({ id: '12.10', type: 'E', push: .02, c0: [960, 560, .94], cam: [['worked', 960, 600, 1.08, 2.2]],
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 560, 1000, .4], stars: 24 }); ctx.fillStyle = '#231d44'; ctx.fillRect(200, 700, 1520, 16); ctx.fillStyle = rgba(GOLD.lit, .2); ctx.fillRect(200, 700, 1520, 2);
        const tw = at(s, 'worked'); for (let i = 0; i < 7; i++) { const x = 960 + (i - 3) * 200, good = i !== 3, k = good ? sineIO(clamp((t - tw - Math.abs(i - 3) * .1) / .6)) : 0; flaskG(ctx, x, 700, 128, good ? .1 + .75 * k : .06, good && k > .5 ? GOLD.base : '#3a3f62', t); }
      },
      els: [FN('six', (ctx, t, u) => { shade(ctx, 960, 220, 320, 100, u); gnum(ctx, '6 / 7', 960, 260, 120, u); }, { d: .7 })],
      out: PORT([1560 - 40, 625, 80, 48], { lead: .5, dur: 1.1, radius: 16 }) }),
    // 11.01 flowing water as cream streamlines; the equation above, "11" · 11.02 the lines come out of a kitchen tap and swell into an
    // ocean wave
    shot({ id: '11.01', type: 'E', push: .02, c0: [960, 540, 1.3], cam: [[['11.01', .2], 960, 540, 1.0, 2.0]],
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 560, 1000, .42], stars: 0 }); const kt = sineIO(on(t, s, 'tap', 1.0)), kw = sineIO(on(t, s, 'ocean wave', 1.2)), TP = [360, 330];
        if (kt > 0) { ctx.save(); ctx.globalAlpha *= kt; ctx.fillStyle = STEEL.base; rr(ctx, TP[0] - 160, TP[1] - 70, 150, 40, 14); ctx.fill(); rr(ctx, TP[0] - 30, TP[1] - 70, 40, 60, 12); ctx.fill(); ctx.fillStyle = STEEL.lit; ctx.fillRect(TP[0] - 120, TP[1] - 100, 60, 14); ctx.restore(); }
        for (let i = 0; i < 15; i++) { const yb = 430 + i * 26, pts = []; for (let k = 0; k <= 60; k++) { const x = -60 + k * 34; let y = yb + 16 * Math.sin(x * .006 + t * 1.2 + i * .7);
            const conv = kt * Math.exp(-Math.max(0, x - TP[0]) / 380); y = lerp(y, TP[1] + (i - 7) * 4, conv); const xx = lerp(x, Math.max(x, TP[0]), kt * (x < TP[0] ? 1 : 0));
            const wv = kw * 260 * Math.exp(-(((x - 1380) / 300) ** 2)) * (1 - i / 22); y -= wv; pts.push([xx, y]); }
          ctx.strokeStyle = rgba(P.cream, .32 + .3 * (i % 4 === 0)); ctx.lineWidth = 2.4; ctx.setLineDash([60, 26]); ctx.lineDashOffset = -t * 140 - i * 30; ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
        ctx.setLineDash([]); if (kw > .3) { for (let i = 0; i < 26; i++) { const q = i / 26, x = 1380 + 90 * Math.cos(q * 5), y = 430 - 260 * kw + 30 * Math.sin(q * 7 + t * 2); halo(ctx, x, y, 10, .5 * kw, P.cream, '#ffffff'); } }
      },
      els: [FN('math', (ctx, t, u) => { shade(ctx, 960, 160, 560, 80, u * .9); formula(ctx, 960, 180, 46, u); }, { d: .8, to: ['tap', -.2] })],
      fg: (ctx, t, s) => pnAt(ctx, t, s, '11.01', 11, 300, 470, '11.02'),
      out: PORT([1380 - 32, 170 - 18, 64, 36], { lead: .5, dur: 1.15 }) }),
    // 11.03 * a tiny whirlpool spins faster and tighter, the camera leans in; on "infinitely fast" its eye flashes: "∞"
    shot({ id: '11.03', type: 'E', push: .0, cam: [['faster', 960, 540, 1.15, 3.0], ['infinitely', 960, 540, 1.45, 1.2]],
      bg: (ctx, t, s) => {
        wipe(ctx, '#050820'); const k = span(t, s.a, at(s, 'infinitely')), sp = (t - s.a) * (1.2 + 8 * k * k * k) + 0;
        let ang = 0; { const n = 60; for (let i = 0; i < n; i++) { const tt = s.a + (t - s.a) * i / n, kk = span(tt, s.a, at(s, 'infinitely')); ang += (1.2 + 9 * kk * kk * kk) * (t - s.a) / n; } }
        vortex(ctx, 960, 540, 620, t, { spin: ang, tight: .2 + .75 * k, arms: 11, gold: true });
        const fl = on(t, s, 'infinitely', .3); if (fl > 0) { halo(ctx, 960, 540, 220 * fl, .8 * Math.exp(-(t - at(s, 'infinitely')) * 1.5) + .2, GOLD.base, GOLD.core); }
      },
      els: [FN('infinitely', (ctx, t, u) => { const a = 150, n = 96, k = sineIO(u), pts = []; for (let i = 0; i <= n * k; i++) { const q = i / n * Math.PI * 2, d = 1 + Math.sin(q) ** 2; pts.push([960 + a * Math.cos(q) / d, 540 + a * Math.sin(q) * Math.cos(q) / d]); }
        glowPath(ctx, pts, GOLD.lit, 8, 1, { gw: 5 }); }, { d: .8 })],
      out: IRIS(960, 540, 30, { lead: .45, dur: 1.0 }) }),
    // 11.04 a real drop falls in a kitchen sink and lands calmly
    shot({ id: '11.04', type: 'M', push: .02,
      bg: (ctx, t, s) => {
        room(ctx, t, { top: '#0a0d30', bot: '#181b4c', lamp: [1500, 160, 800, .25] }); ctx.fillStyle = '#1d2050'; ctx.fillRect(-W, 560, W * 3, H); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-W, 560, W * 3, 3);
        ctx.fillStyle = lin(ctx, 0, 580, 0, 900, [[0, '#2a3670'], [1, '#141c4c']]); ctx.beginPath(); ctx.ellipse(960, 640, 520, 110, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#0e1546'; ctx.beginPath(); ctx.ellipse(960, 650, 470, 86, 0, 0, 7); ctx.fill();
        ctx.fillStyle = lin(ctx, 0, 600, 0, 700, [[0, '#2c4bb0'], [1, '#1a2d78']]); ctx.beginPath(); ctx.ellipse(960, 660, 430, 64, 0, 0, 7); ctx.fill();
        ctx.save(); ctx.lineCap = 'butt'; ctx.strokeStyle = lin(ctx, 920, 0, 1140, 0, [[0, STEEL.shade], [.35, STEEL.lit], [1, STEEL.base]]); ctx.lineWidth = 40;
        ctx.beginPath(); ctx.moveTo(960, 566); ctx.lineTo(960, 300); ctx.bezierCurveTo(960, 168, 1110, 168, 1110, 282); ctx.stroke();
        ctx.strokeStyle = rgba(STEEL.core, .55); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(952, 556); ctx.lineTo(952, 300); ctx.bezierCurveTo(952, 182, 1090, 178, 1098, 262); ctx.stroke();
        ctx.fillStyle = STEEL.deep; ctx.beginPath(); ctx.ellipse(1110, 284, 20, 6, 0, 0, 7); ctx.fill(); ctx.fillStyle = STEEL.base; rr(ctx, 920, 548, 80, 20, 8); ctx.fill();
        ctx.translate(960, 470); ctx.rotate(-.35); ctx.fillStyle = STEEL.lit; rr(ctx, 0, -8, 78, 16, 8); ctx.fill(); ctx.restore();
        const td = at(s, 'Real') - .1, f = t - td, imp = .62; if (f > 0 && f < imp) { const y = lerp(292, 652, (f / imp) ** 2); ctx.fillStyle = rgba('#bcd8ff', .95); ctx.beginPath(); ctx.ellipse(1110, y, 9, 13, 0, 0, 7); ctx.fill(); }
        if (f > imp) { const g = f - imp; for (let k = 0; k < 3; k++) { const rr2 = (g - k * .25) * 160; if (rr2 <= 0) continue; ctx.strokeStyle = rgba('#bcd8ff', .5 * Math.exp(-(g - k * .25) * 1.2)); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(1110, 662, rr2, rr2 * .16, 0, 0, 7); ctx.stroke(); }
          const cr = clamp(g / .35); if (cr < 1) for (let i = 0; i < 9; i++) { const q = Math.PI + i / 8 * Math.PI, d = 30 * cr; ctx.fillStyle = rgba('#d8ecff', .8 * (1 - cr)); ctx.beginPath(); ctx.arc(1110 + Math.cos(q) * d * 1.6, 662 + Math.sin(q) * d * 1.2 - 20 * Math.sin(Math.PI * cr), 4, 0, 7); ctx.fill(); } }
      },
      out: lineOpen(660, { lead: .4, dur: 1.0 }) }),
    // 11.05 the equation over a small whirlpool; on "broken" it cracks apart · 11.06 a question mark rises over the whirlpool
    shot({ id: '11.05', type: 'E', push: .02,
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 560, 1000, .4], stars: 20 }); vortex(ctx, 960, 760, 150, t, { spin: t * 2.2, tight: .7, arms: 9 });
        const qk = on(t, s, 'Nobody', .8); if (qk > 0) { const y = lerp(700, 610, expoOut(qk)); T(ctx, '?', 960, y, { size: 150, serif: true, col: P.cream, align: 'center', a: qk }); }
      },
      els: [FN('11.05', (ctx, t, u, s) => formula(ctx, 960, 340, 62, u, span(t, at(s, 'broken') - .1, at(s, 'broken') + .7)), { d: .7 })],
      out: IRIS(960, 760, 40, { lead: .45, dur: 1.0 }) }),
    // 11.07 ten thousand programs: cyan points stream at the whirlpool from every side, "10,000" · 11.08 four day marks light; on "how it
    // breaks" its eye gets a gold circle (that point becomes star 11)
    shot({ id: '11.07', type: 'E', push: .02,
      bg: (ctx, t, s) => {
        wipe(ctx, '#050820'); vortex(ctx, 960, 560, 300, t, { spin: t * 1.8, tight: .65, arms: 10 });
        const t0 = at(s, 'ten thousand') - .2, n = Math.round(10000 * clamp((t - t0) / .8)); ctx.fillStyle = rgba(CYAN.body, .75);
        for (let i = 0; i < n; i++) { const q = H01(i * 1.7 + 11) * Math.PI * 2, ph = H01(i * 2.3 + 7), u = ((t - t0) * (.18 + .1 * H01(i + 3)) + ph) % 1, r = lerp(1200, 40, u * u * (3 - 2 * u)); ctx.fillRect(960 + Math.cos(q + u * 1.4) * r, 560 + Math.sin(q + u * 1.4) * r * .8, 2.4, 2.4); }
        const gk = on(t, s, 'breaks', .9); if (gk > 0) { glowPath(ctx, Array.from({ length: 49 }, (_, i) => { const q = -Math.PI / 2 + i / 48 * Math.PI * 2 * sineIO(gk); return [960 + Math.cos(q) * 46, 560 + Math.sin(q) * 46]; }), GOLD.lit, 4, 1, { gw: 5 }); halo(ctx, 960, 560, 90, .5 * gk, GOLD.base, GOLD.core); }
      },
      els: [FN('ten thousand', (ctx, t, u) => { shade(ctx, 960, 160, 360, 100, u); gnum(ctx, '10,000', 960, 200, 120, u); }, { d: .7, to: ['four', -.1] }),
        FN('four', (ctx, t, u, s) => { const x0 = 760, gap = 133; for (let i = 0; i < 4; i++) { const k = clamp((t - at(s, 'four') - i * .18) / .3); ctx.fillStyle = k > 0 ? mixHex('#3a4a8c', GOLD.lit, k) : '#2c3d84'; ctx.fillRect(x0 + i * gap - 40, 160, 80, 10); if (k > 0) halo(ctx, x0 + i * gap, 165, 40, .4 * k, GOLD.base, GOLD.core); }
          caps(ctx, '4 DAYS', 960, 230, span(u, .2, 1), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 }); }, { d: .6 })],
      out: PULL([806 - 32, 628 - 18, 64, 36], { lead: .5, dur: 1.2 }) }),
  ];
}
// constants used inside the shot list (kept here for the carriers that look them up)
const FLOOR12 = 860, LABEL12 = [910, 470, 80, 45], WELL12 = [...wellAt(11, 7).map((v) => v - 16), 32, 32];
function BYL() { return 560 + 70; }   // 13.10: the dashed equal line in the sheet (world y); the camera there is centred on y 700 at zoom 1.5
