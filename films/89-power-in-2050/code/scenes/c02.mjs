// Film 89 · c02 ACT 1 (1.01–1.35, clips K1 Kulveit, K4 Hinton): why the top can't ignore you, and how machines cut the ropes.
// S101 '1.01' TODAY, dusk: people walk to work, you among them               carrier: PORTAL into a lit office window →
// S102 '1.02' your desk under the lamp · 1.03 the paycheck: a slice flies to THE GOVERNMENT · 1.04 the revenue ring ≈ 2/3 TAXES ON WORK
//      · 1.05 a gold line desk → state (YOUR MONDAY → THE STATE) · 1.06 the door opens, a ballot floats down to you (YOUR VOTE)
//                                                                     carrier: SLIDE (the ballot carries the name card in) →
// S107 '1.07' JAN KULVEIT name card · 1.08 a sentence line draws to its glowing end     carrier: PORTAL into the glowing end → K1
// K1   clip (ERSATZ: quote card plate)                                carrier: PULL into the tower top →
// S109 '1.09' the ropes in the many's hands (NEED) · 1.10 CYNICISM crossed · 1.11 tension arrows (HOW POWER WORKS) · 1.12 the WORK hands
//      let go, the tower leans (A STRIKE) · 1.13 coins climb TAXES (A TAX) · 1.14 a ballot climbs VOTE (A VOTE) · 1.15 the top leans to
//      the ropes (3 REASONS) · 1.16 a huge machine disc rises behind the many (? OF 3)   carrier: PULL into a desk screen →
// S117 '1.17' a grid of desks, some screens cyan (NOT ALL) · 1.18 one more (NOT YET)     carrier: SLIDE →
// S119 '1.19' MICHAEL S. BARR name card · 1.20 his words (quote card)                     carrier: IRIS into the tower →
// S121 '1.21' WOW of act 1: the WORK rope frays, strands snap, the tower sways · 1.22 TAXES sags with it   carrier: PULL into the desk →
// S123 '1.23' your desk → state: the gold line thins to a trickle    carrier: SLIDE →
// S124 '1.24' GEOFFREY HINTON name card → K4 clip → S125 '1.25' FORECAST ≠ FACT · 1.26 SOME ANALYSTS DOUBT IT     carrier: IRIS →
// S127 '1.27' only VOTE holds (ONE LEFT · YOUR VOTE)                 carrier: SLIDE →
// S128 '1.28' STEPHEN HOLMES name card · 1.29–1.30 his words, ALLOWED in gold          carrier: PORTAL into ALLOWED →
// S131 '1.31' ALLOWED hangs before the tower · 1.32 a tiny figure raises a hand (NO?) · 1.33 PENSION lands in the many's hands ·
//      1.34 EIGHT-HOUR DAY · 1.35 both sheets rise toward the top (?)   → MID-ROLL 1: HARD CUT (rectangle rhyme) to c03
import * as K from '../lib/f89_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { towerStage, today, deskState, plate, camAt, cam0, word, backing, rowWords, TW, ROPES } from './world89.mjs';
import { clipShot } from './clips89.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, view, viewPt, GOLD, CYAN, STEEL, INK, caps, lab, big, T } = K;

export default async function c02(Tm, R) {
  const r = (id) => R[id];
  // ================================================================ S101 TODAY
  const S101 = { id: '1.01', out: { k: 'portal', lead: .5, dur: 1.2, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 6, win: [1078, 380, 160, 90] },
    draw(ctx, t, s) { today(ctx, t, { cam: camAt(t, { z: 1.0 }, [[s.a, 3, { z: 1.08, fx: 1158, fy: 425 }, sineIO]]), youX: 860 });
      const k = span(t, s.w('Monday', 0, s.a + 1) - .05, s.w('Monday', 0, s.a + 1) + .45); if (k > 0) { backing(ctx, 960, 190, 700, 170, k); word(ctx, 'an ordinary Monday', 960, 220, k, { size: 86 }); } } };

  // ================================================================ S102 YOUR DESK AND THE STATE
  const t2 = r('1.02'), t3 = r('1.03'), t4 = r('1.04'), t5 = r('1.05'), t6 = r('1.06');
  const camD = (t) => camAt(t, { z: 1.25, fx: 560, fy: 640 }, [[t3 + .4, 2.2, { z: 1.0, fx: 960, fy: 560 }, quartIO], [t4 + .3, 2.4, { x: 220, z: 1.08, fx: 1300, fy: 520 }, quartIO], [t5, 2.2, { x: 0, z: 1.0, fx: 960, fy: 560 }, quartIO], [t6 + 1.4, 3.2, { z: 1.1, fx: 700, fy: 620 }, sineIO]]);
  const S102 = { id: '1.02', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const tPay = s.w('paycheck', 0, t3 + .7), tGov = s.w('government', 0, t3 + 1.8), tTwo = s.w('two thirds', 0, t4 + 1.0), tWork = s.w('taxes on work', 0, t4 + 4.5), tPays = s.w('pays', 0, t5 + .6),
        tVote = s.w('vote', 0, t6 + 3.6), tAsk = s.w('ask', 0, t6 + 3.0);
      deskState(ctx, t, { cam: camD(t), slip: span(t, tPay - .2, tPay + .7), slice: span(t, tGov - .6, tGov + .9), label: span(t, tGov, tGov + .5), ring: span(t, tTwo - .6, tWork + .6) * (1 - span(t, t5 - .3, t5 + .3)),
        flow: span(t, t5 + .1, tPays + .6), stateLit: span(t, tPays, tPays + .9), door: span(t, tAsk - .6, tAsk + .3), ballot: span(t, tAsk - .2, tVote + .9) });
      { const k = span(t, tPays + .2, tPays + .7) * (1 - span(t, t6 - .2, t6 + .2)); if (k > 0) { backing(ctx, 960, 180, 1000, 160, k); lab(ctx, 'YOUR MONDAY → THE STATE', 960, 196, k, { size: 38 }); } }
      { const k = span(t, tVote - .05, tVote + .45); if (k > 0) { backing(ctx, 960, 180, 700, 160, k); lab(ctx, 'YOUR VOTE', 960, 196, k, { size: 44 }); } }
    } };

  // ================================================================ S107 JAN KULVEIT
  const S107 = { id: '1.07', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeFrom: .15, fadeTo: .55, radius: 10, win: [1360, 555, 160, 90] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 420, 1000, .42], seed: 7 });
      K.nameC(ctx, 'Jan Kulveit', 'RESEARCHER · PRAGUE', 960, 400, span(t, s.w('Kulveit', 0, s.a + .3) - .1, s.w('Kulveit', 0, s.a + .3) + .7));
      const tL = s.w('Listen', 0, r('1.08')), u = sineIO(span(t, tL - .2, s.b - .3)), x0 = 420, x1 = lerp(420, 1440, u);
      ctx.save(); ctx.strokeStyle = rgba(P.cream, .5); ctx.lineWidth = 3; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(x0, 600); ctx.lineTo(x1, 600); ctx.stroke(); ctx.restore();
      if (u > 0) { K.halo(ctx, x1, 600, 60 + 30 * span(t, s.b - 1, s.b), .7 * u, GOLD.base, GOLD.core); caps(ctx, 'HOW THE SENTENCE ENDS', 960, 680, span(t, tL + .3, tL + .9), { size: 22, col: INK.sub, align: 'center' }); }
    } };
  const K1 = clipShot(Tm, R, 'K1', '1.09', { into: [880, 120, 160] });

  // ================================================================ S109 THE ROPES: HOW POWER WORKS
  const t9 = r('1.09'), t10 = r('1.10'), t11 = r('1.11'), t12 = r('1.12'), t13 = r('1.13'), t14 = r('1.14'), t15 = r('1.15'), t16 = r('1.16');
  const camR = (t) => camAt(t, { z: 1.0 }, [[t12, 1.8, { x: -300, y: 40, z: 1.22, fy: 700 }, quartIO], [t13, 1.8, { x: 330, y: 40, z: 1.2, fy: 700 }, quartIO], [t14, 1.8, { x: 120, y: 30, z: 1.16, fy: 700 }, quartIO],
    [t15, 2.2, { x: 0, y: 0, z: 1.0, fy: 540 }, quartIO], [t16 + .3, 2.8, { x: 0, y: -40, z: .9 }, sineIO]]);
  let disc = [960, 300, 120];
  const S109 = { id: '1.09', out: { k: 'pull', lead: .5, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 8, win: [946, 402, 104, 58] },
    draw(ctx, t, s) {
      const tNeed = s.w('need you', 0, t9 + .4), tCyn = s.w('cynicism', 0, t10 + .5), tPow = s.w('power works', 0, t11 + .6), tStr = s.w('strike', 0, t12 + .2), tWith = s.w('without you', 0, t12 + 2.6),
        tTax = s.w('tax', 0, t13 + .2), tVote = s.w('vote', 0, t14 + .2), tAsk = s.w('ask', 0, t14 + 2.6), tThree = s.w('Three reasons', 0, t15 + .1), tMach = s.w('machine', 0, t16 + 2.5);
      const lean = span(t, tWith - .5, tWith + .6) * (1 - span(t, t13 - .3, t13 + .6));
      const o = towerStage(ctx, t, { cam: camR(t), lean: span(t, tThree, tThree + 1) * .25, sway: -.035 * sineIO(lean),
        arrows: span(t, tPow - .3, tPow + .8) * (1 - span(t, t12 - .2, t12 + .2)), coins: span(t, tTax - .3, tTax + .8) * (1 - span(t, t14, t14 + .5)), ballot: span(t, tVote - .1, tAsk + .5) * (1 - span(t, t15 + .5, t15 + 1)),
        ropes: { WORK: { lit: Math.max(span(t, tNeed - .2, tNeed + .4) * .7, span(t, tStr - .2, tStr + .3)), tag: 1, let: lean },
          TAXES: { lit: Math.max(span(t, tNeed - .2, tNeed + .4) * .7, span(t, tTax - .2, tTax + .3) * (1 - span(t, t14, t14 + .4))), tag: 1 },
          VOTE: { lit: Math.max(span(t, tNeed - .2, tNeed + .4) * .7, span(t, tVote - .2, tVote + .3)), tag: 1 } } });
      // the machine disc rising behind the many
      const mu = expoOut(span(t, tMach - .8, tMach + 1.4));
      if (mu > 0) { const c = camR(t), [x, y] = viewPt(c, .5, 1500, lerp(980, 420, mu)); K.machine(ctx, x, y, 120 * mu + 1, t, { pupil: false, think: .4, a: clamp(mu * 3) }); disc = [x, y, 120]; }
      { const k = span(t, tNeed - .05, tNeed + .45) * (1 - span(t, t10 - .2, t10 + .2)); if (k > 0) { backing(ctx, 960, 180, 700, 170, k); word(ctx, 'they need you', 960, 210, k, { size: 92, warm: .8 }); } }
      { const k = span(t, tCyn - .3, tCyn + .2) * (1 - span(t, t11 - .1, t11 + .3)); if (k > 0) K.chip(ctx, 'CYNICISM', 960, 190, k, { size: 40, cross: span(t, tCyn + .1, tCyn + .5) }); }
      { const k = span(t, tPow - .05, tPow + .45) * (1 - span(t, t12 - .2, t12 + .2)); if (k > 0) { backing(ctx, 960, 180, 900, 160, k); lab(ctx, 'HOW POWER WORKS', 960, 196, k, { size: 44 }); } }
      for (const [tw, s_, tEnd] of [[tStr, 'A STRIKE', t13], [tTax, 'A TAX', t14], [tVote, 'A VOTE', t15]]) { const k = span(t, tw - .05, tw + .4) * (1 - span(t, tEnd - .2, tEnd + .2)); if (k > 0) { backing(ctx, 960, 180, 600, 160, k); lab(ctx, s_, 960, 196, k, { size: 48 }); } }
      { const k = span(t, tThree - .05, tThree + .45) * (1 - span(t, t16 - .2, t16 + .2)); if (k > 0) { backing(ctx, 960, 180, 700, 170, k); word(ctx, '3 reasons', 960, 212, k, { size: 100, warm: .8 }); } }
      { const k = span(t, tMach + .1, tMach + .6); if (k > 0) { backing(ctx, 960, 180, 600, 170, k); word(ctx, '? of 3', 960, 212, k, { size: 100, warm: .2 }); } }
    } };

  // ================================================================ S117 NOT ALL · NOT YET (a grid of desks)
  const t17 = r('1.17'), t18 = r('1.18');
  const S117 = { id: '1.17', out: { k: 'slide', lead: .4, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 520, 1100, .35], seed: 17 });
      const tNot = s.w('Not all', 0, t17), tYet = s.w('Not yet', 0, t18), cy = [2, 9].map((i) => i), n1 = span(t, tNot - .3, tNot + .5), n2 = span(t, tYet - .1, tYet + .4);
      const cam = camAt(t, { z: 1.08 }, [[s.a, 3, { z: 1.0 }, sineIO]]);
      view(ctx, cam, 1, () => { for (let row = 0; row < 3; row++) for (let col = 0; col < 5; col++) { const i = row * 5 + col, x = 330 + col * 315, y = 360 + row * 190, cyan = (i === 2 || i === 9 || i === 12) ? n1 : (i === 6 ? n2 : 0);
        K.desk(ctx, x, y, 200, t, { who: cyan > .5 ? null : 'person', dir: col % 2 ? -1 : 1, lamp: 1 - cyan, screen: 1, screenFn: (c, sx, sy, sw, sh) => { c.fillStyle = rgba(CYAN.body, .85 * cyan); c.fillRect(sx, sy, sw, sh); } });
        if (cyan > .5) K.machine(ctx, x + 12, y - 120, 18, t, { pupil: false, a: span(cyan, .5, 1) }); } });
      { const k = span(t, tNot - .05, tNot + .45) * (1 - span(t, tYet - .25, tYet)); if (k > 0) { backing(ctx, 960, 150, 600, 150, k); word(ctx, 'not all', 960, 178, k, { size: 90 }); } }
      { const k = span(t, tYet - .05, tYet + .35); if (k > 0) { backing(ctx, 960, 150, 600, 150, k); word(ctx, 'not yet', 960, 178, k, { size: 90, warm: .2 }); } }
    } };

  // ================================================================ S119 MICHAEL S. BARR + his words
  const t19 = r('1.19'), t20 = r('1.20');
  const BARR = 'We are already seeing signs that AI may be a labor substitute in some sectors, especially for younger, less-experienced workers.';
  const S119 = { id: '1.19', out: { k: 'iris', lead: .45, dur: 1.1, c: [960, 640, 30] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 440, 1100, .42], seed: 19 });
      const nk = span(t, t19 + .2, t19 + 1) * (1 - span(t, t20 - .5, t20));
      K.nameC(ctx, 'Michael S. Barr', 'GOVERNOR · FEDERAL RESERVE', 960, 430, nk);
      const qu = span(t, t20 - .2, s.b - .6);
      if (qu > 0) K.qcard(ctx, t, { quote: BARR, u: qu, name: 'MICHAEL S. BARR · FEDERAL RESERVE', src: 'SPEECH AT YALE · 12 NOV 2026', size: 56, w: 1400, y: 330, warm: ['substitute', 'younger'] });
    } };

  // ================================================================ S121 THE FRAY (wow of act 1)
  const t21 = r('1.21'), t22 = r('1.22');
  const S121 = { id: '1.21', out: { k: 'pull', lead: .45, dur: 1.2, ease: sineIO, fadeFrom: .4, fadeTo: .9, radius: 12, win: [300, 420, 400, 225] },
    draw(ctx, t, s) {
      const tFray = s.w('fray', 0, t21 + 1.6), tGo = s.w('go with it', 0, t22 + 2.2), fr = span(t, tFray - .9, tFray + .3), sn = span(t, tFray + .1, tFray + .6);
      const shake = Math.sin(Math.PI * span(t, tFray + .1, tFray + 1.6)) * Math.sin(t * 9) * .012;
      const cam = camAt(t, { z: 1.25, x: -330, y: 30, fy: 600 }, [[tFray + .5, 2.4, { x: 0, y: 0, z: 1.0, fy: 540 }, quartIO]]);
      towerStage(ctx, t, { cam, sway: -.04 * sn + shake, ropes: { WORK: { tag: 1, fray: fr, snap: sn, at: .52, lit: .2, let: sn * .6 }, TAXES: { tag: 1, slack: span(t, tGo - .9, tGo + .5) * .8, lit: 0 }, VOTE: { tag: 1 } } });
      { const k = span(t, tFray - .05, tFray + .4) * (1 - span(t, t22 - .2, t22 + .2)); if (k > 0) { backing(ctx, 960, 170, 600, 160, k); word(ctx, 'fraying', 960, 200, k, { size: 96, warm: .2 }); } }
      { const k = span(t, tGo - .05, tGo + .4); if (k > 0) { backing(ctx, 960, 170, 900, 150, k); lab(ctx, 'NO WORK · NO TAXES ON WORK', 960, 186, k, { size: 38 }); } }
    } };

  // ================================================================ S123 the trickle
  const t23 = r('1.23');
  const S123 = { id: '1.23', out: { k: 'slide', lead: .4, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const tStop = s.w('stops', 0, t23 + .6);
      deskState(ctx, t, { cam: camAt(t, { z: 1.02 }, [[s.a, 3, { z: 1.08, fx: 1000 }, sineIO]]), flow: 1, flowW: 1 - .9 * span(t, tStop - .3, tStop + 1), stateLit: 1 - .7 * span(t, tStop, tStop + 1.2), mach: span(t, s.a, s.a + 1) * 1.5, label: 1 });
      const k = span(t, tStop - .05, tStop + .45); if (k > 0) { backing(ctx, 960, 170, 900, 160, k); lab(ctx, 'YOUR MONDAY STOPS PAYING', 960, 186, k, { size: 40 }); }
    } };

  // ================================================================ S124 GEOFFREY HINTON → K4
  const S124 = { id: '1.24', out: { k: 'portal', lead: .45, dur: 1.1, ease: sineIO, fadeFrom: .15, fadeTo: .55, radius: 10, win: [880, 600, 160, 90] },
    draw(ctx, t, s) { plate(ctx, t, { glow: [960, 420, 1000, .42], seed: 24 }); const tn = s.w('Hinton', 0, s.a + .5); K.nameC(ctx, 'Geoffrey Hinton', 'NOBEL LAUREATE · PHYSICS 2024', 960, 420, span(t, tn - .2, tn + .7));
      const tEnd = s.w('to its end', 0, s.a + 3.8), u = sineIO(span(t, tEnd - .6, s.b)); if (u > 0) K.halo(ctx, 960, 645, 40 + 40 * u, .6 * u, GOLD.base, GOLD.core); } };
  const K4 = clipShot(Tm, R, 'K4', '1.25', { into: [880, 470, 160] });

  // ================================================================ S125 FORECAST ≠ FACT · SOME ANALYSTS DOUBT IT
  const t25 = r('1.25'), t26 = r('1.26');
  const S125 = { id: '1.25', out: { k: 'iris', lead: .45, dur: 1.1, c: [960, 470, 30] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 470, 1000, .38], seed: 25 });
      const tF = s.w('forecast', 0, t25), tD = s.w('doubt', 0, t26 + .6), k1 = span(t, tF - .1, tF + .5);
      if (k1 > 0) { word(ctx, 'forecast', 760, 400, k1, { size: 100, warm: .5 }); word(ctx, '≠', 1010, 400, span(t, tF + .3, tF + .8), { size: 100 }); word(ctx, 'fact', 1200, 400, span(t, tF + .6, tF + 1.1), { size: 100, warm: 0 }); }
      const k2 = span(t, t26 - .1, t26 + .6);
      if (k2 > 0) { for (let i = 0; i < 5; i++) K.person(ctx, 700 + i * 130, 760, 150, { dir: i % 2 ? -1 : 1, look: .2, rim: STEEL.lit, light: 1 }); K.chip(ctx, 'SOME ANALYSTS DOUBT IT', 960, 560, span(t, tD - .2, tD + .4), { size: 30, edge: STEEL.lit }); }
    } };

  // ================================================================ S127 ONE LEFT · YOUR VOTE
  const t27 = r('1.27');
  const S127 = { id: '1.27', out: { k: 'slide', lead: .4, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const tOne = s.w('one reason', 0, t27 + 2), tV = s.w('your vote', 0, t27 + 3.6);
      towerStage(ctx, t, { cam: camAt(t, { z: 1.0 }, [[tOne, 2.2, { x: 200, z: 1.12, fy: 620 }, quartIO]]), sway: -.03,
        ropes: { WORK: { tag: 1, fray: 1, snap: 1, at: .52, slack: .9, let: .8 }, TAXES: { tag: 1, slack: .9 }, VOTE: { tag: 1, lit: span(t, tV - .2, tV + .4) } } });
      { const k = span(t, tOne - .05, tOne + .45); if (k > 0) { backing(ctx, 960, 170, 800, 160, k); lab(ctx, 'ONE LEFT · YOUR VOTE', 960, 186, k, { size: 44 }); } }
    } };

  // ================================================================ S128 STEPHEN HOLMES + his words (ALLOWED in gold)
  const t28 = r('1.28'), t29 = r('1.29'), t30 = r('1.30');
  const S128 = { id: '1.28', out: { k: 'portal', lead: .4, dur: 1.0, ease: sineIO, fadeFrom: .1, fadeTo: .5, radius: 8, win: [700, 352, 280, 158] },
    draw(ctx, t, s) {
      plate(ctx, t, { glow: [960, 440, 1100, .42], seed: 28 });
      const tn = s.w('Holmes', 0, t28 + 1);
      K.nameC(ctx, 'Stephen Holmes', 'SCHOLAR · NYU', 960, 430, span(t, tn - .2, tn + .7) * (1 - span(t, t29 - .5, t29)));
      const ws = rowWords(Tm, ['1.29', '1.30']).map(([w, ts]) => [w.replace(/^"|"$/g, ''), ts]);
      if (t > t29 - .4) { const size = 60, lines = [[], []]; ws.forEach((x, i) => lines[i < 11 ? 0 : 1].push(x));
        lines.forEach((ln, li) => { const txt = ln.map((x) => x[0]).join(' '), lw = K.measure(txt, size, true); let xx = 960 - lw / 2;
          for (const [w, ts] of ln) { const k = span(t, ts - .08, ts + .3), gold = /allowed/i.test(w); if (k > 0) K.maskLine(ctx, [[w, gold ? 1 : 0]], xx, 360 + li * 84, size, K.rise(k), { glow: true }); xx += K.measure(w + ' ', size, true); } });
        caps(ctx, 'STEPHEN HOLMES · PROJECT SYNDICATE · AUG 2026', 960, 560, span(t, t29, t29 + .8), { size: 20, col: GOLD.lit, align: 'center' }); }
    } };

  // ================================================================ S131 ALLOWED · NO? · PENSION · EIGHT-HOUR DAY · ?
  const t31 = r('1.31'), t32 = r('1.32'), t33 = r('1.33'), t34 = r('1.34'), t35 = r('1.35'), MR1 = Tm.MR(1);
  const S131 = { id: '1.31', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tNo = s.w('no', 0, t32 + 1.8), tPen = s.w('pensions', 0, t33 + .5), tEight = s.w('eight-hour', 0, t34 + .5), tPast = s.w('get past', 0, t35 + 1.2);
      // 1.35: the camera follows the PENSION sheet up and lands on it: at MR1 it sits at (900, 520), 300 px wide = the 1880s sheet of 2.01
      const cam = camAt(t, { z: 1.05, fy: 540 }, [[t32, 2, { x: -200, y: 60, z: 1.15, fy: 760 }, quartIO], [t33, 2, { x: 0, y: 30, z: 1.0, fy: 600 }, quartIO], [tPast - .3, MR1 - tPast + .2, { x: -10, y: -272, z: 3.125, fx: 900, fy: 520 }, sineIO]]);
      const rise_ = sineIO(span(t, tPast - .4, MR1 - .1));
      towerStage(ctx, t, { cam, ropes: { WORK: { tag: 1, slack: .5, fray: 1, snap: 1, at: .52, let: .5 }, TAXES: { tag: 1, slack: .6 }, VOTE: { tag: 1, lit: .5 } },
        papers: [[rise_, 'PENSION', 700, span(t, tPen - .3, tPen + .3)], [rise_, '8-HOUR DAY', 1220, span(t, tEight - .3, tEight + .3)]] });
      const k = span(t, t31 - .3, t31 + .3) * (1 - span(t, t33 - .3, t33 + .1)); if (k > 0) { const c = cam, [x, y] = viewPt(c, 1, 960, 330); backing(ctx, x, y, 700, 170, k); word(ctx, 'allowed', x, y + 30, k, { size: 110, warm: 1 }); }
      const kn = span(t, t32 + .2, t32 + .8) * (1 - span(t, t33 - .2, t33 + .2)); if (kn > 0) { const [x, y] = viewPt(cam, 1, 640, 852); K.person(ctx, x, y, 140, { armR: [2.9, 3.05], dir: 1, look: .8, rim: GOLD.lit, light: 1 }); lab(ctx, 'NO?', x, y - 190, span(t, tNo - .1, tNo + .3), { size: 40 }); }
      const kq = span(t, tPast, tPast + .4); if (kq > 0) K.qmark(ctx, 1500, 300, 200, kq, t);
    } };
  // the papers of S131 land in the many's hands first (u small), then rise on "get past"; for MR1 the last paper rectangle is the rhyme
  return [S101, S102, S107, K1, S109, S117, S119, S121, S123, S124, K4, S125, S127, S128, S131].filter(Boolean);
}
