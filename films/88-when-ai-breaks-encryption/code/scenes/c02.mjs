// Film 88 · c02 THE OLD LOCKS (1.01–1.18, B1). ONE shot, the picture changes by its own objects (docs/MOTION.md §6):
// seam c01 → c02: first frame = endLock(ctx, t) (ONE old lock, K.lockAlone at END_LOCK), pixel match, c01's out is 'cut'.
//  1.01–1.06 TWO JOBS: the lock rises, two chains grow out of it · SECRET (envelope) · PROOF (bank sign with the tick, its twin without) ·
//            the shackle springs: both chains drop · the letter can be read, the hook's copies · the tick falls, fake page + fake update pass
//    carrier: the two bank signs become →
//  1.07–1.11 TWO KINDS of old lock (square build RSA · round build ELLIPTIC CURVES) · ten website tiles fly out of the RSA lock, six carry it ·
//            both turn to glass: the same one-way gate inside            carrier: the RSA lock's body opens into →
//  1.12–1.14 THE NUMBER STAGE: PRIME × PRIME (two real 20-digit primes) flow into the result · the arrow turns, the beam searches ·
//            the gate drops: PRACTICALLY IMPOSSIBLE                         carrier: the stage folds into →
//  1.15      THE PROOF SHEET with the missing last line: NEVER PROVEN     carrier: the sheet narrows into →
//  1.16–1.17 * THE PLINTH: a whole night city (the internet) on ONE narrow plinth, you beside it · A BET · FOR ANYONE
//    carrier: the plinth stretches into the axis of →
//  1.18      THE SCALE: the record marker far down, the bank's lock high up, a gold ? between      out: HARD CUT (mid-roll) on the marker
import * as K from '../lib/f88_kit.mjs';
import * as B from '../lib/f88_b1.mjs';
import { END_LOCK } from './c01.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, T, caps, big, OLD, CRIM, PAPER, INK, lin } = K;
const { G, on, off, big2, caps2, lerpRect } = B;
export const LAD = { x: 620, y0: 790, y1: 230 };                 // the scale of c02 (1.18), c03 and c04
export const LOCK2048 = { x: 500, w: 120 };
const STAGE = [210, 150, 1500, 560], SHEET = [340, 140, 560, 660], PL = [585, 430, 70, 370], AX = [619, 230, 2, 560];
const CITY = (() => { const r = K.prng(1611), b = []; for (let i = 0; i < 36; i++) { const x = -520 + i * 29.6 + r() * 6, w = 22 + r() * 20, h = (80 + r() * 210) * (1 - .45 * Math.abs(x) / 520), win = []; for (let cx = 5; cx < w - 6; cx += 8) for (let cy = 8; cy < h - 6; cy += 10) if (r() < .42) win.push([cx, cy, r()]); b.push({ x, w, h, win }); } return b; })();
const at = (ctx, x, y, k, fn) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); };

export default async function c02(Tm, R) {
  const S = { id: '1.01', pre: .35, out: { k: 'cut' },
    draw(ctx, t, s) {
      const r = s.r, g = (ph, row, n) => G(s, ph, row, n), a = s.a;
      const t104 = r('1.04'), t106 = r('1.06'), t107 = r('1.07'), t108 = r('1.08'), t109 = r('1.09'), t110 = r('1.10'), t111 = r('1.11'), t112 = r('1.12'), t115 = r('1.15'), t116 = r('1.16'), t118 = r('1.18');
      const mv = quartIO(span(t, a + .05, a + 1.5)), pK = quartIO(span(t, t107 - .4, t107 + .6)), so = quartIO(span(t, t111 + .55, t111 + 1.45));
      const m1 = quartIO(span(t, t115 - .65, t115 + .6)), m2 = quartIO(span(t, t116 - .35, t116 + .75)), m3 = quartIO(span(t, t118 - .35, t118 + .75));
      K.ground(ctx, t, { glow: [lerp(lerp(lerp(END_LOCK.x, 1250, pK), 960, so), 700, m1), lerp(END_LOCK.y, 470, mv), 900, .5] });

      // ============================================================ 1.01–1.06 the two jobs
      if (t < t107 + .7) {
        const tTwo = g('two jobs', '1.01'), tSec = g('secrets', '1.02'), tProve = g('prove', '1.03'), tYB = g('your bank', '1.03'), tReally = g('really', '1.03');
        const tBreak = t104, tBoth = g('both jobs', '1.04'), tCop = g('copied', '1.05'), tRead = g('read', '1.05'), tPage = g('bank page', '1.06'), tUpd = g('update', '1.06'), tPass = g('pass', '1.06');
        const lx = 960, ly = lerp(END_LOCK.y, 320, mv), lw = lerp(END_LOCK.w, 230, mv), lift = expoIn(span(t, t107 - .6, t107 + .1));
        const drop = back(span(t, tBoth - .05, tBoth + .5)), cu = expoIn(span(t, tBoth - .05, tBoth + .6)), fallL = expoIn(span(t, t107 - .65, t107));
        const ex = 640, ey = 570 + 40 * drop + 760 * fallL, sx = 1280, sx2 = 1560, sy = 570 + 40 * drop, mo = quartIO(span(t, t107 - .3, t107 + .6));
        // chains (they grow out of the lock; on "both" they let go and fall)
        const cL = [lx - lw * .4, ly + lw * .38 - lift * 700], cR = [lx + lw * .4, ly + lw * .38 - lift * 700];
        if (cu < 1) {
          B.chain(ctx, lerp(cL[0], ex - 170, cu), lerp(cL[1], ey + 260, cu), ex, ey - 84, expoOut(span(t, tTwo - .15, tTwo + .55)), { a: 1 - span(cu, .5, 1), sag: 26 + 60 * cu });
          B.chain(ctx, lerp(cR[0], sx + 170, cu), lerp(cR[1], sy + 260, cu), sx, sy - 77, expoOut(span(t, tTwo - .03, tTwo + .67)), { a: 1 - span(cu, .5, 1), sag: 26 + 60 * cu });
        }
        // the lock
        if (lift < 1) K.lockAlone(ctx, t, lx, ly - lift * 700, lw, { ground: false, open: span(t, tBreak + .02, tBreak + .6), pull: -lw * .04 * bump(t, tBreak - .24, .26), lit: 1 - .25 * span(t, tBreak + .2, tBreak + .9), dust: lift < .02 });
        // left: the secret
        if (fallL < 1) {
          at(ctx, ex, ey - 84, back(span(t, tSec - .32, tSec + .15)), () => B.envelope(ctx, t, ex, ey, 260, { rot: -.06 * drop, open: span(t, tCop - .15, tCop + .4), letter: span(t, tCop + .08, tCop + .7), read: span(t, tRead - .1, tRead + .4), lockFall: span(t, tBoth, tBoth + .7) }));
          const rdA = span(t, tRead - .05, tRead + .3);
          caps(ctx, 'SECRET', ex, ey + 128, on(t, tSec) * (1 - rdA), { size: 26, align: 'center', col: P.halo0 }); caps(ctx, 'CAN BE READ', ex, ey + 128, rdA, { size: 26, align: 'center', col: CRIM.hot });
          // the hook's copies come back, small
          caps(ctx, 'COPIED', 150, 388 + 760 * fallL, on(t, tCop), { size: 20 });
          ['see you at 8', 'my new address', 'it’s our secret'].forEach((txt, i) => {
            const u = expoOut(span(t, tCop - .12 + i * .08, tCop + .45 + i * .08)); if (u <= 0) return; const cx = 150 - (1 - u) * 420, cy = 410 + i * 98 + 760 * fallL, rd = span(t, tRead + .1 + i * .07, tRead + .6 + i * .07), fl = span(t, tRead + i * .06, tRead + .7 + i * .06);
            ctx.save(); ctx.globalAlpha = u; ctx.fillStyle = mixHex('#1a2760', '#2b3d86', rd); ctx.beginPath(); ctx.roundRect(cx, cy, 250, 80, 14); ctx.fill(); ctx.strokeStyle = rgba(P.halo0, .25 + .55 * rd); ctx.lineWidth = 1.5; ctx.stroke();
            if (rd < 1) { K.uiBar(ctx, cx + 18, cy + 24, 150, 11, rgba('#a9b2d8', .45 * (1 - rd))); K.uiBar(ctx, cx + 18, cy + 46, 104, 11, rgba('#a9b2d8', .3 * (1 - rd))); }
            T(ctx, txt, cx + 18, cy + 49, { size: 22, weight: 500, col: P.cream, a: rd });
            ctx.save(); ctx.translate(cx + 222, cy + 58 + expoIn(fl) * 420); ctx.rotate(fl * 2.2 * (i % 2 ? 1 : -1)); K.lockIcon(ctx, 0, 0, 28, mixHex(OLD.lit, CRIM.hot, span(fl, 0, .3)), span(fl, 0, .25), 1 - span(fl, .75, 1)); ctx.restore(); ctx.restore();
          });
        }
        // right: the proof (the real sign with the tick, its twin without) → they become the two kinds of lock
        const sA = 1 - span(mo, .3, .7);
        if (sA > 0) {
          const k = lerp(1, 1.17, mo), tw = span(t, t106 + .1, t106 + .5);
          at(ctx, lerp(sx, 1120, mo), lerp(sy, 470, mo), back(span(t, tProve - .3, tProve + .17)) * k, () => B.bankSign(ctx, t, lerp(sx, 1120, mo), lerp(sy, 470, mo), 230, { rot: .05 * drop * (1 - mo), tick: span(t, tReally - .1, tReally + .35), tickFall: span(t, t106 + .05, t106 + .75), a: sA }));
          at(ctx, lerp(sx2, 1560, mo), lerp(sy, 470, mo), back(span(t, tYB - .25, tYB + .22)) * k, () => B.bankSign(ctx, t, lerp(sx2, 1560, mo), lerp(sy, 470, mo), 230, { rot: -.03 * drop * (1 - mo), lit: .5 + .5 * tw, a: sA }));
          caps(ctx, 'PROOF', sx, sy + 122, on(t, tReally) * off(t, t106 + .2), { size: 26, align: 'center', col: P.halo0 });
          // the hook's fake page and fake update, small: both pass
          const mk = 1 - span(t, t107 - .55, t107 - .2);
          at(ctx, sx, 390, back(span(t, tPage - .3, tPage + .2)) * mk, () => B.miniPage(ctx, t, sx, 375 + K.drift(t, 2, 1), 160, 'page', { rot: -.03, pass: span(t, tPass - .05, tPass + .35) }));
          at(ctx, sx2, 390, back(span(t, tUpd - .3, tUpd + .2)) * mk, () => B.miniPage(ctx, t, sx2, 375 + K.drift(t, 2, 4), 160, 'update', { rot: .03, pass: span(t, tPass + .12, tPass + .52) }));
          caps(ctx, 'BOTH PASS AS REAL', (sx + sx2) / 2, sy + 122, on(t, tPass) * off(t, t107 - .2), { size: 26, align: 'center', col: CRIM.hot });
        }
        big2(ctx, [['Two jobs', 0], [', every day', .9]], W / 2, 822, 88, t, tTwo, t104 - .2, { align: 'center' });
        big2(ctx, 'Both jobs fail at once', W / 2, 822, 88, t, tBoth, t107 - .45, { align: 'center', col: CRIM.hot, glow: false });
      }

      // ============================================================ 1.07–1.11 two kinds of old lock
      if (t > t107 - .35 && so < 1) {
        const tKinds = g('two kinds', '1.07'), tOld = g('old lock', '1.07'), tBest = g('best known', '1.08'), tRSA = g('R.S.A.', '1.08'), tHalf = g('more than half', '1.08'), tWeb = g('websites', '1.08');
        const tSecond = g('second', '1.09'), tEll = g('elliptic', '1.09'), tCur = g('curves', '1.09'), tSame = g('same kind', '1.10'), tTrick = g('trick', '1.10');
        const mo = quartIO(span(t, t107 - .3, t107 + .6)), lA = span(mo, .3, .7), mvA = quartIO(span(t, t111 - .05, t111 + .8)), glass = span(t, t110 + .05, t110 + .6) * (1 - span(t, t111 - .1, t111 + .3));
        const ax = lerp(1120, 960, mvA), ay = lerp(470, 440, mvA) + K.drift(t, 2, 3) * (1 - mvA), aw = lerp(270, 330, mvA), bOut = expoIn(span(t, t111 - .1, t111 + .5)), bx = 1560 + 560 * bOut, by = 482 + K.drift(t, 2, 5);
        const eOut = off(t, t111 + .05, .3);
        // the website tiles fly out of the RSA lock and back into it
        for (let i = 0; i < 10; i++) {
          const u = expoOut(span(t, tHalf - .35 + i * .05, tHalf + .3 + i * .05)) * (1 - expoIn(span(t, t109 - .5 + i * .03, t109 - .1 + i * .03))); if (u <= 0) continue;
          const cx = 150 + (i % 5) * 131, cy = 400 + Math.floor(i / 5) * 127, x = lerp(ax - 58, cx, u), y = lerp(ay - 56, cy, u);
          at(ctx, x + 58, y + 56, .2 + .8 * u, () => B.siteTile(ctx, x, y, 116, 112, i < 6 ? span(t, tHalf + .3 + i * .15, tHalf + .7 + i * .15) : 0, clamp(u * 2)));
        }
        // lock A (the square build: RSA)
        const litA = 1 - .5 * span(t, t109 - .2, t109 + .4) * (1 - span(t, t110 - .2, t110 + .3));
        K.padlock(ctx, ax, ay, aw, t, { mark: 'RSA', markA: on(t, tRSA, .5) * (1 - glass), hole: glass < .5, lit: litA, glow: .75 * litA, a: lA * (1 - .68 * glass) * (1 - span(so, 0, .4)), pull: -aw * .5 * span(so, 0, .4) });
        B.gateIcon(ctx, ax, ay + aw * .02, aw * .36, t, glass);
        caps(ctx, 'RSA', ax, ay + aw * .4 + 52, on(t, tRSA) * eOut, { size: 24, align: 'center', col: P.halo0 });
        // lock B (the round build: elliptic curves)
        if (bOut < 1) {
          const litB = .5 + .5 * span(t, t109 - .1, t109 + .4);
          B.lockRound(ctx, bx, by, 250, t, { curve: span(t, tEll - .2, tEll + .9), lit: litB, glow: .75 * span(t, t109 - .1, t109 + .4), a: lA * (1 - .68 * glass), hole: false, curveA: 1 - glass });
          B.gateIcon(ctx, bx, by + 4, 250 * .36, t, glass, .5);
          caps(ctx, 'ELLIPTIC CURVES', bx, by + 125 + 52, on(t, tEll) * eOut, { size: 24, align: 'center', col: P.halo0 });
        }
        // left: one line per sentence
        big2(ctx, 'Two kinds', 150, 430, 130, t, tKinds, t108 - .15); big2(ctx, [['of ', 0], ['old lock', .9]], 150, 560, 130, t, tOld, t108 - .1);
        caps2(ctx, 'THE BEST KNOWN', 156, 196, t, tBest, t109 - .25, { size: 22 }); big2(ctx, 'RSA', 150, 340, 150, t, tRSA, t109 - .2);
        big2(ctx, [['More than half', .9]], 150, 728, 84, t, tHalf, t109 - .2); caps2(ctx, 'OF THE BIG WEBSITES STILL RELY ON IT', 154, 772, t, tWeb, t109 - .2, { size: 20 });
        K.source(ctx, 'SOURCES: ECDSA.COM SCAN, TOP 500 SITES, 20 AUG 2026 (61.6 % RSA) · ARXIV 2606.16473 (56.9 %)', on(t, tWeb + .3) * off(t, t109 - .1));
        caps2(ctx, 'THE SECOND KIND', 156, 380, t, tSecond, t110 - .2, { size: 22 }); big2(ctx, 'Elliptic', 150, 500, 130, t, tEll, t110 - .2); big2(ctx, 'curves', 150, 625, 130, t, tCur, t110 - .15);
        big2(ctx, 'The same', 150, 440, 130, t, tSame, t111 - .1); big2(ctx, [['trick', .9]], 150, 570, 130, t, tTrick, t111 - .05); caps2(ctx, 'INSIDE BOTH: A ONE-WAY GATE', 156, 636, t, tTrick + .35, t111, { size: 22 });
      }

      // ============================================================ the panel: lock body → number stage → proof sheet → plinth → the axis of the scale
      if (so > 0) {
        const body = [960 - 165, 440 - 132, 330, 264];
        const rect = lerpRect(lerpRect(lerpRect(lerpRect(body, STAGE, so), SHEET, m1), PL, m2), AX, m3);
        const c0 = mixHex(mixHex(mixHex(OLD.lit, '#101a4a', span(so, .1, .7)), PAPER.lit, span(m1, .2, .8)), '#e4dcc4', m2), c1 = mixHex(mixHex(mixHex(OLD.shade, '#0a1032', span(so, .1, .7)), PAPER.edge, span(m1, .2, .8)), '#8d88a4', m2);
        const push = 1 + .04 * sineIO(span(t, t116 + .8, t118 - .2)) * (1 - m3);
        ctx.save(); ctx.translate(620, 600); ctx.scale(push, push); ctx.translate(-620, -600);
        // ---- 1.16 the city on the plinth
        if (m2 > 0 && m3 < 1) {
          const tInt = g('internet', '1.16'), tSecu = g('security', '1.16'), tRests = g('rests', '1.16'), cu = span(t, tInt - .15, tInt + 1.2), k = 1 - m3;
          ctx.save(); ctx.fillStyle = K.rad(ctx, 620, 800, 520, [[0, rgba(P.halo0, .22 * m2 * k)], [1, rgba(P.halo0, 0)]]); ctx.translate(620, 800); ctx.scale(1, .14); ctx.translate(-620, -800); ctx.beginPath(); ctx.arc(620, 800, 520, 0, 7); ctx.fill(); ctx.restore();
          ctx.save(); ctx.translate(lerp(620, LOCK2048.x, m3), lerp(430, 262, m3)); ctx.scale(k, k); ctx.rotate(.006 * Math.sin(t * .55) + .003 * Math.sin(t * 1.3)); ctx.globalAlpha = 1 - span(m3, .6, 1);
          const sw = 1100 * expoOut(span(cu, 0, .45)); ctx.fillStyle = lin(ctx, 0, -16, 0, 0, [[0, '#2a3a84'], [1, '#131c50']]); ctx.beginPath(); ctx.roundRect(-sw / 2, -16, sw, 16, 4); ctx.fill();
          K.halo(ctx, 0, -90, 620, .16 * span(cu, .3, 1));
          for (const b of CITY) { const d = Math.abs(b.x) / 540, kk = expoOut(span(cu, .1 + d * .5, .5 + d * .5)); if (kk <= 0) continue; const h = b.h * kk; ctx.fillStyle = lin(ctx, 0, -16 - h, 0, -16, [[0, '#1b2a6a'], [1, '#0d1540']]); ctx.fillRect(b.x, -16 - h, b.w, h + 1); for (const [wx, wy, q] of b.win) if (wy < h - 4) { ctx.fillStyle = rgba(q > .8 ? P.core1 : P.halo0, (.45 + .5 * q) * (.72 + .28 * Math.sin(t * (1 + q * 2) + q * 40))); ctx.fillRect(b.x + wx, -16 - h + wy, 4, 5); } }
          ctx.restore();
          caps(ctx, 'THE INTERNET’S SECURITY', 620, 180, on(t, tSecu) * off(t, t118 - .25), { size: 22, align: 'center', col: P.cream });
          const la = on(t, tRests) * off(t, t118 - .25); if (la > 0) { ctx.strokeStyle = rgba(P.halo0, .6 * la); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(662, 600); ctx.lineTo(662 + 34 * la, 600); ctx.stroke(); caps(ctx, 'ASSUMED · NEVER PROVEN', 708, 608, la, { size: 20, col: P.halo0 }); }
          const ya = span(t, tRests - .2, tRests + .5) * off(t, t118 - .1, .4); if (ya > 0) { ctx.save(); ctx.globalAlpha = ya; K.du(ctx, 792 + 30 * (1 - expoOut(ya)), 800, 82 * (1 + .006 * Math.sin(t * 1.9)), { pose: 'look', view: 'back', back: .6, look: .8 + .1 * Math.sin(t * .5), dir: -1 }); ctx.restore(); }
        }
        // ---- the panel itself
        const pa = 1 - span(m3, .7, 1);
        B.panel(ctx, rect, { c0, c1, radius: lerp(lerp(33, 14, so), 4, m1), rim: rgba(OLD.base, .9 * span(so, .3, .8) * (1 - m1)), a: span(so, 0, .25) * pa, shadow: 1 - m2 });
        // ---- 1.12–1.14 inside the stage
        B.inRect(ctx, STAGE, rect, span(so, .55, 1) * (1 - span(m1, 0, .45)), () => {
          const tMul = g('Multiply', '1.12'), tTwoN = g('two', '1.12'), tFlow = g('your phone', '1.12'), tInst = g('instant', '1.12'), tBack = g('backwards', '1.13'), tScan = g('from the result', '1.13'), tClosed = g('closed', '1.14');
          const ADV = 31, x1 = 300, x2 = 1000, xn = 340, yR = 340, yN = 600, NW = 40 * ADV, RW = 20 * ADV, colA = '#f2b632', colB = P.cream, colN = '#f8dc8c';
          caps(ctx, 'PRIME', x1, 258, on(t, tMul), { size: 20, col: colA }); caps(ctx, 'PRIME', x2, 258, on(t, tTwoN), { size: 20, col: colB });
          const hide = (i) => span(t, tBack + .25 + i * .012, tBack + .55 + i * .012);
          B.digitRow(ctx, B.PRIMES.p, x1, yR, 54, ADV, colA, (i) => span(t, tMul + i * .014, tMul + .3 + i * .014) * (1 - hide(i)));
          B.digitRow(ctx, B.PRIMES.q, x2, yR, 54, ADV, colB, (i) => span(t, tTwoN + i * .014, tTwoN + .3 + i * .014) * (1 - hide(i)));
          if (t > tBack) { B.digitRow(ctx, B.PRIMES.p, x1, yR, 54, ADV, rgba('#a9b2d8', .55), (i) => hide(i), () => '?'); B.digitRow(ctx, B.PRIMES.q, x2, yR, 54, ADV, rgba('#a9b2d8', .55), (i) => hide(19 - i), () => '?'); }
          T(ctx, '×', 960, yR + 2, { size: 60, serif: true, col: P.cream, align: 'center', a: on(t, tTwoN + .2) });
          // the two colours flow into the third
          const fl = bump(t, tFlow - .1, 1.5); if (fl > 0) for (const [xx, col] of [[x1, colA], [x2, colB]]) { ctx.fillStyle = lin(ctx, 0, yR + 14, 0, yN - 50, [[0, rgba(col, .34 * fl)], [1, rgba(colN, .1 * fl)]]); ctx.beginPath(); ctx.moveTo(xx, yR + 14); ctx.lineTo(xx + RW, yR + 14); ctx.bezierCurveTo(xx + RW, 450, xn + NW, 450, xn + NW, yN - 50); ctx.lineTo(xn, yN - 50); ctx.bezierCurveTo(xn, 450, xx, 450, xx, yR + 14); ctx.fill(); }
          B.digitRow(ctx, B.PRIMES.n.padStart(40, '0'), xn, yN, 62, ADV, colN, (i) => span(t, tFlow + .2 + i * .015, tFlow + .45 + i * .015));
          caps(ctx, 'THE RESULT', xn, yN + 56, on(t, tFlow + .7), { size: 20 });
          // the arrow (down = multiply, up = go backwards)
          const aa = on(t, tFlow - .15) * off(t, tClosed + .1), ang = Math.PI * quartIO(span(t, tBack - .12, tBack + .55));
          if (aa > 0) { ctx.save(); ctx.globalAlpha = aa; ctx.translate(960, 462); ctx.rotate(ang); ctx.strokeStyle = P.halo0; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(0, -52); ctx.lineTo(0, 52); ctx.moveTo(-22, 28); ctx.lineTo(0, 52); ctx.lineTo(22, 28); ctx.stroke(); ctx.restore(); }
          caps(ctx, 'EASY · AN INSTANT', 1004, 471, on(t, tInst) * off(t, tBack - .15), { size: 24, col: P.halo0 }); caps(ctx, 'BACKWARDS', 1004, 471, on(t, tBack) * off(t, tClosed - .1), { size: 24, col: P.cream });
          // the search beam along the result: candidates flicker in the two rows above and vanish
          const tau = t - tScan, ba = on(t, tScan, .5) * (1 - span(t, tClosed - .6, tClosed - .1));
          if (ba > 0) {
            const ph = 2.5 * tau - .19 * tau * tau, pos = .5 - .5 * Math.cos(ph), bxm = xn + NW * pos;
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, bxm - 40, 0, bxm + 40, 0, [[0, rgba(P.halo0, 0)], [.5, rgba(P.core1, .5 * ba)], [1, rgba(P.halo0, 0)]]); ctx.fillRect(bxm - 40, yN - 74, 80, 100); ctx.fillStyle = rgba(P.core0, .9 * ba); ctx.fillRect(bxm - 1.5, yN - 250, 3, 276); ctx.restore();
            const fr = Math.floor(t * 11), idx = Math.floor(pos * 19.99);
            for (const xx of [x1, x2]) for (let k2 = -1; k2 <= 1; k2++) { const i = idx + k2; if (i < 0 || i > 19) continue; const d = Math.abs(Math.floor(Math.sin(fr * 12.9898 + i * 78.233 + xx) * 43758.5453)) % 10; T(ctx, String(d), xx + i * ADV + ADV / 2, yR, { size: 54, serif: true, col: P.cream, align: 'center', a: ba * (k2 ? .45 : .95) }); }
          }
          // the gate drops in front of the two numbers
          const gu = span(t, tClosed - .22, tClosed + .06);
          if (gu > 0) { const gy = -270 * (1 - expoIn(gu)) - 12 * bump(t, tClosed + .06, .24), gc = mixHex(OLD.base, P.night1, .22); ctx.save(); ctx.translate(0, gy); ctx.fillStyle = gc; for (let x = 262; x <= 1660; x += 46.6) ctx.fillRect(x, 238, 9, 160); ctx.fillStyle = lin(ctx, 0, 222, 0, 240, [[0, OLD.lit], [1, OLD.shade]]); ctx.beginPath(); ctx.roundRect(250, 222, 1420, 16, 5); ctx.fill(); ctx.beginPath(); ctx.roundRect(250, 392, 1420, 18, 5); ctx.fill(); ctx.restore(); }
        });
        // ---- 1.15 the proof sheet with the missing last line
        B.inRect(ctx, SHEET, rect, span(m1, .6, 1) * (1 - span(m2, 0, .4)), () => {
          const tNob = g('nobody', '1.15');
          T(ctx, 'PROOF', 384, 200, { size: 18, weight: 600, col: PAPER.ink2, spacing: .2 }); ctx.fillStyle = rgba(PAPER.ink, .5); ctx.fillRect(384, 216, 472, 2);
          T(ctx, 'Claim: the way back', 384, 280, { size: 42, serif: true, col: PAPER.ink }); T(ctx, 'is too hard.', 384, 328, { size: 42, serif: true, col: PAPER.ink });
          for (let i = 0; i < 4; i++) { const k = span(t, t115 - .1 + i * .14, t115 + .3 + i * .14); T(ctx, `${i + 1}.`, 384, 412 + i * 50, { size: 28, serif: true, col: PAPER.ink2, a: k }); ctx.fillStyle = rgba(PAPER.ink2, .32); ctx.fillRect(424, 396 + i * 50, 420 * [1, .86, .94, .7][i] * k, 10); }
          const bu = on(t, tNob, .5), pl = .5 + .5 * Math.sin(t * 3.4); ctx.setLineDash([12, 9]); ctx.strokeStyle = rgba(mixHex(PAPER.ink2, '#b8860b', bu), .6 + .4 * bu * pl); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(384, 610, 472, 96, 8); ctx.stroke(); ctx.setLineDash([]);
          T(ctx, 'THE LAST LINE IS MISSING', 620, 667, { size: 19, weight: 600, col: '#b8860b', align: 'center', spacing: .16, a: bu });
          T(ctx, '∎', 836, 768, { size: 34, serif: true, col: rgba(PAPER.ink2, .3) });
        });
        ctx.restore();
        // ---- type beside the panel
        const tMul = g('Multiply', '1.12'), tInst = g('instant', '1.12'), tGoB = g('go backwards', '1.13'), tWay = g('way back', '1.14'), tEver = g('ever', '1.15'), tProven = g('proven', '1.15'), tBet = g('bet', '1.16'), tHard = g('too hard', '1.16'), tAny = g('anyone', '1.17');
        big2(ctx, [['Multiply', 0], [': an instant', .9]], W / 2, 814, 88, t, tMul, tGoB - .25, { align: 'center' });
        big2(ctx, 'Now go backwards', W / 2, 814, 88, t, tGoB, tWay - .3, { align: 'center' });
        big2(ctx, [['Practically ', 0], ['impossible', .9]], W / 2, 814, 92, t, tWay, t115 - .5, { align: 'center' });
        big2(ctx, 'Never', 1030, 450, 150, t, tEver, t116 - .3); big2(ctx, [['proven', .9]], 1030, 600, 150, t, tProven, t116 - .25);
        big2(ctx, [['A bet', .9]], 1270, 440, 170, t, tBet, t118 - .3); caps2(ctx, 'THAT THIS IS TOO HARD', 1278, 500, t, tHard, t118 - .3, { size: 22 }); big2(ctx, 'For anyone.', 1270, 630, 96, t, tAny, t118 - .25);
      }

      // ============================================================ 1.18 the scale
      if (m3 > 0) {
        const tClose = g('how close', '1.18'), tPub = g('in public', '1.18'), tBrk = g('breaking', '1.18'), la = span(m3, .55, 1);
        const Y = K.ladder(ctx, t, { ...LAD, lo: 768, hi: 2100, a: la, marker: 829, markerA: back(on(t, tClose, .5)), marks: [{ bits: 2048, label: '2048', sub: 'YOUR BANK’S LOCK', a: on(t, tBrk - .5) }] });
        K.padlock(ctx, LOCK2048.x, Y(2048) + K.drift(t, 1.5, 4), LOCK2048.w, t, { glow: .8, a: span(m3, .5, 1) });
        caps2(ctx, 'THE PUBLIC RECORD', LAD.x + 44, Y(829) + 8, t, tPub, null, { size: 20, col: P.halo0 });
        big2(ctx, [['?', .9]], LAD.x + 60, 590, 300, t, tBrk);
        big2(ctx, 'How close', 1000, 470, 150, t, tClose); caps2(ctx, 'HAS ANYONE COME, IN PUBLIC, TO BREAKING ONE', 1008, 536, t, tPub, null, { size: 22 });
      }
    } };
  return [S];
}
