// Film 96 · c09 IF WE NEVER DECIDE · YES · THE THREE ASKS (G.01–G.18 + clip C2c, B3). docs/BRIEF-builders.md · docs/shots.md.
// S1 'G.01' HARD CUT (MR3) from c08's breathing ? on the share track: the darker statement, the SHARE track a blank dashed line at the
//    same spot (G.01) · the rose rent bar grows while the wage bar shrinks, the total falls (G.02) · left: a hill of cyan machines, a few
//    owners on top, gold streams run out of the statement, past you, up to them (G.03) · the landscape rises under the statement, you on
//    the hill, a gold ? (G.04, anchor) · the veil lifts, the lines come back, the share grows, the TOTAL crosses the gold line: Yes. (G.05,
//    wow) · the plain sinks back, ONE GIANT CHECK, crossed out (G.06) · the check drops away, four captions light their rows in turn (G.07)
//    · ? at the share row (G.08) · the share row lifts gold (G.09)
//    carrier: PORTAL into the YOUR SHARE row →
// S2 'G.10' TODAY: the public (people, you) and an A.I. data center; tax breaks and grants flow in on an arc (G.10) · a second arc brings
//    shares back: A TRADE, NOT A TAKING (G.11) · LATER: the inflow is gone, one share is pried out of the building: MIGHT HAVE TO BE TAKEN
//    (G.12) · the scene clears, name card JENS STOLTENBERG · NORWAY'S FINANCE MINISTER, A CHOICE; the card opens into the clip plate (G.13)
//    carrier: the plate (same call on both sides of the cut at the clip start) →
// S3 'C2c' the clip; the plate folds back into the middle of THREE CARDS, the outer two slide out from behind it (G.14) · the three asks
//    write themselves (G.15–G.17) · the cards fly into a blank RULE sheet whose first line waits as a line of light: NO RULE WRITES ITSELF
//    (G.18) · ends on ruleSheet() alone (lib/f96_b3.mjs), c10 starts on the identical call.
import * as K from '../lib/f96_kit.mjs';
import { clipPlate } from './clips.mjs';
import { glowLine, cutPts, qbez, ptAt, arrow, shareCard, askCard, ruleSheet, RULE, veil, qmark } from '../lib/f96_b3.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, big, caps, GOLD, CYAN, INK, PAPER, STMT, SINK, LOSS } = K;

export // an even iris: the circle grows at a steady, eased rate (no exponential burst over the bright paper), B unscaled inside it
function irisEven(ctx, u, [cx, cy, r0], dA, dB) {
  const e = sineIO(clamp(u)), R = Math.hypot(Math.max(cx, 1920 - cx), Math.max(cy, 1080 - cy)) * 1.02, r = lerp(r0, R, e), z = 1 + .08 * e;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); dA(ctx); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); dB(ctx); ctx.restore();
  if (e < .98) { ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8 * (1 - e)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); ctx.restore(); }
}
const CARDS = [{ x: 500, y: 480 }, { x: 960, y: 480 }, { x: 1420, y: 480 }];
export const CARD_W = 420, CARD_H = 300;
const ASKS = ['DECIDE WHILE THE SUMS STILL LOOK SMALL', 'SHARE WITH PEOPLE WHO NEVER TOUCHED A.I.', 'LEAVE THE FUND ALONE IN HARD YEARS'];

export default async function c09(Tm, R) {
  const G = K.stmtGeom(STMT), rows = G.rows;
  // ================================================================ S1 the darker statement → YES → four lines → the share
  const S1 = { id: 'G.01', pre: .35, out: { k: 'fn', lead: .8, dur: 2, fn: (ctx, u, dA, dB) => irisEven(ctx, u, [rows.share.bx + rows.share.bw * .44, rows.share.by + rows.share.bh / 2, 22], dA, dB) },   // opens out of the glowing tip of the share bar
    draw(ctx, t, s) {
      const tEats = s.w('eats'), tWage = s.w('wage'), tGains = s.w('gains'), tOwns = s.w('owns'), r04 = s.r('G.04'), tTotal = s.w('total'), r05 = s.r('G.05'), tYes = s.w('yes'),
        r06 = s.r('G.06'), tCheck = s.w('check'), tFour = s.w('four'), tSm = s.w('smaller'), tAc = s.w('account that'), tSh = s.w('share that'), tRe = s.w('rent that'),
        r08 = s.r('G.08'), tNow = s.w('now'), r09 = s.r('G.09');
      const land = quartIO(span(t, r04 - .35, r04 + 1.1)) * (1 - quartIO(span(t, r06 - .25, r06 + 1)));
      const good = expoOut(span(t, tYes - .5, tYes + .9)), dark = 1 - good;
      // lines: share blank, rent eats the wage → (yes) the good version
      const eat = sineIO(span(t, tEats - .2, tWage + .6));
      const bad = { wage: .34 - .14 * eat, account: .2, share: 0, rent: .12 + .18 * eat };
      const gv = { wage: .34, account: .2, share: .44, rent: .12 };
      const B = {}; for (const k of ['wage', 'account', 'share', 'rent']) B[k] = lerp(bad[k], gv[k], good);
      const L = K.linesAt('total', { warm: lerp(.35, .6, good), bar: B });
      L.share.blank = (1 - good) * (.75 + .25 * Math.sin(t * 2.4)); L.share.hi = 0;
      L.rent.edge = .7 * bump(t, tEats, 1.6); L.total.edge = .9 * bump(t, tYes - .1, 2) + .25 * good;
      const capT = [tSm, tAc, tSh, tRe], capK = ['wage', 'account', 'share', 'rent'];
      capK.forEach((k, i) => { L[k].hi = (L[k].hi || 0) + .7 * span(t, capT[i] - .2, capT[i] + .3) * (1 - span(t, r08 - .2, r08 + .4)); });
      L.share.hi += .9 * span(t, r09 - .3, r09 + .3); L.share.edge = (L.share.edge || 0) + .8 * span(t, r09 - .2, r09 + .4);
      // background
      K.payPlain(ctx, t, { sink: SINK * (1 - land), slipOff: true, you: land, machines: land * good, youX: 560, youPose: 'look' });
      veil(ctx, .45 * dark);
      // G.03 the hill of machines, the owners, the gold streams past you
      const hu = expoOut(span(t, tGains - .5, tGains + .5)) * (1 - span(t, r04 - .4, r04 + .2));
      if (hu > 0) {
        ctx.save(); ctx.globalAlpha *= hu; ctx.translate(0, (1 - hu) * 60);
        ctx.fillStyle = K.lin(ctx, 0, 420, 0, 800, [[0, '#1d2a6a'], [1, '#0c1338']]);
        ctx.beginPath(); ctx.moveTo(150, 800); ctx.quadraticCurveTo(300, 470, 470, 440); ctx.quadraticCurveTo(620, 470, 760, 800); ctx.closePath(); ctx.fill();
        [[300, 640, 16], [380, 540, 13], [560, 520, 14], [640, 660, 17], [470, 610, 12]].forEach(([x, y, r], i) => K.machine(ctx, x, y + 2 * Math.sin(t * .9 + i), r, t + i, { think: .6 }));
        [430, 470, 510].forEach((x, i) => K.person(ctx, x, 444 - (i === 1 ? 4 : 0), 70, { view: 'front', look: 0 }));
        K.halo(ctx, 470, 420, 120, .35 * span(t, tOwns - .3, tOwns + .6), GOLD.base, GOLD.core);
        K.du(ctx, 140, 800, 92, { view: 'side', pose: 'look' });
        for (let k = 0; k < 3; k++) {   // streams out of the statement, past you, up the hill
          const path = qbez([G.x + 10, rows.wage.y + 40 + k * 60], [180 + k * 30, 760 - k * 40], [450 + k * 20, 470]), su = expoOut(span(t, tGains - .2 + k * .15, tOwns + .5 + k * .15));
          glowLine(ctx, cutPts(path, su), GOLD.base, 3, .55);
          for (let j = 0; j < 4; j++) { const ph = ((t * .35 + j / 4 + k * .13) % 1); if (ph < su) { const p = ptAt(path, ph); K.halo(ctx, p[0], p[1], 18, .7, GOLD.base, GOLD.core); } }
        }
        caps(ctx, 'TO WHOEVER OWNS THE MACHINES', 110, 220, span(t, tOwns - .2, tOwns + .4), { size: 22, col: GOLD.lit });
        ctx.restore();
      }
      // the statement
      K.stmtHome(ctx, t, { lines: L, enough: 1, glow: lerp(.1, .3 + .3 * land, good) });
      veil(ctx, .14 * dark);
      // G.04 ? → G.05 Yes.
      const qa = span(t, tTotal - .3, tTotal + .3) * (1 - span(t, tYes - .4, tYes));
      qmark(ctx, t, 600, 560, 170, qa);
      const ya = span(t, tYes - .15, tYes + .4) * (1 - span(t, r06 - .1, r06 + .35));
      big(ctx, [['Yes.', .95]], 470, 560, 150, ya);
      // G.06 one giant check, crossed out → G.07 it drops away
      const cu = span(t, r06 - .1, r06 + .6), cOut = expoIn(span(t, tFour - .2, tFour + .6));
      if (cu > 0 && cOut < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - cOut; ctx.translate(0, cOut * 260);
        const c = K.paper(ctx, t, { x: 430, y: 470, w: 560, u: cu, rot: -.03, head: 'ONE GIANT CHECK', title: 'Pay to everyone', rows: [['FROM', 'ONE SOURCE'], ['FOR', 'A LIVING']], perf: false });
        const xu = expoOut(span(t, tCheck - .1, tCheck + .4)), xu2 = expoOut(span(t, tCheck + .15, tCheck + .6));
        ctx.strokeStyle = rgba(PAPER.ink, .85); ctx.lineWidth = 9; ctx.lineCap = 'round';
        if (xu > 0) { ctx.beginPath(); ctx.moveTo(c.x + 30, c.y + 30); ctx.lineTo(lerp(c.x + 30, c.x + c.w - 30, xu), lerp(c.y + 30, c.y + c.h - 30, xu)); ctx.stroke(); }
        if (xu2 > 0) { ctx.beginPath(); ctx.moveTo(c.x + c.w - 30, c.y + 30); ctx.lineTo(lerp(c.x + c.w - 30, c.x + 30, xu2), lerp(c.y + 30, c.y + c.h - 30, xu2)); ctx.stroke(); }
        ctx.restore();
      }
      // G.07 four captions, one per row, each lighting its row
      const CAP = [['A SMALLER WAGE'], ['AN ACCOUNT THAT GREW'], ['A SHARE THAT GROWS', 'WITH THE MACHINES'], ["RENT THAT CAN'T", 'SWALLOW IT']];
      const capOut = 1 - span(t, s.b - 1.2, s.b - .5);
      CAP.forEach((ln, i) => {
        const k = capK[i], r = rows[k], u = span(t, capT[i] - .2, capT[i] + .35); if (u <= 0) return;
        const dim = i === 2 ? 1 : 1 - .6 * span(t, r08 - .2, r08 + .4), cy = r.y + r.h / 2 + 8;
        ctx.save(); ctx.globalAlpha *= dim * capOut;
        ln.forEach((l, j) => caps(ctx, l, 740, cy + (j - (ln.length - 1) / 2) * 30, u, { size: 22, align: 'right', col: k === 'rent' ? LOSS.hot : GOLD.lit }));
        glowLine(ctx, [[756, cy - 8], [lerp(756, r.x + 6, expoOut(u)), cy - 8]], k === 'rent' ? LOSS.body : GOLD.base, 1.6, .7);
        ctx.restore();
      });
      // G.08 ? beside the share row · G.09 the share
      qmark(ctx, t, 250, rows.share.y + rows.share.h / 2 + 40, 110, span(t, tNow - .3, tNow + .3) * (1 - span(t, r09 - .2, r09 + .2)));
    } };

  // ================================================================ S2 today: the public pays in · trade · later · Stoltenberg
  const DC = [1420, 720, 520], NC = { x: 420, y: 430 };
  const S2 = { id: 'G.10', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tPub = s.w('public'), tTax = s.w('tax breaks'), tGr = s.w('grants'), r11 = s.r('G.11'), tTrade = s.w('trade'), tTaking = s.w('taking'),
        r12 = s.r('G.12'), tLater = s.w('later'), tTaken = s.w('taken'), r13 = s.r('G.13'), tChoice = s.w('choice'), c = s.T.clip('C2c');
      K.stmtBack(ctx, t);
      const sc = 1 - span(t, r13 - .1, r13 + .7);   // the scene clears for the name card
      if (sc > 0) {
        ctx.save(); ctx.globalAlpha *= sc;
        // the public
        const pu = (i) => expoOut(span(t, a + .2 + i * .06, a + .9 + i * .06));
        [180, 250, 320, 470, 540, 610].forEach((x, i) => { const u = pu(i); if (u > 0) { ctx.save(); ctx.globalAlpha *= clamp(u * 2); K.person(ctx, x, 760 + (1 - u) * 20, 120 + (i % 3) * 8, { view: 'front' }); ctx.restore(); } });
        if (pu(3) > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu(3) * 2); K.halo(ctx, 395, 690, 120, .25, P.halo0, P.core1); K.du(ctx, 395, 760, 124, { view: 'side' }); ctx.restore(); }
        caps(ctx, 'THE PUBLIC', 180, 812, span(t, tPub - .2, tPub + .4), { size: 20 });
        // the A.I. building
        K.dataCenter(ctx, t, DC[0], DC[1], DC[2], { build: expoOut(span(t, a + .1, a + 1.1)), lit: 1, seed: 21 });
        caps(ctx, 'A.I. DATA CENTER', DC[0] - 130, 812, span(t, a + .6, a + 1.1), { size: 20, col: CYAN.body });
        // in: tax breaks and grants (stops "later")
        const inP = qbez([420, 600], [880, 230], [DC[0] - 180, 580]), iu = expoOut(span(t, tPub - .1, s.w('pays') + .6)), iOut = 1 - span(t, tLater - .1, tLater + .5);
        if (iu > 0 && iOut > 0) {
          arrow(ctx, inP, iu, GOLD.base, 4, .8 * iOut);
          for (let j = 0; j < 6; j++) { const ph = (t * .3 + j / 6) % 1; if (ph < iu) { const p = ptAt(inP, ph); ctx.save(); ctx.globalAlpha *= iOut; K.halo(ctx, p[0], p[1], 22, .8, GOLD.base, GOLD.core); ctx.restore(); } }
          caps(ctx, 'TAX BREAKS', 700, 300, span(t, tTax - .2, tTax + .3) * iOut, { size: 22, col: GOLD.lit });
          caps(ctx, '· GRANTS', 880, 300, span(t, tGr - .2, tGr + .3) * iOut, { size: 22, col: GOLD.lit });
        }
        // back: shares (now = a trade)
        const outP = qbez([DC[0] - 200, 650], [900, 820], [520, 650]), ou = expoOut(span(t, r11 - .1, tTrade + .4)), oOut = 1 - span(t, tLater - .1, tLater + .5);
        if (ou > 0 && oOut > 0) {
          arrow(ctx, outP, ou, GOLD.lit, 3, .7 * oOut);
          for (let j = 0; j < 3; j++) { const ph = (t * .28 + j / 3) % 1; if (ph < ou) { ctx.save(); ctx.globalAlpha *= oOut; shareCard(ctx, ...ptAt(outP, ph), 46, 1, .1 * Math.sin(t + j)); ctx.restore(); } }
        }
        const nowA = span(t, tTrade - .2, tTrade + .3) * (1 - span(t, tLater - .2, tLater + .2));
        caps(ctx, 'ASK NOW', 760, 160, nowA, { size: 20 });
        big(ctx, [['A trade', .9], [', not a taking.', 0]], 760, 230, 64, span(t, tTrade - .15, tTaking + .3) * (1 - span(t, tLater - .2, tLater + .2)));
        // later: one share pried out of the building
        const la = span(t, tLater - .1, tLater + .4);
        if (la > 0) {
          const pry = span(t, tTaken - 1.1, tTaken - .2), yank = expoIn(span(t, tTaken - .2, tTaken + .5)), sh = 6 * Math.sin(t * 40) * pry * (1 - yank);
          const p0 = [DC[0] - 120 + sh, 600], p1 = [880, 600], p = [lerp(p0[0], p1[0], yank), p0[1] - 30 * Math.sin(Math.PI * yank)];
          glowLine(ctx, [[p0[0], 600], [lerp(p0[0], p1[0], expoOut(span(t, tTaken - .2, tTaken + .6))), 600]], P.cream, 2, .5 * la);
          shareCard(ctx, p[0], p[1], 70, la, -.15 * pry + .2 * yank);
          caps(ctx, 'ASK LATER', 760, 160, la, { size: 20 });
          caps(ctx, 'MIGHT HAVE TO BE TAKEN', 760, 230, span(t, tTaken - .5, tTaken + .1), { size: 30, col: P.cream });
        }
        ctx.restore();
      }
      // G.13 Stoltenberg: name card, A CHOICE, the card opens into the plate
      const nu = span(t, r13 + .1, r13 + .8), m = span(t, c.start - .6, c.start);
      if (nu > 0 && m < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - span(m, 0, .4);
        K.nameCard(ctx, 'Jens Stoltenberg', "NORWAY'S FINANCE MINISTER", NC.x, NC.y, nu, { size: 72 });
        big(ctx, [['A ', 0], ['choice', .9], ['.', 0]], NC.x, NC.y + 170, 64, span(t, tChoice - .15, tChoice + .4));
        ctx.restore();
      }
      if (m > 0) clipPlate(ctx, t, s.T, 'C2c', [NC.x - 30, NC.y - 80, 640, 360], m);
    } };

  // ================================================================ S3 the clip → three cards → the rule sheet
  const S3 = { id: 'C2c', out: { k: 'cut' },
    draw(ctx, t, s) {
      const c = s.T.clip('C2c'), tAsks = s.w('asks'), r15 = s.r('G.15'), r16 = s.r('G.16'), r17 = s.r('G.17'), r18 = s.r('G.18'), tIt = s.w('itself');
      K.stmtBack(ctx, t);
      const fold = span(t, c.end, c.end + .6), fan = quartIO(span(t, tAsks - .5, tAsks + .5)), gather = quartIO(span(t, r18 - .2, r18 + .9));
      const cardT = [r15, r16, r17];
      // the three cards (outer two slide out from behind the middle one), then fly into the rule sheet
      if (fold > .6) {
        [0, 2, 1].forEach((i) => {
          const base = CARDS[i], x0 = lerp(CARDS[1].x, base.x, fan), x = lerp(x0, RULE.x, gather), y = lerp(base.y, RULE.y + (i - 1) * 60, gather), sc = lerp(1, .3, gather);
          const tu = span(t, cardT[i] - .1, cardT[i] + .9), hi = .9 * span(t, cardT[i] - .2, cardT[i] + .3) * (1 - .5 * span(t, cardT[i] + 1.5, cardT[i] + 2.2));
          askCard(ctx, t, { x, y, w: CARD_W * sc, h: CARD_H * sc, num: sc > .6 ? i + 1 : null, text: sc > .6 ? ASKS[i] : null, tu, blank: 1, hi, a: (i === 1 ? 1 : clamp(fan * 3)) * (1 - span(gather, .75, 1)), seed: i + 3, size: 26 });
        });
      }
      if (fold < 1) clipPlate(ctx, t, s.T, 'C2c', [CARDS[1].x - CARD_W / 2, CARDS[1].y - CARD_H / 2, CARD_W, CARD_H], 1 - fold);
      caps(ctx, 'THREE ASKS', 960, 250, span(t, tAsks, tAsks + .5) * (1 - span(t, r18 - .3, r18 + .2)), { size: 22, align: 'center', col: GOLD.lit });
      // G.18 the blank rule sheet, one waiting line of light
      ruleSheet(ctx, t, { u: span(t, r18 + .2, r18 + 1), glow: span(t, tIt - .4, tIt + .4) });
      const na = span(t, tIt - .5, tIt + .2) * (1 - span(t, s.b - .9, s.b - .4));
      big(ctx, [['No rule ', 0], ['writes', .9], [' itself.', 0]], 900, 500, 72, na);
    } };
  return [S1, S2, S3];
}
