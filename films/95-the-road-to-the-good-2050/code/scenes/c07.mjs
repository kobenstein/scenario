// Film 95 · c07 (B2) · rows 5.01–5.20 · 2031 the first stake pays out, is money the test?, Suleyman + K5, measuring cheap / acting human ·
// SWITCH 6 nature (2032) · SWITCH 7 a floor worldwide (2035) · SWITCH 8 the protein transition (lever 8 stuck) → c08 (2036, cold road)
// S1 '5.01' the road map, counter 2031, SCENARIO · 2031     carrier: PORTAL into 2031 →
// S2 '5.02' a first coin rolls from the data center into a mailbox · 5.03 the balance (coins vs a heart and a leaf), IS MONEY THE TEST?
//                                                          carrier: IRIS out of the balance's pivot →
// S3 '5.04' name card MUSTAFA SULEYMAN · CEO, MICROSOFT AI, PLENTY TO SELL → the clip opens out of it → K5 THE INTERVIEW CLIP full frame
//    (clips95.mjs) → pull back: S3 goes on from 5.05 (cont): CAN WE MEASURE THAT? stays lit
//                                                          carrier: PORTAL into "measure" →
// S4 '5.06' the forest from above, a cyan grid lies over it (measuring); boots at the forest edge (acting)   carrier: IRIS out of a crown →
// S5 '5.07' SWITCH 6 (counter 2032) · 5.08 THE HARDEST DEADLINE · 5.09 a gas plant grows beside the data center, the strip runs into the
//           2060s · 5.10 NO NEW DATA CENTER WITHOUT NEW CLEAN POWER, a solar field docks on       carrier: PORTAL into the solar field →
// S6 '5.11' SWITCH 7 (counter runs to 2035) · 5.12 the dot map: village lights come on far from the machine lights · 5.13 everywhere ·
//           5.14 data centers glow in the north, small figures far from them: WHO ELSE COUNTS    carrier: PORTAL into the lights of the south →
// S7 '5.15' bars 1990 2.3 BILLION · 2026 811 MILLION (World Bank) · 5.16 AID FROM RICH COUNTRIES shrinks −23 % (OECD, preliminary)
//                                                          carrier: PORTAL into the end of the aid bar →
// S8 '5.17' villagers put a solar panel on a roof · 5.18 the camera pans on to a road at night: a rider's phone light   carrier: IRIS out of the phone →
// S9 '5.19' SWITCH 8 + a plate, bars 83 % OF FARMLAND · 18 % OF CALORIES · 5.20 the road map returns, lever 8 is stuck, three small steps
//           hand-over: PORTAL into the road map's 2036 tick (c08 opens on the cold road, its horizon where the tick was)
import * as K from '../lib/f95_kit.mjs';
import * as B from '../lib/f95_b2.mjs';
import { clipShot, openFn, cont } from './clips95.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, big, caps, GOLD, CYAN, INK, NIGHT, STEEL, AMBER, PAPER } = K;
const { sayLine, zoomAt, zr, slotFn, mapBoard, mapWin, MAPY } = B;

export default async function c07(Tm, R) {
  // ================================================================ S1 2031
  const zf1 = (t, s) => 1 + .18 * sineIO(span(t, s.a - .3, s.b + .3));
  const S1 = { id: '5.01', out: { k: 'portal', lead: .6, dur: 1.5, ease: sineIO, win: (t, s) => mapWin(2031, zf1(t, s), K.mapX(2031), MAPY) },
    draw(ctx, t, s) { mapBoard(ctx, t, s, { z: zf1(t, s), fx: K.mapX(2031), card: 'SCENARIO · 2031', cardU: span(t, s.a + .1, s.a + .6) }); } };

  // ================================================================ S2 the first payout · the balance
  const GY = 760, MB = 1020, BAL = [1500, 700, 380];
  const S2 = { id: '5.02', out: { k: 'iris', lead: .5, dur: 1.4, c: () => [BAL[0], BAL[1] - BAL[2] * .82, 12] },
    draw(ctx, t, s) {
      const tP = s.w('pays out'), t03 = s.r('5.03'), tT = s.w('the test');
      K.ground(ctx, t, { glow: [900, 600, 1000, .3], stars: 40 });
      ctx.save(); ctx.translate(K.drift(t, 4, 2) - 40 * sineIO(span(t, s.a, s.b)), 0);
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, GY, W + 400, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, GY, W + 400, 2);
      B.dataCenter(ctx, 180, GY, 440, 320, t, { win: 1, dark: .3 });
      const cu = span(t, s.a + .3, tP + .3), arrived = cu >= 1;
      if (!arrived) { const x = lerp(640, MB, sineIO(cu)), y = GY - 18 - 30 * Math.abs(Math.sin(cu * Math.PI * 3)) * (1 - cu); B.coin(ctx, x, y, 14, clamp(cu * 5)); }
      B.mailbox(ctx, MB, GY, 170, t, { lit: span(t, tP - .1, tP + .5) });
      caps(ctx, 'THE FIRST PAYOUT', MB, GY - 230, span(t, tP - .2, tP + .3), { size: 22, col: GOLD.lit, align: 'center', spacing: .26 });
      ctx.restore();
      B.balance(ctx, BAL[0], BAL[1], BAL[2], t, { u: span(t, t03 - .3, t03 + .6), tilt: lerp(-.6, 0, sineIO(span(t, tT, tT + 1.4))) });
      K.question(ctx, 'But is money the test?', 960, 220, 76, span(t, t03 - .1, t03 + .9), { warm: 'test' });
    } };

  // ================================================================ S3 Suleyman → clip K5 · CAN WE MEASURE THAT?
  const S3 = { id: '5.04', out: { k: 'fn', lead: .55, dur: .8, fn: openFn([150, 262, 760]) },
    draw(ctx, t, s) {
      const q = s.T.clip('K5'), tPl = s.w('plenty to'), qu = t >= q.start ? 1 : 0, nOut = t >= q.start ? 1 : 0, m = span(t, q.end + .55, q.end + 1.1);
      K.ground(ctx, t, { glow: [1300, 460, 900, .3 * (1 - qu * .5)], stars: 40 });
      K.machine(ctx, 1380, 450, 110, t, { a: span(t, s.a, s.a + .8) * (1 - nOut), think: .4 });
      const nu = span(t, s.a + .1, s.a + .9) * (1 - nOut);
      K.nameCard(ctx, 'Mustafa Suleyman', 'CEO, MICROSOFT AI', 200, 470, nu, { size: 72, sub: 24 });
      caps(ctx, 'PLENTY TO SELL', 202, 600, span(t, tPl - .1, tPl + .3) * (1 - nOut), { size: 24, col: GOLD.lit, spacing: .3 }) ;
      caps(ctx, 'THE TEST', 960, 300, m * (1 - span(t, s.b - .5, s.b)), { size: 24, col: INK.sub, align: 'center', spacing: .3 });
      big(ctx, [['Can we ', 0], ['measure', .9], [' that?', 0]], 960, 520, 104, m, { align: 'center' });
      caps(ctx, 'HOLD HIM TO IT', 960, 640, span(t, s.w('Hold him') - .1, s.w('Hold him') + .3), { size: 24, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // K5: the clip, full frame; it pulls back into "Can we measure that?"; S3 goes on from 5.05 (cont) and portals into "measure" as before
  const S3k = clipShot(Tm, R, 'K5', '5.05', { into: [720, 385, 480] });
  const S3b = cont(S3, '5.05', R, Tm, { out: { k: 'portal', lead: .6, dur: 1.5, win: [760, 420, 480, 270] } });

  // ================================================================ S4 measuring gets cheap, acting stays human
  const S4 = { id: '5.06', out: { k: 'iris', lead: .5, dur: 1.4, c: [960, 300, 40] },
    draw(ctx, t, s) {
      const tM = s.w('Measuring'), tA = s.w('acting'), g = span(t, tM - .2, tM + .9), cam = sineIO(span(t, s.a, s.b));
      ctx.fillStyle = mixHex(NIGHT.a, '#163a3c', .35); ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(K.drift(t, 4, 2), -40 * cam);
      B.forest(ctx, t, { y: 60, y1: 640, n: 300 });
      // the cyan grid lies over the forest (measuring)
      if (g > 0) { ctx.save(); ctx.strokeStyle = rgba(CYAN.body, .55); ctx.lineWidth = 1.5; for (let x = 0; x <= W; x += 80) { const k = clamp(g * 2.2 - x / W); ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, 40 + 640 * k); ctx.stroke(); }
        for (let y = 40; y <= 680; y += 80) { const k = clamp(g * 2.2 - .6 - y / 1400); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W * k, y); ctx.stroke(); }
        const r = K.prng(5); for (let i = 0; i < 9; i++) { const x = 80 * (1 + Math.floor(r() * 23)), y = 40 + 80 * (1 + Math.floor(r() * 7)); ctx.fillStyle = rgba(CYAN.body, .18 * span(g, .5 + i * .04, .7 + i * .04)); ctx.fillRect(x, y, 80, 80); } ctx.restore(); }
      // the forest edge, the ground, a person walking in (acting stays human)
      ctx.fillStyle = K.lin(ctx, 0, 660, 0, 900, [[0, mixHex(NIGHT.c, '#2c4a3a', .25)], [1, P.night0]]); ctx.fillRect(-100, 680, W + 200, 400); ctx.fillStyle = rgba(GOLD.lit, .25); ctx.fillRect(-100, 680, W + 200, 2);
      const au = span(t, tA - .5, tA + .9);
      if (au > 0) B.pers(ctx, lerp(1500, 1180, sineIO(au)), 800, 200, { pose: au < 1 ? 'walk' : 'stand', walk: t * 5, dir: -1, light: 1, back: .6, rim: GOLD.lit, look: -.1, a: clamp(au * 3) });
      ctx.restore();
      caps(ctx, 'MEASURING GETS CHEAP', 120, 150, span(t, tM - .1, tM + .3), { size: 28, col: CYAN.body, spacing: .28 });
      caps(ctx, 'ACTING STAYS HUMAN', 120, 790, span(t, tA - .1, tA + .3), { size: 28, col: GOLD.lit, spacing: .28 });
    } };

  // ================================================================ S5 SWITCH 6: nature · the gas plant into the 2060s · clean power first
  const DCX = 1080, SF = [1520, 1840];
  const S5 = { id: '5.07', out: { k: 'portal', lead: .6, dur: 1.5, win: [SF[0] - 60, GY - 170, 360, 203] },
    draw(ctx, t, s) {
      const t08 = s.r('5.08'), t09 = s.r('5.09'), tG = s.w('gas plant'), tS = s.w('twenty sixties'), t10 = s.r('5.10'), tN = s.w('no new'), tC = s.w('clean power');
      K.ground(ctx, t, { glow: [1200, 600, 1000, .3], stars: 40 });
      const sc = span(t, t09 - .5, t09 + .4);
      if (sc > 0) { ctx.save(); ctx.globalAlpha *= clamp(sc * 2); ctx.translate(K.drift(t, 4, 2), (1 - sineIO(sc)) * 60);
        ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, NIGHT.c], [1, P.night0]]); ctx.fillRect(-200, GY, W + 400, 400); ctx.fillStyle = rgba(STEEL.lit, .3); ctx.fillRect(-200, GY, W + 400, 2);
        B.dataCenter(ctx, DCX, GY, 420, 300, t, { win: 1, dark: .3 });
        ctx.save(); ctx.beginPath(); ctx.rect(-300, 300, W + 600, H); ctx.clip(); B.gasPlant(ctx, 720, GY, 260, t, { u: span(t, tG - .2, tG + .9), a: 1 - .75 * span(t, tC - .4, tC + .6) }); ctx.restore();
        B.solarField(ctx, SF[0], GY, SF[1] - SF[0], t, { u: span(t, tC - .5, tC + .7), n: 5 });
        ctx.restore(); }
      // the strip: approved today → still running in the 2060s
      const su = span(t, tG - .2, tG + .9) * (1 - span(t, t10 - .4, t10 + .1));
      K.timeStrip(ctx, t, { x0: 200, x1: 1720, y: 260, y0: 2026, y1: 2070, every: 10, u: su, hi: { a: 2026, b: 2066, u: span(t, s.w('still be') - .3, tS + .5), label: 'APPROVED TODAY · STILL BURNING IN THE 2060s' }, now: 2026, a: clamp(su * 2) });
      caps(ctx, 'GAS PLANTS OFTEN RUN 40+ YEARS', 200, 345, span(t, tS - .1, tS + .4) * su, { size: 20, col: P.cream, spacing: .2 });
      K.source(ctx, 'U.S. ENERGY INFORMATION ADMINISTRATION (EIA)', su);
      // the rule card
      B.card(ctx, 'NO NEW DATA CENTER WITHOUT NEW CLEAN POWER', 960, 230, span(t, tN - .3, tN + .4), { size: 28 });
      // SWITCH 6 + THE HARDEST DEADLINE
      const cardOut = span(t, t09 - .6, t09 - .1);
      K.switchCard(ctx, t, { n: 6, x: 550, y: 170, w: 820, u: span(t, s.a + .1, s.a + 1.1), out: cardOut });
      caps(ctx, 'THE HARDEST DEADLINE: NATURE', 960, 640, span(t, t08 - .05, t08 + .4) * (1 - cardOut), { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
    } };

  // ================================================================ S6 SWITCH 7: a floor worldwide · the dot map
  const WO = { x: 240, y: 205, cell: 15 };
  const DCS = [[-100, 40], [-78, 39], [8, 50], [-122, 45], [116, 39], [139, 36], [127, 37]];   // machine lights in the north (approximate places, unlabelled)
  const farOf = (lon, lat) => Math.min(...DCS.map(([a, b]) => Math.hypot((lon - a) * Math.cos(lat * .0174), lat - b)));
  const PEOPLE = [[20, 8], [35, -2], [28, -18], [10, 12], [78, 22], [86, 24], [-60, -12], [-72, 4], [104, 14], [45, 10], [14, -6], [-44, -8]];
  const S6 = { id: '5.11', out: { k: 'iris', lead: .5, dur: 1.4, c: (() => { const p = B.worldPt(24.4, 1.4, WO); return [p[0], p[1], 8]; })() },
    draw(ctx, t, s) {
      const t12 = s.r('5.12'), tE = s.w('ends'), t13 = s.r('5.13'), t14 = s.r('5.14'), tW = s.w('who else'), tF = s.w('far from');
      const mu = span(t, t12 - .6, t12 + .4), spread = span(t, s.w('extreme poverty') - .3, t13 + .9), z = 1 + .04 * sineIO(span(t, s.a, s.b));
      K.ground(ctx, t, { glow: [960, 540, 1100, .2], stars: 30 });
      if (mu > 0) { ctx.save(); ctx.globalAlpha *= clamp(mu * 1.6); zoomAt(ctx, z, 960, 520);
        const dcGlow = span(t, t14 - .2, t14 + .6);
        B.worldDots(ctx, t, { ...WO, col: (c, r, lon, lat) => { const f = farOf(lon, lat), on = clamp(spread * 2.2 - (1 - Math.min(1, f / 80)) * 1.6 - (f > 80 ? 0 : .2)); return on > 0 ? [mixHex(mixHex(NIGHT.d, STEEL.shade, .45), GOLD.lit, on), .55 + .4 * on, 1 + .25 * on * (.8 + .2 * Math.sin(t * 2 + c * 1.7 + r))] : null; } });
        DCS.forEach(([lon, lat], i) => { const [x, y] = B.worldPt(lon, lat, WO), k = .25 + .75 * dcGlow; K.halo(ctx, x, y, 60 + 60 * dcGlow, .75 * k, rgba(CYAN.body, 1), CYAN.core); ctx.fillStyle = rgba(CYAN.core, k); ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); });
        const pu = span(t, tF - .3, tF + .6); if (pu > 0) PEOPLE.forEach(([lon, lat], i) => { const [x, y] = B.worldPt(lon, lat, WO); B.pers(ctx, x, y + 2, 54, { light: 1, back: .6, look: .1, rim: GOLD.lit, a: clamp(pu * 3 - i * .12), long: i % 2 === 0 }); });
        ctx.restore(); }
      caps(ctx, 'EXTREME POVERTY ENDS', 960, 175, span(t, tE - .2, tE + .3) * (1 - span(t, t13 - .2, t13 + .1)), { size: 28, col: GOLD.lit, align: 'center', spacing: .3 });
      caps(ctx, 'EVERYWHERE', 960, 175, span(t, t13 - .05, t13 + .3) * (1 - span(t, t14 - .3, t14)), { size: 30, col: GOLD.lit, align: 'center', spacing: .4 });
      caps(ctx, 'WHO ELSE COUNTS', 960, 175, span(t, tW - .1, tW + .3), { size: 30, col: P.cream, align: 'center', spacing: .3 });
      K.switchCard(ctx, t, { n: 7, x: 490, y: 240, w: 940, u: span(t, s.a + .1, s.a + 1.1), out: span(t, t12 - .5, t12 + .1) });
    } };

  // ================================================================ S7 the bars: 2.3 billion → 811 million · aid −23 %
  const BX = 560, BL = 1000;
  const S7 = { id: '5.15', out: { k: 'fn', lead: .45, dur: 1.1, fn: slotFn(680, GY, { x0A: BX, x1A: BX + BL * .77 }) },
    draw(ctx, t, s) {
      const t16 = s.r('5.16'), tN = s.w('nineteen ninety'), tT = s.w('two thirds'), tC = s.w('cutting aid');
      K.ground(ctx, t, { glow: [960, 480, 1000, .25], stars: 30 });
      caps(ctx, 'PEOPLE BELOW $3 A DAY', BX, 240, span(t, s.a, s.a + .5), { size: 24, col: P.cream, spacing: .26 });
      K.hbars(ctx, t, { x: BX, y: 320, max: 2.3, L: BL, gap: 96, rows: [
        { label: '1990', v: 2.3, text: '2.3 billion', u: span(t, tN - .2, tN + .8) },
        { label: '2026', v: .811, text: '811 million', u: span(t, tT - .6, tT + .4) }] });
      caps(ctx, 'NEARLY TWO THIRDS FEWER', BX + 2, 480, span(t, tT, tT + .5), { size: 18, col: GOLD.lit, spacing: .2 });
      // aid from rich countries: a bar that shrinks and stops (the ghost of 2024 stays dashed)
      const au = span(t, t16 - .3, t16 + .4), sh = span(t, tC - .4, tC + .8), len = BL * lerp(1, .77, sineIO(sh));
      if (au > 0) { ctx.save(); ctx.globalAlpha *= clamp(au * 2);
        caps(ctx, 'AID FROM RICH COUNTRIES', BX, 600, 1, { size: 24, col: P.cream, spacing: .26 });
        ctx.setLineDash([10, 8]); ctx.strokeStyle = rgba(GOLD.lit, .5); ctx.lineWidth = 2; ctx.strokeRect(BX + 2, 669, BL, 22); ctx.setLineDash([]);
        ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(BX + 2, 669, len * expoOut(au), 22, [0, 4, 4, 0]); ctx.fill();
        ctx.fillStyle = rgba(INK.sub, .5); ctx.fillRect(BX - 1, 640, 2, 80);
        caps(ctx, '2024', BX - 24, 688, 1 - span(t, tC - .2, tC + .3), { size: 22, col: P.cream, align: 'right' }); caps(ctx, '2025', BX - 24, 688, span(t, tC - .2, tC + .3), { size: 22, col: P.cream, align: 'right' }); caps(ctx, '2024 LEVEL', BX + BL, 654, span(t, tC - .2, tC + .3), { size: 16, col: INK.sub, align: 'right' });
        K.T(ctx, '−23 %', BX + BL + 30, 696, { size: 40, serif: true, col: P.cream, a: span(t, tC, tC + .6) });
        caps(ctx, '2025, IN REAL TERMS · PRELIMINARY', BX + BL * .77 + 20, 740, span(t, tC + .2, tC + .7), { size: 18, col: GOLD.lit, spacing: .16 });
        ctx.restore(); }
      K.source(ctx, au > .5 ? 'WORLD BANK · OECD, PRELIMINARY DATA FOR 2025' : 'WORLD BANK, POVERTY OVERVIEW 2026', 1);
    } };

  // ================================================================ S8 people there aren't waiting · remember the riders
  const RX = 2650;
  const S8cam = (t) => 1650 * sineIO(span(t, R['5.18'] - .25, R['5.18'] + 1.05)) + 30 * sineIO(span(t, R['5.17'], R['5.19']));
  const SZ = 1.3, phone = (t) => { const x = RX + (t - R['5.18']) * 70 - S8cam(t) + 26 * 1.6, y = GY - 65 * 1.6; return [960 + (x - 960) * SZ, GY + (y - GY) * SZ, 12]; };
  const S8 = { id: '5.17', out: { k: 'iris', lead: .5, dur: 1.4, c: (t) => phone(t) },
    draw(ctx, t, s) {
      const tW = s.w('waiting'), tR = s.w('riders'), cx = S8cam(t), lift = span(t, s.a + .3, tW + .3);
      K.ground(ctx, t, { glow: [lerp(900, 1100, sineIO(span(t, s.a, s.b))), 560, 1000, .3], stars: 50 });
      ctx.save(); zoomAt(ctx, SZ, 960, GY); ctx.translate(-cx, 0);
      ctx.fillStyle = K.lin(ctx, 0, GY, 0, H, [[0, mixHex(NIGHT.c, AMBER.shade, .15)], [1, P.night0]]); ctx.fillRect(-600, GY, 5200, 400); ctx.fillStyle = rgba(STEEL.lit, .25); ctx.fillRect(-600, GY, 5200, 2);
      // the village: low flat-roofed houses; one roof gets a panel
      [[420, 260], [760, 340], [1120, 280], [1420, 240]].forEach(([hx, w], i) => { ctx.fillStyle = mixHex(NIGHT.c, AMBER.shade, .12); ctx.fillRect(hx - w / 2, GY - w * .6, w, w * .6); ctx.fillStyle = rgba(AMBER.lit, .4 + .4 * (i === 1 ? span(t, tW, tW + .6) : 0)); ctx.fillRect(hx - w * .1, GY - w * .38, w * .14, w * .16); });
      const roofY = GY - 340 * .6, px = 760, py = lerp(GY - 150, roofY - 30, sineIO(lift));
      B.pers(ctx, 700, GY + 4, 170, { pose: 'lift', dir: 1, light: 1, back: .6, armR: lift > .9 ? [.3, .2] : undefined });
      B.pers(ctx, 830, GY + 4, 160, { pose: 'lift', dir: -1, light: 1, back: .6, long: true, armR: lift > .9 ? [.3, .2] : undefined });
      B.pers(ctx, 820, roofY + 2, 150, { pose: 'reach', dir: -1, light: 1, back: .6 });
      ctx.save(); ctx.translate(px, py); ctx.rotate(-.12 * (1 - lift)); ctx.fillStyle = K.lin(ctx, -90, -20, 90, 20, [[0, mixHex(STEEL.shade, NIGHT.d, .3)], [1, mixHex(NIGHT.c, STEEL.deep, .5)]]); ctx.fillRect(-90, -16, 180, 26); ctx.fillStyle = rgba(GOLD.lit, .55); ctx.fillRect(-88, -16, 176, 2); ctx.restore();
      caps(ctx, "PEOPLE THERE AREN'T WAITING", 760, 330, span(t, s.a, s.a + .5) * (1 - span(t, s.r('5.18') - .4, s.r('5.18'))), { size: 24, col: GOLD.lit, align: 'center', spacing: .26 });
      // the road at night: a rider, the phone light (from 2.27)
      ctx.fillStyle = mixHex(NIGHT.b, P.night0, .3); ctx.fillRect(1700, GY - 4, 2600, 40); ctx.fillStyle = rgba(P.cream, .3); for (let x = 1700; x < 4300; x += 70) ctx.fillRect(x, GY + 14, 30, 3);
      K.rider(ctx, RX + (t - s.r('5.18')) * 70, GY, 160, t, { dir: 1, phone: 1 });
      ctx.restore();
      caps(ctx, 'REMEMBER THE RIDERS', 960, 330, span(t, tR - .2, tR + .3), { size: 26, col: P.cream, align: 'center', spacing: .3 });
    } };

  // ================================================================ S9 SWITCH 8: the plate, 83 % / 18 % · lever 8 stuck, three small steps → 2036
  const X35 = K.mapX(2035), X36 = K.mapX(2036);
  const mz = (t, s) => 1 + .35 * sineIO(span(t, s.r('5.20') + .2, s.r('6.01') - .3));
  const S9 = { id: '5.19', out: { k: 'portal', lead: .55, dur: 1.4, ease: sineIO, win: (t, s) => zr([X36 - 120, MAPY + 23 - 58, 240, 135], mz(t, s), X35, MAPY - 40) },
    draw(ctx, t, s) {
      const t20 = s.r('5.20'), tF = s.w('farmland'), tC = s.w('calories'), tSt = s.w('stuck'), tA = s.w('fair approval'), tH = s.w('help for'), tN = s.w('no bans'), t36 = s.r('6.01');
      const go = span(t, t20 - .5, t20 + .4), mapU = span(t, t20 - .2, t20 + .9);
      K.ground(ctx, t, { glow: [1300, 520, 1000, .3], stars: 40 });
      // part 1 (5.19): the card, the plate, the two bars; they sink away on 5.20
      if (go < 1) { ctx.save(); ctx.globalAlpha *= 1 - go; ctx.translate(0, 80 * sineIO(go));
        K.switchCard(ctx, t, { n: 8, x: 80, y: 200, w: 780, u: span(t, s.a + .1, s.a + 1.1) });
        const pl = span(t, s.w('animals') - .3, s.w('animals') + .4);
        if (pl > 0) { ctx.save(); ctx.globalAlpha *= pl; const cx = 1380, cy = 280; K.halo(ctx, cx, cy, 180, .2, rgba(P.cream, 1), '#ffffff'); ctx.fillStyle = mixHex(P.cream, STEEL.lit, .3); ctx.beginPath(); ctx.ellipse(cx, cy, 150, 52, 0, 0, 7); ctx.fill(); ctx.fillStyle = mixHex(P.cream, STEEL.shade, .2); ctx.beginPath(); ctx.ellipse(cx, cy, 105, 34, 0, 0, 7); ctx.fill(); ctx.restore(); }
        caps(ctx, 'ANIMAL PRODUCTS', 1000, 450, span(t, tF - .5, tF), { size: 22, col: P.cream, spacing: .26 });
        K.hbars(ctx, t, { x: 1200, y: 530, max: 100, L: 480, gap: 90, rows: [
          { label: 'FARMLAND', v: 83, text: '83 %', u: span(t, tF - .2, tF + .7) },
          { label: 'CALORIES', v: 18, text: '18 %', u: span(t, tC - .3, tC + .6) }] });
        K.source(ctx, 'POORE & NEMECEK, SCIENCE 2018 · SHARE OF WORLD FARMLAND AND OF CALORIES', span(t, tF - .3, tF + .3));
        ctx.restore(); }
      // part 2 (5.20): the road map, lever 8 stuck, three small steps
      if (mapU > 0) { const z = mz(t, s); ctx.save(); ctx.globalAlpha *= clamp(mapU * 1.5); ctx.translate(0, (1 - sineIO(mapU)) * 60);
        mapBoard(ctx, t, s, { z, fx: X35, fy: MAPY - 40, hide8: true, extra: (c, M) => {
          const tryT = span(t, tSt - .3, tSt - .05) * (1 - span(t, tSt - .05, tSt + .25));
          K.lever(c, X35, MAPY + 4, 150, t, { n: 8, stuck: span(t, tSt - .2, tSt + .2) * (1 - span(t, t36 - .6, t36)) + .25, throw: .5 + .08 * tryT, lit: .45 + .3 * span(t, tSt - .2, tSt + .2) });
          // a clamp on the arm (amber edge, no red): the lever cannot move
          const cl = span(t, tSt - .25, tSt + .15); if (cl > 0) { c.save(); c.globalAlpha *= cl; c.strokeStyle = AMBER.lit; c.lineWidth = 5; c.lineCap = 'round'; const cy = MAPY - 52, cx = X35, e = 1 + .25 * (1 - expoOut(cl));
            c.beginPath(); c.moveTo(cx - 20 * e, cy - 8 * e); c.lineTo(cx + 20 * e, cy + 8 * e); c.moveTo(cx - 20 * e, cy + 8 * e); c.lineTo(cx + 20 * e, cy - 8 * e); c.stroke(); c.restore(); }
          caps(c, 'STUCK', X35 + 60, MAPY - 200, span(t, tSt - .1, tSt + .3), { size: 22, col: AMBER.lit, align: 'center', spacing: .3 });
        } });
        // three small steps (screen space, so the push into 2036 never cuts them): small cards stepping up, left of the lever
        [['FAIR APPROVAL FOR NEW PROTEINS', tA], ['HELP FOR FARMERS', tH], ['NO BANS EITHER WAY', tN]].forEach(([lab, tw], i) => B.card(ctx, lab, 110 + i * 70, 360 - i * 84, span(t, tw - .2, tw + .35), { size: 20, align: 'left' }));
        ctx.restore(); }
    } };

  return [S1, S2, S3, S3k, S3b, S4, S5, S6, S7, S8, S9];
}
