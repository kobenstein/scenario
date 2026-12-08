// Film 87 · c02 WHAT PULLS IT APART (A.01–A.11 + C1, B1). docs/shots.md rows, docs/MOTION.md grammar; helpers in lib/f87_b1.mjs.
// S1 'A.01' (pre .35) starts on endK (c01's last frame): the ghost bend fades, the bend relaxes, two threads of light pull the arms apart:
//    WHAT PULLS IT APART? · the lower thread runs into your pay stub (A.02)                         carrier: PORTAL into the small stub →
// S2 'A.02' THE PAY STUB: the RAISE line lights (A.02) · 100 business leaders, 54 light up: 54 % CUT OR WILL CUT PAY TO FUND A.I. (A.03)
//    · the RAISE line lifts off as a strip of gold (A.04) · the strip flies into the machine (cyan disc in a flat cabinet); the same clock
//    ticks, more boxes per tick: MORE OUTPUT · SAME HOURS (A.05, wow)                              carrier: IRIS out of the machine disc →
// S3 'A.06' OUTPUT vs HOURS as two bars, no number (A.06 is OPEN until the BLS revision is set: "a lot more" / "barely moved") · the dashed
//    A.I. slice: NOT MEASURED (A.08) · the disc: WHAT A.I. PROMISES (A.09) · the output bar runs on as the GOLD STREAM of growth, it arches
//    over your pay stub without touching it, the stub stays flat (A.10, wow) · name card RACHEL SCHUH (A.11) · C1 (a vertical Short): the
//    name card opens into a 9:16 plate in the middle, after the clip the plate folds back into the stream.
// Hand-over to c03 (A.12): streamSeam(ctx, t) (lib/f87_b1.mjs) = ground + the arched stream; S3 ends on exactly that, out: cut.
import * as K from '../lib/f87_kit.mjs';
import { endK, K4 } from '../lib/f87_seams.mjs';
import { glowLine, stream, streamPts, STREAM_SEAM, vPlate, VRECT, miniStub, strip, cabinet, mixPts, cutPts , kLetterA } from '../lib/f87_b1.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, back, bump, big, caps, GOLD, BLUE, CYAN, PAPER, INK } = K;

// you, as endK places you (under the lower arm of the K4 picture)
const YOU = (() => { const g = K.kGeom(K4.geom), p = cutPts(g.lower, .58).at(-1), s = K.kProj(K4.view)(p[0], p[1]); return [s[0] - 20, s[1] + 150]; })();
const LS = [1470, 742];                                    // where the lower thread ends: your pay stub
const STUBR = [LS[0] - 72, LS[1] - 40, 144, 81];

export default async function c02(Tm, R) {
  // ================================================================ S1 the threads
  const S1 = { id: 'A.01', pre: .35, out: { k: 'portal', lead: .3, dur: 1.05, win: STUBR, radius: 4 },
    draw(ctx, t, s) {
      const a = s.a, tP = s.w('pulls'), tAp = s.w('apart'), tSt = s.r('A.02');
      const rel = 1 - (1 - span(t, a, tP + .2)) ** 2.4, pull = back(span(t, tP - .15, tAp + .75));
      const V = { ...K4.view, f: K4.view.f * (1 + .05 * (1 - (1 - span(t, a, s.b + 1)) ** 2)) };   // the push starts on the seam frame (no hold after endK)
      K.ground(ctx, t, { glow: [960, 520, 950, .45] });
      if (rel < 1) kLetterA(ctx, t, { view: V, a: 1 - rel, geom: { ...K4.geom, bend: 1.05 }, upA: 0, stemA: 0, lowA: .22 + .06 * Math.sin(t * 2.1), glow: .35, warm: .8, dust: 0 });
      const k = kLetterA(ctx, t, { view: V, geom: { climb: .12 + .16 * pull, slide: .12 + .2 * pull, bend: K4.geom.bend * (1 - rel) }, warm: K4.warm * (1 - rel), fork: .35 + .25 * bump(t, tP, 1.2) });
      // the two threads: from the arm ends outwards; the lower one runs into your pay stub
      const ue = k.up(1), le = k.low(1), uu = span(t, tP - .3, tP + .45), lu = span(t, tP - .15, tP + .6);
      K.thread(ctx, ue[0], ue[1], 1530, 150, uu, { col: GOLD.lit, t, tension: .8 });
      const su = expoOut(span(t, tAp - .15, tAp + .5));
      if (su > 0) miniStub(ctx, LS[0], LS[1] + (1 - su) * 40 + K.drift(t, 2, 4), .9, -.04 + .03 * Math.sin(t * 1.4), clamp(su * 2));
      K.thread(ctx, le[0], le[1], LS[0] - 70, LS[1] - 10, lu, { col: BLUE.lit, t, tension: .8 });
      if (su > 0) K.halo(ctx, LS[0], LS[1], 120, .35 * su * (.6 + .4 * bump(t, tSt - .2, 1.2)), P.halo0, P.core1);
      // you stay where you stood and look up at the pull
      K.du(ctx, YOU[0], YOU[1] + K.drift(t, 1.5, 3), 112, { pose: 'look', look: .9 });
      big(ctx, [['What pulls it ', 0], ['apart?', .9]], 160, 300, 76, span(t, tP - .25, tP + .35));
    } };

  // ================================================================ S2 the pay stub, the survey, the strip, the machine
  const CAB = { x: 1330, y: 770, h: 520 };
  const S2 = { id: 'A.02', out: { k: 'iris', lead: .5, dur: 1.3, c: [CAB.x, CAB.y - CAB.h * .58, CAB.h * .14] },
    draw(ctx, t, s) {
      const tR = s.w('raise'), t3 = s.r('A.03'), tHalf = s.w('more than half'), tLead = s.w('leaders'), tTrim = s.w('trimming'), tFund = s.w('fund');
      const t4 = s.r('A.04'), tLift = s.w('raise doesn'), t5 = s.r('A.05'), tSpent = s.w('spent'), tMach = s.w('machines'), tMore = s.w('make more'), tSame = s.w('same hours');
      K.ground(ctx, t, { glow: [lerp(960, 1200, span(t, t5 - .3, t5 + 1)), 500, 980, .45] });
      const m3 = quartIO(span(t, t3 - .15, t3 + .9)), m4 = quartIO(span(t, t4 - .2, t4 + .8)), m5 = quartIO(span(t, t5 - .1, t5 + .9));
      const sx = lerp(lerp(lerp(960, 470, m3), 760, m4), 430, m5), sy = lerp(lerp(lerp(500, 520, m3), 520, m4), 600, m5), sw = lerp(lerp(lerp(600, 460, m3), 560, m4), 470, m5);
      // ---- A.03 the survey: 100 business leaders, 54 light up
      const gu = span(t, t3, t3 + 1.1), gout = quartIO(span(t, t4 - .25, t4 + .6));
      if (gu > 0 && gout < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - gout; ctx.translate(260 * gout, 0);
        caps(ctx, '100 BUSINESS LEADERS', 1010, 222, span(t, tLead - .2, tLead + .3), { size: 20 });
        K.dotGrid(ctx, t, { x: 1010, y: 260, cols: 10, rows: 10, gap: 44, r: 14, n: 54, u: gu, litU: span(t, tHalf - .1, tHalf + 1.7), on: GOLD.lit, off: '#2b3878' });
        K.counter(ctx, t, { x: 1470, y: 440, size: 132, from: 0, to: 54, suffix: ' %', u: span(t, tHalf - .1, tHalf + 1.6), warm: .9 });
        caps(ctx, 'CUT OR WILL CUT PAY', 1476, 500, span(t, tTrim - .15, tTrim + .35), { size: 21, col: GOLD.lit });
        caps(ctx, 'TO FUND A.I.', 1476, 534, span(t, tFund - .15, tFund + .35), { size: 21, col: GOLD.lit });
        ctx.restore();
        K.source(ctx, 'SURVEY OF 866 BUSINESS LEADERS · RESUMEBUILDER · MARCH 2026', span(t, tLead - .2, tLead + .4) * (1 - gout));
      }
      // ---- the pay stub (RAISE lights on "raise"; on the second "raise" the line lifts off as a gold strip)
      const lift = span(t, tLift - .05, tLift + .3), hi = span(t, tR - .1, tR + .45) * (1 - lift), stubA = 1 - .25 * m5;
      const r = K.payStub(ctx, t, { x: sx, y: sy, w: sw, u: 1, a: stubA, sub: 'WEEKLY · YOUR PAY STUB', rows: [['HOURS', '40.00'], ['GROSS PAY', '$1,232.00'], ['RAISE', '+$18.20', hi, Math.max(.001, 1 - lift)], ['TAXES', '−$188.20']], total: ['NET PAY', '$1,043.80'], rot: -.02 });
      if (r.rows[2] && lift > 0) {
        const rr = r.rows[2], lu = expoOut(span(t, tLift, tLift + .9)), hx = rr.x + rr.w / 2 + 30 * lu, hy = rr.y + rr.h / 2 - 110 * lu + K.drift(t, 4, 2) * lu;
        const fu = quartIO(span(t, tSpent - .1, tSpent + 1.05)), slot = [CAB.x, CAB.y - CAB.h * .9];
        const fx = lerp(hx, slot[0], fu), fy = lerp(hy, slot[1], fu) - Math.sin(Math.PI * fu) * 220, fw = lerp(rr.w, 150, fu);
        strip(ctx, fx, fy, fw, -.04 * lu + .25 * Math.sin(Math.PI * fu) + .02 * Math.sin(t * 1.3), 'RAISE', '+$18.20', 1 - span(fu, .9, 1));
        if (fu > .85) K.halo(ctx, slot[0], slot[1], 140, .6 * bump(fu, .85, .3 / 1.05 + .15), GOLD.base, GOLD.core);
      }
      // ---- A.05 the machine: same clock, more boxes per tick
      const cu = expoOut(span(t, t5 - .35, t5 + .6));
      if (cu > 0) {
        const run = span(t, tMach - .2, tMach + .6);
        ctx.save(); ctx.globalAlpha *= cu; ctx.translate(0, (1 - cu) * 70);
        const cb = cabinet(ctx, t, CAB.x, CAB.y, CAB.h, { run });
        if (run > 0) K.halo(ctx, cb.disc[0], cb.disc[1], 420, .55 * bump(t, tMach - .1, 1.6), CYAN.deep, CYAN.body);
        // the conveyor and the boxes (deterministic: one per tick before the machine runs, three per tick after)
        const x0 = cb.out[0] + 10, x1 = 1900, yb = CAB.y - 14, Pd = .8, tb = t5 - .2, v = 150, life = (x1 - x0) / v;
        ctx.fillStyle = rgba('#7f93d6', .35); ctx.fillRect(x0, yb + 22, x1 - x0, 3);
        for (let i = Math.max(0, Math.floor((t - life - tb) / Pd)); i <= Math.floor((t - tb) / Pd); i++) {
          const te = tb + i * Pd, n = te >= tMach ? 3 : 1;
          for (let j = 0; j < n; j++) { const age = t - (te + j * .16); if (age < 0 || age > life) continue; const x = x0 + age * v, al = expoOut(clamp(age / .25)) * (1 - span(x, x1 - 140, x1)); K.icon87(ctx, 'box', x + 18, yb - (1 - expoOut(clamp(age / .25))) * 14, 42, t, { a: al }); }
        }
        // the clock above: the same ticks (a small pulse per tick)
        const tk = ((t - tb) % Pd) / Pd; K.icon87(ctx, 'clock', CAB.x, 170, 86, t, { col: P.cream }); K.halo(ctx, CAB.x, 170, 70, .25 * (1 - tk) * span(t, tb, tb + .3), P.halo0, P.core1);
        caps(ctx, 'SAME HOURS', CAB.x, 240, span(t, tSame - .15, tSame + .35), { size: 20, align: 'center', col: P.cream });
        caps(ctx, 'MORE OUTPUT', 1640, 660, span(t, tMore - .15, tMore + .35), { size: 20, col: GOLD.lit });
        ctx.restore();
        big(ctx, [['More output.', .9]], 160, 250, 70, span(t, tMore - .1, tMore + .4));
        big(ctx, 'Same hours.', 160, 336, 70, span(t, tSame - .1, tSame + .4));
      }
    } };

  // ================================================================ S3 output vs hours → the gold stream → Rachel Schuh → C1
  const BX = 300, BW = 1120, OY = 440, HY = 610, BH = 64, SL = [BX + BW * .64, OY, BW * .36, BH];
  const NAME = [160, 626, 600, 120];
  const S3 = { id: 'A.06', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t6 = s.a, tLot = s.w('a lot more'), t7 = s.r('A.07'), tBar = s.w('barely'), t8 = s.r('A.08'), tHow = s.w('how much'), t9 = s.r('A.09'), tProm = s.w('promises');
      const t10 = s.r('A.10'), tNo = s.w('no extra'), tPay = s.w('paycheck'), t11 = s.r('A.11'), tSchuh = s.w('Rachel'), tGoes = s.w('growth goes'), c = s.T.clip('C1') || { start: s.b - 9, end: s.b - .7 };
      K.ground(ctx, t, { glow: STREAM_SEAM.glow });
      // ---- A.06-A.09 the two bars (no number: the BLS revision of 8 Dec is not set, ampelseite no. 8)
      const a6 = 1 - quartIO(span(t, t10 - .35, t10 + .8));
      if (a6 > 0) {
        ctx.save(); ctx.globalAlpha *= a6;
        const ou = span(t, t6 + .1, tLot + .4), hu = span(t, t7 - .1, t7 + .5), ol = BW * expoOut(ou);
        caps(ctx, 'OUTPUT · WHAT AMERICAN BUSINESSES TURNED OUT', BX, OY - 18, span(ou, 0, .3), { size: 20 });
        if (ou > 0) { ctx.fillStyle = K.lin(ctx, BX, 0, BX + ol, 0, [[0, K.mixHex(GOLD.base, P.night1, .4)], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(BX, OY, Math.max(4, ol), BH, 8); ctx.fill(); K.halo(ctx, BX + ol, OY + BH / 2, 90, .4 * ou, GOLD.base, GOLD.core); }
        big(ctx, [['A lot more', .9]], BX + BW + 30, OY + 50, 60, span(t, tLot - .1, tLot + .4));
        caps(ctx, 'HOURS WORKED', BX + 40, HY - 18, span(hu, 0, .3), { size: 20 }); K.icon87(ctx, 'clock', BX + 12, HY - 26, 34, t, { a: span(hu, 0, .4), col: P.cream });
        if (hu > 0) { const hl = 34 * expoOut(hu) + 3 * Math.sin(t * 1.7); ctx.fillStyle = BLUE.lit; ctx.beginPath(); ctx.roundRect(BX, HY, hl, BH, 8); ctx.fill(); K.halo(ctx, BX + hl, HY + BH / 2, 70, .3 * hu, BLUE.base, BLUE.core); }
        big(ctx, 'Barely moved.', BX + 80, HY + 50, 60, span(t, tBar - .1, tBar + .4));
        // A.08: the A.I. part of the output bar is not measured
        const du8 = span(t, t8 - .1, t8 + .6);
        if (du8 > 0) {
          ctx.save(); ctx.strokeStyle = rgba(P.cream, .9 * du8); ctx.lineWidth = 3; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.roundRect(SL[0], SL[1] - 8, SL[2], SL[3] + 16, 8); ctx.stroke(); ctx.restore();
          ctx.save(); ctx.globalAlpha *= .55 * du8; ctx.fillStyle = P.night1; ctx.fillRect(SL[0] + 3, SL[1], SL[2] - 6, SL[3]); ctx.restore();
          big(ctx, '?', SL[0] + SL[2] / 2, SL[1] + 52, 62, span(t, tHow - .2, tHow + .3), { align: 'center' });
          caps(ctx, 'A.I. SHARE · NOT MEASURED (BLS, BEA)', SL[0], SL[1] - 26, span(t, t8 + .2, t8 + .8), { size: 18, col: P.cream });
        }
        // A.09: exactly what A.I. promises
        const u9 = expoOut(span(t, t9 - .1, t9 + .6));
        if (u9 > 0) {
          K.machine(ctx, 1650, 250, 40, t, { a: u9, think: .5 + .5 * bump(t, tProm - .2, 1.2) });
          glowLine(ctx, [[1650, 296], [SL[0] + SL[2] * .7, SL[1] - 8]], CYAN.body, 2, .5 * u9, { dash: [6, 8] });
          caps(ctx, 'WHAT A.I. PROMISES', 1650, 350, span(t, t9 + .2, t9 + .7), { size: 18, align: 'center' });
          caps(ctx, 'MORE OUTPUT · SAME HOURS', 1650, 380, span(t, tProm - .2, tProm + .3), { size: 20, align: 'center', col: GOLD.lit });
        }
        ctx.restore();
        K.source(ctx, 'BLS · PRODUCTIVITY AND COSTS · NONFARM BUSINESS · Q3 2026 · STAND DEC 2026', span(t, t6 + .3, t6 + .9) * a6);
      }
      // ---- A.10 the gold stream (growth) arches over your pay stub without touching it
      const m = sineIO(span(t, c.start - .7, c.start + .1)), mc = span(t, c.end - .05, Math.min(c.end + .55, s.b - .08));
      const su = span(t, t10 - .45, t10 + 1.7);
      if (su > 0) stream(ctx, t, streamPts(1), { u: expoOut(su), w: 16, a: lerp(1, .35, m * (1 - mc)) });
      caps(ctx, 'GROWTH', 300, 420, span(t, t10 + .1, t10 + .6) * (1 - span(t, t11 - .3, t11 + .2)), { size: 20, col: GOLD.lit });
      const pu = span(t, t10 + .5, t10 + 1.4), off = expoIn(span(t, t11 - .1, t11 + 1.1));
      if (pu > 0 && off < 1) {
        const y = 612 + 520 * off;
        K.payStub(ctx, t, { x: 960, y, w: 360, u: pu, a: 1 - off, sub: 'YOUR PAY STUB', rows: [['GROSS PAY', '$1,232.00'], ['TAXES', '−$188.20']], total: ['NET PAY', '$1,043.80'], rot: -.015 });
        caps(ctx, 'STAYS FLAT', 960, y + 196, span(t, tPay - .2, tPay + .3) * (1 - off), { size: 20, align: 'center', col: BLUE.lit });
        caps(ctx, 'NO EXTRA HOURS', 1580, 420, span(t, tNo - .15, tNo + .35) * (1 - off), { size: 20, col: GOLD.lit });
      }
      // ---- A.11 Rachel Schuh, then C1 opens out of her name card (a vertical Short in a 9:16 plate) and folds back into the stream
      const nu = span(t, tSchuh - .25, tSchuh + .4) * (1 - span(m, 0, .35));
      if (nu > 0) { K.nameCard(ctx, 'Rachel Schuh', 'ECONOMIST · FEDERAL RESERVE BANK OF NEW YORK', 190, 690, nu, { size: 64, sub: 20 }); caps(ctx, 'STUDIES WHERE THE GROWTH GOES', 192, 772, span(t, tGoes - .5, tGoes) * (1 - span(m, 0, .35)), { size: 18, col: GOLD.lit }); }
      if (m > 0 && mc < 1) {
        const fold = [1380, 425, 0, 0], ce = sineIO(mc), r0 = mixPts([NAME.slice(0, 2), NAME.slice(2)], [VRECT.slice(0, 2), VRECT.slice(2)], m);
        const rect = [lerp(r0[0][0], fold[0], ce), lerp(r0[0][1], fold[1], ce), lerp(r0[1][0], fold[2], ce), lerp(r0[1][1], fold[3], ce)];
        vPlate(ctx, t, s.T, 'C1', rect, span(t, c.start + .2, c.start + 1) * (1 - span(t, c.end - .5, c.end)) * span(m, .85, 1));
      }
    } };
  return [S1, S2, S3];
}
