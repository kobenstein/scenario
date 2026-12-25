// Film 101 · c07 WAY 3 · TIME THAT HAS TO PRODUCE NOTHING (LEAD) · rows Q8-9.12 · 6:40.7-7:42.8 · docs/shots.md
// S1 'Q8' (the WAY 3 card slides away) Heschel's quote card; beside it a cathedral facade built of stacked bands of hours: BUILT OF TIME,
//    NOT STONE → 9.03 six of its bands become six weeks, one day in each row glows: NEARLY EVERY TRADITION GUARDS TIME LIKE THAT → the
//    glowing days rise and become stars → 9.04 the night sky over a town; the town's glow rises, the faint stars go out one by one: THE
//    NIGHT SKY → 9.05 a child grows from 0 to 18 on a roof; the sky counts down 250 → ABOUT 100 (AT TODAY'S PACE) → 9.06 the town sinks:
//    the first people on a dark hill around a fire under the full sky; one points up: a faint golden "?" in the stars; then the sky thins
//                                                                                   carrier: IRIS out of the fire →
// S2 '9.07' dawn on a field below mountains: people carry stones and earth up → 9.08 the sun crosses the sky in seconds, 108 white stupas
//    rise in rows; a house beside one for scale: 108 SHRINES · ONE DAY → 9.09 the officials' words on a quote card over the dusk → 9.10 a
//    footnote slip unfolds under the stupas: PLANNED "MINDFULNESS CITY" · BITCOIN MINING · FOREIGN INVESTORS   carrier: PULL into a shop window →
// S3 '9.11' the whole picture sits in a shop window with a price tag: STILLNESS CAN BE SOLD → 9.12 the window's light narrows into a gold
//    band of time (y 600, x 300-1620), two small guards at its ends: TIME THAT EARNS NOTHING · THE HARD PART → (c08 takes the band at 10.01:
//    a pixel-matched seam, both draw bandScene())
import { Path2D } from '@napi-rs/canvas';
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, CREAM, INKB, STEELC, STEELD, icon } from '../lib/f101_lead.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, wrap, lin, rad,
  person, source, rise, quoteCard101, town, hill, crestY, GOLD, CYAN, STEEL, INK, PAPER, WAYC } = K;
const TAU = Math.PI * 2;

// ======================================================================= the cathedral of time (Q8)
const CATH = { cx: 1330, by: 800 };
function cathPath() {
  const { cx, by } = CATH, p = new Path2D();
  p.moveTo(cx - 240, by); p.lineTo(cx - 240, by - 380); p.lineTo(cx - 185, by - 525); p.lineTo(cx - 130, by - 380); p.lineTo(cx - 130, by - 330); p.lineTo(cx, by - 455);
  p.lineTo(cx + 130, by - 330); p.lineTo(cx + 130, by - 380); p.lineTo(cx + 185, by - 525); p.lineTo(cx + 240, by - 380); p.lineTo(cx + 240, by); p.closePath();
  return p;
}
function cathHoles() {
  const { cx, by } = CATH, p = new Path2D();
  p.moveTo(cx + 54, by - 255); p.arc(cx, by - 255, 54, 0, TAU); p.closePath();
  p.moveTo(cx - 52, by); p.lineTo(cx - 52, by - 120); p.quadraticCurveTo(cx - 52, by - 170, cx, by - 196); p.quadraticCurveTo(cx + 52, by - 170, cx + 52, by - 120); p.lineTo(cx + 52, by); p.closePath();
  for (const sx of [-185, 185]) { p.moveTo(cx + sx - 18, by - 160); p.lineTo(cx + sx - 18, by - 280); p.quadraticCurveTo(cx + sx - 18, by - 305, cx + sx, by - 318); p.quadraticCurveTo(cx + sx + 18, by - 305, cx + sx + 18, by - 280); p.lineTo(cx + sx + 18, by - 160); p.closePath(); }
  return p;
}
const CP = cathPath(), CH = cathHoles(), CPH = (() => { const p = new Path2D(); p.addPath(CP); p.addPath(CH); return p; })();
const NB = 22, BAR = (j) => [CATH.cx - 250, CATH.by - 24 - j * 24, 500, 18];        // the bands of hours, bottom up
const ROWS = [3, 6, 9, 12, 15, 18];                                                 // the six bands that become weeks
const WK = { x0: 554, cw: 104, gap: 14, y0: 250, dy: 80, h: 52 };
const WROW = (r) => [WK.x0, WK.y0 + r * WK.dy, 7 * WK.cw + 6 * WK.gap, WK.h];
const WTINT = ['#e6d6b0', '#9bb6a0', '#a88fc0', '#8fa9cf', '#c9a45a', '#7fb0a8'];
const WDAY = [6, 5, 0, 3, 1, 4];                                                    // the day that glows in each row
const STAR6 = [[330, 190], [600, 120], [880, 230], [1150, 140], [1390, 250], [1600, 360]];
// cathedral(ctx, t, o): o { outline 0..1 (the dashed facade drawn in), build (t0 of the bands), dt, a, keep (bands that stay for the weeks: 1 = all) }
function cathedral(ctx, t, o) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const ol = clamp(o.outline ?? 1); if (ol > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .45); ctx.lineWidth = 2.5; ctx.setLineDash([10, 9]); ctx.globalAlpha *= clamp(ol * 2); ctx.beginPath(); ctx.rect(0, CATH.by - 560 + 560 * (1 - ol), W, 560 * ol + 10); ctx.clip(); ctx.stroke(CP); ctx.stroke(CH); ctx.restore(); }
  ctx.save(); ctx.clip(CPH, 'evenodd');
  for (let j = 0; j < NB; j++) { const u = span(t, o.build + j * o.dt, o.build + j * o.dt + .4); if (u <= 0) continue; const [x, y, w, h] = BAR(j), e = expoOut(u), dx = (j % 2 ? 1 : -1) * 320 * (1 - e);
    const keep = ROWS.includes(j) ? 1 - (o.rowsGone ?? 0) : (o.others ?? 1); if (keep <= 0) continue;
    ctx.save(); ctx.globalAlpha *= clamp(u * 3) * keep; ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, mixHex('#f2b632', '#fbe7b0', j / NB)], [.5, mixHex('#ffe59a', '#fff7e0', j / NB)], [1, mixHex('#d8962e', '#e8d09a', j / NB)]]); ctx.fillRect(x + dx, y, w, h);
    ctx.fillStyle = rgba('#6a4a1a', .35); for (let k = 1; k < 11; k++) ctx.fillRect(x + dx + k * 46 + (j % 3) * 12, y, 2, h); ctx.restore(); }
  ctx.restore();
  // the rose window glows faintly (light through time)
  const rw = span(t, o.build + 10 * o.dt, o.build + 12 * o.dt + .4); if (rw > 0) halo(ctx, CATH.cx, CATH.by - 255, 120, .35 * rw, GOLD.base, GOLD.core);
  ctx.restore();
}

// ======================================================================= the sky that counts its stars (9.04-9.06)
const SKY = (() => { const r = prng(907), out = []; for (let i = 0; i < 950; i++) { const x = r() * W, y = Math.pow(r(), .85) * 760, b = Math.pow(r(), 2.2); out.push([x, y, b, r() * 6]); } return out.sort((p, q) => q[2] - p[2]); })();
// starSky(ctx, t, n, o): the brightest n stars (fractional: the last one fades), o { gold [the six risen days: 0..1 how gold], milky 0..1, qmark 0..1 }
function starSky(ctx, t, n, o = {}) {
  const N = Math.min(SKY.length, n); for (let i = 0; i < Math.ceil(N); i++) { const [x, y, b, ph] = SKY[i], k = i < Math.floor(N) ? 1 : N - Math.floor(N), tw = .82 + .18 * Math.sin(t * (1.1 + ph * .3) + ph * 3);
    const r = .7 + 1.9 * b; ctx.fillStyle = rgba('#eef2ff', (.3 + .7 * b) * k * tw); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); if (b > .55) halo(ctx, x, y, r * 7, .22 * k * b, '#cfe0ff', '#ffffff'); }
  const mw = clamp(o.milky ?? 0); if (mw > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(W * .6, 330); ctx.rotate(-.45); ctx.scale(1, .17);
    ctx.fillStyle = rad(ctx, 0, 0, 1250, [[0, rgba('#cfd8ff', .2 * mw)], [.45, rgba('#8fa2e8', .08 * mw)], [1, rgba('#5a6fc8', 0)]]); ctx.beginPath(); ctx.arc(0, 0, 1250, 0, TAU); ctx.fill(); ctx.restore(); }
}
// the six risen days as stars (gold → white)
function sixStars(ctx, t, a, gold) { if (a <= 0) return; STAR6.forEach(([x, y], i) => { const col = mixHex('#eef2ff', GOLD.lit, gold); halo(ctx, x, y, 34, .45 * a, col, '#ffffff'); ctx.fillStyle = rgba(col, a); ctx.beginPath(); ctx.arc(x, y, 3.4 + .4 * Math.sin(t * 2 + i), 0, TAU); ctx.fill(); }); }
// a faint golden "?" drawn in stars (9.06)
const QSTARS = [[1150, 210], [1186, 176], [1232, 168], [1272, 190], [1282, 232], [1256, 268], [1222, 296], [1214, 338], [1214, 430]];
function starQuestion(ctx, t, u) {
  if (u <= 0) return; ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .35 * clamp(u * 1.5)); ctx.lineWidth = 1.6; ctx.setLineDash([3, 6]); ctx.beginPath();
  QSTARS.slice(0, 8).forEach(([x, y], i) => { const k = clamp(u * 9 - i); if (k <= 0) return; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
  QSTARS.forEach(([x, y], i) => { const k = clamp(u * 9 - i); if (k <= 0) return; halo(ctx, x, y, 26, .5 * k, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, k); ctx.beginPath(); ctx.arc(x, y, i === 8 ? 5 : 3.4, 0, TAU); ctx.fill(); });
}
// the town of today with its glow (light pollution) rising over it
function glowTown(ctx, t, o) {
  const a = o.a ?? 1; if (a <= 0) return; const dy = o.dy ?? 0, gl = clamp(o.glow ?? 0);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, dy);
  if (gl > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 420, 0, 900, [[0, rgba('#ffb870', 0)], [.6, rgba('#ffc890', .12 * gl)], [1, rgba('#ffd9a8', .3 * gl)]]); ctx.fillRect(-W, 420, W * 3, 480); ctx.restore(); }
  town(ctx, t, { y: 880, lit: o.lit ?? 1, seed: 17, river: false, scale: .9 });
  ctx.restore();
}
// the first people around a fire on the hill (9.06)
const FIRE = [410, 0];
function fire(ctx, t, x, y, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; halo(ctx, x, y - 20, 240, .55, '#ffb060', '#fff0c8');
  for (let i = 0; i < 3; i++) { const f = Math.sin(t * (7 + i * 2.3) + i) * 4, hh = [46, 34, 24][i], w = [20, 14, 9][i]; ctx.fillStyle = ['#f2a040', '#ffcf70', '#fff2c4'][i]; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x - w * 1.1, y - hh * .5, x + f, y - hh); ctx.quadraticCurveTo(x + w * 1.1, y - hh * .5, x + w, y); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = '#4a3020'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 24, y + 4); ctx.lineTo(x + 20, y - 4); ctx.moveTo(x - 20, y - 4); ctx.lineTo(x + 24, y + 4); ctx.stroke(); ctx.restore();
}

// ======================================================================= the field of 108 stupas (9.07-9.10)
const ROWY = [548, 584, 626, 676, 736, 806], ROWS6 = [.3, .38, .48, .6, .76, .98];
const STUPAS = (() => { const r = prng(908), out = []; for (let row = 0; row < 6; row++) for (let i = 0; i < 18; i++) { const sc = ROWS6[row], sp = 96 * sc + 18 * (1 - sc); out.push({ row, i, x: 960 + (i - 8.5) * sp + (row % 2 ? sp * .25 : 0), y: ROWY[row], sc, k: r() }); } out.forEach((s, n) => { s.rank = n; }); const ord = [...out].sort((a, b) => a.k - b.k); ord.forEach((s, n) => { s.order = n; }); return out; })();
export function stupa(ctx, x, y, h, u, light) {
  if (u <= 0) return; const e = expoOut(u), s = h / 150, lit = '#f4f1e8', sh = mixHex('#c9cfe0', '#8a93b8', .2), side = light >= 0 ? 1 : -1;
  ctx.save(); ctx.beginPath(); ctx.rect(x - 200 * s, y - 200 * s, 400 * s, 200 * s + 1); ctx.clip(); ctx.translate(x, y + (1 - e) * h); ctx.scale(s, s);
  const blk = (bx, by, bw, bh) => { ctx.fillStyle = lit; ctx.fillRect(bx, by, bw, bh); ctx.fillStyle = rgba(sh, .9); ctx.fillRect(side > 0 ? bx : bx + bw * .55, by, bw * .45, bh); };
  blk(-46, -16, 92, 16); blk(-38, -30, 76, 14); blk(-31, -42, 62, 12);                        // the stepped plinth
  ctx.fillStyle = lit; ctx.beginPath(); ctx.moveTo(-30, -42); ctx.bezierCurveTo(-32, -78, -16, -92, 0, -92); ctx.bezierCurveTo(16, -92, 32, -78, 30, -42); ctx.closePath(); ctx.fill();   // the dome
  ctx.fillStyle = rgba(sh, .9); ctx.beginPath(); ctx.moveTo(side * 30, -42); ctx.bezierCurveTo(side * 32, -78, side * 16, -92, 0, -92); ctx.lineTo(0, -42); ctx.closePath(); ctx.fill();
  blk(-11, -104, 22, 12);                                                                        // the harmika
  ctx.fillStyle = mixHex('#e8c070', lit, .3); ctx.beginPath(); ctx.moveTo(-9, -104); ctx.lineTo(0, -142); ctx.lineTo(9, -104); ctx.closePath(); ctx.fill();   // the spire (gilded)
  ctx.strokeStyle = rgba('#a07a3a', .6); ctx.lineWidth = 1.5; for (let k = 1; k < 6; k++) { const yy = -104 - k * 6.5, ww = 9 * (1 - k / 6.2); ctx.beginPath(); ctx.moveTo(-ww, yy); ctx.lineTo(ww, yy); ctx.stroke(); }
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, -146, 3.4, 0, TAU); ctx.fill();
  ctx.restore();
}
// the sky of one day in seconds: day 0 (dawn) → .5 (noon) → 1 (dusk)
function daySky(ctx, d, hor) {
  const top = d < .5 ? mixHex('#22356e', '#4a70b8', d * 2) : mixHex('#4a70b8', '#2a2e6e', (d - .5) * 2), bot = d < .5 ? mixHex('#f0c27a', '#c4d6ef', d * 2) : mixHex('#c4d6ef', '#f2b062', (d - .5) * 2);
  ctx.fillStyle = lin(ctx, 0, 0, 0, hor, [[0, top], [.65, mixHex(top, bot, .5)], [1, bot]]); ctx.fillRect(-W, -H, W * 3, hor + H + 10);
}
function ridges(ctx, d, hor) {
  const r = prng(77), cols = [['#3a4f8e', '#6f86c4', '#4a4a8a'], ['#2c3f7a', '#566fb0', '#383a78'], ['#22336a', '#45599c', '#2c2e66']];
  [[hor - 150, 260], [hor - 90, 190], [hor - 40, 120]].forEach(([y, amp], li) => { const c = cols[li], col = d < .5 ? mixHex(c[0], c[1], d * 2) : mixHex(c[1], c[2], (d - .5) * 2);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-60, hor + 20); for (let i = 0; i <= 24; i++) { const x = -60 + i * (W + 120) / 24, yy = y - amp * (.25 + .75 * Math.abs(Math.sin(i * .7 + li * 1.9 + r() * .4))) * (.6 + .4 * Math.sin(i * .31 + li)); ctx.lineTo(x, yy); } ctx.lineTo(W + 60, hor + 20); ctx.closePath(); ctx.fill(); });
}
const CARRY = (() => { const r = prng(909), out = []; for (let i = 0; i < 44; i++) { const row = 2 + Math.floor(r() * 4); out.push({ row, x0: lerp(-80, 700, r()), x1: lerp(400, 1600, r()), ph: r() * 6, d: r(), load: r() < .7 }); } return out; })();
function slip(ctx, t, u, items) {
  if (u <= 0) return; const e = expoOut(u), x = 300, y = 690, w = 1320, h = 150 * e;
  ctx.save(); ctx.fillStyle = rgba(P.night0, .45); ctx.fillRect(x + 8, y + 12, w, h); ctx.fillStyle = lin(ctx, 0, y, 0, y + 150, [[0, PAPER.lit], [1, PAPER.body]]); ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  T(ctx, '* THE HONEST FOOTNOTE', x + 34, y + 38, { size: 17, weight: 700, col: PAPER.ink2, spacing: .16 }); ctx.fillStyle = rgba(PAPER.ink, .3); ctx.fillRect(x + 34, y + 50, w - 68, 2);
  const ws = items.map(([, txt]) => 52 + capsW(txt, 22, .12)), tot = ws.reduce((p, q) => p + q, 0) + 80 * (items.length - 1); let ax = x + (w - tot) / 2 + 20;
  items.forEach(([kind, txt, k], i) => { const ix = ax; ax += ws[i] + 80; if (k <= 0) return; const iy = y + 104; ctx.save(); ctx.globalAlpha *= clamp(k * 2); ctx.translate(0, (1 - expoOut(k)) * 16);
    if (kind === 'city') { ctx.fillStyle = INKB; for (const [bx, bw, bh] of [[-22, 12, 22], [-8, 14, 34], [8, 12, 26], [22, 10, 16]]) ctx.fillRect(ix + bx, iy + 14 - bh, bw, bh); }
    else if (kind === 'coin') { ctx.fillStyle = '#c9a45a'; for (let c = 0; c < 3; c++) { ctx.beginPath(); ctx.ellipse(ix, iy + 10 - c * 9, 20, 7, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 1.5; ctx.stroke(); }
      ctx.strokeStyle = INKB; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ix + 24, iy - 22); ctx.lineTo(ix + 40, iy + 8); ctx.moveTo(ix + 30, iy - 24); ctx.lineTo(ix + 46, iy - 14); ctx.stroke(); }
    else icon(ctx, 'briefcase', ix, iy, 40, {});
    T(ctx, txt, ix + 52, iy + 10, { size: 22, weight: 700, col: INKB, spacing: .12 }); ctx.restore(); });
  ctx.restore();
}

// ======================================================================= the shop window (9.11) and the band of time (9.12)
const WIN = [640, 230, 640, 360];   // 16:9: the pull maps the whole field into it without bars
export const BAND = [300, 578, 1320, 44];
// bandScene(ctx, t, o): the gold band of time with two small guards at its ends (also drawn by c08 at the seam). o { u 0..1 (the band), g 0..1 (guards), a }
export function bandScene(ctx, t, o = {}) {
  const u = clamp(o.u ?? 1), g = clamp(o.g ?? 1), a = o.a ?? 1; if (a <= 0) return; const [x, y, w, h] = BAND;
  ctx.save(); ctx.globalAlpha *= a;
  if (u > 0) { halo(ctx, 960, y + h / 2, 760, .22 * u * (o.halo ?? 1), GOLD.base, GOLD.core);
    ctx.fillStyle = lin(ctx, x, 0, x + w, 0, [[0, '#d8962e'], [.5, '#ffe59a'], [1, '#d8962e']]); ctx.beginPath(); ctx.roundRect(x, y, w * u, h, h / 2); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w * u, h, h / 2); ctx.clip(); ctx.globalCompositeOperation = 'lighter'; const p = (t * .12) % 1, sx = x + w * p; ctx.fillStyle = rad(ctx, sx, y + h / 2, 160, [[0, rgba('#ffffff', .35)], [1, rgba('#ffffff', 0)]]); ctx.fillRect(sx - 160, y - 20, 320, h + 40); ctx.restore(); }
  if (g > 0) for (const [gx, dir] of [[x - 46, 1], [x + w + 46, -1]]) person(ctx, gx, y + h + 96, 150, { a: clamp(g * 2), dir, look: .05, light: -dir, back: .45, rim: GOLD.lit, long: true });
  ctx.restore();
}

export default async function c07(Tm, R) {
  const MR = (ph, a) => Tm.G(ph, 0, a - 1.5);
  // ================================================================ S1 the cathedral of time → the weeks → the stars → the town → the child → the first people
  const FY = crestY(FIRE[0]) - 4;
  const S1 = { id: 'Q8', out: { k: 'iris', lead: .55, dur: 1.05, c: [FIRE[0], FY - 18, 26], rim: GOLD.lit },
    draw(ctx, t, s) {
      const a = s.a, tSa = s.w('the sabbaths'), tCa = s.w('cathedrals'), tBu = s.w('built of time'), q8 = s.T.quote('Q8'), t3 = s.r('9.03'), t4 = s.r('9.04'), tFa = s.w('fading'), tNi = s.w('night sky'),
        t5 = s.r('9.05'), tPa = s.w('today\'s pace'), tBo = s.w('born under'), tAb = s.w('about a hundred'), tEi = s.w('eighteen'), t6 = s.r('9.06'), tLo = s.w('losing'), tAs = s.w('asked why'), tHe = s.we('we are here'), t7 = s.r('9.07');
      K.ground(ctx, t, { glow: [960, 420, 1000, .26], stars: 0, col: '#4a5aa0' });
      // ---- Q8: the quote (left), the cathedral of time (right)
      const qa = fadeOut(t, t3 - .6, .4);
      if (qa > 0) { quoteCard101(ctx, t, Tm, 'Q8', { u: span(t, a - .2, a + .8), a: qa, compact: true, x: 170, w: 720, y: 500, span: [tSa - .05, q8.end] });
        caps(ctx, 'BUILT OF TIME, NOT STONE', 960, 846, span(t, tBu - .2, tBu + .3) * fadeOut(t, t3 - .5, .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .26 }); }
      const morph = sineIO(span(t, t3 - .5, t3 + .6)), split = sineIO(span(t, t3 + .35, t3 + 1.0));
      if (morph < 1) cathedral(ctx, t, { outline: span(t, a + .1, a + 1.6) * (1 - span(t, t3 - .6, t3 - .1)), build: tCa - .2, dt: .11, a: 1, others: 1 - span(t, t3 - .6, t3), rowsGone: morph > 0 ? 1 : 0 });
      // ---- 9.03 six bands fly to six rows and split into seven days; one day per row glows; the glowing days rise as stars
      const rise6 = span(t, t4 - 1.0, t4 + .2), weeksA = 1 - span(t, t4 - .7, t4 - .1);
      if (morph > 0 && weeksA > 0) { ROWS.forEach((j, r) => { const b = BAR(j), wr = WROW(r), rx = lerp(b[0], wr[0], morph), ry = lerp(b[1], wr[1], morph), rw = lerp(b[2], wr[2], morph), rh = lerp(b[3], wr[3], morph), gap = WK.gap * split, cw = (rw - 6 * gap) / 7;
        for (let d = 0; d < 7; d++) { const cx = rx + d * (cw + gap), glow = d === WDAY[r] ? span(t, t3 + 1.0 + r * .12, t3 + 1.5 + r * .12) : 0, col = mixHex(mixHex('#f2b632', '#fbe7b0', j / NB), WTINT[r], split * .8);
          ctx.save(); ctx.globalAlpha *= weeksA * (d === WDAY[r] ? 1 : 1 - .0 * rise6); ctx.fillStyle = glow > 0 ? mixHex(col, GOLD.lit, glow) : mixHex(col, '#1d2a66', .35 * split); ctx.beginPath(); ctx.roundRect(cx, ry, cw, rh, 8 * split); ctx.fill();
          if (glow > 0) halo(ctx, cx + cw / 2, ry + rh / 2, 90, .5 * glow, GOLD.base, GOLD.core); ctx.restore(); } });
        caps(ctx, 'NEARLY EVERY TRADITION GUARDS TIME LIKE THAT', 960, 846, span(t, t3 - .1, t3 + .4) * fadeOut(t, t4 - .5, .3), { size: 28, col: P.cream, align: 'center', spacing: .22 }); }
      // the glowing days lift off to the sky
      if (rise6 > 0 && t < t4 + .3) STAR6.forEach(([sx, sy], r) => { const wr = WROW(r), gap = WK.gap, cw = (wr[2] - 6 * gap) / 7, x0 = wr[0] + WDAY[r] * (cw + gap) + cw / 2, y0 = wr[1] + wr[3] / 2, e = sineIO(clamp(rise6 * 1.2 - r * .04));
        const x = lerp(x0, sx, e), y = lerp(y0, sy, e) - Math.sin(Math.PI * e) * 60, s = lerp(1, .08, e); ctx.save(); halo(ctx, x, y, lerp(90, 34, e), .5, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(x - cw * s / 2, y - wr[3] * s / 2, cw * s, wr[3] * s, 8); ctx.fill(); ctx.restore(); });
      // ---- 9.04-9.06 the sky: n stars (the faintest go first)
      const skyA = span(t, t4 - .3, t4 + .8);
      if (skyA > 0) {
        const fill = span(t, t4 + .1, t4 + 1.3), fade1 = sineIO(span(t, tFa - .1, tNi + .6)), cnt = sineIO(span(t, tBo, tEi + .3)), full = sineIO(span(t, tLo + .4, tLo + 1.8)), thin = sineIO(span(t, tHe + .2, t7 - .2));
        let n = lerp(6, 620, fill); n = lerp(n, 250, fade1); n = lerp(n, 100, cnt); n = lerp(n, 950, full); n = lerp(n, 170, thin);
        ctx.save(); ctx.globalAlpha *= skyA; starSky(ctx, t, n, { milky: full * (1 - thin * .8) }); ctx.restore();
        sixStars(ctx, t, span(t, t4 + .1, t4 + .3) * (1 - span(t, t4 + .8, t4 + 1.5)), 1 - span(t, t4 + .3, t4 + 1.4));
        // the town of today rises, its glow grows (light pollution); it sinks for the first people
        const tu = sineIO(span(t, t4 - .1, t4 + 1.2)), sink = sineIO(span(t, t6 - .1, t6 + 1.1)), glow = .25 + .75 * span(t, tFa - .3, tNi + .8);
        glowTown(ctx, t, { a: 1 - span(t, t6 + .4, t6 + 1.1), dy: (1 - tu) * 420 + sink * 460, glow: glow * (1 - sink) });
        caps(ctx, 'THE NIGHT SKY', 960, 160, span(t, tNi - .3, tNi + .3) * fadeOut(t, t5 - .2, .3), { size: 30, col: P.cream, align: 'center', spacing: .3 });
        // B3: from 9.05 on the source sits under the counter it belongs to and goes with it: at y 838 the roof edge and the child's legs ran
        //   over it ("JAN. 20[legs]"), and in 9.06 the rising hill covered it (it touched the heads of the first people on the way)
        const chS = span(t, t5 - .3, t5 + .5) * (1 - span(t, t6 - .1, t6 + .5)), kyU = span(t, t4 + .3, t4 + .9);
        source(ctx, 'KYBA ET AL., SCIENCE, JAN. 2023 · DATA 2011–2022', kyU * (1 - span(t, t5 - .3, t5 + .5)));
        caps(ctx, 'KYBA ET AL., SCIENCE, JAN. 2023 · DATA 2011–2022', 1300, 515, kyU * chS, { size: 16, col: K.INK.faint, align: 'center', spacing: .14 });
        // 9.05 the child on a roof grows from 0 to 18; the counter
        const ch = span(t, t5 - .3, t5 + .5) * (1 - span(t, t6 - .1, t6 + .5));
        if (ch > 0) { const age = 18 * cnt, hh = lerp(58, 176, sineIO(age / 18)), dy = sink * 460;
          ctx.save(); ctx.globalAlpha *= ch; ctx.translate(0, dy); ctx.fillStyle = '#080e2c'; ctx.beginPath(); ctx.moveTo(-40, 842); ctx.lineTo(760, 842); ctx.lineTo(800, 1100); ctx.lineTo(-40, 1100); ctx.closePath(); ctx.fill(); ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(-40, 840, 800, 3);
          person(ctx, 430, 842, hh, { dir: 1, look: .9, light: -1, back: .55, rim: '#cfe0ff', long: false });
          caps(ctx, `AGE ${Math.round(age)}`, 430, 842 - hh - 34, 1, { size: 22, col: P.cream, align: 'center', spacing: .2 }); ctx.restore();
          const shown = Math.round(lerp(250, 100, cnt)), ab = span(t, tAb - .2, tAb + .3);
          ctx.save(); ctx.globalAlpha *= ch; T(ctx, String(shown), 1300, 380, { size: 150, serif: true, col: P.cream, align: 'center' });
          caps(ctx, 'VISIBLE STARS', 1300, 430, 1, { size: 24, col: INK.sub, align: 'center', spacing: .26 });
          caps(ctx, cnt < .5 ? 'AT BIRTH' : 'AT 18', 1300, 470, span(t, tBo - .2, tBo + .2), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
          caps(ctx, 'ABOUT', 1300, 222, ab, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 }); ctx.restore();
          caps(ctx, 'AT TODAY\'S PACE', 960, 846, span(t, tPa - .3, tPa + .2) * fadeOut(t, t6 - .3, .3), { size: 28, col: GOLD.lit, align: 'center', spacing: .26 }); }
        // 9.06 the dark hill rises with the first people around a fire; one points up; the "?" in the stars
        const hu = sineIO(span(t, t6 + .1, t6 + 1.3));
        if (hu > 0) { ctx.save(); ctx.translate(0, (1 - hu) * 420); hill(ctx, t, { rim: .5 });
          const fy = FY; fire(ctx, t, FIRE[0], fy, span(t, t6 + .6, t6 + 1.2));
          const pt = span(t, tAs - .4, tAs + .3);
          for (const [dx, dir, pose, h] of [[-120, 1, 'sit', 120], [118, -1, 'sit', 116], [-64, 1, 'stand', 170], [70, -1, 'stand', 160], [180, -1, 'sit', 110]]) { const x = FIRE[0] + dx, y = crestY(x) + 2;
            person(ctx, x, y, h, { pose: pose === 'sit' ? 'sit' : undefined, dir, look: pose === 'stand' && dx < 0 ? .3 + .6 * pt : .1, light: -dir, back: .8, rim: '#ffb060', long: true, armR: pose === 'stand' && dx < 0 && pt > 0 ? [lerp(.3, 2.55, expoOut(pt)), lerp(.4, 2.7, expoOut(pt))] : undefined }); }
          ctx.restore();
          starQuestion(ctx, t, span(t, tAs - .1, tAs + 1.0) * (1 - .6 * span(t, tHe + .3, t7 - .3))); }
      }
    } };

  // ================================================================ S2 dawn: people build → 108 stupas in a day → the officials' words → the footnote
  const S2 = { id: '9.07', out: { k: 'pull', lead: .5, dur: 1.05, ease: sineIO, win: WIN, radius: 6 },
    draw(ctx, t, s) { drawField(ctx, t, s); } };
  function drawField(ctx, t, s) {
    const a = s.a, t8 = s.r('9.08'), tRa = s.w('raised'), tSi = s.w('single day'), tTa = s.w('taller than'), t9 = s.r('9.09'), tPh = s.w('a physical'), t10 = s.r('9.10'), tMi = s.w('mindfulness'), tBi = s.w('bitcoin'), tFo = s.w('foreign'), t11 = s.r('9.11');
    const hor = 470, sunU = span(t, t8 + .9, tTa + .4), d = lerp(.06, 1, sunU), fs = sineIO(span(t, t10 - .3, t10 + .7));
    ctx.save(); ctx.translate(0, -150 * fs);   // 9.10 the camera tilts down: room for the footnote under the stupas
    daySky(ctx, d, hor);
    // the sun crosses the sky in seconds
    const sa = Math.PI * (1 - sunU), sx = 960 + 820 * Math.cos(sa), sy = hor + 30 - 380 * Math.sin(sa); halo(ctx, sx, sy, 220, .55, '#ffd98a', '#fff6d8'); ctx.fillStyle = '#fff3c8'; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, TAU); ctx.fill();
    halo(ctx, 150, hor - 20, 700, .5 * (1 - sunU) + .15, '#ffb870', '#fff0c8');
    ridges(ctx, d, hor);
    // the field
    ctx.fillStyle = lin(ctx, 0, hor, 0, H, [[0, mixHex('#2a3f6e', '#4a5f8e', d < .5 ? d * 2 : 2 - d * 2)], [1, '#121c44']]); ctx.fillRect(-W, hor, W * 3, H);
    ctx.strokeStyle = rgba('#a9c0ff', .07); ctx.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const y = hor + 20 + i * i * 9; ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(W + 50, y); ctx.stroke(); }
    // the stupas rise in rows (far to near), the volunteers among them
    const built = (st) => span(t, tRa - .1 + (st.order / 108) * (tSi - tRa + .4), tRa + .4 + (st.order / 108) * (tSi - tRa + .4));
    let count = 0; for (const st of STUPAS) if (built(st) >= .6) count++;
    const lightSide = Math.cos(sa) > 0 ? 1 : -1;
    for (let row = 0; row < 6; row++) {
      for (const st of STUPAS) if (st.row === row) { const pm = span(t, a + .3 + st.k * 1.6, a + .8 + st.k * 1.6) * (1 - span(built(st), 0, .3)); if (pm > 0) { ctx.fillStyle = rgba('#e8ecff', .35 * pm); ctx.beginPath(); ctx.ellipse(st.x, st.y - 2, 40 * st.sc, 7 * st.sc, 0, 0, TAU); ctx.fill(); }
        stupa(ctx, st.x, st.y, 150 * st.sc, built(st), lightSide); }
      // the volunteers of this row: they carry stones up (9.07), then walk among the stupas
      for (const c of CARRY) if (c.row === row) { const sc = ROWS6[row], p = ((t - a) * .05 + c.d) % 1, x = lerp(c.x0, c.x1, p), y = ROWY[row] + 10, h = 74 * sc, ph = t * 6 + c.ph;
        const vu = span(t, a - .6 + c.d * .8, a + .2 + c.d * .8); if (vu <= 0) continue;
        person(ctx, x, y, h, { a: clamp(vu * 2), walk: ph, dir: 1, light: lightSide, back: .5, rim: '#ffd98a' });
        if (c.load) { ctx.fillStyle = rgba(mixHex('#8a93b8', '#f4f1e8', .45), clamp(vu * 2)); ctx.beginPath(); ctx.ellipse(x + 3 * sc, y - h * .62, 11 * sc, 8 * sc, 0, 0, TAU); ctx.fill(); } }
    }
    // the house for scale beside a stupa in the front row (about 15 m against about 7 m)
    const hs = span(t, tTa - .2, tTa + .4); if (hs > 0) { const st = STUPAS.find((q) => q.row === 5 && q.i === 3), hx = st.x + 66, hy = st.y, hh = 66;
      ctx.save(); ctx.globalAlpha *= clamp(hs * 2); ctx.fillStyle = '#2a3566'; ctx.fillRect(hx - 30, hy - hh * .62, 60, hh * .62); ctx.beginPath(); ctx.moveTo(hx - 36, hy - hh * .6); ctx.lineTo(hx, hy - hh); ctx.lineTo(hx + 36, hy - hh * .6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(hx - 18, hy - 30, 10, 12); ctx.fillRect(hx + 6, hy - 30, 10, 12); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2; ctx.strokeRect(hx - 30, hy - hh * .62, 60, hh * .62);
      const mx = st.x - 66; ctx.beginPath(); ctx.moveTo(mx, hy); ctx.lineTo(mx, hy - 150 * st.sc); ctx.moveTo(mx - 8, hy); ctx.lineTo(mx + 8, hy); ctx.moveTo(mx - 8, hy - 150 * st.sc); ctx.lineTo(mx + 8, hy - 150 * st.sc); ctx.stroke();
      const lw = capsW('ABOUT 15 M', 16, .16); ctx.fillStyle = rgba('#121c44', .85); ctx.beginPath(); ctx.roundRect(mx - 22 - lw, hy - 75 * st.sc - 20, lw + 14, 28, 6); ctx.fill(); caps(ctx, 'ABOUT 15 M', mx - 14, hy - 75 * st.sc, 1, { size: 16, col: P.cream, align: 'right', spacing: .16 }); ctx.restore(); }
    ctx.restore();
    // the counter
    const cu = span(t, tRa - .3, tRa + .2) * fadeOut(t, t9 - .4, .4);
    if (cu > 0) { ctx.save(); ctx.globalAlpha *= cu; T(ctx, String(count), 250, 300, { size: 130, serif: true, col: P.cream, align: 'center' }); caps(ctx, count === 108 ? 'SHRINES · ONE DAY' : 'SHRINES', 250, 344, 1, { size: 22, col: GOLD.lit, align: 'center', spacing: .26 }); ctx.restore(); }
    source(ctx, 'GELEPHU, BHUTAN · NOV. 1, 2026 · 108 STUPAS, ABOUT 15 METRES EACH, BUILT IN A SINGLE DAY · AFP AND AP VIA AL JAZEERA', span(t, a + .2, a + .8) * fadeOut(t, s.r('9.09') + 4.8, .4));
    // 9.09 the officials' words (a quote card over the dimmed dusk)
    const qc = span(t, t9 - .3, t9 + .4) * (1 - span(t, t10 - .4, t10 + .2));
    if (qc > 0) { ctx.fillStyle = rgba(P.night0, .62 * qc); ctx.fillRect(-W, -H, W * 3, H * 3); quoteCard101(ctx, t, Tm, 'BT', { u: span(t, t9 - .2, t9 + .6), a: qc, y: 440, span: [tPh - .05, tPh + 4.2] }); }
    // 9.10 the footnote slip under the stupas
    slip(ctx, t, span(t, t10 + .2, t10 + 1.0), [['city', 'PLANNED "MINDFULNESS CITY"', span(t, tMi - .3, tMi + .3)], ['coin', 'BITCOIN MINING', span(t, tBi - .2, tBi + .3)], ['brief', 'FOREIGN INVESTORS', span(t, tFo - .2, tFo + .3)]]);
  }

  // ================================================================ S3 the shop window → the band of time with two guards
  const hField = { a: R['9.07'], b: R['9.11'], r: (id) => R[id], w: (ph, nth = 0) => Tm.G(ph, nth, R['9.07'] - 1.5), we: (ph, nth = 0) => Tm.GE(ph, nth, R['9.07'] - 1.5), T: Tm, R };
  const S3 = { id: '9.11', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, t12 = s.r('9.12'), tHa = s.w('hard part');
      const shop = 1 - span(t, t12 - .1, t12 + .7), m = sineIO(span(t, t12 - .3, t12 + .8));
      K.ground(ctx, t, { glow: [960, 600, 900, .22], stars: 30, seed: 71, col: '#6a5a2a' });
      if (shop > 0) { ctx.save(); ctx.globalAlpha *= shop;
        // the storefront: a wall, the frame, an awning; the window shows the stupa field (live), a price tag hangs in it
        ctx.fillStyle = '#121a46'; ctx.fillRect(360, 90, 1200, 760); ctx.fillStyle = rgba('#7f93d6', .08); for (let y = 110; y < 840; y += 34) ctx.fillRect(360, y, 1200, 2);
        ctx.fillStyle = '#2a2350'; ctx.fillRect(WIN[0] - 34, WIN[1] - 34, WIN[2] + 68, WIN[3] + 68); ctx.fillStyle = '#1a1a3e'; ctx.fillRect(WIN[0] - 60, WIN[1] + WIN[3] + 30, WIN[2] + 120, 22);
        ctx.fillStyle = '#3a3070'; ctx.beginPath(); ctx.moveTo(WIN[0] - 80, WIN[1] - 40); ctx.lineTo(WIN[0] + WIN[2] + 80, WIN[1] - 40); ctx.lineTo(WIN[0] + WIN[2] + 40, WIN[1] - 110); ctx.lineTo(WIN[0] - 40, WIN[1] - 110); ctx.closePath(); ctx.fill();
        ctx.restore(); }
      // the window: the field, live; it narrows into the band of time
      const [bx, by, bw, bh] = BAND, wr = [lerp(WIN[0], bx, m), lerp(WIN[1], by, m), lerp(WIN[2], bw, m), lerp(WIN[3], bh, m)];
      if (m < 1) { ctx.save(); ctx.beginPath(); ctx.roundRect(wr[0], wr[1], wr[2], wr[3], lerp(6, bh / 2, m)); ctx.clip();
        const kk = Math.max(wr[2] / W, wr[3] / H); ctx.save(); ctx.translate(wr[0] + wr[2] / 2 - W * kk / 2, wr[1] + wr[3] / 2 - H * kk / 2); ctx.scale(kk, kk); drawField(ctx, t, hField); ctx.restore();
        if (m > 0) { ctx.fillStyle = lin(ctx, wr[0], 0, wr[0] + wr[2], 0, [[0, rgba('#d8962e', m)], [.5, rgba('#ffe59a', m)], [1, rgba('#d8962e', m)]]); ctx.fillRect(wr[0], wr[1], wr[2], wr[3]); }
        ctx.fillStyle = rgba('#ffe0a0', .08 * (1 - m)); ctx.fillRect(wr[0], wr[1], wr[2], wr[3]); ctx.restore();
        // the glass: a reflection streak, the price tag on a string
        if (shop > 0) { ctx.save(); ctx.globalAlpha *= shop; ctx.strokeStyle = rgba('#ffffff', .18); ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(WIN[0] + 120, WIN[1] + WIN[3]); ctx.lineTo(WIN[0] + 300, WIN[1]); ctx.stroke();
          const sw = .08 * Math.sin(t * 1.4), tx = WIN[0] + WIN[2] - 120, ty = WIN[1] + 20; ctx.translate(tx, ty); ctx.rotate(sw); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.stroke();
          ctx.fillStyle = CREAM; ctx.beginPath(); ctx.moveTo(-34, 70); ctx.lineTo(34, 70); ctx.lineTo(34, 150); ctx.lineTo(-34, 150); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.arc(0, 84, 5, 0, TAU); ctx.fill();
          ctx.fillStyle = rgba(INKB, .55); ctx.fillRect(-20, 104, 40, 6); ctx.fillRect(-20, 120, 26, 6); ctx.restore(); }
      }
      caps(ctx, 'STILLNESS CAN BE SOLD', 960, 846, span(t, a - .1, a + .4) * fadeOut(t, t12 - .2, .3), { size: 32, col: GOLD.lit, align: 'center', spacing: .28 });
      // 9.12 the band of time, two small guards at its ends
      if (m > 0) { halo(ctx, 960, BAND[1] + BAND[3] / 2, 760, .22 * m, GOLD.base, GOLD.core); bandScene(ctx, t, { u: m >= 1 ? 1 : 0, g: span(t, t12 + .5, t12 + 1.2), halo: 0 });
        caps(ctx, 'TIME THAT EARNS NOTHING · THE HARD PART', 960, 846, span(t, tHa - .4, tHa + .2), { size: 30, col: GOLD.lit, align: 'center', spacing: .24 }); }
    } };
  return [S1, S2, S3];
}
