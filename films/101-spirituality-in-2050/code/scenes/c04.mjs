// Film 101 · c04 THE MACHINE · THE TENSION (LEAD) · rows 4.01-5.15 + Q2 + Q3 + clip C3 · 2:50.2-4:19.5 · docs/shots.md
// S1 '4.01' LUCERNE at evening: the lake, the mountains, the covered bridge, the chapel; one window glows cyan (c03's cyan opening landed
//    here)                                                                         carrier: PORTAL into the cyan window →
// S2 '4.02' inside: the wooden confessional, a cyan glow behind the lattice, a visitor sits upright on the bench: AN A.I. SPEAKING AS JESUS
//    → 4.03 the camera sinks: ten small visitors in a row, six turn gold: 6 IN 10 · SPIRITUALLY STIMULATING     carrier: SLIDE →
// S3 'Q2' the quote card (Krishnan, NYT) → 4.05 the card's frame rounds into THE QUESTION BUBBLE (960, 470, r 200): SHOULD A MACHINE ANSWER
//    THIS QUESTION AT ALL?                                                         HARD CUT at mid-roll 1 on the bubble shape →
// S4 '5.01' (starts exactly at T.MR(1)) the same bubble, same size and place, now cream: YES; it settles on the left pan of a balance: THE CASE
//    FOR YES                                                                       carrier: PORTAL into the YES bubble →
// S5 '5.02' the room at night: someone alone at a desk, the phone's glow, typing "Has God given up on me?" → 5.03 the window: an empty chapel,
//    NO CONGREGATION → 5.04 the contact list scrolls and stops on nothing → 5.05 the disc answers in many languages → 5.06 the shoulders
//    lower, the room warms: REAL COMFORT                                           carrier: PULL back into the YES bubble of the balance →
// S6 '5.07' the balance: the NO bubble drops onto the right pan: THE CASE FOR NO → (pan right) 5.08 four people, three light up: 73 % →
//    (pan right) 5.09 two rebuilt article slips (ROLLING STONE · THE NEW YORK TIMES), a small figure on a downward spiral; the picture-only
//    card Q3 (Altman) slides in → 5.10 it moves up, the name card JOHN LENNOX and a dark frame: the clip opens out of it (openFn)
// C3 the interview clip, full frame (clips101.mjs)                                 carrier: PULL back into the pedestal's light →
// S8 '5.11' the disc on a high pedestal under a spotlight, a small crowd's long shadows (nobody bows): IDOLATRY → 5.12 a tall wall of answer
//    type; a small figure's "but…" cannot get through: HARD TO CONTRADICT → 5.13 the balance resolves: left the library (the disc points INTO
//    the books) YES → 5.14 right the oracle's cold beam stamps THE ANSWER: NO → 5.15 THE LIBRARY wins the frame: A LIBRARY, NOT AN ORACLE
//    hand-over to c05: IRIS out of the round lamp (SPOT.flame) into the candle flame of 6.01.
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, openBook, CREAM, PAPERB, INKB, STEELC, STEELD } from '../lib/f101_lead.mjs';
import { clipShot, openFn } from './clips101.mjs';
import { library101 } from '../lib/f101_b3.mjs';   // B3: the kit's library() with stable shelf rows (no flicker while it widens)
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, drift, prng, halo, caps, capsW, big, T, measure, lin, rad, stars, sky,
  machine, person, bubble, source, rise, doc, quoteCard101, library, oracle, view, viewPt, GOLD, CYAN, STEEL, INK, PAPER, QG, SPOT } = K;

const src2 = (ctx, lines, u) => { if (u <= 0) return; lines.forEach((s, i) => caps(ctx, s, 110, 838 - (lines.length - 1 - i) * 24, u, { size: 16, col: INK.faint, spacing: .14 })); };
function folk(ctx, x, y, s, lit, a = 1, base) {
  if (a <= 0) return; const c = mixHex(base || mixHex(P.blue2, INK.sub, .25), GOLD.lit, lit);
  ctx.save(); ctx.globalAlpha *= a; if (lit > .05) halo(ctx, x, y - s * .55, s * .9, .22 * lit, QG.glow, QG.hot);
  ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y - s * .8, s * .15, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .22, y); ctx.lineTo(x - s * .2, y - s * .45); ctx.quadraticCurveTo(x - s * .19, y - s * .6, x, y - s * .61); ctx.quadraticCurveTo(x + s * .19, y - s * .6, x + s * .2, y - s * .45); ctx.lineTo(x + s * .22, y); ctx.closePath(); ctx.fill();
  ctx.restore();
}

// ================================================================ LUCERNE
const CWIN = [1083, 452, 44, 60];   // the chapel's cyan window (the portal into the confessional)
function lucerne(ctx, t) {
  sky(ctx, t, { stars: .35, dawn: .32, hor: 600, seed: 41, glow: .3 });
  // mountains: three flat layers with pale tips
  const mt = (y, col, tip, pts) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-100, 640); for (const [x, yy] of pts) ctx.lineTo(x, yy); ctx.lineTo(2020, 640); ctx.closePath(); ctx.fill();
    if (tip) { ctx.fillStyle = tip; for (let i = 1; i < pts.length - 1; i++) { const [x, yy] = pts[i]; if (yy > pts[i - 1][1] || yy > pts[i + 1][1]) continue; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x - 34, yy + 40); ctx.lineTo(x - 8, yy + 32); ctx.lineTo(x + 10, yy + 44); ctx.lineTo(x + 34, yy + 38); ctx.closePath(); ctx.fill(); } } };
  mt(0, '#3b4a8e', rgba('#dfe6ff', .55), [[-100, 470], [160, 330], [380, 450], [640, 300], [900, 430], [1180, 270], [1420, 410], [1640, 320], [1900, 440], [2020, 420]]);
  mt(0, '#2a3878', null, [[-100, 520], [240, 440], [520, 520], [820, 450], [1100, 530], [1380, 460], [1700, 520], [2020, 470]]);
  // the far shore with small warm lights
  ctx.fillStyle = '#1b2763'; ctx.fillRect(-100, 572, 2120, 40); const r = prng(43); for (let i = 0; i < 40; i++) { const x = r() * 1920, y = 580 + r() * 20; ctx.fillStyle = rgba('#ffd98a', .5 + .4 * r()); ctx.fillRect(x, y, 3, 3); }
  // the lake
  ctx.fillStyle = lin(ctx, 0, 610, 0, H, [[0, '#24357a'], [1, '#0d1746']]); ctx.fillRect(-100, 610, 2120, 600);
  ctx.strokeStyle = rgba('#9fb2ea', .18); ctx.lineWidth = 2; for (let i = 0; i < 14; i++) { const y = 640 + i * 28 + i * i * 1.5; ctx.beginPath(); for (let x = -40; x < 1980; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + t * 1.2 + i) * 2); ctx.stroke(); }
  // the covered bridge (low, roofed, on posts) with the stone water tower, to the left
  ctx.fillStyle = '#121a4a'; ctx.fillRect(-100, 604, 900, 14); ctx.beginPath(); ctx.moveTo(-100, 604); ctx.lineTo(800, 604); ctx.lineTo(780, 588); ctx.lineTo(-100, 588); ctx.closePath(); ctx.fill();
  for (let x = -60; x < 800; x += 46) ctx.fillRect(x, 618, 5, 26);
  ctx.fillStyle = '#18215a'; ctx.beginPath(); for (let k = 0; k < 8; k++) { const q = k / 8 * Math.PI * 2; ctx.lineTo(470 + Math.cos(q) * 34, 560 + Math.sin(q) * 6); } ctx.closePath(); ctx.fill(); ctx.fillRect(436, 470, 68, 150);
  ctx.beginPath(); ctx.moveTo(430, 472); ctx.lineTo(470, 420); ctx.lineTo(510, 472); ctx.closePath(); ctx.fill();
  for (let x = 160; x < 780; x += 64) { ctx.fillStyle = rgba('#ffd98a', .55); ctx.fillRect(x, 596, 10, 6); }
  // the chapel: nave, roof, tower with a spire, warm arched windows; ONE window cyan (the confessional)
  const cx = 1000; ctx.fillStyle = '#1a2560'; ctx.fillRect(cx, 470, 330, 140); ctx.beginPath(); ctx.moveTo(cx - 14, 472); ctx.lineTo(cx + 165, 400); ctx.lineTo(cx + 344, 472); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#141e52'; ctx.fillRect(cx - 70, 380, 76, 230); ctx.beginPath(); ctx.moveTo(cx - 78, 382); ctx.lineTo(cx - 32, 250); ctx.lineTo(cx + 14, 382); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba('#ffd98a', .85); ctx.beginPath(); ctx.arc(cx - 32, 420, 10, Math.PI, 0); ctx.fillRect(cx - 42, 420, 20, 18); ctx.fill();
  for (const wx of [1023, 1143, 1203, 1263]) { ctx.fillStyle = rgba('#ffcf7a', .9); ctx.beginPath(); ctx.roundRect(wx, 466, 34, 52, [17, 17, 0, 0]); ctx.fill(); }
  const [qx, qy, qw, qh] = CWIN; halo(ctx, qx + qw / 2, qy + qh / 2, 90, .7, CYAN.body, CYAN.core); ctx.fillStyle = CYAN.core; ctx.beginPath(); ctx.roundRect(qx, qy, qw, qh, [22, 22, 0, 0]); ctx.fill();
  // reflections of the lit windows in the lake
  for (const [wx, col] of [[1040, '#ffcf7a'], [1105, CYAN.body], [1160, '#ffcf7a'], [1220, '#ffcf7a'], [1280, '#ffcf7a']]) { ctx.fillStyle = rgba(col, .35); for (let i = 0; i < 6; i++) ctx.fillRect(wx - 12 + Math.sin(t * 2 + i) * 4, 630 + i * 16, 24 - i * 3, 4); }
}

// ================================================================ the confessional (inside)
function confessional(ctx, t, glow) {
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, '#1a1438'], [1, '#2a1f46']]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // the stone wall's arches, a floor
  ctx.fillStyle = rgba('#3a3266', .5); for (const x of [200, 1720]) { ctx.beginPath(); ctx.roundRect(x - 110, 120, 220, 560, [110, 110, 0, 0]); ctx.fill(); }
  ctx.fillStyle = '#140f2c'; ctx.fillRect(-W, 800, W * 3, 400); ctx.fillStyle = rgba(GOLD.lit, .1); ctx.fillRect(-W, 800, W * 3, 2);
  // the booth: wood, two compartments; the right one has the lattice and the cyan screen glow behind it
  const wood = '#5a3d2a', woodL = '#7a5434', woodD = '#3a2618';
  ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(730, 230, 680, 584);
  ctx.fillStyle = wood; ctx.fillRect(700, 210, 680, 590); ctx.fillStyle = woodL; ctx.fillRect(690, 190, 700, 30); ctx.fillStyle = woodD; ctx.fillRect(1030, 220, 14, 580);
  ctx.fillStyle = woodD; ctx.beginPath(); ctx.moveTo(690, 190); ctx.lineTo(1040, 120); ctx.lineTo(1390, 190); ctx.closePath(); ctx.fill();
  // left: the visitor's side (open), a bench
  ctx.fillStyle = '#2a1c14'; ctx.fillRect(724, 236, 290, 560);
  // the lattice with the glow behind
  const lx = 1080, ly = 330, lw = 250, lh = 250;
  ctx.fillStyle = rgba(CYAN.deep, .9); ctx.fillRect(lx, ly, lw, lh);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, lx + lw / 2, ly + lh / 2, 260, [[0, rgba(CYAN.core, .85 * glow)], [.5, rgba(CYAN.body, .35 * glow)], [1, rgba(CYAN.body, 0)]]); ctx.fillRect(lx - 300, ly - 300, lw + 600, lh + 600); ctx.restore();
  ctx.strokeStyle = woodD; ctx.lineWidth = 9; for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(lx + i * lw / 6, ly); ctx.lineTo(lx + i * lw / 6, ly + lh); ctx.stroke(); ctx.beginPath(); ctx.moveTo(lx, ly + i * lh / 6); ctx.lineTo(lx + lw, ly + i * lh / 6); ctx.stroke(); }
  ctx.strokeStyle = woodL; ctx.lineWidth = 10; ctx.strokeRect(lx - 5, ly - 5, lw + 10, lh + 10);
  // the cyan light falls onto the visitor's side
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, lx, 0, 760, 0, [[0, rgba(CYAN.body, .22 * glow)], [1, rgba(CYAN.body, 0)]]); ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + lh); ctx.lineTo(740, 790); ctx.lineTo(740, 300); ctx.closePath(); ctx.fill(); ctx.restore();
  // the bench and the visitor, sitting upright, facing the lattice
  ctx.fillStyle = woodL; ctx.fillRect(740, 640, 240, 22); ctx.fillStyle = woodD; ctx.fillRect(750, 662, 16, 130); ctx.fillRect(954, 662, 16, 130);
  person(ctx, 880, 792, 380, { pose: 'sit', dir: 1, look: .05, light: 1, back: .35, armR: [.5, 1.4], armL: [-.2, .5] });
}

// ================================================================ the balance (5.01, 5.07, 5.13)
const BAL = { x: 960, top: 300, base: 800, arm: 420, hang: 250 };
// pans: returns { L: [x, y], R: [x, y] } (the pan dish centres) for tilt (rad, + = right side down)
export function balancePans(tilt) { const c = Math.cos(tilt), s = Math.sin(tilt); return { L: [BAL.x - BAL.arm * c, BAL.top - BAL.arm * s + BAL.hang], R: [BAL.x + BAL.arm * c, BAL.top + BAL.arm * s + BAL.hang] }; }
export function balance(ctx, t, tilt, u = 1) {
  if (u <= 0) return; const e = expoOut(u), c = Math.cos(tilt), s = Math.sin(tilt), p = balancePans(tilt);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  // post and foot
  ctx.fillStyle = STEEL.shade; ctx.fillRect(BAL.x - 7, BAL.top, 14, (BAL.base - BAL.top) * e); ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.roundRect(BAL.x - 110 * e, BAL.base - 12, 220 * e, 16, 6); ctx.fill();
  ctx.fillStyle = STEEL.lit; ctx.beginPath(); ctx.arc(BAL.x, BAL.top - 6, 14, 0, 7); ctx.fill();
  // the beam
  ctx.strokeStyle = STEEL.lit; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(BAL.x - BAL.arm * c * e, BAL.top - BAL.arm * s * e); ctx.lineTo(BAL.x + BAL.arm * c * e, BAL.top + BAL.arm * s * e); ctx.stroke();
  // chains and dishes
  if (e > .9) for (const [px, py] of [p.L, p.R]) { const ex = px, ey = py - BAL.hang; ctx.strokeStyle = rgba(STEEL.lit, .7); ctx.lineWidth = 2;
    for (const dx of [-110, 0, 110]) { ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(px + dx, py); ctx.stroke(); }
    ctx.fillStyle = STEEL.base; ctx.beginPath(); ctx.moveTo(px - 130, py); ctx.quadraticCurveTo(px, py + 56, px + 130, py); ctx.closePath(); ctx.fill(); ctx.fillStyle = STEEL.lit; ctx.fillRect(px - 130, py - 3, 260, 5); }
  ctx.restore();
}

// ================================================================ the night room (5.02-5.06)
export const PHN = [1206, 470];   // the phone in the person's hands
export function nightRoom(ctx, t, o) {
  const warm = clamp(o.warm ?? 0);
  ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, mixHex('#0b1236', '#2a2050', warm)], [1, mixHex('#141c4a', '#3a2a52', warm)]]); ctx.fillRect(-W, -H, W * 3, H * 3);
  // the window with the night outside; 5.03 an empty chapel silhouette in it
  const wx = 260, wy = 150, ww = 420, wh = 360;
  ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, '#050a24'], [1, '#18265e']]); ctx.fillRect(wx, wy, ww, wh); stars(ctx, 61, 30, t, [wx, wy, ww, wh * .6], .6);
  const ch = o.chapel ?? 0; if (ch > 0) { ctx.save(); ctx.globalAlpha *= ch; ctx.fillStyle = '#0a1030'; ctx.fillRect(wx + 150, wy + 230, 170, 130); ctx.beginPath(); ctx.moveTo(wx + 140, wy + 232); ctx.lineTo(wx + 235, wy + 180); ctx.lineTo(wx + 330, wy + 232); ctx.closePath(); ctx.fill();
    ctx.fillRect(wx + 110, wy + 160, 44, 200); ctx.beginPath(); ctx.moveTo(wx + 104, wy + 162); ctx.lineTo(wx + 132, wy + 90); ctx.lineTo(wx + 160, wy + 162); ctx.closePath(); ctx.fill();
    for (const x of [wx + 175, wx + 225, wx + 275]) { ctx.fillStyle = rgba('#3a4a8a', .8); ctx.beginPath(); ctx.roundRect(x, wy + 262, 22, 36, [11, 11, 0, 0]); ctx.fill(); } ctx.restore(); }
  ctx.strokeStyle = '#2a3570'; ctx.lineWidth = 12; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
  // the desk, a dim lamp (off), the chair
  ctx.fillStyle = '#1a1638'; ctx.fillRect(820, 640, 760, 24); ctx.fillRect(850, 664, 18, 200); ctx.fillRect(1530, 664, 18, 200);
  ctx.fillStyle = '#0e1238'; ctx.fillRect(-W, 860, W * 3, 400);
  // the person: alone, sitting upright at the desk, the phone in both hands; shoulders lower on 5.06 (a small settle)
  const settle = clamp(o.settle ?? 0);
  ctx.save(); ctx.translate(0, 10 * settle); person(ctx, 1080, 862, 430, { pose: 'sit', dir: 1, look: -.25 + .1 * settle, light: 1, back: .3, armR: [.9, 2.0], armL: [.8, 1.9], lean: .03 - .02 * settle }); ctx.restore();
  // the phone and its glow (no face: the light falls on the hood / head area only)
  halo(ctx, PHN[0], PHN[1], 220, .55, '#9db8ff', '#e6f0ff'); ctx.fillStyle = '#0a1030'; ctx.save(); ctx.translate(PHN[0], PHN[1]); ctx.rotate(-.35); ctx.beginPath(); ctx.roundRect(-20, -34, 40, 68, 7); ctx.fill(); ctx.fillStyle = rgba('#cfe0ff', .95); ctx.beginPath(); ctx.roundRect(-16, -29, 32, 58, 5); ctx.fill(); ctx.restore();
  // the warm light that comes on with the comfort
  if (warm > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rad(ctx, 1100, 520, 800, [[0, rgba('#ffcf7a', .2 * warm)], [1, rgba('#ffcf7a', 0)]]); ctx.fillRect(-W, -H, W * 3, H * 3); ctx.restore(); }
}

// ================================================================ the answer wall (5.12)
function answerWall(ctx, t, u, seed) {
  if (u <= 0) return; const r = prng(seed); ctx.save(); ctx.globalAlpha *= clamp(u * 2);
  for (let row = 0; row < 15; row++) { const y = 120 + row * 46; let x = 380 + (row % 2) * 30; const ru = clamp(u * 2.2 - row * .06); if (ru <= 0) continue;
    while (x < 1560) { const w = 40 + r() * 170; ctx.fillStyle = rgba(CYAN.body, (.25 + .35 * r()) * ru); ctx.beginPath(); ctx.roundRect(x, y, w * expoOut(ru), 16, 8); ctx.fill(); x += w + 16; } }
  ctx.restore();
}

export default async function c04(Tm, R) {
  const MR1 = Tm.MR(1);
  // ================================================================ S1 Lucerne at evening
  const S1 = { id: '4.01', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: (t, s) => { const z = 1 + .06 * span(t, s.a - .6, s.r('4.02')); const f = (x, y) => [1105 + (x - 1105) * z, 482 + (y - 482) * z]; const p = f(CWIN[0], CWIN[1]), q = f(CWIN[0] + CWIN[2], CWIN[1] + CWIN[3]); return [p[0], p[1], q[0] - p[0], q[1] - p[1]]; }, radius: 10 },
    draw(ctx, t, s) {
      const z = 1 + .06 * span(t, s.a - .6, s.r('4.02'));
      ctx.save(); ctx.translate(1105, 482); ctx.scale(z, z); ctx.translate(-1105, -482); lucerne(ctx, t); ctx.restore();
      big(ctx, 'Lucerne, Switzerland', 960, 800, 64, span(t, s.a - .1, s.a + .6), { align: 'center' });
    } };

  // ================================================================ S2 the confessional → 6 in 10
  const S2 = { id: '4.02', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tJ = s.w('Jesus'), t3 = s.r('4.03'), tSix = s.w('six in ten'), tSt = s.w('spiritually stimulating');
      const sink = sineIO(span(t, t3 - .3, t3 + 1.0)), z = 1.06 - .06 * span(t, a - .5, t3);
      ctx.save(); ctx.translate(0, -1000 * sink); ctx.translate(960, 540); ctx.scale(z, z); ctx.translate(-960, -540);
      confessional(ctx, t, .75 + .25 * Math.sin(t * 1.7) * .5 + .25 * span(t, s.w('speaking') - .2, s.w('speaking') + .6));
      ctx.restore();
      caps(ctx, 'AN A.I. SPEAKING AS JESUS · 2024', 960, 160 - 1000 * sink, span(t, tJ - .4, tJ + .2), { size: 26, col: CYAN.body, align: 'center', spacing: .2 });
      // 4.03 the row of ten visitors (from below)
      if (sink > 0) { ctx.save(); ctx.translate(0, 1000 * (1 - sink));
        K.ground(ctx, t, { glow: [960, 520, 1000, .3], stars: 30, seed: 18 });
        for (let i = 0; i < 10; i++) { const x = 330 + i * 140, lit = span(t, tSix - .1 + i * .14, tSix + .3 + i * .14) * (i < 6 ? 1 : 0); folk(ctx, x, 700, 200, lit, 1); }
        big(ctx, [['6 in 10', .85]], 960, 330, 150, span(t, tSix - .2, tSix + .4), { align: 'center' });
        caps(ctx, 'SURVEYED VISITORS FOUND IT SPIRITUALLY STIMULATING', 960, 412, span(t, tSt - .3, tSt + .3), { size: 26, col: P.cream, align: 'center', spacing: .2 });
        ctx.restore(); }
      src2(ctx, ['ST. PETER\'S CHAPEL, LUCERNE · AUG.–OCT. 2024 · ABOUT 900 CONVERSATIONS · 290 QUESTIONNAIRES: ABOUT 6 IN 10 FOUND IT SPIRITUALLY STIMULATING', 'LUCERNE UNIVERSITY OF APPLIED SCIENCES (HSLU), NOV. 2024'], span(t, a + .2, a + .9) * fadeOut(t, s.r('Q2') - .5, .4));
    } };

  // ================================================================ S3 Q2 → the question bubble (4.05) · HARD CUT at MR 1
  const [BX, BY, BR] = SPOT.mr1;
  const S3 = { id: 'Q2', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, t5 = s.r('4.05'), tQ = s.w('question at all');
      K.ground(ctx, t, { glow: [960, 470, 1000, .34], stars: 40, seed: 19 });
      const mo = sineIO(span(t, t5 - .2, t5 + .8));   // the card's frame → the bubble
      const blk = quoteCard101(ctx, t, Tm, 'Q2', { u: span(t, a - .3, a + .3), out: span(t, t5 - .3, t5 + .2), x: 660, y: 450, w: 1120 }) || [660, 360, 1120, 200];
      // the frame around the quote (drawn in with the card), it rounds and shrinks into the bubble's outline
      const fu = span(t, a - .1, a + .8); if (fu > 0 && mo < 1) { const fr = [600, 260, 1230, 380], br = [BX - BR * 1.18, BY - BR, BR * 2.36, BR * 2], rr = lerpR(fr, br, mo);
        ctx.save(); ctx.globalAlpha *= clamp(fu * 2) * (1 - span(mo, .7, 1)); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(rr[0], rr[1], rr[2], rr[3], lerp(14, BR, mo)); ctx.stroke(); ctx.restore(); }
      const bu = span(mo, .55, 1); if (bu > 0) bubble(ctx, BX, BY, BR, t, { u: bu, col: 'gold', text: '?', glow: 1, tail: 2.3, pop: false });
      big(ctx, [['Should a machine answer this ', 0], ['question', .8], [' at all?', 0]], 960, 800, 52, span(t, t5 + .1, t5 + .8), { align: 'center' });
    } };
  const lerpR = (A, B, e) => A.map((v, i) => lerp(v, B[i], e));

  // ================================================================ S4 the same bubble, cream: YES → the balance (starts exactly at the cut)
  const yesAt = (t, s) => { const m = sineIO(span(t, s.a + .25, s.a + 1.35)), p = balancePans(0).L; return [lerp(BX, p[0], m), lerp(BY, p[1] - 92, m), lerp(BR, 96, m)]; };
  const S4 = { id: '5.01', pre: R['5.01'] - MR1, out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, win: (t, s) => { const [x, y, r] = yesAt(t, s); return [x - r * 1.18, y - r, r * 2.36, r * 2]; }, radius: 60 },
    draw(ctx, t, s) {
      K.ground(ctx, t, { glow: [960, 470, 1000, .34], stars: 40, seed: 19 });
      balance(ctx, t, 0, span(t, s.a + .2, s.a + 1.1));
      const [x, y, r] = yesAt(t, s); bubble(ctx, x, y, r, t, { u: 1, col: 'paper', text: 'YES', tail: 2.3, pop: false });
      caps(ctx, 'THE CASE FOR YES', 960, 846, span(t, s.r('5.01') - .2, s.r('5.01') + .3), { size: 30, col: P.cream, align: 'center', spacing: .26 });
    } };

  // ================================================================ S5 the room at night
  const S5 = { id: '5.02', out: { k: 'pull', lead: .45, dur: 1.0, ease: sineIO, win: () => { const p = balancePans(0).L, r = 96; return [p[0] - r * 1.18, p[1] - 92 - r, r * 2.36, r * 2]; }, radius: 40, fadeFrom: .5, fadeTo: .95 },
    draw(ctx, t, s) {
      const a = s.a, tTy = s.w('typing'), tMe = s.we('on me'), t3 = s.r('5.03'), t4 = s.r('5.04'), t5 = s.r('5.05'), tLa = s.w('any language'), t6 = s.r('5.06'), tCo = s.w('real comfort');
      const cam = kf(t, [[a - .6, { z: 1.06, fx: 1100, fy: 480 }], [t3 - .3, { z: 1.0, fx: 960, fy: 480 }], [t3 + .8, { z: 1.0, x: -120, fx: 700 }], [t4 - .1, { x: -120 }], [t4 + .8, { x: 80, z: 1.14, fx: 1200, fy: 460 }], [t6 - .2, { x: 60, z: 1.1 }], [t6 + 1.5, { x: 0, z: 1.02, fx: 960, fy: 500 }]]);
      view(ctx, cam, 1, () => nightRoom(ctx, t, { chapel: span(t, t3 - .3, t3 + .4), warm: .7 * span(t, t6 - .1, t6 + 1.6), settle: span(t, t6, t6 + 1.2) }));
      // the typed line (a chat bubble over the phone; letters appear as she types)
      const L = 'Has God given up on me?', n = Math.round(L.length * clamp((t - (tTy + .4)) / Math.max(.6, tMe - tTy - .2)));
      const pp = viewPt(cam, 1, PHN[0], PHN[1]);
      if (t > tTy + .2) { const w = measure(L, 44, true) + 60, bx = clamp(pp[0] - w / 2, 60, 1860 - w), by = pp[1] - 260; const fa = fadeOut(t, t4 - .2, .5);
        ctx.save(); ctx.globalAlpha *= span(t, tTy + .2, tTy + .5) * fa; ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(bx + 8, by + 10, w, 86, 22); ctx.fill();
        ctx.fillStyle = rgba('#e6f0ff', .95); ctx.beginPath(); ctx.roundRect(bx, by, w, 86, 22); ctx.fill(); ctx.beginPath(); ctx.moveTo(pp[0] - 14, by + 84); ctx.lineTo(pp[0] + 6, by + 120); ctx.lineTo(pp[0] + 18, by + 84); ctx.fill();
        T(ctx, L.slice(0, n), bx + 30, by + 58, { size: 44, serif: true, col: INKB }); if (n < L.length && Math.sin(t * 9) > 0) { ctx.fillStyle = INKB; ctx.fillRect(bx + 32 + measure(L.slice(0, n), 44, true), by + 22, 3, 46); }
        ctx.restore(); }
      caps(ctx, 'NO CONGREGATION', viewPt(cam, 1, 470, 560)[0], 600, span(t, t3 - .1, t3 + .4) * fadeOut(t, t4 - .1, .4), { size: 28, col: P.cream, align: 'center', spacing: .24 });
      // 5.04 the contact list scrolls and stops on nothing
      const cu = span(t, t4 - .3, t4 + .2) * fadeOut(t, t5 + .1, .4);
      if (cu > 0) { const px = 1330, py = 170, pw = 330, ph = 520; ctx.save(); ctx.globalAlpha *= cu; ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(px + 8, py + 10, pw, ph, 22); ctx.fill();
        ctx.fillStyle = '#121b4a'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 22); ctx.fill(); ctx.strokeStyle = rgba('#7f93d6', .5); ctx.lineWidth = 1.5; ctx.stroke();
        ctx.save(); ctx.beginPath(); ctx.rect(px, py + 60, pw, ph - 70); ctx.clip();
        const sc = 900 * (1 - expoOut(span(t, t4 - .2, t4 + 1.2)));
        for (let i = 0; i < 18; i++) { const y = py + 80 + i * 74 - sc; ctx.fillStyle = rgba('#7f93d6', .28); ctx.beginPath(); ctx.arc(px + 44, y + 22, 18, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#a9b2d8', i === 3 ? 0 : .22); ctx.beginPath(); ctx.roundRect(px + 78, y + 14, 150 - (i % 3) * 30, 14, 7); ctx.fill(); }
        ctx.restore(); T(ctx, 'CONTACTS', px + 30, py + 42, { size: 18, weight: 700, col: INK.sub, spacing: .16 }); ctx.restore();
        caps(ctx, 'NO FRIEND TO CALL', px + pw / 2, py + ph + 56, span(t, t4 + .4, t4 + .9), { size: 26, col: P.cream, align: 'center', spacing: .22, a: cu }); }
      // 5.05 the disc answers in many languages
      const gu = span(t, t5 - .1, t5 + .4) * fadeOut(t, s.b - .6, .4); if (gu > 0) { const ph = viewPt(cam, 1, PHN[0], PHN[1]); machine(ctx, ph[0], ph[1] - 120, 30, t, { a: gu, think: .5 });
        const G = ['HELLO', 'HOLA', 'SALAAM', 'NAMASTE', 'ANNYEONG', 'SAWUBONA'];
        G.forEach((g, i) => { const k = span(t, t5 + i * .28, t5 + .5 + i * .28), q = -Math.PI * .92 + i * Math.PI * .84 / 5, rr = 190 + 70 * expoOut(k); caps(ctx, g, ph[0] + Math.cos(q) * rr * 1.25, ph[1] - 120 + Math.sin(q) * rr, k * gu, { size: 26, col: CYAN.body, align: 'center', spacing: .18 }); }); }
      big(ctx, [['Real ', .2], ['comfort.', .9]], 960, 820, 62, span(t, tCo - .2, tCo + .4), { align: 'center' });
    } };

  // ================================================================ S6 the balance with NO → 73 % → the articles + spiral, Q3 → Lennox (one take, the camera pans right)
  const FR = [1190, 520, 520];   // the Lennox card's dark frame (16:9): the clip opens out of it (screen space at the final camera)
  const S6 = { id: '5.07', out: { k: 'fn', lead: .55, dur: .8, fn: openFn(FR) },
    draw(ctx, t, s) {
      const a = s.a, t8 = s.r('5.08'), tTh = s.w('three in four'), tNo = s.w('no role'), t9 = s.r('5.09'), tDe = s.w('delusions'), tQ3 = s.T.quote('Q3'), t10 = s.r('5.10'), tLe = s.w('John Lennox'), tCh = s.w('a Christian');
      const q3a = tQ3 ? tQ3.start : 222.83, q3b = tQ3 ? tQ3.end : 226.83;
      const cx = kf(t, [[a - .5, { x: 0 }], [t8 - .2, { x: 0 }], [t8 + 1.1, { x: 1300 }], [t9 - .2, { x: 1300 }], [t9 + 1.1, { x: 2700 }]]).x;
      K.ground(ctx, t, { glow: [960, 470, 1000, .32], stars: 40, seed: 20 });
      ctx.save(); ctx.translate(-cx, 0);
      // panel 1: the balance; NO drops onto the right pan and it sinks a little (both have weight)
      if (cx < 1900) { const nd = span(t, a - .1, a + .7), tilt = .07 * sineIO(span(t, a + .4, a + 1.4)), p = balancePans(tilt);
        balance(ctx, t, tilt, 1);
        bubble(ctx, p.L[0], p.L[1] - 92, 96, t, { u: 1, col: 'paper', text: 'YES', tail: 2.3, pop: false });
        if (nd > 0) bubble(ctx, p.R[0], lerp(p.R[1] - 600, p.R[1] - 92, expoIn(clamp(nd * 1.2))), 96, t, { u: 1, col: 'paper', text: 'NO', tail: .9, pop: false, a: clamp(nd * 3) });
        caps(ctx, 'THE CASE FOR NO', 960, 846, span(t, a - .1, a + .4) * fadeOut(t, t8, .4), { size: 30, col: P.cream, align: 'center', spacing: .26 }); }
      // panel 2: 73 % of U.S. adults: four people, three light up
      if (cx > 300 && cx < 3300) { const ox = 1300;
        for (let i = 0; i < 4; i++) folk(ctx, ox + 600 + i * 190, 720, 250, i < 3 ? span(t, tTh + i * .2, tTh + .4 + i * .2) : 0, span(t, t8 - .3 + i * .1, t8 + .4 + i * .1));
        big(ctx, [['73 %', .85]], ox + 885, 330, 160, span(t, tTh - .2, tTh + .4), { align: 'center' });
        caps(ctx, 'OF U.S. ADULTS WANT A.I. TO PLAY NO ROLE', ox + 885, 400, span(t, tNo - .3, tNo + .3), { size: 24, col: P.cream, align: 'center', spacing: .18 });
        caps(ctx, 'IN ADVISING PEOPLE ABOUT FAITH', ox + 885, 436, span(t, tNo - .1, tNo + .5), { size: 24, col: P.cream, align: 'center', spacing: .18 }); }
      // panel 3: the case reports (rebuilt slips, no logos) and the small figure on a downward spiral; Q3 slides in; Lennox
      // (B3: drawn from cx 1000 on, was 1500: the first slip popped in mid-screen; its parts are time-gated anyway)
      if (cx > 1000) { const ox = 2700, qOut = sineIO(span(t, t10 - .2, t10 + .7)), dimR = span(t, q3a - .3, q3a + .05);   // B3: the panel clears before Q3 lands (no text over text)
        ctx.save(); ctx.globalAlpha *= 1 - dimR; ctx.translate(0, 60 * expoIn(dimR));
        doc(ctx, t, { x: ox + 170, y: 190, w: 470, h: 300, u: span(t, t9 - .2, t9 + .5), rot: -.04, head: 'ROLLING STONE · MAY 2025', title: 'Case report', lines: [null, null, null], size: 20, seed: 5 });
        doc(ctx, t, { x: ox + 250, y: 470, w: 470, h: 300, u: span(t, t9 + .2, t9 + .9), rot: .03, head: 'THE NEW YORK TIMES · JUNE 2025', title: 'Case report', lines: [null, null, null], size: 20, seed: 6 });
        // the spiral: a path winding down and in; a small figure walks it
        const sp = span(t, t9 + .4, t9 + 1.2); if (sp > 0) { const sx = ox + 1300, sy = 420; ctx.save(); ctx.globalAlpha *= clamp(sp * 2); ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 4; ctx.beginPath();
          for (let k = 0; k <= 160; k++) { const q = k / 160 * Math.PI * 5.5, rr = 230 * (1 - k / 175); const x = sx + Math.cos(q) * rr * 1.25, y = sy + Math.sin(q) * rr * .55 + k * 1.6; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
          const f = .1 + .55 * span(t, t9 + .6, tDe + .6), k = f * 160, q = k / 160 * Math.PI * 5.5, rr = 230 * (1 - k / 175); folk(ctx, sx + Math.cos(q) * rr * 1.25, sy + Math.sin(q) * rr * .55 + k * 1.6, 64, 0, 1, '#8fa9cf');
          ctx.restore(); caps(ctx, 'SPIRITUAL DELUSIONS', sx, 760, span(t, tDe - .2, tDe + .3), { size: 24, col: CYAN.body, align: 'center', spacing: .22 }); }
        ctx.restore();
      }
      ctx.restore();
      // the picture-only card Q3 (Altman): it slides in, then moves up and stays readable until its end
      const qu = span(t, q3a, q3a + .5), qmv = sineIO(span(t, t10 - .2, t10 + .7)), qo = span(t, q3b - .1, q3b + .4);
      if (qu > 0 && qo < 1) { ctx.save(); ctx.translate((1 - expoOut(qu)) * 300, -170 * qmv); ctx.translate(960, 470); ctx.scale(lerp(1, .78, qmv), lerp(1, .78, qmv)); ctx.translate(-960, -470);
        quoteCard101(ctx, t, Tm, 'Q3', { u: qu, out: qo, t0: q3a, x: 660, y: 470, w: 1120 }); ctx.restore(); }
      // 5.10 John Lennox: name card + the dark frame the clip opens out of
      const lu = span(t, tLe - .3, tLe + .5);
      if (lu > 0) { const [fx, fy, fw] = FR, fh = fw * 9 / 16, nx = 170, ny = 690;
        ctx.save(); ctx.globalAlpha *= clamp(lu * 2); ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(fx + 12, fy + 18, fw, fh, 12); ctx.fill();
        ctx.fillStyle = lin(ctx, fx, fy, fx + fw, fy + fh, [[0, '#18225a'], [1, '#0a1034']]); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, 12); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = rgba(P.cream, .3); ctx.beginPath(); ctx.moveTo(fx + fw / 2 - 18, fy + fh / 2 - 24); ctx.lineTo(fx + fw / 2 + 26, fy + fh / 2); ctx.lineTo(fx + fw / 2 - 18, fy + fh / 2 + 24); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.fillStyle = rgba(GOLD.lit, rise(lu)); ctx.fillRect(nx - 26, ny - 78, 5, 170 * rise(lu)); big(ctx, 'John Lennox', nx, ny, 86, lu);
        caps(ctx, 'OXFORD MATHEMATICIAN', nx + 2, ny + 56, span(lu, .25, 1), { size: 24, col: P.cream, spacing: .18 });
        caps(ctx, 'A CHRISTIAN', nx + 2, ny + 94, span(t, tCh - .2, tCh + .3), { size: 24, col: GOLD.lit, spacing: .2 }); }
      source(ctx, 'PEW RESEARCH CENTER, SEPT. 2025 · 73 % OF U.S. ADULTS · CASE REPORTS: ROLLING STONE, MAY 2025, AND THE NEW YORK TIMES, JUNE 2025', span(t, t8 + .4, t8 + 1.0) * fadeOut(t, q3a - .5, .4));   // B3: comes with the 73 % panel, after THE CASE FOR NO (y 846) is gone (it ran over this line, 210.3-212.1)
    } };
  const C3 = clipShot(Tm, R, 'C3', '5.11', { into: [780, 140, 360] });

  // ================================================================ S8 idolatry → the answer wall → the balance resolves → THE LIBRARY
  const LAMP = SPOT.flame;
  const S8 = { id: '5.11', out: { k: 'iris', lead: .5, dur: 1.05, c: [LAMP[0], LAMP[1], 34], rim: '#fff2c4' },
    draw(ctx, t, s) {
      const a = s.a, tId = s.w('idolatry'), t12 = s.r('5.12'), tKn = s.w('know everything'), tCo = s.w('contradict'), t13 = s.r('5.13'), tHe = s.w('helps you'), tYes = s.w('yes', 0), t14 = s.r('5.14'), tTe = s.w('tells you'), tNo = s.we('believe no') - .3, t15 = s.r('5.15'), tOr = s.w('oracle');
      K.ground(ctx, t, { glow: [960, 300, 900, .25], stars: 30, seed: 21 });
      // the oracle: centre on 5.11/5.12, then the right half (5.13/5.14), then it folds away (5.15)
      const toR = sineIO(span(t, t13 - .3, t13 + .9)), fold = sineIO(span(t, t15 - .1, t15 + 1.1));
      const ox = lerp(960, 1450, toR), oy = 800, oh = lerp(620, 520, toR);
      // the spotlight on the pedestal; the small crowd stands in front, upright, their shadows long on the floor (nobody bows)
      const crowdA = (1 - span(t, t12 - .2, t12 + .5));
      if (crowdA > 0) { ctx.save(); ctx.globalAlpha *= crowdA; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 0, 0, 0, 800, [[0, rgba('#cfe0f4', .02)], [1, rgba('#cfe0f4', .16)]]); ctx.beginPath(); ctx.moveTo(ox - 40, -20); ctx.lineTo(ox + 40, -20); ctx.lineTo(ox + 330, 810); ctx.lineTo(ox - 330, 810); ctx.closePath(); ctx.fill(); ctx.restore();
        for (let i = 0; i < 7; i++) { const x = 560 + i * 133, h = 150 + (i % 3) * 14; ctx.fillStyle = rgba('#050920', .55); ctx.beginPath(); ctx.moveTo(x - 18, 846); ctx.lineTo(x + 18, 846); ctx.lineTo(x + (x - ox) * .9 + 40, 846 + 2); ctx.lineTo(x + (x - ox) * .9 - 40, 846 + 2); ctx.closePath(); ctx.fill();
          person(ctx, x, 846, h, { dir: x < ox ? 1 : -1, look: .35, light: x < ox ? 1 : -1, back: .3, armR: [.3, .9], armL: [-.3, .3] }); }
        ctx.restore(); }
      oracle(ctx, ox, oy, oh * (1 - .9 * fold), t, { a: (1 - fold) * span(t, a - .4, a + .4), beam: span(t, tTe - .2, tTe + .5), answer: 'THE ANSWER.' });
      caps(ctx, 'IDOLATRY', 960, 120, span(t, tId - .2, tId + .3) * fadeOut(t, t12 - .1, .4), { size: 40, col: P.cream, align: 'center', spacing: .4 });
      // 5.12 the tall answer wall; a small figure in front, its "but…" cannot get through
      const wl = span(t, t12 - .3, tKn + .4) * fadeOut(t, t13 - .2, .5);
      if (wl > 0) { answerWall(ctx, t, wl, 77); const fx = 560, fy = 846; ctx.save(); ctx.globalAlpha *= clamp(wl * 2);
        folk(ctx, fx, fy, 120, 0, 1, '#8fa9cf');
        const bb = span(t, tKn - .1, tCo + .4), push = Math.sin(Math.PI * clamp(bb * 2)) * 60, back = span(bb, .5, 1);
        if (bb > 0) bubble(ctx, fx + 60 + push * (1 - back), fy - 190 + 40 * back, 40, t, { u: clamp(bb * 3), col: 'paper', lines: ['but…'], size: 26, tail: 2.3, pop: false, a: 1 - .4 * back });
        ctx.restore();
        caps(ctx, 'HARD TO CONTRADICT', 960, 100, span(t, tCo - .3, tCo + .3) * fadeOut(t, t13 - .2, .4), { size: 34, col: CYAN.body, align: 'center', spacing: .3 }); }
      // 5.13 left half: the library, the disc points INTO the books; 5.15 it takes the whole frame
      const lib = span(t, t13 - .3, t13 + .8), grow = fold;
      if (lib > 0) { const x1 = lerp(860, 1760, grow);
        library101(ctx, t, { x0: 160, x1, y0: lerp(240, 200, grow), y1: lerp(700, 760, grow), lamp: LAMP, lampA: .6 + .4 * span(t, t15 - .2, t15 + .6), reader: span(t, t15, t15 + 1), point: span(t, tHe - .2, tHe + .6), a: clamp(lib * 2), seed: 17 }); }
      caps(ctx, 'HELPS YOU UNDERSTAND WHAT HUMANS HAVE BELIEVED', 510, 850, span(t, tHe - .1, tHe + .4) * fadeOut(t, t15 - .2, .4), { size: 20, col: GOLD.lit, align: 'center', spacing: .16 });
      big(ctx, [['Yes.', .9]], 510, 160, 70, span(t, tYes - .2, tYes + .4) * fadeOut(t, t15 - .2, .4), { align: 'center' });
      caps(ctx, 'TELLS YOU WHAT TO BELIEVE', 1450, 850, span(t, tTe - .1, tTe + .4) * fadeOut(t, t15 - .2, .4), { size: 20, col: CYAN.body, align: 'center', spacing: .16 });
      big(ctx, 'No.', 1450, 160, 70, span(t, tNo - .2, tNo + .4) * fadeOut(t, t15 - .2, .4), { align: 'center' });
      // 5.15 A LIBRARY, NOT AN ORACLE
      big(ctx, [['A library, ', .85], ['not an oracle.', 0]], 1090, 846, 60, span(t, t15 - .1, t15 + .5) * span(t, tOr - .6, tOr), { align: 'center' });
    } };
  return [S1, S2, S3, S4, S5, S6, C3, S8];
}
