// Film 87 · c10 (B3) G.01–T.09 + END: the two answers, A K-SHAPED SOCIETY, move the paycheck, subscribe, the course, next payday, the end.
// S1 'G.01' ANCHOR: the K of light on the ground, you at the knick: WHY?                     carrier: IRIS out of the glow at the fork →
// S2 'G.02' the upright K (one object through 50 s, it changes per sentence):
//    G.02 the gold stream sweeps past your pay stub without touching it (GROWTH · NO EXTRA HOURS) · G.03 data centres build on the upper
//    arm, a bill flies down to your house on the lower arm · G.04 the machine thinks, threads pull the lower arm harder (the old arm stays
//    as a ghost: the gap widens) · G.05 you at the knick · G.06 you start to walk · G.07 the threads let go, the arm BENDS: 2026 · WHERE
//    IT GIVES · G.08 ANCHOR: the K lies down (thumbnail view): A K-SHAPED SOCIETY · G.09 it stands up again, the stub at the arm's end, the
//    arm lifts a little · G.10 (wow) you lift the stub, the lower arm rises and warms to gold · T.01 both arms gold, the K steps left, the
//    quiet mark THE GOOD TAKEOFF · T.02 light runs from the upper into the lower arm, the stubs on it light up · T.03 SUBSCRIBE lights once
//    · T.04-T.06 LEARN HOW THESE FILMS ARE MADE · SOON · WAITLIST · PINNED COMMENT        carrier: PORTAL into the stub at the arm's end →
// S3 'T.07' the kitchen table under the lamp (H.13), the stub, your hand at the number · T.08 close on the number
//    carrier: PULL (the table shrinks into the stub at the end of the lower arm) →
// S4 'T.09' ANCHOR: pull back from the stub, the whole K in view, you · END the K at dawn on the left, right half free, calm to the end.
import * as K from '../lib/f87_kit.mjs';
import { glowLine, curve, cam, miniStub, dawn, hand } from '../lib/f87_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, smooth, sineIO, quartIO, expoOut, back, bump, T, big, caps, GOLD, BLUE, LOSS, INK, KV, PAPER, CYAN } = K;

const VU = { ...KV.upright, hy: 470 };                     // the upright K of c10
const youG = (ctx, k, look, a = 1) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; K.du(ctx, k.F[0] + k.pw * .12, k.F[1] + k.pw * .01, k.pw * .17, { pose: 'look', look }); ctx.restore(); };

export default async function c10(Tm, R) {
  // ================================================================ S1 the anchor: WHY?
  const vG1 = (t, s) => ({ ...KV.ground, f: lerp(560, 610, sineIO(span(t, s.a - 1, s.b + 1))), x: KV.ground.x + K.drift(t, .006, 1) });
  const S1 = { id: 'G.01', out: { k: 'iris', lead: .7, dur: 1.5, c: (t, s) => { const F = K.kProj(vG1(t, s))(0, 0); return [F[0], F[1], 28]; } },
    draw(ctx, t, s) {
      const V = vG1(t, s), tW = s.w('why'), tSp = s.w('splitting');
      K.plain(ctx, t, V, { starA: 1 });
      const k = K.kLetter(ctx, t, { view: V, fork: .4 + .4 * bump(t, tW, 1.4) });
      youG(ctx, k, .35 + .4 * span(t, tW, tW + .8));
      big(ctx, [['Why', 0], ['?', .9]], W / 2, 230, 140, span(t, tW - .15, tW + .4), { align: 'center' });
      caps(ctx, 'WHY IS A.I. SPLITTING US THIS WAY', W / 2, 300, span(t, tSp - .1, tSp + .4), { size: 22, align: 'center' });
    } };

  // ================================================================ S2 the upright K, sentence by sentence
  const S2 = { id: 'G.02', out: { k: 'portal', lead: .5, dur: 1.25, radius: 6, win: (t, s) => S2.stubRect(t, s) },
    st(t, s) {   // the state of the K at time t (pure)
      const r = (id) => s.r(id), w = (ph, id) => s.T.G(ph, 0, s.r(id) - .05);
      const tPull = w('pull', 'G.04'), tBend = w('bend', 'G.07'), t8 = r('G.08'), t9 = r('G.09'), tFo = w('follows', 'G.09'), tMv = w('moves', 'G.10'), t1 = r('T.01');
      const pullU = expoOut(span(t, tPull - .1, tPull + 1.1)) * (1 - quartIO(span(t, tBend - .15, tBend + .5)));
      const bend1 = back(span(t, tBend - .1, tBend + 1)) * (1 - sineIO(span(t, t8 - .1, t8 + 1.6)));
      const bend2 = .22 * back(span(t, tFo - .1, tFo + .8)) + .83 * back(span(t, tMv - .15, tMv + 1.05));
      const bend = .85 * bend1 + bend2;
      const warm = Math.max(.55 * span(t, tBend, tBend + 1.1) * (1 - span(t, t8, t8 + 1.4)), .2 * span(t, tFo, tFo + .8) + .7 * span(t, tMv, tMv + 1.2) + .1 * span(t, t1, t1 + 2));
      const tilt = sineIO(span(t, t8 - .25, t8 + 2.1)) * (1 - sineIO(span(t, t9 - .3, t9 + 1.6)));
      const left = quartIO(span(t, t1 - .1, t1 + 2.6));
      let V = { ...VU, x: lerp(.5, 1.45, left), f: VU.f * (1 + .03 * sineIO(span(t, s.a, t8)) - .06 * left) };
      if (tilt > 0) V = K.kViewMix(V, { ...KV.ground, f: 590, x: KV.ground.x + K.drift(t, .006, 1) }, tilt);
      return { V, tilt, geom: { climb: .12, slide: .12 + .24 * pullU, bend }, warm, pullU };
    },
    stubRect(t, s) { const st = S2.st(t, s), k = K.kProj(st.V), g = K.kGeom(st.geom), e = g.lower[g.lower.length - 1], p = k(e[0], e[1]), sc = p[2] / 241.7, w = 150 * sc; return [p[0] + 10 * sc - w / 2, p[1] + 34 * sc - w * .28, w, w * .56]; },
    draw(ctx, t, s) {
      const a = s.a, w = (ph, id) => s.T.G(ph, 0, s.r(id) - .05), st = S2.st(t, s), V = st.V, tilt = st.tilt;
      const tGr = w('growth', 'G.02'), tNo = w('no extra hours', 'G.02'), tPc = w('paycheck', 'G.02'), t3 = s.r('G.03'), tBu = w('builds', 'G.03'), tMa = w('mails', 'G.03'), tBi = w('bill', 'G.03');
      const t4 = s.r('G.04'), tMc = w('machines', 'G.04'), tPull = w('pull', 'G.04'), t5 = s.r('G.05'), tSt = w('stopped', 'G.05'), t6 = s.r('G.06'), t7 = s.r('G.07'), t26 = w('twenty twenty-six', 'G.07'), tBend = w('bend', 'G.07'), tGi = w('where it gives', 'G.07');
      const t8 = s.r('G.08'), tKs = w('K-shaped', 'G.08'), t9 = s.r('G.09'), tFo = w('follows', 'G.09'), t10 = s.r('G.10'), tMov = w('Move', 'G.10'), tMv = w('moves', 'G.10');
      const t1 = s.r('T.01'), tCh = w('channel', 'T.01'), tBo = w('both arms', 'T.01'), t2 = s.r('T.02'), tEv = w('every paycheck', 'T.02'), tSu = w('subscribe', 'T.03'), tLe = w('learn', 'T.04'), tSo = w('soon', 'T.05'), tWa = w('waitlist', 'T.06'), tPi = w('pinned', 'T.06');
      // the world: the night plain (horizon below the frame while upright, rises as the K lies down)
      K.plain(ctx, t, { ...V, hy: lerp(1500, KV.ground.hy, smooth(tilt)) }, { starA: 1 });
      if (tilt < .98) { ctx.save(); ctx.globalAlpha *= 1 - smooth(tilt); K.ground(ctx, t, { glow: [lerp(900, 700, span(t, t1, t1 + 2.6)), 480, 1000, .45 + .1 * span(t, t1, t1 + 3)], stars: 0, low: P.ind0 }); ctx.restore(); }
      // the ghost of the old arm while the threads pull (the gap widens)
      if (st.pullU > .02) K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12 }, upA: 0, stemA: 0, lowA: .25 * st.pullU, glow: .3, dust: 0 });
      const glowB = 1 + .5 * bump(t, tBo - .1, 1.6);
      const k = K.kLetter(ctx, t, { view: V, geom: st.geom, warm: st.warm, fork: .35 + .3 * bump(t, tKs, 1.4), glow: glowB });
      const up = tilt < .5 ? 1 - span(tilt, .05, .3) : 0;   // things on the upright K
      const sc = k.pw / 241.7 * 1;
      // --- the stub at the end of the lower arm (rides the arm; lights when lifted)
      const end = k.low(1), stubA = up * (1 - span(t, t3 + .2, t3 + .8) * (1 - span(t, t9 - .3, t9 + .4)));
      // G.02 the stream of growth sweeps past it
      const g2 = span(t, a - .2, a + .6) * (1 - span(t, t3 - .2, t3 + .5));
      if (g2 > 0 && up > 0) {
        const sb = k.stem(0), ut = k.up(1), sx = end[0] + 10, sy = end[1] + 34;
        const path = curve([[sb[0] + 40, sb[1] + 40], [sx - 260, sy - 70], [sx + 40, sy - 92], [sx + 260, sy - 220], [ut[0] + 140, ut[1] - 40]], 16);
        ctx.save(); ctx.globalAlpha *= g2 * up; glowLine(ctx, path, GOLD.base, 2, .35);
        for (let i = 0; i < 46; i++) { const f = ((((t - a) * .22 + i / 46) % 1) + 1) % 1, idx = Math.floor(f * (path.length - 1)), p = path[idx]; K.halo(ctx, p[0], p[1] + Math.sin(i * 3.1 + t * 2) * 4, 18, .8, GOLD.base, GOLD.core); }
        ctx.restore();
        caps(ctx, 'GROWTH', sx + 290, sy - 250, span(t, tGr - .1, tGr + .4) * g2, { size: 22, col: GOLD.lit });
        caps(ctx, 'NO EXTRA HOURS', sx + 290, sy - 218, span(t, tNo - .1, tNo + .4) * g2, { size: 20 });
        caps(ctx, 'YOUR PAYCHECK · UNTOUCHED', sx - 130, sy + 90, span(t, tPc - .3, tPc + .2) * g2, { size: 19, col: BLUE.lit });
      }
      // G.03 the boom builds on the upper arm, a bill flies down to your house on the lower arm
      const g3 = span(t, t3 - .2, t3 + .3) * (1 - span(t, t5 - .1, t5 + .6));
      const hp = k.low(.55);
      if (g3 > 0 && up > 0) {
        ctx.save(); ctx.globalAlpha *= g3 * up;
        [.36, .62, .86].forEach((f, i) => { const p = k.up(f); K.dataCenter(ctx, t, p[0] + 20 * sc, p[1] - 8, 175 * sc, { build: span(t, tBu - .2 + i * .25, tBu + .9 + i * .25), lit: 1, seed: 40 + i, halo: 1, fans: 0 }); });
        K.icon87(ctx, 'house', hp[0] + 6, hp[1] - 46 * sc, 92 * sc, t, { lit: span(t, tBi, tBi + .5) });
        const fl = sineIO(span(t, tMa - .15, tBi + .35)), p0 = k.up(.62);
        if (fl > 0 && fl < 1) { const x = lerp(p0[0], hp[0] + 40, fl), y = lerp(p0[1] - 30, hp[1] - 50, fl) - 140 * Math.sin(Math.PI * fl); K.envelope(ctx, x, y, 64, { rot: -.2 + .4 * fl }); }
        if (fl >= 1) { K.envelope(ctx, hp[0] + 52, hp[1] - 40, 46, { rot: .1, a: 1 - span(t, t4 + .5, t4 + 1) }); caps(ctx, 'THE BILL', hp[0] + 84, hp[1] - 50, span(t, tBi, tBi + .4), { size: 18, col: LOSS.hot }); }
        ctx.restore();
      }
      // G.04 the machine thinks, the threads pull the lower arm
      const g4 = span(t, t4 - .1, t4 + .5) * (1 - span(t, t5 + .2, t5 + .9));
      if (g4 > 0 && up > 0) { const p = k.up(1); K.machine(ctx, p[0] + 40, p[1] - 70, 30, t, { think: .5 + .5 * span(t, tMc, tMc + .6), a: g4 * up * span(t, tMc - .3, tMc + .2) }); caps(ctx, 'THE MACHINES GET BETTER', p[0] + 90, p[1] - 62, span(t, tMc, tMc + .5) * g4 * up, { size: 19, col: CYAN.body }); }
      const th = span(t, tPull - .5, tPull + .1) * (1 - span(t, tBend - .15, tBend + .15));
      if (th > 0 && up > 0) [.45, .75, 1].forEach((f, i) => { const p = k.low(f); K.thread(ctx, p[0] + 60 + i * 40, 1180, p[0], p[1], span(t, tPull - .5 + i * .12, tPull + .2 + i * .12) * up, { col: BLUE.lit, t, tension: 1 + span(t, tPull, tPull + 1) }); });
      caps(ctx, 'THE PULL ONLY GROWS', end[0] + 70, end[1] + 10, span(t, tPull + .2, tPull + .7) * (1 - span(t, t5, t5 + .5)) * up, { size: 20, col: BLUE.lit });
      // G.05–G.07: you at the knick, you walk, the bend: 2026 · WHERE IT GIVES
      const floor = k.F[1] + 1.25 * k.pw + 40;
      const yu = span(t, t5 - .2, t5 + .6) * (1 - span(tilt, .02, .25));
      const walkT = Math.max(0, t - (t6 + .05)), wx = Math.min(walkT * 70, k.low(.95)[0] - k.F[0] - 80);
      const lifted = span(t, tMov - .4, tMov + .1);
      const yx = k.F[0] + 70 + wx, walking = walkT > 0 && walkT * 70 < k.low(.95)[0] - k.F[0] - 80;
      const u910 = span(t, t9 + .3, t9 + 1.4) * (1 - span(t, t1 + .3, t1 + 1.6));    // after the anchor: you under the stub
      if (yu > 0 && u910 < 1) { ctx.save(); ctx.globalAlpha *= yu * (1 - u910); K.du(ctx, yx, floor, 104 * sc, walking ? { pose: 'walk', walk: yx / 22, dir: 1 } : { pose: 'look', look: .8 }); ctx.restore(); }
      const b7 = span(t, t26 - .1, t26 + .4) * (1 - span(t, t8 - .3, t8 + .2));
      if (b7 > 0) big(ctx, [['2026', .9]], k.F[0] + 1.55 * k.pw, k.F[1] + .05 * k.pw, 110, b7);
      const gi = span(t, tGi - .15, tGi + .4) * (1 - span(t, t8 - .3, t8 + .2));
      if (gi > 0) { const p = k.low(.5); K.halo(ctx, p[0], p[1], 120, .7 * gi * (.8 + .2 * Math.sin(t * 3)), GOLD.base, GOLD.core); caps(ctx, 'WHERE IT GIVES', p[0] + 50, p[1] - 46, gi, { size: 21, col: GOLD.lit }); }
      // G.08 the anchor on the ground: A K-SHAPED SOCIETY
      youG(ctx, k, .4, span(tilt, .7, 1));
      const ks = span(t, tKs - .2, tKs + .4) * (1 - span(t, t9 - .2, t9 + .3));
      if (ks > 0) { const segs = [['A ', 0], ['K-shaped', .95], [' society', 0]], sz = 104, tot = segs.reduce((q, [x]) => q + K.measure(x, sz), 0); big(ctx, segs, W / 2 - tot / 2, 210, sz, ks); }
      // G.09–G.10 the stub at the end, you under it, you lift it, the arm rises
      if (stubA > 0) miniStub(ctx, t, end[0] + 10 * sc, end[1] + 34 * sc, 150 * sc, { a: stubA, glow: span(t, tMov, tMov + .6) + .6 * bump(t, tMv, 1.6), mark: span(t, tFo, tFo + .6), seed: 1 });
      if (u910 > 0) {
        const ex = lerp(end[0] - 30, k.low(1)[0] - 20, 1), lp = lifted * (1 - span(t, tMv + .6, tMv + 1.4));
        ctx.save(); ctx.globalAlpha *= u910 * up; K.du(ctx, ex, floor, 104 * sc, lp > .3 ? { pose: 'lift' } : { pose: 'look', look: .9 }); ctx.restore();
      }
      if (st.warm > .6 && up > 0) { const p = k.low(1); K.halo(ctx, p[0], p[1], 220 * sc, .6 * bump(t, tMv, 1.8), GOLD.base, GOLD.core); K.dust(ctx, 61, 90, p[0], p[1], 90 * sc, 60 * sc, t, .6 * bump(t, tMv, 2.4), P.halo0); }
      // T.01–T.06: the quiet mark, the light runs into the lower arm, the stubs along it, the course
      const tu = span(t, tCh - .2, tCh + .6), MX = 1420;
      if (tu > 0) {
        K.subscribe(ctx, t, MX, 420, tu, { pulse: bump(t, tSu - .05, 1.1) });
        caps(ctx, 'FOR EVERYBODY · ON BOTH ARMS', MX, 592, span(t, tBo - .4, tBo + .2) * (1 - span(t, tLe - .6, tLe - .2)), { size: 18, align: 'center', col: GOLD.lit });
        caps(ctx, 'LEARN HOW THESE FILMS ARE MADE', MX, 600, span(t, tLe - .1, tLe + .4), { size: 22, align: 'center', col: P.cream });
        caps(ctx, 'SOON', MX, 640, span(t, tSo - .1, tSo + .4), { size: 20, align: 'center' });
        caps(ctx, 'WAITLIST · PINNED COMMENT', MX, 700, span(t, tWa - .1, tWa + .4), { size: 24, align: 'center', col: GOLD.lit });
        if (span(t, tPi, tPi + .4) > 0) K.halo(ctx, MX, 690, 220, .25 * bump(t, tPi, 1.4), GOLD.base, GOLD.core);
      }
      const pr = span(t, t2 + .1, tEv + .5);
      if (pr > 0 && pr < 1 && up > 0) { const f = pr * 2, p = f < 1 ? k.up(1 - f) : k.low(f - 1); K.halo(ctx, p[0], p[1], 90, .9, GOLD.base, GOLD.core); }
      [.28, .58].forEach((f, i) => { const u = span(t, t2 - .3 + i * .1, t2 + .3 + i * .1); if (u <= 0 || up <= 0) return; const p = k.low(f); miniStub(ctx, t, p[0] + 10 * sc, p[1] + 34 * sc, 96 * sc, { a: u * up, glow: span(pr * 2 - 1, f - .1, f + .05), seed: 3 + i, mark: span(pr * 2 - 1, f - .1, f + .1) }); });
    } };

  // ================================================================ S3 next payday: the table, the lamp, your hand, the number
  const ST = { x: 980, y: 520, w: 560 };
  const VS = (u) => K.kViewMix({ ...KV.upright, f: 3400, x: 1.04, hy: 500 - 3400 * 1.212 / 6 }, { ...KV.upright, f: 1100, x: 3.0, hy: 470 }, u);
  const stubAtT4 = () => { const k = K.kProj(VS(0)), g = K.kGeom({ climb: .12, slide: .12 }), e = g.lower[g.lower.length - 1], p = k(e[0], e[1]), sc = p[2] / 241.7, w = 150 * sc; return [p[0] + 10 * sc - w / 2, p[1] + 34 * sc - w * .28, w, w * .56]; };
  const S3 = { id: 'T.07', out: { k: 'pull', lead: .35, dur: 1.5, win: stubAtT4(), radius: 4 },
    draw(ctx, t, s) {
      const a = s.a, tPd = s.w('payday'), tNu = s.w('number'), t8 = s.r('T.08'), tSm = s.w('small');
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, P.night0], [.6, P.night1], [1, P.night0]]); ctx.fillRect(-W, -H, W * 3, H * 3);
      ctx.fillStyle = K.lin(ctx, 0, 620, 0, H, [[0, '#1d275a'], [1, '#0b1130']]); ctx.beginPath(); ctx.moveTo(-200, H + 50); ctx.lineTo(180, 620); ctx.lineTo(1740, 620); ctx.lineTo(2120, H + 50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba('#7f93d6', .3); ctx.fillRect(180, 618, 1560, 2);
      const lamp = .85 + .04 * Math.sin(t * 1.7);
      K.lightCone(ctx, 960, 720, 640, lamp); K.halo(ctx, 960, 690, 700, .22 * lamp, P.halo0, P.core1);
      const z = 1 + .85 * quartIO(span(t, t8 - .3, t8 + 1.3)) + .04 * sineIO(span(t, a, t8));
      ctx.save(); cam(ctx, 1160, 600, z, lerp(0, -200, quartIO(span(t, t8 - .3, t8 + 1.3))), 0);
      const r = K.payStub(ctx, t, { x: ST.x, y: ST.y, w: ST.w, u: 1, sub: 'NEXT PAYDAY', rows: [['HOURS', '40.00'], ['GROSS PAY', '$1,232.00'], ['TAXES', '−$188.20']], total: ['NET PAY', '$1,043.80', span(t, tNu - .15, tNu + .45)], rot: -.025 });
      if (r.total) {
        const hx = r.total.x + r.total.w + 24, hy = r.total.y + r.total.h * .55, hu = expoOut(span(t, a - .1, tPd + .2));
        ctx.save(); ctx.translate(hx + lerp(380, 0, hu), hy + lerp(300, 0, hu)); ctx.rotate(2.2); hand(ctx, t, 0, 0, 74); ctx.restore();
      }
      ctx.restore();
    } };

  // ================================================================ S4 the whole K follows it · the end at dawn
  const S4 = { id: 'T.09',
    draw(ctx, t, s) {
      const a = s.a, tEnd = s.r('END'), tWh = s.w('whole K');
      const pb = quartIO(span(t, a, a + 2.8)), V = { ...VS(pb), f: VS(pb).f * (1 + .05 * sineIO(span(t, a + 2.8, s.T.duration))) };
      const hy = lerp(1500, 760, sineIO(span(t, a + .4, a + 3.2)));
      K.plain(ctx, t, { ...V, hy, x: 0 }, { starA: 1 - .5 * span(t, tEnd, tEnd + 10) });
      dawn(ctx, t, hy, .85 * sineIO(span(t, a + 1.2, tEnd + 9)));
      const k = K.kLetter(ctx, t, { view: V, geom: { climb: .12, slide: .12 }, warm: .35 + .25 * sineIO(span(t, a, tEnd + 6)), fork: .35 + .2 * Math.sin(t * .7) ** 2 });
      const e = k.low(1), sc = k.pw / 241.7;
      miniStub(ctx, t, e[0] + 10 * sc, e[1] + 34 * sc, 150 * sc, { mark: 1, glow: .6 * (1 - pb) + .2, a: 1 - span(t, a + 2, a + 3.5) });
      const yu = span(t, a + 1.6, a + 2.8);
      if (yu > 0) { const p = k.low(.6); ctx.save(); ctx.globalAlpha *= yu; K.du(ctx, p[0] + 10, hy + 40, 84, { pose: 'look', look: .7 + .1 * Math.sin(t * .4) }); ctx.restore(); }
    } };
  return [S1, S2, S3, S4];
}
