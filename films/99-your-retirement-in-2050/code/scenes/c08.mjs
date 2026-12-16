// Film 99 · c08 THE OBJECTION (4.11–4.24, B3). Two shots; MR3 (the third mid-roll) is the hard cut between them, on the circle.
// S8a '4.11' THE BUBBLE (4.11–4.12): the A.I. economy disc with the pension slice (same place, size and slice as c07's last frame, K.ECON +
//    SEAM_WEDGE); a hairline shimmer runs round it (THE OBJECTION); a thin bubble closes round disc and slice: "A bet on a bubble?"
//                                                     carrier: HARD CUT (MR3) on the circle: the bubble → the index disc, same place, same size →
// S8b '4.13' THE INDEX → THE BUILD (4.13–4.24, one shot): the S&P 500 as a disc of company wedges (A FAIR WORRY); 31 % (bracket) OF AMERICA'S
//    MAIN STOCK INDEX IN 7 TECH GIANTS (the seven light gold; SPY holdings 10 DEC 2026); the savings envelope on top: the seven sink, the
//    envelope sinks with them; NVIDIA $228 → $128, −44 % IN TEN WEEKS (one line, two labelled points, zero line); the gold drains out of the
//    seven into one slice (NOT EVERYTHING ON A.I.); the index disc becomes the A.I. economy disc and the slice splits into thin slivers round
//    all of it (THE WHOLE A.I. ECONOMY · NOT SEVEN COMPANIES); a gold band + the lock (LOCKED · NO PANIC SALES); the stone pedestal BASIC
//    PENSION slides under the envelope; the two supports: PAYCHECKS (a stack of pay slips) and A.I. SHARE (the locked disc) carry it; one sinks,
//    the other carries (IF A.I. DISAPPOINTS / IF A.I. TAKES THE PAYCHECKS); WOW: the whole build stands and glows: "Worth pushing for."
// Hand-over to c09 (5.01): the pedestal's lit top edge runs out to a full-width gold line at y = PATH_Y; S9a starts on the same line
//    (carrier: fn, the two frames are the same line on the same ground).
import * as K from '../lib/f99_kit.mjs';
import { sayLine, lab, slivers, indexDisc, nvChart, NV, pedestal, slipStack, pathLine, PATH_Y, G0, G1 } from '../lib/f99_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, caps, big, drift, GOLD, CYAN, STEEL, COLD, INK, NIGHT, zoomAt } = K;

export default async function c08(Tm, R) {
  const w = (ph, after = 0) => Tm.G(ph, 0, after);
  const r = (id) => R[id], MR3 = Tm.MR(3);

  // ================================================================ S8a THE BUBBLE (4.11–4.12)
  const tThen = r('4.11'), tObj = w('objection', tThen), tSink = w('sink', tThen), tIs = r('4.12');
  const qW = [['A', w('a bet on', tIs)], ['bet', w('bet on', tIs)], ['on', w('on a bubble', tIs)], ['a', w('a bubble', tIs)], ['bubble?', w('bubble', tIs)]];
  const SL = [{ a0: K.SEAM_WEDGE.a0, a1: K.SEAM_WEDGE.a1 }];
  const S8a = { id: '4.11', out: { k: 'cut' },
    draw(ctx, t, s) {
      K.ground(ctx, t);
      const dip = 12 * Math.sin(Math.PI * span(t, tSink - .2, tIs + .1));   // "could sink": the disc dips once and comes back before the bubble
      const x = K.ECON.x, y = K.ECON.y + dip, rr = K.ECON.r;
      K.econDisc(ctx, x, y, rr, t, { slices: SL.map((q) => ({ ...q, u: 1 })) });
      // the shimmer: a hairline of cream light runs once round the rim (the objection)
      const sh = span(t, tObj - .15, tObj + 1.55); if (sh > 0 && sh < 1) { const q = -Math.PI / 2 + Math.PI * 2 * sineIO(sh), k = Math.sin(Math.PI * sh);
        ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { ctx.strokeStyle = rgba(P.cream, .85 * k * (1 - i / 8)); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, rr + 14, q - (i + 1) * .09, q - i * .09); ctx.stroke(); } ctx.restore(); }
      lab(ctx, t, 'THE OBJECTION', 960, 158, tObj, tIs - .45, { size: 28, align: 'center', spacing: .34 });
      // 4.12 the bubble closes round disc and slice (it ends exactly on the circle the index disc of S8b starts on: 960, 500, r 300)
      K.bubble(ctx, 960, 500, 300, t, { u: span(t, tIs - .15, tIs + 1.1) });
      sayLine(ctx, t, qW, 960, 160, 82, { align: 'center' });
    } };

  // ================================================================ S8b THE INDEX → THE BUILD (4.13–4.24)
  const tFair = r('4.13'), tAbout = r('4.14'), tThird = w('third', tAbout), tAm = w("America's main", tAbout), tIdx = w('index', tAbout), tSeven = w('seven tech', tAbout);
  const tIf = r('4.15'), tFall = w('fall', tIf);
  const tThis = r('4.16'), tNv = w('Nvidia', tThis), tLost = w('lost', tThis), tForty = w('forty', tThis), tTen = w('ten weeks', tThis);
  const tSo = r('4.17'), tEvery = w('everything', tSo);
  const tSpread = r('4.18'), tWhole = w('whole', tSpread), tNot = w('not seven', tSpread);
  const tLock = r('4.19'), tIn = w('in so', tLock), tPanic = w('panic', tLock);
  const tAnd = r('4.20'), tPen = w('pension underneath', tAnd), tUnder = w('underneath', tAnd), tDep = w("doesn't depend", tAnd);
  const tThen2 = r('4.21'), tCov = w('covered', tThen2);
  const tIf2 = r('4.22'), tDis = w('disappoints', tIf2), tPay = w('paychecks hold', tIf2), tCarry = w('carry your', tIf2);
  const tIf3 = r('4.23'), tTakes = w('takes', tIf3), tShare3 = w('share carries', tIf3);
  const tThats = r('4.24'), tWorth = w('worth', tThats), tPush = w('pushing', tThats), tFor = w('for', tPush), tEnd = r('5.01');
  // --- the disc: index disc (4.13–4.17) → A.I. economy disc (4.18) → the A.I. SHARE support of the build (4.20–4.24)
  const BUILD = { px: 960, top: PATH_Y + 15, surf: PATH_Y + 1, pw: 800, ph: 112, sx: 760, sw: 160, sn: 16.33, dx: 1160, dr: 98 };   // the build (screen space at z 1)
  const discAt = (t) => {
    let x = 960, y = 500, rr = 300;
    const g1 = sineIO(span(t, tFair + 1.1, tFair + 2.3)); x = lerp(x, 640, g1); y = lerp(y, 560, g1); rr = lerp(rr, 262, g1);          // to the left: room for the numbers
    const g2 = sineIO(span(t, tSo + .2, tSo + 1.5)); x = lerp(x, 960, g2); y = lerp(y, 565, g2); rr = lerp(rr, 240, g2);               // back to the middle (the whole economy)
    // the A.I. SHARE support standing on the pedestal: 4.22 it shrinks (A.I. disappoints) · 4.23 it grows (it takes the paychecks) · 4.24 back
    const s1 = sineIO(span(t, tDis - .1, tDis + .8)), s2 = sineIO(span(t, tTakes + .4, tShare3 + .2)), s3 = sineIO(span(t, tThats + .05, tThats + .85));
    const k = BUILD.dr * (1 - .28 * s1 + .41 * s2 - .13 * s3), g3 = sineIO(span(t, tAnd + .1, tAnd + 1.4));
    rr = Math.exp(lerp(Math.log(rr), Math.log(k), g3)); x = lerp(x, BUILD.dx, g3); y = lerp(y, BUILD.surf - k, g3);
    return { x, y, r: rr };
  };
  const stackN = (t) => BUILD.sn * (expoOut(span(t, tThen2 - .05, tThen2 + .95)) - .78 * sineIO(span(t, tTakes + .05, tTakes + 1.1)) + .78 * sineIO(span(t, tThats + .05, tThats + .8)));
  const stackTop = (t) => BUILD.surf - stackN(t) * 12;
  // --- the envelope (YOUR SAVINGS → YOUR PENSION): on the seven → sinks with them → hovers → onto the build → carried by one side, then the other
  const giantDrop = (t) => quartIO(span(t, tFall - .05, tFall + .55)) * (1 - sineIO(span(t, tSo + .2, tSo + 1.0)));
  const envAt = (t) => {
    const d = discAt(t), top = d.y - d.r * (1 - .4 * giantDrop(t - .08));
    let ew = 240, ex = d.x, ey = top - ew * .31 + 6, rot = -.03;
    const inn = expoOut(span(t, tSeven + .45, tSeven + 1.35)); ey = lerp(-200, ey, inn);                                               // it is set down on the seven
    const lf = sineIO(span(t, tSo + .2, tSo + 1.4)); ew = lerp(ew, 220, lf); ex = lerp(ex, d.x, lf); ey = lerp(ey, d.y - d.r - 92 + drift(t, 4, 2), lf); rot = lerp(rot, .02, lf);   // it lifts free
    const b = sineIO(span(t, tAnd + .1, tAnd + 1.5)); ew = lerp(ew, 420, b); ex = lerp(ex, 960, b); ey = lerp(ey, 318 + drift(t, 3, 4), b); rot = lerp(rot, 0, b);            // over the build
    const st = sineIO(span(t, tThen2 + .4, tThen2 + 1.2)); ey = lerp(ey, stackTop(tThen2 + 2) - ew * .31 + 4, st);                      // settles on the two supports
    const s1 = sineIO(span(t, tDis + .1, tPay + .3)); ex = lerp(ex, BUILD.sx + 30, s1); rot = lerp(rot, -.025, s1);                       // carried by the paychecks
    const s2 = sineIO(span(t, tTakes + .6, tShare3 + .4)); const dd = discAt(t); ex = lerp(ex, BUILD.dx - 20, s2); ey = lerp(ey, dd.y - dd.r - ew * .31 + 4, s2); rot = lerp(rot, .02, s2);   // by the share
    const s3 = sineIO(span(t, tThats + .1, tThats + .95)); ex = lerp(ex, 960, s3); ey = lerp(ey, stackTop(tThats + 1.5) - ew * .31 + 4, s3); rot = lerp(rot, 0, s3);   // by both
    return { x: ex, y: ey, w: ew, rot };
  };
  const lineOut = (t) => sineIO(span(t, tFor + .55, tEnd + .05));         // 4.24 → 5.01: the build sinks, the top edge runs out to a full-width path
  const S8b = { id: '4.13', pre: R['4.13'] - MR3, out: { k: 'fn', lead: .35, dur: .7, fn: (ctx, u, dA, dB) => { dA(ctx); ctx.save(); ctx.globalAlpha *= sineIO(u); dB(ctx); ctx.restore(); } },
    draw(ctx, t, s) {
      K.ground(ctx, t);
      const d = discAt(t), drop = giantDrop(t), lo = lineOut(t), push = 1 + .045 * sineIO(span(t, tWorth - .4, tFor + .6)) * (1 - lo) + .006 * Math.sin(t * .4);
      const glow = span(t, tWorth - .35, tPush + .25) * (1 - lo);
      ctx.save(); zoomAt(ctx, push, 960, PATH_Y);
      const toScr = (x, y) => [960 + (x - 960) * push, PATH_Y + (y - PATH_Y) * push];
      const sinkY = 260 * quartIO(lo), fade = 1 - span(lo, .1, .7);
      ctx.save(); ctx.translate(0, sinkY); ctx.globalAlpha *= fade;
      if (glow > 0) { K.halo(ctx, 960, 470, 760, .75 * glow, GOLD.lit, GOLD.core); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = K.lin(ctx, 0, BUILD.surf, 0, 150, [[0, rgba(GOLD.lit, .22 * glow)], [1, rgba(GOLD.lit, 0)]]); ctx.beginPath(); ctx.moveTo(BUILD.px - BUILD.pw / 2, BUILD.surf); ctx.lineTo(BUILD.px + BUILD.pw / 2, BUILD.surf); ctx.lineTo(BUILD.px + BUILD.pw * .32, 150); ctx.lineTo(BUILD.px - BUILD.pw * .32, 150); ctx.closePath(); ctx.fill(); ctx.restore(); }
      // ---- the disc
      const econ = sineIO(span(t, tSpread + .1, tSpread + 1.3)), build = span(t, tAnd + .1, tAnd + 1.4);
      const lit = [0, 1, 2, 3, 4, 5, 6].map((i) => span(t, tSeven - .05 + i * .07, tSeven + .3 + i * .07));
      const ix = indexDisc(ctx, d.x, d.y, d.r, t, { a: 1 - econ, lit, gold: 1 - span(t, tFall, tFall + .6), drop, hollow: span(t, tFall + .1, tFall + .5) * (1 - span(t, tSo + .2, tSo + .9)), bracket: span(t, tThird - .1, tThird + .7) * (1 - span(t, tSo, tSo + .6)) });
      const cool = sineIO(span(t, tDis - .1, tDis + .8)) * (1 - sineIO(span(t, tTakes + .4, tShare3 + .2)));
      if (econ > 0) K.econDisc(ctx, d.x, d.y, d.r, t, { a: econ * (1 - .45 * cool) * fade });
      // ---- the gold share: drains out of the seven into one slice (4.17), splits into slivers round the whole disc (4.18)
      const sIn = span(t, tSo + .15, tSo + .55), sh = sineIO(span(t, tSo + .35, tSo + 1.5)), spread = span(t, tSpread + .35, tWhole + .55);
      const sa0 = lerp(G0, -Math.PI / 2 - .45, sh), sa1 = lerp(G1, -Math.PI / 2 + .45, sh), lift = .14 * sh * (1 - sineIO(span(t, tSpread, tSpread + .8)));
      const sliceA = sIn * (1 - span(t, tSpread + .15, tSpread + .55)), sliverA = span(t, tSpread + .15, tSpread + .55);
      if (sliceA > 0) K.slice(ctx, d.x, d.y - d.r * lift, d.r, sa0, sa1, t, { a: sliceA, glow: .7 });
      if (sliverA > 0) slivers(ctx, d.x, d.y - d.r * lift, d.r, t, { spread, a0: -Math.PI / 2 - .45, a1: -Math.PI / 2 + .45, a: sliverA * (1 - .65 * cool) });
      // ---- 4.19 the gold band + the lock (they shrink with the disc onto the build)
      const band = span(t, tLock - .1, tLock + .6); if (band > 0) { ctx.strokeStyle = rgba(GOLD.lit, .9 * (1 - .5 * cool)); ctx.lineWidth = Math.max(3, d.r * .03); ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 1.05, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sineIO(band)); ctx.stroke(); }
      const lk = span(t, tLock - .05, tLock + .45); if (lk > 0) { const ls = d.r * .48; ctx.fillStyle = rgba(NIGHT.a, .75 * clamp(lk * 2)); ctx.beginPath(); ctx.arc(d.x, d.y, d.r * .34, 0, 7); ctx.fill(); K.lock(ctx, d.x, d.y - ls * .12, ls, lk, { closed: span(t, tIn - .2, tIn + .22) }); }
      // ---- 4.20 the pedestal slides in under the envelope; 4.21 the paychecks stack rises on it
      const pin = sineIO(span(t, tUnder - .45, tUnder + .85)); if (pin > 0) pedestal(ctx, lerp(-420, BUILD.px, pin), BUILD.top, BUILD.pw, BUILD.ph, t, { glow, text: span(t, tPen - .2, tUnder + 1) });
      const sn = stackN(t); slipStack(ctx, BUILD.sx, BUILD.surf, BUILD.sw, sn, t, { glow: span(t, tPay - .1, tPay + .5) * (1 - span(t, tTakes, tTakes + .5)) + glow * .6 });
      // 4.23 the paychecks fly into the A.I. disc (the A.I. takes them)
      const fl0 = tTakes + .05; if (t > fl0 && t < fl0 + 1.8) for (let i = 0; i < 12; i++) { const k = span(t, fl0 + i * .085, fl0 + i * .085 + .75); if (k <= 0 || k >= 1) continue; const e = sineIO(k), dd = discAt(t);
        const x0 = BUILD.sx, y0 = BUILD.surf - (BUILD.sn - i) * 12, x1 = dd.x, y1 = dd.y; K.paySlip(ctx, lerp(x0, x1, e), lerp(y0, y1, e) - Math.sin(Math.PI * e) * 120, lerp(110, 30, e), t, { a: 1 - span(e, .75, 1), rot: e * 1.2 }); }
      // ---- the envelope (in front of everything)
      const ev = envAt(t), relabel = span(t, tPen - .2, tPen + .4);
      if (t > tSeven) { K.envelope(ctx, ev.x, ev.y, ev.w, t, { rot: ev.rot, label: 'YOUR SAVINGS', glow }); if (relabel > 0) K.envelope(ctx, ev.x, ev.y, ev.w, t, { rot: ev.rot, label: 'YOUR PENSION', a: relabel }); }
      ctx.restore();
      // the path: the lit top edge of the pedestal runs out to the frame's edges (it stays when the build sinks)
      if (lo > 0) pathLine(ctx, lo, { pw: BUILD.pw });
      ctx.restore();
      // ---------------- type (screen space)
      sayLine(ctx, t, [['A', w('a fair', tFair)], ['fair', w('fair', tFair)], ['worry.', w('worry', tFair)]], 960, 150, 80, { align: 'center', out: 1 - span(t, tFair + 1.05, tFair + 1.45) });
      // 4.14 the number column (right): 31 % · OF AMERICA'S MAIN STOCK INDEX · S&P 500 · IN 7 TECH GIANTS
      const cOut = 1 - span(t, tThis - .3, tThis + .1), cx = 1110;
      K.bigNum(ctx, '31 %', cx, 470, 150, span(t, tThird - .1, tThird + .5) * cOut, { warm: .55 });
      lab(ctx, t, "OF AMERICA'S MAIN STOCK INDEX", cx + 4, 530, tAm, tThis - .3, { size: 24, spacing: .18 });
      lab(ctx, t, 'THE S&P 500', cx + 4, 566, tIdx, tThis - .3, { size: 20, col: INK.sub, spacing: .22 });
      lab(ctx, t, 'IN 7 TECH GIANTS', cx + 4, 636, tSeven, tThis - .3, { size: 30, col: GOLD.lit, spacing: .24 });
      K.source(ctx, 'STATE STREET · SPY HOLDINGS AS OF 10 DEC 2026 · OWN SUM', span(t, tAm, tAm + .5) * cOut);
      // 4.16 NVIDIA: the leader from its wedge, the chart (one line, two points), −44 % IN TEN WEEKS
      const ch = 1 - span(t, tSo - .2, tSo + .35);
      if (t > tThis - .3 && ch > 0) {
        ctx.save(); ctx.globalAlpha *= ch; ctx.translate(40 * (1 - ch), 0);
        const ld = span(t, tNv - .1, tNv + .5); if (ld > 0) { const [nx, ny] = toScr(ix.nv[0], ix.nv[1] + sinkY); ctx.save(); ctx.setLineDash([5, 6]); ctx.strokeStyle = rgba(COLD.lit, .6); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(lerp(nx, NV.x0 - 30, sineIO(ld)), lerp(ny, 420, sineIO(ld))); ctx.stroke(); ctx.restore(); ctx.fillStyle = COLD.lit; ctx.beginPath(); ctx.arc(nx, ny, 5 * ld, 0, 7); ctx.fill(); }
        nvChart(ctx, t, { u: span(t, tThis - .2, tThis + .6), p0: span(t, tNv, tNv + .45), line: span(t, tLost - .05, tLost + .9), p1: span(t, tLost + .7, tLost + 1.1), drop: span(t, tForty - .15, tForty + .65), weeks: span(t, tTen - .1, tTen + .4), out: ch });
        K.source(ctx, 'YAHOO FINANCE · CLOSING PRICES · 30 SEP AND 11 DEC 2026', span(t, tNv, tNv + .5));
        ctx.restore();
      }
      // 4.17–4.19 the right column beside the disc
      lab(ctx, t, 'NOT EVERYTHING', 1290, 500, tEvery - .15, tSpread - .15, { size: 28, spacing: .26 });
      lab(ctx, t, 'ON A.I.', 1290, 542, tEvery + .15, tSpread - .15, { size: 28, col: CYAN.body, spacing: .26 });
      lab(ctx, t, 'THE WHOLE A.I. ECONOMY', 1290, 500, tWhole, tLock - .3, { size: 28, col: CYAN.body, spacing: .24 });
      lab(ctx, t, 'NOT SEVEN COMPANIES', 1290, 542, tNot, tLock - .3, { size: 28, spacing: .24 });
      lab(ctx, t, 'LOCKED', 1290, 500, tIn - .1, tAnd + .1, { size: 30, col: GOLD.lit, spacing: .3 });
      lab(ctx, t, 'NO PANIC SALES', 1290, 542, tPanic - .35, tAnd + .1, { size: 28, spacing: .26 });
      // 4.20–4.24 the build's labels
      const bo = 1 - span(t, tFor + .4, tFor + .9);
      lab(ctx, t, "DOESN'T DEPEND ON MARKETS", 960, 156, tDep - .1, tThen2 + .05, { size: 30, align: 'center', spacing: .3 });
      if (bo > 0) { ctx.save(); ctx.globalAlpha *= bo;
        const pk = span(t, tPay - .1, tPay + .4) * (1 - span(t, tTakes, tTakes + .5)), ak = span(t, tShare3 - .1, tShare3 + .4) * (1 - span(t, tThats + .2, tThats + .7));
        const pl = toScr(BUILD.sx - BUILD.sw / 2 - 26, BUILD.surf - 80), al = toScr(BUILD.dx + BUILD.dr * 1.25 + 22, BUILD.surf - 80);
        lab(ctx, t, 'PAYCHECKS', pl[0], pl[1], tThen2 + .2, null, { size: 26, col: mixHex(P.cream, GOLD.lit, pk), align: 'right', spacing: .26 });
        lab(ctx, t, 'A.I. SHARE', al[0], al[1], tThen2 + .45, null, { size: 26, col: mixHex(CYAN.body, GOLD.lit, ak), spacing: .26 });
        ctx.restore(); }
      lab(ctx, t, 'COVERED EITHER WAY', 960, 156, tCov - .05, tIf2 - .2, { size: 30, col: GOLD.lit, align: 'center', spacing: .3 });
      lab(ctx, t, 'IF A.I. DISAPPOINTS', 960, 156, tDis - .35, tIf3 - .25, { size: 30, align: 'center', spacing: .3 });
      lab(ctx, t, 'IF A.I. TAKES THE PAYCHECKS', 960, 156, tTakes - .4, tThats - .2, { size: 30, align: 'center', spacing: .3 });
      sayLine(ctx, t, [['Worth', tWorth], ['pushing', tPush, .95], ['for.', tFor]], 960, 146, 84, { align: 'center', out: 1 - span(t, tFor + .5, tFor + 1.0) });
    } };
  return [S8a, S8b];
}
