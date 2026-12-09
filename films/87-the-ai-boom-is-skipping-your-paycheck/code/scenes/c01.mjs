// Film 87 · c01 HOOK (H.01–H.23, LEAD; the quality bar for c02–c10, docs/BRIEF-builders.md).
// S1 'H.01' THE K OF LIGHT (thumbnail A: the K lies on the night plain, you at the knick) · A K-SHAPED SOCIETY
//    → the K stands up (H.02: the camera tilts up, the horizon sinks out of frame) · the arms fold into ONE point and split (H.03)
//    · upper arm climbs + owners, stocks / companies / machines, WHEN A.I. WINS, THEY WIN (H.04-H.06) · lower arm slides + pay stubs, you
//    (H.07-H.08) · RICH / POOR as two parallel lines that fork into a K: SAME ECONOMY · SAME TIME · TWO DIRECTIONS (H.09-H.10)
//    · the K lies down again, you at the knick: WHY IS A.I. SPLITTING US? CAN IT STILL BE STOPPED? (H.11)
//    carrier: IRIS out of the glow at the fork →
// S2 'H.12' THIS PAST SUMMER: the economy's line climbs, read-out GDP +4.3 %          carrier: PORTAL through the read-out box →
// S3 'H.13' PAYDAY: the kitchen table under one lamp, the envelope, THE PAY STUB · the number · a raise · a small one · PAY vs PRICES
//    carrier: PULL (the whole table picture shrinks into the small stub that hangs at the end of the lower arm in S4) →
// S4 'H.18' THE UPRIGHT K: the arm trembles, BENDS UPWARD (H.19) · the K becomes the left part of a chart: March, the widest gap (H.20)
//    · the lines run on and cross: November (H.21) · back to the K, ? under the bend (H.22) · you under the arm: BEND IT AGAIN (H.23)
// Hand-over to c02 (A.01 − .35 s): endK(ctx, t) = night ground + the upright K (bend .75, warm .55) + the ghost bend + you under the arm.
import * as K from '../lib/f87_kit.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV } = K;

// glowing polyline (charts drawn out of the K's arms)
function glowLine(ctx, pts, col, w, a = 1) {
  if (pts.length < 2 || a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(col, .16); ctx.lineWidth = w * 4.5; path(); ctx.stroke(); ctx.strokeStyle = rgba(col, .3); ctx.lineWidth = w * 2; path(); ctx.stroke();
  ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = col; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
}
const cutPts = (pts, u) => { u = clamp(u); if (u >= 1) return pts; const n = (pts.length - 1) * u, i = Math.floor(n), f = n - i, o = pts.slice(0, i + 1); if (i + 1 < pts.length) o.push([lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]); return o; };

// ---------------------------------------------------------------- the S4 K (also the hand-over picture to c02)
export const K4 = { geom: { climb: .12, slide: .12, bend: .75 }, warm: .55, view: { ...KV.upright, hy: 520 } };
export const stubAt = () => { const k = K.kProj(K4.view), g = K.kGeom({ climb: .12, slide: .12 }); const e = g.lower[g.lower.length - 1]; return k(e[0], e[1]); };
// the end state of c01 = the first frame of c02 (draw it as the first thing of c02's first shot, id 'A.01', pre .35)
export function endK(ctx, t, o = {}) {
  K.ground(ctx, t, { glow: [960, 520, 950, .45] });
  K.kLetter(ctx, t, { view: K4.view, geom: { ...K4.geom, bend: 1.05 }, upA: 0, stemA: 0, lowA: .22 + .06 * Math.sin(t * 2.1), glow: .35, warm: .8, dust: 0 });   // the ghost of a second bend
  const k = K.kLetter(ctx, t, { view: K4.view, geom: K4.geom, warm: K4.warm, fork: .35 });
  const p = k.low(.58); K.du(ctx, p[0] - 20, p[1] + 150 + K.drift(t, 1.5, 3), 112, { pose: 'look', look: .9 * (o.you ?? 1) });
  return k;
}

export default async function c01(Tm, R) {
  // ================================================================ S1 the K of light
  const tUp = R['H.02'] - .6, tDown = R['H.11'] - .25, tBack = R['H.09'] - .2;
  const viewAt = (t) => {
    const ground0 = { ...KV.ground, f: lerp(520, 560, sineIO(span(t, 0, tUp))), x: KV.ground.x + K.drift(t, .006, 1) };
    let v = K.kViewMix(ground0, KV.upright, sineIO(span(t, tUp, tUp + 2.3)));
    v.f *= lerp(1, .72, quartIO(span(t, tBack, tBack + 1.2)) * (1 - quartIO(span(t, tDown - 1.1, tDown - .2))));            // the K steps back for RICH / POOR
    const g1 = { ...KV.ground, f: lerp(560, 600, sineIO(span(t, tDown + 1.8, tDown + 7))), x: KV.ground.x + K.drift(t, .006, 1) };
    if (t > tDown) v = K.kViewMix(v, g1, sineIO(span(t, tDown, tDown + 2.4)));
    return v;
  };
  const forkAt = (t) => K.kProj(viewAt(t))(0, 0);
  const S1 = { id: 'H.01', out: { k: 'iris', lead: .7, dur: 1.5, c: (t) => { const F = forkAt(t); return [F[0], F[1], 28]; } },
    draw(ctx, t, s) {
      const V = viewAt(t), tilt = V.tilt;
      K.plain(ctx, t, { ...V, hy: lerp(KV.ground.hy, 1500, smooth(tilt)) }, { starA: 1 });
      if (tilt > .02) K.ground(ctx, t, { glow: [960, 560, 1000, .5 * smooth(tilt)], stars: 0, low: P.ind0 }), ctx.globalAlpha = 1;
      // H.03: the arms fold into the fork, then split apart on "split"
      const tF = s.r('H.03'), tS = s.w('split'), fold = quartIO(span(t, tF - .1, tF + .5)) * (1 - expoOut(span(t, tS - .05, tS + 1.1)));
      const tC = s.w('climbs'), tWin = s.w('wins'), tSl = s.w('slides');
      const climb = .12 * back(span(t, tC - .05, tC + .8)) + .07 * back(span(t, tWin, tWin + .7)), slide = .12 * back(span(t, tSl - .05, tSl + .8));
      const geom = { split: 1 - fold, up: 1 - .97 * fold, low: 1 - .97 * fold, climb, slide };
      const back9 = span(t, tBack, tBack + .8) * (1 - span(t, tDown - 1.1, tDown - .3));                                         // RICH/POOR phase: the K dims
      const k = K.kLetter(ctx, t, { view: V, geom, fork: .4 + .6 * bump(t, tF + .1, 1.3), a: 1 - .82 * back9, upA: 1, lowA: 1 });
      const out = 1 - span(t, s.b - .9, s.b - .4);
      // ---- you at the knick (ground views)
      const youG = (1 - span(tilt, .05, .3)); if (youG > 0) { ctx.save(); ctx.globalAlpha *= youG; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: t > tDown ? 'look' : 'stand', look: t > tDown ? .35 : 0 }); ctx.restore(); }
      // ---- H.01 title type
      const tK = s.w('K-shaped');
      const tu = span(t, tK - .2, tK + .4) * (1 - span(t, tUp - .4, tUp + .1));
      if (tu > 0) { const segs = [['A ', 0], ['K-shaped', .95], [' society', 0]], sz = 104, tot = segs.reduce((a, [w]) => a + K.measure(w, sz), 0); big(ctx, segs, W / 2 - tot / 2, 210, sz, tu); }
      // ---- upright phase: owners, icons, paychecks, you
      const up = tilt > .9 ? 1 - back9 : 0;
      if (up > 0) {
        ctx.save(); ctx.globalAlpha *= up;
        const tO = s.w('people who live off'), lu = span(t, tO - .1, tO + .5);
        [.42, .66, .9].forEach((f, i) => { const p = k.up(f), u = expoOut(span(t, tO + i * .14, tO + .5 + i * .14)); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; K.person(ctx, p[0] - 6, p[1] - 14 + (1 - u) * 20, 64, { pose: i === 1 ? 'look' : 'stand', dir: -1 }); ctx.restore(); } });
        const e = k.up(1); caps(ctx, 'THE UPPER ARM · LIVE OFF WHAT THEY OWN', e[0] + 34, e[1] + 6, lu, { size: 22, col: GOLD.lit });
        [['stock', 'Stocks', .3], ['company', 'companies', .56], ['machine', 'machines', .8]].forEach(([kind, w, f]) => {
          const tw = s.w(w), u = expoOut(span(t, tw - .08, tw + .45)); if (u <= 0) return; const p = k.up(f);
          K.icon87(ctx, kind, p[0] - 70, p[1] - 92 - (1 - u) * 30 + K.drift(t, 2, f * 9), 66, t, { a: u, think: kind === 'machine' ? bump(t, tWin - .1, .9) : 0 });
          if (kind === 'machine') K.halo(ctx, p[0] - 70, p[1] - 92, 120, .5 * bump(t, tWin - .1, 1), K.CYAN.body, K.CYAN.core);
        });
        const tw2 = s.w('When'); big(ctx, [['When A.I. wins,', 0]], 160, 300, 72, span(t, tw2 - .1, tw2 + .4)); big(ctx, [['they win.', .9]], 160, 392, 72, span(t, tWin + .15, tWin + .6));
        const lo = span(t, tSl + .1, tSl + .7), le = k.low(1);
        caps(ctx, 'THE LOWER ARM · LIVE ON A PAYCHECK', le[0] + 30, le[1] + 40, lo, { size: 22, col: BLUE.lit });
        [.34, .62, .88].forEach((f, i) => { const p = k.low(f), u = expoOut(span(t, tSl + .35 + i * .15, tSl + .9 + i * .15)); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= u; ctx.translate(p[0] + 10, p[1] + 34 + (1 - u) * 16); ctx.rotate(.08 * Math.sin(t * 1.3 + i)); ctx.fillStyle = K.PAPER.body; ctx.fillRect(-21, -13, 42, 27); ctx.fillStyle = rgba(K.PAPER.ink, .5); ctx.fillRect(-15, -6, 24, 3); ctx.fillRect(-15, 2, 16, 3); ctx.restore(); });
        const ty = s.w('you'), yu = expoOut(span(t, ty - .25, ty + .5));
        if (yu > 0) { const p = k.low(.55); K.halo(ctx, p[0], p[1] - 40, 160, .35 * yu, P.halo0, P.core1); ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, p[0] - 8, p[1] - 12, 96, { pose: 'stand' }); ctx.restore(); }
        ctx.restore();
      }
      // ---- H.09-H.10: RICH and POOR as two parallel lines, then one stem that forks
      if (back9 > 0) {
        ctx.save(); ctx.globalAlpha *= back9;
        const t9 = s.r('H.09'), t10 = s.r('H.10'), m = quartIO(span(t, s.w('something') - .1, s.w('something') + 1.1)), du9 = span(t, t9 - .1, t9 + 1.3);
        const par = [[[330, 410], [960, 360], [1590, 310]], [[330, 690], [960, 640], [1590, 590]]], kk = [[[330, 545], [880, 540], [1590, 300]], [[330, 545], [880, 540], [1590, 790]]];
        const lines = par.map((L, i) => L.map((p, j) => [lerp(p[0], kk[i][j][0], m), lerp(p[1], kk[i][j][1], m)]));
        const res = (L) => { const o = []; for (let j = 0; j < L.length - 1; j++) for (let q = 0; q < 20; q++) o.push([lerp(L[j][0], L[j + 1][0], q / 20), lerp(L[j][1], L[j + 1][1], q / 20)]); o.push(L[L.length - 1]); return o; };
        glowLine(ctx, cutPts(res(lines[0]), du9), GOLD.base, 7); glowLine(ctx, cutPts(res(lines[1]), du9), BLUE.lit, 7);
        const rl = 1 - m; caps(ctx, 'RICH', 330, 410 - 30, span(t, t9 + .3, t9 + .8) * rl, { size: 24, col: GOLD.lit }); caps(ctx, 'POOR', 330, 690 - 30, span(t, t9 + .5, t9 + 1) * rl, { size: 24, col: BLUE.lit });
        if (m > .2) K.halo(ctx, 880, 540, 120, .7 * span(m, .2, .6), P.halo0, P.core0);
        const seg = [['Same economy.', 'same economy'], ['Same time.', 'same time'], ['Two directions.', 'two directions']], sz = 60, gap = 34;
        const tot = seg.reduce((a, [w]) => a + K.measure(w, sz) + gap, -gap); let x = W / 2 - tot / 2;
        seg.forEach(([w, ph], i) => { const tw = s.w(ph); big(ctx, [[w, i === 2 ? .9 : 0]], x, 190, sz, span(t, tw - .1, tw + .4)); x += K.measure(w, sz) + gap; });
        ctx.restore();
      }
      // ---- H.11 the question, over the K on the ground
      const tq = s.w('splitting'), tst = s.w('stopped');
      big(ctx, [['Why is A.I. ', 0], ['splitting', .9], [' us?', 0]], W / 2, 170, 78, span(t, tq - .2, tq + .4) * out, { align: 'center' });
      big(ctx, 'Can it still be stopped?', W / 2, 262, 60, span(t, tst - .35, tst + .3) * out, { align: 'center' });
    } };

  // ================================================================ S2 this past summer
  const BOX = [1262, 236, 480, 270];
  const S2 = { id: 'H.12', out: { k: 'portal', lead: .45, dur: 1.15, win: BOX, radius: 16 },
    draw(ctx, t, s) {
      const a = s.a, tf = s.w('fastest');
      K.ground(ctx, t, { glow: [900, 600, 1000, .5] });
      const pts = []; for (let i = 0; i <= 60; i++) { const f = i / 60; pts.push([260 + f * 900, 780 - 420 * Math.pow(f, 2.1) - 30 * f + K.drift(t + f * 3, 2, 1)]); }
      const u = expoOut(span(t, a + .15, tf + .6));
      glowLine(ctx, cutPts(pts, u), GOLD.base, 7);
      const tip = cutPts(pts, u).at(-1); K.halo(ctx, tip[0], tip[1], 90, .8 * (1 - span(t, tf + .5, tf + 1.5)) + .3, GOLD.base, GOLD.core);
      caps(ctx, 'THE ECONOMY', 260, 820, span(t, a + .2, a + .8), { size: 22 });
      // the read-out box (the carrier into payday)
      const bu = expoOut(span(t, tf - .3, tf + .4)); if (bu > 0) {
        const [x, y, w, h] = BOX; ctx.save(); ctx.globalAlpha *= bu; ctx.translate(0, (1 - bu) * 30);
        ctx.fillStyle = rgba('#131c48', .92); ctx.beginPath(); ctx.roundRect(x, y, w, h, 16); ctx.fill(); ctx.strokeStyle = rgba(GOLD.lit, .55); ctx.lineWidth = 2; ctx.stroke();
        caps(ctx, 'GDP · Q3 2026 · ANNUALIZED', x + 36, y + 56, 1, { size: 20 });
        K.counter(ctx, t, { x: x + 34, y: y + 170, from: 0, to: 4.3, dec: 1, prefix: '+', suffix: ' %', size: 112, u: span(t, tf - .2, tf + 1.2), warm: .8 });
        caps(ctx, 'FASTEST PACE IN YEARS', x + 36, y + 226, span(t, tf + .2, tf + .8), { size: 20, col: GOLD.lit });
        ctx.restore();
      }
      K.source(ctx, 'BEA · 2ND ESTIMATE · 25 NOV 2026 · STAND 8 DEC 2026', span(t, tf, tf + .6));
    } };

  // ================================================================ S3 payday: the table, the lamp, the stub
  const ST = { x: 980, y: 520, w: 560 };
  const S3 = { id: 'H.13', out: { k: 'pull', lead: .9, dur: 2.2, win: (() => { const [x, y] = stubAt(); return [x - 80 + 10, y + 34 - 45, 160, 90]; })() },
    draw(ctx, t, s) {
      const a = s.a, tPay = s.w('payday'), tChk = s.w('check'), tR = s.w('raise'), tSm = s.w('small'), t17 = s.r('H.17'), tTw = s.w('twice');
      // the room: dark wall, the table edge, one lamp
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, P.night1], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.fillStyle = K.lin(ctx, 0, 620, 0, H, [[0, '#1d275a'], [1, '#0b1130']]); ctx.beginPath(); ctx.moveTo(-200, H + 50); ctx.lineTo(180, 620); ctx.lineTo(1740, 620); ctx.lineTo(2120, H + 50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(180, 618, 1560, 2);
      const lamp = .85 + .04 * Math.sin(t * 1.7) + .15 * span(t, a - .3, a + .6);
      K.lightCone(ctx, 960, 720, 640, lamp); K.halo(ctx, 960, 690, 700, .22 * lamp, P.halo0, P.core1);
      // zoom: in on the number (H.14-H.16), back out for the bars (H.17)
      const zin = sineIO(span(t, tChk - .3, tChk + 1.2)) * (1 - quartIO(span(t, t17 - .2, t17 + 1.1))), sx = lerp(0, -330, quartIO(span(t, t17 - .2, t17 + 1.1)));
      const fx = 1060, fy = 470, z = 1 + .55 * zin;
      ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx + sx * (1 / z), -fy);
      const eu = expoOut(span(t, tPay - .6, tPay + .4)), slideOut = expoOut(span(t, tPay + .15, tPay + 1.1));
      K.envelope(ctx, lerp(1500, 860, eu), 740 - 60 * slideOut, 360, { open: span(t, tPay - .1, tPay + .3), a: eu * (1 - .6 * slideOut), rot: -.05 });
      const gross = lerp(1213.8, 1232, expoOut(span(t, tR - .05, tR + .6))), fmt = (v) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      const r = K.payStub(ctx, t, { x: ST.x, y: lerp(640, ST.y, slideOut), w: ST.w, u: slideOut, sub: 'WEEKLY · TYPICAL FULL-TIME WORKER', rows: [['HOURS', '40.00'], ['GROSS PAY', fmt(gross), span(t, tChk - .1, tChk + .5)], ['TAXES', '−$188.20']], total: ['NET PAY', fmt(gross - 188.2)], rot: -.025 });
      // the raise: a + that shrinks into +1.5 %
      const row = r.rows[1]; if (row) {
        const pu = span(t, tR - .05, tR + .35), sm = sineIO(span(t, tSm - .1, tSm + .5));
        if (pu > 0) { const x = row.x + row.w + 34, y = row.y + row.h * .9; big(ctx, [['+', 1]], x, y + 10, lerp(120, 46, sm), pu * (1 - span(t, t17 + .4, t17 + .9))); big(ctx, [['1.5 %', .9]], x + 34, y, 46, span(t, tSm, tSm + .4) * (1 - span(t, t17 + .4, t17 + .9))); }
      }
      ctx.restore();
      // H.17: pay vs prices, the bars grow out of the stub
      const bu = span(t, t17 + .2, t17 + .9);
      if (bu > 0) {
        K.bars(ctx, t, { x: 1130, y: 330, w: 560, max: 4, h: 50, gap: 96, rows: [{ label: 'PAY', v: 1.5, text: '+1.5 %', col: BLUE.lit, u: span(t, s.w('typical') - .1, s.w('typical') + .9) }, { label: 'PRICES', v: 3.5, text: '+3.5 %', col: LOSS.hot, u: span(t, tTw - .4, tTw + .7) }] });
        caps(ctx, 'MORE THAN TWICE AS FAST', 1130, 640, span(t, tTw + .2, tTw + .8), { size: 22, col: LOSS.hot });
        K.source(ctx, 'MEDIAN WEEKLY EARNINGS, FULL-TIME · CPI-U · Q3 2026 VS. A YEAR EARLIER · BLS, 21 OCT 2026', bu);
      }
    } };

  // ================================================================ S4 the upright K: the bend, March → November, bend it again
  const S4 = { id: 'H.18', out: { k: 'cut' },
    draw(ctx, t, s) {
      const a = s.a, tB = s.w('bent upward'), tM = s.r('H.20'), tN = s.r('H.21'), tFl = s.w('flipped'), t22 = s.r('H.22'), t23 = s.r('H.23'), tAg = s.w('bend it');
      const ch = quartIO(span(t, tM - .2, tM + 1.1)) * (1 - quartIO(span(t, t22 - .3, t22 + .9)));     // chart phase
      const V = { ...K4.view, x: lerp(K4.view.x, 1.45, ch), f: lerp(K4.view.f, 1180, ch), hy: lerp(520, 470, ch) };
      const bendU = back(span(t, tB - .1, tB + 1.1)) * (1 - ch) , warm = K4.warm * Math.max(span(t, tB, tB + 1.2) * (1 - ch), span(t, t22, t22 + 1));
      const trem = .025 * Math.sin(t * 19) * span(t, a + .3, a + .7) * (1 - span(t, tB - .5, tB - .1));
      K.ground(ctx, t, { glow: [lerp(960, 760, ch), 520, 950, .45] });
      if (t > t23 - .3) K.kLetter(ctx, t, { view: V, geom: { ...K4.geom, bend: 1.05 }, upA: 0, stemA: 0, lowA: (.22 + .06 * Math.sin(t * 2.1)) * span(t, t23 - .3, t23 + .5), glow: .35, warm: .8, dust: 0 });
      const k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12 + trem, bend: K4.geom.bend * bendU }, warm, fork: .35 });
      // the stub hanging at the end of the lower arm (arrives with the pull from S3), leaves when the chart starts
      const sa = 1 - span(t, tM - .4, tM + .1); if (sa > 0) { const e = k.low(1); ctx.save(); ctx.globalAlpha *= sa; ctx.translate(e[0] + 10, e[1] + 34); ctx.rotate(-.03 + .05 * Math.sin(t * 1.1) + trem * 3); ctx.fillStyle = K.PAPER.body; ctx.fillRect(-80, -45, 160, 90); ctx.fillStyle = K.PAPER.ink; ctx.fillRect(-80, -45, 160, 14); ctx.fillStyle = rgba(K.PAPER.ink, .45); for (let i = 0; i < 3; i++) ctx.fillRect(-64, -16 + i * 17, i === 2 ? 70 : 110, 5); ctx.restore(); }
      if (bendU > 0 && ch < .5) { const p = k.low(.9); K.halo(ctx, p[0], p[1], 150, .5 * bump(t, tB, 1.4) + .12, GOLD.base, GOLD.core); }
      // ---- the chart out of the K (H.20-H.21): the arm ends are the March values, the lines run on and cross
      if (ch > 0) {
        ctx.save(); ctx.globalAlpha *= span(ch, .35, 1);
        const up = k.up(1), lo = k.low(1), xM = up[0], Y = (v) => lo[1] + (v - 1) * (up[1] - lo[1]) / 4.6, X = (m) => xM + (m - 3) * (1650 - xM) / 8;
        const top = [[3, 5.6], [7, 4.2], [10, 3.4], [11, 3.4]].map(([m, v]) => [X(m), Y(v)]), bot = [[3, 1.0], [7, 5.2], [10, 4.7], [11, 4.8]].map(([m, v]) => [X(m), Y(v)]);
        const lu = expoOut(span(t, tFl - .3, tFl + 2.6)), res = (L) => { const o = []; for (let j = 0; j < L.length - 1; j++) for (let q = 0; q < 16; q++) o.push([lerp(L[j][0], L[j + 1][0], q / 16), lerp(L[j][1], L[j + 1][1], q / 16)]); o.push(L.at(-1)); return o; };
        glowLine(ctx, cutPts(res(top), lu), GOLD.base, 6); glowLine(ctx, cutPts(res(bot), lu), K.armCol(.2 + .5 * lu).lit, 6);
        [top, bot].forEach((L, i) => L.forEach(([x, y], j) => { const k2 = j === 0 ? 1 : span(lu * 3, j - .15, j); if (k2 > 0) { ctx.fillStyle = i ? K.armCol(.3).lit : GOLD.lit; ctx.beginPath(); ctx.arc(x, y, 9 * expoOut(k2), 0, 7); ctx.fill(); } }));
        const tw = s.w('widest'), mu = span(t, tM + .2, tM + .7);
        // March labels + the bracket of the widest gap
        const ml = mu * (1 - span(t, tFl - .2, tFl + .3));
        caps(ctx, 'MARCH · TOP THIRD 5.6 %', xM + 26, up[1] - 18, ml, { size: 21, col: GOLD.lit }); caps(ctx, 'BOTTOM THIRD ~1 %', xM + 26, lo[1] + 40, ml, { size: 21, col: BLUE.lit });
        const bw = span(t, tw - .1, tw + .6) * (1 - span(t, tFl - .2, tFl + .3));
        if (bw > 0) { ctx.save(); ctx.strokeStyle = rgba(P.cream, .8 * bw); ctx.lineWidth = 2; ctx.setLineDash([6, 8]); ctx.beginPath(); ctx.moveTo(xM + 250, up[1]); ctx.lineTo(xM + 250, lerp(up[1], lo[1], expoOut(bw))); ctx.stroke(); ctx.restore(); big(ctx, [['Widest gap', .9]], xM + 280, (up[1] + lo[1]) / 2, 64, bw); caps(ctx, 'SINCE THE DATA BEGAN · 2015', xM + 284, (up[1] + lo[1]) / 2 + 44, bw, { size: 20 }); }
        // month labels and the November values
        [[3, 'MAR'], [7, 'JUL'], [10, 'OCT'], [11, 'NOV']].forEach(([m, l], j) => caps(ctx, l, X(m), Math.max(lo[1], Y(5.6)) + 66, j === 0 ? mu : span(lu * 3, j - .3, j), { size: 18, align: 'center' }));
        const nu = span(t, s.w('smallest') - .1, s.w('smallest') + .5); caps(ctx, 'BOTTOM 4.8 %', X(11) + 26, Y(4.8) - 12, nu, { size: 21, col: K.armCol(.6).lit }); caps(ctx, 'TOP 3.4 %', X(11) + 26, Y(3.4) + 34, span(t, s.w('biggest') - .1, s.w('biggest') + .5), { size: 21, col: GOLD.lit });
        caps(ctx, 'TAKE-HOME PAY GROWTH, YEAR OVER YEAR, BY INCOME THIRD', 160, 150, mu, { size: 20 });
        K.source(ctx, 'BANK OF AMERICA INSTITUTE · EMPLOYMENT REPORTS MAR–NOV 2026 · DOTS = REPORTED MONTHS', mu);
        ctx.restore();
      }
      // ---- H.22: ? under the bend · H.23: you under the arm, BEND IT AGAIN
      const qu = span(t, t22 + .4, t22 + 1) * (1 - span(t, t23 + .3, t23 + .9));
      if (qu > 0) { const p = k.low(.8); K.halo(ctx, p[0], p[1] + 120, 140, .4 * qu, GOLD.base, GOLD.core); big(ctx, [['?', .9]], p[0], p[1] + 170, 120, qu, { align: 'center' }); }
      const yu = expoOut(span(t, t23 - .2, t23 + .7)); if (yu > 0) { const p = k.low(.58); ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, p[0] - 20, p[1] + 150 + K.drift(t, 1.5, 3) + (1 - yu) * 20, 112, { pose: 'look', look: .9 * span(t, t23, t23 + .8) }); ctx.restore(); }
      big(ctx, [['Bend it ', 0], ['again.', .9]], 160, 330, 84, span(t, tAg - .1, tAg + .45) * (1 - span(t, s.b - .9, s.b - .45)));
    } };
  return [S1, S2, S3, S4];
}
