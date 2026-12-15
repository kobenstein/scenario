// Film 100 · c02 (B1) · rows 2.01–2.11 · 0:54–1:31
// S1 '2.01' the counter rises onto c01's gold rule: 811,000,000 (TODAY · 2026, WORLD BANK 2026) and flies up into the HUD · 2.02 a spark from
//    its last digit comes to rest on one of ten people standing on the rule: 1 in 10 · carrier: the lit figure's open hand (portal)
// S2 '2.03' three coins on a woven cloth seen from above: $3 a day · 2.04 NOT "CHEAP-COUNTRY" DOLLARS (struck through) · 2.05 your yellow
//    sleeve beside the coins: = WHAT $3 BOUGHT IN THE U.S. IN 2021 · 2.06 the coins pay out five shares (food, water, soap, the bus, school),
//    each need only partly filled · 2.07 IT DOES NOT REACH · carrier: a new coin of light lands on the empty cloth (iris)
// S3 '2.08' a Kenyan lane at dusk: the coin arrives in a woman's phone (MONEY RECEIVED) · 2.09 WOW: the camera pulls back, the money is spent
//    nearby, then again: shop → tailor → farmer → shop, each stop lights · 2.10 the loop keeps running and the village total grows 1 → 2.5
//    ($1 SENT → ≈ $2.50 OF LOCAL ACTIVITY, EGGER ET AL. 2022) · carrier: the camera tilts up, the bar folds into one coin
// S4 '2.11' CASH WORKS ✓ · THE WORLD CAN AFFORD IT ✓ · Why hasn't it been sent? – the coin hangs over an empty space (→ c03: the scan ring)
import * as K from '../lib/f100_kit.mjs';
import * as B1 from '../lib/f100_b1.mjs';
import { C01_RULE } from './c01.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, rise, caps, big, T, measure, halo, person, GOLD, STEEL, INK, HUDC, bump } = K;

export default async function c02(Tm, R) {
  const F = B1.finder(Tm);
  // ================================================================ S1 the counter on the rule → 1 in 10
  const ROW = { x0: 330, x1: 1590, y: C01_RULE.y, n: 10, lit: 6, h: 266 };
  const figX = (i) => lerp(ROW.x0, ROW.x1, i / (ROW.n - 1)), figH = (i) => ROW.h * (.9 + .14 * (((i * 37) % 11) / 10)), figDir = (i) => ((i * 5) % 3 ? 1 : -1);
  const LIT_ARM = [.52, 1.6], REST = [.2, .1];
  const dW = (size, n = 9) => { const cell = measure('0', size, true) * 1.02; return n * cell + Math.floor((n - 1) / 3) * cell * .42; };
  const t02 = R['2.02'], t03 = R['2.03'];
  const tTen = F.G('ten', t02 - .2, t02 + 1), tTenE = F.GE('ten', t02 - .2, t02 + 1.4);
  const armK = (t) => sineIO(span(t, tTenE - .05, tTenE + .45));
  const s1cam = (t) => ({ z: 1 + .035 * sineIO(span(t, t02 - .3, t03 + 1)), fx: 960, fy: ROW.y });
  const litHand = (t) => { const k = armK(t), arm = [lerp(REST[0], LIT_ARM[0], k), lerp(REST[1], LIT_ARM[1], k)], i = ROW.lit; return B1.handPos(figX(i), ROW.y, figH(i), 1, arm); };
  const toScreen = (c, [x, y]) => [c.fx + (x - c.fx) * c.z, c.fy + (y - c.fy) * c.z];
  const S1 = { id: '2.01',
    out: { k: 'fn', lead: .3, dur: 1.15, fn: B1.irisFn((t) => { const [hx, hy] = toScreen(s1cam(t), litHand(t)); return [hx + 2, hy - 9, 16]; }, { k0: 1.7 }) },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 560, 950, .42] });
      const tc = s.w('counter'), tm = s.we('million'), v = K.rollTo(t, tc - .15, 0, 811e6, tm - (tc - .15));
      const fl = sineIO(span(t, t02 - .42, t02 + .32)), cu = sineIO(span(t, s.a + .3, s.a + .95)), c = s1cam(t);
      // the rule (c01 hands it over at full width) widens into the ground line of the ten people
      const ext = sineIO(span(t, t02 - .25, t02 + .6)), hw = lerp(C01_RULE.w / 2, (ROW.x1 - ROW.x0) / 2 + 110, ext);
      ctx.save(); B1.zoomAt(ctx, c.z, c.fx, c.fy);
      ctx.fillStyle = rgba(GOLD.lit, .9); ctx.fillRect(C01_RULE.x - hw, C01_RULE.y, hw * 2, 3);
      // 2.02 the ten people rise out of the rule; one of them catches the light that fell from the counter's last digit
      const sp = span(t, t02 - .15, tTen + .05), land = sineIO(span(t, tTen - .25, tTen + .45));
      for (let i = 0; i < ROW.n; i++) {
        const ri = expoOut(span(t, t02 - .05 + i * .05, t02 + .75 + i * .05)); if (ri <= 0) continue; const x = figX(i), h = figH(i), lit = i === ROW.lit;
        ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, W * 3, ROW.y + H); ctx.clip(); ctx.translate(0, (1 - ri) * h * 1.05);
        if (lit && land > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, ROW.y - h * .5, h * .95, [[0, rgba(GOLD.lit, .34 * land)], [.45, rgba(GOLD.lit, .12 * land)], [1, rgba(GOLD.lit, 0)]]); ctx.fillRect(x - h, ROW.y - h * 1.5, h * 2, h * 2); ctx.restore();
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(x, ROW.y); ctx.scale(1, .16); ctx.fillStyle = K.rad(ctx, 0, 0, h * .7, [[0, rgba(GOLD.lit, .5 * land)], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.arc(0, 0, h * .7, 0, 7); ctx.fill(); ctx.restore(); }
        const k = lit ? armK(t) : 0;
        person(ctx, x, ROW.y, h, { pose: 'stand', dir: lit ? 1 : figDir(i), long: (i * 3) % 4 === 1, look: .08 + .05 * Math.sin(t * .7 + i * 1.3) + (lit ? .1 * k : 0), light: 1,
          rim: lit && land > 0 ? mixHex(P.blue0, GOLD.core, land) : undefined, back: lit ? .85 * land : 0, armR: lit ? [lerp(REST[0], LIT_ARM[0], k), lerp(REST[1], LIT_ARM[1], k)] : undefined });
        if (lit && land > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.rad(ctx, x, ROW.y - h * .55, h * .5, [[0, rgba(GOLD.base, .2 * land)], [1, rgba(GOLD.base, 0)]]); ctx.fillRect(x - h * .5, ROW.y - h * 1.1, h, h); ctx.restore(); }
        if (lit && k > .4) { const [hx, hy] = litHand(t), g = span(k, .4, 1); [[-7, -9], [2, -12], [10, -8]].forEach(([dx, dy], j) => { halo(ctx, hx + dx, hy + dy, 16, .5 * g, rgba(GOLD.lit, 1), GOLD.core); K.coin(ctx, hx + dx, hy + dy - 2 * Math.sin(t * 3 + j), 4.2, t, { label: '', a: g }); }); }
        ctx.restore();
      }
      // the spark: from the counter's last digit down onto the lit person
      if (sp > 0 && sp < 1) { const from = [960 + dW(150) / 2 - 40, 520], to = [figX(ROW.lit), ROW.y - figH(ROW.lit) * .55], e = sineIO(sp);
        const p = [lerp(from[0], to[0], e), lerp(from[1], to[1], e) - 120 * Math.sin(Math.PI * e)]; B1.lightCoin(ctx, p[0], p[1], 7, t, 1 - span(sp, .85, 1)); }
      // 1 in 10
      const ou = span(t, s.w('one person') - .05, s.w('one person') + .5) * (1 - span(t, t03 - .3, t03 + .1));
      big(ctx, [['1', .9], [' in 10', 0]], 960, 748, 104, ou, { align: 'center' });
      caps(ctx, 'WORLD BANK 2026', 960, 800, ou, { size: 15, col: INK.sub, align: 'center', spacing: .16 });
      ctx.restore();
      // the counter (unpushed: it flies into the HUD counter's exact place, the HUD takes over at 2.02)
      const lu = cu * (1 - span(t, t02 - .6, t02 - .2));
      caps(ctx, 'PEOPLE IN EXTREME POVERTY', 960, C01_RULE.y + 46, lu, { size: 24, col: P.cream, align: 'center', spacing: .22 });
      caps(ctx, 'TODAY · 2026', 960, C01_RULE.y + 84, lu * span(t, s.w('today') - .05, s.w('today') + .4), { size: 18, col: STEEL.lit, align: 'center', spacing: .2 });
      caps(ctx, 'WORLD BANK 2026', 960, C01_RULE.y + 122, lu * span(t, s.w('eight hundred'), s.w('eight hundred') + .5), { size: 15, col: INK.sub, align: 'center', spacing: .16 });
      const size = lerp(150, HUDC.size, fl), xr = lerp(960 + dW(150) / 2, HUDC.x, sineIO(fl)), yb = lerp(C01_RULE.y - 33, HUDC.y, expoOut(fl));
      const da = cu * (1 - span(t, t02 + .12, t02 + .45));
      if (da > 0) K.digits(ctx, v, xr, yb + (1 - rise(cu)) * 30, size, { align: 'right', glow: (1 - fl) * cu, lead: 9, a: da });
    } };

  // ================================================================ S2 $3 a day on the cloth → five shares → IT DOES NOT REACH
  const CL = { x: 250, y: 176, w: 860, h: 560 }, COINS = [[500, 404], [682, 378], [862, 408]], CR = 78, TX = 1200;
  const t04 = R['2.04'], t05 = R['2.05'], t06 = R['2.06'], t07 = R['2.07'], t08 = R['2.08'];
  const GD = ['food', 'water', 'soap', 'bus', 'school'], LB = ['FOOD', 'WATER', 'SOAP', 'BUS', 'SCHOOL'];
  const SHARE = [.34, .14, .1, .24, .18], FILL = [.4, .48, .55, .42, .3], GX = (i) => 380 + i * 150, GY = 590, GS = 104;
  const goT = GD.map((g, i) => F.G(g, t06 - .3, t06 + .6 * i)), landT = (i) => goT[i] + .5;
  const coinsAt = [682, 396], DROP = [680, 470];
  const shift = (t) => 280 * sineIO(span(t, t06 - .45, t06 + .6));   // the camera centres the cloth when the coins split
  const S2 = { id: '2.03',
    out: { k: 'fn', lead: .38, dur: 1.15, fn: B1.irisFn((t) => { const z = 1 + .05 * sineIO(span(t, t03 - 1, t08)); return [960 + (DROP[0] + shift(t) - 960) * z, 470 + (DROP[1] - 470) * z, 30]; }, { k0: 1.4 }) },
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [lerp(700, 960, shift(t) / 280), 470, 900, .5] });
      ctx.save(); B1.push(ctx, t, t03 - 1, t08, { amt: .05, fx: 960, fy: 470, dx: 0, dy: 0 }); ctx.translate(shift(t), 0);
      K.cloth(ctx, CL.x, CL.y, CL.w, CL.h, t);
      // the three coins: they pay out their shares in 2.06 (area = money left)
      let left = 1; GD.forEach((g, i) => { left -= SHARE[i] * span(t, goT[i], goT[i] + .25); });
      const cr = CR * Math.sqrt(Math.max(0, left)), cA = clamp(left * 20);
      COINS.forEach(([x, y], i) => { if (cA <= 0) return; ctx.save(); ctx.fillStyle = rgba(P.night0, .5 * cA); ctx.beginPath(); ctx.ellipse(x + 10, y + 14, cr, cr * .96, 0, 0, 7); ctx.fill(); ctx.restore();
        K.coin(ctx, x, y + 2 * Math.sin(t * .9 + i), cr, t, { label: cr > 40 ? '$1' : '', a: cA }); });
      // YOUR sleeve (2.05): the same coins now lie at your place
      const sl = sineIO(span(t, s.w('where you') - .25, s.w('where you') + .75)) * (1 - sineIO(span(t, t06 - .35, t06 + .35)));
      if (sl > 0) B1.sleeve(ctx, lerp(1330, 1250, sl), lerp(1250, 1130, sl), lerp(1250, 1010, sl), lerp(1060, 560, sl), 120, t);
      // 2.06 the five needs on the cloth; a share flies from the coins to each on its word
      const dd = span(t, s.w('everything') - .1, s.w('everything') + .5), gOut = span(t, t08 - .3, t08 + .2);
      GD.forEach((g, i) => { const u = span(t, goT[i] - .2, goT[i] + .3) * (1 - gOut); if (u <= 0) return; const f = FILL[i] * sineIO(span(t, landT(i) - .05, landT(i) + .45));
        B1.fillGood(ctx, g, GX(i), GY + 6 * bump(t, s.w('everything') + i * .06, .5), GS, f, t, { u, label: LB[i], dashed: dd }); });
      GD.forEach((g, i) => { const p = span(t, goT[i], landT(i)); if (p <= 0 || p >= 1) return; const e = sineIO(p), to = [GX(i), GY];
        const x = lerp(coinsAt[0], to[0], e), y = lerp(coinsAt[1], to[1], e) - 110 * Math.sin(Math.PI * e); B1.lightCoin(ctx, x, y, 11 + 10 * SHARE[i], t); });
      // the coin of light that lands on the empty cloth (carrier into the Kenyan lane)
      const cd = span(t, t07 + .75, t08 - .32); if (cd > 0) { const y = lerp(-120, DROP[1], expoOut(cd)); B1.lightCoin(ctx, DROP[0], y, 22, t); }
      caps(ctx, 'IT DOES NOT REACH', CL.x + CL.w / 2, CL.y + CL.h + 62, dd * (1 - gOut), { size: 30, col: P.cream, align: 'center', spacing: .22 });
      ctx.restore();
      // the type column (2.03–2.05)
      caps(ctx, 'LESS THAN', TX + 4, 300, span(t, s.w('less than') - .1, s.w('less than') + .4) * (1 - span(t, t06 - .5, t06 - .15)), { size: 24, col: P.cream, spacing: .24 });
      big(ctx, [['$3', .9], [' a day', 0]], TX, 410, 128, span(t, s.w('three dollars') - .12, s.w('three dollars') + .5) * (1 - span(t, t06 - .45, t06 - .1)));
      // 2.04 NOT "CHEAP-COUNTRY" DOLLARS (the cheap-price sign, struck through)
      const n4 = span(t, t04 - .08, t04 + .4) * (1 - span(t, t05 - .35, t05 - .05)), pl = sineIO(span(t, s.w('three dollars in') - .05, s.w('three dollars in') + .5)) * (1 - span(t, t05 - .35, t05 - .05));
      big(ctx, [['Not', 0]], TX, 552, 80, n4);
      if (pl > 0) { const bx = TX + 154 + (1 - pl) * 60, box = B1.capsBox(ctx, '"CHEAP-COUNTRY" DOLLARS', bx, 526, pl, { size: 24, col: STEEL.lit });
        B1.strike(ctx, box[0] + 10, box[0] + box[2] - 10, 527, span(t, s.w('country') - .05, s.w('country') + .4) * pl, P.cream); }
      // 2.05 the card
      const c5 = (d) => span(t, t05 - .05 + d, t05 + .45 + d) * (1 - span(t, t06 - .45, t06 - .1));
      caps(ctx, '= WHAT $3 BOUGHT', TX + 4, 506, c5(0), { size: 30, col: P.cream, spacing: .14 });
      caps(ctx, 'IN THE U.S. IN 2021', TX + 4, 550, c5(.25), { size: 30, col: P.cream, spacing: .14 });
      caps(ctx, '(WORLD BANK, 2021 PRICES)', TX + 4, 592, c5(.5), { size: 16, col: INK.sub, spacing: .16 });
    } };

  // ================================================================ S3 the Kenyan lane: money arriving, spent nearby, then again (WOW 2.09) → ×2.5
  const t09 = R['2.09'], t10 = R['2.10'], t11 = R['2.11'];
  const ST = B1.LANE.stops, LP = B1.loopPath([ST.phone, ST.shop, ST.tailor, ST.farmer, ST.shop], [70, 150, 120, 236]);
  const tArr = F.G('arriving', t08 - .2, t08 + 1.2), tNear = F.G('spent nearby', t09, t09 + 3), tAgain = F.G('then spent', t09 + 1, t09 + 4.2);
  const lapP = (t) => t < tAgain - .1 ? LP.at[1] * sineIO(span(t, tNear - .1, tNear + .65)) : lerp(LP.at[1], 1, sineIO(span(t, tAgain - .1, t10 + .2)));
  const BAR = { x: 706, y: 236, u: 190, h: 28 };
  const s3cam = (t) => { const k = sineIO(span(t, t09 - .1, t09 + 2.4)); return { z: lerp(1.55, 1, k) * (1 + .025 * sineIO(span(t, t09 + 2.4, t11 + .5))), x: lerp(-190, 0, k), y: lerp(36, 0, k) }; };
  const barV = (t) => 1 + 1.5 * sineIO(span(t, t10 + .1, s3end(t)));
  const s3end = () => F.G('grew', t10, t10 + 1.4) + .25;
  const S3 = { id: '2.08',
    out: { k: 'fn', lead: .25, dur: 1.0, fn: (ctx, u, dA, dB) => { dB(ctx); const a = 1 - sineIO(clamp(u)); if (a > .002) { ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 340 * sineIO(clamp(u))); dA(ctx); ctx.restore(); } } },
    draw(ctx, t, s) {
      const c = s3cam(t), p = lapP(t);
      const litAt = (i) => clamp((p - LP.at[i]) / .03);
      const phone = sineIO(span(t, tArr + .25, tArr + .6)), lit = { shop: Math.max(litAt(1) * .75, litAt(4)), tailor: litAt(2), farmer: litAt(3) };
      B1.lane(ctx, t, { cam: c, lit, phone, text: '' });
      // the money path (in the lane's plane)
      K.view(ctx, c, 1, () => {
        if (p > 0) B1.strokeAlong(ctx, LP, 0, p, { w: 4.5, col: GOLD.lit });
        const loop2 = span(t, t10 - .05, t10 + .5); if (loop2 > 0) { B1.strokeAlong(ctx, LP, LP.at[1], 1, { w: 4.5, col: rgba(GOLD.core, .5 * loop2), dash: [3, 16], off: -t * 60 });
          for (let k = 0; k < 4; k++) { const q = LP.at[1] + (1 - LP.at[1]) * (((t - t10) * .42 + k / 4) % 1); B1.lightCoin(ctx, ...B1.pathAt(LP, q), 10, t, loop2); } }
        if (p > 0 && p < 1 && t > tNear - .2) B1.lightCoin(ctx, ...B1.pathAt(LP, p), 12, t);
        // the stops, labelled as they light
        [['SHOP', ST.shop, lit.shop, [0, -96]], ['TAILOR', ST.tailor, lit.tailor, [0, -150]], ['FARMER', ST.farmer, lit.farmer, [78, -116]]].forEach(([nm, [x, y], k, [dx, dy]]) => {
          if (k > 0) { caps(ctx, nm, x + dx, y + dy, clamp(k * 1.5) * (1 - span(t, t11 - .9, t11 - .4)), { size: 17, col: GOLD.lit, align: 'center', spacing: .2 }); } });
        // MONEY RECEIVED: the label beside the phone (the phone itself is small)
        const [px, py] = ST.phone, mu = span(t, tArr + .3, tArr + .8) * (1 - span(t, tNear - .6, tNear - .2));
        if (mu > 0) { ctx.strokeStyle = rgba(P.cream, .6 * mu); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px + 26, py - 30); ctx.lineTo(px + 70, py - 90); ctx.lineTo(px + 120, py - 90); ctx.stroke();
          caps(ctx, 'MONEY RECEIVED', px + 128, py - 84, mu, { size: 17, col: P.cream, spacing: .2 }); }
      });
      // the coin of light that arrived through the iris falls into the phone
      const cf = span(t, s.a - .4, tArr + .45); if (cf < 1) { const [px, py] = K.viewPt(c, 1, ST.phone[0], ST.phone[1] - 10), e = sineIO(span(cf, .45, 1)); B1.lightCoin(ctx, lerp(960, px, e), lerp(540, py, e) - 60 * Math.sin(Math.PI * e), lerp(22, 9, e), t, 1 - span(cf, .9, 1)); }
      // 2.10 the village total: $1 sent → ≈ $2.50 of local activity
      const fo = sineIO(span(t, t11 - .3, t11 + .4)), bu = span(t, t10 - .2, t10 + .3) * (1 - span(fo, .7, 1)); if (bu > 0) { const v = barV(t), x = BAR.x + BAR.u * v * fo, w = BAR.u * v * (1 - fo), y = BAR.y;
        ctx.save(); ctx.globalAlpha *= bu; halo(ctx, x + BAR.u * 1.25, y + 14, 520, .16, rgba(P.night0, 1), P.night0);
        if (w > .5) { ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, GOLD.core], [clamp(.4 / v), GOLD.lit], [1, GOLD.base]]); ctx.fillRect(x, y, w, BAR.h); }
        ctx.fillStyle = rgba(P.night0, .7); for (let k = 1; k < v; k++) { const tx = BAR.x + BAR.u * k; if (tx > x && tx < x + w) ctx.fillRect(tx - 1, y, 2, BAR.h); }
        halo(ctx, x + w, y + BAR.h / 2, 60, .5, rgba(GOLD.lit, 1), GOLD.core);
        caps(ctx, '$1 SENT', BAR.x, y + 62, 1 - fo, { size: 18, col: P.cream, spacing: .2 });
        const eu = span(t, t10 + .25, t10 + .75) * (1 - fo), xe = BAR.x + BAR.u * 2.5;
        ctx.strokeStyle = rgba(GOLD.lit, .55 * eu); ctx.setLineDash([5, 6]); ctx.lineWidth = 2; ctx.strokeRect(BAR.x, y, BAR.u * 2.5, BAR.h); ctx.setLineDash([]);
        big(ctx, [['≈ $2.50', .8]], xe + 26, y + BAR.h, 54, eu); caps(ctx, 'OF LOCAL ACTIVITY', xe + 30, y + BAR.h + 36, eu, { size: 17, col: P.cream, spacing: .2 });
        caps(ctx, 'EGGER ET AL., ECONOMETRICA 2022', BAR.x, y + 92, span(t, t10 + .4, t10 + 1) * (1 - fo), { size: 14, col: INK.sub, spacing: .14 });
        ctx.restore(); }
    } };

  // ================================================================ S4 why hasn't it been sent? (the coin hangs over an empty space)
  const t31 = R['3.01'], COIN4 = [960, 222, 40];
  const S4 = { id: '2.11',
    out: B1.handOver({ lead: .2, dur: .6 }),
    draw(ctx, t, s) {
      B1.ground(ctx, t, { glow: [960, 300, 820, .32] });
      // the bar of 2.10 folds into one coin that rises to its hanging place
      const fold = span(t, s.a + .1, s.a + .9), e = sineIO(fold), from = [BAR.x + BAR.u * 2.5, BAR.y + BAR.h / 2], to = [COIN4[0], COIN4[1]];
      const cx = lerp(from[0], to[0], e), cy = lerp(from[1], to[1], e) - 40 * Math.sin(Math.PI * e) + 5 * Math.sin(t * 1.1) * e, r = lerp(14, COIN4[2], e);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(.82 + .18 * Math.cos(t * .9), 1); B1.lightCoin(ctx, 0, 0, r, t); ctx.restore();
      const out = span(t, t31 - .55, t31 - .15);
      const p1 = span(t, s.w('cash works') - .05, s.w('cash works') + .45) * (1 - out), p2 = span(t, s.w('afford') - .1, s.w('afford') + .4) * (1 - out);
      caps(ctx, 'CASH WORKS', 960, 378, p1, { size: 24, col: P.cream, align: 'center', spacing: .22 }); B1.tick(ctx, 960 + K.capsW('CASH WORKS', 24, .22) / 2 + 34, 368, 26, span(t, s.w('works'), s.w('works') + .4) * (1 - out));
      caps(ctx, 'THE WORLD CAN AFFORD IT', 960, 420, p2, { size: 24, col: P.cream, align: 'center', spacing: .22 }); B1.tick(ctx, 960 + K.capsW('THE WORLD CAN AFFORD IT', 24, .22) / 2 + 34, 410, 26, span(t, s.w('afford') + .2, s.w('afford') + .6) * (1 - out));
      B1.sayLine(ctx, t, [['Why', s.w('why')], ["hasn't", s.w("hasn't")], ['it', s.w('it been')], ['been', s.w('been')], ['sent?', s.w('sent'), .95]], 960, 560, 96, { align: 'center', out });
    } };

  return [S1, S2, S3, S4];
}
