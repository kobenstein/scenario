// Film 95 · c05 (B2) · rows 2.35–3.14 · the objection, the MERKSATZ, SUBSCRIBE 1, 2028 (the bubble), 2029 (first jobs, the net switches on)
// S1 '2.35' the gold band of c04 becomes the rule under "THE POWERFUL NEVER SHARE." · 2.36/2.37 the MERKSATZ card (second line warm)
//                                                    carrier: the card's rule glides down and becomes the road at dusk (slotFn) →
// S2 '2.38' SUBSCRIBE 1: the road at dusk from the side, a few walkers, then many (everybody) · 2.39 they look ahead · 2.40 the light
//                                                    carrier: the road line rises into the road map's road (slotFn) →
// S3 '3.01' the road map, counter 2028, SCENARIO · 2028      carrier: PORTAL into the 2028 stretch of the road →
// S4 '3.02' IN THIS TELLING: the A.I. SHARES curve crashes, the towers go dark · 3.03 the fund jar shrinks · 3.04 two lights stay (the
//           kitchen window, the net): STILL STAND · 3.05 NEITHER NEEDS A.I. PROFITS        carrier: PULL back into the road map →
// S5 '3.06' the road map, counter 2029, SCENARIO · 2029      carrier: PORTAL into 2029 →
// S6 '3.07' two schematic lines (share prices down, what machines can do up) · 3.08 the FIRST JOBS gauge drops below its line ·
//           3.09 NO ALARM · 3.10 the net unfolds by itself                                 carrier: PAN right along the net →
// S7 '3.11' your desk goes dark, you walk to a learning table, INCOME WHILE RETRAINING      carrier: PORTAL into the income line →
// S8 '3.12' IS THAT TRANSITION BRUTAL? · 3.13 places, a few go dark: IN PLACES, YES · 3.14 EARLY vs LATE net (SCHEMATIC)
//                                                    carrier: PULL into the road map (2030, c06) →
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b2.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, INK, NIGHT, STEEL, AMBER } = K;
const { sayLine, zoomAt, zr, slotFn, mapBoard, mapWin, MAPY, DUSK } = B;

export default async function c05(Tm, R) {
  // ================================================================ S1 the objection → the MERKSATZ
  const RULE = 640;
  const S1 = { id: '2.35', out: { k: 'fn', lead: .5, dur: 1.2, fn: slotFn(RULE, DUSK.gy - 6, { x0A: 360, x1A: 1560 }) },
    draw(ctx, t, s) {
      const t36 = s.r('2.36'), t37 = s.r('2.37'), tP = s.w('the powerful'), z = 1 + .03 * sineIO(span(t, s.a, s.r('2.38')));
      K.ground(ctx, t, { glow: [960, RULE, 900, .28], stars: 40 });
      ctx.save(); zoomAt(ctx, z, 960, RULE);
      // the gold band of the riders' street narrows into the rule (full width at the seam → 1200 px)
      const nr = sineIO(span(t, s.a, s.a + 1.4)), x0 = lerp(0, 360, nr), x1 = lerp(W, 1560, nr), fadeOut = span(t, s.r('2.38') - .6, s.r('2.38'));
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, RULE - 30, 0, RULE + 30, [[0, rgba(GOLD.lit, 0)], [.5, rgba(GOLD.lit, .22 * (1 - .6 * nr))], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x0, RULE - 30, x1 - x0, 60); ctx.restore();
      ctx.fillStyle = GOLD.lit; ctx.fillRect(x0, RULE - 1.5, x1 - x0, 3);
      // the objection: rises on its words, then lifts away and dims when the MERKSATZ arrives
      const lift = sineIO(span(t, t36 - .3, t36 + .5)), oa = 1 - .72 * lift;
      ctx.save(); ctx.translate(0, -300 * lift); ctx.globalAlpha *= oa * (1 - fadeOut);
      caps(ctx, 'THE OBJECTION', 960, RULE - 150, span(t, s.w('objection') - .2, s.w('objection') + .3), { size: 24, col: INK.sub, align: 'center', spacing: .3 });
      sayLine(ctx, t, [['“The', tP], ['powerful', s.w('powerful')], ['never', s.w('never share')], ['share.”', s.w('share')]], 960, RULE - 36, 96, { align: 'center' });
      ctx.restore();
      // the MERKSATZ: line 1 above the rule, line 2 (warm) under it
      const out = 1 - fadeOut;
      caps(ctx, 'THE LESSON', 960, RULE - 150, span(t, t36 - .1, t36 + .4) * out, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
      sayLine(ctx, t, [['Sharing', t36], ['happened', s.w('happened')], ['where', s.w('where sharing')], ['sharing', s.w('sharing was')], ['was', s.w('was necessary')], ['necessary.', s.w('necessary')]], 960, RULE - 36, 70, { align: 'center', out });
      sayLine(ctx, t, [['Our', t37, .45], ['job:', s.w('job'), .45], ['rules', s.w('rules'), .95], ['that', s.w('that keep'), .45], ['keep', s.w('keep it'), .45], ['it', s.w('it necessary'), .45], ['necessary.', s.w('necessary', 1), .45]], 960, RULE + 100, 70, { align: 'center', out });
      ctx.restore();
    } };

  // ================================================================ S2 SUBSCRIBE 1: the road at dusk, everybody walking it
  const gy = DUSK.gy, LAMP = 1330;
  const walkers = (() => { const r = K.prng(95), a = []; for (let i = 0; i < 22; i++) a.push({ x: -200 + i * 108 + r() * 50, h: 128 + r() * 40, sp: 18 + r() * 10, ph: r() * 6, long: r() < .4, k: i % 6 === 2 ? 0 : 1 + r() }); return a; })();
  const S2 = { id: '2.38', out: { k: 'fn', lead: .45, dur: 1.1, fn: slotFn(gy - 6, MAPY + 23, { x0B: 150, x1B: 1770 }) },
    draw(ctx, t, s) {
      const tE = s.w('everybody'), tW = s.w('Want that'), tS = s.w('subscribe'), look = span(t, tW - .2, tW + .5);
      const cam = { x: K.drift(t, 6, 3) + 40 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 5), z: 1.3, fy: gy };
      B.dusk(ctx, t, { cam, fg: (c) => {
        B.lampPost(c, LAMP, gy - 8, 270, span(t, tS - .35, tS + .3), t);
        walkers.forEach((w, i) => { const tIn = w.k === 0 ? s.a - 1 : tE - .9 + w.k * .5, a = span(t, tIn, tIn + .7); if (a <= 0) return;
          const x = w.x + (t - s.a) * w.sp + (1 - sineIO(a)) * -60; B.pers(c, x, gy + 4, w.h, { pose: 'walk', walk: t * 5 + w.ph, dir: 1, long: w.long, light: 1, back: .6, look: .05 + .35 * look, a }); });
        K.you(c, 720 + (t - s.a) * 22, gy + 6, 150, { pose: 'walk', walk: t * 5, dir: 1, look: .05 + .35 * look });
      } });
      caps(ctx, 'FOR EVERYBODY · NOT JUST A FEW', 960, 250, span(t, tE - .1, tE + .4) * (1 - span(t, tW - .4, tW)), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'SUBSCRIBE', K.viewPt(cam, 1, LAMP, 0)[0], gy - 440, span(t, tS - .2, tS + .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S3 / S5 the road map of a scenario year
  const mapShot = (id, yr, card) => {
    const zf = (t, s) => 1 + .18 * sineIO(span(t, s.a - .3, s.b + .3));
    return { id, out: { k: 'portal', lead: .6, dur: 1.5, ease: sineIO, win: (t, s) => mapWin(yr, zf(t, s), K.mapX(yr), MAPY) },
      draw(ctx, t, s) { mapBoard(ctx, t, s, { z: zf(t, s), fx: K.mapX(yr), card, cardU: span(t, s.a + .1, s.a + .6) }); } };
  };
  const S3 = mapShot('3.01', 2028, 'SCENARIO · 2028');

  // ================================================================ S4 2028 in this telling: the bubble bursts, two lights stay
  const PL = { x: 560, y: 210, w: 760, h: 250 };
  const S4 = { id: '3.02', out: { k: 'pull', lead: .6, dur: 1.5, win: () => mapWin(2029, 1, K.mapX(2029)) },
    draw(ctx, t, s) {
      const tB = s.w('bursts'), tF = s.w('Funds'), tSh = s.w('shrink'), t04 = s.r('3.04'), tSt = s.w('still stand'), t05 = s.r('3.05');
      const z = 1.02 + .04 * sineIO(span(t, s.a - .3, s.b + .3));
      K.ground(ctx, t, { glow: [960, 760, 1100, .25], stars: 50 });
      ctx.save(); zoomAt(ctx, z, 960, 700);
      ctx.save(); ctx.translate(K.drift(t, 4, 2), 0); B.towers(ctx, t, 120, 1820, 770, { dark: span(t, tB - .1, tB + 1.2) }); ctx.restore();
      ctx.fillStyle = K.lin(ctx, 0, 760, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-100, 768, W + 200, 400); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-100, 768, W + 200, 2);
      // the curve: A.I. SHARES rises, then crashes on "bursts" (no numbers: SCHEMATIC)
      const sa = 1 - span(t, t04 - .4, t04 + .2), crash = span(t, tB - .15, tB + .5);
      if (sa > 0) { ctx.save(); ctx.globalAlpha *= sa; ctx.fillStyle = rgba(P.night0, .55); ctx.fillRect(PL.x - 50, PL.y - 50, PL.w + 330, PL.h + 110);
        K.schematic(ctx, t, { ...PL, lines: [{ f: (p) => (p < .7 ? .15 + .8 * Math.pow(p / .7, 1.6) : lerp(.95, .95 - .8 * crash, sineIO((p - .7) / .3))), label: 'A.I. SHARES', col: CYAN.body, u: span(t, s.a - .2, tB - .2) + crash * 0 }] });
        ctx.restore(); }
      // the fund jar (left): the coins sink on "shrink"
      B.jar(ctx, 250, 770, 250, t, { fill: 1 - .7 * span(t, tSh - .2, tSh + .8), a: span(t, tF - .4, tF + .2) * (1 - .55 * span(t, t04, t04 + .5)) });
      caps(ctx, 'FUNDS BUILT ON A.I. SHARES', 250, 470, span(t, tF - .2, tF + .3) * (1 - span(t, t04 - .3, t04)), { size: 18, col: INK.sub, align: 'center' });
      // two lights stay: the kitchen window (rule 1) and the net (rule 2)
      const l1 = span(t, s.w('kitchen-table') - .3, s.w('kitchen-table') + .4), l2 = span(t, s.w('net still') - .3, s.w('net still') + .5);
      if (l1 > 0) { const wx = 860, wy = 540; K.halo(ctx, wx, wy, 230 * l1, .5 * l1, rgba(AMBER.lit, 1), AMBER.core); ctx.fillStyle = mixHex(NIGHT.a, AMBER.lit, .85 * l1); ctx.fillRect(wx - 70, wy - 60, 140, 120);
        ctx.fillStyle = mixHex(NIGHT.a, P.night0, .3); ctx.fillRect(wx - 4, wy - 60, 8, 120); ctx.fillRect(wx - 70, wy - 4, 140, 8); ctx.fillRect(wx - 50, wy + 28, 100, 8); ctx.fillRect(wx - 40, wy + 36, 6, 24); ctx.fillRect(wx + 34, wy + 36, 6, 24);
        caps(ctx, 'RULE 1 · THE KITCHEN TABLE', wx, 650, l1, { size: 20, col: AMBER.lit, align: 'center' }); }
      if (l2 > 0) { K.halo(ctx, 1300, 700, 260 * l2, .3 * l2, rgba(GOLD.lit, 1), GOLD.core); K.net(ctx, 1110, 1490, 680, t, { span: l2, sag: 60, h: 150 });
        caps(ctx, 'RULE 2 · THE NET', 1300, 775, l2, { size: 20, col: GOLD.lit, align: 'center' }); }
      ctx.restore();
      caps(ctx, 'IN THIS TELLING', 960, 160, span(t, s.w('In this') - .1, s.w('In this') + .3) * (1 - span(t, t04 - .4, t04)), { size: 26, col: P.cream, align: 'center', spacing: .3 });
      sayLine(ctx, t, [['Still', tSt, .9], ['stand.', s.w('stand')]], 960, 300, 84, { align: 'center', out: 1 - span(t, t05 - .4, t05) });
      caps(ctx, 'NEITHER NEEDS A.I. PROFITS', 960, 280, span(t, t05 - .05, t05 + .45), { size: 32, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  const S5 = mapShot('3.06', 2029, 'SCENARIO · 2029');

  // ================================================================ S6 2029: share prices fall, machines improve, first jobs drop, the net switches on
  const GX = 1380, GY = 560, GR = 180;
  const S6 = { id: '3.07', out: { k: 'fn', lead: .55, dur: 1.5, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t08 = s.r('3.08'), tD = s.w('drop below'), t09 = s.r('3.09'), t10 = s.r('3.10'), tSw = s.w('switches on');
      K.ground(ctx, t, { glow: [1200, 560, 1000, .3], stars: 40 });
      // the schematic: big first, then slides left and shrinks when the gauge arrives
      const mv = sineIO(span(t, t08 - .3, t08 + .6)), sc = lerp(1, .74, mv);
      ctx.save(); ctx.translate(lerp(0, -200, mv), lerp(0, 60, mv)); zoomAt(ctx, sc, 300, 560);
      K.schematic(ctx, t, { x: 300, y: 230, w: 900, h: 330, lines: [
        { f: (p) => .78 - .55 * sineIO(p), label: 'SHARE PRICES', col: STEEL.base, dash: true, u: span(t, s.w('Share prices') - .2, s.w('fell') + .5) },
        { f: (p) => .12 + .78 * Math.pow(p, 1.3), label: 'WHAT MACHINES CAN DO', col: CYAN.body, u: span(t, s.w('machines kept') - .2, s.w('improving') + .6) }] });
      ctx.restore();
      // the FIRST JOBS gauge (mirrored: the needle falls to the left, past the line = the trigger) · no alarm
      const gu = span(t, t08 - .2, t08 + .8), v = lerp(.25, .62, sineIO(span(t, tD - .2, tD + .9)));
      if (gu > 0) { ctx.save(); ctx.translate(GX, 0); ctx.scale(-1, 1); K.gauge(ctx, 0, GY, GR, t, { u: gu, line: .5, v }); ctx.restore();
        caps(ctx, 'FIRST JOBS', GX, GY + 50, gu, { size: 24, col: P.cream, align: 'center', spacing: .24 });
        caps(ctx, 'THE LINE', GX - GR * .02, GY - GR - 30, span(t, tD, tD + .5), { size: 18, col: GOLD.lit, align: 'center' }); }
      caps(ctx, 'NO ALARM', GX, GY + 100, span(t, t09 - .05, t09 + .4) * (1 - span(t, t10 - .2, t10 + .2)), { size: 22, col: INK.sub, align: 'center', spacing: .3 });
      // the net unfolds by itself under the gauge
      const nu = span(t, t10 - .2, tSw + .9);
      if (nu > 0) { K.halo(ctx, GX, 760, 300 * nu, .25 * nu, rgba(GOLD.lit, 1), GOLD.core); K.net(ctx, GX - 260, GX + 260, 740, t, { span: nu, sag: 55, h: 140 }); }
      caps(ctx, 'THE NET SWITCHES ON', GX, 860 - 40, span(t, tSw - .1, tSw + .4), { size: 22, col: GOLD.lit, align: 'center', spacing: .24 });
    } };

  // ================================================================ S7 your desk: income while you retrain
  const S7gy = 760, D1 = 620, D2 = 1300, PH = [D2 - 230, 250, 460, 92];
  const S7 = { id: '3.11', out: { k: 'portal', lead: .6, dur: 1.5, radius: 12, win: PH },
    draw(ctx, t, s) {
      const tY = s.w('your desk'), tI = s.w('income'), tR = s.w('retrain'), clr = span(t, tY - .1, tY + .7), walk = span(t, tY + .5, tR - .1);
      K.ground(ctx, t, { glow: [lerp(D1, D2, walk), 560, 900, .3], stars: 30 });
      ctx.save(); ctx.translate(K.drift(t, 5, 4) - 60 * sineIO(span(t, s.a, s.b)), 0);
      ctx.fillStyle = K.lin(ctx, 0, S7gy, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, S7gy, W + 400, 400); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-200, S7gy, W + 400, 2);
      K.net(ctx, 300, 1700, S7gy + 50, t, { span: 1, sag: 30, h: 90, a: .45 });
      const seat1 = walk <= 0, seat2 = walk >= 1;
      K.desk(ctx, D1, S7gy, 360, t, { who: seat1 ? 'you' : null, empty: !seat1, lamp: 1 - clr, screen: 1 - clr, dir: 1 });
      K.desk(ctx, D2, S7gy, 360, t, { who: seat2 ? 'you' : null, empty: !seat2, lamp: span(t, tR - .6, tR), screen: .3 + .7 * span(t, tR - .6, tR), dir: -1, screenFn: (c, x, y, w, h) => { c.fillStyle = rgba(P.cream, .8); c.fillRect(x + w * .2, y + h * .25, w * .26, h * .5); c.fillRect(x + w * .54, y + h * .25, w * .26, h * .5); } });
      if (!seat1 && !seat2) K.you(ctx, lerp(D1 + 30, D2 - 30, sineIO(walk)), S7gy + 4, 190, { pose: 'walk', walk: t * 6, dir: 1 });
      ctx.restore();
      // the incoming line on a phone-sized card (no amount)
      const pu = span(t, tI - .25, tI + .35);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); ctx.translate(0, (1 - expoOut(pu)) * 30); ctx.fillStyle = K.lin(ctx, 0, PH[1], 0, PH[1] + PH[3], [[0, NIGHT.c], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(...PH, 18); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(PH[0] + 46, PH[1] + 46, 14, 0, 7); ctx.fill(); K.T(ctx, 'INCOME WHILE RETRAINING', PH[0] + 80, PH[1] + 55, { size: 24, weight: 600, col: P.cream, spacing: .14 }); ctx.restore(); }
      caps(ctx, 'MAYBE YOUR DESK', D1, 330, span(t, tY - .2, tY + .3) * (1 - span(t, tI - .4, tI)), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  // ================================================================ S8 brutal? in places, yes · early vs late net
  const places = (() => { const r = K.prng(13), a = []; for (let i = 0; i < 46; i++) { const row = i % 4; a.push({ x: 230 + (i * 37 + r() * 30) % 1460, y: 540 + row * 70 + r() * 20, s: 4 + r() * 4 + row, dark: r() < .17 }); } return a; })();
  const S8 = { id: '3.12', out: { k: 'pull', lead: .6, dur: 1.5, win: () => mapWin(2030, 1, K.mapX(2030)) },
    draw(ctx, t, s) {
      const t13 = s.r('3.13'), t14 = s.r('3.14'), tL = s.w('late the'), q = 1 - span(t, t14 - .4, t14 + .2);
      K.ground(ctx, t, { glow: [960, 640, 1000, .28], stars: 40 });
      K.question(ctx, 'Is that transition brutal?', 960, lerp(420, 220, sineIO(span(t, t13 - .4, t13 + .3))), lerp(92, 64, sineIO(span(t, t13 - .4, t13 + .3))), span(t, s.a - .2, s.a + 1) * q, { warm: 'brutal' });
      // places: a field of lights; a few go dark (amber rim first)
      const pu = span(t, t13 - .4, t13 + .4) * q, dk = span(t, s.w('places') - .1, s.w('yes') + .4);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= pu; ctx.translate(0, (1 - sineIO(pu)) * 60);
        places.forEach((p, i) => { const off = p.dark ? clamp(dk * 2.5 - (i % 3) * .4) : 0; if (off < 1) K.halo(ctx, p.x, p.y, p.s * 7, .4 * (1 - off), rgba(GOLD.lit, 1), GOLD.core);
          ctx.fillStyle = off > 0 ? mixHex(GOLD.lit, NIGHT.d, off) : GOLD.core; ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); if (off > 0) { ctx.strokeStyle = rgba(AMBER.base, .7 * off); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, p.s + 5, 0, 7); ctx.stroke(); } });
        ctx.restore(); }
      caps(ctx, 'IN PLACES, YES', 960, 420, span(t, s.w('places') - .1, s.w('places') + .3) * q, { size: 30, col: P.cream, align: 'center', spacing: .3 });
      // early vs late: a wide net catches many falling lights, a small late net catches few
      const nu = span(t, t14 - .3, t14 + .6);
      if (nu > 0) {
        sayLine(ctx, t, [['How', t14], ['brutal', s.w('brutal', 1), .9], ['depends', s.w('depends')], ['on', s.w('on how')], ['the', s.w('the net')], ['net.', s.w('net is')]], 960, 220, 64, { align: 'center' });
        const nets = [[260, 860, 'EARLY', 0], [1180, 1460, 'LATE', 1]];
        nets.forEach(([x0, x1, lab, late]) => { const nk = late ? span(t, tL - .2, tL + .6) : nu; if (nk <= 0) return; K.net(ctx, x0, x1, 700, t, { span: nk, sag: 50, h: 130 }); caps(ctx, lab, (x0 + x1) / 2, 820, nk, { size: 24, col: GOLD.lit, align: 'center', spacing: .3 }); });
        // the falling lights: each lane falls once; caught above a net, else they fade below
        for (let i = 0; i < 16; i++) { const lx = 260 + i * 92, p = clamp((t - t14 - .3 - (i % 5) * .25) / 1.1); if (p <= 0) continue;
          const inE = lx >= 270 && lx <= 850, inL = lx >= 1190 && lx <= 1450, caught = inE || (inL && i % 2 === 0), yy = caught ? lerp(340, 690, sineIO(Math.min(1, p))) : lerp(340, 900, p * p);
          const a = caught ? 1 : 1 - span(p, .6, 1); B.coin(ctx, lx, yy, 6, a * .9); }
        caps(ctx, 'SCHEMATIC', 1700, 840, nu, { size: 15, col: INK.faint, align: 'right' });
      }
    } };

  return [S1, S2, S3, S4, S5, S6, S7, S8];
}
