// Film 87 · c09 (N1) F.01–F.14: the solution starts. A.I. skips the paycheck → owners 88 % vs 0.6 % → everyone an owner → a share that
// pays, job or not → Alaska: the dividend, the fund, the 1976 lock. Facts: loesung/recherche-loesung-2026-12-09.md (§1.1, §1.2, §2.2).
// S1 'F.01' HARD CUT (mid-roll 3) from the gold ? of E.25 onto the CYAN MACHINE DISC at exactly the ?'s place and size (QMARK of c08);
//    the camera pulls back from the disc and the upright K is there: boxes of output pour out of the disc: GROWTH · NO EXTRA HOURS (F.01)
//    · they turn into a gold stream that flies just past your pay stub at the end of the lower arm: YOUR PAYCHECK · SKIPPED (F.02)
//    · and climbs the upper arm to the owners, who light up: THE OWNERS (F.03)          carrier: PORTAL into the owners →
// S2 'F.04' WHO OWNS THE STOCKS & FUNDS (outside retirement accounts): TOP 10 % bar fills to 88 % (counter) · BOTTOM 50 %: a rose
//    HAIRLINE, 0.6 % (F.05, the wow of the chunk's first half)                          carrier: PULL (the chart shrinks into the K's fork) →
// S3 'F.06' the K again: the machine does more of the work on the upper arm, the K opens wider: One thing stops the K (F.06)
//    · tiny figures on BOTH arms: gold share tokens spread from the owners to everyone on the lower arm: Everyone an owner (F.07)
//    · your token: YOUR SHARE · PAYS · JOB OR NOT (F.08)                               carrier: IRIS out of your token →
// S4 'F.09' the map ALASKA (snow-white outline), the token has become the pin          carrier: PORTAL into the pin →
// S5 'F.10' a snowy street in Alaska at dusk, you at your mailbox: October (F.10) · the envelope arrives, 45TH YEAR IN A ROW, $1,200
//    ($1,000 DIVIDEND + $200 ENERGY RELIEF, wow) (F.11) · Not for a job. For living there. Every mailbox on the street gets the same envelope
//    at once (F.12)                                                                    carrier: PORTAL into your envelope →
// S6 'F.13' the dividend diagram: OIL MONEY → THE FUND (a round vault door) → DIVIDEND → every resident the same (F.13) · 1976 · the vote
//    YES 75,588 · NO 38,518 (≈ 2 : 1) · AT LEAST 25 % OF OIL ROYALTIES · the vault locks: LOCKED IN · FOR GOOD (F.14) · everything else
//    leaves, the vault shrinks into the FUND coin and the shot ENDS on exactly seamFund(ctx, t) (`out: cut`; c10 F.15 starts on it).
import * as K from '../lib/f87_kit.mjs';
import { seamFund, FUND } from '../lib/f87_seams.mjs';
import { QMARK } from './c08.mjs';
import { glowLine, curve, cam, camRect, miniStub, card } from '../lib/f87_b3.mjs';
import { alaska, akProj, ANCHORAGE, snowStreet, streetLayout, snow, derrick, vault, token, flowAlong, count } from '../lib/f87_n1.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV, CYAN } = K;

// ---------------------------------------------------------------- the upright K of c09 (S1 and S3): fork at (640, 480)
const VK = { ...KV.upright, hy: 480, f: 1450, x: 1.324 };
const PJ = K.kProj(VK);
const atF = (pts, f) => { f = clamp(f); const n = (pts.length - 1) * f, i = Math.min(pts.length - 2, Math.floor(n)), g = n - i; return [lerp(pts[i][0], pts[i + 1][0], g), lerp(pts[i][1], pts[i + 1][1], g)]; };
const kAt = (geom) => { const g = K.kGeom(geom); return { up: (f) => PJ(...atF(g.upper, f)), low: (f) => PJ(...atF(g.lower, f)), F: PJ(0, 0) }; };
const G0 = { climb: .12, slide: .12 };
// the machine disc of S1: at the cut it sits exactly on the ? of E.25 (centre of the glyph, drifted as in c08) with the ?'s size
const MC = { x: QMARK.x, y: 490 }, MR = 41, Z0 = 2.2;   // MR · Z0 ≈ 90 px = half the height of the ? glyph
const ownersAt = (k) => [.6, .76, .91].map((f) => k.up(f));

export default async function c09(Tm, R) {
  // ================================================================ S1 the machine → growth → the gold stream skips the stub → the owners
  const camS1 = (t, s) => { const e = .12 * span(t, s.a, s.a + 3.9) + .88 * sineIO(span(t, s.a + .05, s.a + 3.9)); return { z: lerp(Z0, 1, e) * (1 + .02 * sineIO(span(t, s.a + 3.9, s.b + 1))), e }; };
  const k1 = kAt(G0), END1 = k1.low(1), STUB = [END1[0] + 34, END1[1] + 44];
  const UP1 = [];   // the stream rides the upper arm from its middle to the owners
  for (let i = 0; i <= 6; i++) { const p = k1.up(lerp(.55, .88, i / 6)); UP1.push([p[0] + 18, p[1] + 16]); }   // along the arm's underside
  // out of the disc, down past the stub (it just misses it), up through the open space right of the K, then along the upper arm
  const PATH1 = curve([[MC.x - MR, MC.y + 12], [1280, 640], [1110, 760], [STUB[0] + 60, STUB[1] - 66], [1050, 650], [1040, 480], [930, 400], ...UP1], 14);
  const S1 = { id: 'F.01',
    out: { k: 'portal', lead: .45, dur: 1.45, radius: 10, fadeTo: .45, win: (t, s) => { const c = camS1(t, s), o = ownersAt(k1)[1]; return camRect([o[0] - 170, o[1] - 150, 340, 190], MC.x, MC.y, c.z); } },
    draw(ctx, t, s) {
      const a = s.a, tGr = s.w('growth'), tNo = s.w('no extra hours'), tSk = s.w('skip'), tPc = s.w('paycheck'), tGo = s.w('goes first'), tOw = s.w('owners');
      K.ground(ctx, t, { glow: [900, 480, 950, .45] });   // the same ground as c08 S5: across the hard cut only the K and the ? change
      const c = camS1(t, s);
      ctx.save(); cam(ctx, MC.x, MC.y, c.z);
      const kk = K.kLetter(ctx, t, { view: VK, geom: G0, fork: .35 });
      // the owners on the upper arm (dim silhouettes; they light up when the stream arrives)
      ownersAt(kk).forEach((p, i) => { const l = expoOut(span(t, tGo + .3 + i * .12, tGo + .9 + i * .12)); if (l > 0) K.halo(ctx, p[0], p[1] - 40, 90, .5 * l, GOLD.base, GOLD.core); K.person(ctx, p[0] - 4, p[1] - 14, 84, { pose: i === 1 ? 'look' : 'stand', dir: -1, look: .3 * l, rim: mixHex(P.blue0, GOLD.lit, l) }); });
      // your pay stub at the end of the lower arm
      miniStub(ctx, t, STUB[0], STUB[1], 112, { seed: 2 });
      // the stream: boxes of output out of the disc, then gold value; it flies past the stub and climbs to the owners
      const head = .2 * sineIO(span(t, tGr - .15, tNo + .5)) + .3 * sineIO(span(t, tSk - .35, tPc + .25)) + .5 * sineIO(span(t, tGo - .1, tOw - .05));
      if (head > 0) {
        const col = (f) => mixHex(CYAN.core, GOLD.base, span(f, .1, .3));
        glowLine(ctx, PATH1.slice(0, Math.max(2, Math.round(head * (PATH1.length - 1)) + 1)), GOLD.base, 2, .28 * span(head, .15, .4));
        flowAlong(ctx, t, PATH1, Math.min(head, .3), 70, .16, { box: true, size: 11, colAt: col, seed: 11 });
        flowAlong(ctx, t, PATH1, head, 130, .16, { from: .2, size: 8, col: GOLD.base, seed: 12 });
      }
      K.machine(ctx, MC.x, MC.y, MR, t, { think: .35 + .5 * bump(t, tGr - .2, 1.6) });
      ctx.restore();
      // type (screen space)
      const out1 = 1 - span(t, tGo - .2, tGo + .3);
      caps(ctx, 'GROWTH', 1600, 300, span(t, tGr - .1, tGr + .4) * out1, { size: 26, col: P.cream });
      caps(ctx, 'NO EXTRA HOURS', 1600, 338, span(t, tNo - .1, tNo + .4) * out1, { size: 22 });
      const sp = [MC.x + (STUB[0] - MC.x) * c.z, MC.y + (STUB[1] - MC.y) * c.z];
      caps(ctx, 'YOUR PAYCHECK', sp[0] + 78, sp[1] - 2, span(t, tPc - .15, tPc + .35), { size: 21, col: BLUE.lit });
      caps(ctx, 'SKIPPED', sp[0] + 78, sp[1] + 28, span(t, tPc + .2, tPc + .7), { size: 21, col: P.cream });
      const o = ownersAt(k1)[2], op = [MC.x + (o[0] - MC.x) * c.z, MC.y + (o[1] - MC.y) * c.z];
      caps(ctx, 'THE OWNERS', op[0] + 46, op[1] - 30, span(t, tOw - .15, tOw + .35), { size: 22, col: GOLD.lit });
    } };

  // ================================================================ S2 who owns the stocks & funds
  const BX = 300, BW = 1200, BH = 64, Y1 = 440, Y2 = 650;
  const S2 = { id: 'F.04', pre: .25,
    out: { k: 'pull', lead: .35, dur: 1.45, radius: 12, win: () => { const F = PJ(0, 0); return [F[0] - 120, F[1] - 68, 240, 135]; } },
    draw(ctx, t, s) {
      const a = s.a, tTop = s.w('top ten percent'), tNi = s.w('ninety'), tSt = s.w('stocks'), tBo = s.w('bottom half'), tOne = s.w('one percent');
      K.ground(ctx, t, { glow: [900, 520, 1000, .45] });
      const gu = span(t, a, s.b + .5);   // a slow truck right-to-left + push across the whole chart: never still
      ctx.save(); cam(ctx, 860, 520, 1 + .05 * sineIO(gu) + .004 * (t - a), 46 - 92 * sineIO(gu));
      const track = (y, u) => { if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.fillStyle = rgba(INK.sub, .07); ctx.strokeStyle = rgba(INK.sub, .22); ctx.lineWidth = 1.5; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.roundRect(BX, y, BW * sineIO(u), BH, 8); ctx.fill(); ctx.stroke(); ctx.restore(); };
      // TOP 10 %
      track(Y1, span(t, tTop - .2, tTop + .6));
      caps(ctx, 'TOP 10 % OF HOUSEHOLDS', BX, Y1 - 22, span(t, tTop - .1, tTop + .4), { size: 24, col: GOLD.lit });
      const u1 = span(t, tNi - .3, tNi + .9), w1 = BW * .881 * expoOut(u1);
      if (u1 > 0) { ctx.fillStyle = K.lin(ctx, BX, 0, BX + w1, 0, [[0, mixHex(GOLD.base, P.night1, .4)], [1, GOLD.base]]); ctx.beginPath(); ctx.roundRect(BX, Y1, Math.max(4, w1), BH, 8); ctx.fill(); K.halo(ctx, BX + w1, Y1 + BH / 2, 110, .4 * u1, GOLD.base, GOLD.core); }
      const gone = 1 - span(t, s.b + .2, s.b + .75);   // serif type sinks out while the pull fades the chart (its glow ignores alpha)
      count(ctx, t, { x: BX + w1 + 30, y: Y1 + BH - 2, size: 84, from: 0, to: 88, u: u1, k: gone, suffix: ' %', warm: .9 });
      // BOTTOM 50 %: a hairline
      track(Y2, span(t, tBo - .25, tBo + .55));
      caps(ctx, 'BOTTOM 50 % OF HOUSEHOLDS', BX, Y2 - 22, span(t, tBo - .1, tBo + .4), { size: 24, col: BLUE.lit });
      const u2 = span(t, tOne - .35, tOne + .25), w2 = BW * .006 * expoOut(u2);
      if (u2 > 0) {
        ctx.fillStyle = LOSS.hot; ctx.fillRect(BX, Y2, Math.max(1.5, w2), BH);
        const pu = .5 + .5 * Math.sin((t - tOne) * 3.2); K.halo(ctx, BX + w2 / 2, Y2 + BH / 2, 70 + 14 * pu, (.55 + .15 * pu) * u2, LOSS.hot, '#ffe3ea');
        ctx.save(); ctx.strokeStyle = rgba(LOSS.hot, .75 * u2); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(BX + w2 / 2, Y2 + BH / 2, 58 + 6 * pu, 0, 7); ctx.stroke(); ctx.restore();
      }
      big(ctx, '0.6 %', BX + 110, Y2 + BH - 2, 84, span(t, tOne - .1, tOne + .4) * gone, { col: LOSS.hot });
      ctx.restore();
      caps(ctx, 'STOCKS & FUNDS · OUTSIDE RETIREMENT ACCOUNTS', BX, 300, span(t, tSt - .15, tSt + .4), { size: 24, col: P.cream });
      K.source(ctx, 'FEDERAL RESERVE · DISTRIBUTIONAL FINANCIAL ACCOUNTS · Q2 2026', span(t, tNi, tNi + .5));
    } };

  // ================================================================ S3 the K again: one thing stops it · everyone an owner · your share pays
  const geom3 = (t) => { const u = back(span(t, R['F.06'] + 1.3, R['F.06'] + 2.3)); return { climb: .12 + .08 * u, slide: .12 + .07 * u }; };
  const youAt = (t) => kAt(geom3(t)).low(.55);
  const camS3 = (t, s) => { const y = youAt(t), m = sineIO(span(t, s.r('F.08') - .1, s.r('F.08') + 2.8)); return { fx: y[0], fy: y[1] - 80, z: 1 + .01 * (t - s.a) + .3 * m, dx: -9 * (t - s.a) * (1 - m) }; };
  const tokS3 = (t, s) => { const y = youAt(t); return [y[0], y[1] - 112]; };
  const S3 = { id: 'F.06',
    out: { k: 'iris', lead: .55, dur: 1.5, c: (t, s) => { const c = camS3(t, s), p = tokS3(t, s); return [c.fx + c.dx + (p[0] - c.fx) * c.z, c.fy + (p[1] - c.fy) * c.z, 16 * c.z]; } },
    draw(ctx, t, s) {
      const a = s.a, tMo = s.w('does more'), tOne = s.w('only one thing'), tEv = s.w('everyone'), tOw = s.w('owner'), tSh = s.w('share'), tPa = s.w('pays'), tJo = s.w('job or not');
      K.ground(ctx, t, { glow: [800, 480, 980, .45] });
      const c = camS3(t, s); ctx.save(); cam(ctx, c.fx, c.fy, c.z, c.dx);
      const g = geom3(t), tw = .006 * Math.sin(t * 40) * bump(t, tMo - .25, .3);   // the arms tremble before they open
      const warm = .22 * span(t, tOw - .2, tOw + 1);
      const k = K.kLetter(ctx, t, { view: VK, geom: { climb: g.climb + tw, slide: g.slide + tw }, fork: .35, warm });
      // the machine does more of the work: boxes onto the upper arm
      const M3 = [1530, 215], th = bump(t, tMo - .2, 2.4);
      const pth = curve([[M3[0] - 42, M3[1] - 6], [1250, 140], [k.up(.95)[0] + 34, k.up(.95)[1] - 34]], 14);
      flowAlong(ctx, t, pth, span(t, tMo - .2, tMo + .6) * (1 - span(t, tEv, tEv + .8)), 14, .35, { box: true, size: 10, col: CYAN.core, seed: 31 });
      K.machine(ctx, M3[0], M3[1], 40, t, { think: .3 + .7 * th });
      // the people on both arms
      const ups = [.42, .66, .9].map((f) => k.up(f)), lows = [.28, .8].map((f) => k.low(f)), you = k.low(.55);
      ups.forEach((p, i) => { K.person(ctx, p[0] - 4, p[1] - 14, 62, { dir: -1, rim: GOLD.lit }); token(ctx, p[0] + 2, p[1] - 92, 9, 1, { glow: .6 }); });
      lows.forEach((p, i) => K.person(ctx, p[0] - 2, p[1] - 12, 62, { pose: 'stand', dir: i ? -1 : 1, look: .2 }));
      K.du(ctx, you[0] - 2, you[1] - 12, 68, { pose: t > tEv ? 'look' : 'stand', look: .4 * span(t, tEv, tEv + .8) });
      // F.07: the owners' gold spreads: a token flies from the upper arm to everyone on the lower arm
      const dest = [lows[0], you, lows[1]].map((p) => [p[0], p[1] - 98]);
      dest.forEach(([dx, dy], i) => {
        const src = ups[i], t0 = tEv - .05 + i * .14, u = span(t, t0, t0 + .9); if (u <= 0) return; const e = quartIO(u);
        const x = lerp(src[0] + 2, dx, e), y = lerp(src[1] - 92, dy, e) - Math.sin(Math.PI * e) * 120;
        token(ctx, x, y, 9, 1, { glow: .6 + .6 * bump(u, .85, .3) });
      });
      // F.08: your token: a share that pays
      const p = tokS3(t, s), gu = span(t, tSh - .1, tSh + .5);
      if (gu > 0) token(ctx, p[0], p[1], 9 + 7 * expoOut(gu), 1, { glow: 1 + .6 * bump(t, tSh, 1) });
      const cu = span(t, tPa - .15, tPa + .55);
      if (cu > 0) { const ce = expoOut(cu); glowLine(ctx, [[p[0] + 18, p[1]], [p[0] + lerp(18, 70, ce), p[1] - 18 * ce]], GOLD.base, 1.5, .6 * cu); card(ctx, t, p[0] + 170, p[1] - 30, 200, 84, 'YOUR SHARE', cu, { sub: 'PAYS', size: 22, glow: .5, seed: 3, rot: -.02 }); }
      ctx.restore();
      // type
      const s6 = span(t, tOne - .1, tOne + .4) * (1 - span(t, tEv - .35, tEv - .05));
      big(ctx, [['One thing stops the ', 0], ['K', .9]], 1010, 345, 62, s6);
      big(ctx, [['Everyone an ', 0], ['owner.', .9]], 1010, 345, 62, span(t, tEv - .1, tEv + .45));
      caps(ctx, 'PAYS · JOB OR NOT', 1014, 400, span(t, tJo - .15, tJo + .35), { size: 24, col: P.cream });
    } };

  // ================================================================ S4 the map ALASKA, your token is the pin
  const MAPC = [960, 470], MAPW = 820;
  const PIN = akProj(MAPC[0], MAPC[1], MAPW)(...ANCHORAGE);
  const camS4 = (t, s) => 1 + .1 * sineIO(span(t, s.a, s.b + .6)) + .01 * (t - s.a);
  const S4 = { id: 'F.09', pre: .3,
    out: { k: 'portal', lead: .45, dur: 1.7, radius: 8, fadeTo: .6, win: (t, s) => camRect([PIN[0] - 200, PIN[1] - 112, 400, 225], PIN[0], PIN[1], camS4(t, s)) },
    draw(ctx, t, s) {
      const a = s.a, tEx = s.w('already exists');
      K.ground(ctx, t, { glow: [960, 470, 950, .45] });
      ctx.save(); cam(ctx, PIN[0], PIN[1], camS4(t, s));
      alaska(ctx, t, MAPC[0], MAPC[1], MAPW, { u: span(t, a + .25, a + 1.75), glow: .5 });
      K.pin(ctx, t, PIN[0], PIN[1], span(t, tEx - .5, tEx + .3), 'ALASKA', { size: 28, dx: 26, dy: 10 });
      if (t > tEx - .5) token(ctx, PIN[0], PIN[1] - (1 - expoOut(span(t, tEx - .5, tEx + .3))) * 40, 9, 1, { glow: .7 });
      ctx.restore();
      snow(ctx, t, 90, [0, -20, W, H + 40], { a: .45 * span(t, a + .4, a + 1.4), seed: 62 });
    } };

  // ================================================================ S5 a snowy street in Alaska at dusk: October · the payment · the same for every neighbour
  const SY = 690, YOU = 3, LAY = streetLayout({ y: SY, n: 8, seed: 77 }), MB = LAY[YOU].mail;
  const camS5 = (t, s) => {
    const mIn = sineIO(span(t, s.r('F.11') - .1, s.r('F.11') + 2.2)), mOut = sineIO(span(t, s.r('F.12') - .15, s.r('F.12') + 2.4)), m = mIn * (1 - mOut);
    return { z: lerp(1 + .014 * (t - s.a) - .07 * mOut, 1.15, m), dx: (560 - MB[0]) * m - 7 * (t - s.a) * (1 - m), dy: (720 - MB[1]) * m };
  };
  const envAt = (t, s) => { const tT = s.w('this time'), u = span(t, tT - .1, tT + .7), e = sineIO(u); return { x: lerp(MB[0] - 4, MB[0] - 64, e), y: lerp(MB[1] - 4, MB[1] - 96, e) + 4 * Math.sin(t * 1.4), open: span(t, tT + .4, tT + 1), u }; };
  const S5 = { id: 'F.10',
    out: { k: 'portal', lead: .5, dur: 1.6, radius: 6, fadeTo: .6, win: (t, s) => { const c = camS5(t, s), e = envAt(t, s); return camRect([e.x - 160, e.y - 90, 320, 180], MB[0], MB[1], c.z, c.dx, c.dy); } },
    draw(ctx, t, s) {
      const a = s.a, tOc = s.w('October'), tAr = s.w('payment arrives'), t45 = s.w('forty-fifth'), tRow = s.w('year in a row'), tTw = s.w('twelve hundred'), tNot = s.w('not for a job'), tLi = s.w('living there'), tNe = s.w('your neighbors');
      const c = camS5(t, s);
      ctx.save(); cam(ctx, MB[0], MB[1], c.z, c.dx, c.dy);
      const arrived = span(t, tAr + .35, tAr + .5), e = envAt(t, s);
      snowStreet(ctx, t, { y: SY, n: 8, seed: 77,
        env: (i) => (i === YOU ? arrived * (1 - span(e.u, 0, .05)) : span(t, tNe - .15, tNe + .3)),
        glint: (i) => (i === YOU ? bump(t, tAr + .35, .9) : bump(t, tNe + .1, 1.1)) });
      // the envelope flies in along an arc and drops into your mailbox
      const fu = span(t, tAr - .45, tAr + .45);
      if (fu > 0 && fu < 1) { const q = sineIO(fu), x = lerp(MB[0] + 760, MB[0] - 4, q), y = lerp(MB[1] - 520, MB[1] - 56, q) - Math.sin(Math.PI * q) * 90; K.envelope(ctx, x, y, 44, { rot: -.6 * (1 - q) - .12 }); }
      // you at your mailbox; you take the envelope out and it opens: the cheque
      K.du(ctx, MB[0] - 92, SY + 46, 122, { pose: e.u > 0 && e.u < 1 ? 'reach' : 'look', look: .25 + .35 * arrived, dir: 1 });
      if (e.u > 0) {
        if (e.open > 0) { ctx.save(); const ch = expoOut(e.open); ctx.fillStyle = K.PAPER.lit; ctx.translate(e.x, e.y - 22 * ch); ctx.rotate(-.06); ctx.fillRect(-30, -14, 60, 26); ctx.fillStyle = rgba(K.PAPER.mark, .9); ctx.fillRect(-24, -6, 34, 6); ctx.restore(); K.halo(ctx, e.x, e.y - 20, 90, .5 * ch, GOLD.base, GOLD.core); }
        K.envelope(ctx, e.x, e.y, 64, { open: e.open, rot: -.05, window: false });
      }
      ctx.restore();
      snow(ctx, t, 140, [0, -20, W, H + 40], { a: .7, seed: 63 });
      // type (screen space, over the sky)
      big(ctx, 'October', W / 2, 205, 96, span(t, tOc - .12, tOc + .4) * (1 - span(t, t45 - .45, t45 - .15)), { align: 'center' });
      const f11 = 1 - span(t, tNot - .4, tNot - .05);
      count(ctx, t, { x: 1110, y: 220, size: 110, from: 1, to: 45, u: span(t, t45 - .1, tRow + .1), k: f11, suffix: 'th', warm: 0 });
      caps(ctx, 'YEAR IN A ROW', 1116, 266, span(t, tRow - .1, tRow + .4) * f11, { size: 24, col: P.cream });
      count(ctx, t, { x: 1110, y: 388, size: 124, from: 0, to: 1200, u: span(t, tTw - .1, tTw + 1), k: f11, prefix: '$', warm: .9 });
      caps(ctx, '$1,000 DIVIDEND + $200 ENERGY RELIEF', 1116, 432, span(t, tTw + .6, tTw + 1.1) * f11, { size: 20 });
      K.source(ctx, 'ALASKA DEPARTMENT OF REVENUE · SEP 2026', span(t, tTw, tTw + .5) * f11);
      big(ctx, 'Not for a job.', W / 2, 190, 72, span(t, tNot - .1, tNot + .4), { align: 'center' });
      big(ctx, [['For ', 0], ['living there.', .9]], W / 2, 282, 72, span(t, tLi - .2, tLi + .3), { align: 'center' });
      caps(ctx, 'EVERY NEIGHBOUR · THE SAME', W / 2, 344, span(t, tNe - .05, tNe + .4), { size: 24, align: 'center', col: P.cream });
    } };

  // ================================================================ S6 the dividend diagram → 1976 → the lock → the FUND coin (seamFund)
  const VC = [FUND.x, FUND.y], DER = [330, 650];
  const LEFT = curve([[DER[0] + 50, DER[1] - 236], [560, 380], [760, 420], [VC[0] - 140, VC[1]]], 14);
  const RIGHT = curve([[VC[0] + 150, VC[1]], [1180, 470], [1330, 480]], 14);
  const S6 = { id: 'F.13', pre: .2, out: { k: 'cut' },
    draw(ctx, t, s) {
      const tEnd = s.b - .09, tDiv = s.w('dividend'), tSh = s.w('your share'), tFu = s.w('fund'), tBe = s.w('before the big'), tVo = s.w('voted'), tTwo = s.w('two to one'), tLo = s.w('lock'), tOil = s.w('oil money'), tGood = s.w('for good');
      if (t >= tEnd) { seamFund(ctx, t); return; }
      const lv = sineIO(span(t, tGood + .15, tEnd - .05)), sh = quartIO(span(t, tGood + .15, tEnd)), keep = 1 - lv;
      K.ground(ctx, t, { glow: [960, 470, 900, .42] });
      ctx.save(); cam(ctx, VC[0], VC[1], 1 + .03 * sineIO(span(t, s.a, tVo)) * (1 - sineIO(span(t, tGood - .4, tEnd))));
      // left: OIL MONEY flows into the fund
      ctx.save(); ctx.globalAlpha *= keep; ctx.translate(-220 * lv, 0);
      derrick(ctx, t, DER[0], DER[1], 240, { glow: .5 + .5 * bump(t, tOil - .1, 1.2) });
      caps(ctx, 'OIL MONEY', DER[0], DER[1] + 48, span(t, s.a + .5, s.a + 1), { size: 22, align: 'center', col: P.cream });
      const lk = span(t, tLo - .1, tLo + .5);
      glowLine(ctx, LEFT, GOLD.base, 2, .22 + .2 * lk);
      flowAlong(ctx, t, LEFT, 1, 26 + 0, .3 + .1 * lk, { size: 7 + 2 * lk, seed: 41 });
      caps(ctx, 'AT LEAST 25 % OF OIL ROYALTIES', 600, 340, span(t, tOil - .15, tOil + .35), { size: 21, align: 'center', col: GOLD.lit });
      ctx.restore();
      // right: DIVIDEND → every resident the same (leaves when the vote comes in)
      const r1 = sineIO(span(t, tVo - .5, tVo + .1)), ra = 1 - r1;
      if (ra > 0) {
        ctx.save(); ctx.globalAlpha *= ra; ctx.translate(240 * r1, 0);
        const hd = span(t, tDiv - .1, tDiv + .6);
        glowLine(ctx, RIGHT, GOLD.base, 2, .3 * hd); flowAlong(ctx, t, RIGHT, hd, 16, .45, { size: 7, seed: 42 });
        caps(ctx, 'DIVIDEND', 1262, 432, span(t, tDiv - .1, tDiv + .4), { size: 22, align: 'center', col: GOLD.lit });
        K.dotGrid(ctx, t, { x: 1400, y: 380, cols: 5, rows: 4, gap: 70, r: 15, n: 20, kind: 'person', u: span(t, tDiv, tDiv + .8), litU: span(t, tSh - .1, tSh + .7), on: GOLD.base });
        caps(ctx, 'EVERY RESIDENT · THE SAME', 1540, 690, span(t, tSh + .2, tSh + .7), { size: 20, align: 'center', col: P.cream });
        ctx.restore();
      }
      // F.14: 1976 · the vote
      ctx.save(); ctx.globalAlpha *= keep;
      big(ctx, '1976', VC[0], 215, 104, span(t, tBe - .1, tBe + .45) * keep, { align: 'center' });
      const vu = span(t, tVo - .05, tVo + .5);
      if (vu > 0) {
        ctx.translate(220 * lv, 0);
        const bx = 1250, max = 380, rows = [['YES', 75588, '75,588', GOLD.base, 0], ['NO', 38518, '38,518', mixHex(BLUE.base, '#7f93d6', .35), .18]];
        rows.forEach(([lab, v, txt, col, dl], i) => {
          const y = 430 + i * 112, u = span(t, tVo - .05 + dl, tVo + .65 + dl), w = max * v / 75588 * expoOut(u); if (u <= 0) return;
          caps(ctx, lab, bx, y - 16, span(u, 0, .4), { size: 22, col: i ? BLUE.lit : GOLD.lit });
          ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(bx, y, Math.max(4, w), 46, 6); ctx.fill(); if (!i) K.halo(ctx, bx + w, y + 23, 70, .3 * u, GOLD.base, GOLD.core);
          big(ctx, txt, bx + w + 22, y + 40, 44, span(u, .5, 1) * keep);
        });
        caps(ctx, '≈ 2 : 1', bx, 690, span(t, tTwo - .1, tTwo + .4), { size: 26, col: P.cream });
      }
      ctx.restore();
      // the fund: the vault door (locks on "lock", the last turn on "for good"), then it shrinks into the FUND coin
      const bolts = expoOut(span(t, tLo - .05, tLo + .45)), turn = -.08 * bump(t, tLo - .35, .3) + 1.05 * sineIO(span(t, tLo - .05, tLo + .55)) + .5 * back(span(t, tGood - .1, tGood + .45));
      const vr = lerp(150, FUND.r, sh);
      vault(ctx, t, VC[0], VC[1], vr, { detail: 1 - sineIO(span(t, tGood + .25, tEnd - .02)), bolts, turn, flash: bump(t, tGood - .05, .7) });
      ctx.save(); ctx.globalAlpha *= keep;
      caps(ctx, 'THE FUND', VC[0], VC[1] + 222, span(t, tFu - .15, tFu + .35) * (1 - span(t, tLo - .3, tLo)), { size: 24, align: 'center', col: P.cream });
      caps(ctx, 'LOCKED IN · FOR GOOD', VC[0], VC[1] + 222, span(t, tLo, tLo + .45), { size: 24, align: 'center', col: GOLD.lit });
      ctx.restore();
      ctx.restore();
      K.source(ctx, 'ALASKA PERMANENT FUND CORPORATION · HISTORY', span(t, tVo, tVo + .5) * keep);
    } };

  return [S1, S2, S3, S4, S5, S6];
}
