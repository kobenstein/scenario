// Film 101 · c10 THE RETURN (B3) · rows 14.01-END · 10:22.7-11:31.3 (the 15 s end picture included)
// S1 '14.01' the Sunday table of H.06 again, 2050, morning (the iris of 13.08 lands here: the golden "?" floats over the table) → 14.02 the
//    light moves, she looks at you → 14.03 the "?" settles into your open hands, she waits → 14.04 the breakfast clears, the light runs into
//    evening, the window turns to night                                                   carrier: PORTAL into the window →
// S2 '14.05' ONE TAKE on the hill (thumbnail A) to the end: you climb with her, the "?" lights the path like a lantern → 14.06 at the top the
//    town below dims → 14.07 the camera tilts up: THE STARS ARE BACK, the Milky Way (WOW) → 14.08 down and close on the two from behind: a small
//    warm light between you (faith) → 14.09 it flickers (doubt) → 14.10 it grows into the bubble "What do you think?" and goes to her →
//    14.11-14.13 THE KERNSATZ over the sky (QUESTION gold, the shimmer lands on it: WOW) → 14.14-14.16 the channel card, WANT THAT TOO?,
//    SUBSCRIBE → 14.17-14.19 the course card, SOON, WAITLIST · PINNED COMMENT → 14.20 the hill alone, she looks up for a long time → 14.21
//    her own small golden bubble forms, empty, growing warm (WOW) → END the camera pulls back to the calm end picture: the two small at the
//    lower centre, the full stars, the dimmed town, her bubble glowing; left and right thirds free for the end cards.
import * as K from '../lib/f101_kit.mjs';
import { kf, fadeOut, scr, bez } from '../lib/f101_lead.mjs';
import { hillWorld, crest2050, girlWalk, warmLight, poseMix, track, seatedBack101 } from '../lib/f101_b3.mjs';
const { W, H, P, rgba, mixHex, clamp, lerp, span, sineIO, expoOut, halo, caps, big, T, lin, view, viewPt, viewRect, bubble, sundayTable, you101,
  GOLD, QG, ST, HILL } = K;
const TAU = Math.PI * 2;
const HANDS = [652, 524];                                  // your open hands at the table (c01 H.27), people plane .95
const LIGHT = [401, 690];                                  // the air between you two on the hill (your shoulder, her head): the warm light
const QSKY = [1185, 372], R_SKY = 96;                     // the golden "?" in the sky over you two (screen; thumbnail A: 1190, 430)

// ================================================================ S1 the Sunday table again
const cam1 = (t, s) => { const t3 = s.r('14.03'), t4 = s.r('14.04');
  return kf(t, [[s.a - .6, { x: -10, y: 0, z: 1.04, fx: 960, fy: 520 }], [t3 + .4, { x: -30, z: 1.1, fx: 760, fy: 500 }], [t4 + .4, { x: -20, z: 1.07, fx: 700, fy: 470 }], [s.b + .6, { x: -50, y: -16, z: 1.14, fx: 540, fy: 330 }]]); };

// ================================================================ S2 the hill: one camera for the whole take
const cam2 = (t) => kf(t, [
  [631.2, { x: 330, y: 300, z: .62 }], [633.9, { x: 140, y: 210, z: .64 }], [635.6, { x: -150, y: 70, z: .68 }], [636.0, { x: -160, y: 55, z: .68 }],
  [637.1, { x: -185, y: -980, z: .7 }], [637.55, { x: -192, y: -995, z: .7 }],      // up with the "?" into the sky: the stars are back (the two leave the frame)
  [638.6, { x: -20, y: -30, z: .98 }], [638.95, { x: -24, y: -26, z: 1 }],          // down: thumbnail A again (the two now seated, the "?" above them)
  [640.2, { x: -560, y: 140, z: 1.55 }], [646.4, { x: -545, y: 128, z: 1.62 }],    // close on the two from behind (the "?" becomes the warm light)
  [648.6, { x: -110, y: 25, z: 1.02 }], [667.9, { x: -80, y: 15, z: 1.05 }], [672.4, { x: -330, y: 90, z: 1.3 }], [676.3, { x: -350, y: 85, z: 1.33 }],
  [683.2, { x: -560, y: -150, z: .72 }], [691.3, { x: -565, y: -156, z: .715 }]]);
const SEAT = 637.3;   // standing → seated, switched while the camera looks up (the two are out of frame 636.85-637.9)
// the climb: you lead, she follows; both stop at the top and turn to the town
const YOU_ST = 290, GIRL_ST = 210;
const climbYou = (t) => track(t, [[631.2, 635.4, 345]], 1060, -1), climbGirl = (t) => track(t, [[631.35, 635.55, 480]], 1150, -1);

// a card over the sky (the channel card, the course card): a dark rounded plate with a thin gold line
function plate(ctx, cx, cy, w, h, u) {
  if (u <= 0) return; const e = expoOut(u); ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(0, (1 - e) * 40);
  halo(ctx, cx, cy, w * .7, .22, GOLD.base, GOLD.core);
  ctx.fillStyle = rgba(P.night0, .5); ctx.beginPath(); ctx.roundRect(cx - w / 2 + 10, cy - h / 2 + 14, w, h, 16); ctx.fill();
  ctx.fillStyle = lin(ctx, 0, cy - h / 2, 0, cy + h / 2, [[0, rgba('#1d2a66', .94)], [1, rgba('#121b4a', .94)]]); ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 16); ctx.fill();
  ctx.strokeStyle = rgba(GOLD.lit, .6); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
// the pin of "the pinned comment": a small round head on a short needle
function pin(ctx, x, y, s, u) {
  if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(u * 2); ctx.translate(x, y - (1 - expoOut(u)) * 14); ctx.rotate(.5);
  ctx.strokeStyle = rgba(P.cream, .85); ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 22 * s); ctx.stroke();
  ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.arc(0, -4 * s, 10 * s, 0, TAU); ctx.fill(); ctx.fillStyle = rgba('#fff6dc', .7); ctx.beginPath(); ctx.arc(-3 * s, -7 * s, 3.2 * s, 0, TAU); ctx.fill(); ctx.restore();
}

export default async function c10(Tm, R) {
  // the portal goes into the UPPER panes of the night window (you and the "?" stand in front of its lower half: a rect over them would cut
// you in two)
const S1 = { id: '14.01', out: { k: 'portal', lead: .65, dur: 1.6, ease: sineIO, win: (t, s) => viewRect(cam1(t, s), .7, ST.win[0], ST.win[1], ST.win[2], ST.win[3] / 2), radius: 4 },
    draw(ctx, t, s) {
      const t2 = s.r('14.02'), t3 = s.r('14.03'), tWa = s.w('waiting'), t4 = s.r('14.04'), b = s.b, cam = cam1(t, s);
      const hold = sineIO(span(t, t3 - .1, t3 + 1.5)), ha = sineIO(span(t, t3 - .5, t3 + .7));
      const ev = sineIO(span(t, t4 + .1, b - .25)), cl = sineIO(span(t, t4 - .1, t4 + 1.3));
      sundayTable(ctx, t, { cam, light: 1, evening: ev, clear: cl, spoon: 1, girlTurn: lerp(-.8, -1, sineIO(span(t, t2, t2 + .7))), girlLook: .12 + .08 * span(t, tWa - .4, tWa + .3),
        youTurn: .35 * sineIO(span(t, t2 + .1, t2 + .9)), youArms: { armR: [lerp(.45, 1.25, ha), lerp(1.2, 2.05, ha)], armL: [lerp(-.1, 1.05, ha), lerp(.5, 1.95, ha)] },
        ai: { think: .2, turn: 0, look: -3.04 } });
      // the golden "?" over the table (where the iris of 13.08 opened) → into your open hands
      const p0 = scr(cam, .95, 960, 470), p1 = scr(cam, .95, HANDS[0], HANDS[1] - 70);
      const q = bez([p0[0], p0[1]], [lerp(p0[0], p1[0], .55), Math.min(p0[1], p1[1]) - 70 * cam.z], [p1[0], p1[1]], hold);
      bubble(ctx, q[0], q[1] + Math.sin(t * 1.6) * 4 * hold, lerp(60, 66, hold) * lerp(p0[2], p1[2], hold), t, { u: 1, col: 'gold', glow: 1 + .35 * ev, seed: 14 });
    } };

  const S2 = { id: '14.05', out: { k: 'cut' },
    draw(ctx, t, s) {
      const t6 = s.r('14.06'), tDi = s.w('dimmed'), t7 = s.r('14.07'), tSt = s.w('stars are'), t8 = s.r('14.08'), tFa = s.w('faith'), t9 = s.r('14.09'), tDo = s.w('doubt'), t10 = s.r('14.10'),
        tWh = s.w('what do you think'), tTh = s.w('think'), t11 = s.r('14.11'), t12 = s.r('14.12'), tQu = s.w('question'), t13 = s.r('14.13'), t14 = s.r('14.14'), tSu = s.w('superintelligence'),
        t15 = s.r('14.15'), t16 = s.r('14.16'), tSub = s.w('subscribe'), t17 = s.r('14.17'), t18 = s.r('14.18'), tSoon = s.w('soon'), t19 = s.r('14.19'), t20 = s.r('14.20'), tLo = s.w('looks up'),
        t21 = s.r('14.21'), tBr = s.w('breath'), tBe = s.w('begins'), tEnd = s.r('END');
      const cam = cam2(t);
      // the town dims (14.06: a few stars come back with it) → THE STARS ARE BACK (14.07): the sky fills, the Milky Way rises from the horizon
      const dim = sineIO(span(t, tDi - .5, tDi + 1.3)), starsV = lerp(.5, .62, dim) + .38 * sineIO(span(t, tSt - .2, tSt + 1.6));
      hillWorld(ctx, t, { cam, stars: starsV, milky: sineIO(span(t, tSt, tSt + 1.6)), rise: sineIO(span(t, tSt - .1, tSt + 2.1)), dim, lit: 1, rim: .75 });
      const seated = t >= SEAT;
      // the golden "?": your lantern on the climb (hill plane) → it rises into the sky with the camera (screen) → it hangs over you two
      //   (thumbnail A) → 14.08 it comes down between you and becomes the small warm light (your faith's answer)
      const yC = climbYou(t), gC = climbGirl(t), top = sineIO(span(t, 635.3, 636.2)),
        lan = [lerp(yC.x - 62, (yC.x + gC.x) / 2, top), lerp(crest2050(yC.x) - 150, crest2050(yC.x) - 330, top)];
      const rise = sineIO(span(t, 636.0, 637.2)), down = sineIO(span(t, 638.95, 640.0)), L0 = viewPt(cam, 1, lan[0], lan[1]), LT = viewPt(cam, 1, LIGHT[0], LIGHT[1]);
      const qx = lerp(lerp(L0[0], QSKY[0], rise), LT[0], down), qy = lerp(lerp(L0[1], QSKY[1], rise) - 60 * Math.sin(Math.PI * rise), LT[1], down),
        qr = lerp(lerp(34 * cam.z, R_SKY, rise), 12 * cam.z, down), qa = 1 - span(down, .55, 1);
      view(ctx, cam, 1, () => {
        if (!seated) {
          // ---- the climb: two small yellow coats; at the top they turn to the town
          const turnY = span(t, 635.45, 635.8), turnG = span(t, 635.6, 635.95), gy = crest2050(gC.x) + 3, yy = crest2050(yC.x) + 3;
          poseMix(ctx, [gC.x - GIRL_ST * .7, gy - GIRL_ST * 1.15, GIRL_ST * 1.4, GIRL_ST * 1.25], turnG,
            (c) => girlWalk(c, gC.x, gy, GIRL_ST, t, { dir: -1, walk: gC.ph, look: .1 }), (c) => girlWalk(c, gC.x, gy, GIRL_ST, t, { dir: 1, walk: gC.ph, look: .3 }));
          poseMix(ctx, [yC.x - YOU_ST * .7, yy - YOU_ST * 1.15, YOU_ST * 1.4, YOU_ST * 1.25], turnY,
            (c) => you101(c, yC.x, yy, YOU_ST, { dir: -1, pose: 'walk', walk: yC.ph, look: .08 }), (c) => you101(c, yC.x, yy, YOU_ST, { dir: 1, pose: 'walk', walk: yC.ph, look: .35 + .2 * rise }));
          halo(ctx, lan[0], lan[1] + 120, 160, .18 * (1 - top), QG.glow, QG.core);   // the lantern's light on the path
        } else {
          // ---- seated from behind (thumbnail A): both look up at the stars; 14.10 you turn to her; she turns to you at "think"; 14.20 she
          //      looks up for a long time (and keeps looking: the end picture)
          const tY = .15 + .7 * sineIO(span(t, t10 + .2, t10 + 1.0)) * (1 - sineIO(span(t, tTh + 1.0, tTh + 2.2)));
          const tG = -.1 - .45 * sineIO(span(t, tTh - .2, tTh + .6)) * (1 - sineIO(span(t, t11 + .2, t11 + 1.4)));
          const upY = .45 * (1 - sineIO(span(t, t8 + .4, t8 + 1.6))) + .35 * sineIO(span(t, t20 + 1, t20 + 3)), upG = .45 * (1 - sineIO(span(t, t8 + .4, t8 + 1.6))) + sineIO(span(t, tLo - .6, tLo + 1.6));
          seatedBack101(ctx, HILL.you[0], HILL.you[1], HILL.you[2], t, { hair: 'short', look: .4, turn: tY, rim: .8, up: upY });
          seatedBack101(ctx, HILL.girl[0], HILL.girl[1], HILL.girl[2], t, { hair: 'long', look: .45, turn: tG, rim: .8, up: Math.min(1, upG) });
          // 14.08 the warm light between you (faith: it swells on the word) → 14.09 it flickers (doubt) → 14.10 it grows into "What do you
          //   think?" (its tail to you) → the bubble goes over to her
          const lA = sineIO(span(down, .45, 1)), fl = span(t, tDo - .35, tDo + .15) * (1 - span(t, t10 + .3, t10 + .9)), grow = sineIO(span(t, tWh - .75, tWh + .2));
          const pulse = Math.sin(Math.PI * span(t, tFa - .1, tFa + .9));
          if (lA > 0 && grow < 1) warmLight(ctx, LIGHT[0], LIGHT[1] - 130 * grow, 10 + 8 * grow, t, { a: lA * (1 - grow), flicker: fl, pulse });
          if (grow > 0) { const go = sineIO(span(t, tTh + .9, t11 + .45)), x = lerp(lerp(LIGHT[0], 420, grow), 486, go), y = lerp(lerp(LIGHT[1] - 130, 560, grow), 600, go), r = lerp(lerp(14, 60, grow), 26, go);
            bubble(ctx, x, y, r, t, { u: 1, col: 'gold', text: '', lines: grow > .6 ? ['What do', 'you think?'] : null, tail: 2.3, glow: 1.1, seed: 16, pop: false, a: (1 - span(go, .55, 1)) * clamp(grow * 3) }); }
          // 14.21 her own small golden bubble: it forms above her, empty, and grows warm
          const hb = span(t, tBr - .25, tBe + .45);
          if (hb > 0) bubble(ctx, 512, 548, 58, t, { u: hb, col: 'gold', text: '', pop: false, glow: lerp(.7, 1.35, sineIO(span(t, tBe, tEnd + 3))), seed: 17, tail: 2.35 });
        }
      });
      if (qa > 0 && t < 640.1) bubble(ctx, qx, qy, qr, t, { u: span(t, 631.0, 631.6), a: qa, col: 'gold', glow: lerp(1.2, 1.35, rise) * (1 - .5 * down), seed: 15, size: qr * 1.25, streak: rise > .3 });
      // ---- THE KERNSATZ over the sky (one line at a time, never two at the same spot); QUESTION in the gold of the "?"; the shimmer runs
      //      through its letters and lands as a glint on the dot of its i
      const KY = 318;
      big(ctx, 'A.I. can take our work.', 960, KY, 76, span(t, t11 - .1, t11 + .45) * fadeOut(t, t12 - .35, .3), { align: 'center' });
      const l2 = span(t, t12, t12 + .5) * fadeOut(t, t13 - .4, .3), qw = sineIO(span(t, tQu - .15, tQu + .45));
      if (l2 > 0) { const pre = 'It must not take our ', word = 'question.', wPre = K.measure(pre, 76, true), wW = K.measure(word, 76, true), x0 = 960 - (wPre + wW) / 2, xw = x0 + wPre;
        big(ctx, pre, x0, KY, 76, l2, {}); halo(ctx, xw + wW / 2, KY - 26, wW * .9, .3 * qw * l2, QG.glow, QG.core);
        big(ctx, word, xw, KY, 76, l2, { col: mixHex(P.cream, QG.body, qw) });
        const sh = span(t, 650.1, 650.95); if (sh > 0 && sh < 1) { const sx = lerp(xw - 70, xw + wW + 70, sineIO(sh)); ctx.save(); ctx.globalCompositeOperation = 'lighter';
          K.glowText(ctx, word, xw, KY, { size: 76, serif: true, glow: false, col: lin(ctx, sx - 60, 0, sx + 60, 0, [[0, rgba('#fff6dc', 0)], [.5, rgba('#fff6dc', .9 * Math.sin(Math.PI * sh) * l2)], [1, rgba('#fff6dc', 0)]]) }); ctx.restore(); }
        const gl = span(t, 650.62, 651.3); if (gl > 0 && gl < 1) { const k = Math.sin(Math.PI * gl), gx = xw + K.measure('quest', 76, true) + K.measure('i', 76, true) / 2, gy = KY - 47;
          halo(ctx, gx, gy, 46 * k, .55 * k * l2, QG.glow, QG.core); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(gx, gy); ctx.rotate(.4 * gl); ctx.fillStyle = rgba('#fff6dc', .9 * k * l2); ctx.beginPath();
          for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4, rr = i % 2 ? 2.6 * k : 20 * k; i ? ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr) : ctx.moveTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); } }
      const l3 = span(t, t13 - .02, t13 + .5), fold = sineIO(span(t, t14 - .62, t14 - .12));
      if (l3 > 0 && fold < 1) { ctx.save(); ctx.translate(960, KY - 24); ctx.scale(1, 1 - fold); ctx.translate(-960, -(KY - 24)); big(ctx, 'That one was always yours.', 960, KY, 76, l3, { align: 'center' }); ctx.restore();
        if (fold > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = lin(ctx, 560, 0, 1360, 0, [[0, rgba(QG.core, 0)], [.5, rgba(QG.core, .7 * Math.sin(Math.PI * fold))], [1, rgba(QG.core, 0)]]); ctx.fillRect(560, KY - 26, 800, 3); ctx.restore(); } }
      // ---- 14.14-14.16 the channel card, WANT THAT TOO?, SUBSCRIBE
      const CY = 318, chA = span(t, t14 - .05, t14 + .5) * fadeOut(t, t17 - .5, .3);
      if (chA > 0) { plate(ctx, 960, CY, 880, 196, chA);
        ctx.save(); ctx.globalAlpha *= clamp(chA * 2); big(ctx, [['The Good ', 0], ['Takeoff', 1]], 960, CY + 6, 64, span(t, t14, t14 + .55), { align: 'center' });
        caps(ctx, 'SO THAT SUPERINTELLIGENCE GOES WELL FOR ALL OF US', 960, CY + 60, span(t, tSu - .3, tSu + .3), { size: 19, col: P.cream, align: 'center', spacing: .18 }); ctx.restore();
        big(ctx, 'Want that too?', 960, 498, 54, span(t, t15 - .1, t15 + .4) * fadeOut(t, t17 - .5, .3), { align: 'center' });
        const bu = span(t, t16 - .3, t16 + .2) * fadeOut(t, t17 - .5, .3), press = Math.sin(Math.PI * span(t, tSub, tSub + .45));
        if (bu > 0) { const bw = 300, bh = 74, by = 540; ctx.save(); ctx.globalAlpha *= clamp(bu * 2); ctx.translate(960, by + bh / 2); ctx.scale(1 - .06 * press, 1 - .06 * press); ctx.translate(-960, -(by + bh / 2));
          halo(ctx, 960, by + bh / 2, 240, .32 + .3 * press, GOLD.base, GOLD.core); ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(960 - bw / 2, by, bw, bh, 37); ctx.fill();
          T(ctx, 'SUBSCRIBE', 960, by + 48, { size: 27, weight: 800, col: '#2a1c08', align: 'center', spacing: .2 }); ctx.restore(); } }
      // ---- 14.17-14.19 the course card, SOON, WAITLIST · PINNED COMMENT
      const coA = span(t, t17 - .05, t17 + .45) * fadeOut(t, t20 - .7, .35);
      if (coA > 0) { plate(ctx, 960, CY, 880, 168, coA);
        ctx.save(); ctx.globalAlpha *= clamp(coA * 2); big(ctx, 'How films like this are made', 960, CY + 18, 58, span(t, t17, t17 + .55), { align: 'center' }); ctx.restore();
        const so = span(t, tSoon - .2, tSoon + .25) * fadeOut(t, t20 - .7, .35); if (so > 0) { const k = 1 + .25 * (1 - expoOut(so)); ctx.save(); ctx.globalAlpha *= clamp(so * 2); ctx.translate(1340, CY - 92); ctx.rotate(-.08); ctx.scale(k, k);
          ctx.fillStyle = GOLD.lit; ctx.beginPath(); ctx.roundRect(-64, -24, 128, 48, 24); ctx.fill(); T(ctx, 'SOON', 0, 10, { size: 24, weight: 800, col: '#2a1c08', align: 'center', spacing: .2 }); ctx.restore(); }
        const wl = span(t, t19 - .1, t19 + .4) * fadeOut(t, t20 - .7, .35); if (wl > 0) { caps(ctx, 'WAITLIST · PINNED COMMENT', 980, 486, wl, { size: 26, col: GOLD.lit, align: 'center', spacing: .2 }); pin(ctx, 980 - K.capsW('WAITLIST · PINNED COMMENT', 26, .2) / 2 - 34, 470, 1.1, span(t, t19, t19 + .5)); } }
    } };
  return [S1, S2];
}
