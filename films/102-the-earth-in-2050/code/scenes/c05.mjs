// Film 102 · c05 ACT 3: THE ANSWER FROM A RAINFOREST · THE TURN · THE KERNSATZ (3.01–3.19).
// S301 '3.01' (HARD CUT at mid-roll 1: the river's diagonal rhymes the tipped beam) THE AMAZON from above, dawn · 3.02 a satellite crosses;
//      INPE's count as bars: 13,038 (2021) · 5,731 (2025) · 3,335 km² (2026, estimate): LOWEST SINCE RECORDS BEGAN · 3.03 the 2021 bar
//      splits in four: ≈ ONE QUARTER · 3.04–3.06 the same satellite watches the clearings spread while the years run 2004 → 2021: SEEN ·
//      3.07 SEEN · STILL LOST · 3.08 a decision drops onto the forest, sealed; the clearings stop and green over
//                                                                     carrier: PULL (the forest shrinks into the GIVES BACK pan) →
// S309 '3.09' THE SCALE, the two camps at its feet · 3.10 the machine disc is tossed from pan to pan · 3.11 it rises to the pivot ·
//      3.12 THE TURN (wow of the film): the pans fall away, the beam becomes a gold NEEDLE (direction), the disc a spinning cyan RING
//      (speed) · 3.13 the needle points at a hazy Earth: it rushes closer, SOONER · 3.14 it swings to a living Earth: SOONER, TOO
//                                                                     carrier: IRIS out of the living Earth →
// S315 '3.15' THE LEITBILD: the Kernsatz; 3.16 the ring round the Earth speeds up: HOW FAST · 3.17–3.19 the channel's gold ring: THE GOOD
//      TAKEOFF · SUBSCRIBE (click)                                    carrier: IRIS from the subscribe ring (c06: the needle's ring) →
import * as K from '../lib/f102_kit.mjs';
import * as Q from '../lib/f102_parts.mjs';
import { LEIT } from './c01.mjs';
import { SC, HILLP, tiltFn, scaleWorld, scalePt } from './scaleworld.mjs';
const { W, H, P, rgba, clamp, lerp, span, sineIO, quartIO, expoOut, expoIn, big, caps, capsW, GOLD, CYAN, AMBER, INK, STEEL, LEAF, ASH, DRY, NIGHT } = K;
const { lab, env, zoomAt } = K;
// a small navy plate behind a label that sits on a busy picture (the INPE plate's material)
const plate = (ctx, cx, cy, w, h, a) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = rgba(K.NIGHT.a, .8); ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.strokeStyle = rgba(K.P.cream, .14); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };

export default async function c05(Tm, R) {
  const tilt = tiltFn(Tm, R);
  const MR1 = (() => { try { return Tm.MR(1); } catch { return R['3.01'] - 1.2; } })();
  // ================================================================ S301 THE AMAZON
  const camS9 = (t) => ({ x: K.drift(t, 4, 2), y: K.drift(t, 2, 4), z: 1.02, fx: 960, fy: 560 });
  const panR = (t) => { const G = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) }); return scalePt(camS9(t), G.pR[0], G.pR[1] - 40 * SC.s); };
  const BX = { b21: 1190, b25: 1400, b26: 1610, yb: 740 }, KH = 430 / 13038;
  const S301 = { id: '3.01', pre: () => R['3.01'] - MR1,
    out: { k: 'pull', lead: .4, dur: 1.3, ease: sineIO, fadeFrom: .4, fadeTo: .92, radius: 24, win: (t) => { const [x, y] = panR(t); return [x - 150, y - 84, 300, 169]; } },
    draw(ctx, t, s) {
      const t1 = s.r('3.01'), t2 = s.r('3.02'), t3 = s.r('3.03'), t4 = s.r('3.04'), t5 = s.r('3.05'), t6 = s.r('3.06'), t7 = s.r('3.07'), t8 = s.r('3.08');
      const tCount = s.w('count', 0, t2 + .5), tSmall = s.w('smallest', 0, t2 + 3.9), tQuarter = s.w('quarter', 0, t3 + .7), tSat = s.w('satellites', 0, t6 + .9), tFall = s.w('fall', 0, t6 + 2.3);
      const tSaved = s.w('saved nothing', 0, t7 + .6), tDec = s.w('decision', 0, t8 + .25), tAct = s.w('act', 0, t8 + 2.8);
      const clear = sineIO(span(t, t5 + .2, tFall + 1.6)), regrow = sineIO(span(t, tAct - .2, s.b + 1.5));
      const z = 1.0 + .05 * sineIO(span(t, s.a, t4)) - .03 * sineIO(span(t, t4 - .3, t4 + 1.5)) + .05 * sineIO(span(t, t8, s.b + .5));
      ctx.save(); zoomAt(ctx, z, 960, 520);
      const scanOn = env(t, t5 + .3, t8 - .2, .5, .5), clIdx = Math.min(8, Math.floor(clear * 9.2));
      const holes = Q.forestTop(ctx, t, { clear, regrow, dawn: .7 + .3 * regrow, scan: null });
      // the satellite: crosses at 3.02, then stays and watches (3.05–3.07)
      const cross = span(t, t2 - .4, t2 + 3.4), sx = scanOn > 0 ? lerp(1500, 980, sineIO(span(t, t5, t6 + .8))) : lerp(2050, -150, cross), sy = scanOn > 0 ? 150 : lerp(90, 260, cross);
      if ((cross > 0 && cross < 1) || scanOn > 0) {
        if (scanOn > 0) { const [hx, hy, hr] = holes[clIdx] || holes[0]; Q.scanCone(ctx, sx, sy + 20, hx, hy, Math.max(70, hr * 1.3), scanOn); }
        Q.satellite(ctx, sx, sy, 1.1, t, { rot: -.25 });
      }
      // SEEN: each clearing that opens gets the cyan ring of the scan
      holes.forEach(([hx, hy, hr], i) => { if (hr < 8 || scanOn <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = rgba(CYAN.body, .7 * scanOn); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(hx, hy, hr * 1.4, hr * 1.15, .3, 0, 7); ctx.stroke(); ctx.restore(); });
      // 3.08 the decision lands on the forest, sealed
      const dk = span(t, tDec - .35, tDec + .3);
      if (dk > 0) { const py = lerp(-300, 470, expoOut(dk)); Q.paper(ctx, 760, py, t, { w: 280, h: 360, title: 'DECISION', lines: 6, sign: span(t, tDec + .2, tDec + .9), seal: span(t, tAct - .3, tAct + .2), rot: -.05, glow: .6 * dk }); }
      ctx.restore();
      lab(ctx, 'AMAZON · BRAZIL', 300, 132, env(t, t1 - .1, t2 + 1.5), { size: 30, col: P.cream, align: 'left' });
      // the count (3.02–3.03): a plate with three bars
      const cu = span(t, tCount - .3, tCount + .6) * (1 - span(t, t4 - .2, t4 + .5));
      if (cu > 0) {
        ctx.save(); ctx.globalAlpha *= cu; ctx.fillStyle = rgba(NIGHT.a, .84); ctx.beginPath(); ctx.roundRect(1040, 190, 740, 650, 18); ctx.fill(); ctx.strokeStyle = rgba(P.cream, .16); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        caps(ctx, 'AMAZON FOREST LOST PER YEAR · KM²', 1080, 248, cu, { size: 19, col: INK.sub, spacing: .14 });
        ctx.fillStyle = rgba(P.cream, .35 * cu); ctx.fillRect(1090, BX.yb, 640, 2);
        const q = span(t, tQuarter - .4, tQuarter + .4);
        Q.vbar(ctx, BX.b21, BX.yb, 130, 13038 * KH, span(t, tCount, tCount + .9) * cu, { col: ASH, val: '13,038', label: '2021', valSize: 44 });
        Q.vbar(ctx, BX.b25, BX.yb, 130, 5731 * KH, span(t, tCount + .3, tCount + 1.2) * cu, { col: ASH, val: '5,731', label: '2025', valSize: 44 });
        Q.vbar(ctx, BX.b26, BX.yb, 130, 3335 * KH, span(t, tSmall - .3, tSmall + .6) * cu, { col: GOLD, val: '3,335', label: '2026 · EST.', valSize: 44 });
        if (q > 0) { ctx.save(); ctx.globalAlpha *= q * cu; ctx.strokeStyle = rgba('#070b26', .9); ctx.lineWidth = 3; for (let i = 1; i < 4; i++) { const y = BX.yb - 430 * i / 4; ctx.beginPath(); ctx.moveTo(BX.b21 - 65, y); ctx.lineTo(BX.b21 + 65, y); ctx.stroke(); }
          ctx.strokeStyle = rgba(GOLD.lit, .8); ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(BX.b21 + 65, BX.yb - 430 / 4); ctx.lineTo(BX.b26 - 65, BX.yb - 3335 * KH); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
          ctx.save(); ctx.globalAlpha *= q * cu; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = rgba(GOLD.core, .34); ctx.fillRect(BX.b21 - 63, BX.yb - 430 / 4 + 2, 126, 430 / 4 - 2); ctx.restore();
          lab(ctx, '≈ ONE QUARTER', BX.b26, BX.yb - 3335 * KH - 92, q * cu, { size: 22, col: GOLD.lit, spacing: .2 }); }
        caps(ctx, 'LOWEST SINCE RECORDS BEGAN (1988) · ESTIMATE', 1080, 812, span(t, tSmall + .2, tSmall + .9) * cu, { size: 17, col: GOLD.lit, spacing: .14 });
      }
      // the years the satellites watched (3.06): 2004 → 2021 while the clearings open; 3.07 SEEN · STILL LOST
      const yu = env(t, t6 - .2, t8 + .4, .5, .5);
      if (yu > 0) { const cur = lerp(2004, 2021, sineIO(span(t, t6 + .1, tFall + 1.2))); plate(ctx, 960, 800, 1100, 96, yu); Q.yearStrip(ctx, 480, 790, 960, [2004, 2008, 2012, 2016, 2021], cur, yu); }
      const sl = env(t, tSaved - .4, tDec - .3, .4, .4);
      if (sl > 0) { plate(ctx, 960, 424, 600, 84, sl); lab(ctx, 'SEEN · STILL LOST', 960, 438, sl, { size: 40, col: P.cream, spacing: .26 }); }
      { const du = span(t, tAct + .2, tAct + .8); if (du > 0) { plate(ctx, 760, 712, 330, 64, du); lab(ctx, 'A DECISION', 760, 724, du, { size: 30, col: GOLD.lit }); } }
    } };

  // ================================================================ S309 THE CAMPS · THE MACHINE ON NO SIDE · THE TURN · SOONER
  const EG = [360, 430], EL = [1560, 430];
  const S309 = { id: '3.09', pre: .3,
    out: { k: 'iris', lead: .4, dur: 1.3, pushA: .8, c: (t) => [EL[0], EL[1], 150] },
    draw(ctx, t, s) {
      const t9 = s.r('3.09'), t10 = s.r('3.10'), t11 = s.r('3.11'), t12 = s.r('3.12'), t13 = s.r('3.13'), t14 = s.r('3.14');
      const tCamps = s.w('camps', 0, t9 + 1.1), tArgue = s.w('argue', 0, t10 + .4), tSide = s.w('side', 0, t10 + 1.4), tOn = s.w('on', 0, t10 + 2.3), tIsnt = (() => { try { return Tm.G('side', 0, t11 - .1); } catch { return t11 + 1.2; } })();
      const tSpeed = s.w('speeds up', 0, t12 + .3), tPoint = s.w('point it', 0, t12 + 1.4), tGas = s.w('gas', 0, t13 + 1.1), tSooner = s.w('sooner', 0, t13 + 2.2), tLiving = s.w('living', 0, t14 + 1.1), tToo = s.w('too', 0, t14 + 2.6);
      const turn = span(t, tSpeed - .25, tSpeed + .9), drop = expoIn(span(t, tSpeed - .2, tSpeed + .7)), needle = sineIO(span(t, tSpeed + .05, tSpeed + .9));
      const cam = { x: K.drift(t, 4, 2), y: K.drift(t, 2, 4) - 60 * sineIO(span(t, tSpeed - .3, tSpeed + 1.4)), z: 1.02 + .05 * sineIO(span(t, tSpeed - .3, tSpeed + 1.4)) - .04 * sineIO(span(t, t13 - .4, t13 + .8)), fx: 960, fy: 560 };
      // the needle's angle (radians, screen): level → the hazy Earth (over the top) → the living Earth (over the top again)
      const G0 = K.scaleGeom({ x: SC.x, y: SC.y, s: SC.s, tilt: tilt(t) }), [px, py] = scalePt(cam, G0.piv[0], G0.piv[1]);
      const aG = Math.atan2(EG[1] - py, EG[0] - px) - 2 * Math.PI, aL = Math.atan2(EL[1] - py, EL[0] - px);
      const th = lerp(lerp(0, aG, quartIO(span(t, tGas - .7, tGas + .35))), aL, quartIO(span(t, tLiving - .8, tLiving + .4)));
      const tl = tilt(t) * (1 - turn), beamA = -tl * .3;
      // the disc: tossed L → R → L, then up to the pivot; then it becomes the ring
      const hop = (t0) => span(t, t0 - .25, t0 + .3);
      const seq = [[tArgue, 'L'], [tSide, 'R'], [tOn, 'L']];
      let side = null, hopK = 1, from = null; for (const [t0, sd] of seq) { if (t >= t0 - .25) { from = side; side = sd; hopK = hop(t0); } }
      const rise = sineIO(span(t, tIsnt - .5, tIsnt + .4)), discA = span(t, t9 + .2, t9 + .9) * (1 - span(t, tSpeed - .1, tSpeed + .5));
      const camps = span(t, t9 - .2, t9 + 1.0);
      scaleWorld(ctx, t, { cam, tilt: tl, glowL: .45 * (1 - turn), glowR: .45 * (1 - turn), labL: 1 - turn, labR: 1 - turn, drop, needle, needleRot: th - beamA,
        wL: ['gas', 'japan', 'dry'].map((kind, i) => ({ kind, slot: i, u: 1, a: 1 - turn })), wR: [{ kind: 'phone', slot: 0, u: 1 }, { kind: 'sky', slot: 1, u: 1 }, { kind: 'geo', slot: 2, u: 1 }, { kind: 'eff', slot: 1.35, u: 1 }].map((w) => ({ ...w, a: 1 - turn })),
        after: (c, G) => {
          // the camps at the scale's feet
          Q.crowdFace(c, 245, 850, t, { n: 7, gap: 50, h: 92, signs: 'heal', u: camps, face: 1, seed: 3, lift: span(t, tArgue - .2, tArgue + .6) * (1 - turn) });
          Q.crowdFace(c, 1715, 850, t, { n: 7, gap: 50, h: 92, signs: 'eat', u: camps, face: -1, seed: 8, lift: span(t, tSide - .2, tSide + .6) * (1 - turn) });
          // the machine disc
          if (discA > 0) {
            const pan = (sd) => { const p = sd === 'L' ? G.pL : G.pR; return scalePt(cam, p[0], p[1] - 34 * G.s); };
            let [dx, dy] = side ? pan(side) : pan('L'); if (from && hopK < 1) { const [fx, fy] = pan(from), e = sineIO(hopK); dx = lerp(fx, dx, e); dy = lerp(fy, dy, e) - 200 * Math.sin(Math.PI * e); }
            const [qx, qy] = scalePt(cam, G.piv[0], G.piv[1] - 4); dx = lerp(dx, qx, rise); dy = lerp(dy, qy, rise);
            K.machine(c, dx, dy, 34 * (1 + .25 * rise), t, { pupil: false, think: .3, a: discA });
          }
          lab(c, 'WHICH SIDE?', 960, 150, env(t, tArgue, t11 + .2, .4, .4), { size: 30, col: P.cream });
          lab(c, 'NO SIDE', 960, 150, env(t, tIsnt - .1, tSpeed - .3, .4, .4), { size: 30, col: CYAN.body });
          // THE TURN: the disc becomes the ring round the pivot; speed
          const rg = span(t, tSpeed - .15, tSpeed + .8);
          if (rg > 0) { const [qx, qy] = scalePt(cam, G.piv[0], G.piv[1]), rr = lerp(40, 120, expoOut(rg)), spin = t * (2 + 6 * span(t, t13 - .3, t13 + .3));
            c.save(); c.globalCompositeOperation = 'lighter'; K.halo(c, qx, qy, rr * 2.4, .5 * rg, CYAN.deep, CYAN.body);
            for (let i = 0; i < 3; i++) { c.strokeStyle = rgba(CYAN.body, (.9 - i * .25) * rg); c.lineWidth = 5 - i * 1.4; c.beginPath(); c.arc(qx, qy, rr + i * 14, spin + i * 2, spin + i * 2 + Math.PI * 1.4); c.stroke(); }
            c.restore();
            if (rg > .3) { const fl = Math.sin(Math.PI * span(t, tSpeed - .1, tSpeed + .5)); if (fl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; K.halo(c, qx, qy, 520 + 260 * fl, .34 * fl, CYAN.deep, '#fff4d6'); c.restore(); } }
            lab(c, 'DIRECTION', qx - 260, qy - 70, span(t, tPoint - .2, tPoint + .4) * (1 - span(t, tGas - .8, tGas - .4)), { size: 26, col: GOLD.lit });
            lab(c, 'SPEED', qx, qy + 175, span(t, tPoint + .1, tPoint + .7) * (1 - span(t, tGas - .8, tGas - .4)), { size: 26, col: CYAN.body });
          }
          // the two Earths the needle can point at; the one it points at rushes closer
          const eg = span(t, tGas - .9, tGas - .1), el = span(t, tLiving - .9, tLiving - .1), rushG = expoOut(span(t, tSooner - .5, tSooner + .7)), rushL = expoOut(span(t, tToo - 1.6, tToo - .2));
          const draw = (pos, slot, live, u, rush) => { if (u <= 0) return; const r = lerp(70, 160, rush), [x, y] = pos;
            c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = K.rad(c, x, y, r * 2, [[0, rgba(live ? '#9fd17a' : '#9a9488', .22 * u)], [1, rgba('#2a4fb0', 0)]]); c.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); c.restore();
            K.earth(c, x, y, r, t, { a: u, slot, N: 330, lon: live ? -60 : 20, spin: 3, green: live ? .9 : 0, haze: live ? 0 : 1, clouds: live ? .7 : .2, glow: .8 }); };
          draw(EG, 3, false, eg, rushG); draw(EL, 4, true, el, rushL);
          lab(c, 'SOONER', EG[0], EG[1] + 230, span(t, tSooner - .1, tSooner + .4), { size: 30, col: STEEL.lit });
          lab(c, 'SOONER, TOO', EL[0], EL[1] + 230, span(t, tToo - .3, tToo + .3), { size: 30, col: GOLD.lit });
          // the track from the needle tip to the Earth it points at (dashes run fast: speed)
          for (const [pos, k, col] of [[EG, env(t, tGas - .2, tLiving - .6), STEEL.lit], [EL, span(t, tLiving + .1, tLiving + .5), GOLD.lit]]) { if (k <= 0) continue;
            const [qx, qy] = scalePt(cam, G.piv[0], G.piv[1]), L = G.Lb * 1.12 * (G.s ? 1 : 1) + 30, a = Math.atan2(pos[1] - qy, pos[0] - qx), x0 = qx + Math.cos(a) * L, y0 = qy + Math.sin(a) * L, x1 = pos[0] - Math.cos(a) * 180, y1 = pos[1] - Math.sin(a) * 180;
            c.save(); c.strokeStyle = rgba(col, .8 * k); c.lineWidth = 3; c.setLineDash([14, 12]); c.lineDashOffset = -t * 160; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.restore(); }
        } });
    } };

  // ================================================================ S315 THE LEITBILD · KERNSATZ · SUBSCRIBE
  const SUB = [540, 360, 210];
  const S315 = { id: '3.15', pre: .2, out: { k: 'iris', lead: .35, dur: 1.25, pushA: .5, c: [SUB[0], SUB[1], SUB[2]], rim: GOLD.core },
    draw(ctx, t, s) {
      const t15 = s.r('3.15'), t16 = s.r('3.16'), t17 = s.r('3.17'), t18 = s.r('3.18'), t19 = s.r('3.19');
      const tFast = s.w('how fast', 0, t16 + .8), tChan = s.w('channel', 0, t17 + .2), tSub = s.w('subscribe', 0, t19 + .2);
      const ringSp = .06 + .5 * sineIO(span(t, tFast - .6, tFast + .6));
      const z = 1.0 + .04 * sineIO(span(t, s.a, s.b));
      K.leitbild102(ctx, t, { cam: { x: K.drift(t, 6, 1) + 30 * sineIO(span(t, s.a, s.b)), y: K.drift(t, 3, 3), z }, earth: { cx: LEIT.cx, cy: LEIT.cy, R: LEIT.R, lon: -62, tilt: .44, spin: 1.0, N: 1100, ring: 1, ringR: 1.16, ringRy: .25, ringRot: -.16, ringSpeed: ringSp }, you: 1, figH: 112, hillX: LEIT.hill[0], hillY: LEIT.hill[1] });
      lab(ctx, 'HOW FAST', 560, 610, env(t, tFast - .15, tChan - .4), { size: 36, col: CYAN.body, spacing: .3 });
      const su = span(t, tChan - .2, tChan + 1.4), click = span(t, tSub - .05, tSub + .3), pulse = span(t, tSub + .1, tSub + .9);
      Q.subscribeRing(ctx, SUB[0], SUB[1], SUB[2], t, { u: su, click, pulse });
    } };

  return [S301, S309, S315];
}
