// Film 96 · c03 LINE 2 · YOUR ACCOUNT (B.01–B.14 + clip C4b, B1). docs/shots.md rows, docs/BRIEF-builders.md §6. Ends on MR1 (hard cut).
// S1 'B.01' (pre .35) continues c02 S4 (same pure function lineTwo): YOUR ACCOUNT writes, the bar grows year by year, hundreds of company
//    blocks (B.02) gather into one CHILD ACCOUNT card (B.03).   carrier: PORTAL into the card →
// S2 'B.04' a field of dots fills: ~70 MILLION ACCOUNTS (White House, 1 Dec 2026; ~72 million per CNBC, 11 Dec) · one dot becomes the card
//    $1,000 TO START … MUST BE CLAIMED with a CLAIM box (B.05).   carrier: PULL (the picture shrinks into the start point of the curve) →
// S3 'B.06' WOW: the growth curve $1,000 at birth → ~$23,840 at 65 with its counter and the assumption line · the end collapses into a small
//    bar next to ENOUGH TO LIVE WELL (B.07) · you beside the curve, its start BORN 2025–2028 far behind you (B.08).
//    carrier: PULL into the YOUR SHARE row of the statement →
// S4 'B.09' the statement: line 3 glows gold, A SHARE OF WHAT THE MACHINES EARN, a cyan disc (B.09) · a short growth line, ? (B.10) · name card
//    TYLER COWEN, IMPRESSIVE · THE MONEY COMES SLOWLY (B.11) · the clip plate C4b opens out of the growth line and folds back into it.
//    carrier: PORTAL into the growth line →
// S5 'B.12' two lines: +0.5 PERCENTAGE POINT A YEAR barely above the other (B.12) · WOW B.13 over 40 years they spread: ≈ +22 % (1.005^40) ·
//    the gap glows gold, a ? at its end (B.14) → HARD CUT (MR1): c04 C.01 puts the oil platform light exactly where the ? stands (MR1_AT).
import * as K from '../lib/f96_kit.mjs';
import { clipPlate } from './clips.mjs';
import { glowLine, cutPts, qbez, ptOn, enoughLine, ask, lineTwo, acardRect, MR1_AT, push } from '../lib/f96_b1.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, bump, T, big, caps, GOLD, BLUE, CYAN, PAPER, INK, STMT, STEM } = K;
const G = K.stmtGeom(STMT), rect = (r) => [r.x, r.y, r.w, r.h], GR = [STMT.x - G.h * 8 / 9, G.y, G.h * 16 / 9, G.h];

// S2 layout: the dot field and the $1,000 card
const DOT = { x: 150, y: 210, cols: 34, rows: 13, gap: 31 }, PICK = [29, 4], CARD = { x: 1470, y: 470, w: 560 };
const pickXY = [DOT.x + PICK[0] * DOT.gap, DOT.y + PICK[1] * DOT.gap];
// S3 layout: the curve
const CV = { x0: 230, x1: 1290, y0: 700, top: 300 };
const cvX = (a) => CV.x0 + (CV.x1 - CV.x0) * a / 65, cvY = (v) => CV.y0 - (CV.y0 - CV.top) * (v - 1000) / (23840 - 1000);
const CURVE = (() => { const o = []; for (let a = 0; a <= 65; a += .5) o.push([cvX(a), cvY(1000 * 1.05 ** a)]); return o; })();
const START = [CV.x0 - 96, CV.y0 - 54, 192, 108];
// S4 layout: the disc and its growth line
const DISC = [330, 330], GL = [[400, 600], [520, 590], [640, 568], [760, 538]], GLR = [420, 455, 320, 180];
// S5 layout: two lines over 40 years
const TL = { x0: 200, x1: 1500, y: 620, k: 14 }; const tlX = (n) => TL.x0 + (TL.x1 - TL.x0) * n / 40, tlY = (v) => TL.y - (v - 100) * TL.k;
const LO = (() => { const o = []; for (let n = 0; n <= 40; n += .5) o.push([tlX(n), tlY(100)]); return o; })();
const HI = (() => { const o = []; for (let n = 0; n <= 40; n += .5) o.push([tlX(n), tlY(100 * 1.005 ** n)]); return o; })();
const fmt = (v) => '$' + Math.round(v).toLocaleString('en-US');

export default async function c03(Tm, R) {
  const S1 = { id: 'B.01', pre: .35, out: { k: 'portal', lead: .6, dur: 1.6, win: acardRect, radius: 8 }, draw(ctx, t, s) { lineTwo(ctx, t, s); } };

  // ================================================================ S2 ~70 million accounts · $1,000 to start
  const S2 = { id: 'B.04', out: { k: 'pull', lead: .6, dur: 1.5, win: START, radius: 12 },
    draw(ctx, t, s) {
      const tSe = s.w('seventy'), tAc = s.w('accounts'), tCh = s.w('children'), tBa = s.w('babies'), tTh = s.w('thousand'), tSt = s.w('start'), tCl = s.w('claim');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [700, 420, 900, .32], seed: 31 });
      const pick = span(t, tBa - .3, tBa + .5);
      ctx.save(); ctx.globalAlpha *= 1 - .65 * pick;
      K.dotGrid(ctx, t, { x: DOT.x, y: DOT.y, cols: DOT.cols, rows: DOT.rows, gap: DOT.gap, r: 7, n: DOT.cols * DOT.rows, u: span(t, s.a - .2, s.a + 1), litU: sineIO(span(t, tSe - .4, tCh)), on: STEM.base, off: '#26306c' });
      ctx.restore();
      big(ctx, [['~70 million', .9]], 150, 710, 96, span(t, tSe - .15, tSe + .4) * (1 - pick));
      caps(ctx, 'ACCOUNTS FOR AMERICAN CHILDREN', 154, 762, span(t, tAc - .1, tAc + .4) * (1 - pick), { size: 24, col: STEM.lit });
      K.source(ctx, 'WHITE HOUSE, 1 DEC 2026 · ~72 MILLION PER CNBC, 11 DEC 2026', span(t, tAc, tAc + .6) * (1 - pick));
      // one dot lights and flies out, becoming the card
      if (pick > 0) {
        const fly = quartIO(span(t, tBa, tTh + .2)), p = ptOn(qbez(pickXY, [1300, 140], [CARD.x - CARD.w / 2 + 40, CARD.y - 120]), fly);
        K.halo(ctx, pickXY[0], pickXY[1], 60, .6 * pick * (1 - fly), GOLD.base, GOLD.core);
        if (fly < 1) { K.halo(ctx, p[0], p[1], 70, .7, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); }
        const cu = span(t, tTh - .1, tTh + .6);
        if (cu > 0) {
          K.halo(ctx, CARD.x, CARD.y, CARD.w, .25 * cu, GOLD.base, P.core1);
          const r = K.paper(ctx, t, { ...CARD, rot: -.012, u: cu, head: 'CHILD ACCOUNT · NEWBORN', title: '$1,000 to start',
            rows: [['U.S. CITIZENS WITH A', ''], ['SOCIAL SECURITY NUMBER', ''], ['BORN', '2025–2028'], ['MUST BE CLAIMED', '', span(t, tCl - .1, tCl + .4)]] });
          const rr = r.rows[3];
          if (rr) { const bx = rr.x + rr.w - 46, by = rr.y + rr.h / 2; ctx.strokeStyle = PAPER.ink; ctx.lineWidth = 3; ctx.strokeRect(bx - 15, by - 15, 30, 30); K.uiCheck(ctx, bx, by - 2, 26, PAPER.ink, span(t, tCl, tCl + .45)); T(ctx, 'CLAIM', bx - 26, by + 7, { size: 15, weight: 600, col: PAPER.ink2, align: 'right', spacing: .14 }); }
        }
        K.source(ctx, 'U.S. LAW, 2025 (§ 6434, § 530A) · TREASURY', span(t, tSt - .2, tSt + .4));
      }
    } };

  // ================================================================ S3 WOW: $1,000 → ~$23,840 at 65 · small · you missed the start
  const S3 = { id: 'B.06', out: { k: 'pull', lead: .65, dur: 1.5, win: GR, radius: 10 },
    draw(ctx, t, s) {
      const tLe = s.w('Left'), tGr = s.w('grow'), tTw = s.w('twenty-four'), tRe = s.w('retirement'), tRl = s.w('Real'), tSm = s.w('small'), tGn = s.w('grown'), tMi = s.w('missed'), tSt = s.w('start');
      push(ctx, t, s);
      K.ground(ctx, t, { glow: [800, 520, 900, .3], seed: 33 });
      const ax = span(t, s.a - .3, s.a + .5), small = span(t, tRl - .3, tSm + .3), dimC = 1 - .45 * small;
      // axis
      ctx.save(); ctx.globalAlpha *= ax * dimC;
      ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(CV.x0, CV.y0); ctx.lineTo(CV.x1 + 30, CV.y0); ctx.stroke();
      caps(ctx, 'BIRTH', CV.x0, CV.y0 + 38, 1, { size: 18, align: 'center' }); caps(ctx, 'AGE 65', CV.x1, CV.y0 + 38, 1, { size: 18, align: 'center' });
      for (let a = 0; a <= 65; a += 5) { ctx.fillStyle = rgba(INK.sub, .4); ctx.fillRect(cvX(a) - 1, CV.y0, 2, 8); }
      ctx.restore();
      // the curve with its counter riding the tip
      const cu = sineIO(span(t, tLe - .1, tRe + .2)), age = 65 * cu, v = cu >= 1 ? 23840 : 1000 * 1.05 ** age;
      ctx.save(); ctx.globalAlpha *= dimC;
      const c = cutPts(CURVE, cu);
      if (c.length > 1) { ctx.fillStyle = K.lin(ctx, 0, CV.top, 0, CV.y0, [[0, rgba(GOLD.base, .22)], [1, rgba(GOLD.base, 0)]]); ctx.beginPath(); ctx.moveTo(CV.x0, CV.y0); c.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(c.at(-1)[0], CV.y0); ctx.closePath(); ctx.fill(); }
      glowLine(ctx, c, GOLD.base, 5, 1);
      ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(CV.x0, CV.y0, 9, 0, 7); ctx.fill();
      ctx.restore();
      caps(ctx, '$1,000', CV.x0 + 16, CV.y0 - 22, ax * dimC, { size: 22, col: GOLD.lit });
      const tip = c.at(-1);
      if (cu > 0) {
        K.halo(ctx, tip[0], tip[1], 90 + 60 * cu, .55 * (1 - small * .6), GOLD.base, GOLD.core);
        const lab = (cu >= 1 ? '~' : '') + fmt(cu >= 1 ? 23840 : Math.round(v / 10) * 10);
        big(ctx, [[lab, .9]], Math.min(tip[0] + 26, CV.x1 + 40), tip[1] - 26, 34 + 54 * cu, span(t, tLe, tLe + .4) * (1 - small * .5));
        if (cu >= 1) caps(ctx, 'AT 65', CV.x1 + 44, CV.top + 30, span(t, tRe, tRe + .4) * (1 - small * .5), { size: 20, col: GOLD.lit });
      }
      caps(ctx, "ASSUMES 5 % A YEAR AFTER INFLATION · NO FURTHER DEPOSITS · IN TODAY'S MONEY", CV.x0, 800, span(t, tTw - .3, tTw + .4), { size: 18, col: INK.sub, spacing: .12 });
      // B.07 real, but small: the end of the curve flies up into a short bar next to ENOUGH TO LIVE WELL
      const BY = 150, BX0 = 230, BX1 = 1700, EX = BX0 + (BX1 - BX0) * K.ENOUGH_AT, BW = 70;
      if (small > 0) {
        const fl = quartIO(span(t, tRl - .2, tRl + .7)), p = ptOn(qbez([CV.x1, CV.top], [900, 120], [BX0 + BW, BY + 13]), fl);
        if (fl < 1) K.halo(ctx, p[0], p[1], 60, .7, GOLD.base, GOLD.core);
        ctx.save(); ctx.globalAlpha *= small;
        ctx.fillStyle = rgba('#a9b2d8', .13); ctx.beginPath(); ctx.roundRect(BX0, BY, BX1 - BX0, 26, 13); ctx.fill();
        ctx.fillStyle = K.lin(ctx, BX0, 0, BX0 + BW, 0, [[0, GOLD.deep], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(BX0, BY, BW * expoOut(span(t, tRl + .4, tRl + 1.1)), 26, 13); ctx.fill();
        ctx.restore();
        enoughLine(ctx, EX, BY - 34, BY + 60, small, { label: false });
        caps(ctx, 'ENOUGH TO LIVE WELL', EX, BY - 46, small, { size: 18, col: GOLD.lit, align: 'center' });
        caps(ctx, '~$23,840', BX0 + BW + 20, BY + 21, span(t, tRl + .6, tRl + 1.1), { size: 20, col: GOLD.lit });
        caps(ctx, 'SMALL', BX0 + BW + 150, BY + 21, span(t, tSm - .1, tSm + .3), { size: 20, col: INK.sub });
      }
      // B.08 you beside the curve; its start lies far behind you
      const yu = span(t, tGn - .5, tGn + .4);
      if (yu > 0) {
        ctx.save(); ctx.globalAlpha *= expoOut(yu);
        K.halo(ctx, 1420, 620, 200, .25, P.halo0, P.core1);
        K.du(ctx, 1420, CV.y0 + K.drift(t, .5, 9), 170, { dir: -1, look: sineIO(span(t, tMi - .3, tMi + .6)) * .8, pose: 'stand' });
        ctx.restore();
        const su = span(t, tSt - .3, tSt + .3), pulse = .7 + .3 * Math.sin(t * 3);
        K.halo(ctx, CV.x0, CV.y0, 110, .55 * su * pulse, GOLD.base, GOLD.core);
        caps(ctx, 'BORN 2025–2028', CV.x0 - 30, CV.y0 + 74, su, { size: 22, col: GOLD.lit });
      }
    } };

  // ================================================================ S4 line 3 · will they earn that much · Tyler Cowen + clip C4b
  const S4 = { id: 'B.09', out: { k: 'portal', lead: .3, dur: 1.5, win: GLR, radius: 10 },
    draw(ctx, t, s) {
      const tLi = s.w('line that'), tAg = s.w('any age'), tSh = s.w('share of'), tMa = s.w('machines'), tEa = s.w('earn that'), tMu = s.w('much'), tTy = s.w('Tyler'), tIm = s.w('impressive'), tMo = s.w('money to'), tSl = s.w('slowly');
      const C = s.T.clip('C4b');
      const L = K.linesAt('account', { warm: .6 }), pulse = .85 + .15 * Math.sin(t * 2.4);
      L.share.hi = .8 * span(t, s.a - .2, s.a + .6) * pulse; L.share.blank = span(t, s.a, s.a + .6) * pulse;
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      const sr = G.rows.share, out1 = 1 - span(t, tTy - .6, tTy - .1);
      // the machine disc and the gold thread to the share row
      const du = expoOut(span(t, tSh - .6, tSh + .4));
      if (du > 0) {
        K.machine(ctx, DISC[0], lerp(420, DISC[1], du), 62, t, { a: du, think: .5 + .5 * bump(t, tMa, 1.2) });
        K.thread(ctx, DISC[0] + 70, DISC[1] + 10, sr.x - 6, sr.y + sr.h / 2, span(t, tMa - .1, tMa + .7), { col: GOLD.lit, w: 2.5, t });
      }
      caps(ctx, 'A LINE THAT PAYS AT ANY AGE', 150, 470, span(t, tAg - .3, tAg + .3) * (1 - span(t, tSh - .3, tSh)), { size: 22, col: GOLD.lit });
      caps(ctx, 'A SHARE OF WHAT THE MACHINES EARN', 150, 470, span(t, tSh, tSh + .45) * out1, { size: 22, col: GOLD.lit });
      // B.10 a short growth line out of the disc; ?
      const gu = sineIO(span(t, tEa - .4, tMu + .2));
      const m = span(t, C.start - .6, C.start) * (1 - span(t, C.end, C.end + .6));
      if (gu > 0) { glowLine(ctx, cutPts(GL, gu), mixHex(CYAN.body, GOLD.base, gu * .7), 4, 1 - m); K.halo(ctx, ptOn(GL, gu)[0], ptOn(GL, gu)[1], 50, .5 * (1 - m), GOLD.base, GOLD.core); }
      ask(ctx, t, 820, 540, 64, span(t, tMu - .2, tMu + .3) * (1 - span(t, tTy - .5, tTy)));
      // B.11 Tyler Cowen: name card, his two claims word by word
      const nu = span(t, tTy - .25, tTy + .35) * (1 - span(t, C.start - .4, C.start + .1));
      K.nameCard(ctx, 'Tyler Cowen', 'ECONOMIST, GEORGE MASON UNIVERSITY', 150, 700, nu);
      caps(ctx, 'A.I.: IMPRESSIVE', 150, 790, span(t, tIm - .1, tIm + .3) * (1 - span(t, C.start - .4, C.start + .1)), { size: 22, col: CYAN.body });
      caps(ctx, 'THE MONEY COMES SLOWLY', 470, 790, span(t, tSl - .3, tSl + .2) * (1 - span(t, C.start - .4, C.start + .1)), { size: 22, col: GOLD.lit });
      // the clip plate opens out of the growth line, folds back into it
      if (m > 0) clipPlate(ctx, t, s.T, 'C4b', GLR, m);
    } };

  // ================================================================ S5 half a point · over decades it's enormous · who would pay you?
  const S5 = { id: 'B.12', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tHa = s.w('Half'), tPo = s.w('point'), tDe = s.w('decades'), tEn = s.w('enormous'), tWh = s.w('who would'), tSh = s.w('share of'), tTh = s.w('that');
      push(ctx, t, s, .035, MR1_AT[0], MR1_AT[1] - MR1_AT[2] * .36);
      K.ground(ctx, t, { glow: [850, 480, 900, .3], seed: 35 });
      const run = lerp(.12, 1, quartIO(span(t, tDe - .4, tDe + 1.4))) * sineIO(span(t, s.a - .4, tPo));
      ctx.strokeStyle = rgba(INK.sub, .5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(TL.x0, TL.y + 30); ctx.lineTo(TL.x1 + 20, TL.y + 30); ctx.stroke();
      [[0, 'YEAR 0'], [20, '20'], [40, '40 YEARS']].forEach(([n, l]) => caps(ctx, l, tlX(n), TL.y + 68, span(t, n === 40 ? tDe - .2 : s.a, (n === 40 ? tDe : s.a) + .5), { size: 18, align: 'center' }));
      const lo = cutPts(LO, run), hi = cutPts(HI, run);
      // B.14 the gap glows gold
      const gap = span(t, tWh - .5, tWh + .5);
      if (gap > 0 && hi.length > 1) { ctx.save(); ctx.globalAlpha *= gap * (.75 + .25 * Math.sin(t * 2.2)); ctx.fillStyle = K.lin(ctx, TL.x0, 0, TL.x1, 0, [[0, rgba(GOLD.base, .05)], [1, rgba(GOLD.base, .55)]]); ctx.beginPath(); hi.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); [...lo].reverse().forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.fill(); ctx.restore(); }
      glowLine(ctx, lo, BLUE.lit, 4, 1);
      glowLine(ctx, hi, GOLD.base, 5, 1);
      caps(ctx, '+0.5 PERCENTAGE POINT A YEAR', 220, 340, span(t, tPo - .1, tPo + .4) * (1 - span(t, tEn - .3, tEn)), { size: 24, col: GOLD.lit });
      const eu = span(t, tEn - .15, tEn + .4) * (1 - span(t, tWh - .6, tWh - .1));
      big(ctx, [['≈ +22 %', .9]], 220, 330, 104, eu);
      caps(ctx, 'AFTER 40 YEARS (1.005^40)', 226, 384, eu, { size: 22, col: GOLD.lit });
      K.source(ctx, 'ILLUSTRATION · 1.005^40 ≈ 1.22', span(t, tEn, tEn + .5));
      ask(ctx, t, MR1_AT[0], MR1_AT[1], MR1_AT[2], span(t, tTh - .25, tTh + .3));
    } };
  return [S1, S2, S3, S4, S5];
}
