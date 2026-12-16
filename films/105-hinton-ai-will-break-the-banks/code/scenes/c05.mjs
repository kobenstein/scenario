// Film 105 · c05 ACT 2, the clock (2.01–2.12). Starts with the HARD CUT of mid-roll 1.
// S1  '2.01' HARD CUT (the race bar rhymes with this floor line): the bank, its inside lit as layers of code: YOUR BANK RUNS ON SOFTWARE
//                                                                             carrier: PORTAL into the code layers →
// S2  '2.02' two rows of day cells: 2021, ≈ 300 cells fill: ≈ 300 DAYS TO FIX · 2.03 2026: a sliver: ALMOST NO TIME · IN > 70 % OF CASES ·
//     2.04 the 2021 row glows: MOST OF A YEAR · 2.05 the 2026 row glows: ALMOST NOTHING            carrier: SLIDE →
// S6  '2.06' a long strip of code, two searchers with magnifiers; a cyan machine joins: MACHINES JOINED THE SEARCH · 2.07 the strip turns into
//     years 1999 → 2026, the flaw at its start: 27 YEARS UNNOTICED · 2.08 the model behind a closed gate: NOT IN PUBLIC HANDS
//                                                                             carrier: IRIS from the gate's lock →
// S9  '2.09' a report page: GOOGLE THREAT INTELLIGENCE GROUP · NOV 2026 · A FIRST · 2.10 the chain machine → FIND → BREAK IN, the human slot
//     an empty dashed outline: NO HUMAN IN THE LOOP                           carrier: SLIDE →
// S11 '2.11' the year 2026 as a line, a pin at mid-year: HINTON'S WARNING · 2.12 the part after it lights: BANKS SINCE?
//                                                                             carrier: IRIS from the November tick → Ghana
import * as K from '../lib/f105_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, expoOut, big, caps, GOLD, CYAN, STEEL, INK, PAPER, zoomAt, env } = K;

export default async function c05(Tm, R) {
  // ================================================================ S1 YOUR BANK RUNS ON SOFTWARE (hard cut)
  const TG = K.templeGeo(960, 820, 760, { tall: .44 }), XR = [960 - 760 * .4, TG.yC + 6, 760 * .8, TG.yS - TG.yC - 6];
  const S1 = { id: '2.01', pre: (R2, T) => R2['2.01'] - T.MR(1), out: { k: 'portal', lead: .3, dur: 1.15, ease: sineIO, fadeFrom: .05, fadeTo: .45, win: XR },
    draw(ctx, t, s) {
      const r1 = s.r('2.01'), tSw = s.w('software', 0, r1 + 1.2);
      K.SKY(ctx); K.stars(ctx, 201, 90, t, [0, 0, W, 560], .7);
      ctx.fillStyle = K.lin(ctx, 0, 820, 0, H, [[0, '#141f5c'], [1, '#070b28']]); ctx.fillRect(-W, 820, W * 3, H); ctx.fillStyle = rgba('#8fb0ff', .25); ctx.fillRect(-W, 819, W * 3, 3);
      K.temple(ctx, 960, 820, 760, { tall: .44, lit: .55, glow: .6, xray: span(t, tSw - .6, tSw + .3), t });
      caps(ctx, 'YOUR BANK RUNS ON SOFTWARE', 960, 150, span(t, r1 - .1, r1 + .5), { size: 38, col: P.cream, align: 'center', spacing: .22 });
    } };

  // ================================================================ S2 300 DAYS → ALMOST NONE
  const GX = 380, GA = 290, GB = 600, CELL = 20, GAP = 4, COLS = 50, ROWS = 6;
  const S2 = { id: '2.02', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r2 = s.r('2.02'), r3 = s.r('2.03'), r4 = s.r('2.04'), r5 = s.r('2.05'), t300 = s.w('three hundred', 0, r2 + 4.5), tNo = s.w('almost', 0, r3 + 3);
      K.ground(ctx, t, { glow: [960, 470, 1000, .36], stars: 40, seed: 202 });
      const fa = span(t, r2 + .4, t300 + .6), fb = span(t, tNo - .3, tNo + .3);
      big(ctx, '2021', 330, GA + 90, 72, span(t, r2 - .1, r2 + .4), { align: 'right' });
      K.dayGrid(ctx, GX, GA, COLS, ROWS, CELL, 300, fa, { gap: GAP, col: GOLD, lit: env(t, r4 - .1, r5 - .1, .3, .3) });
      caps(ctx, '≈ 300 DAYS TO FIX', GX, GA - 30, span(t, t300 - .3, t300 + .3), { size: 32, col: GOLD.lit, spacing: .2 });
      caps(ctx, 'MOST OF A YEAR', GX + 1200, GA - 30, env(t, r4 - .05, r5 - .1, .35, .3), { size: 32, col: P.cream, align: 'right', spacing: .2 });
      const bu = span(t, r3 - .2, r3 + .4);
      if (bu > 0) {
        big(ctx, '2026', 330, GB + 90, 72, bu, { align: 'right' });
        K.dayGrid(ctx, GX, GB, COLS, ROWS, CELL, 3, fb, { gap: GAP, col: Q.CY, lit: env(t, r5 - .1, s.b, .3, .3) });
        caps(ctx, 'ALMOST NO TIME', GX, GB - 30, span(t, tNo - .2, tNo + .4), { size: 32, col: CYAN.body, spacing: .2 });
        caps(ctx, 'IN > 70 % OF REPORTED CASES', GX + 1200, GB - 30, span(t, tNo + .2, tNo + .8) * (1 - span(t, r5 - .3, r5)), { size: 28, col: INK.sub, align: 'right', spacing: .18 });
        caps(ctx, 'ALMOST NOTHING', GX + 1200, GB - 30, span(t, r5, r5 + .4), { size: 32, col: P.cream, align: 'right', spacing: .2 });
      }
      caps(ctx, 'TIME TO FIX A FLAW BEFORE IT IS USED', 960, 830, span(t, r2 + .2, r2 + .9), { size: 26, col: INK.sub, align: 'center', spacing: .2 });
    } };

  // ================================================================ S6 MACHINES JOIN THE SEARCH · 27 YEARS · NOT PUBLIC
  const SY = 520, SX0 = 220, SX1 = 1700, LOCK = [1500, 360];
  const S6 = { id: '2.06', out: { k: 'iris', lead: .3, dur: 1.1, pushA: .5, c: [LOCK[0], LOCK[1], 30] },
    draw(ctx, t, s) {
      const r6 = s.r('2.06'), r7 = s.r('2.07'), r8 = s.r('2.08'), t27 = s.w('twenty-seven', 0, r7 + 5, r7 + 5.5);
      K.ground(ctx, t, { glow: [960, 500, 1000, .36], stars: 40, seed: 206 });
      // the code strip
      const r = K.prng(26); ctx.fillStyle = rgba('#0a1a3a', .9); ctx.fillRect(SX0, SY - 40, SX1 - SX0, 80);
      for (let i = 0, x = SX0 + 12; x < SX1 - 20; i++) { const w = 20 + r() * 60; ctx.fillStyle = rgba(CYAN.body, .25 + r() * .25); ctx.fillRect(x, SY - 26 + (i % 3) * 20, w, 8); x += w + 10; }
      // the years under the strip (2.07)
      const yu = span(t, r7 - .1, r7 + 1);
      if (yu > 0) { for (let y = 1999; y <= 2026; y++) { const x = lerp(SX0 + 20, SX1 - 20, (y - 1999) / 27), big5 = (y - 1999) % 5 === 0 || y === 2026; ctx.fillStyle = rgba(STEEL.lit, (big5 ? .7 : .3) * yu); ctx.fillRect(x - 1, SY + 50, 2, big5 ? 18 : 10); if (big5) caps(ctx, String(y), x, SY + 98, yu, { size: 22, col: INK.sub, align: 'center', spacing: .1 }); }
        const fu = span(t, r7 + 1.2, r7 + 2); K.halo(ctx, SX0 + 30, SY, 70, .7 * fu, GOLD.base, GOLD.core); ctx.fillStyle = rgba(GOLD.lit, fu); ctx.fillRect(SX0 + 20, SY - 30, 22, 60);
        caps(ctx, 'THE FLAW', SX0 + 30, SY - 70, fu, { size: 26, col: GOLD.lit, align: 'center', spacing: .2 });
        const bu = span(t, t27 - .6, t27 + .2); if (bu > 0) { ctx.strokeStyle = rgba(GOLD.lit, .8 * bu); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(SX0 + 30, SY - 110); ctx.lineTo(SX0 + 30, SY - 124); ctx.lineTo(lerp(SX0 + 30, SX1 - 30, sineIO(bu)), SY - 124); ctx.stroke(); big(ctx, [['27 years unnoticed', .7]], (SX0 + SX1) / 2, SY - 150, 64, bu, { align: 'center' }); } }
      // searchers (people with magnifiers) and the machine that joins them
      const pu = span(t, s.a - .2, s.a + .6) * (1 - span(t, r7 - .2, r7 + .4));
      if (pu > 0) for (let i = 0; i < 2; i++) { const x = 420 + i * 260 + Math.sin(t * .6 + i) * 30; ctx.save(); ctx.globalAlpha *= pu; K.person(ctx, x, 820, 190, { pose: 'point', dir: 1, light: 1, back: .5 }); K.magnifier(ctx, x + 60, SY + 10, 34, { a: 1 }); ctx.restore(); }
      const mj = span(t, r6 + .6, r6 + 1.8), mx = lerp(2100, 1240, sineIO(mj)) + Math.sin(t * 1.3) * 20;
      const gate = span(t, r8 - .1, r8 + .7), mxx = lerp(mx, LOCK[0], sineIO(span(t, r8 - .3, r8 + .5))), myy = lerp(SY - 200, LOCK[1] + 60, sineIO(span(t, r8 - .3, r8 + .5)));
      if (mj > 0) { K.machine(ctx, mxx, myy, 44, t, { a: mj }); if (gate < .5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(CYAN.body, .16 * mj); ctx.beginPath(); ctx.moveTo(mxx, myy); ctx.lineTo(mxx - 160, SY - 40); ctx.lineTo(mxx + 160, SY - 40); ctx.closePath(); ctx.fill(); ctx.restore(); } }
      caps(ctx, 'MACHINES HAVE JOINED THE SEARCH', 960, 180, env(t, r6 + .3, r7 - .1, .4, .3), { size: 34, col: CYAN.body, align: 'center', spacing: .2 });
      caps(ctx, 'THIS SPRING · AN A.I. MODEL FOUND IT', 960, 830, env(t, r7 + .3, r8 - .1, .4, .3), { size: 28, col: P.cream, align: 'center', spacing: .2 });
      if (gate > 0) { const e = expoOut(gate); ctx.fillStyle = STEEL.lit; for (let i = 0; i < 6; i++) ctx.fillRect(LOCK[0] - 110 + i * 44, LOCK[1] - 10 + (1 - e) * -200, 8, 200); ctx.fillRect(LOCK[0] - 120, LOCK[1] - 10, 240 * e, 10); ctx.fillRect(LOCK[0] - 120, LOCK[1] + 180, 240 * e, 10); K.lockIcon(ctx, LOCK[0], LOCK[1] - 30, 30, span(gate, .5, 1), { a: gate });
        caps(ctx, 'HACKING SKILLS · NOT IN PUBLIC HANDS', 960, 830, span(t, r8 + .3, r8 + .9), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S9 A FIRST: NO HUMAN IN THE LOOP
  const S9 = { id: '2.09', out: { k: 'slide', lead: .35, dur: 1.1, dir: -1 },
    draw(ctx, t, s) {
      const r9 = s.r('2.09'), r10 = s.r('2.10'), tFind = s.w('find', 0, r10 + 1.2), tBreak = s.w('break', 0, r10 + 2), tLoop = s.w('human', 0, r10 + 3.5);
      K.ground(ctx, t, { glow: [960, 470, 1000, .38], stars: 40, seed: 209 });
      const pu = span(t, s.a - .1, s.a + .6), pOut = sineIO(span(t, r10 - .3, r10 + .5));
      if (pOut < 1) { ctx.save(); ctx.translate(-pOut * 700, 0); ctx.globalAlpha *= 1 - span(pOut, .6, 1);
        K.page(ctx, t, { u: pu, x: 640, y: 240, w: 640, h: 520, head: 'GOOGLE THREAT INTELLIGENCE GROUP', title: 'A first', date: '16 NOV 2026', lines: ['', '', '', ''], marks: [{ line: 0, u: span(t, r9 + 1.2, r9 + 2) }], seed: 9 }); ctx.restore(); }
      caps(ctx, "GOOGLE'S SECURITY TEAM REPORTED A FIRST", 960, 170, env(t, r9 + .2, r10 - .1, .4, .3), { size: 30, col: P.cream, align: 'center', spacing: .2 });
      // the chain: machine → FIND → BREAK IN; the human slot stays empty
      const cu = span(t, r10 - .1, r10 + .5); if (cu <= 0) return;
      const N = [[420, 480], [960, 480], [1500, 480]];
      K.machine(ctx, N[0][0], N[0][1], 50, t, { a: cu }); caps(ctx, 'ATTACKERS LET A.I. …', N[0][0], N[0][1] + 110, cu, { size: 24, col: CYAN.body, align: 'center', spacing: .18 });
      const f = span(t, tFind - .3, tFind + .3), b = span(t, tBreak - .3, tBreak + .3);
      const arrow = (x0, x1, u) => { if (u <= 0) return; ctx.strokeStyle = rgba(CYAN.body, .8); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, 480); ctx.lineTo(lerp(x0, x1, expoOut(u)), 480); ctx.stroke(); };
      arrow(500, 860, f); arrow(1040, 1400, b);
      if (f > 0) { K.magnifier(ctx, N[1][0] - 10, N[1][1] - 10, 40, { a: f, col: CYAN.body }); caps(ctx, 'FIND A WEAK SPOT', N[1][0], N[1][1] + 110, f, { size: 26, col: P.cream, align: 'center', spacing: .18 }); }
      if (b > 0) { ctx.save(); ctx.globalAlpha *= b; ctx.strokeStyle = CYAN.body; ctx.lineWidth = 5; ctx.strokeRect(N[2][0] - 40, N[2][1] - 70, 80, 130); ctx.fillStyle = rgba(CYAN.body, .35); ctx.beginPath(); ctx.moveTo(N[2][0] - 40, N[2][1] - 70); ctx.lineTo(N[2][0] + 10, N[2][1] - 50); ctx.lineTo(N[2][0] + 10, N[2][1] + 80); ctx.lineTo(N[2][0] - 40, N[2][1] + 60); ctx.closePath(); ctx.fill(); ctx.restore(); caps(ctx, 'BREAK IN', N[2][0], N[2][1] + 110, b, { size: 26, col: P.cream, align: 'center', spacing: .18 }); }
      const hu = span(t, tLoop - .5, tLoop + .1);
      if (hu > 0) { ctx.save(); ctx.globalAlpha *= hu; ctx.setLineDash([8, 8]); ctx.strokeStyle = rgba(P.cream, .8); ctx.lineWidth = 3; const hx = 960, hy = 250; ctx.beginPath(); ctx.arc(hx, hy - 40, 26, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(hx - 50, hy + 60); ctx.quadraticCurveTo(hx - 46, hy - 6, hx, hy - 8); ctx.quadraticCurveTo(hx + 46, hy - 6, hx + 50, hy + 60); ctx.stroke(); ctx.restore();
        caps(ctx, 'NO HUMAN IN THE LOOP', 960, 790, span(t, tLoop - .2, tLoop + .4), { size: 36, col: GOLD.lit, align: 'center', spacing: .2 }); }
    } };

  // ================================================================ S11 2026: THE WARNING · SINCE?
  const TX0 = 300, TX1 = 1620, TY = 540, mX = (m) => lerp(TX0, TX1, m / 12), NOV = mX(10.6);
  const S11 = { id: '2.11', out: { k: 'iris', lead: .3, dur: 1.15, pushA: .6, c: [NOV, TY, 26] },
    draw(ctx, t, s) {
      const r11 = s.r('2.11'), r12 = s.r('2.12'), tMid = s.w('middle', 0, r11 + 2);
      K.ground(ctx, t, { glow: [960, 500, 1000, .36], stars: 50, seed: 211 });
      const lu = sineIO(span(t, s.a - .2, s.a + .8));
      ctx.fillStyle = rgba(STEEL.lit, .4); ctx.fillRect(TX0, TY - 2, (TX1 - TX0) * lu, 4);
      ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].forEach((m, i) => { const x = mX(i + .5), k = span(lu, i / 14, i / 14 + .3); ctx.fillStyle = rgba(STEEL.lit, .6 * k); ctx.fillRect(x - 1, TY - 10, 2, 20); caps(ctx, m, x, TY + 50, k, { size: 22, col: INK.sub, align: 'center', spacing: .12 }); });
      big(ctx, '2026', TX0 - 40, TY + 20, 64, lu, { align: 'right' });
      const pu = span(t, tMid - .4, tMid + .2);
      if (pu > 0) { K.pin(ctx, mX(6), TY, 'MID-2026', pu, t, { h: 90 }); caps(ctx, "HINTON'S WARNING", mX(6), TY - 160, span(t, tMid, tMid + .5), { size: 30, col: GOLD.lit, align: 'center', spacing: .2 }); }
      const su = span(t, r12 - .1, r12 + .8);
      if (su > 0) { ctx.fillStyle = rgba(GOLD.lit, .85); ctx.fillRect(mX(6), TY - 4, (mX(12) - mX(6)) * sineIO(su), 8); K.halo(ctx, lerp(mX(6), mX(12), sineIO(su)), TY, 60, .6, GOLD.base, GOLD.core);
        big(ctx, [['Banks since?', .6]], (mX(6) + mX(12)) / 2, TY + 190, 80, span(t, r12 + .3, r12 + .9), { align: 'center' }); }
    } };
  return [S1, S2, S6, S9, S11];
}
