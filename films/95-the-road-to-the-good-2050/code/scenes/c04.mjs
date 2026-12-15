// Film 95 · c04 IMAS, THE NET, INDIA (2.13–2.34, B1).
// S1 '2.13' ALEX IMAS name card + HIS EMPLOYER BUILDS THESE MACHINES → the clip opens out of it → K1 THE INTERVIEW CLIP full frame (clips95.mjs)
//    → pull back: S1 goes on from 2.14 (cont): INFRASTRUCTURE rises and
//    drops as the net's two anchor posts · 2.15 figures on a ledge; below them the net is woven before anyone falls     carrier: pan →
// S2 '2.16' PRICE TAG 2, the heaviest on the road: AN INCOME WHILE PEOPLE RETRAIN                   carrier: pan →
// S3 '2.17' the time strip: NEW TAX BASE 2030–2035 AT THE EARLIEST · ESTIMATE · 2.18 budgets and contributions flow into the net ·
//    2.19 one coin from you: YOURS                                                                 carrier: tilt (fn) →
// S4 '2.20' WHY BUILD IT BEFORE THE DAMAGE SHOWS? · 2.21 COUNTER-VOICE · SCHEMATIC (the labs vs some economists)   carrier: pan →
// S5 '2.22' the three gauges stay quiet, the net lies folded: ALMOST NOTHING · 2.23 a wave rises, the net is there and catches ·
//    2.24 stamp INSURANCE, NOT A FORECAST                                                           carrier: tilt (fn) →
// S6 '2.25' WHO BUILDS SUCH A NET? · 2.26 the parliament icon fades, behind it a city's night glows · 2.27 INDIA, the riders, phones on ·
//    2.28 the phones go dark one after another (the wow of c04): UNIONS: OVER 200,000 · 2.29 four demands, SOCIAL SECURITY   carrier: pan →
// S7 '2.30' KARNATAKA: the welfare board table, the levy on every payout · 2.31 the bigger table: the NATIONAL board   carrier: pan →
// S8 '2.32' the law at the court: PLATFORMS CHALLENGE IT IN COURT · 2.33 the levy coins stop before the rider: STILL OPEN  carrier: pan →
// S9 '2.34' the riders together, phones back on, a band of gold light along the street (y 640)
//    hand-over to c05 (B2, 2.35): out = fn, the scene narrows to the gold line at y 640 (B.bandCloseFn).
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b1.mjs';
import { clipShot, openFn, cont } from './clips95.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, INK, NIGHT, STEEL, PAPER, AMBER } = K;
const { sayLine, zoomAt, zr, zp } = B;
const floor = (ctx, y, col = STEEL.lit) => { ctx.fillStyle = K.lin(ctx, 0, y, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-300, y, W + 600, H); ctx.fillStyle = rgba(col, .18); ctx.fillRect(-300, y, W + 600, 2); };

export default async function c04(Tm, R) {
  // ================================================================ S1 Imas → K1 → infrastructure → the net woven before the fall
  const NX0 = 560, NY0 = 470;
  const P0 = [520, 1400], NETY = 680;
  const S1 = { id: '2.13', out: { k: 'fn', lead: .55, dur: .8, fn: openFn([520, 262, 760]) },
    draw(ctx, t, s) {
      const q = s.T.clip('K1'), tB = s.w('builds these'), t14 = s.r('2.14'), t15 = s.r('2.15'), tWe = s.w('weave'), tFa = s.w('falling');
      ctx.save(); zoomAt(ctx, B.breathe(t, s, .03), 960, 560); K.ground(ctx, t, { glow: [800, 480, 900, .4], stars: 40 }); ctx.restore();
      // the name card; the clip K1 opens out of it (openFn), after the clip this shot goes on from 2.14 (cont)
      const nx = NX0, ny = NY0, ns = 92;
      if (t < q.start) { ctx.fillStyle = rgba(GOLD.lit, K.rise(span(t, s.a - .2, s.a + .5))); ctx.fillRect(nx - 26, ny - ns * .9, 5, ns * 1.7);
        big(ctx, 'Alex Imas', nx, ny, ns, span(t, s.a - .2, s.a + .6));
        caps(ctx, 'DIRECTOR OF AGI ECONOMICS, GOOGLE DEEPMIND', nx + 2, ny + ns * .62, span(t, s.a + .1, s.a + .8), { size: 24 });
        caps(ctx, 'HIS EMPLOYER BUILDS THESE MACHINES', nx + 2, ny + ns * .62 + 60, span(t, tB - .1, tB + .4), { size: 24, col: CYAN.body, spacing: .22 }); }
      // 2.14 INFRASTRUCTURE lifts out; its two ends drop as the anchor posts
      const wU = span(t, t14 - .15, t14 + .35), drop = sineIO(span(t, t14 + .5, t15 + .1)), wA = 1 - span(t, t14 + .5, t14 + 1.0);
      if (wA > 0) big(ctx, [['Infrastructure.', .95]], 960, 300, 110, wU * wA, { align: 'center' });
      const ends = [620, 1300];
      if (wU > 0 && drop < 1) ends.forEach((ex, i) => { const x = lerp(ex, P0[i], drop), y0 = lerp(260, NETY - 64, drop), h = lerp(70, 160, drop);
        ctx.fillStyle = rgba(GOLD.lit, clamp(wU * 2)); ctx.fillRect(x - 5, y0, 10, h); });
      // 2.15 the ledge with people; the net is woven strand by strand below them
      const lu = span(t, t15 - .4, t15 + .4);
      if (lu > 0) { ctx.save(); ctx.globalAlpha *= lu; ctx.translate(0, (1 - expoOut(lu)) * 40);
        ctx.fillStyle = K.lin(ctx, 0, 470, 0, 540, [[0, mixHex(NIGHT.d, GOLD.shade, .3)], [1, NIGHT.b]]); ctx.beginPath(); ctx.moveTo(300, 470); ctx.lineTo(1620, 470); ctx.lineTo(1580, 520); ctx.lineTo(340, 520); ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(GOLD.lit, .35); ctx.fillRect(300, 470, 1320, 2);
        K.others(ctx, t, 960, 472, 7, 150, { seed: 21, gap: 150 }); ctx.restore(); }
      if (drop >= 1) K.net(ctx, P0[0], P0[1], NETY, t, { span: span(t, tWe - .3, tFa + .4), sag: 60, h: 160 });
      caps(ctx, 'BEFORE ANYONE FALLS', 960, 830, span(t, tFa - .1, tFa + .4), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
    } };

  // K1: the clip, full frame; it pulls back to where INFRASTRUCTURE rises (2.14); S1 goes on from 2.14 with its own carrier (pan)
  const S1k = clipShot(Tm, R, 'K1', '2.14', { into: [680, 150, 560] });
  const S1b = cont(S1, '2.14', R, Tm, { out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) } });

  // ================================================================ S2 price tag 2, the heaviest
  const S2 = { id: '2.16', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tHe = s.w('heaviest'), tIn = s.w('an income'), tRe = s.w('retrain'), z = 1.0 + .05 * sineIO(span(t, s.a - .3, s.b + .3));
      ctx.save(); zoomAt(ctx, z, 600, 500);
      K.ground(ctx, t, { glow: [700, 460, 900, .4], stars: 40 }); floor(ctx, 816, GOLD.lit);
      const r = K.lever(ctx, 600, 820, 520, t, { throw: 1, lit: 1, n: 2 });
      K.priceTag(ctx, r.grip[0] + 6, r.grip[1] + 6, 560, t, { u: span(t, s.a - .3, s.a + .6), n: 2, title: 'An income', lines: ['WHILE PEOPLE RETRAIN'] });   // the biggest tag of the film so far (tag 1 was 410)
      ctx.restore();
      big(ctx, [['The ', 0], ['heaviest', .95]], 1130, 420, 96, span(t, tHe - .2, tHe + .4));
      big(ctx, 'price tag on the road', 1130, 520, 64, span(t, tHe + .4, tHe + 1.0));
      caps(ctx, 'AN INCOME WHILE PEOPLE RETRAIN', 1134, 600, span(t, tIn, tIn + .5), { size: 22, col: GOLD.lit, spacing: .22 });
    } };

  // ================================================================ S3 the tax base comes late; budgets and contributions pay; yours
  const NET3 = [620, 1300, 700];
  const S3 = { id: '2.17', out: { k: 'fn', lead: .35, dur: .9, fn: B.tiltFn(1) },
    draw(ctx, t, s) {
      const tTa = s.w('Taxes on'), tTh = s.w('thirties'), t18 = s.r('2.18'), tBu = s.w('budgets'), tCo = s.w('contributions'), t19 = s.r('2.19');
      ctx.save(); zoomAt(ctx, B.breathe(t, s, .03), 960, 540);
      K.ground(ctx, t, { glow: [960, 500, 1000, .35], stars: 30 });
      K.timeStrip(ctx, t, { x0: 300, x1: 1620, y: 300, y0: 2026, y1: 2036, every: 1, u: span(t, s.a - .3, s.a + .9), now: 2027,
        hi: { a: 2030, b: 2035, u: span(t, tTh - .5, tTh + .4), label: 'NEW TAX BASE: 2030–2035 AT THE EARLIEST · ESTIMATE' } });
      caps(ctx, 'TAXES ON WHAT MACHINES EARN', 300, 220, span(t, tTa - .1, tTa + .4), { size: 20, col: CYAN.body, spacing: .22 });
      const nu = span(t, t18 - .5, t18 + .3);
      K.net(ctx, NET3[0], NET3[1], NET3[2], t, { span: nu, sag: 55, h: 150, a: clamp(nu * 2), catch: .3 * span(t, tBu, tBu + 1) });
      B.coinFlow(ctx, t, [300, 520], [520, 470], [820, 700], span(t, tBu - .2, tBu + .8), { n: 6 });
      B.coinFlow(ctx, t, [1640, 520], [1420, 470], [1100, 700], span(t, tCo - .2, tCo + .8), { n: 6 });
      caps(ctx, 'BUDGETS', 300, 490, span(t, tBu - .1, tBu + .3), { size: 22, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'CONTRIBUTIONS', 1640, 490, span(t, tCo - .1, tCo + .3), { size: 22, col: P.cream, align: 'center', spacing: .24 });
      // 2.19 one coin from your small yellow figure
      const yu = span(t, t19 - .6, t19 - .1); if (yu > 0) { K.you(ctx, 1480, 840, 130, { a: yu, dir: -1 });
        const f = span(t, t19 - .05, t19 + .8); if (f > 0 && f < 1) { const q = 1 - f, x = q * q * 1450 + 2 * q * f * 1250 + f * f * 1000, y = q * q * 760 + 2 * q * f * 560 + f * f * 690; B.coin(ctx, x, y, 14, 1); }
        caps(ctx, 'YOURS', 1480, 670, span(t, t19 - .1, t19 + .3), { size: 26, col: GOLD.lit, align: 'center', spacing: .3 }); }
      ctx.restore();
    } };

  // ================================================================ S4 why build it first? the counter-voice
  const S4 = { id: '2.20', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t21 = s.r('2.21'), tLa = s.w('labs'), tSl = s.w('slower'), m = sineIO(span(t, t21 - .3, t21 + .6));
      K.ground(ctx, t, { glow: [960, 480, 900, .35], stars: 30 });
      ctx.save(); ctx.translate(960, lerp(470, 190, m)); ctx.scale(lerp(1, .62, m), lerp(1, .62, m));
      K.question(ctx, 'So why build it before the damage shows?', 0, 0, 84, span(t, s.a - .2, s.a + 1.0), { warm: 'before', w: 1500 }); ctx.restore();
      const su = span(t, t21 - .1, t21 + .5);
      if (su > 0) { ctx.save(); ctx.globalAlpha *= su;
        K.schematic(ctx, t, { x: 380, y: 330, w: 980, h: 400, lines: [{ f: (p) => Math.pow(p, .35), label: 'THE LABS PROMISE', col: CYAN.body, u: span(t, tLa - .6, tLa + .6) }, { f: (p) => .55 * Math.pow(p, 1.6), label: 'SOME ECONOMISTS', col: GOLD.lit, dash: true, u: span(t, tSl - .5, tSl + .9) }] });
        caps(ctx, 'COUNTER-VOICE', 384, 316, 1, { size: 18, col: GOLD.lit, spacing: .3 }); ctx.restore(); }
      K.source(ctx, 'E.G. ACEMOGLU, "THE SIMPLE MACROECONOMICS OF AI", NBER WP 32487 (2024) · CURVES ARE SCHEMATIC', span(t, tSl, tSl + .5));
    } };

  // ================================================================ S5 quiet triggers, the folded net, the wave, insurance
  const S5 = { id: '2.22', out: { k: 'fn', lead: .35, dur: 1.0, fn: B.tiltFn(1) },
    draw(ctx, t, s) {
      const tQ = s.w('stay quiet'), tAl = s.w('almost nothing'), tWv = s.w('wave comes'), tTh = s.w("it's there"), t24 = s.r('2.24');
      ctx.save(); zoomAt(ctx, B.breathe(t, s, .03), 960, 540);
      K.ground(ctx, t, { glow: [960, 480, 1000, .35], stars: 30 });
      ['FIRST JOBS', 'WAGES IN EXPOSED FIELDS', 'LABOR SHARE OF INCOME'].forEach((lab, i) => K.gauge(ctx, 660 + i * 300, 290, 88, t, { label: lab, v: .34 + .03 * i, line: .7, u: span(t, s.a - .4 + i * .1, s.a + .3 + i * .1) }));
      caps(ctx, 'QUIET', 960, 400, span(t, tQ - .1, tQ + .3) * (1 - span(t, tWv - .3, tWv)), { size: 20, col: INK.sub, align: 'center', spacing: .3 });
      const wv = span(t, tWv - .3, tTh + .2), unf = span(t, tWv, tTh + .1);
      K.band(ctx, 300, 1620, 820, t, { u: span(t, tWv - .6, tWv), col: STEEL.base, wave: sineIO(wv) * (1 - .4 * span(t, tTh + .3, t24 + .5)), waveH: 260, a: .9 });
      K.net(ctx, 560, 1360, 690, t, { span: 1, fold: 1 - sineIO(unf), sag: 70, h: 160, catch: .8 * Math.sin(Math.PI * span(t, tTh - .1, tTh + 1.4)), cx: 960 });
      K.priceTag(ctx, 1360, 630, 230, t, { u: span(t, tAl - .4, tAl + .3), n: 2, lines: ['ALMOST NOTHING'], a: 1 - span(t, tWv - .45, tWv - .1) });
      K.stamp(ctx, 'INSURANCE, NOT A FORECAST', 960, 470, span(t, t24 - .05, t24 + .45), { col: GOLD.core, size: 46, rot: -.05 });
      ctx.restore();
    } };

  // ================================================================ S6 who builds it? → INDIA: the riders switch off
  const DEM = ['₹10 PER KM', 'END OF 10-MINUTE DELIVERY', 'PAY FOR CANCELLED ORDERS', 'SOCIAL SECURITY'];
  const S6 = { id: '2.25', out: { k: 'fn', lead: .45, dur: 1.15, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const t26 = s.r('2.26'), tPa = s.w('parliament'), t27 = s.r('2.27'), tSw = s.w('switch off'), tUn = s.w('unions count'), t29 = s.r('2.29'), tSS = s.w('social security');
      const city = span(t, t26 - .1, t27 + .4), camY = lerp(-260, 0, sineIO(span(t, t26, t27 + 1.2)));
      K.ground(ctx, t, { glow: [960, 500, 900, .35], stars: 40 });
      if (city > 0) { ctx.save(); ctx.globalAlpha *= city; K.riderStreet(ctx, t, { cam: { x: K.drift(t, 8, 2) + 30 * span(t, t27, s.b), y: camY, z: 1 + .04 * span(t, t27, s.b) }, off: span(t, tSw - .2, tUn + 1.0) }); ctx.restore(); }
      // the question and the parliament icon (fades as the city glows)
      const qa = 1 - span(t, t27 - .4, t27);
      if (qa > 0) { ctx.save(); ctx.globalAlpha *= qa; K.question(ctx, 'And who builds such a net?', 960, 280, 84, span(t, s.a - .2, s.a + .9), { warm: 'builds', w: 1500 });
        ctx.globalAlpha *= span(t, s.a + .3, s.a + .9) * (1 - .9 * span(t, tPa - .2, tPa + .7)); B.stateBuilding(ctx, 960, 760, 220, 0); ctx.restore();
        caps(ctx, 'NOT ALWAYS A PARLIAMENT', 960, 820, span(t, tPa - .2, tPa + .3) * qa, { size: 22, col: P.cream, align: 'center', spacing: .24 }); }
      // 2.28 the card; 2.29 the four demands
      const cu = span(t, tUn - .3, tUn + .4), co = span(t, t29 - .3, t29 + .2);
      K.plate(ctx, 1080, 160, 680, 250, t, cu * (1 - co), { head: "DELIVERY RIDERS' STRIKE · 31 DEC 2025", title: 'Unions: over 200,000 took part', titleSize: 44, lines: ['PLATFORMS: RECORD ORDERS'] });
      const du = span(t, t29 - .2, t29 + .5);
      if (du > 0) { K.plate(ctx, 1100, 150, 640, 330, t, du, { head: 'AMONG THEIR DEMANDS' });
        DEM.forEach((d, i) => { const y = 150 + 140 + i * 46 + (1 - expoOut(du)) * 60, hi = i === 3 ? span(t, tSS - .2, tSS + .3) : 0;
          if (hi > 0) { ctx.fillStyle = rgba(GOLD.base, .45 * hi); ctx.fillRect(1136, y - 26, (K.capsW(d, 22, .1) + 20) * sineIO(hi), 36); }
          K.T(ctx, d, 1146, y, { size: 22, weight: 600, col: PAPER.ink, spacing: .1, a: clamp(du * 3 - i * .3) }); }); }
      K.source(ctx, 'STRIKE NUMBERS: UNION ESTIMATES (THE QUINT, 31 DEC 2025) · DEMANDS: PRESS REPORTS', cu);
    } };

  // ================================================================ S7 Karnataka's board, the levy · the national board
  const seats0 = [{ kind: 'rider', x: 460 }, { kind: 'shirt', x: 640 }, { kind: 'rider', x: 820 }, { kind: 'shirt', x: 1000 }, { kind: 'rider', x: 1180 }, { kind: 'shirt', x: 1360 }];
  const seats1 = [{ kind: 'rider', x: 100 }, { kind: 'rider', x: 280 }, ...seats0, { kind: 'platform', x: 1540 }, { kind: 'platform', x: 1720 }, { kind: 'platform', x: 1880 }];
  const S7 = { id: '2.30', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tKa = s.w('Karnataka'), tSe = s.w('seats on'), tLe = s.w('small levy'), tPay = s.w('every payout'), t31 = s.r('2.31'), tNa = s.w('national board'), tUn = s.w('unions next');
      const wide = sineIO(span(t, t31 - .2, t31 + 1.0)), z = lerp(1.25, .84, wide) + .02 * sineIO(span(t, s.a, s.b));
      ctx.save(); zoomAt(ctx, z, 960, 760);
      K.ground(ctx, t, { glow: [960, 520, 1000, .35], stars: 20 });
      B.boardTable(ctx, t, lerp(320, 0, wide), lerp(1500, 1980, wide), 640, wide > .3 ? seats1 : seats0, { u: span(t, s.a - .4, tSe + .5) });
      ctx.restore();
      caps(ctx, 'RIDER SEATS', 760, 785, span(t, tSe - .2, tSe + .3) * (1 - wide), { size: 20, col: CYAN.body, align: 'center', spacing: .26 });
      caps(ctx, 'UNION SEATS', 520, 785, span(t, tUn - .2, tUn + .3) * wide, { size: 20, col: CYAN.body, align: 'center', spacing: .26 });
      caps(ctx, 'PLATFORM SEATS', 1560, 785, span(t, tUn, tUn + .5) * wide, { size: 20, col: STEEL.lit, align: 'center', spacing: .26 });
      // the law sheet and the payout with its small levy (Karnataka), then the national board plate
      const out1 = span(t, t31 - .5, t31);
      K.plate(ctx, 120, 130, 560, 240, t, span(t, tKa - .3, tKa + .5) * (1 - out1), { head: 'KARNATAKA · STATE LAW 2025', title: 'Welfare board', lines: ['WITH RIDER SEATS SINCE 27 JAN 2026'] });
      const pu = span(t, tLe - .5, tLe + .2) * (1 - out1);
      if (pu > 0) { ctx.save(); ctx.globalAlpha *= clamp(pu * 2); const x = 1150, y = 140, w = 620;
        ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(x + 10, y + 14, w, 250, 16); ctx.fill(); ctx.fillStyle = K.lin(ctx, 0, y, 0, y + 250, [[0, mixHex(NIGHT.c, CYAN.deep, .2)], [1, NIGHT.a]]); ctx.beginPath(); ctx.roundRect(x, y, w, 250, 16); ctx.fill(); ctx.strokeStyle = rgba(CYAN.body, .5); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, 'PAYOUT', x + 30, y + 50, 1, { size: 18, col: CYAN.body, spacing: .26 });
        const sp = sineIO(span(t, tPay - .2, tPay + .5)); ctx.fillStyle = GOLD.lit; ctx.fillRect(x + 30, y + 74, (w - 120) * .99, 22); ctx.fillStyle = GOLD.core; ctx.fillRect(x + 30 + (w - 120) * .99 + 30 * sp, y + 74 - 20 * sp, 8, 22);
        caps(ctx, 'LEVY: 1 % PER PAYOUT', x + 30, y + 150, span(t, tPay - .1, tPay + .4), { size: 22, col: GOLD.lit, spacing: .16 });
        caps(ctx, 'MAX ₹0.50 PER TWO-WHEELER DELIVERY', x + 30, y + 190, span(t, tPay + .1, tPay + .6), { size: 19, col: P.cream, spacing: .14 });
        ctx.restore(); }
      K.plate(ctx, 460, 120, 1000, 240, t, span(t, tNa - .4, tNa + .4), { head: 'INDIA · NOTIFIED 30 OCT 2026', title: 'National Social Security Board', titleSize: 46, lines: ['FOR GIG AND PLATFORM WORKERS'] });
      K.source(ctx, 'SOURCES: KARNATAKA ACT 72 OF 2025 · FEE ORDER 16 FEB 2026 (SCC ONLINE) · NEWS ON AIR, 30 OCT 2026', span(t, tLe, tLe + .5));
    } };

  // ================================================================ S8 the court; still open
  const S8 = { id: '2.32', out: { k: 'fn', lead: .3, dur: .8, fn: K.panFn({ dir: -1 }) },
    draw(ctx, t, s) {
      const tFi = s.w('fighting'), tCo = s.w('in court'), t33 = s.r('2.33'), tMo = s.w('money reaches'), tSt = s.w('still open');
      ctx.save(); zoomAt(ctx, B.breathe(t, s, .04), 960, 600);
      K.ground(ctx, t, { glow: [960, 460, 900, .35], col: K.P.blue0, stars: 30 }); floor(ctx, 800);
      ctx.save(); ctx.globalAlpha *= span(t, s.a - .5, s.a + .4); B.court(ctx, 960, 800, 300, 0); ctx.restore();
      K.plate(ctx, 150, 330, 430, 220, t, span(t, s.a - .3, s.a + .5), { head: 'KARNATAKA · STATE LAW 2025', title: 'The levy law', rot: -.05 });
      // the levy line: coins from the payout toward the rider; they stop at the court
      B.coinFlow(ctx, t, [420, 600], [960, 360], [1600, 700], span(t, tMo - .6, tMo + .4), { n: 9, stop: .55, r: 11 });
      K.rider(ctx, 1640, 800, 130, t, { dir: -1, phone: 1, a: span(t, t33 - .6, t33) });
      caps(ctx, 'PLATFORMS CHALLENGE IT IN COURT', 960, 220, span(t, tFi - .1, tCo + .2), { size: 28, col: P.cream, align: 'center', spacing: .24 });
      caps(ctx, 'STILL OPEN', 1640, 600, span(t, tSt - .2, tSt + .3), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      ctx.restore();
      K.source(ctx, 'KARNATAKA HIGH COURT, JUL 2026: NO STAY · FEES DEPOSITED WITH THE COURT · NO RULING YET (LIVELAW)', span(t, tCo, tCo + .5));
    } };

  // ================================================================ S9 they organized: phones back on, the band of gold light
  const S9 = { id: '2.34', out: { k: 'fn', lead: .5, dur: 1.0, fn: B.bandCloseFn(640) },
    draw(ctx, t, s) {
      const tOr = s.w('organized'), tNe = s.w('needed them'), bandU = span(t, tOr - .3, s.r('2.35') - .4);
      K.riderStreet(ctx, t, { cam: { x: K.drift(t, 8, 4) - 20 * span(t, s.a, s.b), y: K.drift(t, 3, 2), z: 1.02 + .04 * sineIO(span(t, s.a - .3, s.r('2.35') + .5)), fy: 640 }, off: 1 - span(t, s.a - .4, tOr + .3), band: bandU * .6 });
      B.goldBand(ctx, t, 640, bandU);
      caps(ctx, 'THEY ORGANIZED', 960, 260, span(t, tOr - .1, tOr + .4), { size: 34, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'WHILE THE PLATFORMS STILL NEEDED THEM', 960, 310, span(t, tNe - .5, tNe), { size: 20, col: P.cream, align: 'center', spacing: .22 });
    } };

  return [S1, S1k, S1b, S2, S3, S4, S5, S6, S7, S8, S9];
}
