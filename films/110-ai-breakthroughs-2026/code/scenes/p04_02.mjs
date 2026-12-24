// Film 110 · builder C · places 4–2 (04.01–02.21, + eC6 and eC7 when their clip slots are on)
// 4 Mary's voice (fingerprint → voice wave, chip, home video, the call: the wave reaches the grandchildren = wow) → lamp → ember →
// 3 the Herculaneum scroll (Vesuvius, the reader, flakes, scanner ring, black on black, virtual unrolling: gold letters connect = wow,
//   the cushion, the good life, 600+ sealed) → the scroll ends become number dots →
// 2 Riemann (number field, primes, building blocks, the padlock again, the number line, Riemann by candle, 167 YEARS, generations,
//   $1,000,000, the theorem tower on a dashed foundation, Alpöge + machine, question → MR6 → code block, check gate: the primes get
//   their wave = wow, ≈ 0, the empty human side, the arch of people, the open ring, the path) → star 2 → the clinic lamp (p01)
import * as K from '../lib/f110_kit.mjs';
import { PN, toClip, lineOpen } from './common.mjs';
import { disc, amberP, gpath, lab, dawnWash, nightC, circOpen, checkG, checkGate, fingerprint, paperS, phoneUI, PH, street, handRim } from './p08_05.mjs';
const { W, H, P, GOLD, AMBER, CYAN, PAPER, INK, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, rise, on, live, at, shot, FN, caps, big, T,
  rgba, mixHex, lin, rad, halo, drift, prng, hash01, back, measure, personA, ground, phone, uiBar, uiCheck, nameC, scroll, primeLine, PRIMES, starDot,
  constellation, litAt, starPos, sayWords, PULL, PORT, IRIS, CUT, mrPre } = K;

// ======================================================================= small shared pieces
const fig = (ctx, x, y, h, o = {}) => amberP(ctx, x, y, h, o);
const ring = (ctx, x, y, r, col, a, w = 3) => { if (a <= 0) return; ctx.save(); ctx.strokeStyle = rgba(col, a); ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore(); };
// the question ring (a spoken question): a dashed cream ring that turns slowly, a small gap at the top. u 0..1 draws it round
function qRing(ctx, x, y, r, t, u, o = {}) {
  if (u <= 0) return; const k = sineIO(clamp(u)); ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (o.a ?? 1); ctx.translate(x, y); ctx.rotate(t * .25);
  ctx.setLineDash([14, 12]); ctx.strokeStyle = rgba(P.cream, .75); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2 + .25, -Math.PI / 2 + .25 + (Math.PI * 2 - .5) * k); ctx.stroke();
  ctx.setLineDash([]); ctx.fillStyle = P.cream; for (const q of [-Math.PI / 2 + .25, -Math.PI / 2 + .25 + (Math.PI * 2 - .5) * k]) { ctx.beginPath(); ctx.arc(Math.cos(q) * r, Math.sin(q) * r, 5, 0, 7); ctx.fill(); }
  ctx.restore();
}
// the open ring (still open): gold, a gap that does not close; o { gap (rad), col, w }
function openRing(ctx, x, y, r, t, u, o = {}) {
  if (u <= 0) return; const gap = o.gap ?? .7, k = sineIO(clamp(u)), q0 = -Math.PI / 2 + gap / 2 + .05 * Math.sin(t * .6), q1 = q0 + (Math.PI * 2 - gap) * k, col = o.col || GOLD.lit;
  const pts = []; for (let j = 0; j <= 120; j++) { const q = lerp(q0, q1, j / 120); pts.push([x + Math.cos(q) * r, y + Math.sin(q) * r]); } gpath(ctx, pts, col, o.w ?? 6, .95, { gw: 4 });
  for (const q of [q0, q1]) halo(ctx, x + Math.cos(q) * r, y + Math.sin(q) * r, 30, .55 * k, GOLD.base, GOLD.core);
}
// a 16:9 window that rises for a clip (eCx lead-ins)
function clipWin(ctx, x, y, w, u) { if (u <= 0) return; const k = quartIO(clamp(u)), h = w * 9 / 16; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = rgba('#05070f', .9); ctx.beginPath(); ctx.roundRect(x, y + h * (1 - k) / 2, w, h * k, 10); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); }

// ======================================================================= PLACE 4 · Mary's voice
const WIN4 = [180, 150, 380, 460];          // the window of her room
const SEAT = [1080, 760];                   // her hip on the seat; she faces left, toward the window
const LAMP4 = [1330, 400];                  // the shade of the standing lamp (04.11 → iris → the ember of 03.01)
const TABLE = [1262, 786];                  // the side table with the telephone
const KW = [321, 577, 18, 13];              // the grandchildren's lit window in the skyline across the street (04.10 pulls into it)
const gHead = (up = 0) => { const lean = lerp(.2, .03, up), sx = 8 + 196 * Math.sin(lean), sy = -196 * Math.cos(lean); return [SEAT[0] + sx - 16 - 6 * up, SEAT[1] + sy - 58 - 8 * up]; };
const HEADC = gHead(0), MOUTH = [HEADC[0] - 38, HEADC[1] + 14];
const CAMR = [930, 540, 1.2];               // the room framing shared by 04.07 (end), eC6, 04.08 (start) and 04.11 (start)
function room4(ctx, t, o = {}) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, 900, [[0, '#0c1239'], [1, '#18204f']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = lin(ctx, 0, 900, 0, 1260, [[0, '#10163f'], [1, '#060a24']]); ctx.fillRect(-W, 900, W * 3, 800);
  ctx.fillStyle = rgba('#3a4a90', .3); ctx.fillRect(-W, 897, W * 3, 3);
  ctx.fillStyle = rgba('#0a0f30', .55); ctx.fillRect(-W, 640, W * 3, 260); ctx.fillStyle = rgba('#3b4a8c', .35); ctx.fillRect(-W, 636, W * 3, 5);   // wainscot and its rail
  for (let x = -400; x < 2400; x += 150) { ctx.fillStyle = rgba('#05081e', .35); ctx.fillRect(x, 660, 3, 220); }
  const [wx, wy, ww, wh] = WIN4; ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#0a1442'], [.7, '#1a2462'], [1, mixHex('#1a2462', AMBER.base, .3)]]); ctx.fillRect(wx, wy, ww, wh);
  const r = prng(4101); for (let i = 0; i < 46; i++) { const x = wx + r() * ww, y = wy + r() * wh * .7; ctx.fillStyle = rgba('#e6ecff', (.25 + .5 * r()) * (.75 + .25 * Math.sin(t * 1.3 + i))); ctx.fillRect(x, y, 1.8, 1.8); }
  ctx.fillStyle = '#080c2a'; ctx.beginPath(); ctx.moveTo(wx, wy + wh); for (let x = wx; x <= wx + ww + 20; x += 22) ctx.lineTo(x, wy + wh - 34 - 36 * hash01(Math.floor(x / 22) + 7)); ctx.lineTo(wx + ww, wy + wh); ctx.closePath(); ctx.fill();
  ctx.fillRect(KW[0] - 30, KW[1] - 24, 82, 80);   // the taller house across the street with their window
  for (let i = 0; i < 16; i++) { ctx.fillStyle = rgba(AMBER.lit, .45 + .3 * Math.sin(t * .7 + i * 2)); ctx.fillRect(wx + 10 + hash01(i * 7) * (ww - 20), wy + wh - 30 + hash01(i * 3) * 24, 3, 3); }
  const kw = clamp(o.kw ?? 0); halo(ctx, KW[0] + KW[2] / 2, KW[1] + KW[3] / 2, 30 + 60 * kw, .35 + .5 * kw, AMBER.base, GOLD.core);
  ctx.fillStyle = mixHex(AMBER.lit, GOLD.core, kw); ctx.fillRect(KW[0], KW[1], KW[2], KW[3]); ctx.fillStyle = '#080c2a'; ctx.fillRect(KW[0] + KW[2] / 2 - 1, KW[1], 2, KW[3]);
  ctx.restore();
  ctx.strokeStyle = '#26306c'; ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * .45); ctx.lineTo(wx + ww, wy + wh * .45); ctx.stroke();
  ctx.fillStyle = '#1e2760'; ctx.fillRect(wx - 26, wy + wh, ww + 52, 16);
  for (const [cx, d] of [[wx - 40, -1], [wx + ww + 40, 1]]) { ctx.fillStyle = lin(ctx, cx - 50, 0, cx + 50, 0, [[0, '#131b4c'], [.5, '#1f285c'], [1, '#131b4c']]); ctx.beginPath(); ctx.moveTo(cx - 46, wy - 40); ctx.lineTo(cx + 46, wy - 40);
    ctx.quadraticCurveTo(cx + 30 + 6 * Math.sin(t * .5 + d), (wy + wh) / 2 + 200, cx + 40 + d * 10, 900); ctx.lineTo(cx - 40 + d * 10, 900); ctx.quadraticCurveTo(cx - 30, (wy + wh) / 2 + 200, cx - 46, wy - 40); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#0d1336'; ctx.fillRect(-W, wy - 56, W * 3, 10);
  // a framed photograph on the wall: two small figures in warm light (the family)
  { const [fx, fy] = [890, 236];   // right of the name spot (720, 330), above her chair
    ctx.fillStyle = '#2a2350'; ctx.fillRect(fx, fy, 132, 104); ctx.fillStyle = lin(ctx, 0, fy + 10, 0, fy + 94, [[0, '#5a4660'], [1, '#8a6a58']]); ctx.fillRect(fx + 10, fy + 10, 112, 84);
    ctx.fillStyle = rgba('#2a1d24', .8); for (const [px, ph] of [[fx + 48, 50], [fx + 82, 36]]) { ctx.beginPath(); ctx.arc(px, fy + 94 - ph - 8, 7, 0, 7); ctx.fill(); ctx.fillRect(px - 7, fy + 94 - ph, 14, ph); }
    ctx.strokeStyle = rgba(AMBER.lit, .3); ctx.lineWidth = 2; ctx.strokeRect(fx, fy, 132, 104); }
  const lo = o.lamp ?? 1, [lx, ly] = LAMP4; halo(ctx, lx, ly + 20, 660, .38 * lo, AMBER.base, AMBER.lit);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, ly + 40, 0, 900, [[0, rgba(AMBER.base, .22 * lo)], [1, rgba(AMBER.base, 0)]]);
  ctx.beginPath(); ctx.moveTo(lx - 70, ly + 40); ctx.lineTo(lx + 70, ly + 40); ctx.lineTo(lx + 330, 900); ctx.lineTo(lx - 330, 900); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, ly - 300, 0, ly - 40, [[0, rgba(AMBER.base, 0)], [1, rgba(AMBER.base, .14 * lo)]]); ctx.beginPath(); ctx.moveTo(lx - 44, ly - 40); ctx.lineTo(lx + 44, ly - 40); ctx.lineTo(lx + 160, ly - 300); ctx.lineTo(lx - 160, ly - 300); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(lx - 4, ly + 40, 8, 900 - ly - 40); ctx.beginPath(); ctx.ellipse(lx, 900, 46, 10, 0, 0, 7); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, ly - 40, 0, ly + 40, [[0, mixHex('#3a3150', AMBER.lit, .7 * Math.min(1, lo))], [1, mixHex('#3a3150', AMBER.core, .85 * Math.min(1, lo))]]); ctx.beginPath(); ctx.moveTo(lx - 44, ly - 40); ctx.lineTo(lx + 44, ly - 40); ctx.lineTo(lx + 70, ly + 40); ctx.lineTo(lx - 70, ly + 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#3b2f6e', .55); ctx.beginPath(); ctx.ellipse(1000, 968, 560, 48, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(AMBER.base, .2); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(1000, 968, 520, 38, 0, 0, 7); ctx.stroke();
  const [tx, ty] = TABLE; ctx.fillStyle = '#141b4c'; ctx.fillRect(tx - 70, ty, 140, 12); ctx.fillRect(tx - 6, ty + 12, 12, 900 - ty - 12); ctx.fillRect(tx - 40, 892, 80, 8);
  ctx.strokeStyle = rgba(AMBER.lit, .35 * lo); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 70, ty); ctx.lineTo(tx + 70, ty); ctx.stroke();
  telephone(ctx, tx, ty, t, { lifted: o.lifted ?? 0, glow: o.phoneGlow ?? 0 });
  if ((o.dim ?? 0) > 0) { ctx.fillStyle = rgba('#05081c', .7 * o.dim); ctx.fillRect(-W, -H, W * 3, H * 3); }
}
function telephone(ctx, x, y, t, o = {}) {   // a classic telephone on the side table (body, dial, handset on the cradle unless lifted)
  ctx.save(); ctx.translate(x, y); const g = clamp(o.glow ?? 0); if (g > 0) halo(ctx, 0, -20, 90, .5 * g, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#342a5c'; ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.lineTo(34, -34); ctx.lineTo(-34, -34); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(34, -34); ctx.lineTo(46, 0); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -16, 11, 0, 7); ctx.stroke();
  if ((o.lifted ?? 0) < .5) { ctx.fillStyle = '#3a3064'; ctx.beginPath(); ctx.roundRect(-44, -50, 88, 14, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(-40, -46, 12, 9, 0, 0, 7); ctx.ellipse(40, -46, 12, 9, 0, 0, 7); ctx.fill(); }
  ctx.restore();
}
// Mary in her armchair, side view, facing left. o { up 0..1 (sits upright, head raised), handset 0..1, a }
function granny(ctx, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const [x, y] = SEAT, up = clamp(o.up ?? 0), hs = clamp(o.handset ?? 0), br = Math.sin(t * 1.5) * 1.6, lean = lerp(.2, .03, up);
  ctx.save(); ctx.globalAlpha *= a;
  halo(ctx, x + 60, y - 240, 260, .22, AMBER.base, AMBER.lit);   // the lamp's warmth on the wall behind her
  ctx.fillStyle = lin(ctx, x + 40, 0, x + 170, 0, [[0, '#2d2a6a'], [1, '#1b1a4e']]); ctx.beginPath(); ctx.roundRect(x + 40, y - 330, 130, 370, 44); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x + 126, y - 286, 44, -Math.PI * .9, -Math.PI * .05); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 170, y - 286); ctx.lineTo(x + 170, y + 20); ctx.stroke();
  ctx.fillStyle = '#25235c'; ctx.beginPath(); ctx.roundRect(x - 160, y - 4, 340, 76, 24); ctx.fill(); ctx.fillStyle = '#0d1340'; ctx.fillRect(x - 136, y + 66, 16, 72); ctx.fillRect(x + 146, y + 66, 16, 72);
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const body = (c) => { const g = lin(ctx, -220, -300, 80, 140, [[0, '#3a4486'], [1, '#1c2356']]); c.fillStyle = g; c.strokeStyle = g; };
  body(ctx); ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(-160, -16); ctx.lineTo(-176, 128); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-196, 136, 30, 11, 0, 0, 7); ctx.fill();   // shin, foot
  ctx.lineWidth = 66; ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(-156, -22); ctx.stroke();   // thigh
  const sx = 8 + 196 * Math.sin(lean), sy = -196 * Math.cos(lean) + br;
  ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-36, 0); ctx.quadraticCurveTo(sx - 52, sy + 70, sx - 40, sy + 18); ctx.quadraticCurveTo(sx, sy - 4, sx + 38, sy + 10); ctx.quadraticCurveTo(sx + 44, sy + 100, 40, 0); ctx.closePath(); ctx.fill();   // torso (cardigan)
  ctx.fillStyle = '#4a3a78'; ctx.beginPath(); ctx.moveTo(-214, -66); ctx.quadraticCurveTo(-120, -86, 20, -58); ctx.lineTo(26, 6); ctx.quadraticCurveTo(-110, 22, -206, 58); ctx.closePath(); ctx.fill();   // the blanket on her knees
  ctx.strokeStyle = rgba(AMBER.base, .45); ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 70, -64 - i * 2); ctx.lineTo(-196 + i * 70, 40 - i * 6); ctx.stroke(); }
  ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-214, -66); ctx.quadraticCurveTo(-120, -86, 20, -58); ctx.stroke();
  const hx = sx - 16 - 6 * up, hy = sy - 58 - 8 * up; body(ctx); ctx.fillRect(sx - 30, sy - 30, 24, 34);   // neck
  ctx.beginPath(); ctx.arc(hx, hy, 40, 0, 7); ctx.fill(); ctx.fillStyle = '#4a4f8a'; ctx.beginPath(); ctx.arc(hx + 34, hy - 22, 20, 0, 7); ctx.fill();   // head, the grey bun
  ctx.fillStyle = rgba('#8c93c8', .35); ctx.beginPath(); ctx.arc(hx + 6, hy - 8, 36, Math.PI * 1.05, Math.PI * 1.9); ctx.lineTo(hx + 6, hy - 8); ctx.fill();   // grey hair catching the light
  ctx.strokeStyle = rgba(AMBER.lit, .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hx, hy, 40, -Math.PI * .55, Math.PI * .3); ctx.stroke(); ctx.beginPath(); ctx.arc(hx + 34, hy - 22, 20, -Math.PI * .8, Math.PI * .45); ctx.stroke();
  ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(sx + 38, sy + 12); ctx.quadraticCurveTo(sx + 46, sy + 100, 40, 0); ctx.stroke();   // the lamp's rim on her back
  ctx.strokeStyle = rgba('#a9bcff', .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(hx, hy, 40, Math.PI * .7, Math.PI * 1.25); ctx.stroke();   // cool window rim on the face side
  body(ctx); const el = hs > 0 ? [sx - 46, sy + 80] : [sx - 26, sy + 116], hd = hs > 0 ? [lerp(-110, hx - 30, hs), lerp(-60, hy + 28, hs)] : [-112, -58];
  ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(sx - 6, sy + 26); ctx.lineTo(el[0], el[1]); ctx.stroke(); ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(el[0], el[1]); ctx.lineTo(hd[0], hd[1]); ctx.stroke();
  ctx.strokeStyle = rgba(AMBER.lit, .5); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(sx - 6, sy + 12); ctx.lineTo(el[0] + 4, el[1] - 14); ctx.stroke();
  if (hs > 0) { ctx.save(); ctx.globalAlpha *= clamp(hs * 2); ctx.translate(hd[0] + 6, hd[1] - 30); ctx.rotate(.25); ctx.fillStyle = '#3a3064'; ctx.beginPath(); ctx.roundRect(-8, -40, 16, 80, 8); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-4, -40, 13, 9, .3, 0, 7); ctx.ellipse(-4, 40, 13, 9, -.3, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(AMBER.lit, .7); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  ctx.fillStyle = '#2a2a66'; ctx.beginPath(); ctx.roundRect(x - 150, y - 84, 220, 40, 18); ctx.fill(); ctx.beginPath(); ctx.arc(x - 150, y - 60, 28, 0, 7); ctx.fill();   // near armrest
  ctx.fillStyle = '#211f5a'; ctx.fillRect(x - 160, y - 60, 30, 90);
  ctx.strokeStyle = rgba(AMBER.lit, .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 140, y - 84); ctx.lineTo(x + 60, y - 84); ctx.stroke();
  ctx.restore();
  return { head: [x + hx, y + hy], mouth: [x + hx - 38, y + hy + 14], hand: [x + hd[0], y + hd[1]] };
}
// the voice: an amber line. o { amp, jag 0..1 (robot), env(k), a, col, w, ph }
function voice(ctx, x0, y0, x1, y1, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const n = Math.max(8, Math.round(Math.hypot(x1 - x0, y1 - y0) / 5)), pts = [], amp = o.amp ?? 20, jag = clamp(o.jag ?? 0), ph = o.ph ?? t * 7;
  for (let i = 0; i <= n; i++) { const k = i / n, e = (o.env ? o.env(k) : Math.sin(Math.PI * Math.min(1, k * 1.15))) * amp;
    const sm = Math.sin(k * 26 - ph) * .65 + Math.sin(k * 61 - ph * 1.7) * .35, sq = Math.sign(Math.sin(k * 34 - ph * 1.3)) * (.55 + .45 * Math.sign(Math.sin(k * 9 - ph * .4))), yy = lerp(sm, sq, jag);
    pts.push([lerp(x0, x1, k), lerp(y0, y1, k) + e * yy]); }
  gpath(ctx, pts, o.col || AMBER.lit, o.w ?? 3, a, { gw: o.gw ?? 4 });
}
// 04.01: the fingerprint of the marked paper (05.11) unwinds: its core spiral straightens into her voice line, outer end first. m 0..1
function unwind(ctx, t, m, o = {}) {
  const R = o.R ?? 150, [cx, cy] = MOUTH, xe = o.xe ?? 600, amp = o.amp ?? 20, turns = 5.2, N = 260, c = Math.cos(.3), s = Math.sin(.3);
  const fa = 1 - clamp(m * 2.2); if (fa > 0) { ctx.save(); ctx.globalAlpha *= fa; fingerprint(ctx, cx, cy, R * 1.05, t, { col: AMBER.shade, lw: 2.2, n: 9, rot: .3, a: .8 }); ctx.restore(); }
  const pts = [];
  for (let j = 0; j <= N; j++) { const k = j / N, q = k * turns * Math.PI * 2 + .6, r = R * (1 - k * .94), px = Math.cos(q) * r, py = Math.sin(q) * r * 1.28;
    const wx = cx + px * c - py * s, wy = cy + px * s + py * c, mm = sineIO(clamp(m * 1.7 - k * .7)), lk = 1 - k;
    const vx = lerp(cx - 14, xe, lk), vy = cy + amp * Math.sin(Math.PI * Math.min(1, lk * 1.2)) * (Math.sin(lk * 26 - t * 7) * .65 + Math.sin(lk * 61 - t * 12) * .35);
    pts.push([lerp(wx, vx, mm), lerp(wy, vy, mm)]); }
  gpath(ctx, pts, AMBER.lit, 3.2, .95, { gw: 4 });
}
// 04.03: the head as an outline (no brain), the small chip, the thought dots
function headChip(ctx, t, o = {}) {
  const u = clamp(o.u ?? 0); if (u <= 0) return; const [x, y] = HEADC;
  ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.4; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x + 30, y + 64); ctx.quadraticCurveTo(x + 52, y + 20, x + 46, y - 18); ctx.bezierCurveTo(x + 40, y - 66, x - 14, y - 78, x - 40, y - 44); ctx.quadraticCurveTo(x - 50, y - 26, x - 48, y - 8);
  ctx.lineTo(x - 58, y + 8); ctx.lineTo(x - 48, y + 14); ctx.quadraticCurveTo(x - 50, y + 30, x - 40, y + 34); ctx.quadraticCurveTo(x - 30, y + 40, x - 14, y + 42); ctx.lineTo(x - 10, y + 66); ctx.stroke();
  ctx.restore();
  const c = clamp(o.chip ?? 0); if (c > 0) { const cxp = x + 14, cyp = y - 50, k = back(c), pul = .5 + .5 * Math.sin(t * 6) * clamp(o.pulse ?? 0);
    halo(ctx, cxp, cyp, 30, (.45 + .3 * pul) * c, CYAN.body, CYAN.core); ctx.save(); ctx.globalAlpha *= clamp(c * 3); ctx.translate(cxp, cyp); ctx.scale(k, k); ctx.fillStyle = CYAN.deep; ctx.fillRect(-7, -7, 14, 14);
    ctx.strokeStyle = CYAN.core; ctx.lineWidth = 1.5; ctx.strokeRect(-7, -7, 14, 14); for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 4, -7); ctx.lineTo(i * 4, -11); ctx.moveTo(i * 4, 7); ctx.lineTo(i * 4, 11); ctx.moveTo(-7, i * 4); ctx.lineTo(-11, i * 4); ctx.moveTo(7, i * 4); ctx.lineTo(11, i * 4); ctx.stroke(); } ctx.restore();
    const one = clamp(o.one ?? 0); if (one > 0) { ctx.save(); ctx.globalAlpha *= one; ctx.strokeStyle = rgba(GOLD.lit, .7); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(cxp + 12, cyp - 8); ctx.lineTo(cxp + 46, cyp - 30); ctx.stroke(); ctx.restore(); big(ctx, [['1', .95]], cxp + 58, cyp - 30, 34, one, { align: 'center' }); } }
  const d = clamp(o.dots ?? 0); if (d > 0) for (let i = 0; i < 9; i++) { const k = clamp(d * 1.8 - i * .09), sx0 = x - 30 + hash01(i * 3) * 50, sy0 = y - 30 + hash01(i * 5) * 50; if (k <= 0 || k >= 1) continue;
    const e = sineIO(k), px = lerp(sx0, x + 14, e), py = lerp(sy0, y - 50, e) - Math.sin(Math.PI * e) * 14; halo(ctx, px, py, 8, .7, AMBER.base, AMBER.lit); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.arc(px, py, 2.4, 0, 7); ctx.fill(); }
}
// young Mary in the home video: a laughing woman in a summer dress, arms up, hair loose (flat silhouette, warm rim). Feet at (x, y)
function girl(ctx, x, y, h, t, o = {}) {
  const sw = Math.sin(t * 2.4) * .04, col = o.col || '#3b2b2a', rim = o.rim || '#ffd9a0';
  ctx.save(); ctx.translate(x, y); ctx.scale(h, h); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const dress = () => { ctx.beginPath(); ctx.moveTo(-.07, -.62); ctx.quadraticCurveTo(-.09, -.5, -.1, -.44); ctx.quadraticCurveTo(-.2 - sw, -.26, -.24 - sw, -.2); ctx.quadraticCurveTo(0, -.16 + sw * .3, .24 - sw, -.21); ctx.quadraticCurveTo(.19 - sw, -.27, .1, -.44); ctx.quadraticCurveTo(.09, -.5, .07, -.62); ctx.closePath(); };
  ctx.strokeStyle = col; ctx.lineWidth = .05; for (const sx of [-.045, .045]) { ctx.beginPath(); ctx.moveTo(sx, -.22); ctx.lineTo(sx * 1.2, -.02); ctx.stroke(); }   // legs
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(-.06, -.01, .04, .014, 0, 0, 7); ctx.ellipse(.06, -.01, .04, .014, 0, 0, 7); ctx.fill();
  ctx.lineWidth = .042; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * .06, -.6); ctx.quadraticCurveTo(sd * .17, -.72, sd * (.15 + sw * sd * .3), -.9); ctx.stroke(); }   // arms up
  dress(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -.71, .065, 0, 7); ctx.fill(); ctx.fillRect(-.022, -.66, .044, .05);   // head, neck
  ctx.beginPath(); ctx.moveTo(-.06, -.74); ctx.quadraticCurveTo(-.1, -.62, -.12 - sw, -.52); ctx.quadraticCurveTo(-.05, -.58, -.03, -.66); ctx.closePath(); ctx.fill();   // hair blown out
  ctx.beginPath(); ctx.moveTo(.055, -.74); ctx.quadraticCurveTo(.1, -.64, .1 - sw, -.55); ctx.quadraticCurveTo(.05, -.6, .03, -.66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rim; ctx.lineWidth = .009; dress(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -.71, .065, -Math.PI * .9, -Math.PI * .1); ctx.stroke();
  ctx.restore();
}
// the home video (04.06): a warm, faded frame: a garden, the younger Mary laughing, scan lines, a soft jitter
function homeVideo(ctx, x, y, w, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; const jx = Math.round(Math.sin(t * 23) * 1.2), k = w / 1920;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26 * k); ctx.clip(); ctx.translate(x + jx * k, y); ctx.scale(k, k);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 1080, [[0, '#6b5a72'], [.55, '#b18b66'], [1, '#5a4a3c']]); ctx.fillRect(-20, 0, 1960, 1080);
  halo(ctx, 1400, 260, 520, .55, '#e9b980', '#fff0d0');
  ctx.fillStyle = '#4a3f38'; ctx.beginPath(); ctx.moveTo(-20, 760); ctx.quadraticCurveTo(900, 690, 1960, 780); ctx.lineTo(1960, 1100); ctx.lineTo(-20, 1100); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3c3330'; ctx.fillRect(300, 380, 34, 400); ctx.beginPath(); ctx.arc(318, 360, 170, 0, 7); ctx.arc(200, 420, 120, 0, 7); ctx.arc(440, 430, 130, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba('#3c3330', .9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(1500, 560); ctx.quadraticCurveTo(1640, 600, 1800, 560); ctx.stroke();   // a washing line in the garden
  for (let i = 0; i < 3; i++) { ctx.fillStyle = ['#c9a27c', '#a37e72', '#d4b48a'][i]; ctx.fillRect(1540 + i * 80, 574 + Math.sin(t * 2 + i) * 4, 44, 60); }
  girl(ctx, 960, 800 + Math.sin(t * 2.2) * 3, 520, t);
  ctx.fillStyle = rgba('#2a1d14', .22); for (let i = 0; i < 1080; i += 6) ctx.fillRect(-20, i, 1960, 2);
  ctx.fillStyle = rad(ctx, 960, 540, 1150, [[.55, rgba('#000', 0)], [1, rgba('#000', .55)]]); ctx.fillRect(-20, 0, 1960, 1080);
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26 * k); ctx.stroke(); ctx.restore();
  return { mouth: [x + (960 + 12) * k, y + (800 - 520 * .7) * k] };
}
// 04.05: the robot's voice on a cold display (steel, square steps), struck through
function scope(ctx, x, y, w, h, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = rgba('#0b1230', .92); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba('#7d92c8', .45); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = rgba('#6f86c0', .16); ctx.lineWidth = 1.2; for (let i = 1; i < 12; i++) { ctx.beginPath(); ctx.moveTo(x + w * i / 12, y + 8); ctx.lineTo(x + w * i / 12, y + h - 8); ctx.stroke(); } for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x + 8, y + h * i / 4); ctx.lineTo(x + w - 8, y + h * i / 4); ctx.stroke(); }
  ctx.restore();
}
// a child (the grandchildren): big head, short body, indigo with an amber rim on the side of the light. o { dir, lean, arms 'phone'|'up'|'down', glow, pig }
function kid(ctx, x, y, h, t, o = {}) {
  const d = o.dir ?? 1, br = Math.sin(t * 2.1 + x) * .006, lean = o.lean ?? 0, g = clamp(o.glow ?? .3);
  ctx.save(); ctx.translate(x, y); ctx.scale(h * d, h); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const bodyC = lin(ctx, -.2, 0, .2, 0, [[0, '#1f2758'], [1, mixHex('#36428a', '#8a6a6a', g * .5)]]); ctx.strokeStyle = bodyC; ctx.fillStyle = bodyC;
  ctx.lineWidth = .085; for (const sx of [-.05, .05]) { ctx.beginPath(); ctx.moveTo(sx, -.36); ctx.lineTo(sx * 1.1, -.03); ctx.stroke(); }
  ctx.fillStyle = '#151c48'; ctx.beginPath(); ctx.ellipse(-.06, -.015, .06, .022, 0, 0, 7); ctx.ellipse(.07, -.015, .06, .022, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(0, -.36); ctx.rotate(lean);
  ctx.fillStyle = bodyC; ctx.beginPath(); ctx.roundRect(-.13, -.3 + br, .26, .32, .08); ctx.fill();
  const arms = o.arms || 'down', sh = [.08, -.25 + br]; ctx.strokeStyle = bodyC; ctx.lineWidth = .07;
  const arm = (p, q) => { ctx.beginPath(); ctx.moveTo(sh[0] * (p[0] < 0 ? -1 : 1), sh[1]); ctx.quadraticCurveTo(p[0], p[1], q[0], q[1]); ctx.stroke(); };
  if (arms === 'phone') { arm([.2, -.16], [.3, -.2]); arm([-.02, -.1], [.22, -.14]); } else if (arms === 'up') { arm([.2, -.4], [.2, -.56]); arm([-.2, -.4], [-.18, -.55]); } else { arm([.14, -.12], [.14, -.02]); arm([-.14, -.12], [-.14, -.02]); }
  ctx.fillStyle = bodyC; ctx.beginPath(); ctx.arc(.02, -.42 + br, .13, 0, 7); ctx.fill();
  ctx.fillStyle = '#121845'; ctx.beginPath(); ctx.arc(.0, -.45 + br, .132, Math.PI * .95, Math.PI * 2.05); ctx.fill();   // hair
  if (o.pig) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(.02 + sd * .14, -.4 + br, .045, .07, sd * .4, 0, 7); ctx.fill(); }
  ctx.strokeStyle = rgba(AMBER.lit, .55 + .4 * g); ctx.lineWidth = .016; ctx.beginPath(); ctx.arc(.02, -.42 + br, .13, -Math.PI * .45, Math.PI * .4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(.13, -.24 + br); ctx.lineTo(.13, .0); ctx.stroke();
  ctx.restore(); ctx.restore();
}
// the grandchildren's room (04.09–04.10): their window, the phone on speaker on a low table, the two children; warm light grows with o.warm
const KIDWIN = [260, 200, 300, 380];
const KPH = [1120, 742];   // the phone on the table
function kidsRoom(ctx, t, o = {}) {
  const w = clamp(o.warm ?? 0);
  ctx.fillStyle = lin(ctx, 0, 0, 0, 880, [[0, mixHex('#0d1339', '#4a3040', w * .7)], [1, mixHex('#161d4a', '#5a3a3e', w * .7)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  ctx.fillStyle = mixHex('#0f153c', '#33222c', w * .6); ctx.fillRect(-W, 880, W * 3, 800); ctx.fillStyle = rgba(mixHex('#3a4a90', AMBER.base, w), .3); ctx.fillRect(-W, 878, W * 3, 3);
  const [wx, wy, ww, wh] = KIDWIN; ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#0a1442'], [1, '#1d2766']]); ctx.fillRect(wx, wy, ww, wh);
  for (let i = 0; i < 30; i++) { ctx.fillStyle = rgba('#e6ecff', .3 + .4 * hash01(i)); ctx.fillRect(wx + hash01(i * 3) * ww, wy + hash01(i * 7) * wh * .8, 1.8, 1.8); }
  ctx.strokeStyle = '#26306c'; ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
  for (let i = 0; i < 9; i++) { const sx = 700 + i * 130, sy = 190 + 26 * Math.sin(i * 1.7), sl = clamp(w * 1.6 - i * .08); ctx.save(); ctx.translate(sx, sy); ctx.rotate(i * .5 + Math.sin(t * .6 + i) * .05);   // paper stars on the wall
    ctx.fillStyle = mixHex('#3b4c92', GOLD.lit, sl); ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 6 : 14, q = -Math.PI / 2 + k * Math.PI / 5; ctx.lineTo(Math.cos(q) * r, Math.sin(q) * r); } ctx.closePath(); ctx.fill(); ctx.restore();
    if (sl > 0) halo(ctx, sx, sy, 30, .35 * sl, GOLD.base, GOLD.core); }
  ctx.strokeStyle = rgba('#3b4c92', .5); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(640, 175); ctx.quadraticCurveTo(1230, 240, 1820, 170); ctx.stroke();   // their string
  halo(ctx, KPH[0], KPH[1] - 10, 200 + 900 * w, .3 + .45 * w, AMBER.base, AMBER.lit);
  ctx.fillStyle = mixHex('#161d4e', '#3a2838', w * .5); ctx.fillRect(KPH[0] - 150, KPH[1] + 12, 300, 16); ctx.fillRect(KPH[0] - 130, KPH[1] + 28, 14, 852 - KPH[1]); ctx.fillRect(KPH[0] + 116, KPH[1] + 28, 14, 852 - KPH[1]);
  ctx.strokeStyle = rgba(AMBER.lit, .3 + .4 * w); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(KPH[0] - 150, KPH[1] + 12); ctx.lineTo(KPH[0] + 150, KPH[1] + 12); ctx.stroke();
  ctx.save(); ctx.translate(KPH[0], KPH[1]); ctx.rotate(-.05); ctx.fillStyle = '#10163e'; ctx.beginPath(); ctx.roundRect(-52, -2, 104, 14, 5); ctx.fill(); ctx.fillStyle = mixHex('#2a3a7a', AMBER.core, .45 + .5 * w); ctx.fillRect(-46, 0, 92, 9); ctx.restore();
  kid(ctx, 940, 880, 330, t, { dir: 1, lean: .16 - .1 * w, arms: w > .45 ? 'up' : 'phone', glow: .4 + .6 * w });
  kid(ctx, 1320, 880, 270, t, { dir: -1, lean: .2 - .1 * w, arms: w > .55 ? 'up' : 'phone', glow: .4 + .6 * w, pig: true });
}

// ======================================================================= PLACE 3 · the scroll
const VES = (ctx, t, o = {}) => {   // Vesuvius at night: the silhouette, a glow at the crater, the plume (grey, lit amber from below)
  const gl = o.glow ?? .3, [cx, cy] = o.at || [760, 400], sc = o.s ?? 1; halo(ctx, cx, cy - 30, 560 * sc, .32 * gl, AMBER.base, AMBER.lit);
  const r = prng(3101); for (let i = 0; i < 30; i++) { const k = i / 30, x = cx + (Math.sin(k * 5 + t * .2) * 60 * k + k * 300) * sc, y = cy - (30 + k * 440) * sc, rr = (40 + k * 150) * (.7 + .3 * r()) * sc;
    ctx.fillStyle = rgba(mixHex('#3a3352', AMBER.shade, clamp(gl * (1 - k * 1.6))), .5 * (o.plume ?? 1)); ctx.beginPath(); ctx.arc(x + drift(t, 6, i), y, rr, 0, 7); ctx.fill(); }
  ctx.fillStyle = lin(ctx, 0, cy, 0, 880, [[0, '#15112e'], [1, '#090a22']]); ctx.beginPath(); ctx.moveTo(-W, 900); ctx.lineTo(-W, 760); ctx.quadraticCurveTo(cx - 400 * sc, 700, cx - 95 * sc, cy + 12 * sc); ctx.lineTo(cx - 40 * sc, cy); ctx.lineTo(cx + 40 * sc, cy + 5 * sc); ctx.lineTo(cx + 95 * sc, cy + 16 * sc); ctx.quadraticCurveTo(cx + 460 * sc, 690, 2400, 760); ctx.lineTo(2400, 900); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .6 * gl); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 40 * sc, cy); ctx.lineTo(cx + 40 * sc, cy + 5 * sc); ctx.stroke();
};
function ash(ctx, t, a, seed = 3111) { if (a <= 0) return; const r = prng(seed); ctx.fillStyle = rgba('#b9b2c8', .5 * a); for (let i = 0; i < 160; i++) { const x = r() * 2400 - 240 + Math.sin(t * .6 + i) * 20, y = ((r() * 1300 + t * (30 + r() * 40)) % 1300) - 120; ctx.fillRect(x, y, 2.2, 2.2); } }
// the scroll seen from the side: a charred cylinder lying down, its end shows the rolled layers. o { a, glow (ember 0..1) }
function scrollSide(ctx, x, y, len, r, t, o = {}) {
  const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const g = clamp(o.glow ?? 0);
  if (g > 0) halo(ctx, 0, 0, len * .8, .5 * g, AMBER.base, AMBER.lit);
  ctx.fillStyle = rgba('#000', .4); ctx.beginPath(); ctx.ellipse(0, r + 8, len / 2 + 14, 13, 0, 0, 7); ctx.fill();
  const body = () => { ctx.beginPath(); ctx.moveTo(-len / 2, -r); for (let i = 0; i <= 20; i++) ctx.lineTo(-len / 2 + len * i / 20, -r + 4 * Math.sin(i * 2.1) + 3 * hash01(i)); ctx.lineTo(len / 2, r); for (let i = 20; i >= 0; i--) ctx.lineTo(-len / 2 + len * i / 20, r - 3 * hash01(i + 40)); ctx.closePath(); };
  body(); ctx.fillStyle = lin(ctx, 0, -r, 0, r, [[0, mixHex('#4a3c33', '#7a4a26', g * .6)], [.35, mixHex('#2a211c', '#4a2a18', g * .6)], [1, '#0e0b0a']]); ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.strokeStyle = rgba('#8a7663', .3); ctx.lineWidth = 1.5; for (let i = 1; i < 10; i++) { const xx = -len / 2 + len * i / 10 + 6 * Math.sin(i * 3); ctx.beginPath(); ctx.moveTo(xx, -r + 4); ctx.lineTo(xx + 8, -r * .2); ctx.lineTo(xx - 4, r - 4); ctx.stroke(); }
  if (g > 0) { ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14; i++) { const xx = -len / 2 + len * hash01(i * 5 + 1), yy = -r * .7 + r * 1.4 * hash01(i * 7 + 2), fl = .6 + .4 * Math.sin(t * (2 + hash01(i) * 3) + i), ln = 20 + 50 * hash01(i * 3);
    ctx.strokeStyle = rgba(AMBER.lit, .8 * g * fl); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + ln * .5, yy + 8 * Math.sin(i)); ctx.lineTo(xx + ln, yy - 5); ctx.stroke();
    ctx.strokeStyle = rgba(AMBER.core, .6 * g * fl); ctx.lineWidth = 1; ctx.stroke(); } }
  ctx.restore();
  ctx.fillStyle = mixHex('#2b231e', '#5a3018', g * .5); ctx.beginPath(); ctx.ellipse(len / 2, 0, r * .34, r, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = g > 0 ? rgba(mixHex('#8a7663', AMBER.lit, g), .65) : rgba('#8a7663', .5); ctx.lineWidth = 1.6; ctx.beginPath();
  for (let j = 0; j <= 160; j++) { const q = j / 160 * Math.PI * 2 * 5, rr = (.1 + .9 * j / 160); ctx.lineTo(len / 2 + Math.cos(q) * r * .34 * rr, Math.sin(q) * r * rr); } ctx.stroke();
  ctx.restore();
}
// a gloved hand of the restorer, seen from above, coming in from the bottom. o { dir ±1 (left/right hand), a, pinch 0..1 }
// the city of time behind the long time line (02.07, 02.20): 1859 houses on the left, factories, blocks, glass towers on the right;
// every building rises when the line's tip passes it (xe = the tip). Dim, so the line, the candle and the label stay the focus.
const CITY = (() => { const r = prng(2207), out = []; for (const row of [0, 1]) { let x = 330 + row * 30; while (x < 1660) { const e = (x - 300) / 1340, w = row ? 46 + r() * 50 : 40 + r() * 46;
  const kind = e < .25 ? 0 : e < .5 ? 1 : e < .75 ? 2 : 3, h = [[34, 40], [60, 50], [92, 50], [150, 120]][kind], hh = (h[0] + r() * h[1]) * (row ? 1.25 : 1); out.push({ x, w, h: hh, kind, row, s: r(), sp: r() }); x += w + (row ? 18 : 6) + r() * 14; } } return out; })();
function timeCity(ctx, t, xe, o = {}) {
  const HZ = o.hz ?? 720, a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = lin(ctx, 0, HZ, 0, HZ + 400, [[0, '#0c1236'], [1, '#05071c']]); ctx.fillRect(-W, HZ, W * 3, H * 2); ctx.fillStyle = rgba('#5a74d0', .22); ctx.fillRect(-W, HZ, W * 3, 2);
  for (const row of [1, 0]) for (const b of CITY) { if (b.row !== row) continue; const k = sineIO(clamp((xe - b.x) / 140)); if (k <= 0) continue; const h = b.h * k, x = b.x, y = HZ - h;
    ctx.fillStyle = row ? mixHex('#121a4c', '#18215a', b.s) : mixHex('#0a0f32', '#0f1640', b.s); ctx.beginPath();
    if (b.kind === 0) { ctx.moveTo(x, HZ); ctx.lineTo(x, y + h * .35); ctx.lineTo(x + b.w / 2, y - h * .25); ctx.lineTo(x + b.w, y + h * .35); ctx.lineTo(x + b.w, HZ); ctx.closePath(); ctx.fill(); ctx.fillRect(x + b.w * .7, y - h * .2, 6, h * .4); }
    else if (b.kind === 1) { ctx.rect(x, y, b.w, h); ctx.fill(); for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(x + q * b.w / 3, y); ctx.lineTo(x + (q + 1) * b.w / 3, y - 14 * k); ctx.lineTo(x + (q + 1) * b.w / 3, y); ctx.closePath(); ctx.fill(); }
      if (b.s > .45) { ctx.fillRect(x + b.w * .2, y - 90 * k, 9, 90 * k); if (k > .9) { const r = prng(Math.floor(b.x)); for (let q = 0; q < 4; q++) { const ph = ((t * .12 + q * .25 + r()) % 1); ctx.fillStyle = rgba('#8a86b0', .09 * (1 - ph)); ctx.beginPath(); ctx.arc(x + b.w * .2 + 4 + ph * 60, y - 90 - ph * 70, 8 + ph * 22, 0, 7); ctx.fill(); } } } }
    else if (b.kind === 2) { ctx.rect(x, y, b.w, h); ctx.fill(); if (b.s > .8) { ctx.fillRect(x + b.w / 2 - 2, y - 60 * k, 4, 60 * k); if (k > .95) halo(ctx, x + b.w / 2, y - 60, 10, .5 + .3 * Math.sin(t * 3 + b.x), '#ff5a4a', '#ffb0a0'); } }
    else { ctx.moveTo(x, HZ); ctx.lineTo(x, y + 18); ctx.lineTo(x + b.w * (b.s > .5 ? .5 : .15), y); ctx.lineTo(x + b.w, y + (b.s > .5 ? 18 : 30)); ctx.lineTo(x + b.w, HZ); ctx.closePath(); ctx.fill(); if (b.s > .7) { ctx.fillRect(x + b.w / 2 - 2, y - 40 * k, 4, 40 * k); if (k > .95) halo(ctx, x + b.w / 2, y - 40, 10, .45 + .35 * Math.sin(t * 2.4 + b.x), '#ff5a4a', '#ffb0a0'); } }
    const col = b.kind < 2 ? AMBER.lit : b.kind === 2 ? '#f0dcb0' : '#cfe3ff', r = prng(Math.floor(b.x * 7) + row), gx = b.kind === 3 ? 9 : 13, gy = b.kind === 3 ? 12 : 16;
    for (let yy = y + (b.kind === 0 ? h * .45 : 10); yy < HZ - 8; yy += gy) for (let xx = x + 6; xx < x + b.w - 7; xx += gx) if (r() > (b.kind === 3 ? .55 : .72)) { ctx.fillStyle = rgba(col, (row ? .22 : .38) * (b.kind === 3 ? .9 : 1)); ctx.fillRect(xx, yy, b.kind === 3 ? 4 : 5, b.kind === 3 ? 5 : 6); } }
  ctx.restore();
}
// 03.01: the ash field around the scroll is not empty: a broken column drum and a capital in the ash, a patch of mosaic floor, ripples, stones
function ashField(ctx, t, gl) {
  ctx.strokeStyle = rgba('#3a3050', .55); ctx.lineWidth = 2.5; for (const [y, a] of [[745, .5], [790, .6], [850, .75], [930, .9], [1020, 1]]) { ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(200, y + 18); for (let x = 200; x <= 2100; x += 60) ctx.lineTo(x, y + 10 * Math.sin(x * .004 + y) + 6 * Math.sin(x * .011)); ctx.stroke(); ctx.globalAlpha /= a; }
  const r = prng(3141); for (let i = 0; i < 34; i++) { const x = 260 + r() * 1800, y = 735 + r() * 330, s = (6 + r() * 16) * (1 + (y - 735) / 300); ctx.fillStyle = '#120e20'; ctx.beginPath(); ctx.ellipse(x, y, s, s * .45, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#6a5a78', .35); ctx.beginPath(); ctx.ellipse(x - s * .2, y - s * .2, s * .6, s * .16, 0, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(860, 770); ctx.transform(1, 0, -.35, .42, 0, 0); for (let c = 0; c < 9; c++) for (let rr = 0; rr < 4; rr++) { if (hash01(c * 13 + rr * 5) < .22 || (c > 6 && rr > 1)) continue; ctx.fillStyle = [ '#3d3040', '#4a3a3e', '#2e2a40', '#5a4640'][(c + rr * 3) % 4]; ctx.fillRect(c * 26, rr * 26, 22, 22); } ctx.restore();   // mosaic floor in the ash
  ctx.fillStyle = rgba('#18132c', .8); ctx.beginPath(); ctx.ellipse(950, 800, 190, 26, 0, 0, 7); ctx.fill();
  const dr = (x, y, rx, ry, len, ang) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = lin(ctx, 0, -ry, 0, ry, [[0, '#2e2640'], [1, '#100c1e']]); ctx.fillRect(0, -ry, len, ry * 2); for (let f = 1; f < 7; f++) { ctx.fillStyle = rgba('#05040e', .35); ctx.fillRect(0, -ry + f * ry * 2 / 7 - 2, len, 4); }
    ctx.fillStyle = '#1e1830'; ctx.beginPath(); ctx.ellipse(len, 0, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#5a4a68', .6); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(len, 0, rx * .72, ry * .72, 0, 0, 7); ctx.stroke(); ctx.strokeStyle = rgba(AMBER.base, .35 * (.3 + .7 * gl)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -ry); ctx.lineTo(len, -ry); ctx.stroke(); ctx.restore(); };
  ctx.save(); ctx.translate(470, 980); { const cw = 150, ch = 280; ctx.fillStyle = lin(ctx, -cw / 2, 0, cw / 2, 0, [[0, '#0d0a18'], [.55, '#221a32'], [.8, '#2c2240'], [1, '#141024']]); ctx.beginPath(); ctx.moveTo(-cw / 2, 40); ctx.lineTo(-cw / 2, -ch * .78); ctx.lineTo(-cw * .3, -ch * .9); ctx.lineTo(-cw * .12, -ch * .8); ctx.lineTo(cw * .05, -ch); ctx.lineTo(cw * .22, -ch * .86); ctx.lineTo(cw / 2, -ch * .94); ctx.lineTo(cw / 2, 40); ctx.closePath(); ctx.fill();
    for (let f = 1; f < 6; f++) { ctx.fillStyle = rgba('#05040e', .45); ctx.fillRect(-cw / 2 + f * cw / 6 - 2, -ch * .76, 4, ch * .76 + 40); } ctx.strokeStyle = rgba(AMBER.base, .35 * (.3 + .7 * gl)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cw / 2, 40); ctx.lineTo(cw / 2, -ch * .94); ctx.stroke();
    ctx.fillStyle = '#0d0a1a'; ctx.beginPath(); ctx.ellipse(0, 40, cw * 1.1, 34, 0, 0, 7); ctx.fill(); } ctx.restore();   // a broken column in the ash (front left)
  ctx.save(); ctx.translate(1860, 830); ctx.fillStyle = '#100c1e'; ctx.beginPath(); ctx.moveTo(-120, 40); ctx.lineTo(-96, -40); ctx.lineTo(96, -40); ctx.lineTo(120, 40); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1a1428'; ctx.fillRect(-70, -110, 140, 72); for (let f = 0; f < 5; f++) { ctx.fillStyle = rgba('#05040e', .4); ctx.fillRect(-62 + f * 30, -110, 4, 72); }
  ctx.fillStyle = '#231c34'; ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(-40, -132); ctx.lineTo(30, -126); ctx.lineTo(70, -110); ctx.closePath(); ctx.fill(); ctx.strokeStyle = rgba(AMBER.base, .3 * (.3 + .7 * gl)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-96, -40); ctx.lineTo(96, -40); ctx.stroke(); ctx.restore();   // a broken column stump (right)
  if (gl > .05) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const re = prng(3151); for (let i = 0; i < 22; i++) { const x = 980 + re() * 760, y = 700 + re() * 90, f = .5 + .5 * Math.sin(t * (2 + re() * 3) + i * 1.7); halo(ctx, x, y, 7 + re() * 8, .55 * gl * f, AMBER.base, AMBER.lit); } ctx.restore(); }
}
// 02.19: people stand on the ground below the open ring and look up at it
function onlookers(ctx, t, k) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = lin(ctx, 0, 860, 0, 1200, [[0, '#0d1338'], [1, '#05071c']]); ctx.fillRect(-W, 860, W * 3, H); ctx.fillStyle = rgba('#5a74d0', .2); ctx.fillRect(-W, 860, W * 3, 2); ctx.restore();
  const xs = [420, 540, 650, 760, 1160, 1270, 1380, 1500]; xs.forEach((x, i) => { const kk = clamp(k * 1.6 - Math.abs(i - 3.5) * .08); if (kk <= 0) return; fig(ctx, x + Math.sin(t * .4 + i) * 2, 860, 118 + hash01(i * 7) * 22, { pose: 'look', dir: x < 960 ? 1 : -1, look: .5, glow: .55, a: kk }); });
}
function hand(ctx, x, y, s, t, o = {}) {
  const d = o.dir ?? 1, a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * d, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = '#232c66'; ctx.lineWidth = 70; ctx.beginPath(); ctx.moveTo(-40, 520); ctx.quadraticCurveTo(-60, 260, -10, 90); ctx.stroke();   // sleeve
  ctx.strokeStyle = rgba(AMBER.lit, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-5, 520); ctx.quadraticCurveTo(-25, 260, 25, 90); ctx.stroke();
  const pin = clamp(o.pinch ?? 0), gl = lin(ctx, 0, -95, 0, 105, [[0, '#b9bde0'], [.45, '#8a8fbf'], [1, '#4b4f7c']]);
  ctx.fillStyle = lin(ctx, 0, 88, 0, 156, [[0, '#8186b6'], [1, '#4e5282']]); ctx.beginPath(); ctx.moveTo(-46, 150); ctx.quadraticCurveTo(-52, 110, -44, 88); ctx.lineTo(44, 96); ctx.quadraticCurveTo(50, 120, 44, 156); ctx.closePath(); ctx.fill();   // cuff
  ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(-44, 96); ctx.quadraticCurveTo(-54, 40, -42, 2); ctx.quadraticCurveTo(-4, -12, 34, -4); ctx.quadraticCurveTo(52, 30, 44, 100); ctx.closePath(); ctx.fill();   // palm
  ctx.strokeStyle = gl; for (let i = 0; i < 4; i++) { const fx = -32 + i * 21, ln = [66, 82, 78, 58][i] * (1 - .28 * pin), cx = fx + 3, cy = -ln * .5, ex = fx + 6 + pin * 12, ey = -ln;
    ctx.lineWidth = 19 - i * .8; ctx.beginPath(); ctx.moveTo(fx, 6); ctx.quadraticCurveTo(cx, cy * .6, (fx + ex) / 2, (6 + ey) / 2); ctx.stroke();
    ctx.lineWidth = 15 - i * .8; ctx.beginPath(); ctx.moveTo(fx, 6); ctx.quadraticCurveTo(cx, cy, ex, ey); ctx.stroke();
    ctx.strokeStyle = rgba('#e4e8ff', .45); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(fx - 5, -ln * .2); ctx.quadraticCurveTo(cx - 5, cy, ex - 4, ey + 4); ctx.stroke(); ctx.strokeStyle = gl;
    ctx.strokeStyle = rgba('#2c2f52', .35); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(fx - 6, -ln * .45); ctx.lineTo(fx + 6, -ln * .47); ctx.stroke(); ctx.strokeStyle = gl; }
  ctx.lineWidth = 21; ctx.beginPath(); ctx.moveTo(36, 60); ctx.quadraticCurveTo(70, 34, 66 - pin * 20, -8 - pin * 28); ctx.stroke(); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(52, 40); ctx.quadraticCurveTo(72, 20, 66 - pin * 20, -8 - pin * 28); ctx.stroke();   // thumb
  ctx.strokeStyle = rgba('#e4e8ff', .4); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(-40, 8); ctx.quadraticCurveTo(-4, -6, 30, 0); ctx.stroke();   // lamp light on the knuckles
  ctx.strokeStyle = rgba('#2c2f52', .4); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-30, 70); ctx.quadraticCurveTo(-4, 52, 24, 64); ctx.stroke();
  ctx.strokeStyle = rgba(AMBER.lit, .45); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-50, 120); ctx.quadraticCurveTo(-56, 60, -44, 6); ctx.stroke();
  ctx.restore();
}
// the virtually unrolled sheet (03.09–03.11): a long dark band, columns of lines; the letters appear as small gold Greek-like glyphs
const SH = { x0: 240, y: 470, h: 330, cw: 150, cols: 20 };
function glyph(ctx, x, y, k, sd) {   // one small letter: one or two strokes from a tiny alphabet (arcs, bars, angles)
  const v = Math.floor(hash01(sd) * 7), s = 6.5; ctx.beginPath();
  if (v === 0) { ctx.arc(x, y, s * .5, 0, 7); } else if (v === 1) { ctx.moveTo(x - s * .4, y + s * .5); ctx.lineTo(x, y - s * .5); ctx.lineTo(x + s * .4, y + s * .5); } else if (v === 2) { ctx.moveTo(x, y - s * .5); ctx.lineTo(x, y + s * .5); ctx.moveTo(x - s * .35, y - s * .5); ctx.lineTo(x + s * .35, y - s * .5); }
  else if (v === 3) { ctx.arc(x, y, s * .5, Math.PI * .3, Math.PI * 1.7); } else if (v === 4) { ctx.moveTo(x - s * .4, y - s * .5); ctx.lineTo(x + s * .4, y + s * .5); ctx.moveTo(x + s * .4, y - s * .5); ctx.lineTo(x - s * .4, y + s * .5); }
  else if (v === 5) { ctx.moveTo(x - s * .4, y + s * .5); ctx.lineTo(x - s * .4, y - s * .5); ctx.lineTo(x + s * .4, y + s * .5); ctx.lineTo(x + s * .4, y - s * .5); } else { ctx.moveTo(x - s * .4, y - s * .5); ctx.lineTo(x + s * .4, y - s * .5); ctx.lineTo(x - s * .4, y + s * .5); ctx.lineTo(x + s * .4, y + s * .5); }
  ctx.strokeStyle = rgba(GOLD.lit, .95 * k); ctx.stroke();
}
function sheet(ctx, t, o = {}) {
  const x1 = o.x1 ?? SH.x0 + SH.cols * SH.cw, n = SH.cols, top = SH.y - SH.h / 2, bot = SH.y + SH.h / 2; if (x1 <= SH.x0 + 2) return;
  ctx.fillStyle = lin(ctx, 0, top, 0, bot, [[0, '#2c231e'], [.5, '#1e1815'], [1, '#14100e']]); ctx.beginPath(); ctx.moveTo(SH.x0, top);
  for (let x = SH.x0; x <= x1; x += 24) ctx.lineTo(x, top + 3 * Math.sin(x * .05)); ctx.lineTo(x1, bot); for (let x = x1; x >= SH.x0; x -= 24) ctx.lineTo(x, bot - 3 * Math.sin(x * .04 + 1)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#8a7663', .35); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = rgba('#8a7663', .22); for (let c = 1; c < n; c++) { const x = SH.x0 + c * SH.cw; if (x > x1) break; ctx.beginPath(); ctx.moveTo(x, top + 6); ctx.lineTo(x + 3, bot - 6); ctx.stroke(); }
  const J = clamp(o.join ?? 0); ctx.lineWidth = 1.6; ctx.lineCap = 'round';
  for (let c = 0; c < n; c++) { const cx = SH.x0 + c * SH.cw + 16; if (cx > x1 - 20) break; const L = clamp(o.letters ? o.letters(c) : 0);
    for (let l = 0; l < 12; l++) { const yy = top + 30 + l * 24.5; for (let g = 0; g < 10; g++) { const kk = clamp(L * 2 - (l * 10 + g) / 120); if (kk <= 0) continue; glyph(ctx, cx + g * 11.8 + 2 * hash01(c * 131 + l * 17 + g), yy, kk, c * 977 + l * 31 + g); }
      if (J > 0 && L > .9) { const jk = clamp(J * 1.7 - c / n * .7); if (jk > 0) gpath(ctx, [[cx - 4, yy + 6], [cx - 4 + 120 * jk, yy + 6]], GOLD.core, 2.2, .85 * jk, { gw: 4 }); } }
    const ck = clamp(o.check ? o.check(c) : 0); if (ck > 0) checkG(ctx, cx + 56, bot + 36, 22, ck, AMBER.lit, AMBER.base); }
}
function cushion(ctx, x, y, w, t) { ctx.fillStyle = lin(ctx, 0, y - 40, 0, y + 50, [[0, '#5a4682'], [1, '#2a2048']]); ctx.beginPath(); ctx.moveTo(x - w / 2, y + 30); ctx.quadraticCurveTo(x - w / 2 - 20, y - 30, x - w / 2 + 40, y - 34); ctx.quadraticCurveTo(x, y - 52, x + w / 2 - 40, y - 34); ctx.quadraticCurveTo(x + w / 2 + 20, y - 30, x + w / 2, y + 30); ctx.quadraticCurveTo(x, y + 52, x - w / 2, y + 30); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .4); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - w / 2 + 40, y - 34); ctx.quadraticCurveTo(x, y - 52, x + w / 2 - 40, y - 34); ctx.stroke();
  ctx.fillStyle = rgba(GOLD.base, .7); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(x + sx * (w / 2 - 6), y + 2, 7, 0, 7); ctx.fill(); } }
function oilLamp(ctx, x, y, t, a = 1) {   // a clay oil lamp, the small flame at (x, y) (03.03)
  const fl = 1 + .08 * Math.sin(t * 13) + .05 * Math.sin(t * 7.1); halo(ctx, x, y - 20, 320 * fl, .5 * a, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#4a3226'; ctx.beginPath(); ctx.ellipse(x - 50, y + 18, 52, 20, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 20, y + 8); ctx.lineTo(x + 6, y + 2); ctx.lineTo(x - 2, y + 22); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(AMBER.lit, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x - 50, y + 18, 52, 20, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 8 + 3 * Math.sin(t * 9), y - 30 * fl, x + 2 + 4 * Math.sin(t * 11), y - 44 * fl); ctx.quadraticCurveTo(x + 12, y - 18, x, y); ctx.fill();
}
const SPIR = [1340, 440, 210];   // the cross-section of 03.06–03.07 (scroll end-on)
const GRD = { cols: 39, rows: 17, c: 40 };   // 03.14: 663 sealed scrolls, end-on, one at the centre of the frame
const grdXY = (q, r) => [960 + (q - 19) * GRD.c + (r % 2) * 10, 540 + (r - 8) * GRD.c * .92];
function spiralGrid(ctx, t, o = {}) {
  const u = o.u ?? 1;
  for (let i = 0; i < GRD.cols * GRD.rows; i++) { const q = i % GRD.cols, r = Math.floor(i / GRD.cols), [x, y] = grdXY(q, r), k = clamp(u * 2.4 - Math.hypot(q - 19, r - 8) / 20); if (k <= 0) continue;
    ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = '#1c1613'; ctx.beginPath(); ctx.arc(x, y, 16.5, 0, 7); ctx.fill(); ctx.strokeStyle = rgba('#8a7663', .5); ctx.lineWidth = 1.2; ctx.beginPath();
    for (let j = 0; j <= 36; j++) { const qq = j / 36 * Math.PI * 6 + hash01(i) * 6, rr = 1.5 + j / 36 * 13.5; j ? ctx.lineTo(x + Math.cos(qq) * rr, y + Math.sin(qq) * rr) : ctx.moveTo(x + Math.cos(qq) * rr, y + Math.sin(qq) * rr); } ctx.stroke(); ctx.restore(); }
}

// ======================================================================= PLACE 2 · Riemann
const NF = { x0: 430, y0: 150, cw: 106, ch: 70 };   // the number field 1–100 (rows end above the subtitle band)
const nfXY = (n) => [NF.x0 + ((n - 1) % 10) * NF.cw + NF.cw / 2, NF.y0 + Math.floor((n - 1) / 10) * NF.ch + NF.ch / 2];
const isP = (n) => PRIMES.includes(n);
function numField(ctx, t, o = {}) {   // o { u (numbers rise), prime(n) 0..1 glow, dim 0..1 }
  const u = o.u ?? 1;
  for (let n = 1; n <= 100; n++) { const [x, y] = nfXY(n), k = clamp(u * 2.2 - ((n - 1) % 10 + Math.floor((n - 1) / 10)) * .06); if (k <= 0) continue; const p = isP(n) ? clamp(o.prime ? o.prime(n) : 0) : 0;
    if (p > 0) { halo(ctx, x, y - 12, 34, .4 * p, GOLD.base, GOLD.core); starDot(ctx, x + 26, y - 30, t, { a: p * .8, r: 3.5, glow: 8 }); }
    T(ctx, String(n), x, y + 2, { size: 38, serif: true, align: 'center', col: p > 0 ? mixHex(P.cream, GOLD.lit, p) : P.cream, a: k * (p > 0 ? lerp(.38, 1, p) : .38 * (1 - (o.dim ?? 0) * .6)) }); }
}
function pblock(ctx, x, y, w, h, label, u, o = {}) {   // a gold prime block
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 3) * (o.a ?? 1); halo(ctx, x, y, w * .9, .25, GOLD.base, GOLD.core);
  ctx.fillStyle = lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.core, .8); ctx.lineWidth = 2; ctx.stroke(); T(ctx, label, x, y + h * .2, { size: h * .56, serif: true, align: 'center', col: GOLD.deep }); ctx.restore();
}
function medal(ctx, x, y, r, t, u, o = {}) {   // the prize medal (gold), turning slowly
  if (u <= 0) return; const k = back(clamp(u)), sx = Math.cos(t * .5) * .12 + .88; ctx.save(); ctx.globalAlpha *= clamp(u * 3); ctx.translate(x, y);
  ctx.fillStyle = '#2b3a86'; ctx.beginPath(); ctx.moveTo(-34, -r - 120); ctx.lineTo(-8, -r + 6); ctx.lineTo(8, -r + 6); ctx.lineTo(34, -r - 120); ctx.closePath(); ctx.fill();
  halo(ctx, 0, 0, r * 2.2 * k, .45, GOLD.base, GOLD.core); ctx.scale(sx * k, k);
  ctx.fillStyle = rad(ctx, -r * .3, -r * .3, r * 1.2, [[0, GOLD.core], [.5, GOLD.lit], [1, GOLD.shade]]); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = r * .05; ctx.beginPath(); ctx.arc(0, 0, r * .8, 0, 7); ctx.stroke();
  ctx.fillStyle = rgba(GOLD.deep, .75); for (let i = 0; i < 5; i++) { const q = -Math.PI / 2 + i * Math.PI * 2 / 5, q2 = q + Math.PI / 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * r * .45, Math.sin(q) * r * .45); ctx.lineTo(Math.cos(q2) * r * .18, Math.sin(q2) * r * .18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
// the hook's number line (H.20) comes back: same layout, scaled into the place. o as primeLine, plus at [x, y, scale] of its centre
const PL = { x0: 400, x1: 1520, y: 610, n: 60 };
function hookLine(ctx, t, at, o = {}) { const [cx, cy, sc] = at; ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-960, -PL.y); primeLine(ctx, t, { ...PL, labels: 1, ...o }); ctx.restore(); }
// the tower of results that assume Riemann (02.10–02.14): blocks on one foundation block (dashed until it is proved)
const TWR = { x: 1260, y0: 840, w: 380, bh: 50, n: 12 };
function tblock(ctx, x, y, w, h, t, o = {}) { const a = clamp(o.a ?? 1); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = o.fill || '#22306e'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = o.edge || rgba('#a9bcff', .5); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = rgba(P.cream, .32); for (let l = 0; l < 3; l++) ctx.fillRect(x - w / 2 + 16, y - h / 2 + 11 + l * (h - 22) / 3, (w - 32) * (.5 + .4 * hash01(Math.round(x + y) + l)), 2.6); ctx.restore(); }
function theoremTower(ctx, t, o = {}) {   // o { n (blocks shown), found: 0 dashed … 1 solid gold, sway, a, code 0..1 (the foundation is code), lineGold(l), gold(i), fill 0..1 (pieces in the slot) }
  const n = o.n ?? TWR.n, fy = TWR.y0 - TWR.bh / 2, sw = (o.sway ?? 1) * (1 - clamp(o.found ?? 0)) * Math.sin(t * 1.1) * .006;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.save(); ctx.translate(TWR.x, fy); ctx.rotate(sw); for (let i = 0; i < Math.ceil(n); i++) { const k = clamp(n - i), w = TWR.w * (1 - i * .035), y = -(i + 1) * (TWR.bh + 4) - (1 - expoOut(k)) * 40, gk = clamp(o.gold ? o.gold(i) : 0);
    if (gk > 0) halo(ctx, 0, y, w * .7, .18 * gk, GOLD.base, GOLD.core); tblock(ctx, (hash01(i) - .5) * 18, y, w, TWR.bh, t, { a: k, fill: mixHex('#22306e', GOLD.base, .75 * gk), edge: gk > 0 ? rgba(GOLD.core, .7) : undefined }); } ctx.restore();
  const f = clamp(o.found ?? 0), c = clamp(o.code ?? 0), fl = clamp(o.fill ?? 0); ctx.save(); ctx.translate(TWR.x, fy);
  if (f < 1) { ctx.setLineDash([12, 9]); ctx.strokeStyle = rgba(P.cream, .8 * (1 - f)); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.roundRect(-TWR.w * .58, 0, TWR.w * 1.16, TWR.bh, 8); ctx.stroke(); ctx.setLineDash([]); }
  for (let i = 0; i < 8; i++) { const kk = clamp(fl * 8 - i); if (kk <= 0) continue; ctx.fillStyle = i % 2 ? rgba(CYAN.body, .85 * kk * (1 - c)) : rgba(AMBER.lit, .85 * kk * (1 - c)); ctx.fillRect(-TWR.w * .56 + 6 + i * TWR.w * 1.12 / 8, 8, TWR.w * 1.12 / 8 - 8, TWR.bh - 16); }
  if (c > 0) for (let l = 0; l < 6; l++) { const kk = clamp(c * 1.8 - l * .14); if (kk <= 0) continue; const ind = [0, 1, 2, 2, 1, 0][l] * 24, gl = clamp(o.lineGold ? o.lineGold(l) : 0);
    ctx.fillStyle = rgba(mixHex(CYAN.core, GOLD.lit, gl), .95); ctx.fillRect(-TWR.w * .52 + 14 + ind, 6 + l * 6.6, (TWR.w * .9 - ind) * kk * (.5 + .5 * hash01(l * 3)), 3.6); }
  if (f > 0) { halo(ctx, 0, TWR.bh / 2, TWR.w * 1.2 * f, .4 * f, GOLD.base, GOLD.core); ctx.globalAlpha *= f; ctx.fillStyle = lin(ctx, 0, 0, 0, TWR.bh, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(-TWR.w * .58, 0, TWR.w * 1.16, TWR.bh, 8); ctx.fill(); }
  ctx.restore(); ctx.restore();
}
const TLN = { x0: 300, x1: 1640, y: 580 };   // the long time line (02.07, 02.20)
function timeLine(ctx, t, u, o = {}) {
  if (u <= 0) return; const xe = lerp(TLN.x0, TLN.x1, sineIO(clamp(u)));
  ctx.fillStyle = rgba(P.cream, .8); ctx.fillRect(TLN.x0, TLN.y - 4, xe - TLN.x0, 8);
  for (let i = 0; i <= 16; i++) { const x = lerp(TLN.x0, TLN.x1, i / 16); if (x > xe) break; ctx.fillStyle = rgba(P.cream, i % 4 ? .4 : .7); ctx.fillRect(x - 1.5, TLN.y - (i % 4 ? 12 : 22), 3, i % 4 ? 24 : 44); }
  const fl = 1 + .08 * Math.sin(t * 13); halo(ctx, TLN.x0, TLN.y - 70, 130 * fl, .6, AMBER.base, AMBER.lit); ctx.fillStyle = P.cream; ctx.fillRect(TLN.x0 - 9, TLN.y - 60, 18, 48); ctx.fillStyle = '#2a2350'; ctx.fillRect(TLN.x0 - 22, TLN.y - 14, 44, 8);
  ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.ellipse(TLN.x0, TLN.y - 76, 8, 16 * fl, 0, 0, 7); ctx.fill();   // the candle (Riemann's end)
  if (u < 1) halo(ctx, xe, TLN.y, 50, .7, GOLD.base, GOLD.core);
}
// the arch of people (02.18): amber figures standing on an arch, a gate of human understanding
function figArch(ctx, x, y, r, t, u) { const n = 11; for (let i = 0; i < n; i++) { const q = Math.PI + i / (n - 1) * Math.PI, k = clamp(u * 2 - Math.abs(i - (n - 1) / 2) / n * 1.4); if (k <= 0) continue;
  const px = x + Math.cos(q) * r, py = y + Math.sin(q) * r * .9 + 90; fig(ctx, px, py, 170 + 14 * hash01(i), { dir: i < n / 2 ? 1 : -1, look: .3, a: k, glow: .7 }); } }
// Riemann's study (02.05–02.06): a dark wall, a tall window with the night, his desk, papers, the candle; he sits writing
function study(ctx, t, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = '#0d1236'; ctx.fillRect(110, 150, 300, 520); ctx.fillStyle = lin(ctx, 0, 160, 0, 660, [[0, '#0a1444'], [1, '#1c2560']]); ctx.fillRect(122, 162, 276, 496);
  for (let i = 0; i < 26; i++) { ctx.fillStyle = rgba('#e6ecff', .3 + .4 * hash01(i)); ctx.fillRect(126 + hash01(i * 3) * 266, 166 + hash01(i * 7) * 380, 1.8, 1.8); }
  ctx.strokeStyle = '#26306c'; ctx.lineWidth = 8; ctx.strokeRect(122, 162, 276, 496); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(260, 162); ctx.lineTo(260, 658); ctx.moveTo(122, 400); ctx.lineTo(398, 400); ctx.stroke();
  ctx.fillStyle = '#141b4c'; ctx.fillRect(330, 760, 520, 18); ctx.fillRect(350, 778, 16, 110); ctx.fillRect(814, 778, 16, 110);
  const fl = 1 + .08 * Math.sin(t * 12); halo(ctx, 760, 690, 340 * fl, .55, AMBER.base, AMBER.lit); ctx.fillStyle = P.cream; ctx.fillRect(752, 706, 16, 54); ctx.fillStyle = AMBER.core; ctx.beginPath(); ctx.ellipse(760, 694, 7, 15 * fl, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 4; i++) paperS(ctx, 520 + i * 40, 754 - i * 3, 120, 16, t, { lines: 0, a: .9, rot: (i - 1.5) * .06 });
  fig(ctx, 450, 890, 400, { pose: 'hold', dir: 1, look: .15, glow: 1, long: true });
  ctx.restore();
}

const STARY = -260;   // the constellation sits in the sky above the path (02.21 tilts up to it)
// =======================================================================
export default function (Tm, R) {
  const has = (id) => R[id] != null;
  // 04.11 ends on the lamp: its screen position (static camera at the end of 04.11) is where 03.01's ember sits
  const CAM411 = [1090, 470, 1.25], LAMPS = [W / 2 + (LAMP4[0] - CAM411[0]) * CAM411[2], H / 2 + (LAMP4[1] - CAM411[1]) * CAM411[2]];
  const SCR1 = [1320, 610];   // the scroll of 03.01–03.02 (design); 03.01 starts with the camera that puts it on the lamp's screen spot
  const CAM302 = [1180, 590, 1.12], ENDS = [W / 2 + (SCR1[0] + 240 - CAM302[0]) * CAM302[2], H / 2 + (SCR1[1] + 40 - CAM302[1]) * CAM302[2]];
  const CAM303 = [920, 560, 1.22], LAMP3 = [CAM303[0] + (ENDS[0] - W / 2) / CAM303[2], CAM303[1] + (ENDS[1] - H / 2) / CAM303[2]];   // the oil lamp's flame where the ember's circle opened
  const CAM307 = [SPIR[0] + 40, SPIR[1] - 30, 2.2];
  const S2 = starPos(2, { x: 960, y: STARY }), TIP = [960, STARY - 215], CAM221 = [TIP[0], TIP[1] + 60, 2.3];   // push into the top tip (place 1): 01.01's lamp sits at (960, 540 - 60 * 2.3)   // 01.01's lamp sits where star 2 ends on screen: (960, 540 - 60 * 2.3)
  return [
    // ------------------------------------------------------------------------------------------------ PLACE 4
    // 04.01 the fingerprint of the marked paper unwinds into a voice line: the camera pulls back, the line comes from Mary's mouth, she sits in
    // her armchair by the window, the standing lamp warm; on "lost her voice" the line goes flat · 04.02 MARY / MICHIGAN (where the 4 stood);
    // on "speak" a few weak blips die on the flat line · 04.03 the camera pushes onto her head: an outline (no brain), the small chip, a gold 1
    // ("only") · 04.04 thought dots run into the chip, it pulses, the line leaves her mouth as an amber wave ("into sound")
    shot({ id: '04.01', type: 'M', push: 0, c0: [MOUTH[0], MOUTH[1], 3.2],
      cam: [[['04.01', .2], 930, 560, 1.18, 2.8], [['04.02', .35], 960, 550, 1.24, 3.0], [['only', -.25], HEADC[0] - 20, HEADC[1] + 4, 2.6, 1.7], [['words', -.1], HEADC[0] - 190, HEADC[1] + 20, 1.7, 1.9]],
      bg: (ctx, t, s) => room4(ctx, t, { dim: .55 * on(t, s, ['only', -.25], 1.0) * (1 - on(t, s, ['sound', .2], 1.0)) }),
      els: [FN(['04.01', -1.6], (ctx, t, u, s) => {
        const hd = on(t, s, ['only', -.25], 1.0) * (1 - on(t, s, ['sound', .4], .8) * .6);
        granny(ctx, t, { a: 1 - .7 * hd });
        headChip(ctx, t, { u: hd, chip: on(t, s, ['chip', -.15], .6), one: on(t, s, ['only', .2], .6) * (1 - on(t, s, 'words', .5)), pulse: on(t, s, 'words', .5), dots: span(t, at(s, 'words') - .1, at(s, 'sound') + .1) });
        const m = span(t, s.a + .1, s.a + 2.6), flat = on(t, s, 'lost', 1.1), blip = live(t, s, ['speak', -.1], ['anymore', .3], .2) * Math.max(0, Math.sin(t * 11)) ** 3, out = on(t, s, ['sound', -.2], .9);
        unwind(ctx, t, m, { amp: lerp(24, 1.2, flat) + 9 * blip + 30 * out, xe: lerp(600, 330, out) });
      }, { d: .01 }),
        PN(['04.01', 2.0], 4, 720, 330, { to: ['04.02', .15] }),
        FN(['Mary', .2], (ctx, t, u) => nameC(ctx, 'MARY', 'MICHIGAN', 720, 330, u, { size: 84 }), { d: .8, to: ['only', -.4] })],
      out: lineOpen(540 + (MOUTH[1] - HEADC[1] - 20) * 1.7, { lead: .35, dur: 1.0 }) }),
    // 04.05 her amber wave runs on below; above it the robot's voice on a cold display, square steps, struck out in amber on "robot's";
    // her own wave runs on into a small old screen on the right: the home video
    shot({ id: '04.05', type: 'E', push: .025, bg: nightC([1000, 520, 1000, .36], { dawn: .41, stars: 40 }),
      els: [FN(['04.05', -1.6], (ctx, t, u, s) => {
        const y = 540 + (MOUTH[1] - HEADC[1] - 20) * 1.7, rb = on(t, s, ['04.05', .05], .5), st = on(t, s, ['robot', -.05], .3), dimS = 1 - .6 * on(t, s, ['robot', .35], .5);
        scope(ctx, 380, 150, 1040, 250, t, { a: rb * dimS });
        if (rb > 0) { ctx.save(); ctx.globalAlpha *= dimS; voice(ctx, 420, 275, 1380, 275, t, { amp: 70 * rb, jag: 1, col: '#a9bde0', w: 3.5, gw: 2.5, ph: t * 2.2, env: (k) => Math.min(1, Math.sin(Math.PI * k) * 2) }); ctx.restore(); }
        if (st > 0) gpath(ctx, [[360, 410], [lerp(360, 1440, st), lerp(410, 140, st)]], AMBER.lit, 8, .95, { gw: 4 });
        voice(ctx, -40, y, 1500, y + 30, t, { amp: 30, env: (k) => 1 - .25 * k });
        homeVideo(ctx, 1480, 452, 300, 169, t, { a: on(t, s, ['04.05', .4], .7) });
      }, { d: .01 })],
      out: PORT([1480, 452, 300, 169], { lead: .5, dur: 1.15 }) }),
    // 04.06 inside the home video: the younger Mary laughing in a garden; the camera pulls back, it is an old frame; on "home video" her
    // wave lifts out of it and stretches across the whole picture (the voice is rebuilt from the recording)
    shot({ id: '04.06', type: 'M', push: 0, c0: [960, 540, 1], cam: [[['own', .1], 960, 600, .62, 2.2]],
      bg: nightC([960, 520, 1000, .3], { dawn: .41, stars: 40 }),
      els: [FN(['04.06', -1.6], (ctx, t, u, s) => {
        const hv = homeVideo(ctx, 0, 0, 1920, 1080, t), lf = sineIO(on(t, s, ['home', -.1], 1.2)), [mx, my] = hv.mouth;
        if (lf > 0) { const ty = lerp(my, 520, lf); voice(ctx, mx - 4, my, lerp(mx, -330, lf), ty, t, { amp: 30 * lf, w: 3.5, env: (k) => Math.sin(Math.PI * Math.min(1, k * 1.3)) });
          voice(ctx, mx + 4, my, lerp(mx, 2250, lf), ty, t, { amp: 30 * lf, w: 3.5, env: (k) => Math.sin(Math.PI * Math.min(1, k * 1.3)), ph: t * 7 + 2 }); }
      }, { d: .01 })],
      out: lineOpen(540 + (520 - 600) * .62, { lead: .35, dur: 1.0 }) }),
    // 04.07 back in her room: her first sentence rises word by word over her voice line ("Okay, I have a lot to say.")
    shot({ id: '04.07', type: 'M', push: 0, c0: [930, 540, 1.16], cam: [[['04.07', 0], ...CAMR, 4.8]], bg: (ctx, t) => room4(ctx, t),
      els: [FN(['04.07', -1.6], (ctx, t, u, s) => { const g = granny(ctx, t, { up: .45 });
        voice(ctx, g.mouth[0], g.mouth[1], 380, 470, t, { amp: 10 + 16 * live(t, s, ['Okay', -.1], ['say', .5], .3), env: (k) => Math.sin(Math.PI * Math.min(1, k * 1.2)), a: .9 }); }, { d: .01 }),
        FN('Okay', (ctx, t, u, s) => sayWords(ctx, t, s, at(s, 'Okay'), at(s, 'say') + .5, { x: 760, y: 250, size: 60, w: 980, q: true }), { d: .01 })],
      out: CUT }),   // same room, same camera: 04.08 (or eC6) continues the frame exactly; the next image is the receiver and the line
    // eC6 (only with Mary's clip): the room stays, a home-video window rises, the clip opens from it
    shot({ id: 'eC6', type: 'W', push: 0, c0: CAMR, cam: [[['eC6', .2], CAMR[0], CAMR[1], CAMR[2] * 1.03, 3]], bg: (ctx, t, s) => room4(ctx, t, { dim: .35 * on(t, s, ['eC6', .2], 1) }),
      els: [FN(['eC6', -1.6], (ctx, t) => granny(ctx, t, { up: .45 }), { d: .01 })],
      fg: (ctx, t, s) => clipWin(ctx, 660, 160, 600, on(t, s, ['eC6', .3], 1.0)),
      out: toClip([660, 160, 600]) }),
    // 04.08 she lifts the receiver; an amber sound line leaves the telephone, runs across the floor, out through the window to one lit
    // window across the street; the camera follows it and goes into that window
    shot({ id: '04.08', type: 'M', push: 0, c0: CAMR, cam: [[['04.08', 0], 1110, 640, 1.3, 1.0], [['called', .25], 620, 520, 1.45, 1.5]],
      bg: (ctx, t, s) => room4(ctx, t, { lifted: on(t, s, ['04.08', .1], .5), phoneGlow: on(t, s, 'called', .5), kw: on(t, s, ['grandchildren', .4], .8) }),
      els: [FN(['04.08', -1.6], (ctx, t, u, s) => {
        const g = granny(ctx, t, { up: .45, handset: on(t, s, ['04.08', .05], .7) }), ln = sineIO(span(t, at(s, 'called') - .1, at(s, 'grandchildren') + .85));
        ctx.strokeStyle = rgba('#3a3064', .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(g.hand[0], g.hand[1] + 30); ctx.quadraticCurveTo(TABLE[0] - 120, TABLE[1] - 80, TABLE[0], TABLE[1] - 30); ctx.stroke();   // the cord
        if (ln > 0) { const B = [[TABLE[0], TABLE[1] - 30], [1150, 960], [560, 930], [KW[0] + KW[2] / 2, KW[1] + KW[3] / 2]], L = [];
          for (let i = 0; i <= 140 * ln; i++) { const k = i / 140, q = 1 - k, x = q ** 3 * B[0][0] + 3 * q * q * k * B[1][0] + 3 * q * k * k * B[2][0] + k ** 3 * B[3][0], y = q ** 3 * B[0][1] + 3 * q * q * k * B[1][1] + 3 * q * k * k * B[2][1] + k ** 3 * B[3][1];
            L.push([x, y + 7 * Math.sin(k * 40 - t * 8) * Math.sin(Math.PI * k)]); }
          if (L.length > 1) { gpath(ctx, L, AMBER.lit, 3.2, .95, { gw: 4 }); const [hx, hy] = L[L.length - 1]; halo(ctx, hx, hy, 26, .8, AMBER.base, AMBER.core); } }
      }, { d: .01 })],
      out: PORT(KW, { lead: .5, dur: 1.15 }) }),
    // 04.09 the other end: the grandchildren's room, the phone on speaker on a low table; her voice comes in through their window as loose
    // amber dots; nothing cyan · 04.10 on "heard their grandmother" the dots join into one warm gold wave, the paper stars light, warm light
    // floods the room, the children throw their arms up (the wow of 4)
    shot({ id: '04.09', type: 'M', push: 0, c0: [1000, 560, 1.3], cam: [[['heard', -.3], 1040, 590, 1.42, 1.8]],
      bg: (ctx, t, s) => kidsRoom(ctx, t, { warm: on(t, s, ['heard', -.05], 1.2) }),
      els: [FN(['04.09', -1.6], (ctx, t, u, s) => {
        const j = on(t, s, ['heard', -.1], .9), x0 = KIDWIN[0] + KIDWIN[2] * .5, y0 = KIDWIN[1] + KIDWIN[3] * .55, x1 = KPH[0], y1 = KPH[1] - 6, inn = sineIO(span(t, s.a - .2, at(s, 'line') + .6));
        const P = (k) => [lerp(x0, x1, k), lerp(y0, y1, k) - 150 * Math.sin(Math.PI * k) + 16 * Math.sin(k * 30 - t * 6) * Math.sin(Math.PI * k)];
        for (let i = 0; i < 40; i++) { const k = i / 39; if (k > inn) break; const [x, y] = P(k), tw = .7 + .3 * Math.sin(t * 5 + i);
          halo(ctx, x, y, 14, .6 * (1 - j) * tw, AMBER.base, AMBER.lit); ctx.fillStyle = rgba(AMBER.core, .95 * (1 - j * .7)); ctx.beginPath(); ctx.arc(x, y, 3.4, 0, 7); ctx.fill(); }
        if (j > 0) { const pts = []; for (let i = 0; i <= 160 * j; i++) pts.push(P(i / 160)); if (pts.length > 1) gpath(ctx, pts, GOLD.lit, 6, 1, { gw: 7 });
          for (let i = 0; i < 3; i++) { const q = clamp((t - at(s, 'heard') - .3 - i * .35) / 1.4); if (q > 0 && q < 1) ring(ctx, x1, y1, 30 + 380 * expoOut(q), GOLD.core, .5 * (1 - q), 3); } }
      }, { d: .01 })],
      out: PULL([960 + (KW[0] - CAMR[0]) * CAMR[2], 540 + (KW[1] - CAMR[1]) * CAMR[2], KW[2] * CAMR[2], KW[3] * CAMR[2]], { lead: .5, dur: 1.2 }) }),
    // 04.11 Mary at her window, sitting upright, the lamp warm; across the street their window glows gold, a gold line joins her to it
    // ("In her own voice."); the camera settles on the lamp
    shot({ id: '04.11', type: 'S', push: 0, c0: CAMR, cam: [[['04.11', .3], ...CAM411, 2.0]],
      bg: (ctx, t, s) => room4(ctx, t, { lamp: 1 + .15 * on(t, s, 'voice', .8), kw: 1 }),
      els: [FN(['04.11', -1.6], (ctx, t, u, s) => { const g = granny(ctx, t, { up: 1 });
        const L = []; for (let i = 0; i <= 120; i++) { const k = i / 120; L.push([lerp(g.mouth[0], KW[0] + KW[2] / 2, k), lerp(g.mouth[1], KW[1] + KW[3] / 2, k) - 40 * Math.sin(Math.PI * k) + 8 * Math.sin(k * 30 - t * 6) * Math.sin(Math.PI * k)]); }
        gpath(ctx, L, GOLD.lit, 3, .85, { gw: 4 }); }, { d: .01 })],
      out: IRIS(LAMP4[0], LAMP4[1], 70, { lead: .5, dur: 1.15 }) }),
    // ------------------------------------------------------------------------------------------------ PLACE 3
    // 03.01 the lamp's glow is an ember: the burned scroll lying in the ash, still glowing in its cracks; the camera pulls back, Vesuvius
    // behind it · 03.02 ash falls, the volcano flares on "eruption", the ember dies: charcoal
    shot({ id: '03.01', type: 'M', push: 0, c0: [SCR1[0] - (LAMPS[0] - W / 2), SCR1[1] - (LAMPS[1] - H / 2), 1], cam: [[['03.01', .4], ...CAM302, 3.4]],
      bg: (ctx, t, s) => { ground(ctx, t, { glow: [760, 380, 1100, .3], stars: 50 }); dawnWash(ctx, .47); VES(ctx, t, { glow: .35 + .65 * live(t, s, ['eruption', -.3], 'charcoal', .5) }); ash(ctx, t, on(t, s, ['03.02', -.2], 1.5)); },
      els: [FN(['03.01', -1.6], (ctx, t, u, s) => {
        ctx.fillStyle = lin(ctx, 0, 690, 0, 1100, [[0, '#18132c'], [1, '#07081c']]); ctx.beginPath(); ctx.moveTo(-W, 1200); ctx.lineTo(-W, 720); ctx.quadraticCurveTo(900, 660, 2400, 700); ctx.lineTo(2400, 1200); ctx.closePath(); ctx.fill();
        ashField(ctx, t, 1 - on(t, s, ['charcoal', -.3], 1.0)); const r0 = prng(3123); ctx.fillStyle = rgba('#2a2338', .9); for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.ellipse(SCR1[0] - 420 + r0() * 840, SCR1[1] + 78 + r0() * 30, 20 + r0() * 40, 6 + r0() * 6, 0, 0, 7); ctx.fill(); }   // ash heaps
        const gl = 1 - on(t, s, ['charcoal', -.3], 1.0) * .96 - on(t, s, ['03.01', .6], 2.0) * .3;
        scrollSide(ctx, SCR1[0], SCR1[1] + 40, 480, 70, t, { glow: gl });
        if (gl > .1) { const r = prng(3121); for (let i = 0; i < 16; i++) { const ph = (t * .5 + r()) % 1, x = SCR1[0] - 200 + r() * 400 + Math.sin(t + i) * 10, y = SCR1[1] - ph * 280; ctx.fillStyle = rgba(AMBER.lit, gl * Math.sin(Math.PI * ph)); ctx.fillRect(x, y, 3, 3); } }
        ctx.save(); ctx.globalAlpha *= on(t, s, ['charcoal', .2], 1.0); ctx.fillStyle = rgba('#9a93ad', .35); for (let i = 0; i < 50; i++) ctx.fillRect(SCR1[0] - 230 + hash01(i) * 460, SCR1[1] - 30 + hash01(i * 3) * 12, 3, 2); ctx.restore();
      }, { d: .01 }), PN(['03.01', .9], 3, CAM302[0] + (300 - W / 2) / CAM302[2], CAM302[1] + (330 - H / 2) / CAM302[2], { to: ['03.02', .2] })],
      out: circOpen(SCR1[0] + 240, SCR1[1] + 40, 70, { cam: CAM302, rim: AMBER.lit }) }),
    // 03.03 before the eruption: a Roman reader (amber rim) in a villa by an oil lamp, the open scroll in her hands; through the garden
    // opening the volcano, quiet, a faint glow at its top on "eruption"
    shot({ id: '03.03', type: 'M', push: .03, c0: [...CAM303],
      bg: (ctx, t, s) => { ctx.fillStyle = lin(ctx, 0, 0, 0, 900, [[0, '#2a1c2c'], [1, '#3e2a30']]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#1f1622'; ctx.fillRect(-W, 860, W * 3, 600);
        ctx.save(); ctx.beginPath(); ctx.rect(700, 190, 580, 400); ctx.clip(); ctx.fillStyle = lin(ctx, 0, 190, 0, 590, [[0, '#0b0f2e'], [1, '#2a2350']]); ctx.fillRect(700, 190, 580, 400);
        for (let i = 0; i < 30; i++) { ctx.fillStyle = rgba('#e6ecff', .45 * hash01(i)); ctx.fillRect(710 + hash01(i * 3) * 560, 200 + hash01(i * 5) * 200, 1.8, 1.8); }
        ctx.translate(990, 420); ctx.scale(.42, .42); ctx.translate(-760, -400); VES(ctx, t, { glow: .15 + .5 * on(t, s, ['eruption', -.2], 1.2), plume: .5 }); ctx.restore();
        ctx.fillStyle = '#16101c'; ctx.fillRect(690, 560, 600, 40); ctx.strokeStyle = rgba('#5a4038', .9); ctx.lineWidth = 14; ctx.strokeRect(700, 190, 580, 400);
        for (const cx of [240, 560, 1420, 1740]) { ctx.fillStyle = lin(ctx, cx - 40, 0, cx + 40, 0, [[0, '#3a2a30'], [.5, '#5e4239'], [1, '#2c2026']]); ctx.fillRect(cx - 36, 60, 72, 800); ctx.fillStyle = '#4a3434'; ctx.fillRect(cx - 50, 50, 100, 22); ctx.fillRect(cx - 50, 840, 100, 22); }
        ctx.fillStyle = rgba('#7a5a40', .35); for (let i = 0; i < 12; i++) ctx.fillRect(-200 + i * 200, 880, 120, 4); },
      els: [FN(['03.03', -1.6], (ctx, t, u, s) => {
        const [lx, ly] = LAMP3; ctx.fillStyle = '#2a1c22'; ctx.fillRect(lx - 80, ly + 30, 70, 860 - ly - 30); ctx.fillRect(lx - 100, ly + 28, 110, 12); oilLamp(ctx, lx, ly, t);
        fig(ctx, 900, 862, 420, { pose: 'hold', dir: 1, look: .05, glow: .9, long: true });
        const rx0 = 930, rx1 = 1150, ry = 600 + Math.sin(t * 1.3) * 2; ctx.fillStyle = lin(ctx, 0, ry - 50, 0, ry + 50, [[0, '#ecdab0'], [1, '#c4ad7c']]); ctx.fillRect(rx0, ry - 50, rx1 - rx0, 100);
        ctx.fillStyle = rgba('#5a4630', .6); for (let c = 0; c < 3; c++) for (let l = 0; l < 8; l++) ctx.fillRect(rx0 + 18 + c * 68, ry - 38 + l * 10.5, 48 * (.6 + .4 * hash01(c * 9 + l)), 3);
        for (const x of [rx0, rx1]) { ctx.fillStyle = '#8a6a44'; ctx.beginPath(); ctx.roundRect(x - 13, ry - 62, 26, 124, 10); ctx.fill(); ctx.strokeStyle = rgba(AMBER.lit, .5); ctx.lineWidth = 2; ctx.stroke(); }
      }, { d: .01 })],
      out: lineOpen(700, { lead: .35, dur: 1.0 }) }),
    // 03.04 the restorer's bench under a cold lamp: two gloved hands try to open the charred scroll, flakes break off and fall ("destroyed")
    // · 03.05 the hands withdraw; the closed scroll alone, a question ring forms around it ("a book you can't open?")
    shot({ id: '03.04', type: 'M', push: 0, c0: [960, 600, 1.2], cam: [['03.05', 960, 570, 1.02, 1.8]],
      bg: (ctx, t) => { ground(ctx, t, { glow: [960, 420, 900, .4], stars: 0 }); ctx.fillStyle = lin(ctx, 0, 560, 0, 1000, [[0, '#212a62'], [1, '#0d1238']]); ctx.fillRect(-W, 560, W * 3, 900); ctx.fillStyle = rgba('#6a80c8', .35); ctx.fillRect(-W, 558, W * 3, 3);
        halo(ctx, 960, 600, 700, .35, '#cfd9ff', '#ffffff'); ctx.fillStyle = '#0b1030'; ctx.beginPath(); ctx.moveTo(880, -200); ctx.lineTo(1040, -200); ctx.lineTo(1030, 80); ctx.lineTo(890, 80); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba('#e8eeff', .75); ctx.beginPath(); ctx.ellipse(960, 86, 74, 12, 0, 0, 7); ctx.fill();
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 90, 0, 700, [[0, rgba('#cfd9ff', .14)], [1, rgba('#cfd9ff', 0)]]); ctx.beginPath(); ctx.moveTo(890, 90); ctx.lineTo(1030, 90); ctx.lineTo(1300, 700); ctx.lineTo(620, 700); ctx.closePath(); ctx.fill(); ctx.restore();
        for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba('#c8bfa8', .5); ctx.fillRect(1240 + i * 46, 664 + (i % 2) * 18, 30, 22); ctx.strokeStyle = rgba('#6a80c8', .5); ctx.lineWidth = 1.5; ctx.strokeRect(1236 + i * 46, 660 + (i % 2) * 18, 38, 30); } },   // labelled trays with fragments
      els: [FN(['03.04', -1.6], (ctx, t, u, s) => {
        const tr = 1 - on(t, s, ['03.05', -.4], 1.1), br = on(t, s, ['destroyed', -.15], .6), pin = live(t, s, ['03.04', .3], ['destroyed', .2], .5);
        scrollSide(ctx, 960, 620, 480, 62, t, {});
        if (br > 0) for (let i = 0; i < 22; i++) { const k = clamp(br * 1.3 - i * .025), x = 740 + hash01(i) * 80 + k * (hash01(i * 3) - .5) * 220, y = 600 + k * k * 360 + hash01(i * 5) * 30; if (k <= 0) continue;
          ctx.save(); ctx.translate(x, y); ctx.rotate(k * 6 + i); ctx.globalAlpha *= 1 - clamp((k - .75) / .25); ctx.fillStyle = i % 3 ? '#2a211c' : '#4a3c33'; ctx.beginPath(); ctx.moveTo(-10, -5); ctx.lineTo(9, -7); ctx.lineTo(12, 4); ctx.lineTo(-6, 7); ctx.closePath(); ctx.fill(); ctx.restore(); }
        hand(ctx, 760 - 340 * (1 - tr) + 4 * Math.sin(t * 2), 640 + 160 * (1 - tr), .9, t, { dir: 1, a: tr, pinch: pin });
        hand(ctx, 1170 + 340 * (1 - tr) - 4 * Math.sin(t * 2.2), 650 + 160 * (1 - tr), .9, t, { dir: -1, a: tr, pinch: pin * .7 });
        qRing(ctx, 960, 620, 330, t, on(t, s, ["can't", -.3], 1.1));
      }, { d: .01 })],
      out: circOpen(960, 620, 330, { cam: [960, 570, 1.02], rim: CYAN.body }) }),
    // 03.06 the scanner: a cyan ring travels along the rolled scroll, its beam cuts through it, the cross-section appears big: the spiral
    // · 03.07 the camera goes into the layers: dark, the ink invisible ("invisible")
    shot({ id: '03.06', type: 'M', push: 0, c0: [960, 570, 1.02], cam: [[['03.07', .1], ...CAM307, 2.2]],
      bg: (ctx, t) => { ground(ctx, t, { glow: [960, 600, 1000, .3], stars: 0 }); ctx.fillStyle = lin(ctx, 0, 700, 0, 1000, [[0, '#18205a'], [1, '#0b1034']]); ctx.fillRect(-W, 700, W * 3, 900); ctx.fillStyle = rgba('#3a5cc0', .25); ctx.fillRect(-W, 698, W * 3, 2); },
      els: [FN(['03.06', -1.6], (ctx, t, u, s) => {
        const sc = span(t, at(s, 'scan') - .3, at(s, 'rolled') + .6), sx = lerp(420, 1020, sineIO(sc)), ringA = on(t, s, ['scan', -.6], .4) * (1 - on(t, s, ['rolled', .7], .6));
        scrollSide(ctx, 720, 640, 520, 56, t, {});
        if (ringA > 0) { ctx.save(); ctx.globalAlpha *= ringA; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, sx - 30, 0, sx + 30, 0, [[0, rgba(CYAN.body, 0)], [.5, rgba(CYAN.core, .5)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(sx - 30, 500, 60, 280); ctx.restore();
          ctx.save(); ctx.globalAlpha *= ringA; ctx.strokeStyle = rgba(CYAN.core, .95); ctx.lineWidth = 6; ctx.shadowColor = rgba(CYAN.body, .9); ctx.shadowBlur = 20; ctx.beginPath(); ctx.ellipse(sx, 640, 34, 140, 0, 0, 7); ctx.stroke(); ctx.restore(); }
        const xs = on(t, s, ['scan', .3], 1.0); if (xs > 0) { ctx.save(); ctx.globalAlpha *= xs; scroll(ctx, SPIR[0], SPIR[1], SPIR[2], t, { xray: 1 - on(t, s, 'ink', .8) * .7 }); ctx.restore();
          ctx.save(); ctx.setLineDash([5, 7]); ctx.strokeStyle = rgba(CYAN.body, .4 * xs * ringA); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(sx, 520); ctx.lineTo(SPIR[0] - SPIR[2], SPIR[1] - 60); ctx.moveTo(sx, 760); ctx.lineTo(SPIR[0] - SPIR[2] + 30, SPIR[1] + 120); ctx.stroke(); ctx.restore(); }
        const ik = on(t, s, ['ink', -.1], .8); if (ik > 0) for (let i = 0; i < 40; i++) { const q = hash01(i) * 6.28 * 6, rr = SPIR[2] * (.2 + .7 * hash01(i * 3)); ctx.fillStyle = rgba('#000000', .3 * ik); ctx.fillRect(SPIR[0] + Math.cos(q) * rr, SPIR[1] + Math.sin(q) * rr * .94, 6, 3); }
      }, { d: .01 })],
      out: PORT([CAM307[0] - 50, CAM307[1] - 28, 100, 56], { lead: .45, dur: 1.0 }) }),
    // 03.08 black on black: two black fields side by side, barely different; in the right one faint strokes of ink
    shot({ id: '03.08', type: 'E', push: .04, bg: (ctx, t) => { ctx.fillStyle = '#05060c'; ctx.fillRect(-W, -H, W * 3, H * 3); },
      els: [FN(['03.08', -1.6], (ctx, t, u, s) => { const k = on(t, s, ['03.08', -.2], .6);
        for (const [x, c] of [[500, '#100e0d'], [1000, '#151211']]) { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = c; ctx.fillRect(x, 220, 420, 420); const r = prng(x); ctx.fillStyle = rgba('#ffffff', .03); for (let i = 0; i < 160; i++) ctx.fillRect(x + r() * 420, 220 + r() * 420, 2, 2); ctx.strokeStyle = rgba(P.cream, .14); ctx.lineWidth = 1.5; ctx.strokeRect(x, 220, 420, 420); ctx.restore(); }
        const fk = on(t, s, ['black', .4], .8); if (fk > 0) { ctx.lineWidth = 2; for (let l = 0; l < 6; l++) for (let g = 0; g < 14; g++) { ctx.save(); ctx.globalAlpha *= fk * .5; glyph(ctx, 1050 + g * 22, 290 + l * 56, .25, l * 31 + g); ctx.restore(); } } }, { d: .01 })],
      out: lineOpen(470, { lead: .35, dur: .9 }) }),
    // 03.09 the machine (cyan disc) runs along the virtually unrolled sheet: where it passes, gold letters appear · 03.10 amber scholars check
    // column by column · 03.11 the sheet unrolls to its end, every line of gold letters joins up (the wow of 3); the camera pulls back
    shot({ id: '03.09', type: 'W', push: 0, c0: [900, 520, 1.25], cam: [[['scholars', -.2], 1300, 560, 1.05, 2.2], [['03.11', .2], 1740, 520, .62, 3.0]],
      bg: nightC([1700, 470, 1800, .3], { dawn: .47, stars: 40 }),
      els: [FN(['03.09', -1.6], (ctx, t, u, s) => {
        const un = sineIO(span(t, s.a - .3, at(s, 'machine') + 1.4)) * .3 + sineIO(span(t, at(s, '03.11') - .2, at(s, 'end') + .4)) * .7, x1 = SH.x0 + SH.cols * SH.cw * un;
        const dx = lerp(SH.x0, SH.x0 + SH.cols * SH.cw, clamp((t - at(s, 'machine')) / (at(s, 'end') + .3 - at(s, 'machine')))), sc = SH.cw;
        sheet(ctx, t, { x1, letters: (c) => clamp((dx - (SH.x0 + c * sc)) / sc), check: (c) => (c < 8 ? on(t, s, ['every line', -.6 + c * .14], .4) : 0), join: on(t, s, ['beginning', -.1], 1.6) });
        disc(ctx, Math.min(dx, x1), SH.y - SH.h / 2 - 54, 28, t, { a: on(t, s, ['machine', -.2], .5) * (1 - on(t, s, ['end', .3], .8)), think: 1 });
        const sk = on(t, s, ['scholars', -.2], .7); for (let i = 0; i < 3; i++) fig(ctx, SH.x0 + 180 + i * 300, 900, 230, { dir: 1, look: .45, a: sk * (1 - on(t, s, ['03.11', .6], .8)), glow: .7, pose: i === 1 ? 'point' : 'look' });
        scroll(ctx, SH.x0 - 40, SH.y, 80 * (1 - un * .6), t, { turn: -un * 9 });
        const jg = on(t, s, ['beginning', .4], 1.4); if (jg > 0) halo(ctx, SH.x0 + SH.cols * SH.cw / 2, SH.y, 1700, .25 * jg, GOLD.base, GOLD.core);
      }, { d: .01 })],
      out: lineOpen(540, { lead: .4, dur: 1.0 }) }),
    // 03.12 the scroll lies untouched on a cushion on a plinth under a soft light, dust drifting in the beam ("nobody touched it")
    shot({ id: '03.12', type: 'M', push: 0, c0: [960, 600, 1.25], cam: [[['03.12', 0], 960, 610, 1.42, 2.9]],
      bg: (ctx, t) => { ground(ctx, t, { glow: [960, 420, 900, .4], stars: 0 }); dawnWash(ctx, .47);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 0, 0, 700, [[0, rgba('#d8e0ff', .16)], [1, rgba('#d8e0ff', .02)]]); ctx.beginPath(); ctx.moveTo(880, -100); ctx.lineTo(1040, -100); ctx.lineTo(1320, 700); ctx.lineTo(600, 700); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.fillStyle = lin(ctx, 0, 700, 0, 1000, [[0, '#262a5e'], [1, '#121640']]); ctx.fillRect(640, 700, 640, 400); ctx.fillStyle = rgba('#9aa8e0', .4); ctx.fillRect(620, 694, 680, 8);
        const r = prng(3141); for (let i = 0; i < 40; i++) { const x = 680 + r() * 560 + Math.sin(t * .3 + i) * 20, y = (r() * 650 + t * 8 * (r() + .3)) % 650; ctx.fillStyle = rgba('#e6ecff', .35 * r()); ctx.fillRect(x, y, 2, 2); } },
      els: [FN(['03.12', -1.6], (ctx, t) => { cushion(ctx, 960, 664, 600, t); scrollSide(ctx, 960, 590, 440, 54, t, {}); }, { d: .01 })],
      out: circOpen(960 + 220, 590, 54, { cam: [960, 610, 1.42] }) }),
    // 03.13 what it says: the text glows as a warm field in the sky; under a tree a small figure sits in warm light ("a good life")
    shot({ id: '03.13', type: 'M', push: .03, c0: [960, 540, 1], bg: (ctx, t, s) => { ground(ctx, t, { glow: [960, 600, 1100, .5], stars: 30 }); dawnWash(ctx, .52); halo(ctx, 1000, 640, 900, .3 * on(t, s, ['good', -.6], 1.2), AMBER.base, AMBER.lit); },
      els: [FN(['03.13', -1.6], (ctx, t, u, s) => {
        const g = on(t, s, ['good', -.4], 1.0); ctx.lineWidth = 1.6; for (let c = 0; c < 9; c++) for (let l = 0; l < 9; l++) { const k = clamp((on(t, s, ['03.13', -.3], 1.2) * 1.6) - (c + l) * .03); if (k <= 0) continue; for (let q = 0; q < 9; q++) glyph(ctx, 230 + c * 170 + q * 12, 130 + l * 28, (.25 + .45 * g) * k, c * 97 + l * 13 + q); }
        halo(ctx, 1000, 660, 560, .5 * (.5 + .5 * g), AMBER.base, AMBER.lit);
        ctx.fillStyle = '#0c112e'; ctx.beginPath(); ctx.moveTo(-W, 1100); ctx.lineTo(-W, 830); ctx.quadraticCurveTo(960, 700, 2400, 830); ctx.lineTo(2400, 1100); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#0a0e28'; ctx.fillRect(1080, 540, 28, 240); const r = prng(3131); for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(1093 + (r() - .5) * 300 + drift(t, 3, i), 460 + (r() - .5) * 150, 60 + r() * 55, 0, 7); ctx.fill(); }
        for (let i = 0; i < 40; i++) { const k = .5 + .5 * Math.sin(t * 2 + i); ctx.fillStyle = rgba(GOLD.lit, (.25 + .5 * g) * k); ctx.fillRect(1093 + (hash01(i) - .5) * 320, 450 + (hash01(i * 3) - .5) * 160, 4, 4); }
        fig(ctx, 1010, 772, 170, { pose: 'sit', dir: 1, glow: 1.3 });
      }, { d: .01 })],
      out: PULL([960 - 15, 540 - 9, 30, 18], { lead: .5, dur: 1.2 }) }),
    // 03.14 the camera pulls back from one sealed scroll to more than six hundred, end-on in a grid; 600+
    shot({ id: '03.14', type: 'W', push: 0, c0: [960, 540, 3.0], cam: [[['03.14', .3], 960, 540, .95, 2.8]],
      bg: nightC([960, 520, 1200, .28], { dawn: .47, stars: 20 }),
      els: [FN(['03.14', -1.6], (ctx, t, u, s) => { spiralGrid(ctx, t, { u: on(t, s, ['03.14', -.4], 2.4) }); }, { d: .01 })],
      fg: (ctx, t, s) => big(ctx, [['600+', .95]], 960, 150, 104, on(t, s, ['six', .2], .8), { align: 'center' }),   // screen space: stays put while the camera pulls back
      out: { k: 'fn', lead: .5, dur: 1.2, fn: (ctx, u, dA, dB) => {   // the scroll ends open into holes: the number field shows through them
        dA(ctx); const e = quartIO(clamp(u)), Z = .95; ctx.save(); ctx.beginPath();
        for (let i = 0; i < GRD.cols * GRD.rows; i++) { const [x, y] = grdXY(i % GRD.cols, Math.floor(i / GRD.cols)), sx = W / 2 + (x - 960) * Z, sy = H / 2 + (y - 540) * Z, rr = e * 40; ctx.moveTo(sx + rr, sy); ctx.arc(sx, sy, rr, 0, 7); }
        ctx.clip(); dB(ctx); ctx.restore(); } } }),
    // ------------------------------------------------------------------------------------------------ PLACE 2
    // 02.01 a dark number field 1–100 · 02.02 the primes light gold one by one ("prime numbers") · 02.03 sixty is built from prime blocks
    shot({ id: '02.01', type: 'E', push: 0, c0: [960, 500, .97], cam: [[['02.01', 0], 960, 510, 1.03, 13]], bg: nightC([960, 470, 1100, .34], { dawn: .53, stars: 30 }),
      els: [FN(['02.01', -1.6], (ctx, t, u, s) => {
        const pr = (n) => on(t, s, ['prime', -.2 + PRIMES.indexOf(n) * .1], .5), bl = on(t, s, ['building', -.3], 1.0);
        numField(ctx, t, { u: on(t, s, ['02.01', -.6], 1.5), prime: pr, dim: bl * .8 });
        if (bl > 0) { const [x60, y60] = nfXY(60), parts = [[2, -165], [2, -55], [3, 55], [5, 165]], mg = quartIO(on(t, s, ['whole', -.1], 1.0));
          parts.forEach(([p, dx], i) => { const [px, py] = nfXY(p), k = quartIO(clamp(bl * 1.4 - i * .12)), tx = 1700 + dx * (1 - mg) * .7, ty = 520;
            pblock(ctx, lerp(px, tx, k), lerp(py, ty, k) - Math.sin(Math.PI * k) * 70, lerp(56, 100, k), lerp(44, 78, k), String(p), k, { a: 1 - mg * .9 }); });
          if (mg > 0) pblock(ctx, 1700, 520, lerp(100, 220, mg), 96, '60', mg);
          if (mg > 0) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .85 * mg); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x60, y60 - 4, 36, 0, 7); ctx.stroke(); ctx.restore(); } }
      }, { d: .01 }), PN(['02.01', .5], 2, 270, 330, { to: ['02.02', .2] })],
      out: lineOpen(510, { lead: .35, dur: 1.0 }) }),
    // 02.04 your bank app: the address bar with the little lock from place 6, prime blocks behind it ("padlock")
    shot({ id: '02.04', type: 'M', push: 0, c0: [960, 520, 1.0], cam: [[['padlock', -.2], 960, 300, 1.35, 1.6]],
      bg: (ctx, t) => street(ctx, t),
      els: [FN(['02.04', -1.6], (ctx, t, u, s) => {
        const pb = on(t, s, ['02.04', .1], 1.2); PRIMES.slice(0, 14).forEach((p, i) => { const k = clamp(pb * 1.6 - i * .05), x = 420 + (i % 7) * 180 + (Math.floor(i / 7) % 2) * 90, y = 260 + Math.floor(i / 7) * 150 + 10 * Math.sin(t * .8 + i); pblock(ctx, x, y, 90, 64, String(p), k, { a: .6 }); });
        phone(ctx, t, { ...PH, rot: 0, glow: .8 }, (c, w, h, tt) => phoneUI(c, w, h, tt, { lock: on(t, s, ['padlock', -.1], .5), url: on(t, s, ['web', -.2], .8), form: .9 })); handRim(ctx, t);
      }, { d: .01 })],
      out: lineOpen(540 + (242 - 300) * 1.35, { lead: .35, dur: 1.0 }) }),
    // 02.05 the hook's number line returns: the primes as irregular gold points ("at random") · 02.06 Riemann at his desk by candlelight;
    // above the points a fine gold wave shows faintly ("hidden order"), a guess, not yet a proof
    shot({ id: '02.05', type: 'M', push: 0, c0: [960, 500, 1], cam: [[['Riemann', -.3], 900, 560, .96, 2.4], [['hidden', 0], 940, 520, 1.02, 2.0]],
      bg: (ctx, t) => { ctx.fillStyle = lin(ctx, 0, 0, 0, 900, [[0, '#0a0f30'], [1, '#141b48']]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.fillStyle = '#0b1034'; ctx.fillRect(-W, 888, W * 3, 600); ctx.fillStyle = rgba('#3a4a90', .3); ctx.fillRect(-W, 886, W * 3, 3);
        for (let x = -300; x < 2300; x += 240) { ctx.fillStyle = rgba('#05081e', .3); ctx.fillRect(x, 0, 3, 886); } },
      els: [FN(['02.05', -1.6], (ctx, t, u, s) => {
        study(ctx, t, on(t, s, ['Riemann', -.5], .9));
        hookLine(ctx, t, [960, 400, 1.15], { u: sineIO(span(t, s.a - .3, s.a + 1.4)), primes: on(t, s, ['random', -.7], 1.1), labels: on(t, s, ['random', -.2], .9) * .8, trace: 0 });
        const hw = on(t, s, ['hidden', -.1], 1.6); if (hw > 0) { ctx.save(); ctx.globalAlpha *= .4; hookLine(ctx, t, [960, 400, 1.15], { u: 1, primes: 0, labels: 0, trace: hw }); ctx.restore(); }
      }, { d: .01 }), FN(['Riemann', .1], (ctx, t, u) => nameC(ctx, 'RIEMANN', '', 1260, 700, u, { size: 84 }), { d: .8, to: ['02.07', -.3] })],
      out: lineOpen(540 + (400 - 520) * 1.02, { lead: .35, dur: 1.0 }) }),
    // 02.07 the long time line from Riemann's candle to now; 167 YEARS; at its end a question ring ("nobody could prove him right")
    shot({ id: '02.07', type: 'E', push: .025, bg: nightC([960, 470, 1100, .32], { dawn: .53, stars: 50 }),
      els: [FN(['02.07', -1.6], (ctx, t, u, s) => { const tl = span(t, at(s, 'hundred') - .3, at(s, 'years') + .5); timeCity(ctx, t, lerp(TLN.x0, TLN.x1, sineIO(clamp(tl))), { a: on(t, s, ['02.07', -.6], .8) }); timeLine(ctx, t, tl);
        lab(ctx, '167 YEARS', (TLN.x0 + TLN.x1) / 2, TLN.y - 90, on(t, s, ['years', .1], .7), { size: 52 });
        const nb = on(t, s, ['nobody', -.1], .8); if (nb > 0) qRing(ctx, TLN.x1 + 90, TLN.y, 60, t, nb); }, { d: .01 })],
      out: lineOpen(TLN.y, { lead: .35, dur: 1.0 }) }),
    // 02.08 generation after generation of mathematicians (amber rim) at blackboards, rows receding into the dark
    shot({ id: '02.08', type: 'M', push: .03, c0: [960, 500, 1], bg: nightC([960, 380, 1200, .3], { dawn: .53, stars: 20 }),
      els: [FN(['02.08', -1.6], (ctx, t, u, s) => {
        for (let r = 3; r >= 0; r--) { const sc = 1 - r * .2, y = 880 - r * 120, n = 4 + r, k = on(t, s, ['Generations', -.6 + (3 - r) * .25], .7); if (k <= 0) continue;
          for (let i = 0; i < n; i++) { const x = 960 + (i - (n - 1) / 2) * 420 * sc; ctx.save(); ctx.globalAlpha *= k * (1 - r * .16); ctx.fillStyle = '#1a2850'; ctx.fillRect(x - 110 * sc, y - 330 * sc, 220 * sc, 140 * sc); ctx.strokeStyle = rgba('#6f80b8', .7); ctx.lineWidth = 3 * sc; ctx.strokeRect(x - 110 * sc, y - 330 * sc, 220 * sc, 140 * sc);
            ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 2 * sc; for (let l = 0; l < 3; l++) { ctx.beginPath(); ctx.moveTo(x - 90 * sc, y - (300 - l * 36) * sc); for (let q = 0; q < 8; q++) ctx.lineTo(x - 90 * sc + q * 22 * sc, y - (300 - l * 36 + 6 * Math.sin(q * 2 + i + r)) * sc); ctx.stroke(); } ctx.restore();
            fig(ctx, x + 70 * sc, y, 220 * sc, { pose: (i + r) % 2 ? 'reach' : 'look', dir: -1, look: .35, a: k * (1 - r * .16), glow: .7 }); } }
      }, { d: .01 })],
      out: IRIS(960, 380, 120, { lead: .45, dur: 1.0 }) }),
    // 02.09 the prize: a gold medal, $1,000,000
    shot({ id: '02.09', type: 'E', push: .03, bg: nightC([960, 400, 1000, .4], { dawn: .53, stars: 40 }),
      els: [FN(['02.09', -1.6], (ctx, t, u, s) => { medal(ctx, 960, 400, 150, t, on(t, s, ['02.09', -.3], .9));
        big(ctx, [['$1,000,000', .95]], 960, 720, 104, on(t, s, ['million', .1], .8), { align: 'center' }); }, { d: .01 })],
      out: IRIS(960, 400, 150, { lead: .45, dur: 1.0 }) }),
    // 02.10 a tall tower of results built on Riemann, standing on a dashed foundation ("assumes he was right") · 02.11 LEVENT ALPÖGE:
    // an amber figure and the cyan disc carry pieces into the empty foundation · 02.12 a question ring around the two ("really crack it?")
    // · MR6 HARD CUT
    shot({ id: '02.10', type: 'M', push: 0, c0: [1180, 470, .92], cam: [[['02.10', .2], 1200, 480, .95, 3], [['Levent', -.4], 1000, 560, 1.0, 2.2]],
      bg: (ctx, t) => { ground(ctx, t, { glow: [1200, 500, 1100, .38], stars: 40 }); dawnWash(ctx, .53); ctx.fillStyle = lin(ctx, 0, TWR.y0, 0, 1200, [[0, '#121a4c'], [1, '#080c28']]); ctx.fillRect(-W, TWR.y0, W * 3, 800); ctx.fillStyle = rgba('#5a74d0', .3); ctx.fillRect(-W, TWR.y0, W * 3, 2); },
      els: [FN(['02.10', -1.6], (ctx, t, u, s) => {
        theoremTower(ctx, t, { n: TWR.n * sineIO(span(t, s.a - .3, s.a + 3.9)), found: 0, code: 0, fill: span(t, at(s, 'built') - .2, at(s, 'machine') + 1.2) });
        const bk = on(t, s, ['Levent', -.3], .8), dx = 690, fy = TWR.y0;
        if (bk > 0) { fig(ctx, dx - 120, fy, 340, { pose: 'hold', dir: 1, look: .1, a: bk, glow: .9 }); disc(ctx, dx + 150, fy - 240, 38, t, { a: bk, think: .8 });
          for (let i = 0; i < 8; i++) { const k = clamp((t - at(s, 'built') - i * .3) / .8), sx = i % 2 ? dx + 150 : dx - 60, sy = i % 2 ? fy - 200 : fy - 190, tx = TWR.x - TWR.w * .56 + 6 + i * TWR.w * 1.12 / 8 + 20, ty = fy - TWR.bh / 2 + 4; if (k <= 0 || k >= 1) continue; const e = sineIO(k);
            ctx.save(); ctx.fillStyle = i % 2 ? rgba(CYAN.body, .95) : rgba(AMBER.lit, .95); ctx.fillRect(lerp(sx, tx, e) - 18, lerp(sy, ty, e) - Math.sin(Math.PI * e) * 120 - 13, 36, 26); ctx.restore(); } }
        qRing(ctx, dx + 10, fy - 170, 270, t, on(t, s, ['crack', -.4], .9));
      }, { d: .01 }), FN(['Levent', .1], (ctx, t, u) => nameC(ctx, 'LEVENT ALPÖGE', '', 690, 250, u, { size: 80 }), { d: .8, to: ['02.12', -.2] })],
      out: CUT }),
    // 02.13 (on the cut, the same place) the question ring becomes an open proof ring: cyan code lines fill the foundation ("written as code")
    // · 02.14 the check gate runs over it, the lines turn gold step by step; on "every step holds" the foundation is solid gold, the tower turns
    // gold upward, the camera pulls back and up: above the tower the hook's number line, and through its primes runs the gold wave (the wow of 2)
    shot({ id: '02.13', type: 'M', pre: mrPre('02.13', 6), push: 0, c0: [1000, 560, 1], cam: [[['Independent', -.2], 1100, 560, .92, 2.0], [['every step', .25], 960, 300, .75, 1.5]],
      bg: (ctx, t) => { ground(ctx, t, { glow: [1200, 500, 1100, .38], stars: 40 }); dawnWash(ctx, .53); ctx.fillStyle = lin(ctx, 0, TWR.y0, 0, 1200, [[0, '#121a4c'], [1, '#080c28']]); ctx.fillRect(-W, TWR.y0, W * 3, 800); ctx.fillStyle = rgba('#5a74d0', .3); ctx.fillRect(-W, TWR.y0, W * 3, 2); },
      els: [FN(['02.13', -1.6], (ctx, t, u, s) => {
        const cd = on(t, s, ['code', -.6], 1.4), gate = on(t, s, ['Independent', -.1], .6), stp = (l) => on(t, s, ['step by', -.2 + l * .32], .35), hold = on(t, s, ['holds', -.1], .8);
        theoremTower(ctx, t, { n: TWR.n, code: cd, fill: 1, lineGold: stp, found: hold, gold: (i) => on(t, s, ['holds', .15 + i * .07], .5) });
        const gx = lerp(TWR.x - TWR.w * .62, TWR.x + TWR.w * .62, clamp((t - at(s, 'step by') + .2) / 2.2)); checkGate(ctx, gx, TWR.y0 - 170, TWR.y0 + 6, 80, t, { u: gate * (1 - on(t, s, ['holds', .3], .6)), scan: gate });
        openRing(ctx, 700, TWR.y0 - 170, 270, t, (1 - on(t, s, ['Independent', -.2], .8)) * on(t, s, ['02.13', -.1], .6), { col: CYAN.core, gap: .9 });
        fig(ctx, 570, TWR.y0, 340, { pose: 'hold', dir: 1, look: .2 + .4 * hold, glow: .9 }); disc(ctx, 840, TWR.y0 - 240, 38, t, { think: 1 });
        const pl = on(t, s, ['holds', -.3], 1.0); if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl; hookLine(ctx, t, [960, -150, 1.5], { u: 1, primes: 1, labels: .8, trace: on(t, s, ['holds', .1], 1.2) }); ctx.restore(); }
      }, { d: .01 })],
      out: lineOpen(202, { lead: .35, dur: 1.0, up: .2 }) }),
    // 02.15 the gold line stays above; one expert's words rise one by one; on "approximately zero": ≈ 0
    shot({ id: '02.15', type: 'C', push: 0, cam: [[['02.15', .8], 960, 540, 1.03, 5.5]], bg: nightC([960, 430, 1100, .4], { dawn: .53, stars: 30 }),
      els: [FN(['02.15', -1.6], (ctx, t, u, s) => { hookLine(ctx, t, [960, 202, 1.125], { u: 1, primes: 1, labels: .8 * (1 - on(t, s, ['02.15', .6], 1)), trace: on(t, s, ['holds', .1], 1.2) });
        sayWords(ctx, t, s, at(s, 'Honestly'), at(s, 'zero') + .6, { x: 960, y: 460, size: 62, w: 1300, q: true });
        big(ctx, [['≈ 0', .95]], 960, 760, 150, on(t, s, ['approximately', .3], .8), { align: 'center' }); }, { d: .01 })],
      out: lineOpen(560, { lead: .35, dur: 1.0 }) }),
    // 02.16 the proof stands: the machine's side is full, the human side is empty (a dashed outline) · 02.17 written versions on a table,
    // mathematicians (amber rim) read them; the progress bar is half full ("still checking")
    shot({ id: '02.16', type: 'M', push: .02, c0: [960, 540, 1], cam: [['02.17', 960, 560, .94, 2.0]],
      bg: nightC([960, 500, 1100, .34], { dawn: .53, stars: 30 }),
      els: [FN(['02.16', -1.6], (ctx, t, u, s) => {
        const wv = on(t, s, ['Written', -.2], .9);
        ctx.save(); ctx.globalAlpha *= 1 - wv * .7; ctx.fillStyle = lin(ctx, 0, 470, 0, 540, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(760, 470, 400, 64, 10); ctx.fill(); halo(ctx, 960, 500, 320, .3, GOLD.base, GOLD.core);
        disc(ctx, 560, 420, 44, t, { think: .6 }); for (let i = 0; i < 4; i++) uiCheck(ctx, 470 + i * 60, 560, 24, CYAN.core, 1);
        ctx.setLineDash([10, 9]); ctx.strokeStyle = rgba(P.cream, .6 * on(t, s, ['human', -.3], .7)); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(1360, 330, 44, 0, 7); ctx.moveTo(1290, 700); ctx.quadraticCurveTo(1290, 400, 1360, 390); ctx.quadraticCurveTo(1430, 400, 1430, 700); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
        if (wv > 0) { ctx.fillStyle = rgba('#18205a', wv); ctx.fillRect(420, 700, 1080, 18); for (let i = 0; i < 5; i++) paperS(ctx, 520 + i * 220, 680, 130, 160, t, { rot: (hash01(i) - .5) * .2, a: clamp(wv * 2 - i * .12), lines: 7 });
          for (let i = 0; i < 3; i++) fig(ctx, 640 + i * 320, 890, 250, { pose: 'hold', dir: i ? -1 : 1, look: -.1, a: on(t, s, ['mathematicians', -.4 + i * .15], .6), glow: .8 });
          const pr = on(t, s, ['still', -.1], 1.0); ctx.fillStyle = rgba(P.cream, .25 * wv); ctx.beginPath(); ctx.roundRect(660, 300, 600, 20, 10); ctx.fill(); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(660, 300, 600 * .5 * pr, 20, 10); ctx.fill(); halo(ctx, 660 + 300 * pr, 310, 34, .6 * pr, GOLD.base, GOLD.core); }
      }, { d: .01 })],
      out: lineOpen(600, { lead: .35, dur: 1.0 }) }),
    // 02.18 the prize lies beyond a gate of human understanding: an arch of amber-rimmed figures ("people understand")
    shot({ id: '02.18', type: 'M', push: .03, c0: [960, 520, 1], bg: nightC([960, 460, 1100, .36], { dawn: .53, stars: 40 }),
      els: [FN(['02.18', -1.6], (ctx, t, u, s) => { medal(ctx, 960, 470, 100, t, on(t, s, ['prize', -.2], .7)); figArch(ctx, 960, 570, 430, t, on(t, s, ['people', -.6], 1.2)); }, { d: .01 })],
      out: IRIS(960, 470, 100, { lead: .45, dur: 1.0 }) }),
    // 02.19 officially still open: a gold ring that does not close
    shot({ id: '02.19', type: 'E', push: .03, bg: nightC([960, 480, 1000, .38], { dawn: .53, stars: 40 }),
      els: [FN(['02.19', -1.6], (ctx, t, u, s) => { const k = on(t, s, ['02.19', -.3], 1.4); onlookers(ctx, t, on(t, s, ['02.19', -.6], 1.6));
        if (k > 0) { ctx.save(); ctx.beginPath(); ctx.arc(960, 470, 205, 0, 7); ctx.clip(); ctx.globalAlpha *= .3 * k; ctx.fillStyle = CYAN.body; for (let l = 0; l < 22; l++) { const y = 270 + ((l * 20 - t * 14) % 440 + 440) % 440, ind = (hash01(l * 3) * 3 | 0) * 22; ctx.fillRect(800 + ind, y, (180 + hash01(l * 5) * 140) - ind, 3); } ctx.restore(); }
        openRing(ctx, 960, 470, 240, t, k, { gap: lerp(.6, .9, on(t, s, 'open', .8)), w: 8 }); }, { d: .01 })],
      out: (next) => (next && next.id === 'eC7' ? CUT : lineOpen(470, { lead: .35, dur: 1.0 })) }),
    // eC7 (only with the Bridson clip): the open ring stays, a window rises for the clip
    shot({ id: 'eC7', type: 'W', push: .02, bg: nightC([960, 480, 1000, .38], { dawn: .53, stars: 40 }),
      els: [FN(['eC7', -1.6], (ctx, t) => openRing(ctx, 960, 470, 240, t, 1, { gap: .9, w: 8 }), { d: .01 })],
      fg: (ctx, t, s) => clipWin(ctx, 700, 320, 520, on(t, s, ['eC7', .3], 1.0)),
      out: toClip([700, 320, 520]) }),
    // 02.20 the time line from the candle to now, at its end the machine's check ("a machine has checked the proof") · 02.21 the line becomes
    // a path: the disc goes ahead, amber figures follow; the camera tilts up to the constellation, star 2 burns, the camera pushes into it
    shot({ id: '02.20', type: 'W', push: 0, c0: [960, 540, 1], cam: [[['catch', -1.3], 960, 120, .8, 1.7], [['catch', .45], ...CAM221, 1.0]],
      bg: (ctx, t, s) => { ground(ctx, t, { glow: [960, 300, 1300, .3], stars: 80 }); dawnWash(ctx, .56);
        constellation(ctx, t, { lit: litAt(t, s.R), cur: 2, a: on(t, s, ['Now', -.3], 1.0), y: STARY, x: 960 }); },
      els: [FN(['02.20', -1.6], (ctx, t, u, s) => {
        const pth = on(t, s, ['Now', -.4], 1.2), tl = span(t, s.a - .4, s.a + 1.2); timeCity(ctx, t, lerp(TLN.x0, TLN.x1, sineIO(clamp(tl)))); timeLine(ctx, t, tl, {}); const ck = on(t, s, ['checked', -.1], .6);
        if (ck > 0) { disc(ctx, TLN.x1, TLN.y - 80, 30, t, { a: ck * (1 - pth) }); checkG(ctx, TLN.x1 + 70, TLN.y - 80, 38, ck * (1 - pth * .5)); }
        if (pth > 0) { ctx.save(); ctx.globalAlpha *= pth; const dx = lerp(TLN.x1, 1480, pth) + (t - at(s, 'Now')) * 60; disc(ctx, dx, TLN.y - 60, 28, t, { think: .6 });
          for (let i = 0; i < 5; i++) { const fx = dx - 280 - i * 170 + Math.sin(t * 2 + i) * 4; fig(ctx, fx, TLN.y - 4, 150 - i * 8, { pose: 'walk', walk: t * 4 + i, dir: 1, glow: .7, a: clamp(pth * 2 - i * .15) }); } ctx.restore(); }
      }, { d: .01 })],
      out: IRIS(TIP[0], TIP[1], 18, { lead: .45, dur: 1.05 }) }),
  ];
}
