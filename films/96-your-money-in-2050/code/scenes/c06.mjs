// Film 96 · c06 LINE 4 − RENT (E.01–E.18, B2). The ONE rose accent of the film is the − RENT line and what flows into it.
// S1 'E.01' HARD CUT (MR2) from c05: the rose MINUS sign stands exactly where the ? was (lib/f96_b2.mjs MR2), glides into the 4th row, − RENT
//    writes itself, its bar grows (E.01) · the rent bar grows and draws a little from every other bar (rose particles): EXTRA MONEY TENDS TO
//    FLOW TO WHAT CAN'T BE MADE MORE OF (E.02) · one euro of housing aid splits: 78 cents slide into the rent bar · FACK 2006 (E.03) · a
//    dollar coin hovers by the rent line: ? (E.04) · it turns away from the rent line and glides left (E.05)
//    carrier: IRIS out of the dollar coin →
// S2 'E.06' KENYA from above: compounds along paths, cash drops in (E.06) · wow E.07: the villages step back, the price line stays flat +0.1 %,
//    the bars SHOPS · WORKSHOPS grow: THEY SOLD MORE · two labels lift: WAGES · LAND (E.08) · the LAND label drops and becomes the ground slab;
//    homes stack on it, the ground stays the same size (E.09) · cards 1 LET PEOPLE BUILD · 2 TAX THE LAND'S VALUE (the ground glows, the homes
//    dim) (E.10) · card 2 turns into GRUNDSKYLD, DENMARK (E.11) · split bar HOMEOWNERS 59.9 %: THAT'S THE PRICE (E.12)
//    carrier: SLIDE (a light edge wipes the next picture in) →
// S3 'E.13' SWITZERLAND: CO₂ and VOC fees pour into a pool, it pays back the same to every resident (a baby, a grandmother) · wow E.14: counter
//    CHF 61.80 per person (2026), CHF 57 (2027) · two households: the one that uses little comes out ahead: + (E.15)
//    carrier: PULL (the whole picture shrinks into the − RENT row of the statement) →
// S4 'E.16' the statement: a tag of light on the rent line (E.16) · its money flows back out as equal dots to everyone (E.17) · the minus bar
//    shrinks, the share bar stays full: YOUR SHARE STAYS YOURS (E.18) · ends on exactly seamS01 (lib/f96_b2.mjs) = first frame of c07.
import * as K from '../lib/f96_kit.mjs';
import { qMark, glowLine, cutPts, qbez, ptAt, coin, village, card, house, arrowHead, MR2, SHARE_FULL, LINES_S01 } from '../lib/f96_b2.mjs';
const { P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, bump, T, big, caps, GOLD, BLUE, LOSS, STMT, INK } = K;
const G = K.stmtGeom(STMT), RENT = G.rows.rent;
const RENT_WIN = [RENT.x + RENT.w * .32 - 160, RENT.y + RENT.h / 2 - 90, 320, 180];   // 16:9 window centred on the − RENT row (pull needs the screen's aspect)
const tipOf = (k, f) => { const r = G.rows[k]; return [r.bx + r.bw * Math.max(f, r.bh / r.bw), r.by + r.bh / 2]; };
const COIN_END = [380, 520, 72];

export default async function c06(Tm, R) {
  // ================================================================ S1 − RENT, the flows, the French euro, the dollar
  const S1 = { id: 'E.01', out: { k: 'iris', c: COIN_END, lead: .3, dur: 1.1 },
    draw(ctx, t, s) {
      const tMin = s.w('minus'), tRent = s.w('rent'), tDec = s.w('decides'), tFlow = s.w('flow'), tMade = s.w('made more'), tFr = s.w('French'), tEuro = s.w('euro'),
        tAid = s.w('housing aid'), tHi = s.w('higher rents'), tDol = s.w('dollar'), tRq = s.w('rent', 2), tDo = s.w("doesn't have");
      const L = JSON.parse(JSON.stringify(LINES_S01)); L.rent.lab = 0; L.rent.bar = 0; L.share.edge = .6; L.share.hi = .6;
      // − RENT writes, its bar grows; then it draws from every other bar
      const lab = span(t, tRent - .5, tRent + .2), grow = expoOut(span(t, tRent - .2, tRent + .9)), draw = sineIO(span(t, tFlow - .4, tMade + .6));
      const euro78 = expoOut(span(t, tHi + .1, tHi + 1.0));
      L.rent.lab = lab; L.rent.bar = .12 * grow + .07 * draw + .03 * euro78;
      L.wage.bar = .34 - .03 * draw; L.account.bar = .2 - .02 * draw; L.share.bar = SHARE_FULL - .04 * draw;
      L.rent.edge = .7 * bump(t, tRent, 1.2) + .5 * span(t, tFlow - .3, tFlow + .3) * (1 - span(t, tMade + .6, tMade + 1.4)) + .7 * bump(t, tHi + .4, 1.2);
      L.share.edge = .6 * (1 - draw);
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      // the minus sign: from the ?'s spot into the row label (MR2 rhyme)
      const mv = quartIO(span(t, s.a + .25, tRent - .45)), ma = 1 - span(t, tRent - .5, tRent - .3);
      if (ma > 0) {
        const x = lerp(MR2.x, RENT.x + 24, mv), y = lerp(MR2.y - MR2.size * .32, RENT.y + RENT.h * .5, mv), sz = lerp(MR2.size, 30, mv);
        ctx.save(); ctx.globalAlpha *= ma; K.halo(ctx, x, y, sz * 1.6, .45, LOSS.hot, '#ffe3e3');
        ctx.fillStyle = LOSS.body; ctx.beginPath(); ctx.roundRect(x - sz * .32, y - sz * .045, sz * .64, sz * .09, sz * .04); ctx.fill(); ctx.restore();
      }
      // the flows: rose particles from each bar's tip into the rent bar
      const fl = span(t, tFlow - .4, tFlow + .2) * (1 - span(t, tMade + .7, tMade + 1.3));
      if (fl > 0) for (const [k, f0] of [['wage', .34], ['account', .2], ['share', SHARE_FULL]]) {
        const a = tipOf(k, L[k].bar), b = tipOf('rent', L.rent.bar), path = qbez(a, [Math.max(a[0], b[0]) + 90, (a[1] + b[1]) / 2], b, 30);
        for (let j = 0; j < 4; j++) { const ph = (t * .55 + j / 4 + f0) % 1, p = ptAt(path, ph); K.halo(ctx, p[0], p[1], 14, .6 * fl * Math.sin(Math.PI * ph), LOSS.hot, '#ffe3e3'); }
      }
      const capU = span(t, tDec - .1, tDec + .5) * (1 - span(t, tFr - .6, tFr - .2));
      big(ctx, [['Extra money ', 0], ['tends to flow', 0]], 130, 330, 52, span(t, tFlow - .3, tFlow + .3) * (1 - span(t, tFr - .6, tFr - .2)));
      big(ctx, [["to what can't be ", 0], ['made more of.', .9]], 130, 396, 52, span(t, tMade - .5, tMade + .1) * (1 - span(t, tFr - .6, tFr - .2)));
      caps(ctx, 'IT DECIDES WHAT EVERY OTHER LINE IS WORTH', 132, 250, capU, { size: 20, col: INK.sub });
      // the French euro
      const eu = span(t, tFr - .2, tEuro + .2), eOut = span(t, tDol - .9, tDol - .3);
      if (eu > 0 && eOut < 1) {
        ctx.save(); ctx.globalAlpha *= 1 - eOut;
        const sp = span(t, tHi - .1, tHi + .3), fly = sineIO(span(t, tHi + .1, tHi + 1.0)), b = tipOf('rent', L.rent.bar);
        coin(ctx, 360, 560, 110 * expoOut(eu), '€', { split: sp, frac: .78, ang: 0, off: 30 * sp });
        if (sp > 0 && fly < 1) { const p = ptAt(qbez([430, 560], [700, 720], b), fly); ctx.save(); ctx.globalAlpha *= 1 - span(fly, .8, 1); K.halo(ctx, p[0], p[1], 50 * (1 - fly * .6), .7, LOSS.hot, '#ffe3e3'); ctx.restore(); }
        caps(ctx, '1 EURO OF HOUSING AID', 290, 410, span(t, tAid - .3, tAid + .2), { size: 20, col: GOLD.lit });
        big(ctx, [['78 cents', .0]], 530, 560, 64, span(t, tHi - .1, tHi + .4), { col: LOSS.hot });
        caps(ctx, 'END UP IN HIGHER RENT', 532, 604, span(t, tHi + .1, tHi + .6), { size: 17, col: LOSS.hot });
        ctx.restore();
        K.source(ctx, 'FACK, LABOUR ECONOMICS, 2006 · NEW BENEFIT CLAIMANTS, FRANCE', span(t, tHi, tHi + .6) * (1 - eOut));
      }
      // the dollar: hovers by the rent line (?), turns away and glides left
      const du0 = span(t, tDol - .6, tDol), away = quartIO(span(t, tDo - .2, tDo + .9));
      if (du0 > 0) {
        const hx = RENT.x - 70, hy = RENT.y + RENT.h / 2 - 6 * Math.sin(t * 2.2);
        const x = lerp(hx, COIN_END[0], away), y = lerp(hy, COIN_END[1], away), r = lerp(38, COIN_END[2], away);
        coin(ctx, x, y, r * expoOut(du0), '$', { turn: Math.PI * 2 * sineIO(span(t, tDo - .2, tDo + .6)) });
        qMark(ctx, t, hx - 4, hy - 56, 60, span(t, tRq - .3, tRq + .1) * (1 - span(t, tDo - .3, tDo)));
      }
    } };

  // ================================================================ S2 Kenya, the ground, Denmark
  const S2 = { id: 'E.06', out: { k: 'slide', lead: .45, dur: .9, dir: -1 },
    draw(ctx, t, s) {
      const tCash = s.w('cash'), tFif = s.w('fifteen'), tEc = s.w('economy'), tPr = s.w('Prices rose'), tTen = s.w('tenth'), tShop = s.w('shops'), tWork = s.w('workshops'), tSold = s.w('sold'),
        tWag = s.w('wages'), tLand = s.w('land'), tBuild = s.w('build more'), tHomes = s.w('homes'), tGround = s.w('ground'), tFix = s.w('two fixes'), tLet = s.w('let people'),
        tTax = s.w('tax the'), tLand2 = s.w('land, not') , tNotB = s.w('not the buildings'), tDen = s.w('Denmark'), tHo = s.w('Homeowners'), tMost = s.w('most of it'), tPrice = s.w("that's the price") + .3;
      K.stmtBack(ctx, t);
      // ---- Kenya
      const back = quartIO(span(t, tPr - .3, tPr + .7)), kOut = span(t, tBuild - .9, tBuild - .2);
      if (kOut < 1) {
        ctx.save(); ctx.globalAlpha *= (1 - .7 * back) * (1 - kOut);
        const sc = lerp(1.06, 1, sineIO(span(t, s.a, tPr))) - .08 * back; ctx.translate(960, 460); ctx.scale(sc, sc); ctx.translate(-960, -460);
        const drops = (i) => tCash - .1 + (i % 13) * .22 + Math.floor(i / 13) * .11;
        const pts = village(ctx, t, 110, 140, 1700, 660, { lit: (i) => span(t, drops(i) + .45, drops(i) + .8), seed: 254 });
        pts.forEach(([x, y], i) => { const f = span(t, drops(i), drops(i) + .5); if (f > 0 && f < 1) { const yy = lerp(y - 160, y, expoIn(f)); K.halo(ctx, x, yy, 22, .8, GOLD.base, GOLD.core); } });
        ctx.restore();
        const cu = span(t, tCash - .2, tCash + .3) * (1 - back);
        ctx.save(); ctx.globalAlpha *= 1 - kOut;
        big(ctx, [['Cash worth more than ', 0], ['15 %', .9]], 150, 250, 60, cu); caps(ctx, 'OF THE LOCAL ECONOMY · GIVEDIRECTLY, KENYA', 152, 296, span(t, tEc - .3, tEc + .2) * (1 - back), { size: 20, col: GOLD.lit });
        ctx.restore();
      }
      // ---- E.07 prices flat, shops and workshops sold more (wow) · E.08 WAGES · LAND lift
      const chU = span(t, tPr - .2, tPr + .5) * (1 - kOut);
      if (chU > 0) {
        ctx.save(); ctx.globalAlpha *= chU;
        const x0 = 160, x1 = 860, y = 470, pu = expoOut(span(t, tPr - .1, tTen + .4)), xe = lerp(x0, x1, pu);
        caps(ctx, 'PRICES', x0, y - 110, 1, { size: 22, col: P.cream });
        ctx.strokeStyle = rgba(INK.sub, .35); ctx.lineWidth = 1.5; ctx.setLineDash([5, 8]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.setLineDash([]);
        const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40, x = lerp(x0, x1, f); if (x > xe) break; pts.push([x, y - 5 * f]); }
        glowLine(ctx, pts, P.cream, 4);
        big(ctx, '+0.1 %', x1 + 24, y + 4, 64, span(t, tTen, tTen + .5));
        // the two bars (no amounts: the study reports the effect, the picture shows its direction)
        const bx = 1080, bw = 640;
        [['SHOPS', tShop, .78], ['WORKSHOPS', tWork, .66]].forEach(([lab, tw, v], i) => {
          const u = expoOut(span(t, tw - .1, tw + 1.0)), yy = 380 + i * 130;
          caps(ctx, lab, bx, yy - 16, span(t, tw - .2, tw + .2), { size: 22, col: GOLD.lit });
          ctx.fillStyle = rgba('#a9b2d8', .12); ctx.beginPath(); ctx.roundRect(bx, yy, bw, 46, 10); ctx.fill();
          if (u > 0) { ctx.fillStyle = K.lin(ctx, bx, 0, bx + bw * v * u, 0, [[0, GOLD.deep], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(bx, yy, Math.max(12, bw * v * u), 46, 10); ctx.fill(); K.halo(ctx, bx + bw * v * u, yy + 23, 90, .6 * u * (1 - .5 * span(t, tw + 1, tw + 2.5)), GOLD.base, GOLD.core); }
        });
        caps(ctx, 'THEY SOLD MORE', bx, 660, span(t, tSold - .1, tSold + .4), { size: 24, col: GOLD.lit });
        // WAGES · LAND lift a little
        [['WAGES', tWag, 300], ['LAND', tLand, 560]].forEach(([lab, tw, x]) => {
          const u = span(t, tw - .15, tw + .25), lift = 18 * expoOut(span(t, tw, tw + .7)), lo = lab === 'LAND' ? quartIO(span(t, tBuild - .9, tBuild - .1)) : 0;
          if (lab === 'LAND' && lo > 0) return;   // LAND carries on as the ground slab below
          caps(ctx, lab, x, y + 90 - lift, u * (1 - span(t, tBuild - .9, tBuild - .4)), { size: 26, col: P.cream });
          if (u > 0) arrowHead(ctx, x + K.capsW(lab, 26) + 16, y + 80 - lift, -Math.PI / 2, 10, rgba(P.cream, u * (1 - span(t, tBuild - .9, tBuild - .4))));
        });
        caps(ctx, 'SEEMED TO MOVE', 300, y + 140, span(t, s.w('seemed') - .1, s.w('seemed') + .3) * (1 - span(t, tBuild - .9, tBuild - .4)), { size: 18, col: INK.sub });
        ctx.restore();
        K.source(ctx, 'EGGER, HAUSHOFER, MIGUEL, NIEHAUS, WALKER · ECONOMETRICA, NOV 2022', span(t, tCash, tCash + .6) * (1 - span(t, tBuild - .9, tBuild - .4)));
      }
      // ---- E.09 the ground: LAND drops into the slab; homes stack, the ground stays · E.10 the two fixes
      const gU = span(t, tBuild - .9, tBuild - .1);
      if (gU > 0) {
        const gx0 = 230, gx1 = 830, gy = 740, lx = lerp(560, gx0, quartIO(gU)), ly = lerp(540, gy + 40, quartIO(gU));
        const glow = span(t, tLand2 - .3, tLand2 + .3) * (1 - span(t, tDen + 3, tDen + 4)), dim = span(t, tNotB - .2, tNotB + .4);
        if (gU < 1) caps(ctx, 'LAND', lx, ly, 1, { size: 26, col: P.cream });
        const sw = lerp(40, gx1 - gx0, expoOut(span(t, tBuild - .5, tBuild + .3)));
        ctx.fillStyle = K.lin(ctx, 0, gy, 0, gy + 46, [[0, mixHex('#4a3e6e', GOLD.base, .5 * glow)], [1, '#231c40']]); ctx.beginPath(); ctx.roundRect(gx0, gy, sw, 46, 8); ctx.fill();
        if (glow > 0) K.halo(ctx, gx0 + sw / 2, gy + 20, 420, .4 * glow, GOLD.base, GOLD.core);
        caps(ctx, 'GROUND', gx0, gy + 74, span(t, tBuild - .2, tBuild + .3), { size: 20, col: mixHex(P.cream, GOLD.lit, glow) });
        // three stacks of homes
        for (let c = 0; c < 3; c++) for (let f = 0; f < 5; f++) {
          const tf = tHomes - .35 + f * .18 + c * .07, u = expoOut(span(t, tf, tf + .45)); if (u <= 0) continue;
          const x = gx0 + 110 + c * 190, y = gy - f * 62 - (1 - u) * 40;
          ctx.save(); ctx.globalAlpha *= u * (1 - .6 * dim);
          if (f < 4) { ctx.fillStyle = '#26306e'; ctx.fillRect(x - 70, y - 60, 140, 58); ctx.fillStyle = rgba(GOLD.lit, .75); for (let k = 0; k < 3; k++) ctx.fillRect(x - 52 + k * 40, y - 44, 24, 22); }
          else house(ctx, x, y, 140, { lit: .8 });
          ctx.restore();
        }
        caps(ctx, 'MORE HOMES', gx0, 380, span(t, tHomes - .1, tHomes + .4), { size: 24, col: P.cream });
        caps(ctx, 'NOT MORE GROUND', gx0 + 260, 380, span(t, tGround - .1, tGround + .4), { size: 24, col: GOLD.lit });
        // the cards (right)
        card(ctx, 1000, 300, 760, 92, '1   LET PEOPLE BUILD', span(t, tLet - .15, tLet + .4), { hi: .4 * span(t, tLet, tLet + .5) * (1 - span(t, tTax, tTax + .5)) });
        const den = span(t, tDen - .2, tDen + .4);
        card(ctx, 1000, 420, 760, 92, den < .5 ? "2   TAX THE LAND'S VALUE, NOT THE BUILDING" : "GRUNDSKYLD · DENMARK'S LAND TAX", span(t, tTax - .15, tTax + .4), { hi: span(t, tTax, tTax + .5), a: 1 - .9 * bump(den, 0, 1) });
        // Denmark: the split bar
        const sb = span(t, tHo - .2, tHo + .4);
        if (sb > 0) {
          const x = 1000, y = 590, w = 760, f = .599 * expoOut(span(t, tMost - .3, tMost + .6));
          caps(ctx, 'WHO PAYS IT', x, y - 18, sb, { size: 20, col: INK.sub });
          ctx.save(); ctx.globalAlpha *= sb; ctx.fillStyle = rgba('#a9b2d8', .16); ctx.beginPath(); ctx.roundRect(x, y, w, 50, 10); ctx.fill();
          ctx.fillStyle = K.lin(ctx, x, 0, x + w * .6, 0, [[0, GOLD.deep], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(x, y, Math.max(10, w * f), 50, 10); ctx.fill(); ctx.restore();
          caps(ctx, 'HOMEOWNERS  59.9 %', x + 18, y + 33, span(t, tMost, tMost + .4), { size: 20, col: '#1b2a66' });
          big(ctx, [["That's the ", 0], ['price', .9], ['.', 0]], x, y + 140, 54, span(t, tPrice - .3, tPrice + .2));
          K.source(ctx, 'DANMARKS STATISTIK, DEC 2025 · GRUNDSKYLD 2025', span(t, tHo, tHo + .5), { x: 1000 });
        }
      }
    } };

  // ================================================================ S3 Switzerland: fees on the air, paid back the same to everyone
  const PEOPLE = Array.from({ length: 8 }, (_, i) => [240 + i * 92, 790]);
  const S3 = { id: 'E.13', out: { k: 'pull', lead: .6, dur: 1.6, win: RENT_WIN, fadeFrom: .6, fadeTo: .95 },
    draw(ctx, t, s) {
      const tAir = s.w('air'), tFees = s.w('fees'), tCarb = s.w('carbon'), tSolv = s.w('solvents'), tBack = s.w('paid back'), tSame = s.w('same amount'), tEv = s.w('every resident'),
        tBaby = s.w('baby'), tGran = s.w('grandmother'), tAbout = s.w('About'), tYear = s.w('year'), tUse = s.w('Use little'), tAhead = s.w('ahead');
      K.stmtBack(ctx, t);
      const PX = 640, PY = 470, wow = span(t, tAbout - .2, tAbout + .4) * (1 - .6 * span(t, tUse - .3, tUse + .5));
      // the inflows: two streams of air fees
      [['CO₂', tCarb, 330], ['VOC (SOLVENTS)', tSolv, 950]].forEach(([lab, tw, x], i) => {
        const u = span(t, tw - .3, tw + .2); if (u <= 0) return;
        caps(ctx, lab + ' FEE', x - 60, 200, u, { size: 22, col: P.cream });
        const path = qbez([x, 230], [x, PY - 90], [PX + (i ? 90 : -90), PY - 10], 30);
        glowLine(ctx, cutPts(path, expoOut(span(t, tw - .1, tw + .7))), P.cream, 3, .6);
        for (let j = 0; j < 4; j++) { const ph = (t * .5 + j / 4 + i * .13) % 1, p = ptAt(path, ph); ctx.fillStyle = rgba(P.cream, .8 * u * Math.sin(Math.PI * ph)); ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 7); ctx.fill(); }
      });
      // the pool
      const pu = span(t, s.a - .3, tFees + .3), lvl = expoOut(span(t, tCarb, tBack + .6));
      if (pu > 0) {
        ctx.save(); ctx.globalAlpha *= pu;
        K.halo(ctx, PX, PY, 300 + 20 * Math.sin(t * 1.3), .25 + .07 * Math.sin(t * 1.7) + .4 * wow, GOLD.base, GOLD.core);
        ctx.fillStyle = '#141d4c'; ctx.beginPath(); ctx.ellipse(PX, PY, 220, 66, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgba(BLUE.lit, .6); ctx.lineWidth = 2.5; ctx.stroke();
        ctx.save(); ctx.beginPath(); ctx.ellipse(PX, PY, 220, 66, 0, 0, 7); ctx.clip(); ctx.fillStyle = K.lin(ctx, 0, PY - 66, 0, PY + 66, [[0, GOLD.lit], [1, GOLD.deep]]); ctx.beginPath(); ctx.ellipse(PX, PY + 66 - 120 * lvl, 210, 50, 0, 0, 7); ctx.fill(); ctx.restore();
        caps(ctx, 'THE FEES', PX, PY + 110, 1, { size: 18, align: 'center', col: INK.sub });
        ctx.restore();
      }
      // paid back: equal drops to every resident
      const ou = span(t, tBack - .2, tBack + .4);
      PEOPLE.forEach(([x, y], i) => {
        const ap = span(t, tEv - .6 + i * .05, tEv - .1 + i * .05); if (ap <= 0) return;
        const path = qbez([PX, PY + 60], [lerp(PX, x, .6), PY + 140], [x, y - 120], 24), arr = span(t, tSame - .2 + i * .04, tSame + .5 + i * .04);
        if (ou > 0) glowLine(ctx, cutPts(path, expoOut(span(t, tBack - .1 + i * .04, tBack + .6 + i * .04))), GOLD.base, 2, .45 * ou);
        const ph = (t * .45 + i * .11) % 1, p = ptAt(path, ph); if (ou > 0) K.halo(ctx, p[0], p[1], 18, .55 * ou, GOLD.base, GOLD.core);
        const baby = i === 2, gran = i === 5, hl = baby ? span(t, tBaby - .1, tBaby + .4) : gran ? span(t, tGran - .1, tGran + .4) : 0;
        ctx.save(); ctx.globalAlpha *= ap;
        if (arr > 0 || wow > 0) K.halo(ctx, x, y - 50, 70, .25 * Math.max(arr, wow) + .3 * hl, GOLD.base, GOLD.core);
        K.person(ctx, x, y, baby ? 62 : 120, { lean: gran ? .22 : 0, look: .2 });
        ctx.fillStyle = GOLD.base; ctx.globalAlpha *= arr; ctx.beginPath(); ctx.arc(x, y - (baby ? 92 : 152), 9, 0, 7); ctx.fill();
        ctx.restore();
        if (baby) caps(ctx, 'A BABY', x, y + 32, hl, { size: 16, align: 'center', col: GOLD.lit });
        if (gran) caps(ctx, 'A GRANDMOTHER', x, y + 32, hl, { size: 16, align: 'center', col: GOLD.lit });
      });
      caps(ctx, 'THE SAME TO EVERY RESIDENT', 240, 620, span(t, tSame - .1, tSame + .4) * (1 - span(t, tAbout - .3, tAbout)), { size: 22, col: GOLD.lit });
      // E.14 the counter (wow)
      const cu = span(t, tAbout - .15, tYear + .5);
      if (cu > 0) {
        K.counter(ctx, t, { x: 1150, y: 360, size: 132, from: 0, to: 61.8, dec: 2, prefix: 'CHF ', u: cu, warm: .9 });
        caps(ctx, 'PER PERSON · 2026', 1156, 410, span(t, tAbout + .3, tAbout + .8), { size: 22, col: GOLD.lit });
        caps(ctx, 'CHF 57 IN 2027', 1156, 452, span(t, tYear - .1, tYear + .4), { size: 20, col: INK.sub });
        K.source(ctx, 'CO₂ + VOC LEVIES · EGK / BAFU · 2026 / 2027', span(t, tAbout, tAbout + .6));
      }
      // E.15 two households: the one that uses little gets back more than it paid
      const hu = span(t, tUse - .3, tUse + .3);
      if (hu > 0) {
        ctx.save(); ctx.globalAlpha *= hu;
        [['USES LITTLE', .22, 1150], ['USES A LOT', .62, 1500]].forEach(([lab, paid, x], i) => {
          house(ctx, x + 40, 620, 90, { lit: i ? .9 : .35 });
          caps(ctx, lab, x, 670, 1, { size: 18, col: P.cream });
          const bw = 300, y1 = 700, y2 = 740, back = .42, gu = expoOut(span(t, tUse + i * .2, tUse + .8 + i * .2));
          ctx.fillStyle = rgba(P.cream, .55); ctx.beginPath(); ctx.roundRect(x, y1, bw * paid * gu, 18, 6); ctx.fill();
          ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(x, y2, bw * back * gu, 18, 6); ctx.fill();
          caps(ctx, 'PAID', x + bw * paid * gu + 12, y1 + 16, gu, { size: 14, col: INK.sub }); caps(ctx, 'BACK', x + bw * back * gu + 12, y2 + 16, gu, { size: 14, col: GOLD.lit });
        });
        big(ctx, [['+', .9]], 1270, 610, 90, span(t, tAhead - .2, tAhead + .3));
        ctx.restore();
      }
    } };

  // ================================================================ S4 the statement: price what's scarce, give it back, the share stays
  const S4 = { id: 'E.16', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tSc = s.w('scarce'), tGive = s.w('Give it back'), tEvy = s.w('everyone'), tMinus = s.w('minus line'), tSmall = s.w('small'), tShare = s.w('share stays'), tYours = s.w('yours');
      const L = JSON.parse(JSON.stringify(LINES_S01)), shrink = sineIO(span(t, tSmall - .4, tSmall + .7));
      L.wage.bar = lerp(.31, .34, shrink); L.account.bar = lerp(.18, .2, shrink); L.share.bar = lerp(SHARE_FULL - .04, SHARE_FULL, shrink); L.rent.bar = lerp(.22, .12, shrink);
      L.rent.hi = .5 * span(t, tSc - .3, tSc + .3) * (1 - span(t, tSmall, tSmall + .8));
      L.share.edge = .6 * shrink + .5 * span(t, tShare - .2, tShare + .4) * (1 - span(t, s.b - 1.2, s.b - .3));
      L.share.hi = .6 + .4 * span(t, tShare - .2, tShare + .4) * (1 - span(t, s.b - 1.2, s.b - .3));
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      const out = 1 - span(t, s.b - .9, s.b - .25);
      // a tag of light on the rent line
      const tg = span(t, tSc - .35, tSc + .2) * (1 - span(t, tSmall + .4, tSmall + 1.2)), tip = tipOf('rent', L.rent.bar);
      if (tg > 0) {
        ctx.save(); ctx.globalAlpha *= tg; const x = tip[0] + 40, y = tip[1] - 58;
        K.halo(ctx, x + 50, y, 120, .5, GOLD.base, GOLD.core);
        ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 22, y - 20); ctx.lineTo(x + 120, y - 20); ctx.lineTo(x + 120, y + 20); ctx.lineTo(x + 22, y + 20); ctx.closePath(); ctx.fill();
        T(ctx, 'PRICED', x + 70, y + 7, { size: 18, weight: 600, align: 'center', col: '#1b2a66', spacing: .12 });
        ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
        ctx.restore();
      }
      big(ctx, [["Price what's ", 0], ['scarce.', .9]], 130, 300, 56, span(t, tSc - .3, tSc + .2) * out);
      // the rent money flows back out to everyone as equal dots
      const gv = span(t, tGive - .2, tGive + .3) * out;
      const ppl = Array.from({ length: 8 }, (_, i) => [180 + i * 76, 690]);
      if (gv > 0) ppl.forEach(([x, y], i) => {
        const path = qbez(tip, [lerp(tip[0], x, .5), 470], [x, y - 70], 24), f = sineIO(span(t, tGive + i * .06, tEvy + .5 + i * .06));
        ctx.save(); ctx.globalAlpha *= gv; K.icon87(ctx, 'person', x, y, 56, t, { col: mixHex('#3a4790', GOLD.base, span(f, .9, 1)) }); ctx.restore();
        if (f > 0 && f < 1) { const p = ptAt(path, f); K.halo(ctx, p[0], p[1], 20, .7 * gv, GOLD.base, GOLD.core); }
      });
      caps(ctx, 'BACK TO EVERYONE, THE SAME', 180, 780, span(t, tEvy - .2, tEvy + .3) * out, { size: 20, col: GOLD.lit });
      big(ctx, [['Your share ', 0], ['stays yours.', .9]], 130, 420, 60, span(t, tYours - .6, tYours) * out);
      void tMinus; void BLUE;
    } };
  return [S1, S2, S3, S4];
}
