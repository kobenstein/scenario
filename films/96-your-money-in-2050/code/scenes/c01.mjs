// Film 96 · c01 HOOK (H.01–H.19, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE LEITBILD (thumbnail A): the glowing slip like a moon over the night plain, machines (cyan discs) in the far fields, the town,
//    you on the hill · 2050 on "twenty fifty", PAYDAY on "statement" → on "Payday" the slip RISES out of the landscape (the hills sink, the
//    slip grows and glides to its home STMT) → "You open it": the curl unrolls, the glow calms to readable paper (H.03) · five line slots
//    shimmer, the gold line ENOUGH TO LIVE WELL rises (H.04) · WAGE writes, its bar reaches today's length and settles shorter, ghost TODAY
//    (H.05-H.06) · five work days, two go dim: FEWER HOURS (H.07) · two machines glide in from the fields and light them (H.08) · TOTAL runs
//    past its TODAY mark (H.09, wow) · a third day goes cyan, the empty lines pulse: WHO PAYS YOU? (H.10)
//    carrier: the statement FLIPS like a sheet (its width goes to 0 on the last frame; S2 starts at width 0 on the identical background) →
// S2 'H.11' TODAY: the back of the sheet is today's PAY STUB · it steps left, threads run from TAXES ON WORK to SOCIAL SECURITY · MEDICARE ·
//    THE GOVERNMENT (H.11) · U.S. FEDERAL REVENUE, two thirds = taxes on work, RAND (H.12) · the wage shrinks, the threads thin, the
//    safety-net plates shrink (H.13) · a new gold line slides into the stub (H.14)
//    carrier: PORTAL through the new line →
// S3 'H.15' THE CHILD ACCOUNT: a cradle, the card CHILD ACCOUNT, a slice of the stock market drops into it (H.15) · tiny next to ENOUGH TO
//    LIVE WELL (H.16) · the machine disc rises, a gold stream starts from it and stops short: THE BIG MONEY? (H.17)
//    carrier: PULL (the whole picture shrinks into the YOUR ACCOUNT row of the 2050 statement) →
// S4 'H.18' the 2050 statement, blank: the machine glides over it and fills every bar by itself (H.18) · the bars drain, a pen of gold light
//    writes the first label WAGE: WE WRITE THE LINES (H.19) · ends on exactly seamA01 (lib/f87_seams.mjs): c02 starts there (out: cut).
import * as K from '../lib/f96_kit.mjs';
import { LINES_A01 } from '../lib/f87_seams.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, expoIn, back, bump, T, big, caps, GOLD, BLUE, CYAN, INK, PAPER, STMT, SINK, SLIP } = K;

// glowing polyline
function glowLine(ctx, pts, col, w, a = 1) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };
const qbez = (a, c, b, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const f = i / n, g = 1 - f; o.push([g * g * a[0] + 2 * g * f * c[0] + f * f * b[0], g * g * a[1] + 2 * g * f * c[1] + f * f * b[1]]); } return o; };

// a plain ink value bar on a paper row (today's stub carries no invented amounts: bars only)
function inkBar(ctx, r, f, col = PAPER.ink, a = 1) { if (!r || f <= 0) return; const w = r.w * .34 * f, h = r.h * .32; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(col, .78); ctx.beginPath(); ctx.roundRect(r.x + r.w - 14 - w, r.y + r.h * .34, w, h, h / 2); ctx.fill(); ctx.restore(); }
// a small plate with a caps label (the three places a paycheck pays into)
function plate(ctx, x, y, w, h, label, u, sc = 1) {
  if (u <= 0) return; const e = expoOut(u);
  ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y + (1 - e) * 24); ctx.scale(sc, sc);
  ctx.fillStyle = rgba('#14204f', .95); ctx.beginPath(); ctx.roundRect(0, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = rgba(BLUE.lit, .5); ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = BLUE.base; ctx.fillRect(0, -h / 2 + 12, 6, h - 24);
  T(ctx, label, 26, 8, { size: 22, weight: 600, col: P.cream, spacing: .14 }); ctx.restore();
}
// the cradle (indigo silhouette, blue rim): basket on rockers, a hood, a blanket fold
function cradle(ctx, t, x, y, s, a = 1) {
  if (a <= 0) return; const rk = .035 * Math.sin(t * 1.1);
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rk);
  K.halo(ctx, 0, -s * .3, s * 1.2, .12, P.halo0, P.core1);
  ctx.fillStyle = '#121a46'; ctx.beginPath(); ctx.ellipse(0, s * .02, s * .62, s * .1, 0, 0, Math.PI); ctx.lineWidth = s * .05; ctx.strokeStyle = '#1b2763'; ctx.stroke();
  ctx.fillStyle = K.lin(ctx, -s * .5, 0, s * .5, 0, [[0, '#162058'], [1, '#22307a']]);
  ctx.beginPath(); ctx.moveTo(-s * .5, -s * .3); ctx.quadraticCurveTo(-s * .5, s * .02, -s * .2, s * .02); ctx.lineTo(s * .2, s * .02); ctx.quadraticCurveTo(s * .5, s * .02, s * .5, -s * .3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1d2a6e'; ctx.beginPath(); ctx.moveTo(-s * .5, -s * .3); ctx.quadraticCurveTo(-s * .48, -s * .72, -s * .08, -s * .66); ctx.lineTo(-s * .08, -s * .3); ctx.closePath(); ctx.fill();   // hood
  ctx.fillStyle = mixHex('#2a3a8c', P.halo0, .15); ctx.beginPath(); ctx.moveTo(-s * .1, -s * .3); ctx.quadraticCurveTo(s * .15, -s * .44, s * .5, -s * .32); ctx.lineTo(s * .5, -s * .28); ctx.lineTo(-s * .1, -s * .28); ctx.fill();   // blanket
  ctx.strokeStyle = rgba('#0c1238', .8); ctx.lineWidth = s * .018; for (let i = 1; i < 7; i++) { const x = -s * .5 + i * s / 7; ctx.beginPath(); ctx.moveTo(x, -s * .28); ctx.lineTo(x, s * .0); ctx.stroke(); }   // slats
  ctx.strokeStyle = rgba(BLUE.lit, .55); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(s * .5, -s * .3); ctx.quadraticCurveTo(s * .5, s * .02, s * .2, s * .02); ctx.stroke();
  ctx.restore();
}

// geometry of today's stub in S2 (analytic, so the portal rect is the same on every render shard)
const STUB = { x: 640, y: 460, w: 600 };
const stubRow = (i, o = STUB) => { const w = o.w, rh = w * .085, h = w * .36 + 4 * rh + w * .08, x0 = o.x - w / 2, y0 = o.y - h / 2, pad = w * .075, sz = w * .04; const yy = w * .1 + w * .1 + w * .06 + rh * .9 + i * rh; return [x0 + pad - 8, y0 + yy - sz * 1.05, w - pad * 2 + 16, sz * 1.5]; };

export default async function c01(Tm, R) {
  // ================================================================ S1 the leitbild → the statement opens
  const S1 = { id: 'H.01', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tSt = s.w('statement'), tP = s.w('Payday'), tO = s.w('open'), tH = s.w('handful'), tW = s.w('your wage') + .1, tSm = s.w('smaller'), tF = s.w('fewer'), tHo = s.w('hours'),
        tM = s.w('Machines'), tR = s.w('rest'), tT = s.w('total'), tB = s.w('bigger'), tMo = s.w('most'), tWho = s.w('who pays');
      const up = quartIO(span(t, tP - .35, tO + .95));                 // the slip rises out of the landscape and glides home
      const unroll = sineIO(span(t, tO - .05, tO + .85)), calm = sineIO(span(t, tO + .2, tO + 1.8));
      const flip = span(t, s.b - .34, s.b), sx = Math.cos(flip * Math.PI / 2);
      // lines
      const L = K.linesAt('blank'); const hiS = (i) => .7 * bump(t, tH + .1 + i * .13, .9);
      K.LINES.forEach((k, i) => { L[k].hi = hiS(i); });
      L.wage.lab = span(t, tW - .35, tW + .3);
      L.wage.bar = lerp(.5 * expoOut(span(t, tW - .05, tW + .75)), .34, quartIO(span(t, tSm - .05, tSm + .75)));
      if (t > tSm - .1) { L.wage.ghost = .5; L.wage.ghostLab = 'TODAY'; L.wage.ghostA = span(t, tSm, tSm + .5); }
      L.total.lab = span(t, tT - .3, tT + .35);
      if (t > tT) { L.total.ghost = .5; L.total.ghostLab = 'TODAY'; L.total.ghostA = span(t, tT + .1, tT + .6); }
      L.total.bar = .72 * expoOut(span(t, tB - .25, tB + 1.3)); L.total.edge = .9 * bump(t, tB + .35, 1.8) + .2 * span(t, tB + .8, tB + 1.6);
      const pulse = span(t, tWho - .6, tWho) * (.55 + .45 * Math.sin(t * 3.2));
      ['account', 'share', 'rent'].forEach((k) => { L[k].blank = pulse; });
      const stmt = { x: lerp(SLIP.x, STMT.x, up), y: lerp(SLIP.y, STMT.y, up), w: lerp(SLIP.w, STMT.w, up), rot: lerp(-.035, 0, up), curl: 1 - unroll, glow: lerp(1, .25, calm), lines: L, enough: span(t, tH + .6, tH + 1.5), sx };
      const camZ = 1 + .035 * sineIO(span(t, 0, tP)) * (1 - up);
      K.payPlain(ctx, t, { sink: SINK * up, stmt, cam: { z: camZ }, machines: 1 - up, you: 1 - span(up, 0, .5) });
      // ---- title of the leitbild (thumbnail type): 2050 on "twenty fifty", PAYDAY on "statement"; both lift away as the slip rises
      const tu = 1 - span(t, tP - .3, tP + .3), ty = -40 * span(t, tP - .3, tP + .5);
      big(ctx, [['2050', 1]], 1330, 330 + ty, 200, span(t, s.w('twenty') - .15, s.w('twenty') + .45) * tu);
      big(ctx, 'PAYDAY', 1336, 470 + ty, 132, span(t, tSt - .15, tSt + .45) * tu);
      // ---- FEWER HOURS: five work days, two go dim, machines take them
      const g = K.stmtGeom(STMT), bx = 150, by = 560, bw = 70, gap = 16;
      const dayU = (i) => expoOut(span(t, tF - .45 + i * .07, tF + .05 + i * .07));
      const out1 = 1 - span(t, s.b - 1.2, s.b - .5);
      if (dayU(0) > 0 && out1 > 0) {
        ctx.save(); ctx.globalAlpha *= out1;
        const cy = [3, 4, 2], tc = [tR - .25, tR - .05, tMo + .35];       // which day turns cyan, and when (the machine lands on it)
        for (let i = 0; i < 5; i++) {
          const u = dayU(i); if (u <= 0) continue;
          const dim = (i >= 3 ? span(t, tHo - .05 + (i - 3) * .12, tHo + .4 + (i - 3) * .12) : 0), k = cy.indexOf(i), cyan = k >= 0 ? span(t, tc[k], tc[k] + .35) : 0;
          const x = bx + i * (bw + gap), y = by + (1 - u) * 30;
          ctx.fillStyle = mixHex(mixHex(BLUE.base, '#1a2456', dim * (1 - cyan)), CYAN.deep, cyan); ctx.beginPath(); ctx.roundRect(x, y, bw, 48, 8); ctx.fill();
          if (cyan > 0) { ctx.fillStyle = rgba(CYAN.body, .55 * cyan); ctx.beginPath(); ctx.roundRect(x + 4, y + 4, bw - 8, 40, 6); ctx.fill(); }
          else if (dim < 1) { ctx.fillStyle = rgba(BLUE.lit, .35 * (1 - dim)); ctx.fillRect(x + 10, y + 10, bw - 20, 5); }
        }
        caps(ctx, 'FEWER HOURS', bx, by + 92, span(t, tF - .1, tF + .45), { size: 22, col: BLUE.lit });
        // the machines: cyan discs glide in from the far fields on an arc and land on the dim days
        for (let k = 0; k < 3; k++) {
          const t0 = k < 2 ? tM - .25 + k * .22 : tMo - .45, t1 = tc[k] + .05, u = sineIO(span(t, t0, t1)); if (t < t0) continue;
          const tx = bx + cy[k] * (bw + gap) + bw / 2, tyy = by + 24, sx0 = 1640 - k * 90, sy0 = 860, path = qbez([sx0, sy0], [(sx0 + tx) / 2, 330], [tx, tyy]);
          const p = cutPts(path, u).at(-1); K.machine(ctx, p[0], p[1], lerp(9, 15, u), t + k, { think: .5 });
        }
        ctx.restore();
      }
      // ---- type
      big(ctx, [['Bigger', .9], ['.', 0]], 150, 380, 96, span(t, tB - .1, tB + .4) * (1 - span(t, tB + 2.2, tB + 2.7)));
      caps(ctx, 'THAN YOUR PAYCHECK TODAY', 154, 430, span(t, tB + .4, tB + 1) * (1 - span(t, tB + 2.2, tB + 2.7)), { size: 22, col: GOLD.lit });
      big(ctx, [['Who ', 0], ['pays', .9], [' you?', 0]], 150, 380, 92, span(t, tWho - .12, tWho + .4) * (1 - span(t, s.b - .7, s.b - .35)));
    } };

  // ================================================================ S2 today: the pay stub, taxes on work, the new line
  const S2 = { id: 'H.11', out: { k: 'portal', lead: .5, dur: 1.25, win: stubRow(3), radius: 10 },
    draw(ctx, t, s) {
      const a = s.a, flip = span(t, a, a + .34), sxF = Math.sin(flip * Math.PI / 2);
      const tJ = s.w('just pay'), tMost = s.w('Most'), tTx = s.w('taxing'), tS = s.w('Shrink'), tSf = s.w('safety'), tSh = s.w('shrinks'), tN = s.w('new line');
      const mv = quartIO(span(t, tJ - .45, tJ + .7));
      const x = lerp(STMT.x, STUB.x, mv), w = lerp(STMT.w, STUB.w, mv), shrink = quartIO(span(t, tS - .05, tS + .8)), plSc = 1 - .28 * expoOut(span(t, tSh - .1, tSh + .7));
      K.stmtBack(ctx, t);
      K.halo(ctx, x, STUB.y + w * .2, w * 2.1, .45 * .25 * (1 - mv), GOLD.base, P.core1);   // the slip's light of S1 (same call as payPlain's drawSlip), fades as the stub steps left
      // the stub (flips in from width 0: the back of the 2050 statement)
      const rowsNew = span(t, tN - .25, tN + .45);
      ctx.save(); ctx.translate(x, STUB.y); ctx.scale(sxF, 1); ctx.translate(-x, -STUB.y);
      K.halo(ctx, x, STUB.y, w * 1.05, .2, GOLD.base, P.core1);
      const o = { x, y: STUB.y, w, rot: 0, h: w * .36 + 4 * w * .085 + w * .08, head: 'PAY STUB · TODAY', sub: 'YOUR PAYCHECK', rows: [['GROSS PAY', '', span(t, tS - .1, tS + .4) * (1 - span(t, tSf, tSf + .6))], ['TAXES ON WORK', '', span(t, tJ, tJ + .5) * (1 - span(t, tMost + .5, tMost + 1))], ['NET PAY', ''], ['+  A NEW LINE', '', span(t, tN, tN + .7), rowsNew]] };
      const r = K.paper(ctx, t, o);
      inkBar(ctx, r.rows[0], 1 - .32 * shrink); inkBar(ctx, r.rows[1], .45 * (1 - .32 * shrink)); inkBar(ctx, r.rows[2], .6 * (1 - .32 * shrink));
      if (r.rows[3] && rowsNew > 0) { const rr = r.rows[3]; K.halo(ctx, rr.x + rr.w * .5, rr.y + rr.h / 2, rr.w * .6, .35 * rowsNew, GOLD.base, GOLD.core); ctx.strokeStyle = rgba(GOLD.base, .9 * rowsNew); ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(rr.x, rr.y, rr.w * expoOut(rowsNew), rr.h, 6); ctx.stroke(); }
      ctx.restore();
      // threads from TAXES ON WORK to the three plates
      const PL = [['SOCIAL SECURITY', 310], ['MEDICARE', 450], ['THE GOVERNMENT', 590]], px = 1290;
      const tr = stubRow(1, { x, y: STUB.y, w }), ox = tr[0] + tr[2], oy = tr[1] + tr[3] / 2;
      PL.forEach(([lab, y], i) => {
        const u = span(t, tJ + .1 + i * .13, tJ + .8 + i * .13); if (u <= 0) return;
        K.thread(ctx, ox, oy, px, y, expoOut(u), { col: BLUE.lit, w: lerp(4, 1.6, shrink), t });
        plate(ctx, px, y, 380, 76, lab, span(t, tJ + .55 + i * .13, tJ + 1.1 + i * .13), plSc);
      });
      caps(ctx, 'THE MONEY FOR THE SAFETY NET', px, 690, span(t, tSf - .1, tSf + .45) * (1 - span(t, tN - .3, tN + .2)), { size: 22, col: BLUE.lit });
      // U.S. federal revenue: two thirds from taxes on work
      const ru = span(t, tMost - .1, tMost + .6);
      if (ru > 0) {
        const X0 = 1060, Y0 = 170, BW = 720, BH = 40, fill = expoOut(span(t, tTx - .3, tTx + .8));
        ctx.save(); ctx.globalAlpha *= ru;
        caps(ctx, 'U.S. FEDERAL REVENUE', X0, Y0 - 16, 1, { size: 20 });
        ctx.fillStyle = rgba('#a9b2d8', .16); ctx.beginPath(); ctx.roundRect(X0, Y0, BW, BH, BH / 2); ctx.fill();
        ctx.fillStyle = K.lin(ctx, X0, 0, X0 + BW * 2 / 3, 0, [[0, BLUE.deep], [1, BLUE.lit]]); ctx.beginPath(); ctx.roundRect(X0, Y0, BW * 2 / 3 * fill, BH, BH / 2); ctx.fill();
        ctx.restore();
        caps(ctx, 'TAXES ON WORK  ≈ 2/3', X0, Y0 + BH + 34, span(t, tTx + .2, tTx + .8), { size: 22, col: BLUE.lit });
        K.source(ctx, 'RAND · PRICE & WENGER, PE-A4392-3 · 31 AUG 2026', span(t, tTx, tTx + .6) * (1 - span(t, tN - .3, tN + .2)));
      }
    } };

  // ================================================================ S3 the child account
  const CARD = { x: 1180, y: 470, w: 560 }, TRK = { x0: 900, x1: 1760, y: 735 }, DISC = [330, 300];
  const mkt = (() => { const r = K.prng(9601), o = []; for (let i = 0; i <= 48; i++) { const f = i / 48; o.push([760 + f * 940, 252 - 110 * f - 16 * Math.sin(f * 17) * (r() * .6 + .4) - 10 * r()]); } return o; })();
  const S3 = { id: 'H.15', out: { k: 'pull', lead: .6, dur: 1.3, win: (() => { const rr = K.stmtGeom(STMT).rows.account; return [rr.x, rr.y, rr.w, rr.h]; })() },
    draw(ctx, t, s) {
      const a = s.a, tSl = s.w('slice'), tMk = s.w('stock market'), tPd = s.w('paid for'), tSm = s.w('small'), tBg = s.w('big money'), tMc = s.w('machines themselves');
      K.stmtBack(ctx, t);
      cradle(ctx, t, 520, 650, 260, expoOut(span(t, a - .2, a + .7)));
      // the market line, drawn in, a slice under it lights and drops into the card
      const mu = expoOut(span(t, a + .1, tMk + .3)); glowLine(ctx, cutPts(mkt, mu), GOLD.base, 4, .9);
      caps(ctx, 'THE U.S. STOCK MARKET', 600, 236, span(t, tMk - .3, tMk + .3), { size: 20, col: GOLD.lit });
      const card = K.paper(ctx, t, { ...CARD, rot: -.015, u: span(t, a + .2, a + 1), head: 'CHILD ACCOUNT', sub: 'U.S. STOCK INDEX FUND · "TRUMP ACCOUNT"', rows: [['FOR', 'A NEWBORN'], ['PAID FOR BY', 'THE GOVERNMENT', span(t, tPd - .1, tPd + .5)], ['YOUR SLICE', '']] });
      const sr = card.rows[2];
      const lift = span(t, tSl - .15, tSl + .3), drop = sineIO(span(t, tSl + .45, tMk + .7));
      const sx0 = 1520, sw0 = 38, sTop = (x) => { let best = mkt[0]; for (const p of mkt) if (Math.abs(p[0] - x) < Math.abs(best[0] - x)) best = p; return best[1]; };
      if (lift > 0 && drop < 1) {
        const p = cutPts(qbez([sx0, 210], [1500, 240], [sr.x + 30, sr.y + sr.h / 2]), drop).at(-1), hh = lerp(262 - sTop(sx0), 14, drop), ww = lerp(sw0, 26, drop);
        ctx.save(); ctx.globalAlpha *= lift; K.halo(ctx, p[0], p[1], 90, .5, GOLD.base, GOLD.core);
        ctx.fillStyle = K.lin(ctx, 0, p[1] - hh / 2, 0, p[1] + hh / 2, [[0, GOLD.lit], [1, GOLD.deep]]); ctx.fillRect(p[0] - ww / 2, p[1] - hh / 2, ww, hh); ctx.restore();
      }
      if (drop >= 1 && sr) { const f = expoOut(span(t, tMk + .6, tMk + 1.1)); ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(sr.x + sr.w - 14 - 40 * f, sr.y + sr.h * .3, 40 * f, sr.h * .4, 6); ctx.fill(); }
      caps(ctx, 'PAID FOR BY THE GOVERNMENT · U.S. LAW, 2025 (§ 6434, § 530A)', 110, 838, span(t, tPd, tPd + .6), { size: 16, col: INK.faint, spacing: .14 });
      // the slice next to ENOUGH TO LIVE WELL
      const ku = span(t, tSm - .45, tSm + .2);
      if (ku > 0) {
        const { x0, x1, y } = TRK, ex = x0 + (x1 - x0) * K.ENOUGH_AT;
        ctx.save(); ctx.globalAlpha *= ku;
        ctx.fillStyle = rgba('#a9b2d8', .14); ctx.beginPath(); ctx.roundRect(x0, y - 12, x1 - x0, 24, 12); ctx.fill();
        ctx.fillStyle = GOLD.base; ctx.beginPath(); ctx.roundRect(x0, y - 12, 26 * expoOut(span(t, tSm - .2, tSm + .4)), 24, 12); ctx.fill();
        ctx.fillStyle = mixHex(GOLD.deep, GOLD.base, .5); ctx.fillRect(ex - 1.5, y - 60 * expoOut(ku) , 3, 120 * expoOut(ku));
        K.halo(ctx, ex, y, 70, .35, GOLD.base, GOLD.core);
        caps(ctx, 'ENOUGH TO LIVE WELL', ex, y - 76, 1, { size: 18, col: GOLD.lit, align: 'center' });
        caps(ctx, 'YOUR SLICE', x0, y + 50, 1, { size: 18, col: GOLD.lit });
        ctx.restore();
      }
      // the machines: a big cyan disc rises; a gold stream starts and stops short
      const du = expoOut(span(t, tBg - .5, tBg + .8));
      if (du > 0) {
        const [dx, dy0] = DISC, dy = lerp(980, dy0, du);
        K.machine(ctx, dx, dy, 78, t, { think: .4 + .6 * bump(t, tMc, 1.2) });
        const st = qbez([dx + 60, dy + 40], [700, 820], [TRK.x0 + 10, TRK.y]), su = .62 * expoOut(span(t, tMc - .1, tMc + 1.3));
        if (su > 0) { glowLine(ctx, cutPts(st, su), GOLD.base, 5, .85); const tip = cutPts(st, su).at(-1); K.halo(ctx, tip[0], tip[1], 60, .5, GOLD.base, GOLD.core); }
        caps(ctx, 'THE BIG MONEY?', dx - 96, dy0 + 150, span(t, tMc + .3, tMc + .9), { size: 22, col: GOLD.lit });
      }
    } };

  // ================================================================ S4 A.I. fills in the numbers · we write the lines
  const S4 = { id: 'H.18', out: { k: 'cut' },
    draw(ctx, t, s) {
      const tF = s.w('fill'), tBut = s.w('But we'), tWr = s.w('write');
      const L = K.linesAt('blank'), BAR = { wage: .34, account: .2, share: .3, rent: .12, total: .72 };
      K.LINES.forEach((k, i) => {
        const fill = expoOut(span(t, tF - .1 + i * .17, tF + .6 + i * .17)), drain = k === 'wage' ? 0 : expoIn(span(t, tBut + i * .07, tBut + .75 + i * .07));
        L[k].bar = BAR[k] * fill * (1 - drain); L[k].edge = .6 * bump(t, tF + .25 + i * .17, .8);
      });
      L.wage.warm = LINES_A01.wage.warm; L.wage.lab = span(t, tWr - .05, tWr + .55);
      K.stmtBack(ctx, t);
      K.stmtHome(ctx, t, { lines: L, enough: 1 });
      // the machine glides over the statement and fills it, then withdraws to the upper left and fades before the seam
      const g = K.stmtGeom(STMT), e = sineIO(span(t, tF - .45, tF + 1.25)), back2 = sineIO(span(t, tBut - .2, tBut + 1.2)), da = 1 - span(t, s.b - 1.5, s.b - .7);
      if (da > 0) {
        let x = lerp(380, g.rows.total.bx + g.rows.total.bw * .8, e), y = lerp(320, g.rows.total.by - 40, e);
        x = lerp(x, 330, back2); y = lerp(y, 300, back2);
        K.machine(ctx, x, y, lerp(60, 34, Math.max(e * .6, back2)), t, { a: da, think: .8 * bump(t, tF, 1.6) });
      }
      big(ctx, [['We ', 0], ['write', .9], [' the lines.', 0]], 130, 420, 76, span(t, tWr - .15, tWr + .4) * (1 - span(t, s.b - .9, s.b - .45)));
      // by s.b the type and the machine are gone, the bars drained: the frame IS seamA01 (c02 starts on it; checked with tools/seam.mjs)
    } };
  return [S1, S2, S3, S4];
}
