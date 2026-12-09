// Film 87 · c06 IS THE K GONE? → SOUTH KOREA (S.01–D.05, builder B2). docs/shots.md rows S.01–D.05, docs/MOTION.md, docs/BRIEF-builders.md.
// S8  'S.01' starts on exactly the last picture of c05 (anchorK: the upright K, the lifted stub) and lies down into the anchor (you at the
//     knick); light runs from the upper arm into the lower one; quiet mark THE GOOD TAKEOFF, SUBSCRIBE lights once (S.03) · the K stands
//     up again: Is the K gone? (C.01) · No: the upper arm is still far above (C.02) · the arm ends become bars: hourly wages TOP QUARTER
//     3.8 % · BOTTOM QUARTER 3.4 % (C.03)                                         carrier: PORTAL into the BOTTOM QUARTER bar →
// S9  'C.04' a zero line, the boom line climbs above it, one rose bar hangs below: −6,000 JOBS, NOVEMBER, PRELIMINARY
//     carrier: LINE OPEN (the zero line opens into the ground line of S10) →
// S10 'C.05' the thinned row of workers (B.14) fills up again, the HELP WANTED signs sink; above, the bend of a small K relaxes (ghost)
//     carrier: LINE OPEN (the ground line becomes the baseline of the towers) →
// S11 'C.06' two towers: PEOPLE (the top 1 % a sliver) and WEALTH (their 32.5 %, record) · C.07 the towers step aside: the spending
//     split of the New York Fed fills with WEALTH + PRICES (wide) and PAY (thin)    carrier: IRIS out of the fork of the spending split →
// S12 'C.08' the upright K: FIRST BEND · NOT A REPAIR · C.09 (wow) the K lies down, the bend glows like a hinge: WHERE THE K GIVES
//     · C.10 stocks, companies, machines ride on the upper arm · C.11 pay stubs along the lower arm, you · C.12 the gold of the upper arm
//     pours towards one stub, ? (the ? stands where the map of South Korea will be)                       HARD CUT (mid-roll) →
// S13 'D.01' the map of SOUTH KOREA (same place and size as the ?) · D.02 the map steps aside, the sealed contract of A.15 glides in,
//     the seal breaks: SK HYNIX                                                    carrier: PORTAL into the contract →
// S14 'D.03' operating profit as a block of ten strips, one strip (10 %) slides down to the workers · D.04 the ceiling line above it
//     dissolves: NO CAP · D.05 a ten-year band with ten ticks seals: 10 YEARS      carrier into c07: PORTAL into the band (the band
//     becomes the payroll of D.06)
import * as K from '../lib/f87_kit.mjs';
import { glowLine, cutPts, resample, dot, workersRow, helpSign, miniStub, kScene, anchorK, anchorGround, ANCHOR, lineOpen, flow, lieAt } from '../lib/f87_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, big, caps, GOLD, BLUE, STEM, INK, PAPER, LOSS, KV } = K;

// S8 chart view (the K steps left, the arm ends carry the bars) and the bar rect of the bottom quarter (the portal into S9)
const VC = { ...KV.upright, hy: 500 }, VB = { ...KV.upright, x: 1.45, f: 1180, hy: 470 };
const PXW = 150;   // px per percentage point of the hourly-wage bars
const armEnds = (V, bend) => { const k = K.kProj(V), g = K.kGeom({ ...ANCHOR.geom, bend }); return [k(...g.upper.at(-1)), k(...g.lower.at(-1))]; };
const BOTBAR = (() => { const [, lo] = armEnds(VB, 1); return [lo[0] + 30, lo[1] - 22, 3.4 * PXW, 44]; })();
const ZERO = 560, GROUND = 620, QX = 1420;   // QX: the ? of C.12 and the map of D.01 share place and size (the mid-roll cut)
function hbar(ctx, x, y, len, h, col, u) { if (u <= 0) return; const e = expoOut(u); ctx.fillStyle = K.lin(ctx, x, 0, x + Math.max(1, len * e), 0, [[0, mixHex(col, P.night1, .35)], [1, col]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(3, len * e), h, 6); ctx.fill(); K.halo(ctx, x + len * e, y + h / 2, h * 1.4, .35 * u, col, P.core0); }

export default async function c06(Tm, R) {
  // ================================================================ S8 the channel · is the K gone? · hourly wages
  const S8 = { id: 'S.01', out: { k: 'portal', lead: .45, dur: 1.4, win: BOTBAR, radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tCh = s.w('channel'), tEv = s.w('everybody'), tUA = s.w('upper arm'), tSub = s.w('subscribe'), tGo = s.w('gone'), tNo = s.r('C.02');
      const t3 = s.r('C.03'), tHo = s.w('hourly'), tTop = s.w('top'), tSe = s.w('September');
      const lie = lieAt(t, R['S.01']), stand = sineIO(span(t, tSub + .35, s.r('C.01') - .05)), ch = quartIO(span(t, t3 - .2, t3 + 1.1));
      if (stand <= 0) {
        // the anchor on the ground: light runs from the upper arm into the lower one
        const run = span(t, tEv - .5, tUA + .2), warmK = ANCHOR.warm + .15 * span(run, .5, 1);
        const k = anchorK(ctx, t, { lie, warm: warmK, fork: .4 * bump(run, .3, .45) });
        if (run > 0 && run < 1) {
          const f = run * 2, p = f < 1 ? k.up(1 - f) : k.low(f - 1);
          K.halo(ctx, p[0], p[1], 120 + 80 * f, .8 * Math.sin(Math.PI * run), GOLD.base, GOLD.core);
          for (let i = 1; i <= 6; i++) { const g = f - i * .05; if (g < 0) break; const q = g < 1 ? k.up(1 - g) : k.low(g - 1); K.halo(ctx, q[0], q[1], 60, .35 * (1 - i / 7) * Math.sin(Math.PI * run), GOLD.base, GOLD.core); }
        }
        K.subscribe(ctx, t, 1500, 200, span(t, tCh - .2, tCh + .6), { pulse: bump(t, tSub - .1, 1.2) });
      } else {
        // the K stands up again (bent, warm), then the arm ends carry the hourly-wage bars
        const V0 = K.kViewMix(ANCHOR.ground, VC, stand), V = K.kViewMix(V0, VB, ch);
        kScene(ctx, t, V, { glowX: lerp(960, 820, ch) });
        const k = K.kLetter(ctx, t, { view: V, geom: { ...ANCHOR.geom }, warm: ANCHOR.warm, fork: .35 });
        const yu = 1 - span(stand, 0, .25); if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: .35 }); ctx.restore(); }
        ctx.save(); ctx.globalAlpha *= 1 - span(stand, 0, .4); K.subscribe(ctx, t, 1500, 200, 1, { pulse: bump(t, tSub - .1, 1.2) }); ctx.restore();
        const up = k.up(1), lo = k.low(1);
        // C.01 ? · C.02 the gap between the arm tips
        const qa = span(t, tGo - .2, tGo + .3) * (1 - span(t, t3 - .3, t3 + .2));
        big(ctx, [['Is the K ', 0], ['gone?', .9]], 160, 300, 76, qa);
        const nu = span(t, tNo - .1, tNo + .4) * (1 - span(t, t3 - .2, t3 + .3));
        if (nu > 0) { const x = Math.max(up[0], lo[0]) + 120; ctx.save(); ctx.strokeStyle = rgba(P.cream, .8 * nu); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(x, up[1]); ctx.lineTo(x, lerp(up[1], lo[1], expoOut(nu))); ctx.stroke(); ctx.restore(); big(ctx, [['No.', .9]], x + 34, (up[1] + lo[1]) / 2 + 24, 84, nu); caps(ctx, 'THE TOP IS STILL FAR AHEAD', x + 38, (up[1] + lo[1]) / 2 + 66, nu, { size: 18 }); }
        // C.03 hourly wages: the arm ends become the bars
        if (ch > 0) {
          const ca = span(ch, .4, 1);
          hbar(ctx, up[0] + 30, up[1] - 22, 3.8 * PXW, 44, GOLD.base, span(t, tTop - .2, tTop + .7) * ca);
          hbar(ctx, lo[0] + 30, lo[1] - 22, 3.4 * PXW, 44, K.armCol(.5).lit, span(t, tHo - .1, tHo + .8) * ca);
          big(ctx, '3.8 %', up[0] + 30 + 3.8 * PXW + 22, up[1] + 18, 56, span(t, tTop + .2, tTop + .6), { col: GOLD.lit }); caps(ctx, 'TOP QUARTER', up[0] + 30, up[1] - 36, span(t, tTop - .1, tTop + .4) * ca, { size: 19, col: GOLD.lit });
          big(ctx, '3.4 %', lo[0] + 30 + 3.4 * PXW + 22, lo[1] + 18, 56, span(t, tHo + .4, tHo + .8), { col: K.armCol(.6).lit }); caps(ctx, 'BOTTOM QUARTER', lo[0] + 30, lo[1] - 36, span(t, tHo, tHo + .5) * ca, { size: 19, col: K.armCol(.6).lit });
          caps(ctx, 'HOURLY WAGE GROWTH · 12-MONTH AVERAGE · SEPTEMBER 2026', 160, 150, ca, { size: 20 });
          big(ctx, [['The top: still ', 0], ['ahead.', .9]], 160, 250, 56, span(t, tSe - .3, tSe + .2));
          K.source(ctx, 'ATLANTA FED WAGE GROWTH TRACKER · 12-MONTH MOVING AVERAGE · SEPT 2026', ca);
        }
      }
    } };

  // ================================================================ S9 November: the economy lost jobs
  const S9 = { id: 'C.04', pre: .1, out: { k: 'fn', fn: lineOpen(ZERO), lead: .5, dur: 1.2 },
    draw(ctx, t, s) {
      const a = s.a, tNo = s.w('November'), tBo = s.w('boom'), tLo = s.w('lost'), tJo = s.w('jobs');
      K.ground(ctx, t, { glow: [960, 460, 1000, .45] });
      const lu = span(t, a, a + .6);
      ctx.fillStyle = rgba(P.cream, .55 * lu); ctx.fillRect(220, ZERO - 1, 1480 * sineIO(lu), 2); caps(ctx, '0', 196, ZERO + 7, lu, { size: 18, align: 'right' });
      // the boom: a gold line climbing above the zero line
      const pts = []; for (let i = 0; i <= 60; i++) { const f = i / 60; pts.push([260 + f * 1400, ZERO - 90 - 300 * Math.pow(f, 1.7) + K.drift(t + f * 3, 2, 1)]); }
      const bu = expoOut(span(t, tNo - .1, tBo + .8)); glowLine(ctx, cutPts(pts, bu), GOLD.base, 6, .9); const tip = cutPts(pts, bu).at(-1); K.halo(ctx, tip[0], tip[1], 80, .45, GOLD.base, GOLD.core);
      caps(ctx, 'THE A.I. BOOM', 1480, ZERO - 420, span(t, tBo - .1, tBo + .4), { size: 20, col: GOLD.lit });
      // the one rose bar below zero
      const ju = back(span(t, tLo - .15, tLo + .6)), x = 930, h = 110 * ju;
      if (ju > 0) { ctx.fillStyle = K.lin(ctx, 0, ZERO, 0, ZERO + h, [[0, LOSS.body], [1, LOSS.hot]]); ctx.beginPath(); ctx.roundRect(x, ZERO + 2, 120, Math.max(2, h), [0, 0, 8, 8]); ctx.fill(); K.halo(ctx, x + 60, ZERO + h, 90, .35 * span(ju, 0, .5), LOSS.hot, LOSS.hot); }
      K.counter(ctx, t, { x: x + 160, y: ZERO + 92, from: 0, to: 6000, prefix: '−', size: 72, u: span(t, tLo, tJo + .6), col: LOSS.hot });
      caps(ctx, 'JOBS · NOVEMBER 2026 · PRELIMINARY', x + 164, ZERO + 134, span(t, tJo - .1, tJo + .4), { size: 19, col: LOSS.hot });
      big(ctx, [['In the middle of a boom: ', 0], ['jobs lost.', .9]], 220, 200, 60, span(t, tJo - .2, tJo + .3));
      K.source(ctx, 'BLS · EMPLOYMENT SITUATION · 4 DEC 2026 · NOVEMBER, PRELIMINARY · LINE ABOVE: SCHEMATIC', span(t, tLo, tLo + .5));
    } };

  // ================================================================ S10 the scarce workers come back, the bend relaxes
  const GONE = [2, 4, 7, 9], GX = 210, GG = 124;
  const VK = { ...KV.upright, x: -2.1, f: 700, hy: 270 };
  const S10 = { id: 'C.05', pre: .1, out: { k: 'fn', fn: lineOpen(GROUND), lead: .5, dur: 1.2 },
    draw(ctx, t, s) {
      const tBe = s.w('bend'), tSc = s.w('scarce workers'), tEn = s.w('ends'), tSt = s.w('stop'), tSc2 = s.w('scarce', 1);
      K.ground(ctx, t, { glow: [960, 520, 1000, .45] });
      ctx.fillStyle = K.lin(ctx, 0, GROUND, 0, H, [[0, '#1b2558'], [1, '#0b1130']]); ctx.fillRect(-W, GROUND, W * 3, H); ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(-W, GROUND - 1, W * 3, 2);
      const gi = (i) => GONE.indexOf(i);
      workersRow(ctx, t, { x0: GX, y: GROUND, n: 11, gap: GG, h: 166, gone: (i) => (gi(i) < 0 ? 0 : 1 - expoOut(span(t, tSt - .3 + gi(i) * .15, tSt + .6 + gi(i) * .15))) });
      GONE.forEach((i, k) => helpSign(ctx, t, GX + i * GG, GROUND, 1 - span(t, tSt - .1 + k * .15, tSt + .5 + k * .15), { s: 1.2 }));
      // the small K: its bend (made by scarce workers) relaxes, a ghost of it stays
      const rel = sineIO(span(t, tEn - .1, tSc2 + .6)), ku = span(t, s.a, s.a + .7);
      K.kLetter(ctx, t, { view: VK, geom: { ...ANCHOR.geom, bend: 1 }, upA: 0, stemA: 0, lowA: .28 * rel, glow: .3, warm: .8, dust: 0, a: ku });
      K.kLetter(ctx, t, { view: VK, geom: { ...ANCHOR.geom, bend: lerp(1, .15, rel) }, warm: lerp(.85, .2, rel), fork: .3, a: ku });
      caps(ctx, 'A BEND MADE BY SCARCE WORKERS', 160, 250, span(t, tSc - .2, tSc + .4), { size: 20, col: GOLD.lit });
      caps(ctx, '… ENDS WHEN WORKERS STOP BEING SCARCE', 160, 290, span(t, tSt - .2, tSt + .4), { size: 20 });
    } };

  // ================================================================ S11 wealth: the top 1 % hold 32.5 % · the New York Fed: wealth + prices split spending
  const FK = [1000, 450];   // the fork of the spending split (the iris into S12)
  const S11 = { id: 'C.06', pre: .1, out: { k: 'iris', lead: .55, dur: 1.4, c: [FK[0], FK[1], 30] },
    draw(ctx, t, s) {
      const tOw = s.w('own'), tGa = s.w('gap'), tCl = s.w('closed'), t7 = s.r('C.07'), tSp = s.w('split'), tWe = s.w('wealth'), tPr = s.w('prices'), tPa = s.w('pay');
      K.ground(ctx, t, { glow: [960, 480, 1000, .45] });
      ctx.fillStyle = rgba('#7f93d6', .3 * (1 - span(t, t7, t7 + .8))); ctx.fillRect(-W, GROUND - 1, W * 3, 2);
      // the towers (C.06), stepping aside for C.07
      const as = quartIO(span(t, t7 - .2, t7 + 1)), tw = 160, Ht = 470, g = expoOut(span(t, s.a, tOw + .6)), gu = span(t, tGa - .2, tGa + .7);
      ctx.save(); ctx.translate(lerp(0, -470, as), 0); ctx.translate(880, GROUND); ctx.scale(lerp(1, .72, as), lerp(1, .72, as)); ctx.translate(-880, -GROUND);
      const tower = (x, share, lab, labG) => {
        const h = Ht * g; ctx.fillStyle = K.lin(ctx, 0, GROUND - h, 0, GROUND, [[0, '#2b3878'], [1, '#1a2460']]); ctx.fillRect(x, GROUND - h, tw, h);
        const gh = Math.max(3, Ht * share) * gu; if (gu > 0) { ctx.fillStyle = K.lin(ctx, 0, GROUND - h, 0, GROUND - h + gh, [[0, GOLD.lit], [1, GOLD.base]]); ctx.fillRect(x, GROUND - h, tw, gh); K.halo(ctx, x + tw / 2, GROUND - h + gh / 2, 120, .35 * gu, GOLD.base, GOLD.core); }
        caps(ctx, lab, x + tw / 2, GROUND + 36, g, { size: 19, align: 'center' }); caps(ctx, labG, x + tw / 2, GROUND - h - 18, gu, { size: 18, align: 'center', col: GOLD.lit });
      };
      tower(700, .01, 'PEOPLE', 'TOP 1 %'); tower(960, .325, 'WEALTH', 'THEIR SHARE');
      if (gu > 0) { ctx.save(); ctx.globalAlpha *= .35 * gu; ctx.fillStyle = GOLD.base; ctx.beginPath(); const y0 = GROUND - Ht * g; ctx.moveTo(700 + tw, y0); ctx.lineTo(960, y0); ctx.lineTo(960, y0 + Ht * .325 * gu); ctx.lineTo(700 + tw, y0 + 4); ctx.closePath(); ctx.fill(); ctx.restore(); }
      ctx.restore();
      const cu = (1 - span(t, t7 - .3, t7 + .2));
      K.counter(ctx, t, { x: 1200, y: 330, from: 0, to: 32.5, dec: 1, suffix: ' %', size: 120, u: span(t, tGa - .1, tGa + 1.1) * cu, warm: .85 });
      caps(ctx, 'OF ALL WEALTH · HELD BY THE TOP 1 %', 1206, 380, span(t, tGa + .3, tGa + .8) * cu, { size: 20, col: GOLD.lit }); caps(ctx, 'A RECORD · THE GAP HAS NOT CLOSED', 1206, 416, span(t, tCl - .2, tCl + .3) * cu, { size: 20 });
      K.source(ctx, 'FEDERAL RESERVE · DISTRIBUTIONAL FINANCIAL ACCOUNTS · Q2 2026', span(t, tGa, tGa + .5) * cu);
      // C.07 the spending split: the gap between the two spending lines is filled by what caused it
      const su = span(t, t7 - .1, t7 + .5); if (su > 0) {
        const x1 = 1600, yU = 240, yL = 660, dr = sineIO(span(t, t7, tSp + .6)), xe = lerp(FK[0], x1, dr);
        const at = (x, yE) => lerp(FK[1], yE, (x - FK[0]) / (x1 - FK[0]));
        ctx.save(); ctx.globalAlpha *= su;
        glowLine(ctx, [[640, FK[1]], [FK[0], FK[1]]], STEM.lit, 5, .8);
        // bands, top to bottom: WEALTH, PRICES, PAY (shares schematic: the paper's finding is "more from wealth and prices than from pay")
        const sh = [['WEALTH', .44, GOLD.base, tWe], ['PRICES', .4, '#b9a3e6', tPr], ['PAY', .16, K.armCol(.3).lit, tPa]];
        let acc = 0;
        for (const [lab, w, col, tw2] of sh) {
          const bu = expoOut(span(t, tw2 - .15, tw2 + .6)), f0 = acc, f1 = acc + w; acc = f1; if (bu <= 0) continue;
          const poly = []; for (let i = 0; i <= 24; i++) { const x = lerp(FK[0], xe, i / 24), top = at(x, yU), bot = at(x, yL); poly.push([x, lerp(top, bot, f0)]); }
          for (let i = 24; i >= 0; i--) { const x = lerp(FK[0], xe, i / 24), top = at(x, yU), bot = at(x, yL); poly.push([x, lerp(top, bot, f0 + (f1 - f0) * bu)]); }
          ctx.fillStyle = rgba(col, .5); ctx.beginPath(); poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill();
          const xm = lerp(FK[0], xe, .72), ym = lerp(at(xm, yU), at(xm, yL), (f0 + f1) / 2); caps(ctx, lab, xm, ym + 7, bu, { size: lab === 'PAY' ? 17 : 22, align: 'center', col: P.cream });
        }
        glowLine(ctx, [[FK[0], FK[1]], [xe, at(xe, yU)]], GOLD.lit, 5); glowLine(ctx, [[FK[0], FK[1]], [xe, at(xe, yL)]], K.armCol(.2).lit, 5);
        caps(ctx, 'SPENDING · TOP', xe + 16, at(xe, yU) + 6, span(dr, .8, 1), { size: 18, col: GOLD.lit }); caps(ctx, 'SPENDING · BOTTOM', xe + 16, at(xe, yL) + 6, span(dr, .8, 1), { size: 18, col: K.armCol(.3).lit });
        K.halo(ctx, FK[0], FK[1], 70, .6, P.halo0, P.core0);
        caps(ctx, 'WHAT SPLIT SPENDING', 640, 196, su, { size: 20 });
        big(ctx, [['More wealth and prices ', 0], ['than pay.', .9]], 640, 160, 50, span(t, tPa - .2, tPa + .3));
        ctx.restore();
        K.source(ctx, 'NEW YORK FED · LIBERTY STREET ECONOMICS · 1 MAY 2026 · BAND WIDTHS SCHEMATIC', su);
      }
    } };

  // ================================================================ S12 a first bend · where the K gives (wow) · the arms · the question
  const VQ = { ...KV.upright, hy: 500 };
  const S12 = { id: 'C.08', pre: .1, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tFi = s.w('first'), tRe = s.w('repair'), t9 = s.r('C.09'), tGi = s.w('gives'), t10 = s.r('C.10'), tRi = s.w('rides'), tOw = s.w('owns');
      const t11 = s.r('C.11'), tPc = s.w('paycheck'), t12 = s.r('C.12'), tBo = s.w('boom'), tPc2 = s.w('paycheck', 1), tPu = s.w('purpose');
      const lie = sineIO(span(t, t9 - .45, t9 + .9)), mid = sineIO(span(t, t10 - .2, tRi + .1));   // lies down for the hinge, stands up again
      const VG = { ...KV.ground, f: 600 }, V = K.kViewMix(K.kViewMix(VQ, VG, lie), VQ, mid);
      const hold = sineIO(span(t, tPu - .6, s.b)), zq = 1 + .06 * hold;   // the question holds through the mid-roll beat: a slow push towards the ?
      ctx.translate(QX, 520); ctx.scale(zq, zq); ctx.translate(-QX, -520);
      kScene(ctx, t, V);
      const k = K.kLetter(ctx, t, { view: V, geom: { ...ANCHOR.geom, bend: .8 }, warm: .75, fork: .35 });
      // C.08 the label · C.09 the hinge
      const p8 = k.low(.62), la = 1 - span(t, t9 - .4, t9);
      if (la > 0) { caps(ctx, 'FIRST BEND', p8[0] + 70, p8[1] + 120, span(t, tFi - .1, tFi + .4) * la, { size: 24, col: GOLD.lit }); caps(ctx, 'NOT A REPAIR', p8[0] + 70, p8[1] + 156, span(t, tRe - .1, tRe + .4) * la, { size: 24 }); }
      big(ctx, [['A first bend, ', 0], ['not a repair.', .9]], 160, 250, 60, span(t, tFi - .2, tFi + .3) * la);
      const hg = span(t, t9 - .2, t9 + .6) * (1 - span(t, t12 + 1, t12 + 2)); if (hg > 0) {
        const p = k.low(lerp(.62, .1, lie * (1 - mid))), b9 = bump(t, tGi - .3, 2), r = 90 + 50 * b9;
        K.halo(ctx, p[0], p[1], 260 + 80 * b9, (.4 + .5 * b9) * hg, GOLD.base, GOLD.core);
        ctx.save(); ctx.strokeStyle = rgba(GOLD.lit, .8 * hg); ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * 1.7, r * .55, 0, 0, 7); ctx.stroke();
        const rp = ((t - t9) * .7) % 1; if (t > t9) { ctx.strokeStyle = rgba(GOLD.lit, .5 * hg * (1 - rp)); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(p[0], p[1], r * (1.7 + 1.6 * rp), r * (.55 + .5 * rp), 0, 0, 7); ctx.stroke(); }
        ctx.restore();
      }
      const yu = span(lie, .6, 1) * (1 - span(mid, 0, .25)); if (yu > 0) { ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look: .4 }); ctx.restore(); }
      big(ctx, [['Where the K ', 0], ['gives.', .9]], W / 2, 190, 80, span(t, tGi - .3, tGi + .2) * (1 - span(t, t10 - .2, t10 + .3)), { align: 'center' });
      // C.10 / C.11 the arms carry what they live on
      if (mid > 0) {
        const ua = span(t, tRi - .2, tRi + .5) * (1 - span(t, t12 + 1.4, t12 + 2.2));
        [['stock', .3], ['company', .52], ['machine', .74]].forEach(([kind, f], i) => { const u = expoOut(span(t, tRi - .2 + i * .2, tRi + .4 + i * .2)) * ua; if (u <= 0) return; const p = k.up(f); K.icon87(ctx, kind, p[0], p[1] - 56 - (1 - u) * 26 + K.drift(t, 2, f * 9), 64 * (1.05 - f * .4), t, { a: u }); });
        const ue = k.up(1); caps(ctx, 'RIDES ON WHAT IT OWNS', ue[0] + 34, ue[1] + 6, span(t, tOw - .2, tOw + .3) * ua, { size: 20, col: GOLD.lit });
        const lu = span(t, t11 - .2, t11 + .5);
        [.32, .52, .74].forEach((f, i) => { const u = expoOut(span(t, t11 + i * .18, t11 + .6 + i * .18)); if (u <= 0) return; const p = k.low(f); miniStub(ctx, t + i, p[0], p[1] + 46 + (1 - u) * 20, { a: u, s: .55, gold: i === 1 ? span(t, tPc2 - .4, tPc2 + .3) : 0, glow: i === 1 ? .6 * span(t, tPc2 - .3, tPc2 + .5) : 0 }); });
        const yp = k.low(.4); ctx.save(); ctx.globalAlpha *= lu; K.du(ctx, yp[0] - 8, yp[1] - 12, 92, { pose: 'look', look: .5 }); ctx.restore();
        const le = k.low(1); caps(ctx, 'LIVES ON ITS PAYCHECK', le[0] + 60, le[1] + 10, span(t, tPc - .2, tPc + .3) * lu * (1 - span(t, t12, t12 + .5)), { size: 20, col: K.armCol(.6).lit });
        // C.12 the gold of the upper arm pours towards one stub
        const pu = span(t, tBo - .3, tBo + .6) * (1 - .6 * span(t, tPu + .6, tPu + 1.6)); const p0 = k.up(.55), p1 = k.low(.52);
        flow(ctx, t, [p0[0], p0[1] - 20], [p1[0], p1[1] + 46], pu, { n: 40, arc: -160, spread: 40, speed: .5 });
        const q = span(t, tPu - .25, tPu + .3); if (q > 0) { K.halo(ctx, QX, 470, 240, .4 * q, GOLD.base, GOLD.core); big(ctx, [['?', .9]], QX, 600 + 8 * Math.sin(t * 1.7), 340, q, { align: 'center' }); }
        big(ctx, [['The boom, into a ', 0], ['paycheck?', .9]], 160, 220, 60, span(t, tPc2 - .3, tPc2 + .2) * (1 - span(t, tPu - .3, tPu + .1)), { align: 'center' });
      }
    } };

  // ================================================================ S13 hard cut: SOUTH KOREA · SK Hynix, the seal breaks
  const CON = { x: 260, y: 200, w: 800, h: 560 };
  const S13 = { id: 'D.01', out: { k: 'portal', lead: .55, dur: 1.8, win: [CON.x + 90, CON.y + 200, 560, 315], radius: 6 },
    draw(ctx, t, s) {
      const a = s.a, tKo = s.w('Korea'), t2 = s.r('D.02'), tCm = s.w('chipmaker'), tWr = s.w('writing'), tHy = s.w('Hynix');
      K.ground(ctx, t, { glow: [960, 480, 900, .5] });
      const mv = quartIO(span(t, t2 - .2, t2 + 1.2)), mx = lerp(QX, 1440, mv), my = 470, mw = lerp(250, 330, mv);
      const pj = K.mapShape(ctx, t, 'korea', mx + K.drift(t, 3, 1), my, mw, { u: lerp(.55, 1, span(t, a, a + .8)), glow: .5 + .3 * Math.sin(t * .9) });
      caps(ctx, 'SOUTH KOREA', mx, my + mw * .95, span(t, a + .1, a + .6), { size: 22, align: 'center', col: P.cream });
      const [px, py] = pj(127.44, 37.27); K.pin(ctx, t, px, py, span(t, tHy - .3, tHy + .3), 'SK HYNIX', {});
      if (mv > 0) K.icon87(ctx, 'chip', px - 70, py - 10, 44, t, { a: span(t, tCm - .2, tCm + .4) });
      const cu = span(t, t2 + .1, tCm + .7), br = expoOut(span(t, tHy - .25, tHy + .6));
      K.contract(ctx, t, { ...CON, u: cu, title: 'Agreement', head: 'SK HYNIX · PROFIT-SHARING AGREEMENT', hide: true, clauses: [null, null, null, null, null], seal: cu, sealBreak: br, name: 'SK HYNIX', sign: 1, size: 26 });
      caps(ctx, 'THE CHIPMAKER THAT PUT IT IN WRITING', CON.x, CON.y - 96, span(t, tWr - .2, tWr + .4), { size: 20, col: GOLD.lit });
      big(ctx, [['SK Hynix', .9]], CON.x, CON.y - 26, 64, span(t, tHy - .1, tHy + .4));
    } };

  // ================================================================ S14 10 % of operating profit · no cap · 10 years
  const BL = { x: 460, y: 230, w: 1000, h: 170 }, BAND = { x: 460, y: 150, w: 1000, h: 30 };
  const S14 = { id: 'D.03', pre: .1, out: { k: 'portal', lead: .6, dur: 1.8, win: [560, 70, 800, 200], radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, tPe = s.w('percent'), tOp = s.w('operating'), tGo = s.w('goes'), tWo = s.w('workers'), tCa = s.w('cap'), tLo = s.w('Locked'), tDe = s.w('decade');
      K.ground(ctx, t, { glow: [960, 520, 1000, .45] });
      const bu = expoOut(span(t, a, a + .7)), sl = quartIO(span(t, tGo - .2, tWo + .3)), sw = BL.w / 10;
      ctx.save(); ctx.globalAlpha *= bu;
      ctx.fillStyle = K.lin(ctx, BL.x, BL.y, BL.x, BL.y + BL.h, [[0, GOLD.lit], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(BL.x, BL.y, BL.w - sw, BL.h, [8, 0, 0, 8]); ctx.fill();
      ctx.fillStyle = rgba(GOLD.deep, .5); for (let i = 1; i < 9; i++) ctx.fillRect(BL.x + i * sw - 1, BL.y, 2, BL.h);
      T2(ctx, 'OPERATING PROFIT', BL.x + 30, BL.y + 48);
      ctx.restore();
      // the 10 % strip slides down to the workers
      const sx = BL.x + BL.w - sw, sy = lerp(BL.y, 560, sl), wy = 800;
      ctx.save(); ctx.globalAlpha *= bu; ctx.fillStyle = K.lin(ctx, sx, sy, sx, sy + BL.h, [[0, GOLD.core], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(sx + 4 * sl, sy, sw, BL.h * lerp(1, .6, sl), 8); ctx.fill(); ctx.restore();
      K.halo(ctx, sx + sw / 2, sy + 50, 160, .25 + .4 * bump(t, tWo - .2, 1.4), GOLD.base, GOLD.core);
      big(ctx, [['10 %', .9]], sx + sw + 26, BL.y + 110, 84, span(t, tPe - .2, tPe + .3));
      caps(ctx, 'OF OPERATING PROFIT', sx + sw + 30, BL.y + 150, span(t, tOp - .1, tOp + .4), { size: 20, col: GOLD.lit });
      for (let i = 0; i < 9; i++) { const x = 1140 + (i - 4) * 70, lit = span(t, tWo - .2 + i * .05, tWo + .5 + i * .05); ctx.save(); ctx.globalAlpha *= span(t, tGo - .4, tGo + .3); K.person(ctx, x, wy, 140 + (i % 3) * 8, { pose: lit > .5 && i % 3 === 1 ? 'look' : 'stand', look: .5, back: .6 * lit }); ctx.restore(); }
      caps(ctx, 'TO ITS WORKERS', 1140, wy + 40, span(t, tWo - .1, tWo + .4), { size: 20, align: 'center', col: GOLD.lit });
      // D.04 the ceiling above the strip dissolves
      const cy = 520, cA = span(t, tGo + .2, tGo + .7), dis = span(t, tCa - .15, tCa + .6);
      if (cA > 0 && dis < 1) { const r = K.prng(41); ctx.save(); for (let i = 0; i < 40; i++) { const x = 900 + i * 12.5, j = r(); ctx.fillStyle = rgba(P.cream, .8 * cA * (1 - dis)); ctx.fillRect(x, cy - dis * (60 + 120 * j), 7, 2); } ctx.restore(); caps(ctx, 'CAP', 860, cy + 6, cA * (1 - dis), { size: 18, align: 'right' }); }
      big(ctx, [['No cap.', .9]], 600, 640, 76, span(t, tCa - .1, tCa + .35));
      // D.05 the ten-year band seals
      const tu = span(t, tLo - .3, tDe + .2), seal = span(t, tDe - .05, tDe + .5);
      if (tu > 0) {
        ctx.save(); ctx.globalAlpha *= span(tu, 0, .2);
        ctx.fillStyle = rgba('#24306e', .9); ctx.beginPath(); ctx.roundRect(BAND.x, BAND.y, BAND.w, BAND.h, 15); ctx.fill();
        ctx.fillStyle = K.lin(ctx, BAND.x, 0, BAND.x + BAND.w, 0, [[0, GOLD.base], [1, GOLD.lit]]); ctx.beginPath(); ctx.roundRect(BAND.x, BAND.y, BAND.w * sineIO(tu), BAND.h, 15); ctx.fill();
        for (let i = 1; i < 10; i++) { const x = BAND.x + i * BAND.w / 10; ctx.fillStyle = rgba(P.night0, .6 * span(tu * 10, i - .5, i)); ctx.fillRect(x - 1.5, BAND.y + 5, 3, BAND.h - 10); }
        caps(ctx, '2025', BAND.x, BAND.y + 60, 1, { size: 18 }); caps(ctx, '2035', BAND.x + BAND.w, BAND.y + 60, span(tu, .8, 1), { size: 18, align: 'right' });
        ctx.restore();
        if (seal > 0) { const k = 1 + (1 - back(seal)) * .9, x = BAND.x + BAND.w + 46, y = BAND.y + 15; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= clamp(seal * 3); ctx.fillStyle = K.rad(ctx, -8, -8, 44, [[0, GOLD.lit], [.6, GOLD.base], [1, GOLD.deep]]); ctx.beginPath(); for (let i = 0; i < 18; i++) { const an = i / 18 * 6.283, rr = 36 * (i % 2 ? .9 : 1); ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
        big(ctx, [['10 years.', .9]], BAND.x + BAND.w + 100, BAND.y + 34, 56, span(t, tDe - .1, tDe + .3));
      }
      K.source(ctx, 'SK HYNIX · WAGE AGREEMENT SEPT 2025, RENEWED 16 SEPT 2026 · STAND 8 DEC 2026', span(t, tPe, tPe + .5));
    } };
  return [S8, S9, S10, S11, S12, S13, S14];
}
function T2(ctx, s, x, y) { K.T(ctx, s, x, y, { size: 24, weight: 600, col: K.PAPER.ink, spacing: .16 }); }
