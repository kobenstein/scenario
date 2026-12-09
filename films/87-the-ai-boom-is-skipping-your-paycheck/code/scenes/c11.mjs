// Film 87 · c11 (N3) G.01–G.19 · T.01–T.09 · END: the catch, the missing decision, ask your lawmakers, it follows what you own,
// subscribe 2, the course, you win too, the end screen. Facts: loesung/recherche-loesung-2026-12-09.md (nothing invented; charts without
// numbers are marked ILLUSTRATION in the HUD tag).
// S1 'G.01' (pre .35) starts on exactly seamG01 (the K of light on the plain, you at the knick) · THE CATCH?
//    carrier: IRIS out of the glow at the fork →
// S2 'G.02' question card 1/3 WILL PEOPLE STOP WORKING? · ALASKA: the dividend lands year by year, the employment line stays flat: NO DROP
//    · G.03 TRIAL · $1,000 A MONTH · 3 YEARS: bigger tokens, the hours line takes one small step down: ≈ 1-2 HOURS LESS A WEEK
//    carrier: PULL (the whole picture shrinks into the next question card) →
// S3 'G.04' question card 2/3 WILL THE GOVERNMENT RUN THE COMPANIES? · INTEL: the U.S. stake stays outside the board table: NO BOARD SEAT
//    · NORWAY'S FUND: the votes bar hits a cap at 10 %: MAX 10 % OF VOTES · G.05 a share line climbs and dips: STAKES CAN FALL
//    carrier: PULL into the next question card →
// S4 'G.06' question card 3/3 WILL IT BE ENOUGH TO LIVE ON? → No. · the upright K draws in, a gold plank slides under the lower arm:
//    A FLOOR, NOT A WAGE · G.07 the machine appears on the upper arm, a cyan pulse runs down, the floor rises and lifts the arm a little
//    as the machine grows · G.08 CONTRACT · FIRST JOB · INSURANCE stand on the floor: STILL NEEDED
//    carrier: SLIDE (a light edge wipes in the decision) →
// S5 'G.09' the ballot paper THE DECISION with one empty (dashed) box: the decision IS MISSING · G.10 the machine disc: NO NEW TECHNOLOGY
//    NEEDED ✓ · LAWMAKERS step up, the VOTERS behind them               carrier: PORTAL into the empty box →
// S6 'G.11' timeline: ALASKA 1976 · EARLY (gold) · the GREAT DEPRESSION band and SOCIAL SECURITY 1935 inside it · G.12 the time axis runs
//    on to today: the cost of waiting rises from NOW (illustration): EARLY IS CHEAPER · Early is now      carrier: PORTAL into NOW →
// S7 'G.13' you hold up a small card ONE QUESTION, it opens big: WHEN THE PUBLIC PAYS IN, WHAT DOES IT GET BACK? · G.14 A BILL · OR ·
//    A SHARE · G.15 the share waits as a dashed outline, the bill stays lit: UNTIL VOTERS ASK · IT STAYS A BILL
//    carrier: PULL (the card picture shrinks into the glow at the fork of the K) →
// S8 'G.16' ANCHOR: the K on the plain, you at the knick: CAN THE K STILL BE STOPPED? Yes. · G.17 the K stands up, the stub at the lower
//    arm's end lifts it only a little · G.18 THE K FOLLOWS THE PAYCHECK · G.19 (wow) the machine works on the upper arm, a share token flies
//    from it onto the lower arm, the arm bends up and warms to gold: It follows what you own · T.01 both arms gold, the K steps left, the
//    quiet mark (SUBSCRIBE · THE GOOD TAKEOFF): FOR EVERYBODY · ON BOTH ARMS · T.02 light runs from the upper into the lower arm, the share
//    tokens on it light up · T.03 SUBSCRIBE lights once · T.04-T.06 LEARN HOW THESE FILMS ARE MADE · SOON · WAITLIST · PINNED COMMENT
//    carrier: IRIS out of the glow at the fork →
// S9 'T.07' the upright K alone, lower arm blue · T.08 the machine on the upper arm sends a share token to the lower arm, it bends up and
//    warms · T.09 ANCHOR: the K lies down, both arms gold, you at the knick: You win too · END (last 15 s): one slow pull-back up into the
//    end picture (the K of gold standing on the horizon on the LEFT, you at its foot, dawn), then calm to the end; right half free.
import * as K from '../lib/f87_kit.mjs';
import { seamG01 } from '../lib/f87_seams.mjs';
import { glowLine, cutPts, curve, cam, card, miniStub, dawn } from '../lib/f87_b3.mjs';
import { shareToken, qCard, billChip, seatRow, checkBox, plank } from '../lib/f87_n3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV, PAPER, CYAN } = K;

const fade = (t, a, b, c, d) => span(t, a, b) * (1 - span(t, c, d));
const QC = { x: 960, y: 190, w: 1080, h: 118 };                       // the question card (same place in S2-S4: the pull lands on it)
const QR = [QC.x - 210, QC.y - 118, 420, 236];                        // 16:9 window on the card (pull needs the frame's aspect)
const youK = (ctx, k, look, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look }); ctx.restore(); };
// caps words that rise one by one on their spoken times: words = [[text, time], …]; (x, y) left baseline (or centre with o.align)
function capsWords(ctx, t, words, x, y, size, o = {}) {
  const sp = o.spacing ?? .12, gap = size * .45, ws = words.map(([w]) => K.capsW(w, size, sp)), tot = ws.reduce((q, v) => q + v, 0) + gap * (words.length - 1);
  let xx = o.align === 'center' ? x - tot / 2 : x;
  words.forEach(([w, tw, col], i) => { const u = span(t, tw - .1, tw + .3); if (u > 0) caps(ctx, w, xx, y, u, { size, col: col || o.col || P.cream, spacing: sp, a: o.a }); xx += ws[i] + gap; });
}

export default async function c11(Tm, R) {
  // ================================================================ S1 the anchor: THE CATCH?
  const vG1 = (t, s) => ({ ...KV.ground, f: KV.ground.f * (1 + .05 * sineIO(span(t, s.a, s.b + 1.2))), x: KV.ground.x + K.drift(t, .006, 1) });
  const S1 = { id: 'G.01', pre: .35,
    out: { k: 'iris', lead: .5, dur: 1.7, c: (t, s) => { const F = K.kProj(vG1(t, s))(0, 0); return [F[0], F[1], 30]; } },
    draw(ctx, t, s) {
      if (t <= s.a + 1e-4) { seamG01(ctx, t); return; }          // the seam frame, exactly
      const V = vG1(t, s), tC = s.w('catch');
      K.plain(ctx, t, V, { starA: 1 });
      const k = K.kLetter(ctx, t, { view: V, fork: .4 + .35 * bump(t, tC - .1, 1.4) });
      K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: .35 + .3 * span(t, tC - .2, tC + .7) });
      big(ctx, [['The catch', 0], ['?', .9]], W / 2, 240, 132, span(t, tC - .2, tC + .35), { align: 'center' });
    } };

  // ================================================================ S2 will people stop working?
  const LY = 560, LX = [300, 880], RX = [1040, 1620];
  const S2 = { id: 'G.02', out: { k: 'pull', lead: .6, dur: 1.55, win: QR, radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, tAl = s.w('Alaska'), tEm = s.w('employment'), tFa = s.w('fall'), t3 = s.r('G.03'), tTr = s.w('trial'), tBi = s.w('bigger'), tLe = s.w('less');
      K.ground(ctx, t, { glow: [960, 500, 1000, .42] });
      ctx.save(); cam(ctx, 960, 520, 1 + .028 * sineIO(span(t, a, s.b + .5)) + .002 * (t - a), 0, 0);
      qCard(ctx, t, QC.x, QC.y, QC.w, QC.h, 'WILL PEOPLE STOP WORKING?', span(t, a - .3, a + .4), { head: 'THE CATCH · 1 OF 3' });
      // left: ALASKA, the dividend arrives year after year, employment stays flat
      const la = span(t, tAl - .3, tAl + .3);
      caps(ctx, 'ALASKA', LX[0], 400, la, { size: 30, col: P.cream });
      caps(ctx, 'EMPLOYMENT', LX[0], LY + 44, span(t, tEm - .15, tEm + .3), { size: 18 });
      ctx.save(); ctx.globalAlpha *= la * .5; ctx.strokeStyle = rgba(INK.sub, .5); ctx.setLineDash([6, 10]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(LX[0], LY); ctx.lineTo(LX[1], LY); ctx.stroke(); ctx.restore();
      const lu = sineIO(span(t, tAl, tFa + .25));
      glowLine(ctx, cutPts([[LX[0], LY], [LX[1], LY]], lu), BLUE.lit, 5, la);
      for (let i = 0; i < 6; i++) {
        const x = LX[0] + 50 + i * 100, td = tAl + .25 + i * .3, d = span(t, td, td + .55); if (d <= 0) continue;
        const e = d < 1 ? expoOut(d) : 1, y = lerp(LY - 170, LY - 16, e);
        shareToken(ctx, t, x, y, 12, { a: clamp(d * 3), glow: bump(t, td + .45, .9) * .6, seed: i });
      }
      const nd = span(t, tFa - .1, tFa + .4);
      if (nd > 0) { K.halo(ctx, LX[1] - 60, LY - 70, 120, .3 * nd, GOLD.base, GOLD.core); caps(ctx, 'NO DROP', LX[1] - 150, LY - 60, nd, { size: 26, col: GOLD.lit }); K.uiCheck(ctx, LX[1] - 186, LY - 70, 30, GOLD.lit, nd); }
      // right: the trial, far bigger checks, a small step down in hours
      const ra = span(t, tTr - .3, tTr + .3);
      caps(ctx, 'TRIAL', RX[0], 400, ra, { size: 30, col: P.cream });
      caps(ctx, '$1,000 A MONTH · 3 YEARS', RX[0], 438, span(t, tBi - .2, tBi + .3), { size: 20, col: GOLD.lit });
      caps(ctx, 'HOURS WORKED', RX[0], LY + 44, span(t, tTr, tTr + .5), { size: 18 });
      ctx.save(); ctx.globalAlpha *= ra * .5; ctx.strokeStyle = rgba(INK.sub, .5); ctx.setLineDash([6, 10]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(RX[0], LY); ctx.lineTo(RX[1], LY); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 3; i++) {
        const x = RX[0] + 90 + i * 200, td = tBi - .1 + i * .3, d = span(t, td, td + .55); if (d <= 0) continue;
        const e = d < 1 ? expoOut(d) : 1, y = lerp(LY - 200, LY - 30, e);
        shareToken(ctx, t, x, y, 22, { a: clamp(d * 3), glow: bump(t, td + .45, .9) * .6, seed: 4 + i });
      }
      const ru = sineIO(span(t, tTr, tLe + .3)), step = 26;
      glowLine(ctx, cutPts([[RX[0], LY], [RX[0] + 330, LY], [RX[0] + 360, LY + step], [RX[1], LY + step]], ru), BLUE.lit, 5, ra);
      const ls = span(t, tLe - .1, tLe + .4);
      if (ls > 0) { caps(ctx, 'A LITTLE LESS', RX[0] + 380, LY + step + 50, ls, { size: 24, col: P.cream }); caps(ctx, '≈ 1-2 HOURS A WEEK', RX[0] + 380, LY + step + 84, span(t, tLe + .2, tLe + .7), { size: 20, col: BLUE.lit }); }
      ctx.restore();
      K.source(ctx, 'ALASKA: JONES & MARINESCU, AEJ: ECONOMIC POLICY 2022 · TRIAL: OPENRESEARCH, NBER WORKING PAPER W32719', span(t, tAl, tAl + .6));
    } };

  // ================================================================ S3 will the government run the companies? · stakes can fall
  const TB = { x: 600, y: 560 }, VB = { x0: 1080, x1: 1580, y: 540, h: 44 };
  const S3 = { id: 'G.04', out: { k: 'pull', lead: .6, dur: 1.55, win: QR, radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, tIn = s.w('Intel'), tTo = s.w('took'), tBs = s.w('board seat'), tNo = s.w('Norway'), tFu = s.w('fund'), tCa = s.w('capped'), tTe = s.w('tenth'),
        t5 = s.r('G.05'), tSt = s.w('stakes'), tFa = s.w('fall');
      K.ground(ctx, t, { glow: [960, 500, 1000, .42] });
      ctx.save(); cam(ctx, 960, 520, 1 + .025 * sineIO(span(t, a, s.b + .5)) + .002 * (t - a), 0, 0);
      qCard(ctx, t, QC.x, QC.y, QC.w, QC.h, 'WILL THE GOVERNMENT RUN THE COMPANIES?', span(t, a - .3, a + .4), { head: 'THE CATCH · 2 OF 3', size: 29 });
      const dim = 1 - span(t, t5 - .3, t5 + .5);
      if (dim > .01) { ctx.save(); ctx.globalAlpha *= dim;
      // INTEL: the board table, every seat taken; the U.S. stake stays outside
      const iu = span(t, tIn - .3, tIn + 1.2);
      caps(ctx, 'INTEL · THE BOARD', TB.x, 380, span(t, tIn - .2, tIn + .3), { size: 26, col: P.cream, align: 'center' });
      seatRow(ctx, t, TB.x, TB.y, 200, 118, 10, iu);
      const tk = span(t, tIn + .2, tIn + .8);
      if (tk > 0) {
        const ap = sineIO(span(t, tTo - .2, tBs + .2)), x = lerp(TB.x + 380, TB.x + 268, ap) + 4 * Math.sin(t * 1.3), y = TB.y + 40;
        shareToken(ctx, t, x, y, 26, { a: tk, glow: .3 + .5 * bump(t, tBs, 1.2) });
        caps(ctx, 'U.S. STAKE ≈ 10 %', x, y + 62, tk, { size: 17, col: GOLD.lit, align: 'center' });
      }
      caps(ctx, 'NO BOARD SEAT', TB.x, TB.y + 190, span(t, tBs - .1, tBs + .4), { size: 26, col: P.cream, align: 'center' });
      // NORWAY: the votes bar is capped at a tenth
      const nu = span(t, tNo - .3, tNo + .3);
      caps(ctx, "NORWAY'S FUND", (VB.x0 + VB.x1) / 2, 380, nu, { size: 26, col: P.cream, align: 'center' });
      caps(ctx, 'VOTES IN ANY ONE COMPANY', VB.x0, VB.y - 22, nu, { size: 16 });
      if (nu > 0) {
        ctx.save(); ctx.globalAlpha *= nu; ctx.fillStyle = '#18214f'; ctx.beginPath(); ctx.roundRect(VB.x0, VB.y, VB.x1 - VB.x0, VB.h, 8); ctx.fill();
        ctx.strokeStyle = rgba('#7f93d6', .35); ctx.lineWidth = 2; ctx.stroke();
        const cx = lerp(VB.x0, VB.x1, .1), capU = span(t, tCa - .25, tCa + .15);
        const push = span(t, tFu - .1, tCa + .1), over = push * .16 - Math.max(0, push * .16 - .1) * (1 - Math.exp(-6 * Math.max(0, t - tCa)));
        const f = Math.min(.1 + .012 * Math.sin(t * 6) * bump(t, tCa + .05, .6), over);
        if (f > 0) { ctx.fillStyle = K.lin(ctx, VB.x0, 0, cx, 0, [[0, GOLD.deep], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(VB.x0, VB.y + 4, (VB.x1 - VB.x0) * f, VB.h - 8, 5); ctx.fill(); }
        if (capU > 0) { ctx.fillStyle = P.cream; ctx.globalAlpha *= capU; ctx.fillRect(cx - 2, VB.y - 18 * capU, 5, VB.h + 36 * capU); K.halo(ctx, cx, VB.y + VB.h / 2, 70, .35 * bump(t, tCa + .1, 1), P.halo0, P.core1); }
        ctx.restore();
        T(ctx, '0', VB.x0, VB.y + VB.h + 30, { size: 16, col: INK.sub, a: nu });
        T(ctx, '100 %', VB.x1, VB.y + VB.h + 30, { size: 16, col: INK.sub, align: 'right', a: nu });
      }
      const mt = span(t, tTe - .1, tTe + .4);
      if (mt > 0) { big(ctx, [['10 %', .9]], lerp(VB.x0, VB.x1, .1) + 24, VB.y + VB.h + 96, 64, mt * dim); caps(ctx, 'MAX OF THE VOTES', lerp(VB.x0, VB.x1, .1) + 190, VB.y + VB.h + 84, span(t, tTe + .1, tTe + .6), { size: 20, col: P.cream }); }
      ctx.restore(); }
      // G.05: a share line climbs and dips (honest risk)
      const fu = span(t, t5 - .2, t5 + .3);
      if (fu > 0) {
        const pts = curve([[460, 700], [660, 640], [860, 600], [1040, 560], [1150, 610], [1250, 690], [1360, 660], [1460, 640]], 12);
        const du = sineIO(span(t, t5 - .1, tFa + .45));
        glowLine(ctx, cutPts(pts, du), GOLD.base, 5, fu);
        caps(ctx, 'A SHARE', 470, 520, span(t, tSt - .2, tSt + .3), { size: 20, col: GOLD.lit });
        caps(ctx, 'STAKES CAN FALL', 1150, 770, span(t, tFa - .05, tFa + .4), { size: 28, col: P.cream, align: 'center' });
      }
      ctx.restore();
      K.source(ctx, 'INTEL: NO BOARD SEAT · NPR, 22 AUG 2025 · NORWAY: MAX 10 % OF THE VOTES PER COMPANY · NBIM MANDATE', span(t, tIn, tIn + .6) * (1 - span(t, t5, t5 + .5)));
    } };

  // ================================================================ S4 enough to live on? the floor, it rises, the three cards still needed
  const V4 = { ...KV.upright, f: 1150, hy: 450, x: 1.6 };
  const S4 = { id: 'G.06', out: { k: 'slide', lead: .45, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const a = s.a, tNo = s.w('No'), tDi = s.w('dividend'), tFl = s.w('floor'), tWa = s.w('wage'), t7 = s.r('G.07'), tTf = s.w('that floor'), tRi = s.w('rise'), tAI = s.w('A.I.'), tGr = s.w('grows'),
        t8 = s.r('G.08'), tC = s.w('contract'), tF = s.w('first job'), tI = s.w('insurance'), tNe = s.w('necessary');
      K.ground(ctx, t, { glow: [900, 470, 1000, .44] });
      ctx.save(); cam(ctx, 960, 540, 1 + .03 * sineIO(span(t, tDi, s.b + .5)) + .0015 * (t - a), 0, 0);
      const qa = 1 - span(t, tDi - .1, tDi + .6);
      qCard(ctx, t, QC.x, QC.y - 60 * sineIO(span(t, tDi - .1, tDi + .6)), QC.w, QC.h, 'WILL IT BE ENOUGH TO LIVE ON?', span(t, a - .3, a + .4), { head: 'THE CATCH · 3 OF 3', a: qa });
      big(ctx, [['No.', 0]], 960, 400, 120, span(t, tNo - .15, tNo + .3) * (1 - span(t, tDi - .1, tDi + .5)), { align: 'center' });
      // the floor and the machine that lifts it
      const lift = 34 * expoOut(span(t, tRi - .1, tRi + .9)) + 30 * expoOut(span(t, tGr - .1, tGr + 1)) + 4 * Math.sin(t * 1.4) * span(t, tRi, tRi + 1);
      const FY = 740 - lift;
      const kd = span(t, tDi - .5, tDi + .9), bend = .26 * (lift / 64);
      const k = K.kLetter(ctx, t, { view: { ...V4, f: V4.f * (1 + .02 * sineIO(span(t, tDi, s.b))) }, geom: { climb: .12, slide: .12, bend, bendAt: .55 }, warm: .25 * (lift / 64), stemU: sineIO(kd), upU: sineIO(span(kd, .3, 1)), lowU: sineIO(span(kd, .3, 1)), fork: .35, a: span(kd, 0, .15) });
      const end = k.low(1);
      plank(ctx, t, 560, 1580, FY, 18, span(t, tFl - .3, tFl + .6), { glow: .6 * bump(t, tRi, 1.4) + .6 * bump(t, tGr, 1.4) });
      const fl = fade(t, tFl - .1, tFl + .4, t7 + .2, t7 + .7);
      caps(ctx, 'A FLOOR,', 1000, FY - 34, fl, { size: 28, col: GOLD.lit });
      caps(ctx, 'NOT A WAGE', 1190, FY - 34, span(t, tWa - .1, tWa + .4) * (1 - span(t, t7 + .2, t7 + .7)), { size: 28, col: P.cream });
      const mu = span(t, tTf - .4, tTf + .2), up = k.up(1), mx = up[0] + 70, my = up[1] - 40;
      if (mu > 0) {
        K.machine(ctx, mx, my, 24 + 16 * expoOut(span(t, tGr - .1, tGr + .9)), t, { think: .4 + .6 * span(t, tAI, tAI + .5), a: mu });
        for (const tp of [tRi - .55, tGr - .5]) { const p = span(t, tp, tp + .55); if (p <= 0 || p >= 1) continue; const e = sineIO(p), x = lerp(mx, 1300, e), y = lerp(my, FY, e) - 60 * Math.sin(Math.PI * e); K.halo(ctx, x, y, 60, .8, CYAN.body, CYAN.core); }
      }
      caps(ctx, 'THE FLOOR RISES AS A.I. GROWS', 1060, 330, fade(t, tRi - .1, tRi + .4, t8 - .2, t8 + .3), { size: 24, col: P.cream });
      // G.08 the three cards stand on the floor
      [['CONTRACT', tC], ['FIRST JOB', tF], ['INSURANCE', tI]].forEach(([w, tw], i) => card(ctx, t, 1010 + i * 225, FY - 58, 206, 84, w, span(t, tw - .25, tw + .45), { size: 22, seed: i + 4, rot: -.02 + .02 * i, glow: .4 * bump(t, tw - .1, 1) }));
      caps(ctx, 'STILL NEEDED', 1235, FY - 150, span(t, tNe - .15, tNe + .35), { size: 28, col: GOLD.lit, align: 'center' });
      ctx.restore();
    } };

  // ================================================================ S5 the decision is missing · no new technology · lawmakers + voters
  const BP = { x: 470, y: 240, w: 380, h: 470 }, BOX = { x: 660, y: 500, s: 170 };
  const S5 = { id: 'G.09', out: { k: 'iris', lead: .5, dur: 1.3, pushA: .35, c: (t, s) => { const z = S5.z(t, s); return [960 + (BOX.x - 960) * z, 520 + (BOX.y - 520) * z, BOX.s * .42 * z]; } },
    z: (t, s) => 1 + .025 * sineIO(span(t, s.a, s.b + .5)) + .002 * (t - s.a),
    draw(ctx, t, s) {
      const a = s.a, tDe = s.w('decision'), tMi = s.w('missing'), t10 = s.r('G.10'), tTe = s.w('technology'), tLa = s.w('lawmakers'), tVo = s.w('voters');
      K.ground(ctx, t, { glow: [700, 480, 900, .45] });
      ctx.save(); cam(ctx, 960, 520, S5.z(t, s), 0, 0);
      // the ballot paper
      const pu = span(t, a - .5, a + .4), e = expoOut(pu);
      ctx.save(); ctx.globalAlpha *= clamp(pu * 3); ctx.translate(BP.x + BP.w / 2, BP.y + BP.h / 2 + (1 - e) * 40); ctx.rotate(-.03 + K.drift(t, .004, 2)); ctx.translate(-BP.w / 2, -BP.h / 2);
      K.halo(ctx, BP.w / 2, BP.h / 2, 420, .28, P.halo0, P.core1);
      ctx.fillStyle = rgba(P.night0, .5); ctx.fillRect(10, 14, BP.w, BP.h);
      ctx.fillStyle = K.lin(ctx, 0, 0, BP.w, BP.h, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.fillRect(0, 0, BP.w, BP.h);
      ctx.fillStyle = PAPER.ink; ctx.fillRect(0, 0, BP.w, 62); T(ctx, 'THE DECISION', BP.w / 2, 41, { size: 24, weight: 600, col: PAPER.lit, align: 'center', spacing: .18 });
      ctx.fillStyle = rgba(PAPER.ink2, .35); for (let i = 0; i < 3; i++) ctx.fillRect(40, 92 + i * 22, BP.w * (i === 1 ? .55 : .75), 7);
      ctx.fillStyle = rgba(PAPER.ink2, .35); ctx.fillRect(40, BP.h - 60, BP.w - 80, 3);
      ctx.restore();
      checkBox(ctx, t, BOX.x + 2 * Math.sin(t * .8), BOX.y, BOX.s, span(t, a - .2, a + .6), { glow: .4 + .5 * bump(t, tMi, 1.5) });
      // the right side: the decision is missing → no new technology → lawmakers and the voters behind them
      const r1 = 1 - span(t, t10 - .2, t10 + .4);
      if (r1 > 0) { big(ctx, [['The ', 0], ['decision', .9]], 1000, 470, 100, span(t, tDe - .2, tDe + .35) * r1); caps(ctx, 'IS MISSING', 1006, 540, span(t, tMi - .1, tMi + .35) * r1, { size: 32, col: P.cream }); }
      const tu = span(t, tTe - .3, tTe + .2);
      if (tu > 0) { K.machine(ctx, 1040, 300, 30, t, { think: .3, a: tu }); caps(ctx, 'NO NEW TECHNOLOGY NEEDED', 1100, 310, tu, { size: 24, col: P.cream }); K.uiCheck(ctx, 1100 + K.capsW('NO NEW TECHNOLOGY NEEDED', 24) + 36, 300, 34, GOLD.lit, span(t, tTe + .1, tTe + .6)); }
      const vu = span(t, tVo - .3, tVo + .6);
      for (let i = 0; i < 12; i++) { const k = span(vu * 15, i, i + 4); if (k <= 0) continue; const x = 1010 + i * 52 + (i % 2) * 10; ctx.save(); ctx.globalAlpha *= k * .75; K.person(ctx, x, 590 + (i % 3) * 6, 104 + (i % 4) * 6, { pose: 'stand' }); ctx.restore(); }
      caps(ctx, 'VOTERS', 1320, 440, span(t, tVo - .1, tVo + .4), { size: 26, col: GOLD.lit, align: 'center' });
      const lu = span(t, tLa - .3, tLa + .5);
      for (let i = 0; i < 5; i++) { const k = span(lu * 8, i, i + 4); if (k <= 0) continue; ctx.save(); ctx.globalAlpha *= k; K.person(ctx, 1110 + i * 105, 735 + (1 - expoOut(k)) * 12, 150, { pose: 'stand' }); ctx.restore(); }
      caps(ctx, 'LAWMAKERS', 1320, 790, span(t, tLa - .1, tLa + .4), { size: 26, col: P.cream, align: 'center' });
      ctx.restore();
    } };

  // ================================================================ S6 Alaska decided early · Social Security after a crisis · early is now
  const AY = 560, AX0 = 220, AX1 = 1700;
  const D1 = (t, s) => lerp(1985, 2060, quartIO(span(t, s.r('G.12') - .2, s.r('G.12') + 1.1)));
  const XY = (yr, d1) => AX0 + (yr - 1925) / (d1 - 1925) * (AX1 - AX0);
  const S6 = { id: 'G.11', out: { k: 'portal', lead: .5, dur: 1.2, radius: 30, win: (t, s) => { const x = XY(2026, D1(t, s)), z = S6.z(t, s); return [960 + (x - 36 - 960) * z, 520 + (AY - 36 - 520) * z, 72 * z, 72 * z]; } },
    z: (t, s) => 1 + .02 * sineIO(span(t, s.a, s.b + .5)) + .002 * (t - s.a) + .05 * sineIO(span(t, s.b - 1.6, s.b + .8)),
    draw(ctx, t, s) {
      const a = s.a, eF = 1 - span(t, s.b - .95, s.b - .45), tEa = s.w('early'), tGd = s.w('Great Depression'), tSs = s.w('Social Security'), t12 = s.r('G.12'), tCh = s.w('cheaper'), tNow = s.w('now'), d1 = D1(t, s), X = (y) => XY(y, d1);
      K.ground(ctx, t, { glow: [900, 520, 1000, .42] });
      ctx.save(); cam(ctx, 960, 520, S6.z(t, s), 0, 0);
      const ax = span(t, a - .4, a + .6);
      // the Great Depression band
      const gb = span(t, tGd - .2, tGd + .4), old = 1 - .5 * span(t, t12, t12 + 1);
      if (gb > 0) {
        ctx.save(); ctx.globalAlpha *= gb * old; ctx.fillStyle = K.lin(ctx, 0, 340, 0, AY, [[0, rgba('#3b2f6e', 0)], [1, rgba('#3b2f6e', .75)]]); ctx.fillRect(X(1929), 340, X(1939) - X(1929), AY - 340);
        ctx.restore();
        caps(ctx, 'GREAT DEPRESSION', (X(1929) + X(1939)) / 2, 380, gb * old, { size: 22, col: INK.sub, align: 'center' });
      }
      // the axis and the decades
      ctx.save(); ctx.globalAlpha *= ax * eF; ctx.strokeStyle = rgba(INK.sub, .6); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(AX0, AY); ctx.lineTo(lerp(AX0, AX1, sineIO(ax)), AY); ctx.stroke(); ctx.restore();
      for (let y = 1930; y <= 2050; y += 10) { const x = X(y); if (x > AX1 + 1) continue; const k = ax * eF * span(AX1 - x, -1, 60); T(ctx, String(y), x, AY + 36, { size: 20, weight: 600, col: INK.sub, align: 'center', a: k }); ctx.fillStyle = rgba(INK.sub, .5 * k); ctx.fillRect(x - 1, AY - 6, 2, 12); }
      // Social Security 1935, inside the crisis
      const su = span(t, tSs - .15, tSs + .35);
      if (su > 0) { K.halo(ctx, X(1935), AY, 50, .5 * su, P.halo0, P.core1); ctx.fillStyle = rgba(P.cream, su); ctx.beginPath(); ctx.arc(X(1935), AY, 10, 0, 7); ctx.fill(); caps(ctx, 'SOCIAL SECURITY', X(1935), AY + 84, su * old, { size: 22, col: P.cream, align: 'center' }); caps(ctx, '14 AUG 1935', X(1935), AY + 114, su * old, { size: 17, align: 'center' }); }
      // Alaska 1976, early
      const al = span(t, tEa - .5, tEa);
      if (al > 0) { K.halo(ctx, X(1976), AY, 80, .6 * al, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, al); ctx.beginPath(); ctx.arc(X(1976), AY, 12, 0, 7); ctx.fill(); caps(ctx, 'ALASKA', X(1976), AY - 96, al * old, { size: 24, col: GOLD.lit, align: 'center' }); big(ctx, [['1976', .9]], X(1976), AY - 40, 52, al * old, { align: 'center' }); caps(ctx, 'EARLY', X(1976), AY + 84, span(t, tEa - .1, tEa + .3) * old, { size: 22, col: GOLD.lit, align: 'center' }); }
      // G.12: the cost of waiting rises from now on (illustration); NOW
      const cu = sineIO(span(t, tCh - .5, tCh + .8));
      if (cu > 0) {
        const x0 = X(2026), pts = []; for (let i = 0; i <= 30; i++) { const f = i / 30; pts.push([lerp(x0, AX1, f), AY - 24 - 300 * (Math.exp(2.3 * f) - 1) / (Math.exp(2.3) - 1)]); }
        glowLine(ctx, cutPts(pts, cu), P.cream, 4, .9);
        caps(ctx, 'THE COST OF WAITING', AX1 - 10, AY - 350, span(t, tCh - .1, tCh + .4), { size: 24, col: P.cream, align: 'right' });
        caps(ctx, 'EARLY IS CHEAPER', AX1 - 10, AY - 314, span(t, tCh, tCh + .5), { size: 22, col: INK.sub, align: 'right' });
      }
      const nu = span(t, tNow - .5, tNow);
      if (nu > 0) { const x = X(2026); K.halo(ctx, x, AY, 120, (.6 + .15 * Math.sin(t * 2.4)) * nu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.core, nu); ctx.beginPath(); ctx.arc(x, AY, 16, 0, 7); ctx.fill(); caps(ctx, 'NOW', x, AY + 84, nu * eF, { size: 30, col: GOLD.lit, align: 'center' }); }
      big(ctx, [['Early is ', 0], ['now', .9]], 960, 250, 96, span(t, tNow - .55, tNow - .1), { align: 'center' });
      ctx.restore();
      K.source(ctx, 'SOCIAL SECURITY ACT SIGNED 14 AUG 1935 · SSA HISTORY · ALASKA VOTE 1976 · APFC HISTORY', span(t, tGd, tGd + .6) * (1 - span(t, t12, t12 + .6)));
    } };

  // ================================================================ S7 ask your lawmakers one question: a bill, or a share?
  const PC = { x: 700, y: 150, w: 1040, h: 560 }, YOU = { x: 420, y: 790, h: 250 };
  const S7 = { id: 'G.13', out: { k: 'pull', lead: .6, dur: 1.75, radius: 8, win: [W / 2 - 192, 62, 384, 216] },     // into the dark sky above the plain, where CAN THE K STILL BE STOPPED? will stand
    draw(ctx, t, s) {
      const a = s.a, tQ = s.w('question'), tBi = s.w('bill'), tOr = s.w('or a'), tSh = s.w('share'), tUn = s.w('Until'), tAs = s.w('ask', 1), tSt = s.w('stays'), tBi2 = s.w('bill', 1);
      K.ground(ctx, t, { glow: [1150, 430, 1000, .45] });
      ctx.save(); cam(ctx, 900, 520, 1 + .022 * sineIO(span(t, a, s.b + .5)) + .002 * (t - a), 0, 0);
      // you hold the card up, then it opens big
      const op = quartIO(span(t, tQ + .05, tQ + 1.15)), held = 1 - span(op, 0, .25);
      const yu = span(t, a - .5, a + .2);
      ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, YOU.x, YOU.y, YOU.h, held > .5 ? { pose: 'lift' } : { pose: 'look', look: .75 + .05 * Math.sin(t * .7) }); ctx.restore();
      const w0 = 230, r0 = [YOU.x - w0 / 2, YOU.y - YOU.h * 1.18 - w0 * .54, w0, w0 * .54], sc = lerp(w0 / PC.w, 1, op);
      const rx = lerp(r0[0], PC.x, op), ry = lerp(r0[1], PC.y, op) + 3 * Math.sin(t * 1.1);
      ctx.save(); ctx.globalAlpha *= span(t, a - .3, a + .3); ctx.translate(rx, ry); ctx.scale(sc, sc); ctx.rotate(lerp(-.05, -.012, op) + K.drift(t, .003, 7));
      K.halo(ctx, PC.w / 2, PC.h / 2, PC.w * .75, .25, P.halo0, P.core1);
      ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(14, 18, PC.w, PC.h, 14); ctx.fill();
      ctx.fillStyle = K.lin(ctx, 0, 0, PC.w, PC.h, [[0, PAPER.lit], [.6, PAPER.body], [1, PAPER.edge]]); ctx.beginPath(); ctx.roundRect(0, 0, PC.w, PC.h, 14); ctx.fill();
      ctx.fillStyle = PAPER.ink; ctx.beginPath(); ctx.roundRect(0, 0, PC.w, 104, [14, 14, 0, 0]); ctx.fill();
      T(ctx, 'ONE QUESTION', PC.w / 2, 68, { size: 46, weight: 600, col: PAPER.lit, align: 'center', spacing: .2 });
      const lw = [['WHEN', s.w('When')], ['THE', s.w('the public')], ['PUBLIC', s.w('public')], ['PAYS IN,', s.w('pays')]], lw2 = [['WHAT', s.w('what does')], ['DOES', s.w('does')], ['IT', s.w('it get')], ['GET BACK?', s.w('get back')]];
      capsWords(ctx, t, lw, PC.w / 2, 196, 42, { align: 'center', col: PAPER.ink, spacing: .08 });
      capsWords(ctx, t, lw2, PC.w / 2, 256, 42, { align: 'center', col: PAPER.ink, spacing: .08 });
      ctx.fillStyle = rgba(PAPER.ink2, .3); ctx.fillRect(80, 300, PC.w - 160, 2);
      // the two answers
      const bu = span(t, tBi - .2, tBi + .3), su = span(t, tSh - .2, tSh + .3), wait = span(t, tUn - .1, tUn + .7);
      if (bu > 0) { billChip(ctx, t, 300, 412, 76, { a: bu, glow: .5 * bump(t, tBi, 1.2) + .6 * span(t, tBi2 - .2, tBi2 + .3) }); T(ctx, 'A BILL', 360, 428, { size: 40, weight: 600, col: LOSS.body, spacing: .12, a: bu }); }
      T(ctx, 'OR', PC.w / 2 + 10, 428, { size: 24, weight: 600, col: PAPER.ink2, spacing: .2, align: 'center', a: span(t, tOr - .1, tOr + .2) });
      if (su > 0) {
        ctx.save(); ctx.globalAlpha *= 1 - .65 * wait;
        shareToken(ctx, t, 680, 414, 32, { a: su, glow: .5 * bump(t, tSh, 1.2) });
        T(ctx, 'A SHARE', 730, 428, { size: 40, weight: 600, col: GOLD.deep, spacing: .12, a: su });
        ctx.restore();
        if (wait > 0) { ctx.save(); ctx.globalAlpha *= wait; ctx.strokeStyle = rgba(GOLD.deep, .8); ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -t * 8; ctx.beginPath(); ctx.roundRect(630, 366, 330, 96, 14); ctx.stroke(); ctx.restore(); }
      }
      T(ctx, 'UNTIL VOTERS ASK', PC.w / 2, 520, { size: 26, weight: 600, col: PAPER.ink, spacing: .18, align: 'center', a: span(t, tAs - .1, tAs + .3) });
      ctx.restore();
      ctx.restore();
      caps(ctx, 'IT STAYS A BILL', PC.x + PC.w / 2, PC.y + PC.h + 70, span(t, tSt - .1, tSt + .4), { size: 26, col: LOSS.hot, align: 'center' });
    } };

  // ================================================================ S8 YES · the K follows the paycheck · it follows what you own · subscribe · the course
  const VUP = { ...KV.upright, hy: 470 };
  const S8 = { id: 'G.16', out: { k: 'iris', lead: .5, dur: 1.3, c: (t, s) => { const st = S8.st(t, s), F = K.kProj(st.V)(0, 0); return [F[0], F[1], 34]; } },
    st(t, s) {
      const w = (ph, n = 0) => s.w(ph, n), t17 = s.r('G.17'), tAl = w('alone'), tFo2 = w('follows', 1), tOwn = w('own'), t1 = s.r('T.01'), tBo = w('both arms');
      const g = 1 - sineIO(span(t, t17 - .25, t17 + 1.5));                        // 1 = lying on the plain, 0 = upright
      const left = quartIO(span(t, t1 - .1, t1 + 2.6));
      const Vg = { ...KV.ground, f: lerp(560, 600, sineIO(span(t, s.a, t17))), x: KV.ground.x + K.drift(t, .006, 1) };
      const Vu = { ...VUP, x: lerp(.5, 1.45, left) + .01 * Math.sin(t * .3), f: VUP.f * (1 + .03 * sineIO(span(t, t17, t1)) - .06 * left + .01 * sineIO(span(t, t1 + 2.6, s.b))) };
      const V = K.kViewMix(Vu, Vg, g);
      const land = tOwn;                                                          // the token lands on the lower arm
      const bend = .14 * back(span(t, tAl - .5, tAl + .5)) + .58 * back(span(t, land - .05, land + 1.1));
      const warm = Math.max(.12 * span(t, tAl - .5, tAl + .5), .85 * span(t, land, land + 1.2)) + .15 * span(t, t1, t1 + 1.6);
      return { V, g, bend, warm, left, land, tFo2 };
    },
    draw(ctx, t, s) {
      const a = s.a, st = S8.st(t, s), V = st.V, g = st.g, w = (ph, n = 0) => s.w(ph, n);
      const tK = w('K'), tYes = w('Yes'), t17 = s.r('G.17'), tPa = w('paycheck'), t18 = s.r('G.18'), tFo = w('follows'), t19 = s.r('G.19'), tMa = w('machines'), tWo = w('do the work'),
        tFo2 = st.tFo2, tOwn = st.land, t1 = s.r('T.01'), tCh = w('channel'), tBo = w('both arms'), t2 = s.r('T.02'), tEv = w('everybody owns'), tSh = w('share'),
        tSu = w('subscribe'), tLe = w('learn'), tSo = w('soon'), tWa = w('waitlist'), tPi = w('pinned');
      K.plain(ctx, t, { ...V, hy: lerp(1500, KV.ground.hy, smooth(g)) }, { starA: 1 });
      if (g < .98) { ctx.save(); ctx.globalAlpha *= 1 - smooth(g); K.ground(ctx, t, { glow: [lerp(900, 700, st.left), 480, 1000, .45 + .1 * st.left], stars: 0, low: P.ind0 }); ctx.restore(); }
      const k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12, bend: st.bend }, warm: st.warm, fork: .4 + .3 * bump(t, tYes - .1, 1.6), glow: 1 + .45 * bump(t, tBo - .1, 1.8) });
      youK(ctx, k, .4 + .3 * span(t, tYes - .2, tYes + .8), span(g, .75, 1));
      // G.16: can the K still be stopped? Yes.
      caps(ctx, 'CAN THE K STILL BE STOPPED?', W / 2, 170, fade(t, tK - .25, tK + .25, t17 - .2, t17 + .3), { size: 28, col: P.cream, align: 'center' });
      big(ctx, [['Yes.', .9]], W / 2, 300, 140, span(t, tYes - .15, tYes + .3) * (1 - span(t, t17 + .1, t17 + .6)), { align: 'center' });
      const up = 1 - span(g, .05, .4), sc = k.pw / 241.7, end = k.low(1);
      if (up <= 0) return;
      ctx.save(); ctx.globalAlpha *= up;
      // the stub at the end of the lower arm: it lifts the arm only a little
      const stA = span(t, t17 + .2, tPa + .2);
      miniStub(ctx, t, end[0] + 10 * sc, end[1] + 34 * sc, 150 * sc, { a: stA, glow: .5 * bump(t, tPa, 1.4) + .5 * bump(t, tFo, 1.4), mark: span(t, tFo, tFo + .6), seed: 2 });
      caps(ctx, 'THE K FOLLOWS THE PAYCHECK', 1400, 470, fade(t, tFo - .25, tFo + .2, t19 - .1, t19 + .4), { size: 30, col: P.cream, align: 'center' });
      // G.19: the machine works on the upper arm; a share flies to the lower arm
      const ut = k.up(1), mx = ut[0] + 60 * sc, my = ut[1] - 60 * sc, ma = span(t, tMa - .4, tMa + .1);
      if (ma > 0) { K.machine(ctx, mx, my, 34 * sc, t, { think: .4 + .6 * span(t, tWo - .1, tWo + .5), a: ma * (1 - span(t, t1, t1 + 1.4)) }); K.dust(ctx, 63, 40, mx, my, 60 * sc, 40 * sc, t, .5 * span(t, tWo, tWo + .6) * (1 - span(t, tOwn, tOwn + 1)), CYAN.body); }
      const fly = span(t, tFo2 - .15, tOwn), lp = k.low(.72);
      if (fly > 0) {
        const e = sineIO(fly), x = lerp(mx, lp[0], e), y = lerp(my, lp[1] - 14 * sc, e) - 170 * sc * Math.sin(Math.PI * e);
        shareToken(ctx, t, x, y, 26 * sc, { glow: .5 + .7 * bump(t, tOwn, 1.4) });
        if (fly >= 1) K.halo(ctx, lp[0], lp[1], 260 * sc, .7 * bump(t, tOwn + .1, 2), GOLD.base, GOLD.core);
      }
      { const out = span(t, tCh - 1, tCh - .3), ws = [['It', w('it follows')], ['follows', tFo2], ['what', w('what you')], ['you', w('you own')], ['own', tOwn - .05, .95]], sz = 88;
        let xx = 1400 - ws.reduce((q, [x]) => q + K.measure(x + ' ', sz, true), 0) / 2;
        if (out < 1) for (const [wd, tw, warm] of ws) { const u = span(t, tw - .08, tw + .3) * (1 - out); if (u > 0) K.maskLine(ctx, [[wd, warm || 0]], xx, 490, sz, K.rise(u), { serif: true, glow: true }); xx += K.measure(wd + ' ', sz, true); } }
      // T.01-T.06 the quiet mark, the light runs into the lower arm, the course (the K has stepped left)
      const tu = span(t, tCh - .2, tCh + .6), MX = 1420;
      if (tu > 0) {
        K.subscribe(ctx, t, MX, 420, tu, { pulse: bump(t, tSu - .05, 1.1) });
        caps(ctx, 'FOR EVERYBODY · ON BOTH ARMS', MX, 592, span(t, tBo - .4, tBo + .2) * (1 - span(t, tLe - .6, tLe - .2)), { size: 18, align: 'center', col: GOLD.lit });
        caps(ctx, 'LEARN HOW THESE FILMS ARE MADE', MX, 600, span(t, tLe - .1, tLe + .4), { size: 22, align: 'center', col: P.cream });
        caps(ctx, 'SOON', MX, 640, span(t, tSo - .1, tSo + .4), { size: 20, align: 'center' });
        caps(ctx, 'WAITLIST · PINNED COMMENT', MX, 700, span(t, tWa - .1, tWa + .4), { size: 24, align: 'center', col: GOLD.lit });
        if (span(t, tPi, tPi + .4) > 0) K.halo(ctx, MX, 690, 220, .25 * bump(t, tPi, 1.4), GOLD.base, GOLD.core);
      }
      // T.02: light runs from the upper arm into the lower arm, the shares on it light up
      const pr = span(t, t2 + .1, tSh + .4);
      if (pr > 0 && pr < 1) { const f = pr * 2, p = f < 1 ? k.up(1 - f) : k.low(f - 1); K.halo(ctx, p[0], p[1], 90, .9, GOLD.base, GOLD.core); }
      if (fly >= 1) { const p = k.low(.72); shareToken(ctx, t, p[0], p[1] - 14 * sc, 26 * sc, { glow: .3 + .7 * span(pr * 2 - 1, .62, .75) * (1 - span(t, tSh + .6, tSh + 1.6)) }); }
      [.3, .5].forEach((f, i) => { const u = span(t, tEv - .3 + i * .15, tEv + .3 + i * .15); if (u <= 0) return; const p = k.low(f); shareToken(ctx, t, p[0], p[1] - 12 * sc, 20 * sc, { a: u, glow: span(pr * 2 - 1, f - .1, f + .05) * (1 - span(t, tSh + .6, tSh + 1.6)), seed: 7 + i }); });
      ctx.restore();
    } };
  // ================================================================ S9 picture the K again · a share of the machines · you win too · END at dawn
  const VU9 = { ...KV.upright, hy: 470, x: .5 }, VE = { ...KV.upright, f: 1100, x: 3.0, hy: 470 };
  const S9 = { id: 'T.07',
    draw(ctx, t, s) {
      const a = s.a, w = (ph, n = 0) => s.w(ph, n), tGi = w('Give'), tSh = w('share'), tMa = w('machines'), t9 = s.r('T.09'), tYo = w('you win'), tWi = w('win too'), tToo = w('too'), tEnd = s.r('END');
      const u1 = sineIO(span(t, t9 + .05, t9 + 1.6)), u2 = quartIO(span(t, tEnd - .4, tEnd + 2.8)), dw = sineIO(span(t, tEnd - .2, tEnd + 9));
      const Vg = { ...KV.ground, f: 590, x: KV.ground.x + K.drift(t, .006, 1) };
      const Vu = { ...VU9, f: VU9.f * (1 + .03 * sineIO(span(t, a, t9))) };
      const Ve = { ...VE, f: VE.f * (1 + .05 * sineIO(span(t, tEnd + 2.8, s.T.duration)) + .004 * Math.sin(t * .37)) };
      const V = K.kViewMix(K.kViewMix(Vu, Vg, u1), Ve, u2), hy = lerp(lerp(1500, KV.ground.hy, smooth(u1)), 760, u2);
      K.plain(ctx, t, { ...V, hy, x: lerp(V.x, 0, u2) }, { starA: 1 - .5 * dw });
      if (u1 < .98) { ctx.save(); ctx.globalAlpha *= 1 - smooth(u1); K.ground(ctx, t, { glow: [900, 480, 1000, .45], stars: 0, low: P.ind0 }); ctx.restore(); }
      dawn(ctx, t, hy, .85 * dw);
      const land = tMa + .35, bend = .55 * back(span(t, land - .05, land + 1.05)) * (1 - .3 * u1) + .12 * u2, warm = Math.min(1, span(t, land, land + 1.2) + .0);
      const k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12, bend }, warm, fork: .35 + .25 * bump(t, tYo, 1.8) + .15 * Math.sin(t * .7) ** 2 * u2 });
      const sc = k.pw / 241.7, upr = 1 - span(u1, .05, .35);
      // T.08 the machine sends a share to the lower arm
      if (upr > 0 && u2 < .01) {
        const ut = k.up(1), mx = ut[0] + 60 * sc, my = ut[1] - 60 * sc;
        ctx.save(); ctx.globalAlpha *= upr;
        K.machine(ctx, mx, my, 34 * sc, t, { think: .6, a: span(t, tGi - .2, tGi + .5) });
        const fly = span(t, tSh - .1, land), lp = k.low(.72);
        if (fly > 0) { const e = sineIO(fly), x = lerp(mx, lp[0], e), y = lerp(my, lp[1] - 14 * sc, e) - 170 * sc * Math.sin(Math.PI * e); shareToken(ctx, t, x, y, 26 * sc, { glow: .5 + .7 * bump(t, land, 1.4) }); if (fly >= 1) K.halo(ctx, lp[0], lp[1], 240 * sc, .6 * bump(t, land + .1, 2), GOLD.base, GOLD.core); }
        ctx.restore();
      }
      // T.09 the K lies down: you at the knick · You win too · END: you at the foot of the standing K
      youK(ctx, k, .45 + .1 * Math.sin(t * .4), span(u1, .7, 1) * (1 - span(u2, 0, .3)));
      const yu = span(u2, .6, 1);
      if (yu > 0) { const p = k.low(.62); ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, p[0] + 10, hy + 40, 84, { pose: 'look', look: .7 + .1 * Math.sin(t * .4) }); ctx.restore(); }
      const wo = 1 - span(t, tEnd + .3, tEnd + 1.3);
      if (wo > 0) big(ctx, [['You win ', 0], ['too', .95]], W / 2, 240, 120, span(t, tYo - .1, tYo + .35) * wo, { align: 'center' });
    } };
  return [S1, S2, S3, S4, S5, S6, S7, S8, S9];
}
