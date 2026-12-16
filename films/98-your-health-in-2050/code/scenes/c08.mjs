// Film 98 · c08 · B3 · rows 5.01 – 5.12 + clip C3 (step 3: a rule for everyone · the A.I. lab chief · the bar is too low)
// S1 '5.01' (opens at MR 3) THE WHO RULE: the turning globe of 4.33 (same place, same size: hard cut at the mid-roll) travels on an arc into
//    its slot and the rule card GROWS OUT OF IT: FOR PANDEMICS · A first rule, agreed. · THE WHO PANDEMIC AGREEMENT · 5.02 IN A PANDEMIC
//    EMERGENCY, all a maker makes against the pathogen = ten boxes (100 %); on "a fifth" two boxes lift: 20 % · A FIFTH, OFFERED TO THE WHO
//    · 5.03 box one gets a gift ribbon (AT LEAST HALF OF IT DONATED), box two a price tag (THE REST AT AFFORDABLE PRICES), both fly into the
//    globe, gold points light (THE COUNTRIES IN GREATEST NEED) · 5.04 the other boxes sink, name card TEDROS ADHANOM GHEBREYESUS ·
//    DIRECTOR-GENERAL, WHO · ON THE DAY IT PASSED, a 16:9 frame draws itself                carrier: the clip OPENS out of the frame (openFn) →
// C3 the clip (Tedros, full frame, scenes/clips98.mjs); out: PULL into C3_INTO = calendar cell A of S2 (20 May 2025)
// S2 '5.05' THE CALENDAR: cell A (the clip landed in it), a month strip runs to cell C: May 2027 · DETAILS DUE · PABS ANNEX · TO BE SETTLED
//    · 5.06 stamp A TARGET, NOT A PROMISE (steel) · 5.07 the calendar drops away, the stamp's outline grows into the STEP 3 OF 3 card
//    (A rule for everyone · AGREED BEFORE THE EMERGENCY, a tick on "agreed") · 5.08 a cyan A.I. lab disc sends out new capsules; the card
//    shrinks and slides over the row, every capsule it passes turns gold: The same deal · COULD COVER THE CURES A.I. FINDS
//                                                                                     carrier: the camera pans on with the card (panFn) →
// S3 '5.09' THE ESSAY: Machines of Loving Grace · DARIO AMODEI · CEO OF ANTHROPIC, the quote writes itself, marker on "a terrible moral
//    failure" · 5.10 the page moves up, a time strip YEARS AFTER POWERFUL A.I.: the gold span +5 … +10, A GOOD SHARE OF THE HEALTH GAINS
//    REACHES THE POOREST · 5.11 today's steel bar runs to 8 inside the span, a flap row 8 YEARS LATE: Roughly today's wait. · 5.12 everything
//    leaves but the span; two standards grow and the span DROPS onto their pegs: it is a high-jump bar, The bar is too low.
//                                                 carrier: CUT, pixel-matched: c09 opens on the same hjFrame(t) (lib/f98_b3.mjs) →
// Every time comes from the words of audio/timing.json (Tm.G) or the clip slot; no seconds are written here.
import * as K from '../lib/f98_kit.mjs';
import { openFn, clipShot } from './clips98.mjs';
import { sayLine, zoomAt, ease, pill, frameRect, ruleCardB3, prodRow, calCell, stampM, chip, capsSwap, globeDots, essayPlate, rod, HJ, hjTimes, hjCam, hjBar, hjFrame, panB3 } from '../lib/f98_b3.mjs';
const { P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, drift, GOLD, CYAN, INK, STEEL } = K;

export const C3_INTO = [170, 330, 448];   // [x, y, w] 16:9: calendar cell A of S2, where the clip C3 lands

export default async function c08(Tm, R) {
  const G = (ph, from, nth = 0) => Tm.G(ph, nth, from);

  // ================================================================ S1 the WHO rule (MR 3 → C3)
  const G0 = [960, 470, 230], G1 = [500, 350, 120], CARD = { x: 320, y: 180, w: 1280, h: 630 }, ROW = { x0: 456, gap: 112, y: 712, bw: 96 }, FR = [1080, 470, 480];
  const t501 = R['5.01'], t504 = R['5.04'];
  const m1 = {
    For: G('For pandemics', t501 - .5), first: G('first rule', t501), rule: G('rule', t501), agreed: G('agreed', t501), who: G('World Health', t501), pa: G('pandemic agreement', t501),
    emerg: G('pandemic emergency', R['5.02'] - .3), makers: G('drug makers', R['5.02']), join: G('join', R['5.02']), fifth: G('fifth', R['5.02']),
    don: G('donated', R['5.03']), rest: G('the rest', R['5.03']), aff: G('affordable', R['5.03']), ctry: G('countries', R['5.03']), need: G('greatest need', R['5.03']),
    ted: G('Tedros', t504), day: G('on the day', t504), passed: G('passed', t504),
  };
  const cam1 = (t) => ({ z: 1 + .035 * ease(t, m1.For + .4, m1.passed + 1.5), fx: 960, fy: 495 });
  const scr1 = (t, x, y) => { const c = cam1(t); return [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z, c.z]; };
  // the globe of 4.33 travels on an arc into the card's globe slot (it arrives while the card opens out of it)
  const globeAt = (t) => { const k = quartIO(span(t, m1.For - .35, m1.For + 1.25)); return [lerp(G0[0], G1[0], k), lerp(G0[1], G1[1], k) - Math.sin(Math.PI * k) * 60, lerp(G0[2], G1[2], k)]; };
  const S1 = { id: '5.01', pre: t501 - Tm.MR(3),
    out: { k: 'fn', lead: .5, dur: 1.05, fn: (ctx, u, dA, dB, t) => { const p = scr1(t, FR[0], FR[1]); openFn([p[0], p[1], FR[2] * p[2]])(ctx, u, dA, dB, t); } },
    draw(ctx, t) {
      const g = globeAt(t), X = 680, out4 = span(t, t504 - .35, t504 + .35);
      K.ground(ctx, t, { glow: [g[0], g[1], 640 + g[2] * 1.6, .5], seed: 81, stars: 60 });
      ctx.save(); const c = cam1(t); zoomAt(ctx, c.z, c.fx, c.fy);
      ruleCardB3(ctx, t, { ...CARD, g, u: span(t, m1.For - .1, m1.For + 1.5) });
      K.globe(ctx, g[0], g[1], g[2], t);
      globeDots(ctx, g[0], g[1], g[2], t, span(t, m1.need - .2, m1.need + 1.1));
      // the title block (5.01)
      caps(ctx, 'FOR PANDEMICS', X, 266, span(t, m1.For + .9, m1.For + 1.4), { size: 26, col: GOLD.lit, spacing: .24 });
      sayLine(ctx, t, [['A', m1.first - .12], ['first', m1.first, .9], ['rule,', m1.rule, .9], ['agreed.', m1.agreed]], X, 356, 84);
      caps(ctx, 'THE WHO PANDEMIC AGREEMENT', X + 2, 418, span(t, m1.who - .1, m1.who + .4), { size: 26, col: STEEL.lit, spacing: .2 });
      caps(ctx, 'ADOPTED 20 MAY 2025', X + 2, 458, span(t, m1.pa - .1, m1.pa + .4), { size: 20, col: INK.sub, spacing: .2 });
      // 5.02 – 5.03: the production row (one box = 10 % of all they make against the pathogen)
      chip(ctx, 'IN A PANDEMIC EMERGENCY', X, 520, span(t, m1.emerg - .1, m1.emerg + .5), { t, a: 1 - out4 });
      const fly = span(t, m1.ctry - .1, m1.need + .8), aim = span(t, m1.fifth - .15, m1.fifth + .5), rout = span(t, t504 - .4, t504 + .7);
      prodRow(ctx, t, { ...ROW, u: span(t, m1.makers - .2, m1.join + .5), aim, split: span(t, m1.don - .25, m1.don + .55), tag: span(t, m1.aff - .35, m1.aff + .45), fly, to: [g[0], g[1]], out: rout });
      caps(ctx, 'ALL THEY MAKE AGAINST THE PATHOGEN = 100 %', ROW.x0 - 48, 778, span(t, m1.makers + .3, m1.makers + .9) * (1 - rout), { size: 20, col: INK.sub, spacing: .16 });
      big(ctx, [['20 %', .95]], ROW.x0 + ROW.gap / 2, 588, 80, aim * (1 - span(fly, 0, .3)), { align: 'center' });
      capsSwap(ctx, t, [['A FIFTH, OFFERED TO THE WHO', m1.fifth, GOLD.lit], ['AT LEAST HALF OF IT DONATED', m1.don, GOLD.core], ['THE REST AT AFFORDABLE PRICES', m1.rest, P.cream], ['→ THE COUNTRIES IN GREATEST NEED', m1.ctry, GOLD.lit]], X + 22, 604, { size: 28, out: out4 });
      // 5.04: the head of the WHO, on the day it passed; the frame the clip opens out of
      K.nameCard(ctx, 'Tedros Adhanom Ghebreyesus', 'DIRECTOR-GENERAL, WHO', 410, 664, span(t, t504 + .25, t504 + 1.05), { size: 52, sub: 22 });
      caps(ctx, 'ON THE DAY IT PASSED', 412, 752, span(t, m1.day - .1, m1.day + .4), { size: 26, col: GOLD.lit, spacing: .22 });
      frameRect(ctx, FR[0], FR[1], FR[2], span(t, m1.ted - .3, m1.ted + .9), { label: 'WHO · 20 MAY 2025', size: 20 });
      ctx.restore();
      K.source(ctx, 'WHO PANDEMIC AGREEMENT (WHA78.1) · ART. 12.6 · ADOPTED 20 MAY 2025 · ANNEX STILL UNDER NEGOTIATION', span(t, m1.emerg, m1.emerg + .6) * (1 - span(t, m1.ted, m1.ted + .5)));
    } };

  // ================================================================ C3 (the clip pulls back into calendar cell A)
  const SC3 = clipShot(Tm, R, 'C3', '5.05', { into: C3_INTO });

  // ================================================================ S2 the calendar → STEP 3 OF 3 → the same deal
  const t505 = R['5.05'], t506 = R['5.06'], t507 = R['5.07'], t508 = R['5.08'];
  const m2 = { det: G('The details', t505 - .3), set: G('settled', t505), may: G('next May', t505), tgt: G('A target', t506 - .3), agr: G('agreed before', t507),
    same: G('same deal', t508), cover: G('cover', t508), finds: G('finds', t508) };
  const CA = C3_INTO, CC = [1302, 330, 448], SY = 664, XA = CA[0] + CA[2] / 2, XC = CC[0] + CC[2] / 2, MX = (m) => lerp(XA, XC, m / 24);
  const SC = [510, 320, 900, 300], LAB = [250, 640], PX = (i) => 640 + i * 150, ts0 = m2.cover - .25, ts1 = m2.finds + .35;
  const cam2 = (t) => ({ z: 1 + .025 * ease(t, t505 - 1, t508 + 3.5), fx: 960, fy: 520 });
  const S2 = { id: '5.05', out: { k: 'fn', lead: .7, dur: 1.5, fn: panB3({ dir: -1 }) },
    draw(ctx, t) {
      K.ground(ctx, t, { glow: [lerp(560, 1300, ease(t, m2.det, m2.may + .6)), 480, 1000, .42], seed: 82, stars: 50 });
      ctx.save(); const c = cam2(t); zoomAt(ctx, c.z, c.fx, c.fy);
      const ex = (i) => span(t, t507 - .2 + i * .12, t507 + .55 + i * .12);   // 5.07: the calendar drops away, cell A first
      const drop = (k, fn) => { if (k >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - k; ctx.translate(0, 280 * expoIn(k)); fn(); ctx.restore(); };
      drop(ex(1), () => {   // the month strip May 2025 → May 2027
        const L = expoOut(span(t, m2.det - .15, m2.set + .45)); if (L <= 0) return;
        ctx.fillStyle = rgba(INK.sub, .7); ctx.fillRect(XA, SY - 1.5, (XC - XA) * L, 3);
        for (let m = 0; m <= 24 * L + 1e-6; m++) { const y12 = m % 12 === 0, hh = y12 ? 18 : 9; ctx.fillStyle = rgba(y12 ? P.cream : INK.sub, y12 ? .9 : .6); ctx.fillRect(MX(m) - 1, SY - hh, 2, hh * 2); }
        caps(ctx, 'MAY 2026', MX(12), SY + 46, span(L, .45, .7), { size: 18, col: INK.sub, align: 'center', spacing: .2 });
        const td = span(L, .75, 1); if (td > 0) { const x = MX(19); ctx.fillStyle = rgba(STEEL.lit, td); ctx.beginPath(); ctx.moveTo(x, SY - 8); ctx.lineTo(x - 9, SY - 24); ctx.lineTo(x + 9, SY - 24); ctx.closePath(); ctx.fill(); caps(ctx, 'TODAY', x, SY - 36, td, { size: 18, col: STEEL.lit, align: 'center', spacing: .2 }); }
        const yb = CA[1] + CA[2] * 9 / 16 + 6;
        for (const [x, k] of [[XA, 1], [XC, span(t, m2.set - .3, m2.set + .3)]]) { ctx.fillStyle = rgba(INK.sub, .6 * k); ctx.fillRect(x - 1, yb, 2, (SY - 18 - yb) * k); }
      });
      drop(ex(0), () => calCell(ctx, CA[0], CA[1], CA[2], t, { u: 1, lit: .2, big: '20 May 2025', small: 'ADOPTED', size: 58 }));
      drop(ex(2), () => {
        calCell(ctx, CC[0], CC[1], CC[2], t, { u: span(t, m2.set - .35, m2.set + .45), lit: span(t, m2.may - .05, m2.may + .55), big: 'May 2027', small: 'DETAILS DUE', size: 58 });
        caps(ctx, 'PABS ANNEX · TO BE SETTLED', XC, SY + 46, span(t, m2.may + .1, m2.may + .6), { size: 20, col: GOLD.lit, align: 'center', spacing: .18 });
      });
      // 5.06 the stamp; 5.07 its outline grows into the step card
      stampM(ctx, 'A TARGET, NOT A PROMISE', 960, 796, span(t, m2.tgt - .1, m2.tgt + .45), { size: 40, col: STEEL.lit, rot: -.06, m: span(t, t507 + .05, t507 + 1.05), to: SC, toCol: GOLD.lit });
      // 5.08 the A.I. lab and its new capsules (cyan); the card shrinks onto the row and slides over it, each capsule it passes turns gold
      const lu = span(t, t508 - 1.1, t508 - .4);
      if (lu > 0) { K.machine(ctx, LAB[0], LAB[1], 54 * expoOut(lu), t, { a: clamp(lu * 2) }); caps(ctx, 'A.I. LAB', LAB[0], LAB[1] + 116, span(t, t508 - .8, t508 - .3), { size: 22, col: CYAN.body, align: 'center', spacing: .22 }); }
      for (let i = 0; i < 6; i++) {
        const tl = t508 - .75 + i * .16, k = expoOut(span(t, tl, tl + .8)); if (k <= 0) continue;
        const v = (PX(i) - 560) / 880, tp = ts0 + Math.acos(1 - 2 * clamp(v)) / Math.PI * (ts1 - ts0);
        pill(ctx, lerp(LAB[0], PX(i), k), LAB[1] - Math.sin(Math.PI * k) * 46, lerp(30, 86, k), drift(t + i, .06, i), t, { gold: span(t, tp - .05, tp + .3), glow: .3 });
      }
      const k1 = quartIO(span(t, t508 - .15, t508 + .65)), k2 = sineIO(span(t, ts0, ts1)), sc = lerp(1, .42, k1);
      const cx = lerp(960, lerp(560, 1440, k2) + 26 * span(t, ts1, ts1 + 2.5), k1), cy = lerp(470, 520, k1);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-960, -470);
      K.stepCard(ctx, t, { n: 3, u: span(t, t507 + .75, t507 + 1.6), tick: span(t, m2.agr - .1, m2.agr + .5) }); ctx.restore();
      sayLine(ctx, t, [['The', t508 - .05], ['same', m2.same, .9], ['deal', m2.same + .34]], 960, 296, 80, { align: 'center' });
      caps(ctx, 'COULD COVER THE CURES A.I. FINDS', 960, 360, span(t, m2.cover - .1, m2.cover + .4), { size: 28, col: GOLD.lit, align: 'center', spacing: .2 });
      ctx.restore();
    } };

  // ================================================================ S3 the essay → the time strip → the bar is too low
  const J = hjTimes(Tm, R), t509 = R['5.09'], t510 = R['5.10'], t511 = R['5.11'], t512 = R['5.12'];
  const m3 = { rich: G('rich countries', t509), poor: G('poor ones', t509), would: G('would be', t509), terr: G('terrible', t509), fail: G('failure', t509),
    five: G('five', t510), ten: G('ten years', t510), after: G('after powerful', t510), pow: G('powerful', t510), share: G('good share', t510), reach: G('reach the poorest', t510),
    today: G("today's", t511), wait: G('wait', t511), good: G('good outcome', t512) };
  const XV = (v) => 300 + 110 * v, AY = 600;   // the strip: years after powerful A.I. (0 … 12); +5 = HJ.x0, +10 = HJ.x1 (the span IS the bar)
  const Q0 = '“… while doing little to help the developing world,', Q1 = 'we should view that as a terrible moral failure …”';
  const S3 = { id: '5.09', out: { k: 'cut' },
    draw(ctx, t) {
      const cam = hjCam(t, J), ex = span(t, t512 - .1, t512 + .6), a = 1 - ex;
      const sp = expoOut(span(t, m3.five - .08, m3.ten + .35)), posts = span(t, m3.good + .1, J.tBar - .05), drop = span(t, J.tBar - .2, J.tBar + .22);
      let by = AY; if (drop > 0) by = drop < 1 ? lerp(AY, HJ.low, drop * drop) : t < J.tBar + .55 ? HJ.low - 12 * Math.sin(Math.PI * span(t, J.tBar + .22, J.tBar + .55)) : hjBar(t, J);
      hjFrame(ctx, t, J, { posts, bar: by, pegY: HJ.low, barA: drop > 0 ? 1 : 0 });
      K.view(ctx, cam, 1, () => {
        // 5.09 the essay page (rebuilt); 5.10 it moves up out of the strip's way; 5.12 it leaves upward
        const sh = quartIO(span(t, t510 - .25, t510 + .75)), up = expoIn(span(t, t512 - .15, t512 + .5));
        essayPlate(ctx, t, { cx: 960, cy: lerp(420, 250, sh) - 520 * up, w: 1260, h: 470, s: lerp(1, .5, sh), head: 'ESSAY · OCTOBER 2024', title: 'Machines of Loving Grace', by: 'DARIO AMODEI · CEO OF ANTHROPIC',
          lines: [{ text: Q0, u: span(t, m3.rich - .3, m3.poor + .4) }, { text: Q1, u: span(t, m3.would - .25, m3.terr + .35) }], mark: { line: 1, pre: 'we should view that as ', seg: 'a terrible moral failure', u: span(t, m3.terr, m3.fail + .5) } });
        if (a > 0) {
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(0, 40 * sineIO(ex));
          // 5.10 the strip
          const ax = expoOut(span(t, t510 - .1, t510 + .9));
          if (ax > 0) {
            ctx.fillStyle = rgba(INK.sub, .7); ctx.fillRect(XV(0), AY - 1.5, (XV(12) - XV(0)) * ax, 3);
            for (let v = 0; v <= 12; v++) { if (XV(v) > XV(0) + (XV(12) - XV(0)) * ax + .5) break; const hh = v % 5 ? 8 : 16; ctx.fillStyle = rgba(v % 5 ? INK.sub : P.cream, v % 5 ? .55 : .85); ctx.fillRect(XV(v) - 1, AY - hh, 2, hh * 2); }
            K.T(ctx, '0', XV(0), AY + 66, { size: 40, serif: true, col: INK.sub, align: 'center', a: span(ax, .1, .5) });
            big(ctx, [['+5', .9]], XV(5), AY + 66, 44, span(t, m3.five - .1, m3.five + .35), { align: 'center' });
            big(ctx, [['+10', .9]], XV(10), AY + 66, 44, span(t, m3.ten - .1, m3.ten + .35), { align: 'center' });
            caps(ctx, 'YEARS AFTER POWERFUL A.I.', XV(6), AY + 126, span(t, m3.after - .1, m3.after + .4), { size: 22, col: INK.sub, align: 'center', spacing: .2 });
            const pw = span(t, m3.pow - .15, m3.pow + .4);
            K.machine(ctx, XV(0), AY, 15 + 5 * expoOut(pw), t, { a: .5 + .5 * pw, think: pw });
            caps(ctx, 'POWERFUL A.I.', XV(0), AY - 58, pw, { size: 22, col: CYAN.body, align: 'center', spacing: .2 });
            caps(ctx, 'A GOOD SHARE OF THE HEALTH GAINS', (XV(5) + XV(10)) / 2, AY - 96, span(t, m3.share - .1, m3.share + .4), { size: 26, col: GOLD.lit, align: 'center', spacing: .2 });
            caps(ctx, 'REACHES THE POOREST', (XV(5) + XV(10)) / 2, AY - 56, span(t, m3.reach - .1, m3.reach + .4), { size: 26, col: P.cream, align: 'center', spacing: .2 });
            // 5.11 today's wait: a steel bar to ≈ 8, inside the span, with the board's flap row
            const w8 = expoOut(span(t, t511 - .1, t511 + .8));
            if (w8 > 0) {
              ctx.fillStyle = K.lin(ctx, XV(0), 0, XV(8), 0, [[0, STEEL.shade], [1, STEEL.lit]]); ctx.beginPath(); ctx.roundRect(XV(0), AY + 18, (XV(8) - XV(0)) * w8, 10, 5); ctx.fill();
              const fu = span(t, t511 + .5, t511 + 1.2); if (fu > 0) { ctx.save(); ctx.globalAlpha *= clamp(fu * 4); K.flapText(ctx, XV(8) - 125, AY + 40, 26, '', '8 YEARS LATE', fu, { cells: 12, seed: 5, col: STEEL.lit }); ctx.restore(); }
            }
            sayLine(ctx, t, [['Roughly', t511 - .05], ["today's", m3.today], ['wait.', m3.wait]], 960, 808, 62, { align: 'center' });
          }
          ctx.restore();
        }
        // the span (before it drops it is drawn here, above the strip; from the drop on hjFrame draws it as the bar)
        if (drop <= 0 && sp > 0) rod(ctx, HJ.x0, lerp(HJ.x0, HJ.x1, sp), AY, 1, .28 + .25 * Math.sin(Math.PI * span(t, m3.good - .1, m3.good + .8)));
      });
      K.source(ctx, 'DARIO AMODEI · MACHINES OF LOVING GRACE · OCT 2024 · TODAY\'S WAIT: WOUTERS & KUHA, HEALTH AFFAIRS 2024', span(t, t509 + .4, t509 + 1) * a);
    } };

  return [S1, SC3, S2, S3];
}
