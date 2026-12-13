// Film 96 · c05 THE OBJECTION (D.01–D.14 + clip C4a, B2). One shot: the statement is the spine (it steps right for the explainers and
// returns home for the question), every explainer comes out of the previous one.
// S1 'D.01' (pre .35, starts on exactly seamD01) · a government hall rises at the left, its shadow falls across the statement (D.01, "government")
//    · the hall sinks, the statement steps right; name card DAVID SACKS (role per faktencheck §1 / clips.json), his X-post quote word by word
//    (D.02) · the quote lifts away, the bill plate S. 4825 rises, the card tilts away, stamp REJECTS (D.03) · bill drops, the NAME CARD opens
//    into the C4a plate (D.04 → C4a), nothing else moves; the plate folds back into the card · the shadow lifts off the statement (D.05)
//    · the hall rises again, its door lights, a gold YOUR SHARE card slides out of it (D.06) · the card flies into your hand (raincoat), the hall
//    sinks, four empty test boxes: FOUR TESTS (D.07) · tests light one by one on their words (D.08–D.11), wow D.11: all four glow gold, the
//    card flares, the share line on the statement glows · carrier: the four boxes fold into ONE gold line of law; gifts drop on a few dots,
//    the line runs and lights every dot (D.12) · the line bends into a loop: PUBLIC MONEY IN → the machine → SHARE BACK (D.13) · everything
//    left clears, the statement glides home, the full share bar glows, a gold ? breathes at its end (D.14) · HARD CUT (MR2) → c06 E.01: the
//    minus sign of − RENT on exactly the ?'s spot (lib/f96_b2.mjs MR2).
import * as K from '../lib/f96_kit.mjs';
import { seamD01, LINES_D01 } from '../lib/f87_seams.mjs';
import { clipPlate } from './clips.mjs';
import { govBuilding, govShadow, testBox, qMark, glowLine, cutPts, qbez, ptAt, arrowHead, MR2, SHARE_FULL } from '../lib/f96_b2.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, T, big, caps, GOLD, BLUE, CYAN, INK, STMT } = K;
const SIDE = { x: 1540, y: 470, w: 580 };
const TESTS = ['SAME RIGHTS AS ANY SHAREHOLDER', 'PAYOUT WRITTEN INTO LAW', 'PAID AUTOMATICALLY', 'AN INDEPENDENT BOARD, NOT MINISTERS'];
const BOX = { x: 500, y0: 318, dy: 104 };
const DOTS = Array.from({ length: 14 }, (_, i) => [170 + i * 68, 650]);
const LOOP_IN = qbez([250, 630], [210, 330], [560, 330]), LOOP_OUT = qbez([680, 330], [1030, 330], [990, 630]);

export default async function c05(Tm, R) {
  void seamD01;   // the first frame of S1 IS seamD01 (stmtBack + stmtHome(LINES_D01, enough 1)), checked with tools/seam.mjs
  const S1 = { id: 'D.01', pre: .35, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tGov = s.w('government'), tDav = s.w('David'), tRej = s.w('rejects'), tPlan = s.w('plan'), tNot = s.w('Not the goal'), c = s.T.clip('C4a'),
        tFair = s.w('Fair worry'), tShr = s.w('share shouldn'), tGov2 = s.w('sit with the government') + 1.0, tYou = s.w('with you'), tFour = s.w('four tests'),
        tT = [s.w('same rights'), s.w('payout'), s.w('Paid automatically'), s.w('independent')], tMin = s.w('ministers'), tVol = s.w('Voluntary'), tGift = s.w('gifts'),
        tRule = s.w('rule'), tEv = s.w('everyone'), tRet = s.w('return'), tPub = s.w('public puts'), tSw = s.w('swallow'), tSp = s.w('spend it');
      // ---- the statement: home → side → home
      const side = quartIO(span(t, tDav - .7, tDav + .5)) * (1 - quartIO(span(t, tSw - 1.1, tSw + .3)));
      const pos = { x: lerp(STMT.x, SIDE.x, side), y: lerp(STMT.y, SIDE.y, side), w: lerp(STMT.w, SIDE.w, side) };
      const L = JSON.parse(JSON.stringify(LINES_D01)), wow = span(t, tMin - .25, tMin + .35) * (1 - span(t, tVol + .4, tVol + 1.4));
      L.share.edge = .6 + .4 * wow + .4 * span(t, tSw - .2, tSw + .6) * (.75 + .25 * Math.sin(t * 3.1));
      L.share.hi = .6 + .4 * wow;
      K.stmtBack(ctx, t);
      // ---- the hall (D.01-D.02), again at D.06-D.07
      const up1 = expoOut(span(t, s.a + .25, tGov + .25)), dn1 = expoIn(span(t, tDav - .4, tDav + .5));
      if (up1 > 0 && dn1 < 1) govBuilding(ctx, t, 200, 770 + 360 * (1 - up1) + 420 * dn1, 440, 330, { a: up1 * (1 - dn1), sign: 'THE GOVERNMENT', signU: span(t, tGov - .2, tGov + .3) });
      qMark(ctx, t, 720, 470 + 300 * dn1, 92, span(t, tGov + .1, tGov + .6) * (1 - span(t, tDav - .4, tDav)));
      const up2 = expoOut(span(t, tShr - .5, tShr + .4)), dn2 = expoIn(span(t, tYou + .1, tYou + .9)), door = span(t, tShr + .1, tShr + .6);
      let doorR = null;
      if (up2 > 0 && dn2 < 1) doorR = govBuilding(ctx, t, 170, 800 + 360 * (1 - up2) + 420 * dn2, 380, 290, { a: up2 * (1 - dn2), door, sign: 'THE GOVERNMENT' });
      // ---- the statement and the shadow
      K.stmtHome(ctx, t, { ...pos, lines: L, enough: 1, glow: .25 + .5 * wow });
      const g = K.stmtGeom(pos);
      govShadow(ctx, [g.x, g.y, g.w, g.h], span(t, tGov - .95, tGov + .15), .4 * (1 - sineIO(span(t, tFair - .15, tFair + 1.1))));
      // ---- D.02 name card + quote
      const clipM = c ? sineIO(span(t, c.start - .75, c.start)) * (1 - sineIO(span(t, c.end - .05, c.end + .55))) : 0;
      const cardU = span(t, tDav - .15, tDav + .55) * (1 - span(t, tShr - .4, tShr + .1)), tilt = sineIO(span(t, tRej - .1, tRej + .5)) * (1 - sineIO(span(t, tNot - .3, tNot + .3)));
      if (cardU > 0 && clipM < .35) {
        ctx.save(); ctx.globalAlpha *= 1 - clamp(clipM / .35); ctx.translate(140, 230); ctx.rotate(-.045 * tilt); ctx.translate(-140, -230);
        K.nameCard(ctx, 'David Sacks', "CO-CHAIR, PRESIDENT'S COUNCIL OF ADVISORS ON SCIENCE AND TECHNOLOGY", 140, 230, cardU, { size: 60, sub: 18 });
        caps(ctx, 'FORMER WHITE HOUSE A.I. & CRYPTO CZAR', 142, 293, span(cardU, .35, 1), { size: 18 });
        ctx.restore();
      }
      const qa = span(t, s.w('accelerate') - .5, s.w('accelerate')) * (1 - span(t, tRej - .25, tRej + .2));
      if (qa > 0) {
        const qw = ['accelerate', 'the', 'corporate-government', 'fusion', "we're", 'already', 'sliding', 'toward.'].map((wd, i) => [wd, s.w(['accelerate', 'the corporate', 'corporate', 'fusion', 'we', 'already', 'sliding', 'toward'][i]), wd === 'fusion' ? .9 : 0]);
        ctx.save(); ctx.translate(0, -30 * span(t, tRej - .25, tRej + .2));
        K.quoteCard(ctx, t, { x: 160, y: 430, w: 980, size: 54, words: qw, src: 'X POST · 5 JUN 2026', u: qa });
        ctx.restore();
      }
      // ---- D.03 the bill plate, REJECTS
      const billU = span(t, tRej - .15, tRej + .7), billOut = expoIn(span(t, tNot - .25, tNot + .55));
      if (billU > 0 && billOut < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - billOut; ctx.translate(0, 260 * billOut);
        K.paper(ctx, t, { x: 470, y: 560, w: 620, u: billU, rot: -.02, head: 'U.S. SENATE · S. 4825 (SANDERS)', sub: 'BILL · 18 JUN 2026', rows: [['HALF OF THE BIGGEST A.I. COMPANIES', ''], ['TO THE PUBLIC', '', span(t, s.w('public') - .1, s.w('public') + .4)]] });
        K.stamp(ctx, 'REJECTS', 640, 640, span(t, tPlan - .05, tPlan + .3), { size: 46, col: BLUE.lit, rot: -.12 });
        ctx.restore();
        K.source(ctx, 'S. 4825, AMERICAN A.I. SOVEREIGN WEALTH FUND ACT · 18 JUN 2026 · ALL-IN PODCAST, 13 JUN 2026', span(t, tRej + .2, tRej + .8) * (1 - billOut));
      }
      // ---- C4a: the name card opens into the plate, folds back
      if (c && clipM > 0) clipPlate(ctx, t, s.T, 'C4a', [110, 160, 1000, 160], clipM);
      // ---- D.06 the share card slides out of the hall, D.07 into your hand
      const youU = expoOut(span(t, tYou - .4, tYou + .5)) * (1 - span(t, tVol - .2, tVol + .5));
      let hand = [300, 700];
      if (youU > 0) {
        ctx.save(); ctx.globalAlpha *= youU; K.halo(ctx, 290, 700, 240, .25, P.halo0, P.core1);
        const hs = K.du(ctx, 290, 840 + 40 * (1 - youU), 250, { pose: 'hold', dir: 1, look: .3 * span(t, tFour, tFour + .6) + .4 * wow });
        if (hs && hs.R) hand = [hs.R.x ?? hs.R[0], hs.R.y ?? hs.R[1]];
        ctx.restore();
      }
      const cOut = span(t, tShr + .35, tGov2), cFly = sineIO(span(t, tYou - .25, tYou + .55)), cGone = span(t, tVol - .2, tVol + .4);
      if (doorR && cOut > 0 || cFly > 0) {
        const d0 = doorR ? [doorR[0] + doorR[2] / 2, doorR[1] + doorR[3] / 2] : [360, 640];
        const pA = [lerp(d0[0], 560, expoOut(cOut)), lerp(d0[1], 600, expoOut(cOut))], p = ptAt(qbez(pA, [470, 470], [hand[0] + 6, hand[1] - 18]), cFly);
        const sc = lerp(lerp(.3, 1, expoOut(cOut)), .62, cFly);
        if (cGone < 1) {
          ctx.save(); ctx.globalAlpha *= 1 - cGone; ctx.translate(p[0], p[1]); ctx.rotate(lerp(0, -.18, cFly)); ctx.scale(sc, sc);
          K.halo(ctx, 0, 0, 170, .4 + .5 * wow, GOLD.base, GOLD.core);
          ctx.fillStyle = K.lin(ctx, -80, -50, 80, 50, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(-80, -50, 160, 100, 10); ctx.fill();
          ctx.fillStyle = '#1b2a66'; ctx.fillRect(-80, -50, 160, 22); T(ctx, 'YOUR SHARE', 0, 18, { size: 20, weight: 600, align: 'center', col: '#1b2a66', spacing: .12 });
          ctx.restore();
        }
      }
      // ---- D.07-D.11 four tests
      const boxOut = quartIO(span(t, tVol - .35, tVol + .55));
      caps(ctx, 'FOUR TESTS', BOX.x, BOX.y0 - 70, span(t, tFour - .1, tFour + .4) * (1 - span(t, tVol - .4, tVol)), { size: 24, col: GOLD.lit });
      if (wow > 0) K.halo(ctx, 760, 470, 700, .4 * wow, GOLD.base, GOLD.core);
      for (let i = 0; i < 4; i++) {
        const u = span(t, tFour - .15 + i * .09, tFour + .45 + i * .09); if (u <= 0 || boxOut >= 1) continue;
        const lit = expoOut(span(t, tT[i] - .1, tT[i] + .35)), y = lerp(BOX.y0 + i * BOX.dy, 560, boxOut);
        ctx.save(); ctx.globalAlpha *= 1 - boxOut; ctx.translate(BOX.x, y); ctx.scale(1, 1 - .85 * boxOut); ctx.translate(-BOX.x, -y);
        testBox(ctx, t, BOX.x, y, i + 1, TESTS[i], u, lit, wow + .5 * bump(t, tT[i], .9));
        ctx.restore();
      }
      // ---- D.12 the line of law reaches every dot; a few gifts reach a few
      const dotU = span(t, tVol - .1, tVol + .7), clr = span(t, tSw - 1.1, tSw - .2);
      if (dotU > 0 && clr < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - clr;
        const lawU = expoOut(span(t, tRule - .15, tEv + .2)), lawX0 = 150, lawX1 = 1100, lawY = 572, gifts = [2, 7, 11];
        const fold = span(t, tVol - .2, tVol + .6), lx0 = lerp(BOX.x, lawX0, fold), lx1 = lerp(BOX.x + 58, lawX0 + 30, fold);
        if (fold > 0 && fold < 1) glowLine(ctx, [[lx0, lawY], [lx1 + (lawX0 - lx1) * 0, lawY]], GOLD.base, 5, fold);
        if (lawU > 0) glowLine(ctx, [[lawX0, lawY], [lerp(lawX0, lawX1, lawU), lawY]], GOLD.base, 5);
        if (lawU > 0 && lawU < 1) K.halo(ctx, lerp(lawX0, lawX1, lawU), lawY, 60, .6, GOLD.base, GOLD.core);
        caps(ctx, 'A RULE', lawX0, lawY - 22, span(t, tRule, tRule + .4), { size: 18, col: GOLD.lit });
        DOTS.forEach(([x, y], i) => {
          const ap = span(dotU * 16, i, i + 2); if (ap <= 0) return;
          const gi = gifts.indexOf(i), gl = gi >= 0 ? span(t, tGift + .35 + gi * .16, tGift + .6 + gi * .16) : 0, rl = span(t, tRule - .15 + lawU * 0 + (x - lawX0) / (lawX1 - lawX0) * 1.0, tRule + .2 + (x - lawX0) / (lawX1 - lawX0) * 1.0);
          const on = Math.max(gl, rl);
          ctx.save(); ctx.globalAlpha *= ap; K.icon87(ctx, 'person', x, y + 6, 46, t, { col: mixHex('#3a4790', GOLD.base, on) }); if (on > 0) K.halo(ctx, x, y, 50, .3 * on, GOLD.base, GOLD.core); ctx.restore();
          if (gi >= 0) { const f = expoIn(span(t, tGift - .05 + gi * .16, tGift + .4 + gi * .16)), ga = 1 - span(t, tRule, tRule + .6); if (f > 0 && ga > 0) K.icon87(ctx, 'box', x, lerp(430, y - 34, f), 34, t, { a: ga }); }
        });
        caps(ctx, 'VOLUNTARY GIFTS', 170, 420, span(t, tGift - .1, tGift + .4) * (1 - span(t, tRule - .2, tRule + .2)), { size: 20, col: GOLD.lit });
        big(ctx, [['Only a ', 0], ['rule', .9], [' reaches everyone.', 0]], 150, 400, 58, span(t, tRule - .1, tRule + .4) * (1 - span(t, tRet - .7, tRet - .3)));
        // ---- D.13 the loop: public money in → share back
        const lp = span(t, tRet - .5, tRet + .9);
        if (lp > 0) {
          K.machine(ctx, 620, 330, 34 * expoOut(lp), t, { think: .6 });
          glowLine(ctx, cutPts(LOOP_IN, expoOut(span(t, tRet - .4, tRet + .5))), P.cream, 3, .75);
          glowLine(ctx, cutPts(LOOP_OUT, expoOut(span(t, tRet + .1, tRet + 1.0))), GOLD.base, 4);
          const ia = span(t, tRet + .1, tRet + .5), oa = span(t, tRet + .9, tRet + 1.3);
          if (ia > 0) arrowHead(ctx, 556, 330, 0, 14, rgba(P.cream, ia));
          if (oa > 0) arrowHead(ctx, 990, 628, Math.PI / 2, 16, rgba(GOLD.base, oa));
          for (let k = 0; k < 5; k++) { const ph = (t * .32 + k / 5) % 1; if (ia > 0) { const p = ptAt(LOOP_IN, ph); ctx.fillStyle = rgba(P.cream, .8 * ia); ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 7); ctx.fill(); }
            if (oa > 0) { const p = ptAt(LOOP_OUT, ph); K.halo(ctx, p[0], p[1], 22, .5 * oa, GOLD.base, GOLD.core); } }
          caps(ctx, 'PUBLIC MONEY IN', 150, 300, span(t, tRet, tRet + .4), { size: 20, col: P.cream });
          caps(ctx, 'SHARE BACK', 940, 300, span(t, tRet + .6, tRet + 1), { size: 20, col: GOLD.lit });
          caps(ctx, 'A RETURN ON WHAT THE PUBLIC PUTS IN', 150, 200, span(t, tPub - .3, tPub + .3), { size: 24, col: GOLD.lit });
        }
        ctx.restore();
      }
      // ---- D.14 the ? at the end of the full share bar (MR2)
      qMark(ctx, t, MR2.x, MR2.y, MR2.size, span(t, tSp - .25, tSp + .25), MR2.col);
      void SHARE_FULL; void CYAN; void INK;
    } };
  return [S1];
}
