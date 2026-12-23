// Film 105 · c07 ACT 2 end + ACT 3 opening (2.27–3.09). Mid-roll 2 is the HARD CUT between S30 and S301.
// S27  '2.27' the clip pulls back into a dark screen; the screen bursts into the one word: SUPERINTELLIGENCE. (wow) · 2.28 — THE HEAD OF
//      THE FEDERAL RESERVE · 2.29 the word moves up, a row of four voices lights one after another: HINTON · BANK OF ENGLAND · BANK OF GHANA ·
//      FEDERAL RESERVE                                                       carrier: IRIS from Hinton's node →
// S30  '2.30' the night street with the three banks: HIS REMEDY · 2.31 the banks light one after another: 3 BANKS · 2.32 a big question
//      mark over them, its dot a coin: DOES IT WORK?                         carrier: HARD CUT (mid-roll 2) →
// S301 '3.01' the dot becomes a ring, a gold tick draws half: PARTLY ✓ · 3.02 the ring shrinks into your coin on the street, the three banks:
//      THREE BANKS BUY YOU SOMETHING REAL                                     carrier: SLIDE →
// S303 '3.03' the diagram: a bank cracks, your stack drops into a gold net, a dashed limit line: DEPOSIT INSURANCE · UP TO A LIMIT ·
//      3.04 the line's number: USA · $250,000 · 3.05 PER PERSON · 3.06 PER BANK · 3.07 three limit bars: USA $250,000 · EU €100,000 ·
//      CANADA $100,000 CAD · 3.08 a taller stack, the part above the line moves to a second bank: ABOVE THE LIMIT → SPLIT
//                                                                            carrier: SLIDE →
// S309 '3.09' an unbroken gold line 1933 → 2026, the counter: $0 · OF INSURED MONEY LOST · SINCE 1933   carrier: IRIS from the 2026 end →
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, INK, env } = K;

export default async function c07(Tm, R) {
  // ================================================================ S27 SUPERINTELLIGENCE. · FOUR VOICES
  const SCR = [720, 300, 480, 270], NX = [330, 750, 1170, 1590], NY = 560;
  const S27 = { id: '2.27', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, flare: false, c: [NX[0], NY - 30, 70] },
    draw(ctx, t, s) {
      const r27 = s.r('2.27'), r28 = s.r('2.28'), r29 = s.r('2.29'), tMan = s.w("man's", 0, r29 + 1.6);
      K.ground(ctx, t, { glow: [960, 470, 1100, .4 + .25 * env(t, r27 - .2, r28 + 1, .3, .8)], stars: 50, seed: 227 });
      // the screen the clip went into, then the burst of light
      const sc = 1 - span(t, r27 - .45, r27 - .05), burst = env(t, r27 - .3, r27 + .5, .25, .6);
      if (sc > 0) { ctx.save(); ctx.globalAlpha *= sc; ctx.fillStyle = '#0d1846'; ctx.fillRect(SCR[0] - 12, SCR[1] - 12, SCR[2] + 24, SCR[3] + 24); ctx.fillStyle = '#16245e'; ctx.fillRect(...SCR); ctx.restore(); }
      if (burst > 0) K.halo(ctx, 960, 470, 700, .55 * burst, GOLD.base, GOLD.core);
      // the word; it moves up for the voices
      const up = sineIO(span(t, r29 - .35, r29 + .35)), wy = lerp(520, 250, up), ws = lerp(180, 96, up);
      big(ctx, [['Superintelligence.', 1]], 960, wy, ws, span(t, r27 - .15, r27 + .45), { align: 'center' });
      caps(ctx, '— THE HEAD OF THE FEDERAL RESERVE', 960, wy + lerp(100, 62, up), span(t, r28 - .1, r28 + .5), { size: lerp(36, 26, up), col: GOLD.lit, align: 'center', spacing: .2 });
      // 2.29 four voices
      const vu = span(t, r29 - .2, r29 + .3); if (vu <= 0) return;
      const names = ['HINTON', 'BANK OF ENGLAND', 'BANK OF GHANA', 'FEDERAL RESERVE'];
      const lit = (i) => span(t, r29 + .1 + i * .32, r29 + .45 + i * .32);
      ctx.save(); ctx.globalAlpha *= vu;
      ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(NX[0], NY); ctx.lineTo(lerp(NX[0], NX[3], sineIO(span(t, r29 + .1, r29 + 1.4))), NY); ctx.stroke();
      NX.forEach((x, i) => { const k = lit(i);
        K.halo(ctx, x, NY - 30, 120, .5 * k, GOLD.base, GOLD.core);
        ctx.fillStyle = mixHex('#16245e', '#2a3c86', k); ctx.beginPath(); ctx.arc(x, NY - 30, 78, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .3 + .7 * k); ctx.lineWidth = 3; ctx.stroke();
        if (i === 0) K.person(ctx, x, NY + 30, 110, { pose: 'stand', light: 1, back: .5, rim: k > .5 ? GOLD.lit : undefined });
        else K.bankIcon(ctx, x, NY + 6, 92, { lit: .4 + .5 * k, t, seed: 60 + i });
        // sound arcs: this voice speaks
        for (let j = 0; j < 2; j++) { ctx.strokeStyle = rgba(GOLD.lit, k * (.7 - j * .3)); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + 70, NY - 50, 22 + j * 16, -.7, .7); ctx.stroke(); }
        caps(ctx, names[i], x, NY + 110, .35 + .65 * k, { size: 26, col: k > .5 ? P.cream : INK.sub, align: 'center', spacing: .18 }); });
      ctx.restore();
      caps(ctx, "NO LONGER ONE MAN'S WARNING", 960, 790, span(t, tMan - .3, tMan + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .22 });
    } };

  // ================================================================ S30 HIS REMEDY: 3 BANKS · DOES IT WORK?
  const QD = [960, 430];   // the question mark's dot = where the coin of 3.01 sits
  const S30 = { id: '2.30', out: { k: 'cut' },
    draw(ctx, t, s) {
      const r30 = s.r('2.30'), r31 = s.r('2.31'), r32 = s.r('2.32'), tThree = s.w('three', 0, r31 + 1.2);
      const cam = { x: K.drift(t, 6, 1) - 20 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 2), z: 1.02 + .04 * sineIO(span(t, s.a, s.b)), fx: 960, fy: 620 };
      const q = span(t, r32 - .15, r32 + .4);
      const banks = [0, 1, 2].map((i) => ({ lit: .3 + .55 * span(t, tThree - .2 + i * .25, tThree + .2 + i * .25) - .25 * q, glow: .3 + .5 * span(t, tThree - .2 + i * .25, tThree + .3 + i * .25), door: env(t, tThree + i * .25, r32, .3, .4) }));
      K.street(ctx, t, { cam, banks, you: { x: 230, y: 905, h: 150, pose: 'stand', look: .3 },
        after(c) { const cu = span(t, s.a - .2, s.a + .4) * (1 - q); K.halo(c, 280, 742, 50, .6 * cu, GOLD.base, GOLD.core); Q.coin(c, 280, 742, 20, { a: cu }); } });
      caps(ctx, 'HIS REMEDY', 960, 200, env(t, r30 - .1, r31 - .1, .4, .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .24 });
      big(ctx, [['3 banks', .5]], 960, 230, 120, env(t, tThree - .2, r32 - .1, .4, .3), { align: 'center' });
      if (q > 0) { K.halo(ctx, QD[0], QD[1] - 120, 260, .4 * q, GOLD.base, GOLD.core);
        K.T(ctx, '?', QD[0], QD[1] + 14, { size: 300, serif: true, col: GOLD.lit, align: 'center', a: q });
        caps(ctx, 'DOES IT WORK?', 960, 150, span(t, r32 + .1, r32 + .6), { size: 40, col: P.cream, align: 'center', spacing: .24 }); }
    } };

  // ================================================================ S301 PARTLY ✓ → THREE BANKS BUY YOU SOMETHING REAL
  const S301 = { id: '3.01', pre: (R2, T) => R2['3.01'] - T.MR(2), out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r1 = s.r('3.01'), r2 = s.r('3.02'), sh = sineIO(span(t, r2 - .45, r2 + .45));
      const cam = { x: K.drift(t, 6, 1), y: K.drift(t, 3, 2), z: 1.02, fx: 960, fy: 620 };
      if (sh < 1) K.ground(ctx, t, { glow: [960, 430, 900, .45], stars: 40, seed: 301 });   // under the street while it fades in (no one-frame pop)
      // 3.02 the street with the three banks, your coin glows
      if (sh > 0) { ctx.save(); ctx.globalAlpha *= sh;
        K.street(ctx, t, { cam, banks: [0, 1, 2].map(() => ({ lit: .7, glow: .6, door: .6 })), you: { x: 230, y: 905, h: 150, pose: 'hold', look: .2 },
          after(c) { K.halo(c, 290, 760, 90, .9, GOLD.base, GOLD.core); Q.coin(c, 290, 760, 24); } });
        ctx.restore();
        caps(ctx, 'THREE BANKS BUY YOU', 960, 190, span(t, r2 - .1, r2 + .4), { size: 36, col: P.cream, align: 'center', spacing: .22 });
        big(ctx, [['something real', .7]], 960, 290, 100, span(t, r2 + .3, r2 + .9), { align: 'center' }); }
      // 3.01 the coin (the question mark's dot) becomes a ring with a half tick: PARTLY
      if (sh < 1) { ctx.save(); ctx.globalAlpha *= 1 - sh;
        const k = sineIO(span(t, s.a, s.a + .7)), x = lerp(QD[0], 290, sh), y = lerp(QD[1], 760, sh), r = lerp(lerp(20, 110, k), 24, sh);
        K.halo(ctx, x, y, r * 2.2, .55, GOLD.base, GOLD.core);
        ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
        Q.tick(ctx, x, y, r * 1.1, .55 * span(t, r1 - .1, r1 + .5));
        big(ctx, [['Partly', .6]], 960, 720, 110, span(t, r1 - .15, r1 + .35), { align: 'center' });
        ctx.restore(); }
    } };

  // ================================================================ S303 THE INSURANCE DIAGRAM
  const GY = 760, BKX = 470, STX = 960, SR = 74, LIMY = 520, N1 = 9, LX0 = 800, LX1 = 1480;
  const stackTop = (n) => GY - n * SR * .32;
  const S303 = { id: '3.03', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r3 = s.r('3.03'), r4 = s.r('3.04'), r5 = s.r('3.05'), r6 = s.r('3.06'), r7 = s.r('3.07'), r8 = s.r('3.08');
      const tFail = s.w('fails', 0, r3 + .6), tIns = s.w('insurance', 0, r3 + 1.6), tLim = s.w('limit', 0, r3 + 3.6), t250 = s.w('two hundred', 0, r4 + 1.2);
      const tMore = s.w('more', 0, r8 + 1.2), tSplit = s.w('splitting', 0, r8 + 2.4);
      K.ground(ctx, t, { glow: [960, 470, 1100, .36], stars: 40, seed: 303 });
      const dg = 1 - env(t, r7 - .3, r8 - .15, .4, .45);   // the diagram steps back for the three bars (3.07)
      if (dg > 0) { ctx.save(); ctx.globalAlpha *= dg;
        ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(200, GY, 1520, 3);
        // the bank, cracks on "fails"; 3.08: a second bank on the right
        const cr = span(t, tFail - .2, tFail + .5) * (1 - span(t, r7 - .3, r7)), b2 = span(t, r8 - .1, r8 + .6);
        K.temple(ctx, BKX, GY, 380, { cols: 6, tall: .44, lit: .5 - .25 * cr, glow: .4, crack: cr, dark: .5 * cr, t, seed: 31 });
        if (b2 > 0) { ctx.save(); ctx.globalAlpha *= b2; K.temple(ctx, 1560, GY, 300, { cols: 4, tall: .44, lit: .7, glow: .5, t, seed: 32 }); ctx.restore(); }
        // the net under your stack (insurance), the limit line
        const nu = span(t, tIns - .3, tIns + .5), drop = cr * (1 - nu) * 40 + nu * 16;
        if (nu > 0) { ctx.save(); ctx.globalAlpha *= nu; ctx.strokeStyle = rgba(GOLD.lit, .9); ctx.lineWidth = 5; ctx.shadowColor = rgba(GOLD.base, .8); ctx.shadowBlur = 12; const nx0 = STX - 190, nx1 = STX + 190, ny = GY + 8, dip = 80 * expoOut(nu);
          const yAt = (f) => ny - 70 + 4 * dip * f * (1 - f) + 30 * 4 * f * (1 - f);
          ctx.beginPath(); for (let i = 0; i <= 24; i++) { const f = i / 24; ctx.lineTo(lerp(nx0, nx1, f), yAt(f)); } ctx.stroke(); ctx.lineWidth = 3;
          for (let i = 1; i < 10; i++) { const f = i / 10, x = lerp(nx0, nx1, f); ctx.beginPath(); ctx.moveTo(x, ny - 70); ctx.lineTo(x, yAt(f)); ctx.stroke(); }
          for (const g of [.35, .7]) { ctx.beginPath(); for (let i = 0; i <= 24; i++) { const f = i / 24; ctx.lineTo(lerp(nx0, nx1, f), lerp(ny - 70, yAt(f), g)); } ctx.stroke(); }
          ctx.restore(); K.halo(ctx, STX, GY, 220, .35 * nu, GOLD.base, GOLD.core); }
        // your stack: N1 coins; 3.08 it grows taller than the limit, the part above lifts off and moves to the second bank
        const grow = span(t, r8 - .2, tMore + .4), n = N1 + 6 * sineIO(grow), mv = sineIO(span(t, tSplit - .2, tSplit + 1.2));
        const nLow = Math.min(n, Math.floor((GY - LIMY) / (SR * .32)));
        Q.coinStack(ctx, STX, GY - 10 + drop, SR, nLow);
        if (n > nLow) { const extra = n - nLow, x = lerp(STX, 1560, mv), y = lerp(LIMY - 10 + drop, GY - 10, mv) - Math.sin(Math.PI * mv) * 120;
          ctx.save(); if (mv < .02) { ctx.globalAlpha *= .9; } Q.coinStack(ctx, x, y, SR * lerp(1, .8, mv), extra); ctx.restore();
          if (mv < .5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .18 * span(t, tMore - .2, tMore + .3) * (1 - mv * 2)); ctx.fillRect(STX - SR - 10, LIMY - extra * SR * .32 - 40, SR * 2 + 20, extra * SR * .32 + 40); ctx.restore(); } }
        // the limit line + its number (3.04), per person / per bank (3.05, 3.06)
        const lu = span(t, tLim - .3, tLim + .4);
        if (lu > 0) { ctx.save(); ctx.setLineDash([16, 10]); ctx.strokeStyle = rgba(GOLD.lit, .95); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(LX0, LIMY); ctx.lineTo(lerp(LX0, LX1, sineIO(lu)), LIMY); ctx.stroke(); ctx.restore();
          if (b2 > 0) { ctx.save(); ctx.globalAlpha *= b2; ctx.setLineDash([16, 10]); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(1420, LIMY); ctx.lineTo(1700, LIMY); ctx.stroke(); ctx.restore(); } }
        const nb = span(t, t250 - .3, t250 + .6) * (1 - span(t, r8 - .3, r8));
        if (nb > 0) { caps(ctx, 'USA', 1090, LIMY - 30, nb, { size: 30, col: INK.sub, spacing: .22 }); Q.count(ctx, 250000, 1180, LIMY - 22, 76, nb, { pre: '$', align: 'left' }); }
        const pp = span(t, r5 - .15, r5 + .25) * (1 - span(t, r8 - .3, r8)), pb = span(t, r6 - .15, r6 + .25) * (1 - span(t, r8 - .3, r8));
        if (pp > 0) { ctx.save(); ctx.globalAlpha *= pp; K.du(ctx, 1200, 664, 96, { pose: 'stand', light: 1, back: .4 }); ctx.restore(); caps(ctx, 'PER PERSON', 1250, 640, pp, { size: 32, col: P.cream, spacing: .2 }); }
        if (pb > 0) { ctx.save(); ctx.globalAlpha *= pb; K.bankIcon(ctx, 1200, 742, 64, { lit: .6, t, seed: 33 }); ctx.restore(); caps(ctx, 'PER BANK', 1250, 728, pb, { size: 32, col: P.cream, spacing: .2 }); }
        ctx.restore(); }
      caps(ctx, 'IF A BANK FAILS', 960, 170, env(t, tFail - .3, tIns - .2, .3, .3), { size: 34, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'DEPOSIT INSURANCE', 960, 170, env(t, tIns - .2, r7 - .3, .3, .3), { size: 40, col: GOLD.lit, align: 'center', spacing: .24 });
      caps(ctx, 'COVERS YOUR DEPOSITS UP TO A LIMIT', 960, 222, env(t, tLim - .4, r7 - .3, .3, .3), { size: 28, col: P.cream, align: 'center', spacing: .2 });
      // 3.07 three limit bars, nominal heights
      const bu = env(t, r7 - .2, r8 - .15, .45, .4);
      if (bu > 0) { const bars = [['USA', 250000, '$', '', 560], ['EU', 100000, '€', '', 960], ['CANADA', 100000, '$', ' CAD', 1360]];
        bars.forEach(([nm, v, pre, suf, x], i) => { const k = span(t, r7 - .1 + i * .3, r7 + .5 + i * .3) * bu, h = 420 * v / 250000 * expoOut(k);
          ctx.fillStyle = K.lin(ctx, 0, GY - h, 0, GY, [[0, GOLD.lit], [1, GOLD.shade]]); ctx.globalAlpha = bu; ctx.fillRect(x - 70, GY - h, 140, h); ctx.globalAlpha = 1;
          ctx.save(); ctx.setLineDash([12, 8]); ctx.strokeStyle = rgba(GOLD.core, .9 * k); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 110, GY - h); ctx.lineTo(x + 110, GY - h); ctx.stroke(); ctx.restore();
          ctx.save(); ctx.globalAlpha *= k; Q.count(ctx, v, x, GY - h - 30, 52, k, { pre, suf }); ctx.restore();
          caps(ctx, nm, x, GY + 52, k, { size: 30, col: P.cream, align: 'center', spacing: .22 }); });
        caps(ctx, 'LIMITS OF THEIR OWN', 960, 170, bu * span(t, r7 + .3, r7 + .9), { size: 34, col: GOLD.lit, align: 'center', spacing: .22 }); }
      caps(ctx, 'ABOVE THE LIMIT', 960, 170, env(t, tMore - .2, s.b, .3, .3), { size: 36, col: CYAN.body, align: 'center', spacing: .22 });
      big(ctx, [['→ split', .7]], 960, 270, 96, span(t, tSplit - .1, tSplit + .5), { align: 'center' });
    } };

  // ================================================================ S309 SINCE 1933 · $0 LOST
  const TX0 = 300, TX1 = 1620, TY = 600;
  const S309 = { id: '3.09', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .5, c: [TX1, TY, 26] },
    draw(ctx, t, s) {
      const r9 = s.r('3.09'), tBeg = s.w('began', 0, r9 + 2), tPen = s.w('penny', 0, r9 + 3.6);
      K.ground(ctx, t, { glow: [960, 500, 1100, .38], stars: 50, seed: 309 });
      const lu = sineIO(span(t, tBeg - .4, tPen + .4));
      ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(TX0, TY - 2, TX1 - TX0, 4);
      ctx.fillStyle = rgba(GOLD.lit, .95); ctx.fillRect(TX0, TY - 4, (TX1 - TX0) * lu, 8); K.halo(ctx, lerp(TX0, TX1, lu), TY, 70, .6 * span(t, tBeg - .4, tBeg), GOLD.base, GOLD.core);
      for (const y of [1933, 1950, 1975, 2000, 2026]) { const x = lerp(TX0, TX1, (y - 1933) / (2026 - 1933)), k = span(t, s.a + (y - 1933) / 93 * .8, s.a + .3 + (y - 1933) / 93 * .8);
        ctx.fillStyle = rgba(STEEL.lit, .7 * k); ctx.fillRect(x - 1, TY - 14, 2, 28); caps(ctx, String(y), x, TY + 56, k, { size: y === 1933 || y === 2026 ? 30 : 22, col: y === 1933 ? GOLD.lit : INK.sub, align: 'center', spacing: .12 }); }
      caps(ctx, 'SINCE 1933', TX0, TY - 50, span(t, r9 + .2, r9 + .8), { size: 30, col: GOLD.lit, spacing: .22 });
      Q.count(ctx, 0, 960, 380, 190, span(t, tPen - .4, tPen + .2), { pre: '$' });
      caps(ctx, 'OF INSURED MONEY LOST', 960, 450, span(t, tPen - .1, tPen + .5), { size: 34, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'IN AMERICA', 960, 790, span(t, r9 - .1, r9 + .5), { size: 26, col: INK.sub, align: 'center', spacing: .2 });
    } };
  return [S27, S30, S301, S303, S309];
}
