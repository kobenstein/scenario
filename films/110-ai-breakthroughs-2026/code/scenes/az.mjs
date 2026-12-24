// Film 110 · CHANNEL CALL + STOPOVER (11:10–12:24) · builder B. One shot per new image (id = its first row); carriers (MOTION.md §6):
// 11.07's gold-circled breaking point is star 11: the camera pulls back over the whole chart (20 gold, 10 faint), the city's windows
// (many / a handful / all), you on the roof lift your head, a small bell glows on the parapet, the chart's lines become construction lines
// (compass, grid), a gold pin fixes a comment card · the picture shrinks into the lit display of a night kiosk: two headline cards slide
// in, they sag · portal into card 1: "AGI HAS ARRIVED" · portal into the chart on that page: the near-full bar falls to 63 %, three blocks,
// the headline far above · paper slides: "BRAIN CHIP WILL LET BLIND PEOPLE SEE" · portal into its chip photo: the case where the chip
// should be is empty, the 2026 list is empty · iris from the empty slot: the sky over the kiosk, the loud cards glare white over the gold
// stars (wow), fall away; the chart turns; the three dark tip stars: a volcano (3), 167 (2), NORMAL stamped on star 1 · HARD CUT
// (mid-roll 4): p10_09's 10.01 holds the same stamp at the same spot on a light box (STAMP_Z16 below).
import * as K from '../lib/f110_kit.mjs';
import { gnum, shade, glowPath } from './p18_14.mjs';
const { W, H, P, GOLD, AMBER, CYAN, NIGHT, PAPER, INK, STEEL, clamp, lerp, span, sineIO, quartIO, expoOut, back, rise, on, live, at, shot, FN, caps, T,
  rgba, mixHex, lin, rad, halo, hash01, PULL, PORT, IRIS, SLIDE, CUT, sky, city, roof, constellation, starPos, litAt, STAR, ROOF, stampWord, measure } = K;
const H01 = hash01;

// ======================================================================= private helpers
const rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
const ROT = .07;   // the chart's slow turn in Z.12 (radians, about the star's centre)
const rotP = ([x, y], a) => { const dx = x - STAR.x, dy = y - STAR.y, c = Math.cos(a), s = Math.sin(a); return [STAR.x + dx * c - dy * s, STAR.y + dx * s + dy * c]; };
const S1R = rotP(starPos(1), ROT), S2R = rotP(starPos(2), ROT), S3R = rotP(starPos(3), ROT);
// where the NORMAL stamp sits on screen at the hard cut (mid-roll 4): 10.01 starts with the same stamp here (screen px, size, rotation)
export const STAMP_Z16 = { x: 960, y: 540 + (S1R[1] - 345) * 2.4 * 1.02, size: 24 * 2.4 * 1.02, rot: -.07 };
// the outer tips of the star (index 0, 6, 12, 18, 24) and the pentagram lines through them
const TIPS = [0, 6, 12, 18, 24].map((i) => [STAR.x + K.STARPTS[i][0] * STAR.rx, STAR.y + K.STARPTS[i][1] * STAR.ry]);
const PENTA = [[0, 2], [2, 4], [4, 1], [1, 3], [3, 0]];
function ghostPulse(ctx, x, y, k, s = 1) {   // a faint star answers: one ring opens and fades (k 0..1)
  if (k <= 0 || k >= 1) return; ctx.save(); ctx.strokeStyle = rgba('#dfe6ff', .75 * (1 - k)); ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(x, y, (9 + 24 * k) * s, 0, 7); ctx.stroke(); ctx.restore();
  halo(ctx, x, y, 34 * s, .35 * Math.sin(Math.PI * k), '#9db8ff', '#eef4ff');
}
function streak(ctx, x, y, len, w, a, ang = 0, col = '#ffffff') {   // a thin tapered light streak
  if (a <= 0 || len <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(-len, 0, len, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-len, 0); ctx.lineTo(0, -w); ctx.lineTo(len, 0); ctx.lineTo(0, w); ctx.closePath(); ctx.fill(); ctx.restore();
}
// ---------------------------------------------------------------- A: bell, construction drawing, comment card, pin
function bell(ctx, x, y, s, o = {}) {   // a small subscribe bell standing with its rim on (x, y); o.glow 0..1, o.swing (rad), o.a
  const a = clamp(o.a ?? 1); if (a <= 0) return; const g = clamp(o.glow ?? 0); if (g > 0) halo(ctx, x, y - s * .6, s * 3.4, .6 * g * a, GOLD.base, GOLD.core);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y - s * 1.25); ctx.rotate(o.swing ?? 0); ctx.translate(0, s * 1.25);
  const col = mixHex('#7d7258', GOLD.lit, .3 + .7 * g); ctx.fillStyle = lin(ctx, -s, 0, s, 0, [[0, mixHex(col, '#000', .4)], [.42, col], [1, mixHex(col, '#000', .22)]]);
  ctx.beginPath(); ctx.moveTo(-s * .95, 0); ctx.bezierCurveTo(-s * .78, -s * .2, -s * .74, -s * 1.15, 0, -s * 1.15); ctx.bezierCurveTo(s * .74, -s * 1.15, s * .78, -s * .2, s * .95, 0); ctx.closePath(); ctx.fill();
  rr(ctx, -s * 1.02, -s * .07, s * 2.04, s * .16, s * .06); ctx.fill(); ctx.beginPath(); ctx.arc(0, -s * 1.22, s * .13, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, s * .17, s * .17, 0, 7); ctx.fill();
  ctx.restore();
}
function compass(ctx, x0, y0, x1, y1, a) {   // a drawing compass: needle at (x0, y0), pencil at (x1, y1), the hinge above
  if (a <= 0) return; const d = Math.hypot(x1 - x0, y1 - y0) || 1, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, hg = Math.max(70, d * .5);
  let px = -(y1 - y0) / d, py = (x1 - x0) / d; if (py > 0) { px = -px; py = -py; } const hx = mx + px * hg, hy = my + py * hg;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(hx, hy); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = rgba(STEEL.core, .7); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 + 2, y0); ctx.lineTo(hx + 2, hy); ctx.stroke();
  ctx.fillStyle = STEEL.core; ctx.beginPath(); ctx.arc(hx, hy, 9, 0, 7); ctx.fill(); rr(ctx, hx - 4, hy - 34, 8, 26, 4); ctx.fill();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(x1, y1, 4.5, 0, 7); ctx.fill(); halo(ctx, x1, y1, 26, .5, GOLD.base, GOLD.core); ctx.restore();
}
// the star chart's lines become construction lines (A.06): the five pentagram lines run on past the tips, a compass draws the ring
// through the tips; A.07: the grid spreads over the sky, the inner ring and the tick marks follow
function blueprint(ctx, t, s) {
  const t6 = at(s, 'films like'), k = span(t, t6, t6 + 1.4), k2 = on(t, s, 'share', 2.2); if (k <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  const R = lerp(60, 560, sineIO(k)) + 1100 * k2;   // the grid spreads from the star's centre
  for (let g = -1200; g <= 1200; g += 60) { const ax = clamp((R - Math.abs(g)) / 160); if (ax <= 0) continue;
    ctx.strokeStyle = rgba(P.cream, .1 * ax); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(STAR.x + g, STAR.y - R); ctx.lineTo(STAR.x + g, STAR.y + R); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(STAR.x - R, STAR.y + g); ctx.lineTo(STAR.x + R, STAR.y + g); ctx.stroke(); }
  PENTA.forEach(([i, j], n) => { const u = sineIO(span(t, t6 + n * .14, t6 + n * .14 + .8)); if (u <= 0) return; const [x0, y0] = TIPS[i], [x1, y1] = TIPS[j], ex = (x1 - x0) * .32, ey = (y1 - y0) * .32;
    const ax = x0 - ex, ay = y0 - ey, bx = x1 + ex, by = y1 + ey; ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 1.6; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.moveTo(lerp(x0, ax, u), lerp(y0, ay, u)); ctx.lineTo(lerp(x1, bx, u), lerp(y1, by, u)); ctx.stroke(); ctx.setLineDash([]);
    if (k2 > 0) for (let q = 1; q < 10; q++) { const m = q / 10, tx = lerp(ax, bx, m), ty = lerp(ay, by, m), L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L * 7, ny = (bx - ax) / L * 7, kk = clamp(k2 * 2.4 - q * .1);
      if (kk > 0) { ctx.strokeStyle = rgba(P.cream, .55 * kk); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(tx - nx, ty - ny); ctx.lineTo(tx + nx, ty + ny); ctx.stroke(); } } });
  // the compass sweeps the ring through the five tips
  const tc = t6 + .35, sw = sineIO(span(t, tc, tc + 1.7)), a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2 * sw;
  if (sw > 0) { ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(STAR.x, STAR.y, STAR.rx, STAR.ry, 0, a0, a1); ctx.stroke();
    compass(ctx, STAR.x, STAR.y, STAR.x + Math.cos(a1) * STAR.rx, STAR.y + Math.sin(a1) * STAR.ry, clamp(sw * 6) * (1 - span(t, tc + 1.8, tc + 2.3))); }
  const ik = sineIO(span(t, at(s, 'knowledge'), at(s, 'knowledge') + 1.2)); if (ik > 0) { ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(STAR.x, STAR.y, STAR.rx * STAR.inner, STAR.ry * STAR.inner, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ik); ctx.stroke();
    ctx.fillStyle = rgba(P.cream, .8 * ik); ctx.beginPath(); ctx.arc(STAR.x, STAR.y, 4, 0, 7); ctx.fill(); }
  ctx.restore();
}
function commentCard(ctx, x, y, w, h, a = 1) {   // a pinned comment: avatar dot, three lines, no words
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba('#000010', .4); rr(ctx, x + 8, y + 12, w, h, 12); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, PAPER.lit], [1, PAPER.body]]); rr(ctx, x, y, w, h, 12); ctx.fill();
  ctx.fillStyle = AMBER.base; ctx.beginPath(); ctx.arc(x + 32, y + 34, 15, 0, 7); ctx.fill(); ctx.fillStyle = PAPER.ink; ctx.fillRect(x + 58, y + 27, w * .34, 9); ctx.fillStyle = rgba(PAPER.ink2, .7); ctx.fillRect(x + 58 + w * .38, y + 29, w * .14, 6);
  ctx.fillStyle = rgba(PAPER.ink2, .85); for (let i = 0; i < 3; i++) ctx.fillRect(x + 24, y + 66 + i * 19, (w - 48) * (i === 2 ? .5 : 1), 7);
  ctx.restore();
}
function pin(ctx, x, y, s, a = 1) {   // a gold push pin; the needle's tip at (x, y)
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.strokeStyle = STEEL.lit; ctx.lineWidth = s * .13; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * .32, y - s * .85); ctx.stroke();
  halo(ctx, x + s * .45, y - s * 1.12, s * 1.8, .5, GOLD.base, GOLD.core); ctx.fillStyle = rad(ctx, x + s * .32, y - s * 1.25, s * .7, [[0, GOLD.core], [.6, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.arc(x + s * .45, y - s * 1.12, s * .46, 0, 7); ctx.fill(); ctx.restore();
}
const CARD_A8 = [1300, 396, 250, 132];
// ---------------------------------------------------------------- Z: the kiosk, the headline cards, the front pages, the chart, the case
const DISP = [720, 420, 480, 290], HC1 = [742, 440, 212, 250], HC2 = [966, 440, 212, 250];
function hcard(ctx, R, o = {}) {   // a headline card on grey-blue paper (the headline as bars, no words); o.sag 0..1, o.dir, o.white 0..1, o.a
  const a = clamp(o.a ?? 1); if (a <= 0) return; const [x, y, w, h] = R, sg = clamp(o.sag ?? 0), wh = clamp(o.white ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + w / 2, y + h / 2 + sg * 34); ctx.rotate((o.rot ?? 0) + sg * (o.dir ?? 1) * .07); ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = rgba('#000010', .3 * (1 - wh)); ctx.fillRect(7, 9, w, h);
  ctx.beginPath(); ctx.moveTo(0, sg * 8); ctx.quadraticCurveTo(w / 2, sg * 40, w, sg * 8); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fillStyle = mixHex(mixHex('#c3cde0', '#7a86a8', sg * .55), '#ffffff', wh); ctx.fill();
  const ink = rgba(PAPER.ink, .85 * (1 - .85 * wh)), ink2 = rgba(PAPER.ink2, .7 * (1 - .85 * wh)), dy = sg * 24;
  ctx.fillStyle = ink; ctx.fillRect(14, 18 + dy, w - 28, 6); ctx.fillRect(14, 40 + dy, w - 28, 24); ctx.fillRect(14, 70 + dy * .9, (w - 28) * .66, 24);
  ctx.fillStyle = ink2; for (let i = 0; i < 8; i++) ctx.fillRect(14 + (i % 2) * (w - 28) / 2, 116 + Math.floor(i / 2) * 24 + dy * .5, (w - 28) / 2 - 10, 7);
  ctx.restore();
}
function kiosk(ctx, t, o = {}) {   // the night kiosk: awning, the lit display (the hero light), the counter with papers, racks of magazines
  ctx.fillStyle = '#080c2a'; ctx.fillRect(-W, 900, W * 3, H); ctx.fillStyle = rgba(P.cream, .12); ctx.fillRect(-W, 900, W * 3, 2);
  ctx.fillStyle = '#0c1238'; ctx.fillRect(296, 300, 12, 600); ctx.fillRect(296, 300, 78, 10); halo(ctx, 366, 322, 190, .45, AMBER.base, AMBER.lit); ctx.fillStyle = AMBER.lit; rr(ctx, 350, 310, 32, 14, 6); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, 330, 0, 960, [[0, '#1a235c'], [1, '#0c123c']]); ctx.fillRect(560, 336, 800, 624); ctx.fillStyle = rgba('#3a5cc0', .2); ctx.fillRect(560, 336, 800, 2);
  ctx.fillStyle = '#1f2966'; ctx.beginPath(); ctx.moveTo(520, 340); ctx.lineTo(1400, 340); ctx.lineTo(1376, 272); ctx.lineTo(544, 272); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 11; i++) { ctx.beginPath(); ctx.arc(560 + i * 80, 340, 40, 0, Math.PI); ctx.fill(); } ctx.fillStyle = rgba(GOLD.lit, .4); ctx.fillRect(544, 271, 832, 2);
  for (let i = 0; i < 11; i++) { ctx.fillStyle = rgba(i % 2 ? '#2a3678' : '#18205a', .9); ctx.beginPath(); ctx.moveTo(548 + i * 75.6, 274); ctx.lineTo(548 + (i + 1) * 75.6, 274); ctx.lineTo(524 + (i + 1) * 80, 340); ctx.lineTo(524 + i * 80, 340); ctx.closePath(); ctx.fill(); }
  const [dx, dy, dw, dh] = DISP, lit = o.lit ?? 1; halo(ctx, dx + dw / 2, dy + dh / 2, 560, .34 * lit, AMBER.base, AMBER.lit);
  ctx.fillStyle = '#0a0f30'; ctx.fillRect(dx - 14, dy - 14, dw + 28, dh + 28); ctx.fillStyle = lin(ctx, 0, dy, 0, dy + dh, [[0, mixHex('#2a2f5a', '#ffeccc', .85 * lit)], [1, mixHex('#1c2250', '#f2c98a', .8 * lit)]]); ctx.fillRect(dx, dy, dw, dh);
  ctx.fillStyle = '#232a62'; ctx.fillRect(600, 752, 720, 22); ctx.fillStyle = rgba(GOLD.lit, .2); ctx.fillRect(600, 752, 720, 2);
  for (let i = 0; i < 6; i++) { const x = 618 + i * 116, h = 14 + 12 * H01(1700 + i); ctx.fillStyle = mixHex(PAPER.body, '#8d95b8', .3 + .3 * H01(1710 + i)); ctx.fillRect(x, 752 - h, 98, h); ctx.fillStyle = rgba(PAPER.ink, .45); ctx.fillRect(x + 8, 752 - h + 4, 62, 3); }
  for (const sx of [586, 1238]) for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const x = sx + c * 50, y = 444 + r * 104, col = [STEEL.base, PAPER.body, '#5f6aa8', '#c9b98a'][(r * 2 + c + (sx > 900 ? 1 : 0)) % 4];
    ctx.fillStyle = mixHex(col, '#0c123c', .5); ctx.fillRect(x, y, 44, 88); ctx.fillStyle = rgba('#ffffff', .1); ctx.fillRect(x + 4, y + 8, 30, 4); ctx.fillStyle = rgba(AMBER.lit, .08 * lit); ctx.fillRect(x, y, 44, 88); }
  ctx.fillStyle = '#0e143e'; ctx.fillRect(560, 774, 800, 186); for (let i = 0; i < 4; i++) { ctx.fillStyle = rgba('#3a5cc0', .14); ctx.fillRect(580 + i * 196, 796, 180, 150); }
}
function miniKiosk(ctx, x, y, s, t) {   // the kiosk far below the sky (Z.10): a dark booth with its lit display
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#0d1442'; ctx.fillRect(-200, -300, 400, 300); ctx.fillStyle = '#1a2360'; ctx.beginPath(); ctx.moveTo(-230, -300); ctx.lineTo(230, -300); ctx.lineTo(210, -350); ctx.lineTo(-210, -350); ctx.closePath(); ctx.fill();
  halo(ctx, 0, -200, 340, .4, AMBER.base, AMBER.lit); ctx.fillStyle = '#ffe2b0'; ctx.fillRect(-120, -270, 240, 140); ctx.restore();
}
// the front page (Z.03, Z.08): grey-blue paper, masthead rules, a headline whose words rise on their spoken times, a photo box, columns
const PH = [300, 470, 480, 270];   // the photo box: a 16:9 window (the portal into the next image is this box)
function frontPage(ctx, t, s, lines, size, ly, photo) {
  ctx.fillStyle = lin(ctx, 0, -200, 0, 1280, [[0, '#d6deec'], [1, '#b4bfd6']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  for (let i = 0; i < 90; i++) { ctx.fillStyle = rgba(PAPER.ink, .025); ctx.fillRect(H01(1800 + i) * 1920, H01(1900 + i) * 1080, 2 + H01(2000 + i) * 60, 1); }
  ctx.fillStyle = PAPER.ink; ctx.fillRect(200, 112, 1520, 10); ctx.fillRect(200, 130, 1520, 3); T(ctx, '2026', 1720, 96, { size: 24, weight: 600, col: rgba(PAPER.ink, .8), align: 'right', spacing: .2 });
  ctx.fillStyle = rgba(PAPER.ink, .55); ctx.fillRect(200, 84, 260, 8);
  lines.forEach((words, li) => { const y = ly + li * size * 1.06, sp = size * .26, ws = words.map(([w]) => measure(w, size, false, 800) + w.length * size * .02), tot = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1); let xx = 960 - tot / 2;
    words.forEach(([w, ph], i) => { const k = rise(on(t, s, ph, .4)); if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(xx - 12, y - size * 1.0, ws[i] + 24, size * 1.24); ctx.clip(); T(ctx, w, xx, y + (1 - k) * size * 1.1, { size, weight: 800, col: PAPER.ink, align: 'left', spacing: .02 }); ctx.restore(); } xx += ws[i] + sp; }); });
  const ry = ly + (lines.length - 1) * size * 1.06 + size * .42; ctx.fillStyle = PAPER.ink; ctx.fillRect(200, ry, 1520, 3);
  const [px, py, pw, ph] = PH; ctx.fillStyle = '#0a0f2c'; ctx.fillRect(px - 6, py - 6, pw + 12, ph + 12); ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip(); photo(ctx, PH); ctx.restore();
  ctx.fillStyle = rgba(PAPER.ink2, .8); ctx.fillRect(px, py + ph + 22, pw * .8, 7); ctx.fillRect(px, py + ph + 40, pw * .55, 7);
  for (let c = 0; c < 2; c++) for (let i = 0; i < 13; i++) { const x = 860 + c * 440, y = py + 8 + i * 28; ctx.fillStyle = rgba(PAPER.ink2, .75); ctx.fillRect(x, y, (i % 5 === 4 ? .55 : 1) * 400, 7); }
}
// the chart (Z.04–Z.07): the machine's score as a column of cyan puzzle cells; o { f (fill 0..1), fall: [t0, f0, f1] }
function puzzle(ctx, x, y, c, k, t) {   // a famous puzzle test: a small grid becomes a second grid (input → output), cells pop in with k
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(k * 2); const pat = [[0, 1, 0, 1, 1, 1, 0, 1, 0], [1, 0, 1, 0, 1, 0, 1, 0, 1]];
  for (let g = 0; g < 2; g++) { const gx = x + (g ? 40 : -40 - 3 * c), gy = y - 1.5 * c; ctx.fillStyle = rgba('#0b1440', .8); rr(ctx, gx - 8, gy - 8, 3 * c + 16, 3 * c + 16, 8); ctx.fill();
    for (let i = 0; i < 9; i++) { const kk = expoOut(clamp(k * 3 - i * .12 - g * .9)); if (kk <= 0) continue; const cx = gx + (i % 3) * c + c / 2, cy = gy + Math.floor(i / 3) * c + c / 2, on1 = pat[g][i], cs = (c - 8) * kk;
      ctx.fillStyle = on1 ? (g && i === 4 ? GOLD.lit : mixHex(CYAN.deep, CYAN.body, .7)) : rgba(P.cream, .12); rr(ctx, cx - cs / 2, cy - cs / 2, cs, cs, 4); ctx.fill(); } }
  const ak = clamp(k * 3 - 1); ctx.strokeStyle = rgba(P.cream, .8 * ak); ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x - 22 + 40 * ak, y); ctx.moveTo(x + 18 * ak - 10 + 4, y - 10); ctx.lineTo(x + 18 * ak + 4, y); ctx.lineTo(x + 18 * ak - 10 + 4, y + 10); ctx.stroke();
  ctx.restore();
}
const BAR = { x: 840, w: 240, base: 840, h: 600, cols: 8, rows: 20 };
function scoreBar(ctx, t, f, o = {}) {
  const { x, w, base, h, cols, rows } = BAR, cw = w / cols, ch = h / rows, top = base - h * f;
  ctx.strokeStyle = rgba(P.cream, .35); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.strokeRect(x, base - h, w, h); ctx.setLineDash([]);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 2, top, w + 4, base - top + 2); ctx.clip();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const v = H01(2100 + r * 13 + c); ctx.fillStyle = v > .82 ? CYAN.core : mixHex(CYAN.deep, CYAN.body, .35 + .5 * v); ctx.fillRect(x + c * cw + 1.5, base - (r + 1) * ch + 1.5, cw - 3, ch - 3); }
  ctx.restore(); if (f > 0) halo(ctx, x + w / 2, top, 220, .3, CYAN.body, CYAN.core);
  if (o.fall) { const [t0, f1, f0] = o.fall, dt = t - t0; if (dt > 0 && dt < 2.2) for (let r = Math.floor(rows * f1); r < Math.ceil(rows * f0); r++) for (let c = 0; c < cols; c++) {   // the cells above 63 % tumble off
    const d = dt - (rows - r) * .025 - H01(2300 + r * 7 + c) * .08; if (d <= 0) continue; const side = c < cols / 2 ? -1 : 1, vx = side * (120 + 260 * H01(2400 + r + c * 3)), cx0 = x + c * cw + cw / 2, cy0 = base - (r + .5) * ch;
    const px = cx0 + vx * d, py = cy0 - 160 * d + 1500 * d * d, al = clamp(1 - d / 1.1); if (al <= 0) continue; ctx.save(); ctx.globalAlpha *= al; ctx.translate(px, py); ctx.rotate(side * d * 5); ctx.fillStyle = mixHex(CYAN.deep, CYAN.body, .6); ctx.fillRect(-cw / 2 + 1.5, -ch / 2 + 1.5, cw - 3, ch - 3); ctx.restore(); } }
}
function chipIcon(ctx, x, y, s, t) {   // the brain chip in the newspaper photo: a small square die with gold pins and a fine grid of electrodes
  halo(ctx, x, y, s * 2.6, .3, '#6f8fe0', '#cfe0ff'); ctx.fillStyle = GOLD.base; for (let i = 0; i < 7; i++) { const u = (i - 3) * s * .26; ctx.fillRect(x + u - 3, y - s * .82, 6, s * .26); ctx.fillRect(x + u - 3, y + s * .56, 6, s * .26); ctx.fillRect(x - s * .82, y + u - 3, s * .26, 6); ctx.fillRect(x + s * .56, y + u - 3, s * .26, 6); }
  ctx.fillStyle = lin(ctx, x - s * .6, y - s * .6, x + s * .6, y + s * .6, [[0, '#3a4a8c'], [1, '#141c4c']]); rr(ctx, x - s * .6, y - s * .6, s * 1.2, s * 1.2, s * .1); ctx.fill();
  ctx.fillStyle = rgba(CYAN.core, .75); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { ctx.beginPath(); ctx.arc(x + (c - 2.5) * s * .17, y + (r - 2.5) * s * .17, s * .035, 0, 7); ctx.fill(); }
}
const SLOT = [960, 585, 54];   // the empty round slot in the implant case (Z.09): the portal from the chip lands here, the iris leaves here
function implantCase(ctx, t, o = {}) {
  const [sx, sy, sr] = SLOT; ctx.fillStyle = '#141b4e'; ctx.beginPath(); ctx.moveTo(700, 470); ctx.lineTo(1220, 470); ctx.lineTo(1190, 300); ctx.lineTo(730, 300); ctx.closePath(); ctx.fill();   // the open lid
  ctx.fillStyle = lin(ctx, 0, 310, 0, 470, [[0, '#2a3474'], [1, '#3b4688']]); ctx.beginPath(); ctx.moveTo(716, 462); ctx.lineTo(1204, 462); ctx.lineTo(1178, 314); ctx.lineTo(742, 314); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#10174a'; rr(ctx, 690, 470, 540, 236, 20); ctx.fill(); ctx.fillStyle = lin(ctx, 0, 486, 0, 690, [[0, '#2c3672'], [1, '#222b62']]); rr(ctx, 708, 486, 504, 202, 14); ctx.fill();   // shell + foam
  ctx.strokeStyle = '#161e54'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(sx + sr - 4, sy + 8); ctx.bezierCurveTo(sx + 150, sy + 30, sx + 170, sy - 50, sx + 222, sy - 64); ctx.stroke();   // the cable groove
  ctx.fillStyle = rad(ctx, sx, sy - 8, sr * 1.2, [[0, '#0a0f30'], [.85, '#0d1440'], [1, '#1a2258']]); ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 7); ctx.fill();   // the empty slot
  const e = clamp(o.empty ?? 0); if (e > 0) { ctx.strokeStyle = rgba('#bcd0ff', .55 * e); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(sx, sy, sr + 6, 0, 7); ctx.stroke(); halo(ctx, sx, sy, sr * 2.4, .18 * e, '#6f8fe0', '#dfe8ff'); }
  ctx.fillStyle = rgba('#ffffff', .06); rr(ctx, 708, 486, 504, 10, 5); ctx.fill();
}
function list2026(ctx, t, s, x, y, w, h) {   // the clipboard list headed 2026 whose rows stay empty
  ctx.fillStyle = rgba('#000010', .35); ctx.fillRect(x + 10, y + 12, w, h); ctx.fillStyle = '#2a2140'; rr(ctx, x - 10, y - 10, w + 20, h + 20, 10); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, y, 0, y + h, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x, y, w, h); ctx.fillStyle = STEEL.base; rr(ctx, x + w / 2 - 46, y - 22, 92, 30, 8); ctx.fill();
  T(ctx, '2026', x + 30, y + 74, { size: 54, serif: true, col: PAPER.ink, align: 'left' }); ctx.fillStyle = PAPER.ink; ctx.fillRect(x + 30, y + 92, w - 60, 3);
  const t0 = at(s, 'this year') - .3; for (let i = 0; i < 6; i++) { const yy = y + 140 + i * 42, k = sineIO(span(t, t0 + i * .07, t0 + i * .07 + .45)); ctx.strokeStyle = rgba(PAPER.ink, .7); ctx.lineWidth = 2.5; ctx.strokeRect(x + 30, yy - 18, 22, 22);
    ctx.fillStyle = rgba(PAPER.ink2, .55); ctx.fillRect(x + 66, yy, (w - 96) * k, 3); }
}
// ---------------------------------------------------------------- Z.10–Z.16: the loud cards over the sky, the volcano
function glareCard(ctx, cx, cy, w, h, rot, g, t) {   // a loud headline card glaring white over the stars; g 0..1
  if (g > 0) { halo(ctx, cx, cy, Math.max(w, h) * (1.4 + 1.8 * g), .85 * g, '#cfdcff', '#ffffff'); halo(ctx, cx, cy, Math.max(w, h) * 3.6, .28 * g, '#9db8ff', '#eef4ff'); }
  hcard(ctx, [cx - w / 2, cy - h / 2, w, h], { rot, white: g * .9 });
  if (g > .2) { const k = (g - .2) / .8; streak(ctx, cx, cy, w * 1.7 * k, 5, .7 * k, -.12); streak(ctx, cx, cy, h * 1.3 * k, 4, .55 * k, Math.PI / 2 - .12); }
}
function volcano(ctx, x, y, s, t, u) {   // a small gold line volcano drawn in (u), a plume of three puffs rises from it
  if (u <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const k = sineIO(clamp(u * 1.4)), pts = [[x - s, y], [x - s * .22, y - s * .72], [x + s * .22, y - s * .72], [x + s, y]];
  ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = lin(ctx, 0, y - s * .72, 0, y, [[0, '#3a2a3a'], [1, '#141030']]); ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.ellipse(x, y - s * .72, s * .2, s * .07, 0, 0, 7); ctx.fill(); ctx.restore();
  const n = Math.max(2, Math.ceil(pts.length * k)); glowPath(ctx, pts.slice(0, n), GOLD.lit, s * .09, .95, { gw: 3 }); glowPath(ctx, [[x - s * 1.2, y], [x + s * 1.2, y]], GOLD.lit, s * .05, .7 * k, { glow: false });
  for (let i = 0; i < 3; i++) { const kk = clamp(u * 2 - .6 - i * .2); if (kk <= 0) continue; const py = y - s * .95 - i * s * .5 - 3 * Math.sin(t * 1.5 + i), px = x + Math.sin(t + i * 2) * s * .08 + i * s * .3, pr = s * (.22 + i * .1) * kk; ctx.fillStyle = rgba(mixHex(P.cream, '#8a8fb0', .3 + .2 * i), (.6 - .14 * i) * kk); ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.arc(px + pr * .7, py + pr * .25, pr * .7, 0, 7); ctx.fill(); }
  halo(ctx, x, y - s * .7, s * 1.6, .35 * k, GOLD.base, GOLD.core); ctx.restore();
}

// ======================================================================= the shots
export default function (Tm, R) {
  const S11 = starPos(11);
  return [
    // A.01 out of 11.07: star 11 holds the gold ring; the camera pulls back over the chart, 20 gold, the ten faint ones answer on "ten
    // to go" · A.02 tilt down: the windows light for "every family", go dark to "a handful" · A.03 back up, every window warm, you on the
    // roof · A.04 you lift your head · A.05 a small bell glows on the parapet · A.06 the lines become construction lines, a compass draws
    // the ring · A.07 the grid spreads · A.08 a gold pin fixes a comment card on the drawing
    shot({ id: 'A.01', type: 'W', push: .02,
      cam: [[['A.01', .75], 960, 580, .93, 2.0], ['A.02', 960, 700, 1.25, 2.2], ['A.03', 960, 590, 1.0, 2.4], ['A.04', 960, 640, 1.5, 1.3], ['A.05', 1080, 690, 1.45, 1.3],
        ['A.06', 960, 520, 1.1, 2.4], [['A.08', .1], 1030, 500, 1.24, 1.8]],
      bg: (ctx, t, s) => {
        const L = litAt(t, s.R); sky(ctx, t); blueprint(ctx, t, s); constellation(ctx, t, { lit: L, ghost: .42, line: 1 });
        const g0 = 1 - sineIO(span(t, s.a - .3, s.a + 1.2)); if (g0 > 0) { glowPath(ctx, Array.from({ length: 49 }, (_, i) => [S11[0] + Math.cos(i / 48 * Math.PI * 2) * lerp(16, 46, g0), S11[1] + Math.sin(i / 48 * Math.PI * 2) * lerp(16, 46, g0)]), GOLD.lit, 3, g0, { gw: 4 }); }
        const tt = at(s, 'ten'); for (let p = 10; p >= 1; p--) { const d = (10 - p) * .09; ghostPulse(ctx, ...starPos(p), span(t, tt + d, tt + d + 1.0)); }
        const warm = lerp(lerp(lerp(.42, 1, on(t, s, 'every family', .9)), .05, on(t, s, 'handful', .6)), 1, on(t, s, 'superintelligence', 2.2));
        city(ctx, t, { warm }); roof(ctx, t, { you: 1, look: lerp(.12, .95, on(t, s, 'with us', .9)), h: 152 });
        const bt = at(s, 'subscribe'), sw = t > bt ? .32 * Math.exp(-(t - bt) * 2.2) * Math.sin((t - bt) * 11) : 0; bell(ctx, 1232, ROOF.y - 5, 30, { a: on(t, s, 'Then', .5), glow: live(t, s, 'subscribe', 'A.06', .4) * (.75 + .25 * Math.sin(t * 3)), swing: sw });
        const ck = expoOut(span(t, at(s, 'waitlist') - .1, at(s, 'waitlist') + .75)); if (ck > 0) { const [x, y, w, h] = CARD_A8; commentCard(ctx, x + (1 - ck) * 760, y, w, h, 1);
          const pk = span(t, at(s, 'pinned') - .25, at(s, 'pinned') + .15), py = y + 18 - (1 - back(clamp(pk))) * 70; if (pk > 0) { pin(ctx, x + w / 2, py, 26, clamp(pk * 3)); const fl = span(t, at(s, 'pinned') + .1, at(s, 'pinned') + .6); if (fl > 0 && fl < 1) halo(ctx, x + w / 2, y + 18, 90, .6 * (1 - fl), GOLD.base, GOLD.core); } }
      },
      out: PULL(DISP, { lead: .5, dur: 1.15 }) }),
    // Z.01 out of the chart into the lit display of a night kiosk; two headline cards slide in on "two headlines" · Z.02 both sag
    shot({ id: 'Z.01', type: 'M', push: .025, cam: [[['Z.01', .65], 960, 590, 1.16, 3.4]],
      bg: (ctx, t, s) => {
        sky(ctx, t, { milky: .6 }); city(ctx, t, { warm: .42 }); kiosk(ctx, t);
        const ti = at(s, 'two headlines'), sg = on(t, s, 'Neither', 1.0), k1 = expoOut(span(t, ti - .12, ti + .75)), k2 = expoOut(span(t, ti + .06, ti + .93));
        ctx.save(); ctx.beginPath(); ctx.rect(...DISP); ctx.clip();
        if (k1 > 0) hcard(ctx, [HC1[0] - (1 - k1) * 300, HC1[1], HC1[2], HC1[3]], { sag: sg, dir: -1 }); if (k2 > 0) hcard(ctx, [HC2[0] + (1 - k2) * 300, HC2[1], HC2[2], HC2[3]], { sag: sg * .95, dir: 1 });
        ctx.restore(); halo(ctx, 960, 560, 300, .12 * (1 - sg), AMBER.base, AMBER.lit);
      },
      out: PORT([HC1[0] - 8, HC1[1] + 26, HC1[2] + 16, HC1[3] + 12], { lead: .5, dur: 1.1 }) }),
    // Z.03 card 1 as a front page: "AGI HAS ARRIVED" rises word by word with the quote; its photo is the score chart
    shot({ id: 'Z.03', type: 'M', push: .03,
      bg: (ctx, t, s) => frontPage(ctx, t, s, [[['AGI', 'Artificial'], ['HAS', 'has arrived'], ['ARRIVED', 'arrived']]], 132, 330,
        (c, [x, y, w, h]) => { c.save(); c.translate(x, y); c.scale(w / W, h / H); K.ground(c, t, { glow: [960, 520, 900, .4], stars: 0 }); scoreBar(c, t, .97); c.restore(); }),
      out: PORT(PH, { lead: .5, dur: 1.1 }) }),
    // Z.04 the near-perfect score, "MAKER'S OWN SETUP" · Z.05 under the standard rules the column falls to 63 % · Z.06 three blocks, fewer
    // than two filled · Z.07 the camera pulls back: the headline floats a long way above the 63 % column
    shot({ id: 'Z.04', type: 'E', push: .02, cam: [['Good', 960, 60, .58, 2.4]],
      bg: (ctx, t, s) => {
        K.ground(ctx, t, { glow: [960, 520, 900, .4], stars: 30 });
        const tf = at(s, 'sixty-three') - .05, fk = span(t, tf, tf + .5), f = fk <= 0 ? .97 : lerp(.97, .63, quartIO(fk)) - .012 * Math.sin(Math.PI * clamp((t - tf - .5) / .35)) * (t > tf + .5 && t < tf + .85 ? 1 : 0);
        scoreBar(ctx, t, f, { fall: [tf, .63, .97] });
        puzzle(ctx, 1330, 560, 46, span(t, at(s, 'puzzle') - .2, at(s, 'puzzle') + 1.4) * (1 - on(t, s, 'standard', .6)), t);
        const lk = on(t, s, "maker's own", .5) * (1 - .6 * on(t, s, 'standard', .6)); if (lk > 0) { ctx.save(); ctx.globalAlpha *= lk; ctx.strokeStyle = rgba(P.cream, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BAR.x + BAR.w + 6, 258); ctx.lineTo(1112, 236); ctx.stroke(); rr(ctx, 1112, 214, 316, 44, 8); ctx.stroke(); ctx.restore();
          caps(ctx, "MAKER'S OWN SETUP", 1270, 245, lk, { size: 22, col: INK.text, align: 'center', spacing: .18 }); }
        // three blocks (thirds of the column): fewer than two filled, level with the 63 % top
        const bk = on(t, s, 'Fewer', .6); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk; const bx = 520, bw = 200; for (let i = 0; i < 3; i++) { const y0 = BAR.base - (i + 1) * 200, fill = i === 0 ? on(t, s, 'two out', .5) : i === 1 ? .89 * on(t, s, 'three', .7) : 0;
          if (fill > 0) { ctx.fillStyle = mixHex(CYAN.deep, CYAN.body, .55); ctx.fillRect(bx + 3, y0 + 200 - 200 * fill + 3, bw - 6, 200 * fill - 6); } ctx.strokeStyle = rgba(P.cream, .7); ctx.lineWidth = 3; ctx.strokeRect(bx, y0, bw, 200); }
          const lv = on(t, s, 'three', .7); if (lv > .5) { ctx.strokeStyle = rgba(GOLD.lit, .8 * (lv - .5) * 2); ctx.lineWidth = 2; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.moveTo(bx + bw, BAR.base - 378); ctx.lineTo(BAR.x, BAR.base - 378); ctx.stroke(); ctx.setLineDash([]); } ctx.restore(); }
        // Z.07 the headline far above
        const hk = on(t, s, 'Good', 1.2); if (hk > 0) { const lw = on(t, s, 'long way', 1.0), y1 = BAR.base - 378, y2 = -470;
          ctx.save(); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 4; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(BAR.x + BAR.w / 2, y1 - 6); ctx.lineTo(BAR.x + BAR.w / 2, lerp(y1 - 6, y2, lw)); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          const gl = on(t, s, 'headline', .6); halo(ctx, 960, -560, 520, (.25 + .35 * gl) * hk, '#cfdcff', '#ffffff');
          ctx.save(); ctx.globalAlpha *= hk; ctx.fillStyle = mixHex('#c3cde0', '#ffffff', .3 * gl); rr(ctx, 600, -650, 720, 180, 6); ctx.fill(); ctx.fillStyle = PAPER.ink; ctx.fillRect(630, -626, 660, 6);
          T(ctx, 'AGI HAS ARRIVED', 960, -530, { size: 76, weight: 800, col: PAPER.ink, align: 'center', spacing: .02 }); ctx.restore(); }
      },
      els: [FN('sixty-three', (ctx, t, u) => { shade(ctx, 1235, 450, 220, 100, u * .8); gnum(ctx, '63%', 1240, 492, 120, u); }, { d: .6 })],
      out: SLIDE(-1) }),
    // Z.08 the second card as a front page: "BRAIN CHIP WILL LET BLIND PEOPLE SEE" rises with the quote; its photo shows the chip
    shot({ id: 'Z.08', type: 'M', push: .03,
      bg: (ctx, t, s) => frontPage(ctx, t, s, [[['BRAIN', 'brain'], ['CHIP', 'chip'], ['WILL', 'will']], [['LET', 'let'], ['BLIND', 'blind'], ['PEOPLE', 'people'], ['SEE', 'see']]], 104, 262,
        (c, [x, y, w, h]) => { c.fillStyle = lin(c, 0, y, 0, y + h, [[0, '#1a2560'], [1, '#0c1340']]); c.fillRect(x, y, w, h); chipIcon(c, x + w / 2, y + h / 2, 70, t); }),
      out: PORT([PH[0] + PH[2] / 2 - 80, PH[1] + PH[3] / 2 - 45, 160, 90], { lead: .5, dur: 1.1, radius: 10 }) }),
    // Z.09 where the chip should be, the case is empty; the 2026 list has no entry
    shot({ id: 'Z.09', type: 'M', push: .02, c0: [SLOT[0], SLOT[1], 1.18], cam: [[['Z.09', .5], 1080, 530, .98, 2.2]],
      bg: (ctx, t, s) => {
        ctx.fillStyle = lin(ctx, 0, -200, 0, 900, [[0, '#0a1236'], [1, '#18204e']]); ctx.fillRect(-W, -H, W * 3, H * 3); halo(ctx, 960, 360, 760, .22, '#6f8fe0', '#dfe8ff');
        ctx.fillStyle = rgba('#3a5cc0', .08); for (let i = 0; i < 9; i++) ctx.fillRect(-200 + i * 300, -200, 2, 1100);
        ctx.fillStyle = '#231d44'; ctx.fillRect(120, 712, 1720, 22); ctx.fillStyle = rgba(GOLD.lit, .18); ctx.fillRect(120, 712, 1720, 2); ctx.fillStyle = '#0c0a22'; ctx.fillRect(120, 734, 1720, 600);
        for (let i = 0; i < 3; i++) { const x = 300 + i * 120; ctx.fillStyle = mixHex(STEEL.shade, '#1a2458', .4 + .2 * i); ctx.fillRect(x, 712 - 150 + i * 20, 96, 150 - i * 20); ctx.fillStyle = rgba(PAPER.body, .7); ctx.fillRect(x + 12, 712 - 110 + i * 20, 72, 30); }
        implantCase(ctx, t, { empty: on(t, s, 'Nobody', .8) }); list2026(ctx, t, s, 1340, 330, 270, 370);
      },
      out: IRIS(SLOT[0], SLOT[1], SLOT[2], { lead: .45, dur: 1.05 }) }),
    // Z.10 * the sky over the kiosk: the loud cards rise and glare white, the gold stars behind them vanish · Z.11 the cards fall away,
    // the twenty are back · Z.12 the chart turns slowly · Z.13 the three dark stars of the tip pulse · Z.14 star 3: a volcano · Z.15 star
    // 2: 167 · Z.16 star 1 is stamped NORMAL · HARD CUT (mid-roll 4)
    shot({ id: 'Z.10', type: 'W', push: .02, c0: [960, 560, 1.0],
      cam: [['Z.10', 960, 600, .94, 2.0], ['strange enough', 960, 560, 1.04, 2.0], ['top three', 948, 392, 1.85, 2.0], ['buried', 902, 410, 2.2, 1.4], ['hundred', 928, 380, 2.25, 1.4], ['begins', S1R[0], 345, 2.4, 1.3]],
      bg: (ctx, t, s) => {
        const L = litAt(t, s.R), tl = at(s, 'Loud'), tfall = at(s, 'Z.11') + .1, gl = on(t, s, 'Loud', .9) * (1 - span(t, tfall, tfall + .5)), rot = ROT * on(t, s, 'strange enough', 2.2);
        sky(ctx, t);
        ctx.save(); ctx.translate(STAR.x, STAR.y); ctx.rotate(rot); ctx.translate(-STAR.x, -STAR.y);
        constellation(ctx, t, { lit: L, ghost: .42, line: 1 - .85 * gl, dim: (p) => (L(p) > 0 ? .9 * gl : 0) });
        const t13 = at(s, 'top three'); if (t > t13) for (const p of [1, 2, 3]) { const ph = ((t - t13 - (3 - p) * .18) % 1.3 + 1.3) % 1.3 / 1.3; ghostPulse(ctx, ...starPos(p), t - t13 > (3 - p) * .18 ? ph : 0, .8); }
        ctx.restore();
        city(ctx, t, { warm: .42 }); miniKiosk(ctx, 960, 902, .5, t);
        // the loud cards: out of the kiosk, glaring, then they drop
        for (const [i, x1, y1, r1, dl] of [[0, 770, 470, -.06, 0], [1, 1150, 520, .05, .12]]) { const k = expoOut(span(t, tl + dl - .1, tl + dl + .9)); if (k <= 0) continue; const df = Math.max(0, t - tfall - dl * .5);
          const x = lerp(960, x1, k) + (i ? 60 : -60) * df, y = lerp(860, y1, k) + 1500 * df * df, rotc = r1 + (i ? 1 : -1) * df * 1.6, w = lerp(60, 300, k), h = lerp(70, 340, k); if (y > 1500) continue; glareCard(ctx, x, y, w, h, rotc, gl, t); }
        // the three marks of the tip (in the turned chart's coordinates)
        volcano(ctx, S3R[0] - 44, S3R[1] + 16, 26, t, span(t, at(s, 'buried') - .1, at(s, 'volcano') + .5));
      },
      els: [FN('hundred', (ctx, t, u) => gnum(ctx, '167', S2R[0] - 16, S2R[1] + 10, 26, u, { align: 'right' }), { d: .6 }),
        FN('word', (ctx, t, u) => { stampWord(ctx, 'NORMAL', S1R[0], S1R[1], clamp(u * 2.2), { size: 24 }); if (u > .2) halo(ctx, S1R[0], S1R[1], 60, .3 * Math.exp(-(u - .2) * 3), GOLD.base, GOLD.core); }, { d: 1 })],
      out: CUT }),
  ];
}
