// Film 96 · c10 THREE CHANCES · THE CHANNEL · PAYDAY 2050 · THE END (T.01–T.21 + END, B3). docs/BRIEF-builders.md · docs/shots.md.
// S1 'T.01' starts on exactly handoverT01 (lib/f96_b3.mjs; c09 ends on it): the rule sheet shrinks into the middle of THREE CARDS: NEXT 12
//    MONTHS (T.01) · the cards step up into an index top right, card 1 opens into a CHILD ACCOUNT with a CLAIM box (T.02) · the account shrinks
//    into one dim dot of a 10 × 10 grid of the Dells' gifts, 9 of 10 dim: $250 PER CHILD · 25 MILLION CHILDREN · OVER 90 % UNCLAIMED · CNBC
//    (T.03, wow) · that one dot lights gold: FREE MONEY IN A CHILD'S NAME (T.04)
//    carrier: PORTAL into index card 2 →
// S2 'T.05' THE HEARING: a public hearing room, a data-center model on the table, you raise your hand: ASK FOR A STAKE IN RETURN (T.05) · the
//    room fills with people (T.06)
//    carrier: PORTAL into index card 3 →
// S3 'T.07' card 3: ASK YOUR REPRESENTATIVES WHICH PLANS THEY BACK (T.07) · two bill plates S. 4825 and H.R. 10044, INTRODUCED (T.08) · the
//    statement comes home on the right, the plates fold into its SHARE and WAGE lines (T.09) · the cyan disc fills the bars (T.10) · the other
//    labels write themselves in gold light (T.11) · the first ones glow: ALREADY BEING WRITTEN (T.12) · ends on the frontal statement (cut)
// S4 'T.13' starts on the identical frame: the landscape RISES under the statement, you on the hill: the anchor with the quiet SUBSCRIBE mark
//    (T.13–T.15), LEARN HOW THESE FILMS ARE MADE · WAITLIST · PINNED COMMENT (T.16–T.18) · PAYDAY 2050 (T.19) · the TOTAL clears ENOUGH TO LIVE
//    WELL, the night warms toward dawn (T.20, the film's peak) · each label turns into a ? and writes itself back (T.21) · END: the statement
//    glides into the left half and the picture holds calmly (slow drift only) to the last frame; the right half stays free for the end cards.
import * as K from '../lib/f96_kit.mjs';
import { glowLine, cutPts, qbez, ptAt, shareCard, childCard, askCard, ruleSheet, RULE, handoverT01, qmark } from '../lib/f96_b3.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, GOLD, CYAN, INK, PAPER, STMT, SINK } = K;

const CARDS = [{ x: 500, y: 480 }, { x: 960, y: 480 }, { x: 1420, y: 480 }], CW = 420, CH = 300;
const IDX = [{ x: 1420, y: 190 }, { x: 1580, y: 190 }, { x: 1740, y: 190 }], IW = 136, IH = 96;
const TITLES = ['CHECK FOR AN UNCLAIMED ACCOUNT', 'ASK FOR A STAKE IN RETURN', 'ASK YOUR REPRESENTATIVES WHICH PLANS THEY BACK'];
const win16 = (c) => [c.x - 64, c.y - 36, 128, 72];
// the index of the three chances (top right), active card lit
function index(ctx, t, act, a = 1) {
  if (a <= 0) return; IDX.forEach((c, i) => askCard(ctx, t, { x: c.x, y: c.y, w: IW, h: IH, hi: i === act ? 1 : 0, a: a * (i === act ? 1 : .55), seed: i + 7 }));
  ctx.save(); ctx.globalAlpha *= a; IDX.forEach((c, i) => K.T(ctx, String(i + 1), c.x, c.y + 14, { size: 40, serif: true, align: 'center', col: i === act ? GOLD.lit : INK.sub })); ctx.restore();
}
const GRID = { x: 1060, y: 330, gap: 46 }, PICK = 55, pickXY = [GRID.x + (PICK % 10) * GRID.gap, GRID.y + Math.floor(PICK / 10) * GRID.gap];

export default async function c10(Tm, R) {
  // ================================================================ S1 three chances · the unclaimed accounts
  const S1 = { id: 'T.01', pre: .35, out: { k: 'iris', lead: .6, dur: 1.4, c: [IDX[1].x, IDX[1].y, 40] },   // opens out of index card 2
    draw(ctx, t, s) {
      const a = s.a, r01 = s.r('T.01'), tMonths = s.w('months'), r02 = s.r('T.02'), tCheck = s.w('check'), tUn = s.w('unclaimed'), r03 = s.r('T.03'), tDell = s.w('Dell'),
        tBil = s.w('billions'), tNine = s.w('nine'), tCl = s.w('claimed'), r04 = s.r('T.04'), tFree = s.w('free'), tName = s.w('name');
      const shrink = quartIO(span(t, a + .1, r01 + .6));
      if (shrink <= 0) handoverT01(ctx, t);   // the identical first frame (c09 ends on it)
      else {   // the sheet shrinks into the middle card
        K.stmtBack(ctx, t);
        if (shrink < 1) ruleSheet(ctx, t, { u: 1, glow: 1 - shrink, x: lerp(RULE.x, CARDS[1].x, shrink), y: lerp(RULE.y, CARDS[1].y, shrink), w: lerp(RULE.w, CW * .7, shrink), a: 1 - span(shrink, .7, 1) });
      }
      // the three cards → index
      const fan = quartIO(span(t, r01 - .1, r01 + .8)), toIdx = quartIO(span(t, r02 - .3, r02 + .7));
      if (fan > 0 && toIdx < 1) [0, 2, 1].forEach((i) => {
        const x0 = lerp(CARDS[1].x, CARDS[i].x, fan), x = lerp(x0, IDX[i].x, toIdx), y = lerp(CARDS[i].y, IDX[i].y, toIdx);
        askCard(ctx, t, { x, y, w: lerp(CW, IW, toIdx), h: lerp(CH, IH, toIdx), num: toIdx < .4 ? i + 1 : null, blank: 1 - toIdx, a: (i === 1 ? clamp(shrink * 2) : clamp(fan * 3)), hi: .5 * bump(t, r01 + .3 + i * .15, .9), seed: i + 7 });
      });
      if (toIdx > .98) index(ctx, t, 0);
      big(ctx, [['Next ', 0], ['12 months', .9]], 960, 250, 72, span(t, tMonths - .5, tMonths + .1) * (1 - span(t, r02 - .4, r02)), { align: 'center' });
      // T.02 the child account with a CLAIM box (card 1 opens into it)
      const cu = span(t, r02 - .1, r02 + .7), toDot = expoIn(span(t, r03 - .3, r03 + .5));
      if (cu > 0 && toDot < 1) {
        const x = lerp(lerp(IDX[0].x, 620, expoOut(cu)), pickXY[0], toDot), y = lerp(lerp(IDX[0].y, 470, expoOut(cu)), pickXY[1], toDot), w = lerp(560, 30, toDot);
        ctx.save(); ctx.globalAlpha *= clamp(cu * 2) * (1 - span(toDot, .8, 1));
        const pr = K.paper(ctx, t, { x, y, w, rot: -.02, head: 'CHILD ACCOUNT', sub: 'FOR AN AMERICAN CHILD', rows: [['OPENED FOR', 'A CHILD'], ['CLAIMED', '?']] });
        if (toDot < .3) {   // the CLAIM box
          const bx = x + w * .12, by = pr.y + pr.h - w * .06 + w * .05, cb = span(t, tCheck - .2, tCheck + .3);
          ctx.save(); ctx.globalAlpha *= cb; K.halo(ctx, bx + w * .1, by, w * .3, .5 * (.7 + .3 * Math.sin(t * 3)), GOLD.base, GOLD.core);
          ctx.fillStyle = mixHex('#1c2766', GOLD.base, .6); ctx.beginPath(); ctx.roundRect(bx - w * .12, by - w * .05, w * .44, w * .1, w * .05); ctx.fill();
          K.T(ctx, 'CLAIM', bx + w * .1, by + w * .017, { size: w * .045, weight: 600, align: 'center', col: P.cream, spacing: .2 }); ctx.restore();
        }
        ctx.restore();
      }
      caps(ctx, 'CHECK FOR AN UNCLAIMED ACCOUNT', 110, 790, span(t, tUn - .3, tUn + .3) * (1 - span(t, r03 - .3, r03 + .2)), { size: 24, col: GOLD.lit });
      // T.03 the grid of the Dells' gifts (10 of 100 lit = claimed; 90 dim) · T.04 the one dot lights
      const gu = span(t, r03 + .1, r03 + 1.6);
      if (gu > 0) {
        K.dotGrid(ctx, t, { x: GRID.x, y: GRID.y, cols: 10, rows: 10, gap: GRID.gap, r: 14, n: 10, u: gu, litU: span(t, tNine - .3, tNine + .9), on: GOLD.base, off: '#2b3878' });
        const pk = span(t, tFree - .3, tFree + .5);
        K.halo(ctx, pickXY[0], pickXY[1], 40 + 90 * pk, .3 + .6 * pk, GOLD.base, GOLD.core);
        ctx.fillStyle = mixHex('#3b4a96', GOLD.lit, pk); ctx.beginPath(); ctx.arc(pickXY[0], pickXY[1], 14 + 4 * pk, 0, 7); ctx.fill();
        caps(ctx, '1 DOT = 1 % OF THEIR GIFTS', GRID.x, GRID.y + 10 * GRID.gap + 6, span(t, r03 + .8, r03 + 1.4), { size: 16, col: INK.faint });
      }
      K.nameCard(ctx, 'Michael and Susan Dell', "GIFTS TO CHILDREN'S ACCOUNTS", 130, 260, span(t, tDell - .4, tDell + .4), { size: 58, sub: 20 });
      big(ctx, [['$250', .9]], 110, 440, 104, span(t, tBil - .3, tBil + .3)); caps(ctx, 'PER CHILD', 370, 428, span(t, tBil, tBil + .5), { size: 24, col: GOLD.lit });
      caps(ctx, '25 MILLION CHILDREN', 110, 510, span(t, tBil + .4, tBil + 1), { size: 28, col: P.cream });
      caps(ctx, 'OVER 90 % UNCLAIMED', 110, 566, span(t, tNine - .2, tNine + .4), { size: 28, col: GOLD.lit });
      K.source(ctx, 'CNBC, 1 DEC 2026', span(t, r03 + .5, r03 + 1.1));
      big(ctx, [['Free money', .9], [" in a child's name.", 0]], 110, 700, 54, span(t, tFree - .15, tFree + .4));
    } };

  // ================================================================ S2 the hearing
  const S2 = { id: 'T.05', out: { k: 'portal', lead: .6, dur: 1.4, win: win16(IDX[2]), radius: 10, fadeTo: .25 },
    draw(ctx, t, s) {
      const a = s.a, tData = s.w('data'), tBreak = s.w('break'), tHear = s.w('hearing'), tStake = s.w('stake'), r06 = s.r('T.06'), tFull = s.w('full'), tIgn = s.w('ignore');
      // the room (indigo walls, warm lamps), seen from the back of the hall
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, 1080, [[0, '#0c1236'], [.52, '#1a2560'], [.53, '#141c4c'], [1, '#0a0f2c']]); ctx.fillRect(-200, -200, 2320, 1480);
      for (let i = 0; i < 4; i++) { const x = 360 + i * 400; K.halo(ctx, x, 130, 260, .22 + .03 * Math.sin(t * .7 + i), P.halo0, P.core1); ctx.fillStyle = rgba(GOLD.lit, .8); ctx.fillRect(x - 40, 96, 80, 6); }
      ctx.fillStyle = rgba('#24306e', .9); ctx.fillRect(560, 210, 800, 70); K.T(ctx, 'PUBLIC HEARING', 960, 256, { size: 30, weight: 600, align: 'center', col: P.cream, spacing: .26 });
      caps(ctx, 'TAX BREAK FOR A DATA CENTER', 960, 320, span(t, tBreak - .3, tBreak + .3), { size: 20, align: 'center', col: INK.sub });
      // officials behind the table, the table, the model
      [760, 960, 1160].forEach((x, i) => K.person(ctx, x, 560, 120, { view: 'front' }));
      ctx.fillStyle = K.lin(ctx, 0, 520, 0, 600, [[0, '#2a3576'], [1, '#141c4c']]); ctx.beginPath(); ctx.roundRect(520, 520, 880, 70, 6); ctx.fill();
      K.dataCenter(ctx, t, 960, 524, 240, { build: expoOut(span(t, tData - .5, tData + .5)), lit: 1, seed: 33 });
      caps(ctx, 'DATA CENTER', 960, 620, span(t, tData - .2, tData + .4) * (1 - span(t, r06 - .3, r06)), { size: 18, align: 'center', col: CYAN.body });
      // the crowd fills in (T.06): far row, near row, from the back of the hall
      const far = [], near = []; for (let i = 0; i < 15; i++) far.push(260 + i * 100); for (let i = 0; i < 10; i++) near.push(170 + i * 175);
      far.forEach((x, i) => { const u = span(t, tFull - .6 + ((i * 7) % 15) * .07, tFull - .1 + ((i * 7) % 15) * .07); if (u > 0) { ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.person(ctx, x, 720 + (1 - expoOut(u)) * 20, 150 + (i % 3) * 8, { view: 'back' }); ctx.restore(); } });
      // you, with your hand up (T.05)
      const hand = span(t, tStake - .6, tStake);
      K.halo(ctx, 960, 650, 220, .3 + .2 * hand, P.halo0, P.core1);
      K.du(ctx, 960, 845, 250, { view: 'back', armR: [lerp(.2, 2.85, sineIO(hand)), lerp(.1, 3.0, sineIO(hand))] });
      near.forEach((x, i) => { if (Math.abs(x - 960) < 150) return; const u = span(t, tFull + .1 + ((i * 3) % 10) * .08, tFull + .6 + ((i * 3) % 10) * .08); if (u > 0) { ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.person(ctx, x, 880 + (1 - expoOut(u)) * 20, 240 + (i % 2) * 14, { view: 'back' }); ctx.restore(); } });
      caps(ctx, 'ASK FOR A STAKE IN RETURN', 110, 420, span(t, tStake - .2, tStake + .4), { size: 30, col: GOLD.lit });
      caps(ctx, 'A FULL ROOM', 110, 470, span(t, tFull, tFull + .5), { size: 22, col: P.cream });
      index(ctx, t, 1, 1);
    } };

  // ================================================================ S3 the representatives · the bills · the statement
  const LH = K.stmtGeom(STMT).rows;
  const S3 = { id: 'T.07', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tReps = s.w('representatives'), tPlans = s.w('plans'), r08 = s.r('T.08'), tFund = s.w('fund'), tTok = s.w('token'), tJobs = s.w('jobs'), tIntro = s.w('introduced'),
        r09 = s.r('T.09'), tLine = s.w('line on'), tStmt = s.w('statement'), r10 = s.r('T.10'), tFill = s.w('fill'), r11 = s.r('T.11'), tWrite = s.w('write'), r12 = s.r('T.12'), tAlr = s.w('already', 1);
      K.stmtBack(ctx, t);
      // card 3 (opens out of the index)
      const c3 = span(t, a, a + .6), c3o = 1 - span(t, r08 - .3, r08 + .3);
      askCard(ctx, t, { x: 520, y: 450, w: 720, h: 400, num: 3, text: TITLES[2], tu: span(t, tReps - .4, tPlans + .3), hi: .8, u: c3, a: c3o, size: 34, seed: 9 });
      index(ctx, t, 2, 1 - span(t, r08 - .3, r08 + .3));
      // the statement comes home (T.09) and gets its lines
      const su = span(t, r09 - .3, r09 + .8);
      const fold = [quartIO(span(t, tLine - .5, tLine + .5)), quartIO(span(t, tLine - .2, tStmt + .4))];   // plate 1 → share row, plate 2 → wage row
      const fill = (i) => expoOut(span(t, tFill - .1 + i * .16, tFill + .7 + i * .16));
      const BAR = { wage: .34, account: .2, share: .44, rent: .12, total: .86 };
      const L = K.linesAt('blank');
      K.LINES.forEach((k, i) => { L[k].bar = BAR[k] * fill(i); L[k].edge = .5 * bump(t, tFill + .2 + i * .16, .8); L[k].lab = span(t, tWrite - .2 + i * .14, tWrite + .4 + i * .14); });
      L.wage.warm = .8; L.share.lab = Math.max(L.share.lab, span(fold[0], .8, 1)); L.wage.lab = Math.max(L.wage.lab, span(fold[1], .8, 1)); L.account.lab = Math.max(L.account.lab, span(t, r09 + .2, r09 + .9));
      ['account', 'share', 'wage'].forEach((k, i) => { L[k].hi = .8 * span(t, tAlr - .3 + i * .15, tAlr + .3 + i * .15) * (1 - span(t, s.b - 1.2, s.b - .4)); });
      if (su > 0) K.stmtHome(ctx, t, { lines: L, enough: span(t, r09 + .3, r09 + 1), u: su });
      // the two bills (T.08) → fold into the share and wage lines (T.09)
      const BILLS = [['S. 4825', 'AMERICAN A.I. SOVEREIGN WEALTH FUND ACT', '18 JUN 2026', tFund, 'share'], ['H.R. 10044', 'AI TAX AND WORK PROTECTION ACT', '6 AUG 2026', tJobs, 'wage']];
      BILLS.forEach(([no, name, date, tt, k], i) => {
        const u = span(t, r08 + i * .5 - .1, r08 + i * .5 + .6), f = fold[i]; if (u <= 0 || f >= 1) return;
        const r = LH[k], x0 = 130, y0 = 330 + i * 230, x = lerp(x0, r.x + 20, f), y = lerp(y0, r.y + 10, f), sc = lerp(1, .12, f);
        ctx.save(); ctx.globalAlpha *= clamp(u * 2) * (1 - span(f, .7, 1)); ctx.translate(x, y + (1 - expoOut(u)) * 30); ctx.scale(sc, sc);
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(10, 14, 680, 180, 12); ctx.fill();
        ctx.fillStyle = K.lin(ctx, 0, 0, 680, 180, [[0, '#24306e'], [1, '#141c4c']]); ctx.beginPath(); ctx.roundRect(0, 0, 680, 180, 12); ctx.fill();
        ctx.fillStyle = GOLD.base; ctx.fillRect(0, 16, 6, 148);
        K.T(ctx, no, 34, 74, { size: 58, serif: true, col: P.cream });
        caps(ctx, name, 36, 120, 1, { size: 20, col: P.cream, spacing: .1 });
        caps(ctx, `${date} · INTRODUCED`, 36, 156, span(t, tIntro - .3, tIntro + .3) + (i === 0 ? 0 : 0), { size: 18, col: GOLD.lit });
        ctx.restore();
      });
      K.source(ctx, 'U.S. CONGRESS (GOVINFO) · S. 4825, 18 JUN 2026 · H.R. 10044, 6 AUG 2026', span(t, r08 + .4, r08 + 1) * (1 - span(t, r09 + .2, r09 + .8)));
      // T.10 the machine fills the bars, T.11 we write the lines, T.12 the first ones glow
      const g = K.stmtGeom(STMT), e = sineIO(span(t, tFill - .5, tFill + 1.3)), back2 = sineIO(span(t, tWrite - .3, tWrite + 1)), da = span(t, r10 - .6, r10) * (1 - span(t, tWrite + .6, tWrite + 1.3));
      if (da > 0) { const x = lerp(lerp(420, g.rows.total.bx + g.rows.total.bw * .8, e), 360, back2), y = lerp(lerp(330, g.rows.total.by - 40, e), 300, back2); K.machine(ctx, x, y, lerp(56, 34, Math.max(e * .6, back2)), t, { a: da, think: .8 * bump(t, tFill, 1.6) }); }
      big(ctx, [['A.I. fills in ', 0], ['the numbers.', 0]], 120, 420, 60, span(t, tFill - .2, tFill + .3) * (1 - span(t, tWrite - .3, tWrite)), { col: CYAN.core });
      big(ctx, [['We ', 0], ['write', .9], [' the lines.', 0]], 120, 420, 76, span(t, tWrite - .15, tWrite + .4) * (1 - span(t, s.b - .8, s.b - .35)));
      caps(ctx, 'ALREADY BEING WRITTEN', 124, 480, span(t, tAlr - .2, tAlr + .4) * (1 - span(t, s.b - .8, s.b - .35)), { size: 22, col: GOLD.lit });
    } };

  // ================================================================ S4 the anchor · the channel · payday 2050 · the end picture
  const HOLD = { x: 820, y: 380, w: 620 }, ENDP = { x: 500, y: 392, w: 600 };
  const S4 = { id: 'T.13', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tSub = s.w('subscribe'), r16 = s.r('T.16'), r18 = s.r('T.18'), r19 = s.r('T.19'), tFifty = s.w('fifty'), r20 = s.r('T.20'), tClear = s.w('clears'),
        r21 = s.r('T.21'), tQ = s.w('question'), tLoud = s.w('loud'), rEnd = s.r('END');
      const up = quartIO(span(t, a + .15, a + 2.2)), go = quartIO(span(t, tLoud - 1.4, rEnd + .9));
      const pos = { x: lerp(lerp(STMT.x, HOLD.x, up), ENDP.x, go), y: lerp(lerp(STMT.y, HOLD.y, up), ENDP.y, go), w: lerp(lerp(STMT.w, HOLD.w, up), ENDP.w, go) };
      const clear = expoOut(span(t, tClear - .5, tClear + 1.4)), dawn = sineIO(span(t, r20 - .3, r20 + 3.5));
      const L = K.linesAt('blank'), BAR = { wage: .34, account: .2, share: .44, rent: .12 };
      K.LINES.forEach((k) => { L[k].lab = 1; L[k].bar = BAR[k] ?? 0; }); L.wage.warm = .8;
      L.total.bar = lerp(.86, .98, clear); L.total.edge = .25 * up + .9 * bump(t, tClear - .1, 2.4) + .3 * clear; L.total.hi = .7 * bump(t, tClear, 2.6);
      // T.21 each label becomes the question it began as, then writes itself back
      K.LINES.forEach((k, i) => { const q = bump(t, r21 + .2 + i * .55, 1.4); L[k].lab = 1 - q; L[k]._q = q; });
      // the plain rising under the statement; dawn toward the end
      K.payPlain(ctx, t, { sink: SINK * (1 - up), slipOff: true, you: up, machines: up, youX: 560, youPose: 'look', cam: { z: 1 + .01 * up * Math.sin(t * .21), x: 6 * up * Math.sin(t * .13) } });
      if (dawn > 0) {
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = K.lin(ctx, 0, 220, 0, 760, [[0, rgba('#ff9a5c', 0)], [.7, rgba('#ff9a5c', .22 * dawn)], [1, rgba('#ffc27a', .38 * dawn)]]); ctx.fillRect(-200, 220, 2320, 540);
        ctx.restore();
      }
      K.halo(ctx, pos.x, pos.y + pos.w * .2, pos.w * 2.1, (.35 + .25 * clear) * up, GOLD.base, P.core1);
      if (clear > 0) K.halo(ctx, pos.x, pos.y, pos.w * 2.6, .35 * bump(t, tClear, 3) + .12 * clear, GOLD.base, GOLD.core);
      const st = K.stmtHome(ctx, t, { ...pos, glow: lerp(.25, .8 + .2 * clear, up), lines: L, enough: 1 });
      // the ? in place of each label (T.21)
      const gg = K.stmtGeom(pos);
      K.LINES.forEach((k) => { const q = L[k]._q; if (q > .02) { const r = gg.rows[k]; K.T(ctx, '?', r.x + 10 + pos.w * .075 * .2, r.y + r.h / 2 + pos.w * .02, { size: pos.w * .07, serif: true, col: PAPER.ink, a: q }); } });
      // the channel: the quiet mark, the course sentence (right half, gone before PAYDAY)
      const ch = span(t, a + 1.2, a + 2) * (1 - span(t, r19 - .8, r19 - .2));
      K.subscribe(ctx, t, 1520, 330, ch, { pulse: bump(t, tSub - .1, 1.2) });
      caps(ctx, 'LEARN HOW THESE FILMS ARE MADE', 1520, 520, span(t, r16, r16 + .5) * ch, { size: 22, align: 'center', col: P.cream });
      caps(ctx, 'WAITLIST · PINNED COMMENT', 1520, 566, span(t, r18, r18 + .5) * ch, { size: 22, align: 'center', col: GOLD.lit });
      // PAYDAY 2050 (T.19), gone before the end picture
      const pa = span(t, r19 - .15, r19 + .45) * (1 - span(t, tLoud - 1.6, tLoud - .6));
      big(ctx, 'PAYDAY', 1336, 470, 132, pa);
      big(ctx, [['2050', 1]], 1330, 330, 200, span(t, tFifty - .5, tFifty + .2) * (1 - span(t, tLoud - 1.6, tLoud - .6)));
    } };
  return [S1, S2, S3, S4];
}
