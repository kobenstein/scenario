// Film 96 · c07 SUBSCRIBE 1 + THE TOTAL (S.01–S.03, F.01–F.08 + clip C2b, B2). One shot: the statement is the spine.
// S1 'S.01' starts on exactly seamS01 (c06's last frame) · the landscape RISES back around the statement: the night plain, the town, the
//    machines, you on the hill; the statement glows like the slip of the leitbild (ANCHOR, S.01) · the quiet mark SUBSCRIBE · THE GOOD
//    TAKEOFF appears, lights once on "subscribe" (S.03, no QR) · TOTAL writes itself (F.01, anchor) · the total bar runs toward ENOUGH TO
//    LIVE WELL (F.02) · today's examples: the share bar shrinks to a top-up (dashed ghost of the full share), the total falls back: NOT YET (F.03)
//    · the landscape sinks again, the statement glides home (frontal, right) · an ALASKA oil-fund check rises in the gap and lands far short
//    of the gold line: WELCOME, NOT A LIVING (F.04) · NORWAY: the oil fund as a disc of light, a slice ≈ $11,000 PER RESIDENT flows into the
//    STATE BUDGET, not to people (F.05) · decades fill the disc 1996 → TODAY, rule card OVER TIME, SPEND NO MORE THAN THE EXPECTED RETURN (F.06)
//    · name card JENS STOLTENBERG; the FUND DISC opens into the C2b plate (F.07 → C2b), nothing else moves, the plate folds back into the
//    disc · the disc clears; the small share bar glows: FOR YEARS, A TOP-UP, NOT A LIVING (F.08) · ends on exactly seamF09 (out: cut) → c08.
import * as K from '../lib/f96_kit.mjs';
import { seamF09, LINES_F09 } from '../lib/f87_seams.mjs';
import { clipPlate } from './clips.mjs';
import { glowLine, cutPts, qbez, ptAt, card, MR2, SHARE_FULL, LINES_S01 } from '../lib/f96_b2.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, T, big, caps, GOLD, BLUE, INK, STMT, SINK } = K;
const ANCH = { x: 800, y: 372, w: 640 };
const DISC = [330, 445, 140];

export default async function c07(Tm, R) {
  void seamF09; void MR2;
  const S1 = { id: 'S.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tCh = s.w('channel'), tRea = s.w('reason'), tSub = s.w('subscribe'), tTot = s.w('total'), tReach = s.w('reach'), tWell = s.w('live well'), tTod = s.w("Today's"),
        tNot = s.w('not yet'), tAl = s.w("Alaska's"), tChk = s.w('check'), tWel = s.w('welcome'), tLiv = s.w('living'), tNor = s.w("Norway's"), tEl = s.w('eleven'), tRes = s.w('resident'),
        tSt = s.w('state'), tPeo = s.w('not for people'), tDec = s.w('decades'), tSav = s.w('saving'), tRule = s.w('rule'), tRet = s.w('expected return'), tFin = s.w('finance minister'),
        c = s.T.clip('C2b'), tSm = s.w('starts small'), tYrs = s.w('for years'), tTop = s.w('top-up'), tLiv2 = s.w('not a living', 1);
      // ---- the landscape rises (anchor) and sinks again
      const up = quartIO(span(t, s.a + .15, tRea + .2)) * (1 - quartIO(span(t, tNot + .55, tChk - .1)));
      const pos = { x: lerp(STMT.x, ANCH.x, up), y: lerp(STMT.y, ANCH.y, up), w: lerp(STMT.w, ANCH.w, up) };
      // ---- the lines
      const L = JSON.parse(JSON.stringify(LINES_S01)), F = LINES_F09;
      const shrink = sineIO(span(t, tTod - .1, tNot + .3));
      L.share.bar = lerp(SHARE_FULL, F.share.bar, shrink);
      L.share.edge = .6 * (1 - shrink) * (1 - span(t, tTot - .5, tTot + .3)) + .7 * span(t, tSm - .2, tSm + .4) * (1 - span(t, s.b - 1.6, s.b - .5));
      L.share.hi = lerp(.6, F.share.hi, span(t, tTot - .5, tTot + .3)) + .4 * span(t, tSm - .2, tSm + .4) * (1 - span(t, s.b - 1.6, s.b - .5));
      const gA = span(t, tTod, tTod + .5) * (1 - span(t, tNor - .5, tNor + .3));
      if (gA > 0) { L.share.ghost = SHARE_FULL; L.share.ghostA = gA; }
      L.total.lab = span(t, tTot - .35, tTot + .3);
      const run = .78 * expoOut(span(t, tReach - .2, tWell + .5));
      L.total.bar = lerp(run, F.total.bar, sineIO(span(t, tNot - .5, tNot + .4)));
      L.total.edge = .8 * span(t, tReach - .1, tReach + .4) * (1 - span(t, tNot - .2, tNot + .4));
      // the Alaska check adds a sliver far short of the line
      const chk = sineIO(span(t, tChk - .1, tWel + .4)), chkOut = span(t, tNor - .4, tNor + .3);
      // ---- draw
      K.payPlain(ctx, t, { sink: SINK * (1 - up), slipOff: true, you: up, machines: up });
      const g = K.stmtHome(ctx, t, { ...pos, lines: L, enough: 1, glow: .25 + .55 * up });
      const out = 1 - span(t, s.b - .9, s.b - .3);
      // subscribe (quiet, no QR)
      K.subscribe(ctx, t, 1500, 300, span(t, tRea, tRea + .7) * (1 - span(t, tTot - .4, tTot + .2)), { pulse: bump(t, tSub - .1, 1.3) });
      big(ctx, [['Not ', 0], ['yet', .9], ['.', 0]], 1260, 300, 96, span(t, tNot - .1, tNot + .4) * (1 - span(t, tNot + .55, tNot + 1.0)));
      // ---- F.04 Alaska: a check rises in the gap and lands far short of the gold line
      if (g.rows && span(t, tAl - .4, tAl) > 0 && chkOut < 1) {
        const tr = g.rows.total, tip = [tr.bx + tr.bw * L.total.bar, tr.by + tr.bh / 2];
        const rise = expoOut(span(t, tAl - .3, tAl + .5)), p = ptAt(qbez([420, 560], [600, 760], [tip[0] + 30, tip[1]]), chk), sc = lerp(1, .12, chk);
        ctx.save(); ctx.globalAlpha *= 1 - chkOut;
        if (chk < 1) { ctx.save(); ctx.translate(p[0], p[1] + 60 * (1 - rise)); ctx.scale(sc, sc); K.paper(ctx, t, { x: 0, y: 0, w: 440, u: rise, rot: -.03, head: 'ALASKA · PERMANENT FUND DIVIDEND', sub: 'YEARLY CHECK · FROM THE OIL FUND', rows: [['PAID TO', 'EVERY RESIDENT']] }); ctx.restore(); }
        if (chk > .9) { const sl = expoOut(span(t, tWel, tWel + .6)) * tr.bw * .035; ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(tip[0] + 4, tr.by, sl, tr.bh, tr.bh / 2); ctx.fill(); K.halo(ctx, tip[0] + 4 + sl, tip[1], 40, .5 * (1 - span(t, tWel + 1, tWel + 2)), GOLD.base, GOLD.core);
          ctx.strokeStyle = rgba(GOLD.deep, .7); ctx.lineWidth = 2; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.moveTo(tip[0] + 8 + sl, tr.by - 10); ctx.lineTo(g.enoughX - 6, tr.by - 10); ctx.stroke(); ctx.setLineDash([]); }
        big(ctx, [['Welcome', .9], [',', 0]], 150, 330, 72, span(t, tWel - .1, tWel + .4));
        caps(ctx, 'NOT A LIVING', 154, 380, span(t, tLiv - .3, tLiv + .2), { size: 26, col: P.cream });
        ctx.restore();
        K.source(ctx, 'ALASKA PERMANENT FUND DIVIDEND · ALASKA BEACON, 30 SEP 2026', span(t, tAl, tAl + .6) * (1 - chkOut));
      }
      // ---- F.05-F.07 Norway: the oil fund disc, the slice to the state budget, decades, the rule
      const nU = span(t, tNor - .2, tNor + .6), nOut = span(t, tSm - .3, tSm + .5);
      const clipM = c ? sineIO(span(t, c.start - .75, c.start)) * (1 - sineIO(span(t, c.end - .05, c.end + .55))) : 0;
      if (nU > 0 && nOut < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - nOut;
        const [dx, dy, dr] = DISC, r = dr * expoOut(nU), fill = expoOut(span(t, tDec - .2, tSav + 1.6)), replay = span(t, tDec - .3, tDec);
        const da = 1 - clamp(clipM / .3);
        if (da > 0) {
          ctx.save(); ctx.globalAlpha *= da;
          K.halo(ctx, dx, dy, r * 2.4, .45, GOLD.base, GOLD.core);
          ctx.fillStyle = rgba('#141d4c', .9); ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); ctx.fill();
          // the fund: full in F.05; in F.06 it refills over the decades (a sweep from 1996 to today)
          const f = replay > 0 ? lerp(1, fill, Math.min(1, replay * 3)) : 1, a0 = -Math.PI / 2;
          ctx.fillStyle = K.rad(ctx, dx - r * .3, dy - r * .3, r * 1.3, [[0, GOLD.lit], [.7, GOLD.base], [1, GOLD.deep]]);
          ctx.beginPath(); ctx.moveTo(dx, dy); ctx.arc(dx, dy, r, a0, a0 + Math.PI * 2 * clamp(f, .002, .9995)); ctx.closePath(); ctx.fill();
          caps(ctx, "NORWAY'S OIL FUND", dx, dy + r + 40, nU, { size: 20, align: 'center', col: GOLD.lit });
          if (replay > 0) { const yr = Math.round(lerp(1996, 2026, fill)); big(ctx, String(yr), dx, dy + 22, 64, replay, { align: 'center', col: '#1b2a66' }); caps(ctx, '1996 → TODAY', dx, dy - 50, replay * span(t, tDec, tDec + .4), { size: 16, align: 'center', col: '#1b2a66' }); }
          ctx.restore();
        }
        // the slice to the state budget
        const sl = span(t, tEl - .2, tEl + .2), fly = sineIO(span(t, tEl + .1, tSt + .1)), bud = span(t, tSt - .6, tSt - .1) * (1 - span(t, tDec - .3, tDec + .2));
        if (sl > 0 && bud > 0 || (sl > 0 && fly < 1 && span(t, tDec - .3, tDec) < 1)) {
          const p = ptAt(qbez([dx + r * .8, dy - r * .3], [660, 470], [620, 700]), fly);
          ctx.save(); ctx.globalAlpha *= 1 - span(t, tDec - .3, tDec + .2); ctx.translate(p[0], p[1]); ctx.rotate(-.3 + fly * .3);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 46 * (1 - .5 * fly), -.24, .24); ctx.closePath(); ctx.fill(); K.halo(ctx, 20, 0, 50, .5, GOLD.base, GOLD.core); ctx.restore();
        }
        card(ctx, 520, 680, 240, 70, 'STATE BUDGET', bud, { hi: span(t, tSt, tSt + .4) });
        big(ctx, [['≈ $11,000', .9]], 520, 440, 58, span(t, tEl - .1, tEl + .4) * (1 - span(t, tDec - .3, tDec + .2)));
        caps(ctx, 'PER RESIDENT', 522, 484, span(t, tRes - .2, tRes + .3) * (1 - span(t, tDec - .3, tDec + .2)), { size: 20, col: GOLD.lit });
        caps(ctx, 'NOT TO PEOPLE', 522, 790, span(t, tPeo - .1, tPeo + .3) * (1 - span(t, tDec - .3, tDec + .2)), { size: 20, col: P.cream });
        K.source(ctx, 'BUDGET 2027 · FINANS NORGE, 7 OCT 2026', span(t, tNor, tNor + .6) * (1 - span(t, tFin - .3, tFin)));
        // the rule card
        card(ctx, 140, 690, 640, 100, ['OVER TIME, SPEND NO MORE', 'THAN THE EXPECTED RETURN'], span(t, tRule - .15, tRule + .45) * (1 - span(t, tFin - .3, tFin + .2)), { hi: span(t, tRet - .2, tRet + .4), size: 24 });
        caps(ctx, 'A SIMPLE RULE', 140, 668, span(t, tRule - .1, tRule + .3) * (1 - span(t, tFin - .3, tFin + .2)), { size: 18, col: GOLD.lit });
        // the name card
        const nc = span(t, tFin - .2, tFin + .5) * (1 - clamp(clipM / .3)) * (1 - span(t, tSm - .6, tSm - .1));
        K.nameCard(ctx, 'Jens Stoltenberg', "NORWAY'S FINANCE MINISTER", 150, 200, nc, { size: 56, sub: 20 });
        ctx.restore();
      }
      if (c && clipM > 0) clipPlate(ctx, t, s.T, 'C2b', [DISC[0] - DISC[2], DISC[1] - DISC[2], DISC[2] * 2, DISC[2] * 2], clipM);
      // ---- F.08 a top-up, not a living
      const tu = out;
      big(ctx, [['For years, a ', 0], ['top-up', .9], [',', 0]], 130, 380, 62, span(t, tYrs - .2, tYrs + .3) * tu);
      big(ctx, 'not a living.', 130, 452, 62, span(t, tLiv2 - .2, tLiv2 + .3) * tu);
      void tCh; void BLUE; void INK; void glowLine; void cutPts; void mixHex; void expoIn; void T;
    } };
  return [S1];
}
