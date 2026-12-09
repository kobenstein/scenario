// Film 87 · c08 (B3) E.10–E.24 + C5: if the job you already have disappears · wage insurance · Hyman + C5 · the three things in other hands.
// S1 'E.10' (pre .35) starts on seamE10 (the dark office, YOUR window lit) · the light flickers and goes out on "disappears" · the lobby door
//    opens cold, you walk out towards the gate (E.11)                                                    carrier: PORTAL through the gate →
// S2 'E.12' OLD PAY vs THE NEXT JOB (the gap, rose) · you hold out: MONTHS WITHOUT WORK tick (E.12) · the POLICY: Wage insurance (E.13)
//    · E.14 (wow) the next job lights again, HALF THE GAP fills gold, the CAP drops, the months become the 24 cells of UP TO 2 YEARS
//    · E.15 the bars thin into lines: the earnings after a layoff (illustration), with insurance the line climbs back sooner, LASTING LOSS
//    carrier: PULL (the whole chart shrinks into the figure on the study's first page) →
// S3 'E.16' BEN HYMAN name card + the study (NBER W32464) · E.17 the forum stage card SIEPR · STANFORD · 12 NOV 2026 opens into the C5 plate,
//    folds back into it · E.18 the card splits into two result cards: BACK TO WORK FASTER ✓ · PAID FOR ITSELF ✓
//    carrier: PORTAL into PAID FOR ITSELF →
// S4 'E.19' the RTAA line (LAID-OFF WORKERS 50+), people walk it through a door · 1 JULY 2022 · NO NEW CASES: the door closes
//    carrier: PORTAL into the closed door →
// S5 'E.20' the upright K: CONTRACT · FIRST JOB · INSURANCE ride the lower arm (E.20-E.22) · E.23 each hangs on a pay stub: ALL THREE NEED
//    A JOB · E.24 the arm keeps sliding, braked: SLOWER · NOT STOPPED · E.25 you under the arm, ? → HARD CUT (mid-roll 3) → c09 F.01 starts
//    with the machine disc on the place and size of the ?
import * as K from '../lib/f87_kit.mjs';
import { seamE10, YOUR_WIN } from '../lib/f87_seams.mjs';
import { clipPlate } from './clips.mjs';
import { glowLine, cutPts, curve, cam, camRect, card, hand, monthCells, miniStub } from '../lib/f87_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV, PAPER } = K;

// the ? of E.24 (c09 F.01 opens the power bill on exactly this place and size): exported for c09
export const QMARK = { x: 1440, y: 600, size: 230 };

export default async function c08(Tm, R) {
  // ================================================================ S1 the office at night, the light goes out, you walk out
  const GATE = { x: 1430, y: 800, h: 250 };
  const camS1 = (t, s) => { const tD = s.w('disappears'); const u = sineIO(span(t, tD + .25, s.b + .6)), l = Math.max(0, t - s.a), l2 = Math.min(l, 2.2); return { z: 1 + .035 * l2 + .012 * l + .1 * u, dx: -150 * u - 14 * l2, dy: -30 * u + 6 * l2 }; };   // linear from the seam frame on: never still
  const S1 = { id: 'E.10', pre: .35,
    out: { k: 'portal', lead: .55, dur: 1.25, radius: 4, win: (t, s) => { const c = camS1(t, s), w = GATE.h * .48; return camRect([GATE.x - w / 2, GATE.y - GATE.h, w, GATE.h], 1150, 640, c.z, c.dx, c.dy); } },
    draw(ctx, t, s) {
      const tD = s.w('disappears'), tDg = s.w('danger'), c = camS1(t, s);
      ctx.save(); cam(ctx, 1150, 640, c.z, c.dx, c.dy);
      const lit = (1 - span(t, tD + .05, tD + .32)) * (1 - .6 * bump(t, tD - .34, .14) - .4 * bump(t, tD - .14, .1));
      const b = seamE10(ctx, t, lit);
      const wv = b.win[YOUR_WIN]; if (wv && lit > 0) K.halo(ctx, wv[0] + wv[2] / 2, wv[1] + wv[3] / 2, 90, .35 * lit * span(t, s.a, s.a + .6) * (.8 + .2 * Math.sin(t * 2.3)), P.halo0, P.core1);   // your window breathes (0 on the seam frame)
      // after the light is out: a faint path from the door to the gate, the lobby door opens cold, the gate opens
      const after = span(t, tD + .3, tD + 1.2);
      if (after > 0) {
        ctx.save(); ctx.globalAlpha *= after; ctx.fillStyle = K.lin(ctx, 960, 0, GATE.x + 200, 0, [[0, rgba('#7f93d6', .0)], [.3, rgba('#7f93d6', .18)], [1, rgba('#7f93d6', .05)]]); ctx.fillRect(900, 800, GATE.x + 260 - 900, 3); ctx.restore();
        const [dx, dy, dw, dh] = b.door, op = span(t, tD + .5, tD + 1.2);
        ctx.fillStyle = mixHex('#0b1130', BLUE.lit, .55 * op); ctx.fillRect(dx + dw * (1 - op) * .5, dy, dw * op, dh); K.halo(ctx, dx + dw / 2, dy + dh / 2, 150, .3 * op, BLUE.base, BLUE.core);
      }
      K.door(ctx, t, GATE.x, GATE.y, GATE.h, { open: span(t, tDg - .3, tDg + .9), cool: true, a: span(t, tD + .2, tD + 1) });
      // you: out of the lobby, walking to the gate
      const t0 = tD + 1.0, walk = Math.max(0, t - t0), x = 960 + 150 * (walk - .35 * (1 - Math.exp(-walk / .35)));
      const yu = span(t, t0 - .2, t0 + .3);
      if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, x, 802, 96, { pose: 'walk', walk: x / 26, dir: 1 }); ctx.restore(); }
      ctx.restore();
    } };

  // ================================================================ S2 the next job pays less · wage insurance · half the gap · the line
  const X0 = 300, LO = 900, LN = 580, YO = 300, YN = 440, BH = 56, HALF = (LO - LN) / 2;
  const FIG = [1060, 340, 520, 292.5];   // 16:9, so the pull has no jump   // the figure box on the study's page in S3 (the pull lands here)
  const S2 = { id: 'E.12', out: { k: 'pull', lead: .6, dur: 1.6, win: FIG, radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tNx = s.w('next job'), tLs = s.w('less'), tHo = s.w('hold out'), tMo = s.w('months'), t13 = s.r('E.13'), tWi = s.w('Wage insurance'), tMom = s.w('moment');
      const t14 = s.r('E.14'), tHalf = s.w('half'), tGap = s.w('gap'), tCap = s.w('cap'), tTwo = s.w('two years'), t15 = s.r('E.15'), tLay = s.w('layoff'), tLast = s.w('lasting');
      K.ground(ctx, t, { glow: [lerp(900, 1000, sineIO(span(t, a, s.b))), 520, 1000, .45] });
      ctx.save(); const z = 1 + .03 * sineIO(span(t, a, s.b)) + .004 * (t - a); cam(ctx, 960, 480, z, -3 * (t - a), 0);
      const L = sineIO(span(t, t15 - .1, t15 + .8));                // the bars thin into lines (E.15)
      const bh = lerp(BH, 6, L), fadeE = 1 - span(t, t15 - .1, t15 + .5);
      // --- the two bars
      const ou = expoOut(span(t, a + .05, a + .9)), nu = expoOut(span(t, tNx - .1, tNx + .7));
      const decl = span(t, tHo - .1, tHo + .4) * (1 - span(t, t14 - .05, t14 + .4));    // you hold out: the offer dims, then you take it
      const bar = (x, y, len, col, al) => { if (len <= 1 || al <= 0) return; ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = K.lin(ctx, x, 0, x + len, 0, [[0, mixHex(col, P.night1, .35)], [1, col]]); ctx.beginPath(); ctx.roundRect(x, y + (BH - bh) / 2, len, bh, Math.min(6, bh / 2)); ctx.fill(); K.halo(ctx, x + len, y + BH / 2, BH * 1.3, .3, col, P.core0); ctx.restore(); };
      bar(X0, YO, LO * ou, BLUE.lit, 1 - .55 * L);
      bar(X0, YN, LN * nu, K.armCol(.15 * span(t, t14, t14 + .6)).lit, 1 - .65 * decl);
      caps(ctx, 'YOUR OLD PAY', X0, YO - 18, span(t, a + .2, a + .8) * fadeE, { size: 21, col: BLUE.lit });
      caps(ctx, 'THE NEXT JOB', X0, YN - 18, span(t, tNx, tNx + .5) * fadeE, { size: 21, col: BLUE.lit });
      // the gap (the one rose accent of the picture)
      const gu = span(t, tLs - .15, tLs + .45) * fadeE;
      if (gu > 0) {
        ctx.save(); ctx.globalAlpha *= gu; ctx.strokeStyle = rgba(LOSS.hot, .85); ctx.lineWidth = 2.5; ctx.setLineDash([9, 8]); ctx.lineDashOffset = -t * 12;
        ctx.beginPath(); ctx.roundRect(X0 + LN + 4, YN, (LO - LN - 4) * expoOut(gu), BH, 6); ctx.stroke(); ctx.restore();
        caps(ctx, 'THE GAP', X0 + LN + 26, YN + BH + 40, gu * (1 - span(t, tHalf - .2, tHalf + .2)), { size: 21, col: LOSS.hot });
      }
      // --- you, at the right: turn away (hold out), wait, turn back and take the job
      const you = span(t, a + .4, a + 1.1) * (1 - span(t, t15 - .2, t15 + .4));
      if (you > 0) { ctx.save(); ctx.globalAlpha *= you; const away = decl > .5; K.halo(ctx, 1560, 720, 170, .22, P.halo0, P.core1); K.du(ctx, 1560, 782, 128, { pose: t > tMom - .2 && t < t14 ? 'look' : 'stand', dir: away ? 1 : -1, look: .6 * span(t, tWi - .2, tWi + .5) }); ctx.restore(); }
      // --- months go by: MONTHS WITHOUT WORK (8 cells) → the 24 cells of UP TO 2 YEARS (E.14)
      const mo = span(t, tMo - .4, tMo + .1), toYr = quartIO(span(t, tTwo - .45, tTwo + .35)), stop = tWi + .1;
      const yrA = (1 - span(t, t15 + .2, t15 + .9));
      if (mo > 0 && yrA > 0) {
        ctx.save(); ctx.globalAlpha *= yrA;
        const cw0 = 74, g0 = 14, cw1 = 37, g1 = 7, y0 = 600;
        caps(ctx, 'MONTHS WITHOUT WORK', X0, y0 - 18, mo * (1 - toYr), { size: 21 });
        caps(ctx, 'UP TO 2 YEARS', X0, y0 - 18, toYr, { size: 21, col: GOLD.lit });
        const lit0 = (i) => span(Math.min(t, stop), tMo + i * .32, tMo + i * .32 + .2);
        const sweep = (i) => span(t, tTwo + .1 + i * .025, tTwo + .25 + i * .025);
        for (let i = 0; i < 24; i++) {
          const x = lerp(X0 + i * (cw0 + g0), X0 + i * (cw1 + g1), toYr), w = lerp(cw0, cw1, toYr), ap = i < 8 ? span(mo * 9, i, i + 1.5) : toYr * span(toYr * 30, i - 8, i - 4);
          if (ap <= 0) continue; const lb = (1 - toYr) * lit0(i), lg = sweep(i);
          ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = mixHex(mixHex('#1d2860', '#5a6aa8', lb), GOLD.base, lg); ctx.beginPath(); ctx.roundRect(x, y0, w, 54, 5); ctx.fill();
          if (lg > .05) K.halo(ctx, x + w / 2, y0 + 27, 50, .2 * lg, GOLD.base, P.core0);
          if (toYr < .5 && i < 8) T(ctx, String(i + 1), x + w / 2, y0 + 35, { size: 22, weight: 600, align: 'center', col: lb > .5 ? P.night0 : INK.sub, a: 1 - toYr * 2 });
          ctx.restore();
        }
        if (toYr > 0) { [[0, 'YEAR 1'], [12, 'YEAR 2']].forEach(([i, l]) => caps(ctx, l, X0 + i * (cw1 + g1), y0 + 88, span(t, tTwo + .2 + i * .025, tTwo + .6 + i * .025), { size: 18 })); }
        ctx.restore();
      }
      // --- the policy (E.13), then it flies into the gap (E.14)
      const pu = span(t, tWi - .3, tWi + .5), fly = quartIO(span(t, t14 + .1, tHalf + .1));
      if (pu > 0 && fly < 1) {
        const gx = X0 + LN + HALF / 2, gy = YN + BH / 2, k = lerp(1, .12, fly), px = lerp(1240, gx - 240 * k, fly), py = lerp(150, gy - 220 * k, fly);
        ctx.save(); ctx.globalAlpha *= 1 - span(fly, .75, 1); ctx.translate(px, py); ctx.scale(k, k);
        const d = K.doc(ctx, t, { x: 0, y: 0, w: 480, h: 440, u: pu, head: 'POLICY', title: 'Wage insurance', lines: [null, null, null, null, null], size: 24, marks: [{ line: 0, u: span(t, tMom - .2, tMom + .4) }, { line: 1, u: span(t, tMom, tMom + .5), to: .7 }], seed: 3 });
        ctx.restore();
      }
      // --- E.14: half the gap fills gold · the cap · (the 2-year band above)
      const hu = expoOut(span(t, tHalf - .05, tHalf + .7));
      if (hu > 0) {
        const gx0 = X0 + LN, len = HALF * hu, gl = 1 - L;
        ctx.save(); ctx.globalAlpha *= gl; ctx.fillStyle = K.lin(ctx, gx0, 0, gx0 + len, 0, [[0, GOLD.deep], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(gx0, YN + (BH - bh) / 2, Math.max(3, len), bh, 6); ctx.fill(); K.halo(ctx, gx0 + len, YN + BH / 2, 110, .55 * bump(t, tHalf, 1.4) + .2, GOLD.base, GOLD.core); ctx.restore();
        caps(ctx, 'WAGE INSURANCE PAYS HALF THE GAP', gx0, YN + BH + 40, span(t, tHalf + .1, tHalf + .6) * fadeE, { size: 21, col: GOLD.lit });
        const cu = back(span(t, tCap - .15, tCap + .55)), cx = gx0 + HALF + 26;
        if (cu > 0) { ctx.save(); ctx.globalAlpha *= clamp(cu) * fadeE; ctx.strokeStyle = GOLD.lit; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.moveTo(cx, YN - 70); ctx.lineTo(cx, YN - 70 + (BH + 100) * cu); ctx.stroke(); ctx.restore(); caps(ctx, 'CAP · $10,000', cx + 16, YN - 46, span(t, tCap, tCap + .5) * fadeE, { size: 21, col: GOLD.lit }); }
      }
      K.source(ctx, 'RTAA (U.S. WAGE INSURANCE) · 50 % OF THE PAY GAP · CAP $10,000 · UP TO 2 YEARS · U.S. DEPT. OF LABOR · CBO, FEB 2026', span(t, tHalf, tHalf + .6) * fadeE);
      // --- E.15: earnings after a layoff (illustration): the dashed old level, without insurance the line stays low, with it climbs back
      if (L > 0) {
        const XE = 1600, YM = (YO + YN) / 2 + BH / 2, yO = YO + BH / 2, yN = YN + BH / 2, lu = expoOut(span(t, t15 + .2, tLay + 1.6));
        glowLine(ctx, [[X0 + LO, yO], [lerp(X0 + LO, XE, L), yO]], BLUE.lit, 3, .5, { dash: [10, 10] });
        const without = curve([[X0 + LN, yN], [1000, yN - 4], [1250, yN - 18], [XE, yN - 34]]), withI = curve([[X0 + LN, YM], [960, YM - 26], [1130, yO + 26], [1360, yO + 8], [XE, yO + 4]]);
        glowLine(ctx, cutPts(without, lu), BLUE.lit, 5, 1, { dash: [12, 10] }); glowLine(ctx, cutPts(withI, lu), GOLD.base, 6);
        caps(ctx, 'BEFORE THE LAYOFF', XE - 250, yO - 22, L, { size: 19, col: BLUE.lit });
        caps(ctx, 'WITH WAGE INSURANCE', 1130, yO + 72, span(lu, .6, .9), { size: 19, col: GOLD.lit });
        caps(ctx, 'WITHOUT', XE - 110, yN - 34 + 36, span(lu, .8, 1), { size: 19, col: BLUE.lit });
        ctx.save(); ctx.globalAlpha *= L; ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X0, 620); ctx.lineTo(X0 + (XE - X0) * L, 620); ctx.stroke(); ctx.restore();
        caps(ctx, 'LAYOFF', X0, 656, L, { size: 18 }); caps(ctx, 'YEARS AFTER →', XE, 656, L, { size: 18, align: 'right' }); caps(ctx, 'EARNINGS · ILLUSTRATION', X0, 200, L, { size: 20 });
        const lo = span(t, tLast - .1, tLast + .6);
        if (lo > 0) { ctx.save(); ctx.globalAlpha *= lo; ctx.fillStyle = rgba(LOSS.body, .28); ctx.fillRect(XE - 200, yO + 8, 200, yN - 34 - yO - 10); ctx.restore(); caps(ctx, 'LASTING LOSS', XE + 18, (yO + yN) / 2 - 8, lo, { size: 19, col: LOSS.hot }); }
      }
      ctx.restore();
    } };

  // ================================================================ S3 Ben Hyman, the study, the forum, C5, the results
  const STAGE = [640, 250, 640, 400];
  const c5 = () => Tm.clip('C5') || { start: R.C5, end: R.C5 + 8 };
  const S3 = { id: 'E.16', out: { k: 'portal', lead: .5, dur: 1.2, radius: 8, win: [1010, 445, 520, 150] },
    draw(ctx, t, s) {
      const a = s.a, tSt = s.w('studied'), tLo = s.w('laid-off'), tHe = s.w('Here he is'), tSf = s.w('Stanford'), tNo = s.w('November'), C = c5(), t18 = s.r('E.18'), tFa = s.w('faster'), tIt = s.w('itself');
      K.ground(ctx, t, { glow: [960, 500, 1000, .45] });
      const inClip = t > C.start - .05 && t < C.end + .05;
      const m = span(t, C.start - .6, C.start) * (1 - span(t, C.end, C.end + .6));
      const away = quartIO(span(t, tHe - .2, tHe + .9));          // the paper and the name step aside for the stage
      // --- the name card + the study
      const nu = span(t, a + .1, a + .7) * (1 - span(t, tHe - .3, tHe + .3));
      K.nameCard(ctx, 'Ben Hyman', 'ECONOMIST · CALIFORNIA POLICY LAB (UCLA)', 200, 430, nu, { size: 76 });
      caps(ctx, 'STUDIED: LAID-OFF WORKERS WITH WAGE INSURANCE', 176, 560, span(t, tLo - .1, tLo + .5) * nu, { size: 19, col: GOLD.lit });
      if (away < 1) {
        ctx.save(); ctx.translate(900 * away, 0); ctx.globalAlpha *= 1 - span(away, .6, 1);
        const d = K.doc(ctx, t, { x: 1020, y: 170, w: 600, h: 620, u: 1, head: 'NBER WORKING PAPER W32464 · 2024', title: 'Hyman · Kovak · Leive', titleSize: 30, lines: [], seed: 9 });
        // the figure box: the chart of S2 lives here (the pull lands on FIG)
        const [fx, fy, fw, fh] = FIG; ctx.fillStyle = rgba(PAPER.ink, .06); ctx.fillRect(fx, fy, fw, fh); ctx.strokeStyle = rgba(PAPER.ink, .25); ctx.lineWidth = 1.5; ctx.strokeRect(fx, fy, fw, fh);
        ctx.save(); ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip(); ctx.translate(fx, fy); ctx.scale(fw / W, fh / H);
        const yO = YO + BH / 2, yN = YN + BH / 2, YM = (YO + YN) / 2 + BH / 2;
        glowLine(ctx, [[X0, yO], [1660, yO]], PAPER.ink2, 6, .6, { dash: [16, 14] }); glowLine(ctx, curve([[X0 + LN, yN], [1000, yN - 4], [1250, yN - 18], [1660, yN - 34]]), PAPER.ink2, 10, .9, { dash: [18, 14] }); glowLine(ctx, curve([[X0 + LN, YM], [960, YM - 26], [1130, yO + 26], [1360, yO + 8], [1660, yO + 4]]), GOLD.deep, 12);
        ctx.restore();
        ctx.fillStyle = rgba(PAPER.ink2, .28); for (let i = 0; i < 4; i++) ctx.fillRect(1064, 664 + i * 26, 500 * (i % 3 === 2 ? .6 : .95), 9);
        K.mark(ctx, 1064, 676 + 26, 360, 20, span(t, tSt - .1, tSt + .5));
        ctx.restore();
      }
      // --- the forum stage card (E.17): opens into the C5 plate, the plate folds back into it
      const su = span(t, tHe - .1, tHe + .7) * (1 - span(t, t18 - .2, t18 + .4));
      if (su > 0 && !(m >= 1)) {
        const e = expoOut(su), [x, y, w, h] = STAGE;
        ctx.save(); ctx.globalAlpha *= clamp(su * 2.5); ctx.translate(0, (1 - e) * 50);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 16, w, h, 10); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h, [[0, '#0d1538'], [.68, '#1a2560'], [.7, '#2b3570'], [1, '#141c48']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.clip();
        ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, y, 0, y + h * .7, [[0, rgba(P.halo0, .18)], [1, rgba(P.halo0, .04)]]); ctx.beginPath(); ctx.moveTo(x + w * .46, y); ctx.lineTo(x + w * .54, y); ctx.lineTo(x + w * .72, y + h * .7); ctx.lineTo(x + w * .28, y + h * .7); ctx.closePath(); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#2a3470'; ctx.fillRect(x + w * .58, y + h * .48, w * .08, h * .22); ctx.fillStyle = '#323d7c'; ctx.fillRect(x + w * .565, y + h * .47, w * .11, h * .025);
        [.2, .3, .8].forEach((f, i) => { ctx.fillStyle = '#1c2556'; ctx.fillRect(x + w * f, y + h * .6, w * .045, h * .1); });
        K.person(ctx, x + w * .5, y + h * .7, h * .36, { pose: 'stand', dir: 1 });
        ctx.restore();
        ctx.strokeStyle = rgba(P.cream, .55); ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke();
        caps(ctx, 'SIEPR ECONOMIC POLICY FORUM', x, y + h + 44, span(t, tSf - .2, tSf + .4), { size: 22, col: P.cream });
        caps(ctx, 'STANFORD · 12 NOV 2026', x, y + h + 76, span(t, tNo - .2, tNo + .4), { size: 20, col: GOLD.lit });
        ctx.restore();
      }
      if (m > 0) clipPlate(ctx, t, s.T, 'C5', STAGE, m);
      if (inClip && m >= 1) return;
      // --- E.18: the stage card splits into the two results
      const r1 = span(t, t18 - .1, t18 + .7), sp = quartIO(span(t, t18 - .1, t18 + .9));
      if (r1 > 0) {
        card(ctx, t, lerp(960, 660, sp), lerp(450, 520, sp), 520, 150, 'BACK TO WORK FASTER', r1, { check: span(t, tFa - .15, tFa + .35), size: 26, glow: .6 * bump(t, tFa - .1, 1.2), seed: 2 });
        card(ctx, t, lerp(960, 1270, sp), lerp(450, 520, sp), 520, 150, 'PAID FOR ITSELF', r1, { check: span(t, tIt - .15, tIt + .35), size: 26, glow: .6 * bump(t, tIt - .1, 1.2), seed: 3 });
        caps(ctx, 'IN HIS STUDY', 960, 380, span(t, t18, t18 + .6), { size: 21, align: 'center' });
        K.source(ctx, 'HYMAN, KOVAK & LEIVE · NBER WORKING PAPER W32464 · STAND 2024', span(t, t18 + .2, t18 + .8));
      }
    } };

  // ================================================================ S4 RTAA: workers 50+ walk the line through a door · 1 JULY 2022 · NO NEW CASES
  const DOOR4 = { x: 1360, y: 600, h: 250 };
  const S4 = { id: 'E.19', out: { k: 'portal', lead: .5, dur: 1.2, win: [DOOR4.x - DOOR4.h * .24, DOOR4.y - DOOR4.h, DOOR4.h * .48, DOOR4.h] },
    draw(ctx, t, s) {
      const a = s.a, tAm = s.w('America ran'), tFi = s.w('fifty'), tSt = s.w('stopped'), tNc = s.w('new cases');
      K.ground(ctx, t, { glow: [1100, 520, 950, .45] });
      ctx.save(); cam(ctx, 1100, 520, 1 + .04 * sineIO(span(t, a, s.b + 1)));
      const lu = expoOut(span(t, a - .3, tAm + 1.8)), Y = DOOR4.y, pts = [[180, Y], [DOOR4.x, Y]];
      glowLine(ctx, cutPts(pts, lu), K.armCol(.45).lit, 5);
      caps(ctx, 'RTAA · U.S. WAGE INSURANCE', 200, Y - 190, span(t, a + .1, a + .7), { size: 22, col: K.armCol(.5).lit });
      caps(ctx, 'FOR SOME LAID-OFF WORKERS 50+', 200, Y - 156, span(t, tFi - .15, tFi + .4), { size: 22, col: P.cream });
      const close = back(span(t, tSt - .05, tSt + .7)), op = lerp(1, 0, clamp(close)) * span(t, a, a + .5);
      K.door(ctx, t, DOOR4.x, Y, DOOR4.h, { open: op });
      // people walk the line into the door; when it closes, the ones still outside stop
      const tS = tSt + .1;
      [260, 560, 860, 1060].forEach((x0, i) => {
        const run = Math.min(t, tS) - (a - .4), past = Math.max(0, t - tS), x = x0 + 92 * run + (past > 0 ? 92 * .45 * (1 - Math.exp(-past / .45)) : 0);
        if (x > DOOR4.x + 30) return; const inA = 1 - span(x, DOOR4.x - 40, DOOR4.x + 10);
        ctx.save(); ctx.globalAlpha *= inA * span(t, a - .4, a + .3); K.person(ctx, x, Y, 124, past > .5 ? { pose: 'look', look: .3 } : { pose: 'walk', walk: x / 24, dir: 1 }); ctx.restore();
      });
      const nc = span(t, tSt + .1, tSt + .6);
      if (nc > 0) { K.halo(ctx, DOOR4.x, Y, 60, .6 * nc, P.halo0, P.core0); big(ctx, [['1 July 2022', .9]], DOOR4.x + 140, Y - 120, 64, nc); caps(ctx, 'NO NEW CASES', DOOR4.x + 144, Y - 74, span(t, tNc - .15, tNc + .4), { size: 22, col: P.cream }); }
      ctx.restore();
      K.source(ctx, 'RTAA IS PART OF TRADE ADJUSTMENT ASSISTANCE · EXPIRED 1 JULY 2022, NO NEW CASES SINCE · CBO, FEB 2026', span(t, tSt, tSt + .6));
    } };

  // ================================================================ S5 the K: three cards on the lower arm, each hangs on a paycheck, the arm keeps sliding · ?
  // (9.12. new ending: E.23 'All three pay only if you have a job' · E.24 'They can slow the K. They cannot stop it.' · E.25 'So what would stop it?')
  const V5 = { ...KV.upright, hy: 450, x: .9, f: 1900 };
  const S5 = { id: 'E.20', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tC = s.w('contract'), tF = s.w('first job'), tI = s.w('insurance policy'), t23 = s.r('E.23'), tJob = s.T.G('job', 0, t23 + .3), t24 = s.r('E.24'),
        tSl = s.T.G('slow', 0, t24 - .05), tCs = s.T.G('cannot stop', 0, t24 - .05), t25 = s.r('E.25'), tSt = s.T.G('stop', 0, t25 - .05);
      K.ground(ctx, t, { glow: [900, 480, 950, .45] });
      const V = { ...V5, f: V5.f * (1 + .035 * sineIO(span(t, a, s.b)) + .006 * (t - a)), x: V5.x + .006 * (t - a) };
      // the lower arm keeps sliding: fast before the cards brake it (E.24 'slow'), slower after, never stops
      const sl0 = .12 + .05 * smooth(span(t, t24 - .6, tSl)), brake = smooth(span(t, tSl, tSl + .8)), slide = sl0 + .045 * brake * (t - tSl > 0 ? Math.min(1, (t - tSl) / 4) : 0) + .012 * Math.max(0, t - tSl);
      const k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide }, fork: .35 });
      const words = [['CONTRACT', tC], ['FIRST JOB', tF], ['INSURANCE', tI]];
      const thr = span(t, tJob - .4, tJob + .5);
      words.forEach(([w, tw], i) => {
        const p = k.low([.2, .54, .88][i]), u = span(t, tw - .25, tw + .45);
        const cx = p[0] + 150, cy = p[1] - 30 + Math.sin(t * 1.3 + i) * 3;
        // E.23: each card hangs on a thin thread from a small pay stub below it (no stub, no card)
        if (thr > 0) {
          const sx = cx + 215, sy = cy + 6;
          K.thread(ctx, cx + 98, cy, sx - 46, sy, thr, { col: P.cream, w: 1.6, tension: .2, t });
          miniStub(ctx, t, sx, sy, 92, { a: thr, seed: i });
        }
        if (u > 0) card(ctx, t, cx, cy, 196, 84, w, u, { size: 23, seed: i + 4, rot: -.03 + .02 * i, glow: .4 * bump(t, tw - .1, 1) });
      });
      caps(ctx, 'ALL THREE NEED A JOB', 1300, 210, span(t, t23, t23 + .5) * (1 - span(t, t24 - .3, t24)), { size: 22 });
      // E.24: the brake is not a stop
      caps(ctx, 'SLOWER', 1300, 210, span(t, tSl - .1, tSl + .4) * (1 - span(t, t25 - .3, t25)), { size: 24, col: P.cream });
      caps(ctx, 'NOT STOPPED', 1300, 248, span(t, tCs - .1, tCs + .4) * (1 - span(t, t25 - .3, t25)), { size: 24, col: LOSS.hot });
      // E.25: you under the lower arm, looking up · the ?
      const yu = expoOut(span(t, t25 - .4, t25 + .5));
      if (yu > 0) { const p = k.low(.55); K.halo(ctx, p[0], p[1] + 110, 190, .3 * yu, P.halo0, P.core1); ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, p[0] - 10, p[1] + 170 + (1 - yu) * 20, 118, { pose: 'look', look: .9 * span(t, t25, t25 + .9) }); ctx.restore(); }
      const qu = span(t, tSt - .2, tSt + .45);
      if (qu > 0) { const dq = -10 * Math.max(0, t - tSt - .45) + 4 * Math.sin(t * 1.7); K.halo(ctx, QMARK.x, QMARK.y - QMARK.size * .35 + dq, 260, (.45 + .1 * Math.sin(t * 2.6)) * qu, GOLD.base, GOLD.core); big(ctx, [['?', .9]], QMARK.x, QMARK.y + dq, QMARK.size, qu, { align: 'center' }); }
    } };
  return [S1, S2, S3, S4, S5];
}
